# Packshot Lighting Architecture (/visual/05-studio-execution-and-critic/packshot-lighting-architecture)

<DocFigure src="/images/visual/packshot-lighting-set.jpg" alt="Behind-the-scenes luxury tabletop studio setup with frosted glass cosmetic bottle on a mineral pedestal flanked by a vertical strip softbox and black negative-fill flag" caption="Tabletop packshot lighting geometry: vertical strip softbox rim bracket opposed by a matte black negative-fill flag on a C-stand" credit="Generated editorial studio visual · Visual Direction KB" />

Translating 2D Notan theory and ACES 2.0 physics onto a packshot set—physical or CGI—requires lighting each material class independently while keeping a single cohesive directional sun/key story.

Below is the studio lighting architecture (*plan d'éclairage*) for the four most demanding cosmetic and luxury product zones.

---

## 1. Matte & Piano-Black Caps (*Bouchons noirs mats et laqués*) [#1-matte--piano-black-caps-bouchons-noirs-mats-et-laqués]

Dark caps against dark or mid-dark backdrops fail in two ways: either they **vanish into a Zone I silhouette merger**, or an oversized fill card turns the entire black cap into dusty `Zone V` gray.

### The Surgical Rim Bracket Technique [#the-surgical-rim-bracket-technique]
1. **Protect the Core Black (`Zone I–II`):** Place large black negative-fill flags (*drapeaux noirs*) directly opposite the camera and on the shadow side so 75–85% of the cap's face stays deeply seated in rich black.
2. **Place Narrow Strip Rim Brackets (*Contre-jours rasants*):** Position tall, narrow vertical strip softboxes (or thin specular cards) just behind the `±105°–125°` flank angles.
   - **Piano-Black / Glossy Lacquer:** Produces a razor-crisp `1.5–3 px` bright line (`Zone VIII–IX`) hugging the outer cylinder edge, snapping the silhouette off the backdrop without raising the cap's core black.
   - **Matte / Soft-Touch ABS:** Widens naturally via micro-roughness (`roughness ~0.35–0.45`) into a velvety `Zone V–VI` shoulder rolloff.
3. **Bevel / Shoulder Kiss:** Angle a subtle overhead scrim slightly forward so the top chamfer (*chanfrein*) catches a whisper of `Zone IV–V` light, separating the cap top from its vertical wall.

<Callout type="warn" title="Never Mirror Symmetric Rims">
Avoid placing two identical `100%` rim lights at exact equal power on left and right. Give the **key-side rim full structural authority (`Zone VIII`)** and drop the **fill-side rim 1.5–2 stops lower (`Zone V–VI`)** to preserve clear directional lighting (*sens de la lumière*).
</Callout>

---

## 2. Frosted Glass Wrap Gradients (*Verre dépoli*) [#2-frosted-glass-wrap-gradients-verre-dépoli]

Unlike clear glass (which reads through sharp refracted black/white edges), **acid-etched frosted glass** scatters subsurface and micro-facet light across a broad angular lobe:

- **Primary Key Strip + Diffusion Scrim:** Place a tall vertical strip light behind a wide frosted diffusion scrim (*cadre diffuseur*) on the key side (`~45°–65°`). Feather the scrim edge *toward* the product so the wrap transitions smoothly from `Zone VII–VIII` down into `Zone III–IV`.
- **Internal Liquid / Core Glow (*Contre-éclairage interne*):** Place a narrow, flagged backlight card strictly behind the bottle body (cropped shorter than the bottle silhouette!) so light transmits through the serum liquid without spilling onto the surrounding backdrop.
- **Keep One Dark Anchor Edge:** Place a black flag tight beside the shadow-side contour of the glass so the edge registers a crisp dark refractive outline against light or mid-tone backgrounds.

---

## 3. Grounded Cast Shadows (*Ombres portées et contact*) [#3-grounded-cast-shadows-ombres-portées-et-contact]

Nothing betrays a composite or rushed 3D render faster than an ungrounded bottle:

| Shadow Layer | Physical Behavior | Studio Execution |
| :--- | :--- | :--- |
| **1. Contact Occlusion (*Ombre de contact*)** | Zero-bounce light exclusion right under the glass base rim (`1–4 mm`) | Tight `Zone 0–I` seam hugging the footprint; never float a gap |
| **2. Core Cast Shadow (*Ombre portée dure*)** | Directional shadow driven by the primary key position | Clearly angled (`25°–45°`) away from key; softens progressively with distance |
| **3. Glass Caustic Accent (*Caustique*)** | Focused light refracting through curved glass base onto plinth | Subtle warm/amber caustic glow inside the shadow core (`Zone IV–V`, never `Zone IX` distracting blowout) |

---

## 4. Typography & Label Legibility Cradles [#4-typography--label-legibility-cradles]

Packaging renders serve commercial communication: the brand mark and variant name on the label must remain effortlessly legible across desktop, mobile, and print thumbnails.

- **Quiet Label Cradle (*Zone de calme*):** Never run a harsh specular glare bar straight across the center of the typography. Angle key wraps so the bright specular line rides **along the left shoulder of the bottle/label** while the central text sits inside an even, glare-free `Zone VI–VII` paper cradle (for dark ink) or `Zone II` cradle (for metallic foil/white ink).
- **Polarizer Control:** On physical sets, use a **circular polarizer (CPL)**—and cross-polarized strobes if needed—to dial down surface glare on semi-gloss labels without killing metallic foil glint.
- **Hot Foil & Emboss Readability:** Foil stamping needs **angled grazing reflection** to read metallic rather than flat brown/black. Angle a dedicated soft bounce card toward the foil plane's reflection vector (`θ_incident = θ_reflected`) so the foil catches a uniform `Zone VII–VIII` sheen across the entire wordmark.

<PackshotLightingPlotDiagram />

---

## 5. Clear Glass & Liquid Meniscus (*Verre transparent*) [#5-clear-glass--liquid-meniscus-verre-transparent]

Transparent borosilicate (`IOR ≈ 1.50–1.52`) and serum oil (`IOR ≈ 1.33–1.47`) cannot be lit directly from the front—you light **the refracted backdrop behind the vessel** and sculpt its edges via two classic studio modes:

| Mode | French Term | Setup Geometry | Resulting Glass Read |
| :--- | :--- | :--- | :--- |
| **Bright-Field** | *Champ clair* | Broad white translucent backdrop lit from behind, flanked by black flags just outside camera FOV | Luminous pure-white vessel core framed by **crisp black refractive edge lines** |
| **Dark-Field** | *Champ sombre* | Matte black card directly behind bottle (`0°`), flanked by two bright vertical strip softboxes outside frame edge | Deep charcoal/obsidian glass core carved by **razor-bright white refractive edges** |

- **Thick Base & Meniscus Control:** Place a narrow underside bounce reflector (`white card` or `silver mirror` masked to the bottle footprint) to prevent thick glass bases from going dead black via total internal reflection, and catch a subtle `Zone VIII` specular arc along the curved liquid meniscus.

---

## 6. Brushed Metals & Cream / Emulsion Swatches [#6-brushed-metals--cream--emulsion-swatches]

- **Brushed & Anodized Aluminum Collars (*Métal brossé*):** Machined rings require **anisotropic specular reflection** stretched perpendicular to the lathe brush grooves (`anisotropy ~0.55–0.75`, `roughness ~0.18–0.28`). Keep softbox widths continuous along the cylinder height so metallic collars do not break into fractured rectangular hotspots.
- **Cream & Emulsion Swatches (*Textures crème / SSS*):** Cosmetic creams owe their rich, creamy softness to **Subsurface Scattering (`SSS`)** rather than pure surface diffuse. Set a warm-neutral scattering radius (`mean free path ~1.5–3.5 mm` in `ACEScg`), pair with a low-angle grazing side light (`~25°–35°`) to trace sculptural swirl peaks, and clamp wet specular roughness around `0.15–0.25` so cream looks hydrated without clipping to `Zone X`.

---

## Test yourself [#test-yourself]

<PageQuiz id="packshot-lighting-architecture-quiz" title="Light it like the page says" intro="Caps that vanish, glass that goes flat, bottles that float. Choose the move before you touch a light. Questions and answers reshuffle every time." />