# Layout-Coupled Art Direction (Print Spreads & OOH) (/visual/03-2d-image-construction/layout-coupled-art-direction)

A studio photograph is rarely finished when the shutter closes; it is finished only when **typography, fold mechanics, and viewing distance** lock cleanly onto the image plane. **Layout-coupled art direction** bridges Visual Direction lookdev directly into Print & Prepress InDesign production.

---

## 1. Double-Page Magazine Spreads & Spine Gutter Safety [#1-double-page-magazine-spreads--spine-gutter-safety]

In perfect-bound editorial magazines, gloss catalogs, and sewn lookbooks, the center fold (*pli central / fond de cahier*) physically swallows `8–15 mm` of visual real estate into curvature and glue shadow:

- **Spine Gutter Dead Zone (`10–15%` Center Band):** Keep the central **`10–15%`** of any double-page spread strictly free of hero bottles, wordmarks, human eyes, or diagonal label seams. Let calm negative-space plinths, continuous cyclorama gradients, or low-contrast stone sweep across the gutter.
- **Full-Bleed Margin Tolerance:** Never place a delicate rim highlight or prop edge closer than **`6–8%`** to the trim line (*coupe nette*), and shoot wide enough to supply **`+3 to +5 mm` of photographic bleed** (*fond perdu*) on every outer edge—matching [Print Bleed & Trim Standards](/docs/02-print-production/prepress-and-brochures).

---

## 2. Metering Explicit Copy Pockets (*Zones de réserve typographique*) [#2-metering-explicit-copy-pockets-zones-de-réserve-typographique]

When art-directing hero images for print spreads, web banners, or packaging cartons, **shoot the copy pocket directly in-camera** instead of forcing the graphic designer to slap an ugly translucent scrim over busy stone texture later.

| Metric | Target Inside Copy Pocket | Verification Method |
| :--- | :--- | :--- |
| **Local Tonal Variance (`ΔL`)** | **`≤ 0.5 stop`** across text block | Meter sweep with spot meter or 10% Gaussian preview |
| **Michelson Contrast (`C_M`)** | **`C_M ≤ 0.10`** behind text | `(L_max − L_min) / (L_max + L_min) ≤ 0.10` inside pocket |
| **Type Contrast Ratio (WCAG / Print)** | **`≥ 4.5 : 1`** (headline `≥ 7 : 1`) | Dark `#111` ink on `Zone VII–VIII` pocket, or crisp reverse white on `Zone I–II` |
| **Spatial Frequency** | **Low-frequency only** (*défocalisé / lisse*) | Out-of-focus `L4` plaster or soft key falloff; zero crisp pores/caustics |

<Callout type="tip" title="Art-Directing the Copy Pocket with Cutters">
To carve an intentional dark copy pocket on a `4:5` or `16:9` frame, angle a matte black **cutter / flag** (*coupe-flux*) across the upper-left or opposite Phi third of the backdrop, dropping that quadrant smoothly into **`Zone II`** while the hero bottle remains illuminated on the opposing golden third.
</Callout>

---

## 3. Viewing-Distance MTF: `30 m` OOH vs. `35 cm` Mobile PDP [#3-viewing-distance-mtf-30-m-ooh-vs-35-cm-mobile-pdp]

Human visual acuity peaks around `3–5 cycles/degree` and drops sharply above `30 cycles/degree` (the ocular **Contrast Sensitivity Function / CSF**). An image that looks intoxicating at **`35 cm`** on a calibrated Retina screen can turn into unreadable gray soup at **`30 m`** on a city billboard or transit shelter:

| Channel & Distance | Angular Frequency Behavior | Mandatory Visual Direction Rule |
| :--- | :--- | :--- |
| **`35 cm` Mobile PDP / Print Handout** | High frequencies (`20–30 c/deg`) resolve cleanly | Linen weave, frosted glass grain, condensation droplets, and `6–8 pt` serif embossing add haptic proof |
| **`3–6 m` Retail Lightbox / Vitrine** | Mid frequencies (`8–15 c/deg`) dominate | Separate hero from plinth by **`≥ 2.5 stops`**; simplify prop count to max `1–2` anchors |
| **`30 m` OOH Billboard (`< 1.5 s` Read)** | Eye acts as an aggressive low-pass filter; micro-textures vanish | Frame **single monolithic silhouette**, zero subtle props, high-impact **2-value Notan** polarity, and bold headline |

<LayoutGutterAndOOHDiagram />

<Callout type="info" title="The 48-Pixel OOH Stress Test">
Before approving an Out-Of-Home hero visual, downsample the layout mockup (image + headline) to **`48 px` tall** on screen and glance at it for **`1.0 second`**. If the silhouette polarity and brand wordmark do not register instantaneously, strip background clutter and push hero-to-ground value separation.
</Callout>

---

## Test yourself [#test-yourself]

<PageQuiz id="layout-coupled-art-direction-quiz" title="Image meets layout" intro="Six checks on how a photograph locks onto the page, the fold and the viewing distance. Guess first, then read why. Questions and answers reshuffle every time. The numbers are this page's working rules; confirm real figures with your printer." />