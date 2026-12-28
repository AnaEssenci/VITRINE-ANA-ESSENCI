// Curadoria inicial: classificação da marca e perfil editorial são conceitos distintos.
// Fontes públicas dos fabricantes; apenas produtos identificados no catálogo Git.
const records = {
  "feminino-oboticario-lily-lily-tradicional": {
    "family": "Floral Bouquet",
    "profile": "floral",
    "source": "https://www.boticario.com.br/dicas-de-beleza/descubra-qual-fragrancia-de-lily-combina-com-voce"
  },
  "feminino-eudora-la-victorie-la-victorie-intense": {
    "family": "Floral Amadeirado",
    "profile": "floral",
    "source": "https://www.eudora.com.br/la-victorie/intense/"
  },
  "feminino-oui-l-or-de-mediterranee": {
    "family": "Floral Frutal",
    "profile": "floral",
    "source": "https://www.ouiparis.com/produto/lor-de-mediterranee-eau-de-parfum-pour-femme-75ml/"
  },
  "masculino-oboticario-malbec-malbec-tradicional": {
    "family": "Amadeirado Aromático",
    "profile": "amadeirado",
    "source": "https://www.boticario.com.br/dicas-de-beleza/resenha-malbec/"
  },
  "masculino-natura-essencial-essencial-tradicional": {
    "family": "Amadeirado Aromático",
    "profile": "amadeirado",
    "source": "https://www.natura.com.br/p/essencial-original/NATBRA-76420"
  },
  "masculino-eudora-club-6-club-6-voyage": {
    "family": "Oriental Amadeirado",
    "profile": "amadeirado",
    "source": "https://www.eudora.com.br/club-6/voyage/"
  },
  "feminino-oboticario-boticollection-boticollection-acqua-fresca": {
    "family": "Cítrico Amadeirado Floral",
    "profile": "fresco",
    "source": "https://www.boticario.com.br/produto/boticollection-acqua-fresca-desodorante-colonia-200ml"
  },
  "masculino-oboticario-arbo-arbo-tradicional": {
    "family": "Fougère Fresco",
    "profile": "fresco",
    "source": "https://www.boticario.com.br/dicas-de-beleza/clash-quasar-ou-arbo-as-diferencas-entre-as-fragrancias-frescas-do-boticario/"
  },
  "masculino-oboticario-quasar-quasar-classic": {
    "family": "Fougère Fresco",
    "profile": "fresco",
    "source": "https://www.boticario.com.br/dicas-de-beleza/melhores-fragrancias-para-usar-no-trabalho/"
  },
  "masculino-natura-kaiak-kaiak-o2": {
    "family": "Aromático Cítrico",
    "profile": "fresco",
    "source": "https://www.natura.com.br/p/kaiak-da-natura/NATBRA-125949"
  },
  "feminino-oboticario-egeo-egeo-dolce": {
    "family": "Oriental Gourmand",
    "profile": "doce",
    "source": "https://www.boticario.com.br/produto/egeo-dolce-desodorante-colonia-90ml-v2"
  },
  "feminino-oboticario-egeo-egeo-choc": {
    "family": "Oriental Frutal",
    "profile": "doce",
    "source": "https://www.boticario.com.br/produto/egeo-choc-desodorante-colonia-90ml-v2"
  },
  "feminino-oboticario-egeo-egeo-choc-high": {
    "family": "Oriental Gourmand",
    "profile": "doce",
    "source": "https://www.boticario.com.br/egeo/choc"
  },
  "feminino-avon-far-away-far-away-beyond": {
    "family": "Adocicado Floral",
    "profile": "doce",
    "source": "https://www.avon.com.br/p/far-away-beyond-deo-parfum-50-ml/AVNBRA-163485"
  }
};
export const OLFACTORY_PROFILES = Object.freeze({
  "floral": "Florais",
  "amadeirado": "Amadeirados",
  "fresco": "Cítricos e frescos",
  "doce": "Doces e gourmand"
});
export function enrichOlfactoryProduct(product) {
  const record = records[product.id];
  if (!record) return product;
  return { ...product, family: product.family || record.family, olfactoryProfile: record.profile };
}
export function olfactoryProfileCounts(products) {
  const counts = Object.fromEntries(Object.keys(OLFACTORY_PROFILES).map(key => [key, 0]));
  for (const product of products) {
    if (Object.hasOwn(counts, product.olfactoryProfile)) counts[product.olfactoryProfile]++;
  }
  return counts;
}
