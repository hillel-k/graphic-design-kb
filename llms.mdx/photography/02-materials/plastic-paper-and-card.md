# Glossy Plastic, Labels and Boxes (/photography/02-materials/plastic-paper-and-card)

## What the viewer should read [#what-the-viewer-should-read]

The design and type first, the finish second.

## The problem [#the-problem]

<DocFigure src="/images/photography/lsm-fig5-20.jpg" alt="A lacquered wooden box whose top is washed pale pink by reflection" caption="Figure 5.20, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. The top mirrors a light and the colour is gone." credit="© the authors/publisher · private study" aspect="natural" />

## The principle [#the-principle]

A glossy non-metal gives **both** diffuse (colour, print) and direct (gloss). The direct one can cover the diffuse one. Each visible face has its own family of angles (ch. 5).

<BoxFamilies />

<GuessReveal question="The top of this box should be deep red. Name one change that does not involve dimming the light." show={{"src":"/images/photography/pair-lsm-fig5-20-22.jpg","alt":"Figures 5.20 and 5.22 side by side: the lacquered box with a washed-out top and with a deep red top","w":1088,"h":426,"maxWidth":560,"marks":[{"x":0.246,"y":0.39,"w":0.384,"h":0.6,"label":"Left: the top mirrors the light and turns pale pink"},{"x":0.754,"y":0.39,"w":0.384,"h":0.6,"label":"Right: soft box moved forward, the red is back"}]}}>
Get the light out of the top face's family (ch. 5, fig. 5.21): move the soft box toward the camera, lower the camera, or use a darker background. In the book the soft box moved forward: the top goes from box 1 to box 2.

*Figures 5.20 (left) and 5.22 (right), Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

## Fixes, in the book's order (ch. 5) [#fixes-in-the-books-order-ch-5]

1. Darker background and floor: they are often the thing being reflected.
2. **Top face:** move the overhead light toward the camera, or change camera height.
3. **Side faces:** black card on the table, close to the box (fig. 5.23).
4. Tip the box slightly, hiding a support.
5. Longer lens, camera further away.
6. Last: polarizer, then dulling spray.

## When you want to show the gloss [#when-you-want-to-show-the-gloss]

Light it so **part** of the face reflects and part does not. The reflecting part says "glossy", the clean part shows true colour (ch. 4, figs. 4.20 and 4.21). The reflection of a second object standing on the surface also proves gloss (fig. 4.22).

## Labels [#labels]

A paper label on a bottle picks up the highlight you made for the glass. Raise that light, or flag only the angles that hit the label. A flag that is too big shows in the glass (ch. 7, figs. 7.24 and 7.25).

## Flat art and even light [#flat-art-and-even-light]

For a flat carton face with no glare, keep lights outside the family and far enough that both edges get similar light. Very low angles avoid glare but light unevenly; a second light and more distance help (ch. 4, figs. 4.7 to 4.9).

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- The Light Linker LOP lets you give the glass a highlight that skips the label, if the label is a separate prim.
- Lowering one light's Specular Multiplier removes its glare while keeping its diffuse light. It is not physical, but it is quick.
- Karma has a Blocker light filter that uses simple geometry to cut a light's effect in one region.

## Usual failure [#usual-failure]

Type that reads in the viewport and dies under a highlight in the final frame.

## How to check [#how-to-check]

Every word of the brand name legible at thumbnail size.

## Exercise [#exercise]

Render your box with a clean front face. Then make a second version where exactly one corner carries a gloss reflection that crosses no type.