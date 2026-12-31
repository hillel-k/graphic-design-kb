'use client';

import { useState } from 'react';
import { Button } from './ui/button';

/** Phone only: the letters down the right edge. Tap one, or slide along them, to jump there. */
export function LetterRail({ letters, onPick }: { letters: string[]; onPick: (letter: string) => void }) {
  const [at, setAt] = useState<string | null>(null);

  const pick = (e: React.PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.floor(((e.clientY - box.top) / box.height) * letters.length);
    const letter = letters[Math.min(letters.length - 1, Math.max(0, i))];
    if (letter === at) return;
    setAt(letter);
    onPick(letter);
  };
  const end = () => setAt(null);

  return (
    <div className="sm:hidden">
      <nav
        aria-label="Jump to a letter"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          pick(e);
        }}
        onPointerMove={(e) => at && pick(e)}
        onPointerUp={end}
        onPointerCancel={end}
        className="fixed top-1/2 right-0 z-30 flex w-7 -translate-y-1/2 touch-none select-none flex-col rounded-l-lg border border-r-0 border-fd-border bg-fd-card/90 py-1"
      >
        {letters.map((l) => (
          <Button key={l} variant="ghost" onClick={() => onPick(l)} className="h-[clamp(14px,2.6dvh,22px)] min-h-0! rounded-none p-0 text-[11px] leading-none font-semibold">
            {l}
          </Button>
        ))}
      </nav>
      {at && (
        <div aria-hidden className="pointer-events-none fixed top-1/2 right-12 z-30 flex size-16 -translate-y-1/2 items-center justify-center rounded-2xl bg-fd-primary text-3xl font-bold text-fd-primary-foreground">
          {at}
        </div>
      )}
    </div>
  );
}
