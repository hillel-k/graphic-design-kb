# Temporal Pacing, Shutter Physics & Motion Continuity (/visual/06-motion-and-campaigns/temporal-pacing-and-motion-continuity)

A lighting setup tuned for a static `4K` print packshot routinely **fails violently in motion**. Razor-thin specular rims strobe across subpixel boundaries, fine fluted backdrops trigger H.265 codec moiré, and careless editorial cuts force the viewer's eye to hunt across the screen. Motion direction requires **temporal optical discipline**.

---

## 1. Sequential Montage: Kuleshov & Eisenstein Pacing [#1-sequential-montage-kuleshov--eisenstein-pacing]

Across video cuts, social carousels, and PDP story sequences, individual frames do not exist in isolation—meaning is forged in the **cut between frames**:

- **The Kuleshov Effect (*Effet Koulechov*):** Preceding a neutral monolithic hero bottle with a slow macro shot of raw wet basalt versus sunlit linen fundamentally rewrites how the audience interprets the exact same packshot. Sequence **material proof before hero reveal** to charge an austere bottle with sensory connotation.
- **Eisenstein Metric & Tonal Contrast:** Alternate spatial scale and tonal key across cuts—for example, cutting from an intimate **low-key macro texture (`Zone II–IV`)** into an **open mid-key hero reveal (`Zone V–VII`)**—creates rhythmic propulsion without resorting to frenetic 8-frame TikTok edits.

---

## 2. Temporal Saccadic Anchoring Across Cuts [#2-temporal-saccadic-anchoring-across-cuts]

Every abrupt cut forces a viewer's fovea to execute a corrective saccade (`~150–250 ms` perceptual blind spot). If a `1.5 s` cut shifts the hero bottle from far left to far right, the viewer spends half the shot just relocating the product:

- **Anchor Lock** (the 10 to 15% figure is our own starting value, not a tested limit): Keep the primary focal anchor (cap/label center or eye line) within a **`10–15%` bounding radius** of the previous frame's XY coordinates across direct cuts—or use a deliberate **directional motion vector** (incoming hand or camera pan) to physically lead the eye to the new anchor before the cut lands.

---

## 3. `180°` Shutter Physics & Specular Strobing Prevention [#3-180-shutter-physics--specular-strobing-prevention]

Mechanical motion-picture cadence relies on the **`180°` shutter rule** (*règle des 180 degrés*), exposing each frame for exactly half the frame interval:

`T = 1 / (2 × fps)`

| Frame Rate (`fps`) | `180°` Shutter Speed (`T`) | Motion Character |
| :--- | :--- | :--- |
| **`24 fps` (Cinema / Luxury Campaign)** | **`1/48 s` (`~20.8 ms`)** | Classic velvety motion blur; masks high-frequency panning judder |
| **`25 fps` (PAL / European Broadcast)** | **`1/50 s` (`20.0 ms`)** | Standard EU broadcast motion cadence (syncs clean to `50 Hz` mains) |
| **`30 fps` (Digital / Web UI)** | **`1/60 s` (`~16.7 ms`)** | Crisper product demos; avoid `> 1/120 s` unless intentionally shooting slow-mo (`60–120 fps`) |

### Fixing Specular Rim Strobing & Codec Moiré [#fixing-specular-rim-strobing--codec-moiré]
1. **Broaden Motion Specular Wraps (`+20–35%`):** A razor-sharp `1.5 px` rim highlight tuned for stills aliases across subpixels during slow turntable pans, creating distracting white **strobing / scintillation**. Increase softbox wrap width or diffuser distance by **`+20–35%`** in motion setups so highlights span `3.5–5 px` with smooth spatial falloff.
2. **Defeat H.264 / H.265 Temporal Moiré:** Fine vertical fluting, tight linen weaves, and micro-ribbed glass sit near the sensor Nyquist limit and break into crawling rainbow/block artifacts under `4:2:0` chroma subsampling. Slightly soften background `L4` frequency (`f/4–f/5.6` optical DoF) or rotate tight geometric textures `15°–30°` off the pixel grid.
3. **Stills-to-Motion Lighting Continuity:** Capture motion plates and hero stills on the **same continuous-spectrum `CRI/TLCI ≥ 95` LED banks** (or match strobe-to-LED CCT/Duv strictly) so campaign landing pages never show jarring green/magenta shifts between hero video and PDP stills.

<MotionStabilityDiagram />