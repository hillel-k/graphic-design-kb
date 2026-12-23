# Liquid and Frosted Glass (/photography/02-materials/frosted-glass-and-liquid)

## What the viewer should read [#what-the-viewer-should-read]

The colour of the liquid, as the brand knows it.

## The problem [#the-problem]

<DocFigure src="/images/photography/lsm-fig7-21.jpg" alt="A glass of beer that looks dark brown and murky" caption="Figure 7.21, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. An amber beer against a mid-toned backdrop." credit="© the authors/publisher · private study" aspect="natural" />

## The principle [#the-principle]

A liquid takes on the tone behind it (ch. 7). And a round filled bottle is a **lens**: through it you can see past the edges of your backdrop into the room (figs. 7.19 and 7.20).

<GuessReveal question="The beer should look amber and bright. The backdrop must stay as it is. What do you do?" show={{"src":"/images/photography/lsm-fig7-23.jpg","alt":"Figure 7.23: the beer glowing orange against the same backdrop","w":401,"h":499,"maxWidth":300,"marks":[{"x":0.5,"y":0.63,"w":0.48,"h":0.48,"label":"The hidden card sits behind this area only, so the liquid glows and the backdrop does not change"}]}}>
Put a second white or silver card **directly behind** the glass, cut to its shape so it never shows, and light that card alone (ch. 7, figs. 7.22 and 7.23). The result is figure 7.23: compare box 1 with the murky beer above. For a warm liquid some use foil of a similar colour.

*Figure 7.23, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

<LiquidCard />

## Where the light goes [#where-the-light-goes]

1. Set the scene light and backdrop first.
2. Put a test light at the camera: the shadow of the bottle on a card gives the shape to cut (ch. 7).
3. Place the cut card behind the bottle and check it from the camera.
4. Light the card only.

If the liquid shows the edge of the backdrop as dark patches, move the camera closer and use a shorter lens so the backdrop covers what the liquid sees. The price is more perspective distortion (ch. 7).

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- Cut the card from a traced copy of the bottle silhouette, put it just behind the bottle, and hide it from camera rays only if it can still be seen through the liquid. Hiding it from the camera may or may not affect what is seen through glass, so test it.
- Light the card alone with the Light Linker LOP: link a light to the card and exclude the bottle. That replaces the hard work of keeping spill off.
- Or make the card itself a soft emitter and tune its colour.
- Model the liquid as its own mesh inside the glass. How you handle the glass to liquid boundary changes the result, and I have not verified the right Karma setup.

## Usual failure [#usual-failure]

Raising the key until the liquid glows. The label and cap burn out first.

## How to check [#how-to-check]

Compare the liquid colour with the brand swatch, sampled from the render, not from memory.

## Exercise [#exercise]

Render your bottle filled, with and without the hidden card, everything else identical.

## Frosted glass: not covered by this source [#frosted-glass-not-covered-by-this-source]

The book has no entry on lighting a frosted bottle. It only defines **diffuse transmission**: translucent material scatters light as it passes (ch. 2), and it uses frosted plastic as a lit base (ch. 7, fig. 7.8). Do not apply the clear-glass rules above without testing. A source for this is still needed.