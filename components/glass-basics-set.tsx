'use client';

/*
 * The set behind the packshot basics, drawn in 3D from the numbers scripts/glass/packshot.py builds
 * it with (cm, y up, the camera looks toward -z). Drag sideways to turn it.
 */
import * as React from 'react';

export type Piece = 'lamp' | 'under' | 'cards' | 'front';
type V3 = [number, number, number];
type Face = { key: string; piece?: Piece; name?: string; on: boolean; fill: string; alpha: number; pts: V3[] };

const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: V3): V3 => { const n = Math.hypot(...a); return [a[0] / n, a[1] / n, a[2] / n]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const rect = (c: V3, u: V3, v: V3, w: number, h: number): V3[] =>
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(add(c, u, (i * w) / 2), v, (j * h) / 2));

const BACK = -40, BEND = 10, CAP_Y = 7.42;
// The sheet is 120 cm wide and 75 cm high; it is drawn cut down so the bottle stays readable.
const HALF_W = 32, TOP = 36, FRONT = 30;
// The camera really stands 164 cm away, the softboxes 55 and 60. All are pulled in for the drawing;
// the softboxes shrink by the same factor, so the cap sees them at the same angle.
const CAM: V3 = [0, 4.93, 40], NEAR = 0.55;

function softbox(toward: V3, along: V3, dist: number, w: number, h: number): V3[] {
  const out = unit(toward);
  const v = unit(add(along, out, -dot(along, out)));
  return rect(add([0, CAP_Y, 0], out, dist), cross(v, out), v, w, h);
}

function faces(back: number, glossy: boolean, under: boolean, cards: boolean, front: boolean): Face[] {
  const list: Face[] = [];
  const strip = (key: string, a: [number, number], b: [number, number]) => // a, b: (z, y) across the width
    list.push({ key, on: true, fill: '#e2e8f0', alpha: glossy ? 0.75 : 0.45, pts: [[-HALF_W, a[1], a[0]], [HALF_W, a[1], a[0]], [HALF_W, b[1], b[0]], [-HALF_W, b[1], b[0]]] });
  if (glossy) {
    strip('table', [FRONT, 0], [BACK, 0]);
    strip('wall', [BACK, 0], [BACK, TOP]);
  } else {
    const bend: [number, number][] = Array.from({ length: 7 }, (_, i) => { const a = ((Math.PI / 2) * i) / 6; return [BACK + BEND - BEND * Math.sin(a), BEND - BEND * Math.cos(a)]; });
    const line: [number, number][] = [[FRONT, 0], ...bend, [BACK, TOP]];
    line.slice(1).forEach((p, i) => strip(`sheet${i}`, line[i], p));
  }
  const ahead = unit([0, 6 - 17.4, BACK + 20]);
  list.push({ key: 'lamp', piece: 'lamp', name: 'Back lamp', on: back > 0, fill: '#fde047', alpha: 0.95, pts: rect([0, 17.4, -20], [1, 0, 0], cross([1, 0, 0], ahead), back || 50, 4) });
  list.push({ key: 'under', piece: 'under', name: 'Under lamp', on: under && !glossy, fill: '#fb923c', alpha: 0.95, pts: [[-10, -6, FRONT], [10, -6, FRONT], [10, -10, -13], [-10, -10, -13]] });
  for (const s of [-1, 1])
    list.push({ key: `card${s}`, piece: 'cards', name: s < 0 ? 'Black card' : undefined, on: cards, fill: '#020617', alpha: 0.95, pts: [[s * 15, 0, -6.5], [s * 15, 0, 1], [s * 15, 5.5, 1], [s * 15, 5.5, -6.5]] });
  list.push({ key: 'key', piece: 'front', name: 'Softbox L', on: front, fill: '#bae6fd', alpha: 0.55, pts: softbox([-0.653, 0.752, 0.09], [0.83, 0.74, -0.17], 55 * NEAR, 25.9 * NEAR, 62.2 * NEAR) });
  list.push({ key: 'fill', piece: 'front', name: 'Softbox R', on: front, fill: '#bae6fd', alpha: 0.55, pts: softbox([0.7, 0.6, 0.52], [-0.4, 1.16, -0.3], 60 * NEAR, 36 * NEAR, 66 * NEAR) });
  return list;
}

const VIEWS: [string, number, number][] = [['3/4', -28, 26], ['Side', 89, 4], ['Top', 0, 89], ['Camera', 0, 3]];

const HEIGHT = 300, FONT = 12;

export function BasicsSet({ back, glossy, under, cards, front, focus }: { back: number; glossy: boolean; under: boolean; cards: boolean; front: boolean; focus: Piece | null }) {
  const [[yaw, pitch], setAngles] = React.useState<[number, number]>([-28, 26]);
  const [width, setWidth] = React.useState(360);
  const svg = React.useRef<SVGSVGElement>(null);
  const drag = React.useRef<{ x: number; yaw: number } | null>(null);
  React.useEffect(() => {
    const watch = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    watch.observe(svg.current!);
    return () => watch.disconnect();
  }, []);

  const a = (yaw * Math.PI) / 180, b = (pitch * Math.PI) / 180;
  const turn = ([x, y, z]: V3): V3 => {
    const xr = x * Math.cos(a) - z * Math.sin(a), zr = x * Math.sin(a) + z * Math.cos(a);
    return [xr, -(y * Math.cos(b) - zr * Math.sin(b)), y * Math.sin(b) + zr * Math.cos(b)];
  };
  const all = faces(back, glossy, under, cards, front);

  // Fit what is drawn into the box, in screen pixels, so the text stays one readable size.
  const bounds = [...all.flatMap((f) => f.pts), CAM].map(turn);
  const xs = bounds.map((p) => p[0]), ys = bounds.map((p) => p[1]);
  const spanX = Math.max(...xs) - Math.min(...xs), spanY = Math.max(...ys) - Math.min(...ys);
  const k = Math.min((width - 24) / spanX, (HEIGHT - 40) / spanY);
  const ox = width / 2 - (k * (Math.max(...xs) + Math.min(...xs))) / 2;
  const oy = HEIGHT / 2 - (k * (Math.max(...ys) + Math.min(...ys))) / 2;
  const screen = (p: V3): [number, number] => { const t = turn(p); return [ox + k * t[0], oy + k * t[1]]; };
  const pts = (list: V3[]) => list.map((p) => screen(p).map((n) => n.toFixed(1)).join(',')).join(' ');
  const middle = (list: V3[]) => list.reduce((s, p) => add(s, p, 1 / list.length), [0, 0, 0] as V3);
  const depth = (f: Face) => turn(middle(f.pts))[2];

  // The sheet first, then the rest far to near; the small cards and the piece in question on top.
  const sheet = (f: Face) => !f.piece;
  const onTop = (f: Face) => f.piece === 'cards' || f.piece === focus;
  const sorted = [...all].sort((p, q) => Number(sheet(q)) - Number(sheet(p)) || Number(onTop(p)) - Number(onTop(q)) || depth(p) - depth(q));

  // Names in a column down each side, never overlapping, each tied to its piece by a line.
  const names = [
    ...all.filter((f) => f.name).map((f) => ({ name: f.name!, at: screen(middle(f.pts)), on: f.on, lit: f.piece === focus })),
    { name: 'Bottle', at: screen([0, 3, 0]), on: true, lit: false },
    { name: 'Camera', at: screen(CAM), on: true, lit: false },
  ].sort((p, q) => p.at[0] - q.at[0]);
  const half = Math.ceil(names.length / 2);
  const columns = [names.slice(0, half), names.slice(half)].flatMap((column, side) => {
    let last = 0;
    return column.sort((p, q) => p.at[1] - q.at[1]).map((n) => {
      const w = n.name.length * FONT * 0.6 + 12;
      const y = Math.min(HEIGHT - 12, Math.max(n.at[1], last + 24, 14));
      last = y;
      return { ...n, w, y, x: side ? width - w - 4 : 4, end: side ? width - w - 4 : w + 4 };
    });
  });

  const ring = (r: number, y: number) => Array.from({ length: 25 }, (_, i): V3 => [r * Math.cos((i / 24) * 2 * Math.PI), y, r * Math.sin((i / 24) * 2 * Math.PI)]);
  const cap = screen([0, CAP_Y, 0]), cam = screen(CAM);
  // The body seen from here: its two rings, joined at their widest points.
  const low = ring(2.85, 0.1).map(screen), high = ring(2.85, 5.77).map(screen);
  const byX = (p: [number, number], q: [number, number]) => p[0] - q[0];
  const l = [...low].sort(byX), h = [...high].sort(byX);
  const body = [l[0], h[0], h[h.length - 1], l[l.length - 1]];

  return (
    <div className="space-y-1">
      <svg ref={svg} width="100%" height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} role="img" aria-label="3D view of the set: bottle, lamps, cards, sheet and camera"
        className="block cursor-ew-resize select-none rounded-lg bg-[#1e293b]" style={{ touchAction: 'pan-y' }}
        onPointerDown={(e) => { drag.current = { x: e.clientX, yaw }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (drag.current) setAngles([drag.current.yaw - (e.clientX - drag.current.x) * 0.5, pitch]); }}
        onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}>
        {sorted.map((f) => (
          <polygon key={f.key} points={pts(f.pts)} fill={f.on ? f.fill : 'none'} fillOpacity={f.alpha} strokeLinejoin="round"
            stroke={f.piece && f.piece === focus ? '#22d3ee' : f.on ? (f.piece === 'cards' ? '#e2e8f0' : 'none') : '#94a3b8'}
            strokeWidth={f.piece && f.piece === focus ? 3 : 1.5} strokeDasharray={f.on ? undefined : '5 4'} />
        ))}
        <g fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1">
          <polygon points={body.map((p) => p.join(',')).join(' ')} />
          <polygon points={pts(ring(2.85, 0.1))} />
          <polygon points={pts(ring(2.85, 5.77))} fill="#7dd3fc" />
          <circle cx={cap[0]} cy={cap[1]} r={1.78 * k} fill="#7dd3fc" />
        </g>
        <rect x={cam[0] - 8} y={cam[1] - 6} width="16" height="12" rx="2" fill="#f8fafc" />
        {columns.map((n) => (
          <g key={n.name} opacity={n.on ? 1 : 0.5}>
            <line x1={n.end} y1={n.y} x2={n.at[0]} y2={n.at[1]} stroke={n.lit ? '#22d3ee' : '#cbd5e1'} strokeWidth="1" />
            <circle cx={n.at[0]} cy={n.at[1]} r="2.5" fill={n.lit ? '#22d3ee' : '#f8fafc'} />
            <rect x={n.x} y={n.y - 10} width={n.w} height="20" rx="5" fill={n.lit ? '#22d3ee' : '#f8fafc'} />
            <text x={n.x + n.w / 2} y={n.y + 4} textAnchor="middle" fontSize={FONT} fontWeight="600" fill="#0f172a" textDecoration={n.on ? undefined : 'line-through'}>{n.name}</text>
          </g>
        ))}
      </svg>
      <div className="flex gap-1">
        {VIEWS.map(([name, y, p]) => (
          <button key={name} type="button" onClick={() => setAngles([y, p])} aria-pressed={yaw === y && pitch === p}
            className={`min-h-8 flex-1 rounded-md border text-[12px] font-semibold ${yaw === y && pitch === p ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`}>
            {name}
          </button>
        ))}
      </div>
      <p className="m-0 text-[11px] leading-snug text-fd-muted-foreground">Drag to turn. Dashed and struck out means off. Camera and softboxes are drawn closer than they stand.</p>
    </div>
  );
}
