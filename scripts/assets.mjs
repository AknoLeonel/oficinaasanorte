// Gera public/img a partir de src/fotos. Só precisa rodar quando uma foto muda.
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
const src = new URL('../src/fotos/', import.meta.url), out = new URL('../public/img/', import.meta.url);
mkdirSync(out, { recursive: true });
const path = (u) => decodeURIComponent(u.pathname).replace(/^\/([A-Z]:)/, '$1');
const jobs = [];
for (const f of readdirSync(src)) {
  const name = f.replace(/\.\w+$/, ''), cut = name.endsWith('-recorte');
  for (const w of cut ? [640, 1000, 1500] : [480, 900, 1500]) {
    jobs.push(sharp(path(src) + f).resize({ width: w }).webp({ quality: cut ? 80 : 74, alphaQuality: 85, effort: 5 })
      .toFile(`${path(out)}${name}-${w}.webp`).then((i) => console.log(`${name}-${w}`, `${i.width}x${i.height}`, `${Math.round(i.size / 1024)}KB`)));
  }
}
await Promise.all(jobs);
