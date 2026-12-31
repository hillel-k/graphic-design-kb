/* From a lexicon entry to the same kind of picture in the Library, with that filter set. */
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buttonVariants } from './ui/button';

/** The filter is named on the button, so a near match is not passed off as the exact term. */
export function LibraryLink(filters: { type?: string; tag?: string; film?: string; q?: string }) {
  const set = Object.entries(filters).filter((f): f is [string, string] => Boolean(f[1]));
  return (
    <Link prefetch={false} href={`/reference/library?${new URLSearchParams(set)}`} className={buttonVariants({ variant: 'outline', className: 'not-prose h-10 gap-2 px-3 no-underline' })}>
      Library: {set.map(([, v]) => v).join(' + ')}
      <ArrowRight aria-hidden />
    </Link>
  );
}
