"""The book's two set-ups (Light: Science and Magic, ch. 7) as a physical studio, in Cycles:
room, table, softbox, black cards and camera at real size. Units cm, y up, camera looks down -z.

pip install bpy numpy   then   python scripts/glass/studio.py out_dir field:table:wall_albedo
  field  bright | dark     table  none | white | mirror | black acrylic     albedo 0..1
"""
import sys, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# The bottle mesh and the glass material are the ones check-cycles.py builds.
head = open(os.path.join(ROOT, 'scripts/glass/check-cycles.py')).read().split('def render(name, set_):')[0]
head = head.replace('os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))', 'STUDIO_ROOT')
STUDIO_ROOT = ROOT
OUTDIR, WHICH = sys.argv[1], sys.argv[2]
sys.argv = ['studio', OUTDIR]
exec(head)

CAM_Y, CAM_Z, HALF_H, ASPECT = 6.5, 60.0, 7.6, 0.8
def diffuse(name, a):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n = m.node_tree.nodes; n.clear()
    out = n.new('ShaderNodeOutputMaterial'); s = n.new('ShaderNodeBsdfDiffuse'); s.inputs['Color'].default_value = (a, a, a, 1)
    m.node_tree.links.new(s.outputs[0], out.inputs['Surface']); return m
def emit(name, v):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n = m.node_tree.nodes; n.clear()
    out = n.new('ShaderNodeOutputMaterial'); s = n.new('ShaderNodeEmission'); s.inputs['Strength'].default_value = v
    m.node_tree.links.new(s.outputs[0], out.inputs['Surface']); return m
def principled(name, base, rough, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (base, base, base, 1); b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal; b.inputs['IOR'].default_value = 1.49; return m
def wall_z(name, x0, x1, y0, y1, z, mat):   # facing the camera
    mesh(name, [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], [[0, 1, 2, 3]], mat)
def floor(name, x0, x1, z0, z1, y, mat):
    mesh(name, [(x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0)], [[0, 1, 2, 3]], mat)

def view(z):  # half width and half height of the camera's view at depth z
    g = HALF_H * (CAM_Z - z) / CAM_Z
    return g * ASPECT, g

def studio(field, table, walls):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    bottle(False)
    # Room 3 x 2.5 x 3 m around the table.
    w = diffuse('walls', walls)
    wall_z('back wall', -150, 150, -75, 175, -120, w); wall_z('front wall', -150, 150, -75, 175, 180, w)
    floor('room floor', -150, 150, -120, 180, -75, w); floor('ceiling', -150, 150, -120, 180, 175, w)
    for x in (-150, 150):
        mesh(f'side{x}', [(x, -75, -120), (x, -75, 180), (x, 175, 180), (x, 175, -120)], [[0, 1, 2, 3]], w)
    # Table top 90 wide, from 45 behind the bottle to 20 in front.
    mats = {'white': lambda: principled('t', 0.8, 0.35), 'mirror': lambda: principled('t', 0.9, 0.0, 1.0),
            'black acrylic': lambda: principled('t', 0.005, 0.02), 'none': None}
    if mats[table]:
        floor('table', -45, 45, -45, 20, -0.003, mats[table]())
    hw, hh = view(-20)
    black = diffuse('black card', 0.03)
    if field == 'bright':
        # A 60 x 90 softbox 1 cm behind a black mask whose window is exactly the camera's view.
        wall_z('softbox', -30, 30, -20, 70, -21, emit('light', 0.9))
        top = CAM_Y + hh
        for n, (x0, x1, y0, y1) in enumerate([(-35, -hw, 0, 75), (hw, 35, 0, 75), (-hw, hw, top, 75)]):
            wall_z(f'mask{n}', x0, x1, y0, y1, -20, black)
    else:
        # A 60 x 90 softbox at 35 cm, a black card at 20 cm that just fills the view.
        wall_z('softbox', -30, 30, 0, 90, -35, emit('light', 0.9))
        wall_z('card', -hw, hw, 0, CAM_Y + hh, -20, black)
    cam = bpy.data.cameras.new('cam'); cam.sensor_fit = 'VERTICAL'; cam.angle_y = 2 * math.atan(HALF_H / CAM_Z)
    ob = bpy.data.objects.new('cam', cam); ob.location = (0, CAM_Y, CAM_Z); scene.collection.objects.link(ob); scene.camera = ob
    r, c = scene.render, scene.cycles
    r.engine = 'CYCLES'; r.resolution_x, r.resolution_y = 360, 450
    c.samples = 384; c.use_denoising = True
    c.max_bounces = c.glossy_bounces = c.transmission_bounces = 32
    scene.view_settings.view_transform = 'Standard'
    r.image_settings.file_format = 'PNG'
    r.filepath = os.path.join(OUTDIR, f'st-{field}-{table}-{walls}.png'.replace(' ', '_'))
    bpy.ops.render.render(write_still=True)

field, table, walls = WHICH.split(':')
studio(field, table, float(walls))
