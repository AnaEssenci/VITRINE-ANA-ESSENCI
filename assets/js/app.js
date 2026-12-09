const isLocal = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
const state = { products: [], filters: { brand: '', category: '', line: '', family: '', price: '', query: '', sort: '' } };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = value => value == null ? 'Consulte o preço' : new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

function setResponsiveLogos() {
  $$('.brand__logo').forEach(image => {
    image.src = 'assets/images/logos/desktop/logo-desktop.jpg';
    image.srcset = 'assets/images/logos/mobile/logo-mobile.jpg 800w, assets/images/logos/desktop/logo-desktop.jpg 1200w';
    image.sizes = '(max-width: 800px) 120px, 120px';
  });
}

function matches(product) {
  return Object.entries(state.filters).every(([key, value]) => {
    if (!value) return true;
    if (key === 'query') return [product.name, product.brand, product.line].filter(Boolean).join(' ').toLocaleLowerCase('pt-BR').includes(value.toLocaleLowerCase('pt-BR'));
    if (key === 'sort') return true;
    if (key === 'price') {
      if (product.price == null && product.sale_price == null) return false;
      const price = Number(product.sale_price ?? product.price);
      return (value === '0-129.99' && price <= 129.99) || (value === '130-249.99' && price >= 130 && price <= 249.99) || (value === '250-9999' && price >= 250);
    }
    return String(product[key] ?? '').trim().toLocaleLowerCase('pt-BR') === value.trim().toLocaleLowerCase('pt-BR');
  });
}

function render() {
  const grid = $('[data-catalog-grid]');
  const empty = $('[data-catalog-empty]');
  if (!grid) return;
  const visible = state.products.filter(product => (isLocal ? product.developmentOnly === true : product.published === true && product.review_status === 'approved') && Array.isArray(product.images) && product.images.length > 0).filter(matches).sort((a, b) => state.filters.sort === 'name-desc' ? b.name.localeCompare(a.name, 'pt-BR') : a.name.localeCompare(b.name, 'pt-BR'));
  grid.replaceChildren(...visible.map(product => {
    const article = document.createElement('article'); article.className = 'product-card';
    const link = document.createElement('a'); link.href = `produto.html?id=${encodeURIComponent(product.id)}`;
    const image = document.createElement('img'); image.className = 'product-card__image'; image.loading = 'lazy'; image.src = product.images[0]; image.alt = product.name || 'Produto'; image.onerror = () => { image.src = 'assets/images/placeholder.svg'; };
    const body = document.createElement('div'); body.className = 'product-card__body';
    const brand = document.createElement('span'); brand.className = 'product-card__brand'; brand.textContent = product.brand || 'Marca em revisão';
    const name = document.createElement('h3'); name.textContent = product.name || 'Produto em revisão';
    const meta = document.createElement('p'); meta.className = 'product-card__meta'; meta.textContent = `${product.line || 'Linha não informada'} · ${product.volume || 'Volumetria em revisão'}`;
    const price = document.createElement('strong'); price.textContent = money(product.sale_price ?? product.price);
    const status = document.createElement('span'); status.className = 'product-card__status'; status.textContent = product.published ? ' · disponível' : ' · revisão local';
    body.append(brand, name, meta, price, status); link.append(image, body); article.append(link); return article;
  }));
  if (empty) empty.hidden = visible.length > 0;
}

function populateFilters(products) {
  for (const [key, selector, label] of [['line', '[data-filter="line"]', 'Todas as linhas'], ['family', '[data-filter="family"]', 'Família olfativa']]) {
    const select = $(selector); if (!select) continue;
    const values = [...new Set(products.map(product => product[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    select.replaceChildren(new Option(label, '')); values.forEach(value => select.add(new Option(value, value)));
  }
}

function ensureSearchAndSort() {
  const filters = $('.filters'); if (!filters) return;
  if (!$('[data-filter="query"]')) { const input = document.createElement('input'); input.type = 'search'; input.placeholder = 'Pesquisar produto'; input.setAttribute('aria-label', 'Pesquisar produto'); input.dataset.filter = 'query'; filters.prepend(input); input.addEventListener('input', event => { state.filters.query = event.target.value.trim(); render(); }); }
  if (!$('[data-filter="sort"]')) { const select = document.createElement('select'); select.dataset.filter = 'sort'; select.setAttribute('aria-label', 'Ordenar catálogo'); select.append(new Option('Ordenar: A–Z', ''), new Option('Ordenar: Z–A', 'name-desc')); filters.append(select); select.addEventListener('change', event => { state.filters.sort = event.target.value; render(); }); }
}

async function loadCatalog() {
  const source = isLocal ? 'assets/data/catalog.local.json' : 'assets/data/catalog.json';
  const response = await fetch(source, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Falha ao carregar ${source}`);
  state.products = await response.json(); populateFilters(state.products); render();
}

document.body.dataset.theme ||= 'christmas';
document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="assets/css/theme.css"><style>.category-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.category-card{min-width:0}.hero__visual{min-width:0}body{overflow-x:hidden}.product-card__placeholder{align-items:center;aspect-ratio:1/1;background:#f1f3f1;color:#68756c;display:flex;font-size:11px;justify-content:center;letter-spacing:.08em;text-transform:uppercase}</style>');
setResponsiveLogos();
ensureSearchAndSort();
$$('[data-filter]').forEach(element => element.addEventListener('change', event => { state.filters[event.target.dataset.filter] = event.target.value; render(); }));
$$('[data-filter-brand]').forEach(element => element.addEventListener('click', () => { state.filters.brand = element.dataset.filterBrand; const select = $('[data-filter="brand"]'); if (select) select.value = state.filters.brand; location.hash = 'catalogo'; render(); }));
$$('[data-filter-category]').forEach(element => element.addEventListener('click', () => { state.filters.category = element.dataset.filterCategory; const select = $('[data-filter="category"]'); if (select) select.value = state.filters.category; location.hash = 'catalogo'; render(); }));
$('.menu-toggle')?.addEventListener('click', event => { const nav = $('.main-nav'); const open = nav.classList.toggle('is-open'); event.currentTarget.setAttribute('aria-expanded', String(open)); });
loadCatalog().catch(error => { console.error(error); $('[data-catalog-empty]')?.removeAttribute('hidden'); });
