'use client';

/** Box in fractions of the picture: x,y = centre, w,h = size. */
export type Mark = { x: number; y: number; w: number; h: number; label: string };

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Outlines numbered areas on top of a picture and dims everything else. Place inside a relative box. */
export function Marks({ marks }: { marks: Mark[] }) {
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path
          fill="black"
          fillOpacity="0.55"
          fillRule="evenodd"
          d={`M0 0H100V100H0Z ${marks.map((m) => `M${(m.x - m.w / 2) * 100} ${(m.y - m.h / 2) * 100}h${m.w * 100}v${m.h * 100}h${-m.w * 100}Z`).join(' ')}`}
        />
      </svg>
      {marks.map((m, k) => (
        <span key={k} className="pointer-events-none absolute border-2 border-white ring-1 ring-black" style={{ left: `${(m.x - m.w / 2) * 100}%`, top: `${(m.y - m.h / 2) * 100}%`, width: `${m.w * 100}%`, height: `${m.h * 100}%` }}>
          <span className="absolute left-0 top-0 flex size-5 items-center justify-center bg-black text-[11px] font-semibold text-white ring-1 ring-white">{k + 1}</span>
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
