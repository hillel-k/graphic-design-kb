'use client';

import { ArrowRight, Lightbulb, Minus, Plus, RotateCcw, Star, X } from 'lucide-react';
import React from 'react';
import { createPortal } from 'react-dom';
import { encode, freshOrder, LIN, loadPixels, lstar, markSeen, PICTURES } from '@/lib/game';
import { useBackToClose } from '@/lib/use-back-to-close';

const ROUNDS = 8;
const STORE = 'game-balance-v1';
const MAX = 2.5; // slider range, in stops either way

/** size: how much of the picture the selected object should cover. feather: edge softness as a share of the width. */
const LEVELS = [
  { n: 1, name: 'Loud and large', stops: 1.8, size: [0.1, 0.35], feather: 0.004 },
  { n: 2, name: 'Clear object', stops: 1.4, size: [0.08, 0.28], feather: 0.006 },
  { n: 3, name: 'Softer edge', stops: 1.1, size: [0.05, 0.2], feather: 0.012 },
  { n: 4, name: 'Quiet shift', stops: 0.8, size: [0.03, 0.14], feather: 0.012 },
  { n: 5, name: 'Whisper', stops: 0.55, size: [0.015, 0.1], feather: 0.016 },
];
type Level = (typeof LEVELS)[number];
type Run = { level: number; score: number; at: number };
type Mask = { x: number; y: number; w: number; h: number; m: Uint8Array };
/** Object selections made beforehand with Meta's Segment Anything model: run lengths, starting outside. */
type Selections = { w: number; h: number; masks: { a: number; r: number[] }[] };
type Q = { i: number; w: number; h: number; src: ImageData; mask: Mask; err: number };

// ---------- the mask: this and the stop value are the ground truth ----------

/** One stored selection, drawn at the picture's size with a soft edge. */
function draw(sel: Selections, runs: number[], W: number, H: number, feather: number): Mask | null {
  const small = document.createElement('canvas');
  small.width = sel.w;
  small.height = sel.h;
  const sctx = small.getContext('2d')!;
  const img = sctx.createImageData(sel.w, sel.h);
  let at = 0;
  runs.forEach((n, k) => {
    if (k % 2) for (let p = at; p < at + n; p++) img.data[p * 4 + 3] = 255;
    at += n;
  });
  sctx.putImageData(img, 0, 0);
  const big = document.createElement('canvas');
  big.width = W;
  big.height = H;
  const bctx = big.getContext('2d', { willReadFrequently: true })!;
  bctx.drawImage(small, 0, 0, W, H);
  const a = bctx.getImageData(0, 0, W, H).data;
  // Soften the edge with two passes of a box blur (canvas filters are missing on some phones).
  let m: Uint8Array = new Uint8Array(W * H);
  for (let p = 0; p < W * H; p++) m[p] = a[p * 4 + 3];
  const r = Math.max(1, Math.round(W * feather));
  for (let pass = 0; pass < 2; pass++) m = blur(blur(m, W, H, r, 1, W), H, W, r, W, 1);
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y * W + x]) {
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  if (x1 < 0) return null;
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  const crop = new Uint8Array(w * h);
  for (let j = 0; j < h; j++) crop.set(m.subarray((y0 + j) * W + x0, (y0 + j) * W + x0 + w), j * w);
  return { x: x0, y: y0, w, h, m: crop };
}

/** Running-mean blur along one axis: n cells per line, step between cells, stride between lines. */
function blur(src: Uint8Array, n: number, lines: number, r: number, step: number, stride: number) {
  const out = new Uint8Array(src.length);
  for (let l = 0; l < lines; l++) {
    const o = l * stride;
    const at = (k: number) => src[o + Math.min(n - 1, Math.max(0, k)) * step];
    let sum = 0;
    for (let k = -r; k <= r; k++) sum += at(k);
    for (let k = 0; k < n; k++) {
      out[o + k * step] = Math.round(sum / (2 * r + 1));
      sum += at(k + r + 1) - at(k - r);
    }
  }
  return out;
}

/** Can the error be seen and undone on this selection? Share of it that is not near white or near black. */
function headroom(src: ImageData, mask: Mask, err: number) {
  let all = 0, ok = 0;
  for (let j = 0; j < mask.h; j += 3) {
    for (let i = 0; i < mask.w; i += 3) {
      const a = mask.m[j * mask.w + i];
      if (a < 128) continue;
      const p = ((mask.y + j) * src.width + mask.x + i) * 4;
      const R = LIN[src.data[p]], G = LIN[src.data[p + 1]], B = LIN[src.data[p + 2]];
      const Y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
      const top = Math.max(R, G, B);
      all++;
      // Brightening needs headroom; darkening needs something above black.
      if (err > 0 ? Y > 0.02 && top * 2 ** err < 1.15 : Y > 0.05 && top < 0.95) ok++;
    }
  }
  return all ? ok / all : 0;
}

async function makeQ(i: number, level: Level, sign: number): Promise<Q | null> {
  try {
    const name = PICTURES[i].src.split('/').pop()!.replace(/\.\w+$/, '');
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/game/masks/${name}.json`);
    if (!res.ok) return null;
    const sel: Selections = await res.json();
    const [lo, hi] = level.size;
    const fit = sel.masks.filter((s) => s.a >= lo && s.a <= hi).sort(() => Math.random() - 0.5);
    if (!fit.length) return null;
    const { w, h, data } = await loadPixels(PICTURES[i].src, 700);
    const size = Math.round((level.stops + (Math.random() - 0.5) * 0.2) * 10) / 10;
    for (const s of fit) {
      const mask = draw(sel, s.r, w, h, level.feather);
      if (!mask) continue;
      for (const dir of [sign, -sign]) {
        if (headroom(data, mask, dir * size) >= 0.65) return { i, w, h, src: data, mask, err: dir * size };
      }
    }
  } catch {}
  return null;
}

/** Original linear light × 2^(mask × net stops), clipped only for display. net 0 gives back the original exactly. */
function paint(ctx: CanvasRenderingContext2D, q: Q, out: ImageData, net: number, showMask: boolean) {
  const { x, y, w, h, m } = q.mask;
  const lut = new Uint8ClampedArray(65536);
  for (let a = 0; a < 256; a++) {
    const gain = 2 ** ((net * a) / 255);
    for (let v = 0; v < 256; v++) lut[(a << 8) | v] = encode(Math.min(1, LIN[v] * gain));
  }
  const s = q.src.data, d = out.data;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const p = ((y + j) * q.w + x + i) * 4;
      const a = m[j * w + i];
      const t = showMask ? (a / 255) * 0.7 : 0;
      for (let c = 0; c < 3; c++) d[p + c] = lut[(a << 8) | s[p + c]] * (1 - t) + (c === 1 ? 40 : 255) * t;
    }
  }
  ctx.putImageData(out, 0, 0, x, y, w, h);
}

/** A black-and-white line round the selection, so it is clear what to balance. */
function trace(ctx: CanvasRenderingContext2D, { x, y, w, h, m }: Mask) {
  const inside = (i: number, j: number) => i >= 0 && j >= 0 && i < w && j < h && m[j * w + i] >= 128;
  for (let j = 0; j < h; j += 2) {
    for (let i = 0; i < w; i += 2) {
      if (!inside(i, j) || (inside(i - 2, j) && inside(i + 2, j) && inside(i, j - 2) && inside(i, j + 2))) continue;
      ctx.fillStyle = (i + j) % 12 < 6 ? '#fff' : '#000';
      ctx.fillRect(x + i - 1, y + j - 1, 3, 3);
    }
  }
}

// ---------- scores ----------

const TRIES = [1, 0.8, 0.6, 0.4]; // by number of wrong taps; 3 wrong taps shows the place
/** Share of the error removed (0.1 stop of grace), reduced by wrong taps. */
const points = (err: number, off: number, wrong: number) => Math.round(100 * Math.max(0, 1 - Math.max(0, off - 0.1001) / Math.abs(err)) * TRIES[wrong]);
const starsFor = (score: number) => (score >= 85 ? 3 : score >= 70 ? 2 : score >= 50 ? 1 : 0);

function loadRuns(): Run[] {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function suggest(runs: Run[]): { level: number; why: string } {
  const last = runs.at(-1);
  if (!last) return { level: 1, why: 'A gentle place to begin. Eight pictures.' };
  const n = last.level;
  if (last.score >= 70) return n < LEVELS.length ? { level: n + 1, why: `Good eye on level ${n}. Try the next one.` } : { level: n, why: 'Lovely work on the last level. Play it again to stay sharp.' };
  if (last.score < 45 && n > 1) return { level: n - 1, why: `Level ${n} is a big step. A round on level ${n - 1} will help.` };
  return { level: n, why: `You are getting there. 70 points earns two stars on level ${n}.` };
}

const FIND_TIPS = ['Squint until details blur. Look for one object that does not fit the lighting.', 'Compare each object with its neighbours and its shadow. One is lit in a way no lamp explains.'];
const FIX_TIPS = ['Move until the object sits in the same light as its neighbours. Go a little too far, then come back.', 'Look at what touches the object, then at the object. Match the two.'];

const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-fd-foreground px-4 py-2.5 text-[14px] font-medium text-fd-background hover:opacity-90 disabled:opacity-40';
const ghost = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-fd-border bg-fd-background px-4 py-2.5 text-[13px] font-medium text-fd-foreground hover:bg-fd-muted';

function Stars({ n, big }: { n: number; big?: boolean }) {
  return (
    <span role="img" aria-label={`${n} of 3 stars`} className="inline-flex gap-1">
      {[0, 1, 2].map((k) => (
        <Star key={k} aria-hidden className={`${big ? 'size-10' : 'size-4'} ${k < n ? 'fill-amber-400 text-amber-400' : 'text-fd-muted-foreground/40'} ${big && k < n ? 'kb-pop' : ''}`} style={big ? { animationDelay: `${k * 0.15}s` } : undefined} />
      ))}
    </span>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-2 flex gap-2 rounded-md border border-fd-border bg-fd-muted/50 px-3 py-2 text-left text-[13px] leading-snug">
      <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

// ---------- the game ----------

type View = 'original' | 'yours' | 'start' | 'mask';
type Answer = { score: number; off: number; net: number; wrong: number };

export function ValueBalanceGame() {
  const [runs, setRuns] = React.useState<Run[]>([]);
  const [level, setLevel] = React.useState(1);
  const [queue, setQueue] = React.useState<Q[] | null>(null);
  const [open, setOpen] = React.useState(false);
  const [i, setI] = React.useState(0);
  const [answers, setAnswers] = React.useState<Answer[]>([]);
  const [taps, setTaps] = React.useState<{ x: number; y: number }[]>([]); // wrong taps on this picture
  const [found, setFound] = React.useState(false);
  const [fix, setFix] = React.useState(0);
  const [moved, setMoved] = React.useState(false);
  const [view, setView] = React.useState<View>('original');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(false);
  const canvas = React.useRef<HTMLCanvasElement | null>(null);
  const out = React.useRef<{ q: Q; canvas: HTMLCanvasElement; img: ImageData } | null>(null);

  const q = queue?.[i];
  const result = answers[i];
  const done = queue !== null && i >= ROUNDS;

  React.useEffect(() => {
    const r = loadRuns();
    setRuns(r);
    setLevel(suggest(r).level);
  }, []);

  useBackToClose(open, () => setOpen(false));
  React.useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // From level 4 you commit to a number first: the picture does not move with the slider.
  const blind = level >= 4;
  const net = !q ? 0 : !result ? q.err + (blind ? 0 : fix) : view === 'yours' ? result.net : view === 'start' ? q.err : 0;
  const showMask = !!result && view === 'mask';
  const outline = found && !result && (blind || !moved);
  React.useEffect(() => {
    const el = canvas.current;
    if (!open || !q || !el) return;
    const ctx = el.getContext('2d')!;
    if (out.current?.q !== q || out.current.canvas !== el) {
      const img = new ImageData(new Uint8ClampedArray(q.src.data), q.w, q.h);
      out.current = { q, canvas: el, img };
      ctx.putImageData(img, 0, 0);
    }
    paint(ctx, q, out.current.img, net, showMask);
    if (outline) trace(ctx, q.mask);
  }, [open, q, net, showMask, outline]);

  const fresh = () => { setTaps([]); setFound(false); setFix(0); setMoved(false); setView('original'); };

  const start = async (n: number) => {
    setLevel(n); setLoading(true); setError(false);
    const lv = LEVELS[n - 1];
    const order = freshOrder();
    const signs = Array.from({ length: ROUNDS }, (_, k) => (k % 2 ? 1 : -1)).sort(() => Math.random() - 0.5);
    const qs: Q[] = [];
    // Load only what the round needs; a picture with no fair place for the mask is swapped for the next.
    for (let at = 0; qs.length < ROUNDS && at < Math.min(order.length, 60); ) {
      const batch = order.slice(at, at + ROUNDS - qs.length);
      const made = await Promise.all(batch.map((p, k) => makeQ(p, lv, signs[qs.length + k])));
      at += batch.length;
      for (const x of made) if (x) qs.push(x);
    }
    setLoading(false);
    if (qs.length < ROUNDS) return setError(true);
    markSeen(qs.map((x) => x.i));
    setQueue(qs); setI(0); setAnswers([]); fresh(); setOpen(true);
  };

  const tap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!q || found || result) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width, y = (e.clientY - box.top) / box.height;
    // A finger is wide: anything within about 14 screen pixels of the object counts.
    const slack = (14 * q.w) / box.width;
    const hit = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].some(([dx, dy]) => {
      const mx = Math.round(x * q.w + dx * slack) - q.mask.x, my = Math.round(y * q.h + dy * slack) - q.mask.y;
      return mx >= 0 && my >= 0 && mx < q.mask.w && my < q.mask.h && q.mask.m[my * q.mask.w + mx] > 64;
    });
    navigator.vibrate?.(hit ? 15 : 35);
    if (hit) setFound(true);
    else {
      setTaps((t) => [...t, { x, y }]);
      if (taps.length >= 2) setFound(true);
    }
  };

  const move = (v: number) => { setFix(Math.round(Math.min(MAX, Math.max(-MAX, v)) * 10) / 10); setMoved(true); };

  const check = () => {
    if (!q) return;
    const n = Math.round((q.err + fix) * 10) / 10;
    const wrong = taps.length;
    setAnswers((a) => [...a, { score: points(q.err, Math.abs(n), wrong), off: Math.abs(n), net: n, wrong }]);
  };

  const total = (a: Answer[]) => Math.round(a.reduce((s, v) => s + v.score, 0) / Math.max(1, a.length));
  const next = () => {
    if (i + 1 === ROUNDS) {
      const all = [...loadRuns(), { level, score: total(answers), at: Date.now() }].slice(-100);
      try { localStorage.setItem(STORE, JSON.stringify(all)); } catch {}
      setRuns(all);
    }
    fresh(); setI(i + 1);
  };

  const tip = suggest(runs);
  const best = (n: number) => Math.max(0, ...runs.filter((r) => r.level === n).map((r) => starsFor(r.score)));
  const lastRun = runs.at(-1);
  const good = (a: Answer) => a.score >= 70;
  // Misses in a row, this picture included: from the second one, offer a tip.
  let streak = 0;
  while (streak < answers.length && !good(answers[answers.length - 1 - streak])) streak++;
  const credit = q && PICTURES[q.i];
  const shown = taps.length >= 3;

  return (
    <div className="not-prose my-6">
      <div className="rounded-xl border border-fd-border bg-fd-card p-4">
        <div className="text-[12px] font-semibold uppercase tracking-widest text-fd-muted-foreground">Suggested</div>
        <div className="mt-1 text-[17px] font-semibold text-fd-foreground">Level {tip.level}: {LEVELS[tip.level - 1].name}</div>
        <p className="mt-1 text-[13px] leading-snug text-fd-foreground">{tip.why}</p>
        <p className="mt-1 text-[13px] leading-snug text-fd-muted-foreground">One thing in each picture is too light or too dark. Find it, then balance it.</p>
        {queue && !done ? (
          <>
            <button type="button" className={`mt-3 w-full ${primary}`} onClick={() => setOpen(true)}>Resume level {level}, picture {i + 1}</button>
            <button type="button" className={`mt-2 w-full ${ghost}`} disabled={loading} onClick={() => start(tip.level)}>{loading ? 'Preparing the pictures…' : 'Start a new round'}</button>
          </>
        ) : (
          <button type="button" className={`mt-3 w-full ${primary}`} disabled={loading} onClick={() => start(tip.level)}>{loading ? 'Preparing the pictures…' : `Play level ${tip.level}`}</button>
        )}
        {error && <p className="mt-2 text-[13px] text-rose-600">The pictures did not load. Check your connection and try again.</p>}
      </div>

      <div className="mt-4 grid gap-2">
        {LEVELS.map((lv) => (
          <button key={lv.n} type="button" disabled={loading} onClick={() => start(lv.n)} className={`flex min-h-14 items-center gap-3 rounded-xl border bg-fd-card px-3 py-2 text-left hover:bg-fd-muted disabled:opacity-60 ${lv.n === tip.level ? 'border-amber-400' : 'border-fd-border'}`}>
            <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold ${best(lv.n) >= 2 ? 'bg-fd-foreground text-fd-background' : 'bg-fd-muted text-fd-foreground'}`}>{lv.n}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-semibold text-fd-foreground">{lv.name}</span>
              <span className="block text-[12px] text-fd-muted-foreground">About {lv.stops} stops{lv.n >= 4 ? ' · no preview' : ''}</span>
            </span>
            <Stars n={best(lv.n)} />
          </button>
        ))}
      </div>
      {runs.length > 0 && (
        <button type="button" className="mt-1 min-h-11 text-[12px] text-fd-muted-foreground underline" onClick={() => { if (window.confirm('Erase your scores for this game on this device?')) { try { localStorage.removeItem(STORE); } catch {} setRuns([]); setLevel(1); setQueue(null); } }}>Erase my scores</button>
      )}

      {open && queue && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Value balance game" className="fixed inset-x-0 top-0 flex h-dvh touch-manipulation flex-col bg-fd-background text-fd-foreground" style={{ zIndex: 1000, paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="flex shrink-0 items-center gap-3 border-b border-fd-border px-3 py-1">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close the game" className="flex size-11 items-center justify-center rounded-md hover:bg-fd-muted"><X className="size-5" aria-hidden /></button>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium">Level {level} · {LEVELS[level - 1].name}</div>
              <div className="mt-1.5 flex gap-1" role="img" aria-label={done ? 'Round finished' : `Picture ${i + 1} of ${ROUNDS}`}>
                {Array.from({ length: ROUNDS }, (_, k) => (
                  <span key={k} className={`h-1.5 flex-1 rounded-full ${answers[k] ? (good(answers[k]) ? 'bg-emerald-500' : 'bg-amber-400') : k === i ? 'bg-fd-foreground/40' : 'bg-fd-muted'}`} />
                ))}
              </div>
            </div>
            <span className="min-w-12 text-right text-[15px] font-semibold tabular-nums">{answers.reduce((t, a) => t + a.score, 0)}</span>
          </div>

          {q && credit && !done ? (
            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              <div className="flex min-h-0 flex-1 items-center justify-center p-2" style={{ containerType: 'size' }}>
                <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: `${q.w} / ${q.h}`, width: `min(100cqw, calc(100cqh * ${q.w / q.h}))` }}>
                  <canvas key={i} ref={canvas} width={q.w} height={q.h} onClick={tap} role="img" aria-label={credit.credit} className={`block h-full w-full ${found ? '' : 'cursor-crosshair'}`} />
                  {!result && taps.map((t, k) => (
                    <X key={k} aria-hidden className="pointer-events-none absolute size-6 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-[0_0_2px_#000]" style={{ left: `${t.x * 100}%`, top: `${t.y * 100}%` }} />
                  ))}
                </div>
              </div>
              <div className="flex max-h-[55%] min-h-0 flex-col border-t border-fd-border md:max-h-none md:w-[380px] md:border-l md:border-t-0">
                <div key={`${i}-${found}-${!!result}`} className="min-h-0 overflow-y-auto overscroll-contain px-3 py-2" aria-live="polite">
                  {!found ? (
                    <>
                      <div className="text-[15px] font-semibold">{taps.length ? 'Not there yet. Look again and tap.' : 'Tap the thing that is too light or too dark.'}</div>
                      {taps.length >= 2 && <Tip>{FIND_TIPS[i % FIND_TIPS.length]}</Tip>}
                    </>
                  ) : !result ? (
                    <>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[15px] font-semibold">{blind ? 'Judge it: how many stops to fix it?' : shown ? 'It was here. Now balance it.' : 'Found it. Now balance it.'}</span>
                        <span className="shrink-0 text-[18px] font-semibold tabular-nums">{fix > 0 ? '+' : ''}{fix.toFixed(1)}<span className="text-[12px] text-fd-muted-foreground"> stops</span></span>
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <button type="button" aria-label="Darker" className={`size-11 shrink-0 !p-0 ${ghost}`} onClick={() => move(fix - 0.1)}><Minus className="size-4" aria-hidden /></button>
                        <input type="range" aria-label="Exposure of the selection, in stops" min={-MAX} max={MAX} step={0.1} value={fix} onChange={(e) => move(Number(e.target.value))} className="h-11 min-w-0 flex-1" />
                        <button type="button" aria-label="Lighter" className={`size-11 shrink-0 !p-0 ${ghost}`} onClick={() => move(fix + 0.1)}><Plus className="size-4" aria-hidden /></button>
                      </div>
                      <button type="button" className={`mt-1 w-full ${primary}`} disabled={!moved} onClick={check}>{moved ? 'Check' : 'Move the slider'}</button>
                      {blind && <p className="mt-1 text-[12px] text-fd-muted-foreground">No preview here: minus darkens, plus lightens. The picture changes after Check.</p>}
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between gap-2 text-[14px] font-medium">
                        <span>
                          {result.off <= 0.1 ? 'Spot on.' : result.off <= 0.3 ? 'Nice balance.' : good(result) ? 'Close.' : 'Good try.'}{' '}
                          {result.off === 0 ? 'Exactly the original.' : `${result.off.toFixed(1)} stops too ${result.net > 0 ? 'light' : 'dark'}.`}
                        </span>
                        <span className="kb-pop shrink-0 font-semibold tabular-nums">+{result.score}</span>
                      </div>
                      <p className="mt-0.5 text-[12.5px] text-fd-muted-foreground">It was {Math.abs(q.err).toFixed(1)} stops too {q.err > 0 ? 'light' : 'dark'}.</p>
                      <div className="mt-1.5 flex gap-1" role="group" aria-label="Compare">
                        {([['original', 'Original'], ['yours', 'Yours'], ['start', 'Before'], ['mask', 'Mask']] as const).map(([v, label]) => (
                          <button key={v} type="button" aria-pressed={view === v} className={`flex-1 !px-1 ${ghost} ${view === v ? '!border-fd-foreground' : ''}`} onClick={() => setView(v)}>{label}</button>
                        ))}
                      </div>
                      {streak >= 2 && <Tip>{result.wrong >= 2 ? FIND_TIPS[streak % 2] : FIX_TIPS[streak % 2]}</Tip>}
                    </>
                  )}
                  <p className="mt-1.5 text-[11px] leading-snug text-fd-muted-foreground">
                    {credit.credit}
                    {credit.page && <> · <a href={credit.page} target="_blank" rel="noreferrer" className="underline">Press release</a></>}
                  </p>
                </div>
                {result && (
                  <div className="shrink-0 border-t border-fd-border px-3 py-2">
                    <button type="button" className={`w-full ${primary}`} onClick={next}>{i + 1 === ROUNDS ? 'See my score' : 'Next'}<ArrowRight className="size-4" aria-hidden /></button>
                  </div>
                )}
              </div>
            </div>
          ) : lastRun && (
            <div className="min-h-0 flex-1 overflow-y-auto p-5 text-center" aria-live="polite">
              <div className="mt-2 text-[17px] font-semibold">{lastRun.score >= 70 ? 'Nicely balanced' : lastRun.score >= 50 ? 'Nearly there' : 'Good practice'}</div>
              <div className="mt-3"><Stars big n={starsFor(lastRun.score)} /></div>
              <div className="mt-2 text-[44px] font-semibold tabular-nums">{lastRun.score}<span className="text-[16px] text-fd-muted-foreground"> / 100</span></div>
              <div className="text-[13px] text-fd-muted-foreground">Average {(answers.reduce((s, a) => s + a.off, 0) / ROUNDS).toFixed(1)} stops off · {answers.filter((a) => !a.wrong).length} of {ROUNDS} found first tap</div>
              <p className="mx-auto mt-3 max-w-sm text-[13.5px]">{tip.why}</p>
              <div className="mx-auto mt-4 flex max-w-sm flex-col gap-2">
                <button type="button" className={primary} disabled={loading} onClick={() => start(tip.level)}>{loading ? 'Preparing the pictures…' : tip.level === level ? <><RotateCcw className="size-4" aria-hidden />Play level {level} again</> : <>Play level {tip.level}<ArrowRight className="size-4" aria-hidden /></>}</button>
                {tip.level !== level && <button type="button" className={ghost} disabled={loading} onClick={() => start(level)}>Replay level {level}</button>}
                <button type="button" className={ghost} onClick={() => setOpen(false)}>Choose a level</button>
              </div>
            </div>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
