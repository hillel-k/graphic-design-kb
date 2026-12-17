# Prepress & Brochures (/docs/02-print-production/prepress-and-brochures)

<DocFigure src="/images/brochure-print-production.jpg" alt="Brochure print production flatlay with tri-fold brochure, saddle-stitched booklet, and coated/uncoated paper samples" caption="Tri-fold brochure, saddle-stitched editorial booklet, and coated vs. uncoated paper weights (130g–300g)" credit="Generated editorial studio visual · Graphic Design KB" />

Understanding how physical paper is printed, cut, folded, and bound prevents 90% of costly prepress mistakes.

---

## 1. Printing Processes (*Procédés d'impression*) [#1-printing-processes-procédés-dimpression]

| Method | French Term | Best For | Key Characteristics |
| :--- | :--- | :--- | :--- |
| **Offset** | *Impression offset* | Medium/large runs (500+ copies), luxury brochures, folding cartons | Uses physical aluminum plates (*plaques*). Highest sharpness, supports true **Pantone spot inks**, metallic inks, and specialty papers. High setup cost, low unit cost. |
| **Digital** | *Impression numérique* | Short runs (1–300 copies), prototypes, variable data, fast turnarounds | No plates. CMYK only (some high-end Indigo presses simulate Pantone or add white/gold). Low setup cost, higher unit cost. |
| **Large Format** | *Grand format* | Posters, POS displays (*PLV*), trade show walls, window decals | Inkjet/UV flatbed. Larger bleeds (5–10 mm) and lower PPI requirements (100–150 PPI). |

---

## 2. Document Geometry (*Géométrie du document*) [#2-document-geometry-géométrie-du-document]

- **Trim Size (*Format fini*):** The final physical dimensions of the printed piece after cutting (e.g., A4 = `210 × 297 mm`, A5 = `148 × 210 mm`).
- **Bleed (*Fond perdu*):** Extra artwork extending *past* the trim edge so the guillotine blade never leaves a thin white sliver.
  - **Brochures / flyers / catalogs:** **3 mm** on all sides (standard in Europe).
  - **Large format / POS:** **5 mm to 10 mm** (check printer specs).
  - *Rule:* Any background color, photo, or graphic touching the edge of the page **must** extend all the way to the red bleed line.
- **Safe Area / Margins (*Zones tranquilles / Marges de sécurité*):** Keep all text, logos, page numbers, and important elements at least **5 mm** (ideally 8–12 mm for brochures) inside the trim edge and fold lines.
- **Slug (*Ligne-bloc*):** Non-printing area outside the bleed used for technical notes, job numbers, or sign-off info (rarely needed for standard brochures, sometimes used for packaging or agency approvals).

<BleedTrimDiagram />

---

## 3. Paper & Grammage (*Papier et grammage*) [#3-paper--grammage-papier-et-grammage]

Paper weight is measured in **g/m²** (*grammes par mètre carré*):

- **80–115 g/m²:** Letterheads, inserts, lightweight flyers, thin leaflets (*notices*).
- **135–170 g/m²:** Standard brochure interior pages (*pages intérieures*), flyers.
- **250–300 g/m²:** Brochure covers (*couvertures*), postcards, quality folders.
- **300–400 g/m²:** Business cards, luxury covers, cosmetic folding cartons (*étuis carton* — often 300–350 g/m² GC1/GC2 board).

### Paper Finishes [#paper-finishes]
- **Coated (*Couché*):** Smooth surface coating (*mat*, *satiné/demi-mat*, or *brillant*). Ink sits on top → sharper photos and richer colors. Use **FOGRA51 / PSO Coated v3**.
- **Uncoated (*Non couché / Offset / Création*):** Porous, tactile fibers. Ink absorbs into the paper → softer, slightly darker colors. Use **FOGRA52 / PSO Uncoated v3**.
- **Paper Grain (*Sens de fibre*):** Paper folds cleanly *parallel* to the grain. Folding against the grain causes cracking along the spine—especially on heavy coated stock (above 170 g/m²), which also requires **scoring/creasing (*rainage*)** before folding.

---

## 4. Folds (*Plis*) & Panel Width Math [#4-folds-plis--panel-width-math]

When designing a folded brochure (*dépliant*), **do not make every panel the exact same width** if panels tuck inside one another!

- **Accordion / Z-Fold (*Pli accordéon / Pli en Z*):** All panels are equal width (e.g., `99 / 99 / 99 mm` = `297 mm` for an A4 landscape).
- **Roll Fold / Tri-Fold (*Pli roulé*):** The panel that folds *inside* must be **2–3 mm narrower** so it doesn't buckle against the crease.
  - *Classic A4 Landscape Tri-Fold (`297 × 210 mm`)*:
    - **Front (*Recto*):** `97 mm` (inner flap) + `100 mm` (back cover) + `100 mm` (front cover) = `297 mm`
    - **Back (*Verso*):** `100 mm` + `100 mm` + `97 mm` = `297 mm`
- **Gatefold (*Pli fenêtre*):** Two outer flaps meet in the middle—make each flap ~1–2 mm shorter than half the center panel so they don't collide.

<FoldMathDiagram />

---

## 5. Bindings (*Reliures*) & Imposition [#5-bindings-reliures--imposition]

### Saddle Stitch (*Piqûre à cheval* — Stapled Booklet) [#saddle-stitch-piqûre-à-cheval--stapled-booklet]
- **Page count MUST be a multiple of 4** (8, 12, 16, 20, 24... up to ~64 pages depending on paper weight).
- **InDesign setup:** Use **Facing Pages (*Pages en vis-à-vis*)** starting on Page 1 (Front Cover). Export as **Single Pages (*Pages*)**, NOT Spreads (*Planches*)—the printer's imposition software arranges the signatures automatically!
- **Creep (*Chasse*):** On thicker stapled booklets, inner pages protrude slightly and get trimmed narrower. Keep generous outer margins (≥ 10 mm).

### Perfect Binding (*Dos carré collé* — Glued Spine) [#perfect-binding-dos-carré-collé--glued-spine]
- Used for thick catalogs and magazines (typically 48+ pages).
- **Spine width (*Épaisseur du dos*):** Always ask the printer for the exact spine calculation based on page count and paper bulk (*main du papier*).
- **Cover file:** Usually built as a **separate InDesign document** containing Back Cover + Spine + Front Cover on one flat spread (plus 3 mm bleed), and a second page for the inside covers (C2 + blank spine + C3).
- **Hinge / Glue area (*Mors / Zone de collage*):** Leave an extra 5–8 mm inner margin (*petit fond*) on interior pages so text doesn't disappear into the glued spine, and keep images crossing the gutter slightly adjusted.

### Wire-O / Spiral (*Reliure spirale / Wire-O*) [#wire-o--spiral-reliure-spirale--wire-o]
- Leave at least **12–15 mm** clear margin on the binding edge so punches don't cut through text or visuals.