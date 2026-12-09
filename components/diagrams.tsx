import React from 'react';

function DiagramFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <div className="border-b border-fd-border bg-fd-muted/40 px-4 py-2.5">
        <div className="text-xs font-semibold tracking-tight text-fd-foreground">{title}</div>
        {subtitle && <div className="text-[11px] text-fd-muted-foreground">{subtitle}</div>}
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </figure>
  );
}

/** 1. Color Swatch Palette: 100% K vs Rich Black vs Cool Rich Black vs Registration vs Pantone */
export function ColorSwatchPalette() {
  const swatches = [
    {
      name: '100% Black (Text & Barcodes)',
      fr: 'Noir pur 100% K',
      bg: '#231f20',
      text: '#fafafa',
      cmyk: 'C0 M0 Y0 K100',
      tac: 'TAC 100%',
      use: 'Body copy, INCI lists, EAN-13 barcodes',
    },
    {
      name: 'Neutral Rich Black',
      fr: 'Noir soutenu neutre',
      bg: '#0c0c0e',
      text: '#fafafa',
      cmyk: 'C40 M30 Y30 K100',
      tac: 'TAC 200%',
      use: 'Large solid black backgrounds (aplats)',
    },
    {
      name: 'Cool Luxury Rich Black',
      fr: 'Noir profond froid',
      bg: '#05080d',
      text: '#fafafa',
      cmyk: 'C50 M20 Y20 K100',
      tac: 'TAC 190%',
      use: 'Cosmetic cartons & luxury covers',
    },
    {
      name: 'Pantone Spot Example',
      fr: 'Ton direct (ex. Warm Sand)',
      bg: '#d6c3b3',
      text: '#18181b',
      cmyk: 'PANTONE 7501 C',
      tac: '1 Plate',
      use: 'Exact brand match across box & brochure',
    },
    {
      name: 'Finish Spot Swatch',
      fr: 'Dorure / Vernis (Overprint)',
      bg: '#c5a059',
      text: '#18181b',
      cmyk: 'SPOT: DORURE_OR',
      tac: '100% Solid',
      use: 'Hot foil, Spot UV, Emboss (Overprint Fill)',
    },
    {
      name: 'NEVER for Artwork',
      fr: '[Registration / Repérage]',
      bg: '#000000',
      text: '#fca5a5',
      cmyk: 'C100 M100 Y100 K100',
      tac: 'TAC 400% ⚠',
      use: 'Crop marks only — smudges on press!',
    },
  ];

  return (
    <DiagramFrame
      title="Print Black & Spot Color Swatch Palette"
      subtitle="Reference swatches for brochures, INCI micro-text, luxury solid blacks, and finish plates"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {swatches.map((s) => (
          <div
            key={s.name}
            className="overflow-hidden rounded-lg border border-fd-border bg-fd-background"
          >
            <div
              className="flex h-20 flex-col justify-between p-3"
              style={{ backgroundColor: s.bg, color: s.text }}
            >
              <span className="font-mono text-[11px] font-medium opacity-90">{s.cmyk}</span>
              <span className="self-end rounded bg-black/20 px-1.5 py-0.5 font-mono text-[10px]">
                {s.tac}
              </span>
            </div>
            <div className="p-3">
              <div className="text-xs font-semibold text-fd-foreground">{s.name}</div>
              <div className="text-[11px] italic text-fd-muted-foreground">{s.fr}</div>
              <div className="mt-1.5 text-[11px] leading-snug text-fd-muted-foreground">
                {s.use}
              </div>
            </div>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

/** 2. Overprint vs Knockout Diagram */
export function OverprintDiagram() {
  return (
    <DiagramFrame
      title="Overprint (Surimpression) vs. Knockout (Défonce)"
      subtitle="Why 100% K text and special finishes must overprint — and why white must NEVER overprint"
    >
      <svg viewBox="0 0 720 190" className="h-auto w-full" role="img" aria-label="Overprint vs Knockout diagram">
        {/* Panel 1: Knockout with micro-shift */}
        <g transform="translate(10,10)">
          <rect x="0" y="0" width="215" height="170" rx="8" fill="#f4f4f5" stroke="#d4d4d8" />
          <text x="14" y="24" fontSize="11" fontWeight="700" fill="#18181b">1. Knockout (Défonce)</text>
          <text x="14" y="39" fontSize="9.5" fill="#71717a">Paper shows if press shifts 0.1 mm</text>
          <rect x="20" y="54" width="175" height="76" rx="4" fill="#d6c3b3" />
          {/* White knockout gap */}
          <text x="48" y="106" fontSize="38" fontWeight="800" fill="#ffffff">Aa</text>
          {/* Slightly shifted black ink */}
          <text x="51" y="104" fontSize="38" fontWeight="800" fill="#18181b">Aa</text>
          <text x="14" y="152" fontSize="9.5" fill="#b91c1c" fontWeight="600">⚠ White registration halo</text>
        </g>

        {/* Panel 2: Overprint 100% K / Foil */}
        <g transform="translate(252,10)">
          <rect x="0" y="0" width="215" height="170" rx="8" fill="#f4f4f5" stroke="#d4d4d8" />
          <text x="14" y="24" fontSize="11" fontWeight="700" fill="#18181b">2. Overprint (Surimpression)</text>
          <text x="14" y="39" fontSize="9.5" fill="#71717a">Ink prints directly over background</text>
          <rect x="20" y="54" width="175" height="76" rx="4" fill="#d6c3b3" />
          <text x="50" y="105" fontSize="38" fontWeight="800" fill="#18181b">Aa</text>
          <text x="14" y="152" fontSize="9.5" fill="#15803d" fontWeight="600">✓ Razor-sharp, zero white gap</text>
        </g>

        {/* Panel 3: White Overprint Trap */}
        <g transform="translate(494,10)">
          <rect x="0" y="0" width="215" height="170" rx="8" fill="#f4f4f5" stroke="#d4d4d8" />
          <text x="14" y="24" fontSize="11" fontWeight="700" fill="#18181b">3. White Overprint Mistake</text>
          <text x="14" y="39" fontSize="9.5" fill="#71717a">No white ink in CMYK = invisible!</text>
          <rect x="20" y="54" width="175" height="76" rx="4" fill="#27272a" />
          <text x="50" y="105" fontSize="38" fontWeight="800" fill="none" stroke="#71717a" strokeDasharray="3 3">Aa</text>
          <text x="14" y="152" fontSize="9.5" fill="#b91c1c" fontWeight="600">✗ White logo vanishes on press</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

/** 3. Bleed / Trim / Safe Margin Anatomy Diagram */
export function BleedTrimDiagram() {
  return (
    <DiagramFrame
      title="Document Geometry: Bleed, Trim & Safe Margin"
      subtitle="Standard European brochure tolerances (3 mm bleed, 5–10 mm safe margin)"
    >
      <svg viewBox="0 0 700 260" className="h-auto w-full" role="img" aria-label="Bleed Trim Safe Margin diagram">
        {/* Outer Bleed Box (Red) */}
        <rect x="60" y="20" width="360" height="220" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
        {/* Trim Box (Black) */}
        <rect x="82" y="42" width="316" height="176" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
        {/* Safe Margin Box (Blue dashed) */}
        <rect x="108" y="68" width="264" height="124" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5 4" />

        {/* Sample Artwork extending into bleed */}
        <rect x="60" y="20" width="130" height="220" fill="#e4e4e7" opacity="0.65" />
        {/* Text safely inside margin */}
        <text x="210" y="110" fontSize="15" fontWeight="700" fill="#18181b">Safe Content Zone</text>
        <text x="210" y="130" fontSize="11" fill="#52525b">Keep text, logos &amp; folios</text>
        <text x="210" y="146" fontSize="11" fill="#52525b">inside this blue dashed box.</text>

        {/* Crop Marks */}
        <g stroke="currentColor" strokeWidth="1.2">
          <line x1="82" y1="6" x2="82" y2="16" />
          <line x1="398" y1="6" x2="398" y2="16" />
          <line x1="46" y1="42" x2="56" y2="42" />
          <line x1="46" y1="218" x2="56" y2="218" />
        </g>

        {/* Callout Legend on Right */}
        <g transform="translate(450, 44)">
          <rect x="0" y="0" width="14" height="14" rx="3" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
          <text x="24" y="11" fontSize="12" fontWeight="700" fill="currentColor">Bleed (Fond perdu) — +3 mm</text>
          <text x="24" y="27" fontSize="10.5" fill="#71717a">Extend backgrounds &amp; photos here</text>

          <rect x="0" y="56" width="14" height="14" rx="3" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
          <text x="24" y="67" fontSize="12" fontWeight="700" fill="currentColor">Trim Size (Format fini)</text>
          <text x="24" y="83" fontSize="10.5" fill="#71717a">Exact guillotine cut line</text>

          <rect x="0" y="112" width="14" height="14" rx="3" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="24" y="123" fontSize="12" fontWeight="700" fill="currentColor">Safe Margin (Zone tranquille)</text>
          <text x="24" y="139" fontSize="10.5" fill="#71717a">≥ 5 mm inside trim &amp; folds</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

/** 4. Roll Fold vs Accordion Fold Panel Math Diagram */
export function FoldMathDiagram() {
  return (
    <DiagramFrame
      title="A4 Landscape Tri-Fold Panel Math (297 × 210 mm)"
      subtitle="Roll Fold (Pli roulé) requires a 3 mm shorter tuck flap; Accordion Fold (Pli accordéon) uses equal panels"
    >
      <svg viewBox="0 0 700 185" className="h-auto w-full" role="img" aria-label="Roll fold vs Accordion fold panel widths">
        {/* Roll Fold */}
        <g transform="translate(15, 16)">
          <text x="0" y="14" fontSize="12" fontWeight="700" fill="currentColor">Roll Fold (Pli roulé) — Front / Recto</text>
          <rect x="0" y="26" width="97" height="90" fill="#fef3c7" stroke="#18181b" strokeWidth="1.5" />
          <rect x="97" y="26" width="100" height="90" fill="#f4f4f5" stroke="#18181b" strokeWidth="1.5" />
          <rect x="197" y="26" width="100" height="90" fill="#e4e4e7" stroke="#18181b" strokeWidth="1.5" />
          <line x1="97" y1="22" x2="97" y2="122" stroke="#ef4444" strokeDasharray="4 3" strokeWidth="1.5" />
          <line x1="197" y1="22" x2="197" y2="122" stroke="#ef4444" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="48" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181b">97 mm</text>
          <text x="48" y="84" textAnchor="middle" fontSize="9.5" fill="#92400e">Inner Flap (-3 mm)</text>
          <text x="147" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181b">100 mm</text>
          <text x="147" y="84" textAnchor="middle" fontSize="9.5" fill="#52525b">Back Cover</text>
          <text x="247" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181b">100 mm</text>
          <text x="247" y="84" textAnchor="middle" fontSize="9.5" fill="#52525b">Front Cover</text>
          <text x="0" y="142" fontSize="10" fill="#71717a">Verso reverses order: 100 mm + 100 mm + 97 mm = 297 mm</text>
        </g>

        {/* Accordion Fold */}
        <g transform="translate(370, 16)">
          <text x="0" y="14" fontSize="12" fontWeight="700" fill="currentColor">Accordion / Z-Fold (Pli accordéon)</text>
          <rect x="0" y="26" width="100" height="90" fill="#f4f4f5" stroke="#18181b" strokeWidth="1.5" />
          <rect x="100" y="26" width="100" height="90" fill="#e4e4e7" stroke="#18181b" strokeWidth="1.5" />
          <rect x="200" y="26" width="100" height="90" fill="#f4f4f5" stroke="#18181b" strokeWidth="1.5" />
          <line x1="100" y1="22" x2="100" y2="122" stroke="#ef4444" strokeDasharray="4 3" strokeWidth="1.5" />
          <line x1="200" y1="22" x2="200" y2="122" stroke="#ef4444" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="50" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181b">99 mm</text>
          <text x="150" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181b">99 mm</text>
          <text x="250" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181b">99 mm</text>
          <text x="0" y="142" fontSize="10" fill="#71717a">Equal panels (3 × 99 mm = 297 mm) — no tuck collision</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

/** 5. Cosmetic Dieline & EAN-13 Barcode Anatomy Diagram */
export function PackagingDielineDiagram() {
  return (
    <DiagramFrame
      title="Cosmetic Folding Carton Dieline & EAN-13 Quiet Zones"
      subtitle="Key structural zones: Cut (solid), Crease (dashed), Glue Flap (raw board), Batch Reserve & Barcode margins"
    >
      <svg viewBox="0 0 720 230" className="h-auto w-full" role="img" aria-label="Cosmetic carton dieline and barcode anatomy">
        {/* Mini Carton Flat Dieline */}
        <g transform="translate(16, 18)">
          {/* Glue Flap (hatched raw board) */}
          <polygon points="0,48 34,36 34,154 0,142" fill="#fef3c7" stroke="#18181b" strokeWidth="1.5" />
          <text x="17" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400e" transform="rotate(-90 17 96)">GLUE FLAP (NO INK)</text>

          {/* 4 Main Panels */}
          <rect x="34" y="36" width="90" height="118" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
          <rect x="124" y="36" width="90" height="118" fill="#fafafa" stroke="#18181b" strokeWidth="1.5" />
          <rect x="214" y="36" width="90" height="118" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
          <rect x="304" y="36" width="90" height="118" fill="#fafafa" stroke="#18181b" strokeWidth="1.5" />

          {/* Top & Bottom Tuck Flaps */}
          <rect x="124" y="6" width="90" height="30" rx="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
          <rect x="304" y="154" width="90" height="30" rx="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />

          {/* Crease Dashed Lines */}
          <g stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 3">
            <line x1="34" y1="36" x2="34" y2="154" />
            <line x1="124" y1="36" x2="124" y2="154" />
            <line x1="214" y1="36" x2="214" y2="154" />
            <line x1="304" y1="36" x2="304" y2="154" />
            <line x1="124" y1="36" x2="214" y2="36" />
            <line x1="304" y1="154" x2="394" y2="154" />
          </g>

          {/* Panel Labels */}
          <text x="79" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#18181b">SIDE 1</text>
          <text x="79" y="102" textAnchor="middle" fontSize="8.5" fill="#71717a">INCI (100% K)</text>

          {/* Front with Foil */}
          <rect x="142" y="66" width="54" height="22" rx="3" fill="#c5a059" opacity="0.35" stroke="#c5a059" />
          <text x="169" y="80" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#854d0e">HOT FOIL</text>
          <text x="169" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#18181b">FRONT</text>

          <text x="259" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#18181b">SIDE 2</text>
          <text x="259" y="102" textAnchor="middle" fontSize="8.5" fill="#71717a">Triman + PAO</text>

          {/* Back with Batch Reserve */}
          <text x="349" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#18181b">BACK</text>
          <rect x="318" y="114" width="62" height="24" fill="#ecfdf5" stroke="#10b981" strokeDasharray="3 2" />
          <text x="349" y="129" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#047857">BATCH RESERVE</text>

          {/* Legend */}
          <line x1="0" y1="198" x2="22" y2="198" stroke="currentColor" strokeWidth="1.5" />
          <text x="28" y="201" fontSize="9.5" fill="#71717a">Cut (Coupe)</text>
          <line x1="108" y1="198" x2="130" y2="198" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="136" y="201" fontSize="9.5" fill="#71717a">Crease (Rainage)</text>
        </g>

        {/* EAN-13 Barcode Spec Box */}
        <g transform="translate(446, 24)">
          <rect x="0" y="0" width="256" height="178" rx="8" fill="#ffffff" stroke="#d4d4d8" />
          <text x="14" y="22" fontSize="11" fontWeight="700" fill="#18181b">EAN-13 Barcode (100% K Vector)</text>
          <text x="14" y="36" fontSize="9.5" fill="#71717a">Nominal 100%: 37.29 × 25.93 mm (80–200%)</text>

          {/* Quiet Zone Left */}
          <rect x="24" y="54" width="26" height="86" fill="#fef2f2" stroke="#ef4444" strokeDasharray="3 2" />
          <text x="37" y="100" textAnchor="middle" fontSize="8" fill="#b91c1c" transform="rotate(-90 37 100)">3.63 mm</text>

          {/* Bars */}
          <g fill="#09090b">
            <rect x="52" y="54" width="3" height="84" />
            <rect x="58" y="54" width="3" height="84" />
            <rect x="65" y="54" width="6" height="74" />
            <rect x="74" y="54" width="2" height="74" />
            <rect x="80" y="54" width="5" height="74" />
            <rect x="88" y="54" width="3" height="74" />
            <rect x="95" y="54" width="7" height="74" />
            <rect x="106" y="54" width="2" height="74" />
            <rect x="112" y="54" width="3" height="84" />
            <rect x="118" y="54" width="3" height="84" />
            <rect x="125" y="54" width="5" height="74" />
            <rect x="134" y="54" width="3" height="74" />
            <rect x="141" y="54" width="6" height="74" />
            <rect x="151" y="54" width="2" height="74" />
            <rect x="157" y="54" width="5" height="74" />
            <rect x="166" y="54" width="4" height="74" />
            <rect x="174" y="54" width="3" height="84" />
            <rect x="180" y="54" width="3" height="84" />
          </g>
          <text x="117" y="148" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#09090b">3 760123 456789</text>

          {/* Quiet Zone Right */}
          <rect x="185" y="54" width="20" height="86" fill="#fef2f2" stroke="#ef4444" strokeDasharray="3 2" />
          <text x="195" y="100" textAnchor="middle" fontSize="8" fill="#b91c1c" transform="rotate(-90 195 100)">2.31 mm</text>

          <text x="14" y="166" fontSize="9" fill="#52525b">Red zones = Quiet Zones (keep 100% clear)</text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

/** 6. InDesign Modular Column & Baseline Grid Diagram */
export function InDesignGridDiagram() {
  return (
    <DiagramFrame
      title="InDesign Layout Architecture: Parent Page, 6-Column & Baseline Grid"
      subtitle="Aligning body text to a 12 pt baseline grid keeps facing pages locked in horizontal rhythm"
    >
      <svg viewBox="0 0 700 220" className="h-auto w-full" role="img" aria-label="InDesign 6-column and baseline grid spread">
        {/* Facing Spread Container */}
        <rect x="20" y="14" width="320" height="192" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
        <rect x="340" y="14" width="320" height="192" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
        {/* Spine */}
        <line x1="340" y1="14" x2="340" y2="206" stroke="#71717a" strokeWidth="1.5" />

        {/* Baseline Grid Lines (subtle cyan) */}
        {[44, 58, 72, 86, 100, 114, 128, 142, 156, 170, 184].map((y) => (
          <line key={y} x1="42" y1={y} x2="638" y2={y} stroke="#06b6d4" strokeOpacity="0.28" strokeWidth="1" />
        ))}

        {/* Left Page 3 Columns (magenta tint) */}
        {[42, 134, 226].map((x) => (
          <rect key={x} x={x} y="34" width="84" height="154" fill="#ec4899" fillOpacity="0.08" stroke="#ec4899" strokeOpacity="0.45" />
        ))}
        {/* Right Page 3 Columns */}
        {[370, 462, 554].map((x) => (
          <rect key={x} x={x} y="34" width="84" height="154" fill="#ec4899" fillOpacity="0.08" stroke="#ec4899" strokeOpacity="0.45" />
        ))}

        {/* Sample Editorial Content Snapped to Grid */}
        <rect x="42" y="44" width="176" height="84" rx="2" fill="#e4e4e7" />
        <text x="130" y="90" textAnchor="middle" fontSize="10" fontWeight="600" fill="#52525b">Photo Frame (2 cols)</text>
        <text x="230" y="56" fontSize="10" fontWeight="700" fill="#18181b">Heading</text>
        <line x1="230" y1="72" x2="306" y2="72" stroke="#52525b" strokeWidth="2" />
        <line x1="230" y1="86" x2="302" y2="86" stroke="#71717a" strokeWidth="2" />
        <line x1="230" y1="100" x2="294" y2="100" stroke="#71717a" strokeWidth="2" />

        <text x="374" y="56" fontSize="10" fontWeight="700" fill="#18181b">Baseline Sync</text>
        <line x1="374" y1="72" x2="450" y2="72" stroke="#52525b" strokeWidth="2" />
        <line x1="374" y1="86" x2="444" y2="86" stroke="#71717a" strokeWidth="2" />
        <line x1="374" y1="100" x2="450" y2="100" stroke="#71717a" strokeWidth="2" />
        <rect x="462" y="44" width="176" height="112" rx="2" fill="#f4f4f5" stroke="#d4d4d8" />
        <text x="550" y="104" textAnchor="middle" fontSize="10" fontWeight="600" fill="#52525b">Product Grid Card</text>

        {/* Parent Page Folios */}
        <text x="42" y="198" fontSize="9" fontWeight="600" fill="#71717a">04 · PARENT FOOTER</text>
        <text x="638" y="198" textAnchor="end" fontSize="9" fontWeight="600" fill="#71717a">PARENT FOOTER · 05</text>
      </svg>
    </DiagramFrame>
  );
}
