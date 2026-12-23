# Luminance in Real Life, and How Rec. 709 and ITU Standards Show an Image (/visual/04-tonal-physics-and-color/luminance-in-real-life-and-display-standards)

Luminance is easy to define and hard to *feel*. So this page starts with things you can **do**, on **real packshots**, and only then explains the standards (Rec. 709, Rec. 2020, BT.2100) that decide how an image becomes light on a screen.

---

## 1. Luminance, Felt: Light × Reflectance [#1-luminance-felt-light--reflectance]

**Luminance** is the **amount of light** that leaves a surface toward your eye. A screen or a light meter counts it in **nits** (candela per square metre). It is *not* "how white the paint is". It is two things multiplied:

> **luminance = light falling on the surface × how much the surface reflects**

<GuessReveal question="A black coat standing in direct sun, a white shirt indoors in an office. Which one sends more light to your eye?" label="Reveal, and play with it">
The **black coat**, by about **7×**. Try it below: press "Office vs sunny window".
</GuessReveal>

<LightTimesReflectance />

**Try this:**

1. Press **"Office vs sunny window"**. The black card in sun sends about 7× more light than the white card in the office.
2. Press **"Both in the same sun"**. The white card is **30× brighter** than the black one (0.90 ÷ 0.03). Same cards, different light.
3. Switch **"Camera exposes for"** to the black card in the first scene. The white card goes almost black on screen. A camera or a renderer must **choose which light level becomes "normal"**; everything else follows.

<details>
<summary>Numbers and method</summary>

Numbers: 500 lux (office) and 100,000 lux (direct sun) are rounded typical values. A matte surface returns `light × reflectance ÷ π` nits: 500 × 0.90 ÷ π ≈ 143 nits for the white card, 100,000 × 0.03 ÷ π ≈ 955 nits for the black card, 955 ÷ 143 ≈ 6.7.

</details>

### See it in two famous works [#see-it-in-two-famous-works]

First, one word. A **stop** is a doubling of light: 1 stop brighter = 2× the light, 3 stops = 8×, 10 stops = 1,024×. Photographers and CG artists count in stops because eyes judge brightness by ratios, not by differences.

Second, two kinds of surface behave differently:

- **Matte** surfaces (cloth, paper, lemon peel, snow) scatter the light in every direction. Their brightness is a *property of the material plus the light*: this is the formula from above.
- **Shiny** surfaces (silver, pewter, water, gold) act like mirrors. What you see is a **reflection of the light source**, so one spot can be extremely bright and the next spot, turned away, almost black.

Each demo below asks you to **guess first**, then press **Reveal the measurements**. Guessing is the point: the gap between your guess and the numbers is what you are learning.

#### Half 1: same light, different materials (Heda, 1635) [#half-1-same-light-different-materials-heda-1635]

Willem Claesz. Heda painted one table under one window. Everything receives the same light, so differences between the *matte* items are reflectance. Painters had to reproduce all of this with pigment.

<WorkProbe work="heda" title="Heda, Still Life with a Gilt Cup (1635): one light, nine spots" subtitle="Guess, then reveal. Press 'Show in grey' to see the light only." />

**What the numbers teach:**

1. **Matte range.** The white satin and the black cloth are matte, under the same window, and sit about **8 stops apart**. That whole range comes from reflectance alone.
2. **Gold is not bright.** The gilt cup is *darker than the plain wall behind it*, yet it feels like the richest thing on the table. It reads as precious because of its saturated colour and its small, hard glints, not its brightness. Press "Show in grey": the glow goes and it becomes a mid-dark brown shape. Colour and glints, not luminance, sell gold.
3. **The same jug, two values.** The pewter jug is shiny: its lit edge mirrors the window, its other side mirrors the dark room. They sit about **6 stops apart** on one object. A shiny object does not have "a" brightness; it has a map of what it reflects.

**Take it to a packshot:** the satin is your **white label or cream ceramic**, the black cloth is your **backdrop**, the gilt cup is your **gold cap** (do not expect it to be bright; give it glints and saturation), and the pewter jug is your **chrome or glass shoulder** (design what it mirrors).

#### Half 2: same material, different light (Adams, 1942) [#half-2-same-material-different-light-adams-1942]

Ansel Adams photographed the Tetons under a breaking storm. Here materials repeat (cloud, rock, trees) and the **light** changes.

<WorkProbe work="adams" title="Adams, The Tetons and the Snake River (1942): the light does the work" subtitle="Guess, then reveal." />

**What the numbers teach:**

1. **Two clouds, one material.** The sunlit cloud and the storm cloud are both cloud, about **6 stops apart** (more than 50×), because the sun reaches only one of them. Light alone created that gap.
2. **The brightest spot is a mirror, not the snow.** The river (shiny) is brighter than the snow (matte) in this print. *Whatever points at the most light wins*, whether it is white or not.
3. **Shadows are where the print runs out.** The forest and the mountain flank, both in shadow, sit near the bottom of what this print holds, about 8 stops below the river. Adams controlled where each of these landed on paper: that is the Zone System.

**Take it to a packshot:** a packshot lighter is Adams in a studio. You decide which surfaces get the key light, and you decide where the shadows end up. Heda tells you what each material will do; Adams tells you that the light you give it is the bigger lever.

### What a screen does with all this [#what-a-screen-does-with-all-this]

A white card in direct sun sends about 28,600 nits (100,000 × 0.90 ÷ π). A standard SDR screen is mastered with white at **100 nits** (ITU BT.2035 and BT.1886), so the sun-lit paper is about **290× brighter** than the screen's white: roughly **8 stops** the screen cannot copy. Every photo, render and grade **compresses real light into a small box**. The two works above show what a skilled hand does inside that box: Heda's darkest and brightest spots are 8.4 stops apart, Adams's 8.2. That span is what a good SDR image uses.

---

## 2. Why Colour Hides Light [#2-why-colour-hides-light]

Colour and light are separate jobs. Colour tells you *what* something is (gold, pink, ultramarine). Light tells your eye *where the edges and forms are*. Colour is so loud that we mistake one for the other, so we have to **separate them on purpose**.

<RealImageRow title="The name lockup, in colour" cols={2} items={[{"src":"guerlain-name-colour.jpg","label":"In colour","sub":"Gold letters on blue glass"}]} />

<GuessReveal question="The name reads instantly in colour. Now imagine removing the colour and keeping only the light. Does the name still read? What do you lose?" label="Reveal the light-only view" show={{"src":"/images/visual/luminance/guerlain-name-luma.jpg","alt":"Guerlain name lockup, light only (c) Guerlain, shown for private study","w":560,"h":340,"maxWidth":420,"marks":[{"x":0.44,"y":0.44,"w":0.7,"h":0.76,"label":"The letters: still the lightest thing in the crop"},{"x":0.8,"y":0.3,"w":0.08,"h":0.3,"label":"The glass beside them: clearly darker"}]}}>
**It still reads.** The letters are *lighter* than the glass behind them: the brightest parts of the letter faces reach about 250 (out of 255), while the glass around them runs from about 40 at the bottom to about 150 behind HEURE. The lockup is built on **light contrast first**, with colour on top.

**What you lose is the meaning** (our reading). The gold turns into silver. Colour carried the word *luxury*; light only carried the word *legible*. A strong design needs both, and needs to know which one is doing which job.
</GuessReveal>

The magenta below marks edges that exist **in colour but not in light**. This is where colour is doing work that light does not:

<PackshotLumaStrip name="guerlain" title="Guerlain: the same image read as light" alt="Guerlain L'Heure Bleue packshot" />

Much of the magenta is on the **gold lettering** and around the **dark foot** of the bottle, with a line along the collar band. There, part of the edge is a colour difference, so it is the part that weakens in black and white.

<GuessReveal question="Pure green and pure blue, both at full strength. Which is lighter to the eye, and by how much?" label="Reveal the greys">
<SaturatedChips />

Rec. 709 weights the three channels by how strongly the eye responds: **green 0.7152, red 0.2126, blue 0.0722**. Pure green is about **10×** lighter than pure blue (0.7152 ÷ 0.0722 ≈ 9.9). A plain average of R, G, B says they are equal. That is why a saturated blue (like the Guerlain ultramarine band) is **darker than it feels**, and why "convert to grey" must use the weights, not an average.
</GuessReveal>

**Take it to a packshot:** before you sign off on any type lockup or product edge, look at it in **grey**. If an edge only exists in colour, it is fragile. If it survives in grey, colour can be changed later without breaking the picture.

---

## 3. Read the Light in a Real Packshot [#3-read-the-light-in-a-real-packshot]

Now measure. **Tap two spots** on a real packshot. The meter gives you the **code values** (0 to 255), the **lightness L\*** (0 to 100, how light the spot *looks*), the **Zone** (Ansel Adams's scale from 0 to X; Zone V is mid grey) and the **nits** a 100-nit SDR screen would emit.

<SpotMeter />

<GuessReveal question="On the Guerlain image: the snow at the bottom versus the dark sky at the top. How many times brighter is the snow? Guess, then probe the spots." label="Reveal my reading" show={{"src":"/images/visual/cases/guerlain-lheure-bleue-with-love.jpg","alt":"Guerlain L'Heure Bleue With Love key visual (c) Guerlain, shown for private study","w":1350,"h":1688,"maxWidth":340,"marks":[{"x":0.519,"y":0.975,"w":0.111,"h":0.041,"label":"Snow: about 71 nits"},{"x":0.37,"y":0.089,"w":0.111,"h":0.059,"label":"Sky: about 1.7 nits"}]}}>
**About 42×**, between 5 and 6 stops. Snow (700, 1650) reads **71 nits** (box 1); sky (500, 150) reads **1.7 nits** (box 2).
</GuessReveal>

<GuessReveal question="Same image: the lit gold collar versus the violet-blue band right under it. How many times brighter is the gold?" label="Reveal my reading" show={{"src":"/images/visual/cases/guerlain-lheure-bleue-with-love.jpg","alt":"Guerlain L'Heure Bleue With Love key visual (c) Guerlain, shown for private study","w":1350,"h":1688,"maxWidth":340,"marks":[{"x":0.452,"y":0.396,"w":0.081,"h":0.021,"label":"Lit gold face: about 82 nits"},{"x":0.496,"y":0.428,"w":0.081,"h":0.019,"label":"Blue band: about 2.9 nits"}]}}>
**About 28×.** The lit gold face (600, 672) reads **82 nits** (box 1); the band (670, 722) reads **2.9 nits** (box 2). They are neighbours on the object, almost five stops apart. That jump is what makes the collar look like jewellery (our reading).

All readings: 17×17-pixel medians, 709 luma weights, gamma 2.4, 100-nit white. The meter above averages a smaller 9×9 patch, so your numbers will differ a little.
</GuessReveal>

<GuessReveal question="On the Dior image: the pink backdrop at the top versus the stone shelf at the bottom. Which is brighter, and what does that say about the whole picture?" label="Reveal my readings" show={{"src":"/images/visual/cases/dior-addict-hero.jpg","alt":"Dior Addict Rosy Glow packshot study (c) Dior, shown for private study","w":819,"h":1024,"maxWidth":340,"marks":[{"x":0.244,"y":0.928,"w":0.14,"h":0.06,"label":"Stone shelf: L* 89"},{"x":0.183,"y":0.195,"w":0.16,"h":0.08,"label":"Backdrop near the top: L* 69"}]}}>
The **stone shelf** (200, 950) reads **L\* 89** (72 nits, box 1). The **backdrop near the top** (150, 200) reads **L\* 69** (37 nits, box 2). The pink wall is a soft gradient that gets much lighter as it comes down behind the bottle. That is a **high-key** picture: most of it lives in the light half of the scale. The next section shows what that does to the pixel budget.
</GuessReveal>

*L\* in one line:* luma is a quick weighted sum of the encoded values; L\* is how light something *looks*. On the snow above, luma is 221 of 255 (87%) and L\* is 88: close, which is why luma is a fair stand-in for most packshot work. For saturated colours prefer L\*.

---

## 4. Before You Trust a File [#4-before-you-trust-a-file]

Two checks on the **whole file**, not one spot. Both take seconds.

### Check 1: Where do the pixels sit? [#check-1-where-do-the-pixels-sit]

<GuessReveal question="Guerlain is a night scene in deep blue. Dior is a pink, glowing, soft picture. Which one crowds more pixels against pure white (above luma 235)? Which has more pixels against black?" label="Reveal the histograms">
<LumaHistogramDiagram />

**Dior crowds the white end: 21.3% of its pixels are above luma 235**, against 2.4% for Guerlain. Guerlain has **6.4%** of its pixels below luma 16, Dior only 0.2%. The glowing pink picture has *less room above* for highlights than the dark blue night: a bright, soft image spends its headroom on the background, so a glint has nowhere brighter to go.

*16 and 235 are the black and white limits of broadcast video (BT.709, 8-bit); a JPG can use all 0 to 255.*
</GuessReveal>

### Check 2: Is the range correct? [#check-2-is-the-range-correct]

Image files (JPG, PNG, EXR) use **0 to 255**. Broadcast video uses **16 to 235**. Mix them up and a delivered film looks wrong. The usual cause is an MP4 exported with the wrong *data levels* setting.

<RealImageRow title="The same Guerlain file, three ways. One is correct." cols={3} items={[{"src":"guerlain-range-milky.jpg","label":"A"},{"src":"guerlain-original.jpg","label":"B"},{"src":"guerlain-range-crushed.jpg","label":"C"}]} />

<GuessReveal question="Which one is correct, and what went wrong with the other two? (Look at the black of the night sky and the white of the snow.)" label="Reveal which is which" show={{"src":"/images/visual/luminance/guerlain-range-milky.jpg","alt":"Version A: the milky export of the Guerlain visual (c) Guerlain","w":520,"h":650,"maxWidth":340,"marks":[{"x":0.6,"y":0.07,"w":0.3,"h":0.09,"label":"Version A, night sky: lifted to a greyer blue"},{"x":0.5,"y":0.965,"w":0.5,"h":0.055,"label":"Version A, snow: dulled"}]}}>
- **A: limited read as full.** Blacks are lifted to grey and whites are dull. This is the "milky" look.
- **B: correct.** Deep night, bright snow. Measured (darkest 0.5% to brightest 0.5%): A runs about 16 to 230, B about 2 to 249, C 0 to 254.
- **C: full read as limited.** Shadows and highlights clip and the contrast turns harsh.

**If a delivered film looks milky, check this first.**
</GuessReveal>

**Take it to your own file:** (1) view it in grey, (2) look at the histogram for a pile-up against either end, (3) check the data-levels flag before you export video. The full list for your work is in section 9.

---

## 5. How Rec. 709 Shows an Image [#5-how-rec-709-shows-an-image]

**Rec. 709** (ITU-R **BT.709**) is the **HD video** standard. Web images use **sRGB**, which shares its primaries and white point; phones increasingly use **Display P3**, a wider gamut with the same white and the sRGB curve. Rec. 709 defines:

| Part | Rec. 709 value |
| :--- | :--- |
| **Red, green, blue primaries** (CIE xy) | (0.640, 0.330), (0.300, 0.600), (0.150, 0.060) |
| **White point** | D65 (0.3127, 0.3290), a daylight white |
| **Luma weights** | 0.2126 R + 0.7152 G + 0.0722 B |
| **Encoding curve** | A power curve, ≈ gamma 0.45 with a linear toe |
| **Code range (8-bit video)** | 16 = black, 235 = white ("legal range") |

It does **not** fully define the *screen* curve. That came later in **BT.1886**: a power-law display curve with exponent **about 2.4** (the formula uses 2.404), which names **100 cd/m²** as its reference white setting. The studio viewing standard **BT.2035** also sets reference white at **100 cd/m²** with a D65 white point. For a display with a perfect black:

`light = 100 nits × (signal ^ 2.4)`

*Real screens have a small black level. BT.1886 then lifts the darkest tones: with a 0.1-nit black, the very dark values in this page (below about 2 nits) roughly double, and 50% signal goes from 19 to about 22 nits.*

That is why **50% signal does not give 50% light**:

- 50% signal gives about **19 nits**, not 50.
- Gamma shapes the code values so more of them land in the **dark** area, where the eye is more sensitive.

### Rec. 709 vs sRGB [#rec-709-vs-srgb]

**sRGB** (web, most JPGs and PNGs) uses the **same primaries and white** as Rec. 709, but a **different curve**: a 2.4-exponent piecewise curve with a linear toe that behaves like gamma 2.2 overall (many displays use a plain 2.2), and a lower **80-nit** reference. The shared primaries mean colours look nearly identical. The curve difference means dark tones can shift a little between a video player and a browser.

---

## 6. Rec. 2020 and BT.2100: the HDR Standards [#6-rec-2020-and-bt2100-the-hdr-standards]

**Rec. 2020** (ITU-R **BT.2020**) is the UHD standard. It widens the **colour range** (gamut): the red, green and blue primaries move toward the edge of what the eye can see.

<GamutDiagram />

**BT.2100** builds HDR on top of Rec. 2020 colour. It adds two ways of encoding brightness:

| System | Idea | Key facts |
| :--- | :--- | :--- |
| **PQ** (SMPTE ST 2084) | Code values stand for **absolute nits** | Up to **10,000 nits**; 50% signal ≈ **92 nits**; ≈ 58% is **~200 nits** (HDR reference white); 75% ≈ **983 nits** |
| **HLG** | Code values are **relative** and adapt to the display | Broadcast-friendly; with a 1,000-nit display, 75% signal ≈ **203 nits** |

### The luma weights change too [#the-luma-weights-change-too]

Rec. 2020 and BT.2100 use **different weights** to compute luma:

| | R | G | B |
| :--- | :--- | :--- | :--- |
| **Rec. 709** | 0.2126 | 0.7152 | 0.0722 |
| **Rec. 2020 / BT.2100** | 0.2627 | 0.6780 | 0.0593 |

**Each set of weights is the luminance of that standard's own red, green and blue.** Use the 709 weights on Rec. 709 or sRGB files and the 2020 weights on Rec. 2020 or BT.2100 files. **Never mix them**: putting 2020 weights on a 709 file gives a wrong grey (on the Guerlain file about 2 levels out of 255 on average, up to 7). **Always say which one you used.**

---

## 7. Same Number, Different Light [#7-same-number-different-light]

A file's numbers do not mean "this much light" until a **standard** is attached.

<CodeToLightDiagram />

- **50% signal:** 17 to 19 nits in sRGB and Rec. 709, but **92 nits in PQ**.
- **100% signal:** 80 to 100 nits in SDR, but up to **1,000 to 10,000 nits** in HDR.
- A file shown under the wrong standard looks **flat and washed out** (PQ shown as SDR: a 203-nit white lands near 27 nits) or **far too bright and harsh, with highlights blown** (SDR shown as PQ: SDR white becomes a 10,000-nit request, and an 18% grey lands near 83 nits instead of about 19).

<DisplayPipelineDiagram />

---

## 8. The CG Pipeline (Houdini, Karma) [#8-the-cg-pipeline-houdini-karma]

Your renderer does **not** produce nits. It produces **scene-referred linear** values:

- **0.18** is an 18% grey card, **1.0** is a perfect white surface under the scene's light, and **5.0** might be a softbox face five times brighter. There is no upper limit.
- A **view transform** (ACES 2.0 SDR, AgX, Filmic) squeezes that open range into what a display can show.
- A **display curve** (BT.1886 or sRGB) then turns it into code values.

The nits on this page describe only the **last step**. Change the view transform and the same render gives different nits. See [Linear Radiance vs ACES 2.0 SDR](/visual/04-tonal-physics-and-color/linear-radiance-vs-aces2-sdr).

### Two different "18%" values [#two-different-18-values]

- **18% scene grey** is a measurement of a real grey card in light.
- **18% display light** would be 18 nits on a 100-nit screen, which sits at about **49% signal**.

Through a camera or the ACES SDR transform, an 18% grey card lands near **10 nits, about 38 to 41% signal**. This darker placement is deliberate: a real viewing room needs extra contrast. That is why the Zone pages say "Zone V ≈ 38% IRE" while this page says "50% signal ≈ 19 nits". Both are correct; they describe different things.

### Phones [#phones]

Phones are usually **Display P3 with the sRGB curve**. Their SDR white floats from about **50 to 1,000+ nits** with the brightness slider and auto-brightness, and HDR photos can go above it. A packshot's **ratios** hold on any phone; its **nits** do not. Also, nits are measured but brightness is *judged* against the surroundings: the same 30-nit grey looks light on the Guerlain dark field and dim on the Dior pink.

<details>
<summary>Why the 709 weights go on encoded values</summary>

It is a 1950s television shortcut (called *non-constant luminance*): cheaper to compute, and close enough for neutral tones. It is the reason luma is only an approximation of true luminance, and is slightly wrong for saturated colours.

</details>

## 9. What This Means in Your Work [#9-what-this-means-in-your-work]

| Situation | Practical rule |
| :--- | :--- |
| **Judging value** | Convert to **Rec. 709 luma** for Notan, Zone and squint checks (as in [Reading a Reference](/visual/01-visual-research/reading-a-reference)). Do not judge by colour. |
| **Delivering for web** | Deliver **sRGB** (or Display P3 with an embedded profile) and **check on a phone** at low and high screen brightness. |
| **Retouching for print** | Work in a wide RGB space (Adobe RGB or ProPhoto, 16-bit) and soft-proof to the printer's CMYK profile (for example FOGRA51). |
| **CG render (Karma)** | Render in **ACEScg**, view through the **ACES 2.0 SDR** transform ([Linear Radiance vs ACES 2.0 SDR](/visual/04-tonal-physics-and-color/linear-radiance-vs-aces2-sdr)). Check the 18% grey and the highest highlight. |
| **HDR delivery** | Know your target (PQ 1,000 nits or HLG). Grade on an HDR monitor and **always also deliver an SDR version**. |
| **Bright highlight vs "white"** | In SDR, white is a ceiling. Do not paint large areas at maximum; keep them near **Zone VIII** and save **Zone X** for small glints. |
| **Talking to others** | Say the standard with every file: "Rec. 709, 100-nit, gamma 2.4", "sRGB", "PQ 1,000". |

## 10. Test Yourself [#10-test-yourself]

<PageQuiz id="luminance-images" title="Measure the famous images" intro="Three checks on studied works with spots marked. Each answer comes from the pixel measurements on this page (1.0 = screen white)." />

<details>
<summary>How this was measured, and how far to trust it</summary>

**Read directly from the primary documents (supplied as files):**
- **ITU-R BT.709:** the luma weights 0.2126 / 0.7152 / 0.0722 and the encode curve (1.099 L^0.45 − 0.099, linear below 0.018).
- **ITU-R BT.1886:** the display curve, exponent 2.404, black-level lift, and a reference white of 100 cd/m².
- **ITU-R BT.2035:** reference white 100 cd/m² and a D65 white point for studio viewing.
- **ITU-R BT.2020:** red primary (0.708, 0.292), green primary (0.170, 0.797), and luma weights 0.2627 / 0.6780 / 0.0593.
- **ITU-R BT.2100:** HLG system gamma 1.2 at a 1,000 cd/m² display, adjusted as 1.2 + 0.42 log10(L_W / 1000).
- **ITU-R Report BT.2408:** HDR Reference White at 203 cd/m².
- **ARRI false colour specification:** green = 18% middle grey, pink = 1 stop above, red = 1/3 stop below clipping.

**Checked by independent calculation:** PQ values (50% ≈ 92 nits, 75% ≈ 983 nits) and the packshot patch readings.

**Stated from standard practice, not opened here:** the CIE chart outline, ACES mid-grey placement, and the real-world lux and reflectance figures (order-of-magnitude estimates, illuminance × reflectance ÷ π).

</details>