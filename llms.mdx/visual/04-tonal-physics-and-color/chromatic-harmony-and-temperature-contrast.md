# Chromatic Harmony, Temperature & Fresnel Physics (/visual/04-tonal-physics-and-color/chromatic-harmony-and-temperature-contrast)

Restrained luxury still lifes are rarely dead-gray monochromatic in production; they achieve sculptural depth at low chroma through **color temperature counterchange**, **perceptually uniform `OKLCH` rationing**, and **physically accurate Fresnel reflection behavior**.

---

## 1. Temperature Counterchange (*Contrepoint chaud / froid*) [#1-temperature-counterchange-contrepoint-chaud--froid]

When two adjacent surfaces share similar luminance (`ΔL < 10%`), a subtle **warm-vs-cool color temperature offset** separates foreground mass from background air without needing loud saturation:

- **Cool Key / Warm Bounce:** Pair a crisp **`5600–6500 K`** daylight overhead/key strip (evoking clinical northern window light) with a subtly warm **`3400–4200 K`** subtle bounce or amber liquid caustic on the shadow side (`Δ ≈ 1500–2500 K`).
- **Warm Key / Cool Atmospheric Backdrop:** Pair warm sunlit travertine or amber glass (`4500–5000 K`) against a cool slate shadow fill (`6500–7500 K`).

<Callout type="tip" title="Depth Through Temperature Separation">
Human vision associates cool, desaturated low-contrast tones with atmospheric recession (`L4`) and slightly warmer, higher-acutance tones with tactile proximity (`L2–L3`). Never invert both simultaneously unless aiming for surreal editorial tension.
</Callout>

---

## 2. Perceptual Chroma Rationing (`OKLCH` vs. `HSV`) [#2-perceptual-chroma-rationing-oklch-vs-hsv]

Legacy `HSV`/`HSL` saturation sliders distort luminance across hues (a `100%` HSV yellow is massively brighter than a `100%` HSV blue). Budget color strictly in **perceptual `OKLCH`** (`L` Lightness, `C` Chroma, `h` Hue):

| Scene Layer | Target `OKLCH Chroma (C)` | Studio Function |
| :--- | :--- | :--- |
| **Backdrop & Shadow Fill (`L4 / L1`)** | **`0.00 – 0.025`** | Near-achromatic stone, plaster, obsidian; prevents tint contamination |
| **Natural Plinth / Substrate (`L3`)** | **`0.015 – 0.045`** | Quiet travertine warmth or mineral slate coolness |
| **Hero Liquid / Signature Accent (`L2`)** | **`0.06 – 0.14`** | Amber serum, rosewater tint, or brushed champagne gold foil |
| **Pure Paper Label / Black Cap** | **`≤ 0.01`** | Protects viewer chromatic adaptation (*adaptation chromatique*) |

---

## 3. Fresnel Reflectance, `IOR` & Softbox Wrap Width [#3-fresnel-reflectance-ior--softbox-wrap-width]

Every shiny surface reflects light according to the **Schlick Fresnel approximation**:

`R(θ) = R₀ + (1 − R₀)(1 − cos θ)⁵,   where R₀ = ((n₁ − n₂) / (n₁ + n₂))²`

- **Dielectrics (Glass, Lacquer, Acrylic, Cream):** At head-on camera incidence (`0°`), reflectance `R₀` is tiny—around **`~4%`** for borosilicate (`IOR = 1.50`) and **`~2–3%`** for water/serum (`IOR = 1.33–1.40`). As incidence angle `θ` approaches **`80°–90°` grazing edges**, reflectance rockets toward **`100%`**. That physical spike is why narrow rear rim strips carve razor-sharp bright edges along cylindrical glass and matte black caps.
- **Conductors (Aluminum, Brass, Gold Foil):** Metal lacks dielectric diffuse scatter and maintains high base reflectance (`R_0 ≈ 60–95%`) across *all* angles, picking up color directly into speculars.
- **Specular Roughness (`α`):** Increasing microfacet roughness (`α = 0.02` piano lacquer → `α = 0.35` frosted glass/soft-touch ABS) spreads that Fresnel highlight across a wider cylinder arc while lowering peak brightness—requiring wider softboxes to maintain continuous tonal wrap.

<FresnelSpecularDiagram />

---

## 4. Spectral Accuracy (`CRI / TLCI`) for Packaging Fidelity [#4-spectral-accuracy-cri--tlci-for-packaging-fidelity]

When physical brand packaging relies on exact Pantone hues or delicate cosmetic shades:
- Require **continuous-spectrum strobes or LED fixtures rated `CRI ≥ 95` / `TLCI ≥ 95`** (with `R9 ≥ 85` for clean reds/amber serums/skin tones). Spiky low-CRI LEDs cause metamerism shifts that cannot be rescued cleanly in Lightroom or DaVinci Resolve.
- Shoot a **ColorChecker / neutral 18% gray card** at the start of every lighting setup before locking lookdev, and align final SDR exports with [Color Management: Print & Digital](/docs/01-foundations/color-management-print-digital).

---

## Test yourself [#test-yourself]

<PageQuiz id="chromatic-harmony-quiz" title="Think like the colourist" intro="Six decisions from the colour and light stage of a packshot. Predict first, then check. Questions and answers reshuffle every time." />