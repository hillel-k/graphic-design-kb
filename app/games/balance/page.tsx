import type { Metadata } from 'next';
import Link from 'next/link';
import { ValueBalanceGame } from '@/components/value-balance-game';

export const metadata: Metadata = { title: 'Balance It', description: 'Find the exposure error in a picture and fix it.' };

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <Link href="/games" className="text-[13px] text-fd-muted-foreground">← Games</Link>
      <h1 className="mt-1 text-2xl font-bold tracking-tight">Balance It</h1>
      <p className="mt-1 text-sm text-fd-muted-foreground">One soft patch of each picture is too light or too dark. Find it, then fix it.</p>
      <ValueBalanceGame />
      <details className="text-[14px]">
        <summary className="min-h-11 cursor-pointer font-medium">Where the right answer comes from</summary>
        <p className="mt-2 leading-relaxed">We change the exposure of one soft-edged area ourselves, in linear light, so the right correction is the exact opposite of what we did. 1 stop is twice the light. A patch can sometimes pass for real lighting: the game only knows what it changed. Levels and scoring are our own choice and have not been playtested.</p>
      </details>
    </main>
  );
}
