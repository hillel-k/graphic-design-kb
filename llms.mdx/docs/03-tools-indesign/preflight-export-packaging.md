# InDesign: Preflight, Export & File Handoff (Assemblage) (/docs/03-tools-indesign/preflight-export-packaging)

A repeatable preflight and export routine eliminates last-minute panic before sending files to press.

---

## 1. Live Preflight (*Contrôle en amont*) [#1-live-preflight-contrôle-en-amont]

Look at the bottom-left status bar of InDesign: a **green dot** means zero errors; a **red dot** means something is broken.

### Build a Custom Print Preflight Profile [#build-a-custom-print-preflight-profile]
Open **Window → Output → Preflight** (*Fenêtre → Sortie → Contrôle en amont*) → Panel menu → **Define Profiles** → create `Print-Production`:
- **Links:** Flag missing or modified links.
- **Color:** Flag RGB images (if using a strict CMYK workflow), flag `[Registration]` color applied to artwork, flag unauthorized Spot colors if printing CMYK-only.
- **Images and Objects:** Flag Effective PPI below **250–300 PPI**, flag non-proportional scaling (stretched images!).
- **Text:** Flag **Overset Text (*texte en excès*)**, missing fonts, and minimum font size violations (e.g., below 5 pt).
- **Document:** Flag bleed/trim inconsistencies.

---

## 2. Exporting Print PDFs: PDF/X-4 vs. PDF/X-1a [#2-exporting-print-pdfs-pdfx-4-vs-pdfx-1a]

Go to **File → Export → Adobe PDF (Print)** (`Ctrl+E`).

### Which Standard to Choose? [#which-standard-to-choose]

| Feature | **PDF/X-4:2008** (Modern Default) | **PDF/X-1a:2001** (Legacy / Safe) |
| :--- | :--- | :--- |
| **Transparency** | **Live** (resolved cleanly by printer's RIP; no stitching lines) | **Flattened** upon export (can rasterize text under shadows) |
| **Color Spaces** | CMYK + Spot + ICC-tagged RGB (converted via Output Intent) | Strictly **CMYK + Spot only** (all RGB forced to CMYK) |
| **Layers** | Supported (useful for multi-language or finishes) | Flattened (no layers) |
| **When to use** | Modern European offset/digital printers & brochures | Traditional print shops, web-to-print portals, or packaging converters who explicitly mandate it |

### Recommended Export Settings Walkthrough [#recommended-export-settings-walkthrough]
1. **Adobe PDF Preset:** Start with **`[PDF/X-4:2008]`** (or `[PDF/X-1a:2001]` if requested).
2. **General:**
   - Export As: **Pages (*Pages*)** — **NEVER Spreads (*Planches*)** for booklets/brochures unless the printer explicitly asks for reader spreads or a flat cover spread!
3. **Compression:**
   - Color & Grayscale Images: Bicubic Downsampling to **300 ppi** for images above **450 ppi**; Compression: **ZIP** or **JPEG (Maximum)**.
4. **Marks and Bleeds (*Repères et fonds perdus*):**
   - Check **Crop Marks (*Traits de coupe*)** — set **Offset (*Décalage*)** to **3 mm** (so crop marks never touch your bleed!).
   - Check **Use Document Bleed Settings (*Utiliser les paramètres de fond perdu du document*)** (usually 3 mm).
   - *Note:* Only add Color Bars or Registration Marks if the printer asks—most modern RIPs generate their own.
5. **Output (*Sortie*):**
   - **Color Conversion:** *Convert to Destination (Preserve Numbers)* (*Convertir vers la destination — conserver les numéros*).
     - *Why "Preserve Numbers"?* It converts RGB photos to the target CMYK profile **without** touching your already-clean `100% K` text or CMYK brand swatches!
   - **Destination:** Printer's required profile — typically **PSO Coated v3 (FOGRA51)** for coated stock, **PSO Uncoated v3 (FOGRA52)** for uncoated, or **Coated FOGRA39** if requested.
   - **Output Intent Profile Name:** Matches Destination.
6. **Advanced:**
   - If exporting PDF/X-1a, set Transparency Flattener to **`[High Resolution]`**.

> **Save this as a Preset!** Click **Save Preset...** (e.g., `PRINT_PDFX4_FOGRA51_3mmBleed`) so every export takes 2 clicks and stays 100% consistent.

---

## 3. Packaging (*Assemblage*) for Archiving & Team Handoff [#3-packaging-assemblage-for-archiving--team-handoff]

Use **File → Package** (*Fichier → Assemblage*, `Ctrl+Alt+Shift+P`) whenever a project is finalized, handed off to a colleague/translator, or archived:

- **What it creates:** A self-contained folder with:
  - Native `.indd` file
  - `.idml` file (essential for opening in older versions of InDesign or sending to translation agencies)
  - `Links/` folder (every placed image/vector)
  - `Document fonts/` folder (all non-Adobe-Fonts typefaces)
  - Print PDF (optional, using your saved preset)
- **Rule:** Clear all **Preflight** errors *before* packaging so you never archive broken links or missing fonts.