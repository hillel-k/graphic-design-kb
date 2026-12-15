'use client';

import React from 'react';
import { VisualDiagramFrame } from './visual-diagrams';

const FONT = 'ui-sans-serif, system-ui, sans-serif';
const MONO = 'ui-monospace, monospace';
const ACCENT = '#fbbf24';

function Lines({
  lines,
  x,
  y,
  size = 9,
  fill = '#d4d4d8',
  anchor = 'start',
  gap = 12,
}: {
  lines: string[];
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  gap?: number;
}) {
  return (
    <>
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + i * gap} fontSize={size} fill={fill} textAnchor={anchor} fontFamily={FONT}>
          {l}
        </text>
      ))}
    </>
  );
}

/** Arnheim: skeleton, lever balance, weight factors. */
export function VisualForcesDiagram() {
  return (
    <VisualDiagramFrame
      title="Visual Forces: Skeleton, Lever, Weight"
      subtitle="A frame is a field of forces; every element pulls, and the eye feels the balance"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 660 260"
          className="block h-auto w-full"
          role="img"
          aria-label="Three panels: the structural skeleton of a frame with axes and diagonals, a lever balance where a small bright element far from centre balances a large element near centre, and a list of factors that add visual weight"
        >
          {/* Panel 1 */}
          <g transform="translate(10, 10)">
            <rect width="205" height="240" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="14" y="22" fontSize="9.5" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
              1 · STRUCTURAL SKELETON
            </text>
            <rect x="22" y="36" width="160" height="120" fill="#0a0a0c" stroke="#52525b" />
            <line x1="102" y1="36" x2="102" y2="156" stroke="#71717a" strokeDasharray="3 3" />
            <line x1="22" y1="96" x2="182" y2="96" stroke="#71717a" strokeDasharray="3 3" />
            <line x1="22" y1="36" x2="182" y2="156" stroke="#3f3f46" strokeDasharray="2 3" />
            <line x1="182" y1="36" x2="22" y2="156" stroke="#3f3f46" strokeDasharray="2 3" />
            <circle cx="102" cy="96" r="6" fill="none" stroke={ACCENT} strokeWidth="1.5" />
            <text x="110" y="90" fontSize="8" fill={ACCENT} fontFamily={MONO}>
              CENTRE
            </text>
            <Lines lines={['Centre, axes and diagonals', 'pull on everything placed.', 'Centre = stable; diagonals', '= dynamic.']} x={14} y={178} size={9} />
          </g>

          {/* Panel 2 */}
          <g transform="translate(228, 10)">
            <rect width="205" height="240" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="14" y="22" fontSize="9.5" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
              2 · LEVER BALANCE
            </text>
            {/* beam */}
            <line x1="20" y1="108" x2="185" y2="108" stroke="#a1a1aa" strokeWidth="2.5" />
            <polygon points="102,108 92,130 112,130" fill="#52525b" />
            {/* big near square */}
            <rect x="62" y="68" width="40" height="40" fill="#d4d4d8" />
            <text x="82" y="62" textAnchor="middle" fontSize="8" fill="#a1a1aa" fontFamily={FONT}>
              large, near
            </text>
            {/* small far square */}
            <rect x="156" y="90" width="18" height="18" fill={ACCENT} />
            <text x="165" y="84" textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily={FONT}>
              small, bright
            </text>
            <text x="165" y="74" textAnchor="middle" fontSize="8" fill={ACCENT} fontFamily={FONT}>
              far out
            </text>
            <Lines lines={['A small, bright element far', 'from the centre can balance', 'a large one near it.']} x={14} y={178} size={9} />
          </g>

          {/* Panel 3 */}
          <g transform="translate(446, 10)">
            <rect width="204" height="240" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="14" y="22" fontSize="9.5" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
              3 · WHAT ADDS WEIGHT
            </text>
            {['Size', 'Brightness and contrast', 'Warm or saturated colour', 'Isolation (space around it)', 'Distance from the centre', 'Interest (face, text, gesture)'].map((t, i) => (
              <g key={t}>
                <rect x="14" y={40 + i * 26} width="10" height="10" fill={i === 5 ? ACCENT : '#a1a1aa'} />
                <text x="32" y={49 + i * 26} fontSize="9.5" fill="#e4e4e7" fontFamily={FONT}>
                  {t}
                </text>
              </g>
            ))}
            <Lines lines={['Weights interact; none works alone.']} x={14} y={216} size={8.5} fill="#a1a1aa" />
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/** Type x image: anchorage, relay, collision on one schematic scene. */
export function TypeImageModesDiagram() {
  const frames = [
    { x: 12, label: 'ANCHORAGE', cap: ['Text narrows the reading', 'of the image.'] },
    { x: 232, label: 'RELAY', cap: ['Text adds what the image', 'cannot show.'] },
    { x: 452, label: 'COLLISION', cap: ['Type and image fight', 'on purpose.'] },
  ];
  const Flacon = ({ x, y }: { x: number; y: number }) => (
    <g>
      <rect x={x} y={y} width="26" height="48" rx="2" fill="#d4d4d8" />
      <rect x={x + 3} y={y - 6} width="20" height="7" fill={ACCENT} />
      <rect x={x + 6} y={y - 14} width="14" height="9" fill="#52525b" />
    </g>
  );
  return (
    <VisualDiagramFrame
      title="Type × Image: Three Modes"
      subtitle="The same schematic scene, with the text doing three different jobs"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 660 230"
          className="block h-auto w-full"
          role="img"
          aria-label="Three schematic frames showing text anchoring an image, text relaying additional meaning beside an image, and oversized text colliding with an image"
        >
          <rect width="660" height="300" fill="#0f1013" />
          {frames.map((f, i) => (
            <g key={f.label} transform={`translate(${f.x}, 14)`}>
              <text x="98" y="10" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={i === 2 ? ACCENT : '#fafafa'} fontFamily={FONT}>
                {f.label}
              </text>
              <rect y="20" width="196" height="140" fill="#0a0a0c" stroke="#3f3f46" />

              {i === 0 && (
                <>
                  <ellipse cx="98" cy="130" rx="70" ry="18" fill="#e4e4e7" opacity="0.12" />
                  <Flacon x={85} y={68} />
                  <text x="98" y="148" textAnchor="middle" fontSize="9" fill="#fafafa" fontFamily={FONT}>
                    Dix minutes à soi.
                  </text>
                </>
              )}
              {i === 1 && (
                <>
                  <ellipse cx="62" cy="130" rx="50" ry="14" fill="#e4e4e7" opacity="0.12" />
                  <Flacon x={49} y={68} />
                  <rect x="118" y="56" width="62" height="5" fill="#a1a1aa" />
                  <rect x="118" y="68" width="54" height="3" fill="#52525b" />
                  <rect x="118" y="76" width="58" height="3" fill="#52525b" />
                  <rect x="118" y="84" width="44" height="3" fill="#52525b" />
                  <rect x="118" y="100" width="62" height="5" fill={ACCENT} />
                </>
              )}
              {i === 2 && (
                <>
                  <text x="98" y="118" textAnchor="middle" fontSize="54" fontWeight="800" fill="#52525b" opacity="0.7" fontFamily={FONT}>
                    NUIT
                  </text>
                  <Flacon x={85} y={72} />
                </>
              )}

              <Lines lines={f.cap} x={98} y={178} anchor="middle" size={9} />
            </g>
          ))}
          <text x="330" y="224" textAnchor="middle" fontSize="8" fill="#71717a" fontFamily={MONO}>
            ANCHORAGE AND RELAY: BARTHES · COLLISION: WORKING TERM IN THIS KB
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/** Brand code tiers. */
export function BrandCodeTiersDiagram() {
  const tiers = [
    { y: 18, w: 300, label: 'CORE CODES', rate: 'Never change', ex: ['Amber glass', 'Gold collar', 'Low warm light'], stroke: ACCENT },
    { y: 84, w: 440, label: 'SUPPORTING CODES', rate: 'Change rarely, by line', ex: ['Matte stone', 'Linen', 'Hand or profile, no eye contact'], stroke: '#71717a' },
    { y: 150, w: 580, label: 'FLEX CODES', rate: 'Change by campaign', ex: ['Season palette', 'Crop and format', 'Tagline'], stroke: '#3f3f46' },
  ];
  return (
    <VisualDiagramFrame
      title="Brand Code Tiers"
      subtitle="Fictional example: Maison Aurèle. Narrow tiers are the most protected"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 660 230"
          className="block h-auto w-full"
          role="img"
          aria-label="Three nested tiers of brand codes: core codes that never change, supporting codes that change rarely, and flex codes that change by campaign"
        >
          <rect width="660" height="300" fill="#0f1013" />
          {tiers.map((t) => (
            <g key={t.label} transform={`translate(${(660 - t.w) / 2}, ${t.y})`}>
              <rect width={t.w} height="56" rx="8" fill="#15161b" stroke={t.stroke} />
              <text x="14" y="20" fontSize="9.5" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
                {t.label}
              </text>
              <text x={t.w - 14} y="20" textAnchor="end" fontSize="8.5" fill="#a1a1aa" fontFamily={MONO}>
                {t.rate}
              </text>
              {t.ex.map((e, i) => (
                <g key={e} transform={`translate(${14 + i * ((t.w - 28) / 3)}, 30)`}>
                  <rect width={(t.w - 28) / 3 - 8} height="18" rx="9" fill="#0f1013" stroke="#3f3f46" />
                  <text x={((t.w - 28) / 3 - 8) / 2} y="12.5" textAnchor="middle" fontSize="8.5" fill="#e4e4e7" fontFamily={FONT}>
                    {e}
                  </text>
                </g>
              ))}
            </g>
          ))}
          <text x="330" y="222" textAnchor="middle" fontSize="8" fill="#71717a" fontFamily={MONO}>
            CHANGE RATE INCREASES OUTWARD
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/** Fame x uniqueness grid for distinctive assets. */
export function DistinctivenessGridDiagram() {
  const q = [
    { x: 0, y: 0, t: 'INVEST', s: 'Unique, not yet famous', c: ACCENT },
    { x: 1, y: 0, t: 'USE', s: 'Unique and famous', c: '#fafafa' },
    { x: 0, y: 1, t: 'DROP', s: 'Neither unique nor famous', c: '#71717a' },
    { x: 1, y: 1, t: 'AVOID RELYING ON', s: 'Famous but shared', c: '#a1a1aa' },
  ];
  return (
    <VisualDiagramFrame
      title="Is a Code Actually Distinctive?"
      subtitle="Fame × uniqueness test for brand assets (after Romaniuk and Sharp)"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 660 270"
          className="block h-auto w-full"
          role="img"
          aria-label="Two by two grid of fame against uniqueness with quadrants labelled invest, use, drop and avoid relying on"
        >
          <rect width="660" height="300" fill="#0f1013" />
          <text x="14" y="140" fontSize="9" fill="#a1a1aa" fontFamily={MONO} transform="rotate(-90 14 140)" textAnchor="middle">
            UNIQUENESS →
          </text>
          <text x="330" y="262" fontSize="9" fill="#a1a1aa" fontFamily={MONO} textAnchor="middle">
            FAME (recognition in the audience) →
          </text>
          {q.map((c) => (
            <g key={c.t} transform={`translate(${60 + c.x * 270}, ${14 + c.y * 118})`}>
              <rect width="262" height="110" rx="8" fill="#15161b" stroke={c.c === '#fafafa' ? '#fafafa' : '#3f3f46'} />
              <text x="16" y="30" fontSize="12" fontWeight="700" fill={c.c} fontFamily={FONT}>
                {c.t}
              </text>
              <text x="16" y="48" fontSize="9" fill="#a1a1aa" fontFamily={FONT}>
                {c.s}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}
