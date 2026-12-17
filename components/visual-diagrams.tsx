'use client';

import React, { createContext, useContext, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { LightboxModal } from './lightbox';

export const DiagramLightboxContext = createContext(false);

export function VisualDiagramFrame({
  title,
  subtitle,
  controls,
  defaultMobileZoom = '1.6',
  wideSvgMode = true,
  children,
}: {
  title: string;
  subtitle?: string;
  controls?: React.ReactNode;
  defaultMobileZoom?: 'fit' | '1.6' | '2.4';
  wideSvgMode?: boolean;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <figure className="my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-fd-border bg-fd-muted/40 px-4 py-3">
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold tracking-tight text-fd-foreground">{title}</div>
            {subtitle && <div className="text-[11px] text-fd-muted-foreground">{subtitle}</div>}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {controls}
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label={`Expand diagram: ${title}`}
              title="Open fullscreen zoomable lightbox"
              className="inline-flex items-center gap-1 rounded-md border border-fd-border bg-fd-background px-2 py-1 text-[11px] font-medium text-fd-muted-foreground transition-colors hover:border-fd-foreground/40 hover:text-fd-foreground"
            >
              <Maximize2 className="h-3 w-3" />
              <span className="hidden sm:inline">Expand</span>
            </button>
          </div>
        </div>
        <div
          className="relative cursor-zoom-in p-4 sm:p-6"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target.closest('button, a, input, select, label')) return;
            setExpanded(true);
          }}
        >
          {children}
          <div className="mt-2 flex justify-end sm:hidden">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex items-center gap-1 rounded-md border border-fd-border bg-fd-muted/60 px-2 py-1 text-[10px] font-medium text-fd-muted-foreground"
            >
              <Maximize2 className="h-2.5 w-2.5" />
              Tap diagram to expand &amp; zoom
            </button>
          </div>
        </div>
      </figure>

      <LightboxModal
        open={expanded}
        onClose={() => setExpanded(false)}
        title={title}
        subtitle={subtitle}
        controls={controls}
        defaultMobileZoom={defaultMobileZoom}
        wideSvgMode={wideSvgMode}
      >
        <DiagramLightboxContext.Provider value={true}>
          <div className="rounded-xl border border-fd-border bg-fd-card p-3 text-fd-foreground sm:p-5">
            {children}
          </div>
        </DiagramLightboxContext.Provider>
      </LightboxModal>
    </>
  );
}

type NotanMode = 'full' | 'notan3' | 'depth4';

const NOTAN_BUDGETS: Record<
  NotanMode,
  { label: string; color: string; share: string }[]
> = {
  full: [
    { label: 'Shadow Core & L1 (Z I–II)', color: '#18181b', share: '~54% area' },
    { label: 'Midtone Gradients (Z III–VI)', color: '#63656e', share: '~33% area' },
    { label: 'Specular & Label Roll (Z VII–IX)', color: '#e4e4e7', share: '~13% area' },
  ],
  notan3: [
    { label: 'Dark Mass (Z I–II · #1b1c20)', color: '#1b1c20', share: '~58% area' },
    { label: 'Mid Mass (Z IV–V · #76787e)', color: '#76787e', share: '~29% area' },
    { label: 'Light Anchor (Z VIII · #e4e4e7)', color: '#e4e4e7', share: '~13% area' },
  ],
  depth4: [
    { label: 'L1 Foreground Frame (#0d0d0f)', color: '#0d0d0f', share: '~11% area' },
    { label: 'L4 Backdrop (#27272a)', color: '#27272a', share: '~48% area' },
    { label: 'L3 Plinth Anchor (#46484f)', color: '#46484f', share: '~26% area' },
    { label: 'L2 Hero Silhouette (#d4d4d8)', color: '#d4d4d8', share: '~15% area' },
  ],
};

/**
 * 1. NotanSquintDiagram
 * Interactive toggle between Full Detail, strict 3-Value Notan, and 4-Value Depth Separation.
 */
export function NotanSquintDiagram() {
  const [mode, setMode] = useState<NotanMode>('notan3');

  const modes: { id: NotanMode; label: string; note: string }[] = [
    {
      id: 'full',
      label: 'Full Detail',
      note: 'Continuous surface gradients, frosted glass refraction, micro-typography, and directional key falloff.',
    },
    {
      id: 'notan3',
      label: '3-Value Notan',
      note: 'Strict 3-value posterization (#1b1c20, #76787e, #e4e4e7) with zero alpha blends and preserved label contrast.',
    },
    {
      id: 'depth4',
      label: '4-Value Depth (L1–L4)',
      note: 'Separates L4 Backdrop (#27272a), L3 Plinth (#46484f), L2 Hero (#d4d4d8 / #141417), and L1 Frame (#0d0d0f).',
    },
  ];

  const activeNote = modes.find((m) => m.id === mode)?.note ?? '';
  const activeBudgets = NOTAN_BUDGETS[mode];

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
            aria-label="Notan squint diagram comparing full render, strict 3-value Notan, and 4-layer depth separation"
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
              <ellipse cx="220" cy="142" rx="135" ry="104" fill="#76787e" />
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

            {/* Grounded Cast Shadow (no opacity blend in notan3/depth4) */}
            <ellipse
              cx="308"
              cy="226"
              rx="66"
              ry="10"
              fill={mode === 'full' ? '#09090b' : mode === 'notan3' ? '#1b1c20' : '#0d0d0f'}
              opacity={mode === 'full' ? 0.85 : 1}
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

            {/* Label Anchor — crisp border & dark engraved anchor in notan3 so it never merges */}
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
              stroke={mode === 'notan3' ? '#76787e' : mode === 'depth4' ? '#a1a1aa' : 'none'}
              strokeWidth={mode === 'notan3' ? '1.5' : '1'}
            />
            {mode === 'full' ? (
              <>
                <line x1="260" y1="158" x2="300" y2="158" stroke="#18181b" strokeWidth="2.5" />
                <line x1="264" y1="168" x2="296" y2="168" stroke="#52525b" strokeWidth="1.2" />
                <line x1="268" y1="178" x2="292" y2="178" stroke="#71717a" strokeWidth="1" />
              </>
            ) : (
              <>
                <rect
                  x="259"
                  y="154"
                  width="42"
                  height="5"
                  rx="1"
                  fill={mode === 'notan3' ? '#1b1c20' : '#141417'}
                />
                <rect
                  x="265"
                  y="165"
                  width="30"
                  height="3"
                  rx="1"
                  fill={mode === 'notan3' ? '#76787e' : '#71717a'}
                />
                <rect
                  x="269"
                  y="174"
                  width="22"
                  height="2.5"
                  rx="1"
                  fill={mode === 'notan3' ? '#76787e' : '#71717a'}
                />
              </>
            )}

            {/* Flacon Neck & Matte-Black Cap with Rim Bracket */}
            <rect
              x="266"
              y="92"
              width="28"
              height="16"
              fill={mode === 'full' ? '#a1a1aa' : mode === 'notan3' ? '#76787e' : '#71717a'}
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
            {/* Surgical Cap Rim Bracket — strict solid values in notan3 */}
            <line
              x1="259"
              y1="58"
              x2="259"
              y2="92"
              stroke="#e4e4e7"
              strokeWidth={mode === 'full' ? '1.8' : '2.2'}
              opacity={mode === 'full' ? '0.85' : '1'}
            />
            <line
              x1="301"
              y1="58"
              x2="301"
              y2="92"
              stroke={mode === 'notan3' ? '#76787e' : '#e4e4e7'}
              strokeWidth="1.2"
              opacity={mode === 'full' ? '0.55' : '1'}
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
            {activeBudgets.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-2 text-fd-foreground">
                  <span
                    className="inline-block h-3 w-3 shrink-0 rounded-sm border border-fd-border"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.label}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-fd-muted-foreground">
                  {item.share}
                </span>
              </div>
            ))}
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

// Build exact exponential 2^EV curve against log-stop X axis (x = 290 + EV * 44, y = 250 - L * 210)
function buildLinearExponentialPath(): string {
  const pts: string[] = [];
  const maxEv = Math.log2(1 / 0.18); // +2.4739 EV -> L_scene = 1.0 at x = 398.85
  for (let ev = -5.0; ev <= maxEv; ev += 0.12) {
    const x = 290 + ev * 44;
    const lum = 0.18 * Math.pow(2, ev);
    const y = 250 - lum * 210;
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const xClip = 290 + maxEv * 44;
  pts.push(`L ${xClip.toFixed(1)},40.0`);
  pts.push('L 595.0,40.0');
  return pts.join(' ');
}

function buildAces2LinearDisplayPath(): string {
  // Analytical sigmoidal tone scale in linear display luminance [0, 1]:
  // Maps 0.18 scene gray (EV=0) accurately to ~0.10 linear display luminance (y = 229.0)
  // and compresses smoothly along an extended highlight shoulder without clipping at +2.47 EV.
  const pts: string[] = [];
  for (let ev = -5.0; ev <= 6.9; ev += 0.15) {
    const x = 290 + ev * 44;
    const sceneLum = 0.18 * Math.pow(2, ev);
    // Smooth sigmoidal compression: y = L^p / (L^p + k) calibrated so L=0.18 -> ~0.100
    const p = 1.15;
    const k = 1.253; // 0.18^1.15 / (0.18^1.15 + 1.253) = 0.1393 / 1.3923 ≈ 0.100
    const displayLum = Math.pow(sceneLum, p) / (Math.pow(sceneLum, p) + k);
    const y = 250 - displayLum * 210;
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function buildAces1LinearDisplayPath(): string {
  // Legacy ACES 1.x has a slightly steeper midtone slope and firmer shoulder compression
  const pts: string[] = [];
  for (let ev = -5.0; ev <= 6.9; ev += 0.15) {
    const x = 290 + ev * 44;
    const sceneLum = 0.18 * Math.pow(2, ev);
    const p = 1.38;
    const k = 0.84;
    const displayLum = Math.pow(sceneLum, p) / (Math.pow(sceneLum, p) + k);
    const y = 250 - displayLum * 210;
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const LINEAR_EXP_PATH = buildLinearExponentialPath();
const ACES2_PATH = buildAces2LinearDisplayPath();
const ACES1_PATH = buildAces1LinearDisplayPath();

/**
 * 3. AcesRolloffDiagram
 * SVG comparison of true exponential 2^EV Linear Radiance clipping vs ACES 1.x vs ACES 2.0 SDR shoulder.
 */
export function AcesRolloffDiagram() {
  const [highlight, setHighlight] = useState<CurveMode>('all');

  const buttons: { id: CurveMode; label: string }[] = [
    { id: 'all', label: 'Compare All' },
    { id: 'linear', label: 'Linear 2^EV Clip' },
    { id: 'aces2', label: 'ACES 2.0 SDR' },
  ];

  const zones = [
    { label: 'Z I', x: 114 },
    { label: 'Z III', x: 202 },
    { label: 'Z V (18%)', x: 290 },
    { label: 'Z VII', x: 378 },
    { label: 'Z IX', x: 466 },
    { label: 'Z X+', x: 554 },
  ];

  return (
    <VisualDiagramFrame
      title="Scene-Linear Radiance (2^EV) vs. ACES 2.0 SDR Sigmoidal Rolloff"
      subtitle="True exponential 2^EV radiance plotted against logarithmic exposure stops (Zones 0–X+) onto linear SDR display luminance (0.0–1.0)"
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
          viewBox="0 0 640 316"
          className="block h-auto w-full"
          role="img"
          aria-label="Tone curve comparison plotting true exponential 2^EV linear radiance clipping at +2.47 EV against ACES 1.x and ACES 2.0 SDR sigmoidal shoulder rolloff"
        >
          {/* Horizontal grid lines (linear display luminance 0.0 to 1.0) */}
          {[0, 0.25, 0.5, 0.75, 1.0].map((v) => {
            const y = 250 - v * 210;
            return (
              <g key={v}>
                <line x1="70" y1={y} x2="598" y2={y} stroke="#27272a" strokeWidth="1" />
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

          {/* Zone vertical guides (1 stop = 44 px) */}
          {zones.map((z) => (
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
          <line x1="70" y1="40" x2="598" y2="40" stroke="#ef4444" strokeWidth="1" strokeDasharray="5 4" opacity="0.55" />
          <text x="595" y="31" textAnchor="end" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#f87171">
            SDR Display Ceiling (1.0 / 100 nits)
          </text>

          {/* True exponential 2^EV Linear Scene Radiance (Hard Clip at +2.47 EV / x=398.9) */}
          <path
            d={LINEAR_EXP_PATH}
            fill="none"
            stroke="#f87171"
            strokeWidth={highlight === 'linear' ? '3' : '2'}
            strokeDasharray="6 4"
            opacity={highlight === 'aces2' ? 0.25 : 0.92}
          />

          {/* ACES 1.x Reference */}
          <path
            d={ACES1_PATH}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.8"
            opacity={highlight === 'all' ? 0.65 : 0.2}
          />

          {/* ACES 2.0 SDR Sigmoidal Curve */}
          <path
            d={ACES2_PATH}
            fill="none"
            stroke="#fafafa"
            strokeWidth={highlight === 'aces2' ? '3.2' : '2.6'}
            opacity={highlight === 'linear' ? 0.25 : 1}
          />

          {/* 18% Middle Gray Anchor Markers at Z V (x=290) */}
          <circle
            cx="290"
            cy="212.2"
            r="4"
            fill="#f87171"
            stroke="#0f1013"
            strokeWidth="1.2"
            opacity={highlight === 'aces2' ? 0.35 : 1}
          />
          <text
            x="278"
            y="206"
            textAnchor="end"
            fontSize="9"
            fontFamily="ui-monospace, monospace"
            fill="#fca5a5"
            opacity={highlight === 'aces2' ? 0.35 : 1}
          >
            Linear Z V = 0.18
          </text>

          <circle
            cx="290"
            cy="229"
            r="4.5"
            fill="#fafafa"
            stroke="#0f1013"
            strokeWidth="1.5"
            opacity={highlight === 'linear' ? 0.35 : 1}
          />
          <text
            x="300"
            y="236"
            fontSize="9.5"
            fontFamily="ui-monospace, monospace"
            fill="#e4e4e7"
            opacity={highlight === 'linear' ? 0.35 : 1}
          >
            ACES 2.0 Z V ≈ 0.10 L (~35–38% sRGB)
          </text>

          {/* Hard Clipping Callout at +2.47 EV (Z VII+) */}
          <circle cx="398.9" cy="40" r="4.5" fill="#f87171" />
          <text x="394" y="23" textAnchor="end" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
            2^EV clips at Z VII+ (+2.47 EV)
          </text>

          {/* Shoulder Retention Callout */}
          <rect x="448" y="138" width="146" height="44" rx="6" fill="#18181b" stroke="#3f3f46" />
          <text x="458" y="156" fontSize="10" fontWeight="600" fill="#fafafa">
            ACES 2.0 Shoulder
          </text>
          <text x="458" y="171" fontSize="9.5" fill="#a1a1aa">
            Preserves Z VIII–X+ specular rolloff
          </text>

          {/* Axes Titles */}
          <text x="335" y="298" textAnchor="middle" fontSize="10.5" fill="#a1a1aa">
            Scene-Referred Logarithmic Exposure Stops (Ansel Adams Zones · 1 stop/division)
          </text>
          <text
            x="20"
            y="145"
            textAnchor="middle"
            fontSize="10.5"
            fill="#a1a1aa"
            transform="rotate(-90 20 145)"
          >
            Linear Display Luminance (SDR)
          </text>
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-fd-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-5 bg-[#fafafa]" /> ACES 2.0 SDR (Sigmoidal Shoulder)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-5 bg-[#94a3b8]" /> ACES 1.x (Steeper Mid Contrast)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-5 border-t-2 border-dashed border-[#f87171]" /> Exponential 2^EV Linear Clip (+2.47 EV)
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

          {/* L2 Hero Object (Golden-ratio off-center) */}
          <ellipse cx="290" cy="222" rx="74" ry="10" fill="#09090b" opacity="0.7" />
          <rect x="220" y="88" width="90" height="130" rx="8" fill="#e4e4e7" />
          <rect x="234" y="114" width="62" height="68" rx="2" fill="#fafafa" stroke="#d4d4d8" />
          <rect x="244" y="54" width="42" height="34" rx="3" fill="#141417" />
          <line x1="245" y1="56" x2="245" y2="86" stroke="#f4f4f5" strokeWidth="1.8" />

          {/* Secondary Accent Element (Prop / Dropper) */}
          <rect x="355" y="168" width="38" height="50" rx="4" fill="#9ca3af" />

          {/* L1 Foreground Dark Framing Vignette */}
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
                d="M 265,148 C 365,110 495,70 607,26"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              {/* Arrowhead aligned cleanly along top-right tangent (117, -46) */}
              <polygon points="618,22 603.9,21.7 607.9,31.9" fill="#ef4444" />
              <circle cx="265" cy="148" r="5" fill="#f59e0b" />
              <text x="200" y="148" textAnchor="end" fontSize="10.5" fill="#fca5a5">
                1. Initial Fixation
              </text>
              <text x="580" y="68" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#fca5a5">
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

type TangentMode = 'tangents' | 'clean' | 'lightOnDark' | 'darkOnLight' | 'counterchange';

/**
 * 5. TangentAndPolarityDiagram
 * Interactive comparison of 5 Deadly Tangents vs Clean Separation & Figure-Ground Polarity modes.
 */
export function TangentAndPolarityDiagram() {
  const [mode, setMode] = useState<TangentMode>('tangents');

  const controls: { id: TangentMode; label: string }[] = [
    { id: 'tangents', label: '5 Deadly Tangents' },
    { id: 'clean', label: 'Clean Separation' },
    { id: 'lightOnDark', label: 'Light-on-Dark' },
    { id: 'darkOnLight', label: 'Dark-on-Light' },
    { id: 'counterchange', label: 'Counterchange' },
  ];

  return (
    <VisualDiagramFrame
      title="Visual Tangents & Figure-Ground Polarity"
      subtitle="Diagnose the 5 spatial tangents that flatten depth and compare clean figure-ground polarity strategies"
      controls={controls.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => setMode(c.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            mode === c.id
              ? 'border-fd-foreground bg-fd-foreground text-fd-background'
              : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          {c.label}
        </button>
      ))}
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        {mode === 'tangents' ? (
          <svg
            viewBox="0 0 640 330"
            className="block h-auto w-full"
            role="img"
            aria-label="Diagram illustrating five deadly visual tangents: horizon-neck kiss, Zone I cap merger, border graze, corner pin, and aligned edge stripe"
          >
            {/* 1. Horizon-Neck Kiss */}
            <g transform="translate(14,14)">
              <rect width="194" height="144" rx="6" fill="#18191e" stroke="#27272a" />
              <rect x="0" y="64" width="194" height="80" rx="0" fill="#2a2c34" />
              <line x1="0" y1="64" x2="194" y2="64" stroke="#ef4444" strokeWidth="1.5" />
              <rect x="74" y="64" width="46" height="62" rx="4" fill="#d4d4d8" />
              <rect x="85" y="40" width="24" height="24" rx="2" fill="#27272a" stroke="#71717a" />
              <circle cx="97" cy="64" r="14" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="10" y="20" fontSize="10" fontWeight="600" fill="#fca5a5">
                1. Horizon–Neck Kiss
              </text>
              <text x="10" y="136" fontSize="9" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Horizon slices neck seam
              </text>
            </g>

            {/* 2. Zone I Cap Merger */}
            <g transform="translate(223,14)">
              <rect width="194" height="144" rx="6" fill="#111215" stroke="#27272a" />
              <rect x="0" y="96" width="194" height="48" fill="#262830" />
              <rect x="74" y="66" width="46" height="58" rx="4" fill="#d4d4d8" />
              {/* Cap matches backdrop #111215 with no rim */}
              <rect x="84" y="40" width="26" height="26" rx="2" fill="#111215" />
              <circle cx="97" cy="52" r="16" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="10" y="20" fontSize="10" fontWeight="600" fill="#fca5a5">
                2. Zone I Cap Merger
              </text>
              <text x="10" y="136" fontSize="9" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Zero rim separation on Z I cap
              </text>
            </g>

            {/* 3. Border Graze */}
            <g transform="translate(432,14)">
              <rect width="194" height="144" rx="6" fill="#18191e" stroke="#ef4444" strokeWidth="1.3" />
              <rect x="0" y="96" width="194" height="48" fill="#2a2c34" />
              <rect x="74" y="31" width="46" height="90" rx="4" fill="#d4d4d8" />
              {/* Cap nearly touches top border (y=2) */}
              <rect x="84" y="3" width="26" height="28" rx="2" fill="#27272a" stroke="#71717a" />
              <circle cx="97" cy="5" r="12" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="10" y="20" fontSize="10" fontWeight="600" fill="#fca5a5">
                3. Border Graze (1–3 mm)
              </text>
              <text x="10" y="136" fontSize="9" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Cap tension pinches top edge
              </text>
            </g>

            {/* 4. 45-degree Corner Pin */}
            <g transform="translate(14,172)">
              <rect width="298" height="144" rx="6" fill="#18191e" stroke="#27272a" />
              <rect x="0" y="98" width="298" height="46" fill="#2a2c34" />
              <rect x="88" y="48" width="42" height="72" rx="4" fill="#d4d4d8" />
              <rect x="97" y="26" width="24" height="22" rx="2" fill="#27272a" />
              {/* Stem / shadow pointing straight to bottom-right vertex */}
              <line x1="130" y1="112" x2="298" y2="144" stroke="#ef4444" strokeWidth="2.5" />
              <line x1="205" y1="68" x2="298" y2="0" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
              <circle cx="295" cy="141" r="10" fill="none" stroke="#ef4444" strokeWidth="1.6" />
              <text x="12" y="22" fontSize="10" fontWeight="600" fill="#fca5a5">
                4. Corner-Pinning Vector
              </text>
              <text x="12" y="135" fontSize="9" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Shadow or prop line terminates directly into corner vertex
              </text>
            </g>

            {/* 5. Aligned Edge Stripe */}
            <g transform="translate(328,172)">
              <rect width="298" height="144" rx="6" fill="#18191e" stroke="#27272a" />
              <rect x="0" y="98" width="298" height="46" fill="#2a2c34" />
              {/* Background stone slab stops at exact x=172 as bottle right edge */}
              <rect x="28" y="24" width="144" height="74" fill="#323540" />
              <rect x="128" y="54" width="44" height="68" rx="4" fill="#d4d4d8" />
              <rect x="138" y="34" width="24" height="20" rx="2" fill="#27272a" />
              <line x1="172" y1="18" x2="172" y2="128" stroke="#ef4444" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x="184" y="34" fontSize="10" fontWeight="600" fill="#fca5a5">
                5. Aligned Edge
              </text>
              <text x="184" y="50" fontSize="9" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Slab &amp; bottle share
              </text>
              <text x="184" y="63" fontSize="9" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                exact X-coordinate
              </text>
            </g>
          </svg>
        ) : (
          <svg
            viewBox="0 0 640 300"
            className="block h-auto w-full"
            role="img"
            aria-label="Clean figure-ground polarity and tangent-free separation schematic"
          >
            {/* Backdrop per polarity mode */}
            {mode === 'darkOnLight' ? (
              <rect x="0" y="0" width="640" height="300" fill="#e4e4e7" />
            ) : mode === 'counterchange' ? (
              <>
                <rect x="0" y="0" width="320" height="300" fill="#15161a" />
                <rect x="320" y="0" width="320" height="300" fill="#52545e" />
                <defs>
                  <linearGradient id="vis-cc-bg" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#141519" />
                    <stop offset="48%" stopColor="#1c1e24" />
                    <stop offset="68%" stopColor="#6b6e78" />
                    <stop offset="100%" stopColor="#858893" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="640" height="300" fill="url(#vis-cc-bg)" />
              </>
            ) : (
              <rect x="0" y="0" width="640" height="300" fill="#16171c" />
            )}

            {/* Plinth / Horizon — positioned cleanly below neck & label */}
            <rect
              x="0"
              y="222"
              width="640"
              height="78"
              fill={mode === 'darkOnLight' ? '#d4d4d8' : '#2a2c34'}
            />
            <line
              x1="0"
              y1="222"
              x2="640"
              y2="222"
              stroke={mode === 'darkOnLight' ? '#a1a1aa' : '#464854'}
              strokeWidth="1"
            />

            {/* Offset architectural background slab in Clean Separation mode (never aligned with bottle X) */}
            {mode === 'clean' && (
              <rect x="70" y="54" width="160" height="168" fill="#20222a" />
            )}

            {/* Grounded shadow (clear of corner vertex) */}
            <ellipse
              cx="352"
              cy="236"
              rx="82"
              ry="10"
              fill={mode === 'darkOnLight' ? '#71717a' : '#09090b'}
              opacity={mode === 'darkOnLight' ? 0.55 : 0.8}
            />

            {/* Hero Flacon */}
            {mode === 'counterchange' ? (
              <>
                <defs>
                  <linearGradient id="vis-cc-hero" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f4f4f5" />
                    <stop offset="45%" stopColor="#d4d4d8" />
                    <stop offset="55%" stopColor="#32343b" />
                    <stop offset="100%" stopColor="#141418" />
                  </linearGradient>
                </defs>
                <rect x="275" y="102" width="90" height="130" rx="8" fill="url(#vis-cc-hero)" />
                <rect x="292" y="130" width="56" height="68" rx="2" fill="#e4e4e7" stroke="#71717a" />
              </>
            ) : mode === 'darkOnLight' ? (
              <>
                <rect x="275" y="102" width="90" height="130" rx="8" fill="#1b1c20" />
                <rect x="289" y="130" width="62" height="68" rx="2" fill="#27272a" stroke="#52525b" />
                <line x1="299" y1="154" x2="341" y2="154" stroke="#e4e4e7" strokeWidth="2.5" />
              </>
            ) : (
              <>
                <rect x="275" y="102" width="90" height="130" rx="8" fill="#e4e4e7" />
                <rect x="289" y="130" width="62" height="68" rx="2" fill="#fafafa" stroke="#d4d4d8" />
                <line x1="299" y1="154" x2="341" y2="154" stroke="#18181b" strokeWidth="2.5" />
              </>
            )}

            {/* Cap + Surgical Rim */}
            <rect x="305" y="86" width="30" height="16" fill={mode === 'darkOnLight' ? '#3f3f46' : '#a1a1aa'} />
            <rect x="297" y="50" width="46" height="36" rx="4" fill="#141417" />
            {mode !== 'darkOnLight' && (
              <line x1="298" y1="52" x2="298" y2="84" stroke="#fafafa" strokeWidth="2" />
            )}

            {/* Callout Badges */}
            {mode === 'clean' && (
              <g fontFamily="ui-monospace, monospace" fontSize="9.5" fill="#86efac">
                <line x1="320" y1="4" x2="320" y2="48" stroke="#4ade80" strokeWidth="1" strokeDasharray="3 2" />
                <text x="328" y="30">≥ 15% top clearance</text>
                <text x="380" y="72">1.5 px cap rim bracket</text>
                <text x="380" y="214">Horizon clears label &amp; neck</text>
                <text x="80" y="46">Offset slab edge (no alignment)</text>
              </g>
            )}
            {mode === 'lightOnDark' && (
              <g fontFamily="ui-monospace, monospace" fontSize="10" fill="#e4e4e7">
                <text x="20" y="28">POLARITY: LIGHT-ON-DARK</text>
                <text x="20" y="44" fill="#a1a1aa">Hero Zone VI–VIII vs Backdrop Zone I–II</text>
              </g>
            )}
            {mode === 'darkOnLight' && (
              <g fontFamily="ui-monospace, monospace" fontSize="10" fill="#18181b">
                <text x="20" y="28">POLARITY: DARK-ON-LIGHT</text>
                <text x="20" y="44" fill="#52525b">Hero Zone I–III vs Sweep Zone VIII–IX</text>
              </g>
            )}
            {mode === 'counterchange' && (
              <g fontFamily="ui-monospace, monospace" fontSize="10" fill="#e4e4e7">
                <text x="20" y="28">POLARITY: COUNTERCHANGE (CHIAROSCURO)</text>
                <text x="20" y="44" fill="#a1a1aa">Lit Flank (Z VIII) over Dark (Z II)</text>
                <text x="620" y="44" textAnchor="end" fill="#18181b">Shadow Flank (Z II) over Spill (Z V)</text>
              </g>
            )}
          </svg>
        )}
      </div>
    </VisualDiagramFrame>
  );
}

type ValueKeyMode = 'low' | 'mid' | 'high';

const VALUE_KEY_DATA: Record<
  ValueKeyMode,
  {
    title: string;
    subtitle: string;
    zones: number[]; // Z0..ZX percentages summing to 100
    dominantBand: string;
    bgHex: string;
    plinthHex: string;
    bodyHex: string;
    bodyShadowHex: string;
    capHex: string;
    capRimHex: string;
    labelHex: string;
    inkHex: string;
    contactHex: string;
  }
> = {
  low: {
    title: 'Low-Key (Nocturnal Luxury)',
    subtitle: '76% mass in Z 0–III · Focal anchor Z VII–IX · High sculpted drama',
    zones: [4, 24, 30, 18, 8, 5, 4, 3, 3, 1, 0],
    dominantBand: 'Z 0–III (76%)',
    bgHex: '#131418',
    plinthHex: '#1e2026',
    bodyHex: '#c4c4cc',
    bodyShadowHex: '#2e3038',
    capHex: '#0d0d10',
    capRimHex: '#fafafa',
    labelHex: '#e4e4e7',
    inkHex: '#18181b',
    contactHex: '#050507',
  },
  mid: {
    title: 'Mid-Key (Studio Editorial Standard)',
    subtitle: '66% mass in Z IV–VI · Balanced Z II anchor + Z VIII specular wrap',
    zones: [1, 4, 8, 12, 22, 26, 18, 5, 3, 1, 0],
    dominantBand: 'Z IV–VI (66%)',
    bgHex: '#4b4e57',
    plinthHex: '#636670',
    bodyHex: '#e4e4e7',
    bodyShadowHex: '#71747d',
    capHex: '#18191e',
    capRimHex: '#e4e4e7',
    labelHex: '#f4f4f5',
    inkHex: '#18181b',
    contactHex: '#0b0b0d',
  },
  high: {
    title: 'High-Key (Clinical Clarity)',
    subtitle: '70% mass in Z VII–IX · Mandatory Z I–II contact crease + dark ink anchor',
    zones: [1, 3, 4, 4, 5, 6, 7, 25, 28, 17, 0],
    dominantBand: 'Z VII–IX (70%)',
    bgHex: '#dcdce0',
    plinthHex: '#ececef',
    bodyHex: '#fafafa',
    bodyShadowHex: '#b4b5bd',
    capHex: '#1c1d22',
    capRimHex: '#ffffff',
    labelHex: '#ffffff',
    inkHex: '#111114',
    contactHex: '#141418',
  },
};

const ZONE_SWATCHES = [
  '#09090b',
  '#141418',
  '#222329',
  '#34363e',
  '#4c4f59',
  '#6c6f7a',
  '#8c8f99',
  '#aeb0b8',
  '#cfcfd5',
  '#ececef',
  '#ffffff',
];

const ZONE_LABELS = ['Z 0', 'Z I', 'Z II', 'Z III', 'Z IV', 'Z V', 'Z VI', 'Z VII', 'Z VIII', 'Z IX', 'Z X'];

/**
 * 6. ValueKeyHistogramDiagram
 * Interactive Low-Key, Mid-Key, and High-Key Zone 0–X histogram + live 2D packshot tonal preview.
 */
export function ValueKeyHistogramDiagram() {
  const [keyMode, setKeyMode] = useState<ValueKeyMode>('low');
  const d = VALUE_KEY_DATA[keyMode];

  return (
    <VisualDiagramFrame
      title="Value Keys & Zone 0–X Area Distribution"
      subtitle="Compare Low-Key, Mid-Key, and High-Key pixel massing alongside the live packshot tonal anchor"
      controls={[
        { id: 'low' as const, label: 'Low-Key' },
        { id: 'mid' as const, label: 'Mid-Key (Studio)' },
        { id: 'high' as const, label: 'High-Key' },
      ].map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => setKeyMode(b.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            keyMode === b.id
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
          viewBox="0 0 640 300"
          className="block h-auto w-full"
          role="img"
          aria-label="Interactive Zone 0 to X histogram and packshot silhouette comparing low-key, mid-key, and high-key lighting"
        >
          {/* Left Panel: Zone 0-X Histogram */}
          <text x="20" y="26" fontSize="11" fontWeight="600" fill="#fafafa">
            {d.title}
          </text>
          <text x="20" y="42" fontSize="9.5" fill="#a1a1aa">
            {d.subtitle}
          </text>

          {/* Horizontal baseline & grid */}
          {[0, 10, 20, 30].map((pct) => {
            const y = 236 - pct * 5.2;
            return (
              <g key={pct}>
                <line x1="38" y1={y} x2="394" y2={y} stroke="#222328" strokeWidth="1" />
                <text x="32" y={y + 3} textAnchor="end" fontSize="9" fontFamily="ui-monospace, monospace" fill="#71717a">
                  {pct}%
                </text>
              </g>
            );
          })}

          {d.zones.map((pct, i) => {
            const barW = 24;
            const gap = 8;
            const x = 44 + i * (barW + gap);
            const h = Math.max(2, pct * 5.2);
            const y = 236 - h;
            return (
              <g key={ZONE_LABELS[i]}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  rx="2"
                  fill={ZONE_SWATCHES[i]}
                  stroke="#3f3f46"
                  strokeWidth="0.8"
                />
                {pct > 0 && (
                  <text
                    x={x + barW / 2}
                    y={y - 5}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="ui-monospace, monospace"
                    fill="#d4d4d8"
                  >
                    {pct}%
                  </text>
                )}
                <text
                  x={x + barW / 2}
                  y="252"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="ui-monospace, monospace"
                  fill="#a1a1aa"
                >
                  {ZONE_LABELS[i]}
                </text>
              </g>
            );
          })}

          <rect x="44" y="266" width="344" height="22" rx="4" fill="#18191e" stroke="#27272a" />
          <text x="54" y="280" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#e4e4e7">
            Dominant Mass: {d.dominantBand} · Zone X Clip: 0%
          </text>

          {/* Right Panel: Live 2D Packshot Silhouette */}
          <g transform="translate(414,16)">
            <rect x="0" y="0" width="210" height="268" rx="8" fill={d.bgHex} stroke="#27272a" />
            <rect x="0" y="196" width="210" height="72" rx="0" fill={d.plinthHex} />
            <line x1="0" y1="196" x2="210" y2="196" stroke="#71717a" strokeOpacity="0.35" strokeWidth="1" />

            {/* Cast Shadow */}
            <ellipse cx="122" cy="204" rx="48" ry="7" fill={d.contactHex} opacity="0.45" />
            {/* Mandatory Zone I Contact Occlusion Seam */}
            <ellipse cx="105" cy="202" rx="34" ry="3.5" fill={d.contactHex} />

            {/* Flacon Body */}
            <rect x="71" y="96" width="68" height="106" rx="7" fill={d.bodyHex} stroke="#71717a" strokeOpacity="0.4" />
            <rect x="115" y="96" width="24" height="106" rx="4" fill={d.bodyShadowHex} />

            {/* Label */}
            <rect x="81" y="122" width="48" height="54" rx="2" fill={d.labelHex} stroke="#a1a1aa" strokeWidth="0.8" />
            <rect x="90" y="140" width="30" height="4" rx="1" fill={d.inkHex} />
            <rect x="94" y="149" width="22" height="2.5" rx="1" fill={d.inkHex} opacity="0.6" />

            {/* Cap */}
            <rect x="94" y="82" width="22" height="14" fill="#71717a" />
            <rect x="88" y="50" width="34" height="32" rx="3" fill={d.capHex} />
            <line x1="89" y1="52" x2="89" y2="80" stroke={d.capRimHex} strokeWidth="1.8" />

            {/* High-Key Contact Callout */}
            {keyMode === 'high' && (
              <g>
                <line x1="105" y1="204" x2="105" y2="232" stroke="#18181b" strokeWidth="1" />
                <rect x="20" y="232" width="170" height="24" rx="4" fill="#18181b" />
                <text x="105" y="247" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fafafa">
                  Z I Contact Anchor Prevents Floating
                </text>
              </g>
            )}
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

type LightingPreset = 'matteCap' | 'frostedGlass' | 'clearGlass' | 'hotFoil';

/**
 * 7. PackshotLightingPlotDiagram
 * Top-down lighting azimuth plot + side elevation / resulting wrap preview for 4 packshot materials.
 */
export function PackshotLightingPlotDiagram() {
  const [preset, setPreset] = useState<LightingPreset>('matteCap');
  const [glassField, setGlassField] = useState<'bright' | 'dark'>('bright');

  const presets: { id: LightingPreset; label: string }[] = [
    { id: 'matteCap', label: 'Matte / Piano-Black Cap' },
    { id: 'frostedGlass', label: 'Frosted Glass Wrap' },
    { id: 'clearGlass', label: 'Clear Glass (Bright / Dark-Field)' },
    { id: 'hotFoil', label: 'Hot Foil / Deboss' },
  ];

  return (
    <VisualDiagramFrame
      title="Packshot Lighting Plot (Top-Down Azimuths & Elevation)"
      subtitle="Exact studio geometry: ±105°–125° rim brackets, 45°–65° key scrims, negative fill, and θi = θr reflection vectors"
      controls={
        <>
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPreset(p.id)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                preset === p.id
                  ? 'border-fd-foreground bg-fd-foreground text-fd-background'
                  : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {p.label}
            </button>
          ))}
          {preset === 'clearGlass' && (
            <button
              type="button"
              onClick={() => setGlassField((f) => (f === 'bright' ? 'dark' : 'bright'))}
              className="rounded-md border border-amber-500/60 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300"
            >
              Switch: {glassField === 'bright' ? 'Bright-Field' : 'Dark-Field'}
            </button>
          )}
        </>
      }
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 330"
          className="block h-auto w-full"
          role="img"
          aria-label="Top-down and side-elevation lighting diagram for matte black caps, frosted glass, clear glass, and hot foil"
        >
          {/* Left Panel: Top-Down Floor Plan (center at 195, 165) */}
          <rect x="14" y="14" width="362" height="302" rx="8" fill="#14151a" stroke="#27272a" />
          <text x="26" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
            TOP-DOWN PLAN (AZIMUTH)
          </text>

          {/* Azimuth reference circle */}
          <circle cx="195" cy="165" r="106" fill="none" stroke="#27272a" strokeDasharray="3 3" />
          <line x1="195" y1="45" x2="195" y2="285" stroke="#222328" strokeWidth="1" />
          <line x1="75" y1="165" x2="315" y2="165" stroke="#222328" strokeWidth="1" />

          {/* Camera at 0° bottom */}
          <rect x="177" y="274" width="36" height="22" rx="3" fill="#27272a" stroke="#a1a1aa" />
          <rect x="188" y="266" width="14" height="8" fill="#52525b" />
          <text x="195" y="308" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
            CAM (0° · 85–135 mm)
          </text>

          {/* Subject Geometry: Cylinder for round bottles, rotated facet for hotFoil */}
          {preset === 'hotFoil' ? (
            <g transform="rotate(-20 195 165)">
              <rect
                x="175"
                y="143"
                width="40"
                height="44"
                rx="3"
                fill="#27272a"
                stroke="#fafafa"
                strokeWidth="1.5"
              />
              <rect x="181" y="184" width="28" height="3.5" rx="1" fill="#fbbf24" />
            </g>
          ) : (
            <circle
              cx="195"
              cy="165"
              r="22"
              fill={preset === 'matteCap' ? '#18181b' : preset === 'clearGlass' ? '#27272a' : '#d4d4d8'}
              stroke="#fafafa"
              strokeWidth="1.5"
            />
          )}

          {preset === 'matteCap' && (
            <g>
              {/* Primary Key Rim Strip at -115° (left rear) */}
              <rect
                x="84"
                y="94"
                width="10"
                height="52"
                rx="2"
                fill="#fafafa"
                transform="rotate(-25 89 120)"
              />
              <text x="40" y="96" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fde68a">
                Key Rim (-115°)
              </text>
              <text x="40" y="108" fontSize="8.5" fill="#a1a1aa">
                Zone VIII strip
              </text>

              {/* Secondary Rim at +115° (-1.5 stops) */}
              <rect
                x="296"
                y="94"
                width="10"
                height="52"
                rx="2"
                fill="#94a3b8"
                transform="rotate(25 301 120)"
              />
              <text x="275" y="94" fontSize="9" fontFamily="ui-monospace, monospace" fill="#cbd5e1">
                Fill Rim (+115°)
              </text>
              <text x="275" y="106" fontSize="8.5" fill="#71717a">
                -1.5 to -2 stops
              </text>

              {/* Negative Fill Black Flags blocking front face */}
              <line x1="138" y1="215" x2="252" y2="215" stroke="#09090b" strokeWidth="5" />
              <line x1="138" y1="215" x2="252" y2="215" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 2" />
              <text x="195" y="232" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                Negative Fill Flags (protects Z I core)
              </text>

              {/* Outward normal at grazing tangent (177, 177) + θi = θr reflection ray */}
              <line x1="195" y1="165" x2="163" y2="186" stroke="#71717a" strokeWidth="1.2" strokeDasharray="2 2" />
              <path d="M 94,122 L 177,177 L 195,266" fill="none" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="4 3" />
            </g>
          )}

          {preset === 'frostedGlass' && (
            <g>
              {/* Wide Diffused Scrim + Key Strip at -55° */}
              <line x1="78" y1="158" x2="128" y2="225" stroke="#94a3b8" strokeWidth="3" />
              <rect x="64" y="176" width="12" height="58" rx="2" fill="#fafafa" transform="rotate(-38 70 205)" />
              <text x="28" y="156" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fde68a">
                Key Strip + Scrim
              </text>
              <text x="28" y="168" fontSize="8.5" fill="#a1a1aa">
                45°–65° feathered wrap
              </text>

              {/* Cropped Internal Backlight Card */}
              <rect x="171" y="64" width="48" height="8" rx="2" fill="#fde68a" />
              <text x="195" y="55" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fde68a">
                Cropped Backlight Card
              </text>

              {/* Opposite Black Anchor Flag */}
              <line x1="274" y1="125" x2="274" y2="215" stroke="#ef4444" strokeWidth="3" />
              <text x="280" y="170" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                Black Anchor Flag
              </text>
              <line x1="195" y1="165" x2="171" y2="196" stroke="#71717a" strokeWidth="1.2" strokeDasharray="2 2" />
              <path d="M 76,200 L 182,183 L 195,266" fill="none" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="4 3" />
            </g>
          )}

          {preset === 'clearGlass' && (
            <g>
              {glassField === 'bright' ? (
                <>
                  {/* Bright-Field: Wide white scrim behind bottle + black side cutters */}
                  <rect x="135" y="66" width="120" height="10" rx="2" fill="#fafafa" />
                  <text x="195" y="56" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fafafa">
                    Bright-Field Backlit Scrim (Z VIII)
                  </text>
                  <line x1="125" y1="68" x2="125" y2="112" stroke="#ef4444" strokeWidth="4" />
                  <line x1="265" y1="68" x2="265" y2="112" stroke="#ef4444" strokeWidth="4" />
                  <text x="58" y="96" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                    Black Cutters
                  </text>
                  <text x="195" y="120" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
                    Refracts dark glass contours on bright field
                  </text>
                </>
              ) : (
                <>
                  {/* Dark-Field: Black flag directly behind bottle + 2 bright side strips */}
                  <rect x="145" y="66" width="100" height="10" rx="2" fill="#09090b" stroke="#ef4444" strokeWidth="1.2" />
                  <text x="195" y="56" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                    Dark-Field Center Flag (Z I)
                  </text>
                  <rect x="92" y="88" width="10" height="60" rx="2" fill="#fafafa" transform="rotate(-28 97 118)" />
                  <rect x="288" y="88" width="10" height="60" rx="2" fill="#fafafa" transform="rotate(28 293 118)" />
                  <text x="195" y="120" textAnchor="middle" fontSize="8.5" fill="#fde68a">
                    Side strips refract glowing white rim outlines
                  </text>
                </>
              )}
            </g>
          )}

          {preset === 'hotFoil' && (
            <g>
              {/* Family of Angles reflection card at +40° targeting -20° rotated front foil facet */}
              <rect x="241" y="250" width="36" height="9" rx="2" fill="#fbbf24" transform="rotate(-50 259 255)" />
              <text x="358" y="226" textAnchor="end" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fde68a">
                Foil Bounce Card (+40°)
              </text>
              {/* Outward normal (+20° down-right) + θi = 20° = θr reflection rays */}
              <line x1="202" y1="186" x2="223" y2="244" stroke="#71717a" strokeWidth="1.2" strokeDasharray="2 2" />
              <path d="M 259,255 L 202,186 L 195,266" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
              <text x="230" y="172" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fde68a">
                θi = 20° = θr
              </text>
              <text x="230" y="184" fontSize="8" fill="#a1a1aa">
                (Family of Angles)
              </text>
              {/* Quiet matte label scrim opposite */}
              <rect x="98" y="185" width="38" height="10" rx="2" fill="#71717a" transform="rotate(42 117 190)" />
              <text x="26" y="170" fontSize="8.5" fill="#a1a1aa">
                Soft Label Cradle Fill
              </text>
            </g>
          )}

          {/* Right Panel: Resulting Material Read & Elevation Note */}
          <rect x="388" y="14" width="238" height="302" rx="8" fill="#14151a" stroke="#27272a" />
          <text x="400" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
            RESULTING TONAL READ
          </text>

          {/* Preview backdrop */}
          <rect
            x="408"
            y="48"
            width="198"
            height="196"
            rx="6"
            fill={preset === 'clearGlass' && glassField === 'bright' ? '#d4d4d8' : '#111216'}
            stroke="#27272a"
          />

          {preset === 'matteCap' && (
            <g>
              <rect x="462" y="76" width="90" height="130" rx="6" fill="#18181b" />
              <line x1="464" y1="80" x2="464" y2="202" stroke="#fafafa" strokeWidth="2.5" />
              <line x1="550" y1="80" x2="550" y2="202" stroke="#71717a" strokeWidth="1.2" />
              <line x1="466" y1="77" x2="548" y2="77" stroke="#52525b" strokeWidth="2" />
              <text x="507" y="228" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#e4e4e7">
                1.5–3 px Z VIII Rim + Z I Core
              </text>
            </g>
          )}

          {preset === 'frostedGlass' && (
            <g>
              <defs>
                <linearGradient id="vis-plot-frost" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fafafa" />
                  <stop offset="30%" stopColor="#d4d4d8" />
                  <stop offset="72%" stopColor="#71717a" />
                  <stop offset="100%" stopColor="#1f2026" />
                </linearGradient>
              </defs>
              <rect x="462" y="68" width="90" height="142" rx="8" fill="url(#vis-plot-frost)" />
              <ellipse cx="507" cy="145" rx="22" ry="34" fill="#fde68a" opacity="0.22" />
              <text x="507" y="228" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#e4e4e7">
                Smooth Wrap + Internal Glow
              </text>
            </g>
          )}

          {preset === 'clearGlass' && (
            <g>
              <rect
                x="462"
                y="68"
                width="90"
                height="142"
                rx="8"
                fill={glassField === 'bright' ? '#e4e4e7' : '#14151a'}
                stroke={glassField === 'bright' ? '#18181b' : '#fafafa'}
                strokeWidth="3.5"
              />
              <rect
                x="470"
                y="138"
                width="74"
                height="56"
                rx="3"
                fill={glassField === 'bright' ? '#f59e0b' : '#b45309'}
                opacity="0.45"
              />
              <text
                x="507"
                y="228"
                textAnchor="middle"
                fontSize="9"
                fontFamily="ui-monospace, monospace"
                fill={glassField === 'bright' ? '#18181b' : '#e4e4e7'}
              >
                {glassField === 'bright' ? 'Dark Refractive Edges' : 'Glowing White Rim Lines'}
              </text>
            </g>
          )}

          {preset === 'hotFoil' && (
            <g>
              <rect x="456" y="68" width="102" height="142" rx="6" fill="#27272a" />
              <rect x="468" y="96" width="78" height="86" rx="2" fill="#18191e" stroke="#52525b" />
              <defs>
                <linearGradient id="vis-foil-sheen" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="50%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#fef3c7" />
                </linearGradient>
              </defs>
              <text x="507" y="138" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="2" fill="url(#vis-foil-sheen)">
                SERUM
              </text>
              <line x1="482" y1="150" x2="532" y2="150" stroke="#9ca3af" strokeWidth="1.2" />
              <text x="507" y="228" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fde68a">
                Uniform Z VII–VIII Foil Sheen
              </text>
            </g>
          )}

          <text x="408" y="268" fontSize="9.5" fill="#d4d4d8">
            {preset === 'matteCap' && '• Keep 75–85% of cap face in Zone I–II'}
            {preset === 'frostedGlass' && '• Feather key scrim toward bottle shoulder'}
            {preset === 'clearGlass' && '• Crop background card tighter than frame'}
            {preset === 'hotFoil' && '• Aim card along foil normal reflection ray'}
          </text>
          <text x="408" y="284" fontSize="9.5" fill="#a1a1aa">
            {preset === 'matteCap' && '• Overhead soft card kisses top bevel'}
            {preset === 'frostedGlass' && '• Flag opposite edge for crisp outline'}
            {preset === 'clearGlass' && '• Zero frontal fill to avoid milky glass'}
            {preset === 'hotFoil' && '• Keep matte label paper glare-free'}
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

type ArmatureMode = 'phi' | 'dynamic' | 'crop' | 'edges';

/**
 * 8. ArmatureAndCropDiagram
 * Interactive toggle for Phi Grid, Dynamic Symmetry (sqrt(2)), Multi-Aspect Crop Safety, and 4 Edge Types.
 */
export function ArmatureAndCropDiagram() {
  const [mode, setMode] = useState<ArmatureMode>('phi');

  const controls: { id: ArmatureMode; label: string }[] = [
    { id: 'phi', label: 'Phi Grid (1:1.618)' },
    { id: 'dynamic', label: 'Dynamic Symmetry (√2)' },
    { id: 'crop', label: 'Multi-Aspect Crop (1:1 / 4:5 / 16:9)' },
    { id: 'edges', label: '4 Edge Types (Bords)' },
  ];

  return (
    <VisualDiagramFrame
      title="Compositional Armatures, Multi-Aspect Crop Safety & Edge Taxonomy"
      subtitle="Align focal mass to Phi / Dynamic Symmetry axes, protect 1:1–16:9 reframing, and mix all 4 edge classes"
      controls={controls.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => setMode(c.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            mode === c.id
              ? 'border-fd-foreground bg-fd-foreground text-fd-background'
              : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          {c.label}
        </button>
      ))}
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 320"
          className="block h-auto w-full"
          role="img"
          aria-label="Compositional armature showing Phi grid, root-2 dynamic symmetry diagonals, multi-aspect crop safety, and 4 edge types"
        >
          {/* Canvas area: 16:9 frame (x: 40..600, width=560; y: 15..305, height=290) -> ~1.93:1 / 16:9 */}
          <rect x="40" y="15" width="560" height="290" fill="#18191f" stroke="#3f3f46" />
          <rect x="40" y="232" width="560" height="73" fill="#2a2c35" />

          {/* Hero positioning: centered in crop mode, Phi off-center in phi/dynamic/edges */}
          {(() => {
            const heroCx = mode === 'crop' ? 320 : 254;
            return (
              <g>
                {/* Cast shadow */}
                <ellipse cx={heroCx + 42} cy="242" rx="70" ry="9" fill="#09090b" opacity="0.75" />
                {/* Bottle body */}
                <rect x={heroCx - 38} y="114" width="76" height="122" rx="8" fill="#d4d4d8" />
                <rect x={heroCx + 14} y="114" width="24" height="122" rx="4" fill="#6b6e78" />
                {/* Label */}
                <rect x={heroCx - 26} y="140" width="52" height="58" rx="2" fill="#fafafa" stroke="#d4d4d8" />
                <line x1={heroCx - 16} y1="162" x2={heroCx + 16} y2="162" stroke="#18181b" strokeWidth="2.5" />
                {/* Cap */}
                <rect x={heroCx - 12} y="98" width="24" height="16" fill="#a1a1aa" />
                <rect x={heroCx - 19} y="64" width="38" height="34" rx="3" fill="#141417" />
                <line x1={heroCx - 18} y1="66" x2={heroCx - 18} y2="96" stroke="#fafafa" strokeWidth="1.8" />
              </g>
            );
          })()}

          {mode === 'phi' && (
            <g>
              {/* Phi grid lines: 0.382 & 0.618 of 560 => x = 254 & 386; of 290 => y = 126 & 194 */}
              <line x1="254" y1="15" x2="254" y2="305" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1="386" y1="15" x2="386" y2="305" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1="40" y1="126" x2="600" y2="126" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1="40" y1="194" x2="600" y2="194" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4 3" />
              <circle cx="254" cy="126" r="6" fill="#f59e0b" />
              <circle cx="254" cy="194" r="5" fill="#fbbf24" opacity="0.65" />
              <text x="266" y="42" fontSize="10" fontFamily="ui-monospace, monospace" fill="#fde68a">
                x = 38.2% (Phi Focal Axis)
              </text>
              <text x="394" y="42" fontSize="10" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                x = 61.8% (Counterweight Space)
              </text>
            </g>
          )}

          {mode === 'dynamic' && (
            <g>
              {/* Root-2 rectangle centered inside frame: width 410, height 290 -> x: 115..525 */}
              <rect x="115" y="15" width="410" height="290" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="5 3" />
              {/* Baroque Diagonal (bottom-left to top-right) */}
              <line x1="115" y1="305" x2="525" y2="15" stroke="#f59e0b" strokeWidth="1.6" />
              {/* Reciprocal perpendicular from top-left (115,15): slope = 410/290 => meets bottom at x = 115 + 290*(290/410) = 320 */}
              <line x1="115" y1="15" x2="320" y2="305" stroke="#38bdf8" strokeWidth="1.4" />
              {/* Sinister diagonal */}
              <line x1="115" y1="15" x2="525" y2="305" stroke="#52525b" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="197" cy="131" r="6" fill="#f59e0b" />
              <text x="518" y="34" textAnchor="end" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#fde68a">
                Baroque Diagonal (Light Vector)
              </text>
              <text x="330" y="295" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#7dd3fc">
                90° Reciprocal Eye Anchor
              </text>
            </g>
          )}

          {mode === 'crop' && (
            <g>
              {/* 16:9 Master (40..600) */}
              <text x="48" y="32" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                16:9 MASTER (560×290)
              </text>
              {/* 1:1 Square Safe (290x290 centered => x: 175..465) */}
              <rect x="175" y="15" width="290" height="290" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
              <text x="183" y="32" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#7dd3fc">
                1:1 E-COM
              </text>
              {/* 4:5 Portrait Safe (height 290 -> width 232 => x: 204..436) */}
              <rect x="204" y="15" width="232" height="290" fill="none" stroke="#4ade80" strokeWidth="1.8" strokeDasharray="6 3" />
              <text x="212" y="48" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#86efac">
                4:5 SOCIAL SAFE
              </text>
              {/* Headroom / footroom clearance */}
              <line x1="204" y1="45" x2="436" y2="45" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2 2" />
              <text x="320" y="39" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fde68a">
                ≥10% Headroom Inside All Crops
              </text>
            </g>
          )}

          {mode === 'edges' && (
            <g fontFamily="ui-monospace, monospace" fontSize="9.5">
              {/* 1. Bord franc */}
              <circle cx="216" cy="146" r="4.5" fill="#4ade80" />
              <line x1="170" y1="146" x2="216" y2="146" stroke="#4ade80" strokeWidth="1.2" />
              <text x="165" y="143" textAnchor="end" fill="#86efac">1. BORD FRANC (Hard)</text>
              <text x="165" y="156" textAnchor="end" fill="#a1a1aa">Crisp lit silhouette</text>

              {/* 2. Bord tenu */}
              <circle cx="254" cy="116" r="4.5" fill="#38bdf8" />
              <line x1="170" y1="100" x2="254" y2="116" stroke="#38bdf8" strokeWidth="1.2" />
              <text x="165" y="98" textAnchor="end" fill="#7dd3fc">2. BORD TENU (Firm)</text>
              <text x="165" y="111" textAnchor="end" fill="#a1a1aa">Beveled glass wrap</text>

              {/* 3. Bord doux */}
              <circle cx="348" cy="242" r="4.5" fill="#fbbf24" />
              <line x1="348" y1="242" x2="420" y2="262" stroke="#fbbf24" strokeWidth="1.2" />
              <text x="425" y="262" fill="#fde68a">3. BORD DOUX (Soft)</text>
              <text x="425" y="275" fill="#a1a1aa">Feathered cast shadow</text>

              {/* 4. Bord perdu */}
              <circle cx="292" cy="190" r="4.5" fill="#c084fc" />
              <line x1="292" y1="190" x2="420" y2="190" stroke="#c084fc" strokeWidth="1.2" />
              <text x="425" y="188" fill="#e9d5ff">4. BORD PERDU (Lost)</text>
              <text x="425" y="201" fill="#a1a1aa">Shadow flank merges quietly</text>
            </g>
          )}
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

type FresnelMaterial = 'glassSharp' | 'glassFrosted' | 'metalBrushed';

function buildSchlickPath(f0: number, isMetal = false): string {
  // Plot theta 0..90 deg across x = 58..338 (280px), reflectance 0..100% across y = 240..40 (200px)
  const pts: string[] = [];
  for (let deg = 0; deg <= 90; deg += 2) {
    const x = 58 + (deg / 90) * 280;
    const cosT = Math.cos((deg * Math.PI) / 180);
    // Metals have high F0 (~0.84) rising smoothly toward 1.0 at 90 deg
    const r = isMetal
      ? f0 + (1 - f0) * Math.pow(1 - cosT, 5)
      : f0 + (1 - f0) * Math.pow(1 - cosT, 5);
    const y = 240 - r * 200;
    pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const FRESNEL_GLASS_PATH = buildSchlickPath(0.04); // IOR 1.50
const FRESNEL_WATER_PATH = buildSchlickPath(0.02); // IOR 1.33
const FRESNEL_METAL_PATH = buildSchlickPath(0.84, true); // Brushed aluminum

/**
 * 9. FresnelSpecularDiagram
 * Plots Schlick Fresnel reflectance (0->90 deg) for dielectrics vs metal + cylindrical roughness alpha wrap.
 */
export function FresnelSpecularDiagram() {
  const [mat, setMat] = useState<FresnelMaterial>('glassSharp');

  const controls: { id: FresnelMaterial; label: string }[] = [
    { id: 'glassSharp', label: 'Polished Glass (IOR 1.50 · α=0.02)' },
    { id: 'glassFrosted', label: 'Frosted Glass (IOR 1.50 · α=0.32)' },
    { id: 'metalBrushed', label: 'Brushed Metal (Conductor · α=0.18)' },
  ];

  return (
    <VisualDiagramFrame
      title="Fresnel Reflectance (0° → 90°) & GGX Roughness Specular Wrap"
      subtitle="How grazing viewing angles surge dielectric reflection from F0 = 4% toward 100%, and how surface roughness (α) widens the lobe"
      controls={controls.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => setMat(c.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            mat === c.id
              ? 'border-fd-foreground bg-fd-foreground text-fd-background'
              : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          {c.label}
        </button>
      ))}
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 300"
          className="block h-auto w-full"
          role="img"
          aria-label="Schlick Fresnel reflectance graph from 0 to 90 degrees paired with cylindrical GGX specular roughness cross-section"
        >
          {/* Left Panel: Fresnel Curve */}
          <rect x="14" y="14" width="352" height="272" rx="8" fill="#14151a" stroke="#27272a" />
          <text x="26" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
            SCHLICK FRESNEL REFLECTANCE F(θ)
          </text>

          {[0, 0.25, 0.5, 0.75, 1.0].map((v) => {
            const y = 240 - v * 200;
            return (
              <g key={v}>
                <line x1="58" y1={y} x2="342" y2={y} stroke="#222328" strokeWidth="1" />
                <text x="52" y={y + 3} textAnchor="end" fontSize="9" fontFamily="ui-monospace, monospace" fill="#71717a">
                  {Math.round(v * 100)}%
                </text>
              </g>
            );
          })}

          {[0, 30, 60, 90].map((deg) => {
            const x = 58 + (deg / 90) * 280;
            return (
              <g key={deg}>
                <line x1={x} y1="40" x2={x} y2="240" stroke="#222328" strokeDasharray="3 3" />
                <text x={x} y="256" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                  {deg}°
                </text>
              </g>
            );
          })}

          {/* Metal conductor curve */}
          <path
            d={FRESNEL_METAL_PATH}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={mat === 'metalBrushed' ? '3' : '1.6'}
            opacity={mat === 'metalBrushed' ? 1 : 0.35}
          />
          {/* Glass IOR 1.50 curve */}
          <path
            d={FRESNEL_GLASS_PATH}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={mat !== 'metalBrushed' ? '3' : '1.6'}
            opacity={mat !== 'metalBrushed' ? 1 : 0.35}
          />
          {/* Water IOR 1.33 curve */}
          <path
            d={FRESNEL_WATER_PATH}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            opacity={mat !== 'metalBrushed' ? 0.85 : 0.25}
          />

          <text x="64" y="64" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fde68a">
            Metal Conductor (F0 ≈ 84%)
          </text>
          <text x="64" y="218" fontSize="9" fontFamily="ui-monospace, monospace" fill="#7dd3fc">
            Glass IOR 1.50 (F0 = 4.0%)
          </text>
          <text x="64" y="232" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#94a3b8">
            Serum / Water IOR 1.33 (F0 = 2.0%)
          </text>
          <text x="198" y="274" textAnchor="middle" fontSize="9.5" fill="#a1a1aa">
            Viewing Angle from Surface Normal (0° Front → 90° Grazing Rim)
          </text>

          {/* Right Panel: Cylindrical Specular Wrap & Roughness α */}
          <rect x="378" y="14" width="248" height="272" rx="8" fill="#14151a" stroke="#27272a" />
          <text x="390" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
            CYLINDER WRAP &amp; GGX LOBE
          </text>

          {/* Softbox Source */}
          <rect x="400" y="124" width="12" height="72" rx="2" fill="#fafafa" />
          <text x="398" y="116" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#e4e4e7">
            Softbox Width Δθ
          </text>

          {/* Bottle Cylinder Cross-Section */}
          <circle
            cx="522"
            cy="145"
            r="46"
            fill={mat === 'metalBrushed' ? '#3f3f46' : '#1e2028'}
            stroke="#a1a1aa"
            strokeWidth="1.5"
          />

          {/* Reflection Lobe Cone */}
          {mat === 'glassSharp' && (
            <path d="M 485,172 L 412,155 L 412,167 Z" fill="#38bdf8" opacity="0.7" />
          )}
          {mat === 'glassFrosted' && (
            <path d="M 485,172 L 412,124 L 412,196 Z" fill="#38bdf8" opacity="0.32" />
          )}
          {mat === 'metalBrushed' && (
            <path d="M 485,172 L 412,140 L 412,182 Z" fill="#fbbf24" opacity="0.45" />
          )}

          {/* Normal & Incident/Reflected Vectors */}
          <line x1="522" y1="145" x2="462" y2="189" stroke="#71717a" strokeDasharray="3 2" />
          <line x1="412" y1="161" x2="485" y2="172" stroke="#fafafa" strokeWidth="1.5" />
          <line x1="485" y1="172" x2="522" y2="233" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="522" cy="238" r="5" fill="#f59e0b" />
          <text x="532" y="242" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fde68a">
            Camera
          </text>

          <rect x="394" y="252" width="216" height="24" rx="4" fill="#18191e" stroke="#27272a" />
          <text x="502" y="267" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#e4e4e7">
            {mat === 'glassSharp' && 'α=0.02 → Narrow razor highlight + 4% face'}
            {mat === 'glassFrosted' && 'α=0.32 → Broad soft lobe + velvety wrap'}
            {mat === 'metalBrushed' && 'α=0.18 → Tinted specular (84%+ F0)'}
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 10. AutomatedQcPipelineDiagram
 * Interactive 4-pass automated inspection schematic comparing Failing Baseline vs Passing Hero.
 */
export function AutomatedQcPipelineDiagram() {
  const [status, setStatus] = useState<'fail' | 'pass'>('fail');

  return (
    <VisualDiagramFrame
      title="Four Views of One Image (Illustrative)"
      subtitle="Raw image → squint view → clipping view → edge and saliency views. Schematic, invented example, no measured data."
      controls={[
        { id: 'fail' as const, label: 'Failing Baseline' },
        { id: 'pass' as const, label: 'Passing Hero' },
      ].map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => setStatus(b.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            status === b.id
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
          viewBox="0 0 640 280"
          className="block h-auto w-full"
          role="img"
          aria-label="4-pass automated visual QC pipeline comparing failing baseline render against passing hero render"
        >
          {/* Pass 1: Raw Beauty */}
          <g transform="translate(14,14)">
            <rect width="144" height="196" rx="6" fill="#1b1c22" stroke="#27272a" />
            <text x="10" y="18" fontSize="9.5" fontWeight="600" fill="#fafafa">
              1. RAW BEAUTY
            </text>
            <rect x="6" y="28" width="132" height="156" rx="4" fill="#18191e" />
            <rect x="6" y="138" width="132" height="46" fill={status === 'fail' ? '#52525b' : '#2a2c34'} />
            {status === 'fail' && (
              <>
                <circle cx="126" cy="40" r="24" fill="#ffffff" opacity="0.85" />
                <line x1="10" y1="154" x2="132" y2="154" stroke="#a1a1aa" strokeWidth="1" />
                <line x1="18" y1="168" x2="120" y2="168" stroke="#71717a" strokeWidth="1" />
              </>
            )}
            <rect x="52" y="76" width="40" height="66" rx="4" fill="#d4d4d8" />
            <rect x="58" y="90" width="28" height="32" rx="1" fill="#fafafa" />
            {status === 'fail' && (
              <rect x="64" y="78" width="16" height="62" fill="#ffffff" opacity="0.9" />
            )}
            <rect x="62" y="58" width="20" height="18" rx="2" fill="#111114" />
            {status === 'pass' && <line x1="63" y1="60" x2="63" y2="74" stroke="#fafafa" strokeWidth="1.5" />}
          </g>

          {/* Pass 2: 3-Band Gaussian Squint */}
          <g transform="translate(170,14)">
            <rect width="144" height="196" rx="6" fill="#1b1c22" stroke="#27272a" />
            <text x="10" y="18" fontSize="9.5" fontWeight="600" fill="#fafafa">
              2. 3-BAND SQUINT
            </text>
            <rect x="6" y="28" width="132" height="156" rx="4" fill="#1b1c20" />
            <rect x="6" y="138" width="132" height="46" fill="#76787e" />
            {status === 'fail' ? (
              <>
                <circle cx="122" cy="42" r="22" fill="#e4e4e7" />
                <rect x="52" y="76" width="40" height="66" rx="6" fill="#76787e" />
                <rect x="64" y="76" width="16" height="66" fill="#e4e4e7" />
              </>
            ) : (
              <>
                <rect x="52" y="76" width="40" height="66" rx="6" fill="#e4e4e7" />
                <rect x="62" y="58" width="20" height="18" rx="2" fill="#1b1c20" />
              </>
            )}
          </g>

          {/* Pass 3: Zone 0/X Clipping Mask */}
          <g transform="translate(326,14)">
            <rect width="144" height="196" rx="6" fill="#1b1c22" stroke="#27272a" />
            <text x="10" y="18" fontSize="9.5" fontWeight="600" fill="#fafafa">
              3. ZONE 0 / X MASK
            </text>
            <rect x="6" y="28" width="132" height="156" rx="4" fill="#27272a" />
            <rect x="52" y="76" width="40" height="66" rx="4" fill="#3f3f46" />
            {status === 'fail' ? (
              <>
                {/* Red Zone X clipping blobs */}
                <circle cx="124" cy="42" r="18" fill="#ef4444" />
                <rect x="64" y="78" width="16" height="60" fill="#ef4444" />
                {/* Blue Zone 0 crushed shadow */}
                <rect x="6" y="160" width="132" height="24" fill="#3b82f6" opacity="0.65" />
              </>
            ) : (
              <>
                {/* Tiny pinpoint rim glint + tiny contact crease */}
                <line x1="63" y1="60" x2="63" y2="74" stroke="#ef4444" strokeWidth="1.5" />
                <ellipse cx="72" cy="143" rx="20" ry="2.5" fill="#3b82f6" />
              </>
            )}
          </g>

          {/* Pass 4: Sobel Edge + Saliency Heatmap */}
          <g transform="translate(482,14)">
            <rect width="144" height="196" rx="6" fill="#1b1c22" stroke="#27272a" />
            <text x="10" y="18" fontSize="9.5" fontWeight="600" fill="#fafafa">
              4. SOBEL + SALIENCY
            </text>
            <rect x="6" y="28" width="132" height="156" rx="4" fill="#0f172a" />
            {status === 'fail' ? (
              <>
                <circle cx="122" cy="42" r="24" fill="#ef4444" opacity="0.75" />
                <rect x="12" y="144" width="120" height="32" fill="#f59e0b" opacity="0.45" />
                <circle cx="72" cy="108" r="18" fill="#f59e0b" opacity="0.5" />
              </>
            ) : (
              <>
                <ellipse cx="72" cy="106" rx="26" ry="38" fill="#f59e0b" opacity="0.45" />
                <ellipse cx="72" cy="106" rx="14" ry="20" fill="#ef4444" opacity="0.8" />
                <rect x="52" y="76" width="40" height="66" rx="4" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
              </>
            )}
          </g>

          {/* Diagnostic Readout Footer */}
          <rect
            x="14"
            y="224"
            width="612"
            height="42"
            rx="6"
            fill={status === 'fail' ? '#2a1215' : '#0f2419'}
            stroke={status === 'fail' ? '#7f1d1d' : '#14532d'}
          />
          <text
            x="28"
            y="249"
            fontSize="10"
            fontFamily="ui-monospace, monospace"
            fill={status === 'fail' ? '#fca5a5' : '#86efac'}
          >
            {status === 'fail'
              ? 'FAIL (illustrative) · flat blown patches · busy background edges · eye drawn to a corner'
              : 'PASS (illustrative) · glints only at the top end · detail sits on the product · eye lands on the label'}
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 11. GestaltClosureDiagram
 * Interactive toggle between Literal Unoccluded Cutout vs. Amodal Closure (L1–L3 Overlap)
 * and Even Grid (A — B — C) vs. Harmonic Cadence (A–B ... C).
 */
export function GestaltClosureDiagram() {
  const [closureMode, setClosureMode] = useState<'literal' | 'amodal'>('amodal');
  const [cadenceMode, setCadenceMode] = useState<'even' | 'harmonic'>('harmonic');

  return (
    <VisualDiagramFrame
      title="Gestalt Closure, Amodal Overlap & Rhythmic Cadence"
      subtitle="Compare flat unoccluded cutouts against cortical amodal completion and chorus-soloist spacing"
      controls={
        <>
          <button
            type="button"
            onClick={() => setClosureMode(closureMode === 'literal' ? 'amodal' : 'literal')}
            className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              closureMode === 'amodal'
                ? 'border-fd-foreground bg-fd-foreground text-fd-background'
                : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            {closureMode === 'amodal' ? 'Amodal Overlap (L1–L3)' : 'Literal Cutout (0% Overlap)'}
          </button>
          <button
            type="button"
            onClick={() => setCadenceMode(cadenceMode === 'harmonic' ? 'even' : 'harmonic')}
            className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              cadenceMode === 'harmonic'
                ? 'border-fd-foreground bg-fd-foreground text-fd-background'
                : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            {cadenceMode === 'harmonic' ? 'Harmonic (A–B ... C)' : 'Even Grid (A — B — C)'}
          </button>
        </>
      }
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 310"
          className="block h-auto w-full"
          role="img"
          aria-label="Gestalt closure diagram comparing literal cutouts with amodal overlap and even spacing with harmonic cadence"
        >
          <defs>
            <linearGradient id="vis-gestalt-hero" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e4e4e7" />
              <stop offset="100%" stopColor="#71717a" />
            </linearGradient>
          </defs>

          {/* Left Panel: Amodal Closure & Good Continuation */}
          <rect x="14" y="14" width="302" height="240" rx="8" fill="#14151a" stroke="#27272a" />
          <text x="26" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
            1. {closureMode === 'amodal' ? 'AMODAL COMPLETION (15–25% OCCLUSION)' : 'LITERAL UNOCCLUDED CUTOUT (FLAT)'}
          </text>

          {/* Plinth plane */}
          <rect x="24" y="182" width="282" height="60" rx="4" fill="#1d1e24" />

          {closureMode === 'literal' ? (
            <>
              {/* Separated flat cutouts with awkward air gaps */}
              <rect x="38" y="114" width="58" height="72" rx="4" fill="#3f3f46" stroke="#71717a" strokeWidth="1" />
              <text x="67" y="154" textAnchor="middle" fontSize="9" fill="#a1a1aa">
                L1 Prop
              </text>

              <rect x="122" y="74" width="68" height="112" rx="6" fill="url(#vis-gestalt-hero)" />
              <rect x="136" y="106" width="40" height="44" rx="2" fill="#fafafa" />
              <text x="156" y="132" textAnchor="middle" fontSize="9" fontWeight="600" fill="#18181b">
                L2 Hero
              </text>

              <circle cx="246" cy="144" r="36" fill="#52525b" stroke="#71717a" strokeWidth="1" />
              <text x="246" y="148" textAnchor="middle" fontSize="9" fill="#d4d4d8">
                L3 Stone
              </text>

              <text x="165" y="218" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                0% overlap → disconnected catalog stickers
              </text>
            </>
          ) : (
            <>
              {/* L3 secondary stone behind hero (20% occluded) */}
              <circle cx="212" cy="144" r="42" fill="#3f3f46" stroke="#71717a" strokeWidth="1" />
              {/* Amodal completion dashed contour behind hero */}
              <path
                d="M 182,114 A 42,42 0 0,0 182,174"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
              <text x="228" y="148" textAnchor="middle" fontSize="8.5" fill="#d4d4d8">
                L3 (−20%)
              </text>

              {/* L2 Hero monolith */}
              <rect x="114" y="70" width="76" height="118" rx="6" fill="url(#vis-gestalt-hero)" />
              <rect x="130" y="100" width="44" height="48" rx="2" fill="#fafafa" />
              <text x="152" y="128" textAnchor="middle" fontSize="9" fontWeight="600" fill="#18181b">
                L2 Hero
              </text>

              {/* L1 Foreground stone/folio overlapping base corner */}
              <rect x="54" y="138" width="76" height="58" rx="4" fill="#111114" stroke="#52525b" strokeWidth="1.2" />
              <path
                d="M 114,138 L 114,188 L 130,188"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
              <text x="92" y="170" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
                L1 Overlap
              </text>

              {/* Good continuation vector */}
              <path
                d="M 44,116 Q 152,66 276,104"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="5 3"
              />
              <text x="250" y="92" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fbbf24">
                Continuation
              </text>

              <text x="165" y="218" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#86efac">
                Cortical closure fuses L1–L3 into deep 3D space
              </text>
            </>
          )}

          {/* Right Panel: Proximity & Rhythmic Cadence */}
          <rect x="328" y="14" width="298" height="240" rx="8" fill="#14151a" stroke="#27272a" />
          <text x="340" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
            2. {cadenceMode === 'harmonic' ? 'CHORUS + SOLOIST (A–B ... C)' : 'MECHANICAL GRID (A — B — C)'}
          </text>

          <line x1="348" y1="186" x2="606" y2="186" stroke="#3f3f46" strokeWidth="1.5" />

          {cadenceMode === 'even' ? (
            <>
              <rect x="366" y="106" width="38" height="80" rx="3" fill="#71717a" />
              <text x="385" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
                A
              </text>
              <rect x="458" y="106" width="38" height="80" rx="3" fill="#71717a" />
              <text x="477" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
                B
              </text>
              <rect x="550" y="106" width="38" height="80" rx="3" fill="#71717a" />
              <text x="569" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
                C
              </text>

              {/* Equal spacing markers */}
              <path d="M 404,76 L 458,76" stroke="#fca5a5" strokeWidth="1.4" />
              <text x="431" y="68" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                54 px
              </text>
              <path d="M 496,76 L 550,76" stroke="#fca5a5" strokeWidth="1.4" />
              <text x="523" y="68" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                54 px
              </text>

              <text x="477" y="218" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                Equal gaps → zero perceptual grouping or anchor
              </text>
            </>
          ) : (
            <>
              {/* Tight A-B Chorus */}
              <rect x="362" y="114" width="36" height="72" rx="3" fill="#52525b" />
              <text x="380" y="154" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e4e4e7">
                A
              </text>
              <rect x="410" y="124" width="34" height="62" rx="3" fill="#71717a" />
              <text x="427" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
                B
              </text>

              {/* Proximity bracket */}
              <path d="M 362,92 L 362,84 L 444,84 L 444,92" fill="none" stroke="#38bdf8" strokeWidth="1.4" />
              <text x="403" y="76" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#7dd3fc">
                Chorus (12 px)
              </text>

              {/* Breathing negative-space pause */}
              <path d="M 450,148 L 538,148" stroke="#a1a1aa" strokeWidth="1" strokeDasharray="3 3" />
              <text x="494" y="140" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Pause (98 px)
              </text>

              {/* Soloist C */}
              <rect x="542" y="88" width="46" height="98" rx="4" fill="#e4e4e7" />
              <text x="565" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#18181b">
                C
              </text>
              <text x="565" y="76" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fbbf24">
                Soloist
              </text>

              <text x="477" y="218" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#86efac">
                Proximity fuses A–B; negative space crowns Soloist C
              </text>
            </>
          )}

          {/* Bottom Summary Bar */}
          <rect x="14" y="264" width="612" height="32" rx="6" fill="#18191e" stroke="#27272a" />
          <text x="320" y="284" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
            Prägnanz Rule: Occlude 15–25% of secondary edges + couple chorus props so the hero soloist commands attention.
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 12. AlbersColorInteractionDiagram
 * Interactive Albers simultaneous hue/value induction + Itten/Goethe chromatic area ratio demo.
 */
export function AlbersColorInteractionDiagram() {
  const [view, setView] = useState<'albers' | 'itten'>('albers');
  const [bridgeProof, setBridgeProof] = useState(false);

  return (
    <VisualDiagramFrame
      title="Josef Albers Color Interaction & Goethe/Itten Area Proportions"
      subtitle="Verify simultaneous hue induction on identical swatches and balanced luminance area ratios"
      controls={
        <>
          <button
            type="button"
            onClick={() => setView('albers')}
            className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              view === 'albers'
                ? 'border-fd-foreground bg-fd-foreground text-fd-background'
                : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            Albers Induction
          </button>
          <button
            type="button"
            onClick={() => setView('itten')}
            className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              view === 'itten'
                ? 'border-fd-foreground bg-fd-foreground text-fd-background'
                : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            Goethe / Itten Ratios
          </button>
          {view === 'albers' && (
            <button
              type="button"
              onClick={() => setBridgeProof(!bridgeProof)}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                bridgeProof
                  ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                  : 'border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {bridgeProof ? 'Hide Neutral Bridge' : 'Reveal Physical Identity'}
            </button>
          )}
        </>
      }
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 290"
          className="block h-auto w-full"
          role="img"
          aria-label="Interactive Josef Albers color induction and Goethe Itten luminance area ratio diagram"
        >
          {view === 'albers' ? (
            <>
              {/* Left Field: Warm Terracotta */}
              <rect x="20" y="18" width="290" height="206" rx="8" fill="#b4533c" />
              <text x="36" y="42" fontSize="10.5" fontWeight="600" fill="#fff7ed">
                WARM TERRACOTTA FIELD (#B4533C)
              </text>
              <text x="36" y="57" fontSize="9" fill="#fed7aa">
                Induces cool slate-blue cast into neutral gray patch
              </text>

              {/* Right Field: Deep Cobalt */}
              <rect x="330" y="18" width="290" height="206" rx="8" fill="#1e40af" />
              <text x="346" y="42" fontSize="10.5" fontWeight="600" fill="#eff6ff">
                COOL COBALT FIELD (#1E40AF)
              </text>
              <text x="346" y="57" fontSize="9" fill="#bfdbfe">
                Induces warm taupe/amber cast into identical patch
              </text>

              {/* Identical Center Swatches (#8A8580) */}
              <rect x="125" y="92" width="80" height="80" rx="4" fill="#8a8580" />
              <rect x="435" y="92" width="80" height="80" rx="4" fill="#8a8580" />

              {bridgeProof && (
                <>
                  <rect x="205" y="120" width="230" height="24" fill="#8a8580" />
                  <text x="320" y="136" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#18181b">
                    IDENTICAL HEX #8A8580
                  </text>
                </>
              )}

              <text x="165" y="192" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#fff7ed">
                Perceived: Cooler / Darker
              </text>
              <text x="475" y="192" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#eff6ff">
                Perceived: Warmer / Lighter
              </text>

              <rect x="20" y="236" width="600" height="38" rx="6" fill="#18191e" stroke="#27272a" />
              <text x="320" y="259" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
                Albers Law: 1 physical pigment (#8A8580) reads as 2 different colors via opponent-channel lateral induction.
              </text>
            </>
          ) : (
            <>
              <rect x="18" y="16" width="604" height="214" rx="8" fill="#14151a" stroke="#27272a" />
              <text x="34" y="38" fontSize="10.5" fontWeight="600" fill="#fafafa">
                GOETHE / ITTEN LUMINANCE-BALANCED CHROMATIC AREA RATIOS
              </text>

              {/* Row 1: Yellow (9) : Violet (3) -> 1 : 3 */}
              <text x="34" y="76" fontSize="9.5" fontWeight="600" fill="#e4e4e7">
                Yellow (9) : Violet (3)
              </text>
              <text x="34" y="91" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Ratio 1 : 3 (25% / 75%)
              </text>
              <rect x="190" y="62" width="102" height="36" rx="3" fill="#eab308" />
              <rect x="294" y="62" width="306" height="36" rx="3" fill="#5b21b6" />
              <text x="241" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#18181b">
                25%
              </text>
              <text x="447" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#f5f3ff">
                75%
              </text>

              {/* Row 2: Orange (8) : Blue (4) -> 1 : 2 */}
              <text x="34" y="132" fontSize="9.5" fontWeight="600" fill="#e4e4e7">
                Orange (8) : Blue (4)
              </text>
              <text x="34" y="147" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Ratio 1 : 2 (33% / 67%)
              </text>
              <rect x="190" y="118" width="136" height="36" rx="3" fill="#ea580c" />
              <rect x="328" y="118" width="272" height="36" rx="3" fill="#1d4ed8" />
              <text x="258" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff7ed">
                33%
              </text>
              <text x="464" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#eff6ff">
                67%
              </text>

              {/* Row 3: Red (6) : Green (6) -> 1 : 1 */}
              <text x="34" y="188" fontSize="9.5" fontWeight="600" fill="#e4e4e7">
                Red (6) : Green (6)
              </text>
              <text x="34" y="203" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
                Ratio 1 : 1 (50% / 50%)
              </text>
              <rect x="190" y="174" width="204" height="36" rx="3" fill="#dc2626" />
              <rect x="396" y="174" width="204" height="36" rx="3" fill="#15803d" />
              <text x="292" y="196" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fef2f2">
                50%
              </text>
              <text x="498" y="196" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#f0fdf4">
                50%
              </text>

              <rect x="18" y="238" width="604" height="36" rx="6" fill="#18191e" stroke="#27272a" />
              <text x="320" y="260" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
                Balance high-luminance hues in small area doses against deeper complementary fields — never equal 50/50 loud bands.
              </text>
            </>
          )}
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 13. BrewsterAndOpticsDiagram
 * Interactive toggle between Brewster's Angle (56.3°) polarization glare stripping
 * and Ideal Pinhole vs. Spherical-Aberration "3D Pop" transition falloff.
 */
export function BrewsterAndOpticsDiagram() {
  const [mode, setMode] = useState<'brewster' | 'optics'>('brewster');

  return (
    <VisualDiagramFrame
      title="Brewster's Angle Polarization & Optical Transition Falloff"
      subtitle="Inspect 56.3° dielectric glare stripping (CPL) vs. metallic preservation and spherical-aberration 3D pop"
      controls={[
        { id: 'brewster' as const, label: "Brewster's Angle (56.3°)" },
        { id: 'optics' as const, label: 'Pinhole vs. 3D Pop Optics' },
      ].map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => setMode(b.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            mode === b.id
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
          viewBox="0 0 640 300"
          className="block h-auto w-full"
          role="img"
          aria-label="Optical physics diagram of Brewster angle polarization and spherical aberration 3D pop transition zone"
        >
          {mode === 'brewster' ? (
            <>
              {/* Left Panel: Ray Physics at 56.3 deg */}
              <rect x="14" y="14" width="356" height="232" rx="8" fill="#14151a" stroke="#27272a" />
              <text x="28" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
                DIELECTRIC BREWSTER ANGLE (n₁ = 1.00 → n₂ = 1.50)
              </text>

              {/* Dielectric Glass/Carton Block */}
              <rect x="28" y="138" width="328" height="94" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" />
              <text x="38" y="220" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#7dd3fc">
                Gloss Varnish / Glass (IOR 1.50)
              </text>

              {/* Surface Normal */}
              <line x1="192" y1="54" x2="192" y2="226" stroke="#71717a" strokeWidth="1.2" strokeDasharray="4 3" />
              <text x="198" y="64" fontSize="8.5" fill="#a1a1aa">
                Normal
              </text>

              {/* Incident Unpolarized Ray (56.3 deg) */}
              <line x1="78" y1="62" x2="192" y2="138" stroke="#fbbf24" strokeWidth="2.4" />
              <text x="64" y="54" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fde68a">
                Unpolarized (s + p) · θ_B = 56.3°
              </text>

              {/* Reflected 100% s-Polarized Glare Ray */}
              <line x1="192" y1="138" x2="306" y2="62" stroke="#ef4444" strokeWidth="2.4" />
              {/* CPL Filter Cross-Gate */}
              <rect x="266" y="70" width="8" height="32" rx="2" transform="rotate(-34 270 86)" fill="#38bdf8" />
              <text x="278" y="54" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                s-Glare (Blocked by CPL)
              </text>

              {/* Refracted p-Wave inside Dielectric (90 deg to reflected) */}
              <line x1="192" y1="138" x2="236" y2="212" stroke="#86efac" strokeWidth="2" />
              <text x="242" y="182" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
                90° orthogonal
              </text>
              <text x="242" y="196" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
                θ_r = 33.7°
              </text>

              {/* Right Panel: Dielectric vs Conductor CPL Result */}
              <rect x="384" y="14" width="242" height="232" rx="8" fill="#14151a" stroke="#27272a" />
              <text x="398" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
                WITH CROSSED CPL FILTER
              </text>

              {/* Box 1: Glossy Carton/Stone */}
              <rect x="398" y="52" width="214" height="80" rx="6" fill="#18191e" stroke="#3f3f46" />
              <rect x="410" y="64" width="64" height="56" rx="4" fill="#09090b" stroke="#52525b" />
              <text x="442" y="96" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#fafafa">
                DEEP INK
              </text>
              <text x="486" y="78" fontSize="9.5" fontWeight="600" fill="#86efac">
                Dielectric Label / Stone
              </text>
              <text x="486" y="94" fontSize="8.5" fill="#d4d4d8">
                s-glare stripped cleanly.
              </text>
              <text x="486" y="108" fontSize="8.5" fill="#d4d4d8">
                True black &amp; chroma restored.
              </text>

              {/* Box 2: Metallic Foil */}
              <rect x="398" y="148" width="214" height="80" rx="6" fill="#18191e" stroke="#3f3f46" />
              <rect x="410" y="160" width="64" height="56" rx="4" fill="#d97706" stroke="#fde68a" />
              <text x="442" y="192" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#18181b">
                GOLD FOIL
              </text>
              <text x="486" y="174" fontSize="9.5" fontWeight="600" fill="#fbbf24">
                Metallic Conductor
              </text>
              <text x="486" y="190" fontSize="8.5" fill="#d4d4d8">
                No Brewster polarization.
              </text>
              <text x="486" y="204" fontSize="8.5" fill="#d4d4d8">
                Specular sheen survives!
              </text>

              <rect x="14" y="256" width="612" height="32" rx="6" fill="#18191e" stroke="#27272a" />
              <text x="320" y="276" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
                θ_B = arctan(n₂ / n₁) ≈ 56.3° → Strip plastic/glare haze off packaging while gold foil stays luminous.
              </text>
            </>
          ) : (
            <>
              {/* Left Panel: Synthetic Pinhole / Gaussian Step */}
              <rect x="14" y="14" width="298" height="232" rx="8" fill="#14151a" stroke="#27272a" />
              <text x="28" y="34" fontSize="10.5" fontWeight="600" fill="#fca5a5">
                IDEAL PINHOLE + GAUSSIAN BLUR (FLAT)
              </text>
              {/* Step curve */}
              <polyline
                points="38,200 124,200 124,68 202,68 202,200 288,200"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.4"
              />
              <line x1="38" y1="204" x2="290" y2="204" stroke="#3f3f46" strokeWidth="1" />
              <text x="163" y="58" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                Abrupt Binary Cutout Step
              </text>
              <circle cx="82" cy="144" r="14" fill="#52525b" />
              <circle cx="244" cy="144" r="14" fill="#52525b" />
              <text x="163" y="226" textAnchor="middle" fontSize="9" fill="#a1a1aa">
                Uniform bokeh discs · zero depth-transition micro-contrast
              </text>

              {/* Right Panel: Spherical Aberration & Petzval 3D Pop */}
              <rect x="328" y="14" width="298" height="232" rx="8" fill="#14151a" stroke="#27272a" />
              <text x="342" y="34" fontSize="10.5" fontWeight="600" fill="#86efac">
                SPHERICAL ABERRATION &amp; PETZVAL &quot;3D POP&quot;
              </text>
              {/* Smooth organic bell-shoulder optical rolloff */}
              <path
                d="M 352,200 C 398,200 416,138 438,88 C 454,54 500,54 516,88 C 538,138 556,200 602,200"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.6"
              />
              <line x1="352" y1="204" x2="604" y2="204" stroke="#3f3f46" strokeWidth="1" />
              <text x="477" y="54" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#7dd3fc">
                High-MTF Core + Smooth Transition Falloff
              </text>
              {/* Cat's-eye corner bokeh ovals */}
              <ellipse cx="392" cy="140" rx="9" ry="15" transform="rotate(-18 392 140)" fill="#38bdf8" opacity="0.35" stroke="#7dd3fc" strokeWidth="1" />
              <ellipse cx="562" cy="140" rx="9" ry="15" transform="rotate(18 562 140)" fill="#38bdf8" opacity="0.35" stroke="#7dd3fc" strokeWidth="1" />
              <text x="477" y="226" textAnchor="middle" fontSize="9" fill="#a1a1aa">
                Cat&apos;s-eye mechanical vignette + glowing spherical transition
              </text>

              <rect x="14" y="256" width="612" height="32" rx="6" fill="#18191e" stroke="#27272a" />
              <text x="320" y="276" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
                &quot;3D Pop&quot; = peak focal micro-contrast transitioning organically out-of-focus rather than synthetic post blur.
              </text>
            </>
          )}
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 14. LayoutGutterAndOOHDiagram
 * Interactive toggle between Double-Page Magazine Spread (10–15% spine gutter + copy pocket)
 * and 30 m OOH Distance MTF vs. 35 cm Mobile PDP detail survival.
 */
export function LayoutGutterAndOOHDiagram() {
  const [mode, setMode] = useState<'spread' | 'ooh'>('spread');

  return (
    <VisualDiagramFrame
      title="Layout-Coupled Art Direction: Magazine Spread & 30 m OOH MTF"
      subtitle="Meter low-frequency copy pockets & spine dead zones for print, and macro silhouettes for distance OOH"
      controls={[
        { id: 'spread' as const, label: 'Double-Page Spread' },
        { id: 'ooh' as const, label: '30 m OOH vs. 35 cm PDP' },
      ].map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => setMode(b.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            mode === b.id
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
          aria-label="Layout coupled art direction diagram showing magazine spread spine gutter and 30 meter OOH silhouette legibility"
        >
          {mode === 'spread' ? (
            <>
              {/* Outer Bleed Box */}
              <rect x="24" y="18" width="592" height="236" rx="3" fill="#18191e" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4 3" />
              <text x="34" y="13" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
                +3 mm BLEED PERIMETER
              </text>

              {/* Trim Spread (Left + Right Page) */}
              <rect x="34" y="26" width="572" height="220" fill="#1e2028" stroke="#e4e4e7" strokeWidth="1" />

              {/* Left Page Quiet Copy Pocket (ΔL <= 0.5 stop) */}
              <rect x="52" y="42" width="218" height="186" rx="4" fill="#23252e" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
              <text x="64" y="60" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#7dd3fc">
                COPY POCKET (ΔL ≤ 0.5 stop)
              </text>
              <text x="64" y="92" fontSize="17" fontWeight="700" fill="#fafafa">
                SILENCE IN GLASS
              </text>
              <rect x="64" y="106" width="170" height="4" rx="1" fill="#a1a1aa" />
              <rect x="64" y="116" width="152" height="4" rx="1" fill="#a1a1aa" />
              <rect x="64" y="126" width="160" height="4" rx="1" fill="#a1a1aa" />
              <text x="64" y="152" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
                Contrast Ratio: 11.4:1 (≥ 4.5:1)
              </text>
              <text x="64" y="166" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
                C_Michelson: 0.06 (≤ 0.10)
              </text>

              {/* Spine Gutter Dead Zone (10–15% center width) */}
              <rect x="282" y="26" width="76" height="220" fill="#f59e0b" opacity="0.16" />
              <line x1="320" y1="26" x2="320" y2="246" stroke="#fbbf24" strokeWidth="1.6" strokeDasharray="5 3" />
              <text x="320" y="132" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#fde68a">
                SPINE GUTTER
              </text>
              <text x="320" y="146" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#fde68a">
                10–15% DEAD ZONE
              </text>

              {/* Right Page Hero Placement */}
              <rect x="442" y="64" width="72" height="136" rx="6" fill="#d4d4d8" />
              <rect x="458" y="98" width="40" height="52" rx="2" fill="#fafafa" />
              <rect x="460" y="42" width="36" height="22" rx="2" fill="#09090b" stroke="#52525b" />
              <rect x="372" y="198" width="220" height="28" rx="3" fill="#2c2e38" />
              <text x="478" y="220" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
                Hero Anchored Safely on R-Page
              </text>

              <rect x="24" y="264" width="592" height="32" rx="6" fill="#18191e" stroke="#27272a" />
              <text x="320" y="284" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
                Never cross faces, bottle labels, or critical contours across the 10–15% perfect-bound spine gutter.
              </text>
            </>
          ) : (
            <>
              {/* Left Panel: 35 cm Mobile PDP */}
              <rect x="14" y="14" width="298" height="238" rx="8" fill="#14151a" stroke="#27272a" />
              <text x="28" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
                35 cm MOBILE PDP (MICRO-PROOF RESOLVES)
              </text>
              <rect x="116" y="64" width="94" height="148" rx="8" fill="#d4d4d8" />
              <rect x="132" y="102" width="62" height="68" rx="2" fill="#fafafa" />
              <text x="163" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#18181b">
                ATELIER
              </text>
              <text x="163" y="142" textAnchor="middle" fontSize="6.5" fill="#52525b">
                50 ml · Eau de Parfum
              </text>
              {/* Micro-droplets & embossed texture */}
              <circle cx="128" cy="84" r="2.2" fill="#ffffff" />
              <circle cx="196" cy="94" r="2.6" fill="#ffffff" />
              <circle cx="130" cy="186" r="2.4" fill="#ffffff" />
              <rect x="142" y="44" width="42" height="20" rx="2" fill="#09090b" stroke="#71717a" />
              <text x="163" y="234" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#7dd3fc">
                25–30 cycles/deg: grain, linen &amp; 6 pt serif legible
              </text>

              {/* Right Panel: 30 m OOH Distance MTF */}
              <rect x="328" y="14" width="298" height="238" rx="8" fill="#14151a" stroke="#27272a" />
              <text x="342" y="34" fontSize="10.5" fontWeight="600" fill="#fafafa">
                30 m OOH BILLBOARD (&lt; 1.5 s READ)
              </text>
              {/* Low-pass silhouette only */}
              <rect x="430" y="64" width="94" height="148" rx="10" fill="#e4e4e7" />
              <rect x="456" y="44" width="42" height="20" rx="2" fill="#09090b" />
              <text x="477" y="142" textAnchor="middle" fontSize="14" fontWeight="800" fill="#18181b">
                ATELIER
              </text>
              <text x="477" y="234" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#86efac">
                Ocular CSF strips micro-texture → macro Notan survives
              </text>

              <rect x="14" y="264" width="612" height="32" rx="6" fill="#18191e" stroke="#27272a" />
              <text x="320" y="284" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
                OOH Test: Downsample to 48 px height. If the silhouette + headline stop reading in &lt; 1.5 s, simplify contrast.
              </text>
            </>
          )}
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 15. MotionStabilityDiagram
 * Interactive comparison of Still 1.5 px Rim Strobing / Moire vs.
 * Motion-Safe Broadened Wrap + 180° Shutter Blur + Temporal Saccadic Anchor Lock.
 */
export function MotionStabilityDiagram() {
  const [mode, setMode] = useState<'fail' | 'safe'>('safe');

  return (
    <VisualDiagramFrame
      title="Temporal Stability: Specular Strobing, Moiré & Saccadic Anchor Lock"
      subtitle="Compare still-tuned 1.5 px rim lines against 180° shutter physics and XY fixation continuity"
      controls={[
        { id: 'fail' as const, label: 'Still Specular + Strobing' },
        { id: 'safe' as const, label: 'Motion-Safe (180° + Anchor)' },
      ].map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => setMode(b.id)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            mode === b.id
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
          viewBox="0 0 640 296"
          className="block h-auto w-full"
          role="img"
          aria-label="Temporal motion continuity diagram showing rim strobing and saccadic anchor lock across consecutive frames"
        >
          {[0, 1, 2].map((frameIdx) => {
            const xOffset = 18 + frameIdx * 206;
            // In fail mode, hero jumps aggressively across XY; in safe mode, stays within 10% anchor box
            const bottleX = mode === 'fail' ? (frameIdx === 0 ? 44 : frameIdx === 1 ? 112 : 68) : 74 + frameIdx * 6;
            const bottleY = mode === 'fail' ? (frameIdx === 1 ? 68 : 88) : 82;

            return (
              <g key={frameIdx} transform={`translate(${xOffset}, 16)`}>
                <rect width="192" height="222" rx="8" fill="#14151a" stroke="#27272a" />
                <text x="12" y="20" fontSize="9.5" fontWeight="600" fill="#fafafa">
                  FRAME t{frameIdx === 0 ? '−1' : frameIdx === 1 ? '' : '+1'} · 24 fps
                </text>

                {/* Canvas viewport */}
                <rect x="10" y="30" width="172" height="162" rx="4" fill="#18191e" />

                {/* Fine fluting / moire danger zone on backdrop */}
                {mode === 'fail' && (
                  <g opacity="0.5">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <line
                        key={i}
                        x1={22 + i * 4 + frameIdx}
                        y1="42"
                        x2={22 + i * 4 + frameIdx}
                        y2="178"
                        stroke="#ef4444"
                        strokeWidth="1"
                      />
                    ))}
                  </g>
                )}

                {/* Safe Saccadic Lock Circle (10–15% zone) */}
                <circle
                  cx="96"
                  cy="114"
                  r="24"
                  fill="none"
                  stroke={mode === 'safe' ? '#38bdf8' : '#ef4444'}
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />

                {/* Motion blur trail in 180 deg safe mode */}
                {mode === 'safe' && (
                  <rect x={bottleX - 7} y={bottleY} width="54" height="84" rx="5" fill="#d4d4d8" opacity="0.18" />
                )}

                {/* Hero Bottle */}
                <rect x={bottleX} y={bottleY} width="44" height="84" rx="4" fill="#27272a" stroke="#71717a" />
                <rect x={bottleX + 8} y={bottleY + 24} width="28" height="36" rx="1" fill="#fafafa" />

                {/* Specular Rim: razor thin strobing vs broadened +30% wrap */}
                {mode === 'fail' ? (
                  <line
                    x1={bottleX + 2}
                    y1={bottleY + 4}
                    x2={bottleX + 2}
                    y2={bottleY + 80}
                    stroke="#ffffff"
                    strokeWidth="1.3"
                    strokeDasharray={frameIdx === 1 ? '6 4' : '2 5'}
                  />
                ) : (
                  <rect x={bottleX + 2} y={bottleY + 4} width="5" height="76" rx="2" fill="#f4f4f5" opacity="0.88" />
                )}

                {/* Saccadic Anchor Target Dot */}
                <circle cx={bottleX + 22} cy={bottleY + 42} r="3.5" fill={mode === 'safe' ? '#86efac' : '#ef4444'} />

                <text
                  x="96"
                  y="208"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="ui-monospace, monospace"
                  fill={mode === 'safe' ? '#86efac' : '#fca5a5'}
                >
                  {mode === 'safe' ? '180° blur · XY Δ ≤ 12%' : '1.5 px strobe · XY Δ 36%'}
                </text>
              </g>
            );
          })}

          <rect x="18" y="250" width="604" height="32" rx="6" fill="#18191e" stroke="#27272a" />
          <text x="320" y="270" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8">
            {mode === 'safe'
              ? 'PASS · 180° shutter (T = 1/(2×fps)) + 30% wider rim wrap + XY fixation lock prevent strobing & saccade fatigue.'
              : 'FAIL · Subpixel 1.5 px rim shimmers across frames; high-freq ribs trigger H.264 moiré; XY jump breaks cut continuity.'}
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 16. FiveAxesMiniDiagram
 * 5-column pocket handbook cheat-sheet illustrating the 5 Analytical Axes at a glance.
 */
export function FiveAxesMiniDiagram() {
  return (
    <VisualDiagramFrame
      title="The 5 Analytical Axes (Pocket Reference)"
      subtitle="Strip away props & style—audit every frame through these five structural lenses"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 198"
          className="block h-auto w-full"
          role="img"
          aria-label="5-column pocket visual reference of the five analytical axes: tonal masses, contrast budget, frequency decay, 4 edge types, and pacing"
        >
          {/* Col 1: Tonal Masses */}
          <g transform="translate(12, 14)">
            <rect width="114" height="170" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="57" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              1. TONAL MASSES
            </text>
            <rect x="20" y="34" width="74" height="44" rx="3" fill="#1c1d22" stroke="#3f3f46" />
            <rect x="20" y="82" width="74" height="28" rx="3" fill="#71717a" />
            <rect x="20" y="114" width="74" height="18" rx="3" fill="#f4f4f5" />
            <text x="57" y="60" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
              DARK ~60%
            </text>
            <text x="57" y="99" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fafafa">
              MID ~28%
            </text>
            <text x="57" y="126" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#18181b">
              LIGHT 12%
            </text>
            <text x="57" y="155" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              3 value blocks
            </text>
          </g>

          {/* Col 2: 70/30 Contrast Budget */}
          <g transform="translate(137, 14)">
            <rect width="114" height="170" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="57" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              2. 70/30 BUDGET
            </text>
            <rect x="20" y="34" width="74" height="62" rx="4" fill="#18181b" stroke="#3f3f46" />
            <rect x="43" y="45" width="28" height="40" rx="3" fill="#fafafa" />
            <text x="57" y="69" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#18181b">
              75%
            </text>
            <rect x="20" y="106" width="74" height="24" rx="3" fill="#2e3038" stroke="#3f3f46" />
            <text x="57" y="121" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
              PROPS ≤25%
            </text>
            <text x="57" y="155" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              1 hero ΔL peak
            </text>
          </g>

          {/* Col 3: Frequency Decay */}
          <g transform="translate(262, 14)">
            <rect width="114" height="170" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="57" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              3. FREQ. DECAY
            </text>
            <rect x="20" y="34" width="74" height="96" rx="4" fill="#23252c" />
            <circle cx="57" cy="82" r="24" fill="#18181b" stroke="#38bdf8" strokeWidth="1.2" />
            {/* Sharp fine grid inside ROI */}
            <g stroke="#e4e4e7" strokeWidth="0.9">
              <line x1="43" y1="70" x2="71" y2="70" />
              <line x1="40" y1="78" x2="74" y2="78" />
              <line x1="40" y1="86" x2="74" y2="86" />
              <line x1="43" y1="94" x2="71" y2="94" />
              <line x1="49" y1="64" x2="49" y2="100" />
              <line x1="57" y1="62" x2="57" y2="102" />
              <line x1="65" y1="64" x2="65" y2="100" />
            </g>
            <text x="57" y="155" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Sharp ROI → blur
            </text>
          </g>

          {/* Col 4: 4 Edge Types */}
          <g transform="translate(387, 14)">
            <defs>
              <linearGradient id="hb-edge-lost" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e4e4e7" />
                <stop offset="100%" stopColor="#1b1c20" />
              </linearGradient>
            </defs>
            <rect width="114" height="170" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="57" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              4. 4 EDGES
            </text>
            {/* Hard line */}
            <rect x="20" y="34" width="35" height="96" rx="3" fill="#18181b" />
            <rect x="20" y="34" width="18" height="96" rx="2" fill="#fafafa" />
            <text x="37" y="122" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill="#38bdf8">
              HARD
            </text>
            {/* Lost gradient */}
            <rect x="59" y="34" width="35" height="96" rx="3" fill="#1b1c20" />
            <rect x="59" y="34" width="24" height="96" rx="2" fill="url(#hb-edge-lost)" />
            <text x="76" y="122" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
              LOST
            </text>
            <text x="57" y="155" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Crisp vs. sfumato
            </text>
          </g>

          {/* Col 5: Pacing */}
          <g transform="translate(512, 14)">
            <rect width="116" height="170" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="58" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              5. PACING
            </text>
            {/* Calm pillar */}
            <rect x="18" y="34" width="37" height="96" rx="3" fill="#1b1c20" stroke="#27272a" />
            <rect x="32" y="54" width="9" height="56" rx="1.5" fill="#fafafa" />
            <text x="36" y="122" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill="#86efac">
              CALM
            </text>
            {/* Busy diagonal */}
            <rect x="61" y="34" width="37" height="96" rx="3" fill="#1b1c20" stroke="#27272a" />
            <line x1="66" y1="110" x2="93" y2="44" stroke="#fbbf24" strokeWidth="4" />
            <line x1="65" y1="60" x2="94" y2="86" stroke="#ef4444" strokeWidth="2.5" />
            <text x="79" y="122" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
              BUSY
            </text>
            <text x="58" y="155" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Spacious vs. kinetic
            </text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 17. EdgeTaxonomyDiagram
 * 4 crisp side-by-side swatches for Hard, Firm, Soft, and Lost edges.
 */
export function EdgeTaxonomyDiagram() {
  return (
    <VisualDiagramFrame
      title="Four-Edge Taxonomy (Taxonomie des bords)"
      subtitle="Control contour sharpness to direct gaze velocity and build sculptural volume"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 206"
          className="block h-auto w-full"
          role="img"
          aria-label="Four edge types side by side: Hard bord franc, Firm bord tenu, Soft bord doux, and Lost bord perdu"
        >
          <defs>
            <linearGradient id="hb-firm-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fafafa" />
              <stop offset="55%" stopColor="#a1a1aa" />
              <stop offset="100%" stopColor="#27272a" />
            </linearGradient>
            <linearGradient id="hb-soft-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d4d4d8" />
              <stop offset="35%" stopColor="#71717a" />
              <stop offset="75%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#18181b" />
            </linearGradient>
            <linearGradient id="hb-lost-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#e4e4e7" />
              <stop offset="50%" stopColor="#3f3f46" />
              <stop offset="85%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#18181b" />
            </linearGradient>
          </defs>

          {/* 1. Hard */}
          <g transform="translate(16, 16)">
            <rect width="142" height="174" rx="8" fill="#15161b" stroke="#27272a" />
            <rect x="16" y="16" width="110" height="96" rx="4" fill="#18181b" />
            <rect x="16" y="16" width="55" height="96" rx="4" fill="#fafafa" />
            <rect x="65" y="16" width="6" height="96" fill="#fafafa" />
            <text x="71" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fafafa">
              HARD · Bord franc
            </text>
            <text x="71" y="148" textAnchor="middle" fontSize="8.5" fill="#38bdf8">
              0 px step · Focus plane
            </text>
            <text x="71" y="163" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Cap seam &amp; wordmark
            </text>
          </g>

          {/* 2. Firm */}
          <g transform="translate(172, 16)">
            <rect width="142" height="174" rx="8" fill="#15161b" stroke="#27272a" />
            <rect x="16" y="16" width="110" height="96" rx="4" fill="#18181b" />
            <rect x="16" y="16" width="66" height="96" rx="4" fill="url(#hb-firm-grad)" />
            <text x="71" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fafafa">
              FIRM · Bord tenu
            </text>
            <text x="71" y="148" textAnchor="middle" fontSize="8.5" fill="#38bdf8">
              Cylindrical bevel turn
            </text>
            <text x="71" y="163" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Frosted glass shoulder
            </text>
          </g>

          {/* 3. Soft */}
          <g transform="translate(328, 16)">
            <rect width="142" height="174" rx="8" fill="#15161b" stroke="#27272a" />
            <rect x="16" y="16" width="110" height="96" rx="4" fill="url(#hb-soft-grad)" />
            <text x="71" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fafafa">
              SOFT · Bord doux
            </text>
            <text x="71" y="148" textAnchor="middle" fontSize="8.5" fill="#38bdf8">
              Wide penumbra falloff
            </text>
            <text x="71" y="163" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Cast shadow &amp; bokeh
            </text>
          </g>

          {/* 4. Lost */}
          <g transform="translate(484, 16)">
            <rect width="140" height="174" rx="8" fill="#15161b" stroke="#27272a" />
            <rect x="15" y="16" width="110" height="96" rx="4" fill="#18181b" />
            <rect x="15" y="16" width="84" height="96" rx="4" fill="url(#hb-lost-grad)" />
            <line x1="99" y1="22" x2="99" y2="106" stroke="#71717a" strokeWidth="1" strokeDasharray="3 3" />
            <text x="70" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fafafa">
              LOST · Bord perdu
            </text>
            <text x="70" y="148" textAnchor="middle" fontSize="8.5" fill="#38bdf8">
              Shadow = Backdrop
            </text>
            <text x="70" y="163" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Sfumato sculptural depth
            </text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 18. Rec709AndZoneRulerDiagram
 * Top: Proportional Rec. 709 RGB perceptual bar + Green vs Blue proof.
 * Bottom: 11-step Zone 0-X value ruler highlighting Zone V = 18% gray.
 */
export function Rec709AndZoneRulerDiagram() {
  const zones = [
    { label: '0', hex: '#09090b', text: '#a1a1aa' },
    { label: 'I', hex: '#1c1c20', text: '#a1a1aa' },
    { label: 'II', hex: '#2d2e33', text: '#d4d4d8' },
    { label: 'III', hex: '#414248', text: '#e4e4e7' },
    { label: 'IV', hex: '#595a61', text: '#fafafa' },
    { label: 'V', hex: '#757575', text: '#fafafa', highlight: true },
    { label: 'VI', hex: '#94959c', text: '#18181b' },
    { label: 'VII', hex: '#b4b5bc', text: '#18181b' },
    { label: 'VIII', hex: '#d2d3d9', text: '#18181b' },
    { label: 'IX', hex: '#ebebef', text: '#18181b' },
    { label: 'X', hex: '#fafafa', text: '#18181b' },
  ];

  return (
    <VisualDiagramFrame
      title="Rec. 709 Perceptual Luma & Zone 0–X Value Ruler"
      subtitle="Green carries 71.5% of perceived brightness; Zone V = 18% linear gray (~46% sRGB, #757575)"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 278"
          className="block h-auto w-full"
          role="img"
          aria-label="Rec. 709 RGB perceptual weight bar showing 71.5 percent green, 21.3 percent red, 7.2 percent blue above an 11-step Zone 0 to X value ruler"
        >
          {/* Top Section: Rec. 709 Bar */}
          <text x="20" y="26" fontSize="10" fontWeight="700" fill="#fafafa">
            ITU-R BT.709 PERCEPTUAL LUMA WEIGHTS · Y&apos; = 0.2126R + 0.7152G + 0.0722B
          </text>

          {/* Proportional Bar (total width 380 px) */}
          <rect x="20" y="38" width="272" height="38" rx="4" fill="#22c55e" />
          <rect x="294" y="38" width="81" height="38" rx="4" fill="#ef4444" />
          <rect x="377" y="38" width="27" height="38" rx="4" fill="#3b82f6" />

          <text x="156" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fill="#052e16">
            GREEN 71.5%
          </text>
          <text x="334" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
            RED 21.3%
          </text>
          <text x="390" y="90" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#93c5fd">
            BLUE 7.2%
          </text>

          {/* Visual Proof: Green vs Blue at 100% digital saturation */}
          <rect x="424" y="34" width="196" height="62" rx="6" fill="#15161b" stroke="#27272a" />
          <rect x="434" y="43" width="26" height="22" rx="3" fill="#00ff00" />
          <rect x="464" y="43" width="26" height="22" rx="3" fill="#b7b7b7" />
          <text x="498" y="57" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
            100% G → Y&apos; 0.72 (Bright)
          </text>
          <rect x="434" y="68" width="26" height="20" rx="3" fill="#0000ff" />
          <rect x="464" y="68" width="26" height="20" rx="3" fill="#131316" stroke="#3f3f46" />
          <text x="498" y="81" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#93c5fd">
            100% B → Y&apos; 0.07 (Dark)
          </text>

          <line x1="20" y1="112" x2="620" y2="112" stroke="#27272a" />

          {/* Bottom Section: Zone 0-X Ruler */}
          <text x="20" y="132" fontSize="10" fontWeight="700" fill="#fafafa">
            ANSEL ADAMS ZONE 0–X VALUE RULER (1 STOP PER STEP)
          </text>

          {zones.map((z, idx) => {
            const x = 20 + idx * 54.5;
            return (
              <g key={z.label}>
                <rect
                  x={x}
                  y="146"
                  width="51"
                  height="64"
                  rx="4"
                  fill={z.hex}
                  stroke={z.highlight ? '#38bdf8' : '#3f3f46'}
                  strokeWidth={z.highlight ? '2.2' : '1'}
                />
                <text
                  x={x + 25.5}
                  y="182"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                  fill={z.text}
                >
                  {z.label}
                </text>
                {z.highlight && (
                  <text
                    x={x + 25.5}
                    y="202"
                    textAnchor="middle"
                    fontSize="6.8"
                    fontWeight="700"
                    fontFamily="ui-monospace, monospace"
                    fill="#38bdf8"
                  >
                    18% LINEAR
                  </text>
                )}
              </g>
            );
          })}

          {/* Typical Packshot Roles */}
          <g fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
            <line x1="20" y1="222" x2="126" y2="222" stroke="#52525b" />
            <text x="73" y="236" textAnchor="middle">
              0–I: Occlusion
            </text>

            <line x1="130" y1="222" x2="288" y2="222" stroke="#52525b" />
            <text x="209" y="236" textAnchor="middle">
              II–IV: Dark Slate / Basalt
            </text>

            <line x1="293" y1="222" x2="343" y2="222" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="318" y="236" textAnchor="middle" fill="#38bdf8" fontWeight="700">
              V: Plinth
            </text>

            <line x1="348" y1="222" x2="508" y2="222" stroke="#52525b" />
            <text x="428" y="236" textAnchor="middle">
              VI–VIII: Label &amp; Glass
            </text>

            <line x1="513" y1="222" x2="620" y2="222" stroke="#52525b" />
            <text x="566" y="236" textAnchor="middle">
              IX–X: Glint
            </text>
          </g>

          <text x="320" y="262" textAnchor="middle" fontSize="8.5" fill="#71717a">
            Keep large flat white surfaces inside Zone VII–VIII; reserve Zone IX–X strictly for pinpoint specular rims.
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 19. SemioticsTriangleDiagram
 * 2-tier Barthesian visual box + Precision Geometry vs Raw Organic Chaos tension schematic.
 */
export function SemioticsTriangleDiagram() {
  return (
    <VisualDiagramFrame
      title="Barthesian Semiotics & Material Tension"
      subtitle="Naturalize brand myth (Connotation) by pairing machined precision against raw geological chaos"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 218"
          className="block h-auto w-full"
          role="img"
          aria-label="Two-tier Barthesian diagram showing denotation leading to connotation alongside a precision geometry versus raw organic chaos schematic"
        >
          {/* Left: Barthesian 2-Tier Box */}
          <g transform="translate(18, 16)">
            <rect width="292" height="186" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="146" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
              BARTHESIAN SIGNIFIER STACK
            </text>

            {/* Tier 1: Denotation */}
            <rect x="18" y="34" width="256" height="52" rx="6" fill="#1d1e24" stroke="#3f3f46" />
            <text x="30" y="52" fontSize="9.5" fontWeight="700" fill="#38bdf8">
              1. DENOTATION (Literal Object)
            </text>
            <text x="30" y="70" fontSize="9" fill="#d4d4d8">
              30 ml frosted glass vial + dark basalt slab
            </text>

            {/* Connector */}
            <line x1="146" y1="86" x2="146" y2="112" stroke="#fbbf24" strokeWidth="1.8" />
            <polygon points="142,107 150,107 146,114" fill="#fbbf24" />
            <text x="156" y="103" fontSize="8" fontFamily="ui-monospace, monospace" fill="#fbbf24">
              + Light &amp; Material Pairing
            </text>

            {/* Tier 2: Connotation */}
            <rect x="18" y="114" width="256" height="56" rx="6" fill="#1d1e24" stroke="#fbbf24" />
            <text x="30" y="133" fontSize="9.5" fontWeight="700" fill="#fbbf24">
              2. CONNOTATION (Cultural Myth)
            </text>
            <text x="30" y="151" fontSize="9" fill="#fafafa">
              Clinical efficacy · Elemental rarity · Authority
            </text>
          </g>

          {/* Right: Material Tension Schematic */}
          <g transform="translate(328, 16)">
            <rect width="294" height="186" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="147" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
              MATERIAL TENSION (TENSION MATÉRIELLE)
            </text>

            {/* Pole A: Precision Geometry */}
            <rect x="18" y="36" width="106" height="114" rx="6" fill="#18181b" stroke="#3f3f46" />
            <rect x="52" y="48" width="38" height="62" rx="3" fill="#f4f4f5" />
            <rect x="58" y="40" width="26" height="10" rx="1" fill="#3f3f46" />
            <text x="71" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fafafa">
              PRECISION
            </text>
            <text x="71" y="142" textAnchor="middle" fontSize="8" fill="#a1a1aa">
              Glass &amp; machined cap
            </text>

            {/* Tension Bridge */}
            <line x1="126" y1="92" x2="168" y2="92" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="147" cy="92" r="14" fill="#0f1013" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="147" y="95" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#38bdf8">
              VS
            </text>

            {/* Pole B: Organic Chaos */}
            <rect x="170" y="36" width="106" height="114" rx="6" fill="#18181b" stroke="#3f3f46" />
            <polygon
              points="186,108 194,76 212,62 224,72 238,54 256,74 264,108"
              fill="#3f3f46"
              stroke="#71717a"
              strokeWidth="1.2"
            />
            <polygon points="198,108 214,78 232,108" fill="#27272a" />
            <text x="223" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fafafa">
              RAW CHAOS
            </text>
            <text x="223" y="142" textAnchor="middle" fontSize="8" fill="#a1a1aa">
              Fractured slate / basalt
            </text>

            <text x="147" y="172" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
              Rule: Clash in roughness, harmonize in tonal value/temp
            </text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 20. ChromaticRationingDiagram
 * Side-by-side comparison of Loud/Scattered Contrast vs. Restrained Authority.
 */
export function ChromaticRationingDiagram() {
  return (
    <VisualDiagramFrame
      title="Contrast & Chroma Rationing: Loudness vs. Authority"
      subtitle="Isolating one focal gesture inside a compressed field commands more power than four bright hotspots"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 220"
          className="block h-auto w-full"
          role="img"
          aria-label="Comparison between loud scattered contrast with four competing peaks and restrained authority with one focal hero silhouette"
        >
          <defs>
            <radialGradient id="hb-loud-bg" cx="25%" cy="25%" r="85%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#09090b" stopOpacity="0.9" />
            </radialGradient>
            <radialGradient id="hb-quiet-bg" cx="48%" cy="46%" r="55%">
              <stop offset="0%" stopColor="#2a2c34" />
              <stop offset="100%" stopColor="#16171b" />
            </radialGradient>
          </defs>

          {/* Left: Loud / Scattered */}
          <g transform="translate(18, 16)">
            <rect width="292" height="188" rx="8" fill="#15161b" stroke="#7f1d1d" />
            <text x="146" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fca5a5">
              LOUD / SCATTERED (COMMERCIAL)
            </text>
            <rect x="20" y="32" width="252" height="122" rx="4" fill="url(#hb-loud-bg)" stroke="#3f3f46" />
            {/* 4 competing hotspots */}
            <circle cx="48" cy="54" r="16" fill="#ef4444" opacity="0.9" />
            <circle cx="242" cy="56" r="14" fill="#38bdf8" opacity="0.9" />
            <polygon points="36,140 68,112 88,140" fill="#fbbf24" />
            <circle cx="236" cy="130" r="15" fill="#ffffff" />
            {/* Hero lost in the middle */}
            <rect x="130" y="54" width="32" height="78" rx="3" fill="#d4d4d8" stroke="#ffffff" strokeWidth="2" />
            <text x="146" y="174" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fca5a5">
              4 competing peaks · C &gt; 0.14 · 6-stop BG swing
            </text>
          </g>

          {/* Right: Restrained Authority */}
          <g transform="translate(330, 16)">
            <rect width="292" height="188" rx="8" fill="#15161b" stroke="#166534" />
            <text x="146" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#86efac">
              RESTRAINED AUTHORITY (LUXURY)
            </text>
            <rect x="20" y="32" width="252" height="122" rx="4" fill="url(#hb-quiet-bg)" stroke="#27272a" />
            {/* Single calm plinth + hero */}
            <rect x="20" y="124" width="252" height="30" fill="#1d1e24" />
            <ellipse cx="162" cy="126" rx="32" ry="4" fill="#09090b" />
            <rect x="128" y="54" width="36" height="72" rx="4" fill="#e4e4e7" />
            <rect x="136" y="42" width="20" height="12" rx="1" fill="#09090b" />
            <rect x="134" y="72" width="24" height="30" rx="1" fill="#fafafa" stroke="#27272a" strokeWidth="0.6" />
            {/* Singular muted amber accent */}
            <rect x="139" y="83" width="14" height="6" rx="1" fill="#d97706" />
            <text x="146" y="174" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
              1 focal gesture · BG C ≤ 0.03 · ≥65% calm space
            </text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 21. ShapeInterlockDiagram
 * 2-Value #000 / #FFF Contre-Forme cutout + 4K to 150px Thumbnail Collapse proof.
 */
export function ShapeInterlockDiagram() {
  return (
    <VisualDiagramFrame
      title="2-Value Contre-Forme Cutout & 150 px Thumbnail Collapse"
      subtitle="Verify pure black-and-white negative space interlock before adding glass shaders or stone bump"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 218"
          className="block h-auto w-full"
          role="img"
          aria-label="Two-value black and white contre-forme cutout diagram paired with a 4K detail to 150 pixel thumbnail collapse demonstration"
        >
          {/* Left: Strict #000 / #FFF Contre-Forme */}
          <g transform="translate(18, 16)">
            <rect width="310" height="186" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="155" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
              PURE 2-VALUE CONTRE-FORME (#000 / #FFF)
            </text>
            <rect x="20" y="34" width="270" height="120" rx="4" fill="#000000" stroke="#3f3f46" />
            {/* Asymmetric white light beam + plinth echo */}
            <polygon points="20,34 156,34 108,128 20,128" fill="#ffffff" />
            {/* Bottle silhouette cutting cleanly across both values */}
            <rect x="132" y="56" width="46" height="72" rx="4" fill="#ffffff" stroke="#000000" strokeWidth="2.5" />
            <rect x="142" y="42" width="26" height="14" rx="1" fill="#000000" stroke="#ffffff" strokeWidth="1.5" />
            {/* Grounding shadow bridge */}
            <rect x="20" y="128" width="270" height="26" fill="#000000" />
            <rect x="178" y="124" width="112" height="4" fill="#ffffff" />
            <text x="155" y="173" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#38bdf8">
              Negative shapes interlock cleanly; shadow anchors to frame edge
            </text>
          </g>

          {/* Arrow */}
          <g transform="translate(336, 96)">
            <line x1="0" y1="12" x2="34" y2="12" stroke="#fbbf24" strokeWidth="2" />
            <polygon points="30,7 40,12 30,17" fill="#fbbf24" />
            <text x="18" y="2" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#fbbf24">
              150 px
            </text>
          </g>

          {/* Right: 4K Detail -> 150px Thumbnail Collapse */}
          <g transform="translate(384, 16)">
            <rect width="238" height="186" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="119" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
              THUMBNAIL COLLAPSE TEST
            </text>
            {/* Tiny thumbnail frame */}
            <rect x="59" y="44" width="120" height="82" rx="4" fill="#1b1c20" stroke="#38bdf8" strokeWidth="1.5" />
            <rect x="59" y="96" width="120" height="30" rx="2" fill="#52525b" />
            <rect x="107" y="60" width="24" height="40" rx="2" fill="#fafafa" />
            <rect x="112" y="52" width="14" height="8" fill="#09090b" />
            <text x="119" y="146" textAnchor="middle" fontSize="8.5" fill="#d4d4d8">
              Micro-pores &amp; small text vanish
            </text>
            <text x="119" y="164" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
              Only macro 3-value masses survive
            </text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 22. ContrastBudgetDiagram
 * Visual Weber (Delta I / I) step demo + Michelson label vs stone texture bars.
 */
export function ContrastBudgetDiagram() {
  return (
    <VisualDiagramFrame
      title="Weber (ΔI / I) Sensitivity & Michelson Contrast Budget"
      subtitle="Identical luminance steps look loud in dark Zones and invisible in bright Zones"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 220"
          className="block h-auto w-full"
          role="img"
          aria-label="Weber contrast diagram showing identical +0.08 patch popping on dark Zone II vs barely visible on bright Zone VIII, plus Michelson label versus quiet stone bars"
        >
          {/* Left: Weber Law Demo */}
          <g transform="translate(18, 16)">
            <rect width="300" height="188" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="150" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
              WEBER LAW · C = ΔI / I (+0.08 STEP)
            </text>

            {/* Dark Zone II surround */}
            <rect x="20" y="36" width="122" height="104" rx="5" fill="#18191e" stroke="#3f3f46" />
            <rect x="52" y="58" width="58" height="48" rx="3" fill="#32343d" />
            <text x="81" y="86" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#fafafa">
              +0.08
            </text>
            <text x="81" y="130" textAnchor="middle" fontSize="8.5" fill="#fca5a5">
              Zone II → POPS LOUDLY
            </text>

            {/* Bright Zone VIII surround */}
            <rect x="158" y="36" width="122" height="104" rx="5" fill="#d4d4d8" stroke="#a1a1aa" />
            <rect x="190" y="58" width="58" height="48" rx="3" fill="#e4e4e7" />
            <text x="219" y="86" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#52525b">
              +0.08
            </text>
            <text x="219" y="130" textAnchor="middle" fontSize="8.5" fill="#27272a">
              Zone VIII → BARELY SEEN
            </text>

            <text x="150" y="168" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#38bdf8">
              Shadow errors (Zone I–III) show up 5× faster than highlights
            </text>
          </g>

          {/* Right: Michelson Contrast */}
          <g transform="translate(334, 16)">
            <rect width="288" height="188" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="144" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fafafa">
              MICHELSON · (Imax − Imin) / (Imax + Imin)
            </text>

            {/* Crisp Label Bars >= 0.65 */}
            <rect x="20" y="36" width="248" height="58" rx="5" fill="#18181b" stroke="#3f3f46" />
            <text x="32" y="53" fontSize="8.5" fontWeight="700" fill="#86efac">
              HERO LABEL TARGET · C_M ≥ 0.65
            </text>
            <rect x="32" y="64" width="38" height="18" rx="1" fill="#fafafa" />
            <rect x="78" y="64" width="38" height="18" rx="1" fill="#fafafa" />
            <rect x="124" y="64" width="38" height="18" rx="1" fill="#fafafa" />
            <rect x="170" y="64" width="38" height="18" rx="1" fill="#fafafa" />
            <text x="218" y="77" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fafafa">
              CRISP
            </text>

            {/* Quiet Stone Stripes <= 0.15 */}
            <rect x="20" y="106" width="248" height="58" rx="5" fill="#2a2b31" stroke="#3f3f46" />
            <text x="32" y="123" fontSize="8.5" fontWeight="700" fill="#a1a1aa">
              PLINTH STONE TARGET · C_M ≤ 0.15
            </text>
            <rect x="32" y="134" width="38" height="18" rx="1" fill="#363840" />
            <rect x="78" y="134" width="38" height="18" rx="1" fill="#363840" />
            <rect x="124" y="134" width="38" height="18" rx="1" fill="#363840" />
            <rect x="170" y="134" width="38" height="18" rx="1" fill="#363840" />
            <text x="218" y="147" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#a1a1aa">
              CALM
            </text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 23. SurroundAdaptationDiagram
 * Bartleson-Breneman visual strip comparing identical mid-dark frame on Dark OLED, White Web, and Matte Print.
 */
export function SurroundAdaptationDiagram() {
  return (
    <VisualDiagramFrame
      title="Bartleson–Breneman Surround Adaptation & Print Collapse"
      subtitle="The identical mid-dark frame changes perceived shadow depth across OLED, Web UI, and uncoated paper"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 220"
          className="block h-auto w-full"
          role="img"
          aria-label="Bartleson-Breneman comparison showing the same mid-dark bottle frame inside a black OLED surround, white web page surround, and matte paper surround"
        >
          {/* 1. Dark OLED Surround */}
          <g transform="translate(16, 16)">
            <rect width="192" height="188" rx="8" fill="#040406" stroke="#27272a" />
            <text x="96" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              1. BLACK OLED (DARK)
            </text>
            {/* Inner image */}
            <rect x="28" y="34" width="136" height="106" rx="4" fill="#1e1f25" stroke="#3f3f46" />
            <rect x="28" y="108" width="136" height="32" fill="#2b2d35" />
            <rect x="78" y="54" width="36" height="62" rx="4" fill="#d4d4d8" />
            <rect x="86" y="44" width="20" height="10" fill="#09090b" />
            <text x="96" y="160" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
              &gt;1000:1 · γ 1.2–1.5
            </text>
            <text x="96" y="176" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Looks punchy &amp; open
            </text>
          </g>

          {/* 2. White Web Surround */}
          <g transform="translate(224, 16)">
            <rect width="192" height="188" rx="8" fill="#f4f4f5" stroke="#d4d4d8" />
            <text x="96" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#18181b">
              2. WHITE WEB UI (AVG)
            </text>
            {/* Identical inner image */}
            <rect x="28" y="34" width="136" height="106" rx="4" fill="#1e1f25" stroke="#a1a1aa" />
            <rect x="28" y="108" width="136" height="32" fill="#2b2d35" />
            <rect x="78" y="54" width="36" height="62" rx="4" fill="#d4d4d8" />
            <rect x="86" y="44" width="20" height="10" fill="#09090b" />
            <text x="96" y="160" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#0369a1">
              Lateral suppression
            </text>
            <text x="96" y="176" textAnchor="middle" fontSize="8.5" fill="#3f3f46">
              Darks read heavier
            </text>
          </g>

          {/* 3. Matte Paper Surround */}
          <g transform="translate(432, 16)">
            <rect width="192" height="188" rx="8" fill="#e7e5e0" stroke="#d6d3cd" />
            <text x="96" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1c1917">
              3. MATTE PAPER (PRINT)
            </text>
            {/* Compressed shadow floor */}
            <rect x="28" y="34" width="136" height="106" rx="4" fill="#323338" stroke="#a8a29e" />
            <rect x="28" y="108" width="136" height="32" fill="#3d3f46" />
            <rect x="78" y="54" width="36" height="62" rx="4" fill="#d4d4d8" />
            <rect x="86" y="44" width="20" height="10" fill="#292a2f" />
            <text x="96" y="160" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#b45309">
              L* 12–95 (~35:1)
            </text>
            <text x="96" y="176" textAnchor="middle" fontSize="8.5" fill="#44403c">
              Lift Z I–II by +0.5 stop
            </text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 24. HapticAndGoboDiagram
 * 4 handbook tiles: Cold Mineral, Warm Textile, Wet Liquid Meniscus, and Gobo Shadow Projection.
 */
export function HapticAndGoboDiagram() {
  return (
    <VisualDiagramFrame
      title="Haptic Surface Physics & Motivated Gobo Projection"
      subtitle="Light angle, capillary wetting curves, and architectural gobos communicate touch and place"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 215"
          className="block h-auto w-full"
          role="img"
          aria-label="Four tiles illustrating cold mineral bevel glint, warm textile grazing rim, wet liquid meniscus under 90 degrees versus hydrophobic bead, and gobo light projection"
        >
          {/* 1. Cold Mineral */}
          <g transform="translate(14, 16)">
            <rect width="144" height="182" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="72" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              COLD MINERAL
            </text>
            <rect x="16" y="34" width="112" height="96" rx="4" fill="#1b1c20" />
            {/* Faceted stone block */}
            <polygon points="32,114 42,68 96,62 112,114" fill="#3f3f46" />
            {/* Crisp grazing bevel highlight */}
            <polyline points="42,68 96,62" stroke="#f4f4f5" strokeWidth="2.5" />
            {/* Zone 0 contact seam */}
            <rect x="30" y="114" width="84" height="5" fill="#09090b" />
            <text x="72" y="150" textAnchor="middle" fontSize="8.5" fill="#38bdf8">
              Hard bevel glint
            </text>
            <text x="72" y="166" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              + Zone 0 contact crease
            </text>
          </g>

          {/* 2. Warm Textile */}
          <g transform="translate(170, 16)">
            <rect width="144" height="182" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="72" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              WARM TEXTILE
            </text>
            <rect x="16" y="34" width="112" height="96" rx="4" fill="#1b1c20" />
            {/* Soft draped folds */}
            <path d="M 24 120 Q 52 58 76 92 T 120 76 L 120 124 L 24 124 Z" fill="#44403c" />
            {/* Velvet grazing edge sheen */}
            <path d="M 24 120 Q 52 58 76 92 T 120 76" fill="none" stroke="#e7e5e4" strokeWidth="3" opacity="0.7" />
            <text x="72" y="150" textAnchor="middle" fontSize="8.5" fill="#fbbf24">
              Velvet grazing sheen
            </text>
            <text x="72" y="166" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              + Soft catenary drape
            </text>
          </g>

          {/* 3. Wet Liquid Meniscus */}
          <g transform="translate(326, 16)">
            <rect width="144" height="182" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="72" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              WET MENISCUS
            </text>
            <rect x="16" y="34" width="112" height="96" rx="4" fill="#1b1c20" />
            {/* Surface line */}
            <line x1="22" y1="80" x2="122" y2="80" stroke="#71717a" strokeWidth="1.5" />
            {/* Good < 90 deg wetting meniscus */}
            <path d="M 36 80 Q 72 52 108 80 Z" fill="#38bdf8" opacity="0.35" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="72" y="48" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#86efac">
              PASS: θ &lt; 90°
            </text>
            {/* Bad > 110 deg CGI bead */}
            <line x1="22" y1="120" x2="122" y2="120" stroke="#71717a" strokeWidth="1.5" />
            <circle cx="72" cy="106" r="13" fill="#ef4444" opacity="0.3" stroke="#ef4444" strokeWidth="1.5" />
            <text x="72" y="91" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#fca5a5">
              FAIL: θ &gt; 110° ball
            </text>
            <text x="72" y="150" textAnchor="middle" fontSize="8.5" fill="#86efac">
              Capillary adhesion
            </text>
            <text x="72" y="166" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              No Teflon spheres
            </text>
          </g>

          {/* 4. Gobo Shadow Projection */}
          <g transform="translate(482, 16)">
            <rect width="144" height="182" rx="8" fill="#15161b" stroke="#27272a" />
            <text x="72" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fafafa">
              GOBO THEATER
            </text>
            <rect x="16" y="34" width="112" height="96" rx="4" fill="#15161b" />
            {/* Collimated beam cone */}
            <polygon points="24,42 124,66 124,122 24,54" fill="#fbbf24" opacity="0.16" />
            {/* Slotted gobo mask */}
            <line x1="60" y1="44" x2="60" y2="54" stroke="#fafafa" strokeWidth="3" />
            <line x1="60" y1="60" x2="60" y2="70" stroke="#fafafa" strokeWidth="3" />
            <line x1="60" y1="76" x2="60" y2="86" stroke="#fafafa" strokeWidth="3" />
            {/* Projected bright bands on L4 wall */}
            <polygon points="84,78 122,70 122,82 84,90" fill="#fef08a" opacity="0.7" />
            <polygon points="84,98 122,90 122,102 84,110" fill="#fef08a" opacity="0.7" />
            <text x="72" y="150" textAnchor="middle" fontSize="8.5" fill="#fbbf24">
              1°–3° collimated beam
            </text>
            <text x="72" y="166" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
              Motivated window shafts
            </text>
          </g>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 25. MultiSkuAlignmentDiagram
 * Lineup of 4 diverse SKU silhouettes locked to 0° pitch, 25% horizon, Zone V plinth, and +35° cast shadows.
 */
export function MultiSkuAlignmentDiagram() {
  return (
    <VisualDiagramFrame
      title="Multi-SKU Geometric & Lighting Alignment"
      subtitle="Lock 0° sensor pitch, 25% plinth horizon, real height ratios, Zone V floor, and +35° shadow angle"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 218"
          className="block h-auto w-full"
          role="img"
          aria-label="Lineup of four diverse SKU silhouettes locked to a shared zero degree camera pitch, 25 percent horizon line, Zone V plinth, and +35 degree cast shadows"
        >
          {/* Backdrop */}
          <rect x="16" y="14" width="608" height="148" rx="6" fill="#18191e" stroke="#27272a" />

          {/* Shared 25% Plinth Horizon (y=124) */}
          <rect x="16" y="124" width="608" height="38" rx="2" fill="#52525b" />
          <line x1="16" y1="124" x2="624" y2="124" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="26" y="118" fontSize="8.5" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#38bdf8">
            LOCKED 25% HORIZON LINE (L3 / L4)
          </text>
          <text x="26" y="152" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fafafa">
            ZONE V PLINTH · 18% GRAY (SDR ~0.45)
          </text>

          {/* Shared +35 deg Cast Shadows throwing left */}
          <polygon points="74,142 134,142 114,148 54,148" fill="#09090b" opacity="0.7" />
          <polygon points="222,142 266,142 246,148 202,148" fill="#09090b" opacity="0.7" />
          <polygon points="348,142 406,142 386,148 328,148" fill="#09090b" opacity="0.7" />
          <polygon points="484,142 548,142 528,148 464,148" fill="#09090b" opacity="0.7" />

          {/* SKU 1: 150 ml Tall Cleanser */}
          <rect x="92" y="34" width="42" height="108" rx="4" fill="#d4d4d8" />
          <rect x="103" y="24" width="20" height="10" rx="1" fill="#09090b" />
          <rect x="100" y="64" width="26" height="44" rx="1" fill="#fafafa" />

          {/* SKU 2: 30 ml Dropper */}
          <rect x="234" y="72" width="32" height="70" rx="3" fill="#d97706" opacity="0.85" />
          <rect x="242" y="54" width="16" height="18" rx="1" fill="#09090b" />
          <rect x="246" y="42" width="8" height="12" rx="4" fill="#27272a" />

          {/* SKU 3: 50 ml Squat Jar */}
          <rect x="358" y="96" width="52" height="46" rx="4" fill="#e4e4e7" />
          <rect x="358" y="88" width="52" height="10" rx="2" fill="#18181b" />

          {/* SKU 4: Outer Carton */}
          <rect x="494" y="42" width="54" height="100" rx="1" fill="#27272a" stroke="#71717a" />
          <rect x="504" y="62" width="34" height="40" fill="#fafafa" />

          {/* 0 deg vertical pitch check lines */}
          <line x1="113" y1="20" x2="113" y2="152" stroke="#86efac" strokeWidth="0.9" strokeDasharray="2 3" />
          <line x1="250" y1="36" x2="250" y2="152" stroke="#86efac" strokeWidth="0.9" strokeDasharray="2 3" />
          <line x1="384" y1="78" x2="384" y2="152" stroke="#86efac" strokeWidth="0.9" strokeDasharray="2 3" />
          <line x1="521" y1="34" x2="521" y2="152" stroke="#86efac" strokeWidth="0.9" strokeDasharray="2 3" />

          {/* Labels underneath */}
          <g fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#d4d4d8" textAnchor="middle">
            <text x="113" y="180">150 ml CLEANSER</text>
            <text x="250" y="180">30 ml DROPPER</text>
            <text x="384" y="180">50 ml JAR</text>
            <text x="521" y="180">CARTON BOX</text>
          </g>
          <text x="320" y="202" textAnchor="middle" fontSize="8.5" fill="#86efac">
            0° camera pitch · 105–135 mm locked focal · True mm scale parity · +35° cast shadows
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

/**
 * 26. CampaignPacingDiagram
 * 5-frame horizontal visual storyboard rhythm from Wide Establish to Editorial Spread.
 */
export function CampaignPacingDiagram() {
  const frames = [
    { num: '01', title: 'WIDE ESTABLISH', lens: '50–85 mm', role: 'Atmosphere & space' },
    { num: '02', title: 'HERO PACKSHOT', lens: '105–135 mm', role: '3-value KV anchor' },
    { num: '03', title: 'MACRO HAPTIC', lens: '180 mm 1:1', role: 'Texture & meniscus' },
    { num: '04', title: 'HUMAN SCALE', lens: '85 mm', role: 'S-curve hand grip' },
    { num: '05', title: 'EDITORIAL SPREAD', lens: '50–85 mm', role: 'Spine-safe layout' },
  ];

  return (
    <VisualDiagramFrame
      title="5-Frame Campaign Suite Rhythm"
      subtitle="Vary focal length and proximity across five deliberate roles while locking CCT and Zone key"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 208"
          className="block h-auto w-full"
          role="img"
          aria-label="Five-frame horizontal storyboard showing wide cold establish, hero packshot, macro haptic detail, in-hand human scale, and editorial book spread"
        >
          {frames.map((f, idx) => {
            const x = 14 + idx * 124;
            return (
              <g key={f.num} transform={`translate(${x}, 16)`}>
                <rect width="114" height="154" rx="7" fill="#15161b" stroke="#27272a" />
                <text x="10" y="18" fontSize="8.5" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#38bdf8">
                  {f.num}
                </text>
                <text x="26" y="18" fontSize="8.5" fontWeight="700" fill="#fafafa">
                  {f.title}
                </text>

                {/* Miniature frame preview */}
                <rect x="10" y="26" width="94" height="78" rx="4" fill="#1c1d24" stroke="#3f3f46" />
                {idx === 0 && (
                  <>
                    <polygon points="10,26 56,26 36,104 10,104" fill="#2a2d36" />
                    <rect x="64" y="54" width="14" height="36" rx="2" fill="#e4e4e7" />
                  </>
                )}
                {idx === 1 && (
                  <>
                    <rect x="44" y="40" width="26" height="50" rx="3" fill="#fafafa" />
                    <rect x="50" y="32" width="14" height="8" fill="#09090b" />
                  </>
                )}
                {idx === 2 && (
                  <>
                    <rect x="20" y="34" width="74" height="62" rx="8" fill="#52525b" />
                    <path d="M 38 78 Q 57 52 76 78 Z" fill="#38bdf8" opacity="0.65" />
                  </>
                )}
                {idx === 3 && (
                  <>
                    <path d="M 18 98 Q 38 66 64 72" fill="none" stroke="#d6b49c" strokeWidth="7" strokeLinecap="round" />
                    <rect x="50" y="38" width="22" height="44" rx="3" fill="#fafafa" />
                  </>
                )}
                {idx === 4 && (
                  <>
                    <rect x="16" y="34" width="82" height="62" rx="2" fill="#27272a" />
                    <line x1="57" y1="34" x2="57" y2="96" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 2" />
                    <rect x="24" y="44" width="18" height="34" rx="2" fill="#fafafa" />
                    <line x1="66" y1="54" x2="90" y2="54" stroke="#a1a1aa" strokeWidth="2" />
                    <line x1="66" y1="62" x2="86" y2="62" stroke="#71717a" strokeWidth="1.5" />
                  </>
                )}

                <text x="57" y="122" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#fbbf24">
                  {f.lens}
                </text>
                <text x="57" y="140" textAnchor="middle" fontSize="8.5" fill="#a1a1aa">
                  {f.role}
                </text>

                {idx < 4 && (
                  <polygon points="117,64 123,68 117,72" fill="#71717a" />
                )}
              </g>
            );
          })}

          <text x="320" y="192" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#86efac">
            Series DNA Lock: ΔCCT ≤ 200 K · Plinth Zone ±0.25 stop · Fixed Key Azimuth
          </text>
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}

type PhotoPresetId = 'blossfeldt' | 'adams' | 'heda' | 'bourdin' | 'diorAddict';
type DeconstructMode = 'original' | 'annotated' | 'notan';

interface PhotoDeconstructSpec {
  viewBox: string;
  armatures: { d: string; label?: string; lx?: number; ly?: number }[];
  gazePath: string;
  gazeStops: { n: string; x: number; y: number }[];
  zonePins: { zone: string; x: number; y: number; dx?: number; dy?: number }[];
  edgeCallouts: { label: string; x: number; y: number; tx: number; ty: number }[];
  summary: string;
}

const PHOTO_DECONSTRUCT_SPECS: Record<PhotoPresetId, PhotoDeconstructSpec> = {
  blossfeldt: {
    viewBox: '0 0 1280 1629',
    armatures: [
      { d: 'M 795 190 L 795 1625', label: 'VERTICAL SPINE', lx: 915, ly: 1525 },
      { d: 'M 1078 392 L 365 1020', label: 'COUNTER-BALANCE AXIS', lx: 640, ly: 660 },
    ],
    gazePath: 'M 795 215 C 940 145 1135 240 1078 392 C 995 570 535 660 365 1020',
    gazeStops: [
      { n: '1', x: 795, y: 215 },
      { n: '2', x: 1078, y: 392 },
      { n: '3', x: 365, y: 1020 },
    ],
    zonePins: [
      { zone: 'Z VII–VIII · Paper (L 75%)', x: 1050, y: 1400, dx: 0, dy: 0 },
      { zone: 'Z I–II · Stem (L 19%)', x: 795, y: 1200, dx: 185, dy: 0 },
      { zone: 'Z II · Coil Rim (L 10–39%)', x: 318, y: 1010, dx: -10, dy: 195 },
    ],
    edgeCallouts: [
      { label: '100% Bord Franc', x: 760, y: 800, tx: 480, ty: 800 },
      { label: 'Top Loop Margin', x: 165, y: 125, tx: 315, ty: 65 },
    ],
    summary:
      'Quiet Z VII–VIII cream paper (75% luma) slows gaze; 100% bord franc silhouette isolates the Z I–II stem and Fibonacci coil.',
  },
  adams: {
    viewBox: '0 0 1280 1025',
    armatures: [
      { d: 'M 40 442 L 1240 442', label: 'PEAK BASE HORIZON', lx: 195, ly: 424 },
      { d: 'M 405 442 L 750 222 L 1065 442 Z', label: 'PEAK TRIANGLE', lx: 750, ly: 184 },
      { d: 'M 945 565 C 795 605 565 675 415 785 C 345 845 535 915 1095 975', label: 'SNAKE RIVER S-LEAD', lx: 745, ly: 915 },
    ],
    gazePath: 'M 415 785 C 565 675 795 605 945 565 C 945 455 835 325 748 235',
    gazeStops: [
      { n: '1', x: 415, y: 785 },
      { n: '2', x: 945, y: 565 },
      { n: '3', x: 748, y: 235 },
    ],
    zonePins: [
      { zone: 'Z 0–I · Pines (L 4%)', x: 230, y: 920, dx: 0, dy: 0 },
      { zone: 'Z VIII · River (L 82%)', x: 405, y: 785, dx: 190, dy: 30 },
      { zone: 'Z IV–V · Cloud (L 48%)', x: 675, y: 175, dx: -235, dy: -25 },
      { zone: 'Z VIII · Snow (L 82%)', x: 691, y: 278, dx: -235, dy: 22 },
    ],
    edgeCallouts: [
      { label: 'Bord franc (Ridge)', x: 750, y: 222, tx: 1025, ty: 245 },
      { label: 'Bord doux (Storm)', x: 960, y: 135, tx: 1045, ty: 95 },
    ],
    summary:
      'Luminous Z VIII Snake River S-lead (82% luma) pulls the eye from Z 0–I pines across the y=442 valley floor to the Z VIII Teton crest.',
  },
  heda: {
    viewBox: '0 0 1280 1002',
    armatures: [
      { d: 'M 255 660 L 905 65 L 1140 795 Z', label: 'BAROQUE PYRAMID', lx: 655, ly: 145 },
      { d: 'M 0 522 L 1280 552', label: 'TABLE HORIZON', lx: 165, ly: 504 },
    ],
    gazePath: 'M 440 705 C 520 560 630 465 738 395 C 810 320 865 245 905 165 C 1020 295 1105 495 1140 685',
    gazeStops: [
      { n: '1', x: 440, y: 705 },
      { n: '2', x: 738, y: 395 },
      { n: '3', x: 905, y: 165 },
      { n: '4', x: 1140, y: 685 },
    ],
    zonePins: [
      { zone: 'Z X · Linen Crest (100%)', x: 365, y: 678, dx: -145, dy: 120 },
      { zone: 'Z V · Cloth Mid (54%)', x: 480, y: 720, dx: 70, dy: 140 },
      { zone: 'Z IX–X · Flagon Glint', x: 1022, y: 415, dx: 0, dy: 75 },
      { zone: 'Z 0 · Dark Corner (3%)', x: 1180, y: 860, dx: -165, dy: 45 },
    ],
    edgeCallouts: [
      { label: 'Counterchange: Lid vs Dark', x: 1114, y: 188, tx: 1015, ty: 95 },
      { label: 'Bord Perdu Flagon Base', x: 1190, y: 545, tx: 1045, ty: 575 },
    ],
    summary:
      'Golden pyramid apex at (905,65) over y=522–552 table horizon; counterchange glints + bord perdu drive a 4-stop baroque spiral.',
  },
  bourdin: {
    viewBox: '0 0 2000 1332',
    armatures: [
      { d: 'M 0 585 Q 920 645 1990 635', label: 'GRASS HORIZON MASK', lx: 1680, ly: 675 },
      { d: 'M 140 430 Q 820 620 1820 465', label: 'S-CONTOUR', lx: 1380, ly: 390 },
    ],
    gazePath: 'M 360 395 C 580 480 770 595 945 622 C 1135 585 1335 495 1520 475',
    gazeStops: [
      { n: '1', x: 360, y: 395 },
      { n: '2', x: 945, y: 622 },
      { n: '3', x: 1520, y: 475 },
    ],
    zonePins: [
      { zone: 'Z VIII · Lit Shoulder (85%)', x: 280, y: 350, dx: 120, dy: -165 },
      { zone: 'Z V–VI · Cheek (57%)', x: 915, y: 605, dx: -150, dy: 215 },
      { zone: 'Z II · Hair Wave (27%)', x: 1460, y: 440, dx: 50, dy: -195 },
      { zone: 'Z II · Emerald Grass (21%)', x: 1400, y: 1050, dx: 0, dy: 0 },
    ],
    edgeCallouts: [
      { label: 'Botanical Mask (L1/L2)', x: 820, y: 650, tx: 460, ty: 940 },
      { label: 'Red / Green Tension', x: 1620, y: 545, tx: 1620, ty: 785 },
    ],
    summary:
      'Z VIII lit shoulder (85% luma) leads across the masked y=585–635 botanical horizon into the peeking eye and red/green tension.',
  },
  diorAddict: {
    viewBox: '0 0 819 1024',
    armatures: [
      { d: 'M 410 65 L 410 840', label: 'COLUMN AXIS', lx: 515, ly: 82 },
      { d: 'M 0 833 L 819 839', label: 'MARBLE HORIZON', lx: 145, ly: 818 },
      { d: 'M 259 518 C 305 690 460 760 576 920', label: 'LIQUID ASYMMETRY', lx: 185, ly: 655 },
    ],
    gazePath:
      'M 435 620 C 485 520 515 445 500 375 C 485 275 450 195 410 145 C 335 280 285 450 280 565 C 285 735 425 855 576 920 C 515 905 455 885 420 865',
    gazeStops: [
      { n: '1', x: 435, y: 620 },
      { n: '2', x: 500, y: 375 },
      { n: '3', x: 410, y: 145 },
      { n: '4', x: 576, y: 920 },
    ],
    zonePins: [
      { zone: 'Z V · Rose Top (L 52%)', x: 140, y: 95, dx: 45, dy: 0 },
      { zone: 'Z IX · Rim Halo (L 93%)', x: 155, y: 575, dx: 15, dy: -55 },
      { zone: 'Z VI · Cavitation (L 62%)', x: 500, y: 375, dx: 145, dy: -15 },
      { zone: 'Z 0–II · Chrome Lock (0.1%)', x: 413, y: 704, dx: -215, dy: 45 },
      { zone: 'Z VII · Overhang Drop (L 75%)', x: 576, y: 920, dx: 95, dy: 42 },
    ],
    edgeCallouts: [
      { label: 'Bord Franc · Chrome', x: 392, y: 506, tx: 165, ty: 380 },
      { label: 'Bord Doux · Rose Glow', x: 645, y: 560, tx: 655, ty: 245 },
      { label: 'Spill Pierces Plinth', x: 562, y: 842, tx: 655, ty: 785 },
    ],
    summary:
      'High-Key 71.2% light massing with 1.7% surgical chrome/cavitation blacks (ΔL > 85%, Sobel Ratio 9.3×) and syrup overhang piercing the y=833–839 plinth horizon.',
  },
};

const VISUAL_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

function prefixVisualSrc(src: string) {
  if (src.startsWith('/') && !src.startsWith('//')) {
    return `${VISUAL_BASE_PATH}${src}`;
  }
  return src;
}

/**
 * 27. PhotoDeconstructionFigure
 * Interactive reference plate viewer toggling Original Photo, Annotated Deconstruction, and Squint/Notan View.
 */
export function PhotoDeconstructionFigure({
  src,
  alt,
  caption,
  credit,
  preset,
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  preset: PhotoPresetId;
}) {
  const [mode, setMode] = useState<DeconstructMode>('original');
  const spec = PHOTO_DECONSTRUCT_SPECS[preset];
  const [, , vbWStr, vbHStr] = spec.viewBox.split(' ');
  const vbW = Number(vbWStr) || 1280;
  const vbH = Number(vbHStr) || 1000;
  const scaleFactor = vbW / 640;

  const modes: { id: DeconstructMode; label: string }[] = [
    { id: 'original', label: 'Original Photo' },
    { id: 'annotated', label: 'Annotated Deconstruction' },
    { id: 'notan', label: 'Squint / Notan View' },
  ];

  return (
    <VisualDiagramFrame
      title="Master Plate Study · Interactive Deconstruction"
      subtitle="Toggle between uncropped original, structural overlay, and live 6 px squint Notan preview"
      defaultMobileZoom="fit"
      wideSvgMode={false}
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
      <PhotoDeconstructionCanvas
        src={src}
        alt={alt}
        caption={caption}
        credit={credit}
        preset={preset}
        mode={mode}
        spec={spec}
        vbW={vbW}
        vbH={vbH}
        scaleFactor={scaleFactor}
      />
    </VisualDiagramFrame>
  );
}

function PhotoDeconstructionCanvas({
  src,
  alt,
  caption,
  credit,
  preset,
  mode,
  spec,
  vbW,
  vbH,
  scaleFactor,
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  preset: PhotoPresetId;
  mode: DeconstructMode;
  spec: PhotoDeconstructSpec;
  vbW: number;
  vbH: number;
  scaleFactor: number;
}) {
  const inLightbox = useContext(DiagramLightboxContext);
  return (
    <>
      <div className="flex justify-center overflow-hidden rounded-lg border border-fd-border bg-fd-muted/25">
        <div className="relative inline-block max-w-full overflow-hidden">
          <img
            src={prefixVisualSrc(src)}
            alt={alt}
            loading="lazy"
            className={`block w-auto max-w-full object-contain transition-all duration-300 ${
              inLightbox ? 'max-h-[78dvh]' : 'max-h-[460px]'
            } ${mode === 'notan' ? 'scale-[1.03]' : ''}`}
            style={
              mode === 'notan'
                ? { filter: 'blur(6px) grayscale(100%) contrast(165%)' }
                : undefined
            }
          />

          {mode === 'annotated' && (
            <svg
              viewBox={spec.viewBox}
              className="pointer-events-none absolute inset-0 h-full w-full"
              role="img"
              aria-label={`Annotated deconstruction overlay for ${caption}`}
            >
              <defs>
                <marker
                  id={`pd-arrow-${preset}`}
                  markerWidth={8 * scaleFactor}
                  markerHeight={8 * scaleFactor}
                  refX={6 * scaleFactor}
                  refY={3 * scaleFactor}
                  orient="auto"
                >
                  <path
                    d={`M0,0 L${6 * scaleFactor},${3 * scaleFactor} L0,${6 * scaleFactor} Z`}
                    fill="#fbbf24"
                  />
                </marker>
              </defs>

              <rect width={vbW} height={vbH} fill="#09090b" fillOpacity="0.18" />

              {/* Armatures */}
              {spec.armatures.map((arm, idx) => (
                <g key={idx}>
                  <path
                    d={arm.d}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth={2.2 * scaleFactor}
                    strokeDasharray={`${7 * scaleFactor} ${5 * scaleFactor}`}
                    opacity="0.9"
                  />
                  {arm.label && arm.lx !== undefined && arm.ly !== undefined && (
                    <text
                      x={arm.lx}
                      y={arm.ly}
                      textAnchor="middle"
                      fontSize={10 * scaleFactor}
                      fontWeight="700"
                      fontFamily="ui-monospace, monospace"
                      fill="#38bdf8"
                      stroke="#09090b"
                      strokeWidth={3 * scaleFactor}
                      paintOrder="stroke"
                    >
                      {arm.label}
                    </text>
                  )}
                </g>
              ))}

              {/* Gaze Path */}
              <path
                d={spec.gazePath}
                fill="none"
                stroke="#fbbf24"
                strokeWidth={3 * scaleFactor}
                markerEnd={`url(#pd-arrow-${preset})`}
              />
              {spec.gazeStops.map((stop) => (
                <g key={stop.n}>
                  <circle
                    cx={stop.x}
                    cy={stop.y}
                    r={14 * scaleFactor}
                    fill="#fbbf24"
                    stroke="#09090b"
                    strokeWidth={2.5 * scaleFactor}
                  />
                  <text
                    x={stop.x}
                    y={stop.y + 4.5 * scaleFactor}
                    textAnchor="middle"
                    fontSize={12 * scaleFactor}
                    fontWeight="800"
                    fontFamily="ui-monospace, monospace"
                    fill="#09090b"
                  >
                    {stop.n}
                  </text>
                </g>
              ))}

              {/* Zone Pins */}
              {spec.zonePins.map((pin) => {
                const bx = pin.x + (pin.dx ?? 0);
                const by = pin.y + (pin.dy ?? 0);
                const pillW = Math.max(88, pin.zone.length * 6.8 + 16) * scaleFactor;
                const pillH = 22 * scaleFactor;
                return (
                  <g key={pin.zone}>
                    {(pin.dx || pin.dy) && (
                      <line
                        x1={pin.x}
                        y1={pin.y}
                        x2={bx}
                        y2={by}
                        stroke="#86efac"
                        strokeWidth={1.6 * scaleFactor}
                      />
                    )}
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={4.5 * scaleFactor}
                      fill="#86efac"
                      stroke="#09090b"
                      strokeWidth={1.5 * scaleFactor}
                    />
                    <rect
                      x={bx - pillW / 2}
                      y={by - pillH / 2}
                      width={pillW}
                      height={pillH}
                      rx={5 * scaleFactor}
                      fill="#09090b"
                      fillOpacity="0.86"
                      stroke="#86efac"
                      strokeWidth={1.4 * scaleFactor}
                    />
                    <text
                      x={bx}
                      y={by + 4 * scaleFactor}
                      textAnchor="middle"
                      fontSize={9.5 * scaleFactor}
                      fontWeight="700"
                      fontFamily="ui-monospace, monospace"
                      fill="#86efac"
                    >
                      {pin.zone}
                    </text>
                  </g>
                );
              })}

              {/* Edge Callouts */}
              {spec.edgeCallouts.map((edge) => {
                const pillW = Math.max(106, edge.label.length * 6.5 + 16) * scaleFactor;
                const pillH = 22 * scaleFactor;
                return (
                  <g key={edge.label}>
                    <line
                      x1={edge.x}
                      y1={edge.y}
                      x2={edge.tx}
                      y2={edge.ty}
                      stroke="#f4f4f5"
                      strokeWidth={1.6 * scaleFactor}
                    />
                    <circle cx={edge.x} cy={edge.y} r={4 * scaleFactor} fill="#f4f4f5" />
                    <rect
                      x={edge.tx - pillW / 2}
                      y={edge.ty - pillH / 2}
                      width={pillW}
                      height={pillH}
                      rx={5 * scaleFactor}
                      fill="#18181b"
                      fillOpacity="0.9"
                      stroke="#e4e4e7"
                      strokeWidth={1.4 * scaleFactor}
                    />
                    <text
                      x={edge.tx}
                      y={edge.ty + 4 * scaleFactor}
                      textAnchor="middle"
                      fontSize={9.5 * scaleFactor}
                      fontWeight="600"
                      fill="#fafafa"
                    >
                      {edge.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      </div>

      {/* Mode Summary & Legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-fd-muted-foreground">
        <span className="font-medium text-fd-foreground/90">
          {mode === 'original'
            ? caption
            : mode === 'annotated'
              ? spec.summary
              : 'Squint / Notan View (6 px Gaussian blur + grayscale + 165% contrast): strips micro-detail so only macro value masses remain.'}
        </span>
        <span className="opacity-75">Credit: {credit}</span>
      </div>

      {mode === 'annotated' && (
        <div className="mt-2 flex flex-wrap gap-3 border-t border-fd-border pt-2 text-[11px] font-mono text-fd-muted-foreground">
          <span className="text-amber-400">
            ● {spec.gazeStops.map((s) => s.n).join('→')} Gaze Path
          </span>
          <span className="text-sky-400">-- Armature Axis</span>
          <span className="text-emerald-400">■ Zone / Color Pin</span>
          <span className="text-zinc-200">□ Edge Callout</span>
        </div>
      )}
    </>
  );
}

/**
 * 28. DeltaLPlainDiagram
 * Visual primer explaining ΔL ("Delta-L" = brightness jump between two touching surfaces).
 */
export function DeltaLPlainDiagram() {
  const cases = [
    {
      badge: 'ΔL = 6%  (< 0.5 stop)',
      title: 'Edge Disappears',
      note: 'Bottle (50%) vs. Stone (44%)',
      verdict: 'Too close — muddy merger',
      bg: '#707075',
      fg: '#808086',
      accent: '#fca5a5',
      fgText: '#18181b',
    },
    {
      badge: 'ΔL = 18%  (~1.2 stops)',
      title: 'Quiet Texture',
      note: 'Ridge (54%) vs. Shadow (36%)',
      verdict: 'Calm background / plinth',
      bg: '#5b5d63',
      fg: '#8a8d94',
      accent: '#fde68a',
      fgText: '#18181b',
    },
    {
      badge: 'ΔL = 62%  (~3.5 stops)',
      title: 'Instant Eye Magnet',
      note: 'Cream (84%) vs. Sky (22%)',
      verdict: 'Save exclusively for Hero!',
      bg: '#383a40',
      fg: '#d6d8dd',
      accent: '#86efac',
      fgText: '#18181b',
    },
  ];

  return (
    <VisualDiagramFrame
      title="What Is ΔL (Delta-L)? Simply the Brightness Jump at an Edge"
      subtitle="Δ = difference · L = luminance (0% black → 100% white) · ΔL = |L_object − L_background|"
    >
      <div className="overflow-hidden rounded-lg border border-fd-border bg-[#0f1013]">
        <svg
          viewBox="0 0 640 212"
          className="block h-auto w-full"
          role="img"
          aria-label="Three visual examples of Delta-L brightness jump: 6% merged edge, 18% gentle texture, and 62% crisp hero snap"
        >
          {cases.map((c, idx) => {
            const x = 14 + idx * 206;
            return (
              <g key={c.badge} transform={`translate(${x}, 14)`}>
                <rect width="198" height="184" rx="8" fill="#15161b" stroke="#27272a" />

                {/* Top Badge */}
                <text
                  x="99"
                  y="22"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                  fill={c.accent}
                >
                  {c.badge}
                </text>

                {/* Surround Square + Inner Object Square */}
                <rect x="24" y="34" width="150" height="90" rx="6" fill={c.bg} />
                <rect x="74" y="49" width="50" height="60" rx="5" fill={c.fg} />
                <text
                  x="99"
                  y="83"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                  fill={c.fgText}
                >
                  HERO
                </text>

                {/* Plain-language labels */}
                <text x="99" y="143" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fafafa">
                  {c.title}
                </text>
                <text
                  x="99"
                  y="159"
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="ui-monospace, monospace"
                  fill="#a1a1aa"
                >
                  {c.note}
                </text>
                <text x="99" y="175" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={c.accent}>
                  {c.verdict}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </VisualDiagramFrame>
  );
}
