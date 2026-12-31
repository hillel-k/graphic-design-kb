'use client';

/* The one filter control: a button that shows what is chosen and opens the choices. */
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from './ui/dropdown-menu';

export function FilterMenu({ label, chosen = [], children }: { label: string; chosen?: string[]; children: ReactNode }) {
  return (
    <DropdownMenu>
      {/* Only a chosen name is shortened when room runs out; the menu's own name stays whole. */}
      <DropdownMenuTrigger render={<Button variant={chosen.length ? 'secondary' : 'outline'} className={`h-10 gap-2 px-3 ${chosen.length ? 'min-w-0 shrink' : ''}`} />}>
        <span className="truncate">{chosen.length === 1 ? chosen[0] : chosen.length ? `${label} · ${chosen.length}` : label}</span>
        <ChevronDown aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-60">{children}</DropdownMenuContent>
    </DropdownMenu>
  );
}
