"""Compare lib/glass/engine.ts with Blender's Cycles path tracer on the same scene.

pip install bpy numpy   then   python scripts/glass/check-cycles.py [out_dir]
"""
import json, math, os, subprocess, sys, tempfile
import bpy, numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = sys.argv[1] if len(sys.argv) > 1 else tempfile.mkdtemp()
W, H, SAMPLES, AROUND = 240, 300, 1024, 360
CASES = {
    # Every case states its bottle: absorption is not modelled here, so never amber.
    'bright field': {'liquid': 'none', 'hidden': False},
    'dark field': {'field': 'dark', 'liquid': 'none', 'hidden': False},
    'clear liquid': {'liquid': 'clear', 'hidden': True},
}

NODE = """
import * as E from './lib/glass/engine.ts';
const out = {};
for (const [name, change] of Object.entries(JSON.parse(process.argv[1]))) {
  const set = E.scene({ ...E.DEFAULTS, ...change }), image = [];
  for (let j = 0; j < %d; j++) for (let i = 0; i < %d; i++) {
    const k = (2 * E.FRAME.halfH) / %d;
    const { o, d } = E.cameraRay((i + 0.5 - %d / 2) * k, E.CAMERA.y + (j + 0.5 - %d / 2) * k);
    image.push(E.trace(o, d, set, { cutoff: 0.001, maxBounce: 48 }).radiance[0]);
  }
  out[name] = { set, image };
}
console.log(JSON.stringify({ out, bottle: E.BOTTLE, ior: E.IOR, liquidIor: E.LIQUID_IOR, wetTop: E.WET_TOP, room: E.ROOM, cap: E.CAP, camera: E.CAMERA, halfH: E.FRAME.halfH }));
""" % (H, W, H, W, H)

data = json.loads(subprocess.run(['node', '--input-type=module', '-e', NODE, json.dumps(CASES)], cwd=ROOT,
                                 capture_output=True, text=True, check=True).stdout)

def seen(tree, socket, emit, ground):
    """The camera sees a clean ground around the bottle; every other ray sees the card."""
    path, mix = tree.nodes.new('ShaderNodeLightPath'), tree.nodes.new('ShaderNodeMix')
    mix.inputs['A'].default_value = emit
    mix.inputs['B'].default_value = emit if ground is None else ground
    tree.links.new(path.outputs['Is Camera Ray'], mix.inputs['Factor'])
    tree.links.new(mix.outputs['Result'], socket)

def material(name, emit=None, ground=None, ior=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    nodes.clear()
    out = nodes.new('ShaderNodeOutputMaterial')
    if emit is None:
        s = nodes.new('ShaderNodeBsdfGlass')
        s.inputs['Roughness'].default_value = 0
        s.inputs['IOR'].default_value = ior or data['ior']
        s.inputs['Color'].default_value = (1, 1, 1, 1)
    else:
        s = nodes.new('ShaderNodeEmission')
        seen(m.node_tree, s.inputs['Strength'], emit, ground)
    m.node_tree.links.new(s.outputs[0], out.inputs['Surface'])
    return m

def mesh(name, verts, faces, mat, normals=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    if normals:
        for p in me.polygons:
            p.use_smooth = True
        me.normals_split_custom_set(normals)
    me.materials.append(mat)
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)

def split(s, y):
    """Cuts an inner segment at the liquid line, so each part gets its own index."""
    if not (s['type'] == 1 and min(s['y0'], s['y1']) < y < max(s['y0'], s['y1'])):
        return [s]
    u = (y - s['y0']) / (s['y1'] - s['y0'])
    r = s['r0'] + u * (s['r1'] - s['r0'])
    nr, ny = (s['n0r'] + u * (s['n1r'] - s['n0r']), s['n0y'] + u * (s['n1y'] - s['n0y']))
    return [dict(s, r1=r, y1=y, n1r=nr, n1y=ny), dict(s, r0=r, y0=y, n0r=nr, n0y=ny)]

def bottle(wet):
    glass, cap = material('glass'), material('cap', data['cap'])
    wetted = material('glass to liquid', ior=data['ior'] / data['liquidIor'])
    surface = material('liquid surface', ior=data['liquidIor'])
    segs = [p for s in data['bottle'] for p in split(s, data['wetTop'])]
    for n, s in enumerate(segs):
        if s['type'] == 3 and not wet:
            continue
        under = wet and s['type'] == 1 and max(s['y0'], s['y1']) <= data['wetTop'] + 1e-6
        flip = s['type'] == 1  # Cycles wants normals pointing out of the glass
        verts, faces, normals = [], [], []
        ends = [(s['r0'], s['y0'], s['n0r'], s['n0y']), (s['r1'], s['y1'], s['n1r'], s['n1y'])]
        for r, y, _, _ in ends:
            for i in range(AROUND):
                a = 2 * math.pi * i / AROUND
                verts.append((r * math.cos(a), y, r * math.sin(a)))
        for i in range(AROUND):
            j = (i + 1) % AROUND
            quad = [(0, i), (1, i), (1, j), (0, j)]  # front face away from the axis
            if flip:
                quad.reverse()
            keep = []
            for e, k in quad:  # drop the doubled vertex on the axis
                if ends[e][0] == 0 and any(x == e for x, _ in keep):
                    continue
                keep.append((e, k))
            faces.append([e * AROUND + k for e, k in keep])
            for e, k in keep:
                a = 2 * math.pi * k / AROUND
                nr, ny = ends[e][2], ends[e][3]
                v = (nr * math.cos(a), ny, nr * math.sin(a))
                normals.append(tuple(-c for c in v) if flip else v)
        mesh(f'seg{n}', verts, faces, cap if s['type'] == 2 else surface if s['type'] == 3 else wetted if under else glass, normals)

def render(name, set_):
    quads, ground = set_['quads'], set_['ground']
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    bottle(set_['liquid'] is not None)
    for n, q in enumerate(quads):
        c, u, v = (np.array(q[k]) for k in ('c', 'u', 'v'))
        mesh(f'card{n}', [tuple(c + a * u + b * v) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))],
             [[0, 1, 2, 3]], material(f'card{n}', q['emit'], ground))
    world = bpy.data.worlds.new('room')
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes['Background']
    bg.inputs['Color'].default_value = (1, 1, 1, 1)
    seen(world.node_tree, bg.inputs['Strength'], data['room'], ground)
    cam = bpy.data.cameras.new('cam')
    cam.sensor_fit = 'VERTICAL'
    cam.angle_y = 2 * math.atan(data['halfH'] / data['camera']['z'])
    ob = bpy.data.objects.new('cam', cam)
    ob.location = (0, data['camera']['y'], data['camera']['z'])
    scene.collection.objects.link(ob)
    scene.camera = ob
    r, c = scene.render, scene.cycles
    r.engine = 'CYCLES'
    r.resolution_x, r.resolution_y = W, H
    r.image_settings.file_format = 'OPEN_EXR'
    r.image_settings.color_depth = '32'
    r.filepath = os.path.join(OUT, name.replace(' ', '-') + '.exr')
    c.samples = SAMPLES
    c.use_adaptive_sampling = c.use_denoising = False
    c.max_bounces = c.glossy_bounces = c.transmission_bounces = 48
    c.sample_clamp_direct = c.sample_clamp_indirect = 0
    c.blur_glossy = 0
    c.filter_width = 0.01  # sample the pixel centre, as the engine dump does
    c.min_light_bounces = c.min_transparent_bounces = 48  # no early random termination
    bpy.ops.render.render(write_still=True)
    img = bpy.data.images.load(r.filepath)
    img.colorspace_settings.name = 'Non-Color'
    px = np.empty(W * H * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    return px[0::4].reshape(H, W)

def srgb(x):
    x = np.clip(x, 0, 1)
    return 255 * np.where(x <= 0.0031308, 12.92 * x, 1.055 * x ** (1 / 2.4) - 0.055)

def blocks(a, n=4):
    return a[:H - H % n, :W - W % n].reshape(H // n, n, W // n, n).mean((1, 3))

report = []
for name, case in data['out'].items():
    ours = np.array(case['image']).reshape(H, W)
    theirs = render(name, case['set'])
    d = np.abs(srgb(ours) - srgb(theirs))
    db = np.abs(srgb(blocks(ours)) - srgb(blocks(theirs)))
    report.append(f"{name}: mean diff {d.mean():.2f}/255, median {np.median(d):.2f}; "
                  f"4x4 blocks: mean {db.mean():.2f}, 99th percentile {np.percentile(db, 99):.1f}; "
                  f"mean radiance {ours.mean():.4f} vs {theirs.mean():.4f}")
    np.save(os.path.join(OUT, name.replace(' ', '-') + '.npy'), np.stack([ours, theirs]))
print('\n'.join(report))
