'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function PwaRegister() {
  const pathname = usePathname();
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [swReady, setSwReady] = useState(false);
  const [offlineSaved, setOfflineSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setIsOffline(!navigator.onLine);

    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker
        .register(`${basePath}/sw.js`, { scope: `${basePath}/` })
        .then((reg) => {
          setSwReady(true);
          if (reg.active) {
            setOfflineSaved(true);
          }
          reg.addEventListener('updatefound', () => {
            const worker = reg.installing;
            worker?.addEventListener('statechange', () => {
              if (worker.state === 'activated') {
                setOfflineSaved(true);
              }
            });
          });
        })
        .catch(() => {
          // Ignore registration errors in unsupported contexts
        });
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  async function handleInstall() {
    if (!installEvent) return;
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === 'accepted') {
      setInstallEvent(null);
    }
  }

  async function handleSaveOffline() {
    if (!('serviceWorker' in navigator)) return;
    setSaving(true);
    try {
      const reg = await navigator.serviceWorker.ready;
      if (reg.active) {
        await new Promise<void>((resolve) => {
          const channel = new MessageChannel();
          channel.port1.onmessage = () => resolve();
          reg.active!.postMessage({ type: 'CACHE_ALL' }, [channel.port2]);
          setTimeout(resolve, 12000);
        });
        setOfflineSaved(true);
      }
    } finally {
      setSaving(false);
    }
  }

  // Keep the pill off reading pages, where it covers text; offline is still shown.
  if (dismissed || (!installEvent && !swReady && !isOffline) || (pathname !== '/' && !isOffline)) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-background/95 px-2.5 py-1.5 text-xs shadow-sm backdrop-blur">
      {isOffline && (
        <span className="inline-flex items-center gap-1.5 px-1.5 font-medium text-fd-foreground">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          Offline
        </span>
      )}

      {swReady && !isOffline && (
        <button
          type="button"
          onClick={handleSaveOffline}
          disabled={saving}
          title="Download all pages, images, and search index for offline reading"
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground disabled:opacity-50"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              offlineSaved ? 'bg-emerald-500' : 'bg-fd-muted-foreground/50'
            }`}
          />
          {saving ? 'Saving...' : offlineSaved ? 'Offline Ready' : 'Save Offline'}
        </button>
      )}

      {installEvent && (
        <button
          type="button"
          onClick={handleInstall}
          className="rounded-full bg-fd-primary px-2.5 py-0.5 font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
        >
          Install App
        </button>
      )}

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss offline status"
        className="ml-0.5 rounded-full px-1 text-fd-muted-foreground hover:text-fd-foreground"
      >
        ×
      </button>
    </div>
  );
}
