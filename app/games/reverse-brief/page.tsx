import type { Metadata } from 'next';
import Link from 'next/link';
import { BriefGame } from '@/components/brief-game';

export const metadata: Metadata = { title: 'Reverse Brief', description: 'Make your own idea from a real campaign brief, then see what the brand did.' };

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <Link href="/games" className="text-sm text-fd-muted-foreground">← Games</Link>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">Reverse Brief</h1>
      <p className="mt-1 text-sm text-fd-muted-foreground">Your idea first, then theirs.</p>
      <BriefGame />
    </main>
  );
}
