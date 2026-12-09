'use client';

import { useEffect, useState } from 'react';

export interface ChecklistGroup {
  heading: string;
  items: string[];
}

export function InteractiveChecklist({
  storageKey,
  groups,
}: {
  storageKey: string;
  groups: ChecklistGroup[];
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);

  const total = groups.reduce((acc, g) => acc + g.items.length, 0);
  const completed = Object.values(checked).filter(Boolean).length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`gd-kb-checklist:${storageKey}`);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      // Ignore storage errors
    } finally {
      setLoaded(true);
    }
  }, [storageKey]);

  function toggle(key: string) {
    setChecked((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(`gd-kb-checklist:${storageKey}`, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  function resetAll() {
    setChecked({});
    try {
      localStorage.removeItem(`gd-kb-checklist:${storageKey}`);
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <div className="my-6 space-y-6">
      {/* Progress Bar Card */}
      <div className="rounded-xl border border-fd-border bg-fd-card p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-fd-foreground">
              Verification Progress: {loaded ? completed : 0} / {total} ({loaded ? pct : 0}%)
            </div>
            <div className="text-[11px] text-fd-muted-foreground">
              Tick items as you verify — saved automatically in your browser (works offline).
            </div>
          </div>
          <button
            type="button"
            onClick={resetAll}
            disabled={completed === 0}
            className="rounded-md border border-fd-border bg-fd-background px-3 py-1.5 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent disabled:opacity-40"
          >
            Reset
          </button>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-fd-muted">
          <div
            className="h-full rounded-full bg-fd-primary transition-all duration-200"
            style={{ width: `${loaded ? pct : 0}%` }}
          />
        </div>
      </div>

      {/* Checklist Groups */}
      {groups.map((group, gi) => (
        <div
          key={group.heading}
          className="overflow-hidden rounded-xl border border-fd-border bg-fd-card"
        >
          <div className="border-b border-fd-border bg-fd-muted/40 px-4 py-2.5 text-xs font-semibold text-fd-foreground">
            {group.heading}
          </div>
          <ul className="m-0 divide-y divide-fd-border list-none p-0">
            {group.items.map((item, ii) => {
              const id = `${gi}-${ii}`;
              const isChecked = !!checked[id];
              return (
                <li key={id} className="m-0 p-0">
                  <label className="flex cursor-pointer items-start gap-3 px-4 py-3 text-sm transition-colors hover:bg-fd-muted/40">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggle(id)}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-fd-primary"
                    />
                    <span
                      className={
                        isChecked
                          ? 'text-fd-muted-foreground line-through'
                          : 'text-fd-foreground'
                      }
                    >
                      {item}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
