# Value Keys: Where the Picture Sits, and How Far It Reaches (/visual/04-tonal-physics-and-color/value-keys-and-contrast-budgets)

Before anyone reads a word on the label, the picture has already set its mood by **where most of it sits between dark and bright**. That is its **key**. A second, separate question is **how far the picture reaches** from its darkest to its brightest. This page measures both on real images. (Stops, luma and the Zone System are explained on [the luminance page](/visual/04-tonal-physics-and-color/luminance-in-real-life-and-display-standards); this page uses them.)

---

## 1. Classify the key [#1-classify-the-key]

Tap **low**, **mid** or **high** under each image, then reveal. The working rule here: split the 0 to 255 display-value scale into thirds and name the key by **where the median pixel falls**.

<ClassifyKey />

<GuessReveal question="Heda has a median of 82 and Guerlain 97. They sit either side of the line I drew at 85. Do they feel like different keys to you? And which of the four do you think has the widest range from dark to bright?" label="Reveal what the numbers say">
**The key is a spectrum, not three boxes.** The thirds are a convention to make the idea measurable. Heda (82) and Guerlain (97) are close neighbours, and each has **almost half its pixels in the dark third** (51% and 46%). Name them "low to mid", not "different".

**The median can mislead on a two-tone picture.** Sugimoto's median (120) lands in the *empty valley* between a dark sea and a bright sky: look at its histogram, and almost nothing sits at 120. The key name is a summary; always glance at the histogram.

**Key and range are different.** Look at the last line under each image:

| Image | Median | Range (5th to 95th percentile) |
| :--- | :--- | :--- |
| Dior Addict | 213 (high-key) | **2.3 stops** |
| Sugimoto | 120 (mid) | **4.3 stops** |
| Guerlain | 97 (low to mid) | **7.0 stops** |
| Heda | 82 (low) | **7.5 stops** |

The **high-key** Dior reaches only 2.3 stops: nearly everything is bright and close together. The **mid-key** Guerlain reaches 7.0 stops. So "high-key" does **not** mean "high contrast", and "low-key" does not mean "low contrast". Key says *where*, range says *how wide*.

**Take it to a packshot:** decide the key **before** you light: where should most of the frame sit? Then decide the range separately: how much of the frame is allowed to leave that zone. A high-key clinical image still needs a few dark anchors (contact shadows, label ink) or the bottle floats; a low-key image still needs one bright accent or the silhouette sinks.
</GuessReveal>

---

## 2. Two ways to put a number on contrast [#2-two-ways-to-put-a-number-on-contrast]

Vision science uses two formulas. They answer different questions.

- **Weber contrast**, for one feature on a large uniform ground: `(I_feature − I_ground) / I_ground`.
- **Michelson contrast**, for a pattern of light and dark: `(I_max − I_min) / (I_max + I_min)`, always between 0 and 1.

Try both on the same real pair. In the Heda still life, the lemon peel has a relative luminance of about **0.605** and the black table cloth about **0.0024** (measured on the reproduction; 1.0 is screen white).

<GuessReveal question="The lemon is about 250 times brighter than the black cloth. Which number would you expect to be large, Weber or Michelson, and what would you expect Michelson to say?" label="Reveal" show={{"src":"/images/visual/refs/heda-still-life.jpg","alt":"Willem Claesz. Heda, Still Life with a Gilt Cup, 1635","w":1280,"h":1002,"maxWidth":420,"marks":[{"x":0.87,"y":0.633,"w":0.07,"h":0.07,"label":"Lemon peel: about 0.605"},{"x":0.84,"y":0.965,"w":0.1,"h":0.05,"label":"Black cloth: about 0.0024"}]}}>
- **Weber:** (0.605 − 0.0024) / 0.0024 ≈ **251**. It grows without limit as the ground gets darker.
- **Michelson:** (0.605 − 0.0024) / (0.605 + 0.0024) ≈ **0.992**. It is already pinned near its maximum of 1.

Michelson saturates: a 250× difference and a 25× difference would both read close to 1 (about 0.99 and 0.92). **When you want to talk about "how many times brighter", use a ratio or stops**, as in the luminance page. Use Michelson for fine patterns (weave, fluting, type strokes) where the pattern itself is the subject.
</GuessReveal>

---

## 3. What I removed [#3-what-i-removed]

An earlier version of this page gave target contrast values for labels, stone and backdrops. None of them came from a measurement or a source, so they are gone. If you want targets, **measure them from images you have already approved**: the range number in the table above is exactly how.

---

## Test yourself [#test-yourself]

<PageQuiz id="value-keys-quiz" title="Key, range, and what the numbers hide" intro="Two calls on where a picture sits and how far it reaches. Predict first." />