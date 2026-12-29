'use client';

/*
 * Packshot basics: one round bottle, five switches. Every position is a path-traced picture of the
 * same set, rendered ahead by scripts/glass/lab-renders.py, so nothing here is approximated live.
 */
import * as React from 'react';
import { BasicsSet, type Piece } from './glass-basics-set';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const dir = `${basePath}/images/photography/glass`;

type Back = '0' | '50' | '90';
type Set = { back: Back; table: 'g' | 'm'; under: boolean; cards: boolean; front: boolean };
const FULL: Set = { back: '50', table: 'm', under: true, cards: true, front: true };

// What to watch when a switch moves: our own reading of these renders.
const WATCH: Record<keyof Set, string> = {
  back: 'Look through the middle of the bottle, then at the two side walls. The middle shows the background. The walls show what is out to the sides, so a longer lamp fades them and a shorter one greys them.',
  table: 'Look under the bottle and at its thick base. A glossy table mirrors the bottle. A matte one does not, and the base shows whatever the table is doing behind it.',
  under: 'Look only at the thick base. It shows the table behind the bottle, so light under the table turns it pale.',
  cards: 'Look at the sides of the base. A card only shows in glass that is aimed at it, and these add a little grey low down.',
  front: 'Look at the cap, then at the whole picture. The two softboxes make the bright windows on the cap, but they also put a large share of the light on the background and table: without them everything turns grey.',
};

const file = (s: Set) => `${dir}/lab/${s.back}-${s.table === 'g' ? 'g' : s.under ? 'u' : 'm'}-${+s.cards}-${+s.front}.webp`;

// The same switches with one piece taken away, to show what that piece adds.
const without = (s: Set, piece: Piece): Set | null => {
  if (piece === 'lamp') return s.back === '0' ? null : { ...s, back: '0' };
  if (piece === 'under') return s.table === 'm' && s.under ? { ...s, under: false } : null;
  if (piece === 'cards') return s.cards ? { ...s, cards: false } : null;
  return s.front ? { ...s, front: false } : null;
};
function Switch<V extends string | boolean>({ label, options, value, onChange, off, adds }: {
  label: string; options: [V, string][]; value: V; onChange: (v: V) => void; off?: boolean;
  adds?: { on: boolean; can: boolean; toggle: () => void };
}) {
  const button = (on: boolean) => `min-h-8 rounded-md border px-1.5 text-[12px] font-semibold disabled:opacity-40 ${on ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`;
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="w-full text-[12px] font-semibold sm:w-28">{label}</span>
      <div className="flex min-w-0 flex-1 gap-1">
        {options.map(([v, text]) => (
          <button key={text} type="button" disabled={off} onClick={() => onChange(v)} aria-pressed={v === value} className={`flex-1 ${button(v === value)}`}>
            {text}
          </button>
        ))}
      </div>
      {adds ? (
        <button type="button" disabled={!adds.can} onClick={adds.toggle} aria-pressed={adds.on} aria-label={`Show what ${label.toLowerCase()} adds`} className={`w-20 ${button(adds.on)}`}>
          Adds?
        </button>
      ) : <span className="w-20" />}
    </div>
  );
}

export function GlassBasics() {
  const [s, setS] = React.useState<Set>(FULL);
  const [last, setLast] = React.useState<keyof Set | null>(null);
  const [photo, setPhoto] = React.useState(false);
  const [adds, setAdds] = React.useState<Piece | null>(null);
  const change = <K extends keyof Set>(k: K, v: Set[K]) => { setS((old) => ({ ...old, [k]: v })); setLast(k); setPhoto(false); setAdds(null); };
  const other = adds && !photo ? without(s, adds) : null;
  const onOff: [boolean, string][] = [[false, 'Off'], [true, 'On']];
  const addsFor = (piece: Piece) => ({
    on: adds === piece && !!other, can: !!without(s, piece),
    toggle: () => { setAdds(adds === piece ? null : piece); setPhoto(false); },
  });

  return (
    <figure className="not-prose my-5 rounded-xl border border-fd-border bg-fd-card">
      <div className="border-b border-fd-border px-3 py-2 text-[12px] font-bold">Packshot basics: switch one thing at a time</div>
      <div className="grid gap-2 p-2 md:grid-cols-2 md:items-start">
        <div className="mx-auto w-full max-w-[520px]">
      {other ? (
        // The two pictures subtracted on the device, then brightened: black means no change.
        <div className="relative isolate mx-auto aspect-square w-full bg-black" style={{ filter: 'brightness(8)' }} role="img" aria-label="Where the picture changes when this piece is added">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={file(s)} alt="" className="absolute inset-0 h-full w-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={file(other)} alt="" className="absolute inset-0 h-full w-full mix-blend-difference" />
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo ? `${dir}/jo-malone-frangipani-flower.jpg` : file(s)} width={900} height={900}
          alt={photo ? 'Jo Malone London Frangipani Flower cologne, press photo' : 'Path-traced render of a round glass perfume bottle with the switches as set below'}
          className="mx-auto block aspect-square h-auto w-full bg-white" />
      )}
        </div>
        <BasicsSet back={Number(s.back)} glossy={s.table === 'g'} under={s.under} cards={s.cards} front={s.front} focus={other ? adds : null} />
      </div>
      <div className="mx-auto max-w-[560px] space-y-1.5 p-3">
        <Switch label="Background lamp" value={s.back} onChange={(v) => change('back', v)} options={[['0', 'Off'], ['50', '50 cm'], ['90', '90 cm']]} adds={addsFor('lamp')} />
        <Switch label="Table" value={s.table} onChange={(v) => change('table', v)} options={[['g', 'Glossy'], ['m', 'Matte']]} />
        <Switch label="Lamp under table" value={s.table === 'm' && s.under} onChange={(v) => change('under', v)} options={onOff} off={s.table === 'g'} adds={addsFor('under')} />
        <Switch label="Black cards" value={s.cards} onChange={(v) => change('cards', v)} options={onOff} adds={addsFor('cards')} />
        <Switch label="Front softboxes" value={s.front} onChange={(v) => change('front', v)} options={onOff} adds={addsFor('front')} />
        <p className="m-0 text-[11px] text-fd-muted-foreground">Adds? shows where that piece changes the picture, 8 times brighter. Black means no change.</p>
        <div className="flex gap-1">
          <button type="button" onClick={() => { setS(FULL); setLast(null); setPhoto(false); setAdds(null); }} className="min-h-9 flex-1 rounded-md border border-fd-border bg-fd-background text-[12px] font-semibold">Full set</button>
          <button type="button" onClick={() => { setPhoto((p) => !p); setAdds(null); }} aria-pressed={photo} className="min-h-9 flex-1 rounded-md border border-fd-border bg-fd-background text-[12px] font-semibold">{photo ? 'Back to our render' : 'Show the real photo'}</button>
        </div>
        <p aria-live="polite" className="m-0 min-h-16 text-[12px] leading-snug">{last ? WATCH[last] : 'Start from the full set. Switch one thing off, look at what changed, switch it back.'}</p>
      </div>
      <figcaption className="border-t border-fd-border px-3 py-2 text-[12px] leading-snug text-fd-muted-foreground">
        Our Blender renders, with an invented label. The notes under the switches are our reading of them. The exposure stays the same in every position. Real photo: Jo Malone London, Frangipani Flower cologne, © Jo Malone London, <a className="underline" href="https://prtimes.com/main/html/rd/p/000002833.000014431.html">press release on PR TIMES</a>, private study.
      </figcaption>
    </figure>
  );
}
