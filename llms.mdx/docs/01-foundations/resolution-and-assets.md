# Resolution & Asset Hygiene (/docs/01-foundations/resolution-and-assets)

> **Key rule:** In print, what matters is not an image's original resolution in Photoshop—it is its **Effective PPI (*résolution effective*)** at the exact size it is placed in InDesign or Illustrator.

---

## 1. Effective PPI (*Résolution effective*) Guidelines [#1-effective-ppi-résolution-effective-guidelines]

If you place a 300 PPI photo in InDesign and scale it up to **200%**, its Effective PPI drops to **150 PPI**. Conversely, scaling it down to **50%** raises its Effective PPI to **600 PPI**.

| Print Output Type | Viewing Distance | Recommended Effective PPI | Minimum Acceptable |
| :--- | :--- | :--- | :--- |
| **Brochures, catalogs, packaging, labels** | Hand-held (20–40 cm) | **300 PPI** | 250 PPI (never below) |
| **Posters (A2–A0) / In-store POS (*PLV*)** | 0.5–1.5 m | **150–200 PPI** | 120 PPI |
| **Roll-ups, kakemonos, trade show backdrops** | 1.5–3 m+ | **100–150 PPI** (at 1:1 scale) | 72–100 PPI |
| **Line art / 1-bit monochrome scans** | Hand-held | **600–1200 PPI** | 600 PPI |

### How to Check Effective PPI in InDesign [#how-to-check-effective-ppi-in-indesign]
Open the **Links panel** (*Fenêtre → Liens*), select an image, and expand **Link Info** at the bottom:
- Look at **Actual PPI** (*PPP réels*) vs. **Effective PPI** (*PPP effectifs*).
- Always verify **Effective PPI**—and make sure `X` and `Y` values match (if they differ, the image was accidentally stretched/distorted!).

---

## 2. Vector vs. Raster Discipline [#2-vector-vs-raster-discipline]

| Element Type | Correct Format | Why |
| :--- | :--- | :--- |
| **Logos, brand marks** | Vector (`.ai`, `.pdf`, `.svg` converted to `.ai`) | Infinitely sharp at any size; preserves Pantone/CMYK values. |
| **Regulatory pictograms** (PAO, Triman, `℮`, recycling) | Vector (`.ai` / `.pdf`) | Printed at 4–8 mm; raster PNGs will look fuzzy and fail QA. |
| **Barcodes (EAN-13)** | Vector (`.eps` or `.pdf`, 100% K only) | Pixelated or anti-aliased bars fail retail scanners. |
| **Typography & INCI lists** | Live vector type (or outlined vector if requested) | Never rasterize text in Photoshop for print! |
| **Product photography / textures** | Raster (`.psd`, `.tif`, high-res `.jpg`) | Native `.psd` preserves transparency and layers cleanly in InDesign. |

---

## 3. Clean Image Preparation (Photoshop → InDesign) [#3-clean-image-preparation-photoshop--indesign]

1. **Prefer native `.psd` or `.tif` over `.png`:**
   - `.png` is an RGB-only web format—avoid it in print workflows.
   - Placing native `.psd` files in InDesign lets you preserve clean transparent backgrounds (cutouts / *détourages*) and even toggle Photoshop layer visibility inside InDesign (**Object → Object Layer Options**).
2. **RGB vs. CMYK workflow for photos:**
   - **Modern PDF/X-4 workflow:** Keep master photos in **RGB** (e.g., `Adobe RGB` or `sRGB`) in Photoshop, link them into InDesign, and let InDesign convert them to the exact target CMYK profile (e.g., `PSO Coated v3`) upon export. This lets you reuse the *exact same* master photo for web, coated brochures, and uncoated inserts!
   - **Legacy PDF/X-1a or heavy color-critical workflow:** Convert product photos manually to the printer's exact CMYK ICC profile in Photoshop so you can fine-tune shadows, skin tones, and total ink coverage before placing.
3. **Never copy-paste images into InDesign:**
   - Always use **File → Place** (*Fichier → Importer*, `Ctrl+D`). Copy-pasting embeds unmanageable raster data with no link tracking.

---

## 4. Font Hygiene [#4-font-hygiene]

- **Use OpenType (`.otf`) or TrueType (`.ttf`)**—legacy PostScript Type 1 fonts are no longer supported by Adobe Creative Cloud.
- **Avoid "Faux Bold" / "Faux Italic":** Always use the real font weight from the typeface family.
- **Check licensing for Packaging (*Assemblage*):** Adobe Fonts sync seamlessly between Creative Cloud users, but cannot be packaged as standalone font files for external printers. If a printer demands raw native files with fonts, confirm whether they have Adobe Fonts or need a PDF/X with embedded fonts (or outlined type for packaging).