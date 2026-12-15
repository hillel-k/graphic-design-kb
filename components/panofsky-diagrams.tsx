'use client';

import React from 'react';
import { VisualDiagramFrame } from './visual-diagrams';

const FONT = 'ui-sans-serif, system-ui, sans-serif';
const MONO = 'ui-monospace, monospace';
const ACCENT = '#fbbf24';

/**
 * PanofskyLevelsDiagram
 * Three ascending steps: description, iconography, iconology.
 */
export function PanofskyLevelsDiagram() {
  const steps = [
    {
      n: '1',
      name: 'PRE-ICONOGRAPHIC',
      sub: 'Description',
      q: ['What do I see?'],
      tool: ['Everyday visual', 'experience'],
      ex: ['Glass flacon, a hand,', 'a lamp glow'],
      x: 14,
      y: 92,
    },
    {
      n: '2',
      name: 'ICONOGRAPHIC',
      sub: 'Convention',
      q: ['What does it', 'conventionally mean?'],
      tool: ['Knowledge of codes', 'and sources'],
      ex: ['Night ritual;', 'gold collar = rarity'],
      x: 228,
      y: 56,
    },
    {
      n: '3',
      name: 'ICONOLOGICAL',
      sub: 'Intrinsic meaning',
      q: ['What does it reveal', 'about its culture?'],
      tool: ['Synthesis + history'],
      ex: ['Self-care as private', 'resistance to a busy day'],
      x: 442,
      y: 20,
    },
  ];
  const bottom = 292;

  return (
    <VisualDiagramFrame
      title="Panofsky's Three Levels"
      subtitle="Each level needs a different kind of knowledge, and each is checked against the one below"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 660 310"
          className="block h-auto w-full"
          role="img"
          aria-label="Three ascending steps: pre-iconographic description, iconographic convention, iconological intrinsic meaning, each with its guiding question, knowledge source and an example"
        >
          {steps.map((s, i) => (
            <g key={s.n} transform={`translate(${s.x}, ${s.y})`}>
              <rect
                width="204"
                height={bottom - s.y}
                rx="8"
                fill="#15161b"
                stroke={i === 2 ? ACCENT : '#3f3f46'}
              />
              <circle cx="24" cy="26" r="12" fill="#27272a" stroke="#71717a" />
              <text x="24" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
                {s.n}
              </text>
              <text x="44" y="24" fontSize="10" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
                {s.name}
              </text>
              <text x="44" y="37" fontSize="9" fill="#a1a1aa" fontFamily={FONT}>
                {s.sub}
              </text>

              <text x="14" y="62" fontSize="8" fill="#71717a" fontFamily={MONO}>
                QUESTION
              </text>
              {s.q.map((l, j) => (
                <text key={j} x="14" y={75 + j * 12} fontSize="9.5" fill="#e4e4e7" fontFamily={FONT}>
                  {l}
                </text>
              ))}

              <text x="14" y="108" fontSize="8" fill="#71717a" fontFamily={MONO}>
                KNOWLEDGE USED
              </text>
              {s.tool.map((l, j) => (
                <text key={j} x="14" y={121 + j * 12} fontSize="9.5" fill="#d4d4d8" fontFamily={FONT}>
                  {l}
                </text>
              ))}

              <line x1="14" y1="148" x2="190" y2="148" stroke="#27272a" />
              <text x="14" y="162" fontSize="8" fill="#71717a" fontFamily={MONO}>
                EXAMPLE (FICTIONAL AD)
              </text>
              {s.ex.map((l, j) => (
                <text key={j} x="14" y={175 + j * 12} fontSize="9.5" fill="#fafafa" fontFamily={FONT}>
                  {l}
                </text>
              ))}
            </g>
          ))}

          <text x="646" y="14" textAnchor="end" fontSize="8" fill="#71717a" fontFamily={MONO}>
            MORE INTERPRETATION ↑
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * PanofskyReadingExampleDiagram
 * A schematic still life with numbered markers tied to three reading cards.
 */
export function PanofskyReadingExampleDiagram() {
  const cards = [
    {
      n: '1',
      title: 'Describe',
      lines: ['Low-key room, one warm pool of light', 'Flacon with a gold collar on a stone block', 'A hand holds a pipette; one drop falls'],
    },
    {
      n: '2',
      title: 'Identify conventions',
      lines: ['Night ritual: lamp, pipette, private hour', 'Gold collar signals rarity and craft', 'No face: genre of the contemplative still life'],
    },
    {
      n: '3',
      title: 'Interpret',
      lines: ['Care as a private act, not a performance', 'Luxury as time, not display', 'Echoes quiet still-life and interior painting'],
    },
  ];

  return (
    <VisualDiagramFrame
      title="Reading One Frame, Level by Level"
      subtitle="A schematic night-serum image (fictional, drawn for this exercise) with each marker linked to a level"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 660 300"
          className="block h-auto w-full"
          role="img"
          aria-label="Schematic dark still life with a flacon on a stone block under a warm pool of light and a hand with a pipette, numbered 1 to 3, beside three cards describing the description, convention and interpretation of the image"
        >
          <defs>
            <radialGradient id="pano-pool" cx="50%" cy="60%" r="60%">
              <stop offset="0%" stopColor="#e4e4e7" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#e4e4e7" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Frame */}
          <g transform="translate(16, 16)">
            <rect width="250" height="268" rx="6" fill="#0a0a0c" stroke="#3f3f46" />
            {/* Light pool */}
            <ellipse cx="125" cy="170" rx="120" ry="100" fill="url(#pano-pool)" />
            {/* Stone block */}
            <rect x="60" y="190" width="130" height="46" fill="#3f3f46" />
            <rect x="60" y="190" width="130" height="5" fill="#71717a" />
            {/* Flacon */}
            <rect x="104" y="112" width="42" height="78" rx="3" fill="#d4d4d8" />
            <rect x="110" y="104" width="30" height="10" fill={ACCENT} />
            <rect x="114" y="92" width="22" height="14" rx="2" fill="#52525b" />
            {/* Hand and pipette */}
            <path d="M232 70 Q208 62 190 74 Q182 80 192 86 L214 92 Q228 92 236 84 Z" fill="#a1a1aa" />
            <line x1="190" y1="76" x2="164" y2="96" stroke="#e4e4e7" strokeWidth="2.5" />
            <circle cx="164" cy="104" r="3" fill="#fafafa" />

            {/* Markers */}
            {[
              { n: '1', x: 125, y: 150 },
              { n: '2', x: 200, y: 72 },
              { n: '3', x: 30, y: 42 },
            ].map((m) => (
              <g key={m.n}>
                <circle cx={m.x} cy={m.y} r="11" fill="#0f1013" stroke={m.n === '3' ? ACCENT : '#fafafa'} strokeWidth="1.5" />
                <text x={m.x} y={m.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
                  {m.n}
                </text>
              </g>
            ))}
            <text x="125" y="258" textAnchor="middle" fontSize="8" fill="#71717a" fontFamily={MONO}>
              SCHEMATIC · NOT A REAL AD
            </text>
          </g>

          {/* Cards */}
          {cards.map((c, i) => (
            <g key={c.n} transform={`translate(290, ${16 + i * 91})`}>
              <rect width="354" height="82" rx="6" fill="#15161b" stroke={i === 2 ? ACCENT : '#3f3f46'} />
              <circle cx="22" cy="22" r="11" fill="#27272a" stroke="#71717a" />
              <text x="22" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
                {c.n}
              </text>
              <text x="42" y="26" fontSize="10" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
                {c.title.toUpperCase()}
              </text>
              {c.lines.map((l, j) => (
                <text key={j} x="16" y={46 + j * 12} fontSize="9" fill="#d4d4d8" fontFamily={FONT}>
                  {`· ${l}`}
                </text>
              ))}
            </g>
          ))}
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * PanofskyLoopDiagram
 * The corrective loop: each level is tested against the one below, then against the wider culture.
 */
export function PanofskyLoopDiagram() {
  const boxes = [
    { x: 14, label: 'LOOK', sub: ['List only what', 'is visible'] },
    { x: 178, label: 'NAME', sub: ['Themes, symbols,', 'genre'] },
    { x: 342, label: 'INTERPRET', sub: ['Propose what', 'it reveals'] },
    { x: 506, label: 'CHECK', sub: ['Supported by', 'levels 1 and 2?'] },
  ];
  return (
    <VisualDiagramFrame
      title="The Reading Loop"
      subtitle="A reading is a hypothesis: cycle back whenever evidence does not support the interpretation"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 660 130"
          className="block h-auto w-full"
          role="img"
          aria-label="Four step loop: look, name, interpret, check, with a return arrow from check back to look"
        >
          {boxes.map((b, i) => (
            <g key={b.label} transform={`translate(${b.x}, 20)`}>
              <rect width="140" height="58" rx="6" fill="#15161b" stroke={i === 3 ? ACCENT : '#3f3f46'} />
              <text x="70" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fafafa" fontFamily={FONT}>
                {b.label}
              </text>
              {b.sub.map((l, j) => (
                <text key={j} x="70" y={41 + j * 11} textAnchor="middle" fontSize="8.5" fill="#a1a1aa" fontFamily={FONT}>
                  {l}
                </text>
              ))}
              {i < 3 && (
                <>
                  <line x1="142" y1="29" x2="162" y2="29" stroke="#71717a" strokeWidth="1.5" />
                  <polygon points="162,25 170,29 162,33" fill="#71717a" />
                </>
              )}
            </g>
          ))}
          <path d="M576 80 L576 108 L84 108 L84 82" fill="none" stroke={ACCENT} strokeWidth="1.4" strokeDasharray="4 3" />
          <polygon points="80,84 88,84 84,78" fill={ACCENT} />
          <text x="330" y="124" textAnchor="middle" fontSize="8.5" fill={ACCENT} fontFamily={MONO}>
            NOT SUPPORTED? GO BACK AND LOOK AGAIN
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}
