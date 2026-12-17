# Print & Digital Bridge (Multi-Channel Workflow) (/docs/04-workflows-and-systems/print-digital-bridge)

<DocFigure src="/images/print-digital-brand-system.jpg" alt="Unified cosmetic print and digital brand system flatlay with printed catalog, folding carton, swatch cards, and tablet e-commerce UI" caption="Cohesive multi-channel brand system spanning printed catalog, folding carton packaging, swatch cards, and digital storefront" credit="Generated editorial studio visual · Graphic Design KB" />

Working across **both print and digital** is a huge advantage—as long as you keep your source assets clean so you never design the same thing twice from scratch.

---

## 1. Tool Roles in a Hybrid Print + Digital Stack [#1-tool-roles-in-a-hybrid-print--digital-stack]

| Tool | Primary Strength | Print Role | Digital Role |
| :--- | :--- | :--- | :--- |
| **Adobe InDesign** | Multi-page layouts, styles, grids, text automation | Brochures, catalogs, press kits, leaflets (*notices*), data-merged sheets | Interactive PDFs, digital lookbooks, downloadable sales decks |
| **Adobe Illustrator** | Precision vectors, dielines, spot layers | Packaging (*étuis*, labels, tubes), logos, pictograms, barcodes | SVG icons, vector brand illustrations |
| **Adobe Photoshop** | Raster editing, retouching, cutouts (*détourages*) | 300 PPI product packshots, textures, color correction | Web-optimized JPG/WebP/PNG hero visuals |
| **Figma** | UI/UX, web, social templates, rapid component systems | Moodboards, brand guidelines presentation, early layout wireframes *(never final print export!)* | Websites, e-commerce banners, newsletters, social media kits |

> **Rule of thumb:** Never try to send a Figma PDF directly to an offset or packaging printer (Figma has no CMYK, no Pantone spot channels, no overprint control, and no PDF/X-4 export). Design digital in Figma, and build print production files in InDesign/Illustrator.

---

## 2. Keeping Master Assets Channel-Agnostic [#2-keeping-master-assets-channel-agnostic]

1. **Master Photos (`_MASTER_RGB/`):**
   - Retouch product packshots once in **Photoshop (RGB, full resolution, layered `.psd` with transparent cutout)**.
   - **For Print:** Link that exact `.psd` into InDesign; let PDF/X-4 convert to `PSO Coated v3` on export (or save a dedicated CMYK `.tif` only if fine-tuning tricky colors).
   - **For Digital:** Export `.webp` / `.jpg` / `.png` at 72–144 PPI (`sRGB`) directly from the same master `.psd`.
2. **Master Logos & Icons (`_BRAND_VECTORS/`):**
   - Maintain **3 official color versions** of every logo:
     - `Logo_CMYK.ai` (for standard print)
     - `Logo_Pantone.ai` (for packaging/spot runs)
     - `Logo_RGB.svg` (for web/Figma/slides)

---

## 3. Turning a Print Brochure into a Digital PDF [#3-turning-a-print-brochure-into-a-digital-pdf]

When marketing asks for "the web version" of your print brochure:

1. **Duplicate or export directly via `File → Export → Adobe PDF (Interactive)`** (or a custom `WEB_RGB_150ppi` Print PDF preset):
   - **Export As:** **Spreads (*Planches*)** is often preferred for digital lookbooks (so facing pages read like a magazine on desktop), OR **Single Pages** for mobile reading.
   - **No Marks & No Bleed:** Uncheck Crop Marks and set Bleed to `0 mm`.
   - **Color Space:** Convert to **`sRGB IEC61966-2.1`** (otherwise CMYK colors look dull or neon-shifted in web browsers!).
   - **Resolution:** Downsample images to **150 PPI** (sharp on Retina screens while keeping file size under 5–10 MB).
   - **Interactivity:** Add clickable Table of Contents links, URLs (`Window → Interactive → Hyperlinks`), and PDF Bookmarks (*Signets*).

---

## 4. Alternate Layouts (*Variantes de mise en page*) [#4-alternate-layouts-variantes-de-mise-en-page]

If you frequently repurpose the same content into multiple formats (e.g., an A4 Print Sheet + a 16:9 Presentation Slide + an Instagram Carousel inside InDesign):
- Use **Layout → Create Alternate Layout** (*Mise en page → Créer une variante de mise en page*) to keep multiple aspect ratios inside one `.indd` file, with linked text stories (*Contenu lié*) so fixing a typo in the print version flags/updates the digital version too.