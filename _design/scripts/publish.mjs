// Copy the Vite build (_design/dist) to the repository root, which is what
// GitHub Pages serves. Run via `npm run publish:site`.
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', '..'); // repo root
const dist = path.resolve(import.meta.dirname, '..', 'dist');

const exists = async p => {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
};

if (!(await exists(dist))) {
  console.error('No dist/ found — run `npm run build` first.');
  process.exit(1);
}

const entries = await fs.readdir(dist, {withFileTypes: true});
const copied = [];

for (const entry of entries) {
  const from = path.join(dist, entry.name);
  const to = path.join(root, entry.name);

  if (entry.isDirectory() && entry.name === 'assets') {
    await fs.rm(to, {recursive: true, force: true});
  } else if (entry.name.endsWith('.html')) {
    // index.html is replaced wholesale
  }

  await fs.cp(from, to, {recursive: true, force: true});
  copied.push(entry.name);
}

console.log(`Published ${copied.length} items to ${root}`);
for (const name of copied.sort()) console.log(`  ${name}`);
