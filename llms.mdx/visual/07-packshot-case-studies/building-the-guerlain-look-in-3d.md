# Building the Guerlain Look in 3D (/visual/07-packshot-case-studies/building-the-guerlain-look-in-3d)

This page turns the [Guerlain L'Heure Bleue case study](/visual/07-packshot-case-studies/guerlain-lheure-bleue-with-love) into a build plan. It does **not** claim to know how the brand made the image. Every value below is a **starting point: verify it in your build**. Written for Houdini with Karma; node and setting names are for you to check in your version.

---

## 1. Strategy: Hybrid, CG-Led [#1-strategy-hybrid-cg-led]

Evidence in the image (see the case study's lookdev notes, all [inference]): a second bright contour inside the thick wall near the foot suggests **an inner cavity, so more than one glass surface**; the 4-point glints on the orchid sequins look like **comp**; stars are **soft painted discs**; crystal rims are chunky and sugar-like; snow is fine and granular.

| Team | Approach |
| :--- | :--- |
| Solo | CG flacon and ribbon. **Shoot macro plates** of sugar-dusted orchids and salt/sugar snow; use them for texture and reference. |
| Team | Full CG with a dedicated lookdev artist for glass and one for frost/crystal. |

**Hardest, ranked:** 1 nested-dielectric flacon; 2 two sparkle regimes that survive denoise; 3 gold that reads rich, not yellow; 4 petal translucency plus frost; 5 keeping the label panel quiet; 6 moiré on velvet, glitter and knurl; 7 snow contact.

---

## 2. The Flacon (Nested Glass) [#2-the-flacon-nested-glass]

- **Four meshes** with dielectric priorities: outer shell, inner cavity wall, liquid (overlap with the cavity by about 0.01–0.05 mm), optional meniscus.
- The gradient reads as a **sprayed inner coating** plus slight absorption, not a liquid. Model it as a graded shell tint.
- Real wall thickness: about **2–4 mm sides, 8–15 mm base**. Edge radii **0.3–1 mm**, with holding loops. Volutes at **G2 continuity**.
- **Frosted "WITH LOVE":** thin frosted sheet plus a mask, with a comp pass for the cloud.
- **Stopper:** hollow crystal, IOR about **1.54–1.56**, optional slight dispersion. Its "warm glow" is mostly the **collar gold refracted**.
- **Caustics:** leave off on the snow. Ray depth **10–16**, stopper **12–20**. Clamp fireflies. Use card and strip reflections as a photographer would; a fake caustic decal is acceptable.

---

## 3. Gold: Lettering and Collar [#3-gold-lettering-and-collar]

- Chamfer **0.15–0.25 mm**, relief **0.3–0.5 mm**, applied with a small **air gap** from the glass.
- Roughness **0.12–0.2** on the face, **0.08** on the chamfer. Collar anisotropy about **0.3**.
- Put **black flags** in the chamfer's reflection vector so the gold has contrast.
- Check hue at about **40–50°** on a vectorscope: rich, not yellow.
- Knurl: normal map plus small displacement. **Render at 2× or more** to avoid moiré.

---

## 4. Petals, Frost and Crystals [#4-petals-frost-and-crystals]

- Petals sculpted in ZBrush or Houdini, with **thin translucency**.
- **Crystal library of 25–40 variants**, scattered with edge-distance weighting; per-instance scale, roughness and tint.
- **Geometry above about 3 px, flake shader below.**
- Glitter centre: about **300–600 sequins/rhinestones**, orientation within **±35°**.
- Stars and 4-point glints are **added in comp**, not rendered.

## 5. Ribbon [#5-ribbon]

Spline sweep with banking, piped/corded selvedge, UVs along the length. Velvet sheen at roughness **0.30–0.45** with nap variation. Glitter as **per-cell flakes** (not a texture), flakes **≥ 1.5 px**. Gold wordmark as a print layer.

## 6. Snow and Sky [#6-snow-and-sky]

- Snow: grain scatter plus displacement, cyan-tinted subsurface. **Sink the flacon 2–4 mm** for contact. Peak around **Zone VII–VIII**.
- Sky: a 2D plate with navy → teal → peach, used **also as the dome** so reflections match. **40–80 soft stars.**

---

## 7. Light Plot (11 Sources) [#7-light-plot-11-sources]

| # | Source | Job |
| :--- | :--- | :--- |
| L1 | Strip pair at ±120–150° | Edge definition on glass |
| L2 | Gradient backing card behind the flacon | The gradient look |
| L3 | Gold key card on the reflection vector | Gold richness |
| L4 | Collar strips | Crown detail |
| L5 | Warm stopper accent (light-linked) | Stopper glow |
| L6 | Sparkle key, 1–3° angular size, excluded from glass | Glitter |
| L7 | Cyan petal backlight | Translucency |
| L8 | Sky dome | Ambient and reflections |
| L9 | Negative-fill flags | Contrast, quiet panel |
| L10 | Base bounce | Foot readability |
| L11 | Low peach horizon rim | The dusk edge (keep it small) |

Use **light groups** so you can rebalance in comp. Emulate polarisation by lowering dielectric specular in comp. Use dispersion **only** on the stopper and crystals.

---

## 8. Camera, Render Layers, Comp [#8-camera-render-layers-comp]

**Camera:** 85–120 mm equivalent, shoulder height, tilted down 3–6°, **near-pinhole deep focus** (the reference has no depth of field). Add any DoF in comp; never defocus glass from Z. Lateral chromatic aberration **0.5–1 px at edges only**. Master **≥ 4000 × 5000**; render the hero crop at 2×.

**Layers:** hero glass · orchids and crystals · ribbon · snow plus catcher · sparkle-only · holdouts. Output AOVs, light groups and Cryptomatte. **Denoise glass only, never the sparkle layer.** Set Karma samples by test renders on the glass, which is the slowest part.

**Comp stack, back to front:** sky and stars → ribbon back → orchids and petals → flacon → ribbon front → snow and contact → sparkle → glints → bloom → grade → grain → sharpen (luma only, 0.3–0.6 px, masked). Work in **ACEScg**, view with **ACES 2.0 SDR**.

---

## 9. Production Plan and Review Checks [#9-production-plan-and-review-checks]

Rough effort: **solo ≈ 15–20 days; three people ≈ 8–12 days.**

| Check | What to look for |
| :--- | :--- |
| Squint | The 3-band Notan view reads as dark canopy / lit panel / dark foot on white floor |
| Clipping | No flat blown areas on the label or glass; glints only at the top end |
| Message | "WITH LOVE" clearly stronger than the reference's weak ≈ 1.5:1; about 3:1 or better |
| Detail split | Quiet label panel, busy crown (judged by eye on a detail map) |
| Thumbnail | Phone-size read plus a vectorscope check |

## 10. Failure Modes and Diagnostics [#10-failure-modes-and-diagnostics]

**Frequent failures:** glass looks like plastic (no nested priority); liquid edge halo; sparkle denoised to mush; gold goes yellow; petals look opaque; frost scale mismatched to snow; moiré on knurl or ribbon; floating flacon with no contact; caustic fireflies; busy panel behind the message; dip tube visible through type; rose patches pulling the eye; hard horizon; over-sharpened comp; blown stopper.

**Six diagnostics:** false-colour zone map · squint/Notan · light-group solo · liquid-off priority test · two-seed sparkle difference · thumbnail plus vectorscope.

**Legitimate cheats:** fake caustic decal, comp glints, painted stars, 2D sky plate as dome, comp polarisation. **Cheap-looking cheats:** blurred bloom to hide glass errors, stock glitter overlay, uniform noise instead of grain, single-pass render with no light groups.

---

## 11. Practice Exercises [#11-practice-exercises]

1. Build only the nested glass flacon on grey; pass the liquid-off test.
2. Gold lettering on glass: reach hue 40–50° with a visible chamfer.
3. One orchid with frost: translucency plus crystal rims at two distances.
4. Sparkle layer with two seeds; difference must be small.
5. Assemble the full comp; pass every check in section 9.

---

## Test yourself [#test-yourself]

<PageQuiz id="building-the-guerlain-look-in-3d-quiz" title="Plan the build, diagnose the render" intro="You are the lookdev lead on a dense glass-led key visual. Read the image, pick the fix, protect the layers. Every value on the page is a starting point to verify in your own build. Questions and answers reshuffle every time." />