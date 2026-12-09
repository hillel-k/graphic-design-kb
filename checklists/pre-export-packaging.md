# Pre-Export Checklist: Packaging & Labels (Cosmetics)

Run this checklist before sending any folding carton (*étui*), label (*étiquette*), tube, or leaflet (*notice*) to a packaging supplier.

---

### 1. Dieline & Structural Integrity (*Forme de découpe*)
- [ ] Official supplier **CAD dieline** is on its own top, locked layer (`DIELINE`), set to **Non-Printing** (or Spot + Overprint Stroke if requested).
- [ ] **Bleed (*Fond perdu*)** extends **2–3 mm** (or supplier spec) outside all outer cut lines (*coupe*).
- [ ] All critical text and logos sit at least **3 mm inside** cut and crease (*rainage*) lines.
- [ ] **Glue Flap (*Patte de collage*)** is completely free of ink, varnish, and lamination (raw board).
- [ ] **Batch Code Reserve (*Réserve de vernis / Numéro de lot*)** is unvarnished, light-colored, and clearly marked.

### 2. Finishes (*Ennoblissements*) & Overprints
- [ ] Each finish is on its own dedicated layer (`HOT FOIL`, `SPOT UV`, `EMBOSS`).
- [ ] Every finish element uses a **100% solid Spot Swatch** (no tints, gradients, or CMYK values).
- [ ] Every finish element is set to **Overprint Fill (*Surimpression du fond*)** (and Overprint Stroke if applicable).
- [ ] Minimum stroke (≥ 0.5 pt) and minimum type size (≥ 8 pt for hot foil) verified against supplier specs.
- [ ] **No white elements** accidentally set to Overprint!

### 3. Cosmetic Regulatory & Legal Elements (EU / France)
- [ ] **Responsible Person (RP)** EU name & address present and accurate.
- [ ] **Nominal content** present with official vector **`℮`** mark (if applicable).
- [ ] **PAO (open jar)** or **Hourglass (*sablier*)** symbol present in crisp vector format.
- [ ] **INCI Ingredient List** verified by regulatory team, set in crisp **100% K** (or clean single spot color) for maximum legibility at small sizes.
- [ ] **French language (Loi Toubon)** verified for product function, warnings, and instructions.
- [ ] **Triman + Info-Tri (AGEC Law)** official vector block included with correct component sorting instructions and minimum size respected.

### 4. Barcode (EAN-13)
- [ ] Placed as a **pure vector** (`.eps` / `.pdf`)—never raster PNG/JPG.
- [ ] Bars are **100% K only** (`C0 M0 Y0 K100`) on a solid white/light non-reflective background.
- [ ] Scaled between **80% and 200%** of nominal size (no arbitrary height truncation).
- [ ] **Quiet zones (*zones calmes*)** left/right are completely clear of text, borders, or creases.

### 5. Export & Acrobat Pro Inspection
- [ ] Text outlined (*vectorisé*) **only if requested** by the packaging converter (always keep an editable live-text master copy first!).
- [ ] Exported using supplier's requested **PDF/X-4** or **PDF/X-1a** preset + ICC profile.
- [ ] Opened in **Adobe Acrobat Pro → Output Preview (*Aperçu de la sortie*)**:
  - [ ] Exact expected number of ink plates (CMYK + authorized Pantones + finish Spot plates only).
  - [ ] Turning off the Black plate makes INCI text and EAN-13 barcode vanish completely (proving 100% K).
  - [ ] Turning off finish Spot plates shows intact background artwork underneath (proving Overprint worked—no knockout holes!).
