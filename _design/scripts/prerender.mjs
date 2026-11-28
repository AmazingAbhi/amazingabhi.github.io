// Bake the rendered app into dist/index.html so crawlers (and No-JS clients)
// see the real content instead of an empty <div id="root">.
// Runs after `vite build` and `vite build --ssr src/entry-server.tsx`.
import fs from 'node:fs/promises';
import path from 'node:path';

const here = import.meta.dirname;
const root = path.resolve(here, '..');
const distIndex = path.join(root, 'dist', 'index.html');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const [template, mod] = await Promise.all([
  fs.readFile(distIndex, 'utf8'),
  import(pathToFileUrl(ssrEntry)),
]);

function pathToFileUrl(p) {
  return 'file:///' + p.replaceAll('\\', '/');
}

const html = mod.render();
if (!html || html.length < 2000) {
  throw new Error(`Prerender produced suspiciously little HTML (${html.length} chars)`);
}

const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

const out = template.replace(marker, `<div id="root">${html}</div>`);
await fs.writeFile(distIndex, out, 'utf8');

const text = out
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

console.log(
  `Prerendered ${html.length.toLocaleString()} chars of HTML · ${text.length.toLocaleString()} chars of crawlable text`,
);
console.log(text.slice(0, 160) + '…');
