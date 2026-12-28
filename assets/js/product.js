import { STORE, formatMoney, whatsappUrl, isCatalogPreview } from './store-config.js?v=ae-20261228-02';
import { addToCart, getFavorites, toggleFavorite } from './storefront-state.js?v=ae-20261228-02';
import { icon } from './icons.js?v=ae-20261228-02';
import { enrichOlfactoryProduct } from './olfactory.js?v=ae-20261228-02';

import { featuredImage, featuredPrice, selectFeaturedProducts } from './featured-products.js?v=ae-20261228-02';
import { applyFragranceTone } from './fragrance-presentation.js?v=ae-20261228-10';

const ROOT = document.body.dataset.root || './';
const LOCAL_PREVIEW = isCatalogPreview(location.hostname);
const resolveAssetUrl = (value, root = './') => { if (!value) return ''; if (/^(https?:|data:|blob:)/i.test(value)) return value; return new URL(`${root.replace(/\/?$/, '/')}${String(value).replace(/^\/+/, '')}`, document.baseURI).href; };
const $ = selector => document.querySelector(selector);
const path = file => `${ROOT}${file}`;
const currentId = () => new URLSearchParams(location.search).get('id');
let loadedProducts = [];
const validImage = value => typeof value === 'string' && (/^https?:\/\//i.test(value) || /^(?:assets|perfumes|kits)\/[a-z0-9_./-]+\.(?:webp|png|jpe?g|avif|svg)$/i.test(value));
const imagePath = value => validImage(value) ? resolveAssetUrl(value, ROOT) : '';
const priceLabel = value => value == null ? (LOCAL_PREVIEW ? 'Preço a confirmar' : 'Preço sob consulta') : formatMoney(value);

function field(label, value) { if (!value) return null; const row = document.createElement('div'); row.append(Object.assign(document.createElement('dt'), { textContent: label }), Object.assign(document.createElement('dd'), { textContent: value })); return row; }

function el(tag, cls, text) {
  const node = document.createElement(tag); if (cls) node.className = cls;
  if (text != null) node.textContent = text; return node;
}
function detailHref(product) { return path('produto.html?id=' + encodeURIComponent(product.id)); }
function productImage(product) { const cut = featuredImage(product); return cut ? path(cut) : imagePath(product.images?.[0] || product.main_image_url); }
function imageNode(product, cls='') {
  const image = el('img',cls); image.src = productImage(product); image.alt = product.name; image.loading = 'lazy'; image.decoding = 'async';
  image.addEventListener('error', () => { const original = imagePath(product.images?.[0] || product.main_image_url); if(original && image.src !== original) image.src=original; else image.hidden=true; });
  return image;
}
function changeProduct(event, product, all) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault(); if(currentId()===product.id) return;
  history.pushState({product:product.id},'',detailHref(product)); render(product,all);
  document.querySelector('.maison-product')?.scrollIntoView({block:'start',behavior:'instant'});
  document.querySelector('.product-info h1')?.focus({preventScroll:true});
}
function render(product, all) {
  document.title = product.name + ' | Ana Essenci';
  const root = $('[data-product-detail]'); root.replaceChildren();
  const crumb = $('.maison-product .atelier-breadcrumb span:last-child'); if(crumb) crumb.textContent = product.name;
  const layout = el('div','product-detail__grid fragrance-detail'); applyFragranceTone(layout,product);
  const left = el('div','fragrance-detail__visual'), stage=el('div','fragrance-stage');
  const cutout = featuredImage(product);
  const photos = (product.images || []).filter(validImage);
  const sources = [...(cutout ? [{src:path(cutout),cut:true}] : []), ...photos.map(source=>({src:imagePath(source),cut:false}))];
  if (!sources.length && product.main_image_url && validImage(product.main_image_url)) sources.push({src:imagePath(product.main_image_url),cut:false});
  const hero = el('img','product-detail__image'); hero.alt=product.name; hero.loading='eager'; hero.decoding='async';
  const frame = el('div','fragrance-stage__frame'); frame.append(hero);
  const counter = el('span','fragrance-stage__count');
  stage.append(frame,counter);
  const gallery = el('div','product-detail__gallery fragrance-detail__photos');
  gallery.setAttribute('role','group'); gallery.setAttribute('aria-label','Fotografias do perfume');
  let active=0;
  const show = index => {
    if (!sources[index]) return; active=index;
    hero.hidden=false; hero.src=sources[index].src; stage.classList.toggle('is-cutout',sources[index].cut);
    counter.textContent = (index+1) + ' / ' + sources.length;
    [...gallery.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
  };
  sources.forEach((source,index)=>{
    const btn=el('button','product-detail__thumb'); btn.type='button'; btn.setAttribute('aria-label','Ver fotografia '+(index+1)+' de '+product.name);
    const thumb=el('img'); thumb.src=source.src; thumb.alt=''; thumb.loading='lazy'; thumb.draggable=false; btn.append(thumb);
    btn.addEventListener('click',()=>show(index)); gallery.append(btn);
  });
  hero.addEventListener('error',()=>{ if(sources[active]?.cut && sources.length>1) show(1); else hero.hidden=true; });
  show(0); left.append(stage); if(sources.length>1) left.append(gallery);

  const right=el('div','product-info fragrance-info');
  const brand=el('p','eyebrow',product.brand || 'Ana Essenci');
  const title=el('h1','',product.name); title.tabIndex=-1;
  const category={masculino:'Masculino',feminino:'Feminino',unissex:'Unissex',kit:'Kit presente'}[product.category];
  right.append(brand,title);
  const meta=[category,product.line,product.volume].filter(Boolean).join(' · '); if(meta) right.append(el('p','product-info__meta',meta));
  if(product.description) right.append(el('p','fragrance-info__description',product.description));
  const amount=featuredPrice(product); right.append(el('strong','product-price',priceLabel(amount)));
  const details=el('dl','product-dl');
  [['Família olfativa',product.family],['Notas de saída',product.notes_top],['Notas de coração',product.notes_heart],['Notas de fundo',product.notes_base],['Disponibilidade',LOCAL_PREVIEW?'Em revisão':product.available?'Disponível':'Confirmar disponibilidade']].map(([label,value])=>field(label,value)).filter(Boolean).forEach(row=>details.append(row));
  if(details.children.length) right.append(details);
  const actions=el('div','product-detail__actions');
  const favorite=el('button','button button--light product-favorite'); favorite.type='button'; favorite.innerHTML=icon('heart',18)+' <span>Favoritar</span>';
  const syncFavorite=()=>{const active=getFavorites().includes(product.id); favorite.classList.toggle('is-active',active); favorite.setAttribute('aria-pressed',String(active)); favorite.querySelector('span').textContent=active?'Favoritado':'Favoritar';};
  favorite.addEventListener('click',()=>{toggleFavorite(product.id);syncFavorite();}); syncFavorite();
  const canPurchase=!LOCAL_PREVIEW && product.available===true && amount!==null;
  if(canPurchase){
    const add=el('button','button button--primary','Adicionar à sacola');add.type='button';add.addEventListener('click',()=>{addToCart({...product,sale_price:amount});$('[data-cart-open]')?.click();});
    const contact=el('a','button button--whatsapp','Comprar pelo WhatsApp');contact.href=whatsappUrl('Olá, Ana Essenci! Tenho interesse em '+product.name+' - '+formatMoney(amount)+'.');contact.target='_blank';contact.rel='noopener';actions.append(add,contact,favorite);
  } else {
    actions.append(el('span','button button--disabled',LOCAL_PREVIEW?'Prévia — compra desativada':'Indisponível para compra'),favorite);
  }
  right.append(actions);
  const guidance=el('div','fragrance-info__service');
  const shipment=el('span'); shipment.innerHTML=icon('truck',19)+' <span>Entrega em todo o Brasil</span>';
  const service=el('a');service.href=path('pages/como-comprar.html');service.innerHTML=icon('shopping-bag',19)+' <span>Como comprar →</span>';
  guidance.append(shipment,service);right.append(guidance);
  layout.append(left,right);root.append(layout);
  /* Reutiliza os itens cadastrados. A coleção da mesma linha vem antes da curadoria. */
  const sameLine=product.line?all.filter(item=>item.brand===product.brand && item.line===product.line && item.id!==product.id):[];
  const curated=selectFeaturedProducts(all,LOCAL_PREVIEW);
  const sameBrand=all.filter(item=>item.brand===product.brand && item.category===product.category && item.id!==product.id);
  const selection=[...new Map([product,...sameLine,...curated,...sameBrand].filter(item=>item.images?.length).map(item=>[item.id,item])).values()].slice(0,18);
  if(selection.length>1){
    const collection=el('section','fragrance-selector');collection.setAttribute('aria-label','Explore outras fragrâncias');
    const head=el('div','fragrance-selector__head');head.append(el('h2','',sameLine.length?'Explore a linha e outras fragrâncias':'Explore outras fragrâncias'));
    const controls=el('div','fragrance-selector__controls');
    const rail=el('div','fragrance-selector__rail');
    rail.setAttribute('aria-label','Seleção de perfumes');
    const prev=el('button','icon-button');prev.type='button';prev.classList.add('fragrance-selector__previous');prev.setAttribute('aria-label','Fragrâncias anteriores');prev.innerHTML=icon('chevron-right',20);
    const next=el('button','icon-button');next.type='button';next.setAttribute('aria-label','Próximas fragrâncias');next.innerHTML=icon('chevron-right',20);
    const move=direction=>rail.scrollBy({left:direction*Math.max(rail.clientWidth*.7,100),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    const sync=()=>{prev.disabled=rail.scrollLeft<=1;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-1;};
    rail.addEventListener('scroll',sync,{passive:true});requestAnimationFrame(sync);
    if('ResizeObserver' in window){const ro=new ResizeObserver(()=>{if(!rail.isConnected){ro.disconnect();return;}sync();});ro.observe(rail);}
    controls.append(prev,next);head.append(controls);collection.append(head,rail);
    selection.forEach(item=>{
      const tile=el('a','fragrance-selector__item');tile.href=detailHref(item);applyFragranceTone(tile,item);if(item.id===product.id) tile.setAttribute('aria-current','page');
      const media=el('span','fragrance-selector__media');if(featuredImage(item)) media.classList.add('is-cutout');media.append(imageNode(item));
      tile.append(media,el('span','',item.name));tile.addEventListener('click',e=>changeProduct(e,item,all));rail.append(tile);
    });root.append(collection);
  }
  const section=$('[data-related-section]'), grid=$('[data-related-products]'); if(grid) grid.replaceChildren();
  let related=all.filter(item=>item.id!==product.id&&item.brand===product.brand&&item.images?.length&&!selection.some(s=>s.id===item.id)).slice(0,4);
  if(!related.length) related=all.filter(item=>item.id!==product.id&&item.brand===product.brand&&item.images?.length).slice(0,4);
  if(section&&grid){section.hidden=!related.length;related.forEach(item=>{
    const card=el('article','product-card');const media=el('div','product-card__media');
    if(featuredImage(item)){card.classList.add('fragrance-tile');applyFragranceTone(card,item);}
    const photo=el('a','atelier-card-photo');photo.href=detailHref(item);photo.setAttribute('aria-label','Ver detalhes de '+item.name);photo.append(imageNode(item,featuredImage(item)?'fragrance-cutout':''));photo.addEventListener('click',e=>changeProduct(e,item,all));media.append(photo);
    const body=el('div','product-card__body');body.append(el('span','product-card__brand',item.brand),el('h3','',item.name),el('strong','product-card__price',priceLabel(featuredPrice(item))));
    const link=el('a','button button--light','Ver detalhes');link.href=detailHref(item);link.addEventListener('click',e=>changeProduct(e,item,all));body.append(link);card.append(media,body);grid.append(card);
  });}
}
window.addEventListener('popstate',()=>{const product=loadedProducts.find(item=>item.id===currentId());if(product)render(product,loadedProducts);});
function unavailable(message = 'Produto em revisão') { const root = $('[data-product-detail]'); root.replaceChildren(Object.assign(document.createElement('h1'), { textContent: message }), Object.assign(document.createElement('p'), { textContent: 'Este item ainda não está publicado no catálogo público.' })); }

async function loadProduct() { if (LOCAL_PREVIEW) { const response = await fetch(path('assets/data/catalog.local.json'), { cache: 'no-store' }); if (!response.ok) throw new Error('Catálogo local indisponível'); const products = (await response.json()).map(enrichOlfactoryProduct); const product = products.find(item => item.developmentOnly === true && item.id === currentId()); if (!product) return unavailable(); loadedProducts=products.filter(item=>item.developmentOnly===true); render(product,loadedProducts); return; } const { supabase, normalizePublicProduct } = await import('./supabase-client.js?v=ae-20261228-02'); const { data, error } = await supabase.from('products').select('*').eq('slug', currentId()).eq('published', true).eq('review_status', 'approved').maybeSingle(); if (error || !data) return unavailable(); const result = await supabase.from('products').select('*').eq('published', true).eq('review_status', 'approved'); if (result.error) return unavailable(); loadedProducts=(result.data || []).map(normalizePublicProduct); render(normalizePublicProduct(data), loadedProducts); }
loadProduct().catch(() => unavailable('Não foi possível carregar o produto'));
