'use client';

/* One Filter button for a long list: the choices sit in a sheet, what is on stays visible above the list. */
import { useCallback, useRef, useState } from 'react';
import { ListFilter, X } from 'lucide-react';
import { useBackToClose } from '@/lib/use-back-to-close';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';

export function FilterSheet({ active, results, onReset, children }: {
  /** The filters that are on, each removable on its own. */
  active: { label: string; clear: () => void }[];
  /** How many things are left, in words: "24 brands". */
  results: string;
  onReset: () => void;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  /** After a change further down the page, start the new list from its top. */
  const toTop = () => setTimeout(() => {
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: 'start' });
  }, 150);
  const opened = useRef('');
  const now = active.map((a) => a.label).join('|');
  const latest = useRef(now);
  latest.current = now;
  const close = useCallback(() => {
    setOpen(false);
    if (latest.current !== opened.current) toTop();
  }, []);
  useBackToClose(open, close);

  return (
    <div ref={top} className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            opened.current = now;
            setOpen(true);
          }}
          aria-haspopup="dialog"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-fd-border bg-fd-card px-4 text-sm font-semibold text-fd-foreground max-sm:fixed max-sm:bottom-[max(1rem,env(safe-area-inset-bottom))] max-sm:left-4 max-sm:z-30 max-sm:shadow-lg"
        >
          <ListFilter className="size-4" aria-hidden />
          Filter{active.length ? ` (${active.length})` : ''}
        </button>
        {active.map((a) => (
          <button key={a.label} type="button" onClick={a.clear} aria-label={`Remove filter ${a.label}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-fd-primary px-3 text-[13px] font-medium text-fd-primary-foreground">
            {a.label}
            <X className="size-3.5" aria-hidden />
          </button>
        ))}
        <span className="text-sm text-fd-muted-foreground">{results}</span>
      </div>

      <Dialog open={open} onOpenChange={(next) => !next && close()}>
        <DialogContent className="top-auto bottom-0 left-0 flex max-h-[85dvh] w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-b-none p-0 sm:left-1/2 sm:max-w-lg sm:-translate-x-1/2">
          <DialogTitle className="px-4 py-4 font-semibold">Filter</DialogTitle>
          <div className="min-h-0 space-y-4 overflow-y-auto px-4 pb-4">{children}</div>
          <div className="flex gap-2 border-t border-fd-border p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button type="button" onClick={onReset} disabled={!active.length} className="min-h-11 rounded-lg border border-fd-border px-4 text-sm font-semibold disabled:opacity-40">
              Reset
            </button>
            <button type="button" onClick={close} className="min-h-11 flex-1 rounded-lg bg-fd-primary text-sm font-semibold text-fd-primary-foreground">
              Show {results}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="min-w-0">
      <p className="mb-2 text-xs font-semibold text-fd-muted-foreground">{label}</p>
      {children}
    </div>
  );
}
