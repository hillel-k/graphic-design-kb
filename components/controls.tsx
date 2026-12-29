'use client';

/* The site's controls, built on the shadcn components in ./ui. */
import * as React from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Toggle } from './ui/toggle';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';

const PRESSED = 'aria-pressed:bg-fd-primary aria-pressed:text-fd-primary-foreground aria-pressed:hover:bg-fd-primary';

/** A row of buttons with exactly one chosen. */
export function Choice<V extends string | number | boolean>({ options, value, onChange, wrap, disabled, className = '', 'aria-label': label }: {
  options: readonly (readonly [V, React.ReactNode, boolean?])[];
  value: V | null;
  onChange: (v: V) => void;
  /** Long lists: separate buttons that wrap, in place of one joined bar. */
  wrap?: boolean;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}) {
  return (
    <ToggleGroup
      variant="outline"
      spacing={wrap ? 1.5 : 0}
      disabled={disabled}
      aria-label={label}
      value={value === null ? [] : [String(value)]}
      onValueChange={(picked) => {
        const found = options.find(([v]) => String(v) === picked[0]);
        if (found) onChange(found[0]);
      }}
      className={`${wrap ? 'w-full flex-wrap' : 'w-full'} ${className}`}
    >
      {options.map(([v, text, off]) => (
        <ToggleGroupItem key={String(v)} value={String(v)} disabled={off} className={`${wrap ? '' : 'min-w-0 flex-1'} h-auto min-h-9 whitespace-normal px-2 py-1 text-[12px] font-semibold ${PRESSED}`}>
          {text}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

/** A single on/off button. */
export function Press({ on, onChange, className = '', ...props }: { on: boolean; onChange: () => void } & Omit<React.ComponentProps<typeof Toggle>, 'pressed' | 'onPressedChange' | 'onChange'>) {
  return <Toggle variant="outline" pressed={on} onPressedChange={onChange} className={`h-auto min-h-8 px-2.5 py-1 text-[12px] font-semibold ${PRESSED} ${className}`} {...props} />;
}

export function Range({ value, onChange, onCommit, className = '', ...props }: {
  value: number;
  onChange: (v: number) => void;
  onCommit?: () => void;
  min: number;
  max: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}) {
  return (
    <Slider
      value={[value]}
      onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : (v as number))}
      onValueCommitted={onCommit}
      className={`py-2 ${className}`}
      {...props}
    />
  );
}

export function Pick({ value, onChange, options, all, 'aria-label': label }: { value: string; onChange: (v: string) => void; options: string[]; all: string; 'aria-label': string }) {
  const items = [{ value: '', label: all }, ...options.map((o) => ({ value: o, label: o }))];
  return (
    <Select items={items} value={value} onValueChange={(v) => onChange((v as string | null) ?? '')}>
      <SelectTrigger aria-label={label} className="min-w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((i) => (
          <SelectItem key={i.value} value={i.value}>
            {i.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/**
 * The full-screen panel of the games and quizzes. The caller renders it only while open.
 * Back and Escape stay with the caller; pass onEscape where it has no key handler of its own.
 */
export function FullScreen({ onEscape, modal = true, className = '', style, children, ...props }: React.ComponentProps<typeof DialogContent> & { onEscape?: () => void; modal?: boolean }) {
  const handled = React.useRef<Event | null>(null);
  return (
    <Dialog
      open
      modal={modal}
      disablePointerDismissal
      onOpenChange={(_, details) => {
        if (details.reason !== 'escape-key') return;
        // Let the key reach the caller's own handlers, and the picture viewer on top.
        details.allowPropagation();
        // The same key press reports twice: from the panel and from the document.
        if (handled.current === details.event) return;
        handled.current = details.event;
        onEscape?.();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className={`top-0 left-0 flex h-dvh w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-fd-background p-0 text-base text-fd-foreground ring-0 sm:max-w-none ${className}`}
        style={{ zIndex: 1000, ...style }}
        {...props}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}
