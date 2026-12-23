# Light Size and Distance (/photography/01-principles/light-size-and-distance)

## The problem [#the-problem]

"Soft light" and "hard light" get used for brightness, mood and everything else. The book uses them only for how sharp the shadow edge is (ch. 2).

## The principle [#the-principle]

What counts is how big the source looks **from the subject** (ch. 2 and 5):

- Small source: hard shadow edges. Large source: soft ones.
- Closer is effectively larger. The sun is huge but so far away that it acts small.
- A grid or spot makes a source hard even if it is big (ch. 2).

<ShadowSizeLab />

<GuessReveal question="Same bottle, same position. One light is small, one is large. What changes on the glass itself, not in the shadow?" show={{"src":"/images/photography/pair-lsm-fig2-8-9.jpg","alt":"Figures 2.8 and 2.9 side by side: the same wine bottle under a small and a large source","w":1088,"h":675,"maxWidth":520,"marks":[{"x":0.219,"y":0.5,"w":0.044,"h":0.14,"label":"Left, small source: one thin, hard highlight"},{"x":0.672,"y":0.77,"w":0.084,"h":0.44,"label":"Right, large source: a broad, soft highlight"}]}}>
The highlight. On a shiny surface you see a picture of the source, so a small light gives a small hard spot (box 1) and a large light gives a large, broad highlight (box 2) (ch. 2, figs. 2.8 and 2.9).

*Figures 2.8 (left) and 2.9 (right), Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

## Distance does two different things [#distance-does-two-different-things]

| Move the light closer | Matte parts | Mirror-like parts |
| --- | --- | --- |
| Brightness | Brighter: half the distance gives four times the light (ch. 3) | Same brightness |
| Highlight | None to speak of | Covers more of the surface |
| Shadow edge | Softer | |

This gives you a real control: moving a large source closer or further changes how bright the **background** is relative to the **metal**, without changing the metal (ch. 6, figs. 6.16 and 6.17).

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- Use an area light and change its size and distance, and look at the render after each change.
- The Light LOP has **Normalize Power**, which divides the output by the light's area. With it on, you can resize to shape the highlight without changing how much light the set receives, and the reflected highlight gets dimmer as it gets bigger. With it off, a bigger light also puts out more, so you are changing two things at once.
- Turn it on while exploring size, so you only change one thing.
- A gobo or light filter changes the pattern of the source. Karma has Gobo and Barndoor light filters.

## Usual failure [#usual-failure]

A tiny light on a glossy product: hard shadows and pin-prick highlights that say nothing about the surface (ch. 7, fig. 7.1).

## How to check [#how-to-check]

Look at the edge of the contact shadow for hardness, and at the shape of the highlight for the size and shape of your source.

## Exercise [#exercise]

Render your product three times with one area light: a fifth of the product's height, the same height, and three times the height, at the same distance. Write one line on what the highlight says about the material in each.