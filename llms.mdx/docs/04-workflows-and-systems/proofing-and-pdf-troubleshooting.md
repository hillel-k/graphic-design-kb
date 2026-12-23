# Proofing, Color Consistency & PDF/X Troubleshooting (/docs/04-workflows-and-systems/proofing-and-pdf-troubleshooting)

In an in-house Print + Digital role—especially during a **brand & packaging *refonte***—preventing production mistakes is half technical prepress and half disciplined validation workflow.

---

## 1. Cross-Substrate Color Matching (Why One Brand Color Drifts) [#1-cross-substrate-color-matching-why-one-brand-color-drifts]

The exact same Pantone or CMYK formula will look noticeably different across:
- A **matte-laminated folding carton** (darker, slightly desaturated)
- A **glossy PE cosmetic tube** (brighter, cooler)
- A **silkscreened frosted glass bottle** (softer, diffused)
- An **uncoated editorial brochure** (warmer, more absorbent)

### How Professionals Keep a Brand Cohesive [#how-professionals-keep-a-brand-cohesive]
1. **Use a physical Pantone Color Bridge book:** Shows the solid Pantone Spot chip side-by-side with its closest CMYK simulation so there are zero surprises when translating packaging colors to CMYK brochures.
2. **Request Ink Drawdowns (*Tirages d'essai / Contre-types*):** For flagship brand colors on special board or tubes, ask the packaging supplier for physical ink drawdowns on the **actual final substrate + lamination** before mass production.
3. **Never judge color under office LEDs or warm desk lamps:** Evaluate proofs under **D50 calibrated daylight** (viewing booth or indirect natural north daylight). Different lighting causes **metamerism** (two colors matching in your office but clashing under retail store spotlights!).

---

## 2. Stakeholder Validation, Copy-Lock & BAT Liability [#2-stakeholder-validation-copy-lock--bat-liability]

### Copy-Lock Before Mass SKU Rollout [#copy-lock-before-mass-sku-rollout]
- Never flow unapproved draft text into 40 SKU files. Wait for written **Copy-Lock** from Marketing + Regulatory (INCI, claims, legal warnings) on a single master spreadsheet before building final *exé* files.

### Catching Unintended Shifts with Acrobat *Compare Files* [#catching-unintended-shifts-with-acrobat-compare-files]
Before sending `V04` back to a printer after a tiny regulatory typo fix:
- Open **Adobe Acrobat Pro → Tools → Compare Files (*Comparer les fichiers*)** comparing `V03_EXE.pdf` vs. `V04_EXE.pdf`.
- Acrobat highlights every single text, graphic, and layout difference—catching accidental text reflows, shifted dielines, or deleted logos in 10 seconds!

<Callout type="warn" title="Signing a BAT (Bon à Tirer) Transfers Legal Liability">
In France and Europe, signing a printer's **BAT (*Bon à Tirer*)** is a legally binding production green light. Once signed, **any typo, wrong barcode, missing Triman, or incorrect spine width becomes the brand's financial responsibility**—not the printer's. Always route the final BAT to Marketing/Regulatory for written sign-off before you sign it back to the printer.
</Callout>

---

## 3. PDF/X Troubleshooting Playbook (Top 5 Printer Rejections) [#3-pdfx-troubleshooting-playbook-top-5-printer-rejections]

When a prepress technician rejects your PDF, it's almost always one of these 5 issues:

| Printer Rejection / Artifact | Root Cause | Fast Fix |
| :--- | :--- | :--- |
| **1. Thin white hairlines around drop shadows or cutouts (*stitching lines*)** | Exported to **PDF/X-1a** (which slices live transparency into raster/vector tiles). | Export as **PDF/X-4** (keeps transparency live). If PDF/X-1a is strictly mandated, verify at 400% zoom in Acrobat with *Smooth Line Art* off (hairlines are often screen-only artifacts, or move text layers *above* all transparency!). |
| **2. Total Ink Coverage (TAC) > 300% inside photos** | Placed RGB or uncalibrated CMYK `.psd` has deep shadows hitting 340–380% ink. | Re-export using **Convert to Destination (Preserve Numbers)** targeting **PSO Coated v3 (FOGRA51)** (which enforces the 300% TAC limit automatically), or convert the photo cleanly in Photoshop using that ICC profile. |
| **3. Unexpected extra Pantone / Spot plates** | A placed client logo or old swatch brought in an uninvited Spot color (which triggers an extra press plate charge!). | Open **Swatches / Ink Manager (*Gestionnaire d'encres*)** in InDesign → check **All Spots to Process** (for CMYK-only brochures) or map the stray swatch to your official Pantone/CMYK swatch. |
| **4. 4-color black on INCI text or EAN-13 barcode** | Text was pasted from Word/Figma (`#000000` RGB) or barcode was placed as an RGB PNG. | Replace barcode with a **100% K vector `.eps`/`.pdf`**; apply a Paragraph Style using InDesign's built-in `[Black]` (`C0 M0 Y0 K100`) and verify in Acrobat *Output Preview* by hiding the Black plate. |
| **5. Missing bleed or crop marks inside the bleed** | Background stopped at the trim line, or Crop Marks offset was left at `0 mm`. | Extend all edge-touching frames to the **3 mm red bleed line**, and set **Crop Marks Offset = `3 mm`** in your PDF/X export preset. |