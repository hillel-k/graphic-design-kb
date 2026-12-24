import type { Metadata } from 'next';
import Link from 'next/link';
import { ThreeValuesGame } from '@/components/three-values-game';

export const metadata: Metadata = { title: 'Three Values', description: 'Sort the main objects of an ad into dark, mid and light.' };

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <Link href="/games" className="text-[13px] text-fd-muted-foreground">← Games</Link>
      <h1 className="mt-1 text-2xl font-bold tracking-tight">Three Values</h1>
      <p className="mt-1 text-sm text-fd-muted-foreground">Sort the main objects of an ad into dark, mid and light.</p>
      <ThreeValuesGame />
      <p className="text-[13px] leading-relaxed text-fd-muted-foreground">An object counts as the value that holds most of its pixels: dark below 35 on the 0 to 100 lightness scale, light above 65. These cut points are our own choice. The shapes come from automatic selections, so some edges are imperfect.</p>
    </main>
  );
}
