'use client';

import React, { useState } from 'react';

function VisualDiagramFrame({
  title,
  subtitle,
  controls,
  children,
}: {
  title: string;
  subtitle?: string;
  controls?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-fd-border bg-fd-muted/40 px-4 py-3">
        <div>
          <div className="text-xs font-semibold tracking-tight text-fd-foreground">{title}</div>
          {subtitle && <div className="text-[11px] text-fd-muted-foreground">{subtitle}</div>}
        </div>
        {controls && <div className="flex flex-wrap items-center gap-1.5">{controls}</div>}
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </figure>
  );
}

type NotanMode = 'full' | 'notan3' | 'depth4';

/**
 * 1. NotanSquintDiagram
 * Interactive toggle between Full Detail, 3-Value Notan, and 4-Value Depth Separation.
 */
export function NotanSquintDiagram() {
  const [mode, setMode] = useState<NotanMode>('notan3');

  const modes: { id: NotanMode; label: string; note: string }[] = [
    {
      id: 'full',
      label: 'Full Detail',
      note: 'Surface gradients, frosted glass refraction, micro-typography, and caustic highlight.',
    },
    {
      id: 'notan3',
      label: '3-Value Notan',
      note: 'Stripped to Dark (Zone II · #1b1c20), Mid (Zone V · #76787e), and Light (Zone VIII · #e4e4e7).',
    },
    {
      id: 'depth4',
      label: '4-Value Depth (L1–L4)',
      note: 'Separates L4 Backdrop (#27272a), L3 Plinth (#46484f), L2 Hero (#d4d4d8 / #141417), and L1 Frame (#0d0d0f).',
    },
  ];

  const activeNote = modes.find((m) => m.id === mode)?.note ?? '';

  return (
    <VisualDiagramFrame
      title="Notan & Squint Architecture (3-Value & 4-Layer Test)"
      subtitle="Switch views to verify whether silhouette hierarchy holds without surface texture"
      controls={modes.map((m) => (
        <button
          key={m.id}
          type="button"
          onClick={() => setMode(m.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            mode === m.id
              ? 'border-fd-foreground bg-fd-foreground text-fd-background'
              : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          {m.label}
        </button>
      ))}
    >
      <div className="grid gap-4 md:grid-cols-[1.6fr_1fr] md:items-center">
        <div className="overflow-hidden rounded-lg border border-fd-border bg-[#111114]">
          <svg
            viewBox="0 0 560 320"
            className="block h-auto w-full"
            role="img"
            aria-label="Notan squint diagram comparing full render, 3-value Notan, and 4-layer depth separation"
          >
            <defs>
              <linearGradient id="vis-bg-full" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1c1d22" />
                <stop offset="55%" stopColor="#2c2e35" />
                <stop offset="100%" stopColor="#121316" />
              </linearGradient>
              <radialGradient id="vis-key-beam" cx="28%" cy="28%" r="60%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#d4d4d8" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="vis-glass-full" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f4f4f5" />
                <stop offset="28%" stopColor="#d4d4d8" />
                <stop offset="70%" stopColor="#71717a" />
                <stop offset="100%" stopColor="#27272a" />
              </linearGradient>
              <linearGradient id="vis-cap-full" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3f3f46" />
                <stop offset="18%" stopColor="#18181b" />
                <stop offset="85%" stopColor="#09090b" />
                <stop offset="100%" stopColor="#52525b" />
              </linearGradient>
              <linearGradient id="vis-plinth-full" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#52525b" />
                <stop offset="50%" stopColor="#323338" />
                <stop offset="100%" stopColor="#18181b" />
              </linearGradient>
            </defs>

            {/* L4 Backdrop */}
            <rect
              x="0"
              y="0"
              width="560"
              height="320"
              fill={
                mode === 'full'
                  ? 'url(#vis-bg-full)'
                  : mode === 'notan3'
                    ? '#1b1c20'
                    : '#27272a'
              }
            />

            {/* Subtle Key Spill */}
            {mode === 'full' && <rect x="0" y="0" width="560" height="320" fill="url(#vis-key-beam)" />}
            {mode === 'notan3' && (
              <ellipse cx="220" cy="140" rx="145" ry="120" fill="#76787e" opacity="0.55" />
            )}

            {/* L3 Stone Plinth */}
            <polygon
              points="135,232 415,232 455,320 95,320"
              fill={
                mode === 'full'
                  ? 'url(#vis-plinth-full)'
                  : mode === 'notan3'
                    ? '#76787e'
                    : '#46484f'
              }
            />
            <polygon
              points="135,232 415,232 395,214 155,214"
              fill={
                mode === 'full'
                  ? '#63656e'
                  : mode === 'notan3'
                    ? '#76787e'
                    : '#5b5e67'
              }
            />

            {/* Grounded Cast Shadow */}
            <ellipse
              cx="308"
              cy="226"
              rx="66"
              ry="10"
              fill={mode === 'full' ? '#09090b' : '#1b1c20'}
              opacity={mode === 'full' ? 0.85 : 0.9}
            />

            {/* L2 Hero Flacon Body */}
            <rect
              x="236"
              y="108"
              width="88"
              height="118"
              rx="10"
              fill={
                mode === 'full'
                  ? 'url(#vis-glass-full)'
                  : mode === 'notan3'
                    ? '#e4e4e7'
                    : '#d4d4d8'
              }
            />
            {/* Shadow Plane on Flacon Right */}
            {mode !== 'full' && (
              <rect
                x="294"
                y="108"
                width="30"
                height="118"
                rx="4"
                fill={mode === 'notan3' ? '#76787e' : '#71717a'}
              />
            )}

            {/* Label Anchor */}
            <rect
              x="248"
              y="136"
              width="64"
              height="68"
              rx="2"
              fill={
                mode === 'full'
                  ? '#fafafa'
                  : mode === 'notan3'
                    ? '#e4e4e7'
                    : '#f4f4f5'
              }
            />
            {mode === 'full' && (
              <>
                <line x1="260" y1="158" x2="300" y2="158" stroke="#18181b" strokeWidth="2.5" />
                <line x1="264" y1="168" x2="296" y2="168" stroke="#52525b" strokeWidth="1.2" />
                <line x1="268" y1="178" x2="292" y2="178" stroke="#71717a" strokeWidth="1" />
              </>
            )}

            {/* Flacon Neck & Matte-Black Cap with Rim Bracket */}
            <rect
              x="266"
              y="92"
              width="28"
              height="16"
              fill={mode === 'full' ? '#a1a1aa' : '#76787e'}
            />
            <rect
              x="258"
              y="56"
              width="44"
              height="38"
              rx="4"
              fill={
                mode === 'full'
                  ? 'url(#vis-cap-full)'
                  : mode === 'notan3'
                    ? '#1b1c20'
                    : '#141417'
              }
            />
            {/* Surgical Cap Rim Bracket */}
            <line
              x1="259"
              y1="58"
              x2="259"
              y2="92"
              stroke={mode === 'full' ? '#e4e4e7' : '#e4e4e7'}
              strokeWidth={mode === 'full' ? '1.8' : '2.2'}
              opacity="0.85"
            />
            <line
              x1="301"
              y1="58"
              x2="301"
              y2="92"
              stroke="#e4e4e7"
              strokeWidth="1.2"
              opacity={mode === 'full' ? '0.55' : '0.45'}
            />

            {/* L1 Foreground Framing Vignette Element */}
            <path
              d="M0,255 C70,248 110,275 130,320 L0,320 Z"
              fill={
                mode === 'full'
                  ? '#09090b'
                  : mode === 'notan3'
                    ? '#1b1c20'
                    : '#0d0d0f'
              }
            />
            <path
              d="M560,255 C490,252 455,280 435,320 L560,320 Z"
              fill={
                mode === 'full'
                  ? '#09090b'
                  : mode === 'notan3'
                    ? '#1b1c20'
                    : '#0d0d0f'
              }
            />

            {/* Mode Callout Badges */}
            {mode === 'depth4' && (
              <g fontFamily="ui-monospace, SFMono-Regular, monospace" fontSize="10" fill="#e4e4e7">
                <text x="18" y="28">L4 · BACKDROP (Zone II)</text>
                <text x="18" y="304">L1 · FOREGROUND FRAME (Zone I)</text>
                <text x="342" y="138">L2 · HERO SILHOUETTE (Zone VIII)</text>
                <text x="342" y="264">L3 · PLINTH ANCHOR (Zone IV)</text>
              </g>
            )}
          </svg>
        </div>

        <div className="space-y-3">
          <div className="rounded-lg border border-fd-border bg-fd-background p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-fd-muted-foreground">
              Active Readout
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-fd-foreground">{activeNote}</p>
          </div>

          <div className="space-y-2 rounded-lg border border-fd-border bg-fd-background p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-fd-muted-foreground">
              Value Budget Check
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-fd-foreground">
                <span className="inline-block h-3 w-3 rounded-sm border border-fd-border bg-[#1b1c20]" />
                Dark Mass (Z I–II)
              </span>
              <span className="font-mono text-[11px] text-fd-muted-foreground">~62% area</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-fd-foreground">
                <span className="inline-block h-3 w-3 rounded-sm border border-fd-border bg-[#76787e]" />
                Mid Mass (Z IV–V)
              </span>
              <span className="font-mono text-[11px] text-fd-muted-foreground">~26% area</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-fd-foreground">
                <span className="inline-block h-3 w-3 rounded-sm border border-fd-border bg-[#e4e4e7]" />
                Light Anchor (Z VIII)
              </span>
              <span className="font-mono text-[11px] text-fd-muted-foreground">~12% area</span>
            </div>
          </div>
        </div>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 2. SimultaneousContrastDiagram
 * Demonstrates identical gray patches on dark vs light surrounds + Helmholtz irradiation illusion.
 */
export function SimultaneousContrastDiagram() {
  const [showBridge, setShowBridge] = useState(false);

  return (
    <VisualDiagramFrame
      title="Simultaneous Contrast & Helmholtz Irradiation Illusion"
      subtitle="Identical mid-gray patches (L* ≈ 53.6, #808080) and identical 64×64 square geometry under opposing polarity"
      controls={
        <button
          type="button"
          onClick={() => setShowBridge((v) => !v)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            showBridge
              ? 'border-fd-foreground bg-fd-foreground text-fd-background'
              : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          {showBridge ? 'Hide Identity Bridge' : 'Reveal Identity Bridge (#808080)'}
        </button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Part A: Simultaneous Contrast */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-fd-foreground">
            A. Lateral Inhibition &amp; Simultaneous Contrast
          </div>
          <div className="overflow-hidden rounded-lg border border-fd-border">
            <svg
              viewBox="0 0 400 200"
              className="block h-auto w-full"
              role="img"
              aria-label="Simultaneous contrast showing two identical #808080 squares appearing different against dark and light backgrounds"
            >
              <rect x="0" y="0" width="200" height="200" fill="#121214" />
              <rect x="200" y="0" width="200" height="200" fill="#f4f4f6" />

              {/* Identical #808080 target squares */}
              <rect x="70" y="70" width="60" height="60" fill="#808080" />
              <rect x="270" y="70" width="60" height="60" fill="#808080" />

              {showBridge && (
                <rect x="70" y="90" width="260" height="20" fill="#808080" />
              )}

              <text
                x="100"
                y="175"
                textAnchor="middle"
                fontSize="10"
                fontFamily="ui-monospace, monospace"
                fill="#a1a1aa"
              >
                Surround #121214 → Patch looks bright
              </text>
              <text
                x="300"
                y="175"
                textAnchor="middle"
                fontSize="10"
                fontFamily="ui-monospace, monospace"
                fill="#52525b"
              >
                Surround #F4F4F6 → Patch looks dark
              </text>
            </svg>
          </div>
          <p className="text-[11px] leading-relaxed text-fd-muted-foreground">
            Retinal horizontal cells inhibit excited receptors more strongly in bright fields than in
            dark fields, pushing identical <code className="text-fd-foreground">#808080</code> patches
            apart by ~1.5 perceptual Zones.
          </p>
        </div>

        {/* Part B: Helmholtz Irradiation Illusion */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-fd-foreground">
            B. Helmholtz Irradiation Illusion (1867)
          </div>
          <div className="overflow-hidden rounded-lg border border-fd-border">
            <svg
              viewBox="0 0 400 200"
              className="block h-auto w-full"
              role="img"
              aria-label="Helmholtz irradiation illusion showing a white square on black appearing larger than an identical black square on white"
            >
              <rect x="0" y="0" width="200" height="200" fill="#0e0e10" />
              <rect x="200" y="0" width="200" height="200" fill="#fafafa" />

              {/* Exact same 64x64 pixel geometry */}
              <rect x="68" y="68" width="64" height="64" fill="#fafafa" />
              <rect x="268" y="68" width="64" height="64" fill="#0e0e10" />

              <text
                x="100"
                y="175"
                textAnchor="middle"
                fontSize="10"
                fontFamily="ui-monospace, monospace"
                fill="#a1a1aa"
              >
                64×64 Light Square → Appears ~10% larger
              </text>
              <text
                x="300"
                y="175"
                textAnchor="middle"
                fontSize="10"
                fontFamily="ui-monospace, monospace"
                fill="#52525b"
              >
                64×64 Dark Square → Appears recessed
              </text>
            </svg>
          </div>
          <p className="text-[11px] leading-relaxed text-fd-muted-foreground">
            Optical scatter in the ocular media plus non-linear photoreceptor compression cause bright
            elements on dark fields to bleed outward—requiring deliberate negative tracking on reverse
            packaging typography.
          </p>
        </div>
      </div>
    </VisualDiagramFrame>
  );
}

type CurveMode = 'all' | 'linear' | 'aces2';

/**
 * 3. AcesRolloffDiagram
 * SVG comparison of Linear Radiance clipping vs ACES 1.x vs ACES 2.0 SDR sigmoidal shoulder rolloff.
 */
export function AcesRolloffDiagram() {
  const [highlight, setHighlight] = useState<CurveMode>('all');

  const buttons: { id: CurveMode; label: string }[] = [
    { id: 'all', label: 'Compare All' },
    { id: 'linear', label: 'Linear Clip' },
    { id: 'aces2', label: 'ACES 2.0 SDR' },
  ];

  return (
    <VisualDiagramFrame
      title="Scene-Linear Radiance vs. ACES 2.0 SDR Sigmoidal Rolloff"
      subtitle="Mapping scene stops (Zones 0–X+) onto SDR display luminance (0.0–1.0) with 18% gray anchor"
      controls={buttons.map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => setHighlight(b.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            highlight === b.id
              ? 'border-fd-foreground bg-fd-foreground text-fd-background'
              : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          {b.label}
        </button>
      ))}
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 310"
          className="block h-auto w-full"
          role="img"
          aria-label="Tone curve comparison between linear hard clipping, ACES 1.x, and ACES 2.0 SDR sigmoidal shoulder rolloff"
        >
          {/* Plot area: x = 70..590 (520px across stops -5 to +6 EV), y = 30..250 (220px for 0.0 to 1.0 SDR) */}
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1.0].map((v) => {
            const y = 250 - v * 210;
            return (
              <g key={v}>
                <line x1="70" y1={y} x2="600" y2={y} stroke="#27272a" strokeWidth="1" />
                <text
                  x="60"
                  y={y + 3}
                  textAnchor="end"
                  fontSize="10"
                  fontFamily="ui-monospace, monospace"
                  fill="#71717a"
                >
                  {v.toFixed(2)}
                </text>
              </g>
            );
          })}

          {/* Zone vertical guides */}
          {[
            { label: 'Z I', x: 110 },
            { label: 'Z III', x: 190 },
            { label: 'Z V (18%)', x: 275 },
            { label: 'Z VII', x: 365 },
            { label: 'Z IX', x: 455 },
            { label: 'Z X+', x: 545 },
          ].map((z) => (
            <g key={z.label}>
              <line
                x1={z.x}
                y1="35"
                x2={z.x}
                y2="250"
                stroke="#27272a"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text
                x={z.x}
                y="270"
                textAnchor="middle"
                fontSize="10"
                fontFamily="ui-monospace, monospace"
                fill="#a1a1aa"
              >
                {z.label}
              </text>
            </g>
          ))}

          {/* Clipping ceiling line */}
          <line x1="70" y1="40" x2="600" y2="40" stroke="#ef4444" strokeWidth="1" strokeDasharray="5 4" opacity="0.55" />
          <text x="595" y="33" textAnchor="end" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#f87171">
            SDR Display Ceiling (1.0 / 100 nits)
          </text>

          {/* Linear Scene Radiance (Hard Clip at 1.0) */}
          <path
            d="M 70,250 L 395,40 L 600,40"
            fill="none"
            stroke="#f87171"
            strokeWidth={highlight === 'linear' ? '3' : '2'}
            strokeDasharray="6 4"
            opacity={highlight === 'aces2' ? 0.25 : 0.9}
          />

          {/* ACES 1.x Reference (steeper midtone + earlier knee) */}
          <path
            d="M 70,248 C 165,244 235,215 275,180 C 330,130 390,62 470,46 C 515,42 560,41 600,40.5"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.8"
            opacity={highlight === 'all' ? 0.65 : 0.2}
          />

          {/* ACES 2.0 SDR Sigmoidal Curve (gentler mid contrast + extended shoulder rolloff) */}
          <path
            d="M 70,247 C 160,243 225,222 275,195 C 345,155 415,92 495,62 C 535,49 570,44 600,42"
            fill="none"
            stroke="#fafafa"
            strokeWidth={highlight === 'aces2' ? '3.2' : '2.6'}
            opacity={highlight === 'linear' ? 0.25 : 1}
          />

          {/* 18% Middle Gray Anchor Marker */}
          <circle cx="275" cy="195" r="4.5" fill="#fafafa" stroke="#0f1013" strokeWidth="1.5" />
          <text x="285" y="206" fontSize="10" fontFamily="ui-monospace, monospace" fill="#e4e4e7">
            18% Gray → ~10% Display L (~38% IRE)
          </text>

          {/* Hard Clipping Callout */}
          <circle cx="395" cy="40" r="4.5" fill="#f87171" />
          <text x="395" y="24" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
            Linear clips abruptly at Zone VIII
          </text>

          {/* Shoulder Retention Callout */}
          <rect x="448" y="96" width="144" height="44" rx="6" fill="#18181b" stroke="#3f3f46" />
          <text x="458" y="114" fontSize="10" fontWeight="600" fill="#fafafa">
            ACES 2.0 Shoulder
          </text>
          <text x="458" y="129" fontSize="9.5" fill="#a1a1aa">
            Preserves Z VIII–X specular form
          </text>

          {/* Axes Titles */}
          <text x="335" y="295" textAnchor="middle" fontSize="10.5" fill="#a1a1aa">
            Scene-Referred Exposure Stops (Ansel Adams Zones)
          </text>
          <text
            x="22"
            y="145"
            textAnchor="middle"
            fontSize="10.5"
            fill="#a1a1aa"
            transform="rotate(-90 22 145)"
          >
            Display Luminance (SDR)
          </text>
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-fd-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-5 bg-[#fafafa]" /> ACES 2.0 SDR (CAM16 / JMh Sigmoidal)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-5 bg-[#94a3b8]" /> ACES 1.x (Higher Mid Contrast)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-5 border-t-2 border-dashed border-[#f87171]" /> Linear Hard Clip (Zone VIII blowout)
        </span>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 4. DepthAndGazeDiagram
 * 4-layer depth stack L1–L4 + saccadic dwell loop vs edge-exit trap toggle.
 */
export function DepthAndGazeDiagram() {
  const [trapMode, setTrapMode] = useState<'dwell' | 'trap'>('dwell');

  return (
    <VisualDiagramFrame
      title="4-Layer Depth Stack (L1–L4) & Saccadic Gaze Choreography"
      subtitle="How luminance staircases and perimeter framing sustain a closed dwell loop vs. edge ejection"
      controls={[
        { id: 'dwell' as const, label: 'Balanced Dwell Loop' },
        { id: 'trap' as const, label: 'Failure: Edge Exit Trap' },
      ].map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => setTrapMode(b.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            trapMode === b.id
              ? 'border-fd-foreground bg-fd-foreground text-fd-background'
              : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          {b.label}
        </button>
      ))}
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#101114]">
        <svg
          viewBox="0 0 640 300"
          className="block h-auto w-full"
          role="img"
          aria-label="4-layer depth stack L1 through L4 and saccadic gaze path diagram"
        >
          {/* L4 Atmospheric Backdrop */}
          <rect x="0" y="0" width="640" height="300" fill="#1e2026" />

          {/* Edge Trap bright corner highlight when trapMode === 'trap' */}
          {trapMode === 'trap' && (
            <>
              <radialGradient id="vis-corner-trap" cx="95%" cy="8%" r="32%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                <stop offset="60%" stopColor="#e4e4e7" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#1e2026" stopOpacity="0" />
              </radialGradient>
              <rect x="0" y="0" width="640" height="300" fill="url(#vis-corner-trap)" />
            </>
          )}

          {/* L3 Midground Plinth / Horizon */}
          <rect x="0" y="212" width="640" height="88" fill="#32343c" />
          <line x1="0" y1="212" x2="640" y2="212" stroke="#4b4e59" strokeWidth="1" />

          {/* L2 Hero Object (Golden-ratio off-center at x=255) */}
          <ellipse cx="290" cy="222" rx="74" ry="10" fill="#09090b" opacity="0.7" />
          <rect x="220" y="88" width="90" height="130" rx="8" fill="#e4e4e7" />
          <rect x="234" y="114" width="62" height="68" rx="2" fill="#fafafa" stroke="#d4d4d8" />
          <rect x="244" y="54" width="42" height="34" rx="3" fill="#141417" />
          <line x1="245" y1="56" x2="245" y2="86" stroke="#f4f4f5" strokeWidth="1.8" />

          {/* Secondary Accent Element (Prop / Dropper) */}
          <rect x="355" y="168" width="38" height="50" rx="4" fill="#9ca3af" />

          {/* L1 Foreground Dark Framing Vignette (keeps saccades inside frame in dwell mode) */}
          {trapMode === 'dwell' && (
            <>
              <path d="M0,220 C85,228 115,260 140,300 L0,300 Z" fill="#0b0b0d" />
              <path d="M640,215 C555,225 520,260 495,300 L640,300 Z" fill="#0b0b0d" />
              <rect x="0" y="0" width="640" height="22" fill="#0b0b0d" opacity="0.55" />
            </>
          )}

          {/* Saccadic Path */}
          {trapMode === 'dwell' ? (
            <g>
              <path
                d="M 265,148 C 285,95 270,65 265,70 C 310,95 365,135 374,185 C 355,215 300,205 265,148"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.2"
                strokeDasharray="6 4"
              />
              {/* Fixation Nodes */}
              <circle cx="265" cy="148" r="10" fill="#f59e0b" opacity="0.25" />
              <circle cx="265" cy="148" r="5" fill="#f59e0b" />
              <text x="198" y="145" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#fbbf24">
                1. Primary Anchor (Label)
              </text>

              <circle cx="265" cy="70" r="4.5" fill="#f59e0b" />
              <text x="198" y="74" textAnchor="end" fontSize="10" fill="#fde68a">
                2. Cap Rim Bracket
              </text>

              <circle cx="374" cy="185" r="4.5" fill="#f59e0b" />
              <text x="405" y="188" fontSize="10" fill="#fde68a">
                3. Secondary Prop → Loops Back
              </text>
            </g>
          ) : (
            <g>
              <path
                d="M 265,148 C 365,110 495,70 612,24"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <polygon points="618,21 604,21 612,33" fill="#ef4444" />
              <circle cx="265" cy="148" r="5" fill="#f59e0b" />
              <text x="200" y="148" textAnchor="end" fontSize="10.5" fill="#fca5a5">
                1. Initial Fixation
              </text>
              <text x="580" y="64" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#fca5a5">
                High-contrast corner highlight ejects gaze!
              </text>
            </g>
          )}

          {/* Layer Legend Strip */}
          <g fontFamily="ui-monospace, monospace" fontSize="9.5" fill="#d4d4d8">
            <text x="16" y="20">L4 Backdrop (Low Frequency)</text>
            <text x="16" y="286">L1 Dark Perimeter Anchor</text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}
