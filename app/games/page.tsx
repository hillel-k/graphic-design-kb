import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Games', description: 'Short games to train your eye.' };

const GAMES = [
  { href: '/games/read-the-light', name: 'Read the Light', line: 'How light is that spot? 6 levels.' },
  { href: '/games/balance', name: 'Balance It', line: 'Find the wrongly exposed object and fix it.' },
  { href: '/games/find-the-light', name: 'Find the Light', line: 'Where does the light come from, and how strong is its fall-off?' },
  { href: '/games/three-values', name: 'Three Values', line: 'Is it dark, mid or light? Sort the objects.' },
  { href: '/games/reverse-brief', name: 'Reverse Brief', line: 'A real campaign brief. Your idea first, then theirs.' },
  { href: '/games/checkpoint', name: 'Checkpoint', line: 'The same 10 questions, no answers. Are you improving?' },
];

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight">Games</h1>
      <p className="mt-1 text-sm text-fd-muted-foreground">Train your eye. Scores stay on this device.</p>
      <div className="mt-5 grid gap-3">
        {GAMES.map((g) => (
          <Link key={g.href} href={g.href} className="flex min-h-16 items-center justify-between rounded-xl border border-fd-border bg-fd-card px-4 py-3 hover:bg-fd-accent/50">
            <span>
              <span className="block text-[16px] font-semibold">{g.name}</span>
              <span className="block text-[13px] text-fd-muted-foreground">{g.line}</span>
            </span>
            <span aria-hidden>→</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
