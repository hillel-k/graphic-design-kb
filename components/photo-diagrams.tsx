'use client';

/*
 * Original diagrams for the Product Photography slice.
 * The geometry (mirror angles, shadow edges) is computed, not drawn by eye.
 * Principles from Hunter, Biver & Fuqua, "Light: Science and Magic", 5th ed.
 */

import * as React from 'react';

const LIGHT = '#f59e0b';
const CAM = '#38bdf8';
const OK = '#10b981';

type P = [number, number];
const pts = (...p: P[]) => p.map((q) => q.join(',')).join(' ');

function Frame({ title, note, children }: { title: string; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <figure className="not-prose my-5 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <div className="border-b border-fd-border px-3 py-2 text-[12px] font-bold">{title}</div>
      <div className="p-3">{children}</div>
      {note ? <figcaption className="border-t border-fd-border px-3 py-2 text-[12px] leading-snug text-fd-muted-foreground">{note}</figcaption> : null}
    </figure>
  );
}

function Svg({ h, label, children }: { h: number; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 340 ${h}`} role="img" aria-label={label} className="mx-auto block w-full max-w-[520px]" style={{ fontSize: 11 }}>
      {children}
    </svg>
  );
}

const T = ({ x, y, children, anchor = 'middle' }: { x: number; y: number; children: React.ReactNode; anchor?: 'start' | 'middle' | 'end' }) => (
  <text x={x} y={y} textAnchor={anchor} fill="currentColor">{children}</text>
);

const Camera = ({ x, y }: { x: number; y: number }) => (
  <g>
    <rect x={x - 11} y={y - 8} width="22" height="16" rx="3" fill={CAM} />
    <circle cx={x} cy={y} r="4" fill="#0c4a6e" />
  </g>
);

function Slider({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="mt-2 flex items-center gap-2 text-[12px]">
      <span className="w-28 shrink-0 font-semibold">{label}</span>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="min-w-0 flex-1 accent-fd-foreground" />
    </label>
  );
}

function Toggle<V extends string>({ options, value, onChange }: { options: [V, string][]; value: V; onChange: (v: V) => void }) {
  return (
    <div className="mb-2 flex flex-wrap gap-1.5">
      {options.map(([v, l]) => (
        <button key={v} type="button" onClick={() => onChange(v)} aria-pressed={v === value}
          className={`rounded-md border px-2.5 py-1 text-[12px] font-semibold ${v === value ? 'border-fd-foreground bg-fd-foreground text-fd-background' : 'border-fd-border bg-fd-background'}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

export function DecisionPath() {
  const steps: [string, string, string][] = [
    ['1', 'What is the surface?', 'matte, glossy, mirror, transparent, textured'],
    ['2', 'Which reflection tells the viewer that?', 'diffuse = colour and tone · direct = gloss and metal'],
    ['3', 'Where is the family of angles?', 'put the light inside it, or keep it out'],
    ['4', 'How big must the light be?', 'highlight size and shadow edge'],
    ['5', 'What shows the volume?', 'direction, fill, black cards, falloff'],
    ['6', 'What is stealing attention?', 'stray reflections, flare, horizon, hot spots'],
  ];
  return (
    <Frame title="The order of decisions">
      <ol className="m-0 list-none space-y-1.5 p-0">
        {steps.map(([n, q, a]) => (
          <li key={n} className="flex gap-2.5 rounded-lg border border-fd-border p-2">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fd-foreground text-[12px] font-bold text-fd-background">{n}</span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold">{q}</span>
              <span className="block text-[11.5px] text-fd-muted-foreground">{a}</span>
            </span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

export function ThreeReflections() {
  const panel = (x0: number, title: string, out: P[], color: string, sub: string) => (
    <g>
      <T x={x0 + 55} y={14}>{title}</T>
      <rect x={x0 + 5} y={100} width="100" height="7" fill="currentColor" opacity="0.35" />
      <line x1={x0 + 15} y1={40} x2={x0 + 55} y2={100} stroke={LIGHT} strokeWidth="3" />
      {out.map(([dx, dy], i) => (
        <line key={i} x1={x0 + 55} y1={100} x2={x0 + 55 + dx} y2={100 + dy} stroke={color} strokeWidth={out.length > 1 ? 1.5 : 3} strokeDasharray={color === CAM ? '5 3' : undefined} />
      ))}
      <T x={x0 + 55} y={124}>{sub}</T>
    </g>
  );
  const fan: P[] = [-75, -50, -25, 0, 25, 50, 75].map((a) => [52 * Math.sin((a * Math.PI) / 180), -52 * Math.cos((a * Math.PI) / 180)]);
  return (
    <Frame title="Three ways a surface sends light back" note="Amber = incoming light. Dashed blue = polarized glare: same mirror angle, dimmer, and a polarizing filter can remove it (ch. 3).">
      <Svg h={132} label="Diffuse reflection leaves in all directions; direct and polarized direct reflection leave at the mirror angle">
        {panel(2, 'Diffuse', fan, OK, 'every direction')}
        {panel(115, 'Direct', [[40, -60]], LIGHT, 'one mirror angle')}
        {panel(228, 'Polarized', [[40, -60]], CAM, 'mirror angle, dim')}
      </Svg>
    </Frame>
  );
}

/* Side view. A flat glossy surface from x=A to x=B at y=SY. */
export function FamilyOfAnglesLab() {
  const [lx, setLx] = React.useState(200);
  const [size, setSize] = React.useState(30);
  const [dist, setDist] = React.useState<'near' | 'far'>('far');
  const SY = 200, A = 150, B = 200, LY = 55;
  const C: P = dist === 'near' ? [247, 120] : [318, 40];
  // Where the camera's ray, mirrored at surface point x, crosses the light's height.
  const hit = (x: number) => x - ((C[0] - x) * (SY - LY)) / (SY - C[1]);
  const famL = hit(A), famR = hit(B);
  // Surface point that mirrors a light at (x, LY) into the camera.
  const back = (x: number) => (x * (SY - C[1]) + C[0] * (SY - LY)) / (SY - C[1] + SY - LY);
  const l1 = lx - size / 2, l2 = lx + size / 2;
  const s1 = Math.max(A, back(l1)), s2 = Math.min(B, back(l2));
  const lit = Math.max(0, s2 - s1) / (B - A);
  const verdict = lit === 0 ? 'No highlight: the light is outside the family.' : lit > 0.99 ? 'Whole surface reflects: the light fills the family.' : `Highlight covers about ${Math.round(lit * 100)}% of the surface.`;
  return (
    <Frame title="Move the light: in or out of the family of angles (side view)" note="Shaded wedge = family of angles. It is set by the camera and the surface, not by the light. Try “Camera near”: the wedge gets wider. Slide the light left until it enters the wedge.">
      <Toggle options={[['far', 'Camera far'], ['near', 'Camera near']]} value={dist} onChange={setDist} />
      <Svg h={222} label={verdict}>
        <polygon points={pts([A, SY], [famL, LY], [famR, LY], [B, SY])} fill={LIGHT} opacity="0.14" />
        <line x1={A} y1={SY} x2={C[0]} y2={C[1]} stroke={CAM} strokeWidth="1" strokeDasharray="3 3" />
        <line x1={B} y1={SY} x2={C[0]} y2={C[1]} stroke={CAM} strokeWidth="1" strokeDasharray="3 3" />
        <rect x={A} y={SY} width={B - A} height="9" fill="currentColor" opacity="0.4" />
        {lit > 0 && <rect x={s1} y={SY - 2} width={s2 - s1} height="11" fill={LIGHT} />}
        <rect x={l1} y={LY - 9} width={size} height="9" rx="2" fill={LIGHT} />
        <T x={lx} y={LY - 15}>light</T>
        <Camera x={C[0]} y={C[1]} />
        <T x={C[0]} y={C[1] - 13}>camera</T>
        <T x={(A + B) / 2} y={220}>glossy surface</T>
      </Svg>
      <Slider label="Light position" value={lx} min={5} max={300} onChange={setLx} />
      <Slider label="Light size" value={size} min={8} max={220} onChange={setSize} />
      <p className="m-0 mt-2 text-[13px] font-semibold" role="status">{verdict}</p>
    </Frame>
  );
}

/* Side view: a light of width `size` at height h above an object edge casts a shadow. */
export function ShadowSizeLab() {
  const [size, setSize] = React.useState(20);
  const [height, setHeight] = React.useState(150);
  const FY = 215, OX = 170, OY = 165; // floor, object top edge
  const LY = FY - height;
  const cast = (lx: number) => OX + ((OX - lx) * (FY - OY)) / (OY - LY);
  const a = cast(90 - size / 2), b = cast(90 + size / 2);
  const umbra = Math.max(OX, Math.min(a, b)), edge = Math.max(a, b);
  const soft = edge - umbra;
  const verdict = soft < 14 ? 'Hard edge' : soft < 45 ? 'Soft edge' : 'Very soft edge';
  return (
    <Frame title="Shadow edge = how big the light looks from the subject (side view)" note="Dark = no part of the light reaches it. Gradient = part of the light reaches it: that is the soft edge. Bigger or closer light, wider gradient (ch. 2 and 5).">
      <Svg h={235} label={`${verdict} shadow`}>
        <defs>
          <linearGradient id="pen" x1="0" x2="1"><stop offset="0" stopColor="#64748b" stopOpacity="1" /><stop offset="1" stopColor="#64748b" stopOpacity="0.05" /></linearGradient>
        </defs>
        <line x1={90 - size / 2} y1={LY} x2={a} y2={FY} stroke={LIGHT} strokeWidth="1" />
        <line x1={90 + size / 2} y1={LY} x2={b} y2={FY} stroke={LIGHT} strokeWidth="1" />
        <rect x={90 - size / 2} y={LY - 8} width={size} height="8" rx="2" fill={LIGHT} />
        <rect x={OX - 26} y={OY} width="26" height={FY - OY} fill="currentColor" opacity="0.5" />
        <rect x="10" y={FY} width="320" height="2" fill="currentColor" opacity="0.3" />
        <rect x={OX} y={FY + 2} width={umbra - OX} height="9" fill="#64748b" />
        <rect x={umbra} y={FY + 2} width={soft} height="9" fill="url(#pen)" />
        <T x={OX - 13} y={OY - 5}>object</T>
      </Svg>
      <Slider label="Light size" value={size} min={4} max={110} onChange={setSize} />
      <Slider label="Light distance" value={height} min={80} max={180} onChange={setHeight} />
      <p className="m-0 mt-2 text-[13px] font-semibold" role="status">{verdict}</p>
    </Frame>
  );
}

export function ShapeLightPlan() {
  return (
    <Frame title="Starting plan for a bottle or tube" note="Top view: one large source on one side, black card on the other. Side view: light above and slightly behind, so the shadow falls under and in front (ch. 5, figs. 5.9–5.13, 5.18).">
      <Svg h={340} label="Top view and side view of a key light, black card, white card and camera">
        <T x={8} y={14} anchor="start">Top view</T>
        <circle cx="170" cy="75" r="18" fill="currentColor" opacity="0.5" />
        <rect x="55" y="35" width="14" height="80" rx="3" fill={LIGHT} />
        <T x={62} y={130}>soft box</T>
        <rect x="262" y="40" width="7" height="70" fill="#111" stroke="currentColor" />
        <T x={266} y={130}>black card</T>
        <Camera x={170} y={155} />
        <T x={170} y={182}>camera</T>
        <line x1="10" y1="195" x2="330" y2="195" stroke="currentColor" opacity="0.2" />
        <T x={8} y={212} anchor="start">Side view</T>
        <path d="M 35 232 Q 40 312 100 312 L 250 312" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
        <rect x="128" y="250" width="30" height="62" rx="6" fill="currentColor" opacity="0.5" />
        <ellipse cx="166" cy="313" rx="24" ry="4" fill="#64748b" />
        <g transform="rotate(14 105 225)"><rect x="70" y="219" width="70" height="12" rx="3" fill={LIGHT} /></g>
        <T x={160} y={222} anchor="start">light above, a bit behind</T>
        <rect x="245" y="295" width="34" height="6" transform="rotate(-25 262 298)" fill="#f8fafc" stroke="currentColor" />
        <T x={262} y={325}>white card</T>
        <Camera x={305} y={270} />
        <T x={176} y={330} anchor="start">shadow</T>
      </Svg>
    </Frame>
  );
}

export function GoboPlan() {
  return (
    <Frame title="Shade the top so it does not melt into white (side view)" note="The overhead light brightens both the top of the subject and the white table. A small gobo takes light off the top only (ch. 9, figs. 9.13–9.15).">
      <Svg h={190} label="Overhead light, a small gobo, the subject on a white surface">
        <rect x="90" y="10" width="150" height="14" rx="3" fill={LIGHT} />
        <T x={165} y={42}>light</T>
        <rect x="128" y="70" width="46" height="6" fill="#111" stroke="currentColor" />
        <T x={180} y={76} anchor="start">gobo</T>
        <polygon points={pts([128, 76], [174, 76], [176, 112], [128, 112])} fill="#64748b" opacity="0.22" />
        <circle cx="151" cy="125" r="17" fill="currentColor" opacity="0.5" />
        <path d="M 127 165 L 135 140 H 167 L 175 165 Z" fill="currentColor" opacity="0.5" />
        <rect x="20" y="165" width="300" height="4" fill="#f8fafc" stroke="currentColor" strokeOpacity="0.4" />
        <rect x="56" y="115" width="6" height="50" fill="#111" stroke="currentColor" />
        <T x={59} y={108}>black card</T>
        <Camera x={300} y={120} />
        <T x={170} y={186}>white table</T>
      </Svg>
    </Frame>
  );
}

export function GlassFields() {
  const [mode, setMode] = React.useState<'bright' | 'dark'>('bright');
  const bright = mode === 'bright';
  return (
    <Frame title="Bright field or dark field (top view)" note="The sides of a round glass mirror what is at the limit of its family of angles (marked L). Those two places decide the edge line (ch. 7, figs. 7.3–7.7).">
      <Toggle options={[['bright', 'Bright field: dark edges'], ['dark', 'Dark field: bright edges']]} value={mode} onChange={setMode} />
      <Svg h={230} label={bright ? 'White background no wider than the frame; black at the limits L' : 'Black card inside a large light; light at the limits L'}>
        <rect x="30" y="20" width="280" height="14" fill={bright ? '#111' : LIGHT} stroke="currentColor" strokeOpacity="0.5" />
        <rect x="100" y="20" width="140" height="14" fill={bright ? '#f8fafc' : '#111'} stroke="currentColor" strokeOpacity="0.5" />
        <T x={170} y={14}>{bright ? 'white, only as wide as the frame' : 'black card, only as wide as the frame'}</T>
        <line x1="170" y1="200" x2="100" y2="34" stroke={CAM} strokeDasharray="4 3" />
        <line x1="170" y1="200" x2="240" y2="34" stroke={CAM} strokeDasharray="4 3" />
        <line x1="143" y1="135" x2="55" y2="34" stroke={LIGHT} strokeWidth="1.5" />
        <line x1="197" y1="135" x2="285" y2="34" stroke={LIGHT} strokeWidth="1.5" />
        <T x={52} y={52}>L</T>
        <T x={290} y={52}>L</T>
        <circle cx="170" cy="135" r="27" fill="none" stroke={bright ? 'currentColor' : LIGHT} strokeWidth="4" />
        <T x={170} y={139}>glass</T>
        <Camera x={170} y={200} />
        <T x={170} y={224}>camera</T>
      </Svg>
    </Frame>
  );
}

export function LiquidCard() {
  return (
    <Frame title="The hidden card that keeps a liquid bright (top view)" note="A card cut to the bottle’s shadow sits behind it, lit on its own, never showing past the glass edges (ch. 7, figs. 7.22–7.23).">
      <Svg h={200} label="Camera, liquid bottle, hidden white card behind it, and a light for the card">
        <rect x="30" y="14" width="280" height="10" fill="currentColor" opacity="0.3" />
        <T x={170} y={40}>scene background</T>
        <rect x="143" y="70" width="54" height="7" fill="#f8fafc" stroke="currentColor" />
        <T x={205} y={76} anchor="start">shaped card</T>
        <circle cx="170" cy="112" r="30" fill="#b45309" fillOpacity="0.45" stroke="currentColor" />
        <T x={170} y={116}>liquid</T>
        <circle cx="62" cy="108" r="9" fill={LIGHT} />
        <line x1="68" y1="102" x2="145" y2="75" stroke={LIGHT} strokeWidth="1.5" />
        <T x={62} y={130}>card light</T>
        <Camera x={170} y={174} />
        <T x={170} y={198}>camera</T>
      </Svg>
    </Frame>
  );
}

/* Rays leave the camera, bounce off a circle, and show what each point of it mirrors. */
export function RoundMetal() {
  const C: P = [170, 232], O: P = [170, 115], R = 42;
  const rays = [-78, -55, -30, 0, 30, 55, 78].map((deg) => {
    const t = (deg * Math.PI) / 180;
    const n: P = [Math.sin(t), Math.cos(t)];
    const p: P = [O[0] + R * n[0], O[1] + R * n[1]];
    const d: P = [p[0] - C[0], p[1] - C[1]];
    const len = Math.hypot(d[0], d[1]);
    const u: P = [d[0] / len, d[1] / len];
    const dot = u[0] * n[0] + u[1] * n[1];
    const r: P = [u[0] - 2 * dot * n[0], u[1] - 2 * dot * n[1]];
    return { p, e: [p[0] + 105 * r[0], p[1] + 105 * r[1]] as P, front: dot < 0 };
  }).filter((q) => q.front);
  return (
    <Frame title="A round mirror sees almost the whole room (top view)" note="Each amber line shows where one point of the sphere looks. They fan out to the sides and behind, and the centre one points straight back at the camera (ch. 6, fig. 6.30).">
      <Svg h={250} label="Rays from the camera reflect off a sphere in nearly every direction">
        {rays.map((q, i) => (
          <g key={i}>
            <line x1={C[0]} y1={C[1]} x2={q.p[0]} y2={q.p[1]} stroke={CAM} strokeWidth="1" strokeDasharray="3 3" />
            <line x1={q.p[0]} y1={q.p[1]} x2={q.e[0]} y2={q.e[1]} stroke={LIGHT} strokeWidth="1.5" />
          </g>
        ))}
        <circle cx={O[0]} cy={O[1]} r={R} fill="currentColor" opacity="0.45" />
        <Camera x={C[0]} y={C[1]} />
        <T x={225} y={236} anchor="start">camera</T>
      </Svg>
    </Frame>
  );
}

/* Side view: front face and top face of a box each have their own family. */
export function BoxFamilies() {
  const C: P = [300, 55];
  // Front face is x=190 (faces +x), y 135..205. Top face is y=135, x 110..190.
  const reflect = (p: P, axis: 'x' | 'y', len: number): P => {
    const d: P = [C[0] - p[0], C[1] - p[1]];
    const r: P = axis === 'x' ? [d[0], -d[1]] : [-d[0], d[1]];
    const k = len / Math.hypot(r[0], r[1]);
    return [p[0] + r[0] * k, p[1] + r[1] * k];
  };
  const floor = (p: P): P => {
    const d: P = [C[0] - p[0], p[1] - C[1]];
    const k = (205 - p[1]) / d[1];
    return [p[0] + d[0] * k, 205];
  };
  return (
    <Frame title="A box has one family per visible face (side view)" note="Amber = what the top mirrors. Green = what the front mirrors: the table in front of the box. That is why a black card there cleans up the front (ch. 5, figs. 5.19 and 5.23).">
      <Svg h={240} label="Two families of angles for a box: top face looks up and back, front face looks down onto the table">
        <polygon points={pts([110, 135], reflect([110, 135], 'y', 140), reflect([190, 135], 'y', 140), [190, 135])} fill={LIGHT} opacity="0.22" />
        <polygon points={pts([190, 135], floor([190, 136]), floor([190, 176]), [190, 176])} fill={OK} opacity="0.3" />
        <rect x="110" y="135" width="80" height="70" fill="currentColor" opacity="0.45" />
        <rect x="20" y="205" width="315" height="3" fill="currentColor" opacity="0.35" />
        <line x1="190" y1="135" x2={C[0]} y2={C[1]} stroke={CAM} strokeDasharray="3 3" />
        <line x1="110" y1="135" x2={C[0]} y2={C[1]} stroke={CAM} strokeDasharray="3 3" />
        <line x1="190" y1="176" x2={C[0]} y2={C[1]} stroke={CAM} strokeDasharray="3 3" />
        <Camera x={C[0]} y={C[1]} />
        <T x={55} y={60}>top family</T>
        <T x={262} y={228}>front family hits the table</T>
        <T x={150} y={172}>box</T>
      </Svg>
    </Frame>
  );
}

export function TextureRake() {
  const [mode, setMode] = React.useState<'rake' | 'top'>('rake');
  const rake = mode === 'rake';
  const bumps = [70, 120, 170, 220];
  return (
    <Frame title="The same bumps under two lights (side view)" note="Matte, light surface: rake a small light so each bump gets a lit side and a shadow. Black glossy surface: no diffuse light to work with, so use a large source in the family of angles instead (ch. 4).">
      <Toggle options={[['rake', 'Raking, small'], ['top', 'Overhead, large']]} value={mode} onChange={setMode} />
      <Svg h={150} label={rake ? 'A low small light leaves a shadow behind each bump' : 'A large overhead light reaches both sides of each bump'}>
        {rake ? <circle cx="18" cy="92" r="8" fill={LIGHT} /> : <rect x="60" y="14" width="230" height="12" rx="3" fill={LIGHT} />}
        {rake && <line x1="26" y1="93" x2="120" y2="100" stroke={LIGHT} strokeDasharray="4 3" />}
        <rect x="30" y="120" width="290" height="10" fill="currentColor" opacity="0.4" />
        {bumps.map((x) => (
          <g key={x}>
            {rake && <polygon points={pts([x + 14, 104], [x + 46, 120], [x + 14, 120])} fill="#111" opacity="0.75" />}
            <path d={`M ${x - 16} 120 Q ${x} 88 ${x + 16} 120 Z`} fill="currentColor" opacity="0.4" />
            <path d={rake ? `M ${x - 16} 120 Q ${x - 8} 104 ${x} 104` : `M ${x - 11} 111 Q ${x} 97 ${x + 11} 111`} fill="none" stroke={LIGHT} strokeWidth="3" />
          </g>
        ))}
      </Svg>
    </Frame>
  );
}
