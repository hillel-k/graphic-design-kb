"""Make the object selections for the Balance It game with Meta's Segment Anything. Free, runs on your computer.

    python3 -m venv .venv-sam && . .venv-sam/bin/activate
    pip install torch torchvision transformers pillow numpy scipy
    python scripts/make-masks.py

The first run downloads the model (a few hundred MB). Pictures that already have selections are skipped.
"""
import sys, json, os, time
import numpy as np, torch
from PIL import Image
from scipy import ndimage
from transformers import SamModel, SamProcessor
repo = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
limit = None
torch.set_num_threads(4)
model = SamModel.from_pretrained('facebook/sam-vit-base').eval()
proc = SamProcessor.from_pretrained('facebook/sam-vit-base')
pics = json.load(open(f'{repo}/lib/game-pictures.json'))[:limit]
out_dir = f'{repo}/public/images/game/masks'; os.makedirs(out_dir, exist_ok=True)

def rle(m):
    f = m.ravel().astype(np.int8)
    edges = np.flatnonzero(np.diff(f)) + 1
    runs = np.diff(np.concatenate(([0], edges, [f.size]))).tolist()
    return ([0] + runs) if f[0] else runs   # runs alternate, starting with "outside"

for n, p in enumerate(pics):
    name = os.path.splitext(os.path.basename(p['src']))[0]
    dst = f'{out_dir}/{name}.json'
    if os.path.exists(dst): continue
    t = time.time()
    im = Image.open(f"{repo}/public{p['src']}").convert('RGB')
    W = 360; H = round(im.height * W / im.width)
    small = im.resize((W, H), Image.LANCZOS)
    pts = [[[ (i + .5) * im.width / 14, (j + .5) * im.height / 14 ]] for j in range(14) for i in range(14)]
    base = proc(im, return_tensors='pt')
    with torch.no_grad():
        emb = model.get_image_embeddings(base['pixel_values'])
    found = []
    for k in range(0, len(pts), 49):
        inp = proc(im, input_points=[pts[k:k+49]], return_tensors='pt')
        with torch.no_grad():
            o = model(image_embeddings=emb, input_points=inp['input_points'], multimask_output=True)
        # logits at our small size, so stability can be measured
        logits = proc.image_processor.post_process_masks(o.pred_masks, inp['original_sizes'], inp['reshaped_input_sizes'], binarize=False)[0]
        logits = torch.nn.functional.interpolate(logits, size=(H, W), mode='bilinear', align_corners=False).numpy()
        iou = o.iou_scores[0].numpy()
        for a in range(logits.shape[0]):
            for c in range(3):
                if iou[a, c] < .88: continue
                l = logits[a, c]; m = l > 0
                area = m.mean()
                if not .015 <= area <= .35: continue
                stab = (l > 1).sum() / max(1, (l > -1).sum())
                if stab < .9: continue
                lab, num = ndimage.label(m)
                if num > 1:
                    sizes = ndimage.sum(m, lab, range(1, num + 1))
                    if sizes.max() < .9 * m.sum(): continue
                    m = lab == 1 + int(np.argmax(sizes))
                m = ndimage.binary_fill_holes(m)
                sides = sum([m[0].mean() > .15, m[-1].mean() > .15, m[:, 0].mean() > .15, m[:, -1].mean() > .15])
                if sides >= 2: continue   # that is the backdrop, not a thing
                ys, xs = np.nonzero(m)
                if m.sum() / ((np.ptp(ys) + 1) * (np.ptp(xs) + 1)) < .35: continue   # thin, ragged pieces
                found.append((float(iou[a, c] + stab), m))
    found.sort(key=lambda x: -x[0])
    keep = []
    for _, m in found:
        if all((m & k).sum() / (m | k).sum() < .5 for k in keep): keep.append(m)
    # a spread of sizes, so easy levels get large things and hard levels small ones
    keep.sort(key=lambda m: m.sum())
    if len(keep) > 7: keep = [keep[i] for i in np.linspace(0, len(keep) - 1, 7).round().astype(int)]
    json.dump({'w': W, 'h': H, 'masks': [{'a': round(float(m.mean()), 3), 'r': rle(m)} for m in keep]}, open(dst, 'w'), separators=(',', ':'))
    print(n, name[:40], len(keep), round(time.time() - t, 1), flush=True)
