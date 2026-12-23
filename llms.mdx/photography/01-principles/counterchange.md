# Counterchange (/photography/01-principles/counterchange)

**The move.** Along one product, swap which side is lighter. Where the ground is dark, make the product light. Where the ground is light, make the product dark.

It is an old painting term. Photographers reach the same place with bright field and dark field (see Clear Glass); counterchange uses both in one frame, in different areas.

<DocFigure src="/images/photography/counterchange/hr-cream.jpg" alt="Helena Rubinstein black jar open, white cream pulled upward, black above and pale floor below (c) Helena Rubinstein" caption="Read it from top to bottom: white cream on black, then black jar on pale ribbon and floor. The eye gets two hard contrasts, one at the texture and one at the name." credit="© Helena Rubinstein · PR TIMES · private study" aspect="natural" />

## Read it on a real jar [#read-it-on-a-real-jar]

<GuessReveal question="This jar is black and half the frame is black. Where does it separate from the ground, and how?" show={{"src":"/images/photography/counterchange/hr-black-jar.jpg","alt":"Helena Rubinstein Re-Plasty black jar with a gold cap on a set that is black above and pale below (c) Helena Rubinstein","w":800,"h":450,"maxWidth":560,"marks":[{"x":0.5,"y":0.29,"w":0.2,"h":0.16,"label":"Top: a light metal cap against black"},{"x":0.385,"y":0.74,"w":0.08,"h":0.16,"label":"Bottom: the black body against the pale floor"}]}}>
Light on dark at the top (box 1), dark on light at the bottom (box 2). In between, where the black body meets the black wall, only thin reflections hold the edge.

*© Helena Rubinstein ([press release](https://prtimes.com/main/html/rd/p/000000052.000043300.html)) · private study. Our reading of the finished picture.*
</GuessReveal>

## The graphic version [#the-graphic-version]

<DocFigure src="/images/photography/counterchange/lutens-poivre-noir.jpg" alt="Serge Lutens Poivre Noir bottle lying across a diagonal split of white and black (c) Serge Lutens" caption="No gradient: the frame is cut in two on a diagonal and the bottle lies on the cut." credit="© Serge Lutens · PR TIMES · private study" aspect="natural" />

<GuessReveal question="The bottle is clear glass. What draws its outline on each side?" show={{"src":"/images/photography/counterchange/lutens-poivre-noir.jpg","alt":"The same Serge Lutens bottle with two edges boxed (c) Serge Lutens","w":1200,"h":1600,"maxWidth":340,"marks":[{"x":0.6,"y":0.47,"w":0.1,"h":0.1,"label":"White side: the black label does the work"},{"x":0.355,"y":0.6,"w":0.1,"h":0.1,"label":"Black side: a light line along the glass"}]}}>
On the white half the clear glass almost disappears, and the black label carries the shape (box 1). On the black half the glass edge reads as a light line (box 2).

*© Serge Lutens ([press release](https://prtimes.com/main/html/rd/p/000002281.000005794.html)) · private study.*
</GuessReveal>

## The same packshot, three grounds [#the-same-packshot-three-grounds]

<PlateRow title="Original, counterchange, merged" subtitle="Only the ground changes. The bottle is the same." cols={3} items={[{"src":"/images/visual/refs/guerlain_lheure-bleue-edp_2026.jpg","label":"Original","sub":"White ground"},{"src":"/images/quiz-fix/lheure-counterchange.jpg","label":"Counterchange","sub":"Dark navy ground: the clear edge draws the outline"},{"src":"/images/quiz-fix/lheure-merged.jpg","label":"Merged","sub":"Pale blue-grey ground matched to the glass: the edge dissolves"}]} />

*© Guerlain. Notice how the clear glass edge goes from nearly invisible on white, to a light line on navy, to lost on the pale ground (our reading). The second and third versions are our teaching edits.*

## Side to side, and on a ledge [#side-to-side-and-on-a-ledge]

<DocFigure src="/images/photography/counterchange/lv-split.jpg" alt="A Louis Vuitton watch standing on the line between a pale grey surface and a black one" caption="The split runs vertically. On the left the dark case sits against pale grey; on the right, thin highlights draw it against black." credit="© Louis Vuitton · creative direction Carla Pieretti · carlapieretti.com · private study" aspect="natural" />

<DocFigure src="/images/photography/counterchange/lv-ledge.jpg" alt="A Louis Vuitton watch with a white dial, black wall above and grey ledge below" caption="The pale dial and polished case read against the black wall; lower down, the darker bracelet sits on the lighter ledge." credit="© Louis Vuitton · creative direction Carla Pieretti · carlapieretti.com · private study" aspect="natural" />

## Three ways to get it [#three-ways-to-get-it]

| Move | What changes | Seen in |
|------|--------------|---------|
| Change the ground | A background that runs from dark to light behind the product | The black jar |
| Change the product | A light part and a dark part: cap, cream, label, liquid | Cream and jar, the Lutens label |
| Add something behind | A ribbon, slab or shadow that passes behind one end only | The ribbon under the cream jar |

Put the flip where you want the eye: next to the name, the cap or the texture (our advice, from the pictures on this page). The part that dissolves into the ground should be the part that matters least.

## In Houdini (Karma) [#in-houdini-karma]

*My translation into 3D.*

1. Frame the camera and lock it.
2. Behind the product, a backdrop plane with a vertical ramp in an emission or base colour. Slide the ramp until the change sits where you want it on the product.
3. For a pale floor under a black wall, use a floor with its own material and light it separately with the Light Linker.
4. A glossy product also reflects the backdrop. Check the reflections after moving the ramp; if they spoil the face, make the backdrop visible to camera only and light the product with its own cards.
5. Where both sides are dark, add a narrow card to draw a thin highlight along that edge.

## How to check [#how-to-check]

Turn the render grey and shrink it to thumbnail size. Walk the outline from top to bottom: at each height say "lighter than the ground" or "darker". One answer all the way down is plain contrast. A change from one to the other is counterchange. Then sample both sides of any edge you are unsure of.

## Exercise [#exercise]

One black bottle, one camera. Render it on a black ground, on a light ground, then on a ground that goes from black to light behind it. On the third, move the change up and down and watch which part of the bottle your eye goes to.

<PageQuiz id="counterchange-quiz" title="Is it counterchange?" intro="Judge the edges, not the mood." />

*Quiz picture: © Helena Rubinstein ([press release](https://prtimes.com/main/html/rd/p/000000051.000043300.html)). Term: see James Gurney on [counterchange](https://gurneyjourney.blogspot.com/2008/04/counterchange.html).*