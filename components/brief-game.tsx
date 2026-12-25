'use client';

import { useEffect, useRef, useState } from 'react';
import briefs from '@/lib/briefs.json';
import { ZoomableImage } from './lightbox';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const KEY = 'reverse-brief-v1';
const FIELDS = [
  ['idea', 'Your idea in one sentence'],
  ['hero', 'Hero: what is big, where is it'],
  ['light', 'Light'],
  ['colour', 'Colour'],
  ['prop', 'One prop or set element'],
] as const;
const TWISTS = [
  'One colour only, plus black and white.',
  'The product covers less than a fifth of the frame.',
  'No props at all. Light does the work.',
  'It must work as a square thumbnail on a phone.',
  'Hard light only, one source.',
  'A hand must be in the picture.',
  'Shoot it from directly above.',
  'Make it feel cheap to produce and expensive to look at.',
];

type Mode = 'think' | 'write';
type Answer = Partial<Record<(typeof FIELDS)[number][0] | 'twist', string>>;
type Saved = { mode: Mode; at: number; done: string[]; answers: Record<string, Answer> };
const START: Saved = { mode: 'think', at: 0, done: [], answers: {} };

const btn = 'min-h-11 rounded-xl border border-fd-border px-4 py-2 text-sm font-semibold hover:bg-fd-accent/50 disabled:opacity-40';
const main = 'min-h-11 rounded-xl bg-fd-primary px-4 py-2 text-sm font-semibold text-fd-primary-foreground disabled:opacity-40';

function Pic({ p, alt, small }: { p: { n: number | string }; alt: string; small?: boolean }) {
  return <ZoomableImage src={`${BASE}/images/brief/${p.n}.jpg`} alt={alt} className={`!my-0 h-auto w-full rounded-lg bg-white !object-contain ${small ? 'max-h-52' : 'max-h-[70vh]'}`} />;
}

export function BriefGame() {
  const [s, setS] = useState<Saved>(START);
  const [ready, setReady] = useState(false);
  const [hints, setHints] = useState(0);
  const [open, setOpen] = useState(false);
  const [twist, setTwist] = useState('');
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState('');
  const result = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open) result.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [open]);

  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) ?? 'null');
      if (v) setS({ ...START, ...v });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
  }, [s, ready]);

  if (!ready) return null;
  const at = s.at % briefs.length;
  const b = briefs[at];
  const answer = s.answers[b.key] ?? {};
  const credit = `© ${b.brand}`;

  const go = (step: number) => {
    setS((v) => ({ ...v, at: (at + step + briefs.length) % briefs.length }));
    setHints(0);
    setOpen(false);
    setTwist('');
    setCopied(false);
    setManual('');
    window.scrollTo({ top: 0 });
  };
  const reveal = () => {
    setOpen(true);
    setS((v) => ({ ...v, done: v.done.includes(b.key) ? v.done : [...v.done, b.key] }));
  };
  const write = (k: keyof Answer, value: string) => {
    setCopied(false);
    setS((v) => ({ ...v, answers: { ...v.answers, [b.key]: { ...v.answers[b.key], [k]: value } } }));
  };
  const copy = async () => {
    const text = [
      'Give me feedback on my idea for this brief.',
      `Brand: ${b.brand}`,
      `Product: ${b.product}`,
      `Message: ${b.say}`,
      `Limit: ${b.limit}`,
      ...FIELDS.map(([k, label]) => answer[k] && `${label}: ${answer[k]}`),
      twist && `Twist: ${twist}`,
      answer.twist && `My idea with the twist: ${answer.twist}`,
      open && `What the brand did: ${b.did}`,
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setManual(text);
    }
  };

  return (
    <div className="mt-4 grid gap-4">
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="How to play">
        {(
          [
            ['think', 'Just the brief'],
            ['write', 'Write my idea'],
          ] as const
        ).map(([m, label]) => (
          <button key={m} type="button" aria-pressed={s.mode === m} onClick={() => setS((v) => ({ ...v, mode: m }))} className={`${btn} aria-pressed:bg-fd-primary aria-pressed:text-fd-primary-foreground`}>
            {label}
          </button>
        ))}
      </div>

      <p className="text-xs text-fd-muted-foreground">
        Brief {at + 1} of {briefs.length} · {s.done.filter((k) => briefs.some((x) => x.key === k)).length} revealed{s.done.includes(b.key) ? ' · you have seen this one' : ''}
      </p>

      <section className="rounded-xl border border-fd-border bg-fd-card p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-fd-muted-foreground">{b.brand}</p>
        <h2 className="mt-1 text-lg font-bold leading-snug">{b.product}</h2>
        <dl className="mt-3 grid gap-2 text-sm">
          <div><dt className="font-semibold">Get this across</dt><dd>{b.say}</dd></div>
          <div><dt className="font-semibold">Make</dt><dd>One vertical key visual</dd></div>
          <div><dt className="font-semibold">Limit</dt><dd>{b.limit}</dd></div>
        </dl>
        <div className="mt-3">
          <Pic small p={b.pack} alt={`${b.brand}: packshot`} />
          <p className="mt-1 text-xs text-fd-muted-foreground">
            {credit} · packshot from the brand’s release, linked after the reveal
          </p>
        </div>
        <p className="mt-3 text-xs text-fd-muted-foreground">Rebuilt by us from what the brand published. The format and limit are ours. Not the real brief.</p>
      </section>

      {hints > 0 && (
        <ol className="grid gap-2 text-sm">
          {b.hints.slice(0, hints).map((h, i) => (
            <li key={h} className="rounded-xl border border-fd-border px-4 py-2"><span className="font-semibold">Hint {i + 1}.</span> {h}</li>
          ))}
        </ol>
      )}

      {s.mode === 'write' && (
        <div className="grid gap-3">
          {FIELDS.map(([k, label]) => (
            <label key={k} className="grid gap-1 text-sm font-semibold">
              {label}
              <textarea
                rows={k === 'idea' ? 2 : 1}
                value={answer[k] ?? ''}
                readOnly={open}
                onChange={(e) => write(k, e.target.value)}
                className="rounded-lg border border-fd-border bg-fd-background px-3 py-2 text-base font-normal read-only:text-fd-muted-foreground"
              />
            </label>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className={btn} disabled={hints >= b.hints.length} onClick={() => setHints((h) => h + 1)}>
          {hints >= b.hints.length ? 'No more hints' : `Hint (${b.hints.length - hints} left)`}
        </button>
        <button type="button" className={main} disabled={open || (s.mode === 'write' && !answer.idea?.trim())} onClick={reveal}>
          See what they did
        </button>
      </div>
      {s.mode === 'write' && !open && !answer.idea?.trim() && <p className="text-xs text-fd-muted-foreground">Write your idea sentence to unlock the reveal.</p>}

      {open && (
        <section ref={result} className="scroll-mt-20 rounded-xl border border-fd-border bg-fd-card p-4" aria-live="polite">
          <h3 className="font-bold">What they did</h3>
          <div className="mt-3 grid gap-3">
            {b.reveal.map((p) => (
              <Pic key={p.n} p={p} alt={`${b.brand}: ${b.name}`} />
            ))}
          </div>
          <p className="mt-1 text-xs text-fd-muted-foreground">
            {credit} · {b.name} ({b.year}) ·{' '}
            <a href={b.page} target="_blank" rel="noreferrer" className="underline">source</a>
          </p>
          <p className="mt-3 text-sm">{b.did} <span className="text-fd-muted-foreground">(our reading)</span></p>
          <ul className="mt-3 list-disc pl-5 text-sm">
            <li>Does the message read without words, in yours and in theirs?</li>
            <li>What did they solve that you did not?</li>
            <li>What do you have that they missed? A different idea can be just as good.</li>
          </ul>
        </section>
      )}

      {twist && (
        <label className="grid gap-2 rounded-xl border-2 border-fd-primary px-4 py-3 text-sm">
          <span><span className="font-semibold">Twist.</span> {twist} Same brief: what is your idea now?</span>
          {s.mode === 'write' && (
            <textarea rows={2} value={answer.twist ?? ''} onChange={(e) => write('twist', e.target.value)} className="rounded-lg border border-fd-border bg-fd-background px-3 py-2 text-base" />
          )}
        </label>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className={btn} onClick={() => setTwist(TWISTS.filter((t) => t !== twist)[Math.floor(Math.random() * (TWISTS.length - 1))])}>
          Add a twist
        </button>
        {s.mode === 'write' && (
          <button type="button" className={btn} disabled={!answer.idea?.trim()} onClick={copy}>
            {copied ? 'Copied' : 'Copy for feedback'}
          </button>
        )}
      </div>
      {manual && (
        <label className="grid gap-1 text-xs">
          Could not copy by itself. Select all of this and copy it.
          <textarea readOnly rows={8} value={manual} onFocus={(e) => e.target.select()} className="rounded-lg border border-fd-border bg-fd-background px-3 py-2 text-base" />
        </label>
      )}
      {s.mode === 'write' && <p className="text-xs text-fd-muted-foreground">Copy, then paste into a chat with Claude to get feedback. Your text stays on this device.</p>}

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className={btn} onClick={() => go(-1)}>← Previous</button>
        <button type="button" className={main} onClick={() => go(1)}>Next brief →</button>
      </div>
    </div>
  );
}
