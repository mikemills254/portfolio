/**
 * Runs after `vite build` and apply-prerender. Link-preview bots (LinkedIn, WhatsApp,
 * Slack, email clients) read the raw HTML and never run JavaScript, so without this
 * every page previews with the home page's title. For each route in
 * src/data/route-meta.json, write dist/<route>/index.html: the built index.html with
 * that route's title, description, canonical, Open Graph, Twitter and robots tags.
 * Routes that already have a full prerendered page are left alone.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const template = readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const routes = JSON.parse(readFileSync(path.join(root, 'src/data/route-meta.json'), 'utf-8'));

const escapeAttr = (value) =>
    value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Replace the content of a tag matched by `pattern`, failing loudly if the template changed. */
function setTag(html, pattern, replacement, label) {
    if (!pattern.test(html)) throw new Error(`route-meta: could not find ${label} in dist/index.html`);
    return html.replace(pattern, replacement);
}

for (const [route, meta] of Object.entries(routes)) {
    const outDir = path.join(distDir, route.replace(/^\//, ''));
    const outFile = path.join(outDir, 'index.html');
    if (existsSync(outFile)) {
        console.log(`route-meta: ${route} already prerendered, skipping`);
        continue;
    }

    const title = escapeAttr(meta.title);
    const description = escapeAttr(meta.description);
    const canonical = escapeAttr(meta.canonical);
    let html = template;

    html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, '<title>');
    html = setTag(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${description}" />`, 'meta description');
    html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`, 'canonical');
    html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`, 'og:title');
    html = setTag(html, /<meta property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${description}" />`, 'og:description');
    html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`, 'og:url');
    html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`, 'twitter:title');
    html = setTag(html, /<meta name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${description}" />`, 'twitter:description');
    if (meta.type) {
        html = setTag(html, /<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${escapeAttr(meta.type)}" />`, 'og:type');
    }
    if (meta.robots) {
        html = html.replace('</head>', `  <meta name="robots" content="${escapeAttr(meta.robots)}" />\n</head>`);
    }

    mkdirSync(outDir, { recursive: true });
    writeFileSync(outFile, html);
    console.log(`route-meta: wrote dist${route}/index.html`);
}
