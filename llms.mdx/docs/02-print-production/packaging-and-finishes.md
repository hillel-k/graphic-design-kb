# Packaging & Finishes (Including Cosmetic Industry Standards) (/docs/02-print-production/packaging-and-finishes)

<DocFigure src="/images/cosmetic-packaging-dieline.jpg" alt="Cosmetic packaging flatlay showing unfolded cardboard dieline, embossed gold-foil folding carton, and frosted glass dropper bottle" caption="Unfolded folding carton dieline (forme de découpe), embossed hot-foil finishes, and primary cosmetic bottle" credit="Generated editorial studio visual · Graphic Design KB" />

Packaging prepress combines structural engineering (dielines), special tactile finishes (*ennoblissements*), and strict regulatory compliance.

---

## 1. Illustrator vs. InDesign for Packaging [#1-illustrator-vs-indesign-for-packaging]

- **Adobe Illustrator (`.ai`)** is the industry standard for **folding cartons (*étuis*), labels (*étiquettes*), tubes, and sleeves**:
  - Printers usually supply the dieline (*forme de découpe*) as an `.ai` or `.pdf` vector file.
  - Complex vector paths, spot finish layers, and outlined typography are cleanest to manage in Illustrator.
- **Adobe InDesign (`.indd`)** shines when you have:
  - **Product leaflets (*notices*)** with heavy multi-language text and styles.
  - **High-SKU packaging ranges** where you place the locked `.ai` dieline on a base layer in InDesign and manage multi-language regulatory text / INCI lists using Paragraph Styles, GREP, or Conditional Text.

> **Always ask your packaging printer (*cartonnier / imprimeur étiquettes*)** whether they prefer native `.ai` files, Illustrator PDF/X-4, or InDesign PDF/X-4.

---

## 2. Dieline Setup (*Forme de découpe*) [#2-dieline-setup-forme-de-découpe]

Never draw a folding carton dieline from scratch unless you are a structural engineer—always request the exact CAD dieline from the packaging manufacturer.

### Mandatory Layer Hierarchy (Top to Bottom) [#mandatory-layer-hierarchy-top-to-bottom]
Keep your file organized with strictly separated, clearly named layers:

1. **`DIELINE` (*Forme de découpe*)** — Locked, set to **Non-Printing** (or a Spot color set to **Overprint Stroke** if the printer requires it in the PDF for reference).
   - **Solid line:** Cut (*coupe*).
   - **Dashed line:** Crease / Fold (*rainage / pli*).
   - **Dot-dash line:** Perforation (*mi-chair / perforation*).
2. **`FINISHING` layers** — One dedicated layer per finish:
   - `HOT FOIL` (*Dorure à chaud*)
   - `SPOT UV` (*Vernis sélectif*)
   - `EMBOSS` / `DEBOSS` (*Gaufrage / Foulage*)
3. **`TEXT & REGULATORY`** — Live text, INCI lists, pictograms, barcodes (100% K or clean Spot).
4. **`ARTWORK` (*Graphisme*)** — Backgrounds, patterns, linked 300 PPI product/texture images.

### Critical Structural Zones [#critical-structural-zones]
- **Bleed (*Fond perdu*):** Extend background artwork **2 mm to 3 mm** outside all outer cut lines (check if the printer wants 3 mm or 5 mm).
- **Safe zone:** Keep text and logos at least **3 mm inside** all cut and crease lines.
- **Glue Flap (*Patte de collage*):** **NO ink, NO varnish, NO lamination** on the glue flap! Heavy ink or UV coating prevents packaging glue from bonding, causing boxes to pop open. Keep it raw paperboard (or leave a 1–2 mm bleed overlap only where specified by the converter).
- **Batch Code Reserve (*Réserve de vernis / Repiquage*):** Leave an unvarnished, light-colored rectangular area for the factory to inkjet-print or emboss the **batch number (*numéro de lot*)** on the production line.

<PackagingDielineDiagram />

---

## 3. Luxury Finishes (*Ennoblissements*) [#3-luxury-finishes-ennoblissements]

Special finishes are printed using dedicated brass dies or screens—they **never** use CMYK process values.

### Universal Setup Rules [#universal-setup-rules]
1. Place each finish on its **own layer** (`HOT FOIL`, `SPOT UV`, `EMBOSS`).
2. Fill shapes with a **100% solid Spot Color (*Ton direct*)**—never gradients, transparencies, or tints (e.g., swatch named `DORURE_OR`, `VERNIS_SELECTIF`, `GAUFRAGE`).
3. Select every object on the finish layer and check **Overprint Fill (*Surimpression du fond*)** (and Overprint Stroke if stroked) in the **Attributes** panel (*Fenêtre → Options d'objet*).
   - *Why:* Without Overprint, the finish layer will punch a white knockout hole into the background color underneath, causing ugly white edges if registration shifts by 0.2 mm!

### Technical Constraints by Finish [#technical-constraints-by-finish]
- **Hot Foil Stamping (*Dorure à chaud*):**
  - Avoid ultra-thin lines or tiny type (heat + pressure causes slight spread). Stay above **0.5 pt stroke** and **≥ 8 pt text** (confirm with printer).
- **Selective UV Varnish (*Vernis sélectif / Vernis 3D*):**
  - Works best over **matte lamination (*pelliculage mat*)** or **soft-touch lamination** for high contrast.
  - Keep clear of fold/crease lines and cut edges so the varnish doesn't crack or peel.
- **Embossing / Debossing (*Gaufrage / Foulage*):**
  - Requires crisp closed vector shapes.
  - For **Combo Foil + Emboss**, the vector shapes on both layers must align to the exact same coordinates.

---

## 4. EU & France Cosmetic Packaging Regulations (Prepress Must-Knows) [#4-eu--france-cosmetic-packaging-regulations-prepress-must-knows]

Cosmetic products sold in the EU must comply with **Regulation (EC) No 1223/2009 (Article 19)**, and in France with the **Loi Toubon** (French language for consumer-facing claims/instructions) and **AGEC Law** (environmental sorting).

> *Note: Regulatory/legal teams own the exact text content, but **you as the graphic designer** are responsible for ensuring every mandatory element is present, vector-sharp, legible, and print-compliant.*

### Mandatory Elements on Primary (Bottle/Tube) & Secondary (Carton) Packaging [#mandatory-elements-on-primary-bottletube--secondary-carton-packaging]
- **Responsible Person (RP):** EU name and address.
- **Nominal Content:** Weight or volume (e.g., `50 ml ℮`) — the `℮` mark has a strict geometric shape (always use the official vector glyph, never type a lowercase "e").
- **Shelf Life / PAO:**
  - Under 30 months: **Hourglass symbol (*sablier*)** + date (`MM/YYYY`).
  - Over 30 months: **PAO (*Période Après Ouverture*)** open-jar symbol with months (e.g., `12M`).
- **Batch Number (*Numéro de lot*):** Dedicated space or unvarnished reserve.
- **Function & Precautions:** Product function and mandatory warnings (in **French** for France).
- **INCI Ingredient List:** Headed by `Ingredients:` in standardized Latin/INCI names (including nano-materials `(nano)` and fragrance allergens).
  - **Typography tip:** INCI blocks are often set very small (4.5–6 pt). Always use **100% K** (or a single clean dark spot color), high contrast, clean sans-serif, and avoid rich black or over-tight tracking so letters don't plug up (*bouchage*) on press.
- **Open-book / Hand-on-book symbol:** Required if warnings/INCI are moved to an enclosed leaflet (*notice*) due to tiny packaging size.

### French Environmental Labeling: Triman & Info-Tri [#french-environmental-labeling-triman--info-tri]
- Mandatory in France under the **AGEC Law** (see [Citeo / Info-tri](https://www.citeo.com)).
- The **Triman logo** cannot stand alone—it must be paired with the **Info-Tri** sorting block specifying each separable packaging component (e.g., *Étui carton*, *Flacon verre*, *Pompe plastique*) and its disposal bin.
- Always use official vector files from Citeo and respect their **minimum size** and **clear space (*zone de protection*)** rules.

---

## 5. EAN-13 Barcode Print Specifications (GS1) [#5-ean-13-barcode-print-specifications-gs1]

A barcode that looks "pretty" in design software can still fail at retail checkout if it breaks GS1 physics.

| Specification | Standard Rule |
| :--- | :--- |
| **Format** | **Vector only** (`.eps` or vector `.pdf` from an official generator). Never use a raster PNG/JPG! |
| **Nominal Size (100%)** | Width: **37.29 mm** (including quiet zones) × Height: **25.93 mm** (bar height: 22.85 mm). |
| **Allowed Scaling** | **80% to 200%** (80% ≈ `29.8 mm` wide is common on small cosmetics). Never truncate bar height arbitrarily. |
| **Quiet Zones (*Zones calmes*)** | Unprinted white margin flanking the bars: **≥ 3.63 mm left**, **≥ 2.31 mm right** (at 100%). Keep all borders/text out. |
| **Color & Contrast** | **100% K black bars** (never 4-color Rich Black) on a **solid white/light background**. Never use red bars or glossy/metallic backgrounds (scanners use red/IR light and won't read them). |
| **Bar Width Reduction (BWR)** | **Never** manually thin or edit bar widths in Illustrator/InDesign—let the prepress RIP or plate-setter apply BWR (typically 10–20 µm per bar edge depending on offset vs. flexo) to compensate for dot gain (*engraissement*). |