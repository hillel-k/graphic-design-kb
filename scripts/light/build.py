"""Find the Light, step 2: apply the light to the originals. Usage: python build.py <repo> <dir with PNGs and spec.json> write"""
import json, sys, os, numpy as np, cv2
from PIL import Image, ImageDraw
repo, d, mode = sys.argv[1:4]
P = json.load(open(f'{repo}/lib/game-pictures.json'))
lin = lambda c: np.where(c <= .04045, c/12.92, ((c+.055)/1.055)**2.4)
enc = lambda c: np.where(c <= .0031308, c*12.92, 1.055*np.power(np.maximum(c, 0), 1/2.4)-.055)
Y = lambda c: c @ np.array([.2126, .7152, .0722])
bl = lambda v, s: cv2.GaussianBlur(v.astype(np.float32), (0, 0), s)
u8 = lambda c: Image.fromarray((np.clip(enc(c), 0, 1)*255).astype(np.uint8))
def make(i, f, crop):
    full = Image.open(f'{repo}/public{P[i]["src"]}').convert('RGB'); full.thumbnail((700, 700))
    a = lin(np.asarray(full)/255.0); g = lin(np.asarray(Image.open(f).resize(full.size, Image.LANCZOS))/255.0)
    ratio = np.log2((bl(Y(g), 1)+.01)/(bl(Y(a), 1)+.01)).astype(np.float32)
    ratio = np.clip(cv2.bilateralFilter(ratio, 25, .6, 12)-np.median(ratio), -2.5, 2)
    lit = a*(2**ratio)[..., None]; m = np.maximum(lit.max(2), 1e-6)
    lit *= (np.where(m > .8, .8+.2*(1-np.exp(-(m-.8)/.2)), m)/m)[..., None]
    box = tuple(round(v*s) for v, s in zip(crop, full.size*2))
    orig, out = full.crop(box), u8(lit).crop(box)
    # the light actually on screen, in stops
    real = bl(np.log2((Y(lin(np.asarray(out)/255.0))+.004)/(Y(lin(np.asarray(orig)/255.0))+.004)), 6)
    return orig, out, real, u8(np.repeat((.18*2**real)[..., None], 3, 2))
# key: picture, crop, lesson, variants {side: (file, A, B)}, cue per side
spec = json.load(open(f'{d}/spec.json'))
os.makedirs(f'{repo}/public/images/game/light', exist_ok=True)
rounds = []
for r in spec:
    variants = []
    for side, (name, A, B) in r['v'].items():
        orig, out, real, m = make(r['pic'], f'{d}/{name}.png', r['crop'])
        W, H = out.size
        if mode == 'grid':
            sheet = Image.new('RGB', (W*3+20, H), 'white')
            for k, t in enumerate([orig, out.copy(), m.copy()]):
                dr = ImageDraw.Draw(t)
                for q in range(1, 10):
                    dr.line([(W*q/10, 0), (W*q/10, H)], fill=(0, 255, 255)); dr.line([(0, H*q/10), (W, H*q/10)], fill=(0, 255, 255))
                    dr.text((W*q/10+2, 2), str(q), fill=(0, 0, 0)); dr.text((2, H*q/10+2), str(q), fill=(0, 0, 0))
                for n, (x, y) in enumerate([A, B]):
                    dr.ellipse([x*W-9, y*H-9, x*W+9, y*H+9], outline=(0, 255, 0), width=3); dr.text((x*W-3, y*H-5), 'AB'[n], fill=(0, 0, 0))
                sheet.paste(t, (k*(W+10), 0))
            sheet.save(f'{d}/grid-{name}.jpg', quality=88)
        va, vb = (float(real[min(H-1, int(y*H)), min(W-1, int(x*W))]) for x, y in (A, B))
        lr = real[:, :W//2].mean() - real[:, W//2:].mean(); tb = real[:H//2].mean() - real[H//2:].mean()
        print(f"{name}: A {va:+.2f} B {vb:+.2f} diff {va-vb:+.2f} | left-right {lr:+.2f} top-bottom {tb:+.2f}")
        variants.append({'side': side, 'a': A, 'b': B, 'stops': round((va-vb)*4)/4})
        if mode == 'write':
            base = f'{repo}/public/images/game/light/{r["key"]}'
            out.save(f'{base}-{side}.jpg', quality=85); m.save(f'{base}-{side}-map.jpg', quality=80); orig.save(f'{base}-orig.jpg', quality=85)
    rounds.append({'key': r['key'], 'pic': r['pic'], 'lesson': r['lesson'], 'cues': r['cues'], 'variants': variants})
if mode == 'write':
    json.dump(rounds, open(f'{repo}/lib/light-rounds.json', 'w'), indent=1)
