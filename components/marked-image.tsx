'use client';

import outlines from '@/lib/outlines.json';

/** Box in fractions of the picture: x,y = centre, w,h = size. */
export type Mark = { x: number; y: number; w: number; h: number; label: string };

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Object shapes made beforehand with Meta's Segment Anything and checked by eye, keyed by mark. Coordinates are out of 1000. */
const SHAPES = outlines as Record<string, string>;
const shapeOf = (m: Mark) => SHAPES[`${m.label}|${m.x}|${m.y}|${m.w}|${m.h}`];

/** Outlines numbered areas without covering the picture: the number sits just outside its box. Place inside a relative box. */
export function Marks({ marks }: { marks: Mark[] }) {
  return (
    <>
      {marks.map((m, k) => shapeOf(m) && (
        <svg key={`s${k}`} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
          <path d={shapeOf(m)} fill="none" stroke="rgba(0,0,0,0.7)" strokeWidth={3} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d={shapeOf(m)} fill="none" stroke="#fff" strokeWidth={1.25} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
      {marks.map((m, k) => (
        <span key={k} className={`pointer-events-none absolute ${shapeOf(m) ? '' : 'rounded-sm border border-white shadow-[0_0_0_1px_rgba(0,0,0,0.6)]'}`} style={{ left: `${(m.x - m.w / 2) * 100}%`, top: `${(m.y - m.h / 2) * 100}%`, width: `${m.w * 100}%`, height: `${m.h * 100}%` }}>
          <span className={`absolute -left-px flex size-[18px] items-center justify-center rounded-sm bg-black text-[11px] font-semibold text-white ring-1 ring-white ${m.y - m.h / 2 > 0.08 ? 'bottom-full mb-0.5' : 'top-full mt-0.5'}`}>{k + 1}</span>
        </span>
      ))}
    </>
  );
}

export function MarkLegend({ marks }: { marks: Mark[] }) {
  return (
    <ol className="mt-2 space-y-1">
      {marks.map((m, k) => (
        <li key={k} className="flex gap-2">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-sm bg-black text-[11px] font-semibold text-white ring-1 ring-white">{k + 1}</span>
          <span>{m.label}</span>
        </li>
      ))}
    </ol>
  );
}

/** A picture with its marked areas and their legend. */
export function MarkedImage({ src, alt, w, h, marks, maxWidth = 340 }: { src: string; alt: string; w: number; h: number; marks: Mark[]; maxWidth?: number }) {
  return (
    <div className="mx-auto w-full" style={{ maxWidth }}>
      <div className="relative w-full overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${w} / ${h}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE}${src}`} alt={alt} className="absolute inset-0 h-full w-full" />
        <Marks marks={marks} />
      </div>
      <MarkLegend marks={marks} />
    </div>
  );
}
