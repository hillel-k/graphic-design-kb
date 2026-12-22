'use client';

import React from 'react';
import { MarkLegend, Marks, type Mark } from './marked-image';

type Box = { x: number; y: number; w: number; h: number; label?: string; dashed?: boolean };
type Img = { src: string; alt: string; w: number; h: number; boxes?: Box[]; overlay?: string; overlayAfter?: string; marks?: Mark[]; grey?: boolean; maxWidth?: number };
type Q = { stage?: string; q: string; options: string[]; answer: number; why: React.ReactNode; image?: Img };
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

function QImage({ im, answered }: { im: Img; answered: boolean }) {
  return (
    <div className="relative mx-auto mt-3 w-full overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${im.w} / ${im.h}`, maxWidth: im.maxWidth ?? 340 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${BASE}${im.src}`} alt={im.alt} className="absolute inset-0 h-full w-full" style={{ filter: im.grey ? 'grayscale(1)' : 'none' }} draggable={false} />
      {(im.overlay || (answered && im.overlayAfter)) && /* eslint-disable-next-line @next/next/no-img-element */ <img src={`${BASE}${im.overlay ?? im.overlayAfter}`} alt="" className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: 0.85 }} draggable={false} />}
      {answered && im.marks && <Marks marks={im.marks} />}
      {!(answered && im.marks) && im.boxes?.map((b, k) => (
        <span key={k} className={`pointer-events-none absolute border-2 ${b.dashed ? 'border-dashed border-white' : 'border-amber-300'} shadow`} style={{ left: `${(b.x - b.w / 2) * 100}%`, top: `${(b.y - b.h / 2) * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%` }}>
          {b.label && <span className="absolute -top-0.5 left-0 -translate-y-full rounded-sm bg-amber-300 px-1 text-[11px] font-bold leading-tight text-black">{b.label}</span>}
        </span>
      ))}
    </div>
  );
}
type Run = { qi: number; opts: number[] }; // question index + shuffled option order

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

const RANKS = [
  { min: 1, label: 'Art Director', icon: '🏆', line: 'Clean sweep. You can run a crit on this.' },
  { min: 0.8, label: 'Senior Designer', icon: '🥇', line: 'Solid. One or two details to tighten.' },
  { min: 0.55, label: 'Designer', icon: '🥈', line: 'Good base. Replay the ones you missed.' },
  { min: 0, label: 'Junior', icon: '🌱', line: 'Reread the sections, then replay. It reshuffles every time.' },
];

/** End-of-page self-test: shuffled each play, instant feedback, streak, rank, replay misses. */
export function PageQuiz({ id, title = 'Test yourself', intro, questions }: { id: string; title?: string; intro?: React.ReactNode; questions: Q[] }) {
  const [run, setRun] = React.useState<Run[] | null>(null);
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [score, setScore] = React.useState(0);
  const [streak, setStreak] = React.useState(0);
  const [best, setBest] = React.useState(0);
  const [missed, setMissed] = React.useState<number[]>([]);
  const [wasReplay, setWasReplay] = React.useState(false);
  const [saved, setSaved] = React.useState<number | null>(null);
  const key = `quiz-best-${id}`;

  React.useEffect(() => {
    try {
      const v = localStorage.getItem(key);
      if (v) setSaved(parseInt(v, 10));
    } catch {}
  }, [key]);

  const start = (indices: number[], replay = false) => {
    setRun(shuffle(indices).map((qi) => ({ qi, opts: shuffle(questions[qi].options.map((_, k) => k)) })));
    setI(0); setPicked(null); setScore(0); setStreak(0); setBest(0); setMissed([]); setWasReplay(replay);
  };
  const all = questions.map((_, k) => k);
  const done = run !== null && i >= run.length;

  React.useEffect(() => {
    if (done && !wasReplay) {
      const pct = Math.round((score / questions.length) * 100);
      if (saved === null || pct > saved) {
        setSaved(pct);
        try { localStorage.setItem(key, String(pct)); } catch {}
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const shell = 'not-prose my-6 rounded-xl border border-amber-400/60 bg-amber-400/5 p-4';
  const primary = 'rounded-md border border-amber-400 bg-amber-400 px-4 py-1.5 text-[13px] font-semibold text-black';
  const ghost = 'rounded-md border border-fd-border bg-fd-background px-3 py-1.5 text-[12.5px] font-semibold text-fd-foreground hover:border-amber-400';

  if (run === null) {
    return (
      <div className={shell}>
        <div className="text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">🎯 Final round</div>
        <div className="mt-1 text-[17px] font-semibold text-fd-foreground">{title}</div>
        <p className="mt-1 text-[13px] leading-snug text-fd-foreground">{intro ?? `${questions.length} questions. Each one shows an image to analyse. Questions and answers reshuffle every time, so you can replay as often as you like.`}</p>
        {saved !== null && <p className="mt-1 text-[12px] text-fd-muted-foreground">Your best so far: <b className="text-fd-foreground">{saved}%</b></p>}
        <button type="button" className={`mt-3 ${primary}`} onClick={() => start(all)}>Start</button>
      </div>
    );
  }

  if (done) {
    const pct = score / run.length;
    const rank = RANKS.find((r) => pct >= r.min) ?? RANKS[RANKS.length - 1];
    return (
      <div className={shell} aria-live="polite">
        <div className="text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">Result</div>
        <div className="mt-1 text-[22px] font-bold text-fd-foreground">{rank.icon} {rank.label}</div>
        <p className="mt-1 text-[13.5px] text-fd-foreground"><b>{score} of {run.length}</b> right. Longest streak: <b>{best}</b> 🔥. {rank.line}</p>
        {saved !== null && !wasReplay && <p className="mt-1 text-[12px] text-fd-muted-foreground">Best so far: {saved}%</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={primary} onClick={() => start(all)}>↺ Play again (reshuffled)</button>
          {missed.length > 0 && <button type="button" className={ghost} onClick={() => start(missed, true)}>Replay only my {missed.length} miss{missed.length > 1 ? 'es' : ''}</button>}
        </div>
        {missed.length > 0 && (
          <details className="mt-3 text-[12px] text-fd-foreground">
            <summary className="cursor-pointer font-semibold">What I missed</summary>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {missed.map((qi) => <li key={qi}><b>{questions[qi].q}</b> {questions[qi].options[questions[qi].answer]}.</li>)}
            </ul>
          </details>
        )}
      </div>
    );
  }

  const cur = run[i];
  const Q = questions[cur.qi];
  const answered = picked !== null;
  const right = picked === Q.answer;
  const choose = (k: number) => {
    if (answered) return;
    setPicked(k);
    if (k === Q.answer) {
      setScore((s) => s + 1);
      setStreak((s) => { const n = s + 1; setBest((b) => Math.max(b, n)); return n; });
    } else {
      setStreak(0);
      setMissed((m) => (m.includes(cur.qi) ? m : [...m, cur.qi]));
    }
  };
  const next = () => { setPicked(null); setI((n) => n + 1); };

  return (
    <div className={shell} aria-live="polite">
      <div className="flex items-center justify-between text-[11.5px] font-semibold text-fd-muted-foreground">
        <span>Question {i + 1} of {run.length}{wasReplay ? ' · misses replay' : ''}</span>
        <span>Score {score}{streak >= 2 ? ` · ${streak} 🔥` : ''}</span>
      </div>
      <div className="mt-1.5 flex gap-1" aria-hidden>
        {run.map((_, k) => <span key={k} className={`h-1.5 flex-1 rounded-full ${k < i ? 'bg-amber-400' : k === i ? 'bg-amber-400/60' : 'bg-fd-muted'}`} />)}
      </div>
      {Q.image && <QImage im={Q.image} answered={answered} />}
      {Q.stage && <div className="mt-3"><span className="rounded-full border border-fd-border bg-fd-muted px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-fd-muted-foreground">{Q.stage}</span></div>}
      <div className={`${Q.stage ? 'mt-1.5' : 'mt-3'} text-[14.5px] font-semibold leading-snug text-fd-foreground`}>{Q.q}</div>
      <div className="mt-2 flex flex-col gap-1.5">
        {cur.opts.map((k) => {
          const isAns = k === Q.answer;
          const state = !answered ? 'border-fd-border bg-fd-background hover:border-amber-400' : isAns ? 'border-emerald-500 bg-emerald-500/15' : k === picked ? 'border-rose-500 bg-rose-500/15' : 'border-fd-border bg-fd-background opacity-60';
          return (
            <button key={k} type="button" disabled={answered} onClick={() => choose(k)} className={`rounded-md border px-3 py-2 text-left text-[13px] leading-snug text-fd-foreground ${state}`}>
              {answered && isAns ? '✅ ' : answered && k === picked ? '❌ ' : ''}{Q.options[k]}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="mt-3 rounded-lg border border-fd-border bg-fd-background/70 p-2.5 text-[12.5px] leading-snug text-fd-foreground">
          <b>{right ? 'Yes.' : 'Not quite.'}</b> {Q.why}
          {Q.image?.marks && <MarkLegend marks={Q.image.marks} />}
          <div className="mt-2"><button type="button" className={primary} onClick={next}>{i + 1 >= run.length ? 'See my result' : 'Next question →'}</button></div>
        </div>
      )}
    </div>
  );
}
