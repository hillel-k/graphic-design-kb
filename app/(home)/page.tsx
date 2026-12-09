import Link from 'next/link';

const sections = [
  {
    tag: '01 · Foundations',
    title: 'Color & Asset Hygiene',
    description: 'RGB/CMYK/Pantone, FOGRA51/52 ICC profiles, Rich Black, Overprint, and Effective PPI.',
    href: '/docs/01-foundations/color-management-print-digital',
  },
  {
    tag: '02 · Print Production',
    title: 'Brochures & Packaging',
    description: 'Folds, bindings, cosmetic dielines, hot foil, Spot UV, EU 1223/2009, Triman, and EAN-13.',
    href: '/docs/02-print-production/prepress-and-brochures',
  },
  {
    tag: '03 · Tools',
    title: 'Adobe InDesign',
    description: 'Parent Pages, Grids, Styles, GREP automation, Conditional Text, Data Merge, and PDF/X.',
    href: '/docs/03-tools-indesign/workspace-and-layout',
  },
  {
    tag: '04 · Workflows',
    title: 'Print & Digital Systems',
    description: 'Hybrid InDesign/AI/PS/Figma pipelines, brand redesign audits, and high-SKU templates.',
    href: '/docs/04-workflows-and-systems/print-digital-bridge',
  },
  {
    tag: 'Checklists',
    title: 'Pre-Export Verification',
    description: 'Desk-ready step-by-step checklists for Brochures & Catalogs and Cosmetic Packaging.',
    href: '/docs/checklists/pre-export-brochure',
  },
  {
    tag: 'Resources',
    title: 'Curated References',
    description: 'Official Adobe HelpX docs, ECI ICC downloads, Citeo Info-tri, and GS1 barcode specs.',
    href: '/docs/resources/curated-references',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="mb-3 inline-flex items-center rounded-full border border-fd-border bg-fd-muted px-3 py-1 text-xs font-medium text-fd-muted-foreground">
          Modular Graphic Design Reference · EN / FR Terminology
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
          Graphic Design Knowledge Base
        </h1>
        <p className="mt-4 text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
          A clean, expandable reference library for print production, cosmetic packaging,
          everyday Adobe InDesign workflows, and multi-channel brand systems.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/docs"
            className="inline-flex h-10 items-center justify-center rounded-md bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
          >
            Open Knowledge Base
          </Link>
          <Link
            href="/docs/checklists/pre-export-brochure"
            className="inline-flex h-10 items-center justify-center rounded-md border border-fd-border bg-fd-background px-5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            Pre-Export Checklists
          </Link>
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="group flex flex-col justify-between rounded-lg border border-fd-border bg-fd-card p-5 transition-colors hover:border-fd-foreground/30 hover:bg-fd-accent/40"
          >
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-fd-muted-foreground">
                {section.tag}
              </span>
              <h2 className="mt-1.5 text-base font-semibold tracking-tight text-fd-foreground">
                {section.title}
              </h2>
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
    </main>
  );
}
