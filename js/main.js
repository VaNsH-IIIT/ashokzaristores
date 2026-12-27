{
/* ================================================================
   Page content. Edit the lists below to change what the site shows.
   Figures, years and shade counts marked SAMPLE are placeholders.
   ================================================================ */

/* Products: [Hindi name, English name, photo, short line, details] */
const products = [
  ['मेटैलिक धागा', 'Metallic Yarn (ST type)', 'p-metallic', 'Mirror-gloss metallic yarn for sarees, lehengas and lace.', ['Viscose / polyester core', '120D · 150D', '200+ shades']],
  ['ज़री कसाब', 'Zari Kasab', 'p-kasab', 'Traditional kasab for brocade, buta and border work.', ['Gold & silver', 'Classic finish', 'Handloom & powerloom']],
  ['टू-प्लाई ज़री', '2-Ply Zari', 'p-2ply', 'A strong two-ply twist that runs smoothly on the loom.', ['2-ply twist', 'High durability', 'Anti-tangle']],
  ['40 कटान धागा', '40 Katan Thread', 'p-katan', 'Even 40 katan thread for clean, smooth stitching.', ['High tensile', 'Low lint', 'Uniform build']],
  ['ल्यूरेक्स धागा', 'Lurex & Nylon Yarn', 'p-lurex', 'Light shimmer for dupattas, suits and fashion fabric.', ['Nylon core', 'Lurex wrap', 'Lightweight']],
  ['एंटीक कसाब', 'Antique Kasab', 'p-antique', 'A soft old-gold tone for bridal and heritage sarees.', ['Antique tone', 'Tarnish-resistant', 'Handloom friendly']]
];

/* Figures strip — SAMPLE numbers except the year */
const stats = [
  ['60+', 'years in the trade', 'Since 1962'],
  ['800+', 'shades in stock', 'Ready to dispatch'],
  ['1,200+', 'business buyers', 'Weavers, saree houses, traders'],
  ['20+', 'cities served', 'Across India']
];

/* Timeline — SAMPLE milestones except 1962 */
const timeline = [
  ['1962', 'The shop opens', 'A small zari shop near Senpura Maidan, Chetganj, supplying kasab to local handloom weavers.'],
  ['1992', 'Metallic yarn added', 'The range grows to metallic and lurex yarn as powerloom units spread across Banaras.'],
  ['2008', 'Next generation', 'The family’s next generation joins and starts supplying saree houses beyond Varanasi.'],
  ['2016', 'Ideal Zari range', 'Ideal Zari, Surat becomes our main supplier: their full range under one roof.'],
  ['Today', 'Across India', 'Ready stock in hundreds of shades, dispatched to weavers and traders in 20+ cities.']
];

/* "Zari we stock" photos: [file, description] */
const gallery = [
  ['stock-2', 'Shelves of zari cones in many colours'],
  ['stock-3', 'Long shelves of metallic zari spools'],
  ['stock-4', 'Gold, silver and copper zari spools on shelves'],
  ['stock-1', 'Rows of copper-gold zari cones'],
  ['stock-5', 'Shelves of zari spools sorted by shade']
];

const promise = [
  ['रंग', 'Colour', 'Hundreds of shades in stock, matched from one lot to the next.'],
  ['भरोसा', 'Trust', 'Honest weight, clear rates and proper GST billing, every time.'],
  ['समय', 'On time', 'Ready stock and quick dispatch, in Varanasi and across India.']
];

const $ = id => document.getElementById(id);

$('products').innerHTML = products.map(([h, e, img, d, tags], i) => `
<article class="card">
  <img src="assets/img/${img}.webp" width="640" height="640" alt="${e} cones" loading="lazy">
  <div class="cb">
    <h3 class="nm"><span class="en">${e}</span></h3>
    <p class="d">${d}</p>
    <ul class="tags">${tags.map(t => `<li>${t}</li>`).join('')}</ul>
    <a class="ask" href="#enquiry" data-product="${i}">Enquire about this →</a>
  </div>
</article>`).join('');

$('stats').innerHTML = stats.map(([n, l, s]) =>
  `<div><div class="n">${n}</div><div class="l">${l}</div><div class="s">${s}</div></div>`).join('');

$('timeline').innerHTML = timeline.map(([y, t, d]) =>
  `<li><span class="yr">${y}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('');

$('gallery').innerHTML = gallery.map(([f, alt]) =>
  `<figure><img src="assets/img/${f}.webp" width="900" height="675" alt="${alt}" loading="lazy"></figure>`).join('');

$('promise').innerHTML = promise.map(([h, e, d]) =>
  `<div><div class="hi" lang="hi">${h}</div><p>${d}</p></div>`).join('');

/* Gallery arrows and keyboard */
const row = $('gallery');
const step = dir => row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
row.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });

/* ---- Shop details from js/config.js ---- */
const cfg = window.SITE_CONFIG || {};
const isReal = s => typeof s === 'string' && s.trim() !== '' && !/x/i.test(s);
const waNumber = String(cfg.WHATSAPP_NUMBER || '').replace(/\D/g, '');
const waReal = isReal(cfg.WHATSAPP_NUMBER) && waNumber.length >= 8;
const waLink = text => 'https://wa.me/' + waNumber + (text ? '?text=' + encodeURIComponent(text) : '');
const external = (a, href) => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; };

document.querySelectorAll('[data-wa]').forEach(a => {
  if (waReal) external(a, waLink(cfg.WHATSAPP_MESSAGE)); else a.href = '#contact';
});

const setText = (id, value) => { const node = $(id); if (node && value) node.textContent = value; };
setText('cfg-address', cfg.ADDRESS);
setText('cfg-hours', cfg.HOURS);
setText('cfg-phone', cfg.PHONE_DISPLAY);
const phone = $('cfg-phone');
if (phone) {
  const tel = String(cfg.PHONE_DISPLAY || '').replace(/[^\d+]/g, '');
  phone.href = isReal(cfg.PHONE_DISPLAY) && tel.replace(/\D/g, '').length >= 8 ? 'tel:' + tel : '#contact';
}

const mapsOk = /^https?:\/\//i.test(String(cfg.MAPS_URL || '').trim());
for (const id of ['cfg-directions', 'cfg-map']) {
  const a = $(id);
  if (a) { if (mapsOk) external(a, cfg.MAPS_URL.trim()); else a.href = '#contact'; }
}

const frame = $('cfg-mapframe');
const mq = String(cfg.MAP_EMBED_QUERY || '').trim();
if (frame && mq) frame.src = /^https:\/\/www\.google\.com\/maps\/embed/i.test(mq) ? mq : 'https://www.google.com/maps?q=' + encodeURIComponent(mq) + '&z=16&output=embed';

/* ---- Enquiry form -> WhatsApp ---- */
const sel = $('f-product');
sel.innerHTML = '<option value="">Choose a product</option>' +
  products.map(p => `<option>${p[1]}</option>`).join('') +
  '<option>Several products / bulk assortment</option><option>Something else</option>';

document.querySelectorAll('[data-product]').forEach(a => a.addEventListener('click', () => {
  sel.value = products[+a.dataset.product][1];
}));

$('enq').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const err = $('f-err');
  if (!v('f-name') || !v('f-product')) {
    err.textContent = 'Please add your name and choose a product.';
    (v('f-name') ? sel : $('f-name')).focus();
    return;
  }
  err.textContent = '';
  const lines = [
    'Namaste, I found Ashok Zari Stores on your website.',
    '',
    'Name: ' + v('f-name'),
    v('f-firm') && 'Business: ' + v('f-firm'),
    v('f-city') && 'City: ' + v('f-city'),
    'Product: ' + v('f-product'),
    v('f-qty') && 'Quantity: ' + v('f-qty'),
    v('f-msg') && 'Message: ' + v('f-msg')
  ].filter(x => x !== '' && x !== false && x !== undefined);
  const url = waLink(lines.join('\n'));
  $('f-link').href = url;
  $('f-done').hidden = false;
  if (waReal) { try { window.open(url, '_blank', 'noopener'); } catch (_) { /* the link below still works */ } }
});

/* ---- Side menu (phones) ---- */
const menuBtn = $('menu-btn'), drawer = $('drawer'), scrim = $('scrim');
const setMenu = open => {
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  drawer.setAttribute('aria-hidden', String(!open));
  if (open) drawer.querySelector('.dr-nav a').focus(); else menuBtn.focus({ preventScroll: true });
};
menuBtn.addEventListener('click', () => setMenu(true));
$('dr-close').addEventListener('click', () => setMenu(false));
scrim.addEventListener('click', () => setMenu(false));
drawer.querySelectorAll('.dr-nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false); });
}
