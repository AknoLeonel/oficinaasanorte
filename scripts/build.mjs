// Gera o site estático em public/ e o vercel.json. Sem dependências.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as P from '../src/page.mjs';

const at = (p) => new URL(`../${p}`, import.meta.url);
const { SITE, SERVICES, HOME_FAQ, hoursText } = P;
const problems = [];

mkdirSync(at('public/servicos/'), { recursive: true });
for (const f of readdirSync(at('public/'))) if (/^(styles|main)\.[0-9a-f]{8}\.(css|js)$/.test(f)) rmSync(at(`public/${f}`));

const hashed = (file, ext) => {
  const body = readFileSync(at(`src/${file}.${ext}`), 'utf8');
  const name = `${file}.${createHash('sha256').update(body).digest('hex').slice(0, 8)}.${ext}`;
  writeFileSync(at(`public/${name}`), body);
  return `/${name}`;
};
const assets = { css: hashed('styles', 'css'), js: hashed('main', 'js') };

const pages = [
  ['/', 'index', P.home(assets)],
  ['/servicos', 'servicos', P.services(assets)],
  ...SERVICES.map((s) => [`/servicos/${s.slug}`, `servicos/${s.slug}`, P.service(s, assets)]),
  ['/sobre', 'sobre', P.about(assets)],
  ['/contato', 'contato', P.contact(assets)],
];
const all = [...pages, [null, '404', P.notFound(assets)]];

/* validação */
const known = new Set([...pages.map((p) => p[0])]);
const seen = { title: new Map(), description: new Map() };
for (const [path, file, html] of all) {
  const get = (re) => (html.match(re) || [])[1] || '';
  const title = get(/<title>(.*?)<\/title>/), desc = get(/name="description" content="(.*?)"/);
  if (title.length > 60) problems.push(`${file}: title com ${title.length} caracteres`);
  if (desc.length > 160) problems.push(`${file}: description com ${desc.length} caracteres`);
  if ((html.match(/<h1/g) || []).length !== 1) problems.push(`${file}: precisa de exatamente um h1`);
  if (path) for (const [k, v] of [['title', title], ['description', desc]]) { if (seen[k].has(v)) problems.push(`${file}: ${k} repetido`); seen[k].set(v, file); }
  JSON.parse(get(/ld\+json">(.*?)<\/script>/));
  for (const [, href] of html.matchAll(/href="(\/[^"#]*)"/g)) {
    if (/\.\w+$/.test(href) ? !existsSync(at(`public${href}`)) && href !== '/site.webmanifest' : !known.has(href)) problems.push(`${file}: link quebrado ${href}`);
  }
  for (const [, src] of html.matchAll(/(?:src="|srcset="|, )(\/img\/[^" ]+)/g)) if (!existsSync(at(`public${src}`))) problems.push(`${file}: imagem ausente ${src}`);
  if (/undefined|NaN|\[object/.test(html)) problems.push(`${file}: valor indefinido no HTML`);
}
if (problems.length) { console.error(`Build parado:\n- ${[...new Set(problems)].join('\n- ')}`); process.exit(1); }

for (const [, file, html] of all) writeFileSync(at(`public/${file}.html`), html);

/* SEO */
const lastmod = process.env.LASTMOD || '2026-12-30';
writeFileSync(at('public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p]) => `<url><loc>${SITE.url}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`);
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended'];
writeFileSync(at('public/robots.txt'), `User-agent: *\nAllow: /\n\n# Buscas por IA são bem-vindas\n${bots.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

/* GEO: resumo em texto puro para mecanismos de IA */
writeFileSync(at('public/llms.txt'), `# ${SITE.name}

> Oficina mecânica na Asa Norte, em Brasília (DF). Especialidade em motor a diesel e troca de bateria em domicílio. Nota ${SITE.rating.value} de 5 em ${SITE.rating.count} avaliações no Google (${SITE.rating.when}).

- Endereço: ${SITE.street}, ${SITE.district}, ${SITE.city} - ${SITE.state}, CEP ${SITE.zip}
- WhatsApp e telefone: ${SITE.phone}
- E-mail: ${SITE.email}
- Horário: ${hoursText}. Domingo fechado.
- Instagram: ${SITE.instagram}
- Marcas atendidas: ${SITE.brands.join(', ')}

## Serviços

${SERVICES.map((s) => `- [${s.name}](${SITE.url}/servicos/${s.slug}): ${s.answer}`).join('\n')}

## Páginas

- [Quem somos](${SITE.url}/sobre)
- [Contato e endereço](${SITE.url}/contato)

## Perguntas frequentes

${[...HOME_FAQ, ...SERVICES.flatMap((s) => s.faq)].map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}
`);

writeFileSync(at('public/site.webmanifest'), JSON.stringify({ name: SITE.name, short_name: 'Asa Norte', lang: 'pt-BR', start_url: '/', display: 'browser', background_color: '#0b1424', theme_color: '#0b1424', icons: [{ src: '/img/icone-180.png', sizes: '180x180', type: 'image/png' }, { src: '/img/icone-512.png', sizes: '512x512', type: 'image/png' }] }));

/* Vercel: os endereços do site antigo levam para as páginas novas */
const old = [...SERVICES.map((s) => [s.old, `/servicos/${s.slug}`]), ['about', '/sobre'], ['contact', '/contato']];
writeFileSync(at('vercel.json'), `${JSON.stringify({
  $schema: 'https://openapi.vercel.sh/vercel.json',
  framework: null,
  installCommand: 'echo sem dependencias',
  buildCommand: 'node scripts/build.mjs',
  outputDirectory: 'public',
  cleanUrls: true,
  trailingSlash: false,
  redirects: old.flatMap(([o, to]) => [`/${o}.html`, `/${o}`].map((source) => ({ source, destination: to, permanent: true }))),
  headers: [
    { source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }] },
    { source: '/(styles|main)\\.(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/(img|fonts|og)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
  ],
}, null, 2)}\n`);

// Cartões de compartilhamento: `node scripts/build.mjs --og pasta` escreve os HTMLs para captura.
const i = process.argv.indexOf('--og');
if (i > 0) {
  mkdirSync(at('public/_og/'), { recursive: true });
  const cards = [['padrao', ['Oficina', 'mecânica na', 'Asa Norte.'], 'hilux-recorte'], ...SERVICES.map((s) => [s.slug, s.h1, P.CUT[s.slug] || s.photo])];
  for (const [n, h, im] of cards) writeFileSync(at(`public/_og/${n}.html`), P.ogCard(h, im, assets.css));
}
console.log(`${all.length} páginas geradas em public/`);
