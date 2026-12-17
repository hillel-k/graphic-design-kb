# Perception: Contrast & Irradiation (/visual/04-tonal-physics-and-color/perception-contrast-irradiation)

A sensor records how much light there is. Your eye **compares each patch with its neighbours**. This page shows two classic results of that comparison, on pixels you can inspect.

---

## 1. One grey, two surrounds [#1-one-grey-two-surrounds]

<SameOrDifferent title="The same mid-grey on a light and on a dark surround" patch={[128,128,128]} grounds={[{"name":"light","rgb":[235,235,235]},{"name":"dark","rgb":[20,20,20]}]} patchName="grey" />

<GuessReveal question="Which grey square looks lighter, the one on the light ground or the one on the dark ground? Does it look a little or a lot lighter?" label="Reveal, then use the slider">
Most people see the square on the **dark** ground as **lighter**, even though both are `128, 128, 128`. Slide the bridge across: when the two squares are joined, they are one grey.

This is **simultaneous contrast**: a patch looks lighter against a dark surround and darker against a light one. **Lateral inhibition** is one proposed mechanism (nerve cells responding to a bright area dampen their neighbours' response), but vision science does not treat the retina alone as the full explanation, so use it as a picture, not as a law.

**Take it to a packshot:** the same frosted bottle looks brighter on a dark sweep than on a pale one. If you judge it on the screen with a dark sweep and then print it on a pale page, it will look duller than you approved. Judge your hero **in the surround it will be seen in**.
</GuessReveal>

---

## 2. Light shapes look bigger [#2-light-shapes-look-bigger]

<PolarityPair />

<GuessReveal question="Which looks bigger: the white square on black, or the black square on white? Does the white word look bolder than the black one?" label="Reveal">
Most people see the **white** shape as slightly larger and the white word as bolder. Press "Outline the squares": both are **exactly 84 × 84 pixels**, and both words are set in the same font and size.

Hermann von Helmholtz described this as the **irradiation illusion** in his *Treatise on Physiological Optics* (1867): bright shapes on a dark ground seem to spread. Light scattering inside the eye is one commonly named contributor. **How much** it grows depends on the viewer and the screen, so this page gives no percentage.

**Take it to a packshot:** type and thin rim lines that are white on a dark cap or label can look heavier and tighter than the same artwork in black on white. Check reversed type **at its final size on a real screen**, and open the spacing or lighten the weight only if it looks clogged *to you*, not because a rule says so.
</GuessReveal>

---

## 3. Glare and halation, in one line each [#3-glare-and-halation-in-one-line-each]

Two real optical effects add a soft light around very bright points. **Veiling glare** is stray light inside a lens that lifts the shadows near a bright source. **Halation** is the glow that film shows around bright highlights, because light bounces off the back of the film. If you add either one in a composite, match it to a real reference photograph of the same kind of glass, and keep it small enough that you would not notice it at thumbnail size.

---

## Test yourself [#test-yourself]

<PageQuiz id="perception-contrast-quiz" title="Your eye compares, it does not measure" intro="Six checks on how contrast fools the eye, and what to do about it at the screen. Questions and answers reshuffle every time." />