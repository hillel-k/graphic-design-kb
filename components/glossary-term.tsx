'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GLOSSARY } from '../lib/glossary-data';
import { useBackToClose } from '../lib/use-back-to-close';

export function GlossaryTerm({ id, children }: { id: string; children?: React.ReactNode }) {
  const entry = GLOSSARY[id];
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useBackToClose(open, () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: Event) => {
      const t = e.target as Node;
      if (sheet.current?.contains(t) || btn.current?.contains(t)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!entry) return <>{children}</>;
  const q = encodeURIComponent(`${entry.term} graphic design`);

  return (
    <>
      <button
        ref={btn}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="cursor-help border-b border-dotted border-fd-muted-foreground bg-transparent p-0 font-[inherit] text-inherit hover:border-fd-foreground"
      >
        {children}
      </button>
      {open &&
        createPortal(
          <div
            ref={sheet}
            role="dialog"
            aria-label={`Definition: ${entry.term}`}
            className="fixed inset-x-0 bottom-0 z-[100] max-h-[70dvh] overflow-y-auto rounded-t-2xl border border-fd-border bg-fd-popover p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm text-fd-popover-foreground shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[24rem] sm:rounded-2xl"
          >
            <div className="mb-2 flex items-start justify-between gap-3">
              <div className="text-base font-semibold">{entry.term}</div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close definition"
                className="-mr-1 -mt-1 rounded-md px-2 py-1 text-lg leading-none text-fd-muted-foreground hover:text-fd-foreground"
              >
                ×
              </button>
            </div>
            <p className="my-1.5 leading-relaxed">{entry.def}</p>
            <p className="my-1.5 leading-relaxed">
              <span className="font-semibold">Remember: </span>
              {entry.remember}
            </p>
            <p className="my-1.5 leading-relaxed text-fd-muted-foreground">
              <span className="font-semibold text-fd-foreground">Example: </span>
              {entry.example}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <a
                href={`https://www.google.com/search?q=${q}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1.5 font-medium hover:bg-fd-accent"
              >
                Search Google ↗
              </a>
              <Link
                href="/reference/glossary"
                className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1.5 font-medium hover:bg-fd-accent"
              >
                Full glossary
              </Link>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
