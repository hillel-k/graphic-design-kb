# Typography for Print & Micro-Text (/docs/01-foundations/typography-for-print)

Typography that looks razor-sharp on a 4K Retina screen can easily blur, plug up (*bouchage*), or vanish on uncoated paper, folding cartons, or silkscreened glass.

---

## 1. Minimum Font Sizes & Line Weights by Process [#1-minimum-font-sizes--line-weights-by-process]

| Printing Process | Positive Dark Type (100% K / 1 Spot) | Reverse White Type (*En défonce*) | Minimum Hairline Stroke |
| :--- | :---: | :---: | :---: |
| **Sheetfed Offset (Brochures / Cartons)** | **5–6 pt** *(INCI: min 4.5–5 pt sans-serif)* | **7–8 pt** *(semi-bold or regular, never Ultra Light)* | **0.25 pt** (~0.09 mm) |
| **Digital Print (*Numérique*)** | **6 pt** | **8 pt** | **0.35 pt** |
| **Flexography (Roll Labels / Tubes)** | **6 pt** | **8–9 pt** | **0.4–0.5 pt** |
| **Silkscreen (*Sérigraphie* — Glass/Tubes)** | **6–7 pt** | **8–10 pt** | **0.8–1.0 pt** (0.3–0.4 mm) |
| **Hot Foil Stamping (*Dorure à chaud*)** | **8 pt** *(avoid delicate serifs)* | — | **0.5 pt** |

---

## 2. The Reverse Type (*Texte en défonce*) Hazard [#2-the-reverse-type-texte-en-défonce-hazard]

<Callout type="warn" title="Why Tiny White Text Fails on 4-Color Dark Backgrounds">
When you set small white text (e.g., 5.5 pt INCI ingredients) on top of a **4-color Rich Black** or **dark CMYK navy/burgundy** carton, all 4 plates (C, M, Y, K) must align around every tiny letterform. A normal 0.1 mm press shift pushes cyan or yellow ink right into the white strokes, making the text unreadable!
</Callout>

### How to Set Clean Reverse Type on Dark Packaging [#how-to-set-clean-reverse-type-on-dark-packaging]
1. **Use a single Pantone Spot background** whenever budget allows (1 plate = zero multi-plate registration shift around white letters).
2. If you must print CMYK, **bump the weight** (Regular or Medium, never Thin/Light), increase size by `+1 to +2 pt`, and add slight positive tracking (`+10 to +20`).
3. **Avoid high-contrast serifs** (like Didot or Bodoni) for reverse type below 10 pt—their hairline strokes disappear into surrounding ink spread (*engraissement*).

---

## 3. INCI Micro-Type Legibility Rules (Cosmetics) [#3-inci-micro-type-legibility-rules-cosmetics]

Cosmetic ingredient lists are packed into small panels, yet legally must remain legible:
- **Choose an open-counter sans-serif** with a generous x-height (e.g., Inter, Helvetica Neue, Aktiv Grotesk, Frutiger) rather than condensed or ultra-geometric display fonts.
- **Always print in 100% K** (or 1 single dark Spot ink)—never 4-color black.
- **Add subtle breathing room:** Even at 5 pt, use `leading ≥ 6 pt` (120%) and `tracking +10` so `e`, `a`, and `o` counters don't plug up on press.
- **Test-print at 100% actual size** on your office laser printer before approving any new packaging font during a *refonte*!

---

## 4. French *Code Typographique* Cheat Sheet [#4-french-code-typographique-cheat-sheet]

When producing brochures or packaging for France (*Loi Toubon*), sloppy web-style punctuation immediately looks amateur in print:

| Rule | Wrong | Correct (French Print Standard) |
| :--- | :--- | :--- |
| **Accented Capitals** | `ECLAT`, `A PARTIR DE`, `CA` | **`ÉCLAT`**, **`À PARTIR DE`**, **`ÇA`** *(accents are mandatory on capitals in French!)* |
| **Double Punctuation (`; ? !`)** | `Découvrez!` or `Découvrez !` (breaking space) | **`Découvrez !`** *(non-breaking thin space `~<` in InDesign)* |
| **Colon (`:`)** | `Ingrédients:` | **`Ingrédients :`** *(non-breaking space `~S` or thin space `~<`)* |
| **Quotation Marks** | `"Sérum Éclat"` | **`« Sérum Éclat »`** *(French guillemets with inner non-breaking thin spaces)* |
| **Units & Numbers** | `50ml` or `50 mL` (mixed) | **`50 ml`** *(non-breaking space between number & lowercase `ml` / `g`, consistent across all SKUs)* |
| **Percentages & Currency** | `98%` / `45€` | **`98 %`** / **`45 €`** *(non-breaking space before `%` and `€`)* |

---

## 5. Font Licensing During a Brand *Refonte* [#5-font-licensing-during-a-brand-refonte]

Before locking a brand typeface across brochures, packaging, and web:
- **Desktop / Print License** covers InDesign, Illustrator, and embedded PDFs (verify seat count for your team + external agencies).
- **Webfont License (`.woff2`)** is licensed separately (usually by monthly pageviews or perpetual web tier).
- **Adobe Fonts** are included with Creative Cloud for your team, **but cannot be packaged as raw `.otf` files** to send to external printers—always confirm your printer accepts embedded-font PDF/X-4 or outlined packaging files!