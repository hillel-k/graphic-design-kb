"""A catalogue packshot of the Ronde 100 ml in Cycles, built as a studio could build it.
Room, lit white backdrop and table, two soft lights, two black flags, the filled bottle with
pump, dip tube, label and cap. Every light is a surface you can see in the saved .blend.
Nothing is retouched after the render. The label and brand are invented. Units cm, y up.

pip install bpy numpy pillow   then   python scripts/glass/packshot.py out_dir width samples
Writes packshot.png, scene.png (the set seen from the side, labelled) and scene.blend.
BOTTLE=blossom shoots the round bottle of blossom.py instead, framed square like its reference.
"""
import json, math, os, subprocess, sys
import bpy, bmesh, numpy as np
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT, WIDTH, SAMPLES = os.path.abspath(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
os.makedirs(OUT, exist_ok=True)
CAM_Y, CAM_Z, HALF_H = 7.4, 60.0, 9.4

# The bottle's profile is the one the lab's engine uses.
NODE = "import * as E from './lib/glass/engine.ts'; console.log(JSON.stringify({ b: E.BOTTLE, wet: E.WET_TOP, fill: E.FILL, ior: E.IOR, liq: E.LIQUID_IOR, bore: E.BORE }))"
E = json.loads(subprocess.run(['node', '--input-type=module', '-e', NODE], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
BLOSSOM = os.environ.get('BOTTLE') == 'blossom'
ASPECT = 0.8
if BLOSSOM:
    import blossom as B
    E.update(b=B.segments(), wet=B.FILL, fill=B.FILL)
    CAM_Y, HALF_H, ASPECT = B.FRAME_Y, B.FRAME_HALF_H, 1.0
    CAM_Z = B.CAMERA_Z
# A level camera: for the round bottle it sits at the body's middle and the lens is raised to frame.
EYE_Y = B.CAMERA_Y if BLOSSOM else CAM_Y
# The round bottle's set, one entry per piece; 0 takes a lamp or the cards away. TUNE='{"lamp": 30}'
# overrides one value for a try. Lengths in cm from the bottle, brightness as radiance (1 = white).
#   lamp    strip lamp behind the bottle, aimed at the background; length: how long it is
#   depth   background's distance behind the bottle
#   table   'opal': one matt translucent white sheet, curving from background to table; 'acrylic': a glossy table
#   opal    share of the light the sheet sends back, share it lets through
#   under   lamp below the table; under_w half its width, under_z its back end, under_y and
#           under_front how far below the table its back and front ends are
#   black   distance of the two black cards to each side; black0, black1 where they start and end; black_h height
#   key     softbox high on the left; fill: softbox on the right, nearer the camera, fill_up how high it sits
#   face    1 turns the cards to face the camera: they stand at black0 and are black1 wide
#   haze    share of the light the glass scatters per cm, a trace of milkiness; room: how white the walls are
#   map     1 paints every piece a flat colour, to read which piece the glass shows where
L = dict(lamp=11.0, length=50.0, depth=40.0, table='opal', opal=(0.65, 0.3), rough=0.05,
         under=1.5, under_w=10.0, under_y=10.0, under_front=6.0, under_z=-13.0,
         black=15.0, black0=-6.5, black1=1.0, black_h=5.5,
         key=6.3, key_d=55.0, fill=4.0, fill_d=60.0, fill_up=0.6,
         milk=0.15, lacquer=(0.9, 0.86, 0.56), room=0.8, haze=0.03, face=0, liquid=(0.001, 0.006, 0.032), map=0)
L.update(json.loads(os.environ.get('TUNE', '{}')))

def typeface(*names):
    """The first of these fonts this machine has."""
    for n in names:
        for d in ('/usr/share/fonts/truetype/dejavu/', 'C:/Windows/Fonts/'):
            if os.path.exists(d + n):
                return d + n
    raise SystemExit(f'no font among {names}')

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def material(name, *, emit=None, color=(0.8, 0.8, 0.8), rough=0.5, metal=0.0, glass=None, image=None, absorb=None, haze=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nodes, link = m.node_tree.nodes, m.node_tree.links.new
    if glass is not None or emit is not None:
        nodes.clear()
        out = nodes.new('ShaderNodeOutputMaterial')
        s = nodes.new('ShaderNodeBsdfGlass' if glass is not None else 'ShaderNodeEmission')
        if glass is not None:
            s.inputs['IOR'].default_value, s.inputs['Roughness'].default_value = glass, 0
        else:
            s.inputs['Strength'].default_value = emit
        link(s.outputs[0], out.inputs['Surface'])
        if absorb:  # light lost through the depth of the liquid, per cm in red, green, blue
            v = nodes.new('ShaderNodeVolumeAbsorption')
            d = max(absorb)
            v.inputs['Density'].default_value = d
            v.inputs['Color'].default_value = (*(1 - a / d for a in absorb), 1)
            link(v.outputs[0], out.inputs['Volume'])
        if haze:  # share of the light scattered per cm: a trace of milkiness
            v = nodes.new('ShaderNodeVolumeScatter')
            v.inputs['Density'].default_value = haze
            v.inputs['Color'].default_value = (1, 1, 1, 1)
            link(v.outputs[0], out.inputs['Volume'])
        return m
    b = nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value, b.inputs['Metallic'].default_value = rough, metal
    if image:
        t = nodes.new('ShaderNodeTexImage')
        t.image = bpy.data.images.load(image)
        link(t.outputs['Color'], b.inputs['Base Color'])
    return m

def put(name, bm, mats):
    """Sharp where the surface turns by more than 30 degrees, smooth elsewhere."""
    for f in bm.faces:
        f.smooth = True
    for e in bm.edges:
        if len(e.link_faces) == 2 and e.calc_face_angle(0) > 0.52:
            e.smooth = False
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for m in mats:
        me.materials.append(m)
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    return ob

def revolve(bm, profile, tag=0, n=256):
    """Turns a list of (r, y) points about the vertical axis; merges the seams."""
    rings = [[bm.verts.new((r * math.sin(2 * math.pi * i / n), y, r * math.cos(2 * math.pi * i / n))) for i in range(n)] for r, y in profile]
    for a, b in zip(rings, rings[1:]):
        for i in range(n):
            quad = [a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]]
            bm.faces.new(quad).material_index = tag

def closed(bm):
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-6)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)  # outward
    return bm

def solid(name, profile, mat, n=96):
    bm = bmesh.new()
    revolve(bm, profile, n=n)
    return put(name, closed(bm), [mat])

# ---------- the bottle: glass, and the liquid as a volume of its own ----------
def split(s, y):
    if not (s['type'] == 1 and min(s['y0'], s['y1']) < y < max(s['y0'], s['y1'])):
        return [s]
    r = s['r0'] + (y - s['y0']) / (s['y1'] - s['y0']) * (s['r1'] - s['r0'])
    return [dict(s, r1=r, y1=y), dict(s, r0=r, y0=y)]

segs = [p for s in E['b'] for p in split(s, E['wet'])]

def crisp(s, d=0.004):
    """Extra rings close to both ends of a long straight wall. Smooth shading blends the direction of
    the wall with that of the rounded corner across the whole face: without the rings a flat wall
    shades, and bends light, as if it were slightly barrel-shaped."""
    n = math.hypot(s['r1'] - s['r0'], s['y1'] - s['y0'])
    if n < 0.12:
        return [s]
    t = [0, d / n, 1 - d / n, 1]
    p = [(s['r0'] + k * (s['r1'] - s['r0']), s['y0'] + k * (s['y1'] - s['y0'])) for k in t]
    return [dict(s, r0=a[0], y0=a[1], r1=b[0], y1=b[1]) for a, b in zip(p, p[1:])]

if BLOSSOM:
    segs = [q for s in segs for q in crisp(s)]
wet = lambda s: s['type'] == 1 and max(s['y0'], s['y1']) <= E['wet'] + 1e-6
ends = lambda s: [(s['r0'], s['y0']), (s['r1'], s['y1'])]

# Outward directions are worked out on the whole closed glass body, then the wetted wall is
# handed to the liquid, so glass and liquid share one surface and never overlap.
bm = bmesh.new()
for s in segs:
    if s['type'] in (0, 1):
        revolve(bm, ends(s), tag=1 if wet(s) else 0)
closed(bm)
bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index == 1], context='FACES')
put('bottle glass', bm, [material('glass', glass=E['ior'], haze=L['haze'] if BLOSSOM else 0)])

liquid = tuple(L['liquid']) if BLOSSOM else (0.002, 0.022, 0.115)  # a pale yellow juice
bm = bmesh.new()
for s in segs:
    if wet(s):
        revolve(bm, ends(s), tag=0)
    if s['type'] == 3:
        revolve(bm, ends(s), tag=1)
put('liquid', closed(bm), [material('liquid at glass', glass=E['liq'] / E['ior'], absorb=liquid),
                           material('liquid at air', glass=E['liq'], absorb=liquid)])

# Pump stem in the neck and a clear dip tube down to the floor.
def sweep(name, path, radius, mat, n=24):
    """A round tube along a line in the x-y plane, capped."""
    bm = bmesh.new()
    rings = []
    for i, (x, y) in enumerate(path):
        (ax, ay), (bx, by) = path[max(i - 1, 0)], path[min(i + 1, len(path) - 1)]
        l = math.hypot(bx - ax, by - ay)
        nx, ny = (by - ay) / l, -(bx - ax) / l
        rings.append([bm.verts.new((x + nx * radius * math.cos(a), y + ny * radius * math.cos(a), radius * math.sin(a)))
                      for a in (2 * math.pi * k / n for k in range(n))])
    for a, b in zip(rings, rings[1:]):
        for k in range(n):
            bm.faces.new([a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]])
    bm.faces.new(rings[0]), bm.faces.new(rings[-1])
    return put(name, closed(bm), [mat])

def blossom_fittings():
    steel = material('pump metal', color=(0.7, 0.7, 0.72), rough=0.25, metal=1)
    solid('pump', [(0, B.H + 0.2), (0.32, B.H + 0.2), (0.32, B.H + 0.82), (0, B.H + 0.82)], steel)
    path = B.dip_tube()
    wet = [p for p in path if p[1] < B.FILL]
    dry = [p for p in path if p[1] >= B.FILL] + wet[:1]
    # A real dip tube is milky polypropylene, not clear glass: it lets part of the light through.
    tubes = []
    for name, ior in (('tube wet', 1.49 / E['liq']), ('tube dry', 1.49)):
        m = material(name, color=(0.8, 0.8, 0.76), rough=0.3)
        b = m.node_tree.nodes['Principled BSDF']
        b.inputs['IOR'].default_value = ior
        b.inputs['Transmission Weight'].default_value = 1 - L['milk']
        tubes.append(m)
    sweep('dip tube in liquid', wet, 0.05, tubes[0])
    sweep('dip tube in air', dry, 0.05, tubes[1])
    solid('cap', B.cap_profile(), material('pale lacquer', color=tuple(L['lacquer']), rough=0.04), 256)

    # Invented print, straight on the glass: no paper. Sizes and heights follow the photo's.
    ppc, half, y0, y1 = 400, 0.62, 1.2, 4.0
    w, h = round(2 * half * B.R * ppc), round((y1 - y0) * ppc)
    art = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(art)
    face = typeface('DejaVuSerif.ttf', 'times.ttf')
    for text, row, cap, width, gap in (('ATELIER NORD', 1180, 37, 412, 6), ('PARIS', 1237, 20, 120, 8),
                                       ('POIRE', 1408, 26, 160, 4), ('BLANCHE', 1455, 26, 205, 4), ('COLOGNE', 1508, 20, 160, 4)):
        f = ImageFont.truetype(face, round(cap * B.PX * ppc * 1.45))
        glyphs = [d.textlength(ch, font=f) for ch in text]
        track = (width * B.PX * ppc - sum(glyphs)) / (len(text) - 1)
        x, base = w / 2 - width * B.PX * ppc / 2, (y1 - (1713 - row) * B.PX) * ppc + cap * B.PX * ppc / 2
        for ch, g in zip(text, glyphs):
            d.text((x, base), ch, font=f, fill=(222, 208, 140, 255), anchor='ls')
            x += g + track
    art.save(os.path.join(OUT, 'label.png'))
    ink = material('ink', rough=0.45, image=os.path.join(OUT, 'label.png'))
    nt = ink.node_tree
    nt.links.new(next(n for n in nt.nodes if n.type == 'TEX_IMAGE').outputs['Alpha'], nt.nodes['Principled BSDF'].inputs['Alpha'])
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new()
    R = B.R + 0.002
    for i in range(64):
        q = []
        for k, v in ((i, 0), (i + 1, 0), (i + 1, 1), (i, 1)):
            a = -half + 2 * half * k / 64
            q.append((bm.verts.new((R * math.sin(a), y0 + (y1 - y0) * v, R * math.cos(a))), (k / 64, v)))
        for loop, (_, c) in zip(bm.faces.new([p for p, _ in q]).loops, q):
            loop[uv].uv = c
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    put('print', bm, [ink])

def ronde_fittings():
    steel = material('pump metal', color=(0.7, 0.7, 0.72), rough=0.25, metal=1)
    solid('pump', [(0, 9.95), (0.32, 9.95), (0.32, 11.6), (0, 11.6)], steel)
    solid('dip tube in liquid', [(0, 0.7), (0.13, 0.7), (0.13, E['fill']), (0, E['fill'])], material('tube wet', glass=1.49 / E['liq']), 48)
    solid('dip tube in air', [(0, E['fill']), (0.13, E['fill']), (0.13, 9.95), (0, 9.95)], material('tube dry', glass=1.49), 48)

    # Cap: black lacquer, hollow, resting on the shoulder with the glass collar inside it.
    cap = solid('cap', [(0, 12.8), (1.1, 12.8), (1.1, 10.16), (1.32, 10.16), (1.32, 14.4), (0, 14.4)],
                material('black lacquer', color=(0.004, 0.004, 0.004), rough=0.06), 192)
    bev = cap.modifiers.new('bevel', 'BEVEL')
    bev.width, bev.segments, bev.limit_method = 0.06, 3, 'ANGLE'

    # Label: paper on the front of the glass.
    art = Image.new('RGB', (900, 1000), (9, 9, 9))
    d = ImageDraw.Draw(art)
    font = lambda n: ImageFont.truetype(typeface('DejaVuSans-Bold.ttf', 'arialbd.ttf'), n)
    for i in range(2):
        for j in range(2):
            d.rectangle([397 + 56 * i, 150 + 56 * j, 441 + 56 * i, 194 + 56 * j], outline=(225, 225, 222), width=7)
    for text, y, size in (('POIRE', 470, 104), ('BLANCHE', 600, 104), ('ATELIER NORD', 820, 58)):
        d.text((450, y), text, font=font(size), fill=(232, 232, 228), anchor='mm')
    art.save(os.path.join(OUT, 'label.png'))
    half, R = 1.55 / 2.172, 2.172
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new()
    for i in range(64):
        q = []
        for k, v in ((i, 0), (i + 1, 0), (i + 1, 1), (i, 1)):
            a = -half + 2 * half * k / 64
            q.append((bm.verts.new((R * math.sin(a), 2.6 + 4.3 * v, R * math.cos(a))), (k / 64, v)))
        for loop, (_, c) in zip(bm.faces.new([p for p, _ in q]).loops, q):
            loop[uv].uv = c
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    put('label', bm, [material('paper', rough=0.55, image=os.path.join(OUT, 'label.png'))])

(blossom_fittings if BLOSSOM else ronde_fittings)()

# ---------- the set ----------
def card(name, corners, mat):
    bm = bmesh.new()
    bm.faces.new([bm.verts.new(c) for c in corners])
    return put(name, bm, [mat])

def upright(name, cx, cz, width, y0, y1, yaw, mat):
    t = math.radians(yaw)  # 0 faces the camera
    ux, uz = math.cos(t) * width / 2, -math.sin(t) * width / 2
    return card(name, [(cx - ux, y0, cz - uz), (cx + ux, y0, cz + uz), (cx + ux, y1, cz + uz), (cx - ux, y1, cz - uz)], mat)

view = lambda z: (HALF_H * ASPECT * (CAM_Z - z) / CAM_Z, HALF_H * (CAM_Z - z) / CAM_Z)

def acrylic(level):
    """A table that glows white from inside, with the shine of acrylic."""
    m = material('lit white acrylic', color=(0, 0, 0), rough=0.02)
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Emission Color'].default_value = (1, 1, 1, 1)
    b.inputs['Emission Strength'].default_value = level
    b.inputs['IOR'].default_value = 1.49
    return m

FLAT = {'background': (0.1, 0.35, 1), 'table': (0.1, 0.8, 0.25), 'black card': (0.9, 0.03, 0.03),
        'key': (0.9, 0.1, 0.9), 'fill': (1, 0.55, 0.05)}

def piece(name, kind, mat):
    """The material of a piece of the set, or its flat colour in the map test."""
    if not L['map']:
        return mat
    m = material(name + ' map', emit=1.0)
    m.node_tree.nodes['Emission'].inputs['Color'].default_value = (*FLAT[kind], 1)
    return m

def softbox(name, kind, toward, along, dist, w, h, level):
    """A flat diffuser facing the cap, in a black housing. `toward`: direction from the cap."""
    aim = Vector((0, B.CAP_Y, 0))
    out = Vector(toward).normalized()
    v = Vector(along); v = (v - out * v.dot(out)).normalized()
    u = v.cross(out)
    for n, off, mat in ((name, 0.0, piece(name, kind, material(name, emit=level))),
                        (name + ' housing', 0.5, material(name + ' housing', color=(0.01, 0.01, 0.01), rough=1))):
        c_ = aim + out * (dist + off)
        card(n, [c_ - u * w / 2 - v * h / 2, c_ + u * w / 2 - v * h / 2, c_ + u * w / 2 + v * h / 2, c_ - u * w / 2 + v * h / 2], mat)

if BLOSSOM:
    back, front, half_w, bend = -L['depth'], 60.0, 60.0, 10.0
    # Matt opal acrylic, as on a still-life table: part of the light comes back, part goes through.
    white = material('opal sheet', color=(L['opal'][0],) * 3, rough=1)
    nt = white.node_tree
    t, mix = nt.nodes.new('ShaderNodeBsdfTranslucent'), nt.nodes.new('ShaderNodeAddShader')
    t.inputs['Color'].default_value = (L['opal'][1],) * 3 + (1,)
    nt.links.new(nt.nodes['Principled BSDF'].outputs[0], mix.inputs[0])
    nt.links.new(t.outputs[0], mix.inputs[1])
    nt.links.new(mix.outputs[0], nt.nodes['Material Output'].inputs['Surface'])
    if L['under']:
        w_ = L['under_w']
        card('under-table lamp', [(-w_, -L['under_front'], front), (w_, -L['under_front'], front), (w_, -L['under_y'], L['under_z']), (-w_, -L['under_y'], L['under_z'])],
             material('under-table lamp', emit=L['under']))
    bg, tab = piece('background', 'background', white), piece('table', 'table', white)
    if L['table'] == 'opal':  # one sheet: up the back, round a 10 cm bend, along the table
        curve = [(back + bend - bend * math.sin(a), bend - bend * math.cos(a)) for a in (math.pi / 2 * i / 24 for i in range(25))]
        rows = [(front, 0.0)] + curve + [(back, 75.0)]
        bm = bmesh.new()
        line_ = [[bm.verts.new((x, y - 0.003, z)) for x in (-half_w, half_w)] for z, y in rows]
        for i, (p_, q_) in enumerate(zip(line_, line_[1:])):
            bm.faces.new([p_[0], p_[1], q_[1], q_[0]]).material_index = int(i >= 12)
        put('opal sheet', bm, [tab, bg])
    else:
        card('background', [(-half_w, -0.5, back), (half_w, -0.5, back), (half_w, 75, back), (-half_w, 75, back)], bg)
        card('table', [(-half_w, -0.003, front), (half_w, -0.003, front), (half_w, -0.003, back), (-half_w, -0.003, back)],
             piece('table', 'table', material('white acrylic', color=(0.85, 0.85, 0.85), rough=L['rough'])))
    # Black cards just outside the picture. The glass next to the outline bends the view sideways:
    # it shows these, not the background.
    if L['black']:
        black = material('black card', color=(0.01, 0.01, 0.01), rough=1)
        for side, name in ((-1, 'left'), (1, 'right')):
            x = side * L['black']
            if L['face']:  # facing the camera, further back
                z_, x2 = L['black0'], x + side * L['black1']
                card(f'{name} black card', [(x, 0.05, z_), (x2, 0.05, z_), (x2, L['black_h'], z_), (x, L['black_h'], z_)],
                     piece(f'{name} black card', 'black card', black))
                continue
            card(f'{name} black card', [(x, 0.05, L['black0']), (x, 0.05, L['black1']), (x, L['black_h'], L['black1']), (x, L['black_h'], L['black0'])],
                 piece(f'{name} black card', 'black card', black))
    # A strip lamp, 4 cm high, halfway to the background, just above the frame, its black back to the camera.
    at_z = back / 2
    top = EYE_Y + (CAM_Y + HALF_H - EYE_Y) * (CAM_Z - at_z) / CAM_Z
    centre, aim = Vector((0, top + 5, at_z)), Vector((0, 6, back))
    ahead = (aim - centre).normalized()
    half = L['length'] / 2
    u = Vector((1, 0, 0)); v = u.cross(ahead)
    for name, offset, mat in (('lamp', 0.0, material('lamp', emit=L['lamp'])),
                              ('lamp back', -0.3, material('lamp back', color=(0.01, 0.01, 0.01), rough=1))):
        c_ = centre + ahead * offset
        card(name, [c_ - u * half - v * 2, c_ + u * half - v * 2, c_ + u * half + v * 2, c_ - u * half + v * 2], mat)
    # Two softboxes in front. Directions and shapes come from the two highlights on the photo's cap,
    # traced back by the mirror rule.
    if L['key']:
        softbox('key softbox', 'key', (-0.653, 0.752, 0.09), (0.83, 0.74, -0.17), L['key_d'], 0.47 * L['key_d'], 1.13 * L['key_d'], L['key'])
    if L['fill']:
        softbox('fill softbox', 'fill', (0.70, L['fill_up'], 0.52), (-0.4, 1.16, -0.3), L['fill_d'], 0.6 * L['fill_d'], 1.1 * L['fill_d'], L['fill'])
else:
    hw, hh = view(-20)
    upright('backdrop light', 0, -20, 3.2 * hw, 0, CAM_Y + hh * 1.3, 0, material('backdrop', emit=1.1))
    card('table', [(-45, -0.003, 20), (45, -0.003, 20), (45, -0.003, -20), (-45, -0.003, -20)], acrylic(1.1))
    black = material('black velvet', color=(0.01, 0.01, 0.01), rough=1)
    for side, name in ((-1, 'left'), (1, 'right')):
        upright(f'{name} black flag', side * 16, -4, 5, 0, 24, -side * 70, black)
        upright(f'{name} soft light', side * 19.3, 17.4, 8, 0, 24, -side * 48, material(f'{name} soft', emit=2.2 if side < 0 else 1.2))

# The room: 3 x 2.5 x 3 m, white (black drapes for the round bottle). There is no sky light.
paint = material('room paint', color=(L['room'] if BLOSSOM else 0.8,) * 3, rough=1)
x0, x1, y0, y1, z0, z1 = -250, 250, -75, 250, -120, max(180, CAM_Z + 60)
for name, q in {'floor': [(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], 'ceiling': [(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)],
                'back wall': [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0)], 'front wall': [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)],
                'left wall': [(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)], 'right wall': [(x1, y0, z0), (x1, y0, z1), (x1, y1, z1), (x1, y1, z0)]}.items():
    card(name, q, paint)

def camera(name, eye, target, vfov, up=(0, 1, 0)):
    cam = bpy.data.cameras.new(name)
    cam.sensor_fit, cam.angle_y = 'VERTICAL', vfov
    ob = bpy.data.objects.new(name, cam)
    f = (Vector(target) - Vector(eye)).normalized()
    r = f.cross(Vector(up)).normalized()
    u = r.cross(f)
    ob.location = eye
    ob.rotation_euler = __import__('mathutils').Matrix((r, u, -f)).transposed().to_euler()
    scene.collection.objects.link(ob)
    return ob

shot = camera('packshot camera', (0, EYE_Y, CAM_Z), (0, EYE_Y, 0), 2 * math.atan(HALF_H / CAM_Z))
shot.data.shift_y = (CAM_Y - EYE_Y) / (2 * HALF_H)
look = camera('set view camera', (145, 105, 55) if BLOSSOM else (105, 62, 62), (0, 6, 30 if BLOSSOM else -2), math.radians(52 if BLOSSOM else 40))

r, c = scene.render, scene.cycles
r.engine = 'CYCLES'
c.samples, c.use_denoising = SAMPLES, True
# The graphics card, when this machine has one Cycles can use.
prefs = bpy.context.preferences.addons['cycles'].preferences
for kind in ('OPTIX', 'CUDA', 'HIP', 'METAL'):
    try:
        prefs.compute_device_type = kind
    except TypeError:
        continue
    prefs.get_devices()
    if any(dev.type == kind for dev in prefs.devices):
        for dev in prefs.devices:
            dev.use = dev.type == kind
        c.device = 'GPU'
        break
print('Cycles device:', c.device)
c.max_bounces = c.glossy_bounces = c.transmission_bounces = 32
if BLOSSOM:
    # Cycles' defaults trim light for speed: they cap bright bounced light, blur what glass reflects
    # and stop diffuse light after 4 bounces. In thick glass that loss shows as false dark patches.
    c.max_bounces = c.glossy_bounces = c.transmission_bounces = c.diffuse_bounces = c.transparent_max_bounces = 64
    c.sample_clamp_indirect, c.blur_glossy = 0, 0
    c.volume_bounces = 16
scene.view_settings.view_transform = 'Standard'
r.image_settings.file_format = 'PNG'

def render(cam, path, w, h, samples):
    scene.camera, r.resolution_x, r.resolution_y, c.samples, r.filepath = cam, w, h, samples, path
    bpy.ops.render.render(write_still=True)

if not os.environ.get('SET_ONLY'):
    render(shot, os.path.join(OUT, 'packshot.png'), WIDTH, round(WIDTH / ASPECT), SAMPLES)

if os.environ.get('SHOT_ONLY'):
    sys.exit()
# The set seen from the side, rendered from the same scene, then names written over it.
scene.view_settings.exposure = -1.3
render(look, os.path.join(OUT, 'scene.png'), 1600, 1100, 32)
scene.view_settings.exposure = 0
im = Image.open(os.path.join(OUT, 'scene.png')).convert('RGB')
d = ImageDraw.Draw(im)
bpy.context.view_layer.update()
def at(p):
    v = world_to_camera_view(scene, look, Vector(p))
    return v.x * im.width, (1 - v.y) * im.height
for ob in scene.collection.objects:
    if ob.name.endswith(('soft light', 'black flag', 'mask', 'lamp', 'black card', 'softbox')) or ob.name in ('backdrop light', 'background', 'table'):
        pts = [at(ob.matrix_world @ v.co) for v in ob.data.vertices]
        d.line(pts + pts[:1], fill=(255, 60, 40), width=3)
font = lambda n: ImageFont.truetype(typeface('DejaVuSans-Bold.ttf', 'arialbd.ttf'), n)
names = (('backdrop light', (-6, 19, -20), 40, -120), ('table (lit white acrylic)', (-20, 0, 8), -40, 190),
         ('left black flag', (-16, 22, -4), -250, -90), ('right black flag', (16, 22, -4), 90, -150),
         ('left soft light', (-19.3, 22, 17.4), -300, 20), ('right soft light', (19.3, 22, 17.4), 40, -70),
         ('bottle', (2, 5, 0), 180, 150), ('camera, 60 cm from the bottle', (0, CAM_Y, 58), -120, 150))
if BLOSSOM:
    names = (('opal white sheet: background and table', (30, 30, -L['depth']), 20, -190), ('strip lamp, aimed at the background', (30, 17.4, -L['depth'] / 2), 180, 60),
             ('lamp under the table', (0, 0, 35), -160, 150), ('bottle', (2, 3, 0), 60, 260), ('black cards', (L['black'], 3, 0), 210, 140),
             ('left softbox', (-36, 49, 5), -150, -120), ('right softbox', (40, 41, 29), -330, 60), (f'camera, {CAM_Z:.0f} cm from the bottle', (0, EYE_Y, CAM_Z), -120, 120))
for text, point, dx, dy in names:
    x, y = at(point)
    d.line([x, y, x + dx, y + dy], fill=(255, 60, 40), width=3)
    w = d.textlength(text, font=font(26))
    bx, by = min(max(x + dx - w / 2, 6), im.width - w - 6), min(max(y + dy - 16, 6), im.height - 40)
    d.rectangle([bx - 6, by - 4, bx + w + 6, by + 32], fill=(255, 255, 255), outline=(255, 60, 40))
    d.text((bx, by), text, font=font(26), fill=(0, 0, 0))
im.save(os.path.join(OUT, 'scene.png'))

# The camera is not an object you can see: mark it in the file so it opens on the shot.
scene.camera = shot
r.resolution_x, r.resolution_y, c.samples = WIDTH, round(WIDTH / ASPECT), SAMPLES
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'scene.blend'), compress=True)
