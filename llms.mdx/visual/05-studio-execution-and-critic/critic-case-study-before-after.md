# Forensic Critic Case Study: Before & After (/visual/05-studio-execution-and-critic/critic-case-study-before-after)

<Callout type="warn" title="Illustrative Example, Not Measured Data">
This page describes a **representative, invented** frosted-serum packshot to show *how to reason* from a check to a fix. There is no image behind it, so it contains **no measurements**. For a real, measured reading of a real image, see the [Guerlain](/visual/07-packshot-case-studies/guerlain-lheure-bleue-with-love) and [Dior Addict](/visual/07-packshot-case-studies/dior-addict-melting-flacon) case studies.
</Callout>

A **frosted cosmetic serum bottle on mineral stone**. The render looks "photorealistic" but fails on a first review. The [core checks](/visual/checklists/pre-render-visual-audit) find four problems:

| Check | What you would see | Likely cause |
| :--- | :--- | :--- |
| **Greyscale + squint** | The bottle's shadow side merges with the stone ridge behind it; the chrome cap breaks into stripes | Key light too frontal; a large fill card turned toward the camera |
| **Clipping check** (histogram, false colour) | Flat blown patches on the cap bar and on dust glints; label text loses contrast | Linear exposure clipped by a hard cut-off; no negative fill on the cap |
| **Detail placement** | Sharp cracks in the distant rock draw more attention than the wordmark | Deep focus (very small aperture) and raking light on the background |
| **Where the eye goes** (by eye, or a saliency view as an optional aid) | The eye lands on the cap bevel and a corner glint, not on the brand name | A glare bar over the label and a sparkle near the frame edge |

## Fixes, in order [#fixes-in-order]

1. **Kill the cap glare.** Replace the broad front fill with a matte black **negative-fill flag** opposite the camera. Move narrow rim strips to the sides (around ±110°) to bracket the cylinder without flooding the centre.
2. **Give the label a quiet cradle.** Rotate the key and its scrim well off-axis so the bright frosted glass sits on the shoulder and the type sits on an even mid-light area. Flag the stone behind the shadow side down about one stop so the dark bottle reads against a lighter ground.
3. **Restore depth.** Open the aperture so the background stone softens while the bottle and its contact shadow stay sharp. Add a gentle edge falloff and keep peripheral glints below the highlight level of the hero.
4. **Lock the view transform.** Use an ACES 2.0 SDR view over ACEScg scene data so frosted-glass peaks roll off smoothly instead of clipping.

## How you would know it worked [#how-you-would-know-it-worked]

- Greyscale and squint: one clear dark-on-light silhouette.
- Histogram and false colour: highlights only on small glints, none flat on the label.
- By eye: the sharpest, busiest detail is on the product.
- Type: the wordmark reads at thumbnail size.

*These are the same questions as in the checklist. None needs a number.*

---

## Test yourself [#test-yourself]

<PageQuiz id="critic-case-study-before-after-quiz" title="Be the critic" intro="A render looks photorealistic and still fails review. Diagnose from the checks, choose the fix, and say what the exercise can and cannot prove. Questions and answers reshuffle every time." />