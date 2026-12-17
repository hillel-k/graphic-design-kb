'use client';

import { useEffect, useState } from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const SHA = process.env.NEXT_PUBLIC_BUILD_SHA || 'dev';
const NUM = process.env.NEXT_PUBLIC_BUILD_NUMBER || '0';
const TIME = process.env.NEXT_PUBLIC_BUILD_TIME || '';

/** Shows which build you are on, whether a newer one exists, and a tiny hard-refresh button. */
export function VersionBadge() {
  const [when, setWhen] = useState('');
  const [latest, setLatest] = useState<{ sha: string; build: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (TIME) {
      const d = new Date(TIME);
      setWhen(d.toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
    }
    if (process.env.NODE_ENV !== 'production') return;
    fetch(`${basePath}/version.json?t=${Date.now()}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => j && setLatest(j))
      .catch(() => {});
  }, []);

  const outdated = !!latest && latest.sha !== SHA;

  async function refresh() {
    setBusy(true);
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k.startsWith('gd-kb-')).map((k) => caches.delete(k)));
      }
    } finally {
      const url = new URL(window.location.href);
      url.searchParams.set('r', Date.now().toString(36));
      window.location.replace(url.toString());
    }
  }

  return (
    <div className="flex items-center gap-2 px-1 pb-1 text-[11px] text-fd-muted-foreground">
      <button
        type="button"
        onClick={refresh}
        disabled={busy}
        aria-label="Refresh: clear the offline cache and reload the latest version"
        title="Refresh to the latest version"
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-fd-border text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground disabled:opacity-50"
      >
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={busy ? 'animate-spin' : ''}>
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <path d="M21 3v6h-6" />
        </svg>
      </button>
      <span
        className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${outdated ? 'bg-amber-500' : 'bg-emerald-500'}`}
        aria-hidden
      />
      <span className="min-w-0 flex-1 truncate font-mono" title={`Build ${NUM} · ${SHA}${TIME ? ` · ${TIME}` : ''}`}>
        <span className="hidden sm:inline">build </span>#{NUM} · {SHA}
        {when ? <span className="hidden sm:inline">{` · ${when}`}</span> : null}
        {outdated ? ' · update' : ''}
      </span>
    </div>
  );
}
