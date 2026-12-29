'use client';

/*
 * The glass lab: one locked set, seen as a ray-traced camera picture and as a 3D diagram.
 * The flacon, the backdrop, the card for the liquid and two side cards.
 */
import * as React from 'react';
import { CAMERA, DEFAULTS, FRAME, scene, type Params } from '../../lib/glass/engine';
import { createRenderer } from './gl';
import { SceneView } from './scene-view';

const VIEW = { x: 0, y: CAMERA.y, halfH: FRAME.halfH };
const SAMPLES = 40; // per pixel along edges and fine detail

function Choice<V extends string>({ label, options, value, onChange }: { label: string; options: [V, string][]; value: V; onChange: (v: V) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className="w-20 shrink-0 text-[12px] font-semibold">{label}</span>
      <div className="flex flex-1 gap-1">
        {options.map(([v, text]) => (
          <button key={v} type="button" onClick={() => onChange(v)} aria-pressed={v === value}
            className={`flex-1 rounded-md border px-1.5 py-1 text-[12px] font-semibold ${v === value ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export function GlassLab() {
  const [p, setP] = React.useState<Params>(DEFAULTS);
  const [failed, setFailed] = React.useState(false);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const renderer = React.useRef<ReturnType<typeof createRenderer>>(null);
  const [width, setWidth] = React.useState(0);
  const set = React.useMemo(() => scene(p), [p]);
  const change = <K extends keyof Params>(k: K, v: Params[K]) => setP((old) => ({ ...old, [k]: v }));
  const bright = p.field === 'bright';

  React.useEffect(() => {
    const el = canvas.current!;
    renderer.current = createRenderer(el);
    if (!renderer.current) setFailed(true);
    const watch = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    watch.observe(el);
    return () => { watch.disconnect(); renderer.current?.stop(); };
  }, []);

  React.useEffect(() => {
    const el = canvas.current!;
    if (!renderer.current || !width) return;
    const size = (w: number) => { el.width = w; el.height = Math.round(w / FRAME.aspect); };
    // A quick coarse picture while the slider moves, then a sharp one.
    const sharp = Math.min(800, Math.round(width * Math.min(window.devicePixelRatio || 1, 3)));
    size(Math.min(220, sharp));
    renderer.current.render(set, VIEW, 1);
    const later = window.setTimeout(() => { size(sharp); renderer.current?.render(set, VIEW, SAMPLES); }, 220);
    return () => window.clearTimeout(later);
  }, [set, width]);

  return (
    <figure className="not-prose my-5 rounded-xl border border-fd-border bg-fd-card" data-glass-lab>
      <div className="border-b border-fd-border px-3 py-2 text-[12px] font-bold">Glass lab: the flacon and the light</div>
      <div className="mx-auto flex max-w-[640px] items-stretch justify-center gap-2 p-2">
        <canvas ref={canvas} role="img" aria-label="Camera view of the glass bottle" className="block h-auto shrink-0 self-start rounded-lg bg-black" style={{ aspectRatio: `${FRAME.aspect}`, width: `min(55%, ${56 * FRAME.aspect}svh)` }} />
        <div className="relative min-w-0 flex-1">
          <div className="absolute inset-0">
            <SceneView set={set.quads} />
          </div>
        </div>
      </div>
      {failed && <p className="m-0 px-3 text-[12px] font-semibold">This browser cannot run the 3D render (WebGL 2 with float buffers is missing). The diagram still works.</p>}
      <div className="mx-auto max-w-[520px] space-y-2 p-3">
        <Choice label="Lighting" value={p.field} onChange={(v) => change('field', v)} options={[['bright', 'Bright field'], ['dark', 'Dark field']]} />
        <Choice label="Bottle" value={p.liquid} onChange={(v) => change('liquid', v)} options={[['none', 'Empty'], ['amber', 'Filled']]} />
        {p.liquid !== 'none' && <Choice label="Card behind" value={p.hidden ? 'on' : 'off'} onChange={(v) => change('hidden', v === 'on')} options={[['off', 'Off'], ['on', 'On']]} />}
        <Choice label="Side cards" value={p.side} onChange={(v) => change('side', v)} options={[['off', 'None'], ['white', 'White'], ['black', 'Black']]} />
        <label className="block">
          <span className="flex justify-between text-[12px] font-semibold"><span>{bright ? 'White card size' : 'Black card size'}</span><span className="tabular-nums text-fd-muted-foreground">{p.card.toFixed(2)} × bottle</span></span>
          <input type="range" min={1} max={6} step={0.05} value={p.card} onChange={(e) => change('card', Number(e.target.value))} className="h-8 w-full accent-fd-foreground" />
        </label>
      </div>
      <figcaption className="border-t border-fd-border px-3 py-2 text-[12px] leading-snug text-fd-muted-foreground">
        A simulation of Alglass's Ronde Bouillotte 100 ml, its outline taken from the maker's drawing; wall thickness, bore and cap are our estimates, and the screw thread is left off. The card behind a filled bottle follows Light: Science and Magic, ch. 7: the shape of the bottle, right behind it, not showing past the glass. Around the bottle the ground is left clean, as in a finished packshot, while the glass still reflects and bends the cards shown on the right. Drag the diagram sideways to turn your view.
      </figcaption>
    </figure>
  );
}
