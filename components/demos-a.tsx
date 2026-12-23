'use client';

import { RotateCcw } from 'lucide-react';
import React from 'react';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
type RGB = [number, number, number];
const css = (c: RGB) => `rgb(${c[0]},${c[1]},${c[2]})`;
// Rec. 709 weights applied to encoded values ("luma").
const luma = (c: RGB) => Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="not-prose my-4 rounded-xl border border-fd-border bg-fd-card p-3">
    <div className="mb-2 text-[12px] font-semibold text-fd-foreground">{title}</div>
    {children}
  </div>
);

const Btn = ({ on, onClick, children }: { on?: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={onClick} aria-pressed={on} className={`shrink-0 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] font-medium ${on ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'}`}>
    {children}
  </button>
);

/** One patch colour on two different grounds. Slide to join the patches with a bridge of the same colour. */
export function SameOrDifferent({ title, patch, grounds, patchName = 'patch' }: { title: string; patch: RGB; grounds: { name: string; rgb: RGB }[]; patchName?: string }) {
  const [join, setJoin] = React.useState(0);
  const [vals, setVals] = React.useState(false);
  return (
    <Card title={title}>
      <div className="relative flex overflow-hidden rounded-lg border border-fd-border" style={{ height: 150 }}>
        {grounds.map((g) => (
          <div key={g.name} className="flex flex-1 items-center justify-center" style={{ background: css(g.rgb) }}>
            <div className="h-[64px] w-[64px] rounded-sm" style={{ background: css(patch) }} />
          </div>
        ))}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: `calc((50% - 64px) * ${join})`, height: 24, background: css(patch) }} />
      </div>
      <label className="mt-2 block text-[11px] text-fd-muted-foreground">
        Join the two {patchName}s with a bridge of the same colour
        <input type="range" min={0} max={1} step={0.01} value={join} onChange={(e) => setJoin(parseFloat(e.target.value))} className="mt-1 block w-full" aria-label="Bridge between the patches" />
      </label>
      <div className="mt-2 flex items-center gap-2 text-[11px] text-fd-muted-foreground">
        <Btn on={vals} onClick={() => setVals((v) => !v)}>{vals ? 'Hide pixel values' : 'Show pixel values'}</Btn>
        {vals && (
          <span className="font-mono">
            left {patchName}: {patch.join(', ')} · right {patchName}: {patch.join(', ')}
          </span>
        )}
      </div>
      {vals && (
        <div className="mt-1 font-mono text-[10.5px] text-fd-muted-foreground">
          {grounds.map((g) => `${g.name}: ${g.rgb.join(', ')}`).join('  ·  ')}
        </div>
      )}
    </Card>
  );
}

/** Same size shape and same word, opposite polarity. */
export function PolarityPair({ word = "L'HEURE BLEUE" }: { word?: string }) {
  const [px, setPx] = React.useState(false);
  const box = (bg: string, fg: string, label: string) => (
    <div className="flex-1">
      <div className="flex h-[170px] flex-col items-center justify-center gap-3 rounded-lg border border-fd-border" style={{ background: bg }}>
        <div className="h-[84px] w-[84px]" style={{ background: fg, outline: px ? '1px solid #f43f5e' : 'none' }} />
        <div style={{ color: fg, fontFamily: 'ui-serif, Georgia, serif', fontSize: 15, letterSpacing: 0 }}>{word}</div>
      </div>
      <div className="mt-1 text-center text-[11px] text-fd-muted-foreground">{label}</div>
    </div>
  );
  return (
    <Card title="Same square, same word, opposite polarity">
      <div className="flex gap-2">
        {box('#000', '#fff', 'White on black')}
        {box('#fff', '#000', 'Black on white')}
      </div>
      <div className="mt-2 flex items-center gap-2 text-[11px] text-fd-muted-foreground">
        <Btn on={px} onClick={() => setPx((v) => !v)}>{px ? 'Outline on' : 'Outline the squares'}</Btn>
        <span>Both squares are exactly 84 × 84 CSS pixels; both words use the same font and size.</span>
      </div>
    </Card>
  );
}

/** Two swatches with the same luma. Toggle between colour and light only. */
export function LumaPair({ a, b, aName, bName }: { a: RGB; b: RGB; aName: string; bName: string }) {
  const [grey, setGrey] = React.useState(false);
  const la = luma(a);
  const lb = luma(b);
  const sw = (c: RGB, l: number, name: string) => (
    <div className="flex-1 text-center">
      <div className="mx-auto h-24 w-full rounded-md border border-fd-border" style={{ background: grey ? `rgb(${l},${l},${l})` : css(c) }} />
      <div className="mt-1 text-[11px] font-semibold text-fd-foreground">{name}</div>
      <div className="font-mono text-[10.5px] text-fd-muted-foreground">{grey ? `luma ${l}` : `rgb ${c.join(', ')}`}</div>
    </div>
  );
  return (
    <Card title="Two colours, one light value">
      <div className="flex gap-3">{sw(a, la, aName)}{sw(b, lb, bName)}</div>
      <div className="mt-2 text-[11px] text-fd-muted-foreground">
        <Btn on={grey} onClick={() => setGrey((v) => !v)}>{grey ? 'Showing: light only' : 'Show light only (Rec. 709 luma)'}</Btn>
      </div>
    </Card>
  );
}

const KEYS: Record<string, { hist: number[]; median: number; low: number; mid: number; high: number; p5: number; p95: number; stops: number }> = {"heda": {"hist": [0.0156, 0.0839, 0.0509, 0.0409, 0.0287, 0.0281, 0.0328, 0.0467, 0.0782, 0.0728, 0.0502, 0.0357, 0.0332, 0.0326, 0.0337, 0.0378, 0.0506, 0.0687, 0.0176, 0.0145, 0.0168, 0.0177, 0.0177, 0.018, 0.0175, 0.0166, 0.0142, 0.0121, 0.01, 0.0051, 0.0012, 0.0], "median": 82, "low": 51, "mid": 36, "high": 13, "p5": 10, "p95": 204, "stops": 7.5}, "sugimoto": {"hist": [0.0, 0.0, 0.0, 0.0, 0.0011, 0.009, 0.0392, 0.047, 0.0604, 0.0731, 0.0709, 0.1164, 0.071, 0.0093, 0.0027, 0.0011, 0.0005, 0.0003, 0.0001, 0.0001, 0.0003, 0.0004, 0.0002, 0.0002, 0.0005, 0.0013, 0.0077, 0.1155, 0.3329, 0.0391, 0.0, 0.0], "median": 120, "low": 27, "mid": 24, "high": 50, "p5": 57, "p95": 231, "stops": 4.3}, "guerlain": {"hist": [0.0268, 0.0278, 0.0269, 0.0684, 0.0635, 0.0508, 0.0499, 0.0495, 0.0386, 0.0341, 0.0309, 0.0291, 0.0293, 0.0264, 0.0286, 0.0313, 0.0292, 0.031, 0.0308, 0.032, 0.0292, 0.0294, 0.0276, 0.0251, 0.028, 0.0287, 0.0268, 0.0321, 0.018, 0.0086, 0.0082, 0.0034], "median": 97, "low": 46, "mid": 32, "high": 23, "p5": 14, "p95": 220, "stops": 7.0}, "dior": {"hist": [0.0006, 0.0014, 0.0008, 0.0008, 0.0008, 0.001, 0.0012, 0.0015, 0.0021, 0.0028, 0.003, 0.0044, 0.0074, 0.0192, 0.0284, 0.0376, 0.0385, 0.0372, 0.0292, 0.0314, 0.0314, 0.0296, 0.0336, 0.0348, 0.0389, 0.0408, 0.0684, 0.1122, 0.1141, 0.1049, 0.1006, 0.0413], "median": 213, "low": 1, "mid": 27, "high": 71, "p5": 113, "p95": 247, "stops": 2.3}};

const KEY_ITEMS = [
  { id: 'heda', src: '/images/visual/refs/heda-still-life.jpg', name: 'Heda, 1635', alt: 'Heda still life' },
  { id: 'sugimoto', src: '/images/visual/refs/sugimoto-caribbean-1980.jpg', name: 'Sugimoto, Caribbean Sea, 1980', alt: 'Sugimoto seascape' },
  { id: 'guerlain', src: '/images/visual/cases/guerlain-lheure-bleue-with-love.jpg', name: "Guerlain L'Heure Bleue", alt: "Guerlain L'Heure Bleue packshot" },
  { id: 'dior', src: '/images/visual/cases/dior-addict-hero.jpg', name: 'Dior Addict', alt: 'Dior Addict packshot' },
] as const;
const KEY_OF = (m: number) => (m < 85 ? 'low' : m < 170 ? 'mid' : 'high');
type KeyName = 'low' | 'mid' | 'high';

/** Classify the key of four real images, then reveal the measured histograms. */
export function ClassifyKey() {
  const [guess, setGuess] = React.useState<Record<string, KeyName | undefined>>({});
  const [reveal, setReveal] = React.useState(false);
  const done = KEY_ITEMS.every((i) => guess[i.id]);
  return (
    <Card title="Classify the key: low, mid or high?">
      <div className="grid gap-3 sm:grid-cols-2">
        {KEY_ITEMS.map((it) => {
          const k = KEYS[it.id];
          const real = KEY_OF(k.median);
          const g = guess[it.id];
          const max = Math.max(...k.hist);
          return (
            <div key={it.id} className="rounded-lg border border-fd-border p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}${it.src}`} alt={it.alt} className="h-36 w-full rounded-md object-cover" />
              <div className="mt-1 text-[11.5px] font-semibold text-fd-foreground">{it.name}</div>
              <div className="mt-1 flex gap-1">
                {(['low', 'mid', 'high'] as const).map((n) => (
                  <Btn key={n} on={g === n} onClick={() => setGuess((s) => ({ ...s, [it.id]: n }))}>{n}</Btn>
                ))}
              </div>
              {reveal && (
                <div className="mt-2">
                  <svg viewBox="0 0 128 44" className="w-full" role="img" aria-label={`Histogram of ${it.name}`}>
                    <rect x="0" y="0" width="42.7" height="40" fill="#64748b" opacity="0.12" />
                    <rect x="85.3" y="0" width="42.7" height="40" fill="#fbbf24" opacity="0.14" />
                    {k.hist.map((h, i) => <rect key={i} x={i * 4 + 0.5} y={40 - (h / max) * 38} width="3" height={(h / max) * 38} fill="currentColor" className="text-fd-foreground" />)}
                    <line x1={(k.median / 255) * 128} x2={(k.median / 255) * 128} y1="0" y2="40" stroke="#f43f5e" strokeWidth="1" />
                    <text x="2" y="43.5" fontSize="4" fill="currentColor" className="text-fd-muted-foreground">dark</text>
                    <text x="126" y="43.5" fontSize="4" textAnchor="end" fill="currentColor" className="text-fd-muted-foreground">bright</text>
                  </svg>
                  <div className="mt-1 text-[11px] leading-snug text-fd-foreground">
                    <b>{real}-key</b>{g ? (g === real ? ' (you said it)' : ` (you said ${g})`) : ''}. Median {k.median}/255. Dark third {k.low}% · middle {k.mid}% · bright third {k.high}%.
                  </div>
                  <div className="text-[11px] text-fd-muted-foreground">Range, 5th to 95th percentile: <b className="text-fd-foreground">{k.stops} stops</b>.</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setReveal(true)} disabled={reveal} className={`rounded-md border px-3 py-1 text-[12px] font-semibold ${reveal ? 'border-fd-border bg-fd-muted/40 opacity-60' : 'border-fd-foreground bg-fd-foreground text-fd-background'}`}>{reveal ? 'Measurements shown' : 'Reveal the measurements'}</button>
        {reveal && <button type="button" onClick={() => { setGuess({}); setReveal(false); }} className="rounded-md border border-fd-border bg-fd-background px-3 py-1 text-[12px] font-semibold text-fd-foreground hover:border-fd-foreground/40"><RotateCcw className="mr-1.5 inline size-3.5 align-[-2px]" aria-hidden />Try again</button>}
        {!reveal && <span className="text-[11px] text-fd-muted-foreground">{done ? 'All four guessed.' : 'Tap low, mid or high under each image first.'}</span>}
      </div>
      {reveal && <p className="mt-2 text-[10.5px] leading-snug text-fd-muted-foreground">Method: image shrunk to 500×500, Rec. 709 luma on encoded values. The thirds (0 to 84, 85 to 169, 170 to 255) are this page's working convention for naming the key by the median. Range = log2(95th / 5th percentile of linear luminance).</p>}
    </Card>
  );
}

type GazePt = { x: number; y: number; note: string };
/** Tap where you think the eye lands first (up to 3 taps), then reveal a computed bottom-up saliency model. */
export function GazeGuess({ src, alt, w, h, saliency, model, title }: { src: string; alt: string; w: number; h: number; saliency: string; model: GazePt[]; title: string }) {
  const [taps, setTaps] = React.useState<{ x: number; y: number }[]>([]);
  const [reveal, setReveal] = React.useState(false);
  const [op, setOp] = React.useState(0.8);
  const onTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reveal || taps.length >= 3) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTaps((t) => [...t, { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }]);
  };
  const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot((a.x - b.x) * w, (a.y - b.y) * h) / Math.min(w, h);
  return (
    <Card title={title}>
      <div className="relative mx-auto w-full cursor-crosshair select-none overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${w} / ${h}`, maxWidth: 560 }} onClick={onTap} role="button" aria-label="Tap where your eye lands first">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE}${src}`} alt={alt} className="absolute inset-0 h-full w-full" draggable={false} />
        {reveal && /* eslint-disable-next-line @next/next/no-img-element */ <img src={`${BASE}${saliency}`} alt="" className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: op }} draggable={false} />}
        {taps.map((t, i) => (
          <span key={i} className="pointer-events-none absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-sky-600 text-[11px] font-bold text-white shadow" style={{ left: `${t.x * 100}%`, top: `${t.y * 100}%` }}>{i + 1}</span>
        ))}
        {reveal && model.map((m, i) => (
          <span key={i} className="pointer-events-none absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border-2 border-white bg-black text-[11px] font-bold text-white shadow" style={{ left: `${m.x * 100}%`, top: `${m.y * 100}%` }}>M{i + 1}</span>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-fd-muted-foreground">
        {!reveal && (
          <>
            <span>{taps.length === 0 ? 'Tap the picture where your eye goes first (up to 3 taps, in order).' : `${taps.length} of 3 placed.`}</span>
            {taps.length > 0 && <Btn onClick={() => setTaps([])}>Clear</Btn>}
            <button type="button" onClick={() => setReveal(true)} disabled={taps.length === 0} className={`rounded-md border px-3 py-1 text-[12px] font-semibold ${taps.length ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-muted/40 opacity-60'}`}>Reveal the model</button>
          </>
        )}
        {reveal && <button type="button" onClick={() => { setTaps([]); setReveal(false); }} className="rounded-md border border-fd-border bg-fd-background px-3 py-1 text-[12px] font-semibold text-fd-foreground hover:border-fd-foreground/40"><RotateCcw className="mr-1.5 inline size-3.5 align-[-2px]" aria-hidden />Try again</button>}
        {reveal && (
          <label className="flex items-center gap-2">Saliency overlay
            <input type="range" min={0} max={1} step={0.05} value={op} onChange={(e) => setOp(parseFloat(e.target.value))} aria-label="Overlay strength" />
          </label>
        )}
      </div>
      {reveal && (
        <div className="mt-2 rounded-lg border border-fd-border bg-fd-muted/40 p-2.5 text-[12px] leading-snug text-fd-foreground">
          <b>Blue circles are your taps. Black M squares are what the model attended, in order.</b>
          <ul className="mt-1 list-disc space-y-0.5 pl-4">
            {model.map((m, i) => <li key={i}><b>M{i + 1}:</b> {m.note}</li>)}
          </ul>
          <div className="mt-1">
            {(() => {
              const d1 = dist(taps[0], model[0]) * 100;
              const best = Math.min(...taps.map((t) => dist(t, model[0]))) * 100;
              return <>Your first tap was {d1 < 5 ? <b>right on M1</b> : <><b>{d1.toFixed(0)}%</b> of the picture's short side away from M1</>}{taps.length > 1 ? (best < 5 ? <>; one of your taps hit M1.</> : <>; your nearest tap to M1 was {best.toFixed(0)}% away.</>) : '.'} </>;
            })()}
            This is a <b>model</b> of bottom-up pull, not a recording of a person.
          </div>
        </div>
      )}
    </Card>
  );
}
