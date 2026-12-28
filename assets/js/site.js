import { STORE, formatMoney, whatsappUrl, isCatalogPreview } from './store-config.js?v=ae-20261228-02';
import { addToCart, cartCount, getCart, getFavorites, removeFromCart, toggleFavorite, updateCartQuantity } from './storefront-state.js?v=ae-20261228-02';
import { icon } from './icons.js?v=ae-20261228-02';
import { OLFACTORY_PROFILES, enrichOlfactoryProduct, olfactoryProfileCounts } from './olfactory.js?v=ae-20261228-02';
import { selectFeaturedProducts, featuredImage, featuredPrice, canBuyFeatured, validPrice } from './featured-products.js?v=ae-20261228-02';

import { applyFragranceTone } from './fragrance-presentation.js?v=ae-20261228-10';
import { selectPopularProducts } from './popular-products.js?v=ae-20261228-04';

const ROOT = document.body.dataset.root || './';
const LOCAL_PREVIEW = isCatalogPreview(location.hostname);
let supabaseModulePromise;
const resolveAssetUrl = (value, root = './') => { if (!value) return ''; if (/^(https?:|data:|blob:)/i.test(value)) return value; return new URL(`${root.replace(/\/?$/, '/')}${String(value).replace(/^\/+/, '')}`, document.baseURI).href; };
const getSupabaseModule = () => { if (!supabaseModulePromise) supabaseModulePromise = import('./supabase-client.js?v=ae-20261228-02'); return supabaseModulePromise; };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const path = file => `${ROOT}${file}`;
const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
const make = (tag, className, value) => { const element = document.createElement(tag); if (className) element.className = className; if (value != null) element.textContent = value; return element; };
const state = { products: [], filters: {} };

function productMessage(product) { const price = product.sale_price ?? product.price; const suffix = price == null ? '' : ` - ${formatMoney(price)}`; const link = `${location.origin}${location.pathname.replace(/[^/]+$/, '')}produto.html?id=${encodeURIComponent(product.id)}`; return `Olá, Ana Essenci! Tenho interesse em ${product.name}${suffix}. Link: ${link}`; }

function contactIcon(name, size = 28) {
  const file = ({gmail:'icon-gmail.svg', whatsapp:'icon-whatsapp.svg', pix:'icon-pix.svg'})[name] || 'icon-whatsapp.svg';
  return `<img class="ae-contact-icon ae-brand-icon ae-brand-icon--${name}" draggable="false" src="${path('assets/images/icons/' + file)}" width="${size}" height="${size}" decoding="async" alt="">`;
}
let closeMobileNavigation = () => {};
function setupMobileNavigation() {
  const nav = $('#ae-main-nav');
  const toggle = $('.menu-toggle');
  const close = $('[data-menu-close]');
  const overlay = $('[data-menu-backdrop]');
  if (!nav || !toggle || !close || !overlay) return;
  const mobile = window.matchMedia('(max-width: 980px)');
  let opened = false;
  function setOpen(value, restoreFocus = false) {
    const wasOpen = opened;
    opened = Boolean(value && mobile.matches);
    nav.classList.toggle('is-open', opened);
    document.documentElement.classList.toggle('ae-menu-active', opened);
    document.body.classList.toggle('ae-menu-open', opened);
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');
    overlay.hidden = !opened;
    nav.inert = mobile.matches && !opened;
    if (mobile.matches) nav.setAttribute('aria-hidden', String(!opened));
    else nav.removeAttribute('aria-hidden');
    if (opened) {
      closeDrawer();
      const searchPanel = $('[data-search-panel]');
      if (searchPanel) searchPanel.hidden = true;
      close.focus({ preventScroll:true });
    } else if (restoreFocus && wasOpen && mobile.matches) toggle.focus({ preventScroll:true });
  }
  closeMobileNavigation = () => setOpen(false);
  toggle.addEventListener('click', () => setOpen(!opened, opened));
  close.addEventListener('click', () => setOpen(false, true));
  overlay.addEventListener('click', () => setOpen(false, true));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', event => {
    if (!opened) return;
    if (event.key === 'Escape') { event.preventDefault(); setOpen(false, true); return; }
    if (event.key !== 'Tab') return;
    const items = $$('a[href],button:not([disabled]),summary', nav).filter(element => element.getClientRects().length && !element.closest('details:not([open]) .nav-submenu'));
    if (!items.length) return;
    if (event.shiftKey && (document.activeElement === items[0] || !nav.contains(document.activeElement))) { event.preventDefault(); items.at(-1).focus(); }
    else if (!event.shiftKey && (document.activeElement === items.at(-1) || !nav.contains(document.activeElement))) { event.preventDefault(); items[0].focus(); }
  });
  mobile.addEventListener('change', () => setOpen(false));
  setOpen(false);
}
function setupNavigationGroups() {
  const nav = $('#ae-main-nav');
  if (!nav) return;
  const groups = Array.from(nav.querySelectorAll('details.nav-menu'));
  groups.forEach(group => group.addEventListener('toggle', () => {
    if (group.open) groups.forEach(other => { if (other !== group) other.open = false; });
  }));
  document.addEventListener('click', event => {
    if (!nav.contains(event.target)) groups.forEach(group => { group.open = false; });
  });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !document.body.classList.contains('ae-menu-open')) {
      const active = groups.find(group => group.open);
      if (active) { active.open = false; active.querySelector('summary')?.focus(); }
    }
  });
  const updateActive = () => {
    const normalizePath = p => p.replace(/\/index\.html$/, '/');
    for (const link of nav.querySelectorAll('a.ae-nav-link')) {
      const url = new URL(link.href, location.href);
      const samePage = normalizePath(url.pathname) === normalizePath(location.pathname);
      const active = samePage && url.hash === location.hash;
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  };
  window.addEventListener('hashchange', updateActive);
  updateActive();
  $('[data-menu-search]')?.addEventListener('click', () => {
    closeMobileNavigation();
    const panel = $('[data-search-panel]');
    if (panel) { panel.hidden = false; $('[data-global-search]')?.focus(); }
  });
}
function setupMediaProtection() {
  // Fricção contra ações acidentais/salvamento pelo menu de contexto.
  // Arquivos públicos do GitHub Pages continuam acessíveis por ferramentas externas.
  const protectedPath = event => event.composedPath().some(node =>
    node instanceof Element && node.matches('img, picture, canvas, video, ae-vitrine, .ae-opening'));
  for (const type of ['dragstart', 'contextmenu', 'selectstart']) {
    document.addEventListener(type, event => {
      if (protectedPath(event)) event.preventDefault();
    }, {capture:true});
  }
  document.querySelectorAll('video').forEach(video => { video.setAttribute('controlsList','nodownload'); });
}

function setupFloatingContact() {
  if (!$('[data-whatsapp-float]')) {
    const link = make('a', 'ae-whatsapp-float');
    link.dataset.whatsappFloat = '';
    link.href = STORE.whatsappLink;
    link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Conversar com a Ana Essenci pelo WhatsApp');
    link.title = 'Fale conosco pelo WhatsApp';
    link.innerHTML = contactIcon('whatsapp', 48);
    document.body.append(link);
  }
  const back = $('[data-back-to-top]');
  if (back) {
    back.innerHTML = icon('arrow-up', 20);
    const sync = () => { back.hidden = window.scrollY < 480; };
    window.addEventListener('scroll', sync, { passive:true });
    sync();
  }
}

function renderShell() {
  if (!$('link[data-brand-fonts]')) { const fonts = document.createElement('link'); fonts.rel = 'stylesheet'; fonts.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap'; fonts.dataset.brandFonts = 'true'; document.head.append(fonts); }
  const header = $('[data-site-header]'); if (!header) return;
  header.innerHTML = `${LOCAL_PREVIEW ? '<div class="local-preview-banner" role="status">Prévia da loja · compras desativadas</div>' : ''}<div class="announcement"><div class="container announcement__inner"><span data-announcement-rotator>Entrega em todo o Brasil</span><span class="announcement__dot">•</span><span>${STORE.freeShipping}</span><span class="announcement__dot">•</span><span>${STORE.orderChannel}</span></div></div><header class="site-header"><div class="container header__inner"><div class="header-left"><button class="menu-toggle icon-button" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="ae-main-nav">${icon('menu')}</button><button class="search-trigger icon-button" type="button" aria-label="Abrir busca">${icon('search')}<span class="atelier-search-label">Buscar</span></button></div><a class="brand" href="${path('index.html')}" aria-label="Ana Essenci - início"><picture class="brand__picture"><source media="(min-width:981px)" srcset="${path('assets/images/logos/maison/ana-essenci-wordmark.webp')}"><img class="brand__logo" src="${path('assets/images/logos/maison/ana-essenci.webp')}" alt="Ana Essenci" width="1536" height="1536"></picture></a><div class="header-actions"><button class="icon-button header-action" type="button" data-favorites-open aria-label="Abrir favoritos">${icon('heart')}<span class="atelier-action-label">Favoritos</span><span class="header-count" data-favorite-count>0</span></button><button class="icon-button header-action" type="button" data-cart-open aria-label="Abrir sacola">${icon('shopping-bag')}<span class="atelier-action-label">Sacola</span><span class="header-count" data-cart-count>0</span></button></div><nav class="main-nav" id="ae-main-nav" aria-label="Navegação principal"><div class="ae-mobile-nav__head"><a href="${path('index.html')}" aria-label="Ana Essenci - início"><img src="${path('assets/images/logos/maison/ana-essenci.webp')}" alt="Ana Essenci" width="68" height="68"></a><button type="button" class="icon-button ae-mobile-nav__close" data-menu-close aria-label="Fechar menu">${icon('x',24)}</button></div><div class="ae-nav-search"><button type="button" class="ae-nav-search__button" data-menu-search>${icon('search',19)}<span>O que você procura?</span></button></div><p class="ae-nav-label">Comprar</p><a class="ae-nav-link atelier-home-link" href="${path('index.html')}"><span>Início</span></a><a class="ae-nav-link" href="${path('catalogo.html')}"><span>Catálogo</span></a><a class="ae-nav-link" href="${path('feminino.html')}"><span>Femininos</span></a><a class="ae-nav-link" href="${path('masculino.html')}"><span>Masculinos</span></a><a class="ae-nav-link" href="${path('unissex.html')}"><span>Unissex</span></a><a class="ae-nav-link" href="${path('kits.html')}"><span>Presentes</span></a><p class="ae-nav-label ae-nav-label--discover">Descubra</p><a class="ae-nav-link ae-nav-link--popular" href="${path('index.html')}#mais-vendidos"><span>Mais vendidos</span></a><a class="ae-nav-link maison-mobile-only" href="${path('index.html')}#destaques"><span>Curadoria Essenci</span></a><details class="nav-menu ae-nav-brands"><summary>Marcas ${icon('chevron-down',14)}</summary><div class="nav-submenu"><a href="${path('marca-oboticario.html')}">O Boticário</a><a href="${path('marca-eudora.html')}">Eudora</a><a href="${path('marca-oui.html')}">O.U.i Paris</a><a href="${path('marca-natura.html')}">Natura</a><a href="${path('marca-avon.html')}">Avon</a></div></details><a class="ae-nav-link maison-mobile-only" href="${path('index.html')}#universo-olfativo"><span>Perfis olfativos</span></a><p class="ae-nav-label ae-nav-label--help">Atendimento</p><details class="nav-menu ae-nav-help"><summary>Ajuda ${icon('chevron-down',14)}</summary><div class="nav-submenu"><a href="${path('pages/como-comprar.html')}">Como comprar</a><a href="${path('pages/politica-entrega.html')}">Entrega e frete</a><a href="${path('pages/perguntas-frequentes.html')}">Dúvidas frequentes</a><a href="${path('pages/rastrear-pedido.html')}">Rastrear pedido</a><a href="${path('pages/contato.html')}">Fale conosco</a></div></details><div class="ae-mobile-nav__contacts"><a href="${STORE.whatsappLink}" target="_blank" rel="noopener noreferrer">${contactIcon('whatsapp',28)}<span>WhatsApp</span></a><a href="mailto:${STORE.email}">${contactIcon('gmail',28)}<span>Gmail</span></a></div></nav><button class="ae-menu-backdrop" type="button" data-menu-backdrop hidden tabindex="-1" aria-label="Fechar menu"></button></div></header><div class="search-panel" data-search-panel hidden><div class="container"><form class="search-form" data-global-search-form><label for="global-search">Buscar no catálogo</label><div><input id="global-search" data-global-search type="search" placeholder="Nome, marca ou linha" autocomplete="off"><button class="button button--primary" type="submit">Buscar ${icon('search', 16)}</button></div></form></div></div><div class="drawer-backdrop" data-drawer-close hidden></div><aside class="store-drawer" data-store-drawer aria-hidden="true"><div class="drawer-head"><strong data-drawer-title>Sacola</strong><button class="icon-button" type="button" data-drawer-close aria-label="Fechar painel">${icon('x')}</button></div><div class="drawer-content" data-drawer-content></div></aside>`;
  setupMobileNavigation();
  setupNavigationGroups();
  setupFloatingContact();
  $('.search-trigger')?.addEventListener('click', () => { closeMobileNavigation(); const panel = $('[data-search-panel]'); panel.hidden = !panel.hidden; if (!panel.hidden) $('[data-global-search]')?.focus(); });
  $('[data-global-search-form]')?.addEventListener('submit', event => { event.preventDefault(); const value = $('[data-global-search]').value.trim(); location.href = `${path('catalogo.html')}${value ? `?q=${encodeURIComponent(value)}` : ''}`; });
  $$('[data-drawer-close]').forEach(element => element.addEventListener('click', closeDrawer)); $('[data-cart-open]')?.addEventListener('click', () => openDrawer('cart')); $('[data-favorites-open]')?.addEventListener('click', () => openDrawer('favorites'));
  const notices = ['Entrega em todo o Brasil', STORE.freeShipping, STORE.orderChannel]; let noticeIndex = 0; const rotator = $('[data-announcement-rotator]'); const narrowNotice = window.matchMedia('(max-width: 800px)'); if (rotator) { window.setInterval(() => { noticeIndex = narrowNotice.matches ? (noticeIndex + 1) % notices.length : 0; rotator.textContent = notices[noticeIndex]; }, 5000); narrowNotice.addEventListener('change', () => { noticeIndex = 0; rotator.textContent = notices[0]; }); } updateStoreState();
}

function setupNewsletter() { const form = $('[data-newsletter-form]'); if (!form) return; form.addEventListener('submit', event => { event.preventDefault(); const input = $('[name="email"]', form); const status = $('[data-newsletter-status]', form) || $('[id="ae-news-status"]', form); if (!input.checkValidity()) { input.reportValidity(); return; } status.textContent = 'Prévia visual: o cadastro ainda não está conectado. Nenhum dado foi enviado ou armazenado.'; status.classList.add('is-warning'); }); }
function renderFooter() { const footer = $('[data-site-footer]'); if (!footer) return; footer.innerHTML = `<footer class="ae-footer" aria-label="Rodapé institucional"><div class="ae-footer__inner maison-footer"><div class="ae-footer__brand"><a href="${path('index.html')}" aria-label="Ana Essenci - início"><picture><source media="(min-width:981px)" srcset="${path('assets/images/logos/maison/ana-essenci-wordmark.webp')}"><img src="${path('assets/images/logos/maison/ana-essenci.webp')}" alt="Ana Essenci" width="1200" height="1200" loading="lazy"></picture></a><div class="ae-footer__social"><a href="${STORE.whatsappLink}" target="_blank" rel="noopener" aria-label="WhatsApp da Ana Essenci" class="ae-icon-link">${contactIcon('whatsapp',28)}</a><a href="mailto:${STORE.email}" aria-label="E-mail da Ana Essenci" class="ae-icon-link">${contactIcon('gmail',28)}</a></div></div><div class="ae-footer__contact"><h2>Atendimento</h2><a href="${STORE.whatsappLink}" target="_blank" rel="noopener" class="ae-contact-link">${contactIcon('whatsapp',28)}<span><strong>WhatsApp</strong><span>(62) 99839-0546</span></span></a><a href="mailto:${STORE.email}" class="ae-contact-link">${contactIcon('gmail',28)}<span><strong>Gmail</strong><span>${STORE.email}</span></span></a></div><nav class="ae-footer__nav ae-footer__nav--explore" aria-label="Explore"><h2>Explore</h2><a href="${path('feminino.html')}">Perfumes femininos</a><a href="${path('masculino.html')}">Perfumes masculinos</a><a href="${path('unissex.html')}">Perfumes unissex</a><a href="${path('kits.html')}">Presentes</a><a href="${path('index.html')}#mais-vendidos">Mais vendidos</a><a href="${path('index.html')}#marcas">Marcas</a></nav><nav class="ae-footer__nav ae-footer__nav--info" aria-label="Informações"><h2>Informações</h2><a href="${path('pages/como-comprar.html')}">Como comprar</a><a href="${path('pages/politica-entrega.html')}">Entrega</a><a href="${path('pages/politica-trocas.html')}">Trocas e devoluções</a><a href="${path('pages/politica-privacidade.html')}">Privacidade</a><a href="${path('pages/perguntas-frequentes.html')}">Dúvidas frequentes</a></nav><div class="ae-footer__payment"><h2>Pagamento</h2><span>${contactIcon('pix',26)} Pix via Mercado Pago</span></div></div><div class="ae-footer__legal"><span>CNPJ ${STORE.cnpj}</span><span>© 2027 Ana Essenci. Todos os direitos reservados.</span></div></footer>`; }
function bindAeVitrine() { const vitrine = $('ae-vitrine'); if (!vitrine) return; const resolveProduct = detail => state.products.find(product => product.id === detail?.catalogId || product.id === detail?.id); vitrine.addEventListener('ae:selecionar', event => { const product = resolveProduct(event.detail); if (product) state.selectedProductId = product.id; }); vitrine.addEventListener('ae:favorito', event => { const id = event.detail?.id; if (!id) return; const active = getFavorites().includes(id); if (Boolean(event.detail.ativo) !== active) toggleFavorite(id); updateStoreState(); }); vitrine.addEventListener('ae:adicionar', event => { const product = resolveProduct(event.detail); const price = Number(product?.sale_price ?? product?.price); const canPurchase = !LOCAL_PREVIEW && product?.available === true && Number.isFinite(price); if (!canPurchase) { event.preventDefault(); return; } addToCart(product); updateStoreState(); openDrawer('cart'); }); vitrine.addEventListener('ae:abrir', event => { event.preventDefault(); if (event.detail === 'fav') openDrawer('favorites'); if (event.detail === 'sacola') openDrawer('cart'); if (event.detail === 'busca') $('[data-search-panel]').hidden = false; }); }
function openDrawer(type) { closeMobileNavigation(); const drawer = $('[data-store-drawer]'); const backdrop = $('[data-drawer-close]'); if (!drawer) return; drawer.dataset.drawerType = type; drawer.setAttribute('aria-hidden', 'false'); drawer.classList.add('is-open'); backdrop.hidden = false; $('[data-drawer-title]').textContent = type === 'cart' ? 'Sua sacola' : 'Favoritos'; if (type === 'cart') renderCart(); else renderFavorites(); }
function closeDrawer() { const drawer = $('[data-store-drawer]'); const backdrop = $('[data-drawer-close]'); drawer?.classList.remove('is-open'); drawer?.setAttribute('aria-hidden', 'true'); if (backdrop) backdrop.hidden = true; }
function updateStoreState() { const favorites = getFavorites(); const count = LOCAL_PREVIEW ? 0 : cartCount(); $$('[data-cart-count]').forEach(element => { element.textContent = String(count); element.hidden = count === 0; }); $$('[data-favorite-count]').forEach(element => { element.textContent = String(favorites.length); element.hidden = favorites.length === 0; }); $$('[data-favorite-id]').forEach(button => { const active = favorites.includes(button.dataset.favoriteId); button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); button.setAttribute('aria-label', active ? 'Remover dos favoritos' : 'Adicionar aos favoritos'); }); }
function cartTotal(items) { if (items.some(item => item.price == null)) return null; return items.reduce((total, item) => total + Number(item.price) * Number(item.quantity || 0), 0); }

function renderCart() { const content = $('[data-drawer-content]'); if (!content) return; if (LOCAL_PREVIEW) { content.replaceChildren(make('div', 'drawer-empty', 'A sacola está desativada nesta prévia.')); return; } const items = getCart(); content.replaceChildren(); if (!items.length) { content.append(make('div', 'drawer-empty', 'Sua sacola está vazia.')); return; } const list = make('div', 'cart-list'); items.forEach(item => { const row = make('article', 'cart-row'); const image = document.createElement('img'); image.src = item.image ? resolveAssetUrl(item.image, ROOT) : path('assets/images/logos/maison/ana-essenci.webp'); image.alt = item.name; image.loading = 'lazy'; const body = make('div', 'cart-row__body'); body.append(make('strong', '', item.name), make('span', 'cart-row__brand', item.brand || '')); const controls = make('div', 'quantity-control'); const minus = make('button', 'icon-button', ''); minus.type = 'button'; minus.innerHTML = icon('minus', 14); minus.setAttribute('aria-label', `Diminuir quantidade de ${item.name}`); const quantity = make('span', '', String(item.quantity)); const plus = make('button', 'icon-button', ''); plus.type = 'button'; plus.innerHTML = icon('plus', 14); plus.setAttribute('aria-label', `Aumentar quantidade de ${item.name}`); minus.addEventListener('click', () => { updateCartQuantity(item.id, item.quantity - 1); renderCart(); updateStoreState(); }); plus.addEventListener('click', () => { updateCartQuantity(item.id, item.quantity + 1); renderCart(); updateStoreState(); }); controls.append(minus, quantity, plus); body.append(controls); const remove = make('button', 'cart-remove icon-button', ''); remove.type = 'button'; remove.innerHTML = icon('trash-2', 15); remove.setAttribute('aria-label', `Remover ${item.name}`); remove.addEventListener('click', () => { removeFromCart(item.id); renderCart(); updateStoreState(); }); row.append(image, body, remove); list.append(row); }); const total = cartTotal(items); const summary = make('div', 'cart-summary'); summary.append(make('span', '', 'Subtotal'), make('strong', '', total == null ? 'A confirmar no atendimento' : formatMoney(total))); const checkout = make('a', 'button button--whatsapp cart-checkout', 'Finalizar pelo WhatsApp'); checkout.href = whatsappUrl(`Olá, Ana Essenci! Quero finalizar meu pedido:\n${items.map(item => `• ${item.name} x${item.quantity}${item.price == null ? '' : ` — ${formatMoney(item.price)}`}`).join('\n')}\nSubtotal: ${total == null ? 'a confirmar' : formatMoney(total)}`); checkout.target = '_blank'; checkout.rel = 'noopener'; summary.append(make('small', '', `${STORE.freeShipping}. ${STORE.payment}.`), checkout); content.append(list, summary); }
async function renderFavorites() {
  const content = $('[data-drawer-content]');
  const drawer = $('[data-store-drawer]');
  if (!content) return;
  const saved = getFavorites();
  if (!saved.length) { content.replaceChildren(make('div','drawer-empty','Você ainda não salvou nenhum perfume.')); return; }
  if (!state.products.length) {
    content.replaceChildren(make('div','drawer-empty','Carregando seus favoritos…'));
    try { state.products = await loadPublicProducts(); }
    catch { if (drawer?.dataset.drawerType === 'favorites' && drawer.classList.contains('is-open')) content.replaceChildren(make('div','drawer-empty','Não foi possível carregar seus favoritos. Tente novamente.')); return; }
  }
  if (drawer?.dataset.drawerType !== 'favorites' || !drawer.classList.contains('is-open')) return;
  const favorites = state.products.filter(product => productVisible(product) && getFavorites().includes(product.id));
  content.replaceChildren(...favorites.map(product => createProductCard(product,true)));
  if (!favorites.length) content.append(make('div','drawer-empty','Nenhum dos perfumes salvos está no catálogo atual.'));
  updateStoreState();
}

function productVisible(product) { return LOCAL_PREVIEW ? product.developmentOnly === true : product.published === true && product.review_status === 'approved'; }
function productPriceLabel(product) { const price = product.sale_price ?? product.price; return price == null ? (LOCAL_PREVIEW ? 'Preço a confirmar' : 'Preço sob consulta') : formatMoney(price); }
function filteredProducts(products, filters) { const query = normalize(filters.q); return products.filter(product => productVisible(product) && (!filters.category || product.category === filters.category) && (!filters.kit_gender || product.kit_gender === filters.kit_gender) && (!filters.brand || normalize(product.brand) === normalize(filters.brand)) && (!filters.line || normalize(product.line) === normalize(filters.line)) && (!filters.family || normalize(product.family) === normalize(filters.family)) && (!filters.profile || product.olfactoryProfile === filters.profile) && (!filters.volume || normalize(product.volume) === normalize(filters.volume)) && (!filters.availability || String(product.available) === filters.availability) && (!query || [product.name, product.brand, product.line].some(value => normalize(value).includes(query))) && (!filters.price || (() => { const value = featuredPrice(product); if (value === null) return false; return filters.price === '0-129.99' ? value <= 129.99 : filters.price === '130-249.99' ? value >= 130 && value <= 249.99 : value >= 250; })())).sort((a, b) => filters.sort === 'za' ? b.name.localeCompare(a.name, 'pt-BR') : a.name.localeCompare(b.name, 'pt-BR')); }

function createProductCard(product, compact = false) { const article = make('article', compact ? 'product-card product-card--compact' : 'product-card'); article.dataset.productId = product.id; const media = make('div', 'product-card__media'); const image = document.createElement('img'); const cutout = featuredImage(product); const original = resolveAssetUrl(product.images?.[0] || product.main_image_url || '', ROOT); image.src = cutout ? path(cutout) : original; if (cutout) { article.classList.add('fragrance-tile'); applyFragranceTone(article, product); image.classList.add('fragrance-cutout'); } image.alt = product.name || 'Produto'; image.loading = 'lazy'; image.onerror = () => { if (cutout && image.src !== original) { image.src = original; article.classList.remove('fragrance-tile'); image.classList.remove('fragrance-cutout'); } else image.hidden = true; }; const photo = make('a','atelier-card-photo'); photo.href = path(`produto.html?id=${encodeURIComponent(product.id)}`); photo.setAttribute('aria-label', 'Ver detalhes de ' + (product.name || 'produto')); photo.append(image); media.append(photo); const favorite = make('button', 'product-card__favorite icon-button', ''); favorite.type = 'button'; favorite.dataset.favoriteId = product.id; favorite.innerHTML = icon('heart', 18); favorite.setAttribute('aria-label', 'Adicionar aos favoritos'); favorite.addEventListener('click', event => { event.preventDefault(); toggleFavorite(product.id); updateStoreState(); }); media.append(favorite); const body = make('div', 'product-card__body'); body.append(make('span', 'product-card__brand', product.brand || 'Marca em revisão'), make('h3', '', product.name || 'Produto em revisão')); if (product.volume) body.append(make('p', 'product-card__meta', product.volume)); body.append(make('strong', 'product-card__price', productPriceLabel(product))); const actions = make('div', 'product-card__actions'); const details = make('a', 'button button--light', 'Ver detalhes'); details.href = path(`produto.html?id=${encodeURIComponent(product.id)}`); actions.append(details); const price = Number(product.sale_price ?? product.price); const canPurchase = !LOCAL_PREVIEW && product.available === true && Number.isFinite(price); if (canPurchase) { const add = make('button', 'button button--primary', 'Adicionar à sacola'); add.type = 'button'; add.addEventListener('click', () => { addToCart(product); updateStoreState(); openDrawer('cart'); }); actions.append(add); } else if (!LOCAL_PREVIEW) { actions.append(make('span', 'button button--disabled', 'Indisponível para compra')); } body.append(actions); article.append(media, body); return article; }
function renderCards(container, products, emptyMessage) { if (!container) return; container.replaceChildren(); if (!products.length) { const empty = make('div', 'catalog-empty'); empty.append(make('span', 'eyebrow', 'Catálogo público'), make('h3', '', emptyMessage), make('p', '', 'Itens só aparecem após revisão, aprovação e publicação no painel administrativo.')); container.append(empty); return; } products.forEach(product => container.append(createProductCard(product))); updateStoreState(); }
function fillSelect(select, values, label) { if (!select) return; select.replaceChildren(new Option(label, '')); [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach(value => select.add(new Option(value, value))); }

function fillOlfactorySelect(select, products) {
  if (!select) return;
  const counts = olfactoryProfileCounts(products.filter(productVisible));
  select.replaceChildren(new Option('Todos os perfis olfativos', ''));
  Object.entries(OLFACTORY_PROFILES).forEach(([key, label]) => {
    if (counts[key]) select.add(new Option(label, key));
  });
}
function setupCatalogPage(products) { state.products = products; const catalog = $('[data-catalog-grid]'); if (!catalog) return; const queryParams = new URLSearchParams(location.search); const category = document.body.dataset.category || ''; const kitGender = document.body.dataset.kitGender || ''; const brand = document.body.dataset.brand || ''; const filters = { category, kit_gender: kitGender, brand, line: queryParams.get('line') || '', family: queryParams.get('family') || '', profile: Object.hasOwn(OLFACTORY_PROFILES, queryParams.get('perfil')) ? queryParams.get('perfil') : '', volume: queryParams.get('volume') || '', availability: '', price: '', q: queryParams.get('q') || '', sort: '' }; state.filters = filters; const controls = { category: $('[data-filter="category"]'), brand: $('[data-filter="brand"]'), line: $('[data-filter="line"]'), family: $('[data-filter="family"]'), profile: $('[data-filter="profile"]'), volume: $('[data-filter="volume"]'), availability: $('[data-filter="availability"]'), price: $('[data-filter="price"]'), q: $('[data-filter="q"]'), sort: $('[data-filter="sort"]') }; const labels = { category: 'Filtrar por categoria', brand: 'Filtrar por marca', line: 'Filtrar por linha', family: 'Filtrar por família olfativa', profile: 'Filtrar por perfil olfativo', volume: 'Filtrar por volume', availability: 'Filtrar por disponibilidade', price: 'Filtrar por faixa de preço', q: 'Pesquisar produtos', sort: 'Ordenar catálogo' }; Object.entries(controls).forEach(([key, control]) => control?.setAttribute('aria-label', labels[key])); fillSelect(controls.category, products.map(p => p.category), 'Todas as categorias'); fillSelect(controls.brand, products.map(p => p.brand), 'Todas as marcas'); fillSelect(controls.line, products.map(p => p.line), 'Todas as linhas'); fillSelect(controls.family, products.map(p => p.family), 'Famílias confirmadas'); fillOlfactorySelect(controls.profile, products); fillSelect(controls.volume, products.map(p => p.volume), 'Todas as volumetrias'); if (controls.q) controls.q.value = filters.q; if (controls.category) controls.category.value = category; if (controls.brand) controls.brand.value = brand; if (controls.line) controls.line.value = filters.line; if (controls.family) controls.family.value = filters.family; if (controls.profile) controls.profile.value = filters.profile; if (controls.volume) controls.volume.value = filters.volume; const apply = () => { Object.keys(controls).forEach(key => { if (controls[key] && !(key === 'category' && category) && !(key === 'brand' && brand)) filters[key] = controls[key].value; }); const result = filteredProducts(products, filters); renderCards(catalog, result, 'Nenhum produto encontrado nesta seleção.'); const count = $('[data-result-count]'); if (count) { count.setAttribute('aria-live', 'polite'); count.textContent = `${result.length} produto${result.length === 1 ? '' : 's'}`; } }; Object.entries(controls).forEach(([key, control]) => control?.addEventListener(key === 'q' ? 'input' : 'change', apply)); apply(); }
function renderPagination(container, total, current, onChange) { if (!container) return; container.replaceChildren(); if (total <= 1) { container.hidden = true; return; } container.hidden = false; const previous = make('button', 'pagination__button', 'Anterior'); previous.type = 'button'; previous.disabled = current <= 1; previous.addEventListener('click', () => onChange(current - 1)); container.append(previous); const label = make('span', 'pagination__status', `Página ${current} de ${total}`); label.setAttribute('aria-live', 'polite'); container.append(label); const next = make('button', 'pagination__button', 'Próxima'); next.type = 'button'; next.disabled = current >= total; next.addEventListener('click', () => onChange(current + 1)); container.append(next); }
function setupAtelierCatalog() {
 const filter = $('.atelier-filter-panel'); if (!filter) return;
 const mobile = matchMedia('(max-width: 900px)');
 const sync = () => { filter.open = !mobile.matches; };
 sync(); mobile.addEventListener('change', sync);
 const reset = $('[data-atelier-reset]'); reset?.addEventListener('click', () => {
   $$('[data-filter]').forEach(control => {
     if ((control.dataset.filter === 'category' && document.body.dataset.category) || (control.dataset.filter === 'brand' && document.body.dataset.brand)) return;
     control.value = '';
   });
   $('[data-filter="q"]')?.dispatchEvent(new Event('input',{bubbles:true}));
 });
}

function setupCatalogPagePaginated(products) { state.products = products; const catalog = $('[data-catalog-grid]'); if (!catalog) return; const queryParams = new URLSearchParams(location.search); const category = document.body.dataset.category || ''; const kitGender = document.body.dataset.kitGender || ''; const brand = document.body.dataset.brand || ''; const filters = { category, kit_gender: kitGender, brand, line: queryParams.get('line') || '', family: queryParams.get('family') || '', profile: Object.hasOwn(OLFACTORY_PROFILES, queryParams.get('perfil')) ? queryParams.get('perfil') : '', volume: queryParams.get('volume') || '', availability: '', price: '', q: queryParams.get('q') || '', sort: '' }; state.filters = filters; let currentPage = Math.max(1, Number(queryParams.get('page') || 1)); const pageSize = 24; const pagination = $('[data-pagination]'); const controls = { category: $('[data-filter="category"]'), brand: $('[data-filter="brand"]'), line: $('[data-filter="line"]'), family: $('[data-filter="family"]'), profile: $('[data-filter="profile"]'), volume: $('[data-filter="volume"]'), availability: $('[data-filter="availability"]'), price: $('[data-filter="price"]'), q: $('[data-filter="q"]'), sort: $('[data-filter="sort"]') }; const scopedProducts = products.filter(p => (!category || p.category === category) && (!kitGender || p.kit_gender === kitGender) && (!brand || normalize(p.brand) === normalize(brand))); if (LOCAL_PREVIEW && controls.availability) { controls.availability.closest('label')?.remove(); controls.availability = null; } const labels = { category: 'Filtrar por categoria', brand: 'Filtrar por marca', line: 'Filtrar por linha', family: 'Filtrar por família olfativa', profile: 'Filtrar por perfil olfativo', volume: 'Filtrar por volume', availability: 'Filtrar por disponibilidade', price: 'Filtrar por faixa de preço', q: 'Pesquisar produtos', sort: 'Ordenar catálogo' }; Object.entries(controls).forEach(([key, control]) => control?.setAttribute('aria-label', labels[key])); fillSelect(controls.category, scopedProducts.map(p => p.category), 'Todas as categorias'); fillSelect(controls.brand, scopedProducts.map(p => p.brand), 'Todas as marcas'); fillSelect(controls.line, scopedProducts.map(p => p.line), 'Todas as linhas'); fillSelect(controls.family, scopedProducts.map(p => p.family), 'Famílias confirmadas'); fillOlfactorySelect(controls.profile, scopedProducts); fillSelect(controls.volume, scopedProducts.map(p => p.volume), 'Todas as volumetrias'); if (LOCAL_PREVIEW) { for (const key of ['line','family','profile','volume']) if(controls[key] && controls[key].options.length < 2 && !filters[key]) { controls[key].closest('label')?.remove(); controls[key]=null; } } if (controls.q) controls.q.value = filters.q; if (controls.category) controls.category.value = category; if (controls.brand) controls.brand.value = brand; if (controls.line) controls.line.value = filters.line; if (controls.family) controls.family.value = filters.family; if (controls.profile) controls.profile.value = filters.profile; if (controls.volume) controls.volume.value = filters.volume; const syncControls = () => Object.keys(controls).forEach(key => { if (controls[key] && !(key === 'category' && category) && !(key === 'brand' && brand)) filters[key] = controls[key].value; }); const render = () => { const result = filteredProducts(products, filters); const total = Math.max(1, Math.ceil(result.length / pageSize)); currentPage = Math.min(currentPage, total); const start = (currentPage - 1) * pageSize; renderCards(catalog, result.slice(start, start + pageSize), LOCAL_PREVIEW ? 'Nenhum produto encontrado neste filtro.' : 'Nenhum produto encontrado nesta seleção.'); renderPagination(pagination, result.length ? total : 0, currentPage, nextPage => { currentPage = nextPage; render(); catalog.scrollIntoView({ block: 'start', behavior: 'smooth' }); }); const count = $('[data-result-count]'); if (count) { count.setAttribute('aria-live', 'polite'); count.textContent = `${result.length} produto${result.length === 1 ? '' : 's'}`; } }; const resetAndRender = () => { syncControls(); currentPage = 1; render(); }; Object.entries(controls).forEach(([key, control]) => control?.addEventListener(key === 'q' ? 'input' : 'change', resetAndRender)); render(); }
function renderBrands(products) {
  const grid = $('[data-brand-grid]'); if (!grid) return;
  const counts = new Map();
  products.filter(productVisible).forEach(product => {
    const key = normalize(product.brand);
    counts.set(key, (counts.get(key) || 0) + 1);
  });
  $$('[data-brand-name]', grid).forEach(card => {
    const count = counts.get(normalize(card.dataset.brandName)) || 0;
    const label = $('[data-brand-count]', card);
    if (label) label.textContent = count ? count.toLocaleString('pt-BR') + (count === 1 ? ' item no catálogo' : ' itens no catálogo') : 'Ver coleção';
  });
}
function renderFamilies(products) {
  const grid = $('[data-family-grid]');
  if (!grid) return;
  const counts = olfactoryProfileCounts(products);
  const cards = $$('[data-olfactory-profile]', grid);
  cards.forEach(card => {
    const count = counts[card.dataset.olfactoryProfile] || 0;
    card.hidden = !count;
    const label = $('[data-olfactory-count]', card);
    if (label && count) label.textContent = count + (count === 1 ? ' fragrância' : ' fragrâncias');
  });
  // Preserve existing exact-family navigation in commercial mode.
  grid.querySelectorAll('[data-family-fallback]').forEach(link => link.remove());
  if (!cards.some(card => !card.hidden)) {
    [...new Set(products.map(p => p.family).filter(Boolean))].forEach(value => {
      const link = make('a', 'family-card family-card--fallback', value);
      link.dataset.familyFallback = '';
      link.href = path('catalogo.html?family=' + encodeURIComponent(value));
      grid.append(link);
    });
  }
  const empty = $('[data-olfactory-empty]');
  if (empty) empty.hidden = cards.some(card => !card.hidden) || !!grid.querySelector('[data-family-fallback]');
}
async function renderReviews() { const grid = $('[data-reviews-grid]'); if (!grid) return; if (LOCAL_PREVIEW) { grid.replaceChildren(make('p', 'empty-note', 'Ainda não há avaliações publicadas.')); return; } const { supabase } = await getSupabaseModule(); const { data, error } = await supabase.from('reviews').select('*').eq('published', true).order('created_at', { ascending: false }).limit(6); if (error || !data?.length) { grid.replaceChildren(make('p', 'empty-note', 'As avaliações reais serão exibidas após cadastro e aprovação no painel administrativo.')); return; } grid.replaceChildren(...data.map(review => { const card = make('article', 'review-card'); card.append(make('span', 'review-card__rating', `${'★'.repeat(Number(review.rating || 5))}`), make('p', '', review.content), make('strong', '', review.customer_name)); return card; })); }
function createFeaturedCard(product, popular = false) {
  const article = make('article', 'product-card featured-card');
  article.dataset.productId = product.id;
  const detailUrl = path('produto.html?id=' + encodeURIComponent(product.id));
  const media = make('div', 'product-card__media featured-card__media');
  const photo = make('a', 'featured-card__photo');
  photo.href = detailUrl;
  photo.setAttribute('aria-label', 'Ver detalhes de ' + product.name);
  const image = document.createElement('img');
  const original = resolveAssetUrl(product.images?.[0] || product.main_image_url || '', ROOT);
  const editorial = featuredImage(product);
  if (editorial) { article.classList.add('fragrance-tile'); applyFragranceTone(article, product); }
  image.src = editorial ? path(editorial) : original;
  image.alt = product.name || 'Perfume';
  image.loading = 'lazy'; image.decoding = 'async';
  if (editorial) image.classList.add('featured-card__cutout');
  image.addEventListener('error', () => {
    if (original && image.src !== original) {
      image.classList.remove('featured-card__cutout'); image.src = original;
    } else {
      image.hidden = true;
      if (!photo.querySelector('.featured-card__no-photo')) photo.append(make('span', 'featured-card__no-photo', 'Foto indisponível'));
    }
  });
  if (editorial || original) photo.append(image);
  else photo.append(make('span', 'featured-card__no-photo', 'Foto indisponível'));
  const favorite = make('button', 'product-card__favorite icon-button');
  favorite.type = 'button'; favorite.dataset.favoriteId = product.id;
  favorite.innerHTML = icon('heart', 19);
  favorite.setAttribute('aria-label', 'Adicionar aos favoritos');
  favorite.setAttribute('aria-pressed', 'false');
  favorite.addEventListener('click', () => { toggleFavorite(product.id); updateStoreState(); });
  media.append(photo, favorite);
  const body = make('div', 'product-card__body featured-card__body');
  body.append(make('span', 'product-card__brand', product.brand || ''), make('h3', '', product.name));
  if (product.volume) body.append(make('p', 'product-card__meta', product.volume));
  const prices = make('div', 'featured-card__prices');
  const price = featuredPrice(product);
  if (price !== null && validPrice(product.sale_price) && validPrice(product.price) && Number(product.price) > price) {
    prices.append(make('del', 'featured-card__old-price', formatMoney(product.price)));
  }
  prices.append(make('strong', 'product-card__price', price === null ? 'Preço a confirmar' : formatMoney(price)));
  body.append(prices);
  const actions = make('div', 'product-card__actions');
  const details = make('a', 'button button--light', 'Ver detalhes');
  details.href = detailUrl;
  const buy = make('button', 'button button--primary featured-card__buy');
  buy.type = 'button';
  const permitted = canBuyFeatured(product, LOCAL_PREVIEW);
  buy.disabled = !permitted;
  if (!permitted) buy.classList.add('button--disabled');
  buy.innerHTML = icon('shopping-bag', 15);
  buy.append(make('span', '', permitted ? 'Adicionar' : LOCAL_PREVIEW ? 'Prévia' : 'Indisponível'));
  buy.setAttribute('aria-label', permitted ? 'Adicionar ' + product.name + ' à sacola' : LOCAL_PREVIEW ? 'Compra desativada na prévia' : 'Produto indisponível para compra');
  if (permitted) buy.addEventListener('click', () => {
    // Reaproveita a sacola existente, com o valor válido realmente exibido no card.
    addToCart({ ...product, sale_price: price }); updateStoreState(); openDrawer('cart');
  });
  actions.append(details); if (!LOCAL_PREVIEW) actions.append(buy); body.append(actions); article.append(media, body);
  return article;
}

function showcaseUnavailable(section, message) {
  if (!section) return;
  const rail = $('[data-home-products]', section), status = $('[data-featured-status]', section);
  if (!rail || !status) return;
  rail.hidden = true; rail.setAttribute('aria-busy', 'false');
  const toolbar = $('[data-featured-toolbar]', section); if (toolbar) toolbar.hidden = true;
  status.textContent = message; status.hidden = false;
}
function featuredUnavailable(message) {
  showcaseUnavailable($('#destaques'), message);
}
function renderShowcase(section, selection, popular = false) {
  if (!section) return;
  const rail = $('[data-home-products]', section);
  if (!rail) return;
  if (!selection.length) {
    showcaseUnavailable(section, 'Seleção de produtos em preparação.');
    return;
  }
  const status = $('[data-featured-status]', section), toolbar = $('[data-featured-toolbar]', section);
  const filters = $('[data-featured-filters]', section), controls = $('[data-featured-controls]', section);
  const prev = $('[data-featured-prev]', section), next = $('[data-featured-next]', section);
  const labels = { masculino:'Masculinos', feminino:'Femininos', unissex:'Unissex', kit:'Kits e presentes' };
  const categories = Object.keys(labels).filter(category => selection.some(product => product.category === category));
  let active = popular ? categories[0] : 'all';
  const sync = () => {
    if (!controls || !prev || !next || !toolbar) return;
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    controls.hidden = max <= 2;
    prev.disabled = rail.scrollLeft <= 2; next.disabled = rail.scrollLeft >= max - 2;
    toolbar.hidden = controls.hidden && (!filters || filters.hidden);
  };
  const render = () => {
    const chosen = active === 'all' ? selection : selection.filter(product => product.category === active);
    rail.replaceChildren(...chosen.map(product => createFeaturedCard(product, popular)));
    rail.hidden = false; rail.scrollLeft = 0; rail.setAttribute('aria-busy', 'false');
    if (status) { status.textContent = ''; status.hidden = true; }
    if (filters) [...filters.querySelectorAll('button')].forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.featuredFilter === active)));
    updateStoreState();
    requestAnimationFrame(sync);
  };
  if (filters) {
    filters.hidden = categories.length < 2 || !categories.length;
    filters.replaceChildren();
    if (categories.length > 1) (popular ? categories.map(category=>[category,labels[category]]) : [['all','Todos'], ...categories.map(category=>[category,labels[category]])]).forEach(([category,label]) => {
      const btn = make('button','featured-filter',label); btn.type='button';
      btn.dataset.featuredFilter=category; btn.setAttribute('aria-pressed',String(category===active));
      btn.addEventListener('click', () => { if(active!==category) { active=category; render(); } });
      filters.append(btn);
    });
  }
  const move = direction => {
    const first = rail.children[0], second = rail.children[1];
    if (!first || !second) return;
    const step = Math.abs(second.getBoundingClientRect().left - first.getBoundingClientRect().left);
    const count = Math.max(1, Math.round(rail.clientWidth / Math.max(1, step)));
    rail.scrollBy({ left: direction * step * count, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  prev?.addEventListener('click', () => move(-1)); next?.addEventListener('click', () => move(1));
  rail.addEventListener('scroll',sync,{passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(sync).observe(rail);
  else window.addEventListener('resize',sync);
  render();
}
function renderFeatured(products) {
  renderShowcase($('#destaques'), selectFeaturedProducts(products, LOCAL_PREVIEW));
}
function renderPopular(products) {
  renderShowcase($('#mais-vendidos'), selectPopularProducts(products, LOCAL_PREVIEW), true);
}

function setupHome(products) { state.products = products; renderFeatured(products); renderPopular(products); const kits = products.filter(product => productVisible(product) && product.category === 'kit'); const giftSelection = [ ...kits.filter(p => p.kit_gender === 'feminino').slice(0,2), ...kits.filter(p => p.kit_gender === 'masculino').slice(0,2) ]; renderCards($('[data-home-products="kits"]'), giftSelection.length === 4 ? giftSelection : kits.slice(0, 4), LOCAL_PREVIEW ? 'Kits e presentes em preparação.' : 'Nenhum kit foi publicado ainda.'); renderBrands(products); renderFamilies(products.filter(productVisible)); renderReviews(); if (location.hash && !location.hash.includes('%')) { const target=document.getElementById(location.hash.slice(1)); if(target && window.scrollY > 0) requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'})); } }
async function loadLocalPreviewProducts() { const response = await fetch(path('assets/data/catalog.local.json'), { cache: 'no-store' }); if (!response.ok) throw new Error('Catálogo local de pré-visualização indisponível'); const products = await response.json(); return products.filter(product => product.developmentOnly === true && Array.isArray(product.images) && product.images.length).map(enrichOlfactoryProduct); }
async function loadPublicProducts() { if (LOCAL_PREVIEW) return loadLocalPreviewProducts(); const { supabase, normalizePublicProduct } = await getSupabaseModule(); const { data, error } = await supabase.from('products').select('*').eq('published', true).eq('review_status', 'approved').order('created_at', { ascending: false }); if (error) throw error; return (data || []).map(normalizePublicProduct); }
function addCanonical() { if (!$('link[rel="canonical"]')) { const canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.href = `https://anaessenci.com.br${location.pathname.replace(/index\.html$/, '')}`; document.head.append(canonical); } }
function setupRevealAnimations() { const targets = $$('[data-reveal]'); if (!targets.length) return; document.body.classList.add('reveal-ready'); const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches; const lowPower = navigator.connection?.saveData || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2); if (reduced || lowPower || !('IntersectionObserver' in window)) { targets.forEach(target => target.classList.add('is-revealed')); return; } const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) return; entry.target.classList.add('is-revealed'); observer.unobserve(entry.target); }), { rootMargin: '0px 0px -8% 0px', threshold: .12 }); targets.forEach((target, index) => { target.style.setProperty('--reveal-delay', `${Math.min(index * 60, 180)}ms`); observer.observe(target); }); }
function hydrateStaticIcons() { $$('[data-lucide-static]').forEach(element => { const name = element.dataset.lucideStatic; element.innerHTML = ['whatsapp','gmail','pix'].includes(name) ? contactIcon(name,24) : icon(name,22); }); }

document.body.classList.toggle('is-local-preview', LOCAL_PREVIEW); window.addEventListener('anaessenci:state', updateStoreState); renderShell(); renderFooter(); setupAtelierCatalog(); setupMediaProtection(); setupNewsletter(); bindAeVitrine(); hydrateStaticIcons(); setupRevealAnimations(); addCanonical(); const page = document.body.dataset.page; if (['home', 'category', 'brand', 'kits'].includes(page)) loadPublicProducts().then(products => page === 'home' ? setupHome(products) : setupCatalogPagePaginated(products)).catch(error => { console.error(error); if (page === 'home') { featuredUnavailable('Não foi possível carregar os destaques. Tente novamente mais tarde.'); showcaseUnavailable($('#mais-vendidos'),'Não foi possível carregar os produtos. Tente novamente mais tarde.'); } $('[data-runtime-error]')?.removeAttribute('hidden'); }); else updateStoreState();
