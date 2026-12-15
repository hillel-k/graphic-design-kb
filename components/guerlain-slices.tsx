'use client';

import React from 'react';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const SRC = `${BASE}/images/visual/cases/guerlain-lheure-bleue-with-love.jpg`;
const MONO = 'ui-monospace, monospace';

type Pin = { x: number; y: number; label: string };
type Slice = { x: number; y: number; w: number; h: number; pins: Pin[]; alt: string };

/** Crops in source-image pixels (1350 x 1688). Pin coordinates are source pixels too. */
const SLICES: Record<string, Slice> = {
  crown: {
    x: 400, y: 340, w: 560, h: 520, alt: 'Crystal stopper, gold collar and volutes',
    pins: [
      { x: 690, y: 430, label: 'A' },
      { x: 600, y: 650, label: 'B' },
      { x: 520, y: 800, label: 'C' },
    ],
  },
  panel: {
    x: 380, y: 880, w: 560, h: 620, alt: 'Label panel with gold name and frosted WITH LOVE',
    pins: [
      { x: 650, y: 985, label: 'A' },
      { x: 550, y: 1370, label: 'B' },
      { x: 800, y: 1130, label: 'C' },
      { x: 480, y: 1090, label: 'D' },
    ],
  },
  shoulder: {
    x: 760, y: 420, w: 480, h: 480, alt: 'Right shoulder where the orchid is seen through glass',
    pins: [
      { x: 880, y: 560, label: 'A' },
      { x: 1020, y: 700, label: 'B' },
    ],
  },
  ribbon: {
    x: 0, y: 0, w: 560, h: 800, alt: 'Upper-left ribbon and its edge against the collar',
    pins: [
      { x: 150, y: 330, label: 'A' },
      { x: 520, y: 650, label: 'B' },
    ],
  },
  foot: {
    x: 200, y: 1340, w: 950, h: 348, alt: 'Dark flacon foot sinking into snow',
    pins: [
      { x: 700, y: 1480, label: 'A' },
      { x: 700, y: 1640, label: 'B' },
      { x: 330, y: 1520, label: 'C' },
    ],
  },
};

export function GuerlainSlice({ id, children }: { id: keyof typeof SLICES | string; children?: React.ReactNode }) {
  const s = SLICES[id];
  if (!s) return null;
  const r = Math.max(s.w, s.h) / 28;
  return (
    <div className="not-prose my-6 grid gap-4 rounded-xl border border-fd-border bg-fd-card p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <svg viewBox={`${s.x} ${s.y} ${s.w} ${s.h}`} className="h-auto w-full rounded-lg bg-black" role="img" aria-label={s.alt}>
        <image href={SRC} x={0} y={0} width={1350} height={1688} />
        {s.pins.map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r={r} fill="#09090b" fillOpacity={0.85} stroke="#fbbf24" strokeWidth={r / 6} />
            <text x={p.x} y={p.y + r * 0.38} textAnchor="middle" fontSize={r * 1.1} fontWeight={700} fontFamily={MONO} fill="#fbbf24">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="text-sm leading-relaxed text-fd-foreground [&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5">{children}</div>
    </div>
  );
}
