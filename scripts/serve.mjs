// Servidor local que imita a Vercel: arquivos de public/, cleanUrls, redirects e 404.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../public/', import.meta.url));
const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json' };
const port = Number(process.env.PORT) || 4180;
createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const go = (to) => { r.writeHead(308, { location: to }); r.end(); };
  const red = cfg.redirects.find((x) => x.source === p);
  if (red) return go(red.destination);
  if (p.endsWith('.html')) return go(p.replace(/(\/index)?\.html$/, '') || '/');
  if (p !== '/' && p.endsWith('/')) return go(p.slice(0, -1));
  const file = [p, `${p}.html`, `${p}/index.html`].map((x) => normalize(join(root, x))).find((x) => x.startsWith(normalize(root)) && existsSync(x) && statSync(x).isFile());
  const f = file || join(root, '404.html');
  r.writeHead(file ? 200 : 404, { 'content-type': types[extname(f)] || 'application/octet-stream' });
  r.end(readFileSync(f));
}).listen(port, () => console.log(`http://localhost:${port}`));
