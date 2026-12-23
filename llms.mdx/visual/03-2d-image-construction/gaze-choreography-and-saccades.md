# 4 · Eye path: first look, second look, name, exit (/visual/03-2d-image-construction/gaze-choreography-and-saccades)

Freeman's recipe: balance the picture so the eye is **first taken by one predictable point**, then give it **a line that moves in one direction**. That is a route (p. 90).

## Write the four stops [#write-the-four-stops]

1. **First look:** what catches.
2. **Second look:** the product itself.
3. **Name:** the words.
4. **Exit or return:** back into the frame, never out of the edge.

<GuessReveal question="Where does your eye go: first, second, third, fourth?" label="Show a reading" show={{"src":"/images/visual/ch03/real/path.jpg","alt":"Tom Ford Ombré Leather banner: bottle before a sunset with a small moon (c) Tom Ford","w":800,"h":600,"maxWidth":560,"marks":[{"x":0.725,"y":0.56,"w":0.1,"h":0.12,"label":"First: the sun, the brightest spot"},{"x":0.495,"y":0.73,"w":0.24,"h":0.1,"label":"Second: the label on the bottle"},{"x":0.5,"y":0.885,"w":0.47,"h":0.09,"label":"Name: the big TOM FORD"},{"x":0.235,"y":0.145,"w":0.08,"h":0.1,"label":"Return: the moon keeps you in the frame"}]}}>
Our reading, not eye-tracking. The sun sits right beside the bottle, so the first look lands next to the product and not away from it.

*© Tom Ford Beauty ([press release](https://prtimes.com/main/html/rd/p/000000081.000081674.html)) · private study.*
</GuessReveal>

## The tools that move the eye [#the-tools-that-move-the-eye]

| Tool | How to use it |
| :--- | :--- |
| **Contrast** | The strongest light-dark step goes on stop 1 or 2. Lower it everywhere else. |
| **Sharpness** | Sharp on the stops, softer around. |
| **Content** | Faces (eyes, mouth), hands and writing pull hardest (Freeman, p. 58). |
| **Line** | Stems, edges, shadows, pours. Diagonals pull most, especially two that meet (p. 90). |
| **Eye-line** | We look where a face looks (p. 82). |
| **Colour** | One accent, on the stop that matters. |

<DocFigure src="/images/visual/ch03/freeman-monks.jpg" alt="Novice monks in a temple with a diagram of three eye-lines meeting" caption="Three eye-lines organise one reading order (p. 83)." credit="Michael Freeman, The Photographer’s Eye (Focal Press, 2007) · © The Ilex Press · private study" aspect="natural" />

## Guess first, then compare with models [#guess-first-then-compare-with-models]

Computer **saliency models** predict where people look first. Use them as a second opinion, not as proof.

<GazeGuess title="Cartier, hand at an aircraft window" src="/images/visual/ex/cartier-porthole.jpg" alt="A hand wearing a Cartier watch, raised to an aircraft window at sunset" w={800} h={1000} saliency="/images/visual/saliency/porthole-saliency.png" model={[{"x":0.84,"y":0.81,"note":"a screw and the lower right corner of the window frame."},{"x":0.1,"y":0.89,"note":"the dark sleeve corner at lower left."},{"x":0.25,"y":0.89,"note":"just below the watch, where the sleeve meets the pale window."}]} />

*© Cartier.*

The overlay above is the **historical** model (Itti, Koch and Niebur, 1998): hand-made rules about brightness, colour and edges, in my simplified version. It has no idea what a watch is. **Trained** models learned from recorded eye movements:

<SaliencyCompare />

<GuessReveal question="On the YSL picture, do the trained models look at the logo first?" label="Reveal" show={{"src":"/images/visual/ex/ysl-black-opium.jpg","alt":"YSL Black Opium picture with the strawberry and the logo marked","w":800,"h":450,"maxWidth":520,"marks":[{"x":0.65,"y":0.29,"w":0.27,"h":0.56,"label":"The strawberry: where the models go"},{"x":0.53,"y":0.52,"w":0.19,"h":0.62,"label":"The YSL logo"}]}}>
**No. Both pick the strawberry** (box 1), not the logo (box 2). A big, red, glossy prop can take the first look from the brand. If the logo must win, make the fruit smaller, darker or softer, and test again.

On the Cartier picture both trained models do find the watch, where the historical one went to the window frame.

*Method: MSI-Net is the author's published model; UNISAL a community conversion. Neither was compared with real eye-tracking on these pictures.*
</GuessReveal>

*YSL Black Opium, © YSL Beauté. Cartier, © Cartier.*

A model predicts a viewer with no task. **What people are looking for changes where they look** (Alfred Yarbus, 1967, cited by Freeman, p. 60). So also show the picture to one person and ask what they saw first.

## In motion: the first shot [#in-motion-the-first-shot]

Pause at the first shot. Where did your eye go? Note when the **product** first appears, and what leads you to it.

<VideoShots ids={["zTJ5C6PULIU","AVCGJn3oGZU"]} />

*[Libre Berry Crush with Sho Hirano](/visual/campaigns/ysl-beaute#2026-02-27-libre-berry-crush-with-sho-hirano) (YSL Beauté) and [Génifique Ultimate with Akari Takaishi](/visual/campaigns/lancome#2026-07-10-genifique-ultimate-campaign-with-akari-takaishi) (Lancôme). Chosen from the release titles; I have not watched them.*

**Do it:** number the four stops on your grey render, then change **one tool per stop** until the order holds.

---

## Test yourself [#test-yourself]

<PageQuiz id="eye-path-quiz" title="Fix the path" intro="Your logo loses to a prop." questions={[{"stage":"Path","q":"The logo must be the first look. Which single change helps most?","image":{"src":"/images/visual/ex/ysl-black-opium.jpg","after":"/images/quiz-fix/ysl-logo-first.jpg","alt":"YSL Black Opium picture with logo and strawberry (c) YSL Beauté, shown for private study","w":800,"h":450,"maxWidth":520,"marks":[{"x":0.65,"y":0.29,"w":0.27,"h":0.56,"label":"The competitor"},{"x":0.53,"y":0.52,"w":0.19,"h":0.62,"label":"The logo"}]},"options":["Make the strawberry darker or softer.","Add a second strawberry on the other side.","Make the background redder.","Sharpen the coffee beans."],"answer":0,"why":"Box 1 is large, saturated and glossy. Lowering its contrast takes pull away from it, so box 2 has less to compete with. The other changes add more things that pull. This is our reading; test the new version."}]} />

*Quiz picture: © YSL Beauté. Shown for private study.*