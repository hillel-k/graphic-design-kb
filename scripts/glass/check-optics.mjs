// Known-answer tests for lib/glass/engine.ts.  Run: node scripts/glass/check-optics.mjs
import assert from 'node:assert/strict';
import { BOTTLE, DEFAULTS, OUTER, INNER, IOR, fresnel, hitBottle, scene, trace, cameraRay } from '../../lib/glass/engine.ts';

const near = (a, b, tol, what) => assert.ok(Math.abs(a - b) <= tol, `${what}: ${a} vs ${b}`);

near(fresnel(1, 1, IOR).F, 0.04, 1e-12, 'head-on reflectance');
const critical = Math.asin(1 / IOR);
assert.equal(fresnel(Math.cos(critical + 1e-6), IOR, 1).F, 1, 'total reflection past 41.8 degrees');
assert.ok(fresnel(Math.cos(critical - 1e-3), IOR, 1).F < 1, 'some light leaves below 41.8 degrees');

// Every ray must end somewhere: nothing leaks through a seam of the profile.
let worst = 0;
const sc = scene(DEFAULTS);
for (let y = 0.05; y < 9; y += 0.05) {
  for (let x = -3.05; x <= 3.05; x += 0.05) {
    const { o, d } = cameraRay(x, y);
    const r = trace(o, d, sc, { cutoff: 1e-6, maxBounce: 60 });
    const total = r.paths.reduce((s, p) => s + p.weight, 0) + r.dropped;
    worst = Math.max(worst, Math.abs(total - 1));
  }
}
near(worst, 0, 1e-9, 'energy conservation');

// Wall thickness, measured by rays.
const a = hitBottle([-10, 4, 0], [1, 0, 0]);
const b = hitBottle([-3, 4, 0], [1, 0, 0]);
assert.equal(a.type, OUTER); assert.equal(b.type, INNER);
near(a.t, 7, 1e-9, 'outer radius'); near(b.t, 0.25, 1e-9, 'wall');

// A straight cylinder wall seen side on must match an independent 2D trace.
function flat(u, half) {
  const R = 3, Ri = 2.75, CAM = 60, BG = 20;
  const go = (p, d, med, w, depth) => {
    if (w < 0.001 || depth > 24) return 0;
    let best = null;
    for (const r of [R, Ri]) {
      const b = p[0] * d[0] + p[1] * d[1], c = p[0] ** 2 + p[1] ** 2 - r * r, q = b * b - c;
      if (q < 0) continue;
      for (const t of [-b - Math.sqrt(q), -b + Math.sqrt(q)]) if (t > 1e-6 && (!best || t < best.t)) { best = { t, r }; break; }
    }
    if (!best) {
      if (d[1] >= 0) return w * 0.012;
      const x = p[0] + (d[0] * (-BG + 0.05 - p[1])) / d[1];
      return w * (Math.abs(x) < half ? 0.9 : 0.012);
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
const set = scene(DEFAULTS), wall = BOTTLE.filter((s) => s.r0 === s.r1 && (s.r0 === 3 || s.r0 === 2.75));
for (const x of [0, 1.5, 2.4, 2.7, 2.85, 2.94]) {
  const { o, d } = cameraRay(x, 5.5); // camera height: the ray stays horizontal
  near(trace(o, d, set, { segs: wall }).radiance[0], flat(x, DEFAULTS.card * 3 * (80 / 60)), 1e-6, `2D agreement at x=${x}`);
}

// Liquid: straight through the middle, the colour must follow Beer-Lambert over the 5.5 cm of liquid.
const amber = scene({ ...DEFAULTS, liquid: 'amber' });
const main = trace([0, 4, 60], [0, 0, -1], amber).radiance;
near(main[2] / main[0], Math.exp(-(0.24 - 0.012) * 5.5), 0.02, 'absorption through the liquid');

console.log('optics checks passed');
