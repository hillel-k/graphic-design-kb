# Working with Printers (Imprimeurs & Fabricants) (/docs/02-print-production/working-with-printers)

<DocFigure src="/images/prepress-proofing-loupe.jpg" alt="Prepress proof sheet with CMYK calibration bars, registration marks, aluminum loupe, and color swatch guide" caption="Contract color proof (épreuve contractuelle), CMYK control strips, and prepress inspection loupe" credit="Generated editorial studio visual · Graphic Design KB" />

Good print designers don't guess specifications—they ask the printer **before** setting up the final layout. Prepress technicians (*opérateurs PAO / prépresse*) are your best allies.

---

## 1. What to Ask the Printer Before You Start [#1-what-to-ask-the-printer-before-you-start]

Send a short email with these 6 questions whenever you start a project with a new printer or packaging supplier:

1. **Exact dimensions / Dieline (*Forme de découpe*)**: "Can you send the final CAD dieline (`.ai` / `.pdf`) or exact spine width (*épaisseur du dos*) for our paper choice?"
2. **Bleed (*Fond perdu*)**: "Is 3 mm standard, or do you require 5 mm?"
3. **Color profile (*Profil ICC*)**: "Should we export in **PSO Coated v3 (FOGRA51)**, **PSO Uncoated v3 (FOGRA52)**, or **Coated FOGRA39**? What is your max Total Ink Coverage (*taux d'encrage*)?"
4. **PDF Standard**: "Do you prefer **PDF/X-4** (live transparency) or **PDF/X-1a** (flattened)?"
5. **Finishes (*Ennoblissements*)**: "How should we name the Spot swatches and layers for Hot Foil / Spot UV / Embossing, and what are your minimum stroke/text sizes?"
6. **Fonts**: "Do you want embedded fonts in PDF/X, or outlined text (*textes vectorisés*)?" *(Packaging printers often request outlined text; brochure printers prefer embedded live fonts).*

---

## 2. Understanding Proofs (*Épreuves*) [#2-understanding-proofs-épreuves]

Never skip the proofing stage—especially on a brand redesign or multi-SKU packaging run.

| Proof Type | French Term | What It Checks | Limitations |
| :--- | :--- | :--- | :--- |
| **Digital Proof (PDF)** | *BAT numérique (Bon à Tirer)* | Text, typos, layout, page order, dieline placement, finishes overlay | **Does NOT guarantee accurate colors** (depends on your monitor). |
| **Blank Structural Mockup** | *Maquette en blanc* | Physical carton size, fold mechanics, fit with the actual bottle/jar/tube | Unprinted white board—no graphics or color check. |
| **Contract Color Proof** | *Épreuve contractuelle / Cromalin / Ozalid* | Calibrated, legally binding color reference matched to the target ICC profile | Printed on proof paper, not always the final textured/metallic stock. |
| **Press Check** | *Calage machine / Bon à rouler* | Live color & finish inspection right on the printing press during production | Reserved for major brand launches, luxury packaging, or flagship catalogs. |

---

## 3. Verifying Your Final PDF in Adobe Acrobat Pro [#3-verifying-your-final-pdf-in-adobe-acrobat-pro]

**Never send a print PDF without inspecting it in Adobe Acrobat Pro first.** InDesign shows what you *intended*; Acrobat shows what the printer's RIP will actually *receive*.

### The 5-Minute Acrobat Pro Sanity Check [#the-5-minute-acrobat-pro-sanity-check]
Open your exported PDF in **Adobe Acrobat Pro** → **Print Production (*Impression*) → Output Preview (*Aperçu de la sortie*)**:

1. **Simulate Overprinting (*Simuler la surimpression*)**: Make sure this is checked. Did any white logo or white text suddenly disappear? If yes, you have an accidental White Overprint!
2. **Check Separations (*Séparations*)**:
   - Look at the ink list: you should see `Cyan`, `Magenta`, `Yellow`, `Black`, plus **only** the exact Spot colors you intend to pay for (e.g., `PANTONE 425 C`, `HOT_FOIL`, `SPOT_UV`).
   - If you see unexpected extra Pantones, go back and convert them to CMYK!
3. **Verify 100% K Text & Barcodes**:
   - Uncheck the **Black** plate in the ink list.
   - All small body text, INCI lists, and EAN-13 barcodes should **completely vanish** (proving they are pure 100% K with zero C, M, or Y contamination).
4. **Check Total Area Coverage (*Couverture totale d'encre*)**:
   - Check the box at the bottom and set the threshold to **300%** (or **260%** for uncoated). Any bright neon highlight shows areas exceeding the ink limit.
5. **Inspect Trim & Bleed Boxes**:
   - Go to **Preferences → Page Display → Show art, trim, & bleed boxes** to verify your 3 mm bleed extends cleanly past the trim line.