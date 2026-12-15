'use client';

import React, { useContext, useState } from 'react';
import { DiagramLightboxContext, VisualDiagramFrame } from './visual-diagrams';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const MONO = 'ui-monospace, monospace';

/** Image space: 1350 x 1688 px. All coordinates below are in image pixels. */
const VB_W = 1350;
const VB_H = 1688;
const FS = 33;

type ViewId = 'original' | 'notan' | 'freq' | 'occ';

const VIEWS: { id: ViewId; label: string; title: string; points: string[] }[] = [
  {
    id: 'original',
    label: 'Original',
    title: 'The packshot, unmarked',
    points: ['Look first. Then switch views one at a time.'],
  },
  {
    id: 'notan',
    label: 'Notan 3-band',
    title: 'Squint: three flat tones',
    points: [
      'Blur sigma about 1.5% of the short edge; cuts at 0.25 and 0.65 of luma.',
      'Dark / mid / light is about 29.5 / 53.8 / 16.7%. Moving the upper cut to 0.60 drops mid to about 48%: the result is sensitive.',
      'Reads as a lantern: dark canopy, lit panels around the label, dark foot on a bright snow floor.',
    ],
  },
  {
    id: 'freq',
    label: 'Frequency map',
    title: 'Where the detail lives (Sobel density, 24 px blocks)',
    points: [
      'Amber = busy, blue-grey = quiet. Values are mean Sobel on luma, 0 to 1.',
      'Crown (collar, stopper, volutes): about 0.43 to 0.56. Label panel: about 0.07. Sky: about 0.03.',
      'The surround sits in the middle (orchid and petals about 0.24 to 0.34); the ribbon is the one surround mass as busy as the crown.',
    ],
  },
  {
    id: 'occ',
    label: 'Occlusion & issues',
    title: 'Depth by overlap, and the weak spots',
    points: [
      'Green numbers mark overlaps. Amber = in front, teal = behind. The depth is an occlusion weave, not a clean stack.',
      'Red markers are problems to check at 200 to 300% zoom, not proven faults.',
    ],
  },
];

function Pill({
  x,
  y,
  text,
  color,
  anchor = 'middle',
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  anchor?: 'start' | 'middle' | 'end';
}) {
  const w = text.length * (FS * 0.6) + 28;
  const h = FS + 20;
  const rx = anchor === 'middle' ? x - w / 2 : anchor === 'start' ? x : x - w;
  return (
    <g>
      <rect x={rx} y={y - h / 2} width={w} height={h} rx={9} fill="#09090b" fillOpacity={0.86} stroke={color} strokeWidth={4} />
      <text
        x={rx + w / 2}
        y={y + FS * 0.35}
        textAnchor="middle"
        fontSize={FS}
        fontWeight={700}
        fontFamily={MONO}
        fill={color}
      >
        {text}
      </text>
    </g>
  );
}

function Pin({ x, y, tx, ty, text, color }: { x: number; y: number; tx: number; ty: number; text: string; color: string }) {
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={color} strokeWidth={4} />
      <circle cx={x} cy={y} r={11} fill={color} stroke="#09090b" strokeWidth={3} />
      <Pill x={tx} y={ty} text={text} color={color} />
    </g>
  );
}

const GREEN = '#86efac';
const AMBER = '#fbbf24';
const RED = '#f87171';
const TEAL = '#2dd4bf';

function Num({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={30} fill="#09090b" fillOpacity={0.88} stroke={GREEN} strokeWidth={5} />
      <text x={x} y={y + 12} textAnchor="middle" fontSize={34} fontWeight={700} fontFamily={MONO} fill={GREEN}>
        {n}
      </text>
    </g>
  );
}

function FreqLayer() {
  const boxes: { x: number; y: number; w: number; h: number; c: string; t: string; ty: number }[] = [
    { x: 435, y: 365, w: 470, h: 375, c: AMBER, t: 'CROWN 0.43–0.56', ty: 770 },
    { x: 500, y: 900, w: 360, h: 280, c: '#38bdf8', t: 'PANEL 0.07', ty: 1215 },
    { x: 420, y: 20, w: 300, h: 280, c: '#a5b4fc', t: 'SKY 0.03', ty: 330 },
    { x: 990, y: 380, w: 340, h: 480, c: '#e4e4e7', t: 'ORCHID 0.24–0.34', ty: 905 },
    { x: 100, y: 250, w: 300, h: 270, c: '#f472b6', t: 'RIBBON 0.43', ty: 560 },
  ];
  return (
    <g>
      {boxes.map((b) => (
        <g key={b.t}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={b.c} strokeWidth={7} strokeDasharray="26 14" />
          <Pill x={b.x + b.w / 2} y={b.ty} text={b.t} color={b.c} />
        </g>
      ))}
    </g>
  );
}

function OccLayer() {
  return (
    <g>
      <rect width={VB_W} height={VB_H} fill="#09090b" fillOpacity={0.25} />
      {/* overlaps: amber dot = in front, teal dot = behind */}
      <Num x={800} y={400} n={1} />
      <Num x={910} y={560} n={2} />
      <Num x={1040} y={1150} n={3} />
      <Num x={335} y={880} n={4} />
      <Num x={400} y={1545} n={5} />
      <Num x={700} y={1610} n={6} />
      <Num x={500} y={760} n={7} />
      <Pill x={800} y={330} text="1 stopper > orchid" color={AMBER} />
      <Pill x={1010} y={640} text="2 orchid behind glass" color={TEAL} />
      <Pill x={1060} y={1230} text="3 petals > side facet" color={AMBER} />
      <Pill x={110} y={810} text="4 wall > petals" color={AMBER} anchor="start" />
      <Pill x={110} y={1620} text="5 petal > foot" color={AMBER} anchor="start" />
      <Pill x={700} y={1668} text="6 snow > foot, ribbon" color={AMBER} />
      <Pill x={110} y={700} text="7 ribbon behind neck" color={TEAL} anchor="start" />
      {/* issues */}
      <g fill="none" stroke={RED} strokeWidth={7}>
        <circle cx={530} cy={650} r={55} />
        <circle cx={480} cy={1090} r={60} />
        <circle cx={20} cy={1210} r={60} />
        <circle cx={1320} cy={1220} r={60} />
      </g>
      <Pill x={90} y={600} text="! lost edge, collar-left" color={RED} anchor="start" />
      <Pill x={700} y={1090} text="! dip tube through W" color={RED} anchor="start" />
      <Pill x={90} y={1290} text="! rose dusk patch" color={RED} anchor="start" />
      <Pill x={1330} y={1300} text="! rose dusk patch" color={RED} anchor="end" />
    </g>
  );
}

export function GuerlainConstructionPlate({ src, alt }: { src: string; alt: string }) {
  const [view, setView] = useState<ViewId>('notan');
  const inLightbox = useContext(DiagramLightboxContext);
  const prefix = (s: string) => (s.startsWith('/') ? `${BASE}${s}` : s);
  const dir = src.replace(/[^/]+$/, '');
  const imgSrc =
    view === 'notan'
      ? `${dir}guerlain-notan-3band.png`
      : view === 'freq'
        ? `${dir}guerlain-frequency-map.png`
        : src;
  const current = VIEWS.find((v) => v.id === view)!;

  const controls = (
    <button
      type="button"
      onClick={() => setView('original')}
      className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-[11px] font-medium text-fd-muted-foreground hover:text-fd-foreground"
    >
      Original
    </button>
  );

  return (
    <VisualDiagramFrame
      title="Study plate · three measured views"
      subtitle="Squint, detail map, and occlusion. Numbers are measured on the web JPG; treat them as proxies."
      defaultMobileZoom="fit"
      wideSvgMode={false}
      controls={controls}
    >
      <div className="mb-3 flex flex-wrap gap-1.5">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setView(v.id)}
            aria-pressed={view === v.id}
            className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              view === v.id
                ? 'border-fd-foreground bg-fd-foreground text-fd-background'
                : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
      <div className="flex justify-center overflow-hidden rounded-lg border border-fd-border bg-fd-muted/25">
        <div className="relative inline-block max-w-full overflow-hidden">
          <img
            src={prefix(imgSrc)}
            alt={alt}
            loading="lazy"
            className={`block h-auto w-auto max-w-full object-contain ${inLightbox ? 'max-h-[88dvh]' : 'max-h-[780px]'}`}
            style={view === 'freq' || view === 'notan' ? { aspectRatio: `${VB_W} / ${VB_H}` } : undefined}
          />
          {(view === 'freq' || view === 'occ') && (
            <svg
              viewBox={`0 0 ${VB_W} ${VB_H}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              role="img"
              aria-label="Annotation overlay for the Guerlain L'Heure Bleue packshot"
            >
              {view === 'freq' && <FreqLayer />}
              {view === 'occ' && <OccLayer />}
            </svg>
          )}
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-fd-border bg-fd-background p-3">
        <div className="mb-1 text-[12px] font-semibold text-fd-foreground">{current.title}</div>
        <ul className="list-disc space-y-0.5 pl-4 text-[11.5px] text-fd-muted-foreground">
          {current.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </VisualDiagramFrame>
  );
}
