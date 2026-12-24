'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { CHECKPOINT, PICTURES } from '@/lib/game';
import { useBackToClose } from '@/lib/use-back-to-close';
import { LEVELS, loadPic, makeSpots, Picture } from './luminance-game';

const STORE = 'game-checkpoint-v1';
type Loaded = Awaited<ReturnType<typeof loadPic>>;
type Q = { pic: Loaded; spots: NonNullable<ReturnType<typeof makeSpots>>; compare: boolean };
type Result = { at: number; right: number; miss: number };

/** A seeded random number generator, so every checkpoint asks the same questions. */
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

async function questions(): Promise<Q[]> {
  const qs: Q[] = [];
  for (let k = 0; qs.length < 10 && k < CHECKPOINT.length; k++) {
    const pic = await loadPic(CHECKPOINT[k]);
    const compare = qs.length % 2 === 0;
    // Level 3 (colour comparisons) and level 5 (colour estimates).
    const spots = makeSpots(pic, LEVELS[compare ? 2 : 4], null, seeded(1000 + k));
    if (spots) qs.push({ pic, spots, compare });
  }
  return qs;
}

const button = 'inline-flex min-h-11 items-center justify-center rounded-md border border-fd-border bg-fd-background px-4 text-[14px] font-medium hover:bg-fd-muted disabled:opacity-40';

export function Checkpoint() {
  const [history, setHistory] = React.useState<Result[]>([]);
  const [qs, setQs] = React.useState<Q[] | null>(null);
  const [open, setOpen] = React.useState(false);
  const [i, setI] = React.useState(0);
  const [value, setValue] = React.useState(50);
  const [moved, setMoved] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(false);
  const tally = React.useRef({ right: 0, miss: 0 });

  React.useEffect(() => {
    try { setHistory(JSON.parse(localStorage.getItem(STORE) || '[]')); } catch {}
  }, []);
  useBackToClose(open, () => setOpen(false));

  const start = async () => {
    setBusy(true); setError(false);
    try {
      const made = await questions();
      if (made.length < 10) throw new Error('short');
      tally.current = { right: 0, miss: 0 };
      setQs(made); setI(0); setValue(50); setMoved(false); setOpen(true);
    } catch { setError(true); }
    setBusy(false);
  };

  const q = qs?.[i];
  const answer = (choice: number) => {
    if (!q) return;
    const [a, b] = q.spots;
    if (q.compare) tally.current.right += choice === (a.L > b.L ? 0 : 1) ? 1 : 0;
    else tally.current.miss += Math.abs(choice - a.L) / 5;
    if (i === 9) {
      const all = [...history, { at: Date.now(), ...tally.current }].slice(-50);
      try { localStorage.setItem(STORE, JSON.stringify(all)); } catch {}
      setHistory(all);
      window.history.back();
      setQs(null);
    } else {
      setI(i + 1); setValue(50); setMoved(false);
    }
  };

  return (
    <div className="my-6">
      <button type="button" className="min-h-12 w-full rounded-md bg-fd-foreground px-4 text-[15px] font-medium text-fd-background disabled:opacity-40" disabled={busy} onClick={start}>
        {busy ? 'Preparing…' : history.length ? 'Take it again' : 'Take your first checkpoint'}
      </button>
      {error && <p className="mt-2 text-[13px] text-rose-600">The pictures did not load. Try again.</p>}
      {history.length > 0 && (
        <table className="mt-4 w-full text-[14px] tabular-nums">
          <thead><tr className="text-left text-fd-muted-foreground"><th className="py-1 font-medium">Date</th><th className="font-medium">Lighter of two</th><th className="font-medium">Average miss</th></tr></thead>
          <tbody>
            {[...history].reverse().map((r) => (
              <tr key={r.at} className="border-t border-fd-border"><td className="py-2">{new Date(r.at).toLocaleDateString()}</td><td>{r.right} of 5</td><td>{r.miss.toFixed(1)}</td></tr>
            ))}
          </tbody>
        </table>
      )}
      {open && q && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Checkpoint" className="fixed inset-x-0 top-0 flex h-dvh touch-manipulation flex-col bg-fd-background text-fd-foreground" style={{ zIndex: 1000, paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="flex shrink-0 items-center gap-3 border-b border-fd-border px-3 py-1">
            <button type="button" aria-label="Close" className="flex size-11 items-center justify-center" onClick={() => window.history.back()}><X className="size-5" aria-hidden /></button>
            <span className="text-[13px] font-medium">Checkpoint · {i + 1} of 10 · answers stay hidden</span>
          </div>
          <Picture pic={q.pic} spots={q.spots} grey={false} />
          <div className="shrink-0 border-t border-fd-border p-3">
            {q.compare ? (
              <>
                <div className="text-[15px] font-semibold">Which spot is lighter?</div>
                <div className="mt-2 grid grid-cols-2 gap-2">{[0, 1].map((k) => <button key={k} type="button" className={button} onClick={() => answer(k)}>{'AB'[k]}</button>)}</div>
              </>
            ) : (
              <>
                <div className="text-[15px] font-semibold">How light is the spot? 0 is black, 100 is screen white.</div>
                <div className="text-center text-[28px] font-semibold tabular-nums">{value}</div>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Lower" className={button} onClick={() => { setValue(Math.max(0, value - 1)); setMoved(true); }}>−</button>
                  <input type="range" aria-label="Your estimate" min={0} max={100} value={value} onChange={(e) => { setValue(Number(e.target.value)); setMoved(true); }} className="h-11 min-w-0 flex-1" />
                  <button type="button" aria-label="Higher" className={button} onClick={() => { setValue(Math.min(100, value + 1)); setMoved(true); }}>+</button>
                </div>
                <button type="button" className={`mt-2 w-full ${button}`} disabled={!moved} onClick={() => answer(value)}>{moved ? 'Next' : 'Set your guess'}</button>
              </>
            )}
            <p className="mt-2 text-[11px] text-fd-muted-foreground">{PICTURES[q.pic.i].credit}{PICTURES[q.pic.i].page && <> · <a className="underline" href={PICTURES[q.pic.i].page} target="_blank" rel="noreferrer">source</a></>}</p>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
