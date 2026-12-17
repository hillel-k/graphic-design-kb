'use client';

import React from 'react';
import { VisualDiagramFrame } from './visual-diagrams';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

const Btn = ({ on, onClick, children, disabled }: { on?: boolean; onClick: () => void; children: React.ReactNode; disabled?: boolean }) => (
  <button type="button" disabled={disabled} onClick={onClick} aria-pressed={on} className={`rounded-md border px-2.5 py-1 text-[11.5px] font-medium ${on ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background text-fd-foreground'}`}>
    {children}
  </button>
);

const RevealBtn = ({ done, onClick, label = 'Reveal' }: { done: boolean; onClick: () => void; label?: string }) => (
  <button type="button" onClick={onClick} disabled={done} className={`rounded-md border px-3 py-1 text-[12px] font-semibold ${done ? 'border-fd-border bg-fd-muted/40 opacity-60' : 'border-amber-400 bg-amber-400 text-black'}`}>{done ? 'Answers shown' : label}</button>
);

/** A real image, a few multiple-choice questions, then the reading with its evidence. */
export function ChoiceQuiz({ title, subtitle, src, alt, w, h, questions, note, maxWidth = 360 }: {
  title: string;
  subtitle?: string;
  src?: string;
  alt?: string;
  w?: number;
  h?: number;
  maxWidth?: number;
  questions: { q: string; options: string[]; answer: number; why: React.ReactNode }[];
  note?: React.ReactNode;
}) {
  const [pick, setPick] = React.useState<(number | undefined)[]>(questions.map(() => undefined));
  const [reveal, setReveal] = React.useState(false);
  const answered = pick.filter((p) => p !== undefined).length;
  return (
    <VisualDiagramFrame title={title} subtitle={subtitle ?? 'Look at the image, answer each question, then reveal the reading.'} defaultMobileZoom="fit" wideSvgMode={false}>
      {src && w && h && (
        <div className="mx-auto overflow-hidden rounded-lg border border-fd-border" style={{ maxWidth, aspectRatio: `${w} / ${h}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}${src}`} alt={alt ?? ''} className="h-full w-full object-cover" />
        </div>
      )}
      <div className="mt-3 space-y-3">
        {questions.map((qq, i) => {
          const p = pick[i];
          return (
            <div key={qq.q} className="rounded-lg border border-fd-border p-2">
              <div className="text-[12px] font-semibold leading-snug text-fd-foreground">{i + 1}. {qq.q}</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {qq.options.map((o, j) => (
                  <Btn key={o} on={p === j} disabled={reveal} onClick={() => setPick((s) => s.map((v, k) => (k === i ? j : v)))}>{o}</Btn>
                ))}
              </div>
              {reveal && (
                <div className="mt-2 text-[12px] leading-snug text-fd-foreground">
                  <b>{p === undefined ? 'Not answered. The reading:' : p === qq.answer ? 'You said it:' : `You said ${qq.options[p].toLowerCase()}. The reading:`}</b>{' '}
                  <b>{qq.options[qq.answer]}.</b> {qq.why}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <RevealBtn done={reveal} onClick={() => setReveal(true)} label="Reveal the reading" />
        {!reveal && <span className="text-[11px] text-fd-muted-foreground">{answered} of {questions.length} answered.</span>}
        {reveal && <button type="button" onClick={() => { setPick(questions.map(() => undefined)); setReveal(false); }} className="rounded-md border border-fd-border bg-fd-background px-3 py-1 text-[12px] font-semibold text-fd-foreground hover:border-amber-400">↺ Try again</button>}
      </div>
      {reveal && note && <p className="mt-2 text-[10.5px] leading-snug text-fd-muted-foreground">{note}</p>}
    </VisualDiagramFrame>
  );
}

/** Two versions of the same image in the same frame; switch to compare. */
export function BeforeAfter({ title, subtitle, a, b, w, h, maxWidth = 360 }: {
  title: string;
  subtitle?: string;
  a: { src: string; label: string; alt: string };
  b: { src: string; label: string; alt: string };
  w: number;
  h: number;
  maxWidth?: number;
}) {
  const [side, setSide] = React.useState<'a' | 'b'>('a');
  const cur = side === 'a' ? a : b;
  return (
    <VisualDiagramFrame title={title} subtitle={subtitle ?? 'Switch between the two. Same frame, one difference.'} defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="mb-2 flex flex-wrap gap-1.5">
        <Btn on={side === 'a'} onClick={() => setSide('a')}>{a.label}</Btn>
        <Btn on={side === 'b'} onClick={() => setSide('b')}>{b.label}</Btn>
      </div>
      <div className="mx-auto overflow-hidden rounded-lg border border-fd-border" style={{ maxWidth, aspectRatio: `${w} / ${h}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE}${cur.src}`} alt={cur.alt} className="h-full w-full object-cover" />
      </div>
    </VisualDiagramFrame>
  );
}

type Centroid = { light: [number, number]; dark: [number, number] };
const WEIGHT_ITEMS: { id: string; name: string; src: string; alt: string; w: number; h: number; c: Centroid }[] = [
  { id: 'dior', name: 'Dior Addict', src: '/images/visual/cases/dior-addict-hero.jpg', alt: 'Dior Addict packshot, pink flacon with melting syrup on a marble block', w: 819, h: 1024, c: { light: [49.9, 53.8], dark: [50.2, 37.4] } },
  { id: 'guerlain', name: "Guerlain L'Heure Bleue", src: '/images/visual/cases/guerlain-lheure-bleue-with-love.jpg', alt: "Guerlain L'Heure Bleue packshot with frosted blue flowers and ribbon", w: 1350, h: 1688, c: { light: [50.6, 55.0], dark: [49.5, 46.4] } },
  { id: 'heda', name: 'Heda, 1635', src: '/images/visual/refs/heda-still-life.jpg', alt: 'Willem Claesz. Heda, Banquet Piece with Mince Pie', w: 1280, h: 1002, c: { light: [47.5, 50.6], dark: [51.4, 49.6] } },
];

/** Tap where you feel the weight of the picture sits; then see two pixel-mass proxies. */
export function WeightGuess() {
  const [idx, setIdx] = React.useState(0);
  const [guess, setGuess] = React.useState<Record<string, [number, number] | undefined>>({});
  const [shown, setShown] = React.useState<Record<string, boolean>>({});
  const it = WEIGHT_ITEMS[idx];
  const g = guess[it.id];
  const open = !!shown[it.id];
  const onTap = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (open) return;
    const r = e.currentTarget.getBoundingClientRect();
    setGuess((s) => ({ ...s, [it.id]: [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100] }));
  };
  const dot = (p: [number, number], cls: string, label: string) => (
    <div key={label} className={`pointer-events-none absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-[9px] font-bold ${cls}`} style={{ left: `${p[0]}%`, top: `${p[1]}%` }}>{label}</div>
  );
  return (
    <VisualDiagramFrame title="Where is the centre of weight?" subtitle="Pick an image, tap where you feel the picture's weight sits, then reveal two measurements from the pixels." defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="mb-2 flex flex-wrap gap-1.5">
        {WEIGHT_ITEMS.map((x, i) => <Btn key={x.id} on={i === idx} onClick={() => setIdx(i)}>{x.name}</Btn>)}
      </div>
      <div className="relative mx-auto cursor-crosshair overflow-hidden rounded-lg border border-fd-border" style={{ maxWidth: 360, aspectRatio: `${it.w} / ${it.h}` }} onClick={onTap} role="img" aria-label={`${it.alt}. Tap to place your guess.`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE}${it.src}`} alt="" className="h-full w-full object-cover" draggable={false} />
        {g && dot(g, 'border-amber-400 bg-amber-400 text-black', 'you')}
        {open && (
          <>
            <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-white/60" />
            <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full bg-white/60" />
            {dot(it.c.light, 'border-white bg-white/90 text-black', 'L')}
            {dot(it.c.dark, 'border-white bg-black/80 text-white', 'D')}
          </>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <RevealBtn done={open} onClick={() => setShown((s) => ({ ...s, [it.id]: true }))} label="Reveal the measurements" />
        <span className="text-[11px] text-fd-muted-foreground">{open ? 'Thin lines: the geometric centre.' : g ? 'Guess placed. You can tap again to move it.' : 'Tap the image to place your guess.'}</span>
      </div>
      {open && (
        <p className="mt-2 rounded-lg border border-fd-border bg-fd-muted/40 p-2.5 text-[12px] leading-snug text-fd-foreground">
          <b>L</b> (light mass) sits at <b>{it.c.light[0].toFixed(1)}% across, {it.c.light[1].toFixed(1)}% down</b>: the average position of the brightness. <b>D</b> (dark mass) sits at <b>{it.c.dark[0].toFixed(1)}%, {it.c.dark[1].toFixed(1)}%</b>: the average position of the darkness.
          {g ? <> Your guess: <b>{g[0].toFixed(0)}%, {g[1].toFixed(0)}%</b>.</> : null}{' '}
          {it.id === 'dior' && <>The light mass is {(it.c.light[1] - it.c.dark[1]).toFixed(0)} points lower than the dark mass: the bright marble and the pale backdrop pull the light mass down, while the chrome and the cap pull the dark mass up. Same frame, two different centres.</>}
          {it.id === 'guerlain' && <>Both masses sit close to the middle of the frame but {(it.c.light[1] - it.c.dark[1]).toFixed(0)} points apart vertically: the bright snow at the bottom pulls the light mass below the centre, and the dark navy sky and ribbon at the top pull the dark mass above it.</>}
          {it.id === 'heda' && <>Both masses are within three points of the centre: the light mass slightly left (the white cloth is the big bright shape), the dark mass slightly right (the jug and the dark ground at right). A near-centred pair like this says little by itself.</>}
        </p>
      )}
      <p className="mt-1 text-[10.5px] leading-snug text-fd-muted-foreground">Method: Rec. 709 luma on the encoded pixel values at full resolution; L weights each pixel by its luma, D by 255 minus its luma; positions are the weighted average as a percentage of width and height. This is one rough proxy for visual weight. Arnheim's balance also depends on size, isolation, colour, interest and the frame, none of which a pixel average captures.</p>
    </VisualDiagramFrame>
  );
}
