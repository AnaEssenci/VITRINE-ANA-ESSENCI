// A curadoria local utiliza apenas IDs já cadastrados. Nenhum preço é definido aqui.
const SELECTION = new Map([
  [
    "masculino-oboticario-malbec-malbec-tradicional",
    "malbec.webp"
  ],
  [
    "feminino-oboticario-floratta-floratta-red",
    "floratta.webp"
  ],
  [
    "masculino-natura-essencial-essencial-tradicional",
    "essencial.webp"
  ],
  [
    "feminino-eudora-la-victorie-la-victorie-intense",
    "victorie.webp"
  ],
  [
    "masculino-eudora-club-6-club-6-voyage",
    "club6.webp"
  ],
  [
    "feminino-oui-scapin-245-eau-de-parfum-75ml",
    "scapin.webp"
  ],
  [
    "masculino-oui-iconique-001",
    "iconique.webp"
  ],
  [
    "feminino-natura-luna-luna-absoluta",
    "luna.webp"
  ],
  [
    "masculino-avon-black-essential-black-essential-dark",
    "black.webp"
  ],
  [
    "feminino-avon-far-away-far-away-beyond",
    "far-away.webp"
  ]
]);
const ORDER = new Map([...SELECTION.keys()].map((id, index) => [id, index]));
const PERFUME_CATEGORIES = new Set(['feminino', 'masculino', 'unissex']);

export function selectFeaturedProducts(products, preview = false) {
  const visible = products.filter(product => PERFUME_CATEGORIES.has(product.category) &&
    (preview ? product.developmentOnly === true && SELECTION.has(product.id)
      : product.published === true && product.review_status === 'approved' && product.featured === true));
  return visible.sort((a, b) => (ORDER.get(a.id) ?? 1000) - (ORDER.get(b.id) ?? 1000)).slice(0, 10);
}

export function featuredImage(product) {
  const file = SELECTION.get(product.id);
  return file ? 'assets/ae-vitrine/' + file : null;
}

export function validPrice(value) {
  return (typeof value === 'number' || typeof value === 'string') && String(value).trim() !== '' &&
    Number.isFinite(Number(value)) && Number(value) > 0;
}

export function featuredPrice(product) {
  if (validPrice(product.sale_price)) return Number(product.sale_price);
  if (validPrice(product.price)) return Number(product.price);
  return null;
}

export function canBuyFeatured(product, preview = false) {
  return !preview && product.published === true && product.review_status === 'approved' &&
    product.available === true && featuredPrice(product) !== null;
}
