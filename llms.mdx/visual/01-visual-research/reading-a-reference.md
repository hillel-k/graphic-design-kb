# Reading a Reference (/visual/01-visual-research/reading-a-reference)

A moodboard collects references by **look**: palette, props, lens flare. A **reading** collects them by **structure**: where the light and dark masses sit, where the sharp edges are spent, and which edges are hard, soft or lost. Props are vocabulary; structure is grammar.

This page gives you three checks you can run on any reference. Each one starts with a guess, on a real packshot. (For what luma, stops and Rec. 709 mean, see [Luminance in Real Life](/visual/04-tonal-physics-and-color/luminance-in-real-life-and-display-standards).)

---

## 1. Squint: what are the masses? [#1-squint-what-are-the-masses]

When you squint, detail blurs away and only large **masses** of light and dark remain. The painter Arthur Wesley Dow gave this pattern a name, **Notan** (Japanese for "dark, light"): in his words, *"the massing of tones of different values"*, and the harmony that comes from *"the combination of dark and light spaces—whether colored or not—"*. Squint first; judge the details after.

Squint two real packshots yourself. Switch between them and drag the slider:

<SquintSlider title="Squint it: Burberry and Valentino" items={[{"src":"/images/visual/ex/burberry-goddess.jpg","alt":"Burberry Goddess Amber Vanilla bottle against a sunset sky","label":"Burberry"},{"src":"/images/visual/ex/valentino-compact.jpg","alt":"White Valentino compact on white powder","label":"Valentino"}]} />

*Burberry Goddess, © Burberry. Valentino Beauty compact, © Valentino Beauty. Press releases: [Burberry](https://prtimes.com/main/html/rd/p/000000043.000156470.html), [Valentino](https://prtimes.com/main/html/rd/p/000000070.000087989.html).*

<GuessReveal question="Squint until only three masses remain: dark, middle and light. Is the Burberry bottle a dark shape or a light shape? And what happens to the Valentino compact, white on white?" label="Reveal the 3-band maps" show={{"src":"/images/visual/ex/pair-burberry-valentino.jpg","alt":"Burberry Goddess bottle and white Valentino compact side by side","w":1678,"h":600,"maxWidth":560,"marks":[{"x":0.179,"y":0.48,"w":0.164,"h":0.64,"label":"Burberry: one dark shape"},{"x":0.041,"y":0.315,"w":0.061,"h":0.27,"label":"against a light sky"},{"x":0.668,"y":0.85,"w":0.259,"h":0.14,"label":"Valentino: only this shadow leaves the light band"}]}}>
<PlateRow title="Squint maps: three bands, same rule for both" subtitle="Blur 2% of the width, then three bands at luma 85 and 170" cols={2} items={[{"src":"/images/visual/ex/burberry-goddess-notan3.png","label":"Burberry","sub":"dark 45% · mid 17% · light 38%"},{"src":"/images/visual/ex/valentino-compact-notan3.png","label":"Valentino","sub":"dark 0% · mid 5% · light 95%"}]} />

**Burberry.** The bottle is a **dark shape cut out of a light sky**. On the bottle (box 1) the median luma is about 70 of 255, against about 190 for the sky beside it (box 2). You can name the shape with your eyes half shut. The bottom of the bottle and the rock merge into one dark mass, so the bottle reads as standing *in* the ground.

**Valentino.** 95% of the picture falls in the light band and **nothing is dark**. The compact and the ground beside it are both around 225 to 240 of 255. At squint level the product **disappears**; only a thin mid-tone L, its shadow (box 3 marks its lower leg), is left. It is separated by **edges and texture**, not by mass. Neither is wrong, but they are different strategies.

**Take it to a packshot:** squint your own render before you polish it. If the hero is not the clearest mass, ask what carries it instead: a mass (Burberry) or edges and shadow (Valentino).
</GuessReveal>

*How the maps were made:* luma = 0.2126 R + 0.7152 G + 0.0722 B on the encoded values (the Rec. 709 weights); Gaussian blur with a radius of 2% of the image width (16 px for both); bands split at luma 85 and 170, which is simply thirds of the 0 to 255 range. Those thresholds are a convention chosen for this page, not a standard.

---

## 2. Where does the picture spend its sharp edges? [#2-where-does-the-picture-spend-its-sharp-edges]

An **edge map** shows where brightness changes fastest between neighbouring pixels. The common tool is the **Sobel filter**: it measures how steeply the luma changes next to each pixel, horizontally and vertically, and combines the two. Bright on the map = a strong edge. It is a viewing aid: it tells you where the picture is busy.

<PlateRow title="Two packshots, no maps yet" cols={2} items={[{"src":"/images/visual/ex/burberry-goddess.jpg","label":"Burberry Goddess"},{"src":"/images/visual/ex/valentino-compact.jpg","label":"Valentino compact"}]} />

<GuessReveal question="Take the 5% of pixels with the strongest edges in each image. What share of them lies inside a box around the product? Guess a percentage for each." label="Reveal the edge maps">
<PlateRow title="Sobel edge maps, product box in blue" subtitle="Brighter = stronger edge" cols={2} items={[{"src":"/images/visual/ex/burberry-goddess-edges.jpg","label":"Burberry","sub":"99% of the strongest edges in the box"},{"src":"/images/visual/ex/valentino-compact-edges.jpg","label":"Valentino","sub":"68% of the strongest edges in the box"}]} />

**Burberry:** **99%** of the strongest edges fall inside a box that covers **36%** of the frame. The sky is a smooth gradient, and the hills and rock are out of focus or low in contrast.

**Valentino:** **68%** fall inside a box that covers **26%** of the frame. The loose powder around the compact carries the rest: every crumb throws a small shadow.

**What it means.** Burberry wins twice: by mass (section 1) and by keeping all its sharp detail on the bottle. Valentino has no mass to lean on, so its studs and black wordmark do the work, and the powder competes a little. The question for your own render is: *did I mean the ground to be this busy?*

**Take it to a packshot:** run an edge map on your render. If something that is not the hero lights up, soften it, reduce its detail or move it out of focus, or accept it on purpose.
</GuessReveal>

*How the maps were made:* Sobel filter on the unblurred luma; the "top 5%" is the 95th percentile of the edge strength; the boxes were drawn by eye around each product. A different box changes the numbers a little.

---

## 3. Name the edge: hard, firm, soft, lost [#3-name-the-edge-hard-firm-soft-lost]

Not every contour should be equally sharp. Studios talk about four grades of edge (the French terms are common in studio talk):

- **Hard** (*bord franc*): a crisp, high-contrast boundary.
- **Firm** (*bord tenu*): a surface turning smoothly away from you, such as the wall of a glass or a curved shoulder.
- **Soft** (*bord doux*): a blurred transition, such as a cast shadow's falloff.
- **Lost** (*bord perdu*): the edge disappears because the object and its surround have the same value.

Here are four real crops, shuffled.

<PlateRow title="Four crops, four edge grades" subtitle="Which is hard, firm, soft, lost?" cols={4} items={[{"src":"/images/visual/ex/edge-A.jpg","label":"A"},{"src":"/images/visual/ex/edge-B.jpg","label":"B"},{"src":"/images/visual/ex/edge-C.jpg","label":"C"},{"src":"/images/visual/ex/edge-D.jpg","label":"D"}]} />

<GuessReveal question="Match A, B, C and D to hard, firm, soft and lost." label="Reveal the answers" show={{"src":"/images/visual/ex/pair-burberry-valentino.jpg","alt":"The Burberry and Valentino pictures with the four crop areas outlined","w":1678,"h":600,"maxWidth":560,"marks":[{"x":0.265,"y":0.76,"w":0.032,"h":0.14,"label":"A, lost: the lower right flank against the hill"},{"x":0.685,"y":0.52,"w":0.108,"h":0.111,"label":"B, hard: the black wordmark"},{"x":0.306,"y":0.606,"w":0.085,"h":0.138,"label":"C, soft: the far rock, out of focus"},{"x":0.057,"y":0.794,"w":0.1,"h":0.112,"label":"D, firm: the crest of the rock under the bottle"}]}}>
**A (box 1) is lost:** the lower right flank of the Burberry bottle runs into the dark hill behind it. You feel the bottle without seeing where it stops.

**B (box 2) is hard:** the Valentino wordmark, black on a pale plate.

**C (box 3) is soft:** the far rock behind the Burberry bottle, blurred by depth of field.

**D (box 4) is firm:** the crest of the rock under the bottle. The line is clear, but the stone rolls over it.

*(This is a reading, not a measurement: one crop can hold two kinds of edge. Look at the main contour.)*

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

## Try it on new pictures [#try-it-on-new-pictures]

<Shots n={[1384,2106]} />

<GuessReveal question="Do the four questions above on each of these, out loud, before opening." show={{"src":"/images/visual/ex/pair-hr-narciso.jpg","alt":"Helena Rubinstein night cream and Narciso Rodriguez All of Me side by side","w":1216,"h":600,"maxWidth":560,"marks":[{"x":0.247,"y":0.53,"w":0.217,"h":0.44,"label":"Helena Rubinstein: a bright rim draws the black jar"},{"x":0.247,"y":0.87,"w":0.128,"h":0.22,"label":"and gold light sits behind and below it"},{"x":0.837,"y":0.59,"w":0.035,"h":0.46,"label":"Narciso Rodriguez: a short, hard shadow"}]}}>
**Our reading.** Helena Rubinstein: a black ground, a black jar and a column of gold light. The jar's mass would be lost against black, so a bright rim (box 1) and the glow (box 2) draw it. It separates its hero by light. Narciso Rodriguez: a pale ground, a mid-pink bottle and saturated fruit and flowers around it. It separates its hero by colour and by a short hard shadow (box 3).

*© Helena Rubinstein ([press release](https://prtimes.com/main/html/rd/p/000000047.000043300.html)); © Narciso Rodriguez ([press release](https://prtimes.com/main/html/rd/p/000003271.000005794.html)). Private study.*
</GuessReveal>

---

## Test yourself [#test-yourself]

<PageQuiz id="reading-a-reference-quiz" title="Read the reference" intro="Three reading moves. Predict first, then check." />

*Quiz pictures: Burberry Goddess, © Burberry; Valentino Beauty compact, © Valentino Beauty (press releases linked above). Private study.*