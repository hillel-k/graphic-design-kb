'use client';

/* A light wireframe of the same set the render view traces. Drag sideways to turn it. */
import * as React from 'react';
import { BOTTLE, CAMERA, OPAQUE, INNER, type Path, type Quad, type V3 } from '../../lib/glass/engine';

export const PATH_COLORS = ['#f59e0b', '#38bdf8', '#e879f9'];

/* Yaw and pitch of the viewer, in degrees. */
export const SCENE_VIEWS = { '3/4': [40, 28], Top: [0, 89], Side: [90, 4] } as const;
export type Angles = readonly [number, number];

/* Big cards and the distant camera are pulled in so the bottle stays readable. */
const LIMIT = 16, CAM_DRAWN = 24;

export function SceneView({ set, paths, angles: [yaw, pitch], onTurn }: { set: Quad[]; paths: Path[]; angles: Angles; onTurn: (a: Angles) => void }) {
  const drag = React.useRef<{ x: number; yaw: number } | null>(null);

  const a = (yaw * Math.PI) / 180, b = (pitch * Math.PI) / 180;
  const project = ([x, y, z]: V3): [number, number, number] => {
    const xr = x * Math.cos(a) - z * Math.sin(a), zr = x * Math.sin(a) + z * Math.cos(a);
    const up = (y - CAMERA.y) * Math.cos(b) - zr * Math.sin(b);
    const depth = (y - CAMERA.y) * Math.sin(b) + zr * Math.cos(b);
    const s = 5.1;
    return [xr * s, -up * s, depth];
  };
  const pt = (p: V3) => project(p).slice(0, 2).map((n) => n.toFixed(1)).join(',');
  const clamp = (v: number) => Math.max(-LIMIT, Math.min(LIMIT, v));
  const corner = (q: Quad, i: number, j: number): V3 => {
    const hu = Math.min(1, LIMIT / Math.hypot(...q.u)), hv = Math.min(1, LIMIT / Math.hypot(...q.v));
    return [0, 1, 2].map((k) => q.c[k] + i * hu * q.u[k] + j * hv * q.v[k]) as V3;
  };

  const ring = (r: number, y: number) => Array.from({ length: 37 }, (_, i) => pt([r * Math.cos((i / 36) * 2 * Math.PI), y, r * Math.sin((i / 36) * 2 * Math.PI)])).join(' ');
  const rings: [number, number][] = [[2.6, 0], [3, 0.4], [3, 7], [1.2, 8.4], [0.9, 9.2], [1.25, 9.2], [1.25, 11]];
  const meridians = Array.from({ length: 8 }, (_, i) => (i / 8) * 2 * Math.PI + 0.2);

  const cards = set
    .map((q) => ({ q, pts: [corner(q, -1, -1), corner(q, 1, -1), corner(q, 1, 1), corner(q, -1, 1)] }))
    // Far first. The wide backdrop always goes behind the card that lies on it.
    .sort((p, r) => Number(r.q.name.match(/surround|large/) != null) - Number(p.q.name.match(/surround|large/) != null) || project(p.q.c)[2] - project(r.q.c)[2]);

  const shown = (p: V3, i: number): V3 => (i === 0 ? [0, CAMERA.y, CAM_DRAWN] : [clamp(p[0]), Math.max(-12, Math.min(22, p[1])), Math.max(-20, Math.min(CAM_DRAWN, p[2]))]);
  /* Stop a ray where it leaves the drawn box, keeping its direction. */
  const trimmed = (points: V3[]) => {
    const out = points.map(shown);
    const last = points.length - 1, from = points[last - 1], to = points[last];
    let t = 1;
    for (const [k, lo, hi] of [[0, -LIMIT, LIMIT], [1, -12, 22], [2, -20, CAM_DRAWN]]) {
      const d = to[k] - from[k];
      if (to[k] > hi) t = Math.min(t, (hi - from[k]) / d);
      if (to[k] < lo) t = Math.min(t, (lo - from[k]) / d);
    }
    out[last] = [0, 1, 2].map((k) => from[k] + Math.max(0, t) * (to[k] - from[k])) as V3;
    return out;
  };

  const [cx, cy] = project([0, CAMERA.y, CAM_DRAWN]);

  // Fit the frame to what is drawn, so the diagram stays as large as its box allows.
  const drawn = [...cards.flatMap((c) => c.pts), [0, CAMERA.y, CAM_DRAWN] as V3, [0, -1, 0] as V3, [0, 11, 0] as V3].map(project);
  const xs = drawn.map((d) => d[0]), ys = drawn.map((d) => d[1]);
  const left = Math.min(Math.min(...xs) - 8, cx - 26), top = Math.min(...ys) - 8;
  const boxW = Math.max(...xs) + 8 - left, boxH = Math.max(...ys) + 18 - top;

  return (
      <svg
        viewBox={`${left} ${top} ${boxW} ${boxH}`}
        role="img"
        aria-label="3D view of the set: bottle, cards, camera and the path of the probed ray"
        className="block h-full w-full cursor-ew-resize rounded-lg bg-[#64748b]"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={(e) => { drag.current = { x: e.clientX, yaw }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (drag.current) onTurn([drag.current.yaw - (e.clientX - drag.current.x) * 0.5, pitch]); }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        {cards.map(({ q, pts }) => (
          <polygon key={q.name} points={pts.map(pt).join(' ')} fill={q.emit > 0.5 ? '#f8fafc' : '#111827'} fillOpacity={q.name.match(/surround|large/) ? 0.55 : 0.85} stroke="#0f172a" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
        <g fill="none" stroke="#fff" strokeOpacity="0.85">
          {rings.map(([r, y]) => <polyline key={`${r}-${y}`} points={ring(r, y)} vectorEffect="non-scaling-stroke" />)}
          {meridians.map((m) => (
            <g key={m}>
              {BOTTLE.filter((s) => s.type !== INNER).map((s, i) => (
                <line key={i} {...seg(pt([s.r0 * Math.cos(m), s.y0, s.r0 * Math.sin(m)]), pt([s.r1 * Math.cos(m), s.y1, s.r1 * Math.sin(m)]))} strokeOpacity={s.type === OPAQUE ? 0.5 : 0.6} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          ))}
        </g>
        {paths.slice(0, 3).map((p, i) => (
          <polyline key={i} points={trimmed(p.points).map(pt).join(' ')} fill="none" stroke={PATH_COLORS[i]} strokeWidth={i === 0 ? 2.4 : 1.6} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeOpacity={Math.max(0.55, Math.min(1, p.weight * 2))} />
        ))}
        <circle cx={cx} cy={cy} r={boxW / 40} fill="#38bdf8" stroke="#0c4a6e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <text x={cx} y={cy + boxW / 14} textAnchor="middle" fontSize={boxW / 18} fontWeight="700" fill="#fff">camera</text>
      </svg>
  );
}

const seg = (p: string, q: string) => {
  const [x1, y1] = p.split(','), [x2, y2] = q.split(',');
  return { x1, y1, x2, y2 };
};
