# Primary Packaging, Substrates & Cosmetic Production (/docs/02-print-production/primary-packaging-and-substrates)

Folding cartons (*étuis*) are only half of cosmetic packaging. **Primary packaging**—bottles, jars, tubes, and roll labels—uses different printing processes, non-white substrates, and tighter physical tolerances.

---

## 1. Primary Packaging Printing Processes [#1-primary-packaging-printing-processes]

| Process | French Term | Typical Cosmetic Use | Designer Constraints |
| :--- | :--- | :--- | :--- |
| **Silkscreen** | *Sérigraphie* | Glass bottles, frosted jars, rigid plastic tubes | Thick, opaque, tactile ink printed **1 spot color per pass**. **No fine CMYK gradients or photos**. Strict minimum line weight (typically **≥ 0.3–0.4 mm**) and minimum text (**≥ 6–7 pt**). |
| **Flexography** | *Flexographie (Flexo)* | Self-adhesive roll labels (*étiquettes en rouleau*), flexible tubes | Uses flexible polymer plates. Higher **dot gain (*engraissement*)** than offset: avoid fade-to-0% gradients (highlights below **2–5%** drop off sharply / *point minimum*). |
| **Offset (Dry / Tube)** | *Offset sec* | Plastic/aluminum tubes | Fast multi-color printing on cylinders; requires slightly looser registration tolerances between colors (avoid ultra-thin reverse text). |
| **Hot Stamping** | *Marquage à chaud* | Metallic logos/rings on caps, glass, or tubes | Solid vector spot layer only; keep clear of curved shoulder transitions on bottles/tubes. |

---

## 2. White Underprint (*Blanc de soutien / Blanc sélectif*) [#2-white-underprint-blanc-de-soutien--blanc-sélectif]

Standard CMYK inks are **translucent**—they rely on white paper underneath to look bright. When you print on **transparent labels, frosted/colored glass, kraft board, or metallic foil stock**, colored artwork looks muddy or invisible unless you print a **White Underprint (*blanc de soutien*)** underneath it.

### How to Set Up White Underprint Properly [#how-to-set-up-white-underprint-properly]
1. Create a dedicated layer named **`WHITE_UNDERPRINT`** (or `BLANC_SOUTIEN`) positioned **below** `ARTWORK` (or as specified by the converter).
2. Fill the shapes that need opaque backing with a **100% Spot Color** swatch (e.g., `SPOT_WHITE`, visually colored bright cyan or magenta on screen so you can see it).
3. **Set to Overprint Fill** on the white spot layer (so it doesn't knock out the artwork).
4. **Apply Choke / Trapping (*Maigri*, ~0.1–0.2 mm):** Shrink the white underprint shape inward by `0.1–0.2 mm` (`Object → Path → Offset Path: -0.15 mm`) relative to the colored shape on top—otherwise, a microscopic registration shift on press leaves an ugly white halo peeking around the edges!

<Callout type="warn" title="Check Roll Label Winding Direction (Sens d'enroulement)">
If your cosmetic bottles are labeled by an **automated filling machine**, always ask the factory for the exact **Roll Winding Direction (*Sens d'enroulement* — e.g., Position 1–8 / Foot First vs. Head First)** and **Core Diameter (*Mandrin*, usually 40 mm or 76 mm)**. Printing a roll upside-down stops the entire bottling line!
</Callout>

---

## 3. Lamination Color Shift, Paper Bulk & Spine Math [#3-lamination-color-shift-paper-bulk--spine-math]

### How Lamination (*Pelliculage*) Shifts Your Colors [#how-lamination-pelliculage-shifts-your-colors]
- **Matte / Soft-Touch Lamination (*Pelliculage mat / peau de pêche*):** Absorbs light and makes colors look **5–10% darker and slightly less saturated**—especially deep navies, greens, and pastel nudes. Always approve colors on a **laminated press proof**, never raw paper!
- **Gloss Lamination (*Pelliculage brillant*):** Boosts perceived contrast and saturation slightly.

### Exact Spine Width Formula (*Épaisseur du dos*) [#exact-spine-width-formula-épaisseur-du-dos]
For perfect-bound (*dos carré collé*) catalogs, always ask the printer for the final spine width—but you can estimate it accurately during layout using **paper bulk (*main du papier*)**:

```text
Spine (mm) = (Interior Pages ÷ 2) × (Grammage in g/m² × Paper Bulk) ÷ 1000 + Cover Thickness
```
*(Example: 80 interior pages on 135 g/m² coated silk with bulk `1.0` = `40 × 135 ÷ 1000 = 5.4 mm`, plus ~0.6 mm for a 300 g/m² cover ≈ **6.0 mm spine**).*

### Environmental & Certification Logos (FSC / PEFC / COSMOS / Ecocert) [#environmental--certification-logos-fsc--pefc--cosmos--ecocert]
- **FSC / PEFC:** Never download a random FSC logo from Google—the **printer** must supply the logo containing their **valid chain-of-custody license code** (`FSC® CXXXXXX`), and you must respect its strict minimum height and clear-space rules.
- **COSMOS / Ecocert / Vegan:** Each certifying body enforces strict placement rules (e.g., percentage of natural/organic origin text directly adjacent to the seal). Always verify against their official graphic charter before *BAT*.

---

## 4. Cosmetics Regulatory Hierarchy & 2026+ Allergen Expansion [#4-cosmetics-regulatory-hierarchy--2026-allergen-expansion]

### Primary vs. Secondary vs. Leaflet (*Notice*) Hierarchy [#primary-vs-secondary-vs-leaflet-notice-hierarchy]
On tiny primary containers (e.g., 15 ml eye serums or lip balms) where everything cannot fit legibly:
- **Must remain on the Primary container:** Brand/Product name, Responsible Person (abbreviated if needed), Nominal content (if ≥ 5 g/ml), Batch number (*numéro de lot*), PAO/Hourglass, and critical safety warnings.
- **Can move to the Secondary carton (*étui*) or enclosed Leaflet (*notice*):** Full INCI ingredient list, extended usage instructions, and multi-language precautions—**provided** you display the **Open-Book / Hand-on-Book symbol** on the primary/secondary pack pointing the consumer to the enclosed leaflet.

<Callout type="info" title="EU Fragrance Allergen Expansion — Reg. (EU) 2023/1545">
During any brand or packaging *refonte*, plan **extra layout space for INCI blocks**: EU Regulation (EU) 2023/1545 expands declarable fragrance allergens from **24 to 80+ substances** (with phased compliance deadlines across **2026–2028**). Tightly packed cartons designed with zero breathing room around the INCI list will break as formulas update!
</Callout>