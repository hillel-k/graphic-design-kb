# Surround Adaptation & Cross-Media Tone Mapping (/visual/04-tonal-physics-and-color/surround-adaptation-and-cross-media)

An image graded to perfection on a dark-room OLED reference monitor frequently turns muddy on an sunlit e-commerce feed—and collapses into blocked ink puddles on uncoated cotton print stock. Mastering **surround adaptation** (*adaptation à l'environnement de visionnage*) prevents cross-media tonal failure.

---

## 1. The Bartleson–Breneman Effect & `CIECAM16` Viewing States [#1-the-bartlesonbreneman-effect--ciecam16-viewing-states]

> **Mental Anchor — *Flashlight in a Dark Cinema vs. Sunny Sidewalk*:** Point the same flashlight beam in a dark movie theater and on a sunny sidewalk. The beam never changed—the surrounding room changed how your retina adapted to its brightness and shadow depth.

In 1967, C.J. Bartleson and E.J. Breneman demonstrated that the **brightness of the physical surround** directly alters our perception of **image midtone contrast** (`γ` power-law perception):

- **Dark Surround (`0–5 cd/m²` — Bedroom OLED / Cinema):** Dark walls cause pupil dilation and raise retinal sensitivity, making dark tones appear lighter and lowering perceived midtone contrast. Display pipelines compensate by applying a steeper **surround boost (`γ ≈ 1.5` cinema / `1.2` dim)**.
- **Average Surround (`> 200 cd/m²` — Daylight Retail / Sunny Web):** Bright ambient white walls/browsers induce lateral suppression around the image perimeter, making darks look heavier and raising apparent contrast (`γ ≈ 1.0`).

| Viewing Environment | `CIECAM16` Surround State | Apparent Image Impact | Mastering / Compensation Strategy |
| :--- | :--- | :--- | :--- |
| **Dark Room OLED / Theatre** | **`Dark`** (`c = 0.525, N_c = 0.8, F = 0.8`) | Shadows lift slightly; midtones feel softer unless boosted | Grade with `1.2–1.5` system gamma; verify shadow floors aren't noisy |
| **Studio Reference Suite (`~64 cd/m²`)** | **`Dim`** (`c = 0.59, N_c = 0.9, F = 0.9`) | Calibrated neutral baseline (`D65` surround bias light behind display) | Primary lookdev & color grading environment |
| **Daylight Mobile / Print Spread** | **`Average`** (`c = 0.69, N_c = 1.0, F = 1.0`) | Bright paper/UI compresses perceived `Zone I–III` shadow detail | Lift `Zone II–III` subtly (`+0.3 to +0.5 stop`) for sunlit mobile & print variants |

<Callout type="info" title="Why Ambient Bias Lighting Matters">
Grading a low-key luxury campaign in a pitch-black room without a **`D65` 10% bias backlight** tricks your eye into crushing `Zone I–II` shadows too deep—resulting in pitch-black blobs when viewed on a white e-commerce page (`#FFFFFF` surround).
</Callout>

<SurroundAdaptationDiagram />

---

## 2. Dynamic Range Collapse: Screen (`500:1+`) to Print (`30:1–60:1`) [#2-dynamic-range-collapse-screen-5001-to-print-301601]

When a graded image moves into **Print & Prepress** production ([Color Management: Print & Digital](/docs/01-foundations/color-management-print-digital)), physical ink and paper reflectance violently compress dynamic range:

| Medium | Typical Black Point (`D_max`) | White Point (`L*`) | Effective Contrast Ratio |
| :--- | :--- | :--- | :--- |
| **Calibrated OLED / HDR Reference** | `≤ 0.05 cd/m²` | `100–1000 cd/m²` | **`> 2,000 : 1` (SDR `~1,000 : 1`)** |
| **Matte Coated Print (`FOGRA51` / *Couché*)** | `L* ≈ 10–14` (`~1.5–2%` reflectance) | `L* ≈ 93–95` | **`~50 : 1 – 80 : 1`** |
| **Uncoated Cotton Stock (`FOGRA52` / *Non-couché*)** | `L* ≈ 20–26` (`~3–4.5%` reflectance) | `L* ≈ 92–94` | **`~25 : 1 – 40 : 1`** |

---

## 3. Protecting `Zone I–II` Dark Gradations for `FOGRA51 / FOGRA52` [#3-protecting-zone-iii-dark-gradations-for-fogra51--fogra52]

Because uncoated paper scatters light inside cellulose fibers and caps `D_max` near `L* 22`, delicate dark shadow modeling (`Zone I–II`) that reads effortlessly on an OLED monitor **merges into flat solid gray-black** on press:

1. **Soft-Proof Before Signoff:** Toggle **CMYK Soft Proof (`PSO Coated v3` / `PSO Uncoated v3`)** under simulated `D50` paper white *before* locking lighting on low-key sets.
2. **Lift Shadow Floor & Separate Dark Planes:** In print-bound lookdev, keep background dark slate (`L4`) at **`Zone II–III` (`L* 24–32`)** rather than `Zone I`, and widen the tonal gap between a black cap (`L2`) and its shadow sweep by **`+0.5 stop`** via a subtle rim bounce or feathered key spill.
3. **Never Clip Paper White:** Reserve pure paper white (`0% C/M/Y/K`) exclusively for pinpoint specular glints (`< 0.5%` area); keep matte paper labels and creamy stone highlights inside **`Zone VII–VIII` (`3–8%` CMYK dot minimum)** so halftone dots hold smooth texture rather than blowing out to bare substrate.

---

<BeforeAfter title="Shadows crushed" subtitle="The same frame with its shadows pushed darker." a={{"src":"/images/library/serge-lutens/2023-09-15-ecrin-de-fumee/f8214a8166.jxl","label":"Original","alt":"Serge Lutens Ecrin de fumée advert with tobacco leaves and a bottle"}} b={{"src":"/images/quiz-fix/lutens-shadows.jpg","label":"Our edit","alt":"Serge Lutens Ecrin de fumée advert, shadows crushed by us"}} w={595} h={850} />

*© Serge Lutens. Notice the tobacco leaves sink into the black, and the small wordmark goes with them (our reading). The second version is our teaching edit.*

## Test yourself [#test-yourself]

<PageQuiz id="surround-adaptation-quiz" title="Where will it be seen?" intro="Two decisions about the room and the paper." />