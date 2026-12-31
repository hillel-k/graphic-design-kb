'use client';

/* One search box for the Library: type loosely ("packshot blue"), or browse menu › value. */
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronRight, Search, X } from 'lucide-react';
import { Button } from './ui/button';
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from './ui/command';

export type Group = { id: string; label: string; options: string[] };
/** The values picked, by group. Any of one group's values will do; every group must agree. */
export type Picked = Record<string, string[]>;
export type Searchable = { values: Record<string, string[]>; text: string };

/** Lower case, no accents, straight apostrophes. */
export const fold = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase();

/** The words typed. A final "s" is dropped so that "packshots" finds "Packshot". */
const wordsOf = (q: string) =>
  fold(q).split(/[\s,+]+/).filter(Boolean).map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w));

/** Whether one of the text's words starts with this word. */
const starts = (text: string, word: string) => {
  for (let i = text.indexOf(word); i >= 0; i = text.indexOf(word, i + 1)) {
    if (i === 0 || !/[a-z0-9]/.test(text[i - 1])) return true;
  }
  return false;
};

export function matches(e: Searchable, picked: Picked, query: string) {
  return (
    Object.entries(picked).every(([g, vs]) => !vs.length || vs.some((v) => e.values[g]?.includes(v))) &&
    wordsOf(query).every((w) => starts(e.text, w))
  );
}

export default function LibrarySearch({ groups, entries, picked, query, onChange, results, placeholder = 'packshot blue, dark model…', label = 'Search the library', tools, own = [] }: {
  groups: Group[];
  entries: Searchable[];
  picked: Picked;
  query: string;
  onChange: (picked: Picked, query: string) => void;
  results: string;
  placeholder?: string;
  label?: string;
  /** Controls set on their own row, between the box and the count. */
  tools?: ReactNode;
  /** Groups whose choice already shows on one of those controls, so they get no chip. */
  own?: string[];
}) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // Once the box has scrolled away, a phone keeps a button at the bottom left that goes back to it.
  const [away, setAway] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setAway(!e.isIntersecting && e.boundingClientRect.top < 0));
    seen.observe(box.current!);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);

  const words = wordsOf(query);
  const has = (g: string, v: string) => picked[g]?.includes(v) ?? false;

  /** How many things there would be with this value picked as well. */
  const count = (g: string, v: string, q: string) => {
    const next = { ...picked, [g]: [v] };
    return entries.reduce((n, e) => n + (matches(e, next, q) ? 1 : 0), 0);
  };

  /** The words of the search that do not name this value: they stay in the box once it is picked. */
  const left = (g: Group, v: string) => {
    const name = fold(`${g.label} ${v}`);
    return query.split(/[\s,+]+/).filter((w) => w && !wordsOf(w).every((x) => starts(name, x))).join(' ');
  };

  const toggle = (g: Group, v: string) => {
    const now = picked[g.id] ?? [];
    onChange({ ...picked, [g.id]: now.includes(v) ? now.filter((x) => x !== v) : [...now, v] }, left(g, v));
    // Close, so the chip and the pictures it leaves are in view.
    setOpen(false);
    input.current?.blur();
  };

  // Every menu and value that answers to one of the typed words.
  const found = words.length
    ? groups.flatMap((g) =>
        g.options
          .map((v) => ({ g, v, hits: words.filter((w) => starts(fold(`${g.label} ${v}`), w)).length }))
          .filter((o) => o.hits > 0)
          .map((o) => ({ ...o, n: count(g.id, o.v, left(g, o.v)) }))
          .filter((o) => o.n > 0),
      )
        // Those naming the most typed words come first.
        .sort((a, b) => b.hits - a.hits)
    : [];

  const row = (g: Group, v: string, n: number, path: boolean) => (
    <CommandItem key={`${g.id}:${v}`} value={`${g.id}:${v}`} data-checked={has(g.id, v)} onSelect={() => toggle(g, v)} className="min-h-10">
      {path && (
        <>
          <span className="text-fd-muted-foreground">{g.label}</span>
          <ChevronRight className="size-3! text-fd-muted-foreground" aria-hidden />
        </>
      )}
      <span className="min-w-0 truncate">{v}</span>
      <span className="ms-auto text-xs tabular-nums text-fd-muted-foreground">{n}</span>
    </CommandItem>
  );

  const chosen = groups.flatMap((g) => (picked[g.id] ?? []).map((v) => ({ g, v })));
  const chips = chosen.filter(({ g }) => !own.includes(g.id));

  return (
    <div ref={box} className="space-y-2" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {/* The words filter here, not inside Command: it only lists what it is given. */}
      <Command shouldFilter={false} label={label} className="h-auto border border-fd-border p-0 **:data-[slot=command-input-wrapper]:p-0 **:data-[slot=input-group]:h-11! **:data-[slot=input-group]:border-0 **:data-[slot=input-group]:bg-transparent">
        <CommandInput
          ref={input}
          value={query}
          onValueChange={(q) => {
            onChange(picked, q);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          placeholder={placeholder}
          enterKeyHint="search"
          className="text-base"
        />
        {open && (
          <CommandList className="max-h-[45vh]">
            {words.length ? (
              <>
                <CommandEmpty>No menu matches. The pictures below still follow what you type.</CommandEmpty>
                {found.map((o) => row(o.g, o.v, o.n, true))}
              </>
            ) : (
              groups.map((g) => (
                <Fragment key={g.id}>
                  <CommandItem value={g.id} aria-expanded={menu === g.id} onSelect={() => setMenu(menu === g.id ? '' : g.id)} className="min-h-10 font-semibold [&>svg:last-child]:hidden">
                    {g.label}
                    <ChevronRight className={`ms-auto text-fd-muted-foreground ${menu === g.id ? 'rotate-90' : ''}`} aria-hidden />
                  </CommandItem>
                  {menu === g.id && (
                    <div className="ps-3">
                      {g.options.map((v) => {
                        const n = count(g.id, v, query);
                        return n > 0 || has(g.id, v) ? row(g, v, n, false) : null;
                      })}
                    </div>
                  )}
                </Fragment>
              ))
            )}
          </CommandList>
        )}
      </Command>

      {tools}

      {/* The count and what narrows it, small and quiet under the controls. */}
      <div className="flex min-h-8 flex-wrap items-center gap-2 text-xs text-fd-muted-foreground">
        <span className="tabular-nums">{results}</span>
        {chips.map(({ g, v }) => (
          <Button key={`${g.id}:${v}`} variant="secondary" onClick={() => toggle(g, v)} aria-label={`Remove ${g.label}: ${v}`} className="h-8 gap-1 rounded-full px-3 text-xs">
            <span className="text-fd-muted-foreground">{g.label}</span>
            {v}
            <X className="size-3 text-fd-muted-foreground" aria-hidden />
          </Button>
        ))}
        {(query || chosen.length > 0) && (
          <Button variant="link" onClick={() => onChange({}, '')} className="ms-auto h-8 px-0 text-xs">
            Clear all
          </Button>
        )}
      </div>

      {away && (
        <Button variant="outline" onClick={() => input.current?.focus()} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-30 min-h-11 rounded-full bg-fd-card px-4 shadow-lg sm:hidden">
          <Search className="size-4" aria-hidden />
          Search
        </Button>
      )}
    </div>
  );
}
