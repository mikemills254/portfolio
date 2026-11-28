/**
 * Runs after the client build and the server build (dist-server/). Renders every
 * public route to full HTML so crawlers and link-preview bots get the real page:
 * content, title, description, canonical, Open Graph and robots tags.
 *
 *   dist/index.html          home, prerendered
 *   dist/<route>/index.html  each other route, prerendered
 *   dist/app-shell.html      empty shell for anything else (SPA fallback in _redirects)
 *
 * Each page's head tags come from its own <Seo> component (React outputs them at
 * the top of the rendered HTML), so there is no second copy of the metadata here.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const template = readFileSync(path.join(distDir, 'index.html'), 'utf-8');
if (!template.includes('<div id="root"></div>')) {
    throw new Error('prerender: dist/index.html is missing the <div id="root"></div> placeholder');
}
writeFileSync(path.join(distDir, 'app-shell.html'), template);

const { render, caseStudies, routeMeta } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);

const routes = ['/', ...Object.keys(routeMeta), ...caseStudies.map((c) => `/work/${c.slug}`)];

// Default head tags in index.html that each page replaces with its own.
const DEFAULT_HEAD_TAGS = [
    /\s*<title>[\s\S]*?<\/title>/,
    /\s*<meta\s+name="description"[\s\S]*?\/>/,
    /\s*<link rel="canonical"[^>]*>/,
    /\s*<meta\s+property="og:(?!site_name)[^"]*"[\s\S]*?\/>/g,
    /\s*<meta\s+name="twitter:[^"]*"[\s\S]*?\/>/g,
    /\s*<meta\s+name="robots"[^>]*>/,
];

// Head tags React hoists to the start of the rendered output.
const LEADING_HEAD = /^(?:<title>[^<]*<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)+/;

for (const route of routes) {
    const rendered = await render(route);
    const head = rendered.match(LEADING_HEAD)?.[0] ?? '';
    const body = rendered.slice(head.length);
    if (!head.includes('<title>')) throw new Error(`prerender: ${route} rendered without a <title>`);
    if (body.length < 500) throw new Error(`prerender: ${route} rendered almost no content`);

    let html = template;
    for (const pattern of DEFAULT_HEAD_TAGS) html = html.replace(pattern, '');
    html = html.replace('</head>', `  ${head}\n</head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);

    const outDir = route === '/' ? distDir : path.join(distDir, route.replace(/^\//, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(path.join(outDir, 'index.html'), html);
    console.log(`prerender: ${route}`);
}

rmSync(serverDir, { recursive: true, force: true });
