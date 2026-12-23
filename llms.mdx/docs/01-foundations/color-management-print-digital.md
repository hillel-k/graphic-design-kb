# Color Management: Print & Digital (/docs/01-foundations/color-management-print-digital)

<DocFigure src="/images/color-management-cmyk.jpg" alt="Print color management flatlay with CMYK acetate swatches, Pantone swatch book, and print loupe" caption="CMYK subtractive ink plates, Pantone swatch references, and prepress inspection loupe" credit="Generated editorial studio visual · Graphic Design KB" />

> **For digital designers transitioning to print:** On screen, light is emitted (**RGB / RVB**). On paper or packaging, ink absorbs light (**CMYK / CMJN**). The gamut (range of printable colors) is smaller in CMYK—especially neon greens, bright oranges, and electric blues.

---

## 1. Color Modes & When to Use Them [#1-color-modes--when-to-use-them]

| Mode | French Term | Use Case | Notes |
| :--- | :--- | :--- | :--- |
| **RGB** | *RVB* | Web, social media, UI, screen-only PDFs | Additive light (`sRGB` for web, `Adobe RGB` for photo editing). |
| **CMYK** | *CMJN* | Standard 4-color offset & digital print (*quadrichromie*) | Subtractive ink: Cyan, Magenta, Yellow (*Jaune*), Key/Black (*Noir*). |
| **Spot / Pantone** | *Ton direct* | Brand colors, cosmetic packaging, metallic/pastel inks, finishes | Pre-mixed ink printed on its own plate—ensures 100% consistency across brochures, cartons, labels, and tubes. |

> **Pantone Coated vs. Uncoated:** Always check the suffix.
> - **`C` (Coated / *Couché*)**: Gloss, satin, or matte coated paper and folding cartons.
> - **`U` (Uncoated / *Non couché*)**: Raw, absorbent paper (colors look softer and darker).
> - Never judge a Pantone color by your monitor—always verify against a physical **Pantone Swatch Book (*nuancier Pantone*)**.

---

## 2. European ICC Color Profiles (What Printers Expect) [#2-european-icc-color-profiles-what-printers-expect]

An **ICC profile** tells Adobe apps how ink behaves on a specific paper type. Using the wrong profile causes color shifts (for example, muddy shadows or warm/yellowish grays).

| Profile Name | Standard | Paper Type | When to Use |
| :--- | :--- | :--- | :--- |
| **PSO Coated v3 (FOGRA51)** | ISO 12647-2:2013 | Modern coated papers (*couché*) with Optical Brightening Agents (OBAs) | **Modern European default** for brochures, catalogs, and coated cartons. |
| **PSO Uncoated v3 (FOGRA52)** | ISO 12647-2:2013 | Modern uncoated papers (*non couché / offset*) | **Modern European default** for uncoated paper, stationery, natural-look inserts. |
| **ISO Coated v2 / FOGRA39** | ISO 12647-2:2004 | Older coated paper standard | **Legacy standard**—still requested by some traditional print shops and web-to-print portals. |

### Syncing Color Settings Across Adobe Apps [#syncing-color-settings-across-adobe-apps]
1. Download the official **PSO Coated v3 (FOGRA51)** and **PSO Uncoated v3 (FOGRA52)** ICC profiles from [ECI.org](https://www.eci.org).
2. Install them in your OS color profile folder.
3. Open **Adobe Bridge → Edit → Color Settings** (*Couleurs*) and synchronize your RGB (`sRGB` or `Adobe RGB`) and CMYK (`PSO Coated v3` or `Coated FOGRA39`) profiles across InDesign, Illustrator, and Photoshop at once.

---

## 3. Black Ink Rules: 100% K vs. Rich Black (*Noir soutenu*) [#3-black-ink-rules-100-k-vs-rich-black-noir-soutenu]

One of the most common mistakes when coming from digital design is using Photoshop's default `#000000` (which converts to a messy 4-color black like `C75 M68 Y67 K90`) for small text.

### Small Text, Body Copy, Thin Lines, Barcodes & INCI Lists [#small-text-body-copy-thin-lines-barcodes--inci-lists]
- **Always use pure 100% Black:** `C0 M0 Y0 K100`.
- **Why:** If tiny 6–9pt text uses all 4 plates (C+M+Y+K), a 0.1 mm mechanical shift on press creates blurry colored halos (*mauvais repérage*).
- **InDesign default:** InDesign's built-in `[Black]` swatch automatically overprints (*surimpression*) at 100% K, keeping small text razor-sharp.

### Large Solid Black Areas (*Aplats noirs*) [#large-solid-black-areas-aplats-noirs]
- Pure `0/0/0/100` printed over a large surface looks dark charcoal gray, not deep black.
- Use a **Rich Black (*noir soutenu / noir profond*)** instead:
  - **Neutral Rich Black (safe all-rounder):** `C40 M30 Y30 K100` (Total ink = 200%).
  - **Cool Rich Black (popular in cosmetics/luxury):** `C50 M20 Y20 K100` or `C60 M40 Y40 K100` (check printer's max ink limit).
- **Never** use `[Registration]` (*Repérage*, `C100 M100 Y100 K100` = 400% ink) for artwork—it is strictly for printer crop/registration marks and will cause ink smudging (*maculage*).

<ColorSwatchPalette />

---

## 4. Total Ink Coverage (*Taux d'encrage max / TAC*) [#4-total-ink-coverage-taux-dencrage-max--tac]

- **Definition:** The sum of `C + M + Y + K` percentages at any single pixel.
- **Typical limits:**
  - Coated paper (*couché*): **300% max** (standard in FOGRA51; some high-end sheetfed offset/packaging presses allow up to **320%** depending on paper drying capacity, and legacy FOGRA39 allowed 300–330%).
  - Uncoated paper (*non couché*): **260%–280% max** (absorbent paper smudges easily).
- **How to check:** Use **Separations Preview** (*Aperçu des séparations → Limite d'encrage*) in InDesign, or **Output Preview** (*Aperçu de la sortie*) in Adobe Acrobat Pro.

---

## 5. Overprint (*Surimpression*) vs. Knockout (*Défonce*) [#5-overprint-surimpression-vs-knockout-défonce]

- **Knockout (*Défonce*):** Default behavior. When a colored shape sits on top of a colored background, the printer removes ("punches out") the background ink underneath so the two inks don't mix.
- **Overprint (*Surimpression*):** The top ink prints *directly on top* of the background ink.
  - **Required for:**
    1. Small **100% K black text** (prevents white registration gaps).
    2. **Special finish layers** (Hot Foil, Spot UV, Emboss) and **Dielines** so they don't punch a white hole in the artwork underneath!
  - **Dangerous for:** **White elements!** Never set a white object or white text to *Overprint Fill/Stroke*—white ink doesn't exist in CMYK, so "overprinting white" makes the object **completely disappear** on press.

> **Habit to build:** Always toggle **View → Overprint Preview** (*Affichage → Aperçu de la surimpression*, `Ctrl+Alt+Shift+Y`) before exporting any print file.

<OverprintDiagram />