/* Ana Essenci 2027 — catálogo para orçamento local; não é checkout nem confirma estoque. */
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const root=document.body.dataset.root||'',page=document.body.dataset.page||'home';
const ASSETS='assets/ae-vitrine/';
const ICONS={
 filter:'<path d="M3 5h18M6 12h12M9 19h6"/>',card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M5 15h4"/>',cash:'<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="2.5"/><path d="M5 9h1M18 15h1"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',heart:'<path d="M20.3 8.6c0 4.4-8.3 9.4-8.3 9.4S3.7 13 3.7 8.6C3.7 3.7 9 2.8 12 7c3-4.2 8.3-3.3 8.3 1.6Z"/>',bag:'<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',chevron:'<path d="m6 9 6 6 6-6"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',truck:'<path d="M3 5h11v12H3zM14 9h4l3 4v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',map:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',plus:'<path d="M12 5v14M5 12h14"/>'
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
const P=[
{file:'malbec',id:'masculino-oboticario-malbec-malbec-tradicional',name:'Malbec Tradicional',brand:'O Boticário',category:'masculino'},
{file:'floratta',id:'feminino-oboticario-floratta-floratta-red',name:'Floratta Red',brand:'O Boticário',category:'feminino'},
{file:'essencial',id:'masculino-natura-essencial-essencial-tradicional',name:'Essencial Tradicional',brand:'Natura',category:'masculino'},
{file:'victorie',id:'feminino-eudora-la-victorie-la-victorie-intense',name:'La Victorie Intense',brand:'Eudora',category:'feminino'},
{file:'iconique',id:'masculino-oui-iconique-001',name:'Iconique 001',brand:'O.U.i',category:'masculino'},
{file:'scapin',id:'feminino-oui-scapin-245-eau-de-parfum-75ml',name:'Scapin 245',brand:'O.U.i',category:'feminino'},
{file:'club6',id:'masculino-eudora-club-6-club-6-voyage',name:'Club 6 Voyage',brand:'Eudora',category:'masculino'},
{file:'luna',id:'feminino-natura-luna-luna-absoluta',name:'Luna Absoluta',brand:'Natura',category:'feminino'},
{file:'black',id:'masculino-avon-black-essential-black-essential-dark',name:'Black Essential Dark',brand:'Avon',category:'masculino'},
{file:'far-away',id:'feminino-avon-far-away-far-away-beyond',name:'Far Away Beyond',brand:'Avon',category:'feminino'}
];const curated=new Map(P.map(x=>[x.id,x])),kitIds=['kit-masculino-kit-malbec-3-itens','kit-feminino-kit-lily-acetinados-3-itens','kit-feminino-kit-coffee-woman-seduction-2-itens'];
let catalog=Array.isArray(window.AE_PREVIEW_CATALOG)?window.AE_PREVIEW_CATALOG:[];
let config=window.AE_PREVIEW_CONFIG||{offerProducts:[]},ready=false;
const lookup=id=>catalog.find(p=>p.id===id)||curated.get(id);
function cutout(p){return curated.has(p.id)?asset(ASSETS+curated.get(p.id).file+'.webp'):null}
function photo(p){return cutout(p)||asset(p.images?.[0]||p.main_image_url||'')}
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
function toggleFav(id){const old=favs(),on=old.includes(id);save(FAV,on?old.filter(x=>x!==id):[...old,id]);sync();toast(on?'Removido dos favoritos.':'Salvo nos favoritos.');if(drawer.open&&drawer.dataset.view==='favorites')renderDrawer('favorites')}
function addCart(p,quantity=1){const rows=cart(),i=rows.findIndex(x=>x.id===p.id),q=Math.min(99,Math.max(1,Math.floor(Number(quantity)||1)));if(i>=0)rows[i].quantity=Math.min(99,rows[i].quantity+q);else rows.push({id:p.id,name:p.name,brand:p.brand,price:price(p),image:p.images?.[0]||'',quantity:q});save(CART,rows);sync();toast('Adicionado à sua sacola de consulta.');if(drawer.open&&drawer.dataset.view==='cart')renderDrawer('cart')}
function updateCart(id,delta){const rows=cart().map(x=>x.id===id?{...x,quantity:Math.min(99,x.quantity+delta)}:x).filter(x=>x.quantity>0);save(CART,rows);sync();renderDrawer('cart')}
function removeCart(id){save(CART,cart().filter(x=>x.id!==id));sync();renderDrawer('cart')}
function favoriteButton(p){const b=button('','product-fav',()=>toggleFav(p.id));b.dataset.favoriteId=p.id;b.innerHTML=icon('heart');b.setAttribute('aria-label','Adicionar aos favoritos');return b}
function productLink(p,cls='',title=''){const a=link(title,productUrl(p.id),cls);a.dataset.productId=p.id;return a}
function buildCard(p){
 const c=el('article','product-card'),media=el('div','product-media');
 const a=productLink(p,'product-link');a.setAttribute('aria-label','Ver detalhes de '+p.name);const img=image(photo(p),p.name);
 const original=asset(p.images?.[0]||p.main_image_url||'');let fallback=false;img.onerror=()=>{if(!fallback&&original&&original!==photo(p)){fallback=true;img.src=original;return}img.hidden=true;if(!$('.missing-image',a))a.append(el('span','missing-image','Foto indisponível'))};if(!photo(p)){img.hidden=true;a.append(el('span','missing-image','Foto indisponível'))}
 a.append(img);media.append(a,favoriteButton(p));
 if(productOffer(p)){const offer=productOffer(p);const deadline=new Date(offer.endsAt).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit'});media.append(el('span','product-badge','Oferta até '+deadline));}
 const info=el('div','product-info'),name=el('h3');name.append(productLink(p,'',p.name));info.append(el('div','brand',p.brand||'Ana Essenci'),name);if(p.volume)info.append(el('p','volume',p.volume));info.append(priceBlock(p));
 const actions=el('div','product-actions'),details=productLink(p,'text-link','Ver detalhes'),add=button('','add-mini',()=>addCart(p));add.innerHTML=icon('bag');add.setAttribute('aria-label','Adicionar '+p.name+' à sacola de consulta');actions.append(details,add);info.append(actions);c.append(media,info);return c;
}
const params=new URLSearchParams(location.search);
let filter=params.get('categoria')||document.body.dataset.category||'all';
if(!labels[filter])filter='all';
let brand=params.get('marca')||document.body.dataset.brand||'all',kitGender=document.body.dataset.kitGender||'',line='all',sort='featured',query='',limit=16;
const brandSelect=$('#brand-filter'),lineSelect=$('#line-filter');
function baseProducts(){const full=catalog.length?catalog:P;const ids=filter==='kit'?kitIds:P.map(p=>p.id);const chosen=ids.map(id=>full.find(p=>p.id===id)).filter(Boolean),seen=new Set(chosen.map(p=>p.id));return [...chosen,...full.filter(p=>!seen.has(p.id))].filter(p=>(filter==='all'||p.category===filter)&&(!kitGender||filter!=='kit'||p.kit_gender===kitGender||p.id.startsWith('kit-'+kitGender)))}
function products(){let rows=baseProducts().filter(p=>(brand==='all'||norm(p.brand)===norm(brand))&&(line==='all'||p.line===line)&&(!query||norm([p.name,p.brand,p.line].join(' ')).includes(norm(query.trim()))));if(sort==='name')rows.sort(byName);if(sort==='price')rows.sort((a,b)=>(price(a)??Infinity)-(price(b)??Infinity)||byName(a,b));return rows}
function options(select,values,first,selected){if(!select)return;select.replaceChildren(new Option(first,'all'),...values.map(v=>new Option(v,v)));select.value=values.includes(selected)?selected:'all'}
function refreshFilters(){if(!brandSelect)return;const full=catalog.length?catalog:P;const brands=[...new Set(full.map(p=>p.brand).filter(Boolean))].sort();options(brandSelect,brands,'Todas as marcas',brand);brand=brandSelect.value;const lines=[...new Set(baseProducts().filter(p=>brand==='all'||norm(p.brand)===norm(brand)).map(p=>p.line).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));options(lineSelect,lines,'Todas as linhas',line);line=lineSelect.value;$('#kit-field').hidden=filter!=='kit';$('#kit-filter').value=kitGender;$$('[data-filter]').forEach(b=>{const on=b.dataset.filter===filter;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});const active=$('#active-filters');active.replaceChildren(...[brand!=='all'?brand:'',line!=='all'?line:'',kitGender?'Kits '+kitGender+'s':'',query?'Busca: '+query:''].filter(Boolean).map(t=>el('span','',t)));active.hidden=!active.children.length;}
function renderGallery(){const grid=$('#gallery-grid');if(!grid)return;refreshFilters();const list=products();$('#gallery-heading').textContent=brand!=='all'?brand:filter==='all'?'Catálogo de perfumes':labels[filter];$('#gallery-count').textContent=ready?list.length+' '+(list.length===1?'produto':'produtos'):'Carregando catálogo…';grid.replaceChildren(...list.slice(0,limit).map(buildCard));if(!list.length){const empty=el('div','empty',ready?(filter==='unissex'?'Ainda não há perfumes unissex cadastrados. Consulte opções pelo WhatsApp.':'Nenhum produto encontrado. Tente outro filtro ou consulte a loja.'):'Carregando catálogo…');if(ready){empty.append(el('br'),external(link('Falar com a loja',contactUrl('Olá! Gostaria de ajuda para escolher um perfume em Nerópolis.'),'btn secondary')))}grid.append(empty)}$('#gallery-more').hidden=list.length<=limit;sync()}
function rerender(){limit=16;renderGallery()}
brandSelect?.addEventListener('change',e=>{brand=e.target.value;line='all';rerender()});
lineSelect?.addEventListener('change',e=>{line=e.target.value;rerender()});
$('#kit-filter')?.addEventListener('change',e=>{kitGender=e.target.value;line='all';rerender()});
$('#sort-filter')?.addEventListener('change',e=>{sort=e.target.value;rerender()});
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;kitGender='';line='all';rerender()}));
$('#clear-filters')?.addEventListener('click',()=>{brand='all';line='all';kitGender='';query='';$('#catalog-search').value='';rerender()});
$('#gallery-more')?.addEventListener('click',()=>{limit+=16;renderGallery()});
const searchArea=$('.gallery-search');
$('#catalog-search')?.addEventListener('input',e=>{query=e.target.value;rerender()});
if(matchMedia('(max-width:899px)').matches&&$('#filter-panel'))$('#filter-panel').open=false;
let featureGender='masculino';
function refreshOffers(){const host=$('#featured-grid');if(!host)return;const list=P.filter(p=>p.category===featureGender).map(p=>lookup(p.id)).filter(Boolean);host.replaceChildren(...list.map(buildCard));$$('[data-feature]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.feature===featureGender)));sync()}
$$('[data-feature]').forEach(b=>b.addEventListener('click',()=>{featureGender=b.dataset.feature;refreshOffers()}));
$$('.nav-group').forEach(e=>e.addEventListener('toggle',()=>{if(e.open)$$('.nav-group').forEach(n=>{if(n!==e)n.open=false})}));
document.addEventListener('click',e=>{if(!e.target.closest('.nav-group'))$$('.nav-group[open]').forEach(n=>n.open=false)});
/* Product studio: isolated real photographs, theme, honest data, quantity and related fragrances. */
const studioDialog=$('#studio-dialog'),dialogHost=$('[data-studio]',studioDialog),detailHost=$('[data-product-page]');let studioId='',studioSeq=[],studioReturn=null;
function studioList(p){if(curated.has(p.id))return P.map(c=>lookup(c.id)).filter(Boolean);const same=catalog.filter(x=>x.id!==p.id&&x.brand===p.brand&&x.category===p.category).slice(0,9);return[p,...same,...P.map(x=>lookup(x.id)).filter(x=>x&&x.id!==p.id&&!same.some(y=>y.id===x.id))].slice(0,10)}
function quantityControl(onChange,init=1){let q=init;const qty=el('div','qty');qty.setAttribute('role','group');qty.setAttribute('aria-label','Quantidade');const v=el('span','',q);v.setAttribute('aria-live','polite');const minus=button('−','',()=>change(-1)),plus=button('+','',()=>change(1));minus.setAttribute('aria-label','Diminuir quantidade');plus.setAttribute('aria-label','Aumentar quantidade');function change(d){q=Math.max(1,Math.min(99,q+d));v.textContent=q;minus.disabled=q===1;plus.disabled=q===99;onChange(q)}minus.disabled=q===1;qty.append(minus,v,plus);return qty}
function renderStudio(host,id,dialog=false,scroll=false){
 const p=lookup(id);if(!p){host.replaceChildren(el('p','empty',ready?'Fragrância não encontrada.':'Carregando fragrância…'));if(ready)host.append(link('Voltar ao catálogo',url('catalogo.html'),'btn secondary'));return false}
 studioId=id;studioSeq=studioList(p);host.replaceChildren();
 const top=el('div','studio-top'),back=button('','studio-back',()=>dialog?studioDialog.close():location.assign(url('catalogo.html')));back.append(iconEl('left'),document.createTextNode('Voltar às fragrâncias'));top.append(back,el('span','studio-category',labels[p.category]||'Perfumaria'));if(dialog){const close=button('','icon-button',()=>studioDialog.close());close.innerHTML=icon('x');close.setAttribute('aria-label','Fechar detalhes');top.append(close)}
 const layout=el('div','studio-layout'),stage=el('div','studio-stage');
 const c=curated.get(id);
 const photos=[...new Set([photo(p),...(p.images||[]).map(asset)].filter(Boolean))];const im=image(photos[0]||'',p.name,'studio-bottle'+(c?'':' original'));im.loading='eager';im.onerror=()=>{im.hidden=true;if(!$('.missing-image',stage))stage.append(el('span','missing-image','Foto indisponível nesta visualização'))};stage.append(im);
 const sn=el('div','studio-nav');for(const dir of [-1,1]){const b=button('','',()=>{const index=studioSeq.findIndex(x=>x.id===studioId);selectStudio(host,studioSeq[(index+dir+studioSeq.length)%studioSeq.length].id,dialog)});b.innerHTML=icon(dir===-1?'left':'right');b.setAttribute('aria-label',dir===-1?'Fragrância anterior':'Próxima fragrância');sn.append(b)}stage.append(sn);
 const strip=el('div','photo-strip');photos.forEach((src,i)=>{const b=button('','',()=>{im.hidden=false;$('.missing-image',stage)?.remove();im.src=src;im.classList.toggle('original',i!==0||!c);$$('button',strip).forEach(k=>k.setAttribute('aria-pressed',String(k===b)))});b.setAttribute('aria-label','Foto '+(i+1));b.setAttribute('aria-pressed',String(i===0));const t=image(src);t.onerror=()=>b.hidden=true;b.append(t);strip.append(b)});if(photos.length>1)stage.append(strip);
 const info=el('div','studio-info');const name=el(dialog?'h2':'h1','',p.name);info.append(el('p','brand',p.brand||'Ana Essenci'),name);if(p.volume)info.append(el('p','volume',p.volume));info.append(priceBlock(p,'studio-price'));
 if(productOffer(p)){const deadline=new Date(productOffer(p).endsAt).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'});info.append(el('p','offer-deadline','Condição válida até '+deadline+', horário de Brasília, enquanto disponível.'))}if(p.description)info.append(el('p','studio-copy',p.description));else info.append(el('p','studio-copy','Escolha esta fragrância para você ou para presentear. Converse com a Ana Essenci para conhecer os detalhes, consultar o valor e confirmar a disponibilidade.'));
 const notes=el('div','studio-notes'),actual=[['Saída',p.notes_top],['Corpo',p.notes_heart],['Fundo',p.notes_base]].filter(x=>x[1]&&(!Array.isArray(x[1])||x[1].length));if(actual.length){notes.append(el('h3','','Notas olfativas'));const row=el('div','notes-row');actual.forEach(([k,v])=>{const col=el('div');col.append(el('b','',k),el('p','',Array.isArray(v)?v.join(', '):v));row.append(col)});notes.append(row)}else if(p.family){notes.append(el('h3','','Família olfativa'),el('p','',p.family))}else notes.append(el('p','muted','Consulte as notas olfativas e o volume no atendimento.'));
 info.append(notes);let quantity=1;const actions=el('div','studio-actions');actions.append(quantityControl(q=>quantity=q),button('Adicionar à sacola','btn dark',()=>addCart(p,quantity)),favoriteButton(p));info.append(actions,el('p','muted','A sacola gera uma consulta. O pedido é confirmado pelo atendimento antes do pagamento.'));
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
function renderDrawer(view){drawer.dataset.view=view;drawerContent.replaceChildren();$('#drawer-title').textContent={menu:'Explore',search:'Buscar perfumes',favorites:'Seus favoritos',cart:'Sua sacola'}[view]||'Ana Essenci';
 if(view==='menu'){const menu=el('nav','drawer-menu');const item=(t,u)=>{const a=link(t,url(u));a.append(iconEl('arrow'));return a};const group=(title,items)=>{const d=el('details'),sm=el('summary','',title),body=el('div');sm.append(iconEl('chevron'));items.forEach(([t,u])=>body.append(link(t,url(u))));d.append(sm,body);return d};const brands=[['O Boticário','oboticario'],['Eudora','eudora'],['O.U.i','oui'],['Natura','natura'],['Avon','avon']];menu.append(item('Catálogo completo','catalogo.html'),group('Femininos',[['Todos os femininos','feminino.html'],...brands.map(([t])=>[t,'feminino.html?marca='+encodeURIComponent(t)])]),group('Masculinos',[['Todos os masculinos','masculino.html'],...brands.map(([t])=>[t,'masculino.html?marca='+encodeURIComponent(t)])]),item('Unissex','unissex.html'),group('Presentes',[['Todos os kits','kits.html'],['Kits femininos','kits-femininos.html'],['Kits masculinos','kits-masculinos.html']]),item('Mais vendidos','index.html#mais-vendidos'),group('Marcas',[['Todas as marcas','index.html#marcas'],...brands.map(([t,k])=>[t,'marca-'+k+'.html'])]),group('Ajuda',[['Como comprar','pages/como-comprar.html'],['Entrega e pagamento','pages/politica-entrega.html'],['Trocas e devoluções','pages/politica-trocas.html'],['Contato','pages/contato.html']]));drawerContent.append(menu);return}
 if(view==='search'){const field=el('div','drawer-search');field.append(iconEl('search'));const input=el('input');input.type='search';input.placeholder='Nome, marca ou linha';input.setAttribute('aria-label','Pesquisar catálogo');field.append(input);const results=el('div');results.setAttribute('aria-live','polite');const search=()=>{const q=norm(input.value.trim());const found=q?(catalog.length?catalog:P).filter(p=>norm([p.name,p.brand,p.line].join(' ')).includes(q)):P.map(p=>lookup(p.id));results.replaceChildren(el('p','drawer-note',q?found.length+' resultado(s)':'Fragrâncias da nossa seleção'));results.append(...found.slice(0,28).map(p=>resultRow(p)));if(found.length>28)results.append(link('Ver catálogo completo',url('catalogo.html'),'text-link'))};input.addEventListener('input',search);drawerContent.append(field,results);search();return}
 if(view==='favorites'){const found=favs().map(lookup).filter(Boolean);if(!found.length)drawerContent.append(el('p','drawer-note','Salve os perfumes que você gostou tocando no coração.'),link('Explorar perfumes',url('catalogo.html'),'btn secondary'));else drawerContent.append(...found.map(p=>resultRow(p,true)));return}
 if(view==='cart'){const rows=cart();if(!rows.length){drawerContent.append(el('p','drawer-note','Sua sacola está vazia. Escolha seus perfumes para receber uma consulta de valores e disponibilidade.'),link('Escolher perfumes',url('catalogo.html'),'btn secondary'));return}
 drawerContent.append(el('p','drawer-note','Sua seleção será enviada ao atendimento para confirmação. Nenhuma cobrança acontece por aqui.'));
 rows.forEach(x=>drawerContent.append(resultRow(lookup(x.id)||x,false,x)));
 const area=el('div','cart-submit'),known=rows.map(x=>{const p=lookup(x.id);return p?price(p):null});const total=el('div','cart-total');total.append(el('span','','Valores'),el('span','',known.every(Boolean)?money(known.reduce((sum,v,i)=>sum+v*rows[i].quantity,0)):'A confirmar'));area.append(total);
 const label=el('label','city-check'),check=el('input');check.type='checkbox';check.checked=cityConfirmed;label.append(check,el('span','','Confirmo que a entrega será em Nerópolis, Goiás.'));area.append(label);
 const send=button('Consultar pedido pelo WhatsApp','btn dark',()=>{if(!cityConfirmed)return;const lines=cart().map(r=>{const p=lookup(r.id)||r;return '• '+r.quantity+' × '+p.name+' ('+p.brand+')'});const msg='Olá, Ana Essenci! Gostaria de consultar preço e disponibilidade dos seguintes produtos para entrega em Nerópolis, GO:\n\n'+lines.join('\n')+'\n\nPodem me informar o valor total e combinar o prazo da entrega?';window.open(contactUrl(msg),'_blank','noopener,noreferrer')});send.disabled=!cityConfirmed;check.addEventListener('change',()=>{cityConfirmed=check.checked;send.disabled=!cityConfirmed});area.append(send,el('p','muted','Seu pedido só será confirmado pelo WhatsApp. Pagamento por Pix, cartão ou dinheiro, após confirmação.'));drawerContent.append(area);}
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
 if(!catalog.length){try{const r=await fetch(root+'assets/data/catalog.local.json');if(!r.ok)throw Error('catalog');const raw=JSON.parse((await r.text()).replace(/^\uFEFF/,''));catalog=Array.isArray(raw)?raw:[]}catch{catalog=P;console.warn('Catálogo local indisponível; seleção inicial mantida.')}} 
 if(!window.AE_PREVIEW_CONFIG)try{const response=await fetch(root+'assets/data/offers-local.json');if(response.ok)config=await response.json()}catch{}
 ready=true;renderGallery();refreshOffers();sync();if(detailHost)renderStudio(detailHost,new URLSearchParams(location.search).get('id'),false);if(drawer.open)renderDrawer(drawer.dataset.view);
}
boot();
/* Vitrine cinematográfica, sem vídeo de abertura e sem dependências externas.
   A luz é uma faixa tridimensional projetada em duas superfícies Canvas;
   os frascos são as dez fotografias oficiais já existentes no catálogo. */
function initVitrine(){
 const stage=$('#ae-stage'), host=$('#ae-bottles');if(!stage||!host)return;
 const section=stage.closest('.ae-showcase'), pagination=$('#ae-pagination'),detail=$('#ae-detail');
 const front=$('.ae-light-front',stage),back=$('.ae-light-back',stage);
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 const canvases=[back,front],contexts=canvases.map(c=>c.getContext('2d'));
 let selected=0,opening=false,raf=0,w=0,h=0,visible=true,started=0,pointer=null,lastSwipe=0,introPending=true;
 const items=P.map((p,i)=>{
  const b=button('','ae-bottle',()=>{if(performance.now()-lastSwipe<350)return;if(i===selected){finish();openStudio(p.id,b)}else select(i)});
  const im=image(cutout(p),p.name);im.loading='eager';im.decoding='async';if(i===0)im.fetchPriority='high';
  b.append(im);b.setAttribute('aria-label','Selecionar '+p.name);
  const dot=button('','',()=>select(i));dot.setAttribute('aria-label',p.name);pagination.append(dot);
  return {b,dot,p,im};
 });
 host.replaceChildren(...items.map(x=>x.b));
 function dimensions(){
  const rect=stage.getBoundingClientRect();w=rect.width;h=rect.height;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvases.forEach((c,i)=>{if(!contexts[i])return;c.width=Math.max(1,Math.round(w*dpr));c.height=Math.max(1,Math.round(h*dpr));contexts[i].setTransform(dpr,0,0,dpr,0,0)});
  layout();
 }
 function relative(i){let d=(i-selected+P.length)%P.length;if(d>P.length/2)d-=P.length;return d}
 function layout(){
  const narrow=w<630,mid=w<1020,max=narrow?1:mid?2:3;
  items.forEach(({b,dot,p},i)=>{
   const d=relative(i),k=Math.abs(d),dir=Math.sign(d),out=k>max;
   const distance=narrow?Math.min(w*.315,155):mid?[0,w*.225,w*.40][Math.min(k,2)]:[0,w*.18,w*.32,w*.435][Math.min(k,3)];
   const scale=[1,.70,.55,.43][Math.min(k,3)]*(narrow&&k?0.90:1);
   b.style.setProperty('--b-x',(dir*distance)+'px');
   b.style.setProperty('--b-y',(-h*[0,.045,.09,.13][Math.min(k,3)])+'px');
   b.style.setProperty('--b-scale',String(scale));
   b.style.setProperty('--b-opacity',out?'0':String([1,1,.90,.77][Math.min(k,3)]));
   b.style.setProperty('--b-tilt',String(dir*[0,4,7,9][Math.min(k,3)])+'deg');
   b.style.zIndex=String(9-k);b.classList.toggle('is-current',k===0);b.classList.toggle('is-out',out);
   b.tabIndex=out?-1:0;b.setAttribute('aria-hidden',String(out));b.setAttribute('aria-label',k===0?'Ver detalhes de '+p.name:'Selecionar '+p.name);
   dot.setAttribute('aria-current',String(k===0));
  });
 }
 function caption(){
  const p=lookup(P[selected].id)||P[selected];
  $('#ae-index').textContent=String(selected+1).padStart(2,'0');
  $('#ae-product-brand').textContent=p.brand;
  $('#ae-product-name').textContent=p.name;
  $('#ae-product-category').textContent=(p.category==='masculino'?'Perfume masculino':'Perfume feminino')+' · '+(price(p)?money(price(p)):'Valor sob consulta');
  detail.href=productUrl(p.id);detail.dataset.productId=p.id;
 }
 function clear(){contexts.forEach(c=>c&&c.clearRect(0,0,w,h))}
 function finish(){
  introPending=false;opening=false;cancelAnimationFrame(raf);raf=0;clear();
  items.forEach(x=>x.b.classList.remove('is-arriving'));
 }
 function select(i){
  finish();selected=(i+P.length)%P.length;layout();caption();
  if(!reduce.matches)$('#ae-product-name').animate?.([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'ease-out'});
 }
 // A espiral ascende em perspectiva: a metade posterior passa atrás do
 // frasco e a metade anterior tem reflexos estreitos, com largura variável.
 const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
 const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
 function curve(t){
  const a=-2.55+t*TAU*1.55;
  const radius=Math.min(w*.275,h*.35)*(1-.36*t);
  return {x:w*.5+Math.cos(a)*radius,y:h*(.795-.60*t)+Math.sin(a)*h*.058,z:Math.sin(a)};
 }
 function paintLight(t){
  clear();if(t<.08||t>3.35||!w||!h)return;
  const progress=clamp((t-.08)/2.40,0,1.20),end=Math.min(1,progress),start=Math.max(0,progress-.66);
  const fade=1-smooth((t-2.50)/.85),step=.007;
  const size=Math.max(1,Math.min(1.55,h/340));
  // Each small segment is shaded across its width, rather than drawing a
  // flat SVG line. The inner cream highlight and warm edge give depth.
  if(end>start&&fade>0){
   for(let u=start;u<end;u+=step){
    const v=Math.min(end,u+step),a=curve(u),b=curve(v),mid=(u+v)/2,z=(a.z+b.z)/2;
    const ctx=contexts[z<0?0:1];if(!ctx)continue;
    const taper=Math.sin(Math.PI*clamp((mid-start)/Math.max(.001,end-start)));
    const depth=.70+.30*(z+1)/2, half=(1.0+5.9*taper)*size*depth;
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
    const opacity=fade*Math.pow(Math.max(0,taper),.33)*(.72+.28*(z+1)/2);
    const gradient=ctx.createLinearGradient(a.x-nx*half,a.y-ny*half,a.x+nx*half,a.y+ny*half);
    gradient.addColorStop(0,'rgba(141,83,30,'+(opacity*.18)+')');
    gradient.addColorStop(.13,'rgba(173,106,43,'+(opacity*.87)+')');
    gradient.addColorStop(.43,'rgba(244,195,111,'+(opacity*.96)+')');
    gradient.addColorStop(.56,'rgba(255,248,221,'+opacity+')');
    gradient.addColorStop(.72,'rgba(217,164,88,'+(opacity*.85)+')');
    gradient.addColorStop(1,'rgba(158,103,46,'+(opacity*.15)+')');
    ctx.fillStyle=gradient;ctx.beginPath();ctx.moveTo(a.x-nx*half,a.y-ny*half);ctx.lineTo(b.x-nx*half,b.y-ny*half);ctx.lineTo(b.x+nx*half,b.y+ny*half);ctx.lineTo(a.x+nx*half,a.y+ny*half);ctx.closePath();ctx.fill();
    // A second hairline of light rides along the metallic ribbon.
    ctx.beginPath();ctx.moveTo(a.x+nx*half*.1,a.y+ny*half*.1);ctx.lineTo(b.x+nx*half*.1,b.y+ny*half*.1);
    ctx.strokeStyle='rgba(255,246,215,'+(opacity*.83)+')';ctx.lineWidth=.8*size;ctx.stroke();
   }
   // Soft, warm glare at the moving leading tip, not a large opaque blob.
   const head=curve(end),ctx=contexts[head.z<0?0:1];
   if(ctx){
    const alpha=fade*(1-smooth((progress-.98)/.17));
    const gr=ctx.createRadialGradient(head.x,head.y,0,head.x,head.y,21*size);
    gr.addColorStop(0,'rgba(255,252,234,'+alpha+')');gr.addColorStop(.19,'rgba(252,218,147,'+(alpha*.7)+')');gr.addColorStop(1,'rgba(211,150,58,0)');
    ctx.fillStyle=gr;ctx.beginPath();ctx.arc(head.x,head.y,21*size,0,TAU);ctx.fill();
    ctx.fillStyle='rgba(255,255,247,'+alpha+')';ctx.beginPath();ctx.arc(head.x,head.y,1.7*size,0,TAU);ctx.fill();
   }
  }
  // Deterministic, fine floating gold dust: no emoji, confetti or flicker.
  for(let i=0;i<54;i++){
   const phase=((i*0.61803398875)%1),birth=.15+phase*2.15,age=t-birth;
   if(age<0||age>1.20)continue;
   const pt=curve(clamp((birth-.08)/2.40)),angle=i*2.399963,spread=(7+17*((i*17)%13)/13)*age;
   const x=pt.x+Math.cos(angle)*spread,y=pt.y+Math.sin(angle)*spread-age*14;
   const alpha=Math.sin(Math.PI*age/1.2)*(.35+.55*((i*7)%11)/11)*fade;
   const c=contexts[pt.z<0?0:1];if(!c)continue;
   const radius=(.45+((i*19)%9)/9)*size;
   c.fillStyle='rgba(170,113,46,'+(alpha*.68)+')';c.beginPath();c.arc(x,y,radius,0,TAU);c.fill();
   if(i%9===0){c.fillStyle='rgba(255,249,218,'+alpha+')';c.beginPath();c.arc(x,y,radius*.58,0,TAU);c.fill()}
  }
 }
 function frame(now){
  if(!opening||!visible||document.hidden){finish();return}
  const elapsed=(now-started)/1000;
  items.forEach(({b},i)=>{const k=Math.abs(relative(i));if(!k||elapsed>=1.83+k*.21)b.classList.remove('is-arriving')});
  paintLight(elapsed);
  if(elapsed<3.6)raf=requestAnimationFrame(frame);else finish();
 }
 function replay(){
  finish();selected=0;layout();caption();if(reduce.matches||!visible||!contexts.every(Boolean))return;
  items.forEach(({b},i)=>{if(i!==0)b.classList.add('is-arriving')});
  items[0].im.animate?.([{transform:'scale(.965)',filter:'brightness(1.03) drop-shadow(2px 8px 7px #69482e20)'},{transform:'scale(1)',filter:'brightness(1) drop-shadow(2px 11px 7px #69482e32)'}],{duration:1600,easing:'cubic-bezier(.2,.75,.2,1)'});
  $('.ae-product-info',section)?.animate?.([{opacity:.68,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,delay:1750,easing:'ease-out',fill:'backwards'});
  opening=true;started=performance.now();raf=requestAnimationFrame(frame);
 }
 $('#ae-prev').hidden=false;$('#ae-next').hidden=false;$('#ae-add').hidden=false;$('#ae-replay').hidden=reduce.matches;
 $('#ae-prev').addEventListener('click',()=>select(selected-1));$('#ae-next').addEventListener('click',()=>select(selected+1));
 $('#ae-replay').addEventListener('click',replay);
 $('#ae-add').addEventListener('click',()=>{finish();addCart(lookup(P[selected].id)||P[selected],1)});
 detail.addEventListener('click',finish);
 stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(selected+(e.key==='ArrowRight'?1:-1))}});
 stage.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('.ae-stage-arrow'))return;pointer={x:e.clientX,y:e.clientY,id:e.pointerId}});
 stage.addEventListener('pointerup',e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4){lastSwipe=performance.now();select(selected+(dx<0?1:-1))}});
 stage.addEventListener('pointercancel',()=>pointer=null);
 const onReduce=()=>{$('#ae-replay').hidden=reduce.matches;if(reduce.matches)finish()};
 reduce.addEventListener?.('change',onReduce);
 if('ResizeObserver'in window)new ResizeObserver(dimensions).observe(stage);else window.addEventListener('resize',dimensions);
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible)finish()},{threshold:.03}).observe(stage);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finish()});
 dimensions();caption();
 if(!reduce.matches&&contexts.every(Boolean))items.forEach(({b},i)=>{if(i!==0)b.classList.add('is-arriving')});
 const start=()=>{if(introPending&&!reduce.matches&&selected===0&&visible)replay();else finish()};
 // Malbec is visible immediately (also in the no-JS HTML fallback).
 if(items[0].im.complete)requestAnimationFrame(start);
 else {let launched=false;const begin=()=>{if(launched)return;launched=true;start()};items[0].im.addEventListener('load',begin,{once:true});setTimeout(begin,600)}
}
initVitrine();

