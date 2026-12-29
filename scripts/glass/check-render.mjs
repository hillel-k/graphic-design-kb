// The WebGL shader must draw what the TypeScript engine computes.
// Run: node scripts/glass/check-render.mjs   (needs Playwright with Chromium)
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire, stripTypeScriptTypes } from 'node:module';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

const root = new URL('../../', import.meta.url);
const js = (path) => stripTypeScriptTypes(readFileSync(new URL(path, root), 'utf8')).replace("'../../lib/glass/engine'", "'./engine.js'");
const files = { '/engine.js': js('lib/glass/engine.ts'), '/gl.js': js('components/glass-lab/gl.ts') };

const browser = await playwright.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
page.on('console', (m) => console.log('page:', m.text()));
await page.route('http://lab/**', (r) => {
  const body = files[new URL(r.request().url()).pathname];
  r.fulfill(body ? { body, contentType: 'text/javascript' } : { body: '<canvas width="240" height="300"></canvas>', contentType: 'text/html' });
});
await page.goto('http://lab/');

const cases = {
  'bright field': {},
  'bright, wide card': { card: 1.6 },
  'dark field': { field: 'dark' },
  'amber, side cards': { liquid: 'amber', hidden: true },
  'empty, no cards': { liquid: 'none', hidden: false, side: 'off' },
};
for (const [name, change] of Object.entries(cases)) {
  const r = await page.evaluate(async (change) => {
    const E = await import('/engine.js'), G = await import('/gl.js');
    const canvas = document.querySelector('canvas');
    window.renderer ??= G.createRenderer(canvas);
    const set = E.scene({ ...E.DEFAULTS, ...change }), view = { x: 0, y: E.CAMERA.y, halfH: E.FRAME.halfH };
    await new Promise((done) => window.renderer.render(set, view, 1, done));
    const gl = canvas.getContext('webgl2'), w = canvas.width, h = canvas.height;
    const px = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const srgb = (c) => { c = Math.min(1, c); return 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055); };
    const diffs = [];
    for (let j = 1; j < h; j += 3) for (let i = 1; i < w; i += 3) {
      const k = (2 * view.halfH) / h;
      const { o, d } = E.cameraRay(view.x + (i + 0.5 - w / 2) * k, view.y + (j + 0.5 - h / 2) * k);
      diffs.push(Math.abs(srgb(E.trace(o, d, set, { cutoff: G.CUTOFF, maxBounce: 48 }).radiance[0]) - px[(j * w + i) * 4]));
    }
    diffs.sort((a, b) => a - b);
    return { n: diffs.length, mean: diffs.reduce((a, b) => a + b, 0) / diffs.length, p99: diffs[Math.floor(diffs.length * 0.99)], off: diffs.filter((d) => d > 8).length / diffs.length };
  }, change);
  console.log(`${name}: ${r.n} pixels, mean diff ${r.mean.toFixed(2)}/255, 99th percentile ${r.p99.toFixed(1)}, over 8 levels ${(r.off * 100).toFixed(2)}%`);
  assert.ok(r.mean < 1.5 && r.off < 0.02, `${name}: shader and engine disagree`);
}
await browser.close();
