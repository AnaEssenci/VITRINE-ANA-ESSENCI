// Branch preview-ana-essenci: catálogo do GitHub, sem consultas ao banco.
// Antes de um lançamento comercial, mudar este modo para 'published' após revisão.
export const CATALOG_MODE = 'git-preview';
export function isCatalogPreview(hostname = '') {
  return CATALOG_MODE !== 'published' || ['localhost', '127.0.0.1', '::1', '[::1]'].includes(hostname);
}

export const STORE = {
  name: 'Ana Essenci',
  cnpj: '68.366.211/0001-86',
  email: 'loja.anaessenci@gmail.com',
  whatsappNumber: '5562998390546',
  whatsappLink: 'https://wa.me/message/2P6W4E6W5P43N1',
  shipping: 'Entrega exclusivamente em Nerópolis – GO',
  freeShipping: 'Entrega em mãos gratuita em Nerópolis, quando combinada',
  localDelivery: 'Entrega em mãos gratuita em Nerópolis – GO',
  deliveryTime: 'Prazo e modalidade combinados no atendimento',
  payment: 'Pagamento via Pix por link do Mercado Pago',
  orderChannel: 'Finalização dos pedidos pelo WhatsApp'
};

export function whatsappUrl(message = '') {
  return `https://wa.me/${STORE.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function formatMoney(value) {
  return value == null ? 'Preço sob consulta' : new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}
