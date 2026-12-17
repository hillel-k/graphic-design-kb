# Restraint as Authority (/visual/02-semiotics-and-luxury/restraint-as-authority)

A common idea in luxury art direction is that **loudness is cheap and restraint reads as authority**: anyone can push saturation and contrast to the maximum, so refusing to do so signals confidence. It is a good argument. This page tests it on real images, and the measurements say something more specific.

First, one word. **OKLCH** describes a colour with three numbers: **L** (lightness, 0 to 1), **C** (chroma, how colourful: 0 is a pure grey, and a vivid sRGB red is about 0.26) and **h** (the hue angle around the colour wheel, 0° to 360°). It is built so that equal steps look roughly equal, which makes it a fairer ruler than HSL or HSV.

---

## 1. How Much Colour Does Each Image Spend? [#1-how-much-colour-does-each-image-spend]

Rank these four images from **most** colourful to **least**. Tap them in order.

<RankGuess metricLabel="Median OKLCH chroma of every pixel (higher = more colour)" items={[{"src":"/images/visual/cases/guerlain-lheure-bleue-with-love.jpg","label":"Guerlain, L'Heure Bleue","value":0.075,"valueLabel":"C 0.075 · 14% > 0.10"},{"src":"/images/visual/refs/bourdin-archive.jpg","label":"Bourdin, editorial","value":0.041,"valueLabel":"C 0.041 · 4.5% > 0.10"},{"src":"/images/visual/cases/dior-addict-hero.jpg","label":"Dior Addict","value":0.038,"valueLabel":"C 0.038 · 6.4% > 0.10"},{"src":"/images/visual/refs/sugimoto-caribbean-1980.jpg","label":"Sugimoto, Caribbean Sea","value":0,"valueLabel":"C 0.000 (grey)"}]}>
**The loudest-looking luxury frame is the Guerlain, and it spends the most colour of the four.** About one pixel in seven is more colourful than C 0.10. Dior's glaze and Bourdin's red hair look strong, but both frames have a lot of pale or dark pixels, which carry little chroma.

**Why Bourdin is lower than it looks:** the grass is dark, and dark colours have little room for chroma inside the sRGB gamut. The saturated reds sit in a small area.

Bourdin and Dior are close (0.041 and 0.038), so do not read much into their order.

**Sugimoto's file is a true greyscale**: every pixel has R = G = B, so chroma is zero.

So the idea "luxury means a low chroma ceiling" does not survive this set. **Strong colour is not what separates these frames.**

**How we measured:** each image was shrunk to 500 pixels on its long side (box filter), converted from sRGB to linear light, then to OKLab with Björn Ottosson's published matrices, and chroma is C = √(a² + b²). The number shown is the median over all pixels. Our conversion reproduces the known values for sRGB red (L 0.628, C 0.258, h 29°) and for green and blue. Repeating the measurement at 1000 pixels changes the median chroma by 0.001 at most.
</RankGuess>

---

## 2. How Many Hues Does Each Image Use? [#2-how-many-hues-does-each-image-use]

There is a second dial. Colour can be **abundant but narrow**: lots of it, all in one family. Look at the four images again and answer this.

<GuessReveal label="Reveal the hue measurements">
<HueBars items={[{"label":"Guerlain, L'Heure Bleue","bins":[0.3,0.3,1.6,0.2,0,0,0,7.6,79.6,10,0.3,0],"note":"96% within one 60° window (blues)"},{"label":"Dior Addict","bins":[12,0,0,0,0,0,0,0,0,0,0.1,87.9],"note":"100% within one 60° window (pinks)"},{"label":"Bourdin, editorial","bins":[40.6,1.6,0.1,0.1,7,49,0.1,0,0,0.3,0.3,1],"note":"56% in the best 60° window: two families"},{"label":"Sugimoto, Caribbean Sea","bins":[0,0,0,0,0,0,0,0,0,0,0,0],"note":"no hue at all"}]} />

**Guerlain and Dior each stay inside a single hue family.** Guerlain is blue from the sky to the bottle to the orchid (about 96% of its coloured pixels fall in one 60° slice of the wheel). Dior is pink (all of its coloured pixels). **Bourdin uses two opposed families**, reds, oranges and skin tones against greens, which is a different strategy: it works by hue contrast rather than by narrowness. Sugimoto has none.

**So "restraint" in these frames is mostly the second dial.** Guerlain is *not* restrained in how much colour it spends. It is restrained in how many hues it allows.

**How we measured:** "coloured" pixels are those with C above 0.04, a cutoff we chose to skip near-greys. The hue histogram uses twelve 30° bins. The window figure slides a 60° slice around the wheel and keeps the best position. Moving the cutoff between 0.02 and 0.06 keeps Dior at 100%, Guerlain between 92% and 98%, and Bourdin between 56% and 62%.

**Take it to a packshot:** choose your hue family before you choose a chroma budget. Then measure your own render the same way (median C and the share of coloured pixels inside one 60° slice) and compare it with the frames you admire, not with a threshold. We found no source for a "correct" chroma ceiling, so this page gives none.
</GuessReveal>

---

## 3. What the Numbers Do Not Say [#3-what-the-numbers-do-not-say]

- **They do not say which image reads richer.** "Richer" is a judgement. The measurements only show that it is not simply the quietest image in colour.
- **The "loudness is cheap" claim is an argument, not a finding.** The idea is that when saturation and contrast cost nothing to produce, using them carefully becomes a visible choice. It is a reasonable view among art directors. We have not read a study that measures how audiences connect saturation with mass-market goods, so treat it as an argument.
- **Strong colour is not automatically cheap.** Bourdin's frame uses two strongly coloured, opposed hues on purpose, and nobody would call it careless.

<DocFigure aspect="natural" src="/images/visual/refs/sugimoto-caribbean-1980.jpg" alt="Hiroshi Sugimoto Caribbean Sea Jamaica 1980 minimalist monochrome seascape of calm sea under a pale sky" caption="Hiroshi Sugimoto, Caribbean Sea, Jamaica (1980). In this file every pixel is grey, so all of the picture's meaning is carried by tone." credit="Hiroshi Sugimoto, Seascapes (1980) · sugimotohiroshi.com" />

Sugimoto is the far end of the first dial: zero colour, and a picture that is still entirely about light. For what highlights do under different output transforms, see [Linear Radiance vs ACES 2 SDR](/visual/04-tonal-physics-and-color/linear-radiance-vs-aces2-sdr).

---

## Test yourself [#test-yourself]

<PageQuiz id="restraint-quiz" title="Is luxury quiet?" intro="Six calls about colour, measured on real images. Predict first. Questions and answers reshuffle every time." />

## Sources [#sources]

- Björn Ottosson, "A perceptual color space for image processing" (2020), the source of OKLab and OKLCH
- Measurements on this page are this knowledge base's own: the four images shown, resized to 500 px, median chroma and hue histograms as described above