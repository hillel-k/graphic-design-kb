/*
 * WebGL2 version of lib/glass/engine.ts, one ray tree per pixel.
 * scripts/glass/check-render.mjs compares its pixels with the TypeScript engine.
 */
import { BOTTLE, CAMERA, CAP, INNER, IOR, LIQUID_IOR, OPAQUE, OUTER, ROOM, WET_TOP, type Scene, type Quad } from '../../lib/glass/engine';

const NS = BOTTLE.length;
const NQ = 8;
const BUDGET = 96; // ray segments per pixel
const STACK = 16; // branches waiting to be followed
export const CUTOFF = 0.001; // branches carrying less light than this are dropped
// BOTTLE lists the outer surface, the inner one, the opaque cap, then the liquid's surface.
const OUTER_END = BOTTLE.filter((s) => s.type === OUTER).length;
const INNER_END = OUTER_END + BOTTLE.filter((s) => s.type === INNER).length;
const CAP_END = INNER_END + BOTTLE.filter((s) => s.type === OPAQUE).length;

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
uniform vec3 uQc[${NQ}], uQu[${NQ}], uQv[${NQ}];
uniform float uQe[${NQ}];
uniform int uQn;
uniform vec2 uSize, uCentre, uJitter;
uniform float uHalfH;
uniform sampler2D uFirst; // the first sample, in linear light
uniform bool uEdgesOnly;
uniform bool uLiquid;
uniform vec3 uSigma;    // light lost per cm of liquid
uniform float uGround;  // what the camera sees past the bottle
out vec4 outColor;

const float EPS = 1e-3;

bool hitBottle(vec3 o, vec3 d, out float best, out vec3 n, out vec3 g, out float type) {
  best = 1e9;
  // Skip rays that miss the cylinder around the whole bottle.
  float A = dot(d.xz, d.xz), B = dot(o.xz, d.xz), C = dot(o.xz, o.xz) - 3.05 * 3.05;
  if (B * B - A * C < 0.0) return false;
  // Only segments at heights the ray visits inside that cylinder need testing.
  float yLow = -1e9, yHigh = 1e9;
  if (A > 1e-9) {
    float root = sqrt(B * B - A * C);
    float ya = o.y + d.y * max((-B - root) / A, 0.0), yb = o.y + d.y * max((-B + root) / A, 0.0);
    yLow = min(ya, yb) - 0.01;
    yHigh = max(ya, yb) + 0.01;
  }
  bool found = false;
  for (int i = 0; i < ${NS}; i++) {
    float r0 = uSeg[i].x, y0 = uSeg[i].y, r1 = uSeg[i].z, y1 = uSeg[i].w;
    if (i >= ${CAP_END} && !uLiquid) continue;
    if (max(y0, y1) < yLow || min(y0, y1) > yHigh) continue;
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
      type = i < ${OUTER_END} ? 0.0 : i < ${INNER_END} ? 1.0 : i < ${CAP_END} ? 2.0 : 3.0;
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

vec3 trace(vec3 ro, vec3 rd) {
  // Follow the stronger branch, keep the weaker one; resume with the strongest kept,
  // so whatever the step budget cuts off is always the faintest light.
  vec3 so[${STACK}], sd[${STACK}];
  vec4 sw[${STACK}]; // rgb: share of light carried, a: 1 when inside the liquid
  int top = 0;
  vec3 o = ro, d = rd, w = vec3(1.0), sum = vec3(0.0);
  float wet = 0.0;
  bool first = true;
  for (int i = 0; i < ${BUDGET}; i++) {
    float t, type;
    vec3 n, g;
    bool alive = false;
    bool hit = hitBottle(o, d, t, n, g, type);
    if (hit && wet > 0.5) w *= exp(-uSigma * t);
    if (!hit) sum += w * (first ? uGround : environment(o, d));
    else if (type > 1.5 && type < 2.5) sum += w * ${CAP};
    else {
      vec3 p = o + d * t;
      bool along = dot(d, g) > 0.0;
      // Indices on the side the ray comes from and on the side it is heading to.
      float cavity = uLiquid && p.y < ${WET_TOP} ? ${LIQUID_IOR} : 1.0;
      float n1, n2, wetFar;
      if (type > 2.5) {
        n1 = along ? ${LIQUID_IOR} : 1.0;
        n2 = along ? 1.0 : ${LIQUID_IOR};
        wetFar = along ? 0.0 : 1.0;
      } else {
        bool fromGlass = type < 0.5 ? along : !along;
        float other = type < 0.5 ? 1.0 : cavity;
        n1 = fromGlass ? ${IOR} : other;
        n2 = fromGlass ? other : ${IOR};
        wetFar = type > 0.5 && fromGlass && cavity > 1.0 ? 1.0 : 0.0;
      }
      vec3 m = along ? -n : n;
      if (dot(d, m) > 0.0 || dot(reflect(d, m), along ? -g : g) <= 0.0) m = along ? -g : g;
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
      bool reflMain = F >= 0.5;
      vec3 wMain = w * (reflMain ? F : 1.0 - F), wSide = w * (reflMain ? 1.0 - F : F);
      if (max(wSide.r, max(wSide.g, wSide.b)) > ${CUTOFF} && top < ${STACK}) {
        so[top] = p; sd[top] = reflMain ? r2 : r1; sw[top] = vec4(wSide, reflMain ? wetFar : wet); top++;
      }
      if (max(wMain.r, max(wMain.g, wMain.b)) > ${CUTOFF}) {
        o = p; d = reflMain ? r1 : r2; w = wMain; wet = reflMain ? wet : wetFar; alive = true; first = false;
      }
    }
    if (!alive) {
      if (top == 0) break;
      int b = 0;
      for (int j = 1; j < ${STACK}; j++) { if (j >= top) break; if (dot(sw[j].rgb, vec3(1.0)) > dot(sw[b].rgb, vec3(1.0))) b = j; }
      o = so[b]; d = sd[b]; w = sw[b].rgb; wet = sw[b].a; first = false;
      top--;
      so[b] = so[top]; sd[b] = sd[top]; sw[b] = sw[top];
    }
  }
  return sum;
}

vec3 shown(ivec2 p) {
  return pow(clamp(texelFetch(uFirst, clamp(p, ivec2(0), ivec2(uSize) - 1), 0).rgb, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  if (uEdgesOnly) {
    // Flat areas are right after one sample: spend the others where the tone changes.
    vec3 low = vec3(1.0), high = vec3(0.0);
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      vec3 v = shown(ivec2(gl_FragCoord.xy) + ivec2(i, j));
      low = min(low, v);
      high = max(high, v);
    }
    if (all(lessThan(high - low, vec3(1.5 / 255.0)))) discard;
  }
  vec2 px = gl_FragCoord.xy + uJitter;
  vec2 q = uCentre + (px - 0.5 * uSize) * (2.0 * uHalfH / uSize.y);
  vec3 o = vec3(0.0, ${CAMERA.y}, ${CAMERA.z.toFixed(1)});
  outColor = vec4(trace(o, normalize(vec3(q, 0.0) - o)), 1.0);
}`;

/* Puts the averaged linear light on screen in sRGB. */
const SHOW = `#version 300 es
precision highp float;
uniform sampler2D uLight;
out vec4 outColor;
void main() {
  vec3 c = clamp(texelFetch(uLight, ivec2(gl_FragCoord.xy), 0).rgb, 0.0, 1.0);
  outColor = vec4(mix(1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, 12.92 * c, vec3(lessThanEqual(c, vec3(0.0031308)))), 1.0);
}`;

export interface View { x: number; y: number; halfH: number }

/* Sub-pixel offsets, evenly spread (R2 sequence). The first sample is the pixel centre. */
const jitter = (n: number): [number, number] => [((0.5 + n * 0.7548776662) % 1) - 0.5, ((0.5 + n * 0.5698402909) % 1) - 0.5];

export function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
  // Samples are averaged in linear light, which needs a float render target.
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
  const build = (fragment: string) => {
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(prog, shader);
    }
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) return prog;
    console.error('glass lab shader:', gl.getProgramInfoLog(prog), ...gl.getAttachedShaders(prog)!.map((s) => gl.getShaderInfoLog(s)));
    return null;
  };
  const prog = build(FRAG), show = build(SHOW);
  if (!prog || !show) return null;
  gl.useProgram(prog);
  const at = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform4fv(at('uSeg'), BOTTLE.flatMap((s) => [s.r0, s.y0, s.r1, s.y1]));
  gl.uniform4fv(at('uNrm'), BOTTLE.flatMap((s) => [s.n0r, s.n0y, s.n1r, s.n1y]));
  gl.uniform1i(at('uFirst'), 1);
  gl.useProgram(show);
  gl.uniform1i(gl.getUniformLocation(show, 'uLight'), 0);

  const texture = (unit: number) => {
    const t = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    return t;
  };
  const light = texture(0), first = texture(1);
  const target = gl.createFramebuffer()!;
  let sized = '';

  let raf = 0;
  return {
    /* Draws in horizontal bands, one per frame, so a slow phone never freezes. */
    render({ quads: set, liquid, ground }: Scene, view: View, samples: number, done?: () => void, split = 6) {
      cancelAnimationFrame(raf);
      const w = canvas.width, h = canvas.height;
      if (sized !== `${w}x${h}`) {
        sized = `${w}x${h}`;
        for (const [unit, t] of [[0, light], [1, first]] as const) {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, target);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, light, 0);
      }
      gl.viewport(0, 0, w, h);
      gl.useProgram(prog);
      const pad = (f: (q: Quad) => number[], n: number) => Array.from({ length: NQ }, (_, i) => (set[i] ? f(set[i]) : new Array(n).fill(0))).flat();
      gl.uniform3fv(at('uQc'), pad((q) => q.c, 3));
      gl.uniform3fv(at('uQu'), pad((q) => q.u, 3));
      gl.uniform3fv(at('uQv'), pad((q) => q.v, 3));
      gl.uniform1fv(at('uQe'), pad((q) => [q.emit], 1));
      gl.uniform1i(at('uQn'), set.length);
      gl.uniform1i(at('uLiquid'), liquid ? 1 : 0);
      gl.uniform3fv(at('uSigma'), liquid ?? [0, 0, 0]);
      gl.uniform1f(at('uGround'), ground);
      gl.uniform2f(at('uSize'), w, h);
      gl.uniform2f(at('uCentre'), view.x, view.y);
      gl.uniform1f(at('uHalfH'), view.halfH);
      let sample = 0, band = 0;
      const step = () => {
        // Later samples skip most pixels, so they take bigger bites.
        const bands = sample === 0 ? split : Math.ceil(split / 3);
        const y = Math.floor((band * h) / bands);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target);
        gl.useProgram(prog);
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(0, y, w, Math.floor(((band + 1) * h) / bands) - y);
        // Running average: new = sample / (n + 1) + old * n / (n + 1).
        gl.enable(gl.BLEND);
        gl.blendColor(0, 0, 0, 1 / (sample + 1));
        gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
        gl.uniform2fv(at('uJitter'), jitter(sample));
        gl.uniform1i(at('uEdgesOnly'), sample > 0 ? 1 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.disable(gl.BLEND);
        gl.disable(gl.SCISSOR_TEST);
        if (++band === bands) {
          band = 0;
          if (sample++ === 0) {
            gl.activeTexture(gl.TEXTURE1);
            gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, w, h);
          }
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.useProgram(show);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (sample < samples) raf = requestAnimationFrame(step);
        else done?.();
      };
      raf = requestAnimationFrame(step);
    },
    stop() { cancelAnimationFrame(raf); },
  };
}
