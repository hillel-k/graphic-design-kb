'use client';

/* The one sort control for the picture walls: newest, oldest or shuffled. */
import { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from './ui/dropdown-menu';

const SORTS = ['Newest', 'Oldest', 'Random'] as const;
type Sort = (typeof SORTS)[number];

/** A repeatable shuffle: the same seed keeps each thing in its place while filters change. */
const chance = (text: string, seed: number) => {
  let h = seed;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 2654435761);
  return h >>> 0;
};

/** The sort chosen and what it does to a list that arrives newest first. */
export function useSort() {
  const [sort, setSort] = useState<Sort>('Newest');
  const [seed, setSeed] = useState(1);

  /** Picking Random again shuffles again. */
  const choose = (next: Sort) => {
    setSort(next);
    if (next === 'Random') setSeed(Math.floor(Math.random() * 2 ** 31));
  };

  const order = <T,>(newest: T[], key: (item: T) => string, date: (item: T) => string) => {
    // Oldest first, undated things still last.
    if (sort === 'Oldest') return [...newest.filter(date).reverse(), ...newest.filter((x) => !date(x))];
    if (sort === 'Random') return [...newest].sort((a, b) => chance(key(a), seed) - chance(key(b), seed));
    return newest;
  };

  return { sort, seed, choose, order };
}

export function SortMenu({ value, onChange }: { value: Sort; onChange: (next: Sort) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" className="ms-auto h-10 min-w-10 gap-2 px-3 text-fd-muted-foreground" />} aria-label={`Sort: ${value}`}>
        {/* On a phone the icon alone keeps the row on one line. */}
        <ArrowUpDown aria-hidden />
        <span className="max-sm:hidden">{value}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36">
        <DropdownMenuRadioGroup value={value}>
          {SORTS.map((o) => (
            <DropdownMenuRadioItem key={o} value={o} onClick={() => onChange(o)} closeOnClick className="min-h-9">
              {o}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
