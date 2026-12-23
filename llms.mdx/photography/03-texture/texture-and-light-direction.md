# Texture and Light Direction (/photography/03-texture/texture-and-light-direction)

## The problem [#the-problem]

A light on the camera flattens every grain: the sides and tops of each bump come out the same (ch. 4, fig. 4.14).

## The principle [#the-principle]

Texture is seen as a lit side and a shadow side on each bump. On a light or mid-toned matte surface, a **small light at a very low angle** gives both (ch. 4, figs. 4.15 and 4.16). Move it further away if one end gets much brighter than the other.

<TextureRake />

<GuessReveal question="A small raking light works well on a pale matte surface. Now use it on a black leather notebook. What happens to the grain?" show={{"src":"/images/photography/lsm-fig4-17.jpg","alt":"Figure 4.17: a black leather notebook under a raking light","w":536,"h":529,"maxWidth":340,"marks":[{"x":0.385,"y":0.66,"w":0.23,"h":0.24,"label":"The embossed pattern has almost disappeared into black"}]}}>
The grain disappears. The shadows are still there, but black leather gives almost no diffuse light for the lit side of each bump, so there is nothing to contrast with (ch. 4). Look at box 1.

*Figure 4.17, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

<GuessReveal question="So how do you show the grain of black leather without raising exposure?" show={{"src":"/images/photography/lsm-fig4-19.jpg","alt":"Figure 4.19: the same notebook with its grain and stamped pattern visible","w":698,"h":700,"maxWidth":340,"marks":[{"x":0.35,"y":0.65,"w":0.2,"h":0.3,"label":"Grain and stamped pattern now read"}]}}>
Use its **direct** reflection. Put a large source up where the family of angles is, big enough to cover the whole cover (ch. 4, fig. 4.18). The opposite of the pale matte case: large and high instead of small and low. Compare box 1 with figure 4.17.

*Figure 4.19, Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

## Which one [#which-one]

| Surface | Light |
| --- | --- |
| Light or mid-toned matte: paper, sponge, pale stone | Small, low, raking |
| Black or very dark with some sheen: leather, black plastic | Large, inside the family of angles |
| Both colour and gloss: lacquered wood | Part of the face reflecting, part not (fig. 4.20) |

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- Raking light on a bump or normal map can look wrong, because those change shading without casting real shadows. Use displacement when the relief has to hold up under a low light.
- Shrink the area light for crisper grain. With Normalize Power on, the set keeps the same total light while you resize.
- For black surfaces, roughness decides how broad the reflection is. Set roughness and light size together.

## Usual failure [#usual-failure]

One lighting set-up for the whole product, so either the pale label or the black cap loses its texture. Link lights separately, or find an angle that serves both.

## How to check [#how-to-check]

Zoom to final output size. Can you say "soft", "grainy" or "polished" without being told?

## Exercise [#exercise]

Take an embossed part of your packaging. Render it with a raking light and with a large overhead one. Note its tone and finish, and check which row of the table it fell into.