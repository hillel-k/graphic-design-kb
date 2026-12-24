'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  clearReadingProgress,
  loadReadingProgress,
  PROGRESS_EVENT,
  type Pillar,
  type ReadingProgressState,
} from '@/lib/reading-progress';

export interface WheelCounts {
  printUrls: string[];
  visualUrls: string[];
  photoUrls: string[];
}

// One equal third of the wheel per track, in this order.
const PILLARS: { id: Pillar; label: string; short: string; stroke: string; dot: string; href: string }[] = [
  { id: 'visual', label: 'Visual Direction', short: 'Visual', stroke: '#38bdf8', dot: 'bg-sky-400', href: '/visual' },
  { id: 'photo', label: 'Product Photography', short: 'Photo', stroke: '#34d399', dot: 'bg-emerald-400', href: '/photography' },
  { id: 'print', label: 'Print & Prepress', short: 'Print', stroke: '#f59e0b', dot: 'bg-amber-500', href: '/docs' },
];
const PILLAR = Object.fromEntries(PILLARS.map((p) => [p.id, p])) as Record<Pillar, (typeof PILLARS)[number]>;

function KnowledgeWheelSvg({ ratios, overallPct }: { ratios: Record<Pillar, number>; overallPct: number }) {
  // Circle centred at (40,40), r=31. Each track gets a 106° arc with a gap between arcs.
  const r = 31;
  const circ = 2 * Math.PI * r;
  const span = circ * (106 / 360);

  return (
    <svg
      viewBox="0 0 80 80"
      className="h-16 w-16 shrink-0"
      role="img"
      aria-label={`Knowledge Wheel progress: ${overallPct}% across three tracks`}
    >
      {PILLARS.map((p, k) => {
        const fill = span * Math.min(1, Math.max(0, ratios[p.id]));
        const arc = {
          cx: 40,
          cy: 40,
          r,
          fill: 'none',
          strokeWidth: 6,
          strokeLinecap: 'round' as const,
          transform: `rotate(${k * 120 - 83} 40 40)`,
        };
        return (
          <g key={p.id}>
            <circle {...arc} stroke="currentColor" strokeDasharray={`${span} ${circ}`} className="text-fd-muted" />
            {fill > 0.5 && <circle {...arc} stroke={p.stroke} strokeDasharray={`${fill} ${circ}`} />}
          </g>
        );
      })}
      <text x="40" y="43" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-fd-foreground">
        {overallPct}%
      </text>
    </svg>
  );
}

export function HomeHub({ printUrls, visualUrls, photoUrls }: WheelCounts) {
  const [progress, setProgress] = useState<ReadingProgressState>({
    lastByPillar: {},
    completed: [],
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(loadReadingProgress());
    sync();
    setHydrated(true);

    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const stats = useMemo(() => {
    const completedSet = new Set(progress.completed);
    const urls: Record<Pillar, string[]> = { visual: visualUrls, photo: photoUrls, print: printUrls };
    const counts = {} as Record<Pillar, { done: number; total: number }>;
    const ratios = {} as Record<Pillar, number>;
    let done = 0;
    let total = 0;
    for (const { id } of PILLARS) {
      const n = urls[id].filter((u) => completedSet.has(u)).length;
      counts[id] = { done: n, total: urls[id].length };
      ratios[id] = urls[id].length ? n / urls[id].length : 0;
      done += n;
      total += urls[id].length;
    }
    return { counts, ratios, done, total, overallPct: total ? Math.round((done / total) * 100) : 0 };
  }, [progress.completed, printUrls, visualUrls, photoUrls]);

  const last = hydrated ? progress.lastVisited : undefined;
  // The most recently read page among the other tracks.
  const otherLast = last
    ? Object.values(progress.lastByPillar)
        .filter((e) => e && e.pillar !== last.pillar)
        .sort((a, b) => b!.updatedAt - a!.updatedAt)[0]
    : undefined;
  const isLastDone = last ? progress.completed.includes(last.url) : false;

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 pt-8 pb-24 sm:px-6 sm:pt-14">
      {/* Compact Header */}
      <header className="mb-5">
        <p className="text-[11px] font-medium uppercase tracking-widest text-fd-muted-foreground">
          Knowledge Wheel · EN / FR · Offline
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-fd-foreground sm:text-3xl">
          Design KB
        </h1>
      </header>

      {/* Single Focal Card: Continue Reading + Equal Wheel Progress */}
      <section className="rounded-2xl border border-fd-border bg-fd-card p-5 shadow-xs">
        <div className="flex items-center gap-4 border-b border-fd-border pb-4">
          <KnowledgeWheelSvg
            ratios={hydrated ? stats.ratios : { visual: 0, photo: 0, print: 0 }}
            overallPct={hydrated ? stats.overallPct : 0}
          />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-fd-foreground">
              Wheel of Knowledge ({hydrated ? stats.done : 0}/{stats.total} read)
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-fd-muted-foreground">
              {PILLARS.map((p) => (
                <span key={p.id} className="inline-flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${p.dot}`} />
                  {p.short} {hydrated ? stats.counts[p.id].done : 0}/{stats.counts[p.id].total}
                </span>
              ))}
            </div>
          </div>
        </div>

        {last ? (
          <div className="mt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-fd-foreground">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${PILLAR[last.pillar].dot}`}
                />
                {PILLAR[last.pillar].label}
              </span>
              <span className="text-[11px] text-fd-muted-foreground">
                {isLastDone
                  ? 'Completed'
                  : last.scrollPct > 0
                    ? `${last.scrollPct}% scrolled`
                    : 'Last opened'}
              </span>
            </div>

            <h2 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-fd-foreground">
              {last.title}
            </h2>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-fd-muted">
              <div
                className="h-full rounded-full bg-fd-primary transition-all duration-200"
                style={{ width: `${isLastDone ? 100 : Math.max(8, last.scrollPct)}%` }}
              />
            </div>

            <div className="mt-4 flex items-center gap-2">
              <Link
                href={last.url}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-fd-primary px-4 text-sm font-semibold text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
              >
                Continue reading →
              </Link>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Erase your reading progress on this device?')) setProgress(clearReadingProgress());
                }}
                title="Reset saved reading progress"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-fd-border px-3 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
              >
                Reset
              </button>
            </div>

            {otherLast && (
              <Link
                href={otherLast.url}
                className="mt-3 block truncate text-xs text-fd-muted-foreground transition-colors hover:text-fd-foreground"
              >
                Also in {PILLAR[otherLast.pillar].label}: <span className="underline">{otherLast.title}</span> →
              </Link>
            )}
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-sm text-fd-muted-foreground">
              Pick a section below. Your reading progress saves on this device.
            </p>
          </div>
        )}
      </section>

      <Link
        href="/reference"
        className="mt-4 flex min-h-12 items-center justify-between rounded-xl border border-fd-border bg-fd-card px-4 py-3 transition-colors hover:bg-fd-accent/50"
      >
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-400" />
          <div>
            <div className="text-sm font-semibold text-fd-foreground">Reference</div>
            <div className="text-xs text-fd-muted-foreground">Glossary · Books · Campaigns · Artists</div>
          </div>
        </div>
        <span className="text-xs font-medium text-fd-muted-foreground">→</span>
      </Link>

      {/* Games stand apart from reading: nothing here counts as a page read. */}
      <Link
        href="/games"
        className="mt-4 flex min-h-12 items-center justify-between rounded-xl border border-fd-border bg-fd-card px-4 py-3 transition-colors hover:bg-fd-accent/50"
      >
        <div>
          <div className="text-sm font-semibold text-fd-foreground">Games</div>
          <div className="text-xs text-fd-muted-foreground">Train your eye · Read the light · Balance it</div>
        </div>
        <span className="text-xs font-medium text-fd-muted-foreground">→</span>
      </Link>

      {/* Quick Links */}
      <nav aria-label="Sections" className="mt-4">
        <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-fd-muted-foreground">
          Sections
        </div>

        {/* Three equal disciplines */}
        <div className="grid grid-cols-1 gap-2">
          <Link
            href="/visual"
            className="flex min-h-12 items-center justify-between rounded-xl border border-fd-border bg-fd-card px-4 py-3 transition-colors hover:bg-fd-accent/50"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-sky-400" />
              <div>
                <div className="text-sm font-semibold text-fd-foreground">Visual Direction</div>
                <div className="text-xs text-fd-muted-foreground">
                  Notan · Optics · ACES · Motion
                </div>
              </div>
            </div>
            <span className="text-xs font-medium text-fd-muted-foreground">→</span>
          </Link>

          <Link
            href="/photography"
            className="flex min-h-12 items-center justify-between rounded-xl border border-fd-border bg-fd-card px-4 py-3 transition-colors hover:bg-fd-accent/50"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
              <div>
                <div className="text-sm font-semibold text-fd-foreground">Product Photography</div>
                <div className="text-xs text-fd-muted-foreground">Light · Materials · Texture</div>
              </div>
            </div>
            <span className="text-xs font-medium text-fd-muted-foreground">→</span>
          </Link>

          <Link
            href="/docs"
            className="flex min-h-12 items-center justify-between rounded-xl border border-fd-border bg-fd-card px-4 py-3 transition-colors hover:bg-fd-accent/50"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500" />
              <div>
                <div className="text-sm font-semibold text-fd-foreground">Print &amp; Prepress</div>
                <div className="text-xs text-fd-muted-foreground">
                  CMYK · Packaging · InDesign · AI
                </div>
              </div>
            </div>
            <span className="text-xs font-medium text-fd-muted-foreground">→</span>
          </Link>        </div>

        {/* Compact Utility Links */}
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Link
            href="/reference/checklists/pre-render-visual-audit"
            className="flex min-h-11 items-center justify-between rounded-xl border border-fd-border bg-fd-background px-3.5 py-2 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Visual Audit</span>
            <span className="text-fd-muted-foreground">→</span>
          </Link>
          <Link
            href="/reference/checklists/pre-export-packaging"
            className="flex min-h-11 items-center justify-between rounded-xl border border-fd-border bg-fd-background px-3.5 py-2 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Packaging Checklist</span>
            <span className="text-fd-muted-foreground">→</span>
          </Link>
          <Link
            href="/reference/glossary"
            className="flex min-h-11 items-center justify-between rounded-xl border border-fd-border bg-fd-background px-3.5 py-2 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Glossary</span>
            <span className="text-fd-muted-foreground">→</span>
          </Link>
          <Link
            href="/reference/books"
            className="flex min-h-11 items-center justify-between rounded-xl border border-fd-border bg-fd-background px-3.5 py-2 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Books</span>
            <span className="text-fd-muted-foreground">→</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
