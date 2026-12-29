'use client';

/*
 * The glass lab: one locked set, seen as a ray-traced camera picture and as a 3D diagram.
 * Step one of the lessons: the flacon and the lighting, nothing else.
 */
import * as React from 'react';
import { CAMERA, DEFAULTS, FRAME, scene, type Params } from '../../lib/glass/engine';
import { createRenderer } from './gl';
import { SceneView } from './scene-view';

const VIEW = { x: 0, y: CAMERA.y, halfH: FRAME.halfH };
const SAMPLES = 40; // per pixel along edges and fine detail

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
        <canvas ref={canvas} role="img" aria-label="Camera view of an empty glass bottle" className="block h-auto shrink-0 self-start rounded-lg bg-black" style={{ aspectRatio: `${FRAME.aspect}`, width: `min(55%, ${56 * FRAME.aspect}svh)` }} />
        <div className="relative min-w-0 flex-1">
          <div className="absolute inset-0">
            <SceneView set={set.quads} />
          </div>
        </div>
      </div>
      {failed && <p className="m-0 px-3 text-[12px] font-semibold">This browser cannot run the 3D render (WebGL 2 with float buffers is missing). The diagram still works.</p>}
      <div className="mx-auto max-w-[520px] space-y-2 p-3">
        <div className="flex gap-1.5">
          {([['bright', 'Bright field'], ['dark', 'Dark field']] as const).map(([v, label]) => (
            <button key={v} type="button" onClick={() => change('field', v)} aria-pressed={v === p.field}
              className={`flex-1 rounded-md border px-2 py-1 text-[12px] font-semibold ${v === p.field ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`}>
              {label}
            </button>
          ))}
        </div>
        <label className="block">
          <span className="flex justify-between text-[12px] font-semibold"><span>{bright ? 'White card size' : 'Black card size'}</span><span className="tabular-nums text-fd-muted-foreground">{p.card.toFixed(2)} × bottle</span></span>
          <input type="range" min={1} max={6} step={0.05} value={p.card} onChange={(e) => change('card', Number(e.target.value))} className="h-8 w-full accent-fd-foreground" />
        </label>
      </div>
      <figcaption className="border-t border-fd-border px-3 py-2 text-[12px] leading-snug text-fd-muted-foreground">
        A simulation of a perfect empty bottle. Around it the ground is left clean, as in a finished packshot, while the glass still reflects and bends the cards shown on the right. Drag the diagram sideways to turn your view.
      </figcaption>
    </figure>
  );
}
