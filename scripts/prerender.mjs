// GitHub Pages has no SPA fallback: give every project its own index.html with its own metadata, plus a 404.html.
// Usage: node scripts/prerender.mjs [distDir]. Runs after `vite build`; needs Node 22.18+ to import the .ts content.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { projects } from '../src/content/projects.ts';
import { site } from '../src/content/site.ts';

const ORIGIN = 'https://mohammedgalanazi.github.io';
const dist = resolve(process.argv[2] ?? 'dist');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function replaceOnce(html, pattern, replacement, what) {
  const count = [...html.matchAll(new RegExp(pattern, 'g'))].length;
  if (count !== 1) throw new Error(`prerender: expected exactly one ${what} in index.html, found ${count}`);
  return html.replace(pattern, () => replacement);
}
const title = (html, value) => replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(value)}</title>`, '<title>');
const meta = (html, attr, name, value) =>
  replaceOnce(html, new RegExp(`<meta ${attr}="${name}" content="[^"]*" ?/?>`), `<meta ${attr}="${name}" content="${esc(value)}" />`, `meta ${name}`);

const missing = [];
for (const p of projects)
  for (const m of [p.hero, ...p.gallery, ...(p.parts ? [p.parts.media] : [])])
    for (const path of [m.src, m.poster].filter(Boolean))
      await access(join(dist, path)).catch(() => missing.push(`${p.slug}: ${path}`));
if (missing.length) throw new Error(`prerender: media referenced in src/content/projects.ts is not in ${dist}:\n  ${missing.join('\n  ')}`);

const template = await readFile(join(dist, 'index.html'), 'utf8');

for (const p of projects) {
  const url = `${ORIGIN}/projects/${p.slug}/`;
  let html = title(template, `${p.title} | ${site.name}`);
  html = meta(html, 'name', 'description', p.lead);
  html = meta(html, 'property', 'og:title', p.title);
  html = meta(html, 'property', 'og:description', p.lead);
  // The home page may or may not carry og:url, so replace it or add it.
  html = html.includes('property="og:url"')
    ? meta(html, 'property', 'og:url', url)
    : replaceOnce(html, /<\/head>/, `  <meta property="og:url" content="${esc(url)}" />\n  </head>`, '</head>');
  const dir = join(dist, 'projects', p.slug);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
}

await writeFile(join(dist, '404.html'), meta(title(template, 'Page not found'), 'property', 'og:title', 'Page not found'));
console.log(`prerender: ${projects.length} project pages and 404.html written to ${dist}`);
