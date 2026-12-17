# Dior Addict — Surreal Melting Flacon (Rosy Glow) (/visual/07-packshot-case-studies/dior-addict-melting-flacon)

Every module in this knowledge base—from **Rec. 709 luminance extraction** and **Barthesian semiotics** to **Fresnel conductor physics** and **saccadic gaze loops**—converges in production on a single decisive frame. This inaugural deep-dive dissects the **Dior — *Dior Addict (Rosy Glow / Surreal Melting Flacon)*** hero key visual (`819 × 1024`, `4:5` portrait) using simple measurements of the web file.

<Callout type="info" title="Method and Provenance">
The source is a **web JPG**, not a master. The numbers below are **proxies** (Rec. 709 luma, simple edge magnitude, 3-band Notan) computed from that file, with hero regions drawn by eye. They describe *this file*, not the scene or what viewers fixate on. Benchmarks marked "KB heuristic" are this KB's own starting values, not industry standards. Reading statements are **judgements**, not eye-tracking results.
</Callout>

<PhotoDeconstructionFigure preset="diorAddict" src="/images/visual/cases/dior-addict-hero.jpg" alt="Dior Addict melting translucent rose glass fragrance flacon with extruded chrome Dior lettering dripping thick pink glaze over a Carrara marble plinth" caption="Dior Addict (Rosy Glow CGI Packshot): High-Key 71.2% radiance restrained to 1.7% surgical chrome/cavitation blacks (a mostly-light frame with a few small dark accents)" credit="Dior / Dior Addict Rosy Glow CGI Packshot Study (User Reference)" />

---

## 1. Empirical Telemetry & 5-Axis Audit [#1-empirical-telemetry--5-axis-audit]

Before interpreting mood or styling, run the raw frame through the studio diagnostic pipeline ([Reading a Reference](/visual/01-visual-research/reading-a-reference) and [Automated Squint & Saliency QC](/visual/05-studio-execution-and-critic/automated-squint-and-saliency-qc)).

| Diagnostic Metric | Measured Value | Studio Benchmark / Gate | Verdict |
| :--- | :--- | :--- | :--- |
| **Native Frame Ratio** | `819 × 1024` (`4:5`) | Social-first portrait key visual | **Pass** — generous top rose bleed for `1:1` / `4:5` crop safety |
| **Global Rec. 709 Mean Luma (`Y'`)** | **`76.4%`** | `65–82%` (High-Key target) | **Textbook High-Key** (*haute lumière*) |
| **3-Band Notan Split (`Dark / Mid / Light`)** | **`1.7% / 27.1% / 71.2%`** | One mass clearly dominates (KB heuristic) | **Light dominates** (`71.2%`) with only `1.7%` darks |
| **Zone `0–X` Area Histogram** | `[0.3% \| 0.4% \| 0.6% \| 1.5% \| 8.6% \| 10.9% \| 9.7% \| 11.4% \| 28.5% \| 28.0% \| 0.0%]` | `Zone VIII–IX` massing; no large flat clipped areas | **`Z VIII–IX = 56.5%`**, **`Z X = 0.0%`** flat clipping |
| **Edge concentration** | The strongest 5% of edge pixels: **99%** fall inside a box covering **34%** of the frame (2.9× an even spread) | Boxes drawn by eye; stated in [Reading a Reference](/visual/01-visual-research/reading-a-reference) | Detail is concentrated on the flacon; the backdrop and plinth are nearly edge-free |
| **Local contrast scan** | Of the 1% of `32 × 32` px windows with the highest luma spread (491 windows), **83%** sit in a box around the wordmark (`x 295–535`, `y 505–800`) that covers **8.4%** of the frame. The other 82 windows all sit on the cap (`y 172–220`) | Box drawn by eye; a scan, not a gate | The brand letters and the cap are the most contrasty areas of the frame |

<Callout type="info" title="Why 0.0% Zone X Clipping Matters Here">
Notice that **`56.5%`** of the image sits in **`Zone VIII–IX`** (`28.5%` + `28.0%`), yet **`Zone X` measures `0.0%`**. Rather than blowing out the rose glass and white Carrara marble into flat `#FFFFFF` digital clip, the tone curve compresses highlights smoothly under the white ceiling—preserving micro-translucency inside every syrup bead and glass bevel.
</Callout>

---

## 2. Compositional Armatures & Asymmetry Breakdown [#2-compositional-armatures--asymmetry-breakdown]

At a glance, the flacon is a rigid architectural rectangle aligned on the central **`COLUMN AXIS` (`x = 410`; the glass edges sit at about `x = 262` and `x = 559`, so the centre is 410.5, against a frame centre of 409.5)** perpendicular to the **`MARBLE HORIZON` (`y = 833–839`)**. Left unchallenged, a centered cylinder on a horizontal plinth reads as static cataloging.

The art direction breaks that symmetry along a counter-balanced **diagonal liquid armature** (*diagonale liquide*):

- **Left Pendant Drop (`259, 518`):** A thick, gravity-heavy lobe of molten rose glass pulls outward on the left flank (`Zone IX`, `L = 95.5%`), widening the upper silhouette and introducing organic weight.
- **Right Cavitation Bite (`500, 375`):** Directly across the central column, an inverted scalloped hollow (`L = 62.0%` core, `14%–98.9%` rim swing) subtracts volume—creating a concave foil to the left convex drip.
- **Plinth Breach (`576, 920`):** The spilled syrup stream exits the bottle base toward the lower-right front lip, forming a triangular compositional brace from top-left drop → center monogram → bottom-right overhang.
- **Upper Vignette Compression (`150, 90`):** The backdrop deepens gently to **`Zone V` (`L = 52.0%`)** along the top edge (`L4`), softly pushing the viewer's eye downward onto the **`Zone VIII` (`L = 89.1%`)** spherical atomizer cap crown.

---

## 3. Barthesian Semiotics & Surreal *Tension Matérielle* [#3-barthesian-semiotics--surreal-tension-matérielle]

Viewed through [Semiotics & Material Tension](/visual/02-semiotics-and-luxury/signifiers-and-material-tension), the image operates on a deliberate semiological paradox:

| Semiotic Layer | Visual Signifier | Coded Meaning |
| :--- | :--- | :--- |
| **Denotation (*Sens littéral*)** | Translucent pink glass monolith melting like warm sugar glaze over white veined stone, embossed with mirror-chrome `Dior` letters | Fluid cosmetic viscosity intersecting rigid perfumery hardware |
| **Connotation (*Sens symbolique*)** | **Haute-couture architectural permanence** (beveled crown crystal, Carrara plinth, extruded metal monogram) **liquified by sensory indulgence** (lip-oil gloss, gourmand rose nectar) | Luxury that feels edible, tactile, and alive without losing heritage authority |

The magic lies in **material discipline** (*tension matérielle*). Four distinct physical regimes collide without muddying one another:
1. **Optical Crown Crystal** (cap dome at `445, 110`) — crisp, unmelted, geometrically pure.
2. **Viscous Molten Glass / Syrup** (left bead `259, 518` + overhang `576, 920`) — high surface tension, thick meniscus, subsurface rose glow.
3. **Mirror-Finish Extruded Chrome** (`Dior` vertical monogram) — hard razor edges and `0.1% → 100%` reflection swings.
4. **Cool Honed Carrara Marble** (`y > 833`) — low-frequency gray veining (`Zone VIII–IX`) grounding the warm pink liquid in mineral permanence.

---

## 4. High-Key Notan (`1.7% / 27.1% / 71.2%`), `ΔL` & Contrast Budgeting [#4-high-key-notan-17--271--712-δl--contrast-budgeting]

High-Key imagery ([Value Keys & Contrast Budgets](/visual/04-tonal-physics-and-color/value-keys-and-contrast-budgets)) fails most often when art directors confuse "bright" with "contrastless." If every surface sits between `75%` and `95%` luminance, the product floats like vapor and the brand name vanishes.

Here, the **`1.7%` dark mass** is spent with surgical precision:

<ValueKeyHistogramDiagram />

Compare the **High-Key** studio rule above against the measured landmarks of `dior-addict-hero.jpg`:

| Landmarks (Pixel Coordinates) | Rec. 709 Luma (`L`) | Zone | Perceptual Role |
| :--- | :---: | :---: | :--- |
| **Top Rose Backdrop** `(150, 90)` | `52.0%` | `Zone V` | Soft upper `L4` ceiling compression |
| **Mid Backdrop Halo** `(150, 560)` | `93.0%` | `Zone IX` | Luminous radial backlight aura behind glass |
| **Atomizer Cap Dome** `(445, 110)` | `89.1%` *(max `99.6%`)* | `Zone VIII` | Crisp crown separation against `Zone V–VI` upper pink |
| **Bottle Core Pink Glass** `(405, 385)` | `82.9%` | `Zone VIII` | Transmissive rose body tone |
| **Melted Syrup Drop Left** `(259, 518)` | `95.5%` *(max `99.1%`)* | `Zone IX` | High-viscosity specular bead |
| **Bitten Cavitation Hollow** `(500, 375)` | `62.0%` *(14%–98.9%)* | `Zone VI` | Concave refraction anchor breaking symmetry |
| **`Dior` Letter `O` Undercut** `(413, 704)` | `0.1%` *(beside `100.0%`)* | `Zone 0` | One sampled pixel pair inside the bevel. It shows the extremes, not how contrasty the wordmark is overall (see the scan in section 1) |
| **Marble Plinth Lit Plane** `(180, 865)` | `90.5%` | `Zone IX` | Clean mineral stage |
| **Plinth Cast Shadow** `(405, 875)` | `64.8%` *(min `22.2%`)* | `Zone VI` | Anchors bottle base so High-Key flacon never floats |
| **Syrup Overhang Drip** `(576, 920)` | `75.4%` | `Zone VII` | Saturated rose accent piercing foreground lip |

Because `98.3%` of the pixel area lives in **`Mid + Light` (`27.1% + 71.2%`)**, the few dark pockets inside the extruded `Dior` bevel stand out against a mostly light frame ([Perception, Contrast & Irradiation](/visual/04-tonal-physics-and-color/perception-contrast-irradiation)). The contrast scan in section 1 agrees: the most contrasty windows cluster on the wordmark and the cap, and the frame needs no dark backdrop to get that effect.

---

## 5. 4-Layer Depth Stack (`L1–L4`), Tangents & Edge Taxonomy [#5-4-layer-depth-stack-l1l4-tangents--edge-taxonomy]

Audit the frame through [Silhouette, Tangents & 4-Layer Depth](/visual/03-2d-image-construction/silhouette-tangents-and-depth) and **Four-Edge Taxonomy** (*taxonomie des bords*):

1. **`L1` Foreground Breach (`y = 842–950`):** The molten syrup stream flows forward off the bottle base, **deliberately crossing the marble horizon (`y = 833–839`)** and dripping over the front beveled plinth face (`576, 920`). Notice the placement discipline: the rigid bottle base itself clears the horizon cleanly (avoiding an awkward seam tangent), while *only* the liquid tongue breaks the plane to pull depth toward the camera.
2. **`L2` Hero Plane (`x = 250–560`):** The glass column, spherical cap, and `Dior` monogram hold crisp plane-of-focus edges.
3. **`L3` Midground Plinth (`y = 833–1024`):** Honed marble surface carries gentle veining and the soft `64.8% → 22.2%` contact shadow (`405, 875`).
4. **`L4` Backdrop (`y = 0–833`):** Smooth rose-to-blush gradient (`52.0%` top → `93.0%` behind glass) with zero high-frequency pores (`Sobel = 1.46`), so almost all the edge detail sits on the product (roughly `9×` more than the backdrop with our hand-drawn boxes: indicative only).

### Edge Grade Mapping (*Taxonomie des bords*) [#edge-grade-mapping-taxonomie-des-bords]

- ***Bord franc* (Hard / Crisp):** Extruded `Dior` chrome strokes (`392, 506`), spherical cap rim, and cavitation meniscus (`500, 375`)—accelerating gaze directly onto the logo.
- ***Bord tenu* (Firm / Held):** Smooth cylindrical outer glass walls turning smoothly through rose refraction into the `93.0%` backlight glow.
- ***Bord doux* (Soft / Feathered):** Radial blush aura around the bottle (`645, 560`), marble cast shadow tail, and shallow rear plinth edge.
- ***Bord perdu* (Lost / Dissolved):** Translucent blush outer glass flanks softly kissing the `Zone IX` (`93.0%`) halo—allowing the bottle to breathe atmospherically while the chrome wordmark and dark contact crease hold structure.

---

## 6. Studio Physics: Dielectric Refraction vs. Chrome Conductors & Capillary Wetness [#6-studio-physics-dielectric-refraction-vs-chrome-conductors--capillary-wetness]

Even in CGI lookdev, credibility relies on exact physical laws ([Packshot Lighting Architecture](/visual/05-studio-execution-and-critic/packshot-lighting-architecture) and [Haptic Surface & Motivated Light](/visual/05-studio-execution-and-critic/haptic-surface-and-motivated-light)):

- **Dielectric Glass (`F0 = 4%`, `IOR ≈ 1.50`) vs. Chrome Conductor (`F0 ≈ 85%+`):** Because normal-incidence Fresnel reflectance on clear/rose glass is only `~4%`, the central glass column transmits the **`93.0%` backlit rose-white glow** like a bright-field lens. Conversely, the metallic `Dior` lettering acts as an `85%+` conductor—reflecting dark negative-fill flags (`0.1%` black) right next to studio strip lights (`100%` white) at grazing angles.
- **Bright-Field / Radial Backlight Strategy:** By concentrating the `93.0%` luminous field *directly behind the bottle* while letting the outer corners drop toward `52.0%–75%`, the glass edge stays jewel-like without looking like a clinical white-sweep cutout.
- **Capillary Wetting Angle (`θ < 90°`):** Where the pink glaze pools onto the honed marble (`562, 842` → `576, 920`), the liquid flares outward in a low, rounded **wetting meniscus** (`θ < 90°`) with a crisp specular rim along its belly—convincing the brain of heavy honey-like viscosity rather than solid pink plastic.

---

## 7. Saccadic Gaze Loop & Social / Campaign Crop Integrity [#7-saccadic-gaze-loop--social--campaign-crop-integrity]

Toggle **Annotated Deconstruction** in the interactive viewer above to trace the **4-stop internal gaze circuit** ([Gaze Choreography & Saccades](/visual/03-2d-image-construction/gaze-choreography-and-saccades)):

1. **Stop `1` (`435, 620`) — `Dior` Chrome Monogram Lock:** Highest local contrast and the densest edge detail make the brand mark the likely first stop (our reading, not eye-tracking data).
2. **Stop `2` (`500, 375`) — Cavitation Bite Specular:** High-curvature glass hollow pulls the eye upward along the central spine.
3. **Stop `3` (`410, 145`) — Spherical Cap Crown:** Architectural dome halts upward velocity cleanly below the `Zone V` upper rose ceiling (`150, 90`), deflecting gaze down the glowing left syrup drip (`259, 518`).
4. **Stop `4` (`576, 920`) — Marble Overhang Syrup Drip:** Liquid overhang catches the eye at the lower-right lip before routing smoothly back up the `64.8%` cast shadow (`420, 865`) into Stop `1`—locking dwell inside the frame with zero corner exit traps.

### Crop Resilience (`4:5` Native → `1:1` Feed → `9:16` Story) [#crop-resilience-45-native--11-feed--916-story]
- **`4:5` Native (`819 × 1024`):** Full vertical breathing room above cap (`y = 0–80`) and below syrup overhang (`y = 950–1024`).
- **`1:1` Square Crop (`819 × 819`):** Centering vertically preserves the cap dome, full `Dior` monogram, left drip, and plinth contact shadow while trimming only upper `L4` sky and lower plinth apron.
- **`9:16` Vertical Story:** Extending the calm `Zone V` upper gradient (`150, 90`) upward creates a natural quiet **copy pocket** (*poche typographique*) for campaign headlines with zero hero interference ([Camera Optics & Aspect Framing](/visual/03-2d-image-construction/camera-optics-and-aspect-framing)).

---

## Pre-Signoff Case Audit Checklist [#pre-signoff-case-audit-checklist]

<InteractiveChecklist storageKey="dior-addict-case-audit" groups={[{"heading":"Dior Addict High-Key Packshot Verification","items":["Rec. 709 global mean luma sits cleanly in High-Key register (76.4%), with a mostly-light mass and no large flat clipped areas.","1.7% Dark budget concentrated inside Dior chrome undercuts (L = 0.1%) and contact shadow crease (L = 22.2%) so the brand letters carry the sharpest contrast.","Detail placement checked by eye: the busiest detail is on the product, with a smooth backdrop.","Liquid asymmetry (left pendant drip + right cavitation bite + lower-right plinth overhang) breaks architectural stiffness without tilting the bottle.","Dielectric glass transmission (F0 = 4%) cleanly differentiated from metallic chrome (F0 ≈ 85%) and capillary-wetting marble contact (θ < 90°)."]}]} />