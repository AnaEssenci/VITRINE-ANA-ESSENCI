/* Paletas editoriais próprias, inspiradas nas cores dos frascos. Não são notas olfativas. */
const THEMES = {
  'masculino-oboticario-malbec-malbec-tradicional': ['#ead9d7','#a16c72','#49252c'],
  'feminino-oboticario-floratta-floratta-red': ['#f8dbd9','#e08d92','#8f2330'],
  'masculino-natura-essencial-essencial-tradicional': ['#f8e8ce','#d4a56a','#835226'],
  'feminino-eudora-la-victorie-la-victorie-intense': ['#f7e0d7','#d6998a','#82433e'],
  'masculino-eudora-club-6-club-6-voyage': ['#e8ddca','#b8a079','#5b4228'],
  'feminino-oui-scapin-245-eau-de-parfum-75ml': ['#f8e5eb','#d9a9b4','#955367'],
  'masculino-oui-iconique-001': ['#f3ded1','#bc987b','#734b32'],
  'feminino-natura-luna-luna-absoluta': ['#ead9e4','#c18ea5','#67344d'],
  'masculino-avon-black-essential-black-essential-dark': ['#e2e2e0','#a8a5a2','#41413f'],
  'feminino-avon-far-away-far-away-beyond': ['#ede0cc','#ae8e71','#60392d']
};
export function applyFragranceTone(el, product) {
  const [light, mid, deep] = THEMES[product?.id] || ['#f3ede4','#dcd1c2','#675743'];
  el.style.setProperty('--fragrance-light', light);
  el.style.setProperty('--fragrance-mid', mid);
  el.style.setProperty('--fragrance-deep', deep);
}
