# Illustrator: Packaging & Prepress Workflow (/docs/03-tools-illustrator/packaging-and-prepress)

While InDesign handles brochures and catalogs, **Adobe Illustrator (`.ai`)** is the daily workhorse for **folding cartons (*étuis*), labels (*étiquettes*), tubes, and primary packaging**. Digital-native designers know how to draw in Illustrator—this module covers how to make files **press-ready (*exé*)**.

---

## 1. Document Setup & Artboards vs. CAD Dielines [#1-document-setup--artboards-vs-cad-dielines]

- **Color Mode:** Always **CMYK Color** (`File → Document Color Mode → CMYK Color`).
- **Raster Effects Settings (*Effets de pixellisation*):** Set `Effect → Document Raster Effects Settings` to **High (300 ppi)** — Illustrator defaults to 72 ppi if you start from a web preset, which ruins drop shadows and blurs in print!
- **Artboard sizing:** Fit your Artboard cleanly around the outer bounding box of the supplier's CAD dieline (plus 10–20 mm breathing room if the printer wants slug info, or exact trim size for rectangular labels with 3 mm bleed).
- **Never unlock or nudge the CAD dieline:** Place the supplier's `.ai`/`.pdf` dieline on the top `DIELINE` layer, set it to **Template / Non-Printing** (or Spot + Overprint Stroke if requested), and **lock it immediately**.

### Irregular Bleed with `Offset Path` (*Décalage*) [#irregular-bleed-with-offset-path-décalage]
Folding cartons have irregular flaps, curves, and tuck tabs—you can't just drag a rectangle for bleed:
1. Copy the outer **Cut (*Coupe*)** contour from the dieline onto your `ARTWORK` layer.
2. Join all segments (`Ctrl+J` or `Pathfinder → Unite`) into one closed silhouette.
3. Run **`Object → Path → Offset Path`** (*Objet → Tracé → Décalage*) with **Offset: `3 mm`** (or supplier spec), **Joins: Miter**.
4. Use that expanded path as a **Clipping Mask (*Masque d'écrêtage*)** for your full-bleed background—guaranteed uniform 3 mm bleed around every flap and notch, while keeping the **Glue Flap (*Patte de collage*)** cleanly masked out!

---

## 2. The Post-Adobe Pantone Workaround (Creating Spot Swatches Manually) [#2-the-post-adobe-pantone-workaround-creating-spot-swatches-manually]

<Callout type="warn" title="Pantone Color Books Were Removed from Adobe CC">
Adobe removed built-in Pantone Swatch Libraries from Creative Cloud (requiring a paid Pantone Connect plugin). **You do NOT need Pantone Connect to send valid Pantone spot plates to a printer.**
</Callout>

How printers actually read Pantone colors in a PDF: the RIP reads the **exact Spot Swatch Name** (e.g. `PANTONE 7501 C`) and outputs a dedicated separation plate for that ink—it mixes the physical ink from the Pantone formula book, not from your screen preview!

### Step-by-Step Manual Pantone Spot Swatch [#step-by-step-manual-pantone-spot-swatch]
1. Look up the physical color in a **Pantone Color Bridge** book (or your brand guidelines) to get its approximate CMYK or Lab visual preview values.
2. Open the **Swatches panel** → **New Swatch**.
3. **Swatch Name:** Type the exact official name, e.g., `PANTONE 7501 C` (or `PANTONE 425 U`).
4. **Color Type:** Set to **Spot Color (*Ton direct*)** — *crucial!*
5. **Color Mode:** Enter the Lab or CMYK visual preview values from the Color Bridge book.
6. Click OK. Verify in **Window → Separations Preview** that `PANTONE 7501 C` now appears as its own dedicated ink plate!

---

## 3. Essential Illustrator Prepress Panels & Habits [#3-essential-illustrator-prepress-panels--habits]

### Hunting Down Stray 4-Color Blacks [#hunting-down-stray-4-color-blacks]
Before exporting any packaging file, check for accidental rich blacks on small text or barcodes:
- Select a known `100% K` object → **`Select → Same → Fill Color`** (*Sélection → Identique → Couleur de fond*) to see what is clean vs. contaminated.
- Open **Window → Separations Preview** (*Fenêtre → Aperçu des séparations*), check **Overprint Preview**, and **uncheck the Black (`K`) plate**:
  - Every INCI line, legal disclaimer, and EAN-13 barcode should **completely disappear**. If any ghost gray/cyan remains, fix it to `C0 M0 Y0 K100` + **Overprint Fill**.

### Preparing Vector Paths for Foil, Emboss & Spot UV Dies [#preparing-vector-paths-for-foil-emboss--spot-uv-dies]
- **Outline all strokes (`Object → Path → Outline Stroke`):** Brass stamping dies (*clichés de dorure/gaufrage*) need closed filled vector shapes, not live strokes.
- **Unite overlapping shapes (`Pathfinder → Unite`):** Overlapping shapes on a foil or emboss layer can cause double-cut paths or erratic RIP behavior.
- **Check Overprint Fill:** Select everything on `HOT FOIL` / `SPOT UV` / `EMBOSS` → **Window → Attributes** → check **Overprint Fill (*Surimpression du fond*)**.

---

## 4. Live Text vs. Outlined Text (*Vectorisation*) — Never Destroy Your Master! [#4-live-text-vs-outlined-text-vectorisation--never-destroy-your-master]

Packaging printers frequently request outlined text (*textes vectorisés*) to guarantee zero font substitution on press.

<Callout type="info" title="Golden Rule: Keep Two Files">
Never save over your editable working file after outlining type!
1. Save your editable master: `SKU042_Serum_Etui_V03_LIVE.ai`
2. Save a copy (`File → Save a Copy`): `SKU042_Serum_Etui_V03_EXE.ai`
3. In the `_EXE` copy only: unlock all text layers → `Select All` → **`Type → Create Outlines`** (`Ctrl+Shift+O`) → verify `Type → Find/Replace Font` shows **0 fonts** → export **PDF/X-4** (with *Preserve Illustrator Editing Capabilities* **unchecked** to keep the PDF clean and light).
</Callout>

*(Pro alternative: If the printer accepts live-font PDF/X-4, embedded OpenType fonts keep small INCI text slightly sharper on press because font hinting is preserved—always confirm on the printer's spec sheet!)*