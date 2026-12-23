# Graphic Design Knowledge Base (/docs)

Welcome to your modular **Graphic Design Knowledge Base** — written in **English with French industry terminology** (*termes métiers*) for fast, reliable, production-grade reference. Works **100% offline** as an installable web app.

## Quick Navigation [#quick-navigation]

<Cards>
<Card title="01 · Foundations" description="RGB/CMYK/Pantone, FOGRA51/52 ICC profiles, Rich Black, Overprint, Effective PPI, and Print Typography." href="/docs/01-foundations/color-management-print-digital" />

<Card title="02 · Print Production" description="Brochures, folds, cosmetic cartons, tubes & glass silkscreen, White Underprint, EU regulations, and printer proofs." href="/docs/02-print-production/prepress-and-brochures" />

<Card title="03 · Adobe InDesign" description="Parent Pages, Grids, Styles, GREP automation, Conditional Text, Data Merge, Preflight, and PDF/X export." href="/docs/03-tools-indesign/workspace-and-layout" />

<Card title="03 · Adobe Illustrator" description="CAD dielines, Offset Path irregular bleeds, post-Adobe Pantone Spot workaround, and safe text outlining." href="/docs/03-tools-illustrator/packaging-and-prepress" />

<Card title="04 · Workflows & Systems" description="Print & Digital bridge, brand redesign audits, high-SKU templates, BAT proofing, and PDF/X troubleshooting." href="/docs/04-workflows-and-systems/print-digital-bridge" />

<Card title="Interactive Checklists" description="Tickable, offline-ready pre-export checklists for Brochures & Catalogs and Cosmetic Packaging." href="/docs/checklists/pre-export-brochure" />

<Card title="EN / FR Prepress Glossary" description="Searchable dictionary of 50+ everyday French & English print and packaging terms." href="/docs/resources/glossary-en-fr" />

<Card title="Curated References" description="Official Adobe docs, ECI ICC profiles, EU Regulation 1223/2009, Citeo Info-tri, and GS1 barcodes." href="/docs/resources/curated-references" />
</Cards>

## How to Expand This Knowledge Base [#how-to-expand-this-knowledge-base]

Everything lives inside `content/docs/` as standard Markdown/MDX files:

1. Create a new `.mdx` file inside any folder (e.g., `content/docs/03-tools-figma/design-tokens.mdx`) with a `title` in frontmatter.
2. Add its slug to that folder's `meta.json` (and add new folders to `content/docs/meta.json`).
3. Push to `main` — GitHub Actions automatically rebuilds the site and refreshes the offline PWA cache.