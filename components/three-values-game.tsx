'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { Star, X } from 'lucide-react';
import { encode, freshOrder, LIN, loadPixels, lstar, markSeen, PICTURES } from '@/lib/game';
import { useBackToClose } from '@/lib/use-back-to-close';

const ROUNDS = 8;
const STORE = 'game-values-v1';
const NAMES = ['Dark', 'Mid', 'Light'];
/** Our own cut points on CIE L*: dark below 35, light above 65. */
const band = (L: number) => (L < 35 ? 0 : L > 65 ? 2 : 1);
const LEVELS = [
  { n: 1, name: 'In grey', grey: true, share: 0.75 },
  { n: 2, name: 'In colour', grey: false, share: 0.75 },
  { n: 3, name: 'In colour, closer calls', grey: false, share: 0.55 },
];

type Thing = { value: number; L: number; inside: Uint8Array; cx: number; cy: number };
type Q = { i: number; w: number; h: number; colour: ImageData; grey: ImageData; three: ImageData; things: Thing[] };

/** Objects from the stored selections that clearly belong to one of the three values. */
async function makeQ(i: number, share: number): Promise<Q | null> {
  try {
    const name = PICTURES[i].src.split('/').pop()!.replace(/\.\w+$/, '');
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/game/masks/${name}.json`);
    if (!res.ok) return null;
    const sel: { w: number; h: number; masks: { a: number; r: number[] }[] } = await res.json();
    const { w, h, data } = await loadPixels(PICTURES[i].src, 700);
    const L = new Float32Array(w * h);
    for (let p = 0; p < w * h; p++) L[p] = lstar(0.2126 * LIN[data.data[p * 4]] + 0.7152 * LIN[data.data[p * 4 + 1]] + 0.0722 * LIN[data.data[p * 4 + 2]]);
    const things: Thing[] = [];
    const taken = new Uint8Array(w * h);
    // The main objects first: large ones, with a little chance so rounds differ.
    const main = sel.masks.map((m) => ({ m, rank: m.a * (0.6 + Math.random()) })).filter(({ m }) => m.a >= 0.03).sort((a, b) => b.rank - a.rank);
    for (const { m } of main) {
      const small = new Uint8Array(sel.w * sel.h);
      let at = 0;
      m.r.forEach((n, k) => { if (k % 2) small.fill(1, at, at + n); at += n; });
      // A shape cut off by the frame is usually a scrap of the background, not an object.
      let edge = 0;
      for (let x = 0; x < sel.w; x++) edge += small[x] + small[(sel.h - 1) * sel.w + x];
      for (let y = 0; y < sel.h; y++) edge += small[y * sel.w] + small[y * sel.w + sel.w - 1];
      if (edge > 0.04 * 2 * (sel.w + sel.h)) continue;
      const inside = new Uint8Array(w * h);
      const counts = [0, 0, 0];
      let n = 0, sum = 0, sx = 0, sy = 0, overlap = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (!small[Math.floor((y * sel.h) / h) * sel.w + Math.floor((x * sel.w) / w)]) continue;
        const p = y * w + x;
        inside[p] = 1; n++; sum += L[p]; sx += x; sy += y; overlap += taken[p];
        counts[band(L[p])]++;
      }
      const value = counts.indexOf(Math.max(...counts));
      // One value has to hold most of the object, and objects must not sit on top of each other.
      if (!n || counts[value] / n < share || overlap / n > 0.1) continue;
      for (let p = 0; p < w * h; p++) if (inside[p]) taken[p] = 1;
      // Put the number on a pixel of the object, near its middle.
      let cx = 0, cy = 0, best = Infinity;
      for (let p = 0; p < w * h; p += 7) if (inside[p]) {
        const d = Math.hypot((p % w) - sx / n, Math.floor(p / w) - sy / n);
        if (d < best) { best = d; cx = p % w; cy = Math.floor(p / w); }
      }
      things.push({ value, L: sum / n, inside, cx, cy });
      if (things.length === 3) break;
    }
    if (things.length < 2) return null;
    const grey = new ImageData(w, h), three = new ImageData(w, h);
    const tones = [25, 50, 80].map((v) => encode(((v + 16) / 116) ** 3));
    for (let p = 0; p < w * h; p++) {
      const g = encode(L[p] <= 8 ? (L[p] * 27) / 24389 : ((L[p] + 16) / 116) ** 3);
      grey.data.set([g, g, g, 255], p * 4);
      const t = tones[band(L[p])];
      three.data.set([t, t, t, 255], p * 4);
    }
    return { i, w, h, colour: data, grey, three, things };
  } catch {
    return null;
  }
}

function paint(canvas: HTMLCanvasElement, q: Q, image: ImageData) {
  const ctx = canvas.getContext('2d')!;
  ctx.putImageData(image, 0, 0);
  ctx.font = `bold ${Math.round(q.w / 18)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  q.things.forEach((t, k) => {
    for (let y = 2; y < q.h - 2; y += 2) for (let x = 2; x < q.w - 2; x += 2) {
      const p = y * q.w + x;
      if (!t.inside[p] || (t.inside[p - 2] && t.inside[p + 2] && t.inside[p - 2 * q.w] && t.inside[p + 2 * q.w])) continue;
      ctx.fillStyle = (x + y) % 12 < 6 ? '#fff' : '#000';
      ctx.fillRect(x - 1, y - 1, 3, 3);
    }
    ctx.lineWidth = q.w / 120;
    ctx.strokeStyle = '#000';
    ctx.strokeText(String(k + 1), t.cx, t.cy);
    ctx.fillStyle = '#fff';
    ctx.fillText(String(k + 1), t.cx, t.cy);
  });
}

type Run = { level: number; score: number };
const stars = (score: number) => (score >= 95 ? 3 : score >= 80 ? 2 : score >= 60 ? 1 : 0);
const button = 'inline-flex min-h-11 items-center justify-center rounded-md border border-fd-border bg-fd-background px-3 text-[13px] font-medium hover:bg-fd-muted disabled:opacity-40';

export function ThreeValuesGame() {
  const [runs, setRuns] = React.useState<Run[]>([]);
  const [level, setLevel] = React.useState(1);
  const [qs, setQs] = React.useState<Q[] | null>(null);
  const [open, setOpen] = React.useState(false);
  const [i, setI] = React.useState(0);
  const [picks, setPicks] = React.useState<(number | null)[]>([]);
  const [checked, setChecked] = React.useState(false);
  const [map, setMap] = React.useState(false);
  const [tally, setTally] = React.useState({ right: 0, all: 0 });
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(false);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const q = qs?.[i];
  const lv = LEVELS[level - 1];
  const done = !!qs && i >= qs.length;

  React.useEffect(() => {
    try { setRuns(JSON.parse(localStorage.getItem(STORE) || '[]')); } catch {}
  }, []);
  useBackToClose(open, () => setOpen(false));
  React.useEffect(() => {
    if (open && q && canvas.current) paint(canvas.current, q, map ? q.three : lv.grey ? q.grey : q.colour);
  }, [open, q, map, lv.grey]);

  const start = async (n: number) => {
    setBusy(true); setError(false); setLevel(n);
    const made: Q[] = [];
    const order = freshOrder();
    for (let at = 0; made.length < ROUNDS && at < order.length; at += 6) {
      const batch = await Promise.all(order.slice(at, at + 6).map((k) => makeQ(k, LEVELS[n - 1].share)));
      for (const x of batch) if (x && made.length < ROUNDS) made.push(x);
    }
    setBusy(false);
    if (made.length < ROUNDS) return setError(true);
    markSeen(made.map((x) => x.i));
    setQs(made); setI(0); setPicks([]); setChecked(false); setMap(false); setTally({ right: 0, all: 0 }); setOpen(true);
  };

  const check = () => {
    if (!q) return;
    const right = q.things.filter((t, k) => picks[k] === t.value).length;
    setTally({ right: tally.right + right, all: tally.all + q.things.length });
    setChecked(true);
  };
  const next = () => {
    if (i + 1 === ROUNDS) {
      const all = [...runs, { level, score: Math.round((100 * tally.right) / tally.all) }].slice(-100);
      try { localStorage.setItem(STORE, JSON.stringify(all)); } catch {}
      setRuns(all);
    }
    setI(i + 1); setPicks([]); setChecked(false); setMap(false);
  };

  const best = (n: number) => Math.max(0, ...runs.filter((r) => r.level === n).map((r) => stars(r.score)));
  const last = runs.at(-1);
  const suggested = !last ? 1 : last.score >= 80 ? Math.min(3, last.level + 1) : last.level;

  return (
    <div className="my-6 grid gap-2">
      <p className="text-[13px]">{last ? `Last round: ${last.score}%. ` : ''}Suggested: level {suggested}.</p>
      {LEVELS.map((l) => (
        <button key={l.n} type="button" disabled={busy} onClick={() => start(l.n)} className={`${button} min-h-14 !justify-between`}>
          <span>{l.n}. {l.name}</span>
          <span className="flex gap-1" role="img" aria-label={`${best(l.n)} of 3 stars`}>{[0, 1, 2].map((k) => <Star key={k} aria-hidden className={`size-4 ${k < best(l.n) ? 'fill-amber-400 text-amber-400' : 'text-fd-muted-foreground/40'}`} />)}</span>
        </button>
      ))}
      {busy && <p className="text-[13px]">Preparing the pictures…</p>}
      {error && <p className="text-[13px] text-rose-600">The pictures did not load. Try again.</p>}

      {open && qs && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Three Values" className="fixed inset-x-0 top-0 flex h-dvh touch-manipulation flex-col bg-fd-background text-fd-foreground" style={{ zIndex: 1000, paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="flex shrink-0 items-center gap-3 border-b border-fd-border px-3 py-1">
            <button type="button" aria-label="Close" className="flex size-11 items-center justify-center" onClick={() => window.history.back()}><X className="size-5" aria-hidden /></button>
            <span className="flex-1 text-[13px] font-medium">Level {level}{!done && ` · ${i + 1} of ${ROUNDS}`}</span>
            <span className="text-[13px] tabular-nums">{tally.right} of {tally.all}</span>
          </div>
          {q && !done ? (
            <>
              <div className="flex min-h-0 flex-1 items-center justify-center p-2">
                <canvas key={i} ref={canvas} width={q.w} height={q.h} role="img" aria-label={PICTURES[q.i].credit} className="max-h-full max-w-full rounded-lg" />
              </div>
              <div className="max-h-[55%] shrink-0 overflow-y-auto border-t border-fd-border p-3">
                <div className="text-[15px] font-semibold">{checked ? 'Here are the values.' : 'Is each object mostly dark, mid or light?'}</div>
                {q.things.map((t, k) => (
                  <div key={k} className="mt-1.5 flex items-center gap-2">
                    <span className="w-4 text-[14px] font-semibold">{k + 1}</span>
                    {NAMES.map((name, v) => (
                      <button key={name} type="button" disabled={checked} aria-pressed={picks[k] === v}
                        onClick={() => setPicks((p) => { const n = [...p]; n[k] = v; return n; })}
                        className={`${button} flex-1 !opacity-100 ${checked && v === t.value ? '!border-emerald-500 !border-2' : picks[k] === v ? (checked ? '!border-amber-500 !border-2' : '!bg-fd-foreground !text-fd-background') : ''}`}>{name}</button>
                    ))}
                    {checked && <span className="w-7 text-right text-[12px] tabular-nums text-fd-muted-foreground">{Math.round(t.L)}</span>}
                  </div>
                ))}
                {checked ? (
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button type="button" className={button} aria-pressed={map} onClick={() => setMap(!map)}>{map ? 'Show picture' : 'Show 3 values'}</button>
                    <button type="button" className={`${button} !bg-fd-foreground !text-fd-background`} onClick={next}>Next</button>
                  </div>
                ) : (
                  <button type="button" className={`${button} mt-2 w-full`} disabled={q.things.some((_, k) => picks[k] == null)} onClick={check}>Check</button>
                )}
                <p className="mt-2 text-[11px] text-fd-muted-foreground">{PICTURES[q.i].credit}{PICTURES[q.i].page && <> · <a className="underline" href={PICTURES[q.i].page} target="_blank" rel="noreferrer">source</a></>}</p>
              </div>
            </>
          ) : last && (
            <div className="p-6 text-center">
              <div className="text-[17px] font-semibold">{last.score >= 80 ? 'Clear reading' : 'Good practice'}</div>
              <div className="mt-2 text-[44px] font-semibold tabular-nums">{last.score}%</div>
              <p className="text-[13px]">{tally.right} of {tally.all} objects. Before answering, squint and compare each object with the darkest and lightest areas.</p>
              <button type="button" className={`${button} mt-4 w-full`} disabled={busy} onClick={() => start(level)}>Play again</button>
              <button type="button" className={`${button} mt-2 w-full`} onClick={() => window.history.back()}>Choose a level</button>
            </div>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
