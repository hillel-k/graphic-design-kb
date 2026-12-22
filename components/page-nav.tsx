'use client';
import Link from 'fumadocs-core/link';
import { useTreeContext } from 'fumadocs-ui/contexts/tree';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight, List } from 'lucide-react';
import type { ReactNode } from 'react';

type Node = ReturnType<typeof useTreeContext>['root']['children'][number];
type Page = Extract<Node, { type: 'page' }>;
type Entry = { page: Page; chapter?: ReactNode; siblings: Page[] };

const trim = (u: string) => u.replace(/\/$/, '') || '/';

/** All pages in reading order, each with its chapter and the pages beside it. */
function flatten(nodes: Node[], chapter?: ReactNode, index?: Page, out: Entry[] = []): Entry[] {
  const siblings = [
    ...(index ? [index] : []),
    ...nodes.filter((n): n is Page => n.type === 'page' && !n.external),
  ];
  if (index) out.push({ page: index, chapter, siblings });
  for (const n of nodes) {
    if (n.type === 'folder') flatten(n.children, n.name, n.index, out);
    else if (n.type === 'page' && !n.external) out.push({ page: n, chapter, siblings });
  }
  return out;
}

export function PageNav() {
  const { root } = useTreeContext();
  const path = trim(usePathname());
  const all = flatten(root.children);
  const i = all.findIndex((e) => trim(e.page.url) === path);
  if (i === -1) return null;

  const here = all[i];
  const prev = all[i - 1];
  const next = all[i + 1];
  const pos = here.siblings.findIndex((p) => trim(p.url) === path);
  const total = here.siblings.length;
  const newChapter = next && next.chapter !== here.chapter;

  return (
    <nav aria-label="Previous and next page" className="not-prose flex flex-col gap-3 border-t pt-6">
      {here.chapter && total > 1 && (
        <div className="flex flex-col gap-2">
          <p className="text-xs text-fd-muted-foreground">
            {here.chapter} · page {pos + 1} of {total}
          </p>
          {total <= 20 ? (
            <div className="flex gap-1" aria-hidden>
              {here.siblings.map((p, k) => (
                <span key={p.url} className={`h-1 flex-1 rounded-full ${k <= pos ? 'bg-fd-primary' : 'bg-fd-muted'}`} />
              ))}
            </div>
          ) : (
            <div className="h-1 overflow-hidden rounded-full bg-fd-muted" aria-hidden>
              <div className="h-full bg-fd-primary" style={{ width: `${((pos + 1) / total) * 100}%` }} />
            </div>
          )}
        </div>
      )}

      {next && (
        <Link
          href={next.page.url}
          className="flex min-h-20 items-center gap-4 rounded-xl bg-fd-primary p-4 text-fd-primary-foreground active:opacity-80"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-xs font-medium uppercase tracking-wide opacity-70">
              {newChapter && next.chapter ? <>Next chapter · {next.chapter}</> : 'Next'}
            </span>
            <span className="text-lg font-semibold leading-snug">{next.page.name}</span>
          </span>
          <ArrowRight className="size-6 shrink-0" />
        </Link>
      )}

      {prev && (
        <Link href={prev.page.url} className="flex min-h-11 items-center gap-2 text-sm text-fd-muted-foreground hover:text-fd-foreground">
          <ArrowLeft className="size-4 shrink-0" />
          <span className="truncate">{prev.page.name}</span>
        </Link>
      )}

      {here.chapter && total > 2 && (
        <details className="rounded-lg border">
          <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-3 text-sm font-medium">
            <List className="size-4" /> All pages in this chapter
          </summary>
          <ol className="border-t p-1">
            {here.siblings.map((p, k) => (
              <li key={p.url}>
                <Link
                  href={p.url}
                  aria-current={k === pos ? 'page' : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-md px-2 text-sm ${k === pos ? 'bg-fd-accent font-medium' : 'text-fd-muted-foreground'}`}
                >
                  <span className="w-5 shrink-0 tabular-nums">{k + 1}</span>
                  <span>{p.name}</span>
                </Link>
              </li>
            ))}
          </ol>
        </details>
      )}
    </nav>
  );
}
