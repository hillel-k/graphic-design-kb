# Family of Angles (/photography/01-principles/family-of-angles)

## The problem [#the-problem]

You put a light beside a glossy pack and either nothing happens or a white patch wipes out the artwork.

## The principle [#the-principle]

Light leaves a smooth surface at the same angle it arrived. So for one camera position, only some light positions put a mirror reflection into the lens. Taken over the whole surface, those positions are the **family of angles** (ch. 3, fig. 3.7).

- Light **inside** the family: you get a highlight.
- Light **outside** it: the surface still gets diffuse light, but no highlight.
- The family depends on the **camera and the surface**. Move either one and it moves.

<FamilyOfAnglesLab />

<GuessReveal question="You move the camera close to a flat painting and switch to a wide lens. Is it now easier or harder to light it without glare?">
Harder. The closer camera sees the surface over a wider spread of angles, so the family grows and there is less room outside it. Move the camera back and use a longer lens and the family shrinks (ch. 4, figs. 4.1 to 4.5). This is why a "45 degree" rule can fail: it depends on the camera distance and on how far the light is (fig. 4.7).
</GuessReveal>

<DocFigure src="/images/photography/lsm-fig4-3.jpg" alt="A painting with a bright washed-out hot spot on one side" caption="Figure 4.3, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. A light inside the family of angles: the hot spot hides the paint." credit="© the authors/publisher · private study" aspect="natural" />

## How to use it [#how-to-use-it]

1. Decide: do I **want** a highlight on this surface, or not?
2. Lock the camera. The family is meaningless before that.
3. To find it, the book puts a test light at the lens, aims it at the near edge of the surface and marks where the reflection lands, then does the same for the far edge. The marked area is the family (ch. 6, figs. 6.2 and 6.3).
4. Fill it with a light, or keep every light and bright object out of it.

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

The same test without moving anything on the real set:

1. Temporarily give the product a mirror material: metalness 1, specular roughness 0.
2. Put a large plane where the light might go, with a checker or numbered grid as emission.
3. Render from the shot camera. The squares you can read on the product are the ones inside the family. The rest of the plane can never make a highlight.
4. Size and place your area light to cover those squares, then delete the plane and restore the material.

Remember to include the floor and backdrop: they are lights too if they fall inside the family.

## Usual failure [#usual-failure]

Turning the intensity down to kill a hot spot. The highlight stays in the same place, only weaker, while everything else gets darker. Move the light, the camera or the surface.

## How to check [#how-to-check]

Trace the highlight back: from the camera, bounce off the surface at the mirror angle. Whatever that line hits is what you see in the product.

## Exercise [#exercise]

Pick the flattest glossy face of one of your products. Find two light positions of the same height and power: one that puts a highlight on that face and one that does not. Note how far apart they are, then repeat with the camera twice as close.