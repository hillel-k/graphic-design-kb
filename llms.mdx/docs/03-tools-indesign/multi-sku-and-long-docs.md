# InDesign: Multi-SKU & Long Documents (/docs/03-tools-indesign/multi-sku-and-long-docs)

When managing dozens of product references (SKUs), multi-language brochures, or large catalogs, manual copy-pasting leads to errors. InDesign has built-in tools designed specifically for high-volume production.

---

## 1. Links Panel Discipline (*Panneau Liens*) [#1-links-panel-discipline-panneau-liens]

The **Links panel** (`Ctrl+Shift+D`) is your command center for shared assets across multiple SKUs.

- **Single Source of Truth:** Store shared brand logos, regulatory pictograms (PAO, Triman, `℮`), and product packshots in one central shared folder (never duplicate them inside 30 separate SKU folders).
- **Relink to Folder (*Rééditer les liens vers le dossier*):** During a brand redesign (*refonte*), if new logos/packshots keep the same filenames in a new folder, select all old links → Panel menu → **Relink to Folder** to swap 50 assets in 2 seconds.
- **Place InDesign inside InDesign:** You can place an `.indd` file (like a reusable regulatory footer block or brand badge) into another `.indd` file just like an image. Update the master `.indd` once, and every linked brochure/leaflet updates automatically!

---

## 2. Creative Cloud Libraries (*Bibliothèques CC*) [#2-creative-cloud-libraries-bibliothèques-cc]

Ideal for multi-channel teams (Print + Digital):
- Store official **Color Swatches** (CMYK + Pantone), **Character/Paragraph Styles**, **Vector Logos**, and **Regulatory Pictograms** in a shared team CC Library.
- **Linked vs. Unlinked Graphics:**
  - Dragging from a CC Library places a **cloud-linked asset** (updating the library updates every document using it).
  - Hold **`Alt`** while dragging if you want an independent local copy.

---

## 3. Conditional Text (*Texte conditionnel*) — Multi-Language & Variants [#3-conditional-text-texte-conditionnel--multi-language--variants]

Instead of maintaining 4 separate `.indd` files for FR / EN / DE / ES (where moving one image means updating 4 files), use **Conditional Text** (*Fenêtre → Texte et tableaux → Texte conditionnel*):

1. Create Conditions: `FR`, `EN`, `DE`, `Price-EUR`, `Price-CHF`.
2. Tag each text block with its Condition.
3. Create **Condition Sets** (*Jeux de conditions*), e.g., `Export-France` (`FR` + `Price-EUR` visible; others hidden).
4. Switch languages in **one click**—your layout, images, and grids stay 100% synced!

> **Alternative for complex multi-language layouts:** Put each language on its own **Layer** (`TEXT — FR`, `TEXT — EN`) when text lengths differ drastically between languages (e.g., German is often 20–30% longer than English).

---

## 4. Data Merge (*Fusion de données*) — High-SKU Automation [#4-data-merge-fusion-de-données--high-sku-automation]

When you need to generate 50+ repetitive layouts from an Excel/CSV spreadsheet (e.g., product technical sheets / *fiches produits*, price tags, shelf talkers, or SKU catalog cards):

1. Prepare a clean `.csv` (UTF-8) spreadsheet with columns like: `SKU`, `Product_Name`, `Volume`, `Price`, `INCI`, `@Packshot_Image` (prefix image column headers with `@` and list the file path).
2. Open **Window → Utilities → Data Merge** (*Fenêtre → Utilitaires → Fusion de données*) and select your CSV.
3. Design **one** master card/page with your Paragraph & Object Styles, and click the CSV fields to insert placeholders (`<<Product_Name>>`).
4. Toggle **Preview** to check overflow, then click **Create Merged Document** (*Créer un document fusionné*) to generate all 50+ SKUs automatically—either one per page or multiple records per grid page!

---

## 5. Book Files (`.indb` / *Livres*) — Large Catalogs [#5-book-files-indb--livres--large-catalogs]

If a catalog exceeds ~40–60 pages (or multiple designers work on different sections simultaneously):
1. Split it into separate `.indd` chapters (`01-Cover.indd`, `02-Skincare.indd`, `03-Haircare.indd`, `04-Index.indd`).
2. Create a **Book** (`File → New → Book`, `.indb`) and add all chapters.
3. **Benefits:**
   - **Auto page numbering** flows seamlessly across chapters.
   - **Synchronize Styles & Swatches** from one master chapter to all other chapters in one click.
   - **Preflight & Export the entire Book** into a single print-ready PDF/X file.