/* Ana Essenci 2027 — nova interface pública. Catálogo, IDs e modo de prévia preservados. */
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const ASSETS='assets/ae-vitrine/', MATERIAL='assets/images/olfativo/';
const ICONS={
menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',heart:'<path d="M20.3 8.6c0 4.4-8.3 9.4-8.3 9.4S3.7 13 3.7 8.6C3.7 3.7 9 2.8 12 7c3-4.2 8.3-3.3 8.3 1.6Z"/>',bag:'<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',truck:'<path d="M3 5h11v12H3zM14 9h4l3 4v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',gift:'<path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12"/><path d="M12 9C6 9 6 3 9 3c2 0 3 3 3 6Zm0 0c6 0 6-6 3-6-2 0-3 3-3 6Z"/>',play:'<path d="m9 5 12 7-12 7Z"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||'')+'</svg>'}
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const P=[
{file:'malbec',id:'masculino-oboticario-malbec-malbec-tradicional',name:'Malbec Tradicional',brand:'O Boticário',category:'masculino',tone:'#d5bdb0',light:'#fff7ec',material:'amadeirado'},
{file:'floratta',id:'feminino-oboticario-floratta-floratta-red',name:'Floratta Red',brand:'O Boticário',category:'feminino',tone:'#edb4b3',light:'#fff2ec',material:'floral'},
{file:'essencial',id:'masculino-natura-essencial-essencial-tradicional',name:'Essencial Tradicional',brand:'Natura',category:'masculino',tone:'#e9c48a',light:'#fff8df',material:'amadeirado'},
{file:'victorie',id:'feminino-eudora-la-victorie-la-victorie-intense',name:'La Victorie Intense',brand:'Eudora',category:'feminino',tone:'#dfada0',light:'#fff3e5',material:'floral'},
{file:'iconique',id:'masculino-oui-iconique-001',name:'Iconique 001',brand:'O.U.i',category:'masculino',tone:'#cbb2a1',light:'#f9ead7',material:'oriental'},
{file:'scapin',id:'feminino-oui-scapin-245-eau-de-parfum-75ml',name:'Scapin 245',brand:'O.U.i',category:'feminino',tone:'#f0c7d2',light:'#fff5f2',material:'floral'},
{file:'club6',id:'masculino-eudora-club-6-club-6-voyage',name:'Club 6 Voyage',brand:'Eudora',category:'masculino',tone:'#dac29b',light:'#fff2d8',material:'amadeirado'},
{file:'luna',id:'feminino-natura-luna-luna-absoluta',name:'Luna Absoluta',brand:'Natura',category:'feminino',tone:'#d4b2c5',light:'#fceff4',material:'floral'},
{file:'black',id:'masculino-avon-black-essential-black-essential-dark',name:'Black Essential Dark',brand:'Avon',category:'masculino',tone:'#b7b3ae',light:'#f7f4ef',material:'amadeirado'},
{file:'far-away',id:'feminino-avon-far-away-far-away-beyond',name:'Far Away Beyond',brand:'Avon',category:'feminino',tone:'#d4bdab',light:'#fcf0df',material:'oriental'}
];
const KIT_IDS=['kit-masculino-kit-malbec-3-itens','kit-feminino-kit-lily-acetinados-3-itens','kit-feminino-kit-coffee-woman-seduction-2-itens','kit-feminino-kit-egeo-choc-3-itens','kit-masculino-kit-kaiak-classico-masculino','kit-feminino-kit-imensi'];
const map=new Map(P.map(p=>[p.id,p]));
const productURL=id=>'produto.html?id='+encodeURIComponent(id);
const bottleURL=p=>ASSETS+p.file+'.webp';
let catalog=Array.isArray(window.AE_PREVIEW_CATALOG)?window.AE_PREVIEW_CATALOG:[];
let memoryFavorites=[];
const STORAGE='ana-essenci-favorites-v1';
function favorites(){try{const saved=JSON.parse(localStorage.getItem(STORAGE)||'[]');return Array.isArray(saved)?saved:[]}catch{return memoryFavorites}}
function toggleFavorite(id){const list=favorites();const next=list.includes(id)?list.filter(x=>x!==id):[...list,id];memoryFavorites=next;try{localStorage.setItem(STORAGE,JSON.stringify(next))}catch{};window.dispatchEvent(new CustomEvent('anaessenci:state',{detail:{key:STORAGE,value:next}}));syncFavorites();if(drawer.open&&drawer.dataset.view==='favorites')renderDrawer('favorites')}
function syncFavorites(){const fs=favorites();$$('[data-count]').forEach(e=>{e.textContent=fs.length;e.hidden=fs.length===0});$$('[data-favorite-id]').forEach(e=>{const on=fs.includes(e.dataset.favoriteId);e.classList.toggle('is-favorite',on);e.setAttribute('aria-pressed',String(on));e.setAttribute('aria-label',on?'Remover dos favoritos':'Adicionar aos favoritos')});const b=$('[data-hero-favorite]');if(b){const on=fs.includes(P[current].id);b.classList.toggle('is-favorite',on);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Remover ':'Adicionar ')+P[current].name+(on?' dos':' aos')+' favoritos')}}
function create(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function productData(p){return map.get(p.id)||p}
function getProduct(id){return catalog.find(x=>x.id===id)||map.get(id)}
function getProductImage(p){return map.has(p.id)?bottleURL(map.get(p.id)):p.images?.[0]||p.main_image_url||''}
function categoryLabel(c){return c==='masculino'?'Perfumaria masculina':c==='feminino'?'Perfumaria feminina':c==='unissex'?'Perfumaria unissex':'Kits e presentes'}
function brandLabel(b){return b==='O.U.I'?'O.U.i':b||'Ana Essenci'}
const hero=$('[data-hero]'),stage=$('#hero-stage'),rail=$('.hero-rail'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0;
rail.replaceChildren(...P.map((p,i)=>{const b=create('button');b.type='button';b.dataset.index=i;b.setAttribute('aria-label',p.name);const img=create('img');img.src=bottleURL(p);img.alt='';img.draggable=false;b.append(img);return b}));
function showProduct(i,initial=false){
  current=(i%P.length+P.length)%P.length;
  const p=P[current],prev=P[(current-1+P.length)%P.length],next=P[(current+1)%P.length];
  $('#hero-brand').textContent=p.brand.toUpperCase();
  $('#hero-category').textContent=categoryLabel(p.category);
  $('#hero-name').textContent=p.name;
  $('#hero-link').href=productURL(p.id);
  $('#hero-bottle').src=bottleURL(p);$('#hero-bottle').alt=p.name;
  $('#hero-prev').src=bottleURL(prev);$('#hero-prev').alt=prev.name;
  $('#hero-next').src=bottleURL(next);$('#hero-next').alt=next.name;
  $('#hero-material').src=MATERIAL+'olfato-'+p.material+'.webp';
  $('#hero-position').textContent=String(current+1).padStart(2,'0')+' / '+P.length;
  hero.style.setProperty('--hero-tone',p.tone);
  // The initial scene is architectural; subsequent scenes use our own material photography.
  const scene=current===0?null:p.category==='feminino'?'categoria-feminino.webp':'categoria-masculino.webp';
  if(scene)hero.style.setProperty('--hero-bg','url("assets/images/categories/'+scene+'")');else hero.style.removeProperty('--hero-bg');
  hero.style.backgroundColor=p.tone;
  hero.classList.toggle('hero--alternate',!!scene);
  const buttons=$$('button',rail);buttons.forEach((b,k)=>b.setAttribute('aria-current',String(k===current)));
  const active=buttons[current];rail.scrollTo({left:active.offsetLeft-rail.offsetLeft-(rail.clientWidth-active.clientWidth)/2,behavior:reduced.matches?'auto':'smooth'});
  if(!initial&&!reduced.matches){finishIntro();$('#hero-bottle').animate([{transform:'translateY(13px) scale(.97)',opacity:.72},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.75,.3,1)'});stage.animate([{opacity:.75},{opacity:1}],{duration:400});}
  syncFavorites();
}
$$('[data-step]').forEach(b=>b.addEventListener('click',()=>showProduct(current+Number(b.dataset.step))));
rail.addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(b)showProduct(Number(b.dataset.index))});
$('[data-hero-favorite]').addEventListener('click',()=>toggleFavorite(P[current].id));
stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showProduct(current+(e.key==='ArrowLeft'?-1:1))}});
let startPoint=null,suppressClick=false;
stage.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){startPoint=[e.clientX,e.clientY];suppressClick=false}});
stage.addEventListener('pointerup',e=>{if(!startPoint)return;const dx=e.clientX-startPoint[0],dy=e.clientY-startPoint[1];startPoint=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){suppressClick=true;showProduct(current+(dx<0?1:-1));setTimeout(()=>suppressClick=false,250)}});
stage.addEventListener('pointercancel',()=>{startPoint=null});
stage.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false}},true);

// Short, silent light study. Finite lifetime, no repeated animation or GPU/CPU loop after it ends.
const canvas=$('#hero-effects'),ctx=canvas.getContext('2d');
let raf=0,started=false,origin=0,W=0,H=0,particles=[];
function resizeCanvas(){const b=stage.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5);W=b.width;H=b.height;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0)}
function clearCanvas(){if(ctx)ctx.clearRect(0,0,W,H)}
function finishIntro(){if(raf)cancelAnimationFrame(raf);raf=0;clearCanvas();$('#skip-intro').hidden=true;hero.classList.remove('is-intro')}
function drawIntro(now){if(!ctx)return;const t=(now-origin)/1000;if(t>=3.25||document.hidden||reduced.matches){finishIntro();return}clearCanvas();
 const bx=$('#hero-bottle').getBoundingClientRect(),stageRect=stage.getBoundingClientRect(),cx=(bx.left+bx.right)/2-stageRect.left,top=bx.top-stageRect.top,height=bx.height,width=bx.width;
 for(const p of particles){const age=t-p.delay;if(age<0||age>p.life)continue;const f=age/p.life,angle=p.a+f*2.4,r=(width*.30+f*width*.85)*p.rad;const x=cx+Math.cos(angle)*r,y=top+height*(.90-.93*f)+Math.sin(angle)*r*.25;const alpha=Math.sin(Math.PI*f)*p.alpha*(1-Math.max(0,t-2.65)/.6);if(alpha<=0)continue;
  const g=ctx.createRadialGradient(x,y,0,x,y,p.size*4);g.addColorStop(0,'rgba(255,248,216,'+alpha+')');g.addColorStop(.3,'rgba(226,174,94,'+(alpha*.67)+')');g.addColorStop(1,'rgba(221,167,82,0)');ctx.fillStyle=g;ctx.fillRect(x-p.size*4,y-p.size*4,p.size*8,p.size*8)}
 raf=requestAnimationFrame(drawIntro)
}
function beginIntro(){if(started||!ctx||reduced.matches){finishIntro();return}started=true;
 try{if(sessionStorage.getItem('ae-2027-intro')==='seen'){finishIntro();return}sessionStorage.setItem('ae-2027-intro','seen')}catch{}
 resizeCanvas();particles=Array.from({length:W<500?80:135},(_,i)=>({delay:Math.random()*.85,life:1.4+Math.random()*1.05,a:i*2.399,rad:.48+Math.random()*.7,alpha:.16+Math.random()*.5,size:.65+Math.random()*1.5}));origin=performance.now();hero.classList.add('is-intro');raf=requestAnimationFrame(drawIntro)}
$('#skip-intro').addEventListener('click',finishIntro);window.addEventListener('resize',()=>{if(raf)resizeCanvas()});document.addEventListener('visibilitychange',()=>{if(document.hidden)finishIntro()});reduced.addEventListener?.('change',()=>{if(reduced.matches)finishIntro()});
const focus=$('#hero-bottle');if(focus.complete)beginIntro();else{focus.addEventListener('load',beginIntro,{once:true});focus.addEventListener('error',finishIntro,{once:true})}

let filter='all',limit=8;
function buildCard(p){
  const d=productData(p),card=create('article','product-card'+(d.file?'':' kit'));card.style.setProperty('--pc-tone',d.tone||'#eadfce');card.style.setProperty('--pc-light',d.light||'#fffdf7');
  const media=create('div','product-media'),link=create('a','product-link');link.href=productURL(d.id);link.setAttribute('aria-label','Ver detalhes de '+d.name);
  const img=create('img');img.alt=d.name;img.src=getProductImage(p);img.loading='lazy';img.draggable=false;img.addEventListener('error',()=>{img.hidden=true;link.textContent='Imagem indisponível nesta prévia'});link.append(img);
  const fav=create('button','product-fav');fav.type='button';fav.dataset.favoriteId=d.id;fav.innerHTML=icon('heart');fav.addEventListener('click',()=>toggleFavorite(d.id));media.append(link,fav);
  const body=create('div','product-body');body.append(create('div','brand',brandLabel(d.brand)),create('h3','',d.name),create('p','meta','Preço a confirmar'));const details=create('a','details','Ver detalhes');details.href=productURL(d.id);body.append(details);card.append(media,body);return card;
}
function selectedProducts(){
  if(filter==='kit')return KIT_IDS.map(getProduct).filter(Boolean);
  return filter==='all'?P:P.filter(x=>x.category===filter)
}
function renderCollection(){const list=selectedProducts(),grid=$('#collection-grid');grid.replaceChildren(...list.slice(0,limit).map(buildCard));if(!list.length)grid.append(create('p','','Seleção em preparação.'));$('#collection-more').hidden=list.length<=limit;syncFavorites()}
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;limit=8;$$('[data-filter]').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});renderCollection()}));
$('#collection-more').addEventListener('click',()=>{limit+=8;renderCollection()});

const drawer=$('#drawer'),drawerContent=$('#drawer-content'),drawerTitle=$('#drawer-title');let lastOpen=null,prevOverflow='';
function resultsItem(p,removable=false){
 const row=create('div','drawer-result'),link=create('a','drawer-result');link.style.padding='0';link.style.border='0';link.href=productURL(p.id);
 const img=create('img');img.src=getProductImage(p);img.alt='';img.loading='lazy';img.addEventListener('error',()=>{img.hidden=true});const labels=create('div');labels.append(create('b','',p.name),create('span','',brandLabel(p.brand)));link.append(img,labels);row.append(link);
 if(removable){const remove=create('button','remove','Remover');remove.type='button';remove.setAttribute('aria-label','Remover '+p.name);remove.addEventListener('click',()=>toggleFavorite(p.id));row.append(remove)}return row;
}
function normalize(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function anchor(text,href){const a=create('a','',text);a.href=href;return a}
function renderDrawer(view){drawer.dataset.view=view;drawerContent.replaceChildren();drawerTitle.textContent={menu:'Explore',search:'Buscar perfumes',favorites:'Seus favoritos',cart:'Sua sacola'}[view];
 if(view==='menu'){const nav=create('nav','drawer-menu');[['Início','index.html'],['Catálogo completo','catalogo.html'],['Perfumes femininos','feminino.html'],['Perfumes masculinos','masculino.html'],['Unissex — em preparação','unissex.html'],['Kits e presentes','kits.html'],['Marcas','#marcas'],['Universo olfativo','#universo-olfativo'],['Como comprar','#como-comprar'],['Dúvidas frequentes','#duvidas'],['Atendimento','pages/contato.html']].forEach(([t,h])=>nav.append(anchor(t,h)));nav.addEventListener('click',()=>drawer.close());drawerContent.append(nav)}
 if(view==='search'){const input=create('input','drawer-search');input.type='search';input.placeholder='Nome, marca ou linha';input.setAttribute('aria-label','Pesquisar catálogo');const list=create('div');list.setAttribute('aria-live','polite');const render=()=>{const q=normalize(input.value.trim());const source=catalog.length?catalog:P;const found=q?source.filter(p=>normalize(p.name+' '+p.brand+' '+(p.line||'')).includes(q)):P;list.replaceChildren(create('p','drawer-note',q?found.length+' resultado(s)':'Fragrâncias em destaque'));list.append(...found.slice(0,24).map(p=>resultsItem(p)));if(found.length>24)list.append(anchor('Ver catálogo completo','catalogo.html'))};input.addEventListener('input',render);drawerContent.append(input,list);render();queueMicrotask(()=>input.focus())}
 if(view==='favorites'){const items=favorites().map(getProduct).filter(Boolean);if(!items.length)drawerContent.append(create('p','drawer-note','Você ainda não salvou fragrâncias. Toque no coração de um perfume para adicionar aos favoritos.'));else drawerContent.append(...items.map(p=>resultsItem(p,true)))}
 if(view==='cart'){drawerContent.append(create('p','drawer-note','A loja está em prévia. Compras e pagamentos serão liberados após a revisão do catálogo.'),anchor('Continuar explorando','catalogo.html'))}}
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{lastOpen=b;renderDrawer(b.dataset.open);prevOverflow=document.body.style.overflow;document.body.style.overflow='hidden';drawer.showModal();if(b.dataset.open==='search')$('.drawer-search',drawer)?.focus()}));
$('[data-close]').addEventListener('click',()=>drawer.close());drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close()}});drawer.addEventListener('close',()=>{document.body.style.overflow=prevOverflow;lastOpen?.focus()});window.addEventListener('storage',syncFavorites);
$('#newsletter').addEventListener('submit',e=>{e.preventDefault();$('#newsletter-status').textContent='O cadastro ainda está em preparação. Seu e-mail não foi armazenado.'});
showProduct(0,true);renderCollection();
if(!catalog.length){
 try{const response=await fetch('assets/data/catalog.local.json');if(!response.ok)throw Error('catalog');catalog=JSON.parse((await response.text()).replace(/^\uFEFF/,''));renderCollection();if(drawer.open&&drawer.dataset.view!=='search')renderDrawer(drawer.dataset.view)}catch{console.warn('Catálogo não carregado: exibição limitada à curadoria.')}
}
