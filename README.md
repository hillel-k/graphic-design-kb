# Graphic Design Knowledge Base

A modular, evergreen reference library for graphic design—covering print production, packaging, layout tools, and multi-channel design systems. Written in **English with French industry terminology** (*termes métiers*) for designers who already know digital tools and want fast, reliable, production-grade reference guides.

---

## Modules

### 01 · Foundations
- [Color Management: Print & Digital](./01-foundations/color-management-print-digital.md) — RGB, CMYK, Pantone (*tons directs*), European ICC profiles (FOGRA39/51/52), Rich Black, Overprint (*surimpression*), and Ink Coverage (*taux d'encrage*).
- [Resolution & Asset Hygiene](./01-foundations/resolution-and-assets.md) — Effective PPI, scaling rules, vector vs. raster discipline, and clean asset preparation.

### 02 · Print Production
- [Prepress & Brochures](./02-print-production/prepress-and-brochures.md) — Offset vs. digital, bleed (*fond perdu*), paper & grammage, folds (*plis*), bindings (*reliures*), and imposition.
- [Packaging & Finishes](./02-print-production/packaging-and-finishes.md) — Dielines (*formes de découpe*), luxury finishes (*dorure à chaud*, *vernis sélectif*, *gaufrage*), glue flaps, and EU/France cosmetic regulatory & barcode specs.
- [Working with Printers](./02-print-production/working-with-printers.md) — Requesting specs, proofs (*BAT*, *Cromalin*, *maquette en blanc*), and Acrobat Pro verification (*Aperçu de la sortie*).

### 03 · Tools — Adobe InDesign
- [Workspace & Layout Architecture](./03-tools-indesign/workspace-and-layout.md) — Preferences, units, Parent Pages (*Gabarits*), grids, and layer organization.
- [Styles & Typography](./03-tools-indesign/styles-and-typography.md) — Paragraph, Character, Object, Table, Nested, and GREP styles (including French punctuation & INCI formatting).
- [Multi-SKU & Long Documents](./03-tools-indesign/multi-sku-and-long-docs.md) — Links discipline, CC Libraries, Conditional Text (*Texte conditionnel*), Data Merge (*Fusion de données*), and Book files (`.indb`).
- [Preflight, Export & Packaging](./03-tools-indesign/preflight-export-packaging.md) — Live Preflight (*Contrôle en amont*), PDF/X-1a vs. PDF/X-4, and Packaging (*Assemblage*).

### 04 · Workflows & Systems
- [Print & Digital Bridge](./04-workflows-and-systems/print-digital-bridge.md) — Sharing assets across InDesign, Illustrator, Photoshop, and Figma; adapting print layouts to digital PDFs and web assets.
- [Brand Systems & Templates](./04-workflows-and-systems/brand-systems-and-templates.md) — Auditing legacy files, building Master Templates (*gabarits maîtres*), color matrices, and high-SKU naming/versioning.

### Checklists (Desk-Ready)
- [Pre-Export Checklist: Brochures & Catalogs](./checklists/pre-export-brochure.md)
- [Pre-Export Checklist: Packaging & Labels](./checklists/pre-export-packaging.md)

### Resources
- [Curated Online References](./resources/curated-references.md) — Official docs, ICC profile downloads, regulatory portals, and power-user tutorials.

---

## How to Expand This Knowledge Base

This repository is intentionally modular so you can grow it into your personal Graphic Design reference over time:

1. **Add a new note** inside any existing folder (e.g., `01-foundations/typography-pairing.md`).
2. **Add a new topic folder** as your library expands—for example:
   - `03-tools-illustrator/`
   - `03-tools-figma/`
   - `05-digital-and-ui/`
   - `06-motion-and-3d/`
3. **Link the new file** in this `README.md` using a standard relative path (`./folder/file.md`).

---

## Viewing This Knowledge Base as a Website

Because every file is standard Markdown with relative links, you can view or publish this folder as a searchable website at any time without rewriting anything:

- **Instant local website (Docsify):** Run `npx docsify-cli serve .` inside this folder (or add a small `index.html` for GitHub Pages).
- **Full documentation site:** Drop this folder into **VitePress**, **MkDocs Material**, or **Quartz** (popular with Obsidian users).
- **Personal wiki apps:** Open this folder directly as a vault in **Obsidian**, or import the Markdown files into **Notion**.
