'use client';

import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  loadReadingProgress,
  normalizeKbUrl,
  PROGRESS_EVENT,
  recordPageVisit,
  setPageCompleted,
  type Pillar,
} from '@/lib/reading-progress';

export function ReadingTracker({
  url,
  title,
  pillar,
  section,
  trackProgress = true,
}: {
  url: string;
  title: string;
  pillar: Pillar;
  section?: string;
  trackProgress?: boolean;
}) {
  const normalizedUrl = normalizeKbUrl(url);
  const [completed, setCompleted] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const autoMarkedRef = useRef(false);

  useEffect(() => {
    const sync = () => {
      const state = loadReadingProgress();
      setCompleted(state.completed.includes(normalizedUrl));
    };
    sync();

    if (!trackProgress) return;

    recordPageVisit({
      url: normalizedUrl,
      title,
      pillar,
      section,
      scrollPct: 0,
    });

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.round((window.scrollY / maxScroll) * 100));
        setScrollPct(pct);

        if (doc.scrollHeight > window.innerHeight + 120) {
          recordPageVisit({
            url: normalizedUrl,
            title,
            pillar,
            section,
            scrollPct: pct,
          });
          if (pct >= 80 && !autoMarkedRef.current) {
            autoMarkedRef.current = true;
            setPageCompleted(normalizedUrl, true);
            setCompleted(true);
          }
        }
      });
    };

    const onProgressEvent = () => sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener(PROGRESS_EVENT, onProgressEvent);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener(PROGRESS_EVENT, onProgressEvent);
    };
  }, [normalizedUrl, title, pillar, section, trackProgress]);

  if (!trackProgress) return null;

  function toggleCompleted() {
    const next = !completed;
    setPageCompleted(normalizedUrl, next);
    setCompleted(next);
  }

  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-fd-border bg-fd-card px-4 py-3 text-sm">
      <div className="flex items-center gap-2.5">
        <span
          className={`h-2.5 w-2.5 shrink-0 rounded-full ${
            completed ? 'bg-emerald-500' : 'bg-amber-500/80'
          }`}
        />
        <span className="text-xs font-medium text-fd-muted-foreground">
          {completed
            ? 'Marked as read in your Knowledge Wheel'
            : scrollPct > 5
              ? `Reading progress: ${scrollPct}%`
              : 'Saved to Continue Reading'}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleCompleted}
          className={`inline-flex min-h-9 items-center rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
            completed
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-fd-border bg-fd-background text-fd-foreground hover:bg-fd-accent'
          }`}
        >
          {completed ? <><Check className="mr-1 inline size-3.5 align-[-2px]" aria-hidden />Read</> : 'Mark as read'}
        </button>
        <Link
          href="/"
          className="inline-flex min-h-9 items-center rounded-lg border border-fd-border bg-fd-background px-3 py-1.5 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
        >
          Home Hub
        </Link>
      </div>
    </div>
  );
}
