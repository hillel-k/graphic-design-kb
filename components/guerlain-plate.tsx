'use client';

import React, { useContext, useState } from 'react';
import { DiagramLightboxContext, VisualDiagramFrame } from './visual-diagrams';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const MONO = 'ui-monospace, monospace';

/** Image space: 1350 x 1688 px. All coordinates below are in image pixels. */
const VB_W = 1350;
const VB_H = 1688;
const FS = 33; // label font size in image px
const SW = 7; // base stroke width

type LayerId = 'armature' | 'depth' | 'tone' | 'colour' | 'forces' | 'gaze' | 'type';

const LAYERS: {
  id: LayerId;
  label: string;
  color: string;
  title: string;
  points: string[];
}[] = [
  {
    id: 'armature',
    label: 'Armature',
    color: '#38bdf8',
    title: 'Structural skeleton',
    points: [
      'The flacon sits almost exactly on the central vertical axis (x ≈ 675).',
      'The frame midline (y 844) runs through the flacon shoulders.',
      'Two diagonals, ribbon and orchid, cross near the neck: the knot of a bow.',
      'The snow plane is a flat horizon that carries the dark foot.',
    ],
  },
  {
    id: 'depth',
    label: 'Depth L1–L4',
    color: '#a78bfa',
    title: 'Four-layer depth stack',
    points: [
      'L1: snow and a foreground petal that breaches toward the camera.',
      'L2: the flacon, the hero plane.',
      'L3: orchids and ribbons, overlapping behind and beside the hero.',
      'L4: the twilight sky and stars.',
    ],
  },
  {
    id: 'tone',
    label: 'Tone zones',
    color: '#86efac',
    title: 'Tonal pins (measured luma, Zone = ⌊L / 10⌋)',
    points: [
      'Dark masses: sky top, top-left ribbon, flacon foot (Zones I–II).',
      'Light masses: snow, stopper glints, WITH LOVE (Zones VIII).',
      'The flacon gradient runs from about 81% at the shoulders to 11% at the foot.',
    ],
  },
  {
    id: 'colour',
    label: 'Colour',
    color: '#fbbf24',
    title: 'Temperature and gradients',
    points: [
      'Warm accents (gold, stopper glow, horizon peach) are about 3% of the pixels.',
      'Cool blue is about 79% of the pixels.',
      'The sky gets lighter downward; the flacon gets darker downward: a counter-gradient.',
    ],
  },
  {
    id: 'forces',
    label: 'Forces',
    color: '#fb923c',
    title: 'Visual weight and balance',
    points: [
      'The right orchid is balanced by the left petals plus the dark ribbon.',
      'Measured: edge energy left 0.281 vs right 0.279; luma 40.9% vs 42.8%.',
      'The dark foot anchors the object; the bright stopper lifts it.',
    ],
  },
  {
    id: 'gaze',
    label: 'Gaze path',
    color: '#f472b6',
    title: 'Expected reading order',
    points: [
      '1 gold name, 2 collar, 3 stopper, 4 ribbon text, 5 orchid centre (competing stop), 6 WITH LOVE, then rest on snow.',
      'Stop 5 is the main leak: it pulls the eye away from the hero.',
    ],
  },
  {
    id: 'type',
    label: 'Type & edges',
    color: '#f4f4f5',
    title: 'Type roles, edge grades, tangent risks',
    points: [
      'L’HEURE BLEUE: strong anchorage, about +49 luma points above its ground.',
      'WITH LOVE: weak, about +20 luma points on a frosted ground.',
      'Ribbon wordmark: relay as texture, cropped on purpose.',
      'Red markers flag tangents and crops to check.',
    ],
  },
];

const BOTTLE =
  '300,870 330,830 420,790 530,775 525,690 525,615 470,580 435,545 520,470 600,380 640,365 700,375 800,440 905,520 880,585 815,615 815,690 810,775 920,790 1000,830 1010,900 960,1000 1020,1580 430,1590 345,1000 300,930';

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

function ArmatureLayer() {
  const c = '#38bdf8';
  return (
    <g>
      <g fill="none" stroke={c} strokeWidth={SW} strokeDasharray="30 20" opacity={0.95}>
        <line x1={675} y1={330} x2={675} y2={1600} />
        <line x1={0} y1={844} x2={1350} y2={844} />
        <line x1={150} y1={40} x2={1320} y2={1330} />
        <line x1={1250} y1={150} x2={120} y2={1560} />
        <line x1={0} y1={1590} x2={1350} y2={1590} />
        <polygon points="435,560 650,365 905,540" strokeDasharray="14 12" />
      </g>
      <circle cx={780} cy={736} r={34} fill="none" stroke="#fbbf24" strokeWidth={SW} />
      <Pill x={675} y={300} text="CENTRE AXIS x≈675" color={c} />
      <Pill x={170} y={810} text="MIDLINE y=844" color={c} anchor="start" />
      <Pill x={1000} y={1180} text="RIBBON DIAGONAL" color={c} />
      <Pill x={300} y={1530} text="ORCHID DIAGONAL" color={c} anchor="start" />
      <Pill x={1000} y={1568} text="SNOW HORIZON y≈1590" color={c} />
      <Pill x={1000} y={700} text="BOW KNOT AT NECK" color="#fbbf24" />
      <line x1={810} y1={715} x2={900} y2={700} stroke="#fbbf24" strokeWidth={4} />
      <Pill x={880} y={440} text="STOPPER PEAK" color={c} anchor="start" />
    </g>
  );
}

function DepthLayer() {
  const l1 = '#fbbf24';
  const l2 = '#f4f4f5';
  const l3 = '#2dd4bf';
  const l4 = '#a78bfa';
  return (
    <g>
      <rect width={VB_W} height={VB_H} fill={l4} fillOpacity={0.22} />
      <g fill={l3} fillOpacity={0.3} stroke={l3} strokeWidth={5}>
        <polygon points="730,200 850,170 1000,150 1090,100 1300,120 1350,400 1350,800 1300,1000 1300,1300 1100,1480 960,1470 890,1200 920,950 980,850 870,700 830,550 740,330" />
        <polygon points="0,840 200,880 330,990 340,1250 330,1400 0,1480" />
        <polygon points="0,0 310,0 400,230 360,430 250,560 300,690 520,780 510,880 300,780 200,600 230,430 150,250 0,150" />
        <polygon points="1020,1560 1100,1420 1200,1330 1350,1310 1350,1440 1200,1500 1090,1590" />
      </g>
      <polygon points={BOTTLE} fill={l2} fillOpacity={0.22} stroke={l2} strokeWidth={6} />
      <g fill={l1} fillOpacity={0.32} stroke={l1} strokeWidth={5}>
        <rect x={0} y={1590} width={1350} height={98} />
        <polygon points="60,1560 120,1440 300,1400 440,1470 420,1560 300,1640 150,1650 70,1620" />
      </g>
      <Pill x={110} y={1668} text="L1 FOREGROUND" color={l1} anchor="start" />
      <Pill x={675} y={1000} text="L2 HERO" color={l2} />
      <Pill x={1100} y={600} text="L3 ORCHID" color={l3} />
      <Pill x={110} y={1000} text="L3 PETAL" color={l3} anchor="start" />
      <Pill x={80} y={90} text="L3 RIBBON" color={l3} anchor="start" />
      <Pill x={700} y={150} text="L4 SKY + STARS" color={l4} />
    </g>
  );
}

function ToneLayer() {
  const c = '#86efac';
  return (
    <g>
      <Pin x={800} y={40} tx={1010} ty={46} text="Z I · SKY 11%" color={c} />
      <Pin x={120} y={170} tx={400} ty={110} text="Z I · RIBBON 19%" color={c} />
      <Pin x={640} y={400} tx={420} ty={300} text="Z VIII · STOPPER 84%" color={c} />
      <Pin x={620} y={650} tx={380} ty={560} text="Z VII · GOLD COLLAR 76%" color={c} />
      <Pin x={660} y={715} tx={1020} ty={770} text="Z II · BLUE BAND 25%" color={c} />
      <Pin x={600} y={1030} tx={1090} ty={1010} text="Z VIII · WITH LOVE 84%" color={c} />
      <Pin x={640} y={1120} tx={1090} ty={1100} text="Z VII · BODY 71%" color={c} />
      <Pin x={600} y={1260} tx={1100} ty={1190} text="Z V · BODY 53%" color={c} />
      <Pin x={700} y={1520} tx={1090} ty={1530} text="Z I · FOOT 11%" color={c} />
      <Pin x={700} y={1650} tx={1000} ty={1650} text="Z VIII · SNOW 87%" color={c} />
      <Pin x={1150} y={300} tx={1130} ty={190} text="Z III · PETAL 30%" color={c} />
      <Pin x={150} y={1000} tx={220} ty={1100} text="Z V · PETAL 50%" color={c} />
      <Pin x={10} y={1210} tx={300} ty={1290} text="Z VI · HORIZON 65%" color={c} />
    </g>
  );
}

function ColourLayer() {
  const c = '#fbbf24';
  const arrow = '#e4e4e7';
  return (
    <g>
      <g fill={c} fillOpacity={0.18} stroke={c} strokeWidth={6} strokeDasharray="22 14">
        <rect x={520} y={585} width={300} height={115} rx={20} />
        <rect x={400} y={1195} width={410} height={255} rx={20} />
        <ellipse cx={715} cy={535} rx={95} ry={65} />
        <rect x={0} y={1150} width={70} height={130} rx={14} />
        <rect x={1275} y={1110} width={75} height={200} rx={14} />
        <rect x={220} y={190} width={190} height={310} rx={20} />
        <rect x={1285} y={1290} width={65} height={90} rx={14} />
      </g>
      <Pill x={675} y={560} text="WARM GOLD + GLOW" color={c} />
      <Pill x={30} y={1500} text="WARM ≈3% OF PIXELS" color={c} anchor="start" />
      <Pill x={30} y={1560} text="COOL ≈79% OF PIXELS" color="#38bdf8" anchor="start" />
      <g stroke={arrow} strokeWidth={8} fill="none">
        <line x1={1240} y1={40} x2={1240} y2={1090} markerEnd="url(#gp-arrow)" />
        <line x1={1040} y1={880} x2={1040} y2={1540} markerEnd="url(#gp-arrow)" />
      </g>
      <Pill x={1240} y={1130} text="SKY: 11% → 65%" color={arrow} anchor="end" />
      <Pill x={1040} y={1590} text="BOTTLE: 81% → 11%" color={arrow} anchor="end" />
      <Pill x={170} y={1190} text="PEACH DUSK BAND" color={c} anchor="start" />
    </g>
  );
}

function ForcesLayer() {
  const c = '#fb923c';
  return (
    <g>
      <g fill={c} fillOpacity={0.16} stroke={c} strokeWidth={6}>
        <circle cx={1130} cy={800} r={330} />
        <circle cx={170} cy={1230} r={200} />
        <circle cx={200} cy={330} r={220} />
        <circle cx={675} cy={1090} r={320} strokeDasharray="22 14" />
      </g>
      <Pill x={1130} y={800} text="HEAVY: ORCHID" color={c} />
      <Pill x={170} y={1230} text="LEFT PETALS" color={c} />
      <Pill x={200} y={330} text="DARK RIBBON" color={c} />
      <Pill x={675} y={1090} text="HERO MASS" color={c} />
      <g stroke={c} strokeWidth={8} fill="none">
        <line x1={160} y1={170} x2={560} y2={170} markerEnd="url(#gp-arrow-o)" />
        <line x1={1190} y1={170} x2={790} y2={170} markerEnd="url(#gp-arrow-o)" />
      </g>
      <Pill x={675} y={215} text="EDGE L 0.281 | R 0.279" color={c} />
      <Pill x={675} y={1635} text="DARK FOOT = ANCHOR" color={c} />
    </g>
  );
}

function GazeLayer() {
  const c = '#f472b6';
  const stops = [
    { n: '1', x: 610, y: 1300 },
    { n: '2', x: 640, y: 650 },
    { n: '3', x: 690, y: 510 },
    { n: '4', x: 320, y: 330 },
    { n: '5', x: 1130, y: 1060 },
    { n: '6', x: 800, y: 1030 },
    { n: '7', x: 700, y: 1630 },
  ];
  return (
    <g>
      <path
        d="M610,1300 C600,1100 650,800 640,650 C650,600 690,560 690,510 C600,420 450,380 320,330 C600,120 1250,300 1130,1060 C1000,1000 900,1030 800,1030 C640,1300 780,1500 700,1630"
        fill="none"
        stroke={c}
        strokeWidth={9}
        markerEnd="url(#gp-arrow-p)"
      />
      {stops.map((s) => (
        <g key={s.n}>
          <circle cx={s.x} cy={s.y} r={30} fill={c} stroke="#09090b" strokeWidth={5} />
          <text x={s.x} y={s.y + 12} textAnchor="middle" fontSize={34} fontWeight={800} fontFamily={MONO} fill="#09090b">
            {s.n}
          </text>
        </g>
      ))}
      <Pill x={900} y={1300} text="1 GOLD NAME (FIRST)" color={c} anchor="start" />
      <Pill x={500} y={650} text="2 COLLAR" color={c} anchor="end" />
      <Pill x={800} y={400} text="3 STOPPER GLOW" color={c} anchor="start" />
      <Pill x={30} y={470} text="4 RIBBON TEXT" color={c} anchor="start" />
      <Pill x={1340} y={960} text="5 COMPETING STOP" color={c} anchor="end" />
      <Pill x={470} y={960} text="6 WITH LOVE (LAST)" color={c} anchor="start" />
    </g>
  );
}

function TypeLayer() {
  const w = '#f4f4f5';
  const r = '#f87171';
  return (
    <g>
      <g fill="none" stroke={w} strokeWidth={6}>
        <rect x={405} y={1195} width={405} height={250} rx={12} />
        <rect x={462} y={992} width={298} height={68} rx={10} strokeDasharray="14 10" />
        <rect x={525} y={628} width={292} height={66} rx={10} />
        <rect x={225} y={190} width={185} height={300} rx={12} strokeDasharray="14 10" />
        <rect x={1290} y={1295} width={60} height={85} rx={10} strokeDasharray="14 10" />
      </g>
      <Pill x={607} y={1160} text="ANCHORAGE +49" color={w} />
      <Pill x={610} y={955} text="EDITION +20 (LOW)" color={w} />
      <Pill x={500} y={600} text="BRAND ANCHOR" color={w} anchor="end" />
      <Pill x={330} y={140} text="RIBBON WORDMARK = RELAY" color={w} />
      <Pill x={1260} y={1470} text="CROPPED 'N'" color={w} anchor="end" />
      <g fill={r} stroke="#09090b" strokeWidth={3}>
        <circle cx={880} cy={560} r={20} />
        <circle cx={530} cy={790} r={20} />
        <circle cx={6} cy={880} r={20} />
        <circle cx={1344} cy={1330} r={20} />
        <circle cx={1344} cy={600} r={20} />
      </g>
      <Pill x={1070} y={470} text="T1 PETAL ≈ STOPPER" color={r} />
      <Pill x={175} y={800} text="T2 RIBBON AT COLLAR" color={r} anchor="start" />
      <Pill x={30} y={920} text="T3 PETAL AT EDGE" color={r} anchor="start" />
      <Pill x={1330} y={1540} text="T4 RIBBON CROP" color={r} anchor="end" />
      <Pill x={1330} y={650} text="T5 PETAL CROP" color={r} anchor="end" />
      <Pin x={905} y={520} tx={1060} ty={370} text="BORD FRANC · STOPPER" color="#e4e4e7" />
      <Pin x={1050} y={300} tx={1090} ty={220} text="BORD TENU · PETAL" color="#e4e4e7" />
      <Pin x={500} y={1100} tx={270} ty={1075} text="BORD DOUX · FROST BODY" color="#e4e4e7" />
    </g>
  );
}

export function GuerlainConstructionPlate({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [active, setActive] = useState<Set<LayerId>>(new Set(['armature']));
  const [notan, setNotan] = useState(false);
  const inLightbox = useContext(DiagramLightboxContext);

  const toggle = (id: LayerId) => {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const prefixed = src.startsWith('/') ? `${BASE}${src}` : src;
  const shown = LAYERS.filter((l) => active.has(l.id));

  const controls = (
    <>
      <button
        type="button"
        onClick={() => {
          setActive(new Set());
          setNotan(false);
        }}
        className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-[11px] font-medium text-fd-muted-foreground hover:text-fd-foreground"
      >
        Original
      </button>
      <button
        type="button"
        onClick={() => setActive(new Set(LAYERS.map((l) => l.id)))}
        className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-[11px] font-medium text-fd-muted-foreground hover:text-fd-foreground"
      >
        All layers
      </button>
    </>
  );

  return (
    <VisualDiagramFrame
      title="Construction Plate · Layered Deconstruction"
      subtitle="Switch layers on and off to see how the image is built. All numbers are measured from this file."
      defaultMobileZoom="fit"
      wideSvgMode={false}
      controls={controls}
    >
      <div className="mb-3 flex flex-wrap gap-1.5">
        {LAYERS.map((l) => {
          const on = active.has(l.id);
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => toggle(l.id)}
              aria-pressed={on}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                on
                  ? 'border-fd-foreground bg-fd-foreground text-fd-background'
                  : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: l.color }} />
              {l.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setNotan((v) => !v)}
          aria-pressed={notan}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            notan
              ? 'border-fd-foreground bg-fd-foreground text-fd-background'
              : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          Squint / Notan
        </button>
      </div>

      <p className="mb-2 text-[11px] text-fd-muted-foreground">
        Tip: switch on two or three layers at a time, and use Expand for the full-screen view. All layers together is deliberately dense.
      </p>
      <div className="flex justify-center overflow-hidden rounded-lg border border-fd-border bg-fd-muted/25">
        <div className="relative inline-block max-w-full overflow-hidden">
          <img
            src={prefixed}
            alt={alt}
            loading="lazy"
            className={`block h-auto w-auto max-w-full object-contain transition-all duration-300 ${
              inLightbox ? 'max-h-[88dvh]' : 'max-h-[780px]'
            }`}
            style={notan ? { filter: 'blur(14px) grayscale(100%) contrast(165%)' } : undefined}
          />
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            role="img"
            aria-label="Layered construction overlay for the Guerlain L'Heure Bleue packshot"
          >
            <defs>
              <marker id="gp-arrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#e4e4e7" />
              </marker>
              <marker id="gp-arrow-o" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#fb923c" />
              </marker>
              <marker id="gp-arrow-p" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#f472b6" />
              </marker>
            </defs>
            {active.size > 0 && !notan && <rect width={VB_W} height={VB_H} fill="#09090b" fillOpacity={0.2} />}
            {!notan && active.has('depth') && <DepthLayer />}
            {!notan && active.has('colour') && <ColourLayer />}
            {!notan && active.has('forces') && <ForcesLayer />}
            {!notan && active.has('armature') && <ArmatureLayer />}
            {!notan && active.has('type') && <TypeLayer />}
            {!notan && active.has('tone') && <ToneLayer />}
            {!notan && active.has('gaze') && <GazeLayer />}
          </svg>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {shown.length === 0 && (
          <p className="text-[12px] text-fd-muted-foreground sm:col-span-2">
            Original image. Switch a layer on to see one part of the construction.
          </p>
        )}
        {shown.map((l) => (
          <div key={l.id} className="rounded-lg border border-fd-border bg-fd-background p-3">
            <div className="mb-1 flex items-center gap-2 text-[12px] font-semibold text-fd-foreground">
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: l.color }} />
              {l.title}
            </div>
            <ul className="list-disc space-y-0.5 pl-4 text-[11.5px] text-fd-muted-foreground">
              {l.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </VisualDiagramFrame>
  );
}
