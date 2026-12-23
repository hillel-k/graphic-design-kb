// One-password lock for the whole site. The password is the SITE_PASSWORD
// environment variable in Netlify, never in this repository. Logging in sets a
// cookie for a year; changing the password logs every device out.

const COOKIE = 'kb_gate';
const YEAR = 60 * 60 * 24 * 365;

async function sign(password) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(password), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(COOKIE));
  return Array.from(new Uint8Array(mac), (b) => b.toString(16).padStart(2, '0')).join('');
}

function page(message, status) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Log in</title><style>
:root{color-scheme:light dark}body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px system-ui,sans-serif}
form{display:grid;gap:12px;width:min(320px,calc(100vw - 48px))}h1{font-size:20px;margin:0}p{margin:0;font-size:14px}
input,button{font:inherit;padding:10px 12px;border-radius:8px;border:1px solid #8886}
button{background:CanvasText;color:Canvas;cursor:pointer}
</style></head><body><form method="post" action="/__login"><h1>Graphic Design KB</h1>
${message ? `<p role="alert">${message}</p>` : ''}
<input type="password" name="password" autocomplete="current-password" aria-label="Password" placeholder="Password" required autofocus>
<button type="submit">Log in</button></form></body></html>`;
  return new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

export default async function gate(request) {
  const password = Netlify.env.get('SITE_PASSWORD');
  // No password set: stay closed rather than serve the site to everyone.
  if (!password) return page('Set SITE_PASSWORD in Netlify, then redeploy.', 503);

  const token = await sign(password);
  const url = new URL(request.url);

  if (url.pathname === '/__login' && request.method === 'POST') {
    const form = await request.formData().catch(() => null);
    const given = String(form?.get('password') ?? '');
    if (given && (await sign(given)) === token) {
      return new Response(null, {
        status: 303,
        headers: {
          location: '/',
          'set-cookie': `${COOKIE}=${token}; Path=/; Max-Age=${YEAR}; HttpOnly; Secure; SameSite=Lax`,
          'cache-control': 'no-store',
        },
      });
    }
    // Slow down guessing a little.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return page('Wrong password.', 401);
  }

  const cookies = (request.headers.get('cookie') ?? '').split(/;\s*/);
  if (cookies.includes(`${COOKIE}=${token}`)) return; // continue to the site
  return page('', 401);
}

export const config = {
  path: '/*',
  // The phone fetches these without cookies when installing the app.
  excludedPath: ['/manifest.webmanifest', '/icons/*'],
};
