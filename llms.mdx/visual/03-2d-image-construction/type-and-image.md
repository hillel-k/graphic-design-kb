# Type × Image: Anchorage, Relay, Collision (/visual/03-2d-image-construction/type-and-image)

Most of this knowledge base treats the image as complete and the type as something added afterwards: a quiet cradle for the label, a copy pocket for the headline. That is a good production habit, and a weak creative one. In the best work the **type and the image are one composition**, and each changes how the other is read.

<Callout type="info" title="Core Thesis">
Words decide what an image means. A single line of copy can turn the same photograph into a product shot, a promise, a confession or a joke. Choosing **what the type does to the image** is a direction decision, made before layout.
</Callout>

The method is category-neutral. Examples lean on **luxury cosmetics and fragrance**.

---

## 1. Three Modes [#1-three-modes]

<TypeImageModesDiagram />

### 1.1 Anchorage (*ancrage*) [#11-anchorage-ancrage]

In *Rhetoric of the Image* (1964), **Roland Barthes** observed that images are **polysemous**: they carry a floating set of possible meanings. Text **anchors** one of them, steering the viewer's reading and closing off the others. Barthes noted that anchorage is the most common function of text in press and advertising.

- A caption telling you which element to look at.
- A headline stating the idea the image illustrates.
- A product name that fixes the meaning of a mysterious object.

### 1.2 Relay (*relais*) [#12-relay-relais]

In relay, text and image are **complementary**: each supplies what the other lacks. Barthes found it most clearly in comics and film dialogue, where the words advance the story the image cannot.

- A shade name that tells you what the colour cannot.
- A short line that adds time or place to a still frame.
- A sequence of frames where each line continues the previous one.

### 1.3 Collision [#13-collision]

A third mode, not from Barthes but a **working term in this KB**: type and image **contradict or compete on purpose**, producing a tension that neither has alone.

- Type so large it is cropped by the frame, with the object in front.
- A line that contradicts the image's mood (irony, understatement).
- Type treated as a physical object in the scene.

---

## 2. Which Mode for Which Idea [#2-which-mode-for-which-idea]

| Idea | Mode | Reason |
| :--- | :--- | :--- |
| A calm, unambiguous product launch | **Anchorage** | Remove doubt about what is being sold |
| A story told across a series | **Relay** | Each frame adds a step |
| A bold, fashion-led or ironic position | **Collision** | Tension is the message |
| An image meant to stay open | **No text** | Eco's *open work*: let the viewer finish it |

<Callout type="warn" title="Type Is Not Neutral">
Every typeface carries codes of its own: a high-contrast serif reads *fashion and heritage*, a clean sans reads *modern and clinical*, a wide-tracked capital reads *luxury*. These are **conventions, not laws**. They are also category conventions, so using them without thought makes the work look like every competitor's. Audit them like any other code (see [Brand Codes & Identity Systems](/visual/02-semiotics-and-luxury/brand-codes-and-identity-systems)).
</Callout>

---

## 3. A Real Packshot, With and Without Its Words [#3-a-real-packshot-with-and-without-its-words]

The Guerlain *L'Heure Bleue, With Love* packshot carries three kinds of type: the maker's name (on the collar and the ribbon), the product name in gold, and a small frosted line, **WITH LOVE**. Switch between the original and a version with only that line removed.

<BeforeAfter title="Same packshot, one line removed" subtitle="Switch between the two. Only 'WITH LOVE' changes." a={{"src":"/images/visual/cases/guerlain-lheure-bleue-with-love.jpg","label":"Original","alt":"Guerlain L'Heure Bleue packshot with the frosted line WITH LOVE on the glass"}} b={{"src":"/images/visual/cases/guerlain-without-with-love.jpg","label":"Without WITH LOVE","alt":"The same packshot with the line WITH LOVE removed from the glass"}} w={1350} h={1688} />

*The second version is a teaching edit, not Guerlain's artwork: the area behind the letters was filled by blending smoothly between the glass just above and just below it. Nothing else was changed.*

<ChoiceQuiz title="What do those two words do?" subtitle="Decide, then reveal." questions={[{"q":"Is 'WITH LOVE' doing anchorage, relay, illustration or collision?","options":["Anchorage","Relay","Illustration (repeats the picture)","Collision"],"answer":0}]} />

**The type has its own hierarchy.** Measure the two gold and white lines against each other:

| Line | Capital height | Letters against what is behind them |
| :--- | :--- | :--- |
| **L'HEURE BLEUE** (gold, on deep blue) | about 90 to 100 px | **2.55 : 1** |
| **WITH LOVE** (frosted white, on pale blue glass) | about 42 px | **1.45 : 1** |

The product name is more than twice as tall and has the stronger contrast. The sentiment is deliberately the quiet line. Both ratios are far below the 4.5 : 1 that screen-text guidelines ask of body copy (3 : 1 for large text), which is expected for large pictorial lettering. Here the ratio is a way to **compare two lines with each other**, not a pass or fail.

*Method: capital heights read from the rows where the letter pixels sit in the original (full 1,350 px width). Contrast uses the WCAG relative-luminance formula, (L1 + 0.05) / (L2 + 0.05), on linear Rec. 709 luminance. For WITH LOVE, the letter pixels are the ones that changed when the line was filled in (mean luminance 0.856 against 0.574 behind them). For L'HEURE BLEUE, the letter pixels are the gold ones in a box around the two lines (mean 0.507) against the median of everything else in the box (0.169).*

**Take it to a packshot:** decide the job of each line (name, quiet sentiment, claim) and give each its own size and contrast. If two lines are equally loud, neither wins.

---

## 4. Placement Logic: Where the Type Goes [#4-placement-logic-where-the-type-goes]

The KB's tonal and compositional pages already contain the rules. Use them together:

| Question | Tool | Rule of thumb |
| :--- | :--- | :--- |
| Is there a quiet place for it? | [Value Keys](/visual/04-tonal-physics-and-color/value-keys-and-contrast-budgets), label cradle | Put type on a calm tonal zone, not across a high-detail edge |
| Is it legible? | [Perception & Irradiation](/visual/04-tonal-physics-and-color/perception-contrast-irradiation) | Light type on dark swells; compensate spacing. For text on screens, WCAG's 4.5 : 1 is a common starting point for body-size text. It is screen guidance, not a print rule: judge print type on a proof at reading distance |
| Does it fight the hero? | [Saliency QC](/visual/05-studio-execution-and-critic/automated-squint-and-saliency-qc) | The hero must still win the saliency test with type present |
| Does it sit on the armature? | [Armatures](/visual/01-visual-research/reading-a-reference#4-armatures-guide-lines-optional) | Align to a column, axis or baseline of the image |
| Does it tangent badly? | [Tangents](/visual/03-2d-image-construction/silhouette-tangents-and-depth) | Never let letters kiss the edge of the object |
| Does it balance the frame? | [Visual Forces & Weight](/visual/03-2d-image-construction/visual-forces-arnheim-dondis) | Type has weight: size, contrast and distance from the centre |
| Where does the eye read it? | [Gaze Choreography](/visual/03-2d-image-construction/gaze-choreography-and-saccades) | Place it at a natural stop, not an exit |

### Type in Depth [#type-in-depth]

Type can also be **placed in the depth stack**: behind the hero (the object overlaps the letters), at the same plane, or in front. Placing letters **behind** the object makes it feel dimensional, using the same occlusion cue as [Gestalt amodal closure](/visual/03-2d-image-construction/gestalt-closure-and-grouping). Use it deliberately and keep enough of each letter visible to read.

---

## 5. Luxury Cosmetics Considerations [#5-luxury-cosmetics-considerations]

| Topic | Note |
| :--- | :--- |
| **Product and shade names** | Naturally relay: they add a fact the image cannot (the colour name, the scent note) |
| **Claim lines** | Often regulated. Keep them legible and fixed in a quiet zone, away from creative type |
| **Brand wordmark** | Should keep a protected clear space; do not use it as an image element without approval |
| **Bilingual copy** | French and English lengths differ; design the layout to hold both |
| **Fine print** | Minimum legible size in print and on a phone screen; see [Typography for Print](/docs/01-foundations/typography-for-print) |
| **Serif and tracking conventions** | A category habit. Decide whether to follow it, push it or break it |

---

## 6. Common Failures [#6-common-failures]

| Failure | Symptom | Fix |
| :--- | :--- | :--- |
| **Type added last** | Fighting the composition | Plan the copy zone at the thumbnail stage |
| **Text repeats the image** | "A bottle" over a bottle | Make the text carry something new |
| **Text contradicts by accident** | Mood mismatch | Read image and text as a viewer would |
| **Type on a busy edge** | Poor legibility, nervous look | Move to a quiet tonal zone or add a controlled panel |
| **Decorative type as brand** | Typeface chosen from a trend | Tie type to codes and audit its distinctiveness |
| **Claims drowned out** | Fine print unreadable | Give claims a fixed, tested position |

---

## 7. Exercises [#7-exercises]

1. **Three captions.** Take one image and write three different lines: one anchoring, one relaying, one colliding. Describe how the meaning changes.
2. **Type-off.** Place the same line over the same image in five typefaces. Write the code each one adds.
3. **Mode marking.** Take ten ads and mark each type element: anchorage, relay or collision.
4. **Depth swap.** Put a headline behind, beside and in front of a hero object. Which version preserves the saliency hierarchy?

---

## Pre-Signoff Checklist [#pre-signoff-checklist]

<InteractiveChecklist storageKey="type-and-image-audit" groups={[{"heading":"Type × Image Audit","items":["The job of every text element is named: anchorage, relay, collision or deliberately absent.","The copy adds something the image does not already say.","Type sits on a calm tonal zone and is legible in the real medium (a print proof, a phone screen).","The hero still wins the saliency check with type present.","Type aligns with the armature and avoids tangents with the object's edges.","Type weight (size, contrast, position) is accounted for in the balance of the frame.","Claim lines and fine print are legible and in a fixed position.","The typeface and tracking choice is a decision against the category conventions, not a default."]}]} />

---

## Test yourself [#test-yourself]

<PageQuiz id="type-and-image-quiz" title="Words are part of the picture" intro="Six checks on what the type does to the image. Guess first, then read why. Questions and answers reshuffle every time." />

---

## Sources [#sources]

- Roland Barthes, *Rhetoric of the Image* (1964), for anchorage and relay
- Umberto Eco, *The Open Work* (1962; English 1989)
- Robert Bringhurst, *The Elements of Typographic Style*
- WCAG 2.x contrast guidance (screen text), used here only as a comparison formula