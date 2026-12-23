'use client';

import { RotateCcw } from 'lucide-react';
import React from 'react';
import { MarkLegend, Marks, type Mark } from './marked-image';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const url = (s: string) => `${BASE}${s}`;

const Shell = ({ children, tag = 'Guess first' }: { children: React.ReactNode; tag?: string }) => (
  <div className="not-prose my-4 rounded-xl border border-fd-border bg-fd-card p-3">
    <div className="text-[11px] font-bold uppercase tracking-wide text-fd-muted-foreground">{tag}</div>
    {children}
  </div>
);

const Reveal = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-3 border-t border-fd-border pt-3 text-[13px] leading-snug text-fd-foreground [&_p]:my-2 [&_ul]:my-2 [&_li]:my-1">{children}</div>
);

const Img = ({ src, alt, maxWidth = 420, marks }: { src: string; alt: string; maxWidth?: number; marks?: Mark[] }) => (
  <div className="relative mx-auto mt-2 w-full overflow-hidden rounded-md border border-fd-border" style={{ maxWidth }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={url(src)} alt={alt} loading="lazy" className="block h-auto w-full" />
    {marks && <Marks marks={marks} />}
  </div>
);

/** One image, one interpretive question with several defensible answers. Picking reveals OUR reading, never "the" answer. */
export function PickReveal({ src, alt, question, options, ours, maxWidth, marks, children }: { marks?: Mark[]; src: string; alt: string; question: React.ReactNode; options: string[]; ours: number; maxWidth?: number; children: React.ReactNode }) {
  const [pick, setPick] = React.useState<number | null>(null);
  return (
    <Shell>
      <Img src={src} alt={alt} maxWidth={maxWidth} marks={pick === null ? undefined : marks} />
      <div className="mt-2 text-[13.5px] leading-snug text-fd-foreground">{question}</div>
      <div className="mt-2 flex flex-col gap-1.5">
        {options.map((o, i) => (
          <button key={o} type="button" onClick={() => setPick(i)} aria-pressed={pick === i}
            className={`rounded-md border px-2.5 py-1.5 text-left text-[12.5px] font-medium ${pick === i ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background text-fd-foreground hover:border-fd-foreground/40'}`}>
            {o}
            {pick !== null && i === ours ? <span className="ml-2 rounded bg-black/10 px-1.5 text-[10px] font-bold uppercase">our reading</span> : null}
          </button>
        ))}
      </div>
      {pick !== null ? (
        <Reveal>
          <p>
            <b>You chose:</b> {options[pick]}. {pick === ours ? 'That is also our reading.' : <>Our reading is <b>{options[ours]}</b>. Yours can still be defended: what matters is that you point at something in the frame.</>}
          </p>
          {marks && <MarkLegend marks={marks} />}
          {children}
          <button type="button" onClick={() => setPick(null)} className="rounded-md border border-fd-border bg-fd-background mt-2 px-3 py-1 text-[12px] font-semibold text-fd-foreground hover:border-fd-foreground/40"><RotateCcw className="mr-1.5 inline size-3.5 align-[-2px]" aria-hidden />Try again</button>
        </Reveal>
      ) : (
        <div className="mt-2 text-[11px] text-fd-muted-foreground">Tap an option to see our reading.</div>
      )}
    </Shell>
  );
}

type SortItem = { text: string; bin: 0 | 1; why: React.ReactNode };

/** Sort statements into two bins, then check. Each item has a short reason shown after checking. */
export function SortChips({ src, alt, question, bins, items, maxWidth, marks, children }: { marks?: Mark[]; src?: string; alt?: string; question: React.ReactNode; bins: [string, string]; items: SortItem[]; maxWidth?: number; children?: React.ReactNode }) {
  const [ans, setAns] = React.useState<(0 | 1 | null)[]>(() => items.map(() => null));
  const [checked, setChecked] = React.useState(false);
  const done = ans.every((a) => a !== null);
  const score = ans.filter((a, i) => a === items[i].bin).length;
  return (
    <Shell>
      {src ? <Img src={src} alt={alt ?? ''} maxWidth={maxWidth} marks={checked ? marks : undefined} /> : null}
      <div className="mt-2 text-[13.5px] leading-snug text-fd-foreground">{question}</div>
      <ul className="mt-2 space-y-2 p-0">
        {items.map((it, i) => (
          <li key={it.text} className="list-none rounded-md border border-fd-border bg-fd-background p-2">
            <div className="text-[12.5px] leading-snug text-fd-foreground">{it.text}</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {bins.map((b, k) => (
                <button key={b} type="button" disabled={checked} onClick={() => setAns((a) => a.map((v, j) => (j === i ? (k as 0 | 1) : v)))} aria-pressed={ans[i] === k}
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${ans[i] === k ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background text-fd-muted-foreground'}`}>{b}</button>
              ))}
              {checked ? (
                <span className={`ml-auto self-center text-[11px] font-bold ${ans[i] === it.bin ? 'text-emerald-600' : 'text-rose-600'}`}>{ans[i] === it.bin ? 'match' : `ours: ${bins[it.bin]}`}</span>
              ) : null}
            </div>
            {checked ? <div className="mt-1.5 text-[11.5px] leading-snug text-fd-muted-foreground">{it.why}</div> : null}
          </li>
        ))}
      </ul>
      {!checked ? (
        <button type="button" disabled={!done} onClick={() => setChecked(true)} className={`mt-3 rounded-md border px-3 py-1 text-[12px] font-semibold ${done ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-muted/40 text-fd-muted-foreground'}`}>{done ? 'Check my sorting' : `Sort all ${items.length} first`}</button>
      ) : (
        <Reveal>
          <p><b>{score} of {items.length}</b> match our sorting.</p>
          {marks && <MarkLegend marks={marks} />}
          {children}
          <button type="button" onClick={() => { setAns(items.map(() => null)); setChecked(false); }} className="mt-2 rounded-md border border-fd-border bg-fd-background px-3 py-1 text-[12px] font-semibold text-fd-foreground hover:border-fd-foreground/40"><RotateCcw className="mr-1.5 inline size-3.5 align-[-2px]" aria-hidden />Try again</button>
        </Reveal>
      )}
    </Shell>
  );
}

type RankItem = { src: string; label: string; value: number; valueLabel: string; note?: string };

/** Tap the images in order, most to least; then reveal the measured order and bars. */
export function RankGuess({ items, question, metricLabel, children }: { items: RankItem[]; question: React.ReactNode; metricLabel: string; children?: React.ReactNode }) {
  const [order, setOrder] = React.useState<number[]>([]);
  const [open, setOpen] = React.useState(false);
  const truth = [...items.keys()].sort((a, b) => items[b].value - items[a].value);
  const max = Math.max(...items.map((i) => i.value)) || 1;
  const tap = (i: number) => setOrder((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <Shell>
      <div className="text-[13.5px] leading-snug text-fd-foreground">{question}</div>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {items.map((it, i) => (
          <button key={it.label} type="button" disabled={open} onClick={() => tap(i)} className="relative rounded-md border border-fd-border bg-fd-background p-1 text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url(it.src)} alt={it.label} loading="lazy" className="block h-28 w-full rounded object-cover" />
            <span className="mt-1 block text-[11px] font-semibold leading-tight text-fd-foreground">{it.label}</span>
            {order.includes(i) ? (
              <span className="absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-fd-foreground text-[12px] font-bold text-fd-background shadow">{order.indexOf(i) + 1}</span>
            ) : null}
          </button>
        ))}
      </div>
      {!open ? (
        <div className="mt-2 flex items-center gap-2">
          <button type="button" onClick={() => setOpen(true)} disabled={order.length < items.length} className={`rounded-md border px-3 py-1 text-[12px] font-semibold ${order.length < items.length ? 'border-fd-border bg-fd-muted/40 text-fd-muted-foreground' : 'border-fd-foreground bg-fd-foreground text-fd-background'}`}>{order.length < items.length ? `Rank all ${items.length} first (tap in order)` : 'Reveal the measurements'}</button>
          {order.length > 0 ? <button type="button" onClick={() => setOrder([])} className="text-[11px] text-fd-muted-foreground underline">clear</button> : null}
        </div>
      ) : (
        <Reveal>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-fd-muted-foreground">{metricLabel}</div>
          <div className="mt-1 space-y-1.5">
            {truth.map((i, rank) => (
              <div key={items[i].label} className="flex items-center gap-2">
                <span className="w-4 shrink-0 text-right font-mono text-[11px] text-fd-muted-foreground">{rank + 1}</span>
                <span className="w-24 shrink-0 text-[11.5px] font-medium leading-tight">{items[i].label}</span>
                <span className="relative h-3 flex-1 rounded-sm bg-fd-muted/50">
                  <span className="absolute inset-y-0 left-0 rounded-sm bg-fd-foreground/80" style={{ width: `${Math.max(1, (items[i].value / max) * 100)}%` }} />
                </span>
                <span className="w-24 shrink-0 text-right font-mono text-[10.5px] text-fd-muted-foreground">{items[i].valueLabel}</span>
                <span className="w-9 shrink-0 text-right text-[10.5px] text-fd-muted-foreground">you: {order.indexOf(i) + 1}</span>
              </div>
            ))}
          </div>
          {children}
          <button type="button" onClick={() => { setOrder([]); setOpen(false); }} className="mt-2 rounded-md border border-fd-border bg-fd-background px-3 py-1 text-[12px] font-semibold text-fd-foreground hover:border-fd-foreground/40"><RotateCcw className="mr-1.5 inline size-3.5 align-[-2px]" aria-hidden />Try again</button>
        </Reveal>
      )}
    </Shell>
  );
}

/** Twelve 30-degree hue bins of OKLCH, each bar = share of the image's coloured pixels, drawn in that hue. */
export function HueBars({ items }: { items: { label: string; bins: number[]; note: string }[] }) {
  return (
    <div className="not-prose my-3 space-y-2">
      {items.map((it) => {
        const mx = Math.max(...it.bins, 1);
        const none = it.bins.every((b) => b === 0);
        return (
          <div key={it.label} className="rounded-md border border-fd-border bg-fd-background p-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[12px] font-semibold text-fd-foreground">{it.label}</span>
              <span className="text-[10.5px] text-fd-muted-foreground">{it.note}</span>
            </div>
            {none ? (
              <div className="mt-1 text-[11px] text-fd-muted-foreground">No hue to show: every pixel is a neutral grey.</div>
            ) : (
              <div className="mt-1 flex h-14 items-end gap-[3px]">
                {it.bins.map((b, i) => (
                  <div key={i} className="flex-1 rounded-t-sm" title={`${i * 30}° to ${i * 30 + 30}°: ${b}%`}
                    style={{ height: `${b >= 1 ? Math.max(3, (b / mx) * 100) : 0}%`, background: `oklch(0.72 0.13 ${i * 30 + 15})` }} />
                ))}
              </div>
            )}
          </div>
        );
      })}
      <div className="text-[10.5px] text-fd-muted-foreground">Left to right: hue angle 0° to 360° in 30° steps (reds and pinks, then oranges, yellows, greens, blues, purples). Bar height is relative to that image's tallest bar.</div>
    </div>
  );
}
