import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const OUT_DIR = path.resolve(process.cwd(), 'out');
const BASE_PATH =
  process.env.NETLIFY === 'true'
    ? ''
    : (process.env.NEXT_PUBLIC_BASE_PATH ?? '/graphic-design-kb');

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

if (!fs.existsSync(OUT_DIR)) {
  console.error('out/ directory not found — run next build first.');
  process.exit(1);
}

const files = walk(OUT_DIR);
const urlSet = new Set();

for (const file of files) {
  const rel = path.relative(OUT_DIR, file).replace(/\\/g, '/');

  // Skip social OG images, llms dumps, 404, and sw.js itself
  if (
    rel.startsWith('og/') ||
    rel.startsWith('llms') ||
    rel === '404.html' ||
    rel === '404/index.html' ||
    rel === 'sw.js' ||
    rel === 'version.json' ||
    rel === '.nojekyll' ||
    rel.endsWith('.map') ||
    // Large picture library: cached when viewed, not up front
    rel.startsWith('images/library/') ||
    rel.startsWith('videos/') ||
    rel.startsWith('images/game/') ||
    rel.startsWith('images/guerlain/') ||
    rel.startsWith('images/brief/')
  ) {
    continue;
  }

  if (rel === 'index.html') {
    urlSet.add(`${BASE_PATH}/`);
  } else if (rel.endsWith('/index.html')) {
    urlSet.add(`${BASE_PATH}/${rel.slice(0, -'index.html'.length)}`);
  } else {
    urlSet.add(`${BASE_PATH}/${rel}`);
  }
}

const precacheUrls = Array.from(urlSet).sort();
const hash = crypto
  .createHash('sha256')
  .update(JSON.stringify(precacheUrls) + Date.now())
  .digest('hex')
  .slice(0, 10);

const swSource = `// Auto-generated offline Service Worker for Graphic Design KB
const CACHE_NAME = 'gd-kb-${hash}';
const PRECACHE_URLS = ${JSON.stringify(precacheUrls, null, 2)};

async function precacheAll() {
  const cache = await caches.open(CACHE_NAME);
  // Four at a time: asking for a thousand files at once stalls a phone.
  const queue = [...PRECACHE_URLS];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let url = queue.shift(); url; url = queue.shift()) {
        try {
          const res = await fetch(url, { cache: 'reload' });
          if (res.ok) await cache.put(url, res);
        } catch {
          // Ignore transient individual failures during background precache
        }
      }
    })
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheAll().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('gd-kb-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CACHE_ALL') {
    event.waitUntil(
      precacheAll().then(() => {
        event.ports[0]?.postMessage({ ok: true, count: PRECACHE_URLS.length });
      })
    );
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Videos stream in byte ranges, which the cache cannot store
  if (url.pathname.includes('/videos/')) return;

  const isStaticAsset =
    url.pathname.includes('/_next/static/') ||
    url.pathname.includes('/images/') ||
    url.pathname.includes('/icons/');

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first with cache fallback for HTML, RSC payloads, and static search index
  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(request, copy));
        }
        return res;
      })
      .catch(async () => {
        const direct = await caches.match(request);
        if (direct) return direct;
        // Handle missing trailing slash when offline
        if (!url.pathname.endsWith('/')) {
          const withSlash = await caches.match(url.pathname + '/');
          if (withSlash) return withSlash;
        }
        // Fallback to cached track index if navigating offline
        if (request.mode === 'navigate') {
          if (url.pathname.includes('/visual')) {
            return (
              (await caches.match('${BASE_PATH}/visual/')) ||
              (await caches.match('${BASE_PATH}/'))
            );
          }
          if (url.pathname.includes('/reference')) {
            return (
              (await caches.match('${BASE_PATH}/reference/')) ||
              (await caches.match('${BASE_PATH}/'))
            );
          }
          if (url.pathname.includes('/photography')) {
            return (
              (await caches.match('${BASE_PATH}/photography/')) ||
              (await caches.match('${BASE_PATH}/'))
            );
          }
          return (await caches.match('${BASE_PATH}/docs/')) || (await caches.match('${BASE_PATH}/'));
        }
        return new Response('Offline', { status: 503 });
      })
  );
});
`;

fs.writeFileSync(path.join(OUT_DIR, 'sw.js'), swSource, 'utf8');

const manifestPath = path.join(OUT_DIR, 'manifest.webmanifest');
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  manifest.start_url = `${BASE_PATH}/`;
  manifest.scope = `${BASE_PATH}/`;
  if (Array.isArray(manifest.icons)) {
    manifest.icons = manifest.icons.map((icon) => ({
      ...icon,
      src: `${BASE_PATH}/icons/${path.basename(icon.src)}`,
    }));
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
}

function git(cmd, fallback) {
  try {
    return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || fallback;
  } catch {
    return fallback;
  }
}
const versionInfo = {
  sha: (process.env.GITHUB_SHA || git('git rev-parse HEAD', 'dev')).slice(0, 7),
  build: git('git rev-list --count HEAD', '0'),
};
fs.writeFileSync(path.join(OUT_DIR, 'version.json'), JSON.stringify(versionInfo) + '\n', 'utf8');

console.log(`Generated out/sw.js with ${precacheUrls.length} precached URLs (${CACHE_NAME_LOG()})`);

function CACHE_NAME_LOG() {
  return `gd-kb-${hash}`;
}
