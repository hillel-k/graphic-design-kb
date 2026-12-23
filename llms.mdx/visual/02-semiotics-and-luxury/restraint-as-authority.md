# Restraint as Authority (/visual/02-semiotics-and-luxury/restraint-as-authority)

A common idea in luxury art direction is that **loudness is cheap and restraint reads as authority**: anyone can push saturation and contrast to the maximum, so refusing to do so signals confidence. It is a good argument. This page tests it on real images, and the measurements say something more specific.

First, one word. **OKLCH** describes a colour with three numbers: **L** (lightness, 0 to 1), **C** (chroma, how colourful: 0 is a pure grey, and a vivid sRGB red is about 0.26) and **h** (the hue angle around the colour wheel, 0° to 360°). It is built so that equal steps look roughly equal, which makes it a fairer ruler than HSL or HSV.

---

## 1. How Much Colour Does Each Image Spend? [#1-how-much-colour-does-each-image-spend]

Rank these four images from **most** colourful to **least**. Tap them in order.

<RankGuess metricLabel="Median OKLCH chroma of every pixel (higher = more colour)" items={[{"src":"/images/visual/ex/armani-lip.jpg","label":"Armani lip campaign","value":0.124,"valueLabel":"C 0.124 · 81% > 0.10"},{"src":"/images/visual/refs/bourdin-archive.jpg","label":"Bourdin, editorial","value":0.041,"valueLabel":"C 0.041 · 4.5% > 0.10"},{"src":"/images/visual/ex/jilsander-salt.jpg","label":"Jil Sander fragrance","value":0.009,"valueLabel":"C 0.009 · 0% > 0.10"},{"src":"/images/visual/refs/sugimoto-caribbean-1980.jpg","label":"Sugimoto, Caribbean Sea","value":0,"valueLabel":"C 0.000 (grey)"}]}>
**The Armani frame spends by far the most colour.** Eight pixels in ten are more colourful than C 0.10: ground, water and lacquer are all coral red. **The Jil Sander frame spends almost none**: a pale yellow liquid against white quartz.

**Why Bourdin is lower than it looks:** the grass is dark, and dark colours have little room for chroma inside the sRGB gamut. The saturated reds sit in a small area.

**Sugimoto's file is a true greyscale**: every pixel has R = G = B, so chroma is zero.

Armani and Jil Sander are both luxury houses selling in this way, at opposite ends of the first dial. So the idea "luxury means a low chroma ceiling" does not survive this set.

*Armani Beauty, © Giorgio Armani ([press release](https://prtimes.com/main/html/rd/p/000000178.000031444.html)). Jil Sander, © Jil Sander ([press release](https://prtimes.com/main/html/rd/p/000000096.000070412.html)).*

**How we measured:** each image was shrunk to 500 pixels on its long side (box filter), converted from sRGB to linear light, then to OKLab with Björn Ottosson's published matrices, and chroma is C = √(a² + b²). The number shown is the median over all pixels. Our conversion reproduces the known values for sRGB red (L 0.628, C 0.258, h 29°) and for green and blue. Repeating the measurement at 1000 pixels changes the median chroma by 0.001 at most.
</RankGuess>

---

## 2. How Many Hues Does Each Image Use? [#2-how-many-hues-does-each-image-use]

There is a second dial. Colour can be **abundant but narrow**: lots of it, all in one family. Look at the four images again and answer this.

<GuessReveal label="Reveal the hue measurements" show={{"src":"/images/visual/refs/bourdin-archive.jpg","alt":"Bourdin frame with the red hair and the green grass outlined","w":2000,"h":1332,"maxWidth":480,"marks":[{"x":0.69,"y":0.36,"w":0.54,"h":0.34,"label":"Reds and oranges: one family"},{"x":0.5,"y":0.8,"w":0.9,"h":0.32,"label":"Green: the opposed family"}]}}>
<HueBars items={[{"label":"Armani lip campaign","bins":[98.2,0.6,0,0,0,0,0,0,0,0,0,1.2],"note":"100% within one 60° window (coral reds)"},{"label":"Jil Sander fragrance","bins":[0,0,8.8,91.2,0,0,0,0,0,0,0,0],"note":"100% within one 60° window (pale yellow), on only 16% of pixels"},{"label":"Bourdin, editorial","bins":[40.6,1.6,0.1,0.1,7,49,0.1,0,0,0.3,0.3,1],"note":"56% in the best 60° window: two families"},{"label":"Sugimoto, Caribbean Sea","bins":[0,0,0,0,0,0,0,0,0,0,0,0],"note":"no hue at all"}]} />

**Armani and Jil Sander each stay inside a single hue family.** Armani is coral red from the ground to the product. Jil Sander's only colour is the yellow of the liquid. **Bourdin uses two opposed families**, reds, oranges and skin tones (box 1, above) against greens (box 2): it works by hue contrast rather than by narrowness. Sugimoto has none.

**So restraint is two dials.** Armani is not restrained at all in how much colour it spends. It is very restrained in how many hues it allows. Jil Sander holds both dials low.

**How we measured:** "coloured" pixels are those with C above 0.04, a cutoff we chose to skip near-greys. The hue histogram uses twelve 30° bins. The window figure slides a 60° slice around the wheel and keeps the best position. Moving the cutoff between 0.02 and 0.06 keeps Armani between 98% and 100%, Jil Sander at 100%, and Bourdin between 56% and 62%.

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

## One bottle, two amounts [#one-bottle-two-amounts]

<Shots n={[1063,1062]} />

<GuessReveal question="The same bottle twice. What did the second picture add? What would you take away from it and lose nothing?" show={{"src":"/images/library/tom-ford-beauty/2026-03-23-taormina-orange-may-2026/70865d9b22.jxl","alt":"Tom Ford Taormina Orange campaign visual with the added elements outlined","w":800,"h":600,"maxWidth":480,"marks":[{"x":0.29,"y":0.19,"w":0.26,"h":0.34,"label":"Warm and cool burst"},{"x":0.52,"y":0.32,"w":0.2,"h":0.48,"label":"Coral-like form"},{"x":0.273,"y":0.5,"w":0.475,"h":0.14,"label":"Very large brand name"}]}}>
**Our reading.** The first gives shape, glass colour and label. The second adds a warm and cool burst (box 1), a coral-like form (box 2) and a very large brand name (box 3). The burst carries the idea of orange and sea; the name is the part you could shrink first, unless it is the only thing that says whose picture this is at a glance, as on the Tom Ford banner in [step 5](/visual/03-2d-image-construction/check-the-frame). Restraint is not emptiness: it is keeping only what says something.

*© Tom Ford Beauty ([press release](https://prtimes.com/main/html/rd/p/000000078.000081674.html)). Private study.*
</GuessReveal>

---

## Test yourself [#test-yourself]

<PageQuiz id="restraint-quiz" title="Is luxury quiet?" intro="Three calls about colour, measured on real images. Predict first." />

*Quiz pictures: Guy Bourdin, from the KB reference set; Armani and Jil Sander, press releases linked above. Private study.*

## Sources [#sources]

- Björn Ottosson, "A perceptual color space for image processing" (2020), the source of OKLab and OKLCH
- Measurements on this page are this knowledge base's own: the four images shown, resized to 500 px, median chroma and hue histograms as described above