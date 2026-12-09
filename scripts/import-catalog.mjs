import { readdir, stat, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const project = process.cwd();
const root = join(project, 'perfumes');
const output = join(project, 'assets', 'data', 'catalog.local.json');
const brands = { oboticario: 'O Boticário', oui: 'O.U.i', avon: 'Avon', eudora: 'Eudora', natura: 'Natura' };
const label = value => value.split('-').filter(Boolean).map(part => part[0].toUpperCase() + part.slice(1)).join(' ');
const key = value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const canonical = value => value.toLowerCase().replaceAll('avon-m', 'avon').replaceAll('nina-secrets-bloom', 'niina-secrets-bloom');
const files = /.(webp|png|jpe?g|avif)$/i;
const existing = JSON.parse(await readFile(output, 'utf8').catch(() => '[]'));
const byImage = new Map(existing.flatMap(item => (item.images || []).map(image => [canonical(image), item])));
const products = [];

async function walk(directory, parts = []) {
  const entries = await readdir(directory, { withFileTypes: true });
  const directories = entries.filter(entry => entry.isDirectory());
  if (!directories.length && parts.length >= 3) {
    const category = parts[0].toLowerCase(); const brandKey = parts[1].toLowerCase(); const hasLine = parts.length >= 4;
    const lineKey = hasLine ? parts[2].toLowerCase() : null; const productKey = hasLine ? parts.slice(3).join('-') : parts[2];
    const id = hasLine ? `${category}-${brandKey}-${lineKey}-${productKey}` : `${category}-${brandKey}-${productKey}`;
    const images = entries.filter(entry => entry.isFile() && files.test(entry.name)).sort((a, b) => a.name.localeCompare(b.name)).map(entry => relative(project, join(directory, entry.name)).replaceAll('\\', '/'));
    const old = images.map(image => byImage.get(canonical(image))).find(Boolean) || existing.find(item => item.category === category && key(item.name) === key(label(productKey)));
    products.push({ id, name: old?.name || label(productKey), brand: old?.brand || brands[brandKey] || label(brandKey), line: hasLine ? old?.line || label(lineKey) : old?.line || '', category: old?.category || category, family: old?.family || '', volume: old?.volume || '', price: old?.price ?? null, sale_price: old?.sale_price ?? null, description: old?.description || '', notes_top: old?.notes_top || '', notes_heart: old?.notes_heart || '', notes_base: old?.notes_base || '', published: old?.published === true, developmentOnly: true, review_status: old?.review_status || 'pending', available: old?.available === true, images });
    return;
  }
  for (const entry of directories) await walk(join(directory, entry.name), [...parts, entry.name]);
}

await walk(root);
products.sort((a, b) => `${a.category}/${a.brand}/${a.line}/${a.name}`.localeCompare(`${b.category}/${b.brand}/${b.line}/${b.name}`, 'pt-BR'));
await writeFile(output, JSON.stringify(products, null, 2));
console.log(`Catálogo local gerado: ${products.length} produtos; ${products.filter(item => item.images.length).length} com imagens; ${products.filter(item => !item.images.length).length} sem imagens.`);
