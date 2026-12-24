'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { PICTURES } from '@/lib/game';
import { useBackToClose } from '@/lib/use-back-to-close';
import data from '@/lib/light-rounds.json';

const STORE = 'game-light-v1';
const base = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/game/light`;
const SIDES = ['left', 'top', 'right'] as const;
type Side = (typeof SIDES)[number];
type Variant = { side: Side; a: number[]; b: number[]; stops: number };
type Picture = { key: string; pic: number; lesson: string; cues: Record<string, string>; variants: Variant[] };
const PICS = data as unknown as Picture[];
const NAMES: Record<Side, string> = { left: 'Left', top: 'Top', right: 'Right' };
const button = 'inline-flex min-h-11 items-center justify-center rounded-md border border-fd-border bg-fd-background px-3 text-[14px] font-medium hover:bg-fd-muted disabled:opacity-40';
const primary = `${button} !bg-fd-foreground !text-fd-background`;

type Round = Picture & { v: Variant };

export function FindLightGame() {
  const [best, setBest] = React.useState<number | null>(null);
  const [rounds, setRounds] = React.useState<Round[]>([]);
  const [open, setOpen] = React.useState(false);
  const [i, setI] = React.useState(0);
  const [side, setSide] = React.useState<Side | null>(null);
  const [value, setValue] = React.useState(0);
  const [moved, setMoved] = React.useState(false);
  const [checked, setChecked] = React.useState(false);
  const [view, setView] = React.useState<'lit' | 'orig' | 'light'>('lit');
  const [score, setScore] = React.useState(0);
  const r = rounds[i];
  const done = rounds.length > 0 && i >= rounds.length;

  React.useEffect(() => {
    const v = localStorage.getItem(STORE);
    if (v) setBest(Number(v));
  }, []);
  useBackToClose(open, () => setOpen(false));

  const reset = () => { setSide(null); setValue(0); setMoved(false); setChecked(false); setView('lit'); };
  const start = () => {
    const order = [...PICS].sort(() => Math.random() - 0.5);
    setRounds(order.map((p) => {
      const v = p.variants[Math.floor(Math.random() * p.variants.length)];
      // Swap the letters half the time, so that "A" does not give the lit side away.
      return { ...p, v: Math.random() < 0.5 ? v : { ...v, a: v.b, b: v.a, stops: -v.stops } };
    }));
    setI(0); setScore(0); reset(); setOpen(true);
  };
  const sideRight = side === r?.v.side;
  const stopsRight = !!r && Math.abs(value - r.v.stops) <= 0.35;
  const check = () => {
    setChecked(true); setView('light');
    setScore(score + (sideRight ? 1 : 0) + (stopsRight ? 1 : 0));
  };
  const next = () => {
    if (i + 1 === rounds.length && (best === null || score > best)) {
      localStorage.setItem(STORE, String(score));
      setBest(score);
    }
    setI(i + 1); reset();
  };

  return (
    <div className="my-6">
      <button type="button" className={`${primary} min-h-12 w-full`} onClick={start}>Play 5 pictures</button>
      {best !== null && <p className="mt-2 text-[13px]">Best: {best} of 10.</p>}

      {open && rounds.length > 0 && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Find the Light" className="fixed inset-x-0 top-0 flex h-dvh touch-manipulation flex-col bg-fd-background text-fd-foreground" style={{ zIndex: 1000, paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="flex shrink-0 items-center gap-3 border-b border-fd-border px-3 py-1">
            <button type="button" aria-label="Close" className="flex size-11 items-center justify-center" onClick={() => window.history.back()}><X className="size-5" aria-hidden /></button>
            <span className="flex-1 text-[13px] font-medium">{done ? 'Done' : `${i + 1} of ${rounds.length} · ${r.lesson}`}</span>
            <span className="text-[13px] tabular-nums">{score} pts</span>
          </div>
          {r && !done ? (
            <>
              <div className="flex min-h-0 flex-1 items-center justify-center p-2">
                <div className="relative inline-flex max-h-full max-w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${base}/${r.key}-${view === 'orig' ? 'orig' : view === 'lit' ? r.v.side : `${r.v.side}-map`}.jpg`} alt={view === 'light' ? 'The added light alone' : PICTURES[r.pic].credit} className="max-h-[46dvh] max-w-full rounded-lg" />
                  {[r.v.a, r.v.b].map(([x, y], k) => (
                    <span key={k} aria-hidden className="pointer-events-none absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[12px] font-bold text-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.8)] [text-shadow:0_0_3px_#000]" style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>{'AB'[k]}</span>
                  ))}
                </div>
              </div>
              <div className="max-h-[52%] shrink-0 overflow-y-auto border-t border-fd-border p-3">
                <div className="grid grid-cols-3 gap-2">
                  <button type="button" className={view === 'orig' ? primary : button} aria-pressed={view === 'orig'} onClick={() => setView('orig')}>Before</button>
                  <button type="button" className={view === 'lit' ? primary : button} aria-pressed={view === 'lit'} onClick={() => setView('lit')}>With light</button>
                  <button type="button" className={view === 'light' ? primary : button} aria-pressed={view === 'light'} disabled={!checked} onClick={() => setView('light')}>Light alone</button>
                </div>
                <div className="mt-3 text-[15px] font-semibold">Where does the added light come from?</div>
                <div className="mt-1 grid grid-cols-3 gap-2">
                  {SIDES.map((s) => (
                    <button key={s} type="button" disabled={checked} aria-pressed={side === s} onClick={() => setSide(s)}
                      className={`${button} !opacity-100 ${checked && s === r.v.side ? '!border-2 !border-emerald-500' : side === s ? (checked ? '!border-2 !border-amber-500' : '!bg-fd-foreground !text-fd-background') : ''}`}>{NAMES[s]}</button>
                  ))}
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="text-[15px] font-semibold">The new light: how many stops more on A than B?</span>
                  <span className="shrink-0 text-[18px] font-semibold tabular-nums">{value.toFixed(2)} <span className="text-[12px] font-normal">stops</span></span>
                </div>
                <input type="range" aria-label="Stops between A and B" min={-5} max={5} step={0.25} value={value} disabled={checked} onChange={(e) => { setValue(Number(e.target.value)); setMoved(true); }} className="h-11 w-full" />
                {checked ? (
                  <div className="text-[13px] leading-relaxed">
                    <p><strong>{sideRight ? 'Direction: yes.' : `Direction: it was ${NAMES[r.v.side].toLowerCase()}.`}</strong> {r.cues[r.v.side]}</p>
                    <p className="mt-1"><strong>{stopsRight ? 'Stops: close.' : 'Stops:'}</strong> compared with Before, A changed by {r.v.stops > 0 ? '+' : ''}{r.v.stops.toFixed(2)} stops more than B. +1 stop means twice as bright; a minus means A ended up darker than B did.</p>
                    <button type="button" className={`${primary} mt-2 w-full`} onClick={next}>Next</button>
                  </div>
                ) : (
                  <button type="button" className={`${primary} w-full`} disabled={!side || !moved} onClick={check}>{side && moved ? 'Check' : 'Pick a side and set the stops'}</button>
                )}
                <p className="mt-2 text-[11px] text-fd-muted-foreground">{PICTURES[r.pic].credit} · light added with IC-Light{PICTURES[r.pic].page && <> · <a className="underline" href={PICTURES[r.pic].page} target="_blank" rel="noreferrer">source</a></>}</p>
              </div>
            </>
          ) : (
            <div className="p-6 text-center">
              <div className="text-[44px] font-semibold tabular-nums">{score} of {rounds.length * 2}</div>
              <p className="text-[13px]">Look first at the shadows: they point away from the light.</p>
              <button type="button" className={`${button} mt-4 w-full`} onClick={start}>Play again</button>
              <button type="button" className={`${button} mt-2 w-full`} onClick={() => window.history.back()}>Close</button>
            </div>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
