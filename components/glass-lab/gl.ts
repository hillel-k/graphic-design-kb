/*
 * WebGL2 version of lib/glass/engine.ts, one ray tree per pixel.
 * scripts/glass/check-render.mjs compares its pixels with the TypeScript engine.
 */
import { BOTTLE, CAMERA, CAP, IOR, ROOM, type Quad } from '../../lib/glass/engine';

const NS = BOTTLE.length;
const NQ = 6;
const BUDGET = 64; // ray segments per pixel

const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
precision highp int;
uniform vec4 uSeg[${NS}];   // r0, y0, r1, y1
uniform vec4 uNrm[${NS}];   // profile normals at both ends
uniform float uType[${NS}];
uniform vec3 uQc[${NQ}], uQu[${NQ}], uQv[${NQ}];
uniform float uQe[${NQ}];
uniform int uQn;
uniform vec2 uSize, uCentre, uJitter;
uniform float uHalfH;
out vec4 outColor;

const float EPS = 1e-3;

bool hitBottle(vec3 o, vec3 d, out float best, out vec3 n, out vec3 g, out float type) {
  best = 1e9;
  // Skip rays that miss the cylinder around the whole bottle.
  float A = dot(d.xz, d.xz), B = dot(o.xz, d.xz), C = dot(o.xz, o.xz) - 3.05 * 3.05;
  if (B * B - A * C < 0.0) return false;
  bool found = false;
  for (int i = 0; i < ${NS}; i++) {
    float r0 = uSeg[i].x, y0 = uSeg[i].y, r1 = uSeg[i].z, y1 = uSeg[i].w;
    bool flatSeg = abs(y1 - y0) < 1e-5;
    vec2 ts = vec2(-1.0);
    float k = 0.0;
    if (flatSeg) {
      if (abs(d.y) > 1e-7) ts.x = (y0 - o.y) / d.y;
    } else {
      // Solve from the point of the ray nearest the axis: far origins lose float precision.
      float t0 = A > 1e-9 ? -B / A : 0.0;
      vec3 m = o + d * t0;
      k = (r1 - r0) / (y1 - y0);
      float e = r0 + k * (m.y - y0), f = k * d.y;
      float a = A - f * f;
      float b = dot(m.xz, d.xz) - e * f;
      float c = dot(m.xz, m.xz) - e * e;
      float h = b * b - a * c;
      if (h < 0.0) continue;
      float q = -(b + (b < 0.0 ? -1.0 : 1.0) * sqrt(h));
      ts = vec2(q / a, c / q) + t0;
    }
    for (int j = 0; j < 2; j++) {
      float t = j == 0 ? ts.x : ts.y;
      if (!(t > EPS) || t >= best) continue;
      vec3 p = o + d * t;
      float r = length(p.xz);
      float u = flatSeg ? (r - r0) / (r1 - r0) : (p.y - y0) / (y1 - y0);
      if (u < -2e-4 || u > 1.0002) continue;
      if (!flatSeg && r0 + k * (p.y - y0) < 0.0) continue;
      vec2 c = r > 1e-6 ? p.xz / r : vec2(0.0);
      vec2 s = mix(uNrm[i].xy, uNrm[i].zw, clamp(u, 0.0, 1.0));
      vec2 gn = normalize(vec2(y1 - y0, r0 - r1));
      best = t;
      n = normalize(vec3(c.x * s.x, s.y, c.y * s.x));
      g = vec3(c.x * gn.x, gn.y, c.y * gn.x);
      type = uType[i];
      found = true;
    }
  }
  return found;
}

float environment(vec3 o, vec3 d) {
  float best = 1e9, e = ${ROOM};
  for (int i = 0; i < ${NQ}; i++) {
    if (i >= uQn) break;
    vec3 n = cross(uQu[i], uQv[i]);
    float den = dot(d, n);
    if (abs(den) < 1e-9) continue;
    float t = dot(uQc[i] - o, n) / den;
    if (!(t > EPS) || t >= best) continue;
    vec3 p = o + d * t - uQc[i];
    if (abs(dot(p, uQu[i])) <= dot(uQu[i], uQu[i]) && abs(dot(p, uQv[i])) <= dot(uQv[i], uQv[i])) { best = t; e = uQe[i]; }
  }
  return e;
}

float trace(vec3 ro, vec3 rd) {
  // Follow the stronger branch, keep the weaker one; resume with the strongest kept,
  // so whatever the step budget cuts off is always the faintest light.
  vec3 so[12], sd[12];
  float sw[12];
  int top = 0;
  vec3 o = ro, d = rd;
  float w = 1.0, sum = 0.0;
  for (int i = 0; i < ${BUDGET}; i++) {
    float t, type;
    vec3 n, g;
    bool alive = false;
    if (!hitBottle(o, d, t, n, g, type)) sum += w * environment(o, d);
    else if (type > 1.5) sum += w * ${CAP};
    else {
      vec3 p = o + d * t;
      bool along = dot(d, g) > 0.0;
      bool fromGlass = type < 0.5 ? along : !along;
      vec3 m = along ? -n : n;
      if (dot(d, m) > 0.0) m = along ? -g : g;
      float n1 = fromGlass ? ${IOR} : 1.0, n2 = fromGlass ? 1.0 : ${IOR};
      float eta = n1 / n2, ci = -dot(d, m), k = 1.0 - eta * eta * (1.0 - ci * ci);
      float F = 1.0;
      vec3 r1 = reflect(d, m), r2 = vec3(0.0);
      if (k > 0.0) {
        float ct = sqrt(k);
        float rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct);
        float rp = (n2 * ci - n1 * ct) / (n2 * ci + n1 * ct);
        F = 0.5 * (rs * rs + rp * rp);
        r2 = normalize(eta * d + (eta * ci - ct) * m);
      }
      float wr = w * F, wt = w * (1.0 - F);
      bool reflMain = wr >= wt;
      float wMain = reflMain ? wr : wt, wSide = reflMain ? wt : wr;
      if (wSide > 0.003 && top < 12) {
        so[top] = p; sd[top] = reflMain ? r2 : r1; sw[top] = wSide; top++;
      }
      if (wMain > 0.003) { o = p; d = reflMain ? r1 : r2; w = wMain; alive = true; }
    }
    if (!alive) {
      if (top == 0) break;
      int b = 0;
      for (int j = 1; j < 12; j++) { if (j >= top) break; if (sw[j] > sw[b]) b = j; }
      o = so[b]; d = sd[b]; w = sw[b];
      top--;
      so[b] = so[top]; sd[b] = sd[top]; sw[b] = sw[top];
    }
  }
  return sum;
}

float toSrgb(float c) {
  c = clamp(c, 0.0, 1.0);
  return c <= 0.0031308 ? 12.92 * c : 1.055 * pow(c, 1.0 / 2.4) - 0.055;
}

void main() {
  vec2 px = gl_FragCoord.xy + uJitter;
  vec2 q = uCentre + (px - 0.5 * uSize) * (2.0 * uHalfH / uSize.y);
  vec3 o = vec3(0.0, ${CAMERA.y}, ${CAMERA.z.toFixed(1)});
  outColor = vec4(vec3(toSrgb(trace(o, normalize(vec3(q, 0.0) - o)))), 1.0);
}`;

export interface View { x: number; y: number; halfH: number }

/* Sub-pixel offsets for progressive anti-aliasing. The first sample is the pixel centre. */
const JITTER = [[0, 0], [0.25, -0.375], [-0.25, 0.375], [0.375, 0.25], [-0.375, -0.25], [0.125, 0.125], [-0.125, -0.125], [0.3, 0.4]];
const BANDS = 6;

export function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
  if (!gl) return null;
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error('glass lab shader:', gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(prog));
    return null;
  }
  gl.useProgram(prog);
  const at = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform4fv(at('uSeg'), BOTTLE.flatMap((s) => [s.r0, s.y0, s.r1, s.y1]));
  gl.uniform4fv(at('uNrm'), BOTTLE.flatMap((s) => [s.n0r, s.n0y, s.n1r, s.n1y]));
  gl.uniform1fv(at('uType'), BOTTLE.map((s) => s.type));

  let raf = 0;
  return {
    /* Draws in horizontal bands, one per frame, so a slow phone never freezes. */
    render(set: Quad[], view: View, samples: number, done?: () => void) {
      cancelAnimationFrame(raf);
      const w = canvas.width, h = canvas.height;
      gl.viewport(0, 0, w, h);
      const pad = (f: (q: Quad) => number[], n: number) => Array.from({ length: NQ }, (_, i) => (set[i] ? f(set[i]) : new Array(n).fill(0))).flat();
      gl.uniform3fv(at('uQc'), pad((q) => q.c, 3));
      gl.uniform3fv(at('uQu'), pad((q) => q.u, 3));
      gl.uniform3fv(at('uQv'), pad((q) => q.v, 3));
      gl.uniform1fv(at('uQe'), pad((q) => [q.emit], 1));
      gl.uniform1i(at('uQn'), set.length);
      gl.uniform2f(at('uSize'), w, h);
      gl.uniform2f(at('uCentre'), view.x, view.y);
      gl.uniform1f(at('uHalfH'), view.halfH);
      let sample = 0, band = 0;
      const step = () => {
        const y = Math.floor((band * h) / BANDS);
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(0, y, w, Math.floor(((band + 1) * h) / BANDS) - y);
        // Running average: new = sample / (n + 1) + old * n / (n + 1).
        gl.enable(gl.BLEND);
        gl.blendColor(0, 0, 0, 1 / (sample + 1));
        gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
        gl.uniform2f(at('uJitter'), JITTER[sample][0], JITTER[sample][1]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (++band === BANDS) { band = 0; sample++; }
        if (sample < Math.min(samples, JITTER.length)) raf = requestAnimationFrame(step);
        else done?.();
      };
      raf = requestAnimationFrame(step);
    },
    stop() { cancelAnimationFrame(raf); },
  };
}
