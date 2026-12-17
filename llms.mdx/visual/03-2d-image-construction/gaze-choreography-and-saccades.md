# Gaze Choreography: Where the Eye Lands First (/visual/03-2d-image-construction/gaze-choreography-and-saccades)

The eye does not sweep an image like a scanner. It **jumps** (a *saccade*) from one place to the next and **pauses** (a *fixation*) to read detail. **Gaze choreography** is designing where those jumps land.

You cannot design that by instinct alone. So this page lets you **guess**, then compares your guess with **computer models** of what pulls attention, and is honest about what they can and cannot tell you. It uses two generations of model:

- **The historical model** (Itti, Koch and Niebur, 1998): hand-built from rules about brightness, colour and edges. Nothing is learned. It is easy to understand, which is why it is the first one you meet here.
- **Trained models** (MSI-Net, UNISAL): neural networks that learned from recorded human eye movements. They are the current approach, and section 3 compares them.

---

## 1. Guess first: a painting [#1-guess-first-a-painting]

The overlay you will see after revealing comes from the **historical model**, my simplified version of the 1998 paper.

<GazeGuess title="Heda, Banquet Piece with Mince Pie (1635)" src="/images/visual/refs/heda-still-life.jpg" alt="Willem Claesz. Heda, Banquet Piece with Mince Pie, 1635" w={1280} h={1002} saliency="/images/visual/saliency/heda-saliency.png" model={[{"x":0.67,"y":0.21,"note":"the gilt cup. Warm orange on a grey-brown wall."},{"x":0.09,"y":0.64,"note":"the left edge of the white cloth against the dark table."},{"x":0.49,"y":0.71,"note":"the bread and plate area at the cloth fold."}]} />

## 2. Guess first: a packshot [#2-guess-first-a-packshot]

<GazeGuess title="Guerlain L'Heure Bleue" src="/images/visual/cases/guerlain-lheure-bleue-with-love.jpg" alt="Guerlain L'Heure Bleue packshot" w={1350} h={1688} saliency="/images/visual/saliency/guerlain-saliency.png" model={[{"x":0.52,"y":0.4,"note":"the gold collar under the stopper. Gold on blue."},{"x":0.5,"y":0.09,"note":"the upper-middle sky area between the ribbon and the orchid."},{"x":0.19,"y":0.59,"note":"the frosted left leaf."}]} />

<GuessReveal question="In both pictures the historical model's first choice was a warm gold object (the gilt cup, the gold collar) against a cool or neutral field. Is that where you tapped? What do you think pulls the eye there: its brightness, its colour, or its detail?" label="Reveal what drove the historical model">
At the cell the historical model picked first, the **colour** map supplied about **two thirds or more of the pull** (79% for the gilt cup, 65% for the gold collar, as the share of the three summed conspicuity maps); brightness and orientation (edge direction) supplied the rest. Warm gold against a cool field is, to this historical model, a **colour surprise**.

**What this teaches:** the first pull is often a *small colour accent*, not the biggest or brightest object. On the Guerlain that is useful: the historical model's first stop is the collar, right under the stopper, on the product. **Check your own picture the same way**: does the strongest pull land on the hero, or on something you did not mean to feature?

**What it does not teach:** the historical model's second and third picks are weaker (their scores are close to each other), and they depend on the details of my implementation. Do not read the order of M2 and M3 as a ranking of what people see.
</GuessReveal>

## 3. Do the trained, current models agree? [#3-do-the-trained-current-models-agree]

The model above is the **historical** one: simple and hand-built. Since then, researchers have trained neural networks directly on **recorded human eye movements**. Here are two published ones, run on the same pictures: **MSI-Net** (Kroner and colleagues) and **UNISAL** (a smaller model for images and video). Both are free to use. Switch between them and the original.

<SaliencyCompare />

<GuessReveal question="Look at all three overlays on the Guerlain, then the Dior. Do the trained models agree with each other? Do they agree with the historical model?" label="Reveal what the comparison shows">
**What I see:**

- **They agree on the product.** On the Guerlain and the Dior, both trained models put the pull on the **bottle**, not on the ribbon, the flowers or the backdrop. MSI-Net's strongest spot is the **stopper**, which is also where the historical model's first pick sat (the gold collar below it).
- **They differ on how focused the answer is.** MSI-Net marks a few tight spots. UNISAL gives a broad **glow over the whole bottle**. On Heda they disagree more: MSI-Net lights the silver tazza and the oyster plate, UNISAL gives a wide diagonal glow toward the white cloth.
- **How much they agree, measured:** I normalised each map to 0 to 1 at 720 px on the long side and took the pixel-by-pixel correlation. MSI-Net against UNISAL is **0.58** on the Guerlain, **0.55** on the Dior and **0.69** on Heda. That is moderate agreement, not the same answer.
- **Both lean to the middle.** The share of each model's top 10% of pixels that sits in the central half of the frame is **69% and 80%** (Guerlain), **53% and 68%** (Dior), **90% and 93%** (Heda). Real viewers do look toward the centre of pictures, and the models learned that. Part of "the bottle is salient" is simply "the bottle is in the middle".
- **Neither singles out the lettering** at this resolution. If the name matters, test it with people.

**What this teaches:** trained models are generally expected to predict human gaze better than a hand-built one (I did not verify that on these pictures), and two trained models still disagree. Use the part they **share** (the pull is on the bottle) and distrust the part they do not (exactly which spot).

**Method:** MSI-Net is the author's published model. UNISAL is a community fp16 conversion of the author's model, run on a 256 by 256 squashed copy of the picture. MSI-Net keeps the aspect ratio with padding. I did not compare either model against real eye-tracking on these pictures, and I have not checked their published benchmark scores.
</GuessReveal>

---

## 4. The historical model: what it is (and is not) [#4-the-historical-model-what-it-is-and-is-not]

This is a simplified version of the model published by **Laurent Itti, Christof Koch and Ernst Niebur** (*IEEE PAMI*, 1998). What the paper says it does:

- Breaks the image into **intensity** (brightness), **colour** (red/green and blue/yellow opponents) and **orientation** (edge direction) features, at several scales.
- Keeps, for each feature, only **where a spot differs from its surroundings** (a "centre-surround" difference). It reports 42 such feature maps in total: six for intensity, twelve for colour, twenty-four for orientation.
- Combines them into one **saliency map** and picks the most active spot, then **suppresses it** ("inhibition of return") so the next pick goes elsewhere.
- Is **purely bottom-up**: it has no goals, no faces, no text, no meaning. The paper says it has no top-down component.

What the paper tested: it reproduces classic "pop-out" results (a single odd item is found first; a conjunction of features takes longer as distractors increase) and compares with how much detail a region contains. The paper itself says its results "do not necessarily indicate similarity between human eye fixations and the model's attentional trajectories". **It is not a recording of people, and my simplified version is not the published one.**

My implementation: Gaussian pyramids, centre-surround differences on intensity and colour, Gabor filters at four orientations, the paper's normalisation, summed into one map; the picture's outer 4% margin is trimmed and the first three picks come from a simple pick-and-suppress loop with a suppression disc of one sixth of the shorter side, as in the paper. It does not reproduce the paper's neuron timings, which are simulated model values, not human data.

---

## 5. Use it as a checklist, not a verdict [#5-use-it-as-a-checklist-not-a-verdict]

When you review a layout, ask the models' shared question of your own picture:

1. **Where is the first pull?** Is it the hero or an accident?
2. **Does a bright or high-contrast spot sit at the frame edge?** Those are edge exit traps: the eye is drawn toward the border and out of the picture.
3. **Does a prop's colour compete with the hero's colour?** The model rewards a *small, unusual colour*, so a stray accent can outrank your hero.

Then check with **people**: a trained model like the two above is a reasonable first check, but it is still a prediction for an average free-viewing person, not a result for your audience. The classic reminder is that **what you are trying to do shapes where you look** (Alfred Yarbus, 1967, famously showed this on one painting with different questions). I have not reverified how reliably tasks can be read back from eye movements, so treat that as a reminder to test with real viewers, not as a result to quote.

---

## 6. Test yourself [#6-test-yourself]

<PageQuiz id="gaze-choreography-images" title="Read the famous images" intro="Nine studied works, from paintings to current Guerlain, Dior and Chanel packshots and a Meisel editorial. Each question shows one image and asks what the models and measurements say about it. Questions and answers reshuffle every time." />