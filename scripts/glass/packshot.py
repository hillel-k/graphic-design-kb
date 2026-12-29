"""A catalogue packshot of the Ronde 100 ml in Cycles, built as a studio could build it.
Room, lit white backdrop and table, two soft lights, two black flags, the filled bottle with
pump, dip tube, label and cap. Every light is a surface you can see in the saved .blend.
Nothing is retouched after the render. The label and brand are invented. Units cm, y up.

pip install bpy numpy pillow   then   python scripts/glass/packshot.py out_dir width samples
Writes packshot.png, scene.png (the set seen from the side, labelled) and scene.blend.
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

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def material(name, *, emit=None, color=(0.8, 0.8, 0.8), rough=0.5, metal=0.0, glass=None, image=None, absorb=None):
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
put('bottle glass', bm, [material('glass', glass=E['ior'])])

liquid = (0.002, 0.022, 0.115)  # a pale yellow juice
bm = bmesh.new()
for s in segs:
    if wet(s):
        revolve(bm, ends(s), tag=0)
    if s['type'] == 3:
        revolve(bm, ends(s), tag=1)
put('liquid', closed(bm), [material('liquid at glass', glass=E['liq'] / E['ior'], absorb=liquid),
                           material('liquid at air', glass=E['liq'], absorb=liquid)])

# Pump stem in the neck and a clear dip tube down to the floor.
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
font = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n)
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

# ---------- the set ----------
def card(name, corners, mat):
    bm = bmesh.new()
    bm.faces.new([bm.verts.new(c) for c in corners])
    return put(name, bm, [mat])

def upright(name, cx, cz, width, y0, y1, yaw, mat):
    t = math.radians(yaw)  # 0 faces the camera
    ux, uz = math.cos(t) * width / 2, -math.sin(t) * width / 2
    return card(name, [(cx - ux, y0, cz - uz), (cx + ux, y0, cz + uz), (cx + ux, y1, cz + uz), (cx - ux, y1, cz - uz)], mat)

view = lambda z: (HALF_H * 0.8 * (CAM_Z - z) / CAM_Z, HALF_H * (CAM_Z - z) / CAM_Z)
hw, hh = view(-20)
upright('backdrop light', 0, -20, 3.2 * hw, 0, CAM_Y + hh * 1.3, 0, material('backdrop', emit=1.1))
table = material('lit white acrylic', color=(0, 0, 0), rough=0.02)
tb = table.node_tree.nodes['Principled BSDF']
tb.inputs['Emission Color'].default_value = (1, 1, 1, 1)
tb.inputs['Emission Strength'].default_value = 1.1
tb.inputs['IOR'].default_value = 1.49
card('table', [(-45, -0.003, 20), (45, -0.003, 20), (45, -0.003, -20), (-45, -0.003, -20)], table)
black = material('black velvet', color=(0.01, 0.01, 0.01), rough=1)
for side, name in ((-1, 'left'), (1, 'right')):
    upright(f'{name} black flag', side * 16, -4, 5, 0, 24, -side * 70, black)
    upright(f'{name} soft light', side * 19.3, 17.4, 8, 0, 24, -side * 48, material(f'{name} soft', emit=2.2 if side < 0 else 1.2))

# The room: 3 x 2.5 x 3 m, white. Its bounce is the only fill; there is no sky light.
paint = material('white paint', color=(0.8, 0.8, 0.8), rough=1)
x0, x1, y0, y1, z0, z1 = -150, 150, -75, 175, -120, 180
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

shot = camera('packshot camera', (0, CAM_Y, CAM_Z), (0, CAM_Y, 0), 2 * math.atan(HALF_H / CAM_Z))
look = camera('set view camera', (105, 62, 62), (0, 6, -2), math.radians(40))

r, c = scene.render, scene.cycles
r.engine = 'CYCLES'
c.samples, c.use_denoising = SAMPLES, True
c.max_bounces = c.glossy_bounces = c.transmission_bounces = 32
scene.view_settings.view_transform = 'Standard'
r.image_settings.file_format = 'PNG'

def render(cam, path, w, h, samples):
    scene.camera, r.resolution_x, r.resolution_y, c.samples, r.filepath = cam, w, h, samples, path
    bpy.ops.render.render(write_still=True)

if not os.environ.get('SET_ONLY'):
    render(shot, os.path.join(OUT, 'packshot.png'), WIDTH, WIDTH * 5 // 4, SAMPLES)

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
    if ob.name.endswith(('soft light', 'black flag')) or ob.name in ('backdrop light', 'table'):
        pts = [at(ob.matrix_world @ v.co) for v in ob.data.vertices]
        d.line(pts + pts[:1], fill=(255, 60, 40), width=3)
for text, point, dx, dy in (('backdrop light', (-6, 19, -20), 40, -120), ('table (lit white acrylic)', (-20, 0, 8), -40, 190),
                            ('left black flag', (-16, 22, -4), -250, -90), ('right black flag', (16, 22, -4), 90, -150),
                            ('left soft light', (-19.3, 22, 17.4), -300, 20), ('right soft light', (19.3, 22, 17.4), 40, -70),
                            ('bottle', (2, 5, 0), 180, 150), ('camera, 60 cm from the bottle', (0, CAM_Y, 58), -120, 150)):
    x, y = at(point)
    d.line([x, y, x + dx, y + dy], fill=(255, 60, 40), width=3)
    w = d.textlength(text, font=font(26))
    bx, by = min(max(x + dx - w / 2, 6), im.width - w - 6), min(max(y + dy - 16, 6), im.height - 40)
    d.rectangle([bx - 6, by - 4, bx + w + 6, by + 32], fill=(255, 255, 255), outline=(255, 60, 40))
    d.text((bx, by), text, font=font(26), fill=(0, 0, 0))
im.save(os.path.join(OUT, 'scene.png'))

# The camera is not an object you can see: mark it in the file so it opens on the shot.
scene.camera = shot
r.resolution_x, r.resolution_y, c.samples = WIDTH, WIDTH * 5 // 4, SAMPLES
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'scene.blend'), compress=True)
