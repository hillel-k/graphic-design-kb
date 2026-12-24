import type { Metadata } from 'next';
import Link from 'next/link';
import { FindLightGame } from '@/components/find-light-game';

export const metadata: Metadata = { title: 'Find the Light', description: 'Where does the added light come from, and how does it fall off?' };

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <Link href="/games" className="text-[13px] text-fd-muted-foreground">← Games</Link>
      <h1 className="mt-1 text-2xl font-bold tracking-tight">Find the Light</h1>
      <p className="mt-1 text-sm text-fd-muted-foreground">A first test with five pictures. A new light is added to each: find its side, then judge how it falls off between A and B.</p>
      <FindLightGame />
      <p className="text-[13px] leading-relaxed text-fd-muted-foreground">
        The light is made by IC-Light, an AI model, and only its brightness is applied to the original picture. It is a believable imitation, not a measured lamp: the stops are those between the two pictures you see. The original lighting is still there underneath. The clues given after each answer are our own reading.
      </p>
    </main>
  );
}
