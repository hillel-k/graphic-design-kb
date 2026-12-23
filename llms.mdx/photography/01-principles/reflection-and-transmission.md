# Reflection and Transmission (/photography/01-principles/reflection-and-transmission)

## The problem [#the-problem]

Three objects of the same mid grey, one in paper, one in pewter, one in glazed ceramic, do not look alike (ch. 3). The grey is identical. What differs is how each sends light back.

## The principle [#the-principle]

A surface can do three things with light: **transmit** it, **absorb** it, or **reflect** it (ch. 2). Reflection is what you manage (ch. 3).

<ThreeReflections />

| Reflection | What it tells the viewer | Does light angle matter? | Does light distance change its brightness? |
| --- | --- | --- | --- |
| Diffuse | Colour and tone | No | Yes: closer is brighter (inverse square) |
| Direct | Gloss, metal, glass surface | Yes: mirror angle only | No: it only changes size in the reflection |
| Polarized direct | Glare on glass, plastic, lacquer | Yes | Behaves like direct, but dimmer |

Every real surface mixes all three. The mix is what makes it look like itself (ch. 3 and 4).

<DocFigure src="/images/photography/lsm-fig3-13.jpg" alt="Black mask and white feather on glossy black plastic, the plastic showing a bright grey sheet of reflection" caption="Figure 3.13, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. Glossy black plastic looks light grey: you are seeing glare. The white feather is almost all diffuse." credit="© the authors/publisher · private study" aspect="natural" />

<GuessReveal question="A polarizing filter goes over the lens. Which changes more: the feather, or the black plastic sheet they lie on?" show={{"src":"/images/photography/pair-lsm-fig3-13-14.jpg","alt":"Figures 3.13 and 3.14 side by side: feather and black mask on black plastic, without and with a polarizer","w":634,"h":377,"maxWidth":520,"marks":[{"x":0.385,"y":0.175,"w":0.169,"h":0.25,"label":"Left, no filter: the black plastic looks light grey"},{"x":0.899,"y":0.175,"w":0.172,"h":0.25,"label":"Right, polarizer: the same plastic is black"},{"x":0.654,"y":0.465,"w":0.27,"h":0.67,"label":"The feather is about as bright as before"}]}}>
The plastic. It goes from light grey (box 1) to black (box 2), because nearly all you saw on it was polarized reflection. The feather (box 3) stays about the same, because it is diffuse (ch. 3).

*Figures 3.13 (left) and 3.14 (right), Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

## How to use it [#how-to-use-it]

1. Point at each part of the product and name the reflection that should describe it. Paper label: diffuse. Lacquered cap: direct. Black glossy box: direct and polarized, since black gives little diffuse.
2. Only then place lights.
3. On a real set, a polarizer tells you what you have: if the reflection disappears it was polarized, if nothing changes it is plain direct, if it only dims it is mixed (ch. 3). Metal does not polarize light by itself (ch. 3 and 6).

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- Diffuse, direct and transmission map onto the shader: base colour, specular and transmission in a MaterialX Standard Surface. Set the material first, then light.
- To see one reflection at a time, render diffuse and specular as separate AOVs (light path expressions) and look at each.
- I found nothing in SideFX documentation about a polarizing filter in Karma, so plan as if you have none. To remove glare, move the light out of the family of angles, or lower that light's Specular Multiplier. The multiplier is a non-physical control.

## Usual failure [#usual-failure]

Raising the light power to fix a dull black surface. Black gives little diffuse reflection, so extra power mostly blows out your light parts. Give it a direct reflection instead (ch. 4).

## How to check [#how-to-check]

Move the camera a little. Diffuse tone stays put. Direct reflections slide or vanish.

## Exercise [#exercise]

Take one of your own products. List every material on it, and write one reflection next to each. Render once with only a small light, then once with only a large one, and see which parts changed: those are the direct reflections.