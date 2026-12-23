# Optional Measurement Aids: Squint, Clipping, Detail and Saliency Views (/visual/checklists/measurement-aids)

<Callout type="warn" title="Heuristics, Not Standards">
Everything numeric on this page is a **starting value from this KB**. We found **no published source** for the cut-offs, percentages or ratios below. Real practice relies on judgement, and on tools such as waveforms, histograms and false colour. Use these views to **look**; **calibrate any number on your own approved frames** before treating it as a gate.
</Callout>

The [core checks](/visual/checklists/pre-render-visual-audit) are the process. This page only shows how to *draw* some of them.

---

## What has real backing [#what-has-real-backing]

| Idea | Source we could open |
| :--- | :--- |
| Study an image as a few masses of dark and light before detail | Arthur Wesley Dow, *Composition* (1899): *Notan* is "dark, light", "the massing of tones of different values"; he teaches two values, three values, then more. He gives no percentages. |
| Greyscale check while working | Common retouching practice (helper layers); Rec. 709 luma weights from ITU-R BT.709 |
| Exposure and clipping read on a scope or in false colour | ARRI's false colour specification maps colours to fixed exposure levels (green = 18% middle grey, red = 1/3 stop below clipping) |
| Saliency as a research model | Itti, Koch and Niebur (1998). It models bottom-up attention only. |
| Detail placement affects how ads are seen | Pieters, Wedel and Batra (2010), eye tracking of ads. We could not open the paper here, so treat as indicated, not verified. |

---

## 1. Squint view (3 bands) [#1-squint-view-3-bands]

1. Compute Rec. 709 luma from the display-referred image.
2. Blur (a Gaussian of about 1.5% of the short edge is a **starting value**).
3. Quantise into 3 bands. The cuts in the case studies (0.25 and 0.65) are **our choice**; any reasonable cuts show the same thing.

Look for: a hero silhouette that stays whole, and **one mass clearly dominating**. We do not give a percentage, because Dow's idea is *unequal masses*, not a quota.

## 2. Clipping view [#2-clipping-view]

Use a histogram, waveform or false colour (see ARRI's scale above). Look for **flat clipped areas** on the label, glass face or backdrop, and **blocked shadows** that lose form. Small glints at the top end are normal. Whether a given low-key frame needs a lot of black is a creative call, so there is no percentage.

*Note:* "Zones" apply to exposure in stops. Binning display-encoded JPG code values into 11 bins only *approximates* them.

## 3. Edge-magnitude (detail) map [#3-edge-magnitude-detail-map]

Compute the gradient of luma and draw it as a heat map over the image. Use it to *see* where the busiest detail sits: on the product, or on the background and props. Compare regions by eye. A hero-to-surround ratio depends heavily on how you draw the boxes, so we **do not** use it as a gate. (On the Guerlain study the product has both the quietest and the busiest regions, so a single ratio would mislead.)

## 4. Saliency view (optional) [#4-saliency-view-optional]

The Itti–Koch model computes where *bottom-up* attention may go (intensity, colour, orientation). Several studies we saw in search results (not opened here) report that saliency maps are only a rough guide for goal-driven viewing such as shopping, and are no replacement for eye tracking. Use it to check that nothing unintended grabs the eye, not to score the image.

<PlateRow title="The script's views on one real packshot" subtitle="CK Everyone (Calvin Klein). Views computed with the script below." cols={4} items={[{"src":"/images/library/calvin-klein/2022-04-12-ck-everyone-certified/d0c883b09d.jxl","label":"Original"},{"src":"/images/visual/qc/ck-everyone-squint.png","label":"Squint","sub":"The clear bottle almost vanishes into the white"},{"src":"/images/visual/qc/ck-everyone-edges.jpg","label":"Edge map","sub":"Bright = strong edge"},{"src":"/images/visual/qc/ck-everyone-clipped.jpg","label":"Clipping","sub":"Red = luma 0.98 or more"}]} />

*Image: Calvin Klein / Coty press image, www.coty.com. The fourth view here is clipping; the saliency model is not run on this one.*

---

## Script: draw the views [#script-draw-the-views]

```python
import numpy as np
from PIL import Image, ImageFilter

def views(path: str):
    rgb = np.asarray(Image.open(path).convert("RGB"), dtype=np.float32) / 255.0
    h, w, _ = rgb.shape
    y = 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]  # Rec. 709 luma

    # Squint: blur, then 3 flat tones (cuts are a starting choice)
    sigma = max(2.0, 0.015 * min(h, w))
    yb = np.asarray(Image.fromarray((y * 255).astype(np.uint8))
                    .filter(ImageFilter.GaussianBlur(radius=sigma)), dtype=np.float32) / 255.0
    squint = np.where(yb < 0.25, 0.1, np.where(yb <= 0.65, 0.45, 0.9))

    # Edge magnitude (central differences): a detail map, not a pass/fail score
    p = np.pad(y, 1, mode="edge")
    gx = (p[1:-1, 2:] - p[1:-1, :-2]) / 2
    gy = (p[2:, 1:-1] - p[:-2, 1:-1]) / 2
    edges = np.hypot(gx, gy)

    # Clipping view: where is luma at the very top?
    clipped = y >= 0.98
    return squint, edges, clipped
```

Look at the three outputs. Do not score them.

---

## Test yourself [#test-yourself]

<PageQuiz id="automated-squint-and-saliency-qc-quiz" title="Run the checks, then judge" intro="Four review-room moments: what do you conclude, and what do you refuse to conclude? Questions and answers reshuffle every time." />