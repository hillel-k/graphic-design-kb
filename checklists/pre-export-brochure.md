# Pre-Export Checklist: Brochures & Catalogs

Keep this checklist next to your desk and run through it before exporting any brochure, flyer, or catalog for print.

---

### 1. Document Setup & Geometry
- [ ] **Trim size (*Format fini*)** matches the printer's quote/spec sheet exactly.
- [ ] **Page count** is a multiple of 4 (for saddle stitch / *piqûre à cheval*), or spine width (*épaisseur du dos*) is confirmed by the printer (for perfect binding / *dos carré collé*).
- [ ] **Bleed (*Fond perdu*)** is set to **3 mm** (or printer spec) and all edge-touching backgrounds/photos extend fully to the red bleed line.
- [ ] **Safe margins (*Zones tranquilles*)** respected: no text, logos, or page numbers closer than **5 mm** to trim or fold lines.
- [ ] **Folded brochures (*Dépliants*):** Inner tuck panel is 2–3 mm narrower (for roll folds / *pli roulé*).

### 2. Text, Styles & Typography
- [ ] **Live Preflight (*Contrôle en amont*)** shows **0 errors** (green dot): no overset text (*texte en excès*), no missing fonts.
- [ ] **Spellcheck & French typography** verified (non-breaking spaces before `: ; ? !`, inside `« »`, and between numbers + units like `50 ml`).
- [ ] **Small black text** is pure **`C0 M0 Y0 K100`** (never 4-color black).
- [ ] **No orphan headings** or awkward widows/orphans at column breaks.

### 3. Images & Links
- [ ] **Links panel (*Liens*)** has zero missing (`?`) or modified (`!`) links.
- [ ] **Effective PPI (*PPP effectifs*)** is **≥ 300 PPI** (minimum 250 PPI) for all placed photos, with equal X/Y scaling (no accidental stretching).
- [ ] **No `.png` or web-only low-res files** left in the layout.

### 4. Color & Swatches
- [ ] **Unused swatches deleted**; only intended CMYK and authorized Spot/Pantone swatches remain.
- [ ] **No `[Registration]` (*Repérage*)** color applied to artwork.
- [ ] **Overprint Preview (*Aperçu de la surimpression*)** checked (`Ctrl+Alt+Shift+Y`)—no disappearing white elements!
- [ ] **Total Ink Coverage (*Taux d'encrage*)** ≤ 300% (coated) or ≤ 260–280% (uncoated).

### 5. Export & Final Acrobat Verification
- [ ] Exported as **Single Pages (*Pages*)**, NOT Spreads (*Planches*) (unless flat cover spread).
- [ ] Correct standard selected: **PDF/X-4** (modern) or **PDF/X-1a** (if requested), with **Crop Marks (3 mm offset)** and **Use Document Bleed Settings**.
- [ ] Output ICC profile matches paper: **PSO Coated v3 (FOGRA51)** / **PSO Uncoated v3 (FOGRA52)** / **FOGRA39**.
- [ ] Inspected in **Adobe Acrobat Pro → Output Preview (*Aperçu de la sortie*)** (separations, 100% K text, TAC, overprints).
- [ ] Project **Packaged (*Assemblage*)** into `04_EXE_PRINT_READY/` for team archiving.
