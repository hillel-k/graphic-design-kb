// Colour and mood of every library picture, measured from its pixels (needs ffmpeg).
// Run after adding pictures: node scripts/colour-tags.mjs
import { execFile } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { promisify } from 'node:util';

const run = promisify(execFile);
const pictures = JSON.parse(readFileSync('lib/visual-library.json', 'utf8'));
const SIZE = 64;

/** One pixel's colour name. */
function name(r, g, b) {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  const d = max - min;
  const s = max ? d / max : 0;
  if (max < 0.18) return 'Black';
  if (s < 0.12) return max > 0.82 ? 'White' : 'Grey';
  let h = max === r / 255 ? ((g - b) / 255 / d) % 6 : max === g / 255 ? (b - r) / 255 / d + 2 : (r - g) / 255 / d + 4;
  h = (h * 60 + 360) % 360;
  if (h < 12 || h >= 345) return s < 0.5 && max > 0.6 ? 'Pink' : 'Red';
  if (h < 50) return s < 0.4 && max > 0.6 ? 'Beige' : max < 0.6 ? 'Brown' : 'Orange';
  if (h < 66) return s < 0.3 ? 'Beige' : 'Gold & yellow';
  if (h < 170) return 'Green';
  if (h < 255) return 'Blue';
  if (h < 295) return 'Purple';
  return 'Pink';
}

/** Share of the frame a colour needs before the picture counts as that colour. */
const NEEDED = { White: 0.5, Black: 0.4, Grey: 0.4, Beige: 0.3 };

async function read(id) {
  const { stdout } = await run(
    'ffmpeg',
    ['-v', 'error', '-i', `public/images/library/${id}.jxl`, '-vf', `scale=${SIZE}:${SIZE}`, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
    { encoding: 'buffer', maxBuffer: 1 << 20 },
  );
  const count = {};
  let light = 0;
  let warm = 0;
  let cool = 0;
  const n = SIZE * SIZE;
  for (let i = 0; i < n * 3; i += 3) {
    const [r, g, b] = [stdout[i], stdout[i + 1], stdout[i + 2]];
    const c = name(r, g, b);
    count[c] = (count[c] ?? 0) + 1 / n;
    light += (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 / n;
    if (['Red', 'Orange', 'Gold & yellow', 'Brown', 'Beige', 'Pink'].includes(c)) warm += 1 / n;
    if (['Blue', 'Green', 'Purple'].includes(c)) cool += 1 / n;
  }
  const colours = Object.keys(count).filter((c) => count[c] >= (NEEDED[c] ?? 0.15));
  const moods = [];
  if (light < 0.32) moods.push('Dark');
  if (light > 0.72) moods.push('Bright');
  if (warm > 0.35 && warm > cool * 2) moods.push('Warm');
  if (cool > 0.3 && cool > warm * 2) moods.push('Cool');
  return { colours, moods };
}

const out = {};
for (let i = 0; i < pictures.length; i += 8) {
  await Promise.all(pictures.slice(i, i + 8).map(async (p) => (out[p.id] = await read(p.id))));
}
writeFileSync('lib/picture-colours.json', JSON.stringify(Object.fromEntries(pictures.map((p) => [p.id, out[p.id]]))) + '\n');

const tally = {};
for (const { colours, moods } of Object.values(out)) for (const t of [...colours, ...moods]) tally[t] = (tally[t] ?? 0) + 1;
console.log(pictures.length, 'pictures', tally);
