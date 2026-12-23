'use client';

import { RotateCcw } from 'lucide-react';
import React from 'react';
import { VisualDiagramFrame } from './visual-diagrams';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const url = (s: string) => `${BASE}${s}`;

/** A row of real images with captions. `src` is a site path such as /images/visual/... */
export function PlateRow({ title, subtitle, items, cols = 2 }: { title: string; subtitle?: string; items: { src: string; label: string; sub?: string }[]; cols?: 2 | 3 | 4 }) {
  const grid = cols === 2 ? 'sm:grid-cols-2' : cols === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3';
  return (
    <VisualDiagramFrame title={title} subtitle={subtitle ?? ''} defaultMobileZoom="fit" wideSvgMode={false}>
      <div className={`grid grid-cols-2 gap-2 ${grid}`}>
        {items.map((it) => (
          <figure key={it.src + it.label} className="m-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url(it.src)} alt={it.label} loading="lazy" className="block h-auto w-full rounded-md border border-fd-border" />
            <figcaption className="mt-1 text-[11px] leading-tight text-fd-muted-foreground">
              <span className="font-semibold text-fd-foreground">{it.label}</span>
              {it.sub ? (<><br />{it.sub}</>) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </VisualDiagramFrame>
  );
}

/** Squint simulator: grey + Gaussian blur on real images. Blur radius is a % of the image width (the short edge of a portrait image). */
export function SquintSlider({ items, title }: { items: { src: string; alt: string; label: string }[]; title: string }) {
  const [pct, setPct] = React.useState(0);
  const [grey, setGrey] = React.useState(true);
  const [idx, setIdx] = React.useState(0);
  const cur = items[idx];
  return (
    <VisualDiagramFrame title={title} subtitle="Drag the slider to squint. 2% is the setting used for the maps below." defaultMobileZoom="fit" wideSvgMode={false}>
      {items.length > 1 ? (
        <div className="mx-auto mb-2 flex max-w-[360px] gap-1.5">
          {items.map((it, i) => (
            <button key={it.label} type="button" onClick={() => setIdx(i)} aria-pressed={idx === i} className={`rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${idx === i ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background text-fd-muted-foreground'}`}>{it.label}</button>
          ))}
        </div>
      ) : null}
      <div className="mx-auto w-full overflow-hidden rounded-lg border border-fd-border" style={{ maxWidth: 360, containerType: 'inline-size' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url(cur.src)} alt={cur.alt} className="block h-auto w-full" style={{ filter: `${grey ? 'grayscale(1) ' : ''}blur(${pct}cqw)`, transform: pct > 0 ? 'scale(1.04)' : undefined }} />
      </div>
      <div className="mx-auto mt-3 max-w-[360px] space-y-2 text-[11px] text-fd-muted-foreground">
        <label className="block">
          Squint (blur radius): <span className="font-mono text-fd-foreground">{pct.toFixed(1)}% of the image width</span>
          <input type="range" min={0} max={4} step={0.1} value={pct} onChange={(e) => setPct(parseFloat(e.target.value))} className="mt-1 block w-full" aria-label="Squint amount" />
        </label>
        <button type="button" onClick={() => setGrey((g) => !g)} aria-pressed={grey} className={`rounded-md border px-2 py-0.5 font-medium ${grey ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`}>{grey ? 'Light only (grey)' : 'Colour on'}</button>
      </div>
    </VisualDiagramFrame>
  );
}

/** The same picture at three sizes, shown at true relative scale. */
export function ThreeSizes({ title, subtitle, rows }: { title: string; subtitle?: string; rows: { name: string; items: { src: string; w: number }[] }[] }) {
  return (
    <VisualDiagramFrame title={title} subtitle={subtitle ?? ''} defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="space-y-3">
        {rows.map((r) => {
          const total = r.items.reduce((s, i) => s + i.w, 0);
          return (
            <div key={r.name}>
              <div className="mb-1 text-[11px] font-semibold text-fd-foreground">{r.name}</div>
              <div className="flex items-end gap-2">
                {r.items.map((i) => (
                  <figure key={i.src} className="m-0" style={{ width: `${(i.w / total) * 92}%` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url(i.src)} alt={`${r.name}, ${i.w}px wide`} className="block h-auto w-full border border-fd-border" style={{ imageRendering: 'pixelated' }} />
                    <figcaption className="mt-0.5 text-center font-mono text-[9.5px] text-fd-muted-foreground">{i.w}px</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </VisualDiagramFrame>
  );
}

/** A real image with labelled pins and a grey toggle (to read the light only). */
export function GreyImage({ src, alt, w, h, pins, title, subtitle }: { src: string; alt: string; w: number; h: number; pins: { x: number; y: number; label: string }[]; title: string; subtitle?: string }) {
  const [grey, setGrey] = React.useState(false);
  return (
    <VisualDiagramFrame title={title} subtitle={subtitle ?? ''} defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="relative mx-auto w-full overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${w} / ${h}`, maxWidth: 640 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url(src)} alt={alt} className="absolute inset-0 h-full w-full" style={{ filter: grey ? 'grayscale(1)' : 'none' }} />
        {pins.map((p) => (
          <span key={p.label} className="absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/75 text-[10px] font-bold text-white shadow" style={{ left: `${(p.x / w) * 100}%`, top: `${(p.y / h) * 100}%` }}>{p.label}</span>
        ))}
      </div>
      <div className="mt-2">
        <button type="button" onClick={() => setGrey((g) => !g)} aria-pressed={grey} className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${grey ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background text-fd-muted-foreground'}`}>{grey ? 'Showing: grey (light only)' : 'Show in grey (light only)'}</button>
      </div>
    </VisualDiagramFrame>
  );
}

type Ans = { x: number; y: number; label: string; kind: 'kiss' | 'good'; note: string };
type Rect = { x0: number; y0: number; x1: number; y1: number };

/**
 * Tap-to-mark exercise on a real image. Reader taps spots (or one predicted spot), then reveals the marked answers.
 * `answers` are positions in image pixels (w by h). Optional `cover` hides a region until reveal, `truth` outlines the answer area.
 */
export function TapSpots({ src, alt, w, h, question, answers = [], radius = 0.06, maxMarks = 5, cover, truth, revealLabel = 'Reveal', legend, children }: {
  src: string; alt: string; w: number; h: number; question: React.ReactNode; answers?: Ans[]; radius?: number; maxMarks?: number; cover?: Rect; truth?: Rect; revealLabel?: string; legend?: React.ReactNode; children: React.ReactNode;
}) {
  const [marks, setMarks] = React.useState<{ x: number; y: number }[]>([]);
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const place = (e: React.MouseEvent) => {
    if (open || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * w;
    const y = ((e.clientY - r.top) / r.height) * h;
    setMarks((m) => (m.length >= maxMarks ? [...m.slice(1), { x, y }] : [...m, { x, y }]));
  };
  const hit = (a: Ans) => marks.some((m) => Math.hypot(m.x - a.x, m.y - a.y) <= radius * w);
  const targets = answers.filter((a) => a.kind === 'kiss');
  const found = targets.filter(hit).length;
  const insideTruth = truth && marks.length > 0 ? marks.some((m) => m.x >= truth.x0 && m.x <= truth.x1 && m.y >= truth.y0 && m.y <= truth.y1) : false;
  const pct = (v: number, d: number) => `${(v / d) * 100}%`;
  return (
    <div className="not-prose my-4 rounded-xl border border-fd-border bg-fd-card p-3">
      <div className="text-[11px] font-bold uppercase tracking-wide text-fd-muted-foreground">Guess first: tap the image</div>
      <div className="mt-1 text-[13.5px] leading-snug text-fd-foreground">{question}</div>
      <div ref={ref} onClick={place} className="relative mx-auto mt-3 w-full cursor-crosshair overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${w} / ${h}`, maxWidth: 560 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url(src)} alt={alt} draggable={false} className="absolute inset-0 h-full w-full select-none" />
        {cover && !open ? (
          <div className="absolute flex items-center justify-center bg-slate-900 text-2xl font-bold text-white/70" style={{ left: pct(cover.x0, w), top: pct(cover.y0, h), width: pct(cover.x1 - cover.x0, w), height: pct(cover.y1 - cover.y0, h) }}>?</div>
        ) : null}
        {open && truth ? (
          <div className="absolute rounded-sm border-2 border-emerald-400" style={{ left: pct(truth.x0, w), top: pct(truth.y0, h), width: pct(truth.x1 - truth.x0, w), height: pct(truth.y1 - truth.y0, h) }} />
        ) : null}
        {open && answers.map((a) => (
          <span key={a.label} className={`absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-[11px] font-bold shadow ${a.kind === 'kiss' ? 'border-red-300 bg-red-600 text-white' : 'border-emerald-200 bg-emerald-600 text-white'}`} style={{ left: pct(a.x, w), top: pct(a.y, h) }}>{a.label}</span>
        ))}
        {marks.map((m, i) => (
          <span key={i} className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-black/60 ring-1 ring-black shadow" style={{ left: pct(m.x, w), top: pct(m.y, h) }} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-fd-muted-foreground">
        <span>{marks.length === 0 ? 'No marks yet.' : `${marks.length} mark${marks.length > 1 ? 's' : ''} (max ${maxMarks}; the oldest is replaced).`}</span>
        {!open && marks.length > 0 ? <button type="button" onClick={() => setMarks([])} className="rounded-md border border-fd-border bg-fd-background px-2 py-0.5 font-medium">Clear</button> : null}
        {open ? <button type="button" onClick={() => { setMarks([]); setOpen(false); }} className=" rounded-md border border-fd-border bg-fd-background px-3 py-1 text-[12px] font-semibold text-fd-foreground hover:border-fd-foreground/40"><RotateCcw className="mr-1.5 inline size-3.5 align-[-2px]" aria-hidden />Try again</button> : null}
        {!open ? <button type="button" onClick={() => setOpen(true)} className="rounded-md border border-fd-foreground bg-fd-foreground px-3 py-1 text-[12px] font-semibold text-fd-background">{revealLabel}</button> : null}
      </div>
      {open ? (
        <div className="mt-3 border-t border-fd-border pt-3 text-[13px] leading-snug text-fd-foreground [&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-1">
          {answers.length > 0 ? (
            <p className="rounded-md bg-fd-muted/50 p-2 text-[12px]">You marked <b>{marks.length}</b>; you found <b>{found}</b> of <b>{targets.length}</b> tangents. {legend}</p>
          ) : null}
          {truth ? (
            <p className="rounded-md bg-fd-muted/50 p-2 text-[12px]">{marks.length === 0 ? 'You did not tap a prediction.' : insideTruth ? 'Your tap landed inside the green box: your eye completed the path.' : 'Your tap was outside the green box.'}</p>
          ) : null}
          {children}
        </div>
      ) : null}
    </div>
  );
}
