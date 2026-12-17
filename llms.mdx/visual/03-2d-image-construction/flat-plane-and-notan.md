# The Flat Plane & Notan (/visual/03-2d-image-construction/flat-plane-and-notan)

Whether you build a scene in a photo studio or a path-tracer, the viewer never sees a 3D world. They see a **flat rectangle of light values**. Treating your frame as a **flat pattern first** is one of the cheapest habits in visual direction.

Start with a test. Here are two real packshots, forced into **only two tones** (black or white, split at the level that best separates dark from light in each picture) and shown at three sizes.

<ThreeSizes title="Two tones, three sizes" subtitle="The same picture at 360, 120 and 48 px wide. Real relative scale." rows={[{"name":"Guerlain L'Heure Bleue","items":[{"src":"/images/visual/reading/guerlain-bw360.png","w":360},{"src":"/images/visual/reading/guerlain-bw120.png","w":120},{"src":"/images/visual/reading/guerlain-bw48.png","w":48}]},{"name":"Dior Addict","items":[{"src":"/images/visual/reading/dior-bw360.png","w":360},{"src":"/images/visual/reading/dior-bw120.png","w":120},{"src":"/images/visual/reading/dior-bw48.png","w":48}]}]} />

<GuessReveal question="Look at each row from left to right. At which size can you no longer name the product in each picture? Which picture survives smaller, and why?" label="Reveal">
**Guerlain:** at 360 px you read a bottle, a label and the words *L'HEURE BLEUE*. At 120 px you still get a bottle shape, but the wording has gone. At 48 px nothing identifies it: a black-and-white speckle.

**Dior:** at 360 px the bottle appears as an **outline** (the dark edges and the wordmark), with the pale body vanishing into the white ground. At 120 px the shape is still there. At 48 px it is a thin vertical form on a bright field.

Two lessons. First, **a picture can survive in two tones because of its masses (Guerlain) or because of its edges (Dior)**, and the two fall apart in different ways: Guerlain loses its wording first, Dior keeps a clean outline longer. Second, size is a real test: if your product is not named at the size it will be seen (a thumbnail, a feed tile), what you added after the Notan cannot save it.

**Take it to a packshot:** make your two-tone test at the smallest size the picture will be shown, not the largest. Fix the masses first, then the details.
</GuessReveal>

*How it was made:* luma (Rec. 709 weights on encoded values), the picture is resized first (so detail disappears naturally), then split at one threshold found automatically for each picture (Otsu's method: luma 114 for Guerlain, 179 for Dior, on the full-size image). The percentages of light pixels barely change with size (Guerlain 44 to 45%, Dior 66 to 67%).

---

## 1. What Dow actually said [#1-what-dow-actually-said]

The American painter and teacher **Arthur Wesley Dow** adopted the Japanese word **Notan** for English-language art teaching in his book *Composition* (first edition 1899). From his text:

- **Line, Notan, Color** are three structural elements. Notan is *"the massing of tones of different values"*, and Notan-beauty is *"the harmony resulting from the combination of dark and light spaces—whether colored or not"*.
- **Notan comes before colour:** *"Good color is dependent upon good notan, and that in turn is dependent upon good spacing."*
- **Two values are the simplest Notan:** *"It is apparent that we cannot reduce Dark-and-Light to simpler terms than these two values."*
- **Three values soften it:** *"Clear black against clear white is a strong contrast; even the best of such work has some harshness… A tone of gray, midway between these two extremes, changes their relations and opens up a whole new field."*
- **"Value" is relative:** *"the value of a mass is its degree of light or dark in relation to its neighbors."*

In the text of *Composition* I find **no percentages** for how much dark, mid or light a design should hold. Keep that in mind when you read a rule that does.

---

## 2. Order of work for a 3D scene: clay, then Notan, then material [#2-order-of-work-for-a-3d-scene-clay-then-notan-then-material]

Build in this order, so the pattern is decided before the shaders:

1. **Geometry and camera**: a neutral grey, matte "clay" version of the scene.
2. **Light and Notan**: key light, negative fill (black flags) and no micro-textures. Squint and run the two-tone test.
3. **Materials and micro-light**: glass, metal, plinth texture, rim cards. Check that each one **supports** the pattern rather than breaking it.

For the check at each stage, the question is the same: *does the hero still read as a clear shape at the smallest size it will be seen?*

---

## 3. Positive and negative shapes [#3-positive-and-negative-shapes]

The **negative space** (the shapes of the background trapped between the object, its shadow and the frame edges) is part of the design. Look at the shapes **between** things, not only at the things:

- Avoid cramped wedges and identical twin rectangles on the left and right of the hero.
- Let the **cast shadow** or the plinth edge connect the hero to the frame so it does not float.
- Echo the hero's main geometry quietly in the background (a vertical light beam behind a tall flacon, a curve in the shadow answering a rounded shoulder).

*(For squint and edge checks on real packshots, see [Reading a Reference](/visual/01-visual-research/reading-a-reference).)*

---

## Test yourself [#test-yourself]

<PageQuiz id="flat-plane-and-notan-quiz" title="Read it flat, in two tones" intro="Six checks on the flat pattern of a picture. Guess first, then read why. Questions and answers reshuffle every time." />