import Link from 'next/link';

const trackOneSections = [
  {
    tag: '01 · Foundations',
    title: 'Color, Assets & Print Type',
    description:
      'RGB/CMYK/Pantone, FOGRA51/52, Rich Black, Effective PPI, reverse type, and French typography.',
    href: '/docs/01-foundations/color-management-print-digital',
  },
  {
    tag: '02 · Print Production',
    title: 'Brochures & Packaging',
    description:
      'Folds, cartons, tubes, glass silkscreen, White Underprint, EU 1223/2009, Triman, and EAN-13.',
    href: '/docs/02-print-production/prepress-and-brochures',
  },
  {
    tag: '03 · Tools',
    title: 'Adobe InDesign & Illustrator',
    description:
      'Parent Pages, GREP, PDF/X, CAD dielines, Offset Path bleeds, and post-Adobe Pantone workflows.',
    href: '/docs/03-tools-indesign/workspace-and-layout',
  },
  {
    tag: '04 · Workflows & Tools',
    title: 'Systems, Proofing & Checklists',
    description:
      'Print/Digital bridge, D50/Color Bridge, BAT proofing, offline checklists, and EN/FR glossary.',
    href: '/docs/checklists/pre-export-brochure',
  },
];

const trackTwoSections = [
  {
    tag: '01 · Visual Research',
    title: 'Reference Deconstruction & Maps',
    description:
      'Rec. 709 luminance extraction, 3-value Notan blur, Zone histograms, edge energy, and armatures.',
    href: '/visual/01-visual-research/reference-deconstruction',
  },
  {
    tag: '02 · Semiotics & Luxury',
    title: 'Signifiers, Material Tension & Restraint',
    description:
      'Barthesian denotation/connotation, geological vs. industrial tension, and monochrome authority.',
    href: '/visual/02-semiotics-and-luxury/signifiers-and-material-tension',
  },
  {
    tag: '03 · 2D Image Construction',
    title: 'Notan, Gestalt & Layout Coupling',
    description:
      '3-value flat-plane puzzles, amodal closure, figure-ground polarity, spine gutters, copy pockets, and OOH MTF.',
    href: '/visual/03-2d-image-construction/flat-plane-and-notan',
  },
  {
    tag: '04 · Tonal Physics & Color',
    title: 'Value Keys, Albers & Surround',
    description:
      'Weber/Michelson contrast, Albers induction, Goethe ratios, Bartleson–Breneman, and ACES 2.0 SDR rolloff.',
    href: '/visual/04-tonal-physics-and-color/linear-radiance-vs-aces2-sdr',
  },
  {
    tag: '05 · Studio Execution & QC',
    title: 'Optics, Polarization & Packshot QC',
    description:
      'Brewster 56.3° CPL, 3D pop optics, haptic surfaces, gobo theater, rim brackets, and 3-band squint QC.',
    href: '/visual/05-studio-execution-and-critic/packshot-lighting-architecture',
  },
  {
    tag: '06 · Motion & Campaigns',
    title: 'Temporal Pacing & Human Scale',
    description:
      'Kuleshov montage, 180° shutter & saccadic lock, moiré control, hand modeling, and 5-frame campaign suites.',
    href: '/visual/06-motion-and-campaigns/temporal-pacing-and-motion-continuity',
  },
  {
    tag: 'Daily Tools',
    title: 'Pre-Render Audit, Glossary & Canon',
    description:
      'Offline pre-render checklist, EN/FR visual direction dictionary, and master photography/color canon.',
    href: '/visual/checklists/pre-render-visual-audit',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-14 md:py-20">
      <div className="max-w-3xl">
        <p className="mb-3 inline-flex items-center rounded-full border border-fd-border bg-fd-muted px-3 py-1 text-xs font-medium text-fd-muted-foreground">
          Two-Track Studio Reference · EN / FR · Offline PWA
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
          Graphic Design Knowledge Base
        </h1>
        <p className="mt-4 text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
          A dual-pillar reference library pairing{' '}
          <strong className="font-semibold text-fd-foreground">
            Print &amp; Prepress Production
          </strong>{' '}
          with{' '}
          <strong className="font-semibold text-fd-foreground">
            Visual Direction &amp; Image Architecture
          </strong>{' '}
          — from pressroom tolerances and EU packaging law to Notan composition, perceptual
          optics, and ACES 2.0 tonal engineering.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/docs"
            className="inline-flex h-10 items-center justify-center rounded-md bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
          >
            Track I: Print &amp; Prepress
          </Link>
          <Link
            href="/visual"
            className="inline-flex h-10 items-center justify-center rounded-md border border-fd-border bg-fd-card px-5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            Track II: Visual Direction
          </Link>
          <Link
            href="/docs/checklists/pre-export-brochure"
            className="inline-flex h-10 items-center justify-center rounded-md border border-fd-border bg-fd-background px-4 text-sm font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
          >
            Print Checklists
          </Link>
          <Link
            href="/visual/checklists/pre-render-visual-audit"
            className="inline-flex h-10 items-center justify-center rounded-md border border-fd-border bg-fd-background px-4 text-sm font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
          >
            Visual Audit Checklist
          </Link>
        </div>
      </div>

      {/* Track II: Visual Direction & Image Architecture */}
      <section className="mt-14">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-fd-border pb-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-fd-muted-foreground">
              Track II · /visual
            </span>
            <h2 className="text-xl font-semibold tracking-tight text-fd-foreground">
              Visual Direction &amp; Image Architecture
            </h2>
          </div>
          <Link
            href="/visual"
            className="text-xs font-medium text-fd-foreground/80 hover:text-fd-foreground"
          >
            Explore all Track II modules →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trackTwoSections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group flex flex-col justify-between rounded-lg border border-fd-border bg-fd-card p-5 transition-colors hover:border-fd-foreground/30 hover:bg-fd-accent/40"
            >
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-fd-muted-foreground">
                  {section.tag}
                </span>
                <h3 className="mt-1.5 text-base font-semibold tracking-tight text-fd-foreground">
                  {section.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                  {section.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-medium text-fd-foreground opacity-70 transition-opacity group-hover:opacity-100">
                Read module →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Track I: Print & Prepress Production */}
      <section className="mt-12">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-fd-border pb-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-fd-muted-foreground">
              Track I · /docs
            </span>
            <h2 className="text-xl font-semibold tracking-tight text-fd-foreground">
              Print &amp; Prepress Production
            </h2>
          </div>
          <Link
            href="/docs"
            className="text-xs font-medium text-fd-foreground/80 hover:text-fd-foreground"
          >
            Explore all Track I modules →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {trackOneSections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group flex flex-col justify-between rounded-lg border border-fd-border bg-fd-card p-5 transition-colors hover:border-fd-foreground/30 hover:bg-fd-accent/40"
            >
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-fd-muted-foreground">
                  {section.tag}
                </span>
                <h3 className="mt-1.5 text-base font-semibold tracking-tight text-fd-foreground">
                  {section.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
                  {section.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-medium text-fd-foreground opacity-70 transition-opacity group-hover:opacity-100">
                Read module →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
