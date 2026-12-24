'use client';

import { ArrowRight, Lightbulb, Minus, Plus, RotateCcw, Star, X } from 'lucide-react';
import React from 'react';
import { createPortal } from 'react-dom';
import { encode, freshOrder, LIN, loadPixels, lstar, markSeen, PICTURES } from '@/lib/game';
import { useBackToClose } from '@/lib/use-back-to-close';

const ROUNDS = 8;
const STORE = 'game-balance-v1';
const MAX = 2.5; // slider range, in stops either way

/** size: mask radius as a share of the short side. core: share of that radius at full strength (the rest fades out). */
const LEVELS = [
  { n: 1, name: 'Loud and large', stops: 1.8, size: 0.34, core: 0.5 },
  { n: 2, name: 'Clear patch', stops: 1.4, size: 0.3, core: 0.4 },
  { n: 3, name: 'Softer edge', stops: 1.1, size: 0.26, core: 0.3 },
  { n: 4, name: 'Quiet shift', stops: 0.8, size: 0.22, core: 0.15 },
  { n: 5, name: 'Whisper', stops: 0.55, size: 0.18, core: 0 },
];
type Level = (typeof LEVELS)[number];
type Run = { level: number; score: number; at: number };
type Mask = { cx: number; cy: number; rx: number; ry: number; x: number; y: number; w: number; h: number; m: Uint8Array };
type Q = { i: number; w: number; h: number; src: ImageData; mask: Mask; err: number };

// ---------- the mask: this and the stop value are the ground truth ----------

const smooth = (t: number) => t * t * (3 - 2 * t);
/** Strength 0 to 1 at normalised elliptical distance d. */
const fall = (d: number, core: number) => (d >= 1 ? 0 : d <= core ? 1 : smooth((1 - d) / (1 - core)));

/** Try places on the picture and keep one where the error can be seen: detail, and little near-white or near-black. */
function place(src: ImageData, level: Level, err: number): Mask | null {
  const { width: W, height: H, data } = src;
  const found: { score: number; cx: number; cy: number; rx: number; ry: number }[] = [];
  for (let t = 0; t < 70; t++) {
    const k = 0.8 + Math.random() * 0.45;
    const r = Math.min(W, H) * level.size;
    const rx = r * k, ry = r / k;
    const cx = rx * 0.75 + Math.random() * (W - rx * 1.5);
    const cy = ry * 0.75 + Math.random() * (H - ry * 1.5);
    let all = 0, ok = 0, sum = 0, sq = 0;
    for (let y = Math.max(0, Math.round(cy - ry)); y < Math.min(H, cy + ry); y += 4) {
      for (let x = Math.max(0, Math.round(cx - rx)); x < Math.min(W, cx + rx); x += 4) {
        const m = fall(Math.hypot((x - cx) / rx, (y - cy) / ry), level.core);
        if (!m) continue;
        const p = (y * W + x) * 4;
        const R = LIN[data[p]], G = LIN[data[p + 1]], B = LIN[data[p + 2]];
        const Y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
        const top = Math.max(R, G, B);
        const L = lstar(Y);
        all += m; sum += m * L; sq += m * L * L;
        // Brightening needs headroom; darkening needs something above black.
        if (err > 0 ? Y > 0.02 && top * 2 ** err < 1.15 : Y > 0.05 && top < 0.95) ok += m;
      }
    }
    if (!all) continue;
    const share = ok / all;
    const detail = Math.sqrt(Math.max(0, sq / all - (sum / all) ** 2));
    if (share >= 0.65 && detail >= 5) found.push({ score: share * share * Math.min(detail, 22), cx, cy, rx, ry });
  }
  if (!found.length) return null;
  found.sort((a, b) => b.score - a.score);
  const { cx, cy, rx, ry } = found[Math.floor(Math.random() * Math.min(6, found.length))];
  const x = Math.max(0, Math.floor(cx - rx)), y = Math.max(0, Math.floor(cy - ry));
  const w = Math.min(W, Math.ceil(cx + rx)) - x, h = Math.min(H, Math.ceil(cy + ry)) - y;
  const m = new Uint8Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m[j * w + i] = Math.round(255 * fall(Math.hypot((x + i - cx) / rx, (y + j - cy) / ry), level.core));
  return { cx, cy, rx, ry, x, y, w, h, m };
}

async function makeQ(i: number, level: Level, sign: number): Promise<Q | null> {
  try {
    const { w, h, data } = await loadPixels(PICTURES[i].src, 700);
    const size = Math.round((level.stops + (Math.random() - 0.5) * 0.2) * 10) / 10;
    for (const s of [sign, -sign]) {
      const mask = place(data, level, s * size);
      if (mask) return { i, w, h, src: data, mask, err: s * size };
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

const FIND_TIPS = ['Squint until details blur. Look for a soft cloud that does not fit the lighting.', 'Compare both sides of the same object. One side may be lit in a way no lamp explains.'];
const FIX_TIPS = ['Move until the patch edge disappears. Go a little too far, then come back.', 'Look just outside the patch, then inside. Match the two, not the whole picture.'];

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

  const net = !q ? 0 : !result ? q.err + fix : view === 'yours' ? result.net : view === 'start' ? q.err : 0;
  const showMask = !!result && view === 'mask';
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
  }, [open, q, net, showMask]);

  const fresh = () => { setTaps([]); setFound(false); setFix(0); setMoved(false); setView('original'); };

  const start = async (n: number) => {
    setLevel(n); setLoading(true); setError(false);
    const lv = LEVELS[n - 1];
    const order = freshOrder();
    const signs = Array.from({ length: ROUNDS }, (_, k) => (k % 2 ? 1 : -1)).sort(() => Math.random() - 0.5);
    const qs: Q[] = [];
    // Load only what the round needs; a picture with no fair place for the mask is swapped for the next.
    for (let at = 0; qs.length < ROUNDS && at < Math.min(order.length, 40); ) {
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
    const hit = Math.hypot((x * q.w - q.mask.cx) / q.mask.rx, (y * q.h - q.mask.cy) / q.mask.ry) <= 1;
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
        <p className="mt-1 text-[13px] leading-snug text-fd-muted-foreground">One patch in each picture is too light or too dark. Find it, then balance it.</p>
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
              <span className="block text-[12px] text-fd-muted-foreground">About {lv.stops} stops</span>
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
                  {/* The ring only shows until the slider moves, so it does not get in the way of judging the edge. */}
                  {found && !result && !moved && (
                    <span aria-hidden className="kb-pop pointer-events-none absolute rounded-[50%] border-2 border-dashed border-white shadow-[0_0_0_1px_#000]" style={{ left: `${((q.mask.cx - q.mask.rx) / q.w) * 100}%`, top: `${((q.mask.cy - q.mask.ry) / q.h) * 100}%`, width: `${(q.mask.rx / q.w) * 200}%`, height: `${(q.mask.ry / q.h) * 200}%` }} />
                  )}
                </div>
              </div>
              <div className="flex max-h-[55%] min-h-0 flex-col border-t border-fd-border md:max-h-none md:w-[380px] md:border-l md:border-t-0">
                <div key={`${i}-${found}-${!!result}`} className="min-h-0 overflow-y-auto overscroll-contain px-3 py-2" aria-live="polite">
                  {!found ? (
                    <>
                      <div className="text-[15px] font-semibold">{taps.length ? 'Not there yet. Look again and tap.' : 'Tap the patch that is too light or too dark.'}</div>
                      {taps.length >= 2 && <Tip>{FIND_TIPS[i % FIND_TIPS.length]}</Tip>}
                    </>
                  ) : !result ? (
                    <>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[15px] font-semibold">{shown ? 'It was here. Now balance it.' : 'Found it. Now balance it.'}</span>
                        <span className="shrink-0 text-[18px] font-semibold tabular-nums">{fix > 0 ? '+' : ''}{fix.toFixed(1)}<span className="text-[12px] text-fd-muted-foreground"> stops</span></span>
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <button type="button" aria-label="Darker" className={`size-11 shrink-0 !p-0 ${ghost}`} onClick={() => move(fix - 0.1)}><Minus className="size-4" aria-hidden /></button>
                        <input type="range" aria-label="Exposure of the patch, in stops" min={-MAX} max={MAX} step={0.1} value={fix} onChange={(e) => move(Number(e.target.value))} className="h-11 min-w-0 flex-1" />
                        <button type="button" aria-label="Lighter" className={`size-11 shrink-0 !p-0 ${ghost}`} onClick={() => move(fix + 0.1)}><Plus className="size-4" aria-hidden /></button>
                      </div>
                      <button type="button" className={`mt-1 w-full ${primary}`} disabled={!moved} onClick={check}>{moved ? 'Check' : 'Move the slider'}</button>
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
                      <p className="mt-0.5 text-[12.5px] text-fd-muted-foreground">The patch was {Math.abs(q.err).toFixed(1)} stops too {q.err > 0 ? 'light' : 'dark'}.</p>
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
