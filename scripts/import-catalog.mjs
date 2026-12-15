import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const project = process.cwd();
const output = join(project, 'assets', 'data', 'catalog.local.json');
const roots = [{ path: join(project, 'perfumes'), kind: 'perfume' }, { path: join(project, 'kits'), kind: 'kit' }];
const brands = { oboticario: 'O Boticário', oui: 'O.U.i', avon: 'Avon', eudora: 'Eudora', natura: 'Natura' };
const kitBrands = {
  'kit-coffee-woman-seduction-2-itens': 'O Boticário', 'kit-egeo-choc-3-itens': 'O Boticário', 'kit-egeo-dolce-2-itens': 'O Boticário', 'kit-elysee-2-itens': 'O Boticário', 'kit-floratta-red-passion-nativa-spa-2-itens': 'O Boticário', 'kit-lily-acetinados-3-itens': 'O Boticário', 'kit-liz-3-itens': 'O Boticário', 'kit-liz-sublime-2-itens': 'O Boticário',
  'kit-eudora-rose-3-itens': 'Eudora', 'kit-her-code-2-itens': 'Eudora', 'kit-her-code-touch-2-itens': 'Eudora', 'kit-imensi': 'Eudora', 'kit-magnific-rouge-camelia-2-itens': 'Eudora', 'kit-niina-secrets-3-itens': 'Eudora',
  'kit-kaiak-classico-feminino': 'Natura', 'kit-kriska-drama': 'Natura', 'kit-meu-primeiro-humor': 'Natura', 'kit-natura-cuidados-feminino': 'Natura', 'kit-natura-tododia': 'Natura',
  'kit-boticollection-portinari-2-itens': 'O Boticário', 'kit-celebre-agora-masculino-2-itens': 'O Boticário', 'kit-clash-2-itens': 'O Boticário', 'kit-egeo-blue-2-itens': 'O Boticário', 'kit-egeo-bomb-black-2-itens': 'O Boticário', 'kit-egeo-bomb-black-2-itens-v2': 'O Boticário', 'kit-malbec-3-itens': 'O Boticário', 'kit-malbec-black-3-itens': 'O Boticário', 'kit-malbec-eau-de-parfum-3-itens': 'O Boticário', 'kit-malbec-gold-3-itens': 'O Boticário', 'kit-quasar-classic-2-itens': 'O Boticário', 'kit-uomini-black-3-itens': 'O Boticário', 'kit-zaad-3-itens': 'O Boticário',
  'kit-essencial-tradicional-masculino': 'Natura', 'kit-kaiak-aventura-masculino': 'Natura', 'kit-kaiak-classico-masculino': 'Natura', 'kit-natura-homem-coragio-e-homem-3-itens': 'Natura', 'kit-eudora-h': 'Eudora'
};
const extensions = /\.(webp|png|jpe?g|avif)$/i;
const label = value => value.split('-').filter(Boolean).map(part => part[0].toUpperCase() + part.slice(1)).join(' ');
const key = value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const canonical = value => value.toLowerCase().replaceAll('avon-m', 'avon').replaceAll('nina-secrets-bloom', 'niina-secrets-bloom');
const existing = JSON.parse(await readFile(output, 'utf8').catch(() => '[]'));
const byImage = new Map(existing.flatMap(item => (item.images || []).map(image => [canonical(image), item])));
const products = [];
const seen = new Set();

async function leafDirectories(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const directories = entries.filter(entry => entry.isDirectory());
  if (!directories.length) return [{ directory, entries }];
  const nested = [];
  for (const entry of directories) nested.push(...await leafDirectories(join(directory, entry.name)));
  return nested;
}

for (const rootInfo of roots) {
  let leaves = [];
  try { leaves = await leafDirectories(rootInfo.path); } catch (error) { if (error.code === 'ENOENT') continue; throw error; }
  for (const leaf of leaves) {
    const relativePath = relative(rootInfo.path, leaf.directory).replaceAll('\\', '/');
    const parts = relativePath.split('/').filter(Boolean);
    if ((rootInfo.kind === 'perfume' && parts.length < 3) || (rootInfo.kind === 'kit' && parts.length < 2)) continue;
    let category, kit_gender = null, brand, line, brandKey, productKey, id;
    if (rootInfo.kind === 'kit') {
      category = 'kit'; kit_gender = parts[0].toLowerCase(); productKey = parts.slice(1).join('-').toLowerCase(); brand = kitBrands[productKey] || 'Marca em revisão'; line = ''; id = `kit-${kit_gender}-${productKey}`;
    } else {
      category = parts[0].toLowerCase(); brandKey = parts[1].toLowerCase(); const hasLine = parts.length >= 4; line = hasLine ? parts[2].toLowerCase() : ''; productKey = (hasLine ? parts.slice(3) : parts.slice(2)).join('-').toLowerCase(); brand = brands[brandKey] || label(brandKey); id = hasLine ? `${category}-${brandKey}-${line}-${productKey}` : `${category}-${brandKey}-${productKey}`;
    }
    if (seen.has(id)) throw new Error(`ID duplicado durante a importação: ${id}`); seen.add(id);
    const images = leaf.entries.filter(entry => entry.isFile() && extensions.test(entry.name)).sort((a, b) => a.name.localeCompare(b.name)).map(entry => relative(project, join(leaf.directory, entry.name)).replaceAll('\\', '/'));
    const old = images.map(image => byImage.get(canonical(image))).find(Boolean) || existing.find(item => item.id === id) || existing.find(item => item.category === category && item.kit_gender === kit_gender && key(item.name) === key(label(productKey)));
    products.push({ id, name: old?.name || label(productKey), brand: old?.brand || brand, line: old?.line || (line ? label(line) : ''), category: old?.category || category, kit_gender: rootInfo.kind === 'kit' ? kit_gender : old?.kit_gender || null, family: old?.family || '', volume: old?.volume || '', price: old?.price ?? null, sale_price: old?.sale_price ?? null, description: old?.description || '', notes_top: old?.notes_top || '', notes_heart: old?.notes_heart || '', notes_base: old?.notes_base || '', published: old?.published === true, developmentOnly: true, review_status: old?.review_status || 'pending', available: old?.available === true, images });
  }
}
products.sort((a, b) => `${a.category}/${a.kit_gender || ''}/${a.brand}/${a.line}/${a.name}`.localeCompare(`${b.category}/${b.kit_gender || ''}/${b.brand}/${b.line}/${b.name}`, 'pt-BR'));
await writeFile(output, JSON.stringify(products, null, 2));
console.log(`Catálogo local gerado: ${products.length} produtos (${products.filter(item => item.category === 'kit').length} kits); ${products.filter(item => item.images.length).length} com imagens; ${products.filter(item => !item.images.length).length} sem imagens.`);
