'use client';

export type Pillar = 'print' | 'visual' | 'photo';

export interface ReadingEntry {
  url: string;
  title: string;
  pillar: Pillar;
  section?: string;
  scrollPct: number;
  updatedAt: number;
}

export interface ReadingProgressState {
  lastVisited?: ReadingEntry;
  lastByPillar: Partial<Record<Pillar, ReadingEntry>>;
  completed: string[];
}

const STORAGE_KEY = 'gd-kb:reading-progress:v1';
const COOKIE_KEY = 'gd_kb_last';
export const PROGRESS_EVENT = 'gd-kb-progress';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Pages that moved: old address -> new, so read ticks survive.
const MOVED: Record<string, string> = {
  '/visual/09-shoot-and-image-direction/writing-a-retouch-brief': '/reference/direction/writing-a-retouch-brief',
  '/visual/10-critique-and-judgement/running-and-surviving-a-crit': '/reference/direction/running-and-surviving-a-crit',
  '/visual/11-presenting-and-leading/selling-the-idea': '/reference/direction/selling-the-idea',
  '/visual/direction/writing-a-retouch-brief': '/reference/direction/writing-a-retouch-brief',
  '/visual/direction/running-and-surviving-a-crit': '/reference/direction/running-and-surviving-a-crit',
  '/visual/direction/selling-the-idea': '/reference/direction/selling-the-idea',
  '/visual/02-semiotics-and-luxury/visual-grammar-kress-van-leeuwen': '/reference/theory/visual-grammar-kress-van-leeuwen',
  '/visual/08-visual-culture-and-iconology/panofsky-reading-protocol': '/reference/theory/panofsky-reading-protocol',
};

export function normalizeKbUrl(rawUrl: string): string {
  let clean = rawUrl.trim();
  if (basePath && clean.startsWith(basePath)) {
    clean = clean.slice(basePath.length) || '/';
  }
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  return MOVED[clean] ?? (clean || '/');
}

/** The training game moved out of the pages, so it is no longer something to "continue reading". */
const isGame = (url: string) => url.includes('/luminance-game');

function writeCookie(entry?: ReadingEntry) {
  if (typeof document === 'undefined' || !entry) return;
  try {
    const payload = JSON.stringify({
      u: entry.url,
      t: entry.title.slice(0, 80),
      p: entry.pillar,
      s: entry.scrollPct,
      ts: entry.updatedAt,
    });
    document.cookie = `${COOKIE_KEY}=${encodeURIComponent(payload)}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors
  }
}

function readCookieFallback(): ReadingEntry | undefined {
  if (typeof document === 'undefined') return undefined;
  try {
    const match = document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${COOKIE_KEY}=`));
    if (!match) return undefined;
    const raw = decodeURIComponent(match.slice(COOKIE_KEY.length + 1));
    const parsed = JSON.parse(raw);
    if (!parsed?.u || !parsed?.t || !parsed?.p) return undefined;
    return {
      url: normalizeKbUrl(parsed.u),
      title: String(parsed.t),
      pillar: parsed.p === 'visual' || parsed.p === 'photo' ? parsed.p : 'print',
      scrollPct: typeof parsed.s === 'number' ? parsed.s : 0,
      updatedAt: typeof parsed.ts === 'number' ? parsed.ts : Date.now(),
    };
  } catch {
    return undefined;
  }
}

export function loadReadingProgress(): ReadingProgressState {
  if (typeof window === 'undefined') {
    return { lastByPillar: {}, completed: [] };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ReadingProgressState;
      const lastByPillar = Object.fromEntries(
        Object.entries(parsed.lastByPillar || {}).filter(([, e]) => e && !isGame(e.url)),
      ) as ReadingProgressState['lastByPillar'];
      const last = parsed.lastVisited && !isGame(parsed.lastVisited.url)
        ? parsed.lastVisited
        : Object.values(lastByPillar).sort((a, b) => b!.updatedAt - a!.updatedAt)[0];
      return {
        lastVisited: last ? { ...last, url: normalizeKbUrl(last.url) } : undefined,
        lastByPillar,
        completed: Array.isArray(parsed.completed)
          ? Array.from(new Set(parsed.completed.map(normalizeKbUrl))).filter((u) => !isGame(u))
          : [],
      };
    }
  } catch {
    // Fall back to cookie
  }

  const cookieEntry = readCookieFallback();
  if (cookieEntry && !isGame(cookieEntry.url)) {
    return {
      lastVisited: cookieEntry,
      lastByPillar: { [cookieEntry.pillar]: cookieEntry },
      completed: [],
    };
  }
  return { lastByPillar: {}, completed: [] };
}

function saveReadingProgress(state: ReadingProgressState) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
  writeCookie(state.lastVisited);
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: state }));
}

export function recordPageVisit(
  entry: Omit<ReadingEntry, 'updatedAt'>,
): ReadingProgressState {
  const state = loadReadingProgress();
  const normalizedUrl = normalizeKbUrl(entry.url);
  const existing = state.lastByPillar[entry.pillar];
  const samePage = existing?.url === normalizedUrl;
  const scrollPct = samePage
    ? Math.max(existing?.scrollPct ?? 0, entry.scrollPct)
    : entry.scrollPct;

  const updatedEntry: ReadingEntry = {
    ...entry,
    url: normalizedUrl,
    scrollPct: Math.min(100, Math.max(0, Math.round(scrollPct))),
    updatedAt: Date.now(),
  };

  const next: ReadingProgressState = {
    ...state,
    lastVisited: updatedEntry,
    lastByPillar: {
      ...state.lastByPillar,
      [entry.pillar]: updatedEntry,
    },
  };
  saveReadingProgress(next);
  return next;
}

export function setPageCompleted(
  rawUrl: string,
  isCompleted: boolean,
): ReadingProgressState {
  const state = loadReadingProgress();
  const url = normalizeKbUrl(rawUrl);
  const set = new Set(state.completed);
  if (isCompleted) {
    set.add(url);
  } else {
    set.delete(url);
  }
  const next: ReadingProgressState = {
    ...state,
    completed: Array.from(set),
  };
  saveReadingProgress(next);
  return next;
}

export function clearReadingProgress(): ReadingProgressState {
  const empty: ReadingProgressState = { lastByPillar: {}, completed: [] };
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
      document.cookie = `${COOKIE_KEY}=; path=/; max-age=0; SameSite=Lax`;
    } catch {
      // Ignore
    }
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: empty }));
  }
  return empty;
}
