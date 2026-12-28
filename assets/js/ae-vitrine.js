/* <ae-vitrine base="assets/" whatsapp="55..." monograma="url" sem-cabecalho>
   Eventos: ae:selecionar, ae:favorito, ae:adicionar, ae:abrir (cancelável). */
(()=>{
const P=[['malbec','masculino-oboticario-malbec-malbec-tradicional','Malbec Tradicional','O Boticário','Masculino','#e6c2c6'],['scapin','feminino-oui-scapin-245-eau-de-parfum-75ml','Scapin 245 Eau De Parfum 75ml','O.U.i','Feminino','#f8d3da'],['victorie','feminino-eudora-la-victorie-la-victorie-intense','La Victorie Intense','Eudora','Feminino','#efc4b8'],['iconique','masculino-oui-iconique-001','Iconique 001','O.U.i','Masculino','#f1d0b4'],['floratta','feminino-oboticario-floratta-floratta-red','Floratta Red','O Boticário','Feminino','#f6d0ce'],['essencial','masculino-natura-essencial-essencial-tradicional','Essencial Tradicional','Natura','Masculino','#efd09f'],['luna','feminino-natura-luna-luna-absoluta','Luna Absoluta','Natura','Feminino','#eccbd9'],['club6','masculino-eudora-club-6-club-6-voyage','Club 6 Voyage','Eudora','Masculino','#cbd8e2'],['far-away','feminino-avon-far-away-far-away-beyond','Far Away Beyond','Avon','Feminino','#e2ccc0'],['black','masculino-avon-black-essential-black-essential-dark','Black Essential Dark','Avon','Masculino','#d5d5da']].map(([id,catalogId,nome,marca,genero,tom])=>({id,catalogId,nome,marca,genero,tom,preco:null,disponivel:false}));
const K={floratta:.86,'far-away':.8,black:.9,club6:.84,iconique:.92,essencial:.9,victorie:.92,scapin:.92};
const I={menu:'M3 7h18M3 12h18M3 17h12',busca:'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5',fav:'M12 20C5 15 3 12 3 8.5a4.5 4.5 0 019-1 4.5 4.5 0 019 1C21 12 19 15 12 20z',sacola:'M5 8h14l-1 13H6zM9 8V6a3 3 0 016 0v2'};
const ic=k=>`<svg viewBox="0 0 24 24"><path d="${I[k]}"/></svg>`,cl=v=>Math.max(0,Math.min(1,v));
const CSS=`:host{display:block;position:relative;height:100svh;min-height:620px;max-height:1000px;overflow:hidden;background:#fff;color:#111;font:14px Manrope,sans-serif;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box;margin:0}img,canvas{-webkit-user-drag:none;-webkit-touch-callout:none;user-select:none}
#bg,#tom{position:absolute;inset:0;background:center top/cover}#bg{-webkit-mask-image:linear-gradient(#000 80%,transparent)}
#tom{opacity:.5;mix-blend-mode:multiply;transition:background-color 1.1s;-webkit-mask-image:radial-gradient(ellipse 60% 48% at 50% 38%,#0003,#000)}
header{position:absolute;inset:0 0 auto;z-index:30;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:10px 12px}:host([sem-cabecalho]) header{display:none}header div:last-child{justify-content:flex-end}header div{display:flex}#logo{width:min(38vw,230px)}
button,a.go{font:inherit;color:inherit;background:none;border:0;cursor:pointer;min-width:40px;min-height:42px}svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.4}button:focus-visible{outline:2px solid #8d7144}
#palco{position:absolute;inset:60px 0 222px;touch-action:pan-y;z-index:2}canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#plat{position:absolute;bottom:9%;left:50%;width:150%;transform:translate(-50%,62%);transition:opacity 1s}
.p{position:absolute;left:50%;bottom:9%;height:78%;transform-origin:50% 100%;cursor:pointer}.p img{height:100%;display:block;-webkit-box-reflect:below -2px linear-gradient(transparent 86%,#fff3);filter:drop-shadow(9px 8px 9px #3a201033)}
.p:after{content:"";position:absolute;left:-4%;right:-4%;bottom:-9px;height:20px;background:radial-gradient(closest-side,#220f06dd,#220f0655 55%,transparent);z-index:-1}
#info{position:absolute;inset:auto 0 66px;z-index:5;text-align:center;text-shadow:0 0 8px #fff,0 0 14px #fff}h1{font:600 clamp(27px,4vw,46px) 'Cormorant Garamond',serif}small{color:#5f4d31}
.a{display:flex;justify-content:center;gap:6px;margin-top:8px;text-shadow:none}.a .go{background:#111;color:#fff!important;border:1px solid #C8AD7F;border-radius:30px;padding:11px 22px!important;text-decoration:none}
#trilho{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);max-width:100%;display:flex;overflow-x:auto;z-index:6}#trilho button{min-width:42px;height:54px;padding:3px;border-bottom:2px solid transparent}#trilho img{height:100%;max-width:34px;object-fit:contain}#trilho .on{border-color:#8d7144}
.ui{transition:opacity .8s,transform .8s}.intro .ui{opacity:0;transform:translateY(10px);pointer-events:none}.intro #plat{opacity:0}
#pular{position:absolute;right:10px;bottom:10px;z-index:40}.raiz:not(.intro) #pular{display:none}.raiz{height:100%}
dialog{margin:0 0 0 auto;height:100%;max-height:100%;width:min(360px,92vw);border:0;padding:20px}dialog::backdrop{background:#1116}input{width:100%;padding:10px;font:inherit}li{list-style:none;border-bottom:1px solid #eee}li button{display:flex;gap:12px;align-items:center;text-align:left;width:100%}li img{width:36px;height:52px;object-fit:contain}
#n{font-size:10px;background:#111;color:#fff;border-radius:9px;padding:0 5px;margin-left:-10px;align-self:start}
@media(min-width:900px){#plat{width:90%}#palco{inset:76px 0 200px}header{padding:16px 40px}}`;
class Vitrine extends HTMLElement{
connectedCallback(){if(this.shadowRoot)return;const R=this.attachShadow({mode:'open'}),$=s=>R.querySelector(s),A=n=>window.AE_ASSETS?.[n]||(this.getAttribute('base')||'assets/')+n+'.webp',emit=(n,d)=>this.dispatchEvent(new CustomEvent('ae:'+n,{detail:d,bubbles:true,composed:true,cancelable:true}));
const mob=matchMedia('(max-width:899px)').matches,red=matchMedia('(prefers-reduced-motion:reduce)').matches,N=P.length,H0=0,mono=this.getAttribute('monograma');
R.innerHTML=`<style>${CSS}</style><div class="raiz intro"><div id="bg" style="background-image:url(${A(mob?'bg-mobile':'bg-desktop')})"></div><div id="tom"></div>
<header class="ui"><div>${['menu','busca'].map(k=>`<button data-o="${k}" aria-label="${k}">${ic(k)}</button>`).join('')}</div><img id="logo" src="${mob&&mono?mono:A('logo')}" alt="Ana Essenci"><div>${['fav','sacola'].map(k=>`<button data-o="${k}" aria-label="${k}">${ic(k)}</button>`).join('')}<span id="n">0</span></div></header>
<div id="palco"><img id="plat" src="${A('plataforma')}" alt=""><canvas></canvas>${P.map((p,i)=>`<div class="p" data-i="${i}"><img src="${A(p.id)}" alt="${p.nome}" draggable="false"></div>`).join('')}<canvas style="z-index:20"></canvas></div>
<div id="info" class="ui" aria-live="polite"><small id="marca"></small><h1></h1><small id="meta"></small><div class="a"><button id="ant" aria-label="Anterior">‹</button><button id="fv" aria-label="Favoritar">${ic('fav')}</button><span id="acao"></span><button id="prox" aria-label="Próximo">›</button></div></div>
<div id="trilho" class="ui">${P.map((p,i)=>`<button data-i="${i}" aria-label="${p.nome}"><img src="${A(p.id)}" alt=""></button>`).join('')}</div><button id="pular">Pular abertura</button></div><dialog></dialog>`;
const raiz=$('.raiz'),st=$('#palco'),E=[...R.querySelectorAll('.p')],hero=E[H0],C=[...R.querySelectorAll('canvas')],X=C.map(c=>c.getContext('2d')),tx=new Image();tx.src=A('energia');
let D={fav:{},bag:{}};
let pos=H0,tg=H0,cur=-1,t0=0,done=false,W,H,x0=null;
const mod=i=>(i%N+N)%N,go=i=>{let d=mod(i-tg);if(d>N/2)d-=N;tg+=d};
const save=()=>{$('#n').textContent=Object.keys(D.bag).length;$('#fv svg').style.fill=D.fav[P[cur]?.id]?'#C8AD7F':'none'};
const size=()=>{const r=Math.min(devicePixelRatio,1.5);W=st.clientWidth;H=st.clientHeight;C.forEach((c,i)=>{c.width=W*r;c.height=H*r;X[i].setTransform(r,0,0,r,0,0)})};addEventListener('resize',size);size();
const limpa=()=>X.forEach(x=>x.clearRect(0,0,W,H)),fim=()=>{done=true;raiz.classList.remove('intro');limpa();try{sessionStorage.aeV=1}catch(e){}};
let visto;try{visto=sessionStorage.aeV}catch(e){}if(visto||red)fim();
function info(){const p=P[cur];$('#marca').textContent=p.marca;$('h1').textContent=p.nome;$('#meta').textContent=p.genero+' · '+(p.preco?'R$ '+p.preco:'preço sob consulta');$('#tom').style.backgroundColor=p.tom;
const canPurchase=p.preco!=null&&p.disponivel===true;$('#acao').innerHTML=canPurchase?'<button class="go" id="add">Adicionar à sacola</button>':'<span class="go" aria-disabled="true">Pré-visualização</span>';
R.querySelectorAll('#trilho button').forEach((b,i)=>b.classList.toggle('on',i==cur));const b=$('#trilho .on'),t=$('#trilho');t.scrollTo({left:b.offsetLeft-t.clientWidth/2+20,behavior:'smooth'});save();emit('selecionar',{...p,index:cur})}
const this_=this,dl=$('dialog');
const lista=(o,q='')=>{const l=P.map((p,i)=>[p,i]).filter(([p])=>o=='fav'?D.fav[p.id]:o=='sacola'?D.bag[p.id]:(p.nome+p.marca+p.genero).toLowerCase().includes(q.toLowerCase()));$('ul').innerHTML=l.map(([p,i])=>`<li><button data-i="${i}"><img src="${A(p.id)}" alt=""><span>${p.nome}<br><small>${p.marca}</small></span></button></li>`).join('')||`<li>${o=='sacola'?'Sua sacola está vazia. Produtos sem preço são consultados pelo WhatsApp.':'Nada por aqui ainda.'}</li>`};
R.addEventListener('click',e=>{const b=e.target.closest('button,.p');if(!b||(arr&&b.matches('.p')))return;const{i,o}=b.dataset;
if(i){go(+i);if(dl.open)dl.close()}if(o&&emit('abrir',o)){dl.innerHTML=`<button id="x">Fechar</button><h1>${{menu:'Perfumes',busca:'Buscar',fav:'Favoritos',sacola:'Sacola'}[o]}</h1>${o=='busca'?'<input aria-label="Nome ou marca" placeholder="Nome ou marca">':''}<ul></ul>`;lista(o);dl.showModal();const q=$('input');if(q)q.oninput=()=>lista(o,q.value)}
if(b.id=='x')dl.close();if(b.id=='ant')go(mod(tg-1));if(b.id=='prox')go(mod(tg+1));if(b.id=='pular')fim();
if(b.id=='fv'){const k=P[cur].id;D.fav[k]=!D.fav[k];save();emit('favorito',{id:P[cur].catalogId,visualId:k,ativo:D.fav[k]})}if(b.id=='add'){D.bag[P[cur].id]=1;save();emit('adicionar',{...P[cur],index:cur})}});
st.onpointerdown=e=>x0=e.clientX;addEventListener('pointerup',e=>{if(x0!=null&&Math.abs(e.clientX-x0)>35)go(mod(tg+(e.clientX<x0?1:-1)));x0=null});let arr=0;addEventListener('pointermove',e=>{if(x0!=null&&Math.abs(e.clientX-x0)>35)arr=1});st.addEventListener('pointerdown',()=>arr=0);st.onpointercancel=()=>x0=null;
addEventListener('keydown',e=>{if(dl.open)return;if(e.key=='ArrowLeft')go(mod(tg-1));if(e.key=='ArrowRight')go(mod(tg+1))});
/* ---- energia: filamentos em espiral ascendente; z decide a camada ---- */
const fraco=(navigator.hardwareConcurrency||8)<=4,NF=fraco?6:11,NP=fraco?110:240,rnd=(i,n)=>(Math.sin(i*n)*43758.5%1+1)%1;
function pt(u,k){const h=hero.offsetHeight,w=Math.max(hero.offsetWidth*.82,h*.23),a=u*Math.PI*4-2.5+k*.11,sw=1+Math.pow(1-cl(u),3)*1.5+.13*Math.sin(k*2.7+u*9);return[W/2+Math.sin(a)*w*sw,H*.93-u*h*1.08+Math.cos(a)*h*.065+Math.sin(k*1.9+u*13)*h*.018,Math.cos(a)]}
function energia(t){limpa();if(t<.6||t>3.3)return;const q=cl((t-.6)/1.75),head=q*q*(3-2*q)*1.12,some=1-cl((t-2.3)/.75),L=.72;
if(tx.complete)for(let j=0;j<110;j++){const s=j/110,u=head-L+L*s;if(u<0)continue;const a=pt(u,0),b=pt(u+L/110,0),x=X[+(a[2]>0)],th=hero.offsetHeight*.2*(1+.3*a[2])*Math.sin(s*3.1);x.save();x.translate(a[0],a[1]);x.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));x.globalAlpha=some*(a[2]>0?.8:.45);x.drawImage(tx,s*1023,0,10,256,0,-th/2,Math.hypot(b[0]-a[0],b[1]-a[1])+1,th);x.restore()}
for(let k=0;k<NF;k++){const len=L*(.55+.45*rnd(k+1,3.1));let a=pt(Math.max(0,head-len),k);for(let j=1;j<=54;j++){const s=j/54,u=head-len+len*s,b=pt(Math.max(0,u),k);if(u>0){const f=b[2]>0,x=X[+f],al=Math.pow(s,1.4)*some*(f?1:.55)*(.75+.25*Math.sin(j*.6-t*18+k)),w=(.8+2.1*rnd(k+2,7.7))*(f?1.25:.8);x.lineCap='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);
if(k%3==0){x.strokeStyle=`rgba(226,166,66,${al*.22})`;x.lineWidth=w*9;x.stroke()}x.strokeStyle=`rgba(${k%2?'156,108,38':'205,154,68'},${al})`;x.lineWidth=w;x.stroke();if(k%3==0&&s>.55){x.strokeStyle=`rgba(255,250,228,${al})`;x.lineWidth=w*.8;x.stroke()}}a=b}}
for(let i=1;i<NP;i++){const u=head-rnd(i,12.9)*.8,age=cl((head-u)/.8+cl((t-2.3))*.6);if(u<0||age>=1)continue;const c=pt(u,i%NF),x=X[+(c[2]>0)],px=c[0]+(rnd(i,7.3)-.5)*90*age*1.6,py=c[1]+(rnd(i,3.7)-.5)*50*age-70*age*age,r=.6+rnd(i,9.1)**3*3.2;x.globalAlpha=(1-age)*(.6+.4*Math.sin(t*21+i))*(1-cl((t-2.8)/.5));x.fillStyle=i%4?'#b6832f':'#fff3d0';x.beginPath();x.arc(px,py,r,0,7);x.fill();if(i%11==0){x.fillStyle='#c99a45';x.fillRect(px-r*4,py-.4,r*8,.8);x.fillRect(px-.4,py-r*4,.8,r*8)}x.globalAlpha=1}
hero.firstChild.style.filter=`drop-shadow(9px 8px 9px #3a201033) brightness(${1+.14*Math.sin(q*Math.PI)*some})`}
const quadro=now=>{const t=(now-t0)/1000;if(!done){energia(t);if(t>3)raiz.classList.remove('intro');if(t>4){fim();hero.firstChild.style.filter=''}}
pos+=(tg-pos)*(red?1:.085);const wide=W>=900,gap=wide?Math.min(W*.135,215):W*.37,lado=done?1:cl((t-2.95)/.9),max=wide?3.2:1.5;
E.forEach((e,i)=>{let d=mod(i-pos);if(d>N/2)d-=N;const a=Math.abs(d),o=(a<.5?1:lado)*cl((max-a)*2);e.style.opacity=o;e.style.visibility=o?'visible':'hidden';e.style.zIndex=10-Math.round(a*2);
e.style.transform=`translateX(calc(-50% + ${Math.sign(d)*(Math.min(a,1)*gap+Math.max(0,a-1)*gap*.66)}px)) translateY(${-Math.min(a,3)*H*.012}px) perspective(900px) rotateY(${-Math.max(-1,Math.min(1,d))*14}deg) scale(${(.48+.52*cl(1-a))*(K[P[i].id]||1)})`});
const c=mod(Math.round(pos));if(c!==cur){cur=c;info()}requestAnimationFrame(quadro)};
Promise.all([hero.firstChild,tx].map(i=>i.decode())).catch(()=>{}).then(()=>{t0=performance.now();requestAnimationFrame(quadro)})}}
customElements.define('ae-vitrine',Vitrine)})();
