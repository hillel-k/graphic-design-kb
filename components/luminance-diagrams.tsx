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
  const lo = -4;
  const hi = 5;
  const y = (n: number) => bot - ((Math.log10(n) - lo) / (hi - lo)) * (bot - top);
  const real: [number, string][] = [
    [0.0001, 'Ground under starlight'],
    [0.02, 'Ground under full moon'],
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
  const ticks = [0.0001, 0.001, 0.01, 0.1, 1, 10, 100, 1000, 10000, 100000];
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
  const sy = 400;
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
    ['luma709', 'Rec. 709 luma', 'The black-and-white version'],
    ['nits', 'Light map (nits)', 'If shown on a 100-nit SDR display'],
    ['coloronly', 'Colour-only edges', 'Magenta: edges that exist only in colour, not in light'],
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


const HIST: Record<string, number[]> = {"guerlain": [0.501, 0.435, 0.368, 0.345, 0.321, 0.319, 0.772, 1.0, 0.824, 0.809, 0.697, 0.625, 0.634, 0.664, 0.674, 0.596, 0.516, 0.459, 0.444, 0.423, 0.401, 0.377, 0.372, 0.361, 0.366, 0.371, 0.33, 0.339, 0.35, 0.362, 0.384, 0.383, 0.371, 0.364, 0.385, 0.377, 0.372, 0.391, 0.403, 0.387, 0.351, 0.365, 0.365, 0.364, 0.348, 0.345, 0.32, 0.308, 0.338, 0.382, 0.39, 0.36, 0.334, 0.361, 0.392, 0.385, 0.304, 0.206, 0.146, 0.135, 0.139, 0.137, 0.11, 0.063], "dior": [0.004, 0.01, 0.012, 0.01, 0.009, 0.007, 0.008, 0.008, 0.007, 0.008, 0.01, 0.01, 0.009, 0.01, 0.013, 0.016, 0.018, 0.021, 0.021, 0.023, 0.026, 0.031, 0.035, 0.043, 0.054, 0.078, 0.138, 0.174, 0.204, 0.251, 0.314, 0.303, 0.296, 0.317, 0.302, 0.288, 0.231, 0.234, 0.247, 0.247, 0.244, 0.249, 0.241, 0.236, 0.274, 0.26, 0.284, 0.274, 0.289, 0.333, 0.3, 0.373, 0.488, 0.652, 0.838, 0.956, 1.0, 0.842, 0.784, 0.913, 0.961, 0.69, 0.619, 0.046]};

/** Luma histograms of the two real packshots with the 16 and 235 video-range lines. */
export function LumaHistogramDiagram() {
  const panels: [keyof typeof HIST, string, string][] = [
    ['guerlain', 'Guerlain L\'Heure Bleue', '6.4% below 16 · 2.4% above 235'],
    ['dior', 'Dior Addict', '0.2% below 16 · 21.3% above 235'],
  ];
  return (
    <VisualDiagramFrame title="Where the Pixels Sit: Luma Histograms" subtitle="Real packshots. Left = black, right = white. Dashed lines mark video legal range (16 and 235 of 255).">
      <Shell h={190} label="Two luma histograms: the Guerlain image is dark with most pixels in the low and middle range; the Dior image is high key with many pixels at the bright end">
        {panels.map(([k, title, note], i) => {
          const ox = 18 + i * 326;
          const w = 300;
          const h = 110;
          const bars = HIST[k];
          return (
            <g key={k} transform={`translate(${ox}, 30)`}>
              <text x="0" y="-12" fontSize="11" fontWeight="700" fill="#fafafa" fontFamily={FONT}>{title}</text>
              <rect width={w} height={h} fill="#18181b" stroke="#3f3f46" />
              {bars.map((v, j) => (
                <rect key={j} x={(j / 64) * w} y={h - v * h} width={w / 64 - 0.5} height={v * h} fill={COOL} />
              ))}
              {[16, 235].map((c) => (
                <line key={c} x1={(c / 255) * w} y1="0" x2={(c / 255) * w} y2={h} stroke={ACCENT} strokeDasharray="4 3" />
              ))}
              <text x={(16 / 255) * w + 3} y="10" fontSize="8.5" fill={ACCENT} fontFamily={MONO}>16</text>
              <text x={(235 / 255) * w - 22} y="10" fontSize="8.5" fill={ACCENT} fontFamily={MONO}>235</text>
              <text x="0" y={h + 14} fontSize="9" fill="#a1a1aa" fontFamily={FONT}>{note}</text>
            </g>
          );
        })}
      </Shell>
    </VisualDiagramFrame>
  );
}

/** Generic strip of real processed images with captions. */
export function RealImageRow({ title, items, cols = 3 }: { title: string; items: { src: string; label: string; sub?: string }[]; cols?: 2 | 3 | 4 }) {
  const grid = cols === 2 ? 'sm:grid-cols-2' : cols === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3';
  return (
    <VisualDiagramFrame title={title} subtitle="Real packshots, processed from the study files" defaultMobileZoom="fit" wideSvgMode={false}>
      <div className={`grid grid-cols-2 gap-2 ${grid}`}>
        {items.map((it) => (
          <figure key={it.src} className="m-0">
            <img src={`${BASE}/images/visual/luminance/${it.src}`} alt={it.label} loading="lazy" className="block h-auto w-full rounded-md border border-fd-border" />
            <figcaption className="mt-1 text-[11px] leading-tight text-fd-muted-foreground">
              <span className="font-semibold text-fd-foreground">{it.label}</span>
              {it.sub && (<><br />{it.sub}</>)}
            </figcaption>
          </figure>
        ))}
      </div>
    </VisualDiagramFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Interactive: spot meter on real packshots                          */
/* ------------------------------------------------------------------ */

const PHOTOS = {
  guerlain: { label: 'Guerlain', src: '/images/visual/cases/guerlain-lheure-bleue-with-love.jpg' },
  dior: { label: 'Dior Addict', src: '/images/visual/cases/dior-addict-hero.jpg' },
} as const;

type Probe = { x: number; y: number; rgb: [number, number, number] };

const lin = (c: number) => Math.pow(c / 255, 2.4);
const srgbLin = (c: number) => {
  const v = c / 255;
  return v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92;
};
function readout(rgb: [number, number, number]) {
  const [r, g, b] = rgb;
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const nits709 = 100 * (0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b));
  const nitsS = 80 * (0.2126 * srgbLin(r) + 0.7152 * srgbLin(g) + 0.0722 * srgbLin(b));
  const Y = nitsS / 80;
  const L = Y > 216 / 24389 ? 116 * Math.cbrt(Y) - 16 : (24389 / 27) * Y;
  const zone = Math.min(10, Math.floor(L / 10));
  return { luma, nits709, nitsS, L, zone };
}
const ZONES = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const fmt = (n: number) => (n >= 100 ? Math.round(n).toString() : n >= 10 ? n.toFixed(0) : n.toFixed(1));

/** Tap two points on a real packshot and compare their light. */
export function SpotMeter() {
  const [which, setWhich] = React.useState<keyof typeof PHOTOS>('guerlain');
  const [probes, setProbes] = React.useState<Probe[]>([]);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const imgRef = React.useRef<HTMLImageElement | null>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    setReady(false);
    setProbes([]);
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas');
      c.width = im.naturalWidth;
      c.height = im.naturalHeight;
      c.getContext('2d', { willReadFrequently: true })!.drawImage(im, 0, 0);
      canvasRef.current = c;
      setReady(true);
    };
    im.src = `${BASE}${PHOTOS[which].src}`;
  }, [which]);

  const pick = (e: React.PointerEvent<HTMLDivElement>) => {
    const c = canvasRef.current;
    const el = imgRef.current;
    if (!c || !el) return;
    const r = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(c.width - 1, Math.round(((e.clientX - r.left) / r.width) * c.width)));
    const py = Math.max(0, Math.min(c.height - 1, Math.round(((e.clientY - r.top) / r.height) * c.height)));
    const rad = 4;
    const x0 = Math.max(0, px - rad);
    const y0 = Math.max(0, py - rad);
    const w = Math.min(c.width - x0, rad * 2 + 1);
    const h = Math.min(c.height - y0, rad * 2 + 1);
    const d = c.getContext('2d')!.getImageData(x0, y0, w, h).data;
    let rr = 0, gg = 0, bb = 0;
    const n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { rr += d[i]; gg += d[i + 1]; bb += d[i + 2]; }
    const p: Probe = { x: px / c.width, y: py / c.height, rgb: [Math.round(rr / n), Math.round(gg / n), Math.round(bb / n)] };
    setProbes((prev) => (prev.length >= 2 ? [p] : [...prev, p]));
  };

  const [A, B] = probes;
  const ra = A && readout(A.rgb);
  const rb = B && readout(B.rgb);
  const ratio = ra && rb ? Math.max(ra.nits709, rb.nits709) / Math.max(0.05, Math.min(ra.nits709, rb.nits709)) : null;

  const Card = ({ p, r, tag, color }: { p: Probe; r: ReturnType<typeof readout>; tag: string; color: string }) => (
    <div className="rounded-lg border border-fd-border bg-fd-background p-2.5 text-[12px]">
      <div className="mb-1 flex items-center gap-2 font-semibold text-fd-foreground">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-black" style={{ background: color }}>{tag}</span>
        <span className="inline-block h-4 w-8 rounded border border-fd-border" style={{ background: `rgb(${p.rgb.join(',')})` }} />
        <span className="font-mono text-[11px] font-normal text-fd-muted-foreground">RGB {p.rgb.join(', ')}</span>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-fd-muted-foreground">
        <span>Luma Y′</span><span className="text-right font-mono text-fd-foreground">{Math.round(r.luma)} / 255</span>
        <span>Lightness L*</span><span className="text-right font-mono text-fd-foreground">{Math.round(r.L)} / 100</span>
        <span>Zone</span><span className="text-right font-mono text-fd-foreground">{ZONES[r.zone]}</span>
        <span>Light, Rec. 709 (100-nit)</span><span className="text-right font-mono text-fd-foreground">{fmt(r.nits709)} nits</span>
        <span>Light, sRGB (80-nit)</span><span className="text-right font-mono text-fd-foreground">{fmt(r.nitsS)} nits</span>
      </div>
    </div>
  );

  return (
    <VisualDiagramFrame title="Spot Meter: Read the Light in a Real Packshot" subtitle="Tap or click two spots. You get the code values, the lightness, the Zone, and the light a screen would emit." defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="mb-2 flex gap-1.5">
        {(Object.keys(PHOTOS) as (keyof typeof PHOTOS)[]).map((k) => (
          <button key={k} type="button" onClick={() => setWhich(k)} aria-pressed={which === k}
            className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${which === k ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background text-fd-muted-foreground'}`}>
            {PHOTOS[k].label}
          </button>
        ))}
        <button type="button" onClick={() => setProbes([])} className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-[11px] font-medium text-fd-muted-foreground">Clear</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
        <div className="relative mx-auto w-full max-w-[260px] cursor-crosshair touch-none select-none overflow-hidden rounded-lg border border-fd-border" onPointerDown={pick}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={imgRef} src={`${BASE}${PHOTOS[which].src}`} alt={`${PHOTOS[which].label} packshot to probe`} className="block h-auto w-full" draggable={false} />
          {[A, B].map((p, i) => p && (
            <span key={i} className="pointer-events-none absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-black text-[11px] font-bold text-black" style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, background: i === 0 ? ACCENT : COOL }}>{i === 0 ? 'A' : 'B'}</span>
          ))}
        </div>
        <div className="space-y-2">
          {!ready && <p className="text-[12px] text-fd-muted-foreground">Loading image…</p>}
          {ready && !A && <p className="text-[12px] text-fd-muted-foreground">Tap the image. Try the brightest highlight, then the darkest shadow. Then try the same subject under two lights, such as snow and sky.</p>}
          {A && ra && <Card p={A} r={ra} tag="A" color={ACCENT} />}
          {B && rb && <Card p={B} r={rb} tag="B" color={COOL} />}
          {ratio && ra && rb && (
            <div className="rounded-lg border border-fd-border bg-fd-muted/40 p-2.5 text-[12px] text-fd-foreground">
              The brighter spot gives about <b>{ratio >= 10 ? Math.round(ratio) : ratio.toFixed(1)}×</b> more light than the other. In lightness (L*) they differ by <b>{Math.round(Math.abs(ra.L - rb.L))}</b> points: {Math.abs(ra.L - rb.L) < 10 ? 'they will merge when squinted.' : Math.abs(ra.L - rb.L) < 25 ? 'a readable but modest edge.' : 'a strong, clear edge.'}
            </div>
          )}
        </div>
      </div>
    </VisualDiagramFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Interactive: luminance = light x reflectance, and exposure          */
/* ------------------------------------------------------------------ */

const SCENES: { label: string; white: number; black: number }[] = [
  { label: 'Office vs sunny window', white: 500, black: 100000 },
  { label: 'Both in the same sun', white: 100000, black: 100000 },
  { label: 'Both in the same office', white: 500, black: 500 },
  { label: 'Overcast vs candle', white: 10000, black: 20 },
];

/** A white card and a black card, each under its own light. See real nits, then what a screen can show. */
export function LightTimesReflectance() {
  const [white, setWhite] = React.useState(500);
  const [black, setBlack] = React.useState(100000);
  const [meter, setMeter] = React.useState<'white' | 'black'>('white');
  const RW = 0.9;
  const RB = 0.03;
  const nW = (white * RW) / Math.PI;
  const nB = (black * RB) / Math.PI;
  // exposure: the metered card lands at its natural reflectance on a 100-nit screen
  const ref = meter === 'white' ? nW / RW : nB / RB;
  const code = (n: number) => Math.round(255 * Math.pow(Math.min(1, n / ref), 1 / 2.4));
  const cw = code(nW);
  const cb = code(nB);
  const slider = (v: number, set: (n: number) => void, label: string) => (
    <label className="block text-[11px] text-fd-muted-foreground">
      {label}: <span className="font-mono text-fd-foreground">{Math.round(v).toLocaleString('en-US')} lux</span>
      <input type="range" min={1} max={5} step={0.01} value={Math.log10(v)} onChange={(e) => set(Math.pow(10, parseFloat(e.target.value)))} className="mt-1 block w-full" />
    </label>
  );
  const swatch = (c: number, n: number, name: string) => (
    <div className="flex-1 text-center">
      <div className="mx-auto h-16 w-full max-w-[120px] rounded-md border border-fd-border" style={{ background: `rgb(${c},${c},${c})` }} />
      <div className="mt-1 text-[11px] font-semibold text-fd-foreground">{name}</div>
      <div className="font-mono text-[10.5px] text-fd-muted-foreground">real: {fmt(n)} nits</div>
      <div className="font-mono text-[10.5px] text-fd-muted-foreground">on screen: code {c}</div>
    </div>
  );
  return (
    <VisualDiagramFrame title="Light × Reflectance, Then Exposure" subtitle="A white card (90%) and a black card (3%), each in its own light. Move the lights, then choose what the camera exposes for." defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {SCENES.map((s) => (
          <button key={s.label} type="button" onClick={() => { setWhite(s.white); setBlack(s.black); }} className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-[11px] font-medium text-fd-muted-foreground hover:text-fd-foreground">{s.label}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          {slider(white, setWhite, 'Light on the WHITE card')}
          {slider(black, setBlack, 'Light on the BLACK card')}
          <div className="flex items-center gap-2 text-[11px] text-fd-muted-foreground">
            Camera exposes for:
            {(['white', 'black'] as const).map((m) => (
              <button key={m} type="button" onClick={() => setMeter(m)} aria-pressed={meter === m} className={`rounded-md border px-2 py-0.5 font-medium ${meter === m ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`}>the {m} card</button>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          {swatch(cw, nW, 'White card')}
          {swatch(cb, nB, 'Black card')}
        </div>
      </div>
      <p className="mt-3 rounded-lg border border-fd-border bg-fd-muted/40 p-2.5 text-[12px] text-fd-foreground">
        {nB > nW
          ? <>The <b>black card sends {(nB / nW).toFixed(1)}× more light</b> to the eye than the white card. Luminance is light × reflectance, not "how white the paint is".</>
          : <>The white card sends <b>{(nW / nB).toFixed(1)}×</b> more light than the black card.</>}{' '}
        {nB > nW && cb >= cw ? 'On screen the black card looks as white as the white one: the screen cannot show that much light, so it clips.' : Math.min(cw, cb) < 8 ? 'On screen one of them is crushed to near black.' : cw === cb ? 'On this screen they look the same.' : 'Both still show on screen, as two different greys.'}
      </p>
    </VisualDiagramFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Where naive grey and Rec. 709 luma really disagree                  */
/* ------------------------------------------------------------------ */

const CHIPS: { name: string; rgb: [number, number, number] }[] = [
  { name: 'Pure green', rgb: [0, 255, 0] },
  { name: 'Pure red', rgb: [255, 0, 0] },
  { name: 'Pure blue', rgb: [0, 0, 255] },
  { name: 'Yellow', rgb: [255, 255, 0] },
  { name: 'Guerlain ultramarine band', rgb: [64, 78, 146] },
  { name: 'Dior pink backdrop', rgb: [225, 177, 193] },
];

export function SaturatedChips() {
  return (
    <VisualDiagramFrame title="Why Weights Matter: Grey of a Colour" subtitle="Each colour, then its Rec. 709 luma grey, then a simple average grey. Pure colours are where they disagree." defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {CHIPS.map((c) => {
          const [r, g, b] = c.rgb;
          const l = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
          const n = Math.round((r + g + b) / 3);
          return (
            <div key={c.name} className="text-center text-[10.5px] leading-tight text-fd-muted-foreground">
              <div className="overflow-hidden rounded-md border border-fd-border">
                <div className="h-10" style={{ background: `rgb(${r},${g},${b})` }} />
                <div className="h-8" style={{ background: `rgb(${l},${l},${l})` }} />
                <div className="h-8" style={{ background: `rgb(${n},${n},${n})` }} />
              </div>
              <div className="mt-1 font-semibold text-fd-foreground">{c.name}</div>
              <div className="font-mono">709: {l}</div>
              <div className="font-mono">avg: {n}</div>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-fd-muted-foreground">Rows: colour · Rec. 709 luma · simple average. Pure green is about 10× lighter than pure blue to the eye; a plain average says they are equal. Real packshots use muted colours, so on them the two methods look almost the same.</p>
    </VisualDiagramFrame>
  );
}


const BASE_P = process.env.NEXT_PUBLIC_BASE_PATH || '';
type WorkSpot = { n: string; x: number; y: number; rgb: [number, number, number]; Y: number; note: string };
const WORKS: Record<string, { src: string; w: number; h: number; alt: string; credit: string; probes: WorkSpot[] }> = {
  heda: {
    src: '/images/visual/refs/heda-still-life.jpg', w: 1280, h: 1002,
    alt: 'Willem Claesz. Heda, Banquet Piece with Mince Pie, 1635',
    credit: 'Willem Claesz. Heda, Banquet Piece with Mince Pie (1635) · National Gallery of Art / Wikimedia Commons',
    probes: [{"n": "White satin, lit", "x": 894, "y": 780, "rgb": [231, 233, 231], "Y": 0.8104, "note": "Satin reflects most of the light it gets."}, {"n": "Silver tazza", "x": 908, "y": 465, "rgb": [215, 208, 190], "Y": 0.6328, "note": "Polished silver: a mirror, it returns the bright window."}, {"n": "Lemon peel", "x": 1114, "y": 635, "rgb": [239, 200, 96], "Y": 0.605, "note": "Bright, and saturated: colour is not darkness."}, {"n": "Pewter jug, lit edge", "x": 1044, "y": 369, "rgb": [162, 164, 158], "Y": 0.367, "note": "Pewter is mid-grey metal."}, {"n": "Grey-brown wall", "x": 489, "y": 244, "rgb": [158, 139, 123], "Y": 0.2716, "note": "The plain wall: a mid value."}, {"n": "Gilt cup", "x": 883, "y": 190, "rgb": [160, 111, 47], "Y": 0.1905, "note": "Gold looks rich but is darker than the wall."}, {"n": "White wine in the glass", "x": 777, "y": 393, "rgb": [128, 116, 61], "Y": 0.1742, "note": "Glass and liquid transmit the light and show the dark behind."}, {"n": "Pewter jug, shadow side", "x": 954, "y": 475, "rgb": [16, 17, 16], "Y": 0.0055, "note": "Same jug, turned away from the window."}, {"n": "Dark table cloth", "x": 1071, "y": 976, "rgb": [7, 8, 8], "Y": 0.0024, "note": "Black cloth absorbs almost everything."}],
  },
  adams: {
    src: '/images/visual/refs/adams-tetons-1942.jpg', w: 1280, h: 1025,
    alt: 'Ansel Adams, The Tetons and the Snake River, 1942',
    credit: 'Ansel Adams, The Tetons and the Snake River (1942) · U.S. National Archives / Wikimedia Commons',
    probes: [{"n": "River glare", "x": 427, "y": 791, "rgb": [230, 230, 230], "Y": 0.7913, "note": "Water mirroring the bright sky."}, {"n": "Sunlit cloud", "x": 44, "y": 198, "rgb": [219, 219, 219], "Y": 0.7084, "note": "Cloud lit by the sun."}, {"n": "Snow in sun", "x": 688, "y": 267, "rgb": [171, 171, 171], "Y": 0.4072, "note": "White snow, direct sun."}, {"n": "Sand bank in sun", "x": 946, "y": 551, "rgb": [146, 146, 146], "Y": 0.2874, "note": "Pale ground, direct sun."}, {"n": "Storm cloud", "x": 1011, "y": 48, "rgb": [30, 30, 30], "Y": 0.013, "note": "The same kind of cloud, but unlit."}, {"n": "Forest in shadow", "x": 158, "y": 861, "rgb": [11, 11, 11], "Y": 0.0033, "note": "Dark trees in shade."}, {"n": "Mountain flank, shadow", "x": 1041, "y": 410, "rgb": [9, 9, 9], "Y": 0.0027, "note": "Rock in the mountain's own shadow."}],
  },
};

const SHINY = new Set(['Silver tazza', 'Pewter jug, lit edge', 'Pewter jug, shadow side', 'Gilt cup', 'River glare']);
const SEE_THROUGH = new Set(['White wine in the glass']);
const QUESTIONS: Record<string, string> = {
  heda: 'Before you reveal: which is brighter, the gilt cup or the plain wall behind it? And how many times darker than the white satin is the black cloth: 10×, 100× or 300×?',
  adams: 'Before you reveal: is the white snow the brightest thing in the picture? And how different are the sunlit cloud and the storm cloud, which are the same material?',
};
const kindOf = (n: string) => (SHINY.has(n) ? 'shiny' : SEE_THROUGH.has(n) ? 'see-through' : 'matte');

/** Famous work, real pixels: pins are measured spots, the bars are their relative luminance (log scale). */
export function WorkProbe({ work, title, subtitle }: { work: 'heda' | 'adams'; title: string; subtitle: string }) {
  const W = WORKS[work];
  const [sel, setSel] = React.useState(0);
  const [grey, setGrey] = React.useState(false);
  const [reveal, setReveal] = React.useState(false);
  const ranked = [...W.probes].map((p, i) => ({ ...p, i })).sort((a, b) => b.Y - a.Y);
  const sorted = reveal ? ranked : [...ranked].sort((a, b) => a.n.localeCompare(b.n));
  const top = ranked[0];
  const bot = ranked[ranked.length - 1];
  const stops = Math.log2(top.Y / bot.Y);
  const minY = Math.log10(bot.Y) - 0.15;
  const maxY = Math.log10(top.Y) + 0.02;
  const pct = (Y: number) => Math.max(3, Math.min(100, ((Math.log10(Y) - minY) / (maxY - minY)) * 100));
  const num = (k: number) => k + 1;
  return (
    <VisualDiagramFrame title={title} subtitle={subtitle} defaultMobileZoom="fit" wideSvgMode={false}>
      <div className="relative mx-auto w-full overflow-hidden rounded-lg border border-fd-border" style={{ aspectRatio: `${W.w} / ${W.h}`, maxWidth: 640 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE_P}${W.src}`} alt={W.alt} className="absolute inset-0 h-full w-full" style={{ filter: grey ? 'grayscale(1)' : 'none' }} />
        {W.probes.map((p, i) => (
          <button key={p.n} type="button" onClick={() => setSel(i)} aria-label={`Spot ${num(i)}: ${p.n}`}
            className={`absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-[10px] font-bold shadow ${sel === i ? 'border-amber-400 bg-amber-400 text-black' : 'border-white bg-black/70 text-white'}`}
            style={{ left: `${(p.x / W.w) * 100}%`, top: `${(p.y / W.h) * 100}%` }}>{num(i)}</button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-fd-muted-foreground">
        <button type="button" onClick={() => setGrey((g) => !g)} aria-pressed={grey} className={`rounded-md border px-2 py-0.5 font-medium ${grey ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`}>{grey ? 'Showing: grey (light only)' : 'Show in grey (light only)'}</button>
        <button type="button" onClick={() => setReveal(true)} disabled={reveal} className={`rounded-md border px-2 py-0.5 font-medium ${reveal ? 'border-fd-border bg-fd-muted/40 opacity-60' : 'border-amber-400 bg-amber-400 text-black'}`}>{reveal ? 'Measurements shown' : 'Reveal the measurements'}</button>
        <span>Tap a numbered spot or a row. Bars: longer = brighter. Each stop (st) = half the light, so "−2 st" is a quarter of the brightest. Tags: matte = scatters the light, shiny = mirrors the light source, see-through = passes light.</span>
      </div>
      <div className="mt-3 space-y-1">
        {sorted.map((p) => (
          <button key={p.n} type="button" onClick={() => setSel(p.i)} className={`flex w-full items-center gap-2 rounded-md border px-1.5 py-1 text-left ${sel === p.i ? 'border-amber-400 bg-amber-400/10' : 'border-transparent hover:bg-fd-muted/40'}`}>
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${sel === p.i ? 'bg-amber-400 text-black' : 'bg-fd-foreground text-fd-background'}`}>{num(p.i)}</span>
            <span className="h-4 w-4 shrink-0 rounded-sm border border-fd-border" style={{ background: `rgb(${p.rgb.join(',')})` }} />
            <span className="w-[38%] shrink-0 text-[11.5px] font-medium leading-tight text-fd-foreground">{p.n}<span className={`ml-1 rounded px-1 text-[9px] font-semibold uppercase ${kindOf(p.n) === 'shiny' ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300' : kindOf(p.n) === 'see-through' ? 'bg-violet-500/20 text-violet-700 dark:text-violet-300' : 'bg-fd-muted text-fd-muted-foreground'}`}>{kindOf(p.n)}</span></span>
            <span className="relative h-3 flex-1 rounded-sm bg-fd-muted/50">
              <span className="absolute inset-y-0 left-0 rounded-sm bg-fd-foreground/80" style={{ width: reveal ? `${pct(p.Y)}%` : '0%' }} />
            </span>
            <span className="w-14 shrink-0 text-right font-mono text-[10.5px] text-fd-muted-foreground">{!reveal ? '?' : p === top ? 'brightest' : `−${Math.log2(top.Y / p.Y).toFixed(1)} st`}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 rounded-lg border border-fd-border bg-fd-muted/40 p-2.5 text-[12px] leading-snug text-fd-foreground">
        {!reveal ? (
          <>{QUESTIONS[work]}</>
        ) : (
          <>
            <b>{W.probes[sel].n}</b> <i>({kindOf(W.probes[sel].n)})</i>. {W.probes[sel].note} It carries <b>{(W.probes[sel].Y / top.Y * 100).toFixed(W.probes[sel].Y / top.Y < 0.1 ? 1 : 0)}%</b> of the light of the brightest spot ({top.n}).
            <br />
            In this one picture, <b>{top.n}</b> is <b>{Math.round(top.Y / bot.Y)}×</b> brighter than <b>{bot.n.toLowerCase()}</b>: about <b>{stops.toFixed(1)} stops</b>.
          </>
        )}
      </p>
      <p className="mt-1 text-[10.5px] leading-snug text-fd-muted-foreground">Measured from this reproduction (17×17 pixel median, sRGB decoded to linear, Rec. 709 weights). Bars and stops are on a log scale, the way we see brightness. They are values in the image, not nits in the gallery. {W.credit}</p>
    </VisualDiagramFrame>
  );
}
