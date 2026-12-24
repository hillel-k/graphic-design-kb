"""Find the Light, step 1: IC-Light versions of the chosen pictures. Usage: python five.py <repo> <outdir> (needs torch, diffusers, transformers, opencv)."""
import sys, json, time, numpy as np, torch, cv2
from PIL import Image, ImageDraw, ImageFont
from huggingface_hub import hf_hub_download
from safetensors.torch import load_file
from diffusers import StableDiffusionImg2ImgPipeline, UNet2DConditionModel, AutoencoderKL, DPMSolverMultistepScheduler
from transformers import CLIPTextModel, CLIPTokenizer
repo, out = sys.argv[1], sys.argv[2]
torch.set_num_threads(4)
base = 'stablediffusionapi/realistic-vision-v51'
unet = UNet2DConditionModel.from_pretrained(base, subfolder='unet').float()
conv = torch.nn.Conv2d(8, unet.conv_in.out_channels, 3, 1, 1)
with torch.no_grad():
    conv.weight.zero_(); conv.weight[:, :4] = unet.conv_in.weight; conv.bias = unet.conv_in.bias
unet.conv_in = conv
offset = load_file(hf_hub_download('lllyasviel/ic-light', 'iclight_sd15_fc.safetensors'))
sd = unet.state_dict()
unet.load_state_dict({k: sd[k] + offset[k] for k in sd})
forward = unet.forward
def with_photo(sample, timestep, encoder_hidden_states, **kw):
    c = kw['cross_attention_kwargs']['photo']
    kw['cross_attention_kwargs'] = {}
    return forward(torch.cat([sample, c.repeat(sample.shape[0], 1, 1, 1)], 1), timestep, encoder_hidden_states, **kw)
unet.forward = with_photo
vae = AutoencoderKL.from_pretrained(base, subfolder='vae').float()
pipe = StableDiffusionImg2ImgPipeline(vae=vae, unet=unet,
    text_encoder=CLIPTextModel.from_pretrained(base, subfolder='text_encoder').float(),
    tokenizer=CLIPTokenizer.from_pretrained(base, subfolder='tokenizer'),
    scheduler=DPMSolverMultistepScheduler(num_train_timesteps=1000, beta_start=.00085, beta_end=.012, beta_schedule='scaled_linear', algorithm_type='sde-dpmsolver++', use_karras_sigmas=True, steps_offset=1),
    safety_checker=None, feature_extractor=None, requires_safety_checker=False)
pipe.set_progress_bar_config(disable=True)
pics = [p['src'] for p in json.load(open(f'{repo}/lib/game-pictures.json'))]
# one picture per lesson: face, round forms, flat planes, relief, backdrop
jobs = {'face': (45, 'beauty portrait of a woman'), 'round': (75, 'round cosmetic jars on a white table'),
        'planes': (123, 'stacked gift boxes'), 'relief': (41, 'cosmetic compact on an embossed leather surface'),
        'backdrop': (44, 'cosmetic tube on a plain grey backdrop')}
for seed in (12345, 7):
    for key, (i, what) in jobs.items():
        full = Image.open(f'{repo}/public{pics[i]}').convert('RGB'); full.thumbnail((700, 700))
        k = 576/max(full.size); w, h = (max(256, round(s*k/64)*64) for s in full.size)
        x = torch.from_numpy(np.asarray(full.resize((w, h), Image.LANCZOS))/127.5 - 1).float().permute(2, 0, 1)[None]
        with torch.no_grad(): photo = vae.encode(x).latent_dist.mode()*vae.config.scaling_factor
        gx, gy = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h))
        for side, ramp, words in [('left', 1-gx, 'from the left side'), ('right', gx, 'from the right side'), ('top', 1-gy, 'from directly above')]:
            r = pipe(image=Image.fromarray((255*ramp).astype(np.uint8)).convert('RGB'), strength=.9, num_inference_steps=22, guidance_scale=2.0,
                     prompt=f'{what}, one large soft studio light {words}, clean natural shading, best quality',
                     negative_prompt='window, blinds, stripes, light beams, patterned shadows, lowres, bad quality, extra objects',
                     generator=torch.Generator().manual_seed(seed), cross_attention_kwargs={'photo': photo}).images[0]
            r.save(f'{out}/{key}-{side}-{seed}.png')
            print(key, side, seed, flush=True)
