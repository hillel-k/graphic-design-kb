# Tone on Tone: White on White, Black on Black (/photography/01-principles/tone-on-tone)

## The problem [#the-problem]

A white jar on white, or a black compact on black, loses its outline. Both live at the ends of the scale where tones get squeezed together (ch. 9).

## White on white [#white-on-white]

**Principle:** one of the two has to be a little darker. The brain reads the scene as white on white only if the **background** is the white one and the product is very light grey (ch. 9, figs. 9.11 and 9.12). The book's range is a background half a stop to one stop brighter than the product's edges. More than that and flare eats contrast.

<DocFigure src="/images/photography/lsm-fig9-14.jpg" alt="White bust on white: the top of the head has nearly vanished into the background" caption="Figure 9.14, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. Lit from above: the sides separate, the top melts away." credit="© the authors/publisher · private study" aspect="natural" />

<GuessReveal question="The top of the head is as bright as the background. You may not move the main light. What do you add?" show={{"src":"/images/photography/lsm-fig9-14.jpg","alt":"Figure 9.14: a white bust whose top nearly matches the white ground","w":304,"h":382,"maxWidth":300,"marks":[{"x":0.47,"y":0.12,"w":0.32,"h":0.1,"label":"Where the gobo must shade: the top of the head, nearly the same white as the ground"}]}}>
A small **gobo** (a black flag) between light and subject, shading only the top, box 1 (ch. 9, fig. 9.15). A black card to one side then adds a shaded side.
</GuessReveal>

<GoboPlan />

Other routes the book gives: light a translucent white table from underneath, which removes the ground shadow (figs. 9.17 to 9.20), or use a mirror as the table (fig. 9.21). Keep any white background only as big as needed.

<DocFigure src="/images/photography/counterchange/la-prairie-white.jpg" alt="Close view of a white and silver La Prairie bottle on a very pale ground" caption="A campaign version of white on white. The silver cap and its dark reflections give the edges the white body alone would lose (our reading)." credit="© La Prairie · creative direction Carla Pieretti · carlapieretti.com · private study" aspect="natural" />

## Black on black [#black-on-black]

**Principle:** black gives little diffuse reflection, so direct reflection shows clearly. Light it **as if it were metal**: find the family of angles and fill it (ch. 9). Keep the background truly dark, because a dark grey background no longer reads as black (figs. 9.22 and 9.23).

<DocFigure src="/images/photography/lsm-fig9-25.jpg" alt="A black torch on black velvet, outlined by thin highlights along its body" caption="Figure 9.25, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. Black velvet behind, so only the highlights describe the object." credit="© the authors/publisher · private study" aspect="natural" />

- Black velvet is darker than black paper.
- A glossy black surface lets you bounce hidden light up into the lower sides, but it may reflect the overhead light and turn grey (fig. 9.26).
- Or raise the product far from the backdrop so no light reaches it (fig. 9.27).

<DocFigure src="/images/photography/counterchange/guerlain-black.jpg" alt="Black Guerlain bottles and jars on black, outlined by gold highlights and a warm backlight" caption="Black on black. Long highlights on the sides and a warm light behind draw each shape (our reading)." credit="© Guerlain · creative direction Carla Pieretti · carlapieretti.com · private study" aspect="natural" />

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- You can give the backdrop its own values: a black backdrop can be truly black with no velvet, and the Light Linker can light it separately.
- To separate a white product, put a black card just out of frame and hide it from camera rays.
- The book's exposure advice (underexpose white on white by up to 2.5 stops, overexpose black) is about camera sensors. I would not carry it over: render to a high bit depth EXR and set tones in the view transform and grade. Check pixel values rather than trusting your eye.

## Usual failure [#usual-failure]

A grey, muddy "white" that was meant to be clean, or a black product that is only a silhouette.

## How to check [#how-to-check]

View the image tiny and in grayscale. Every outline that matters should still be there. In Houdini, sample the background and the edge of the product and compare the numbers.

## Exercise [#exercise]

Put your palest product on white. Render, then find the first edge that disappears and fix only that edge with one card or gobo.