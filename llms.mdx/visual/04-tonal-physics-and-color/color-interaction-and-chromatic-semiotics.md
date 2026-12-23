# Color Interaction: The Same Grey, Two Different Colours (/visual/04-tonal-physics-and-color/color-interaction-and-chromatic-semiotics)

A colour is never judged on its own. Your eye reads it **against whatever touches it**. This page is about that fact: first felt, then measured, then turned into one working habit.

---

## 1. The same grey, twice [#1-the-same-grey-twice]

Josef Albers taught this in *Interaction of Color* (1963). Below is his set-up rebuilt with the colours of his own painting *Homage to the Square: Apparition* (1959): **one grey patch**, on a yellow ground and on a teal ground.

<SameOrDifferent title="One grey, two grounds (colours taken from Apparition)" patch={[155,152,141]} grounds={[{"name":"yellow","rgb":[217,171,57]},{"name":"teal","rgb":[31,120,124]}]} patchName="grey" />

<GuessReveal question="Look at the two grey squares without touching anything. Are they the same grey? If not, how does the left one differ from the right one?" label="Reveal, then use the slider">
**They are the same pixels**: both are `155, 152, 141`. Now drag the bridge slider: when the two patches are joined, the difference you saw is gone.

What you saw is the surround talking. The grey on yellow tends to look cooler and bluer, the grey on teal warmer and pinker. Albers' name for it was *interaction*: the colour you see is a **product of the patch and its neighbours**, not a property of the patch.

**Take it to a packshot:** a "neutral" label or cream jar looks right on a grey Photoshop canvas and wrong in the final scene. Judge it **inside the real surround**, and when in doubt, put a small neutral patch next to it (or look at it through a hole in a grey card) so the surround stops tinting it.
</GuessReveal>

---

## 2. Albers did this in paint [#2-albers-did-this-in-paint]

The painting below is the real thing. Its middle band is **one grey**, wrapped around the yellow square and inside the teal one.

<DocFigure aspect="natural" src="/images/visual/refs/albers-apparition-1959.jpg" alt="Josef Albers Homage to the Square Apparition 1959: a yellow square inside a grey band, inside teal, inside green" caption="Josef Albers, Homage to the Square: Apparition (1959)" credit="Josef Albers (1959) · Solomon R. Guggenheim Museum, New York" />

<GuessReveal question="Is the grey band one grey all the way around, or is it a different grey where it touches the yellow and where it touches the teal?" label="Reveal the measurements" show={{"src":"/images/visual/refs/albers-apparition-1959.jpg","alt":"Josef Albers, Homage to the Square: Apparition (1959), Solomon R. Guggenheim Museum","w":1276,"h":1280,"maxWidth":340,"marks":[{"x":0.51,"y":0.425,"w":0.3,"h":0.035,"label":"Grey touching the yellow"},{"x":0.222,"y":0.66,"w":0.035,"h":0.25,"label":"Grey touching the teal"}]}}>
I sampled the band at seven places (17×17 pixel medians), some touching the yellow, some touching the teal, on all four sides:

- Red between **154 and 158**
- Green between **151 and 157**
- Blue between **139 and 148**

That is **one paint**, within the noise of the canvas texture and the photograph. If it looks different next to the yellow than next to the teal, **that difference is made in your eye, not on the canvas**. This is why the painting has lasted as a teaching tool: the colours are physically still, and your perception is what moves.
</GuessReveal>

---

## 3. When colour is the only difference [#3-when-colour-is-the-only-difference]

The surround changes how you *see* a colour. A second trap works the other way: two colours that look completely different can carry **the same amount of light**. Then the only thing separating them is hue.

<LumaPair a={[210,70,55]} b={[70,108,85]} aName="Red" bName="Green" />

<GuessReveal question="Press the button to switch to light only. Do the red and the green still separate? Then think of a viewer who cannot tell red from green." label="Reveal">
The red has luma **99** and the green **98**: the same light, so in grey they are **the same grey**. Anyone who loses the red/green hue difference (a colour-vision deficiency; commonly cited at roughly 1 in 12 men, a figure not measured here) is left with only the light, and the pair stops separating.

This is the same lesson as in [the luminance page](/visual/04-tonal-physics-and-color/luminance-in-real-life-and-display-standards): colour and light are separate jobs. **If a hero element is separated from its background by hue alone, it is fragile.** Give it a difference in light too.

**Take it to a packshot:** a burgundy cap on sage-green botanicals can look strong in colour and weak in grey. Check your hero's edge in the light-only view; if it nearly disappears, add a light difference, or a texture difference (matte against glossy).
</GuessReveal>

---

## 4. Size changes how loud a colour is [#4-size-changes-how-loud-a-colour-is]

Johannes Itten called the third lever **contrast of extension**: a small patch of a very bright colour can balance a large area of a darker one. In *The Art of Color* he set out area ratios for complementary pairs. I have not checked those figures against the book for this page, so I do not repeat a table. Use the idea, and set the real proportion **by eye**: squint at the layout, and shrink or grow the accent until neither side dominates.

---

## 5. One habit [#5-one-habit]

Before you sign off a colour: look at it **in its real surround**, then look at it **in light only**. The first catches the Albers shift, the second catches colour-only separation.

---

## Test yourself [#test-yourself]

<PageQuiz id="color-interaction-quiz" title="Do not trust your eyes" intro="Two checks on colour that moves with its neighbours. Guess first, then read why." />