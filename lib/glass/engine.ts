/*
 * Geometric-optics model of a glass bottle in a still-life set. Units: cm.
 * Pure functions, no DOM. The WebGL shader (components/glass-lab/shader.ts) follows the
 * same rules; scripts/glass/ checks this file against known optics, the shader and Cycles.
 *
 * Modelled: Snell, unpolarised Fresnel, total internal reflection, real wall and base
 * thickness, a liquid that bends light and absorbs colour. Not modelled: colour dispersion,
 * polarisation, a meniscus, flare, a table.
 *
 * One departure from a real set, on purpose: around the bottle the camera sees a clean
 * ground, as in a finished packshot. The glass itself still sees every card.
 */

export type V3 = [number, number, number];

export const IOR = 1.5;
export const LIQUID_IOR = 1.36; // perfume is mostly alcohol
export const FILL = 9.15; // liquid level: near the top of the body, just under the shoulder
export const ROOM = 0.004; // radiance of everything that is not a card
export const CAP = 0.02; // the opaque black cap

export const CAMERA = { y: 6.5, z: 60 };
export const FRAME = { halfH: 7.6, aspect: 4 / 5 }; // at the bottle's plane, z = 0
export const BACK_Z = -20;

/* ---------- the bottle: a profile revolved around the y axis ---------- */

export const OUTER = 0; // air outside, glass inside
export const INNER = 1; // glass outside, air cavity inside
export const OPAQUE = 2;
export const SURFACE = 3; // top of the liquid, skipped when the bottle is empty

export interface Seg {
  r0: number; y0: number; r1: number; y1: number;
  /* profile-plane normals (radial, up) at both ends; they point away from the axis or down */
  n0r: number; n0y: number; n1r: number; n1y: number;
  type: number;
}

function line(type: number, r0: number, y0: number, r1: number, y1: number): Seg[] {
  const l = Math.hypot(r1 - r0, y1 - y0);
  const nr = (y1 - y0) / l, ny = -(r1 - r0) / l;
  return [{ r0, y0, r1, y1, n0r: nr, n0y: ny, n1r: nr, n1y: ny, type }];
}

/* Quarter ellipse with smooth normals. Angles in degrees. */
function arc(type: number, cr: number, cy: number, a: number, b: number, from: number, to: number, steps: number): Seg[] {
  const at = (deg: number) => {
    const t = (deg * Math.PI) / 180;
    const nr = Math.cos(t) / a, ny = Math.sin(t) / b, l = Math.hypot(nr, ny);
    return { r: cr + a * Math.cos(t), y: cy + b * Math.sin(t), nr: nr / l, ny: ny / l };
  };
  return Array.from({ length: steps }, (_, i) => {
    const p = at(from + ((to - from) * i) / steps), q = at(from + ((to - from) * (i + 1)) / steps);
    return { r0: p.r, y0: p.y, r1: q.r, y1: q.y, n0r: p.nr, n0y: p.ny, n1r: q.nr, n1y: q.ny, type };
  });
}

/*
 * The bottle is Alglass's "Ronde Bouillotte", 100 ml: 123.9 mm high, 43.4 mm across, 104 g,
 * Europa 5 neck. Sheet: https://www.alglass.com/wp-content/uploads/2024/02/Ronde-Bouillotte.pdf
 * Outer profile, inner floor and the hollow under the base are the vector lines of its drawing,
 * in the drawing's points (radius from the axis, height from the foot), scaled to those sizes.
 * Not on the drawing, so ours: WALL (solved so the glass weighs 104 g at 2.5 g/cm3), the
 * inside of the shoulder (follows the outside) and the neck bore. The screw thread and the
 * cap are left off.
 */
export const WALL = 0.247;
export const BORE = 0.4;
export const FLOOR = 0.532; // inner floor height, from the drawing
const R = (pt: number) => pt * (2.17 / 49.27);
const Y = (pt: number) => pt * (12.39 / 276.89);

const flip = (segs: Seg[]) => segs.map((s) => ({ ...s, n0r: -s.n0r, n0y: -s.n0y, n1r: -s.n1r, n1y: -s.n1y }));
/* A straight line, and a rounded corner of radius q around (r, y), both in drawing points. */
const L = (r0: number, y0: number, r1: number, y1: number) => line(OUTER, R(r0), Y(y0), R(r1), Y(y1));
const C = (r: number, y: number, q: number, from: number, to: number, steps: number) => arc(OUTER, R(r), Y(y), R(q), Y(q), from, to, steps);

const INNER_R = R(49.27) - WALL;
const CORNER = 0.15; // inner floor corner, from the drawing
// Blown glass rounds off the inside of the shoulder. Radius and height are our estimate.
const SHOULDER = 0.5, SHOULDER_Y = Y(218.76) - 0.3;

/* Makes each segment start exactly where the one before ends: a hairline gap lets rays leak. */
function join(segs: Seg[]): Seg[] {
  for (let i = 1; i < segs.length; i++) {
    const a = segs[i - 1], b = segs[i];
    if (Math.hypot(b.r0 - a.r1, b.y0 - a.y1) < 0.02) Object.assign(b, { r0: a.r1, y0: a.y1 });
  }
  return segs;
}

const SHELL: Seg[] = join([
  ...L(0, 3.39, 21.25, 3.39), // the hollow under the base
  ...L(21.25, 3.39, 40.75, 0),
  ...L(40.75, 0, 44.17, 0),
  ...C(44.17, 5.1, 5.1, -90, 0, 6),
  ...L(49.27, 5.1, 49.27, 218.76),
  ...C(44.16, 218.76, 5.11, 0, 80.1, 6),
  ...L(45.04, 223.8, 28.14, 226.77), // flat shoulder
  ...flip(C(28.88, 230.98, 4.25, 260, 180, 5)),
  ...L(24.63, 230.98, 24.63, 237.84), // collar
  ...C(21.23, 237.84, 3.4, 0, 80.1, 5),
  ...L(21.82, 241.19, 16.62, 242.09),
  ...flip(C(17.08, 244.62, 2.57, 260, 180, 4)),
  ...L(14.51, 244.62, 14.51, 248.46), // neck, with its bead
  ...L(14.51, 248.46, 16.13, 250.08),
  ...L(16.13, 250.08, 16.13, 252.39),
  ...L(16.13, 252.39, 14.53, 254),
  ...L(14.53, 254, 14.53, 275.19),
  ...C(12.8, 275.19, 1.73, 0, 90, 3),
  ...line(OUTER, R(12.8), Y(276.89), BORE, Y(276.89)),
  ...line(INNER, 0, FLOOR, INNER_R - CORNER, FLOOR),
  ...arc(INNER, INNER_R - CORNER, FLOOR + CORNER, CORNER, CORNER, -90, 0, 5),
  ...line(INNER, INNER_R, FLOOR + CORNER, INNER_R, SHOULDER_Y),
  ...arc(INNER, INNER_R - SHOULDER, SHOULDER_Y, SHOULDER, SHOULDER, 0, 80.1, 10),
  ...line(INNER, INNER_R - SHOULDER + SHOULDER * 0.172, SHOULDER_Y + SHOULDER * 0.985, R(24.63) - WALL, Y(226.77) - WALL),
  ...line(INNER, R(24.63) - WALL, Y(226.77) - WALL, R(24.63) - WALL, Y(241.19) - WALL),
  ...line(INNER, R(24.63) - WALL, Y(241.19) - WALL, BORE, Y(242.09) - WALL),
  ...line(INNER, BORE, Y(242.09) - WALL, BORE, Y(276.89)),
]);

/* Glass volume in cm3: the outer and inner profiles turned about the axis. */
export function glassVolume() {
  let v = 0;
  for (const s of SHELL) {
    if (s.type === OPAQUE) continue;
    const slice = (Math.PI / 3) * (s.r0 * s.r0 + s.r0 * s.r1 + s.r1 * s.r1) * (s.y1 - s.y0);
    v += s.type === OUTER ? slice : -slice;
  }
  return v;
}

/*
 * The liquid's surface, with its meniscus: flat, then curving up to touch the inner wall
 * (a liquid that wets glass). The curve is a circle tangent to the flat surface and to the
 * wall segment it touches. It must be the modelled segment, not the ideal ellipse: otherwise
 * liquid and glass overlap by a few microns. Traced from the wall towards the axis, so the
 * normals point up, out of the liquid.
 */
export const MENISCUS = 0.15; // radius of the curve

function contact() {
  for (const s of SHELL) {
    if (s.type !== INNER || s.y1 <= s.y0) continue;
    const l = Math.hypot(s.r1 - s.r0, s.y1 - s.y0), gr = (s.y1 - s.y0) / l, gy = -(s.r1 - s.r0) / l;
    const y = FILL + MENISCUS * (1 + gy); // height of the touching point
    if (y < s.y0 || y > s.y1) continue;
    const centreR = (s.r0 * gr + (s.y0 - FILL - MENISCUS) * gy - MENISCUS) / gr;
    return { y, centreR, lift: (Math.atan2(gy, gr) * 180) / Math.PI };
  }
  // The touching point fell on a joint between two segments.
  throw new Error('move FILL: the meniscus must touch the inside of a wall segment');
}
const CONTACT = contact();
export const WET_TOP = CONTACT.y; // the highest point the liquid touches the glass
const MENISCUS_CURVE = arc(SURFACE, CONTACT.centreR, FILL + MENISCUS, MENISCUS, MENISCUS, CONTACT.lift, -90, 10)
  .map((s) => ({ ...s, n0r: -s.n0r, n0y: -s.n0y, n1r: -s.n1r, n1y: -s.n1y }));
export const BOTTLE: Seg[] = [...SHELL, ...join([...MENISCUS_CURVE, ...line(SURFACE, CONTACT.centreR, FILL, 0, FILL)])];

/* Light lost per cm of liquid, in red, green and blue. */
export const LIQUIDS = { none: null, clear: [0, 0, 0], amber: [0.012, 0.075, 0.24] } as const;

/* ---------- the set: flat rectangular cards ---------- */

export interface Params {
  field: 'bright' | 'dark';
  card: number; // size of the middle card on the backdrop; 1 = exactly the camera's view
  side: 'off' | 'black' | 'white';
  sideAngle: number; // degrees around the bottle, 0 = behind, 90 = beside, 180 = camera
  face: boolean;
  faceSize: number; // cm
  liquid: keyof typeof LIQUIDS;
  hidden: boolean; // the card behind the liquid
  top: boolean; // a lit card above the bottle, outside the frame
}

/*
 * The two set-ups are the book's (Light: Science and Magic, ch. 7). Bright field: a lit
 * background that exactly fills the camera's view, black around it. Dark field: a very
 * large light with a black card over it that just fills the view. Nothing else.
 */
export const DEFAULTS: Params = { field: 'bright', card: 1, side: 'off', sideAngle: 125, face: false, faceSize: 6, liquid: 'none', hidden: false, top: false };

export interface Quad { name: string; c: V3; u: V3; v: V3; emit: number }

/*
 * The card for the liquid (Light: Science and Magic, ch. 7): the shape of the bottle, right
 * behind it, filling as much as it can without showing past the glass. It stops at the
 * liquid line, so it does not show through the empty shoulder.
 */
export const HIDDEN = { halfW: 2.17, z: -2.27, y0: 0.1, y1: FILL };

export function quads(p: Params): Quad[] {
  const bright = p.field === 'bright';
  // Half height of the camera's view where the middle card hangs.
  const view = FRAME.halfH * (CAMERA.z - BACK_Z - 0.05) / CAMERA.z;
  const q: Quad[] = [
    { name: bright ? 'black surround' : 'large light', c: [0, CAMERA.y, BACK_Z], u: [60, 0, 0], v: [0, 60, 0], emit: bright ? ROOM : 0.9 },
    { name: bright ? 'white card' : 'black card', c: [0, CAMERA.y, BACK_Z + 0.05], u: [p.card * view * FRAME.aspect, 0, 0], v: [0, p.card * view, 0], emit: bright ? 0.9 : ROOM },
  ];
  if (p.side !== 'off') {
    const t = (p.sideAngle * Math.PI) / 180, R = 14;
    for (const s of [-1, 1]) {
      q.push({
        name: `${s < 0 ? 'left' : 'right'} ${p.side} strip`,
        c: [s * R * Math.sin(t), CAMERA.y, -R * Math.cos(t)],
        u: [1.5 * Math.cos(t), 0, s * 1.5 * Math.sin(t)],
        v: [0, 8, 0],
        emit: p.side === 'white' ? 0.9 : 0,
      });
    }
  }
  if (p.face) {
    // A square softbox front-left and above, facing the middle of the bottle.
    const h = p.faceSize / 2, a = Math.SQRT1_2;
    q.push({ name: 'front softbox', c: [-11, 9, 11], u: [h * a, 0, h * a], v: [h * 0.12, h * 0.976, -h * 0.12], emit: 1 });
  }
  if (p.top) q.push({ name: 'top card', c: [0, 17, 2], u: [5, 0, 0], v: [0, 0, 4], emit: 1 });
  if (p.liquid !== 'none' && p.hidden) {
    q.push({ name: 'hidden card', c: [0, (HIDDEN.y0 + HIDDEN.y1) / 2, HIDDEN.z], u: [HIDDEN.halfW, 0, 0], v: [0, (HIDDEN.y1 - HIDDEN.y0) / 2, 0], emit: 0.9 });
  }
  return q;
}

/* What the camera sees past the bottle. */
export const groundTone = (p: Params) => (p.field === 'bright' ? 0.9 : ROOM);

export interface Scene { quads: Quad[]; liquid: readonly [number, number, number] | null; ground: number }
export const scene = (p: Params): Scene => ({ quads: quads(p), liquid: LIQUIDS[p.liquid], ground: groundTone(p) });

/* ---------- ray tracing ---------- */

const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const norm = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };

export interface Hit { t: number; n: V3; g: V3; type: number }

export function hitBottle(o: V3, d: V3, segs: Seg[] = BOTTLE, eps = 1e-6, filled = false): Hit | null {
  let best: Hit | null = null;
  for (const s of segs) {
    if (s.type === SURFACE && !filled) continue;
    const flat = Math.abs(s.y1 - s.y0) < 1e-6;
    let ts: number[];
    if (flat) {
      ts = Math.abs(d[1]) < 1e-12 ? [] : [(s.y0 - o[1]) / d[1]];
    } else {
      const k = (s.r1 - s.r0) / (s.y1 - s.y0), e = s.r0 + k * (o[1] - s.y0), f = k * d[1];
      const a = d[0] * d[0] + d[2] * d[2] - f * f;
      const b = o[0] * d[0] + o[2] * d[2] - e * f;
      const c = o[0] * o[0] + o[2] * o[2] - e * e;
      const h = b * b - a * c;
      if (h < 0) continue;
      const q = -(b + (b < 0 ? -1 : 1) * Math.sqrt(h));
      ts = [q / a, c / q];
    }
    for (const t of ts) {
      if (!(t > eps) || (best && t >= best.t)) continue;
      const x = o[0] + d[0] * t, y = o[1] + d[1] * t, z = o[2] + d[2] * t;
      const r = Math.hypot(x, z);
      let u: number;
      if (flat) {
        u = (r - s.r0) / (s.r1 - s.r0);
      } else {
        u = (y - s.y0) / (s.y1 - s.y0);
        const k = (s.r1 - s.r0) / (s.y1 - s.y0);
        if (s.r0 + k * (y - s.y0) < 0) continue;
      }
      if (u < -1e-9 || u > 1 + 1e-9) continue;
      const cx = r > 1e-9 ? x / r : 0, cz = r > 1e-9 ? z / r : 0;
      const nr = s.n0r + (s.n1r - s.n0r) * u, ny = s.n0y + (s.n1y - s.n0y) * u;
      const l = Math.hypot(s.r1 - s.r0, s.y1 - s.y0), gr = (s.y1 - s.y0) / l, gy = -(s.r1 - s.r0) / l;
      best = { t, n: norm([cx * nr, ny, cz * nr]), g: [cx * gr, gy, cz * gr], type: s.type };
    }
  }
  return best;
}

export function hitSet(o: V3, d: V3, set: Quad[]): { t: number; emit: number; name: string } {
  let t = Infinity, emit = ROOM, name = 'dim room';
  for (const q of set) {
    const n: V3 = [q.u[1] * q.v[2] - q.u[2] * q.v[1], q.u[2] * q.v[0] - q.u[0] * q.v[2], q.u[0] * q.v[1] - q.u[1] * q.v[0]];
    const den = dot(d, n);
    if (Math.abs(den) < 1e-12) continue;
    const s = dot(add(q.c, o, -1), n) / den;
    if (!(s > 1e-6) || s >= t) continue;
    const p = add(add(o, d, s), q.c, -1);
    if (Math.abs(dot(p, q.u)) <= dot(q.u, q.u) && Math.abs(dot(p, q.v)) <= dot(q.v, q.v)) {
      t = s; emit = q.emit; name = q.name;
    }
  }
  return { t, emit, name };
}

/* Unpolarised Fresnel reflectance; returns 1 under total internal reflection. */
export function fresnel(cosI: number, n1: number, n2: number) {
  const eta = n1 / n2, k = 1 - eta * eta * (1 - cosI * cosI);
  if (k <= 0) return { F: 1, cosT: 0 };
  const cosT = Math.sqrt(k);
  const rs = (n1 * cosI - n2 * cosT) / (n1 * cosI + n2 * cosT);
  const rp = (n2 * cosI - n1 * cosT) / (n2 * cosI + n1 * cosT);
  return { F: (rs * rs + rp * rp) / 2, cosT };
}

export function reflect(d: V3, n: V3): V3 { return add(d, n, -2 * dot(d, n)); }

/*
 * The one place that decides what lies on each side of a surface. Glass, liquid and air never
 * overlap and are never doubled up, so no priority number is needed: every surface is a single
 * boundary between two media. Returns [index the ray comes from, index it is heading into].
 */
export function indices(h: Hit, y: number, along: boolean, filled: boolean): [number, number] {
  if (h.type === SURFACE) return along ? [LIQUID_IOR, 1] : [1, LIQUID_IOR];
  // OUTER normal points into air, INNER normal points into glass.
  const fromGlass = h.type === OUTER ? along : !along;
  const other = h.type === INNER && filled && y < WET_TOP ? LIQUID_IOR : 1;
  return fromGlass ? [IOR, other] : [other, IOR];
}

/*
 * The normal to shade with, facing the ray. Smoothed normals hide the facets, but where one
 * would mirror a grazing ray through the surface, the facet's own normal is used.
 */
export function shadingNormal(h: Hit, d: V3, along: boolean): V3 {
  const face = (v: V3): V3 => (along ? [-v[0], -v[1], -v[2]] : v);
  const n = face(h.n), g = face(h.g);
  return dot(d, n) > 0 || dot(reflect(d, n), g) <= 0 ? g : n;
}

export interface Path { weight: number; end: string; points: V3[] }

/* Radiance seen along one ray, as [red, green, blue]. */
export function trace(o: V3, d: V3, sc: Scene, opt: { cutoff?: number; maxBounce?: number; segs?: Seg[] } = {}) {
  const { cutoff = 0.001, maxBounce = 24, segs = BOTTLE } = opt;
  const paths: Path[] = [];
  const radiance: V3 = [0, 0, 0];
  let dropped = 0;
  const stack = [{ o, d, w: [1, 1, 1] as V3, depth: 0, wet: false, points: [o] }];
  const strength = (w: V3) => (w[0] + w[1] + w[2]) / 3;
  while (stack.length) {
    const ray = stack.pop()!;
    const h = hitBottle(ray.o, ray.d, segs, 1e-6, sc.liquid != null);
    const w: V3 = [...ray.w];
    if (h && ray.wet) for (let c = 0; c < 3; c++) w[c] *= Math.exp(-sc.liquid![c] * h.t);
    if (!h || h.type === OPAQUE) {
      const env = h ? { t: h.t, emit: CAP, name: 'black cap' }
        : ray.depth === 0 ? { t: CAMERA.z - BACK_Z, emit: sc.ground, name: 'clean ground' }
        : hitSet(ray.o, ray.d, sc.quads);
      for (let c = 0; c < 3; c++) radiance[c] += w[c] * env.emit;
      const end = add(ray.o, ray.d, Number.isFinite(env.t) ? env.t : 30);
      paths.push({ weight: strength(w), end: env.name, points: [...ray.points, end] });
      continue;
    }
    const p = add(ray.o, ray.d, h.t);
    const along = dot(ray.d, h.g) > 0; // travelling along the profile normal
    const [n1, n2] = indices(h, p[1], along, sc.liquid != null);
    const wetFar = n2 === LIQUID_IOR;
    const n = shadingNormal(h, ray.d, along);
    const cosI = -dot(ray.d, n);
    const { F, cosT } = fresnel(cosI, n1, n2);
    const push = (dir: V3, share: number, wet: boolean) => {
      const next: V3 = [w[0] * share, w[1] * share, w[2] * share];
      if (Math.max(...next) < cutoff || ray.depth >= maxBounce) { dropped += strength(next); return; }
      stack.push({ o: p, d: dir, w: next, depth: ray.depth + 1, wet, points: [...ray.points, p] });
    };
    push(reflect(ray.d, n), F, ray.wet);
    if (F < 1) push(norm(add([ray.d[0] * (n1 / n2), ray.d[1] * (n1 / n2), ray.d[2] * (n1 / n2)], n, (n1 / n2) * cosI - cosT)), 1 - F, wetFar);
  }
  paths.sort((a, b) => b.weight - a.weight);
  return { radiance, paths, dropped };
}

/* Ray from the camera through the point (x, y) of the bottle's plane z = 0. */
export function cameraRay(x: number, y: number): { o: V3; d: V3 } {
  const o: V3 = [0, CAMERA.y, CAMERA.z];
  return { o, d: norm([x, y - CAMERA.y, -CAMERA.z]) };
}
