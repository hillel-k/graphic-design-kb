"""A catalogue packshot of the Ronde 100 ml in Cycles: capped, filled, labelled, eye level on white.
The label and brand are invented. A faint reflection is added afterwards, as retouching. Units cm.

pip install bpy numpy pillow   then   python scripts/glass/packshot.py out.png width samples
"""
import sys, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
head = open(ROOT + '/scripts/glass/check-cycles.py').read().split('def render(name, set_):')[0]
head = head.replace('os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))', repr(ROOT))
DEST, PW, PS = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); sys.argv = ['x', os.path.dirname(DEST)]
exec(head)
from PIL import Image, ImageDraw, ImageFont
CAM_Y, CAM_Z, HALF_H = 7.4, 60.0, 9.4
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def mat(name, kind, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n = m.node_tree.nodes; link = m.node_tree.links.new
    if kind == 'pbr':
        b = n['Principled BSDF']
        b.inputs['Base Color'].default_value = (*k.get('color', (0.8,) * 3), 1)
        b.inputs['Roughness'].default_value = k.get('rough', 0.5); b.inputs['Metallic'].default_value = k.get('metal', 0)
        return m
    n.clear(); out = n.new('ShaderNodeOutputMaterial')
    s = n.new('ShaderNodeEmission'); s.inputs['Strength'].default_value = k['strength']
    link(s.outputs[0], out.inputs['Surface']); return m

def plane(name, x0, x1, y0, y1, z, m):
    mesh(name, [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], [[0, 1, 2, 3]], m)

bottle(True)
# Liquid colour: tint each pass between glass and liquid (two passes per ray).
wet = next(m for m in bpy.data.materials if m.name.startswith('glass to liquid'))
next(n for n in wet.node_tree.nodes if n.type == 'BSDF_GLASS').inputs['Color'].default_value = (1.0, 0.95, 0.74, 1)

def tube(name, r, y0, y1, a0, a1, m, caps=False, steps=96, uv=False):
    vs, fs = [], []
    for i in range(steps + 1):
        a = a0 + (a1 - a0) * i / steps
        vs += [(r * math.sin(a), y0, r * math.cos(a)), (r * math.sin(a), y1, r * math.cos(a))]
    fs = [[2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1] for i in range(steps)]
    if caps:
        fs.append([2 * i + 1 for i in range(steps)])
        fs.append([2 * i for i in range(steps)][::-1])
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.materials.append(m)
    for p in me.polygons:
        p.use_smooth = len(p.vertices) == 4
    if uv:
        layer = me.uv_layers.new()
        for p in me.polygons:
            for li in p.loop_indices:
                v = me.loops[li].vertex_index
                layer.data[li].uv = ((v // 2) / steps, v % 2)
    ob = bpy.data.objects.new(name, me); scene.collection.objects.link(ob); return ob

# Cap: polished silver, a little wider than the collar, as tall as a third of the body.
cap = tube('cap', 1.32, 10.16, 14.4, 0, 2 * math.pi, mat('lacquer', 'pbr', color=(0.004, 0.004, 0.004), rough=0.06), caps=True)
bev = cap.modifiers.new('bevel', 'BEVEL'); bev.width = 0.08; bev.segments = 3; bev.limit_method = 'ANGLE'

# Label: an invented one, wrapped on the front of the glass.
art = Image.new('RGB', (900, 1000), (9, 9, 9)); d = ImageDraw.Draw(art)
font = lambda n, f='DejaVuSans-Bold': ImageFont.truetype(f'/usr/share/fonts/truetype/dejavu/{f}.ttf', n)
for i in range(2):
    for j in range(2):
        d.rectangle([397 + 56 * i, 150 + 56 * j, 397 + 56 * i + 44, 150 + 56 * j + 44], outline=(225, 225, 222), width=7)
for text, y, size in (('POIRE', 470, 104), ('BLANCHE', 600, 104), ('ATELIER NORD', 820, 58)):
    d.text((450, y), text, font=font(size), fill=(232, 232, 228), anchor='mm')
art.save(os.path.dirname(DEST) + '/label.png')
lm = mat('label', 'pbr', rough=0.55)
tex = lm.node_tree.nodes.new('ShaderNodeTexImage'); tex.image = bpy.data.images.load(os.path.dirname(DEST) + '/label.png')
lm.node_tree.links.new(tex.outputs['Color'], lm.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
half = 1.55 / 2.172
tube('label', 2.172, 2.6, 6.9, -half, half, lm, uv=True)

def view(z):
    g = HALF_H * (CAM_Z - z) / CAM_Z
    return g * 0.8, g
hw, hh = view(-20)
# White sweep: a lit panel behind, a little wider than the view so the edges stay soft.
plane('light', -hw * 1.07, hw * 1.07, CAM_Y - hh * 1.3, CAM_Y + hh * 1.3, -20, mat('bg', 'emit', strength=1.25))
plane('surround', -60, 60, -60, 80, -20.2, mat('dim', 'pbr', color=(0.06,) * 3, rough=1))
# Card for the liquid (ch. 7): inside the silhouette, right behind the bottle.
plane('hidden', -2.22, 2.22, 0.02, 9.8, -2.3, mat('hidden', 'emit', strength=1.05))
# Two tall soft sources at the front sides: they light the label and cap and draw highlights.
for side, strength in ((-1, 2.2), (1, 1.2)):
    t = math.radians(48); c = np.array((side * 26 * math.sin(t), 9, 26 * math.cos(t)))
    u = np.array((math.cos(t), 0, -side * math.sin(t))) * 4
    v = np.array((0, 14, 0))
    mesh(f'soft{side}', [tuple(c + a * u + b * v) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [[0, 1, 2, 3]], mat(f'soft{side}', 'emit', strength=strength))
world = bpy.data.worlds.new('room'); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (1, 1, 1, 1); bg.inputs['Strength'].default_value = 0.12

cam = bpy.data.cameras.new('cam'); cam.sensor_fit = 'VERTICAL'; cam.angle_y = 2 * math.atan(HALF_H / CAM_Z)
ob = bpy.data.objects.new('cam', cam); ob.location = (0, CAM_Y, CAM_Z); scene.collection.objects.link(ob); scene.camera = ob
r, c = scene.render, scene.cycles
r.engine = 'CYCLES'; r.resolution_x, r.resolution_y = PW, PW * 5 // 4
c.samples = PS; c.use_denoising = True
c.max_bounces = c.glossy_bounces = c.transmission_bounces = 32
scene.view_settings.view_transform = 'Standard'
r.image_settings.file_format = 'PNG'; r.filepath = DEST + '.raw.png'
bpy.ops.render.render(write_still=True)

# Retouch, as catalogue shots usually get: a faint reflection fading out under the foot.
im = Image.open(r.filepath).convert('RGB')
H = im.height; foot = round(H / 2 + (CAM_Y / HALF_H) * H / 2)
x0, x1 = round(PW / 2 - 2.3 / (HALF_H * 0.8) * PW / 2), round(PW / 2 + 2.3 / (HALF_H * 0.8) * PW / 2)
strip = im.crop((x0, foot - (H - foot), x1, foot)).transpose(Image.FLIP_TOP_BOTTOM)
fade = Image.new('L', strip.size)
for y in range(strip.height):
    ImageDraw.Draw(fade).line([0, y, strip.width, y], fill=int(70 * max(0, 1 - y / (strip.height * 0.85)) ** 2))
im.paste(strip, (x0, foot), fade)
im.save(DEST)
