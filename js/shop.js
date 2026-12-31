(()=>{
const $=id=>document.getElementById(id),money=v=>v?'₹'+v:'Price on WhatsApp';
let c={};try{c=JSON.parse(localStorage.getItem('atc4'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('atc4',JSON.stringify(c))}catch(e){}if($('count'))$('count').textContent=items().reduce((a,x)=>a+x[1],0)};
const items=()=>Object.entries(c).filter(([i])=>P[i]);
/* details from the pack labels: ingredients, use */
const D={0:['Kasturi manjal, vangala manjal, virali manjal','For face and skin care.'],
1:[P[1][5],'For hair care.'],
2:['White turmeric, green gram, vetiver, korai kilangu, chana dal, hibiscus flower, multani mitti, kasturi turmeric, orange peel, neem leaves, avaram flower, rose petals, magilam flower, basil, babchi seed, calamus, nutmeg, kuppaimeni, holy basil, Indian sarsaparilla, marjoram','Home-made 21 herb bath powder.'],
3:[P[3][5],'For ½ kg chicken, mix 50 g masala with salt and lemon juice. Rest 30 minutes, then fry in a little oil until golden and cooked through. Suits veg and non-veg.'],
4:[P[4][5],'For paneer butter masala at home.'],
5:[P[5][5],'Perfect for all veg and non-veg gravies.']};
const img=i=>`img/m${i}.webp`;
const card=(q,k)=>`<div class="mc"><a href="product.html?id=${k}"><img src="${img(k)}" alt="${q[0]} pack"><span>${q[0]}</span></a><b>${money(q[3])}</b><button type="button" class="btn btn-sm btn-main" data-q="${k}" data-n="1">Add to cart</button></div>`;
if($('pd')){let i=+new URLSearchParams(location.search).get('id')||0;if(!P[i])i=0;const p=P[i],d=D[i],food=i<3?'Herbal personal care':'Instant cooking masalas';
document.title=p[0]+' | Atchayam Foods';
const pics=[img(i),...(i==1?[]:[`img/d${i}.webp`]),...[0,1,2].map(k=>`img/i${i}${k}.webp`)];
const points=i<3?['Home-made in Madurai','For external use only','Do a patch test on your inner arm a day before first use']:['Home-made in Madurai','For everyday home cooking','Check the ingredient list if you have a food allergy'];
const tips={0:['Mix a little with water or rose water into a paste','Apply thinly, avoiding the eyes','Rinse before it dries hard'],1:['Mix with warm water into a paste','Massage gently into wet scalp and hair','Keep out of the eyes and rinse well'],2:['Mix with water to make a paste','Dry skin: try curd instead of water','Scrub gently, then rinse']};
const rows=[['Brand','Atchayam Foods'],['Category',food],['Net weight',p[2]+' g'],['Form','Powder'],['Made in','Madurai, Tamil Nadu'],['FSSAI licence',i<3?'':'22423574000132'],['Manufacturer','116, 3rd Street, Sammattipuram, Madurai 625016']].filter(r=>r[1]);
$('pd').innerHTML=`<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><a href="index.html#shop">Shop</a><a href="index.html#shop">${food}</a><span>${p[0]}</span></nav>
<div class="pgrid"><div class="gal"><div class="thumbs">${pics.map(x=>`<button type="button"><img src="${x}" alt="View photo"></button>`).join('')}</div><img class="shot" id="shot" src="${pics[0]}" alt="${p[0]}"></div>
<div><h1>${p[0]}</h1><p lang="ta" class="fs-4">${p[1]}</p><p class="fs-3 fw-bold border-top pt-2">${money(p[3])} <small class="fs-6 fw-normal">/ ${p[2]} g</small></p><h3>About this item</h3><p>${d[1]}</p><ul>${points.map(x=>`<li>${x}</li>`).join('')}</ul></div>
<aside class="panel buybox"><b class="fs-4">${money(p[3])}</b><p class="small">Delivery in India, 3–7 working days after dispatch.</p><label>Quantity<select class="form-select" id="n">${[1,2,3,4,5,6,8,10].map(n=>`<option>${n}</option>`).join('')}</select></label><button class="btn btn-main w-100" id="put">Add to cart</button><button class="btn btn-gold w-100" id="buy">Buy now</button><a class="btn btn-wa w-100" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('I want to order '+p[0])}">Order on WhatsApp</a></aside></div>
<div class="info2"><section class="panel"><h3>Product details</h3><table class="table">${rows.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table></section>
<section class="panel"><h3>How to use</h3>${i<3?`<ol>${tips[i].map(x=>`<li>${x}</li>`).join('')}</ol>`:`<p>${d[1]}</p>`}<h3>Storage</h3><p>Keep in an airtight container in a cool, dry place. Always use a dry spoon.</p></section>
<section class="panel"><h3>Ingredients</h3><ul class="ing-list">${d[0].split(', ').map(x=>`<li>${x}</li>`).join('')}</ul></section>
<section class="panel"><h3>Delivery and returns</h3><p>Sent by courier within India. Report a damaged or wrong product within 3–5 days with photos or video. Change of mind is not accepted.</p></section></div>
<h3 class="mt-4">Related products</h3><div class="more">${P.map((q,k)=>k==i?'':card(q,k)).join('')}</div>`;
document.querySelectorAll('.thumbs button').forEach(t=>t.onclick=()=>$('shot').src=t.firstChild.getAttribute('src'));
const put=()=>{c[i]=(c[i]||0)+ +$('n').value;save()};
$('put').onclick=e=>{put();e.target.textContent='Added to cart ✓'};$('buy').onclick=()=>{put();location.href='cart.html'}}
function list(){if(!$('clist'))return;let t=0,n=0,ask=0;
$('clist').innerHTML=items().map(([i,q])=>{const p=P[i];n+=q;t+=(p[3]||0)*q;if(!p[3])ask++;return `<div class="line"><a href="product.html?id=${i}"><img src="${img(i)}" alt="${p[0]} pack"></a><div><a href="product.html?id=${i}"><b class="fs-5">${p[0]}</b></a><div lang="ta">${p[1]}</div><small>${p[2]} g · Home-made</small><div class="qty"><button type="button" data-q="${i}" data-n="-1" aria-label="Remove one">−</button><span>${q}</span><button type="button" data-q="${i}" data-n="1" aria-label="Add one">+</button><button type="button" class="btn btn-sm btn-link" data-q="${i}" data-n="${-q}">Delete</button></div></div><b>${p[3]?'₹'+p[3]*q:'Price on WhatsApp'}</b></div>`}).join('')||'<p>Your cart is empty. Add a product below.</p>';
$('sum').innerHTML=`<p>Items: <b>${n}</b></p><p>Priced items: <b>₹${t}</b></p>${ask?`<p>${ask} product(s) priced on WhatsApp</p>`:''}<p>Shipping: confirmed when you order</p><p class="fw-bold fs-5 border-top pt-2">Subtotal ₹${t}${ask?' + unpriced items':''}</p>`;
$('also').innerHTML=P.map((q,k)=>c[k]?'':card(q,k)).join('')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const i=b.dataset.q;c[i]=(c[i]||0)+ +b.dataset.n;if(c[i]<1)delete c[i];save();list()});
function chosen(f){return f.dataset.src==='cart'?items().map(([i,q])=>[P[i][0],q]):[...f.querySelectorAll('.prow')].map(r=>[P[r.children[0].value]?.[0],+r.children[1].value]).filter(x=>x[0]&&x[1]>0)}
function message(f){const d=new FormData(f),v=k=>d.get(k)||'…';return `New order\n${chosen(f).map(x=>x[1]+' x '+x[0]).join('\n')||'(choose products)'}\n\nName: ${v('name')}\nEmail: ${v('email')}\nMobile: +91 ${v('mobile')}\nAddress: ${v('address')}`}
document.querySelectorAll('.oform').forEach(f=>{const pv=()=>{if($('art')){const on=[...f.querySelectorAll('.prow select')].map(x=>x.value);$('art').querySelectorAll('img').forEach(m=>m.classList.toggle('pick',on.includes(m.dataset.i)))}};
if(f.dataset.src==='rows'){const add=()=>{$('rows').insertAdjacentHTML('beforeend',`<div class="prow"><select class="form-select" aria-label="Product"><option value="">Choose a product</option>${P.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('')}</select><input class="form-control" type="number" min="1" value="1" aria-label="Quantity"></div>`);pv()};$('addrow').onclick=add;add();f.oninput=pv}
f.onsubmit=e=>{e.preventDefault();const m=f.querySelector('.msg');if(!chosen(f).length){m.textContent='Choose at least one product.';return}window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message(f))}`,'_blank');m.textContent='WhatsApp opened. Press send there to place the order.'}});
if($('grid')){grid();draw();document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b){e.stopPropagation();location.href='product.html?id='+b.dataset.view}},true)}else save();
list();if($('year'))$('year').textContent=new Date().getFullYear();
})();
