# Linear Radiance vs. ACES 2.0 SDR (/visual/04-tonal-physics-and-color/linear-radiance-vs-aces2-sdr)

<DocFigure src="/images/visual/tonal-physics-aces.jpg" alt="Studio tonal calibration still life with a matte 10-step grayscale wedge beside a satin white porcelain cylinder and matte black anodized block" caption="Tonal calibration & rolloff: 10-step Zone scale paired with curved porcelain shoulder highlights and matte black anodized absorption" credit="Generated editorial studio visual · Visual Direction KB" />

Modern 3D path-tracers and raw cinema cameras operate in **scene-referred linear radiance**—where light values scale linearly from `0.0` into unbounded energy (`1.0`, `4.0`, `16.0+`). Standard web monitors, sRGB assets, and CMYK print deliverables operate in **display-referred SDR (`0.0–1.0`)**.

How you compress unbounded scene light into `[0.0, 1.0]` determines whether glass, skin, and brushed metal look sculpted and photographic—or brittle, neon, and plasticky.

---

## 1. Why Linear Clipping Breaks Packshots [#1-why-linear-clipping-breaks-packshots]

In a naive linear-to-sRGB conversion (`gamma ~2.2` with hard clipping at `1.0`):

- Any studio softbox or glass caustic exceeding `1.0` scene radiance hits a **brick wall at Zone X (`#FFFFFF`)**, losing 100% of surface curvature and texture inside the highlight.
- Bright colored glass (amber serum, emerald glass, gold foil) **skews violently toward primary cyan/magenta/yellow** ("the six-hue problem") as individual RGB channels clip one by one before the others reach `1.0`.

---

## 2. The ACES 2.0 SDR Output Transform [#2-the-aces-20-sdr-output-transform]

Redesigned from the ground up relative to ACES 1.x (RRT + ODT), the **ACES 2.0 Output Transform** pairs a mathematically refined **sigmoidal tone scale** with perceptual **CAM16 / Hellwig 2022 color appearance modeling in JMh space** (Lightness `J`, Colorfulness `M`, Hue `h`):

| Stage / Feature | Legacy ACES 1.x (RRT + ODT) | ACES 2.0 SDR Output Transform | Studio Packshot Benefit |
| :--- | :--- | :--- | :--- |
| **Midtone Contrast** | Punchy / steep default curve | **Lower, flatter midtone slope** | Preserves subtle stone, linen, and frosted glass mid-tone transitions |
| **Highlight Shoulder** | Tighter knee; faster saturation drop or brittle highlight transition | **Long, gentle sigmoidal shoulder** | Softens studio softbox wraps; keeps detail in `Zone VIII–IX+` glass |
| **18% Gray Anchor** | ~10% display luminance | **18% scene gray → ~10% display luminance** (~38% Rec. 709 IRE) | Predictable exposure metering parity with real cameras |
| **Color & Hue Path** | Per-channel RGB nonlinearities causing hue skews (e.g., bright reds → orange/yellow) | **Luminance-preserving tone scale on `J` in CAM16 JMh** + cusp-aware gamut compression | Amber serums, gold hot-foil, and cool cyan glass keep pure hue into highlights |

<AcesRolloffDiagram />

---

## 3. Avoiding Zone X Clipping in Practice [#3-avoiding-zone-x-clipping-in-practice]

Even with ACES 2.0's generous shoulder, disciplined lighting prevents blown-out planes:

1. **Reserve `Zone IX` (`90–96%` display) for Edges, Not Planes:** Only thin rim brackets, tiny liquid meniscus glints, or metal bevels should touch `Zone IX`. Large frosted glass faces or paper labels must peak cleanly inside **Zone VII–VIII (`72–86%`)** so paper grain and matte frosting remain visible.
2. **Watch Channel Clipping Before Tone Mapping:** In scene-referred EXR diagnostics, verify that key lights are metered via physical inverse-square falloff rather than cranking exposure on broad surfaces until they clip.
3. **Verify Final sRGB / Print Gamut Foldback:** When moving an ACES 2.0 SDR grade into **CMYK Print (`PSO Coated v3 / FOGRA51`)**, remember that CMYK paper white is duller than monitor `100-nit` white (`L* ≈ 95` vs `100`). Never rely on razor-thin `Zone IX` vs `Zone X` subtle gray steps on matte uncoated packaging—keep hero separation ≥ `1.5 stops` (`ΔL* ≥ 15`).

---

## 4. OCIO / CGI Pipeline Setup & Zone Verification [#4-ocio--cgi-pipeline-setup--zone-verification]

Configure rendering and compositing pipelines strictly in scene-referred **ACEScg** (`AP1` primaries) before display mapping:

1. **Working Color Space:** Set render engine and texture linearizer to **`ACEScg`** (`AP1`), tagging 8-bit/16-bit sRGB albedo textures as `sRGB - Texture` and roughness/normal/IOR maps strictly as **`Raw` / Non-Color**.
2. **Display / View Transform:** Select **`ACES 2.0 - SDR 100 nits (Rec.709 / sRGB)`** inside OpenColorIO (`OCIO v2.4+`, Nuke, Resolve, and recent Blender; check your version's release notes for built-in ACES 2.0 support). Never bake sRGB gamma twice when exporting `16-bit` TIFFs for print retouching.
3. **32-bit EXR Exposure Metering:** Meter scene-linear `18%` neutral cards near `0.18` in raw EXR buffers before grading; keep studio softbox emitters in physical inverse-square balance rather than pushing broad diffuse planes into clipping.
4. **Zone & Squint Verification:** Check a **False-Color / Zone Map** overlay (`zero solid Zone X blocks` larger than pinpoint glints), confirm `18%` gray reads `~38–42%` IRE in Rec. 709 scopes, and run a **3-Band Squint Read** (`Zone I–III` / `IV–VI` / `VII–IX`) to verify the gentle ACES 2.0 shoulder hasn't flattened hero separation.

---

## Test yourself [#test-yourself]

<PageQuiz id="linear-aces-quiz" title="Follow the light through the pipeline" intro="Six decisions between a scene-referred render and a finished image. Questions and answers reshuffle every time." />