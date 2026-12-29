// Known-answer tests for lib/glass/engine.ts.  Run: node scripts/glass/check-optics.mjs
import assert from 'node:assert/strict';
import { BOTTLE, DEFAULTS, ROOM, FRAME, shadingNormal, WALL, glassVolume, OPAQUE, indices, norm, reflect, OUTER, INNER, SURFACE, WET_TOP, IOR, fresnel, hitBottle, scene, trace, cameraRay } from '../../lib/glass/engine.ts';

const near = (a, b, tol, what) => assert.ok(Math.abs(a - b) <= tol, `${what}: ${a} vs ${b}`);

near(fresnel(1, 1, IOR).F, 0.04, 1e-12, 'head-on reflectance');
const critical = Math.asin(1 / IOR);
assert.equal(fresnel(Math.cos(critical + 1e-6), IOR, 1).F, 1, 'total reflection past 41.8 degrees');
assert.ok(fresnel(Math.cos(critical - 1e-3), IOR, 1).F < 1, 'some light leaves below 41.8 degrees');

// Every ray must end somewhere: nothing leaks through a seam of the profile.
let worst = 0;
const EMPTY = { ...DEFAULTS, side: 'off', liquid: 'none', hidden: false };
const sc = scene(EMPTY);
for (let y = 0.05; y < 12.3; y += 0.05) {
  for (let x = -2.2; x <= 2.2; x += 0.05) {
    const { o, d } = cameraRay(x, y);
    const r = trace(o, d, sc, { cutoff: 1e-6, maxBounce: 60 });
    const total = r.paths.reduce((s, p) => s + p.weight, 0) + r.dropped;
    worst = Math.max(worst, Math.abs(total - 1));
  }
}
near(worst, 0, 1e-9, 'energy conservation');

// Wall thickness, measured by rays.
near(glassVolume() * 2.5, 104, 0.5, 'glass weight against the maker\'s 104 g');
const a = hitBottle([-10, 4, 0], [1, 0, 0]);
const b = hitBottle([-2.17, 4, 0], [1, 0, 0]);
assert.equal(a.type, OUTER); assert.equal(b.type, INNER);
near(a.t, 10 - 2.17, 1e-9, 'outer radius'); near(b.t, WALL, 1e-9, 'wall');

// A straight cylinder wall seen side on must match an independent 2D trace.
function flat(u, half) {
  const R = 2.17, Ri = 2.17 - WALL, CAM = 60, BG = 20;
  const go = (p, d, med, w, depth) => {
    if (w < 0.001 || depth > 24) return 0;
    let best = null;
    for (const r of [R, Ri]) {
      const b = p[0] * d[0] + p[1] * d[1], c = p[0] ** 2 + p[1] ** 2 - r * r, q = b * b - c;
      if (q < 0) continue;
      for (const t of [-b - Math.sqrt(q), -b + Math.sqrt(q)]) if (t > 1e-6 && (!best || t < best.t)) { best = { t, r }; break; }
    }
    if (!best) {
      if (d[1] >= 0) return w * ROOM;
      const x = p[0] + (d[0] * (-BG + 0.05 - p[1])) / d[1];
      return w * (Math.abs(x) < half ? 0.9 : ROOM);
    }
    const h = [p[0] + d[0] * best.t, p[1] + d[1] * best.t];
    let n = [h[0] / best.r, h[1] / best.r], c = d[0] * n[0] + d[1] * n[1];
    if (c > 0) { n = [-n[0], -n[1]]; c = -c; }
    const [n1, n2] = med === 'air' ? [1, IOR] : [IOR, 1];
    const { F, cosT } = fresnel(-c, n1, n2);
    let sum = go(h, [d[0] - 2 * c * n[0], d[1] - 2 * c * n[1]], med, w * F, depth + 1);
    if (F < 1) {
      const e = n1 / n2;
      sum += go(h, [e * d[0] + (e * -c - cosT) * n[0], e * d[1] + (e * -c - cosT) * n[1]], med === 'air' ? 'glass' : 'air', w * (1 - F), depth + 1);
    }
    return sum;
  };
  const ang = Math.atan2(u, CAM);
  return go([0, CAM], [Math.sin(ang), -Math.cos(ang)], 'air', 1, 0);
}
const set = scene(EMPTY), wall = BOTTLE.filter((s) => Math.abs(s.r0 - s.r1) < 1e-9 && s.y1 - s.y0 > 7);
for (const x of [0, 1, 1.7, 1.95, 2.05, 2.12]) {
  const { o, d } = cameraRay(x, 6.5); // camera height: the ray stays horizontal
  near(trace(o, d, set, { segs: wall }).radiance[0], flat(x, EMPTY.card * FRAME.halfH * FRAME.aspect * (79.95 / 60)), 1e-6, `2D agreement at x=${x}`);
}

// Liquid: straight through the middle, the colour must follow Beer-Lambert over the liquid's width.
const amber = scene({ ...DEFAULTS, liquid: 'amber' });
const main = trace([0, 4, 60], [0, 0, -1], amber).radiance;
near(main[2] / main[0], Math.exp(-(0.24 - 0.012) * 2 * (2.17 - WALL)), 0.02, 'absorption through the liquid');

// The liquid's surface faces up: a ray falling on it bends towards the vertical.
const surface = BOTTLE.filter((s) => s.type === SURFACE);
for (const r of [0, 1, 1.8]) {
  const h = hitBottle([r, 12, 0], [0, -1, 0], surface, 1e-6, true);
  assert.ok(h && h.g[1] > 0 && h.n[1] > 0, `surface normal points up at r=${r}`);
}
// The meniscus climbs from the flat surface and ends on the glass.
const ends = surface.flatMap((s) => [[s.r0, s.y0], [s.r1, s.y1]]);
const top = ends.reduce((a, b) => (b[1] > a[1] ? b : a));
near(top[1], WET_TOP, 1e-6, 'meniscus height');
near(hitBottle([0, top[1], 0], [1, 0, 0]).t, top[0], 1e-9, 'meniscus meets the inner wall');
for (const [r, y] of ends) assert.ok(r <= hitBottle([0, y, 0], [1, 0, 0]).t + 1e-9, 'the liquid never enters the glass');

// Priority and topology: along any ray, the medium left at one surface must be the medium
// met at the next. A gap, an overlap, a flipped normal or a wrong rule breaks the chain.
let seed = 1;
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const refract = (d, n, eta, cosI, cosT) => norm([0, 1, 2].map((i) => eta * d[i] + (eta * cosI - cosT) * n[i]));
let checked = 0, broken = 0;
for (let ray = 0; ray < 40000; ray++) {
  let { o, d } = cameraRay(random() * 4.4 - 2.2, ray % 2 ? random() * 12.4 : 9.2 + random() * 1.2); // half at the fill line
  let medium = 1;
  for (let bounce = 0; bounce < 30; bounce++) {
    const h = hitBottle(o, d, BOTTLE, 1e-6, true);
    if (!h || h.type === OPAQUE) break;
    const p = [0, 1, 2].map((i) => o[i] + d[i] * h.t);
    const along = d[0] * h.g[0] + d[1] * h.g[1] + d[2] * h.g[2] > 0;
    const [n1, n2] = indices(h, p[1], along, true);
    checked++;
    if (n1 !== medium) { broken++; break; }
    const n = shadingNormal(h, d, along);
    const cosI = -(d[0] * n[0] + d[1] * n[1] + d[2] * n[2]);
    const { F, cosT } = fresnel(cosI, n1, n2);
    if (random() < F) d = reflect(d, n);
    else { d = refract(d, n, n1 / n2, cosI, cosT); medium = n2; }
    o = p;
  }
}
console.log(`medium continuity: ${broken} breaks in ${checked} surface hits`);
assert.ok(broken / checked < 2e-4, 'media are continuous');

console.log('optics checks passed');
