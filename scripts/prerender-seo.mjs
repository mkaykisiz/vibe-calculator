/**
 * Post-build SEO step for Vite SPAs deployed on Vercel.
 *
 * Reads seo.config.json and, for every route, writes dist/<route>/index.html
 * with route-specific <title>, meta description, canonical, Open Graph,
 * JSON-LD and a crawlable static fallback inside #root (React's createRoot
 * replaces it on load). Also writes dist/sitemap.xml and dist/robots.txt.
 *
 * Tags carry data-rh="true" so react-helmet-async (if used) replaces them
 * instead of adding duplicates on the client.
 *
 * Why: without this, deep links like /some-tool return Vercel 404 and every
 * page shares the same generic <title>, so Google cannot index the tools.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const config = JSON.parse(fs.readFileSync(path.join(root, 'seo.config.json'), 'utf-8'));
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const today = new Date().toISOString().split('T')[0];

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const urlFor = (p) => config.siteUrl.replace(/\/$/, '') + (p === '/' ? '/' : p);

function jsonLd(route) {
  const url = urlFor(route.path);
  const graph = [];
  if (route.path === '/') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${url}#website`,
      url,
      name: config.siteName,
      inLanguage: config.lang,
      publisher: { '@type': 'Organization', name: 'Vimodes', url: 'https://www.vimodes.com/' },
    });
  }
  graph.push({
    '@type': route.schemaType || 'WebApplication',
    name: route.h1 || route.title,
    url,
    description: route.description,
    inLanguage: config.lang,
    applicationCategory: route.applicationCategory || config.applicationCategory || 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: config.currency || 'TRY' },
  });
  if (route.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: config.siteName, item: urlFor('/') },
        { '@type': 'ListItem', position: 2, name: route.h1 || route.title, item: url },
      ],
    });
  }
  if (route.faq && route.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function staticBody(route) {
  const links = config.routes
    .filter((r) => r.path !== route.path)
    .map((r) => `<li><a href="${r.path}">${esc(r.h1 || r.title)}</a></li>`)
    .join('');
  const faq = (route.faq || [])
    .map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`)
    .join('');
  return `<div id="root"><main><h1>${esc(route.h1 || route.title)}</h1><p>${esc(route.intro || route.description)}</p>${faq}<nav><ul>${links}</ul></nav></main></div>`;
}

function render(route) {
  const url = urlFor(route.path);
  const title = route.title;
  const image = config.ogImage || `${urlFor('/')}vibemodes.svg`;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" data-rh="true" />`,
    `<link rel="canonical" href="${url}" data-rh="true" />`,
    `<meta property="og:type" content="website" data-rh="true" />`,
    `<meta property="og:site_name" content="${esc(config.siteName)}" data-rh="true" />`,
    `<meta property="og:locale" content="${esc(config.locale || 'tr_TR')}" data-rh="true" />`,
    `<meta property="og:title" content="${esc(title)}" data-rh="true" />`,
    `<meta property="og:description" content="${esc(route.description)}" data-rh="true" />`,
    `<meta property="og:url" content="${url}" data-rh="true" />`,
    `<meta property="og:image" content="${image}" data-rh="true" />`,
    `<meta name="twitter:card" content="summary_large_image" data-rh="true" />`,
    `<meta name="twitter:title" content="${esc(title)}" data-rh="true" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" data-rh="true" />`,
    `<script type="application/ld+json">${jsonLd(route)}</script>`,
  ].join('\n    ');

  let html = template
    .replace(/<html[^>]*>/i, `<html lang="${config.lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
    .replace(/<meta\s+property="(og|twitter):[^"]*"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '')
    .replace(/<\/head>/i, `    ${head}\n  </head>`)
    .replace(/<div id="root">\s*<\/div>/i, staticBody(route));
  return html;
}

for (const route of config.routes) {
  const html = render(route);
  const out = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${config.routes
  .map((r) => `  <url>\n    <loc>${urlFor(r.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${config.siteUrl.replace(/\/$/, '')}/sitemap.xml\n`
);

console.log(`SEO: prerendered ${config.routes.length} routes, sitemap.xml and robots.txt written.`);
