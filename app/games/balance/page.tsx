import type { Metadata } from 'next';
import Link from 'next/link';
import { ValueBalanceGame } from '@/components/value-balance-game';

export const metadata: Metadata = { title: 'Balance It', description: 'Find the exposure error in a picture and fix it.' };

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <Link href="/games" className="text-[13px] text-fd-muted-foreground">← Games</Link>
      <h1 className="mt-1 text-2xl font-bold tracking-tight">Balance It</h1>
      <p className="mt-1 text-sm text-fd-muted-foreground">One thing in each picture is too light or too dark. Find it, then fix it.</p>
      <ValueBalanceGame />
      <details className="text-[14px]">
        <summary className="min-h-11 cursor-pointer font-medium">Where the right answer comes from</summary>
        <p className="mt-2 leading-relaxed">We select one object with <a className="underline" href="https://github.com/facebookresearch/segment-anything">Segment Anything</a> (Meta&rsquo;s free selection model, run beforehand) and change its exposure ourselves, in linear light, so the right correction is the exact opposite of what we did. The selections are automatic and some will have imperfect edges. 1 stop is twice the light. A change can sometimes pass for real lighting: the game only knows what it changed. Levels and scoring are our own choice and have not been playtested.</p>
      </details>
    </main>
  );
}
