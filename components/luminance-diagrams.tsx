'use client';

import React from 'react';
import { VisualDiagramFrame } from './visual-diagrams';

const FONT = 'ui-sans-serif, system-ui, sans-serif';
const MONO = 'ui-monospace, monospace';
const ACCENT = '#fbbf24';
const COOL = '#38bdf8';
const BG = '#0f1013';

const Shell = ({ children, label, h }: { children: React.ReactNode; label: string; h: number }) => (
  <div className="overflow-hidden rounded-lg border border-fd-border" style={{ background: BG }}>
    <svg viewBox={`0 0 660 ${h}`} className="block h-auto w-full" role="img" aria-label={label}>
      <rect width="660" height={h} fill={BG} />
      {children}
    </svg>
  </div>
);

/** Real-world luminance on a log axis next to what screens can output. */
export function LuminanceLadderDiagram() {
  const top = 30;
  const bot = 410;
  const lo = -3;
  const hi = 5;
  const y = (n: number) => bot - ((Math.log10(n) - lo) / (hi - lo)) * (bot - top);
  const real: [number, string][] = [
    [0.001, 'Ground under starlight'],
    [0.3, 'Moonlit scene (rough)'],
    [140, 'White page, office (500 lux)'],
    [950, 'Black cloth in direct sun'],
    [2900, 'White paper in shade / overcast'],
    [28600, 'White paper in direct sun'],
  ];
  const disp: [number, string][] = [
    [48, 'Cinema SDR (DCI)'],
    [80, 'sRGB reference white'],
    [100, 'Rec. 709 mastering white'],
    [203, 'HDR reference white'],
    [1000, 'HDR peak (typical grade)'],
    [10000, 'PQ ceiling (BT.2100)'],
  ];
  const ticks = [0.001, 0.01, 0.1, 1, 10, 100, 1000, 10000, 100000];
  return (
    <VisualDiagramFrame
      title="The Luminance Ladder"
      subtitle="Real surfaces (left) against what screens can output (right). Log scale, cd/m² (nits). Values are rounded."
    >
      <Shell h={450} label="Logarithmic ladder of luminance from starlight to sunlit paper on the left and display standards from 48 to 10000 nits on the right">
        <line x1="330" y1={top} x2="330" y2={bot} stroke="#3f3f46" strokeWidth="2" />
        {ticks.map((t) => (
          <g key={t}>
            <line x1="322" y1={y(t)} x2="338" y2={y(t)} stroke="#71717a" />
            <text x="342" y={y(t) - 3} fontSize="8" fill="#52525b" fontFamily={MONO}>
              {t >= 1 ? t.toLocaleString('en-US') : t}
            </text>
          </g>
        ))}
        <text x="14" y="18" fontSize="10" fontWeight="700" fill={ACCENT} fontFamily={FONT}>
          REAL WORLD
        </text>
        <text x="646" y="18" textAnchor="end" fontSize="10" fontWeight="700" fill={COOL} fontFamily={FONT}>
          SCREENS
        </text>
        {real.map(([n, l]) => (
          <g key={l}>
            <line x1={316} y1={y(n)} x2={296} y2={y(n)} stroke={ACCENT} strokeWidth="2" />
            <text x="290" y={y(n) + 3.5} textAnchor="end" fontSize="10" fill="#fafafa" fontFamily={FONT}>
              {l} · {n >= 1 ? Math.round(n).toLocaleString('en-US') : n}
            </text>
          </g>
        ))}
        {(() => {
          // dodge labels so close values (48, 80, 100) do not overlap
          const ly: number[] = [];
          disp.forEach(([n], i) => {
            let v = y(n);
            if (i > 0 && ly[i - 1] - v < 14) v = ly[i - 1] - 14;
            ly.push(v);
          });
          return disp.map(([n, l], i) => (
            <g key={l}>
              <line x1={344} y1={y(n)} x2={384} y2={y(n)} stroke={COOL} strokeWidth="2" />
              {Math.abs(ly[i] - y(n)) > 1 && <line x1={384} y1={y(n)} x2={396} y2={ly[i]} stroke="#52525b" />}
              <text x="400" y={ly[i] + 3.5} fontSize="10" fill="#fafafa" fontFamily={FONT}>
                {l} · {n.toLocaleString('en-US')}
              </text>
            </g>
          ));
        })()}
        <text x="330" y="436" textAnchor="middle" fontSize="9" fill="#a1a1aa" fontFamily={FONT}>
          A screen cannot copy sunlight. It rescales the world into a much smaller range.
        </text>
      </Shell>
    </VisualDiagramFrame>
  );
}

/** Scene light to eye, with who defines which step. */
export function DisplayPipelineDiagram() {
  const steps = [
    { t: 'SCENE', s: 'Real light', d: ['Measured in', 'cd/m² (nits)'], c: '#a1a1aa' },
    { t: 'ENCODE', s: 'Transfer function', d: ['Light to code', 'values (OETF)'], c: ACCENT },
    { t: 'FILE', s: 'Code values', d: ['0–255 or', '0–1023 numbers'], c: '#e4e4e7' },
    { t: 'DECODE', s: 'Display curve', d: ['Code to light', '(EOTF)'], c: COOL },
    { t: 'SCREEN', s: 'Emitted light', d: ['Limited by the', "display's nits"], c: '#a1a1aa' },
  ];
  const w = 118;
  return (
    <VisualDiagramFrame
      title="From Real Light to Screen Light"
      subtitle="Every standard on this page defines some of these steps"
    >
      <Shell h={290} label="Five step pipeline from scene light through encoding, file code values, decoding and the screen">
        {steps.map((s, i) => (
          <g key={s.t} transform={`translate(${14 + i * 128}, 24)`}>
            <rect width={w} height="104" rx="8" fill="#18181b" stroke={s.c} />
            <text x={w / 2} y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill={s.c} fontFamily={MONO}>
              {s.t}
            </text>
            <text x={w / 2} y="42" textAnchor="middle" fontSize="10.5" fill="#fafafa" fontFamily={FONT}>
              {s.s}
            </text>
            {s.d.map((l, j) => (
              <text key={j} x={w / 2} y={66 + j * 14} textAnchor="middle" fontSize="9.5" fill="#a1a1aa" fontFamily={FONT}>
                {l}
              </text>
            ))}
            {i < steps.length - 1 && <path d={`M${w + 2} 52 l8 0 m-4 -4 l4 4 l-4 4`} stroke="#71717a" fill="none" strokeWidth="1.5" />}
          </g>
        ))}
        <g fontFamily={FONT} fontSize="10.5">
          <rect x="14" y="152" width="632" height="52" rx="8" fill="#18181b" stroke="#3f3f46" />
          <text x="26" y="172" fill={ACCENT} fontWeight="700">Rec. 709 (BT.709):</text>
          <text x="140" y="172" fill="#fafafa">primaries, white point, luma weights, and the encode curve</text>
          <text x="26" y="192" fill={COOL} fontWeight="700">BT.1886 / BT.2100:</text>
          <text x="148" y="192" fill="#fafafa">the display curve: gamma 2.4 for SDR; PQ or HLG for HDR</text>
          <rect x="14" y="214" width="632" height="62" rx="8" fill="#18181b" stroke="#3f3f46" />
          <text x="26" y="234" fill="#fafafa" fontWeight="700">The trap:</text>
          <text x="26" y="252" fill="#a1a1aa">A code value is not a brightness. The same number gives different light on different standards.</text>
          <text x="26" y="268" fill="#a1a1aa">That is why a file must always travel with the name of its standard.</text>
        </g>
      </Shell>
    </VisualDiagramFrame>
  );
}

/** CIE xy chromaticity with Rec.709 and Rec.2020 triangles. */
export function GamutDiagram() {
  const locus: [number, number][] = [
    [0.1741, 0.005], [0.1566, 0.0177], [0.1241, 0.0578], [0.0913, 0.1327], [0.0454, 0.295], [0.0082, 0.5384],
    [0.0139, 0.7502], [0.0743, 0.8338], [0.1547, 0.8059], [0.2296, 0.7543], [0.3016, 0.6923], [0.3731, 0.6245],
    [0.4441, 0.5547], [0.5125, 0.4866], [0.5752, 0.4242], [0.627, 0.3725], [0.6915, 0.3083], [0.7347, 0.2653],
  ];
  const ox = 40;
  const oy = 330;
  const sx = 400;
  const sy = 380;
  const P = (p: [number, number]) => `${ox + p[0] * sx},${oy - p[1] * sy}`;
  const t709: [number, number][] = [[0.64, 0.33], [0.3, 0.6], [0.15, 0.06]];
  const t2020: [number, number][] = [[0.708, 0.292], [0.17, 0.797], [0.131, 0.046]];
  const d65: [number, number] = [0.3127, 0.329];
  return (
    <VisualDiagramFrame
      title="Colour Range: Rec. 709 vs Rec. 2020"
      subtitle="Chromaticity chart (CIE 1931 xy). The curved outline is every colour the eye can see; each triangle is what a standard can show."
    >
      <Shell h={360} label="CIE chromaticity chart with a small Rec. 709 triangle inside a larger Rec. 2020 triangle, both sharing the D65 white point">
        <polygon points={locus.map(P).join(' ')} fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
        <polygon points={t2020.map(P).join(' ')} fill={COOL} fillOpacity="0.12" stroke={COOL} strokeWidth="2" />
        <polygon points={t709.map(P).join(' ')} fill={ACCENT} fillOpacity="0.16" stroke={ACCENT} strokeWidth="2" />
        <circle cx={ox + d65[0] * sx} cy={oy - d65[1] * sy} r="4" fill="#fafafa" />
        <text x={ox + d65[0] * sx + 8} y={oy - d65[1] * sy + 4} fontSize="9.5" fill="#fafafa" fontFamily={MONO}>
          D65 white
        </text>
        <text x={ox + 0.76 * sx} y={oy - 0.29 * sy} fontSize="9" fill={COOL} fontFamily={MONO}>R</text>
        <text x={ox + 0.15 * sx} y={oy - 0.815 * sy} fontSize="9" fill={COOL} fontFamily={MONO}>G</text>
        <text x={ox + 0.1 * sx} y={oy - 0.03 * sy} fontSize="9" fill={COOL} fontFamily={MONO}>B</text>
        <g fontFamily={FONT}>
          <text x="470" y="60" fontSize="11" fontWeight="700" fill={ACCENT}>Rec. 709 (HD, web, sRGB primaries)</text>
          <text x="470" y="78" fontSize="10" fill="#a1a1aa">R 0.640, 0.330</text>
          <text x="470" y="92" fontSize="10" fill="#a1a1aa">G 0.300, 0.600</text>
          <text x="470" y="106" fontSize="10" fill="#a1a1aa">B 0.150, 0.060</text>
          <text x="470" y="150" fontSize="11" fontWeight="700" fill={COOL}>Rec. 2020 (UHD, HDR)</text>
          <text x="470" y="168" fontSize="10" fill="#a1a1aa">R 0.708, 0.292</text>
          <text x="470" y="182" fontSize="10" fill="#a1a1aa">G 0.170, 0.797</text>
          <text x="470" y="196" fontSize="10" fill="#a1a1aa">B 0.131, 0.046</text>
          <text x="470" y="240" fontSize="10" fill="#fafafa">Same white point (D65).</text>
          <text x="470" y="256" fontSize="10" fill="#fafafa">2020 reaches deeper blues,</text>
          <text x="470" y="270" fontSize="10" fill="#fafafa">greens and reds. Few screens</text>
          <text x="470" y="284" fontSize="10" fill="#fafafa">fill it fully today.</text>
        </g>
      </Shell>
    </VisualDiagramFrame>
  );
}

/** The same signal level produces very different light under each system. */
export function CodeToLightDiagram() {
  const groups: { label: string; rows: [string, number, string][] }[] = [
    {
      label: '50% signal (code 128 of 255)',
      rows: [['sRGB', 17, '#a1a1aa'], ['Rec. 709 / BT.1886', 19, ACCENT], ['HLG (1000-nit display)', 51, '#a78bfa'], ['PQ', 92, COOL]],
    },
    {
      label: '75% signal',
      rows: [['sRGB', 42, '#a1a1aa'], ['Rec. 709 / BT.1886', 50, ACCENT], ['HLG (1000-nit display)', 203, '#a78bfa'], ['PQ', 983, COOL]],
    },
    {
      label: '100% signal (white)',
      rows: [['sRGB', 80, '#a1a1aa'], ['Rec. 709 / BT.1886', 100, ACCENT], ['HLG (1000-nit display)', 1000, '#a78bfa'], ['PQ', 10000, COOL]],
    },
  ];
  const x0 = 170;
  const bw = 380;
  const lx = (n: number) => x0 + (Math.log10(n) / 4) * bw;
  let y = 30;
  return (
    <VisualDiagramFrame
      title="Same Number, Different Light"
      subtitle="Light output in nits (log scale) for the same signal level. Reference or typical display peaks assumed."
    >
      <Shell h={400} label="Bar chart on a log scale showing that the same signal level gives different luminance in sRGB, Rec. 709, HLG and PQ">
        {[1, 10, 100, 1000, 10000].map((t) => (
          <g key={t}>
            <line x1={lx(t)} y1="14" x2={lx(t)} y2="384" stroke="#27272a" />
            <text x={lx(t)} y="396" textAnchor="middle" fontSize="8.5" fill="#71717a" fontFamily={MONO}>
              {t.toLocaleString('en-US')}
            </text>
          </g>
        ))}
        {groups.map((g) => {
          const gy = y;
          y += 20 + g.rows.length * 22 + 14;
          return (
            <g key={g.label}>
              <text x="14" y={gy + 4} fontSize="10.5" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
                {g.label}
              </text>
              {g.rows.map(([n, v, c], i) => (
                <g key={n}>
                  <text x="14" y={gy + 26 + i * 22} fontSize="9.5" fill="#a1a1aa" fontFamily={FONT}>
                    {n}
                  </text>
                  <rect x={x0} y={gy + 15 + i * 22} width={lx(v) - x0} height="13" rx="2" fill={c} fillOpacity="0.9" />
                  <text x={lx(v) + 6} y={gy + 26 + i * 22} fontSize="9.5" fill="#fafafa" fontFamily={MONO}>
                    {v.toLocaleString('en-US')} nits
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </Shell>
    </VisualDiagramFrame>
  );
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const BANDS: [string, string][] = [
  ['< 0.5', 'rgb(24,24,60)'],
  ['0.5–2', 'rgb(37,60,140)'],
  ['2–10', 'rgb(40,140,170)'],
  ['10–30', 'rgb(90,180,90)'],
  ['30–60', 'rgb(230,200,60)'],
  ['60–90', 'rgb(240,130,50)'],
  ['> 90', 'rgb(235,60,60)'],
];

/** Real packshot shown four ways: original, Rec. 709 luma, naive average, and a false-colour nits map. */
export function PackshotLumaStrip({ name, title, alt }: { name: 'guerlain' | 'dior'; title: string; alt: string }) {
  const items: [string, string, string][] = [
    ['original', 'Original', 'The file as you see it'],
    ['luma709', 'Rec. 709 luma', 'Y′ = 0.2126 R + 0.7152 G + 0.0722 B'],
    ['naive', 'Naive average', '(R + G + B) ÷ 3, for comparison'],
    ['nits', 'Light map (nits)', 'If shown on a 100-nit SDR display'],
  ];
  return (
    <VisualDiagramFrame title={title} subtitle="Real packshot, processed from the study file. Tap Expand to see detail." defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {items.map(([k, label, sub]) => (
          <figure key={k} className="m-0">
            <img
              src={`${BASE}/images/visual/luminance/${name}-${k}.jpg`}
              alt={`${alt}: ${label}`}
              loading="lazy"
              className="block h-auto w-full rounded-md border border-fd-border"
            />
            <figcaption className="mt-1 text-[11px] leading-tight text-fd-muted-foreground">
              <span className="font-semibold text-fd-foreground">{label}</span>
              <br />
              {sub}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-fd-muted-foreground">
        <span className="font-semibold text-fd-foreground">Nits legend:</span>
        {BANDS.map(([l, c]) => (
          <span key={l} className="inline-flex items-center gap-1">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: c }} />
            {l}
          </span>
        ))}
      </div>
    </VisualDiagramFrame>
  );
}
