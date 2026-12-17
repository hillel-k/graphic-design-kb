# Brand Systems, Audits & High-SKU Templates (/docs/04-workflows-and-systems/brand-systems-and-templates)

Managing a large product catalog—especially during a **brand or packaging redesign (*refonte*)**—succeeds or fails based on architecture, not just aesthetics.

---

## 1. Auditing Legacy Files (First Steps on Any Redesign) [#1-auditing-legacy-files-first-steps-on-any-redesign]

Before redesigning a brand's brochures or packaging range, run a quick technical audit:

1. **Inventory all SKUs & formats:** List every product reference, packaging type (carton, bottle, tube, jar, label, leaflet), language version, and active brochure/catalog.
2. **Collect active dielines (*formes de découpe*):** Verify with suppliers which dielines are staying identical vs. changing structurally.
3. **Audit regulatory & recurring elements:** Gather the current vector library of mandatory pictograms (PAO, `℮`, Triman/Info-tri, certifications/organic labels) and confirm with regulatory/marketing teams if any symbols are outdated.
4. **Check print constraints:** Note which substrates, ink limits, and finishes (*dorure*, *vernis sélectif*, Pantone inks) are currently used and what budget constraints exist for the redesign.

---

## 2. Building a Print + Digital Brand Color Matrix [#2-building-a-print--digital-brand-color-matrix]

During a *refonte*, define every brand color across **all four spaces** in one master reference table—and validate the print values physically (Pantone Swatch Book + press proof), not just on screen:

| Token Name | Role | Pantone (Coated / Uncoated) | CMYK (FOGRA51) | RGB / HEX (Digital) |
| :--- | :--- | :--- | :--- | :--- |
| `Brand-Primary` | Packaging & headers | `PANTONE XXX C / U` | `C.. M.. Y.. K..` | `#XXXXXX` |
| `Brand-Neutral` | Backgrounds | `PANTONE XXX C / U` | `C.. M.. Y.. K..` | `#XXXXXX` |
| `Text-Dark` | Body / INCI / Barcodes | — | `C0 M0 Y0 K100` | `#1A1A1A` |
| `Finish-Foil` | Hot Foil (*Dorure*) | Spot `DORURE_OR` (Overprint) | — | Metallic gradient (web) |

> **Typography stress-test for cosmetics:** Before locking a brand font during a redesign, test it at **both extremes**—60 pt on a brochure cover AND **5 pt** in an INCI ingredient block on coated/uncoated stock—to verify counters don't plug up in print.

---

## 3. Master Templates (*Gabarits maîtres*) Before Mass Rollout [#3-master-templates-gabarits-maîtres-before-mass-rollout]

Never roll out a redesign across 30+ SKUs until **one hero SKU** and **one hero brochure spread** are 100% approved and proofed:

1. **Create Master `.indt` (InDesign Template) and `.ait` (Illustrator Template) files:**
   - Pre-loaded with official Swatches (unused swatches deleted), Paragraph/Character/Object Styles, GREP rules, Layers, Parent Pages, and Preflight profiles.
   - Opening a `.indt` forces a fresh `Untitled` document so nobody accidentally overwrites the master template!
2. **Centralize shared assets:**
   - Put logos, pictograms, and common disclaimers in one `_SHARED_ASSETS/` folder or a team CC Library.
   - Never copy-paste logos from an old SKU file into a new one.

---

## 4. High-SKU File Naming & Folder Conventions [#4-high-sku-file-naming--folder-conventions]

When managing dozens of references and multiple stakeholders (marketing, regulatory, printers), clear naming prevents the classic `Final_V2_DEFINITIF_PRINT_OK2.pdf` nightmare.

### Recommended Naming Pattern [#recommended-naming-pattern]
`[SKU]_[Product-Name]_[Support]_[Format]_[Lang]_[YYYYMMDD]_[Status].[ext]`

- **Working file:** `SKU042_Serum-Eclat_Etui_50ml_FR-EN_20260412_V03.ai`
- **Review PDF:** `SKU042_Serum-Eclat_Etui_50ml_FR-EN_20260412_V03_REVIEW.pdf`
- **Final Print PDF:** `SKU042_Serum-Eclat_Etui_50ml_FR-EN_20260415_EXE_PDFX4.pdf`

### Recommended Project Folder Structure [#recommended-project-folder-structure]
```text
00_BRAND_ASSETS/          # Logos, Pantone/CMYK swatches, fonts, regulatory pictograms
01_DIELINES_SPECS/        # Locked supplier CAD dielines & printer spec sheets
02_WORKING_FILES/         # Active .indd / .ai files (organized by SKU or range)
03_PROOFS_REVIEWS/        # Low-res PDFs for internal/regulatory validation
04_EXE_PRINT_READY/       # Final verified PDF/X + Packaged folders sent to printers
05_ARCHIVE/               # Superseded versions (never delete until after print run!)
```