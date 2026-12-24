'use client';

import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import React from 'react';
import { createPortal } from 'react-dom';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const ROUNDS = 10;
const STORE = 'game-luminance-v1';

const IMAGES = [
  { src: '/images/visual/refs/heda-still-life.jpg', credit: 'Willem Claesz. Heda, Still Life with a Gilt Cup (1635) · Rijksmuseum, SK-A-4830 / Wikimedia Commons' },
  { src: '/images/visual/refs/adams-tetons-1942.jpg', credit: 'Ansel Adams, The Tetons and the Snake River (1942) · U.S. National Archives / Wikimedia Commons' },
  { src: '/images/visual/refs/chanel_no5-edp_2026.jpg', credit: 'Chanel N°5 Eau de Parfum, holiday 2026 packshot · © Chanel, brand product imagery, private study' },
  { src: '/images/visual/refs/dior_sauvage-edp_2026.jpg', credit: 'Dior Sauvage Eau de Parfum packshot · © Parfums Christian Dior, brand product imagery, private study' },
  { src: '/images/visual/refs/dior_miss-dior-edp_2026.jpg', credit: 'Miss Dior packshot · © Parfums Christian Dior, from the KB reference set, private study' },
  { src: '/images/visual/refs/guerlain_mon-guerlain_2017.jpg', credit: 'Mon Guerlain Eau de Parfum packshot (2017) · © Guerlain, from the KB reference set, private study' },
  { src: '/images/visual/refs/guerlain_orchidee-imperiale-the-longevity-cream_2025.jpg', credit: 'Guerlain Orchidée Impériale cream (2025) · © Guerlain, from the KB reference set, private study' },
  { src: '/images/visual/cases/guerlain-lheure-bleue-with-love.jpg', credit: "Guerlain L'Heure Bleue With Love key visual · © Guerlain, from the KB case studies, private study" },
  { src: '/images/visual/cases/dior-addict-hero.jpg', credit: 'Dior Addict Rosy Glow · © Parfums Christian Dior, from the KB case studies, private study' },
];

type Kind = 'compare' | 'guess' | 'stops';
type Level = { n: number; name: string; kind: Kind; grey: boolean; gap?: [number, number]; pass: number; goal: string };

/** Pass marks are our own choice, not a published standard. */
const LEVELS: Level[] = [
  { n: 1, name: 'Which is lighter? Big gaps, grey', kind: 'compare', grey: true, gap: [15, 40], pass: 90, goal: '9 of 10 right' },
  { n: 2, name: 'Which is lighter? Small gaps, grey', kind: 'compare', grey: true, gap: [4, 12], pass: 80, goal: '8 of 10 right' },
  { n: 3, name: 'Which is lighter? In colour', kind: 'compare', grey: false, gap: [4, 15], pass: 80, goal: '8 of 10 right' },
  { n: 4, name: 'How light is it? 0 to 100, grey', kind: 'guess', grey: true, pass: 68, goal: 'average miss of 8 or less' },
  { n: 5, name: 'How light is it? 0 to 100, colour', kind: 'guess', grey: false, pass: 68, goal: 'average miss of 8 or less' },
  { n: 6, name: 'How many stops apart? In colour', kind: 'stops', grey: false, pass: 75, goal: 'average miss of half a stop or less' },
];

// ---------- ground truth ----------

const LIN = Array.from({ length: 256 }, (_, v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});
const lstar = (Y: number) => (Y <= 216 / 24389 ? (Y * 24389) / 27 : 116 * Math.cbrt(Y) - 16);
const encode = (Y: number) => Math.round(255 * (Y <= 0.0031308 ? Y * 12.92 : 1.055 * Y ** (1 / 2.4) - 0.055));

type Spot = { x: number; y: number; r: number; Y: number; L: number; rgb: [number, number, number]; chroma: number };
type Pic = { i: number; w: number; h: number; colour: string; grey: string; spots: Spot[] };

/** Read the pixels of one image and keep every round patch that is even enough to have one fair answer. */
async function loadPic(i: number): Promise<Pic> {
  const img = new Image();
  img.src = `${BASE}${IMAGES[i].src}`;
  await img.decode();
  const w = Math.min(900, img.naturalWidth);
  const h = Math.round((img.naturalHeight * w) / img.naturalWidth);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, w, h);
  const colour = canvas.toDataURL('image/jpeg', 0.95);
  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;
  const lum = new Float32Array(w * h);
  for (let p = 0; p < w * h; p++) {
    lum[p] = 0.2126 * LIN[px[p * 4]] + 0.7152 * LIN[px[p * 4 + 1]] + 0.0722 * LIN[px[p * 4 + 2]];
  }

  const r = Math.max(6, Math.round(w * 0.014));
  const spots: Spot[] = [];
  for (let y = r * 3; y < h - r * 3; y += r * 2) {
    for (let x = r * 3; x < w - r * 3; x += r * 2) {
      let n = 0, sY = 0, sL = 0, sL2 = 0, R = 0, G = 0, B = 0;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (dx * dx + dy * dy > r * r) continue;
          const p = (y + dy) * w + x + dx;
          const L = lstar(lum[p]);
          n++; sY += lum[p]; sL += L; sL2 += L * L;
          R += px[p * 4]; G += px[p * 4 + 1]; B += px[p * 4 + 2];
        }
      }
      const sd = Math.sqrt(Math.max(0, sL2 / n - (sL / n) ** 2));
      if (sd > 3) continue;
      const rgb: [number, number, number] = [Math.round(R / n), Math.round(G / n), Math.round(B / n)];
      spots.push({ x, y, r, Y: sY / n, L: lstar(sY / n), rgb, chroma: Math.max(...rgb) - Math.min(...rgb) });
    }
  }

  // Same luminance, no colour: this is the grey picture used on the grey levels and in the answers.
  for (let p = 0; p < w * h; p++) {
    const v = encode(lum[p]);
    px[p * 4] = v; px[p * 4 + 1] = v; px[p * 4 + 2] = v;
  }
  ctx.putImageData(data, 0, 0);
  return { i, w, h, colour, grey: canvas.toDataURL('image/jpeg', 0.95), spots };
}

// ---------- questions ----------

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const stopsBetween = (a: number, b: number) => Math.abs(Math.log2(a / b));

/** Choose a spot from a random lightness band first, so large flat backgrounds do not fill every round. */
function sample(spots: Spot[], colourful: boolean): Spot {
  const vivid = spots.filter((s) => s.chroma > 50);
  const pool = colourful && vivid.length > 8 && Math.random() < 0.6 ? vivid : spots;
  const bands = [0, 1, 2, 3, 4].map((b) => pool.filter((s) => Math.min(4, Math.floor(s.L / 20)) === b)).filter((b) => b.length);
  return pick(pick(bands));
}

function makeSpots(pic: Pic, level: Level): Spot[] | null {
  if (level.kind === 'guess') return [sample(pic.spots, !level.grey)];
  for (let t = 0; t < 300; t++) {
    const a = sample(pic.spots, !level.grey);
    const b = sample(pic.spots, !level.grey);
    if (Math.hypot(a.x - b.x, a.y - b.y) < a.r * 6) continue;
    const gap = Math.abs(a.L - b.L);
    if (level.gap && gap >= level.gap[0] && gap <= level.gap[1]) return [a, b];
    // Stops: leave out near-black, where JPEG noise makes a ratio unreliable.
    if (level.kind === 'stops' && a.Y > 0.01 && b.Y > 0.01 && stopsBetween(a.Y, b.Y) <= 6) {
      return a.Y > b.Y ? [a, b] : [b, a];
    }
  }
  return null;
}

// ---------- score history ----------

type Answer = { score: number; miss: number; signed?: number; band?: number; vivid?: boolean };
type Run = { level: number; score: number; miss: number; at: number; answers: Answer[] };

function loadRuns(): Run[] {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

const mean = (a: number[]) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0);
const missText = (kind: Kind, miss: number) =>
  kind === 'compare' ? `${Math.round(miss * 10)} of 10 wrong` : kind === 'guess' ? `average miss ${miss.toFixed(1)} on the 0–100 scale` : `average miss ${miss.toFixed(1)} stops`;

/** Which level to play next, from the last three runs of the level just played (or the last one played). */
function suggest(runs: Run[]): { level: number; why: string } {
  const last = runs[runs.length - 1];
  if (!last) return { level: 1, why: 'No score yet. Start at the bottom.' };
  const L = LEVELS[last.level - 1];
  const recent = runs.filter((r) => r.level === last.level).slice(-3);
  const passed = recent.filter((r) => r.score >= L.pass).length;
  if (passed >= 2) {
    return L.n < LEVELS.length
      ? { level: L.n + 1, why: `You passed level ${L.n} twice in your last ${recent.length} rounds. Move up.` }
      : { level: L.n, why: 'You are passing the last level. Replay it to keep it sharp.' };
  }
  if (recent.length >= 2 && mean(recent.map((r) => r.score)) < L.pass - 30 && L.n > 1) {
    return { level: L.n - 1, why: `Level ${L.n} is well below its pass mark (${L.goal}). Build up on level ${L.n - 1} first.` };
  }
  return { level: L.n, why: passed === 1 ? `One pass on level ${L.n}. Pass it once more to move up.` : `Stay on level ${L.n} until you get ${L.goal}.` };
}

/** Patterns in the last 50 estimates or comparisons. Silent until there is enough to say something. */
function habits(runs: Run[]): string[] {
  const out: string[] = [];
  const all = (k: Kind) => runs.filter((r) => LEVELS[r.level - 1].kind === k).flatMap((r) => r.answers).slice(-50);
  const g = all('guess');
  if (g.length >= 20) {
    ['dark spots (under 35)', 'middle spots (35 to 65)', 'light spots (over 65)'].forEach((name, b) => {
      const s = g.filter((a) => a.band === b).map((a) => a.signed!);
      const m = mean(s);
      if (s.length >= 5 && Math.abs(m) >= 5) out.push(`On ${name} you guess too ${m > 0 ? 'light' : 'dark'}, by about ${Math.round(Math.abs(m))}.`);
    });
    const vivid = g.filter((a) => a.vivid).map((a) => a.miss);
    const dull = g.filter((a) => !a.vivid).map((a) => a.miss);
    if (vivid.length >= 6 && dull.length >= 6 && mean(vivid) - mean(dull) >= 4) out.push('Strong colours throw you off more than muted ones. Play level 5 and check the grey after each answer.');
  }
  const s = all('stops');
  if (s.length >= 10) {
    const m = mean(s.map((a) => a.signed!));
    if (Math.abs(m) >= 0.4) out.push(`You ${m > 0 ? 'over' : 'under'}-estimate stops, by about ${Math.abs(m).toFixed(1)}.`);
  }
  return out;
}

// ---------- the game ----------

const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-fd-foreground px-4 py-2.5 text-[14px] font-medium text-fd-background hover:opacity-90 disabled:opacity-40';
const ghost = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-fd-border bg-fd-background px-4 py-2.5 text-[13px] font-medium text-fd-foreground hover:bg-fd-muted';

function Picture({ pic, spots, grey }: { pic: Pic; spots: Spot[]; grey: boolean }) {
  return (
    <div className="relative flex min-h-0 flex-1 items-center justify-center p-2" style={{ containerType: 'size' }}>
      <div className="relative" style={{ aspectRatio: `${pic.w} / ${pic.h}`, width: `min(100cqw, calc(100cqh * ${pic.w / pic.h}))` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={grey ? pic.grey : pic.colour} alt={IMAGES[pic.i].credit} className="h-full w-full rounded-lg" draggable={false} />
        <svg viewBox={`0 0 ${pic.w} ${pic.h}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
          {spots.map((s, k) => {
            // The ring sits well outside the patch so it does not change how the patch looks.
            const R = s.r * 2.4;
            return (
              <g key={k}>
                <circle cx={s.x} cy={s.y} r={R} fill="none" stroke="#000" strokeWidth={pic.w / 150} />
                <circle cx={s.x} cy={s.y} r={R} fill="none" stroke="#fff" strokeWidth={pic.w / 350} />
                {spots.length > 1 && (
                  <text x={s.x} y={s.y - R - pic.w / 80} textAnchor="middle" fontSize={pic.w / 20} fontWeight="700" fill="#fff" stroke="#000" strokeWidth={pic.w / 200} paintOrder="stroke">{'AB'[k]}</text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/** The patches cut out and set side by side on mid grey: what is left when the surroundings are gone. */
function Swatches({ spots, greys }: { spots: Spot[]; greys?: boolean }) {
  return (
    <div className="mt-2 flex justify-center gap-2 rounded-md p-3" style={{ background: 'rgb(119,119,119)' }}>
      {spots.map((s, k) => (
        <div key={k} className="flex flex-col items-center gap-1">
          <div className="size-16 rounded-sm" style={{ background: greys ? `rgb(${encode(s.Y)},${encode(s.Y)},${encode(s.Y)})` : `rgb(${s.rgb.join(',')})` }} />
          <span className="rounded-sm bg-black px-1.5 text-[12px] font-semibold text-white">{spots.length > 1 ? `${'AB'[k]}: ` : ''}{Math.round(s.L)}</span>
        </div>
      ))}
    </div>
  );
}

type Q = { pic: Pic; spots: Spot[] };

export function LuminanceGame() {
  const [runs, setRuns] = React.useState<Run[]>([]);
  const [level, setLevel] = React.useState(1);
  const [queue, setQueue] = React.useState<Q[] | null>(null);
  const [i, setI] = React.useState(0);
  const [answers, setAnswers] = React.useState<Answer[]>([]);
  const [result, setResult] = React.useState<{ answer: Answer; text: string; right: boolean } | null>(null);
  const [value, setValue] = React.useState(50);
  const [showGrey, setShowGrey] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(false);
  const cache = React.useRef(new Map<number, Promise<Pic>>());
  const L = LEVELS[level - 1];

  React.useEffect(() => {
    const r = loadRuns();
    setRuns(r);
    setLevel(suggest(r).level);
  }, []);

  React.useEffect(() => {
    if (!queue) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setQueue(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', onKey);
    };
  }, [queue]);

  const start = async (n: number) => {
    const lv = LEVELS[n - 1];
    setLevel(n); setLoading(true); setError(false);
    try {
      const pics = await Promise.all(
        IMAGES.map((_, k) => {
          let p = cache.current.get(k);
          if (!p) {
            p = loadPic(k);
            p.catch(() => cache.current.delete(k));
            cache.current.set(k, p);
          }
          return p;
        }),
      );
      const qs: Q[] = [];
      let order: Pic[] = [];
      for (let t = 0; qs.length < ROUNDS && t < 100; t++) {
        if (!order.length) order = [...pics].sort(() => Math.random() - 0.5);
        const pic = order.pop()!;
        const spots = makeSpots(pic, lv);
        if (spots) qs.push({ pic, spots });
      }
      if (qs.length < ROUNDS) throw new Error('not enough spots');
      setQueue(qs); setI(0); setAnswers([]); setResult(null); setShowGrey(false); setValue(lv.kind === 'stops' ? 1 : 50);
    } catch {
      setError(true);
    }
    setLoading(false);
  };

  const q = queue?.[i];

  const submit = (choice: number) => {
    if (!q || result) return;
    const [a, b] = q.spots;
    let answer: Answer, text: string, right: boolean;
    if (L.kind === 'compare') {
      const truth = a.L > b.L ? 0 : 1;
      right = choice === truth;
      answer = { score: right ? 100 : 0, miss: right ? 0 : 1 };
      text = `${right ? 'Right' : 'Wrong'}: ${'AB'[truth]} is lighter, by ${Math.round(Math.abs(a.L - b.L))} points.`;
    } else if (L.kind === 'guess') {
      const signed = choice - a.L;
      const miss = Math.abs(signed);
      right = miss <= 8;
      answer = { score: Math.max(0, Math.round(100 - 4 * miss)), miss, signed, band: a.L < 35 ? 0 : a.L > 65 ? 2 : 1, vivid: a.chroma > 50 };
      text = `It is ${Math.round(a.L)}. You said ${choice}: ${miss < 1.5 ? 'spot on' : `${Math.round(miss)} too ${signed > 0 ? 'light' : 'dark'}`}.`;
    } else {
      const truth = stopsBetween(a.Y, b.Y);
      const signed = choice - truth;
      const miss = Math.abs(signed);
      right = miss <= 0.5;
      answer = { score: Math.max(0, Math.round(100 - 50 * miss)), miss, signed };
      text = `${truth.toFixed(1)} stops: A sends ${(a.Y / b.Y).toFixed(1)}× the light of B. You said ${choice}.`;
    }
    navigator.vibrate?.(right ? 15 : [40, 60, 40]);
    setResult({ answer, text, right });
    setAnswers((x) => [...x, answer]);
  };

  const next = () => {
    if (i + 1 === ROUNDS) {
      const run: Run = { level, score: Math.round(mean(answers.map((a) => a.score))), miss: mean(answers.map((a) => a.miss)), at: Date.now(), answers };
      const all = [...loadRuns(), run].slice(-200);
      try { localStorage.setItem(STORE, JSON.stringify(all)); } catch {}
      setRuns(all);
    } else {
      setValue(L.kind === 'stops' ? 1 : 50);
    }
    setResult(null); setShowGrey(false); setI(i + 1);
  };

  const tip = suggest(runs);
  const notes = habits(runs);
  const done = queue !== null && i >= ROUNDS;
  const lastRun = runs[runs.length - 1];

  return (
    <div className="not-prose my-6">
      <div className="rounded-xl border border-fd-border bg-fd-card p-4">
        <div className="text-[12px] font-semibold uppercase tracking-widest text-fd-muted-foreground">Suggested</div>
        <div className="mt-1 text-[17px] font-semibold text-fd-foreground">Level {tip.level}: {LEVELS[tip.level - 1].name}</div>
        <p className="mt-1 text-[13px] leading-snug text-fd-foreground">{tip.why}</p>
        {notes.map((n) => <p key={n} className="mt-1 text-[13px] leading-snug text-fd-foreground">• {n}</p>)}
        <button type="button" className={`mt-3 w-full ${primary}`} disabled={loading} onClick={() => start(tip.level)}>{loading ? 'Reading the pictures…' : `Play level ${tip.level}`}</button>
        {error && <p className="mt-2 text-[13px] text-rose-600">A picture did not load. Check your connection and try again.</p>}
      </div>

      <div className="mt-4 text-[12px] font-semibold uppercase tracking-widest text-fd-muted-foreground">Or pick a level</div>
      <div className="mt-2 grid gap-2">
        {LEVELS.map((lv) => {
          const mine = runs.filter((r) => r.level === lv.n);
          const best = mine.length ? Math.max(...mine.map((r) => r.score)) : null;
          return (
            <button key={lv.n} type="button" disabled={loading} onClick={() => start(lv.n)} className="rounded-xl border border-fd-border bg-fd-card px-4 py-3 text-left hover:bg-fd-muted disabled:opacity-60">
              <div className="text-[14px] font-semibold text-fd-foreground">{lv.n}. {lv.name}</div>
              <div className="mt-0.5 text-[12px] text-fd-muted-foreground">
                Pass: {lv.goal}
                {best !== null && ` · best ${best} · last ${mine.slice(-5).map((r) => r.score).join(', ')}`}
              </div>
            </button>
          );
        })}
      </div>
      {runs.length > 0 && (
        <button type="button" className="mt-3 text-[12px] text-fd-muted-foreground underline" onClick={() => { if (window.confirm('Erase all your scores on this device?')) { try { localStorage.removeItem(STORE); } catch {} setRuns([]); setLevel(1); } }}>Erase my scores</button>
      )}

      {queue && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Luminance game" className="fixed inset-x-0 top-0 flex h-dvh flex-col bg-fd-background text-fd-foreground" style={{ zIndex: 1000 }}>
          <div className="flex shrink-0 items-center gap-3 border-b border-fd-border px-3 py-2">
            <button type="button" onClick={() => setQueue(null)} aria-label="Close the game" className="flex size-11 items-center justify-center rounded-md hover:bg-fd-muted"><X className="size-5" aria-hidden /></button>
            <div className="flex-1 text-[13px] font-medium">Level {level}{!done && ` · ${i + 1} of ${ROUNDS}`}</div>
            <span className="text-[13px] tabular-nums text-fd-muted-foreground">{answers.length ? `score ${Math.round(mean(answers.map((a) => a.score)))}` : ''}</span>
          </div>

          {q && !done ? (
            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              <Picture pic={q.pic} spots={q.spots} grey={result ? showGrey : L.grey} />
              <div className="flex max-h-[55%] min-h-0 flex-col border-t border-fd-border md:max-h-none md:w-[380px] md:border-l md:border-t-0">
                <div className="min-h-0 overflow-y-auto p-3" aria-live="polite">
                  {!result ? (
                    L.kind === 'compare' ? (
                      <>
                        <div className="text-[15px] font-semibold">Which spot is lighter?</div>
                        <div className="mt-2.5 flex gap-2">
                          {[0, 1].map((k) => <button key={k} type="button" className={`flex-1 ${ghost}`} onClick={() => submit(k)}>{'AB'[k]}</button>)}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-[15px] font-semibold">{L.kind === 'guess' ? 'How light is the circled spot? 0 is black, 100 is screen white.' : 'A is the lighter spot. How many stops above B? 1 stop = twice the light.'}</div>
                        <div className="mt-2 text-center text-[28px] font-semibold tabular-nums">{value}</div>
                        <input type="range" aria-label="Your estimate" min={0} max={L.kind === 'guess' ? 100 : 6} step={L.kind === 'guess' ? 1 : 0.5} value={value} onChange={(e) => setValue(Number(e.target.value))} className="h-11 w-full" />
                        <button type="button" className={`mt-2 w-full ${primary}`} onClick={() => submit(value)}>Check</button>
                      </>
                    )
                  ) : (
                    <>
                      <div className="flex gap-2.5 rounded-md border border-fd-border bg-fd-card px-3 py-2.5 text-[14px] font-medium">
                        {result.right ? <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden /> : <X className="mt-0.5 size-4 shrink-0 text-rose-600" aria-hidden />}
                        <span>{result.text}</span>
                      </div>
                      <Swatches spots={q.spots} greys={showGrey} />
                      <button type="button" className={`mt-2 w-full ${ghost}`} aria-pressed={showGrey} onClick={() => setShowGrey((v) => !v)}>{showGrey ? 'Show colour' : 'Show in grey'}</button>
                    </>
                  )}
                  <p className="mt-2 text-[11px] text-fd-muted-foreground">{IMAGES[q.pic.i].credit}</p>
                </div>
                {result && (
                  <div className="shrink-0 border-t border-fd-border p-3">
                    <button type="button" className={`w-full ${primary}`} onClick={next}>{i + 1 === ROUNDS ? 'See my score' : 'Next'}<ArrowRight className="size-4" aria-hidden /></button>
                  </div>
                )}
              </div>
            </div>
          ) : lastRun && (
            <div className="min-h-0 flex-1 overflow-y-auto p-5 text-center" aria-live="polite">
              <div className="mt-8 text-[44px] font-semibold tabular-nums">{lastRun.score}</div>
              <div className="text-[14px]">{lastRun.score >= L.pass ? 'Passed' : 'Not passed yet'} · {missText(L.kind, lastRun.miss)}</div>
              <p className="mx-auto mt-4 max-w-sm text-[13.5px]">{tip.why}</p>
              {notes.map((n) => <p key={n} className="mx-auto mt-2 max-w-sm text-[13px] text-fd-muted-foreground">{n}</p>)}
              <div className="mx-auto mt-5 flex max-w-sm flex-col gap-2">
                <button type="button" className={primary} onClick={() => start(tip.level)}>{tip.level === level ? <><RotateCcw className="size-4" aria-hidden />Play level {level} again</> : <>Play level {tip.level}<ArrowRight className="size-4" aria-hidden /></>}</button>
                {tip.level !== level && <button type="button" className={ghost} onClick={() => start(level)}>Replay level {level}</button>}
                <button type="button" className={ghost} onClick={() => setQueue(null)}>Choose a level</button>
              </div>
            </div>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
