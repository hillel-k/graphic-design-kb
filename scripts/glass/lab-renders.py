"""Renders every switch position of the Clear Glass page's packshot basics (components/glass-basics.tsx).

python scripts/glass/lab-renders.py      (same requirements as packshot.py; 36 renders)
"""
import itertools, json, os, subprocess, sys, tempfile
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'public/images/photography/glass/lab')
BACK = {'0': dict(lamp=0), '50': dict(length=50), '90': dict(length=90)}
TABLE = {'g': dict(table='acrylic', under=0), 'm': dict(table='opal', under=0), 'u': dict(table='opal')}
CARDS = {'0': dict(black=0), '1': {}}
FRONT = {'0': dict(key=0, fill=0), '1': {}}
os.makedirs(OUT, exist_ok=True)
tmp = tempfile.mkdtemp()
for b, t, c, f in itertools.product(BACK, TABLE, CARDS, FRONT):
    env = dict(os.environ, BOTTLE='blossom', SHOT_ONLY='1', TUNE=json.dumps({**BACK[b], **TABLE[t], **CARDS[c], **FRONT[f]}))
    name = f'{b}-{t}-{c}-{f}'
    subprocess.run([sys.executable, os.path.join(ROOT, 'scripts/glass/packshot.py'), tmp, '900', '128'], env=env, check=True, stdout=subprocess.DEVNULL)
    Image.open(os.path.join(tmp, 'packshot.png')).convert('RGB').save(os.path.join(OUT, name + '.webp'), quality=90, method=6)
    print(name, flush=True)
