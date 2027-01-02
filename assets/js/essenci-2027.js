/* Ana Essenci 2027 — catálogo para orçamento local; não é checkout nem confirma estoque. */
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const root=document.body.dataset.root||'',page=document.body.dataset.page||'home';
const ASSETS='assets/ae-vitrine/';
const ICONS={
 exchange:'<path d="M4 8h13a4 4 0 0 1 4 4M9 3 4 8l5 5M20 16H7a4 4 0 0 1-4-4m12 9 5-5-5-5"/>',
 filter:'<path d="M3 5h18M6 12h12M9 19h6"/>',card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M5 15h4"/>',cash:'<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="2.5"/><path d="M5 9h1M18 15h1"/>',menu:'<path d="M2 6h20M2 12h16M2 18h11"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',heart:'<path d="M20.3 8.6c0 4.4-8.3 9.4-8.3 9.4S3.7 13 3.7 8.6C3.7 3.7 9 2.8 12 7c3-4.2 8.3-3.3 8.3 1.6Z"/>',bag:'<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',chevron:'<path d="m6 9 6 6 6-6"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',truck:'<path d="M3 5h11v12H3zM14 9h4l3 4v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',map:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',plus:'<path d="M12 5v14M5 12h14"/>'
};
function icon(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[n]||'')+'</svg>'}
function icons(p=document){$$('[data-icon]',p).forEach(el=>{if(!el.firstElementChild)el.innerHTML=icon(el.dataset.icon)})}
icons();
function el(tag,cls='',txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function iconEl(n){const e=el('span');e.dataset.icon=n;e.innerHTML=icon(n);return e}
function link(txt,href,cls=''){const a=el('a',cls,txt);a.href=href;return a}
function image(src,alt='',cls=''){const i=el('img',cls);i.alt=alt;i.src=src;i.loading='lazy';i.draggable=false;return i}
function button(txt,cls='',handler){const b=el('button',cls,txt);b.type='button';if(handler)b.addEventListener('click',handler);return b}
function asset(path){if(!path)return '';if(/^https?:|^data:/.test(path))return path;return window.AE_PREVIEW_IMAGES?.[path]||(window.AE_PREVIEW_IMAGES?'https://anaessenci.com.br/'+path:root+path)}
const url=p=>window.AE_PREVIEW_MODE?'https://anaessenci.com.br/'+p:root+p;
const productUrl=id=>url('produto.html?id='+encodeURIComponent(id));
const contactUrl=message=>'https://wa.me/5562998390546?text='+encodeURIComponent(message);
const external=a=>{a.target='_blank';a.rel='noopener noreferrer';return a};
const money=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const num=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))&&Number(v)>0?Number(v):null;
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const byName=(a,b)=>a.name.localeCompare(b.name,'pt-BR');
const labels={all:'Todas as fragrâncias',feminino:'Perfumes femininos',masculino:'Perfumes masculinos',unissex:'Perfumes unissex',kit:'Kits e presentes'};
const P=[{"file":"malbec","id":"masculino-oboticario-malbec-malbec-tradicional","name":"Malbec Tradicional","brand":"O Boticário","category":"masculino","display":"Malbec Tradicional"},{"file":"feminino-oboticario-lily-lily-tradicional","id":"feminino-oboticario-lily-lily-tradicional","name":"Lily Tradicional","brand":"O Boticário","category":"feminino","display":"Lily Eau de Parfum"},{"file":"masculino-oboticario-zaad-zaad-tradicional","id":"masculino-oboticario-zaad-zaad-tradicional","name":"Zaad Tradicional","brand":"O Boticário","category":"masculino","display":"Zaad Tradicional"},{"file":"feminino-natura-luna-luna-classico","id":"feminino-natura-luna-luna-classico","name":"Luna Classico","brand":"Natura","category":"feminino","display":"Luna Clássico"},{"file":"essencial","id":"masculino-natura-essencial-essencial-tradicional","name":"Essencial Tradicional","brand":"Natura","category":"masculino","display":"Essencial Tradicional"},{"file":"feminino-eudora-la-victorie-la-victorie-tradicional","id":"feminino-eudora-la-victorie-la-victorie-tradicional","name":"La Victorie Tradicional","brand":"Eudora","category":"feminino","display":"La Victorie Tradicional"},{"file":"masculino-eudora-club-6-club-6-tradicional","id":"masculino-eudora-club-6-club-6-tradicional","name":"Club 6 Tradicional","brand":"Eudora","category":"masculino","display":"Club 6 Tradicional"},{"file":"feminino-oui-l-amour-esse-142","id":"feminino-oui-l-amour-esse-142","name":"L Amour Esse 142","brand":"O.U.i","category":"feminino","display":"L’Amour-Esse 142"},{"file":"iconique","id":"masculino-oui-iconique-001","name":"Iconique 001","brand":"O.U.i","category":"masculino","display":"Iconique 001"},{"file":"feminino-avon-far-away-far-away-original","id":"feminino-avon-far-away-far-away-original","name":"Far Away Original","brand":"Avon","category":"feminino","display":"Far Away Original"}];
const featuredMale=["masculino-oboticario-malbec-malbec-tradicional", "masculino-oui-iconique-001", "masculino-natura-kaiak-kaiak-tradicional", "masculino-avon-black-essential-black-essential-dark", "masculino-eudora-club-6-club-6-exclusive", "masculino-natura-essencial-essencial-oud", "masculino-oboticario-zaad-zaad-tradicional", "masculino-eudora-club-6-club-6-voyage", "masculino-natura-homem-homem-essence", "masculino-avon-black-essential-black-essential-intense", "masculino-oboticario-quasar-quasar-ice", "masculino-avon-segno-segno-original"],featuredFemale=["feminino-oboticario-lily-lily-tradicional", "feminino-avon-far-away-far-away-original", "feminino-eudora-la-victorie-la-victorie-tradicional", "feminino-oui-l-amour-esse-142", "feminino-natura-ilia-ilia-completa", "feminino-oboticario-floratta-floratta-blue", "feminino-oui-madeleine-862", "feminino-natura-luna-luna-absoluta", "feminino-eudora-la-victorie-la-victorie-intense", "feminino-avon-far-away-far-away-beyond", "feminino-eudora-lyra-lyra-joy", "feminino-oboticario-lily-lily-lumiere"];
const curated=new Map([...P,...[{"file":"floratta","id":"feminino-oboticario-floratta-floratta-red","name":"Floratta Red","brand":"O Boticário","category":"feminino"},{"file":"victorie","id":"feminino-eudora-la-victorie-la-victorie-intense","name":"La Victorie Intense","brand":"Eudora","category":"feminino"},{"file":"scapin","id":"feminino-oui-scapin-245-eau-de-parfum-75ml","name":"Scapin 245 Eau De Parfum 75ml","brand":"O.U.i","category":"feminino"},{"file":"club6","id":"masculino-eudora-club-6-club-6-voyage","name":"Club 6 Voyage","brand":"Eudora","category":"masculino"},{"file":"luna","id":"feminino-natura-luna-luna-absoluta","name":"Luna Absoluta","brand":"Natura","category":"feminino"},{"file":"black","id":"masculino-avon-black-essential-black-essential-dark","name":"Black Essential Dark","brand":"Avon","category":"masculino"},{"file":"far-away","id":"feminino-avon-far-away-far-away-beyond","name":"Far Away Beyond","brand":"Avon","category":"feminino"}]].map(x=>[x.id,x])),kitIds=['kit-masculino-kit-malbec-3-itens','kit-feminino-kit-lily-acetinados-3-itens','kit-feminino-kit-coffee-woman-seduction-2-itens','kit-masculino-kit-kaiak-classico-masculino','kit-feminino-kit-egeo-choc-3-itens'];
let catalog=Array.isArray(window.AE_PREVIEW_CATALOG)?window.AE_PREVIEW_CATALOG:[];
let config=window.AE_PREVIEW_CONFIG||{offerProducts:[]},ready=false;
const lookup=id=>catalog.find(p=>p.id===id)||curated.get(id);
function cutout(p){return curated.has(p.id)?asset(ASSETS+curated.get(p.id).file+'.webp'):null}
function photo(p){return asset(p.hero)||cutout(p)||asset(p.images?.[0]||p.main_image_url||'')}
function productOffer(p){const offers=Array.isArray(config.offerProducts)?config.offerProducts:[];return offers.find(o=>{
 const start=Date.parse(o.startsAt),end=Date.parse(o.endsAt),now=Date.now();return o.productId===p.id&&o.enabled===true&&num(o.price)&&num(o.originalPrice)&&num(o.price)<num(o.originalPrice)&&p.published===true&&p.available===true&&p.review_status==='approved'&&Number.isFinite(start)&&Number.isFinite(end)&&now>=start&&now<end;
})||null}
function price(p){const offer=productOffer(p);if(offer)return num(offer.price);if(p.published!==true||p.available!==true||p.review_status!=='approved')return null;return num(p.sale_price)||num(p.price)}
function priceBlock(p,cls='product-price'){const e=el('p',cls),v=price(p),o=productOffer(p);if(o){e.append(el('del','',money(o.originalPrice)),document.createTextNode(money(v)))}else e.textContent=v?money(v):'Valor sob consulta';return e}
const memory={};
function read(k){try{const val=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(val)?val:[]}catch{return memory[k]||[]}}
function save(k,value){memory[k]=value;try{localStorage.setItem(k,JSON.stringify(value))}catch{};window.dispatchEvent(new CustomEvent('anaessenci:state',{detail:{key:k,value}}))}
const FAV='ana-essenci-favorites-v1',CART='ana-essenci-cart-v1';
const favs=()=>read(FAV).filter(id=>typeof id==='string');
const cart=()=>read(CART).filter(x=>x&&typeof x.id==='string'&&Number(x.quantity)>0).map(x=>({...x,quantity:Math.max(1,Math.min(99,Math.floor(Number(x.quantity))))}));
let toastTimer=0;
function toast(t){const n=$('.toast');if(!n)return;n.textContent=t;n.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.hidden=true,2300)}
function sync(){const fs=favs(),count=cart().reduce((a,x)=>a+x.quantity,0);$$('[data-fav-count]').forEach(e=>{e.hidden=!fs.length;e.textContent=fs.length});$$('[data-cart-count]').forEach(e=>{e.hidden=!count;e.textContent=count});$$('[data-favorite-id]').forEach(e=>{const on=fs.includes(e.dataset.favoriteId);e.classList.toggle('is-fav',on);e.setAttribute('aria-pressed',String(on));e.setAttribute('aria-label',on?'Remover dos favoritos':'Adicionar aos favoritos')})}
$('[data-clear-local]')?.addEventListener('click',()=>{
 if(!confirm('Apagar todos os favoritos e itens da sacola deste navegador?'))return;
 try{for(const key of [FAV,CART]){localStorage.removeItem(key);delete memory[key]}sync();$('[data-clear-result]').textContent='A sacola e os favoritos deste navegador foram apagados.'}
 catch{$('[data-clear-result]').textContent='Não foi possível acessar o armazenamento. Use as configurações do navegador para limpar os dados do site.'}
});
function toggleFav(id){const old=favs(),on=old.includes(id);save(FAV,on?old.filter(x=>x!==id):[...old,id]);sync();toast(on?'Removido dos favoritos.':'Salvo nos favoritos.');if(drawer.open&&drawer.dataset.view==='favorites')renderDrawer('favorites')}
function addCart(p,quantity=1){const rows=cart(),i=rows.findIndex(x=>x.id===p.id),q=Math.min(99,Math.max(1,Math.floor(Number(quantity)||1)));if(i>=0)rows[i].quantity=Math.min(99,rows[i].quantity+q);else rows.push({id:p.id,name:p.name,brand:p.brand,price:price(p),image:p.images?.[0]||'',quantity:q});save(CART,rows);sync();toast('Adicionado à sua sacola de consulta.');if(drawer.open&&drawer.dataset.view==='cart')renderDrawer('cart')}
function updateCart(id,delta){const rows=cart().map(x=>x.id===id?{...x,quantity:Math.min(99,x.quantity+delta)}:x).filter(x=>x.quantity>0);save(CART,rows);sync();renderDrawer('cart')}
function removeCart(id){save(CART,cart().filter(x=>x.id!==id));sync();renderDrawer('cart')}
function favoriteButton(p){const b=button('','product-fav',()=>toggleFav(p.id));b.dataset.favoriteId=p.id;b.innerHTML=icon('heart');b.setAttribute('aria-label','Adicionar aos favoritos');return b}
function productLink(p,cls='',title=''){const a=link(title,productUrl(p.id),cls);a.dataset.productId=p.id;return a}
function buildCard(p){
 const c=el('article','product-card'),media=el('div','product-media');
 const a=productLink(p,'product-link');a.setAttribute('aria-label','Ver detalhes de '+p.name);const img=image(photo(p),p.name);
 const alternatives=[...new Set([...(p.images||[]).map(asset),asset(p.main_image_url)].filter(x=>x&&x!==photo(p)))];img.onerror=()=>{if(alternatives.length){img.src=alternatives.shift();return}img.hidden=true;if(!$('.missing-image',a))a.append(el('span','missing-image','Foto indisponível'))};if(!photo(p)){img.hidden=true;a.append(el('span','missing-image','Foto indisponível'))}
 a.append(img);media.append(a,favoriteButton(p));
 if(productOffer(p)){const offer=productOffer(p);const deadline=new Date(offer.endsAt).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit'});media.append(el('span','product-badge','Oferta até '+deadline));}
 const info=el('div','product-info'),name=el('h3');name.append(productLink(p,'',p.name));info.append(el('div','brand',p.brand||'Ana Essenci'),name);if(p.volume)info.append(el('p','volume',p.volume));if(p.family)info.append(el('p','card-family',p.family));info.append(priceBlock(p));
 const actions=el('div','product-actions'),details=productLink(p,'text-link','Ver detalhes'),add=button('','add-mini',()=>addCart(p));add.innerHTML=icon('bag');add.setAttribute('aria-label','Adicionar '+p.name+' à sacola de consulta');actions.append(details,add);info.append(actions);c.append(media,info);return c;
}
const params=new URLSearchParams(location.search);
let filter=params.get('categoria')||document.body.dataset.category||'all';
if(!labels[filter])filter='all';
let brand=params.get('marca')||document.body.dataset.brand||'all',kitGender=document.body.dataset.kitGender||'',line='all',family=params.get('perfil')||'all',sort='featured',query=params.get('busca')||'',limit=16;
const brandSelect=$('#brand-filter'),lineSelect=$('#line-filter'),familySelect=$('#family-filter');
const scents=['Florais','Cítricos','Amadeirados','Doces','Aromáticos','Frutais'];
const scentAsset={'Florais':'florais','Cítricos':'citricos','Amadeirados':'amadeirados','Doces':'doces','Aromáticos':'aromaticos','Frutais':'frutais'};
function baseProducts(){const full=catalog.length?catalog:P;const ids=filter==='kit'?kitIds:filter==='masculino'?featuredMale:filter==='feminino'?featuredFemale:[...P.map(p=>p.id),...featuredMale,...featuredFemale].filter((id,i,a)=>a.indexOf(id)===i);const chosen=ids.map(id=>full.find(p=>p.id===id)).filter(Boolean),seen=new Set(chosen.map(p=>p.id));return [...chosen,...full.filter(p=>!seen.has(p.id))].filter(p=>(filter==='all'||p.category===filter)&&(!kitGender||filter!=='kit'||p.kit_gender===kitGender||p.id.startsWith('kit-'+kitGender)))}
function matchesPerfume(p,q){
 const key=t=>norm(t).replace(/[^a-z0-9]/g,'');
 const fields=key([p.name,p.brand,p.line,p.family,p.category,p.volume,p.notes_highlights,p.notes_top,p.notes_heart,p.notes_base,...(p.scent_profiles||[])].join(' '));
 return norm(q).trim().split(/\s+/).every(part=>fields.includes(key(part)))
}
function products(){let rows=baseProducts().filter(p=>(brand==='all'||norm(p.brand)===norm(brand))&&(line==='all'||p.line===line)&&(family==='all'||p.scent_profiles?.includes(family))&&(!query||matchesPerfume(p,query)));if(sort==='name')rows.sort(byName);if(sort==='price')rows.sort((a,b)=>(price(a)??Infinity)-(price(b)??Infinity)||byName(a,b));return rows}
function options(select,values,first,selected){if(!select)return;select.replaceChildren(new Option(first,'all'),...values.map(v=>new Option(v,v)));select.value=values.includes(selected)?selected:'all'}
function refreshFilters(){if(!brandSelect)return;if(!ready&&!catalog.length)return;const full=baseProducts();const brands=[...new Set(full.map(p=>p.brand).filter(Boolean))].sort();options(brandSelect,brands,'Todas as marcas',brand);brand=brandSelect.value;const lines=[...new Set(baseProducts().filter(p=>brand==='all'||norm(p.brand)===norm(brand)).map(p=>p.line).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));options(lineSelect,lines,'Todas as linhas',line);line=lineSelect.value;if(familySelect){const available=scents.filter(f=>full.some(p=>p.scent_profiles?.includes(f)));options(familySelect,ready?available:scents,'Todos os perfis',family);family=familySelect.value;familySelect.disabled=filter==='kit';}$('#kit-field').hidden=filter!=='kit';$('#kit-filter').value=kitGender;$$('[data-filter]').forEach(b=>{const on=b.dataset.filter===filter;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});const active=$('#active-filters');active.replaceChildren(...[brand!=='all'?brand:'',line!=='all'?line:'',family!=='all'?family:'',kitGender?'Kits '+kitGender+'s':'',query?'Busca: '+query:''].filter(Boolean).map(t=>el('span','',t)));active.hidden=!active.children.length;}
function renderGallery(){const grid=$('#gallery-grid');if(!grid)return;refreshFilters();const list=products();
 const title=filter==='all'?'Catálogo de perfumes':labels[filter];
 $('#gallery-heading').textContent=[filter==='all'&&(brand!=='all'||family!=='all')?'':title,brand==='all'?'':brand,family==='all'?'':family].filter(Boolean).join(' · ');
 const priced=list.filter(p=>price(p)).length>=2;
 $('#sort-filter option[value="price"]').hidden=!priced;
 if(!priced&&sort==='price'){sort='featured';$('#sort-filter').selectedIndex=0;list.splice(0,list.length,...products())}
 $('#gallery-count').textContent=ready?list.length+' '+(list.length===1?'produto':'produtos'):'Carregando catálogo…';grid.replaceChildren(...list.slice(0,limit).map(buildCard));if(ready&&catalog===P){grid.prepend(external(link("Catálogo parcial. Consulte a loja pelo WhatsApp.",contactUrl("Olá! Gostaria de consultar o catálogo."),"empty")))}if(!list.length){const empty=el('div','empty',ready?('Nenhum produto encontrado. Tente outro filtro ou consulte a loja.'):'Carregando catálogo…');if(ready){empty.append(el('br'),external(link('Falar com a loja',contactUrl('Olá! Gostaria de ajuda para escolher um perfume em Nerópolis.'),'btn secondary')))}grid.append(empty)}$('#gallery-more').hidden=list.length<=limit;sync()}
function rerender(){limit=16;renderGallery()}
brandSelect?.addEventListener('change',e=>{brand=e.target.value;line='all';rerender()});
lineSelect?.addEventListener('change',e=>{line=e.target.value;rerender()});
familySelect?.addEventListener('change',e=>{family=e.target.value;rerender()});
$('#kit-filter')?.addEventListener('change',e=>{kitGender=e.target.value;line='all';rerender()});
$('#sort-filter')?.addEventListener('change',e=>{sort=e.target.value;rerender()});
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;kitGender='';line='all';family='all';brand='all';rerender()}));
$('#clear-filters')?.addEventListener('click',()=>{brand='all';line='all';family='all';kitGender='';query='';$('#catalog-search').value='';rerender()});
$('#gallery-more')?.addEventListener('click',()=>{limit+=16;renderGallery()});
const searchArea=$('.gallery-search');
$('.catalog-search-toggle')?.addEventListener('click',e=>{searchArea.hidden=!searchArea.hidden;e.currentTarget.setAttribute('aria-expanded',String(!searchArea.hidden));if(!searchArea.hidden)$('#catalog-search').focus()});
if(searchArea){searchArea.hidden=false;$('.catalog-search-toggle').hidden=true}if(query&&searchArea){searchArea.hidden=false;$('#catalog-search').value=query;$('.catalog-search-toggle')?.setAttribute('aria-expanded','true')}
$('#catalog-search')?.addEventListener('input',e=>{query=e.target.value;rerender()});
if(matchMedia('(max-width:899px)').matches&&$('#filter-panel'))$('#filter-panel').open=false;
function refreshOffers(){
 for(const [selector,ids] of [['#male-rail',featuredMale],['#female-rail',featuredFemale],['#gift-rail',kitIds],['#unisex-grid',catalog.filter(p=>p.category==='unissex').map(p=>p.id).slice(0,8)]]){
 const host=$(selector);if(!host)continue;
 const list=ids.map(lookup).filter(Boolean);host.replaceChildren(...list.map(buildCard));
 if(!list.length)host.append(external(link('Consultar opções pelo WhatsApp',contactUrl('Olá, quero ajuda para escolher um perfume.'),'empty')));
 }sync();initGiftCarousel()
}
let giftStarted=false;
function initGiftCarousel(){const rail=$('#gift-rail');if(!rail||giftStarted)return;giftStarted=true;const reduce=matchMedia('(prefers-reduced-motion: reduce)');let paused=false,last=0,auto=!reduce.matches;const toggle=$('#gift-pause');const setPause=()=>{if(toggle){toggle.textContent=auto?'Pausar':'Continuar';toggle.setAttribute('aria-pressed',String(!auto));}};toggle?.addEventListener('click',()=>{auto=!auto;setPause()});setPause();rail.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')paused=true});rail.addEventListener('pointerleave',()=>paused=false);rail.addEventListener('pointerdown',()=>last=Date.now());rail.addEventListener('touchstart',()=>last=Date.now(),{passive:true});rail.addEventListener('focusin',()=>paused=true);rail.addEventListener('focusout',()=>paused=false);setInterval(()=>{if(!auto||paused||document.hidden||Date.now()-last<5000)return;const r=rail.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const max=rail.scrollWidth-rail.clientWidth;if(max<4)return;const step=(rail.firstElementChild?.getBoundingClientRect().width||rail.clientWidth)+14;rail.scrollTo({left:rail.scrollLeft>=max-3?0:Math.min(max,rail.scrollLeft+step),behavior:reduce.matches?'auto':'smooth'})},3900)}
$$('[data-rail]').forEach(b=>b.addEventListener('click',()=>{const rail=document.getElementById(b.dataset.rail);if(!rail)return;const card=rail.querySelector('.product-card');rail.scrollBy({left:Number(b.dataset.direction)*(card?card.getBoundingClientRect().width+14:rail.clientWidth),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}));
$$('.nav-group').forEach(e=>e.addEventListener('toggle',()=>{if(e.open)$$('.nav-group').forEach(n=>{if(n!==e)n.open=false})}));
document.addEventListener('click',e=>{if(!e.target.closest('.nav-group'))$$('.nav-group[open]').forEach(n=>n.open=false)});
/* Product studio: isolated real photographs, theme, honest data, quantity and related fragrances. */
const studioDialog=$('#studio-dialog'),dialogHost=$('[data-studio]',studioDialog),detailHost=$('[data-product-page]');let studioId='',studioSeq=[],studioReturn=null;
function studioList(p){if(curated.has(p.id))return P.map(c=>lookup(c.id)).filter(Boolean);const same=catalog.filter(x=>x.id!==p.id&&x.brand===p.brand&&x.category===p.category).slice(0,9);return[p,...same,...P.map(x=>lookup(x.id)).filter(x=>x&&x.id!==p.id&&!same.some(y=>y.id===x.id))].slice(0,10)}
function quantityControl(onChange,init=1){let q=init;const qty=el('div','qty');qty.setAttribute('role','group');qty.setAttribute('aria-label','Quantidade');const v=el('span','',q);v.setAttribute('aria-live','polite');const minus=button('−','',()=>change(-1)),plus=button('+','',()=>change(1));minus.setAttribute('aria-label','Diminuir quantidade');plus.setAttribute('aria-label','Aumentar quantidade');function change(d){q=Math.max(1,Math.min(99,q+d));v.textContent=q;minus.disabled=q===1;plus.disabled=q===99;onChange(q)}minus.disabled=q===1;qty.append(minus,v,plus);return qty}
// Measure empty margins only. Show the original photo, keeping the entire product visible.
function fitPhoto(img){
 const frame=img.parentElement;
 if(!frame||!img.naturalWidth||!frame.clientWidth||img.hidden)return;
 const size=160,canvas=document.createElement('canvas');
 canvas.width=canvas.height=size;
 const ctx=canvas.getContext('2d');
 ctx.drawImage(img,0,0,size,size);
 let pixels;
 try{pixels=ctx.getImageData(0,0,size,size).data}catch{return}
 let l=size,t=size,r=0,b=0;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const k=(size*y+x)*4;
  if(pixels[k+3]<18||Math.min(pixels[k],pixels[k+1],pixels[k+2])>246)continue;
  l=Math.min(x,l);t=Math.min(y,t);r=Math.max(x,r);b=Math.max(y,b);
 }
 if(r<=l||b<=t)return;
 const W=frame.clientWidth,H=frame.clientHeight;
 const ratio=Math.min(W/img.naturalWidth,H/img.naturalHeight);
 const w=img.naturalWidth*ratio/size,h=img.naturalHeight*ratio/size;
 const scale=Math.min(2.8,.90*W/((r-l+2)*w),.91*H/((b-t+2)*h));
 img.style.transform='translate('+((size-l-r-1)*w*scale/2)+'px,'+((size-t-b-1)*h*scale/2)+'px) scale('+scale+')';
}
function renderStudio(host,id,dialog=false,scroll=false){
 const p=lookup(id);if(!p){host.replaceChildren(el('p','empty',ready?'Fragrância não encontrada.':'Carregando fragrância…'));if(ready)host.append(link('Voltar ao catálogo',url('catalogo.html'),'btn secondary'));return false}
 studioId=id;studioSeq=studioList(p);host.replaceChildren();
 const top=el('div','studio-top'),back=button('','studio-back',()=>dialog?studioDialog.close():location.assign(url('catalogo.html')));back.append(iconEl('left'),document.createTextNode('Voltar às fragrâncias'));top.append(back,el('span','studio-category',labels[p.category]||'Perfumaria'));if(dialog){const close=button('','icon-button',()=>studioDialog.close());close.innerHTML=icon('x');close.setAttribute('aria-label','Fechar detalhes');top.append(close)}
 const layout=el('div','studio-layout'),stage=el('div','studio-stage');
 const c=curated.get(id);
 const photos=[...new Set([photo(p),...(p.images||[]).map(asset)].filter(Boolean))];
 const frame=el('div','photo-frame'),im=image(photos[0]||'',p.name,'studio-bottle');
 im.loading='eager';frame.append(im);stage.append(frame);
 let index=0;
 function showPhoto(i){
  index=i;im.hidden=false;im.style.transform='none';$('.missing-image',stage)?.remove();
  im.style.opacity='0';im.src=photos[i];if(im.complete&&im.naturalWidth)im.onload();$$('button',strip).forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 }
 im.onload=()=>{fitPhoto(im);im.style.opacity='1'};
 im.onerror=()=>{strip.children[index]?.setAttribute('hidden','');const k=photos.findIndex((_,i)=>!strip.children[i].hidden);if(k>=0)showPhoto(k);else {im.hidden=true;frame.append(el('span','missing-image','Foto indisponível'))}};
  const sn=el('div','studio-nav');for(const dir of [-1,1]){const b=button('','',()=>{const index=studioSeq.findIndex(x=>x.id===studioId);selectStudio(host,studioSeq[(index+dir+studioSeq.length)%studioSeq.length].id,dialog)});b.innerHTML=icon(dir===-1?'left':'right');b.setAttribute('aria-label',dir===-1?'Fragrância anterior':'Próxima fragrância');sn.append(b)}stage.append(sn);
 const strip=el('div','photo-strip');
 photos.forEach((src,i)=>{const b=button('','',()=>showPhoto(i));b.setAttribute('aria-label','Foto '+(i+1));b.setAttribute('aria-pressed',String(i===0));const thumb=image(src);thumb.onerror=()=>b.hidden=true;b.append(thumb);strip.append(b)});
 if(photos.length>1)stage.append(strip);
 requestAnimationFrame(()=>fitPhoto(im));
  const info=el('div','studio-info');const name=el(dialog?'h2':'h1','',p.name);info.append(el('p','brand',p.brand||'Ana Essenci'),name);if(p.volume)info.append(el('p','volume',p.volume));info.append(priceBlock(p,'studio-price'));
 if(productOffer(p)){const deadline=new Date(productOffer(p).endsAt).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'});info.append(el('p','offer-deadline','Condição válida até '+deadline+', horário de Brasília, enquanto disponível.'))}if(p.description)info.append(el('p','studio-copy',p.description));else info.append(el('p','studio-copy','Consulte o valor e a disponibilidade pelo WhatsApp. Entregamos somente em Nerópolis, GO.'));
 const notes=el('div','studio-notes'),actual=[['Saída',p.notes_top],['Corpo',p.notes_heart],['Fundo',p.notes_base]].filter(x=>x[1]&&(!Array.isArray(x[1])||x[1].length));
 if(p.family){notes.append(el('h3','','Perfil olfativo'),el('p','olfactory-type',p.family));if(p.scent_profiles?.length){const tiles=el('div','scent-mini');p.scent_profiles.forEach(t=>{const a=link('',url('catalogo.html?perfil='+encodeURIComponent(t)));a.append(image(asset('assets/images/cenarios/olfativo-'+scentAsset[t]+'.webp'),'',''),el('span','',t));tiles.append(a)});notes.append(tiles)}}
 if(actual.length){notes.append(el('h3','','Notas da fragrância'));const row=el('div','notes-row');actual.forEach(([k,v])=>{const col=el('div');col.append(el('b','',k),el('p','',Array.isArray(v)?v.join(', '):v));row.append(col)});notes.append(row)}
 if(p.notes_highlights)notes.append(el('p','notes-highlight','Notas em destaque: '+p.notes_highlights));
 if(p.olfactory_source)notes.append(external(link('Informações da fabricante',p.olfactory_source,'olfactory-source')));
 else if(!p.family)notes.append(el('p','muted','Quer saber mais sobre a composição? Fale com a nossa equipe.'));
 let quantity=1;const actions=el('div','studio-actions');actions.append(quantityControl(q=>quantity=q),button('Adicionar à sacola','btn dark',()=>addCart(p,quantity)),favoriteButton(p));info.append(actions,el('p','muted','A sacola gera uma consulta. O pedido é confirmado pelo atendimento antes do pagamento.'),notes);
 const local=el('div','studio-local');local.append(iconEl('map'),document.createTextNode('Entrega exclusivamente em Nerópolis — GO'));info.append(local);
 const wa=external(link('Consultar este perfume pelo WhatsApp',contactUrl('Olá! Gostaria de consultar o preço e a disponibilidade de '+p.name+' ('+p.brand+') para entrega em Nerópolis.'),'studio-contact'));wa.prepend(image(asset('assets/images/icons/icon-whatsapp.svg')));info.append(wa);
 layout.append(stage,info);const related=el('div','studio-related');related.append(el('h3','','Explore outras fragrâncias'));const rail=el('div','studio-rail');
 studioSeq.forEach(q=>{const b=button('','',()=>selectStudio(host,q.id,dialog));b.setAttribute('aria-current',String(q.id===id));const ti=image(photo(q));ti.onerror=()=>ti.hidden=true;b.append(ti,el('span','',q.name));rail.append(b)});related.append(rail);host.append(top,layout,related);sync();
 if(scroll){if(dialog)studioDialog.scrollTo({top:0});else window.scrollTo({top:0,behavior:'auto'})}
 if(!dialog)document.title=p.name+' | Ana Essenci';return true;
}
function selectStudio(host,id,dialog){if(renderStudio(host,id,dialog,true)&&!dialog&&!window.AE_PREVIEW_MODE)history.replaceState(null,'',productUrl(id))}
let priorOverflow='';
function openStudio(id,opener){if(!renderStudio(dialogHost,id,true,true))return;studioReturn=opener;if(!studioDialog.open){priorOverflow=document.body.style.overflow;document.body.style.overflow='hidden';studioDialog.showModal()}$('.studio-back',dialogHost)?.focus()}
studioDialog?.addEventListener('close',()=>{document.body.style.overflow=priorOverflow;if(studioReturn?.isConnected)studioReturn.focus()});
/* Menu, search, favourites and quote cart. No order is sent until the customer opens WhatsApp. */
const drawer=$('#drawer'),drawerContent=$('#drawer-content');let drawerReturn=null,drawerOverflow='',cityConfirmed=false;
function openDrawer(view,trigger){drawerReturn=trigger;renderDrawer(view);if(!drawer.open){drawerOverflow=document.body.style.overflow;document.body.style.overflow='hidden';drawer.showModal()}if(view==='search')$('.drawer-search input',drawer)?.focus()}
function resultRow(p,removable=false,cartItem=null){const row=el('div','drawer-result'),a=productLink(p),im=image(photo(p),p.name);im.onerror=()=>im.hidden=true;const text=el('div');text.append(el('b','',p.name),el('span','',p.brand||''));if(cartItem)text.append(el('span','',price(p)?money(price(p)):'Valor sob consulta'));a.append(im,text);row.append(a);
 if(cartItem){const q=el('div','qty'),minus=button('−','',()=>updateCart(p.id,-1)),plus=button('+','',()=>updateCart(p.id,1));minus.setAttribute('aria-label','Diminuir quantidade');plus.setAttribute('aria-label','Aumentar quantidade');q.append(minus,el('span','',cartItem.quantity),plus);row.append(q,button('Remover','remove',()=>removeCart(p.id)))}
 else if(removable)row.append(button('Remover','remove',()=>toggleFav(p.id)));return row;
}
function renderDrawer(view){drawer.scrollTop=0;drawer.dataset.view=view;drawerContent.replaceChildren();$('#drawer-title').textContent={menu:'Menu',search:'O que você procura?',favorites:'Seus favoritos',cart:'Sua sacola'}[view]||'Ana Essenci';
 if(view==='menu'){const menu=el('nav','drawer-menu');const item=(t,u)=>link(t,url(u));const group=(title,items)=>{const d=el('details'),sm=el('summary','',title),body=el('div');sm.append(iconEl('chevron'));items.forEach(([t,u])=>body.append(link(t,url(u))));d.append(sm,body);return d};const brands=[['O Boticário','oboticario'],['Eudora','eudora'],['O.U.i','oui'],['Natura','natura'],['Avon','avon']];menu.append(item('Início','index.html'),item('Catálogo completo','catalogo.html'),group('Femininos',[['Todos os femininos','feminino.html'],...brands.map(([t])=>[t,'feminino.html?marca='+encodeURIComponent(t)])]),group('Masculinos',[['Todos os masculinos','masculino.html'],...brands.map(([t])=>[t,'masculino.html?marca='+encodeURIComponent(t)])]),item('Unissex','unissex.html'),group('Perfis olfativos',scents.map(t=>[t,'catalogo.html?perfil='+encodeURIComponent(t)])),group('Presentes',[['Todos os kits','kits.html'],['Kits femininos','kits-femininos.html'],['Kits masculinos','kits-masculinos.html']]),item('Avaliações','index.html#avaliacoes'),group('Marcas',[['Todas as marcas','index.html#marcas'],...brands.map(([t,k])=>[t,'marca-'+k+'.html'])]),group('Ajuda',[['Como comprar','pages/como-comprar.html'],['Entrega e pagamento','pages/politica-entrega.html'],['Trocas e devoluções','pages/politica-trocas.html'],['Contato','pages/contato.html']]));drawerContent.append(menu);return}
 if(view==='search'){const field=el('div','drawer-search');field.append(iconEl('search'));const input=el('input');input.type='search';input.placeholder='Perfume, marca ou aroma';input.setAttribute('aria-label','Pesquisar catálogo');field.append(input);const results=el('div');results.setAttribute('aria-live','polite');const search=()=>{const q=norm(input.value.trim());const found=q?(catalog.length?catalog:P).filter(p=>matchesPerfume(p,q)):P.map(p=>lookup(p.id));results.replaceChildren(el('p','drawer-note',q?(found.length?found.length+(found.length===1?' resultado':' resultados'):'Nenhum perfume encontrado. Tente outra marca ou aroma.'):'Fragrâncias da nossa seleção'));results.append(...found.slice(0,28).map(p=>resultRow(p)));if(found.length>28)results.append(link('Ver todos os resultados',url('catalogo.html?busca='+encodeURIComponent(input.value.trim())),'text-link'))};input.addEventListener('input',search);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&input.value.trim())location.assign(url('catalogo.html?busca='+encodeURIComponent(input.value.trim())))});
 const hints=el('div','hints');for(const name of ['O.U.i','Malbec','Unissex','Doces'])hints.append(button(name,'',()=>{input.value=name;search();input.focus()}));
 field.append(button('Limpar','clear-query',()=>{input.value='';search();input.focus()}));drawerContent.append(field,hints,results);search();return}
 if(view==='favorites'){const found=favs().map(lookup).filter(Boolean);if(!found.length)drawerContent.append(el('p','drawer-note','Salve os perfumes que você gostou tocando no coração.'),link('Explorar perfumes',url('catalogo.html'),'btn secondary'));else drawerContent.append(...found.map(p=>resultRow(p,true)));return}
 if(view==='cart'){const rows=cart();if(!rows.length){drawerContent.append(el('p','drawer-note','Sua sacola está vazia. Escolha seus perfumes para receber uma consulta de valores e disponibilidade.'),link('Escolher perfumes',url('catalogo.html'),'btn secondary'));return}
 drawerContent.append(el('p','drawer-note','Sua seleção será enviada ao atendimento para confirmação. Nenhuma cobrança acontece por aqui.'));
 rows.forEach(x=>drawerContent.append(resultRow(lookup(x.id)||x,false,x)));
 const area=el('div','cart-submit'),known=rows.map(x=>{const p=lookup(x.id);return p?price(p):null});const total=el('div','cart-total');total.append(el('span','','Valores'),el('span','',known.every(Boolean)?money(known.reduce((sum,v,i)=>sum+v*rows[i].quantity,0)):'A confirmar'));area.append(total);
 const label=el('label','city-check'),check=el('input');check.type='checkbox';check.checked=cityConfirmed;label.append(check,el('span','','Confirmo que a entrega será em Nerópolis, Goiás.'));area.append(label);
 const send=button('Consultar pedido pelo WhatsApp','btn dark',()=>{if(!cityConfirmed)return;const lines=cart().map(r=>{const p=lookup(r.id)||r;return '• '+r.quantity+' × '+p.name+(p.volume?' · '+p.volume:'')+' ('+p.brand+')'});const msg='Olá, Ana Essenci! Gostaria de consultar preço e disponibilidade dos seguintes produtos para entrega em Nerópolis, GO:\n\n'+lines.join('\n')+'\n\nPodem me informar o valor total e combinar o prazo da entrega?';window.open(contactUrl(msg),'_blank','noopener,noreferrer')});send.disabled=!cityConfirmed;check.addEventListener('change',()=>{cityConfirmed=check.checked;send.disabled=!cityConfirmed});area.append(send,el('p','muted','Seu pedido só será confirmado pelo WhatsApp. Pagamento por Pix, cartão ou dinheiro, após confirmação.'));drawerContent.append(area);}
}
$$('[data-drawer]').forEach(b=>b.addEventListener('click',()=>openDrawer(b.dataset.drawer,b)));
$('[data-close-drawer]')?.addEventListener('click',()=>drawer.close());
drawer?.addEventListener('click',e=>{if(e.target===drawer){const rect=drawer.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right)drawer.close()}});
drawer?.addEventListener('close',()=>{document.body.style.overflow=drawerOverflow;if(drawerReturn?.isConnected)drawerReturn.focus()});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-product-id]');if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const id=a.dataset.productId;if(!lookup(id))return;e.preventDefault();if(drawer.open){const trigger=drawerReturn;drawer.close();setTimeout(()=>openStudio(id,trigger),0)}else openStudio(id,a)});
document.addEventListener('dragstart',e=>{if(e.target instanceof HTMLImageElement)e.preventDefault()});document.addEventListener('contextmenu',e=>{if(e.target instanceof HTMLImageElement)e.preventDefault()});
window.addEventListener('storage',sync);
async function boot(){
 renderGallery();sync();
 if(!catalog.length){try{const r=await fetch(root+'assets/data/catalog.local.json?v=2027.14');if(!r.ok)throw Error('catalog');const raw=JSON.parse((await r.text()).replace(/^\uFEFF/,''));catalog=Array.isArray(raw)?raw:[]}catch{catalog=P;console.warn('Catálogo local indisponível; seleção inicial mantida.')}} 
 if(!window.AE_PREVIEW_CONFIG)try{const response=await fetch(root+'assets/data/offers-local.json');if(response.ok)config=await response.json()}catch{}
 ready=true;renderGallery();refreshOffers();sync();if(detailHost)renderStudio(detailHost,new URLSearchParams(location.search).get('id'),false);if(drawer.open&&drawer.dataset.view!=='search')renderDrawer(drawer.dataset.view);else if(drawer.open)$('.drawer-search input',drawer)?.dispatchEvent(new Event('input'));window.dispatchEvent(new Event('ae:catalog'));
}
boot();

document.addEventListener('keydown',event=>{
 if(event.key==='Escape')for(const menu of $$('.nav-group[open]')){menu.open=false;$('summary',menu).focus()}
});

const profiles=[
 ['cedro','Cedro, sândalo e outras madeiras deixam um rastro quente, entre o seco e o cremoso.'],
 ['olfativo-doces','Baunilha, pralinê e acordes de confeitaria trazem a sensação de uma sobremesa na pele.'],
 ['olfativo-florais','Do frescor das pétalas de rosa à presença das flores brancas, descubra diferentes buquês.'],
 ['olfativo-citricos','Limão e bergamota trazem o frescor vibrante da casca de uma fruta recém-aberta.'],
 ['olfativo-frutais','Pera, cereja e outras frutas em perfumes que vão do suculento ao aveludado.'],
 ['olfativo-aromaticos','Lavanda, hortelã e ervas evocam o frescor de folhas entre os dedos.']
];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const notes=$$('[data-aroma]');
notes.forEach(b=>b.addEventListener('click',()=>{
 const i=Number(b.dataset.aroma),[img,description]=profiles[i];
 notes.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 const still=$('#still'),cta=$('#aroma-link');
 still.src=asset('assets/images/cenarios/'+img+'.webp');
 $('#aroma-text').textContent=description;
 $('#plate-count').textContent='0'+(i+1)+' / 06';
 cta.href=url('catalogo.html?perfil='+encodeURIComponent(b.textContent));
 cta.textContent='Ver '+b.textContent.toLowerCase();
 if(!reduced.matches)still.animate?.([{opacity:.55,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:520,easing:'ease-out'});
}));
if('IntersectionObserver' in window&&!reduced.matches){
 const entries=new IntersectionObserver(changes=>{
  for(const {target,isIntersecting} of changes){
   if(!isIntersecting)continue;
   entries.unobserve(target);
   if(!reduced.matches)target.animate?.([{opacity:.32,transform:'translateY(10px)'},{opacity:1,transform:'none'}],
    {duration:780,delay:Number(target.dataset.stagger||0),easing:'cubic-bezier(.16,.72,.3,1)',fill:'backwards'});
  }
 },{rootMargin:'0px 0px 30px'});
 $$('main .col-title,.journal,.home-section-heading,.brand-grid,.voices,.service-panel,.faq,.steps article').forEach(e=>entries.observe(e));
 function revealProducts(){
  $$('.featured-grid,.gift-rail').forEach(grid=>Array.from(grid.children).forEach((card,i)=>{
    card.dataset.stagger=(i%(innerWidth<650?2:3))*65;entries.observe(card)
  }))
 }
 revealProducts();window.addEventListener('ae:catalog',revealProducts,{once:true});
}

window.addEventListener('resize',()=>$$('.photo-frame img').forEach(fitPhoto));
const showcase=$('.editions');
if(showcase){
 const slides=$$('.edition'),nav=$('.edition-nav'),toggle=$('.toggle',nav);
 let active=0,playing=!reduced.matches,clock,startX,startY,visible=true;
 function schedule(){
  clearTimeout(clock);
  const run=playing&&visible&&!document.hidden&&!$('dialog[open]');
  toggle.textContent=playing?'Ⅱ':'▷';
  toggle.setAttribute('aria-label',playing?'Pausar banners':'Reproduzir banners');
  const bar=$('.timeline i');bar.getAnimations().forEach(a=>a.cancel());
  if(run){
   if(!reduced.matches)bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:7600,fill:'forwards'});
   clock=setTimeout(()=>change(1,false),7600);
  }
 }
 function change(step,manual=true){
  if(manual)playing=false;
  active=(active+step+slides.length)%slides.length;
  slides.forEach((s,i)=>{s.inert=i!==active;s.setAttribute('aria-hidden',String(s.inert));s.classList.toggle('is-active',!s.inert)});
  $('#slide-num').textContent='0'+(active+1);schedule();
 }
 $('button[data-icon=left]',nav).onclick=()=>change(-1);
 $('button[data-icon=right]',nav).onclick=()=>change(1);
 toggle.onclick=()=>{playing=!playing;schedule()};
 showcase.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){change(e.key==='ArrowRight'?1:-1);$('.is-active .story a').focus({preventScroll:true})}};
 showcase.addEventListener('focusin',e=>{if(e.target.closest('.story')){playing=false;schedule()}});
 showcase.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
 showcase.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)change(dx<0?1:-1)},{passive:true});
 document.addEventListener('visibilitychange',schedule);
 const modalWatcher=new MutationObserver(schedule);$$('dialog').forEach(d=>modalWatcher.observe(d,{attributes:true,attributeFilter:['open']}));
 if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(showcase);
 reduced.onchange=()=>{playing=!reduced.matches;schedule()};schedule();
}
