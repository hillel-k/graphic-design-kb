# Metal (/photography/02-materials/metal)

## What the viewer should read [#what-the-viewer-should-read]

That it is polished metal, and its shape.

## The principle [#the-principle]

Polished metal gives almost only direct reflection. So a photograph of metal is a photograph of **what surrounds it** (ch. 6). Extra power from outside the family of angles does nothing to it.

<GuessReveal question="A polished spatula on white paper. You light it so the blade is a clean light grey. Will the white paper still look white?" show={{"src":"/images/photography/pair-lsm-fig6-7-9.jpg","alt":"Figures 6.7 and 6.9 side by side: the same spatula with a bright blade and with a black blade","w":981,"h":478,"maxWidth":560,"marks":[{"x":0.188,"y":0.715,"w":0.21,"h":0.43,"label":"Left: blade bright, source inside the family"},{"x":0.095,"y":0.21,"w":0.141,"h":0.26,"label":"Left: the same paper now renders dark grey"},{"x":0.695,"y":0.715,"w":0.213,"h":0.43,"label":"Right: blade black, source outside the family"}]}}>
No. It renders dark grey (box 2, next to the bright blade in box 1), because the metal is mirroring the source itself and is far brighter than the paper. Exposing for the metal pushes the paper down (ch. 6). To have both, light from inside the family for the metal and from other angles for the paper (fig. 6.12). On the right, the source is outside the family: the paper is lighter and the blade is black (box 3).

*Figures 6.7 (left) and 6.9 (right), Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

## Where the light goes [#where-the-light-goes]

| You want | Do |
| --- | --- |
| Bright metal | A source that at least fills the family. Use a bit more than the minimum. |
| Dark metal | Lights anywhere except the family. |
| Both (the usual choice) | A large source: part of it inside the family, the rest lighting everything else (figs. 6.13 to 6.15). |
| A dark line for shape | A black flag reflected in an edge or across the face. The book calls it "black magic". Further behind the diffuser gives a softer gradient. |

Longer lens, camera further away: the family shrinks and you get more freedom (figs. 6.18 A and B).

## Boxes and compacts [#boxes-and-compacts]

Each face has its own family. The front face of a box on a table mirrors **the table** (fig. 6.22). Ways out (ch. 6): a light-grey floor that acts as the source, a glass table with a card below, or glossy black acrylic that bounces light the camera cannot see (figs. 6.24 to 6.29).

## Round metal: caps, collars, spheres [#round-metal-caps-collars-spheres]

<RoundMetal />

A sphere mirrors nearly the whole room, camera included, and moving the camera back does not shrink its own reflection relative to the object (ch. 6). Options: hide it among other reflections, keep light off the camera, or build a white tent around the product. A tent still shows its hole and seams, which get retouched (figs. 6.31 to 6.33).

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- There is no camera to hide in a render, but everything else still reflects: the floor, the dome, every card. An empty world renders as black metal.
- Build the environment on purpose. A few large cards and one gradient usually read better than a busy HDRI, which you can check by rendering with and without it.
- A card with a soft gradient texture gives a gradient across a cap. A black card gives the dark line.
- A tent is just geometry around the product with a hole for the view, and no seams unless you want them.
- For brushed or satin metal, raise roughness. The book only covers polished metal and mentions dulling spray.

## Usual failure [#usual-failure]

A flat grey cap: everything around it has the same tone, so it mirrors one tone.

## How to check [#how-to-check]

On each metal part you should be able to name what each light and dark band is a picture of.

## Exercise [#exercise]

Take your product's cap. Render it bright, dark, then with one dark line down its side.

**Not covered by this source:** gold and other coloured metals, brushed and anodised finishes.