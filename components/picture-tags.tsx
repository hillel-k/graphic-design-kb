'use client';

/* The tags of the picture in the viewer: a button that opens them by kind, each a way into the
   Library. Always dark, like the viewer it sits in. */
import { ArrowUpRight, Tag } from 'lucide-react';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** `filter` is the Library's name for the group the value belongs to. */
export type PictureTag = { filter: 'type' | 'tag' | 'mood' | 'colour'; value: string };

const KINDS = [
  { filter: 'type', label: 'Shot' },
  { filter: 'tag', label: 'Subject' },
  { filter: 'mood', label: 'Mood' },
  { filter: 'colour', label: 'Colour' },
] as const;

/** A dot of each colour, so the name need not be read. */
const SWATCH: Record<string, string> = {
  White: '#fff', Black: '#000', Grey: '#8a8a8a', Beige: '#d9c6a5', Brown: '#7a5230', Red: '#c0392b',
  Pink: '#e78fb3', Orange: '#e67e22', 'Gold & yellow': '#d4af37', Green: '#3f8f4f', Blue: '#2f6fbf', Purple: '#7d4ba0',
};

export function PictureTags({ tags }: { tags: PictureTag[] }) {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" className="pointer-events-auto h-10 shrink-0 gap-2 rounded-full bg-white/10 px-4 text-xs text-white hover:bg-white/20 hover:text-white aria-expanded:bg-white aria-expanded:text-zinc-950 dark:hover:bg-white/20" />}>
        <Tag className="size-4" aria-hidden />
        Tags
      </PopoverTrigger>
      <PopoverContent side="top" align="end" sideOffset={8} className="w-[min(20rem,calc(100vw-2rem))] gap-4 bg-zinc-900 p-4 text-white ring-white/15">
        <p className="text-xs text-white/60">Tap a tag to see more like it in the Library.</p>
        {KINDS.map((kind) => {
          const mine = tags.filter((t) => t.filter === kind.filter);
          return (
            mine.length > 0 && (
              <div key={kind.filter} className="grid grid-cols-[4rem_1fr] items-start gap-2">
                <span className="flex h-10 items-center text-xs text-white/60">{kind.label}</span>
                <div className="flex flex-wrap gap-2">
                  {mine.map((t) => (
                    // A full load, so the Library reads the filter even when already on it.
                    <a key={t.value} href={`${BASE}/reference/library/?${new URLSearchParams({ [t.filter]: t.value })}`} className="flex h-10 items-center gap-2 rounded-full border border-white/15 px-3 text-xs text-white hover:bg-white/10">
                      {t.filter === 'colour' && <span aria-hidden className="size-3 rounded-full ring-1 ring-white/40" style={{ background: SWATCH[t.value] }} />}
                      {t.value}
                      <ArrowUpRight className="size-3 text-white/40" aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            )
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
