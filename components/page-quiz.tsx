'use client';

import { ArrowRight, Check, Maximize2, RotateCcw, X } from 'lucide-react';
import React from 'react';
import { createPortal } from 'react-dom';
import { LightboxModal } from './lightbox';
import { MarkLegend, Marks, type Mark } from './marked-image';

type Box = { x: number; y: number; w: number; h: number; label?: string; dashed?: boolean };
type Img = { src: string; alt: string; w: number; h: number; boxes?: Box[]; overlay?: string; overlayAfter?: string; marks?: Mark[]; grey?: boolean; maxWidth?: number; after?: string };
type Q = { stage?: string; q: string; options: string[]; answer: number; why: React.ReactNode; image?: Img };
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** When every option names one box on the picture ("A", "A: the sky"), the boxes themselves can be tapped. */
function hotspots(Q: Q): (number | undefined)[] | null {
  const boxes = Q.image?.boxes;
  if (!boxes?.length) return null;
  const map = boxes.map((b) => {
    const k = Q.options.findIndex((o) => b.label && (o === b.label || o.startsWith(`${b.label}:`)));
    return k < 0 ? undefined : k;
  });
  return map.every((k) => k !== undefined) && map.length === Q.options.length ? map : null;
}

/** The picture, as large as the space left for it allows. Boxes stay aligned because the frame keeps its ratio. */
function Stage({ Q, picked, onPick }: { Q: Q; picked: number | null; onPick: (k: number) => void }) {
  const im = Q.image!;
  const answered = picked !== null;
  const spots = hotspots(Q);
  // Once answered, a question with an edited version opens on it, so the fix is seen and can be flipped back.
  const [before, setBefore] = React.useState(false);
  const edited = answered && !!im.after && !before;
  const [zoomed, setZoomed] = React.useState(false);
  const src = `${BASE}${edited ? im.after : im.src}`;
  return (
    <div className="relative flex min-h-0 flex-1 items-center justify-center p-2" style={{ containerType: 'size' }}>
      <div className="relative overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${im.w} / ${im.h}`, width: `min(100cqw, calc(100cqh * ${im.w / im.h}))` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={edited ? `${im.alt}, edited by us to show the fix` : im.alt} className="absolute inset-0 h-full w-full" style={{ filter: im.grey ? 'grayscale(1)' : 'none' }} draggable={false} />
        {(im.overlay || (answered && im.overlayAfter)) && /* eslint-disable-next-line @next/next/no-img-element */ <img src={`${BASE}${im.overlay ?? im.overlayAfter}`} alt="" className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: 0.85 }} draggable={false} />}
        {answered && !edited && im.marks && <Marks marks={im.marks} />}
        {answered && im.after && (
          <div className="absolute inset-x-0 bottom-2 flex justify-center">
            <div className="flex gap-1 rounded-md border border-fd-border bg-fd-background p-1 text-[13px] font-medium shadow">
              {[['Before', true], ['After (our edit)', false]].map(([label, v]) => (
                <button key={String(label)} type="button" aria-pressed={before === v} onClick={() => setBefore(v as boolean)} className={`rounded-sm px-3 py-1.5 ${before === v ? 'bg-fd-foreground text-fd-background' : 'text-fd-foreground'}`}>{label}</button>
              ))}
            </div>
          </div>
        )}
        {!edited && !(answered && im.marks) && im.boxes?.map((b, k) => {
          const pos = { left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%` };
          const look = `absolute -translate-x-1/2 -translate-y-1/2 border-2 shadow ${b.dashed ? 'border-dashed border-white' : 'border-white ring-1 ring-black'}`;
          const tag = b.label && <span className="absolute -top-0.5 left-0 -translate-y-full rounded-sm bg-black px-1.5 text-[13px] font-semibold leading-tight text-white ring-1 ring-white">{b.label}</span>;
          const opt = spots?.[k];
          if (opt === undefined) return <span key={k} className={`pointer-events-none ${look}`} style={pos}>{tag}</span>;
          return (
            <button key={k} type="button" disabled={answered} aria-label={Q.options[opt]} onClick={() => onPick(opt)} className={`${look} min-h-11 min-w-11 rounded-sm active:bg-white/30`} data-quiz-box style={pos}>{tag}</button>
          );
        })}
      </div>
      <button type="button" onClick={() => setZoomed(true)} aria-label="Look closer at the picture" className="absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-md border border-fd-border bg-fd-background/90 text-fd-foreground shadow">
        <Maximize2 className="size-4" aria-hidden />
      </button>
      <LightboxModal open={zoomed} onClose={() => setZoomed(false)} title={im.alt}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={im.alt} className="mx-auto block max-h-[100dvh] w-full object-contain" style={{ filter: im.grey ? 'grayscale(1)' : 'none' }} />
      </LightboxModal>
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
  { min: 1, label: 'Art Director', line: 'Clean sweep. You can run a crit on this.' },
  { min: 0.8, label: 'Senior Designer', line: 'Solid. One or two details to tighten.' },
  { min: 0.55, label: 'Designer', line: 'Good base. Replay the ones you missed.' },
  { min: 0, label: 'Junior', line: 'Reread the sections, then replay. It reshuffles every time.' },
];

/** End-of-page self-test: shuffled each play, instant feedback, rank, replay misses. */
export function PageQuiz({ id, title = 'Test yourself', intro, questions }: { id: string; title?: string; intro?: React.ReactNode; questions: Q[] }) {
  const [run, setRun] = React.useState<Run[] | null>(null);
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState<number | null>(null);
  const [score, setScore] = React.useState(0);
  const [missed, setMissed] = React.useState<number[]>([]);
  const [wasReplay, setWasReplay] = React.useState(false);
  const [saved, setSaved] = React.useState<number | null>(null);
  const [open, setOpen] = React.useState(false);
  const panel = React.useRef<HTMLDivElement>(null);
  const key = `quiz-best-${id}`;

  // Full screen while open: the page behind does not scroll, and the phone's Back button closes the quiz.
  React.useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Going back from the picture viewer lands on the quiz's own entry: stay open then.
    const onPop = () => { if (window.history.state?.quiz !== id) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !document.querySelector('.kb-viewer')) window.history.back(); };
    window.addEventListener('popstate', onPop);
    window.addEventListener('keydown', onKey);
    panel.current?.focus();
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, id]);

  const show = () => { window.history.pushState({ ...window.history.state, quiz: id }, ''); setOpen(true); };
  const close = () => window.history.back();

  React.useEffect(() => {
    try {
      const v = localStorage.getItem(key);
      if (v) setSaved(parseInt(v, 10));
    } catch {}
  }, [key]);

  const start = (indices: number[], replay = false) => {
    setRun(shuffle(indices).map((qi) => ({ qi, opts: shuffle(questions[qi].options.map((_, k) => k)) })));
    setI(0); setPicked(null); setScore(0); setMissed([]); setWasReplay(replay);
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

  const primary = 'inline-flex items-center justify-center gap-2 rounded-md bg-fd-foreground min-h-11 px-4 py-2.5 text-[14px] font-medium text-fd-background hover:opacity-90';
  const ghost = 'inline-flex items-center justify-center gap-2 rounded-md border border-fd-border bg-fd-background px-4 py-2.5 text-[13px] font-medium text-fd-foreground hover:bg-fd-muted';

  const cur = run && !done ? run[i] : null;
  const Q = cur ? questions[cur.qi] : null;
  const answered = picked !== null;
  const right = Q !== null && picked === Q.answer;
  const choose = (k: number) => {
    if (answered || !Q || !cur) return;
    setPicked(k);
    navigator.vibrate?.(k === Q.answer ? 15 : [40, 60, 40]);
    if (k === Q.answer) {
      setScore((s) => s + 1);
    } else {
      setMissed((m) => (m.includes(cur.qi) ? m : [...m, cur.qi]));
    }
  };
  const next = () => { setPicked(null); setI((n) => n + 1); };
  const play = () => { if (run === null || done) start(all); show(); };

  const card = (
    <div className="not-prose my-6 rounded-xl border border-fd-border bg-fd-card p-4">
      <div className="text-[12px] text-fd-muted-foreground">Quiz · {questions.length} {questions.length > 1 ? 'questions' : 'question'}</div>
      <div className="mt-1 text-[17px] font-semibold text-fd-foreground">{title}</div>
      {intro && <p className="mt-1 text-[13px] leading-snug text-fd-foreground">{intro}</p>}
      {saved !== null && <p className="mt-1 text-[12px] text-fd-muted-foreground">Your best so far: <b className="text-fd-foreground">{saved}%</b></p>}
      <button type="button" className={`mt-3 w-full ${primary}`} onClick={play}>{run && !done ? `Resume at question ${i + 1}` : saved !== null ? 'Play again' : 'Play'}</button>
    </div>
  );
  if (!open || run === null) return card;

  const rank = RANKS.find((r) => score / run.length >= r.min) ?? RANKS[RANKS.length - 1];
  const spots = Q ? hotspots(Q) : null;
  const short = Q?.options.every((o) => o.length <= 14);

  return (
    <>
      {card}
      {createPortal(
        <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className="fixed inset-x-0 top-0 flex h-dvh flex-col bg-fd-background text-fd-foreground outline-none" style={{ zIndex: 1000 }}>
          <div className="flex shrink-0 items-center gap-3 border-b border-fd-border px-3 py-2">
            <button type="button" onClick={close} aria-label="Close the quiz" className="flex size-11 items-center justify-center rounded-md hover:bg-fd-muted"><X className="size-5" aria-hidden /></button>
            <div className="flex flex-1 gap-1" aria-hidden>
              {run.map((_, k) => <span key={k} className={`h-1 flex-1 rounded-full ${k < i ? 'bg-fd-foreground' : k === i ? 'bg-fd-foreground/40' : 'bg-fd-muted'}`} />)}
            </div>
            <span className="min-w-12 text-right text-[13px] tabular-nums text-fd-muted-foreground">{score} / {run.length}</span>
          </div>

          {Q && cur ? (
            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              {Q.image && <Stage key={i} Q={Q} picked={picked} onPick={choose} />}
              <div className={`flex min-h-0 flex-col border-t border-fd-border md:w-[420px] md:max-h-none md:border-l md:border-t-0 ${Q.image ? 'max-h-[58%]' : 'flex-1'}`}>
                <div key={`${i}-${answered}`} className="min-h-0 overflow-y-auto px-3 pt-3" aria-live="polite">
                  {!answered ? (
                    <>
                      <div className="text-[15px] font-semibold leading-snug">{Q.q}</div>
                      {spots && <div className="mt-1 text-[12px] text-fd-muted-foreground">Tap a box on the picture, or a button.</div>}
                      <div className={`mt-2.5 flex gap-2 pb-3 ${short ? 'flex-row' : 'flex-col'}`}>
                        {cur.opts.map((k) => (
                          <button key={k} type="button" data-quiz-option onClick={() => choose(k)} className={`min-h-11 rounded-md border border-fd-border bg-fd-background px-3 py-2 text-[13.5px] leading-snug hover:bg-fd-muted active:bg-fd-muted ${short ? 'flex-1 text-center font-semibold' : 'text-left'}`}>{Q.options[k]}</button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="pb-3 text-[13px] leading-snug">
                      <div className="flex gap-2.5 rounded-md border border-fd-border bg-fd-card px-3 py-2.5 text-[14px]">
                        {right ? <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden /> : <X className="mt-0.5 size-4 shrink-0 text-rose-600" aria-hidden />}
                        <span><b>{right ? 'Correct.' : 'Not quite.'}</b> {Q.options[Q.answer]}</span>
                      </div>
                      {!right && <div className="mt-1.5 text-fd-muted-foreground">You chose: {Q.options[picked!]}</div>}
                      <div className="mt-2">{Q.why}</div>
                      {Q.image?.marks && <MarkLegend marks={Q.image.marks} />}
                    </div>
                  )}
                </div>
                {answered && (
                  <div className="shrink-0 border-t border-fd-border p-3">
                    <button type="button" className={`w-full ${primary}`} onClick={next}>{i + 1 >= run.length ? 'See my result' : 'Next question'}<ArrowRight className="size-4" aria-hidden /></button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="min-h-0 flex-1 overflow-y-auto p-5 text-center" aria-live="polite">
              <div className="mt-10 text-[40px] font-semibold tabular-nums">{score} / {run.length}</div>
              <div className="text-[15px] font-medium">{rank.label}</div>
              <p className="mt-2 text-[13.5px] text-fd-muted-foreground">{rank.line}</p>
              {saved !== null && !wasReplay && <p className="mt-1 text-[12px] text-fd-muted-foreground">Best so far: {saved}%</p>}
              <div className="mx-auto mt-5 flex max-w-sm flex-col gap-2">
                <button type="button" className={primary} onClick={() => start(all)}><RotateCcw className="size-4" aria-hidden />Play again</button>
                {missed.length > 0 && <button type="button" className={ghost} onClick={() => start(missed, true)}>Replay only my {missed.length} miss{missed.length > 1 ? 'es' : ''}</button>}
                <button type="button" className={ghost} onClick={close}>Back to the page</button>
              </div>
              {missed.length > 0 && (
                <ul className="mx-auto mt-5 max-w-sm list-disc space-y-1 pl-5 text-left text-[12.5px]">
                  {missed.map((qi) => <li key={qi}><b>{questions[qi].q}</b> {questions[qi].options[questions[qi].answer]}</li>)}
                </ul>
              )}
            </div>
          )}
        </div>,
        document.body,
      )}
    </>
  );
}
