import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = import.meta.dirname;
const sizes = [16, 32, 64, 128];
const simplePackage = JSON.parse(await fs.readFile(path.join(root, 'node_modules/simple-icons/package.json'), 'utf8'));
const lucidePackage = JSON.parse(await fs.readFile(path.join(root, 'node_modules/lucide-static/package.json'), 'utf8'));
const brands = JSON.parse(await fs.readFile(path.join(root, 'node_modules/simple-icons/data/simple-icons.json'), 'utf8'));
const generic = JSON.parse(await fs.readFile(path.join(root, 'generic.json'), 'utf8'));
const records = [];

for (const size of sizes) {
  await fs.rm(path.join(root, `${size}x${size}`), { recursive: true, force: true });
  await fs.mkdir(path.join(root, `${size}x${size}`), { recursive: true });
}

async function exportIcon(name, svg, record) {
  const buffer = Buffer.from(svg);
  for (const size of sizes) {
    await sharp(buffer, { density: Math.max(72, Math.ceil(size * 3)) })
      .resize(size, size, { fit: 'contain' })
      .png({ compressionLevel: 9, palette: true })
      .toFile(path.join(root, `${size}x${size}`, `${name}.png`));
  }
  records.push({ filename: `${name}.png`, ...record });
}

for (const brand of brands.sort((a, b) => a.slug.localeCompare(b.slug))) {
  const svg = await fs.readFile(path.join(root, 'node_modules/simple-icons/icons', `${brand.slug}.svg`), 'utf8');
  await exportIcon(brand.slug, svg, {
    title: brand.title, kind: 'brand', source: brand.source,
    license: brand.license ?? null, upstream: `simple-icons@${simplePackage.version}`
  });
}

for (const [name, lucideName] of Object.entries(generic).sort(([a], [b]) => a.localeCompare(b))) {
  const svg = await fs.readFile(path.join(root, 'node_modules/lucide-static/icons', `${lucideName}.svg`), 'utf8');
  await exportIcon(`generic-${name}`, svg, {
    title: name.replaceAll('-', ' '), kind: 'generic', source: 'https://lucide.dev/icons/',
    license: { type: 'ISC', url: 'https://github.com/lucide-icons/lucide/blob/main/LICENSE' },
    upstream: `lucide-static@${lucidePackage.version}`
  });
}

await fs.writeFile(path.join(root, 'catalog.json'), `${JSON.stringify(records, null, 2)}\n`);
console.log(`Built ${brands.length} brand icons and ${Object.keys(generic).length} generic icons in ${sizes.length} sizes.`);
