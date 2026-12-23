# 5 · Check: touching edges, words, fold, small size (/visual/03-2d-image-construction/check-the-frame)

## 1. Edges that almost touch [#1-edges-that-almost-touch]

A **tangent** is where two edges touch, or nearly touch, although the objects are far apart. They read as one shape. **Overlap clearly or separate clearly.**

Now find them in a real picture: Willem Claesz. Heda, [*Still Life with a Gilt Cup*](https://www.rijksmuseum.nl/en/collection/SK-A-4830) (1635, Rijksmuseum).

<TapSpots src="/images/visual/refs/heda-still-life.jpg" alt="Willem Claesz. Heda, Still Life with a Gilt Cup, 1635" w={1280} h={1002} maxMarks={5} radius={0.06} revealLabel="Reveal the tangents" answers={[{"x":872,"y":8,"label":"1","kind":"kiss","note":""},{"x":590,"y":480,"label":"2","kind":"kiss","note":""},{"x":783,"y":470,"label":"3","kind":"kiss","note":""},{"x":955,"y":500,"label":"a","kind":"good","note":""},{"x":685,"y":548,"label":"b","kind":"good","note":""},{"x":1135,"y":635,"label":"c","kind":"good","note":""}]}>
**Red spots (tangents):**

1. **The spear of the gilt cup touches the top edge of the picture.** The finial runs right up to the frame. This is the loudest one: an object grazing the frame edge pulls the eye out of the picture.
2. **The carafe and the salt cellar** almost touch: a sliver of wall about **16 px** wide in a picture 1,280 px across (1.3% of the width) separates them. They read as a single pair.
3. **The silver tazza's rim and the wine glass's foot** meet with no gap, edge against edge.

**Green spots (overlaps):** the tazza in front of the jug (**a**), the napkin in front of the base of the salt cellar (**b**), the lemon in front of the dark glass (**c**). Each is a T-junction, so the depth order is unmistakable.

*Honest note:* these spots were chosen by looking at a zoomed view, and the 16 px gap was measured along one row of pixels. Where exactly a "near touch" becomes a "tangent" is a judgement, not a number. Many neighbouring objects here overlap clearly, and there are few tangents for so crowded a table.

**Take it to a packshot:** check three places: where each object meets the frame edge, where two props' edges line up, and where a prop's edge meets the bottle's edge. Move the camera or the prop so they clearly overlap or clearly separate.
</TapSpots>

## 2. Edges that vanish [#2-edges-that-vanish]

A hero needs to separate from its ground on the sides that draw its shape.

<GuessReveal question="Green bottle: which edge nearly disappears?" show={{"src":"/images/library/helena-rubinstein/2026-08-04-p-c-skinmunity-exo-serum-aug-2026/befd6ea6ea.jxl","alt":"Helena Rubinstein green serum bottle before a green band","w":800,"h":513,"maxWidth":480,"marks":[{"x":0.5,"y":0.31,"w":0.19,"h":0.32,"label":"Clear: cap and shoulders on a pale ground"},{"x":0.5,"y":0.67,"w":0.2,"h":0.2,"label":"Nearly lost: lower sides in the dark green band"}]}}>
**Our reading.** Same bottle, two edges: the ground behind it decides.
</GuessReveal>

## 3. Words [#3-words]

Plan the quiet area **in the scene**, with light. If you need a box behind the words afterwards, it was not planned. Text can name what the picture shows (**anchorage**) or add what it cannot show (**relay**), two terms from Roland Barthes, *Rhetoric of the Image* (1964).

<GuessReveal question="Anessa banner: where was room made for the copy?" show={{"src":"/images/library/shiseido/2026-12-02-anessa-sunscreen-stick/a1d6ea57a6.jxl","alt":"Anessa banner with the copy area and the product marked","w":640,"h":360,"marks":[{"x":0.31,"y":0.25,"w":0.52,"h":0.42,"label":"Even blue sky, holding the copy"},{"x":0.645,"y":0.34,"w":0.31,"h":0.66,"label":"The product, pushed to the right"}]}}>
**Our reading.** A wide, plain sky carries several lines of text; the product stands to its right.
</GuessReveal>

Give each line **one job and its own weight**. Tom Ford says its name twice. Switch the big one off:

<BeforeAfter title="Same banner, one word removed" subtitle="Switch between the two. Only the large 'TOM FORD' changes." a={{"src":"/images/visual/ex/tomford-tobacco.jpg","label":"Original","alt":"Tom Ford Tobacco Chocolat banner with a large white TOM FORD left of the bottle"}} b={{"src":"/images/visual/ex/tomford-tobacco-nowordmark.jpg","label":"Without the big word","alt":"The same banner with the large TOM FORD removed"}} w={800} h={450} />

*© Tom Ford Beauty. [Press release](https://prtimes.com/main/html/rd/p/000000085.000081674.html). The second version is our teaching edit.*

<GuessReveal question="The label already says TOM FORD. What is the big one for: anchorage, relay, collision, or nothing?" show={{"src":"/images/visual/ex/tomford-tobacco.jpg","alt":"Tom Ford banner with the large name and the label marked","w":800,"h":450,"maxWidth":640,"marks":[{"x":0.326,"y":0.5,"w":0.47,"h":0.15,"label":"The large TOM FORD"},{"x":0.766,"y":0.505,"w":0.15,"h":0.2,"label":"The same name, small, on the label"}]}}>
**Mostly anchorage.** It says whose picture this is, at a glance. Without it (box 1) the frame is an amber bottle whose owner you learn only by reading the small label (box 2). It repeats the label's words, but not their job.
</GuessReveal>

**The type has its own hierarchy.** Measured on the 800 px wide file:

| Line | Capital height | Letters against what is behind them |
| :--- | :--- | :--- |
| Large **TOM FORD** (white on black) | about 54 px | **17 : 1** |
| Label **TOM FORD** (gold on black) | about 11 px | **5.1 : 1** |
| Label **TOBACCO CHOCOLAT** (gold on black) | about 11 px | **5.1 : 1** |

The big word is about five times taller and more than three times higher in contrast. There is no doubt which is read first. The label is for the person who has already stopped.

*Method: capital heights read from the rows the letter pixels occupy. Contrast uses the WCAG relative-luminance formula, (L1 + 0.05) / (L2 + 0.05), comparing the mean of the letter pixels with the mean of what is around them.*

To add depth, put a word **behind** the hero and keep enough of each letter to read. Never let a letter just touch the product.

## 4. Fold [#4-fold]

On a double page the middle curves into the binding. Keep product, faces and words **out of the middle**.

## 5. Small size, then one person [#5-small-size-then-one-person]

Shrink to a thumbnail: can you still say the product and the brand? Then show it to someone and ask what they saw first. If it is not your stop 1, go back to [step 4](/visual/03-2d-image-construction/gaze-choreography-and-saccades).

For the full list before rendering: [Pre-render checklist](/visual/checklists/pre-render-visual-audit).

<BeforeAfter title="AMBER HOUR on the rock" subtitle="Where the headline has no sky behind it, it loses contrast." a={{"src":"/images/library/burberry-beauty/2026-08-04-goddess-amber-vanilla-intense/3872bef5d5.jxl","label":"Original","alt":"Burberry Goddess Amber Vanilla bottle on rock against a sunset sky"}} b={{"src":"/images/quiz-fix/goddess-amber-rock.jpg","label":"Our edit","alt":"Burberry Goddess Amber Vanilla bottle with AMBER HOUR on the rock, edited by us"}} w={800} h={800} />

*© Burberry Beauty. Notice the headline sinks into the rock (our reading). The second version is our teaching edit.*

---

## Test yourself [#test-yourself]

<PageQuiz id="check-quiz" title="Find the fault, pick the fix" intro="Three pictures that have to work in layout." />

*Quiz pictures: © Sabrina Carpenter ([source](https://prtimes.com/main/html/rd/p/000000213.000015815.html)); © Burberry Beauty ([source](https://prtimes.com/main/html/rd/p/000000043.000156470.html)); © Helena Rubinstein ([source](https://prtimes.com/main/html/rd/p/000000050.000043300.html)). Shown for private study.*