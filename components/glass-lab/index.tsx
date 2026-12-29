'use client';

/*
 * The glass lab: one locked set, seen as a ray-traced camera picture and as a 3D diagram.
 * Readers change it with switches and sliders only, and tap the picture to follow a ray.
 */
import * as React from 'react';
import { CAMERA, DEFAULTS, FRAME, cameraRay, quads, trace, type Params } from '../../lib/glass/engine';
import { createRenderer, type View } from './gl';
import { SCENE_VIEWS, SceneView, type Angles } from './scene-view';

const VIEWS: Record<string, View> = {
  Bottle: { x: 0, y: CAMERA.y, halfH: FRAME.halfH },
  Wall: { x: -2.65, y: 4.5, halfH: 1.1 },
  Shoulder: { x: -2.1, y: 7.7, halfH: 1.5 },
  Base: { x: -1.7, y: 1.0, halfH: 1.7 },
};
const PROBE = { x: -2.85, y: 4.5 };

function Choice<V extends string>({ label, options, value, onChange }: { label: string; options: [V, string][]; value: V; onChange: (v: V) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className="w-20 shrink-0 text-[12px] font-semibold">{label}</span>
      <div className="flex flex-1 gap-1">
        {options.map(([v, l]) => (
          <button key={v} type="button" onClick={() => onChange(v)} aria-pressed={v === value}
            className={`flex-auto rounded-md border px-1.5 py-1 text-[12px] font-semibold ${v === value ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`}>
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step = 1, shown, onChange }: { label: string; value: number; min: number; max: number; step?: number; shown: string; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="flex justify-between text-[12px] font-semibold"><span>{label}</span><span className="tabular-nums text-fd-muted-foreground">{shown}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-8 w-full accent-fd-foreground" />
    </label>
  );
}

export function GlassLab() {
  const [p, setP] = React.useState<Params>(DEFAULTS);
  const [viewName, setViewName] = React.useState('Bottle');
  const [probe, setProbe] = React.useState(PROBE);
  const [angles, setAngles] = React.useState<Angles>(SCENE_VIEWS['3/4']);
  const [failed, setFailed] = React.useState(false);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const renderer = React.useRef<ReturnType<typeof createRenderer>>(null);
  const [width, setWidth] = React.useState(0);
  const set = React.useMemo(() => quads(p), [p]);
  const view = VIEWS[viewName];
  const change = <K extends keyof Params>(k: K, v: Params[K]) => setP((old) => ({ ...old, [k]: v }));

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
    // A quick coarse picture while a slider moves, then a sharp one.
    const sharp = Math.min(640, Math.round(width * Math.min(window.devicePixelRatio || 1, 2)));
    size(Math.min(220, sharp));
    renderer.current.render(set, view, 1);
    const later = window.setTimeout(() => { size(sharp); renderer.current?.render(set, view, 6); }, 220);
    return () => window.clearTimeout(later);
  }, [set, view, width]);

  const result = React.useMemo(() => {
    const { o, d } = cameraRay(probe.x, probe.y);
    return trace(o, d, set);
  }, [set, probe]);

  // Where the light seen at the tapped point comes from, grouped by card.
  const sources = React.useMemo(() => {
    const by = new Map<string, number>();
    for (const path of result.paths) by.set(path.end, (by.get(path.end) ?? 0) + path.weight);
    return [...by].sort((a, b) => b[1] - a[1]).filter(([, w]) => w >= 0.05).slice(0, 2);
  }, [result]);

  const tap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const k = (2 * view.halfH) / r.height;
    setProbe({ x: view.x + (e.clientX - r.left - r.width / 2) * k, y: view.y - (e.clientY - r.top - r.height / 2) * k });
  };

  const mark = {
    left: `${50 + ((probe.x - view.x) / (2 * view.halfH * FRAME.aspect)) * 100}%`,
    top: `${50 - ((probe.y - view.y) / (2 * view.halfH)) * 100}%`,
  };
  const marked = Math.abs(probe.x - view.x) < view.halfH * FRAME.aspect && Math.abs(probe.y - view.y) < view.halfH;
  const srgb = Math.round(255 * (result.radiance <= 0.0031308 ? 12.92 * result.radiance : 1.055 * Math.min(1, result.radiance) ** (1 / 2.4) - 0.055));
  const bright = p.field === 'bright';

  const preset = (Object.keys(SCENE_VIEWS) as (keyof typeof SCENE_VIEWS)[]).find((k) => SCENE_VIEWS[k][0] === angles[0] && SCENE_VIEWS[k][1] === angles[1]) ?? '';

  return (
    <figure className="not-prose my-5 rounded-xl border border-fd-border bg-fd-card" data-glass-lab>
      <div className="border-b border-fd-border px-3 py-2 text-[12px] font-bold">Glass lab: empty round bottle, ray-traced</div>
      {/* Picture and diagram stay in view while the reader moves the controls below. */}
      <div className="sticky z-10 border-b border-fd-border bg-fd-card p-2" style={{ top: 'var(--fd-docs-row-3, var(--fd-docs-row-1, 0px))' }}>
        <div className="mx-auto flex max-w-[640px] items-stretch justify-center gap-2">
          <div className="relative shrink-0" style={{ width: `min(55%, ${46 * FRAME.aspect}svh)` }}>
            <canvas ref={canvas} onClick={tap} role="img" aria-label="Camera view of the glass bottle. Tap to follow a ray." className="block w-full cursor-crosshair rounded-lg bg-black" style={{ aspectRatio: `${FRAME.aspect}` }} />
            {marked && (
              <span aria-hidden className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#f59e0b] shadow-[0_0_0_1px_#000]" style={mark} />
            )}
          </div>
          <div className="relative min-w-0 flex-1">
            <div className="absolute inset-0">
              <SceneView set={set} paths={result.paths} angles={angles} onTurn={setAngles} />
            </div>
          </div>
        </div>
        <p className="m-0 mt-1.5 min-h-[2.6em] text-center text-[12px] leading-snug" role="status">
          <span className="font-semibold" style={{ color: '#d97706' }}>○</span> Grey {srgb}/255. Light from: {sources.map(([name, w]) => `${name} ${Math.round(w * 100)}%`).join(', ') || 'several faint paths'}
        </p>
      </div>
      {failed && <p className="m-0 px-3 pt-2 text-[12px] font-semibold">This browser cannot run the 3D render (WebGL 2 is missing). The diagram and the ray readout still work.</p>}
      <div className="mx-auto max-w-[520px] space-y-2 p-3">
        <Choice label="Lighting" value={p.field} onChange={(v) => change('field', v)} options={[['bright', 'Bright field'], ['dark', 'Dark field']]} />
        <Slider label={bright ? 'White card size' : 'Black card size'} value={p.card} min={1} max={6} step={0.05} shown={`${p.card.toFixed(2)} × bottle`} onChange={(v) => change('card', v)} />
        <Choice label="Side strips" value={p.side} onChange={(v) => change('side', v)} options={[['off', 'None'], ['black', 'Black'], ['white', 'White']]} />
        {p.side !== 'off' && <Slider label="Strip position" value={p.sideAngle} min={30} max={150} shown={p.sideAngle < 80 ? `${p.sideAngle}° behind` : p.sideAngle > 100 ? `${p.sideAngle}° in front` : `${p.sideAngle}° beside`} onChange={(v) => change('sideAngle', v)} />}
        <Choice label="Front softbox" value={p.face ? 'on' : 'off'} onChange={(v) => change('face', v === 'on')} options={[['off', 'Off'], ['on', 'On']]} />
        {p.face && <Slider label="Softbox size" value={p.faceSize} min={1} max={14} step={0.5} shown={`${p.faceSize} cm`} onChange={(v) => change('faceSize', v)} />}
        <Choice label="Zoom picture" value={viewName} onChange={setViewName} options={Object.keys(VIEWS).map((v) => [v, v])} />
        <Choice label="Diagram view" value={preset} onChange={(v) => v && setAngles(SCENE_VIEWS[v])} options={Object.keys(SCENE_VIEWS).map((v) => [v as keyof typeof SCENE_VIEWS, v])} />
      </div>
      <figcaption className="border-t border-fd-border px-3 py-2 text-[12px] leading-snug text-fd-muted-foreground">
        Tap the picture to follow another point: the diagram shows its three strongest paths, traced back from the camera (amber, then blue, then pink). Drag the diagram sideways to turn your view; nothing in the set moves. A simulation, not a photograph: a perfect bottle with no table, dirt or lens flare. The diagram draws the camera closer and cuts off very large cards.
      </figcaption>
    </figure>
  );
}
