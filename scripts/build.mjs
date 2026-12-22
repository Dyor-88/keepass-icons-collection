import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import * as simpleIcons from 'simple-icons';

const root = path.resolve(import.meta.dirname, '..');
const sizes = [16, 32, 64, 128];
const brands = JSON.parse(await fs.readFile(path.join(root, 'catalog/brands.json'), 'utf8'));
const generic = JSON.parse(await fs.readFile(path.join(root, 'catalog/generic.json'), 'utf8'));
const all = process.argv.includes('--all-brands');
const metadata = JSON.parse(await fs.readFile(path.join(root, 'node_modules/simple-icons/data/simple-icons.json'), 'utf8'));
const bySlug = new Map(metadata.map(icon => [icon.slug, icon]));
const selected = all
  ? Object.fromEntries([...new Set(metadata.map(icon => icon.slug))].sort().map(slug => [slug, 'all']))
  : Object.fromEntries(Object.entries(brands).flatMap(([category, slugs]) => slugs.map(slug => [slug, category])));
const out = path.join(root, 'icons');
await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(out, { recursive: true });
const records = [];
const missing = [];

async function writeIcon(kind, name, svg, record) {
  const folder = path.join(out, kind, name);
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(path.join(folder, `${name}.svg`), svg);
  for (const size of sizes) {
    await sharp(Buffer.from(svg), { density: Math.max(72, Math.ceil(size * 3)) })
      .resize(size, size, { fit: 'contain' })
      .png({ compressionLevel: 9, palette: true })
      .toFile(path.join(folder, `${name}-${size}.png`));
  }
  records.push({ kind, slug: name, ...record });
}

for (const [slug, category] of Object.entries(selected).sort(([a], [b]) => a.localeCompare(b))) {
  const icon = bySlug.get(slug);
  const moduleIcon = simpleIcons[`si${slug.replace(/(^|[-_])(.)/g, (_, _sep, c) => c.toUpperCase())}`];
  // The package also publishes one SVG per slug. Read that directly to support
  // slugs whose JS export spelling differs from the filename.
  if (!icon) { missing.push(slug); continue; }
  const svg = moduleIcon?.svg ?? await fs.readFile(path.join(root, `node_modules/simple-icons/icons/${slug}.svg`), 'utf8');
  await writeIcon('brands', slug, svg, {
    title: icon.title, category, source: icon.source, license: icon.license ?? null,
    upstream: `simple-icons@${JSON.parse(await fs.readFile(path.join(root, 'node_modules/simple-icons/package.json'), 'utf8')).version}`
  });
}
if (!all) {
  for (const [name, lucideName] of Object.entries(generic).sort(([a], [b]) => a.localeCompare(b))) {
    const file = path.join(root, `node_modules/lucide-static/icons/${lucideName}.svg`);
    try {
      await writeIcon('generic', name, await fs.readFile(file, 'utf8'), {
        title: name.replaceAll('-', ' '), category: 'generic', source: 'https://lucide.dev/icons/',
        license: { type: 'ISC', url: 'https://github.com/lucide-icons/lucide/blob/main/LICENSE' },
        upstream: `lucide-static@${JSON.parse(await fs.readFile(path.join(root, 'node_modules/lucide-static/package.json'), 'utf8')).version}`
      });
    } catch (error) {
      if (error.code === 'ENOENT') missing.push(`generic/${lucideName}`);
      else throw error;
    }
  }
}
await fs.writeFile(path.join(root, 'catalog/generated.json'), `${JSON.stringify(records, null, 2)}\n`);
console.log(`Built ${records.length} icons in ${sizes.length} PNG sizes plus SVG. Missing: ${missing.join(', ') || 'none'}`);
if (missing.length) process.exitCode = 1;
