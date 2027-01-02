/* Shop mega menu. Built from GROUPS and PRODUCTS in products.js */
(() => {
  const link = document.querySelector('#menu a[href="shop.html"]');
  if (!link) return;
  const cols = GROUPS.map((g, n) => {
    const list = PRODUCTS.map((p, i) => ({ ...p, i })).filter(p => p.group === n);
    return `<button type="button" class="mega-tab" aria-expanded="false" aria-controls="pane${n}">${g}<small>${list.length} products</small></button>
<div class="mega-pane" id="pane${n}"><div class="mega-head"><strong>${g}</strong><a href="shop.html?cat=${n}">View category</a></div><ul>${list.map(p =>
      `<li><a href="product.html?id=${p.i}"><img src="img/m${p.i}.webp" alt="" loading="lazy"><span>${p.name}<small lang="ta">${p.tamil}</small><b>${p.price ? '₹' + p.price + ' / ' + p.weight + ' g' : 'Price on WhatsApp'}</b></span></a></li>`).join('')}</ul></div>`;
  }).join('');
  link.insertAdjacentHTML('afterend', `<button type="button" class="mega-btn" aria-expanded="false" aria-controls="mega" aria-label="Show shop categories">▾</button><div class="mega" id="mega" hidden><div class="container mega-grid">${cols}</div><a class="mega-foot" href="shop.html">View all products</a></div>`);

  const btn = link.nextElementSibling, panel = btn.nextElementSibling, header = document.querySelector('.top');
  const wide = matchMedia('(min-width:992px)');
  let timer;
  const set = open => { clearTimeout(timer); panel.hidden = !open; btn.setAttribute('aria-expanded', open); };
  const tabs = [...panel.querySelectorAll('.mega-tab')];
  const pick = t => tabs.forEach(x => {
    x.setAttribute('aria-expanded', x === t);
    x.nextElementSibling.classList.toggle('on', x === t);
  });
  const layout = () => { set(false); pick(wide.matches ? tabs[0] : null); };
  layout();
  tabs.forEach(t => {
    t.addEventListener('pointerenter', e => { if (wide.matches && e.pointerType === 'mouse') pick(t); });
    t.addEventListener('focus', () => { if (wide.matches) pick(t); });
    t.addEventListener('click', () => pick(!wide.matches && t.getAttribute('aria-expanded') === 'true' ? null : t));
  });
  wide.addEventListener('change', layout);
  btn.addEventListener('click', e => { e.stopPropagation(); set((wide.matches && e.pointerType === 'mouse') || panel.hidden); });
  const hover = el => {
    el.addEventListener('pointerenter', e => { if (wide.matches && e.pointerType === 'mouse') set(true); });
    el.addEventListener('pointerleave', e => { if (wide.matches && e.pointerType === 'mouse') timer = setTimeout(() => set(false), 300); });
  };
  [link, btn, panel].forEach(hover);
  document.addEventListener('click', e => { if (!header.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { set(false); btn.focus(); } });

  /* shop.html?cat=N opens that category */
  const n = new URLSearchParams(location.search).get('cat');
  if (n !== null && GROUPS[n] && typeof grid === 'function') { range = GROUPS[n]; grid(); }
})();
