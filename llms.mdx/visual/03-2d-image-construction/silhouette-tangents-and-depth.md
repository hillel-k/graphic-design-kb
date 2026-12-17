# Silhouette, Tangents & Depth (/visual/03-2d-image-construction/silhouette-tangents-and-depth)

Once the dark and light masses work ([Notan](/visual/03-2d-image-construction/flat-plane-and-notan)), two things can still flatten a picture: a hero that does not separate from its ground, and edges that **touch by accident**. Here both are read on a real masterwork: Willem Claesz. Heda's *Banquet Piece with Mince Pie* (1635).

---

## 1. Polarity and counterchange [#1-polarity-and-counterchange]

**Polarity** is whether a shape is **lighter than its ground** (light-on-dark) or **darker than its ground** (dark-on-light). **Counterchange** is when a picture trades the two: dark shapes sit on light grounds in one place and light shapes sit on dark grounds in another, so the eye keeps getting a clear edge to land on.

Heda's table does this. Pin **A** is on the right edge of the pewter jug. Pin **B** is on the right edge of the white napkin.

<GreyImage src="/images/visual/refs/heda-still-life.jpg" alt="Willem Claesz. Heda, Banquet Piece with Mince Pie, 1635" w={1280} h={1002} title="Heda: two edges, opposite polarity" subtitle="Press the grey button to read only the light." pins={[{"x":1186,"y":480,"label":"A"},{"x":1068,"y":820,"label":"B"}]} />

<GuessReveal question="At A, is the jug lighter or darker than the wall behind it? At B, is the napkin lighter or darker than the dark cloth beside it? Which edge has the bigger jump, and how many times brighter or darker is it?" label="Reveal the numbers">
**A, jug edge:** the jug is **darker** than the wall: relative luminance about **0.008 against 0.067**, the wall **9× brighter** (3.1 stops). Dark on light.

**B, napkin edge:** the napkin is **lighter** than the cloth: about **0.57 against 0.003**, **172×** (7.4 stops). Light on dark.

So the table's two big objects have **opposite polarity**, and the second jump is more than twice as large in stops. That alternation is one way the painter keeps a crowded table from reading as one grey lump. (Numbers: relative luminance, 1.0 = pure white, from the median of 9 × 9 pixels on each side of the edge; stops = log₂ of the ratio. For what a stop is, see [Luminance in Real Life](/visual/04-tonal-physics-and-color/luminance-in-real-life-and-display-standards).)

**Take it to a packshot:** if the bottle is dark on a light ground, let a prop or a shadow be light on a dark ground somewhere else, so the frame trades light and dark across its width.
</GuessReveal>

Three strategies, then:

- **Light on dark:** the hero is the lightest thing against a dark field (frosted glass, white ceramic on black).
- **Dark on light:** the hero is darker than its ground (a dark flacon on a pale sweep).
- **Counterchange:** the picture trades the two, as Heda's table does.

<Callout type="warn" title="Avoid even rim-lighting all the way round">
A bright rim all around a bottle's silhouette makes it look like a glowing sticker. Keep at least one side soft, or let it be **lost** (see edge grades in [Reading a Reference](/visual/01-visual-research/reading-a-reference)).
</Callout>

---

## 2. Tangents: edges that almost touch [#2-tangents-edges-that-almost-touch]

A **tangent** is where two edges touch, or nearly touch, in the picture even though the objects are far apart in space. The eye reads touching edges as one fused shape, and depth collapses. The cure is to **overlap clearly or separate clearly**. Where one object overlaps another, you get a **T-junction** (one contour stops against another): the eye reads it as "this is in front of that".

Find the tangents in Heda's painting. Tap each place where two edges **touch or nearly touch** (do not tap places where one object clearly overlaps another).

<TapSpots src="/images/visual/refs/heda-still-life.jpg" alt="Willem Claesz. Heda, Banquet Piece with Mince Pie, 1635" w={1280} h={1002} maxMarks={5} radius={0.06} revealLabel="Reveal the tangents" answers={[{"x":872,"y":8,"label":"1","kind":"kiss","note":""},{"x":590,"y":480,"label":"2","kind":"kiss","note":""},{"x":783,"y":470,"label":"3","kind":"kiss","note":""},{"x":955,"y":500,"label":"a","kind":"good","note":""},{"x":685,"y":548,"label":"b","kind":"good","note":""},{"x":1135,"y":635,"label":"c","kind":"good","note":""}]}>
**Red spots (tangents):**

1. **The spear of the gilt cup touches the top edge of the picture.** The finial runs right up to the frame. This is the loudest one: an object grazing the frame edge pulls the eye out of the picture.
2. **The carafe and the salt cellar** almost touch: a sliver of wall about **16 px** wide in a picture 1,280 px across (1.3% of the width) separates them. They read as a single pair.
3. **The silver tazza's rim and the wine glass's foot** meet with no gap, edge against edge.

**Green spots (overlaps):** the tazza in front of the jug (**a**), the napkin in front of the base of the salt cellar (**b**), the lemon in front of the dark glass (**c**). Each is a T-junction, so the depth order is unmistakable.

*Honest note:* these spots were chosen by looking at a zoomed view, and the 16 px gap was measured along one row of pixels. Where exactly a "near touch" becomes a "tangent" is a judgement, not a number. Many neighbouring objects here overlap clearly, and there are few tangents for so crowded a table.

**Take it to a packshot:** check three places: where each object meets the frame edge, where two props' edges line up, and where a prop's edge meets the bottle's edge. Move the camera or the prop so they clearly overlap or clearly separate.
</TapSpots>

The classic offenders, now that you have seen them:

- **Horizon through a feature:** a plinth edge or horizon line passing exactly across a cap, a neck or a label border.
- **Frame graze:** a cap, prop or shadow that just touches the crop edge.
- **Value merger:** a dark object in front of an equally dark background with no separation (see *lost* edges).
- **Corner pinning:** a diagonal shadow or stem pointing into the corner of the frame.
- **Equal-edge alignment:** a background slab ending at exactly the same vertical line as the hero's side.

---

## 3. Depth in layers [#3-depth-in-layers]

Depth in a still life is built by stacking planes and letting **contrast fall with distance** (this is **aerial perspective**: far things look lower in contrast and hazier). A useful split is four layers:

- **Foreground frame:** a dark, soft edge in the corners that holds the eye inside.
- **Hero plane:** sharpest, with the strongest contrast.
- **Midground:** supports the hero, with less contrast.
- **Backdrop:** calm, with the least detail.

Heda's table shows it: the napkin and the dark cloth hold the front, the tazza, glass and jug make up the hero plane, and the wall is the calm backdrop. How many stops each layer should span is a design choice for each picture, not a fixed number: measure the layers in a reference you like (use the numbers in [Luminance in Real Life](/visual/04-tonal-physics-and-color/luminance-in-real-life-and-display-standards)) and copy the **pattern** rather than invented gaps.

---

## Test yourself [#test-yourself]

<PageQuiz id="silhouette-tangents-and-depth-quiz" title="Separate, overlap, layer" intro="Six checks on silhouettes, tangents and depth layers, mostly read on Heda's 1635 still life. Guess first, then read why. Questions and answers reshuffle every time." />