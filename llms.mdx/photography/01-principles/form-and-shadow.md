# Form and Shadow (/photography/01-principles/form-and-shadow)

## The problem [#the-problem]

The product is sharp and well exposed, and looks like a flat sticker.

## The principle [#the-principle]

A picture is flat, so depth has to be faked with clues. Two that matter here are **perspective** and **tonal variation**: a lit side, a shaded side, and something in between (ch. 5).

- **Perspective** is set by camera distance, not by the lens. Closer exaggerates it (ch. 5).
- **Front light** shows the least depth, **backlight** puts the visible face in shadow, **side and top light** show the most (ch. 5).
- **Where the shadow falls** matters as much as that it exists. It also proves the product is standing on something.

<DocFigure src="/images/photography/lsm-fig5-17.jpg" alt="A silver rocket model lit evenly so it reads as a flat shape" caption="Figure 5.17, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. Even light on a cylinder: you cannot feel the roundness." credit="© the authors/publisher · private study" aspect="natural" />

<GuessReveal question="This is a cylinder, like a lipstick or a tube. What one change would make it round?" show={{"src":"/images/photography/lsm-fig5-18.jpg","alt":"Figure 5.18: a silver rocket lit from one side","w":478,"h":601,"maxWidth":300,"marks":[{"x":0.472,"y":0.435,"w":0.063,"h":0.43,"label":"Lit side: the large source"},{"x":0.541,"y":0.435,"w":0.068,"h":0.43,"label":"Shaded side: the black card"}]}}>
Unequal light. A large source on one side (box 1) and a black card on the other (box 2) (ch. 5). The book notes cylinders usually need a stronger difference than boxes do.

*Figure 5.18, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

## How to use it [#how-to-use-it]

<ShapeLightPlan />

1. Start with one large light **above and slightly behind** the product. The shadow falls under and in front, where it distracts least (ch. 5, figs. 5.9 to 5.12).
2. Front too dark? Add a white card under the camera (fig. 5.13). A card is often enough; a second light risks a second shadow.
3. Keep fill soft and dim. Too much fill near the camera removes the depth you built.
4. One side card white, or one black, so both sides do not match.
5. Silver card: it is a mirror, so it has its own family of angles, and it is only soft if the key is soft. White card: forgiving (ch. 5).
6. Coloured backdrops and floors tint a white or pale product through fill.

## What to show less [#what-to-show-less]

- Let the background **fall off** from light to dark behind the product: it adds depth and separates the subject (ch. 5, figs. 5.14 and 5.15).
- If the backdrop or a shadow competes, soften it or move it, do not just brighten the product.
- Package with type on several faces? Keep the three tones close, so nothing important is lost. A plain cube can take black shadow and white highlight (ch. 5).
- Block any light that reaches the lens from outside the frame: it lays a haze over the image (flare, ch. 5).

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- Cards are plain geometry. To keep one out of the picture but still in the reflections and the bounce, set its camera (primary ray) visibility off with a Render Geometry Settings LOP (a visibility mask of -primary).
- A black card matters in Karma too: a dome light lights the product from everywhere, and only geometry that blocks or darkens it gives you a shadow side.
- The Light Linker LOP can give the backdrop its own falloff without touching the product.

## Usual failure [#usual-failure]

Filling until everything is visible. Every tone becomes a middle tone and the volume goes.

## How to check [#how-to-check]

Squint, or blur the render. You should still tell top, side and front apart.

## Exercise [#exercise]

Light your product with one overhead-back area light only. Then add, one at a time and rendering after each: a white front card, a black side card, a background falloff. Keep the ones that changed what you read first.