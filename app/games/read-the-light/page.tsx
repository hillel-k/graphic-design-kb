import type { Metadata } from 'next';
import Link from 'next/link';
import { LuminanceGame } from '@/components/luminance-game';

export const metadata: Metadata = { title: 'Read the Light', description: 'Guess how light a spot is on real images.' };

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <Link href="/games" className="text-[13px] text-fd-muted-foreground">← Games</Link>
      <h1 className="mt-1 text-2xl font-bold tracking-tight">Read the Light</h1>
      <LuminanceGame />
      <details className="text-[14px]">
        <summary className="min-h-11 cursor-pointer font-medium">Where the right answer comes from, and how you are scored</summary>
        <div className="mt-2 space-y-3 leading-relaxed">
          <p><b>The answer (sourced formulas).</b> The game reads the pixels of the picture you see. Each channel is turned back into linear light with the sRGB curve, then weighted 0.2126 R + 0.7152 G + 0.0722 B to give <a className="underline" href="https://www.w3.org/TR/WCAG22/#dfn-relative-luminance">relative luminance</a> (W3C). The 0 to 100 number is CIE L*, a standard <a className="underline" href="https://en.wikipedia.org/wiki/Lightness">lightness scale</a>: 116 × Y^(1/3) − 16.</p>
          <p><b>What it is not.</b> It is the light the file asks your screen for, compared with screen white. It is not the light that was in the real scene, and not the nits of your phone. Screen reflections and night-shift settings change what you see, so play with them off.</p>
          <p><b>Fair spots.</b> A circle is only used if it is one tone from edge to edge. What you see inside it is what is scored.</p>
          <p><b>What helps you learn (our own design choices).</b> Answer first, then see the measured value. &ldquo;Spot alone&rdquo; hides the surroundings. &ldquo;Likely why&rdquo; is a guess read from the picture: surroundings that are much darker or lighter, or strong colour, which tends to look lighter than it measures (<a className="underline" href="https://en.wikipedia.org/wiki/Helmholtz%E2%80%93Kohlrausch_effect">Helmholtz–Kohlrausch effect</a>). Each round draws on different pictures, and level 4 and 5 give extra practice on the lightness range you miss most. Short classification trials with varied examples are how <a className="underline" href="https://kellmanlab.psych.ucla.edu/wp-content/uploads/sites/357/2025/09/kellman_massey_2013.pdf">perceptual learning modules</a> are built (Kellman and Massey), but this game has not been tested, so we cannot say the skill carries over to your own work.</p>
          <p><b>Score (our own choice).</b> Comparisons: 100 or 0. Lightness: 100 minus 4 for each point of miss. Stops: 100 minus 50 for each stop of miss. A level round is 10 questions. Passing it twice in your last three rounds suggests the next level. Stars: one for close to the pass mark, two for passing, three for excellent. Level 4 shows reference greys for the first five questions only. Scores stay on this device.</p>
        </div>
      </details>
    </main>
  );
}
