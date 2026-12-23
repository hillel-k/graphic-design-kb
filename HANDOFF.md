# Handoff: redo the before/after picture edits with an image model

Read this, then do "Start here". Delete this file when the work is merged.

## Where things stand

Branch `claude/keen-pascal-yixgqj` (not merged, not live). It holds a counterchange page, real pictures in chapter 03, guess-first pictures shown before the reveal, lighter marks, and before/after edits made with Python/PIL. The owner finds those edits crude. Redo them with a Gemini image model.

## Owner's rules

- Private study. Every picture keeps its rights holder and source in the caption; label edits "our edit".
- No emoji (lucide icons only). Neutral, shadcn-like styling, colour only as accent.
- Short, plain, didactic writing. Cut rather than add. Houdini with Karma only.
- Open a pull request or merge only when asked.

## Start here

1. `GEMINI_API_KEY` is read from the environment. Never print it or write it to a file.
2. List the image models the key offers and use the cheapest.
3. Redo 1, 2 and 5 below from the ORIGINAL picture. Change only what is named.
4. Show each before and after. Wait for approval before doing more or committing.
5. Watch logos and lettering: an image model can redraw them.

Outputs replace the files in `public/images/quiz-fix/` (same names, same pixel size as the original), so the pages need no change.

## Made already, rough

| # | Output in quiz-fix/ | Original under public/images/ | Change |
|---|---|---|---|
| 1 | ysl-logo-first.jpg | visual/ex/ysl-black-opium.jpg | Darken and soften the strawberry so the logo is seen first |
| 2 | lineup-air.jpg | library/sabrina-carpenter/2026-11-17-sabrina-carpenter-mini-chocolate-bar-perfumes/9f6533a8bc.jxl | Move the tan stack left so it does not touch the pink one |
| 3 | ck-lifted.jpg | library/calvin-klein/2026-06-10-ck-one-night-essence-july-2026/1edd4f0a03.jxl | Lighten the ground behind the left edge of the bottle |
| 4 | pola-top.jpg | library/pola/2026-11-20-b-a-eye-cream-awards/a26eb30bf3.jxl | Extend the glow so the cap separates |
| 5 | sauvage-no-tree.jpg | visual/refs/dior_sauvage-edp_2026.jpg | Remove the tree |
| 6 | with-love-darker.jpg | visual/cases/guerlain-lheure-bleue-with-love.jpg | Darken the glass behind "WITH LOVE" |
| 7 | armani-teal-tube.jpg | visual/ex/armani-lip.jpg | Turn the right-hand tube teal |
| 8 | jar-off-fold.jpg | library/helena-rubinstein/2026-01-20-re-plasty-body-cream-feb-2026/e2998693a9.jxl | Move the jar off the centre fold (keep the dashed line) |
| 9 | headline-sky.jpg | library/burberry-beauty/2026-08-04-goddess-amber-vanilla-intense/3872bef5d5.jxl | Headline in the sky (code is fine) |
| 10 | nars-lifted-blacks.jpg | library/nars/2026-11-20-nars-half-year-beauty-awards/aadc221abd.jxl | Lift the blacks (code is fine) |
| 11 | valentino-mass.jpg | visual/ex/valentino-compact.jpg | Darken the ground around the compact (code is fine) |

## Proposed, not made

12. Guerlain L'Heure Bleue packshot (visual/refs/guerlain_lheure-bleue-edp_2026.jpg): original, counterchange ground, merged ground.
13. Cartier Roadster (visual/ex/cartier-roadster.jpg): remove the steel rings.
14. Guerlain With Love: darken the orchid and add a thin rim to recover the right edge.
15. Guerlain With Love: bright gold ribbon that steals the first look.
16. Burberry Goddess (visual/ex/burberry-goddess.jpg): thin warm rim on the lost lower right edge.
17. Chloé (library/chloe/2026-12-02-chloe-le-nectar-parfum-intense/ef817e6aff.jxl): remove the big flower.
18. Absolut (visual/absolut/absolut-perfection.jpg): a headline that claims; the same without the halo.
19. Burberry Goddess Amber: the same headline on the rock, where it dies (code is fine).
20. Serge Lutens (library/serge-lutens/2023-09-15-ecrin-de-fumee/f8214a8166.jxl): crush the shadows (code is fine).
21. Dior Addict (visual/cases/dior-addict-hero.jpg): 9:16 story crop with a headline.

JXL files open in Python with `import pillow_jxl` before `from PIL import Image`.
