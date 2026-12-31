/* Writes lib/picture-sizes.json: width over height of every library picture, so the masonry walls
   can keep each picture's place before it loads. Needs ffprobe. Run it after adding pictures. */
import { execFile } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { promisify } from 'node:util';

const run = promisify(execFile);
const library = JSON.parse(readFileSync('lib/visual-library.json', 'utf8'));
let done = {};
try {
  done = JSON.parse(readFileSync('lib/picture-sizes.json', 'utf8'));
} catch {}

const queue = library.filter((d) => !done[d.id]);
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let d = queue.pop(); d; d = queue.pop()) {
      const { stdout } = await run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', `public/images/library/${d.id}.jxl`]);
      const [w, h] = stdout.trim().split(',').map(Number);
      if (w && h) done[d.id] = Math.round((w / h) * 1000) / 1000;
    }
  }),
);

const lines = library.filter((d) => done[d.id]).map((d) => ` ${JSON.stringify(d.id)}: ${done[d.id]}`);
writeFileSync('lib/picture-sizes.json', `{\n${lines.join(',\n')}\n}\n`);
console.log(`${lines.length} of ${library.length} pictures measured`);
