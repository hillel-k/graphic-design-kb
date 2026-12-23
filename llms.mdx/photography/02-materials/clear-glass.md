# Clear Glass (/photography/02-materials/clear-glass)

## What the viewer should read [#what-the-viewer-should-read]

The shape of the bottle, then that it is glass.

## The problem [#the-problem]

Glass is transparent and its reflections are almost all direct. Aim lights at it and you get a few bright specks and no outline (ch. 7, fig. 7.1). With glass you light the **edges**, not the front.

## The principle [#the-principle]

The sides of a round bottle mirror whatever sits at the **limits** of its family of angles. Control those two places and you control the edge line (ch. 7, fig. 7.3).

<GlassFields />

<GuessReveal question="A white background is lit evenly. To get darker, stronger edges, should you make that background wider?" show={{"src":"/images/photography/pair-lsm-fig7-2-5.jpg","alt":"Figure 7.2, a carafe in bright field, next to figure 7.5, a bottle in dark field","w":942,"h":582,"maxWidth":520,"marks":[{"x":0.128,"y":0.675,"w":0.049,"h":0.35,"label":"Left, bright field: the wall reads as a dark line"},{"x":0.673,"y":0.59,"w":0.034,"h":0.38,"label":"Right, dark field: the wall reads as a light line"}]}}>
No. A background wider than the frame reaches the limits of the family and fills the edges with light, so the outline disappears. It should be just wide enough to fill the frame, seen from the camera (ch. 7). If it is bigger, mask it with black.

Compare the two walls: dark line on white (box 1), light line on black (box 2).

*Figures 7.2 (left) and 7.5 (right), Hunter, Biver & Fuqua, Light: Science and Magic, 5th ed. © the authors/publisher · private study.*
</GuessReveal>

## Where the light goes [#where-the-light-goes]

**Bright field** (dark edges, ch. 7, fig. 7.4):
1. Light-toned background, lit evenly.
2. Camera placed so the background exactly fills the frame.
3. Bottle between them. Further from the background gives cleaner edges.

**Dark field** (light edges, figs. 7.6 and 7.7):
1. A very large light behind: the book suggests 10 to 25 times the bottle's diameter.
2. A black card over its middle, just filling the frame.
3. Bottle between card and camera.

Do not mix them in one area. White tent plus white backdrop gives light edges on a light ground, and the bottle vanishes (ch. 7).

## Then the surface [#then-the-surface]

A highlight tells the viewer how the glass face feels. It must be **large**. Fill the family of angles for that patch of the bottle with a diffused source (figs. 7.9 and 7.10). Light only the centre of the diffuser for a soft glow, or all of it for a bigger shape, kept dimmer so it does not look like a studio rectangle. Black tape on the diffuser makes it read as a window (fig. 7.12).

## A real one [#a-real-one]

<DocFigure src="/images/visual/refs/guerlain_mon-guerlain_2017.jpg" alt="Mon Guerlain Eau de Parfum packshot, 2017" caption="Mon Guerlain Eau de Parfum packshot, 2017. Read the outline." credit="© Guerlain · from the KB reference set · private study" aspect="natural" />

<GuessReveal question="Bright field or dark field? Look at the side edges of the bottle." show={{"src":"/images/visual/refs/guerlain_mon-guerlain_2017.jpg","alt":"Mon Guerlain Eau de Parfum packshot, 2017, side walls outlined (c) Guerlain","w":1133,"h":1400,"maxWidth":320,"marks":[{"x":0.28,"y":0.68,"w":0.07,"h":0.26,"label":"Left side wall: slightly darker than the white ground"},{"x":0.725,"y":0.68,"w":0.07,"h":0.26,"label":"Right side wall: the same"}]}}>
Our reading, not a documented set-up: bright field. White ground, and both side walls (boxes 1 and 2) are drawn slightly darker than it. It may be retouched or composited.

*© Guerlain · from the KB reference set · private study.*
</GuessReveal>

## In Houdini (Karma) [#in-houdini-karma]

*My translation. The book is about physical photography and says nothing about 3D.*

- The scene behind the bottle is the lighting. Build the backdrop as an emissive plane (or a lit white plane) sized to the camera frame, and black cards for the edges, hidden from camera rays when they are in the way.
- Glass is a shader with transmission 1 and a real IOR. Give the bottle real wall thickness, or the edges will not behave like a bottle.
- Raise the refraction and reflection bounce limits until the thick base stops rendering black.
- Highlights: add a separate area light for the face, and set its Diffuse Multiplier low so it mostly draws the reflection. That is a non-physical tweak.

## Usual failure [#usual-failure]

Specks: several small lights pointed at the bottle.

## How to check [#how-to-check]

Fill the bottle silhouette with a flat tone in your head. Is the outline continuous on both sides, the shoulder and the base?

## Exercise [#exercise]

Render your own bottle (or a simple one) in bright field, then dark field, with nothing else in the scene. Only then add one large face highlight to the version you prefer.

Also in the book: flare is worst in dark field, so mask the frame on all four sides (fig. 7.17), and a glass or mirror table hides the horizon line (figs. 7.14 to 7.16).