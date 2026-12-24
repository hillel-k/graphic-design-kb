import type { Metadata } from 'next';
import Link from 'next/link';
import { Checkpoint } from '@/components/checkpoint';

export const metadata: Metadata = { title: 'Checkpoint', description: 'The same 10 questions every time, with no answers. Take it every couple of weeks.' };

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <Link href="/games" className="text-[13px] text-fd-muted-foreground">← Games</Link>
      <h1 className="mt-1 text-2xl font-bold tracking-tight">Checkpoint</h1>
      <p className="mt-1 text-sm text-fd-muted-foreground">The same 10 questions every time, with no answers. Take it every couple of weeks.</p>
      <Checkpoint />
      <p className="text-[13px] leading-relaxed text-fd-muted-foreground">Five colour comparisons and five estimates, on pictures the other games never use. Repeating the same questions can flatter your score a little, even with the answers hidden.</p>
    </main>
  );
}
