# InDesign: Styles & Typography (/docs/03-tools-indesign/styles-and-typography)

> **The golden rule of InDesign:** Never format text manually twice. If your brand undergoes a redesign (*refonte*), well-built **Styles** let you change a font, color, or spacing across a 60-page catalog in 10 seconds instead of 2 days.

---

## 1. The Five Style Types You Should Use Daily [#1-the-five-style-types-you-should-use-daily]

| Style Panel | French Term | What It Controls | Example Use |
| :--- | :--- | :--- | :--- |
| **Paragraph Styles** | *Styles de paragraphe* | Entire paragraph: font, size, leading, space before/after, alignment, hyphenation, GREP | `H1-Title`, `Body-Text`, `INCI-List`, `Caption` |
| **Character Styles** | *Styles de caractère* | Targeted overrides *inside* a paragraph (only set the attributes that differ!) | `Bold-Accent`, `Italic-Latin`, `Price-Color`, `No-Break` |
| **Object Styles** | *Styles d'objet* | Frame fill, stroke, corner radius, text wrap, Auto-Fit, and default Paragraph Style | `Product-Photo-Box`, `Callout-Card`, `Badge-New` |
| **Table Styles** | *Styles de tableau* | Table borders, alternating row fills, spacing | `Pricing-Table`, `Shade-Chart` |
| **Cell Styles** | *Styles de cellule* | Cell padding, fills, strokes, and nested Paragraph Style | `Table-Header-Cell`, `Table-Body-Cell` |

### Style Discipline Tips [#style-discipline-tips]
- **Watch for the `+` sign (*Remplacements*):** A `+` next to a style name means manual local overrides exist. Click **Clear Overrides** (*Effacer les remplacements*) at the bottom of the panel—or redefine the style properly.
- **Use `Based On` (*D'après*) inheritance:** Create a `00-Base-Body` style and base `Body-Indent`, `Body-Bullet`, and `Caption` on it. Change the brand typeface in `00-Base-Body`, and every child style updates automatically.
- **Use `Next Style` (*Style suivant*):** Set `Product-Name` → Next Style: `Product-Subtitle` → Next Style: `Product-Description`. Then select a block of raw product copy, right-click `Product-Name` → **Apply "Product-Name" then Next Style** to format the whole product card in one click!

---

## 2. Typography Polish for Print [#2-typography-polish-for-print]

- **Optical vs. Metric Kerning (*Approche optique vs. métrique*):**
  - Use **Metrics** (*Métrique*) for high-quality commercial fonts with great built-in kerning pairs (especially body text).
  - Use **Optical** (*Optique*) for large display headlines or when mixing fonts/sizes where spacing looks uneven.
- **Keep Options (*Options d'enchaînement*):**
  - On every Heading Paragraph Style, set **Keep with Next: 2 lines** (*Solidaire des 2 lignes suivantes*) so a heading is never stranded alone at the bottom of a column!
  - On Body styles, enable **Keep Lines Together: At Start/End of Paragraph (2 lines)** to automatically eliminate **widows and orphans (*veuves et orphelines*)**.
- **Hyphenation (*Césure*):** Set the correct **Language** (*Français* / *English*) inside your Paragraph Style—InDesign uses the language dictionary to hyphenate properly!

---

## 3. GREP Styles (Your Secret Weapon for High-Volume Production) [#3-grep-styles-your-secret-weapon-for-high-volume-production]

**GREP Styles** live inside a Paragraph Style (`Paragraph Style Options → GREP Style`). They automatically apply a Character Style whenever a specific text pattern appears—no manual highlighting required.

### Practical GREP Patterns for Everyday Print & Cosmetics [#practical-grep-patterns-for-everyday-print--cosmetics]

First, create a Character Style called `No-Break` (check **No Break / Sans retour automatique** in Basic Character Formats) or `Bold` / `Highlight`.

| Goal | GREP Pattern (Find) | Character Style to Apply |
| :--- | :--- | :--- |
| **Prevent orphan last words** (last 2 words stay together) | `(?<=\w)\s(?=\w+[[:punct:]]?$)` | `No-Break` |
| **Keep numbers + units together** (`50 ml`, `100 g`, `24 h`, `12 €`) | `\d+\s?(ml|g|mg|cl|L|h|€|%|mm|cm)\b` | `No-Break` |
| **French punctuation safety** (keep thin space + `: ; ? ! »` attached to previous word) | `\S+\s?[:;?!»]` | `No-Break` |
| **Style brand name or trademark** automatically | `YourBrandName®?` | `Brand-Accent` |
| **Highlight cosmetic allergens in INCI lists** (e.g., bolding specific allergens) | `\b(LIMONENE|LINALOOL|CITRONELLOL|GERANIOL|COUMARIN)\b` | `INCI-Bold` |
| **Auto-style text inside parentheses** (e.g., `(nano)` or translations) | `\([^)]+\)` | `Italic-Small` |

> **French Typography Reminder (Find/Change GREP):**
> In French, `:` `;` `?` `!` and inside `« »` require a **non-breaking thin space (*espace fine insécable*, `~<`)** (or non-breaking space `~S` before `:`). You can save a 1-click **Find/Change GREP query** to clean up raw Word copy from marketing before laying it out!

---

## 4. Nested Styles (*Styles imbriqués*) [#4-nested-styles-styles-imbriqués]

Simpler than GREP for predictable lead-ins:
- Example: `ACTIVE INGREDIENTS: Hyaluronic acid, Vitamin C...`
- Inside your Paragraph Style → **Drop Caps and Nested Styles → New Nested Style**:
  - Apply Character Style `Bold-Caps` **through 1 `:`**.
- Every paragraph automatically bolds everything up to and including the colon!