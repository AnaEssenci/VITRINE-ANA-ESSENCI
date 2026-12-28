// Seleção editorial inicial para a vitrine. Não representa vendas medidas.
// Substituir pelos IDs validados pela loja quando houver dados reais de vendas.
export const POPULAR_IDS = {
  "masculino": [
    "masculino-oboticario-malbec-malbec-black",
    "masculino-natura-kaiak-kaiak-tradicional",
    "masculino-eudora-club-6-club-6-tradicional",
    "masculino-oui-desir-parisien-750",
    "masculino-avon-segno-segno-original"
  ],
  "feminino": [
    "feminino-oboticario-lily-lily-tradicional",
    "feminino-eudora-imensi-imensi-tradicional",
    "feminino-natura-ilia-ilia-tradicional",
    "feminino-oui-mon-amie-037",
    "feminino-avon-far-away-far-away-glamour"
  ],
  "kit": [
    "kit-masculino-kit-malbec-3-itens",
    "kit-feminino-kit-lily-acetinados-3-itens",
    "kit-feminino-kit-imensi",
    "kit-masculino-kit-kaiak-classico-masculino"
  ]
};
export function selectPopularProducts(products, preview = false) {
  const visible = new Map(products.filter(p=>preview ? p.developmentOnly === true : p.published === true && p.review_status === 'approved').map(p=>[p.id,p]));
  return Object.entries(POPULAR_IDS).flatMap(([category,ids])=>ids.map(id=>visible.get(id)).filter(p=>p&&p.category===category));
}
