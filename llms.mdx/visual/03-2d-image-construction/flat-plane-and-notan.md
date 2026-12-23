# 3 · Values: dark, mid and light before lighting (/visual/03-2d-image-construction/flat-plane-and-notan)

The viewer sees a flat pattern of light and dark. **Decide that pattern first**, then make the lights produce it.

## Assign three values [#assign-three-values]

| Part | Ask | Then |
| :--- | :--- | :--- |
| **Hero** | Is it the light mass or the dark mass? | Give the ground the opposite. |
| **Props** | Do they support, or compete? | Keep them between hero and ground, nearer the ground. |
| **Accent** | What is the one brightest or darkest spot? | Put it where the eye should go (label, cap, edge). |

<PlateRow title="Three value plans, in grey" cols={3} items={[{"src":"/images/visual/ch03/real/value-light.jpg","label":"Light on dark","sub":"Flower and glass are the light mass. Serge Lutens"},{"src":"/images/visual/ch03/real/value-dark.jpg","label":"Dark on light","sub":"One black mass. NARS"},{"src":"/images/visual/ch03/real/value-close.jpg","label":"Close values","sub":"Dark on dark, only edges and gold. Shiseido"}]} />

*Turned grey by us. © Serge Lutens ([press release](https://prtimes.com/main/html/rd/p/000003205.000005794.html)); © NARS ([press release](https://prtimes.com/main/html/rd/p/000000508.000022808.html)); © Shiseido ([press release](https://prtimes.com/main/html/rd/p/000003172.000005794.html)). Private study.*

**In Houdini (Karma), my addition, check in your version:** give every object a **flat, unlit grey** (an emissive or constant material) and render. That picture is your value plan. Then swap in real materials and move lights until the render's greys match the plan. Negative fill and black cards pull a surface down; a light card pushes it up. How light and materials do that: [Product Photography](/photography).

Arthur Wesley Dow called this dark-and-light design **Notan**, and put it before colour: *“Good color is dependent upon good notan”* (*Composition*, 1899).

## Test it small [#test-it-small]

Here are two real campaign pictures, a bottle and a necklace. First in colour:

<PlateRow title="Before the test" cols={2} items={[{"src":"/images/visual/ex/givenchy-tokyo-mystery.jpg","label":"Givenchy, Tokyo Mystery","sub":"© Givenchy"},{"src":"/images/visual/ex/cartier-necklace.jpg","label":"Cartier high jewellery","sub":"© Cartier"}]} />

Press releases: [Givenchy](https://prtimes.com/main/html/rd/p/000000430.000002434.html), [Cartier](https://prtimes.com/main/html/rd/p/000000298.000016275.html).

Now forced into **only two tones** (black or white, split at the level that best separates dark from light in each picture) and shown at three sizes. **Guess first:** which one can you still name when it is tiny?

<ThreeSizes title="Two tones, three sizes" subtitle="The same picture at 360, 120 and 48 px wide. Real relative scale." rows={[{"name":"Givenchy","items":[{"src":"/images/visual/ex/givenchy-tokyo-mystery-bw360.png","w":360},{"src":"/images/visual/ex/givenchy-tokyo-mystery-bw120.png","w":120},{"src":"/images/visual/ex/givenchy-tokyo-mystery-bw48.png","w":48}]},{"name":"Cartier","items":[{"src":"/images/visual/ex/cartier-necklace-bw360.png","w":360},{"src":"/images/visual/ex/cartier-necklace-bw120.png","w":120},{"src":"/images/visual/ex/cartier-necklace-bw48.png","w":48}]}]} />

<GuessReveal question="Look at the Givenchy row from left to right. What is left of the bottle at 48 px?" label="Reveal" show={{"src":"/images/visual/ex/givenchy-tokyo-mystery-bw360.png","alt":"Givenchy bottle in two tones with cap and label marked","w":360,"h":392,"maxWidth":300,"marks":[{"x":0.5,"y":0.215,"w":0.21,"h":0.21,"label":"The cap"},{"x":0.5,"y":0.49,"w":0.22,"h":0.2,"label":"The label"}]}}>
The glass vanishes into the white ground at every size. What stays is **two black squares**, boxes 1 and 2. They are still there at 48 px. The bottle is no longer drawn, but its signature is.
</GuessReveal>

<GuessReveal question="Now the Cartier row. Which part of the necklace is lost?" label="Reveal" show={{"src":"/images/visual/ex/cartier-necklace-bw360.png","alt":"Cartier necklace in two tones with the pendant marked","w":360,"h":450,"maxWidth":300,"marks":[{"x":0.55,"y":0.73,"w":0.22,"h":0.28,"label":"The pendant, merging with the shadow"}]}}>
The ring still reads at 48 px. The pendant **merges with the shadow** on the right (box 1): the light fades across the gold ground, crosses the threshold and takes part of the jewel with it.

Two lessons. A few **big flat darks** (a cap, a label) survive any size. A **lighting gradient** behind the hero can swallow the part that sits in its dark half.

**Take it to a packshot:** run the two-tone test at the smallest size the picture will be shown. In a render, check where your background falloff crosses the value of the product.
</GuessReveal>

*How it was made:* luma (Rec. 709 weights on encoded values), the picture is resized first (so detail disappears naturally), then split at one threshold found automatically for each picture (Otsu's method: luma 142 to 143 for Givenchy, 153 for Cartier, on the full-size image). Light pixels stay at about 94% (Givenchy) and 56 to 58% (Cartier) across the three sizes.

## When the hero is half light, half dark [#when-the-hero-is-half-light-half-dark]

A picture can trade the two (**counterchange**): dark on light in one place, light on dark in another. Keep at least one side of the bottle soft or lost; an even bright rim all round looks like a sticker (our view).

Same picture with the blacks lifted: it is still light and high-key, and it goes limp.

<BeforeAfter title="What the dark mass is doing" subtitle="Switch and watch the bottom edge and the two tubes." a={{"src":"/images/library/nars/2026-11-20-nars-half-year-beauty-awards/aadc221abd.jxl","label":"Original","alt":"NARS mascaras on a white ground with a black base"}} b={{"src":"/images/quiz-fix/nars-lifted-blacks.jpg","label":"Our edit","alt":"NARS mascaras on a white ground with a black base, edited by us"}} w={750} h={1000} />

*© NARS. The second version is our teaching edit.*

More on trading dark and light: [Counterchange](/photography/01-principles/counterchange).

**Do it:** save your flat-grey render and its 48 px thumbnail side by side.

---

## Test yourself [#test-yourself]

<PageQuiz id="values-quiz" title="Fix the values" intro="Two pictures with an edge to judge." />

*Quiz pictures: © Calvin Klein ([source](https://prtimes.com/main/html/rd/p/000000092.000070412.html)); © Pola ([source](https://prtimes.com/main/html/rd/p/000000763.000036737.html)). Shown for private study.*