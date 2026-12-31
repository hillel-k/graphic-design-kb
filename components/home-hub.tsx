'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { loadReadingProgress, PROGRESS_EVENT, type Pillar } from '@/lib/reading-progress';

export interface WheelCounts {
  printUrls: string[];
  visualUrls: string[];
  photoUrls: string[];
}

// The three slices of knowledge, one card each.
const TRACKS: { id: Pillar; title: string; text: string; bar: string; href: string }[] = [
  { id: 'visual', title: 'Visual Direction', text: 'Composition, optics, colour, motion', bar: 'bg-sky-400', href: '/visual' },
  { id: 'photo', title: 'Product Photography', text: 'Light, materials, texture', bar: 'bg-emerald-400', href: '/photography' },
  { id: 'print', title: 'Print & Prepress', text: 'CMYK, packaging, InDesign, AI', bar: 'bg-amber-500', href: '/docs' },
];

const MORE = [
  { href: '/reference', title: 'Reference', text: 'Library, campaigns, glossary' },
  { href: '/games', title: 'Games', text: 'Train your eye' },
];

const CARD = 'rounded-2xl border border-fd-border bg-fd-card transition-colors hover:border-fd-foreground/40 active:bg-fd-accent';

export function HomeHub({ printUrls, visualUrls, photoUrls }: WheelCounts) {
  // Empty on the server and on the first paint, then what this device has read.
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setCompleted(loadReadingProgress().completed);
    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const read = new Set(completed);
  const urls: Record<Pillar, string[]> = { visual: visualUrls, photo: photoUrls, print: printUrls };

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-3 px-4 py-8">
      <h1 className="sr-only">Design KB</h1>

      {TRACKS.map((t) => {
        const total = urls[t.id].length;
        const done = urls[t.id].filter((u) => read.has(u)).length;
        return (
          <Link key={t.id} href={t.href} className={`${CARD} block p-5`}>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-semibold tracking-tight text-fd-foreground">{t.title}</h2>
              <span className="shrink-0 text-xs tabular-nums text-fd-muted-foreground">
                {done}/{total}
                <span className="sr-only"> pages read</span>
              </span>
            </div>
            <p className="mt-1 text-sm text-fd-muted-foreground">{t.text}</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-fd-muted" aria-hidden>
              {/* A small stub at zero keeps each track's colour in view. */}
              <div className={`h-full rounded-full ${t.bar}`} style={{ width: `${Math.max(4, total ? (done / total) * 100 : 0)}%` }} />
            </div>
          </Link>
        );
      })}

      <div className="grid grid-cols-2 gap-3">
        {MORE.map((m) => (
          <Link key={m.href} href={m.href} className={`${CARD} p-4`}>
            <h2 className="text-base font-semibold text-fd-foreground">{m.title}</h2>
            <p className="mt-1 text-xs text-fd-muted-foreground">{m.text}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
