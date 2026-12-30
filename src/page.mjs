import { SITE, SERVICES, SYMPTOMS, HOME_FAQ } from './site.mjs';

/* ---------- utilidades ---------- */
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const wa = (msg) => `https://wa.me/${SITE.e164}?text=${encodeURIComponent(msg)}`;
const MSG = 'Olá! Vim pelo site e quero fazer um orçamento.';
const tel = `tel:+${SITE.e164}`;
const bySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
const waMsg = (s) => `Olá! Vim pelo site e quero falar sobre ${s.short.toLowerCase()}.`;
const f = (n) => +n.toFixed(2);
const pt = (cx, cy, r, deg) => { const a = (deg * Math.PI) / 180; return [f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a))]; };

/* ---------- ícones ---------- */
const GLYPHS = {
  wrench: '<path d="M15.5 4.6a4.6 4.6 0 0 0-5.9 5.9L4.2 15.900a1.900 1.900 0 0 0 0 2.700l1.200 1.200a1.900 1.900 0 0 0 2.700 0l5.400-5.400a4.600 4.600 0 0 0 5.900-5.900l-2.900 2.900-2.900-.8-.8-2.900z"/>',
  engine: '<path d="M7 9h7l2.500 2.500H19V10h2v8h-2v-1.500h-2L15 19H8l-2.500-2.500V9zM8.500 9V6.500M12 9V6.500M7 6.500h6.500M3 10.500v5M3 13h2.500"/>',
  battery: '<path d="M3.500 8h17v11h-17zM6.500 8V5.500h3V8M14.500 8V5.500h3V8M6.500 13.500h3.500M14.250 13.500h3.500M16 11.750v3.500"/>',
  drop: '<path d="M12 3.500s6 6.600 6 11a6 6 0 0 1-12 0c0-4.400 6-11 6-11zM9 14.800a3 3 0 0 0 3 3"/>',
  wheel: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.700"/><circle cx="12" cy="12" r="1"/><path d="M12 3.500v3.800M12 16.700v3.800M3.500 12h3.800M16.700 12h3.800"/>',
  spring: '<path d="M7 3.500h10M7 20.500h10M12 3.500v2M12 18.500v2M7.500 7.500l9-2M7.500 11l9-2.500M7.500 14.500l9-2.500M7.500 18l9-2.500M16.500 5.500v0M7.500 7.500l9 1M7.500 11l9 1M7.500 14.500l9 1"/>',
  bolt: '<path d="M13.500 3 5.500 13.500H11L10 21l8.500-11H13z"/>',
  pipe: '<path d="M2.500 9.500H7M2.500 13H7M7 7.500h9.500a2 2 0 0 1 2 2V13a2 2 0 0 1-2 2H7zM18.500 11.250h3M10 10.500v1.500M13.500 10.500v1.500M16 18.500h1.500M19 18.500h2"/>',
};
const SOLID = {
  whats: '<path d="M12 2.500a9.400 9.400 0 0 0-8.100 14.200L2.600 21.500l4.900-1.300A9.400 9.400 0 1 0 12 2.500zm0 1.700a7.700 7.700 0 0 1 0 15.400c-1.400 0-2.700-.4-3.900-1.100l-.3-.2-2.900.8.8-2.800-.2-.3A7.700 7.700 0 0 1 12 4.200zM8.700 7.600c-.2 0-.5.1-.7.300-.3.300-.9.900-.9 2.200s.9 2.500 1.100 2.700c.100.200 1.800 2.900 4.500 3.900 2.200.9 2.700.7 3.200.700.5-.1 1.500-.6 1.800-1.200.2-.6.2-1.200.1-1.300 0-.1-.2-.2-.5-.300l-1.800-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.2.200-.3.200-.6.100a7 7 0 0 1-3.500-3.100c-.3-.4 0-.5.200-.7l.6-.8v-.5l-.8-2c-.2-.5-.4-.500-.600-.500z"/>',
  phone: '<path d="M6.500 3h3l1.500 4.200-2 1.500a12 12 0 0 0 6.300 6.300l1.500-2L21 14.500v3A3.500 3.500 0 0 1 17.500 21 14.500 14.500 0 0 1 3 6.500 3.500 3.500 0 0 1 6.500 3z"/>',
  pin: '<path d="M12 2.500a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z"/>',
  star: '<path d="m12 2.500 2.900 6.100 6.600.9-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.9z"/>',
};
const LINE = { arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>' };
// Engrenagem de 12 dentes, moldura dos ícones de serviço.
const gearPath = (() => {
  const n = 12, R = 49, r = 41, p = []; const s = 360 / n;
  for (let i = 0; i < n; i++) for (const [rr, o] of [[r, -9.500], [R, -6], [R, 6], [r, 9.500]]) p.push(pt(50, 50, rr, i * s + o).join(' '));
  return `M${p.join('L')}Z M82 50A32 32 0 1 0 18 50A32 32 0 1 0 82 50Z`;
})();
const sprite = () => `<svg width="0" height="0" class="sprite" aria-hidden="true"><symbol id="i-gear" viewBox="0 0 100 100"><path fill-rule="evenodd" d="${gearPath}"/></symbol>${
  Object.entries(GLYPHS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round">${v}</g></symbol>`).join('')}${
  Object.entries(LINE).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round">${v}</g></symbol>`).join('')}${
  Object.entries(SOLID).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24"><g fill="currentColor">${v}</g></symbol>`).join('')}</svg>`;
const icon = (id, c = '') => `<svg class="i ${c}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const gear = (id) => `<span class="gear" aria-hidden="true"><svg class="gear-ring"><use href="#i-gear"/></svg>${icon(id)}</span>`;

/* ---------- conta-giros (motivo do logo) ---------- */
const A0 = 160, SWEEP = 220; // graus
const arc = (r, a, b) => { const [x0, y0] = pt(500, 500, r, a), [x1, y1] = pt(500, 500, r, b); return `M${x0} ${y0}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x1} ${y1}`; };
const ZONES = [['g', 0, 0.3], ['y', 0.3, 0.55], ['o', 0.55, 0.8], ['r', 0.8, 1]];
function dial({ cls = '', numbers = true } = {}) {
  const N = 48; let ticks = '', big = '', nums = '';
  for (let i = 0; i <= N; i++) {
    const a = A0 + (SWEEP * i) / N, major = i % 6 === 0;
    const [x0, y0] = pt(500, 500, 424, a), [x1, y1] = pt(500, 500, major ? 378 : 404, a);
    if (major) big += `M${x0} ${y0}L${x1} ${y1}`; else ticks += `M${x0} ${y0}L${x1} ${y1}`;
    if (major && numbers) { const [x, y] = pt(500, 500, 330, a); nums += `<text x="${x}" y="${y + 18}">${i / 6}</text>`; }
  }
  return `<svg class="dial ${cls}" viewBox="0 0 1000 700" aria-hidden="true"><g class="dial-zones">${
    ZONES.map(([k, a, b]) => `<path class="z z-${k}" d="${arc(462, A0 + SWEEP * a + 1, A0 + SWEEP * b - 1)}"/>`).join('')
  }</g><path class="dial-t" d="${ticks}"/><path class="dial-b" d="${big}"/><g class="dial-n">${nums}</g>${numbers ? '<text class="dial-u" x="500" y="330">x1000 rpm</text>' : ''}<g class="needle"><path d="M492 522 498 118h4l6 404z"/><circle cx="500" cy="500" r="34"/><circle class="hub" cx="500" cy="500" r="13"/></g></svg>`;
}

/* ---------- peças ---------- */
const DIM = { compass: [1500, 1198], diesel: [1500, 1132], fachada: [1500, 659], oficina: [1500, 1023], oleo: [1500, 1325], raptor: [1500, 1137], volvo: [1500, 1133], 'raptor-recorte': [1500, 850], 'volvo-recorte': [1500, 816], 'hilux-recorte': [1083, 534] };
// Larguras geradas por scripts/assets.mjs. A última nunca passa do tamanho original.
const widths = (name) => { const max = DIM[name][0]; return name.endsWith('recorte') ? [640, max < 1500 ? 900 : 1000, max] : [480, 900, max]; };
function img(name, alt, { sizes = '100vw', eager = false, cls = '' } = {}) {
  const ws = widths(name); const [w, h] = DIM[name];
  return `<img${cls ? ` class="${cls}"` : ''} src="/img/${name}-${ws[1]}.webp" srcset="${ws.map((x) => `/img/${name}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
const btn = (href, label, { kind = 'main', ic = 'whats', ext = true } = {}) => `<a class="btn btn-${kind}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${ic ? icon(ic) : ''}<span>${label}</span></a>`;
const segs = '<span class="segs" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
const lines = (arr) => arr.map((l, i) => `<span class="ln"><span${i === arr.length - 1 ? ' class="hot"' : ''}>${l}</span></span>`).join(' ');
const faqBlock = (items) => `<div class="faq">${items.map(([q, a], i) => `<details name="faq"${i ? '' : ' open'}><summary><h3>${esc(q)}</h3>${icon('plus')}</summary><p>${esc(a).replace(/CEP [\d-]+/, '<span class="nb">$&</span>')}</p></details>`).join('')}</div>`;
const hoursText = SITE.hours.map((h) => `${h.label}, ${h.text}`).join(' · ');
const hoursHtml = SITE.hours.map((h) => `<span class="nb">${h.label}, ${h.text}</span>`).join(' · ');
const status = '<span class="status" data-status hidden><i aria-hidden="true"></i><span></span></span>';

const header = (path) => {
  const nav = [['/servicos', 'Serviços'], ['/sobre', 'Sobre'], ['/contato', 'Contato']];
  const li = nav.map(([h, l]) => `<a href="${h}"${path === h ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  return `<a class="skip" href="#conteudo">Ir para o conteúdo</a>
<header class="top" data-top><div class="wrap top-in">
<a class="logo" href="/" aria-label="${SITE.name}, página inicial"><img src="/img/logo-negativo.svg" width="285" height="72" alt="${SITE.name}"></a>
<nav class="nav" aria-label="Principal">${li}</nav>
${status}
${btn(wa(MSG), 'Pedir orçamento')}
<button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu"><i></i><i></i></button>
</div><div class="rev" aria-hidden="true"><i></i></div></header>
<div class="menu" id="menu" hidden><nav aria-label="Menu"><a href="/">Início</a>${li}</nav><ul>${SERVICES.map((s) => `<li><a href="/servicos/${s.slug}">${s.short}</a></li>`).join('')}</ul><p>${SITE.street}<br>${hoursHtml}</p></div>`;
};

const dock = `<nav class="dock" aria-label="Contato rápido"><a class="dock-main" href="${wa(MSG)}" target="_blank" rel="noopener">${icon('whats')}<span>WhatsApp</span></a><a href="${tel}">${icon('phone')}<span>Ligar</span></a><a href="${SITE.maps}" target="_blank" rel="noopener">${icon('pin')}<span>Rota</span></a></nav>`;

const cta = (msg = MSG, title = 'Traga o seu veículo. Faça um orçamento!') => `<section class="cta"><div class="wrap cta-in"><img src="/img/simbolo.svg" width="120" height="120" alt="" loading="lazy"><div><h2>${title}</h2><p>${hoursHtml}<br>${SITE.street}, ${SITE.district}</p></div><div class="cta-act">${btn(wa(msg), 'Agendar agora', { kind: 'dark' })}<a class="cta-tel" href="${tel}">${SITE.phone}</a></div></div><div class="check" aria-hidden="true"></div></section>`;

const footer = `<footer class="foot"><div class="wrap foot-in">
<div class="foot-brand"><img src="/img/logo-negativo.svg" width="285" height="72" alt="${SITE.name}" loading="lazy"><p>Oficina mecânica na Asa Norte, em Brasília. Do óleo ao motor diesel.</p></div>
<div><h2>Serviços</h2><ul>${SERVICES.map((s) => `<li><a href="/servicos/${s.slug}">${s.short}</a></li>`).join('')}</ul></div>
<address><h2>Oficina</h2><ul><li><a href="${SITE.maps}" target="_blank" rel="noopener">${SITE.street}<br>${SITE.district}, ${SITE.city} - ${SITE.state}<br>CEP ${SITE.zip}</a></li><li><a href="${tel}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagramHandle}</a></li></ul></address>
<div><h2>Horário</h2><ul>${SITE.hours.map((h) => `<li>${h.label}<br><b>${h.text}</b></li>`).join('')}<li>Domingo<br><b>Fechado</b></li></ul></div>
</div><div class="wrap foot-end"><p>© ${new Date().getFullYear()} ${SITE.legalName}</p><p>Desenvolvido por <a href="https://agenciaempatia.com.br/" target="_blank" rel="noopener">Agência Empatia</a></p></div></footer>`;

/* ---------- dados estruturados ---------- */
const ID = `${SITE.url}/#oficina`;
const business = {
  '@type': 'AutoRepair', '@id': ID, name: SITE.name, alternateName: 'Oficina Asa Norte - Serviços Automotivos', legalName: SITE.legalName, slogan: SITE.tagline,
  description: 'Oficina mecânica na Asa Norte, em Brasília, com mecânica geral, motor a diesel, baterias com troca em domicílio, óleo, alinhamento, suspensão, auto elétrica e escapamento.',
  url: `${SITE.url}/`, telephone: `+${SITE.e164}`, email: SITE.email,
  logo: `${SITE.url}/img/icone-512.png`, image: [`${SITE.url}/img/fachada-1500.webp`, `${SITE.url}/img/raptor-1500.webp`, `${SITE.url}/img/oficina-1500.webp`],
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.state, postalCode: SITE.zip, addressCountry: 'BR' },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng }, hasMap: SITE.maps,
  openingHoursSpecification: SITE.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  areaServed: [{ '@type': 'Place', name: 'Asa Norte, Brasília' }, { '@type': 'City', name: 'Brasília' }],
  contactPoint: { '@type': 'ContactPoint', telephone: `+${SITE.e164}`, contactType: 'customer service', availableLanguage: 'pt-BR' },
  knowsAbout: SERVICES.map((s) => s.name), sameAs: [SITE.instagram, SITE.maps],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Serviços automotivos', itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@id': `${SITE.url}/servicos/${s.slug}#servico`, '@type': 'Service', name: s.name, url: `${SITE.url}/servicos/${s.slug}` } })) },
};
const faqLd = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

/* ---------- documento ---------- */
function doc({ path, title, description, body, crumbs = [], ld = [], og = 'padrao', preload = '', noindex = false, cls = '', assets }) {
  const url = SITE.url + path;
  const graph = [business,
    { '@type': 'WebSite', '@id': `${SITE.url}/#site`, url: `${SITE.url}/`, name: SITE.name, inLanguage: 'pt-BR', publisher: { '@id': ID } },
    { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: title, description, inLanguage: 'pt-BR', isPartOf: { '@id': `${SITE.url}/#site` }, about: { '@id': ID } },
    ...(crumbs.length ? [{ '@type': 'BreadcrumbList', itemListElement: [['Início', '/'], ...crumbs].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE.url + p })) }] : []), ...ld];
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">`}
<meta name="theme-color" content="#0b1424">
<meta name="geo.region" content="BR-DF"><meta name="geo.placename" content="Asa Norte, Brasília"><meta name="geo.position" content="${SITE.geo.lat};${SITE.geo.lng}">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/og/${og}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/icone-180.png"><link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/noto-sans.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="${assets.css}">
<script>document.documentElement.classList.add('js')</script>
<script src="${assets.js}" defer></script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
</head>
<body${cls ? ` class="${cls}"` : ''}>
${sprite()}
${header(path)}
<main id="conteudo">${body}</main>
${footer}
${dock}
</body>
</html>
`;
}
const crumbNav = (items) => `<nav class="crumbs" aria-label="Você está em"><a href="/">Início</a>${items.map(([n, p], i) => (i === items.length - 1 ? `<span aria-current="page">${n}</span>` : `<a href="${p}">${n}</a>`)).join('')}</nav>`;
const preloadImg = (name, sizes) => { const ws = widths(name); return `<link rel="preload" as="image" type="image/webp" imagesrcset="${ws.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')}" imagesizes="${sizes}" fetchpriority="high">\n`; };

/* ---------- home ---------- */
const LEVELS = { 1: ['Dá para agendar', 0.18], 2: ['Não adie', 0.62], 3: ['Resolva já', 0.93] };
const diagnosis = () => {
  const first = SYMPTOMS[0], s0 = bySlug[first.service];
  return `<section class="diag" id="diagnostico"><div class="wrap diag-in">
<div class="diag-head"><h2 class="h">${lines(['Seu carro', 'está avisando?'])}</h2><p>Toque no que ele está sentindo. A gente mostra a causa provável e a pressa de resolver.</p></div>
<div class="diag-list" role="group" aria-label="Sintomas do carro">${SYMPTOMS.map((s, i) => `<a href="/servicos/${s.service}" data-sym aria-pressed="${!i}" data-rpm="${LEVELS[s.level][1]}" data-level="${s.level}" data-lv="${LEVELS[s.level][0]}" data-cause="${esc(s.cause)}" data-tip="${esc(s.tip)}" data-name="${esc(bySlug[s.service].short)}" data-wa="${wa(`Olá! Vim pelo site. Meu carro está assim: ${s.label.toLowerCase()}. Pode me ajudar?`)}">${s.label}</a>`).join('')}</div>
<div class="diag-out" data-out data-level="${first.level}">${dial({ cls: 'dial-s', numbers: false })}
<div class="diag-res" aria-live="polite"><strong data-o="lv">${LEVELS[first.level][0]}</strong><p data-o="cause">${first.cause}</p><p class="tip" data-o="tip">${first.tip}</p></div>
<div class="diag-act">${btn(wa(`Olá! Vim pelo site. Meu carro está assim: ${first.label.toLowerCase()}. Pode me ajudar?`), 'Contar pro mecânico')}<a class="more" data-o="link" href="/servicos/${first.service}">Ver <span data-o="name">${s0.short}</span></a></div></div>
</div><p class="wrap fine">Orientação inicial. Quem confirma a causa é o diagnóstico na oficina.</p></section>`;
};
const PANELS = [
  { slug: 'motor-a-diesel', cls: 'p-navy', h: ['Motor a diesel', 'é com quem entende.'], p: 'Picape, van ou caminhonete: diagnóstico e reparo em motor diesel de todos os fabricantes, sem chute e sem troca de peça à toa.', b: 'Falar com um mecânico', img: 'diesel', tag: 'Especialidade da casa' },
  { slug: 'alinhamento-e-balanceamento', cls: 'p-orange', h: ['Carro puxando', 'pro lado?'], p: 'Ajustamos o ângulo das rodas na especificação do fabricante e acabamos com a vibração no volante. Seu pneu para de gastar torto.', b: 'Agendar agora', img: 'volvo-recorte' },
  { slug: 'baterias', cls: 'p-slash', h: ['Bateria arriou?', 'A gente vai até você.'], p: 'Trabalhamos com todas as marcas e fazemos a troca onde seu carro estiver. Sem guincho, sem fila, sem perder o dia.', b: 'Pedir agora', img: 'compass' },
  { slug: 'troca-de-oleo', cls: 'p-dark', h: ['Óleo novo,', 'desempenho máximo.'], p: 'Óleo vencido gasta mais combustível e desgasta o motor. A gente troca com o óleo certo para a especificação do seu carro.', b: 'Agendar troca', img: 'oleo', km: true },
];
const panels = () => `<section class="stack" aria-label="Serviços em destaque">${PANELS.map((p) => { const s = bySlug[p.slug]; return `<article class="panel ${p.cls}"><div class="panel-in"><div class="panel-txt">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<h2 class="h">${lines(p.h)}</h2><p>${p.p}</p>${p.km ? '<dl class="km"><div><dt>Óleo mineral</dt><dd>5 mil km</dd></div><div><dt>Óleo sintético</dt><dd>10 mil km</dd></div></dl>' : ''}<div class="acts">${btn(wa(waMsg(s)), p.b, { kind: p.cls === 'p-orange' ? 'dark' : 'main' })}<a class="more" href="/servicos/${p.slug}">Saiba mais<span class="vh"> sobre ${s.short.toLowerCase()}</span></a></div></div><div class="panel-img">${img(p.img, s.alt, { sizes: '(min-width:900px) 55vw, 100vw' })}</div></div></article>`; }).join('')}</section>`;

const serviceGrid = (except) => `<ul class="grid">${SERVICES.filter((s) => s.slug !== except).map((s) => `<li><a href="/servicos/${s.slug}">${gear(s.icon)}<span><h3>${s.short}</h3><p>${s.card}</p></span>${icon('arrow', 'go')}</a></li>`).join('')}</ul>`;

const steps = `<section class="steps"><div class="wrap"><h2 class="h">${lines(['Do problema', 'à chave na mão.'])}</h2><ol>
<li><h3>Conte o que houve</h3><p>Mande modelo, ano e sintoma pelo WhatsApp. Se for bateria, mande também a localização.</p></li>
<li><h3>Traga o carro</h3><p>A oficina fica na SCLRN 706, Bloco C. De segunda a sexta até as 17h, e sábado até as 13h.</p></li>
<li><h3>Receba o orçamento</h3><p>O mecânico analisa e explica o que precisa de reparo ou troca. Você decide com tudo na mesa.</p></li>
<li><h3>Volte a rodar</h3><p>O serviço segue a especificação do fabricante do seu carro, do óleo ao motor.</p></li></ol></div></section>`;

const rating = `<section class="rate"><div class="wrap rate-in"><div class="rate-num"><p class="big"><span>${SITE.rating.value}</span>${icon('star')}</p><p>de 5, em <b>${SITE.rating.count} avaliações</b> no Google</p><small>Consulta em ${SITE.rating.when}</small></div>
<div class="rate-txt"><h2 class="h">Quem já trouxe o carro, recomenda.</h2><p>Transparência do diagnóstico até a entrega, orçamento justo e serviço na especificação do fabricante. É assim que a oficina trabalha na 706 Norte.</p><div class="acts">${btn(SITE.maps, 'Ler avaliações no Google', { kind: 'dark', ic: 'star' })}<a class="more" href="/sobre">Conheça a oficina</a></div></div></div>
<figure class="rate-img">${img('fachada', 'Fachada da Oficina Asa Norte na SCLRN 706, com a placa da oficina e carros estacionados')}</figure></section>`;

const place = `<section class="place" id="onde-fica"><div class="wrap place-in"><div><h2 class="h">${lines(['Na 706 Norte,', 'fácil de chegar.'])}</h2>${status}<dl>
<div><dt>Endereço</dt><dd>${SITE.street}<br>${SITE.district}, ${SITE.city} - ${SITE.state}, CEP ${SITE.zip}</dd></div>
<div><dt>Horário</dt><dd>${SITE.hours.map((h) => `${h.label}: ${h.text}`).join('<br>')}</dd></div>
<div><dt>WhatsApp e telefone</dt><dd><a href="${tel}">${SITE.phone}</a></dd></div>
<div><dt>E-mail</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div></dl>
<div class="acts">${btn(SITE.maps, 'Traçar rota', { ic: 'pin' })}</div></div>
<div class="map" data-map="${SITE.mapsEmbed}">${img('raptor', 'Picape em frente à entrada da Oficina Asa Norte, com a placa de marcas atendidas', { sizes: '(min-width:900px) 50vw, 100vw' })}<a class="btn btn-main" href="${SITE.maps}" target="_blank" rel="noopener">${icon('pin')}<span>Abrir mapa</span></a></div></div></section>`;

// Cards presos às rodas da picape: traseira, dianteira e do outro lado.
const WHEELS = [['suspensao', 'Suspensão', 'Firme no buraco'], ['alinhamento-e-balanceamento', 'Alinhamento', 'Volante reto, sem puxar'], ['mecanica-geral', 'Freios', 'Checados na revisão']];
const HERO_SIZES = '(min-width:900px) 62vw, 118vw';
export const home = (assets) => doc({
  assets, path: '/', cls: 'home',
  title: 'Oficina mecânica na Asa Norte, Brasília | 706 Norte',
  description: 'Oficina mecânica na SCLRN 706, Asa Norte: motor a diesel, bateria em casa, óleo, alinhamento, suspensão e elétrica. Nota 4,9 no Google. Peça orçamento.',
  preload: preloadImg('hilux-recorte', HERO_SIZES),
  ld: [faqLd(HOME_FAQ)],
  body: `<section class="hero" data-hero><div class="hero-bg" aria-hidden="true"><div class="band"></div>${dial({ cls: 'dial-h' })}</div>
<div class="wrap hero-txt"><h1 class="h">${lines(['Oficina', 'mecânica na', 'Asa Norte.'])}</h1><p>Do óleo ao motor diesel, num só lugar, na 706 Norte. Cada serviço segue a especificação do fabricante do seu carro.</p><div class="acts">${btn(wa(MSG), 'Pedir orçamento')}<a class="more" href="#diagnostico">Meu carro está avisando</a></div>
<a class="stars" href="${SITE.maps}" target="_blank" rel="noopener"><b>${SITE.rating.value}</b>${icon('star')}<span>${SITE.rating.count} avaliações no Google</span></a></div>
<div class="truck">${img('hilux-recorte', 'Picape Toyota Hilux cabine dupla', { sizes: HERO_SIZES, eager: true })}<ul class="tips">${WHEELS.map(([slug, t, d]) => `<li><a href="/servicos/${slug}"><b>${t}</b><span>${d}</span></a></li>`).join('')}</ul></div></section>
<section class="brands" aria-label="Marcas atendidas"><div class="track"><ul>${SITE.brands.map((b) => `<li>${b}</li>`).join('')}</ul><ul aria-hidden="true">${SITE.brands.map((b) => `<li>${b}</li>`).join('')}</ul></div></section>
${diagnosis()}
${panels()}
<section class="svc"><div class="wrap"><div class="svc-head"><h2 class="h">${lines(['Tudo que seu carro', 'precisa, aqui.'])}</h2><p>Oito especialidades na mesma oficina. Escolha a sua e veja os sinais, o que está incluso e as dúvidas comuns.</p></div>${serviceGrid()}</div></section>
${rating}
${steps}
<section class="ask"><div class="wrap ask-in"><h2 class="h">Perguntas de quem está com o carro na mão</h2>${faqBlock(HOME_FAQ)}</div></section>
${place}
${cta()}`,
});

/* ---------- serviços ---------- */
const CUT = { 'alinhamento-e-balanceamento': 'volvo-recorte', suspensao: 'raptor-recorte' };
const PH_SIZES = '(min-width:900px) 52vw, 100vw';
const pageHero = ({ crumbs, h1, p, acts = '', image, alt, cut }) => `<section class="ph ${cut ? 'ph-cut' : ''}"><div class="wrap ph-txt">${crumbNav(crumbs)}<h1 class="h">${lines(h1)}</h1>${segs}<p class="lead">${p}</p>${acts}</div><div class="ph-img">${img(cut || image, alt, { sizes: PH_SIZES, eager: true })}</div></section>`;

const oilTool = `<section class="oil"><div class="wrap oil-in"><div><h2 class="h">${lines(['Quando é a', 'próxima troca?'])}</h2><p>Informe a quilometragem da última troca. A conta usa a referência da oficina: 5 mil km no mineral e 10 mil km no sintético.</p></div>
<form data-oil><label>Km na última troca<input type="number" inputmode="numeric" min="0" step="100" placeholder="45000" data-last></label><label>Km de hoje<input type="number" inputmode="numeric" min="0" step="100" placeholder="49200" data-now></label><fieldset><legend>Tipo de óleo</legend><label><input type="radio" name="oleo" value="5000" checked>Mineral</label><label><input type="radio" name="oleo" value="10000">Sintético</label></fieldset><output data-res aria-live="polite">Preencha para ver a próxima troca.</output></form></div></section>`;

export const service = (s, assets) => {
  const path = `/servicos/${s.slug}`, crumbs = [['Serviços', '/servicos'], [s.short, path]];
  return doc({
    assets, path, title: s.title, description: s.description, crumbs, og: s.slug,
    preload: preloadImg(CUT[s.slug] || s.photo, PH_SIZES),
    ld: [{ '@type': 'Service', '@id': `${SITE.url}${path}#servico`, name: s.name, serviceType: s.name, description: s.answer, url: SITE.url + path, provider: { '@id': ID }, areaServed: { '@type': 'City', name: 'Brasília' }, image: `${SITE.url}/img/${s.photo}-1500.webp`, availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://wa.me/${SITE.e164}`, servicePhone: `+${SITE.e164}` } }, faqLd(s.faq)],
    body: `${pageHero({ crumbs, h1: s.h1, p: s.answer, image: s.photo, alt: s.alt, cut: CUT[s.slug], acts: `<div class="acts">${btn(wa(waMsg(s)), 'Pedir orçamento')}<a class="more" href="${tel}">Ligar ${SITE.phone}</a></div>` })}
<section class="sig"><div class="wrap sig-in"><div><h2 class="h">${lines(['Sinais', 'de alerta'])}</h2><ol class="alerts">${s.signs.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>
<div class="inc"><h2 class="h">O que entra no serviço</h2><ul>${s.includes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>
${s.slug === 'troca-de-oleo' ? oilTool : ''}
<section class="ask"><div class="wrap ask-in"><h2 class="h">Dúvidas sobre ${s.short.toLowerCase()}</h2>${faqBlock(s.faq)}</div></section>
<section class="svc"><div class="wrap"><h2 class="h">Aproveite a visita</h2>${serviceGrid(s.slug)}</div></section>${cta(waMsg(s))}`,
  });
};

export const services = (assets) => doc({
  assets, path: '/servicos', crumbs: [['Serviços', '/servicos']],
  title: 'Serviços automotivos na Asa Norte, Brasília',
  description: 'Mecânica geral, motor a diesel, baterias em domicílio, troca de óleo, alinhamento, suspensão, auto elétrica e escapamento na SCLRN 706, Asa Norte.',
  preload: preloadImg('oficina', PH_SIZES),
  ld: [{ '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE.url}/servicos/${s.slug}` })) }],
  body: `${pageHero({ crumbs: [['Serviços', '/servicos']], h1: ['Nossos', 'serviços'], p: 'Do óleo ao motor diesel, cada serviço segue a especificação do fabricante do seu carro.', image: 'oficina', alt: bySlug['mecanica-geral'].alt, acts: `<div class="acts">${btn(wa(MSG), 'Pedir orçamento')}</div>` })}<section class="svc"><div class="wrap"><h2 class="vh">Lista de serviços</h2>${serviceGrid()}</div></section>${diagnosis()}${cta()}`,
});

export const about = (assets) => doc({
  assets, path: '/sobre', crumbs: [['Sobre', '/sobre']],
  title: 'Quem somos | Oficina Asa Norte, Brasília',
  description: 'Conheça a Oficina Asa Norte, na SCLRN 706, em Brasília: diagnóstico transparente, orçamento justo e serviço na especificação do fabricante.',
  preload: preloadImg('fachada', PH_SIZES),
  ld: [{ '@type': 'AboutPage', url: `${SITE.url}/sobre`, mainEntity: { '@id': ID } }],
  body: `${pageHero({ crumbs: [['Sobre', '/sobre']], h1: ['Quem', 'somos'], p: 'A Oficina Asa Norte é uma oficina mecânica na SCLRN 706, em Brasília. Cuida de carros de passeio, picapes, vans e caminhonetes, com especialidade em motor a diesel.', image: 'fachada', alt: 'Fachada da Oficina Asa Norte na SCLRN 706' })}
<section class="vals"><div class="wrap"><h2 class="h">${lines(['Como a gente', 'trabalha'])}</h2><div class="vals-in"><figure>${img('oleo', bySlug['troca-de-oleo'].alt, { sizes: '(min-width:900px) 45vw, 100vw' })}</figure><dl>
<div><dt>Transparência</dt><dd>Honestidade e ética em todas as etapas, do diagnóstico correto até a execução do reparo necessário.</dd></div>
<div><dt>Orçamento justo</dt><dd>Você sabe o que precisa ser feito e por quê, com atendimento no prazo combinado.</dd></div>
<div><dt>Segurança e garantia</dt><dd>Serviço conforme as normas vigentes e as especificações exigidas pelos fabricantes.</dd></div>
<div><dt>Respeito no atendimento</dt><dd>Desde o primeiro contato, pelo site, telefone ou WhatsApp. Troca de bateria, só pedir de casa.</dd></div></dl></div></div></section>
${rating}
<section class="multi"><div class="wrap multi-in"><h2 class="h">Dezoito marcas na placa da oficina</h2><ul>${SITE.brands.map((b) => `<li>${b}</li>`).join('')}</ul></div></section>${place}${cta()}`,
});

export const contact = (assets) => doc({
  assets, path: '/contato', crumbs: [['Contato', '/contato']],
  title: 'Contato e endereço | Oficina Asa Norte',
  description: 'Fale com a Oficina Asa Norte: WhatsApp (61) 98673-0561, SCLRN 706, Bloco C, Loja 60, Brasília. Segunda a sexta, 8h às 17h, e sábado, 8h às 13h.',
  preload: preloadImg('raptor', PH_SIZES),
  ld: [{ '@type': 'ContactPage', url: `${SITE.url}/contato`, mainEntity: { '@id': ID } }],
  body: `${pageHero({ crumbs: [['Contato', '/contato']], h1: ['Fale com', 'a gente'], p: `WhatsApp e telefone: ${SITE.phone}. A oficina fica na ${SITE.street}, na Asa Norte, em Brasília.`, image: 'raptor', alt: bySlug.suspensao.alt, acts: `<div class="acts">${btn(wa(MSG), 'Chamar no WhatsApp')}<a class="more" href="${tel}">Ligar agora</a></div>` })}
<section class="form"><div class="wrap form-in"><div><h2 class="h">${lines(['Agende em', 'um minuto'])}</h2><p>Preencha e a mensagem abre pronta no seu WhatsApp. É só enviar.</p></div>
<form action="https://wa.me/${SITE.e164}" method="get" target="_blank" data-book><input type="hidden" name="text" value="${esc(MSG)}">
<label>Seu nome<input type="text" autocomplete="given-name" data-k="Nome" required></label><label>Carro e ano<input type="text" placeholder="Hilux 2018" data-k="Carro" required></label>
<label>Serviço<select data-k="Serviço"><option>Não sei, preciso de diagnóstico</option>${SERVICES.map((s) => `<option>${s.short}</option>`).join('')}</select></label>
<label>Melhor dia<select data-k="Dia"><option>O quanto antes</option>${['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'].map((d) => `<option>${d}</option>`).join('')}<option>Sábado até as 13h</option></select></label>
<label class="full">O que está acontecendo?<textarea rows="3" data-k="Detalhes" placeholder="Barulho na frente quando passo em lombada"></textarea></label>
<button class="btn btn-main" type="submit">${icon('whats')}<span>Abrir no WhatsApp</span></button></form></div></section>${place}`,
});

export const notFound = (assets) => doc({
  assets, path: '/404', noindex: true, title: 'Página não encontrada | Oficina Asa Norte', description: 'A página que você procura não existe ou mudou de endereço.',
  body: `<section class="ph ph-404"><div class="wrap ph-txt"><h1 class="h">${lines(['Página fora', 'da estrada.'])}</h1><p class="lead">O endereço mudou ou não existe. Volte para o início ou veja os serviços.</p><div class="acts">${btn('/', 'Ir para o início', { ic: 'arrow', ext: false })}<a class="more" href="/servicos">Ver serviços</a></div></div></section>`,
});

// Página usada só para gerar as imagens de compartilhamento (scripts/og.mjs).
export const ogCard = (h1, image, css) => `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>og</title><link rel="stylesheet" href="${css}"><body class="og">${sprite()}<div class="og-img ${image.endsWith('recorte') ? 'cut' : ''}"><img src="/img/${image}-${widths(image)[2]}.webp" alt=""></div><div class="og-txt"><img src="/img/logo-negativo.svg" width="330" alt=""><div class="h">${lines(h1)}</div>${segs}<p>SCLRN 706, Asa Norte · ${SITE.phone}</p></div></body></html>`;
export { SERVICES, SITE, HOME_FAQ, CUT, hoursText };
