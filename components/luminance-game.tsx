'use client';

import { ArrowRight, Check, Lightbulb, Minus, MoveRight, Plus, RotateCcw, Star, X } from 'lucide-react';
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
  { src: '/images/visual/refs/guerlain_lheure-bleue-edp_2026.jpg', credit: "Guerlain L'Heure Bleue Eau de Parfum packshot · © Guerlain, from the KB reference set, private study" },
  { src: '/images/visual/refs/guerlain_abeille-royale-double-r-serum_2022.jpg', credit: 'Guerlain Abeille Royale Double R serum · © Guerlain, from the KB reference set, private study' },
  { src: '/images/visual/refs/dior_jadore-edp_2026.jpg', credit: "Dior J'adore Eau de Parfum packshot · © Parfums Christian Dior, from the KB reference set, private study" },
  { src: '/images/visual/refs/ysl_libre-edp_2019.jpg', credit: 'Libre Eau de Parfum packshot · © Yves Saint Laurent Beauté, from the KB reference set, private study' },
  { src: '/images/visual/cases/dior-addict-hero.jpg', credit: 'Dior Addict Rosy Glow · © Parfums Christian Dior, from the KB case studies, private study' },
];

type Kind = 'compare' | 'guess' | 'stops';
type Level = { great: number; n: number; name: string; kind: Kind; grey: boolean; gap?: [number, number]; pass: number; goal: string };

/** Pass marks are our own choice, not a published standard. */
const LEVELS: Level[] = [
  { great: 100, n: 1, name: 'Big gaps', kind: 'compare', grey: true, gap: [15, 40], pass: 90, goal: '9 of 10 right' },
  { great: 100, n: 2, name: 'Small gaps', kind: 'compare', grey: true, gap: [4, 12], pass: 80, goal: '8 of 10 right' },
  { great: 100, n: 3, name: 'Colour gaps', kind: 'compare', grey: false, gap: [4, 15], pass: 80, goal: '8 of 10 right' },
  { great: 80, n: 4, name: 'Name the grey', kind: 'guess', grey: true, pass: 68, goal: 'average miss of 8 or less' },
  { great: 80, n: 5, name: 'Name the colour', kind: 'guess', grey: false, pass: 68, goal: 'average miss of 8 or less' },
  { great: 85, n: 6, name: 'Count the stops', kind: 'stops', grey: false, pass: 75, goal: 'average miss of half a stop or less' },
];

// ---------- ground truth ----------

const LIN = Array.from({ length: 256 }, (_, v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});
const lstar = (Y: number) => (Y <= 216 / 24389 ? (Y * 24389) / 27 : 116 * Math.cbrt(Y) - 16);
const encode = (Y: number) => Math.round(255 * (Y <= 0.0031308 ? Y * 12.92 : 1.055 * Y ** (1 / 2.4) - 0.055));

type Spot = { x: number; y: number; r: number; Y: number; L: number; rgb: [number, number, number]; chroma: number; around: number };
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
      // Pure white and pure black backdrops are free points, so they are never asked about.
      if (sL / n > 99 || sL / n < 1) continue;
      const rgb: [number, number, number] = [Math.round(R / n), Math.round(G / n), Math.round(B / n)];
      // Average light in the ring around the patch: what can push its appearance up or down.
      let aY = 0, an = 0;
      const R2 = r * 5;
      for (let dy = -R2; dy <= R2; dy += 2) {
        for (let dx = -R2; dx <= R2; dx += 2) {
          const d = Math.hypot(dx, dy);
          if (d < r * 1.5 || d > R2 || x + dx < 0 || x + dx >= w || y + dy < 0 || y + dy >= h) continue;
          aY += lum[(y + dy) * w + x + dx]; an++;
        }
      }
      spots.push({ around: lstar(aY / an), x, y, r, Y: sY / n, L: lstar(sY / n), rgb, chroma: Math.max(...rgb) - Math.min(...rgb) });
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

function makeSpots(pic: Pic, level: Level, weak: number | null): Spot[] | null {
  if (level.kind === 'guess') {
    // Half the time, practise the lightness band you miss most.
    const hard = weak === null ? [] : pic.spots.filter((s) => bandOf(s.L) === weak);
    return [sample(hard.length && Math.random() < 0.5 ? hard : pic.spots, !level.grey)];
  }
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

// ---------- why a miss happens ----------

const COLOUR_REASON = 'strong colour tends to look lighter than it measures (the Helmholtz–Kohlrausch effect).';

/** A likely cause, read from the picture. It is a hint, not a diagnosis of your eye. */
function reason(kind: Kind, grey: boolean, spots: Spot[], choice: number): string | null {
  const [a, b] = spots;
  if (kind === 'compare') {
    const picked = spots[choice], other = spots[1 - choice];
    if (other.around - picked.around > 12) return `${'AB'[choice]} sits on darker surroundings, which can make it look lighter.`;
    if (!grey && picked.chroma - other.chroma > 40) return `${'AB'[choice]} is more colourful, and ${COLOUR_REASON}`;
    return null;
  }
  if (kind === 'guess') {
    const tooLight = choice > a.L;
    if (tooLight && a.L - a.around > 15) return 'the darker area around it can make it look lighter.';
    if (!tooLight && a.around - a.L > 15) return 'the lighter area around it can make it look darker.';
    if (!grey && tooLight && a.chroma > 60) return COLOUR_REASON;
    return null;
  }
  const truth = stopsBetween(a.Y, b.Y);
  if (choice < truth && b.L < 25) return 'B is very dark, where a small visible step is already a large ratio of light.';
  if (choice > truth && a.L > 70) return 'both ends look far apart, but in light terms the ratio is smaller than it looks.';
  return null;
}

/** The lightness band with the biggest average miss, once there is enough to tell. */
function weakBand(runs: Run[]): number | null {
  const g = runs.filter((r) => LEVELS[r.level - 1].kind === 'guess').flatMap((r) => r.answers).slice(-50);
  const m = [0, 1, 2].map((b) => {
    const x = g.filter((a) => a.band === b).map((a) => a.miss);
    return x.length >= 5 ? mean(x) : 0;
  });
  const worst = Math.max(...m);
  return worst > 8 ? m.indexOf(worst) : null;
}

const bandOf = (L: number) => (L < 35 ? 0 : L > 65 ? 2 : 1);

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
  kind === 'compare' ? `${10 - Math.round(miss * 10)} of 10 right` : kind === 'guess' ? `average miss ${miss.toFixed(1)} on the 0–100 scale` : `average miss ${miss.toFixed(1)} stops`;

/** Which level to play next, from the last three runs of the level just played (or the last one played). */
function suggest(runs: Run[]): { level: number; why: string } {
  const last = runs[runs.length - 1];
  if (!last) return { level: 1, why: 'A gentle place to begin. Ten quick questions.' };
  const L = LEVELS[last.level - 1];
  const recent = runs.filter((r) => r.level === last.level).slice(-3);
  const passed = recent.filter((r) => r.score >= L.pass).length;
  if (passed >= 2) {
    return L.n < LEVELS.length
      ? { level: L.n + 1, why: `Two passes on level ${L.n}. You are ready for the next one.` }
      : { level: L.n, why: 'You are passing the last level. Lovely. Replay it to stay sharp.' };
  }
  if (recent.length >= 2 && mean(recent.map((r) => r.score)) < L.pass - 30 && L.n > 1) {
    return { level: L.n - 1, why: `Level ${L.n} is a big step. A round or two on level ${L.n - 1} will make it easier.` };
  }
  return { level: L.n, why: passed === 1 ? `One pass on level ${L.n} already. One more and you move up.` : `Keep going on level ${L.n}. The mark to reach: ${L.goal}.` };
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
      if (s.length >= 5 && Math.abs(m) >= 5) out.push(`On ${name} you tend to guess a little ${m > 0 ? 'light' : 'dark'} (about ${Math.round(Math.abs(m))}). Nudge ${m > 0 ? 'down' : 'up'} next time.`);
    });
    const vivid = g.filter((a) => a.vivid).map((a) => a.miss);
    const dull = g.filter((a) => !a.vivid).map((a) => a.miss);
    if (vivid.length >= 6 && dull.length >= 6 && mean(vivid) - mean(dull) >= 4) out.push('Strong colours are still trickier for you than muted ones. After each answer, tap “Show in grey”.');
  }
  const s = all('stops');
  if (s.length >= 10) {
    const m = mean(s.map((a) => a.signed!));
    if (Math.abs(m) >= 0.4) out.push(`Your stops run a little ${m > 0 ? 'high' : 'low'} (about ${Math.abs(m).toFixed(1)}).`);
  }
  return out;
}

// ---------- stars ----------

/** One star: close to the pass mark. Two: passed. Three: excellent. */
const starsFor = (L: Level, score: number) => (score >= L.great ? 3 : score >= L.pass ? 2 : score >= L.pass - 20 ? 1 : 0);

function Stars({ n, big }: { n: number; big?: boolean }) {
  return (
    <span role="img" aria-label={`${n} of 3 stars`} className="inline-flex gap-1">
      {[0, 1, 2].map((k) => (
        <Star key={k} aria-hidden className={`${big ? 'size-10' : 'size-4'} ${k < n ? 'fill-amber-400 text-amber-400' : 'text-fd-muted-foreground/40'} ${big && k < n ? 'kb-pop' : ''}`} style={big ? { animationDelay: `${k * 0.15}s` } : undefined} />
      ))}
    </span>
  );
}

/** Where the answer was, and where you put it, on one line. */
function Gauge({ guess, truth, max }: { guess: number; truth: number; max: number }) {
  const at = (v: number) => `${(Math.min(max, Math.max(0, v)) / max) * 100}%`;
  return (
    <div className="mx-2 mt-3" aria-hidden>
      <div className="relative h-2 rounded-full bg-fd-muted">
        <div className="absolute h-2 bg-amber-400/60" style={{ left: at(Math.min(guess, truth)), width: at(Math.abs(guess - truth)) }} />
        <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-fd-foreground bg-fd-background" style={{ left: at(guess) }} />
        <span className="absolute top-1/2 h-5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500" style={{ left: at(truth) }} />
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-fd-muted-foreground"><span>0</span><span>○ you · <span className="text-emerald-600">▌</span>answer</span><span>{max}</span></div>
    </div>
  );
}

/** Level 4 only: known greys to compare against, as training wheels before the colour level. */
function Ladder() {
  return (
    <div className="mt-2">
      <div className="flex overflow-hidden rounded-md border border-fd-border">
        {[0, 25, 50, 75, 100].map((v) => {
          const g = encode(v <= 8 ? (v * 27) / 24389 : ((v + 16) / 116) ** 3);
          return <span key={v} className="flex h-7 flex-1 items-end justify-center text-[11px] font-semibold" style={{ background: `rgb(${g},${g},${g})`, color: v < 50 ? '#fff' : '#000' }}>{v}</span>;
        })}
      </div>
    </div>
  );
}

// ---------- tips ----------

const TIPS: Record<Kind, string[]> = {
  compare: [
    'Look from one spot to the other a few times, without staring at either.',
    'Squint until the details blur. The lighter area tends to stand out.',
    'Ignore the surroundings: a grey looks lighter on a dark ground than on a light one.',
    'In colour, ask “how much light?”, not “how bright is the colour?”. A vivid blue is darker than it feels.',
  ],
  guess: [
    'Find the darkest and the lightest area of the picture first, then place the spot between them.',
    'Start with three choices: dark (about 20), middle (about 50) or light (about 80). Then adjust.',
    'Half of white’s light still looks quite light: about 76, not 50.',
    'A spot on a black ground looks lighter than it is. On a white ground, darker.',
  ],
  stops: [
    'One stop is half the light, and it looks like a small step: 100 to 76, then 57, 42, 30.',
    'Count down from the lighter spot: half, quarter, eighth. Each halving is one stop.',
    'Dark spots hide big ratios. Two near-blacks can be a stop or more apart.',
    'If two spots look only slightly different, start at half a stop.',
  ],
};

/** The method, shown once before the first question of a new level. */
const METHOD: Record<Kind, string> = {
  compare: 'Look at both spots, pick one, then check “Spot alone” to see them without surroundings.',
  guess: 'Find the darkest and lightest parts of the picture first, then place the spot between them.',
  stops: 'Halve the light step by step from A until you reach B. Each halving is one stop.',
};

/** The tip that fits this level, rotating so the same one is not repeated straight away. */
const tipFor = (L: Level, n: number) => {
  const list = L.grey ? TIPS[L.kind].filter((t) => !t.startsWith('In colour')) : TIPS[L.kind];
  return list[n % list.length];
};

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-2 flex gap-2 rounded-md border border-fd-border bg-fd-muted/50 px-3 py-2 text-left text-[13px] leading-snug">
      <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

// ---------- the game ----------

const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-fd-foreground px-4 py-2.5 text-[14px] font-medium text-fd-background hover:opacity-90 disabled:opacity-40';
const ghost = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-fd-border bg-fd-background px-4 py-2.5 text-[13px] font-medium text-fd-foreground hover:bg-fd-muted';

function Picture({ pic, spots, grey, alone, onPick }: { pic: Pic; spots: Spot[]; grey: boolean; alone?: boolean; onPick?: (k: number) => void }) {
  return (
    <div className="relative flex min-h-0 flex-1 items-center justify-center p-2" style={{ containerType: 'size' }}>
      <div className="relative" style={{ aspectRatio: `${pic.w} / ${pic.h}`, width: `min(100cqw, calc(100cqh * ${pic.w / pic.h}))` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={grey ? pic.grey : pic.colour} alt={IMAGES[pic.i].credit} className="h-full w-full rounded-lg" draggable={false} />
        <svg viewBox={`0 0 ${pic.w} ${pic.h}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
          {alone && <rect x={-2} y={-2} width={pic.w + 4} height={pic.h + 4} fill="rgb(119,119,119)" />}
          {alone && spots.map((s, k) => {
            const g = encode(s.Y);
            return <circle key={k} cx={s.x} cy={s.y} r={s.r * 2.2} fill={grey ? `rgb(${g},${g},${g})` : `rgb(${s.rgb.join(',')})`} />;
          })}
          {spots.map((s, k) => {
            // The ring sits well outside the patch so it does not change how the patch looks.
            const R = s.r * 2.4;
            return (
              <g key={k}>
                {onPick && <circle cx={s.x} cy={s.y} r={Math.max(R, pic.w / 14)} fill="transparent" className="pointer-events-auto cursor-pointer" onClick={() => onPick(k)} />}
                {!alone && <circle cx={s.x} cy={s.y} r={R} fill="none" stroke="#000" strokeWidth={pic.w / 150} />}
                {!alone && <circle cx={s.x} cy={s.y} r={R} fill="none" stroke="#fff" strokeWidth={pic.w / 350} />}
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
    <div className="mt-2 flex justify-center gap-2 rounded-md p-2" style={{ background: 'rgb(119,119,119)' }}>
      {spots.map((s, k) => (
        <div key={k} className="flex flex-col items-center gap-1">
          <div className="size-11 rounded-sm" style={{ background: greys ? `rgb(${encode(s.Y)},${encode(s.Y)},${encode(s.Y)})` : `rgb(${s.rgb.join(',')})` }} />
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
  const [open, setOpen] = React.useState(false);
  const [i, setI] = React.useState(0);
  const [answers, setAnswers] = React.useState<Answer[]>([]);
  const [result, setResult] = React.useState<{ answer: Answer; text: string; right: boolean; guess: number; truth: number; why: string | null } | null>(null);
  const [value, setValue] = React.useState(50);
  const [moved, setMoved] = React.useState(false);
  const [view, setView] = React.useState<'colour' | 'grey' | 'alone'>('colour');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(false);
  const cache = React.useRef(new Map<number, Promise<Pic>>());
  const L = LEVELS[level - 1];

  React.useEffect(() => {
    const r = loadRuns();
    setRuns(r);
    setLevel(suggest(r).level);
  }, []);

  // Full screen while open: the page behind does not scroll, and the phone's Back button closes the game.
  React.useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onPop = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && window.history.back();
    window.addEventListener('popstate', onPop);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const show = () => {
    if (open) return;
    window.history.pushState({ ...window.history.state, game: true }, '');
    setOpen(true);
  };
  const close = () => window.history.back();

  const start = async (n: number) => {
    const lv = LEVELS[n - 1];
    setLevel(n); setLoading(true); setError(false);
    try {
      const chosen = IMAGES.map((_, k) => k).sort(() => Math.random() - 0.5).slice(0, 6);
      const pics = await Promise.all(
        chosen.map((k) => {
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
        const spots = makeSpots(pic, lv, weakBand(loadRuns()));
        if (spots) qs.push({ pic, spots });
      }
      if (qs.length < ROUNDS) throw new Error('not enough spots');
      setQueue(qs); setI(0); setAnswers([]); setResult(null); setView(lv.grey ? 'grey' : 'colour'); setMoved(false); setValue(lv.kind === 'stops' ? 1 : 50);
      show();
    } catch {
      setError(true);
    }
    setLoading(false);
  };

  const q = queue?.[i];

  const submit = (choice: number) => {
    if (!q || result) return;
    const [a, b] = q.spots;
    let answer: Answer, text: string, right: boolean, actual = 0;
    if (L.kind === 'compare') {
      const truth = a.L > b.L ? 0 : 1;
      right = choice === truth;
      answer = { score: right ? 100 : 0, miss: right ? 0 : 1 };
      const gap = Math.round(Math.abs(a.L - b.L));
      text = right ? `Yes, ${'AB'[truth]} is lighter, by ${gap} points.` : `This time it is ${'AB'[truth]}, lighter by ${gap} points.`;
    } else if (L.kind === 'guess') {
      actual = a.L;
      const signed = choice - a.L;
      const miss = Math.abs(signed);
      right = miss <= 8;
      answer = { score: Math.max(0, Math.round(100 - 4 * miss)), miss, signed, band: bandOf(a.L), vivid: a.chroma > 50 };
      const lead = miss < 1.5 ? 'Spot on' : right ? 'Nice read' : miss <= 15 ? 'Close' : 'Good try';
      text = `${lead}. It is ${Math.round(a.L)}, you said ${choice}${miss < 1.5 ? '' : ` (${Math.round(miss)} too ${signed > 0 ? 'light' : 'dark'})`}.`;
    } else {
      const truth = stopsBetween(a.Y, b.Y);
      actual = truth;
      const signed = choice - truth;
      const miss = Math.abs(signed);
      right = miss <= 0.5;
      answer = { score: Math.max(0, Math.round(100 - 50 * miss)), miss, signed };
      const lead = miss <= 0.2 ? 'Spot on' : right ? 'Nice read' : miss <= 1 ? 'Close' : 'Good try';
      text = `${lead}. It is ${truth.toFixed(1)} stops (A sends ${(a.Y / b.Y).toFixed(1)}× the light). You said ${choice}.`;
    }
    navigator.vibrate?.(right ? 15 : 35);
    setResult({ answer, text, right, guess: choice, truth: actual, why: right ? null : reason(L.kind, L.grey, q.spots, choice) });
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
    setResult(null); setView(L.grey ? 'grey' : 'colour'); setMoved(false); setI(i + 1);
  };

  const tip = suggest(runs);
  const notes = habits(runs);
  const done = queue !== null && i >= ROUNDS;
  const lastRun = runs[runs.length - 1];

  // Misses in a row inside this round: from the second one, offer a tip.
  let streak = 0;
  for (let k = answers.length - 1; k >= 0 && (L.kind === 'compare' ? answers[k].miss > 0 : answers[k].miss > (L.kind === 'guess' ? 8 : 0.5)); k--) streak++;

  const good = (a: Answer) => (L.kind === 'compare' ? a.miss === 0 : a.miss <= (L.kind === 'guess' ? 8 : 0.5));
  let combo = 0;
  while (combo < answers.length && good(answers[answers.length - 1 - combo])) combo++;

  // Rounds below the pass mark in a row on a level.
  const misses = (n: number) => {
    const mine = runs.filter((r) => r.level === n);
    let c = 0;
    while (c < mine.length && mine[mine.length - 1 - c].score < LEVELS[n - 1].pass) c++;
    return c;
  };
  const stuck = misses(tip.level);
  const previous = lastRun && runs.filter((r) => r.level === lastRun.level).at(-2);
  const rise = previous ? lastRun.score - previous.score : 0;
  const earlier = lastRun ? runs.filter((r) => r.level === lastRun.level).slice(0, -1) : [];
  const newBest = earlier.length > 0 && lastRun.score > Math.max(...earlier.map((r) => r.score));
  const passedRun = !!lastRun && lastRun.score >= L.pass;
  const headline = passedRun ? 'Nicely done' : lastRun && lastRun.score >= L.pass - 15 ? 'Nearly there' : 'Good practice';
  const bestStars = (lv: Level) => Math.max(0, ...runs.filter((r) => r.level === lv.n).map((r) => starsFor(lv, r.score)));
  const nudge = (d: number) => {
    const max = L.kind === 'guess' ? 100 : 6;
    setMoved(true);
    setValue((v) => Math.min(max, Math.max(0, v + d * (L.kind === 'guess' ? 1 : 0.5))));
  };

  return (
    <div className="not-prose my-6">
      <div className="rounded-xl border border-fd-border bg-fd-card p-4">
        <div className="text-[12px] font-semibold uppercase tracking-widest text-fd-muted-foreground">Suggested</div>
        <div className="mt-1 text-[17px] font-semibold text-fd-foreground">Level {tip.level}: {LEVELS[tip.level - 1].name}</div>
        <p className="mt-1 text-[13px] leading-snug text-fd-foreground">{tip.why}</p>
        {notes[0] && <p className="mt-1 text-[13px] leading-snug text-fd-muted-foreground">{notes[0]}</p>}
        {stuck >= 2 && <Tip>{tipFor(LEVELS[tip.level - 1], stuck)}</Tip>}
        {queue && !done ? (
          <>
            <button type="button" className={`mt-3 w-full ${primary}`} onClick={show}>Resume level {level}, question {i + 1}</button>
            <button type="button" className={`mt-2 w-full ${ghost}`} disabled={loading} onClick={() => start(tip.level)}>Start a new round</button>
          </>
        ) : (
          <button type="button" className={`mt-3 w-full ${primary}`} disabled={loading} onClick={() => start(tip.level)}>{loading ? 'Reading the pictures…' : `Play level ${tip.level}`}</button>
        )}
        {error && <p className="mt-2 text-[13px] text-rose-600">A picture did not load. Check your connection and try again.</p>}
      </div>

      <div className="mt-4 flex items-center justify-between text-[12px] font-semibold uppercase tracking-widest text-fd-muted-foreground">
        <span>Levels</span>
        <span className="tabular-nums">{LEVELS.reduce((t, lv) => t + bestStars(lv), 0)} / {LEVELS.length * 3} stars</span>
      </div>
      <div className="mt-2 grid gap-2">
        {LEVELS.map((lv) => (
          <button key={lv.n} type="button" disabled={loading} onClick={() => start(lv.n)} className={`flex min-h-14 items-center gap-3 rounded-xl border bg-fd-card px-3 py-2 text-left hover:bg-fd-muted active:scale-[0.99] disabled:opacity-60 ${lv.n === tip.level ? 'border-amber-400' : 'border-fd-border'}`}>
            <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold ${bestStars(lv) >= 2 ? 'bg-fd-foreground text-fd-background' : 'bg-fd-muted text-fd-foreground'}`}>{lv.n}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-semibold text-fd-foreground">{lv.name}</span>
              <span className="block text-[12px] text-fd-muted-foreground">Two stars: {lv.goal}</span>
            </span>
            <Stars n={bestStars(lv)} />
          </button>
        ))}
      </div>
      {runs.length > 0 && (
        <button type="button" className="mt-3 text-[12px] text-fd-muted-foreground underline" onClick={() => { if (window.confirm('Erase all your scores on this device?')) { try { localStorage.removeItem(STORE); } catch {} setRuns([]); setLevel(1); setQueue(null); } }}>Erase my scores</button>
      )}

      {open && queue && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Luminance game" className="fixed inset-x-0 top-0 flex h-dvh touch-manipulation flex-col bg-fd-background text-fd-foreground" style={{ zIndex: 1000, paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="flex shrink-0 items-center gap-3 border-b border-fd-border px-3 py-2">
            <button type="button" onClick={close} aria-label="Close the game" className="flex size-11 items-center justify-center rounded-md hover:bg-fd-muted"><X className="size-5" aria-hidden /></button>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium">Level {level} · {L.name}</div>
              <div className="mt-1.5 flex gap-1" role="img" aria-label={done ? 'Round finished' : `Question ${i + 1} of ${ROUNDS}`}>
                {Array.from({ length: ROUNDS }, (_, k) => (
                  <span key={k} className={`h-1.5 flex-1 rounded-full ${answers[k] ? (good(answers[k]) ? 'bg-emerald-500' : 'bg-amber-400') : k === i ? 'bg-fd-foreground/40' : 'bg-fd-muted'}`} />
                ))}
              </div>
            </div>
            <span className="min-w-12 text-right text-[15px] font-semibold tabular-nums">{answers.reduce((t, a) => t + a.score, 0)}</span>
          </div>

          {q && !done ? (
            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              <Picture pic={q.pic} spots={q.spots} grey={result ? view === 'grey' || (view === 'alone' && L.grey) : L.grey} alone={!!result && view === 'alone'} onPick={!result && L.kind === 'compare' ? submit : undefined} />
              <div className="flex max-h-[55%] min-h-0 flex-col border-t border-fd-border md:max-h-none md:w-[380px] md:border-l md:border-t-0">
                <div key={`${i}-${!!result}`} className="min-h-0 overflow-y-auto overscroll-contain p-3" aria-live="polite">
                  {!result && i === 0 && !runs.some((r) => r.level === level) && <div className="mb-2"><Tip>{METHOD[L.kind]}</Tip></div>}
                  {!result ? (
                    L.kind === 'compare' ? (
                      <>
                        <div className="text-[15px] font-semibold">Which spot is lighter? Tap it.</div>
                        <div className="mt-2.5 flex gap-2">
                          {[0, 1].map((k) => <button key={k} type="button" className={`flex-1 ${ghost}`} onClick={() => submit(k)}>{'AB'[k]}</button>)}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-[15px] font-semibold">{L.kind === 'guess' ? 'How light is the circled spot? 0 is black, 100 is screen white.' : 'A is the lighter spot. How many stops above B? 1 stop = twice the light.'}</div>
                        <div className="mt-2 text-center text-[28px] font-semibold tabular-nums">{value}</div>
                        <div className="flex items-center gap-2">
                          <button type="button" aria-label="Lower" className={`size-11 shrink-0 !p-0 ${ghost}`} onClick={() => nudge(-1)}><Minus className="size-4" aria-hidden /></button>
                          <input type="range" aria-label="Your estimate" min={0} max={L.kind === 'guess' ? 100 : 6} step={L.kind === 'guess' ? 1 : 0.5} value={value} onChange={(e) => { setValue(Number(e.target.value)); setMoved(true); }} onPointerUp={() => setMoved(true)} className="h-11 min-w-0 flex-1" />
                          <button type="button" aria-label="Higher" className={`size-11 shrink-0 !p-0 ${ghost}`} onClick={() => nudge(1)}><Plus className="size-4" aria-hidden /></button>
                        </div>
                        <button type="button" className={`mt-2 w-full ${primary}`} disabled={!moved} onClick={() => submit(value)}>{moved ? 'Check' : 'Set your guess'}</button>
                        {level === 4 && i < ROUNDS / 2 && <Ladder />}
                      </>
                    )
                  ) : (
                    <>
                      <div className="flex gap-2.5 rounded-md border border-fd-border bg-fd-card px-3 py-2.5 text-[14px] font-medium">
                        {result.right ? <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden /> : <MoveRight className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />}
                        <span className="flex-1">{result.text}</span>
                        <span className="kb-pop shrink-0 font-semibold tabular-nums">+{result.answer.score}</span>
                      </div>
                      {result.why && <p className="mt-1.5 text-[13px] leading-snug"><b>Likely why:</b> {result.why}</p>}
                      {combo >= 3 && <div className="kb-pop mt-1.5 text-center text-[13px] font-semibold text-amber-500">{combo} in a row!</div>}
                      {L.kind !== 'compare' && <Gauge guess={result.guess} truth={result.truth} max={L.kind === 'guess' ? 100 : 6} />}
                      {!result.right && streak >= 2 && <Tip>{tipFor(L, streak - 2)}</Tip>}
                      <div className="mt-2 flex gap-2" role="group" aria-label="Look again">
                        {(L.grey ? ([['grey', 'Picture'], ['alone', 'Spot alone']] as const) : ([['colour', 'Colour'], ['grey', 'Grey'], ['alone', 'Spot alone']] as const)).map(([v, label]) => (
                          <button key={v} type="button" aria-pressed={view === v} className={`flex-1 !px-2 ${ghost} ${view === v ? '!border-fd-foreground' : ''}`} onClick={() => setView(v)}>{label}</button>
                        ))}
                      </div>
                      <Swatches spots={q.spots} greys={view === 'grey' || L.grey} />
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
              <div className="mt-4 text-[17px] font-semibold">{headline}</div>
              <div className="mt-3"><Stars big n={starsFor(L, lastRun.score)} /></div>
              <div className="mt-2 text-[44px] font-semibold tabular-nums">{lastRun.score}<span className="text-[16px] text-fd-muted-foreground"> / 100</span></div>
              {earlier.length > 0 && L.kind !== 'compare' && (
                <div className="text-[13px] text-fd-muted-foreground">Average miss, recent rounds: <span className="tabular-nums">{[...earlier.slice(-3), lastRun].map((r) => r.miss.toFixed(1)).join(' → ')}</span></div>
              )}
              {newBest && <div className="kb-pop text-[13px] font-semibold text-amber-500">New personal best</div>}
              <div className="text-[14px]">{passedRun ? 'Passed' : 'You had'} · {missText(L.kind, lastRun.miss)}</div>
              {rise > 0 && <div className="mt-1 text-[13px] text-emerald-600">Up {rise} from your last round here.</div>}
              <p className="mx-auto mt-4 max-w-sm text-[13.5px]">{tip.why}</p>
              {!passedRun && (
                <div className="mx-auto max-w-sm">
                  <Tip>{tipFor(L, misses(level))}</Tip>
                  {misses(level) >= 2 && <Tip>{tipFor(L, misses(level) + 1)}</Tip>}
                </div>
              )}
              {notes.map((n) => <p key={n} className="mx-auto mt-2 max-w-sm text-[13px] text-fd-muted-foreground">{n}</p>)}
              <div className="mx-auto mt-5 flex max-w-sm flex-col gap-2">
                <button type="button" className={primary} disabled={loading} onClick={() => start(tip.level)}>{tip.level === level ? <><RotateCcw className="size-4" aria-hidden />Play level {level} again</> : <>Play level {tip.level}<ArrowRight className="size-4" aria-hidden /></>}</button>
                {tip.level !== level && <button type="button" className={ghost} disabled={loading} onClick={() => start(level)}>Replay level {level}</button>}
                {!passedRun && level > 1 && tip.level === level && misses(level) >= 3 && <button type="button" className={ghost} disabled={loading} onClick={() => start(level - 1)}>Warm up on level {level - 1}</button>}
                <button type="button" className={ghost} onClick={close}>Choose a level</button>
              </div>
            </div>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
