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
}

function KnowledgeWheelSvg({
  printRatio,
  visualRatio,
  overallPct,
}: {
  printRatio: number;
  visualRatio: number;
  overallPct: number;
}) {
  // Circle centered at (40,40), r=31 -> circumference ≈ 194.78.
  // Equal halves: each half-wheel arc spans 170° (with tiny 10° visual gap at top/bottom)
  const r = 31;
  const circ = 2 * Math.PI * r;
  const halfSpan = circ * (166 / 360);
  const printFill = halfSpan * Math.min(1, Math.max(0, printRatio));
  const visualFill = halfSpan * Math.min(1, Math.max(0, visualRatio));

  return (
    <svg
      viewBox="0 0 80 80"
      className="h-16 w-16 shrink-0"
      role="img"
      aria-label={`Knowledge Wheel progress: ${overallPct}% across Print & Prepress and Visual Direction`}
    >
      {/* Left Half Track: Visual Direction */}
      <circle
        cx="40"
        cy="40"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${halfSpan} ${circ}`}
        transform="rotate(97 40 40)"
        className="text-fd-muted"
      />
      {/* Right Half Track: Print & Prepress */}
      <circle
        cx="40"
        cy="40"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${halfSpan} ${circ}`}
        transform="rotate(-83 40 40)"
        className="text-fd-muted"
      />

      {/* Left Half Progress: Visual Direction */}
      {visualFill > 0.5 && (
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${visualFill} ${circ}`}
          transform="rotate(97 40 40)"
        />
      )}

      {/* Right Half Progress: Print & Prepress */}
      {printFill > 0.5 && (
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="#f59e0b"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${printFill} ${circ}`}
          transform="rotate(-83 40 40)"
        />
      )}

      <text
        x="40"
        y="43"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        className="fill-fd-foreground"
      >
        {overallPct}%
      </text>
    </svg>
  );
}

const PILLAR_LABEL: Record<Pillar, string> = {
  visual: 'Visual Direction',
  print: 'Print & Prepress',
};

export function HomeHub({ printUrls, visualUrls }: WheelCounts) {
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
    const printDone = printUrls.filter((u) => completedSet.has(u)).length;
    const visualDone = visualUrls.filter((u) => completedSet.has(u)).length;
    const total = printUrls.length + visualUrls.length;
    const done = printDone + visualDone;
    return {
      printDone,
      printTotal: printUrls.length,
      visualDone,
      visualTotal: visualUrls.length,
      done,
      total,
      printRatio: printUrls.length ? printDone / printUrls.length : 0,
      visualRatio: visualUrls.length ? visualDone / visualUrls.length : 0,
      overallPct: total ? Math.round((done / total) * 100) : 0,
    };
  }, [progress.completed, printUrls, visualUrls]);

  const last = hydrated ? progress.lastVisited : undefined;
  const otherPillar: Pillar | undefined = last
    ? last.pillar === 'visual'
      ? 'print'
      : 'visual'
    : undefined;
  const otherLast = otherPillar ? progress.lastByPillar[otherPillar] : undefined;
  const isLastDone = last ? progress.completed.includes(last.url) : false;

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-14">
      {/* Compact Header */}
      <header className="mb-5">
        <p className="text-[11px] font-medium uppercase tracking-widest text-fd-muted-foreground">
          Knowledge Wheel · EN / FR · Offline
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-fd-foreground sm:text-3xl">
          Graphic Design KB
        </h1>
      </header>

      {/* Single Focal Card: Continue Reading + Equal Wheel Progress */}
      <section className="rounded-2xl border border-fd-border bg-fd-card p-5 shadow-xs">
        <div className="flex items-center gap-4 border-b border-fd-border pb-4">
          <KnowledgeWheelSvg
            printRatio={hydrated ? stats.printRatio : 0}
            visualRatio={hydrated ? stats.visualRatio : 0}
            overallPct={hydrated ? stats.overallPct : 0}
          />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-fd-foreground">
              Wheel of Knowledge ({hydrated ? stats.done : 0}/{stats.total} read)
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-fd-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                Visual {hydrated ? stats.visualDone : 0}/{stats.visualTotal}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Print {hydrated ? stats.printDone : 0}/{stats.printTotal}
              </span>
            </div>
          </div>
        </div>

        {last ? (
          <div className="mt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-fd-foreground">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    last.pillar === 'visual' ? 'bg-sky-400' : 'bg-amber-500'
                  }`}
                />
                {PILLAR_LABEL[last.pillar]}
              </span>
              <span className="text-[11px] text-fd-muted-foreground">
                {isLastDone
                  ? 'Completed ✓'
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
                onClick={() => setProgress(clearReadingProgress())}
                title="Reset saved reading progress"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-fd-border px-3 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
              >
                Reset
              </button>
            </div>

            {otherLast && otherPillar && (
              <Link
                href={otherLast.url}
                className="mt-3 block truncate text-xs text-fd-muted-foreground transition-colors hover:text-fd-foreground"
              >
                Also in {PILLAR_LABEL[otherPillar]}: <span className="underline">{otherLast.title}</span> →
              </Link>
            )}
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-sm text-fd-muted-foreground">
              Pick either spoke to begin—your reading progress and scroll bookmark save automatically on this device.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/visual"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-fd-border bg-fd-background px-3 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
              >
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                Visual
              </Link>
              <Link
                href="/docs"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-fd-border bg-fd-background px-3 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
              >
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Print
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Quick Links */}
      <nav aria-label="Quick Links" className="mt-6">
        <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-widest text-fd-muted-foreground">
          Quick Links
        </div>

        {/* Two Equal Disciplines */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Link
            href="/visual"
            className="flex min-h-12 items-center justify-between rounded-xl border border-fd-border bg-fd-card px-4 py-3 transition-colors hover:bg-fd-accent/50"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-sky-400" />
              <div>
                <div className="text-sm font-semibold text-fd-foreground">Visual Direction</div>
                <div className="text-[11px] text-fd-muted-foreground">
                  Notan · Optics · ACES · Motion
                </div>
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
                <div className="text-[11px] text-fd-muted-foreground">
                  CMYK · Packaging · InDesign · AI
                </div>
              </div>
            </div>
            <span className="text-xs font-medium text-fd-muted-foreground">→</span>
          </Link>
        </div>

        {/* Compact Utility Links */}
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Link
            href="/visual/checklists/pre-render-visual-audit"
            className="flex min-h-11 items-center justify-between rounded-xl border border-fd-border bg-fd-background px-3.5 py-2 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Visual Audit</span>
            <span className="text-fd-muted-foreground">→</span>
          </Link>
          <Link
            href="/docs/checklists/pre-export-packaging"
            className="flex min-h-11 items-center justify-between rounded-xl border border-fd-border bg-fd-background px-3.5 py-2 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Packaging Checklist</span>
            <span className="text-fd-muted-foreground">→</span>
          </Link>
          <Link
            href="/visual/resources/visual-direction-glossary"
            className="flex min-h-11 items-center justify-between rounded-xl border border-fd-border bg-fd-background px-3.5 py-2 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Visual Glossary</span>
            <span className="text-fd-muted-foreground">→</span>
          </Link>
          <Link
            href="/docs/resources/glossary-en-fr"
            className="flex min-h-11 items-center justify-between rounded-xl border border-fd-border bg-fd-background px-3.5 py-2 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Print Glossary</span>
            <span className="text-fd-muted-foreground">→</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
