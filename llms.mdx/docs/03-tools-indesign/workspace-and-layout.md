# InDesign: Workspace & Layout Architecture (/docs/03-tools-indesign/workspace-and-layout)

<DocFigure src="/images/indesign-editorial-grid.jpg" alt="Swiss-editorial magazine spread showing modular multi-column grid, typography hierarchy, and stainless steel millimeter ruler" caption="Modular multi-column layout architecture, balanced margins, and millimeter print precision" credit="Generated editorial studio visual · Graphic Design KB" />

> **Mindset shift from Figma/Illustrator:** InDesign is a **frame-based, style-driven layout engine**. It is not meant for drawing complex logos (use Illustrator) or retouching photos (use Photoshop)—it is meant for assembling text, linked assets, grids, and multi-page structures with surgical consistency.

---

## 1. Essential Preferences to Set Once (With No Document Open) [#1-essential-preferences-to-set-once-with-no-document-open]

If you change Preferences (*Préférences*, `Ctrl+K`) with **no document open**, they become your permanent default for all future files:

- **Units & Increments (*Unités et incréments*):**
  - Ruler Units: **Millimeters** (print standard in Europe).
  - Type & Stroke: **Points**.
- **Appearance of Black (*Aspect du noir*):**
  - On Screen & Printing/Exporting: Set to **Display/Output All Blacks Accurately** so you can visually tell the difference between `100% K` and a `Rich Black`!
- **Display Performance (*Performances d'affichage*):**
  - Set default to **Typical** (fast) or **High Quality** (crisp linked vectors/photos on modern machines). Toggle anytime via `Ctrl+Alt+H` / `Ctrl+Alt+Z`.
- **Smart Text Reflow (*Redistribution intelligente du texte*):** Useful for long catalogs/notices when pages auto-expand.

### Essential Daily Preview Shortcuts [#essential-daily-preview-shortcuts]
- **`W`** — Toggle Normal Mode (guides, frames, bleeds) vs. **Preview Mode** (*Aperçu*).
- **`Ctrl+Alt+Shift+Y`** — Toggle **Overprint Preview (*Aperçu de la surimpression*)** — also activates accurate vector/transparency rendering.
- **`Shift+F6`** — Open **Separations Preview (*Aperçu des séparations*)** to inspect CMYK + Spot plates and Ink Limit live inside InDesign.
- **`Ctrl+Alt+I`** — Show **Hidden Characters (*Caractères masqués*)** — always keep this ON when working with text so you can spot double spaces, manual line breaks, and non-breaking spaces!

---

## 2. Parent Pages (*Gabarits* — formerly Master Pages) [#2-parent-pages-gabarits--formerly-master-pages]

Parent Pages control every repeating element across a brochure or catalog: page numbers (*foliotage*), headers/footers, background grids, section tabs, and running titles.

- **Naming:** Give them clear names (`A-Cover`, `B-Product-Grid`, `C-Editorial`, `D-Blank`).
- **Parent-on-Parent (*Gabarit basé sur un gabarit*):** Base `B-Product-Grid` on `A-Base` so changing the footer once updates every layout variation automatically.
- **Auto Page Numbers (*Numéro de page actif*):** Create a text frame on the Parent Page → `Type → Insert Special Character → Markers → Current Page Number` (`Ctrl+Alt+Shift+N`).
- **Overriding a Parent Item:** Hold `Ctrl+Shift` and click a locked Parent object on a document page to detach/edit it locally (use sparingly so your layout stays linked to the Parent).

---

## 3. Grids & Alignment (*Grilles et repères*) [#3-grids--alignment-grilles-et-repères]

- **Margins & Columns (*Marges et colonnes*):** Set these on your **Parent Pages**, not individual pages. Use a flexible column grid (e.g., 6 or 12 columns) so brochures can mix 2-column and 3-column product layouts cleanly.
- **Baseline Grid (*Grille de ligne de base*):**
  - Locks all body text lines across facing pages to the exact same horizontal rhythm.
  - Set the Baseline Grid increment (`Preferences → Grids`) to match your body text leading (*interlignage*), e.g., `12 pt` (or half-leading `6 pt` for extra flexibility with subheadings).
  - In your Body Paragraph Style → **Indents and Spacing → Align to Grid: All Lines** (*Aligner sur la grille : Toutes les lignes*).

<InDesignGridDiagram />

---

## 4. Disciplined Layer Architecture (*Calques*) [#4-disciplined-layer-architecture-calques]

Always organize InDesign documents with consistent layers from top to bottom (so any colleague can open your file and understand it instantly):

1. `NOTES / GUIDES` *(Non-printing layer for internal comments or dieline overlays)*
2. `FINISHES` *(Hot Foil, Spot UV, Emboss — if applicable)*
3. `TEXT — FR` *(Or separate language layers: `TEXT — EN`, `TEXT — DE`)*
4. `UI / GRAPHICS / ICONS` *(Vector pictograms, rules, callouts, barcodes)*
5. `PHOTOS / VISUALS` *(Linked `.psd` / `.tif` product shots)*
6. `BACKGROUNDS` *(Color blocks, textures extending to the 3 mm bleed)*

> **Pro tip:** Put page numbers and headers on the **top** layer in your Parent Page so full-bleed photos on lower layers never accidentally cover up the page number!

---

## 5. Frames & Fitting (*Blocs et ajustement*) [#5-frames--fitting-blocs-et-ajustement]

- Every image in InDesign lives inside a **Frame (*Bloc*)**—there are two selections:
  - **Blue/Layer-colored box:** The outer frame (crops the image).
  - **Brown box (click the center donut *Grabber*):** The image *inside* the frame.
- **Essential Fitting Shortcuts:**
  - `Ctrl+Alt+Shift+C` — **Fill Frame Proportionally** (*Remplir le bloc proportionnellement*) — crops cleanly without stretching.
  - `Ctrl+Alt+Shift+E` — **Fit Content Proportionally** (*Ajuster le contenu proportionnellement*) — shows entire product cutout inside frame.
  - `Ctrl+Alt+C` — **Fit Frame to Content** (*Ajuster le bloc au contenu*) — snaps text or image frame tightly to content.
- **Auto-Fit (*Ajustement automatique*):** Turn on Auto-Fit in your **Object Style** for product image boxes so resizing a frame automatically scales the linked image inside without distorting it.