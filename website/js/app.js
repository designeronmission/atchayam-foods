const $=id=>document.getElementById(id)||document.createElement('input'),LOGO='img/logo.png';
let cart={},range='All';try{cart=JSON.parse(localStorage.getItem('atc5'))||{}}catch(e){}
const price=p=>p?'₹'+p:'Price on WhatsApp';
$('filters').innerHTML=['All',...R.map(r=>r[0])].map(c=>`<button class="btn btn-outline-dark" data-range="${c}">${c}</button>`).join('');
function grid(){const q=$('search').value.toLowerCase();
document.querySelectorAll('[data-range]').forEach(b=>b.classList.toggle('active',b.dataset.range===range));
$('grid').innerHTML=P.map((p,i)=>(range!=='All'&&R[p[4]][0]!==range)||!(p[0]+p[1]+p[5]).toLowerCase().includes(q)?'':`<div class="col-6 col-md-4 col-lg-3"><article class="item"><button class="pic" data-view="${i}" aria-label="View ${p[0]}">${pouch(i)}</button><h3>${p[0]}</h3><div lang="ta">${p[1]}</div><p class="fw-bold">${price(p[3])}${p[2]?' / '+p[2]+' g':''}</p><button class="btn btn-main" data-add="${i}">Add to cart</button></article></div>`).join('')||'<p>No match. Try another word or choose All.</p>'}
function draw(){const e=Object.entries(cart).filter(([i])=>P[i]);let t=0,n=0,ask=false;
$('lines').innerHTML=e.map(([i,q])=>{const p=P[i];n+=q;t+=(p[3]||0)*q;ask=ask||!p[3];return `<div class="d-flex align-items-center gap-2 border-bottom py-2"><span class="me-auto">${p[0]}<br><small>${price(p[3])}</small></span><button class="btn btn-sm btn-outline-dark" data-less="${i}" aria-label="Remove one">−</button>${q}<button class="btn btn-sm btn-outline-dark" data-add="${i}" aria-label="Add one">+</button></div>`}).join('')||'<p>Your cart is empty. Add a masala from the shop.</p>';
$('count').textContent=n;$('total').textContent=n?'Total ₹'+t+(ask?' + items to be priced':''):'';
try{localStorage.setItem('atc5',JSON.stringify(cart))}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-less],[data-view],[data-range]');if(!b)return;const d=b.dataset;
if(d.add){cart[d.add]=(cart[d.add]||0)+1;draw();if(b.textContent==='Add to cart'){b.textContent='Added';setTimeout(()=>b.textContent='Add to cart',900)}}
if(d.less){if(--cart[d.less]<1)delete cart[d.less];draw()}
if(d.range){range=d.range;grid()}
if(d.view){const p=P[d.view];$('info').innerHTML=`<div class="col-md-5 item">${pouch(+d.view)}</div><div class="col-md-7"><button class="btn-close float-end" data-bs-dismiss="modal" aria-label="Close"></button><h2>${p[0]}</h2><p lang="ta">${p[1]}</p><p>${p[5]?'Ingredients: '+p[5]:'Ask us for the ingredient list.'}</p><p class="fw-bold fs-4">${price(p[3])}</p><button class="btn btn-main" data-add="${d.view}">Add one to cart</button></div>`;bootstrap.Modal.getOrCreateInstance($('detail')).show()}});
$('search').oninput=grid;
$('order').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),e2=Object.entries(cart).filter(([i])=>P[i]);
if(!e2.length){$('msg').textContent='Add a product before sending your order.';return}
const text=`New order\n${e2.map(([i,q])=>`${q} x ${P[i][0]} (${price(P[i][3])})`).join('\n')}\n${$('total').textContent}\n${f.get('n')}, ${f.get('p')}\n${f.get('a')}`;
window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,'_blank');$('msg').textContent='WhatsApp opened. Press send there to place the order.'};
grid();draw();
document.addEventListener('click',e=>{const g=e.target.closest('[data-go],[data-cat]');if(!g)return;if(g.dataset.cat){range=g.dataset.cat;grid()}document.getElementById('shop')?$('shop').scrollIntoView({behavior:'smooth'}):location.href='shop.html'});
$('year').textContent=new Date().getFullYear();
const C=PRODUCTS.map(p=>p.color);
const LINE=PRODUCTS.map(p=>p.line);
const HOME=P.slice(0,8);
$('ring').innerHTML=HOME.map((p,i)=>`<button data-go-to="${i}" aria-label="Show ${p[0]}">${pouch(i)}</button>`).join('');
$('picks').innerHTML=HOME.map((p,i)=>`<button data-go-to="${i}" aria-label="${p[0]}" style="--c:${C[i]}"></button>`).join('');
let cur=0,timer;
function show(n){cur=(n+HOME.length)%HOME.length;const t=$('top');t.style.setProperty('--c',C[cur]);
[...$('ring').children].forEach((b,i)=>{const L=HOME.length,h=L>>1,d=((i-cur+h+L)%L)-h;b.style.setProperty('--d',d);b.style.setProperty('--z',Math.abs(d))});
[...$('picks').children].forEach((b,i)=>b.setAttribute('aria-current',i===cur));
$('sName').textContent=P[cur][0];$('sTa').textContent=P[cur][1];$('sLine').textContent=LINE[cur];$('sBtn').dataset.view=cur}
function play(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show(cur+1),3800)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go-to]');if(b){show(+b.dataset.goTo);play()}});
let x0;$('ring').onpointerdown=e=>x0=e.clientX;$('ring').onpointerup=e=>{const d=e.clientX-x0;if(Math.abs(d)>40){show(cur-Math.sign(d));play()}};
show(cur);play();
const SUB=PRODUCTS.map(p=>p.use);
$('story').innerHTML=(document.querySelector('.shop-head')?'':`<div class="col-h"><h2>Taste of Tradition</h2><p>Masalas, podis and moringa mixes for home cooking, each packed in Madurai.</p></div>`)+HOME.map((p,i)=>`<article class="card3" style="--c:${C[i]};--n:${i}"><div class="pk">${pouch(i)}${PRODUCTS[i].pics.map((x,k)=>`<img class="ing g${k}" src="${x}" alt="">`).join('')}</div><div class="tx"><span lang="ta">${p[1]}</span><h2>${p[0]}</h2><p>${LINE[i]}</p><p class="sub">${SUB[i]}</p><ul class="chips">${p[5].split(', ').map(x=>`<li>${x}</li>`).join('')}</ul><p class="pr">${price(p[3])} · ${p[2]} g</p><button class="btn btn-main btn-lg" data-add="${i}">Add to cart</button> <button class="btn btn-outline-dark btn-lg" data-view="${i}">Details</button></div></article>`).join('');



