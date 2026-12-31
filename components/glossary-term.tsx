'use client';

import { Button, buttonVariants } from './ui/button';
import Link from 'next/link';
import React, { useState } from 'react';
import { GLOSSARY } from '../lib/glossary-data';
import { useBackToClose } from '../lib/use-back-to-close';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

export function GlossaryTerm({ id, children }: { id: string; children?: React.ReactNode }) {
  const entry = GLOSSARY[id];
  const [open, setOpen] = useState(false);

  useBackToClose(open, () => setOpen(false));

  if (!entry) return <>{children}</>;
  const q = encodeURIComponent(`${entry.term} graphic design`);

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="cursor-help border-b border-dotted border-fd-muted-foreground bg-transparent p-0 font-[inherit] text-inherit hover:border-fd-foreground">
          {children}
        </PopoverTrigger>
        <PopoverContent aria-label={`Definition: ${entry.term}`} sideOffset={8} className="block max-h-[min(70dvh,var(--available-height))] w-[min(24rem,calc(100vw-1rem))] overflow-y-auto rounded-2xl p-4 text-sm font-normal">
            <div className="mb-2 flex items-start justify-between gap-3">
              <div className="text-base font-semibold">{entry.term}</div>
              <Button variant="ghost" size="icon-sm" onClick={() => setOpen(false)} aria-label="Close definition" className="-mr-1 -mt-1 text-lg">
                ×
              </Button>
            </div>
            <p className="my-1.5 leading-relaxed">{entry.def}</p>
            <p className="my-1.5 leading-relaxed">
              <span className="font-semibold">Remember: </span>
              {entry.remember}
            </p>
            <p className="my-1.5 leading-relaxed text-fd-muted-foreground">
              <span className="font-semibold text-fd-foreground">Example: </span>
              {entry.example}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <a
                href={`https://www.google.com/search?q=${q}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                Search Google ↗
              </a>
              <Link
                href="/reference/glossary"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                Full glossary
              </Link>
            </div>
        </PopoverContent>
      </Popover>
    </>
  );
}
