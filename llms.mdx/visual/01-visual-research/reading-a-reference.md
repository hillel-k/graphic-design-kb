# Reading a Reference (/visual/01-visual-research/reading-a-reference)

A moodboard collects references by **look**: palette, props, lens flare. A **reading** collects them by **structure**: where the light and dark masses sit, where the sharp edges are spent, and which edges are hard, soft or lost. Props are vocabulary; structure is grammar.

This page gives you three checks you can run on any reference. Each one starts with a guess, on a real packshot. (For what luma, stops and Rec. 709 mean, see [Luminance in Real Life](/visual/04-tonal-physics-and-color/luminance-in-real-life-and-display-standards).)

---

## 1. Squint: what are the masses? [#1-squint-what-are-the-masses]

When you squint, detail blurs away and only large **masses** of light and dark remain. The painter Arthur Wesley Dow gave this pattern a name, **Notan** (Japanese for "dark, light"): in his words, *"the massing of tones of different values"*, and the harmony that comes from *"the combination of dark and light spaces—whether colored or not—"*. Squint first; judge the details after.

Squint two real packshots yourself. Switch between them and drag the slider:

<SquintSlider title="Squint it: Guerlain and Dior" items={[{"src":"/images/visual/cases/guerlain-lheure-bleue-with-love.jpg","alt":"Guerlain L'Heure Bleue With Love packshot","label":"Guerlain"},{"src":"/images/visual/cases/dior-addict-hero.jpg","alt":"Dior Addict packshot","label":"Dior"}]} />

<GuessReveal question="Squint until only three masses remain: dark, middle and light. Where will the biggest LIGHT mass sit: on the bottle, on the flowers, or on the snow at the bottom? And what happens to the Dior bottle, which is pale pink on a pale pink ground?" label="Reveal the 3-band maps">
<PlateRow title="Squint maps: three bands, same rule for both" subtitle="Blur 2% of the width, then three bands at luma 85 and 170" cols={2} items={[{"src":"/images/visual/reading/guerlain-notan3.png","label":"Guerlain","sub":"dark 38% · mid 49% · light 13%"},{"src":"/images/visual/reading/dior-notan3.png","label":"Dior","sub":"dark 0% · mid 26% · light 74%"}]} />

**Guerlain.** The light band covers only 13% of the picture, and **58% of it sits on the bottle** (inside a box drawn around the bottle from cap to base). The single largest light mass is the **upper glass body** (about 37% of the light band). The rest is the snow floor and a few frosted petals. The hero holds the lightest mass, over a dark sky and a dark base. That is a clear figure-ground structure, even though the picture is full of detail.

**Dior.** At the same setting, 74% of the picture falls in the light band and **nothing is dark**. The bottle's body (median luma 216 of 255) is almost the same lightness as the backdrop beside it (228). At squint level the bottle **nearly disappears**: its separation is carried by **edges and by colour**, not by a light or dark mass. Neither is wrong, but they are different strategies.

**Take it to a packshot:** squint your own render before you polish it. If the hero is not the clearest mass, ask what carries it instead: a mass (Guerlain) or an edge (Dior).
</GuessReveal>

*How the maps were made:* luma = 0.2126 R + 0.7152 G + 0.0722 B on the encoded values (the Rec. 709 weights); Gaussian blur with a radius of 2% of the image width (27 px for Guerlain, 16 px for Dior); bands split at luma 85 and 170, which is simply thirds of the 0 to 255 range. Those thresholds are a convention chosen for this page, not a standard. Percentages are shares of the frame's pixels.

---

## 2. Where does the picture spend its sharp edges? [#2-where-does-the-picture-spend-its-sharp-edges]

An **edge map** shows where brightness changes fastest between neighbouring pixels. The common tool is the **Sobel filter**: it measures how steeply the luma changes next to each pixel, horizontally and vertically, and combines the two. Bright on the map = a strong edge. It is a viewing aid: it tells you where the picture is busy.

<PlateRow title="Two packshots, no maps yet" cols={2} items={[{"src":"/images/visual/cases/guerlain-lheure-bleue-with-love.jpg","label":"Guerlain L'Heure Bleue"},{"src":"/images/visual/cases/dior-addict-hero.jpg","label":"Dior Addict"}]} />

<GuessReveal question="Take the 5% of pixels with the strongest edges in each image. What share of them lies inside a box around the product (cap to base)? Guess a percentage for each. Which picture keeps its sharpest edges closer to the hero?" label="Reveal the edge maps">
<PlateRow title="Sobel edge maps, product box in blue" subtitle="Brighter = stronger edge" cols={2} items={[{"src":"/images/visual/reading/guerlain-edges.jpg","label":"Guerlain","sub":"54% of the strongest edges in the box"},{"src":"/images/visual/reading/dior-edges.jpg","label":"Dior","sub":"99% of the strongest edges in the box"}]} />

**Guerlain:** **54%** of the top-5% edge pixels fall inside the bottle box, which covers **41%** of the frame. That is only **1.3×** what an even spread would give. The ribbon glitter, the frosted petals and the sparkles all carry strong edges too.

**Dior:** **99%** fall inside a box that covers **34%** of the frame: **2.9×** an even spread. The backdrop and the plinth are nearly edge-free.

**What it means.** Dior spends its edges almost entirely on the hero: a quiet, restrained picture. Guerlain is a busy picture whose hero wins by **mass** (the lightest area, section 1) rather than by being the only place with edges. Neither is better. The question for your own work is: *did I mean the background to be this busy?*

**Take it to a packshot:** run an edge map on your render. If something that is not the hero lights up, soften it, reduce its detail or move it out of focus, or accept it on purpose.
</GuessReveal>

*How the maps were made:* Sobel filter on the unblurred luma; the "top 5%" is the 95th percentile of the edge strength; the boxes were drawn by eye around each product (Guerlain 740 × 1275 px in a 1350 × 1688 frame, Dior 355 × 805 px in 819 × 1024). A different box changes the numbers a little, not the ranking. Dark-edge pixels near the box border can fall on either side.

---

## 3. Name the edge: hard, firm, soft, lost [#3-name-the-edge-hard-firm-soft-lost]

Not every contour should be equally sharp. Studios talk about four grades of edge (the French terms are common in studio talk):

- **Hard** (*bord franc*): a crisp, high-contrast boundary.
- **Firm** (*bord tenu*): a surface turning smoothly away from you, such as the wall of a glass or a curved shoulder.
- **Soft** (*bord doux*): a blurred transition, such as a cast shadow's falloff.
- **Lost** (*bord perdu*): the edge disappears because the object and its surround have the same value.

Here are four real crops, shuffled.

<PlateRow title="Four crops, four edge grades" subtitle="Which is hard, firm, soft, lost?" cols={4} items={[{"src":"/images/visual/reading/edge-A.jpg","label":"A"},{"src":"/images/visual/reading/edge-B.jpg","label":"B"},{"src":"/images/visual/reading/edge-C.jpg","label":"C"},{"src":"/images/visual/reading/edge-D.jpg","label":"D"}]} />

<GuessReveal question="Match A, B, C and D to hard, firm, soft and lost." label="Reveal the answers">
**A is lost:** the dark flank of the Guerlain bottle's base melts into the dark ribbon and shadow behind it. You can feel the bottle without seeing its outline.

**B is hard:** the Dior wordmark against the pink glass. A metal edge, a crisp contrast.

**C is soft:** the Dior drip's cast shadow on the stone plinth, fading out with no outline.

**D is firm:** the Guerlain glass scroll, where the wall of the bottle turns away from you. The edge is clear but never a cut-out.

*(This is a reading, not a measurement: a crop with a hard edge in one corner and a lost edge in another is common. Look at the main contour.)*

**Take it to a packshot:** if every contour in your render is hard (the "cut-out look"), decide which ones can be firm, soft or lost. Giving some edges away is how the others get their power.
</GuessReveal>

---

## 4. Armatures: guide lines (optional) [#4-armatures-guide-lines-optional]

An **armature** is a set of guide lines laid over a reference to find its skeleton: thirds, a diagonal, an L-shape formed by a tall vertical against a low horizontal. These are **compositional conventions**, useful for asking "where does the eye travel?", not evidence that a picture works. For eye paths, see [Gaze Choreography](/visual/03-2d-image-construction/gaze-choreography-and-saccades).

---

## 5. Your turn: reading a reference in four questions [#5-your-turn-reading-a-reference-in-four-questions]

1. **Squint:** what are the three masses, and which one is the hero's?
2. **Edge map:** where do the sharpest edges live? Is that where you want them?
3. **Edge grades:** which contours are hard, firm, soft, lost? Is any of the four missing?
4. **Say it in a sentence:** "This picture separates its hero by ___ (mass, edge, colour)." If you cannot fill the blank, the reference is not read yet.

---

## Test yourself [#test-yourself]

<PageQuiz id="reading-a-reference-quiz" title="Read the reference" intro="Six reading moves, on real packshots. Predict first, then check. Questions and answers reshuffle every time." />