/* Page effects: gold thread, shimmer, woven strips, card motion, count-up,
   timeline thread, small touches. Runs after main.js. */
{
const body = document.body;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/* run fn once when an element becomes visible */
const once = (els, fn, threshold = 0.3) => {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); }
  }), { threshold });
  els.forEach(el => io.observe(el));
};

/* ---------- shimmer on headings ---------- */
const shineEls = $$('.h2 .hi, .quote .hi, .contact h2 .hi, .promise .hi');
shineEls.forEach(el => el.classList.add('shine-t'));
once(shineEls, el => el.classList.add('shine'), 0.6);

/* ---------- woven strips ---------- */
['#about', '.quote', '#contact'].forEach(sel => {
  const s = $(sel); if (!s) return;
  const d = document.createElement('div'); d.className = 'weave armed'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i><i></i>';
  s.before(d);
});
once($$('.weave'), el => el.classList.add('in'), 0.5);

/* ---------- product cards ---------- */
const cards = $$('.card');
cards.forEach(c => {
  const img = c.querySelector('img'); if (!img) return;
  const pic = document.createElement('div'); pic.className = 'pic';
  img.before(pic); pic.append(img);
  pic.insertAdjacentHTML('beforeend', '<span class="sheen"></span>');
  c.classList.add('armed');
});
once(cards, c => c.classList.add('in'), 0.25);
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  cards.forEach(c => {
    c.addEventListener('pointermove', e => {
      if (still.matches) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-3px)`;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      c.classList.add('tilt');
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; c.classList.remove('tilt'); });
  });
}

/* ---------- figures count up ---------- */
const statBoxes = $$('.stats > div');
statBoxes.forEach(b => b.querySelector('.n')?.insertAdjacentHTML('afterend', '<span class="spool" aria-hidden="true"></span>'));
once(statBoxes, box => {
  const n = box.querySelector('.n'), sp = box.querySelector('.spool');
  if (!n || !sp) return;
  const text = n.textContent, m = text.match(/^([\d,]+)(.*)$/);
  if (!m || still.matches) { sp.style.setProperty('--p', 1); return; }
  const target = +m[1].replace(/,/g, ''), suf = m[2], t0 = performance.now(), dur = 1700;
  n.setAttribute('aria-label', text);
  const tick = now => {
    const p = clamp((now - t0) / dur), e = 1 - (1 - p) ** 3;
    n.textContent = Math.round(target * e).toLocaleString('en-IN') + suf;
    sp.style.setProperty('--p', e);
    if (p < 1) requestAnimationFrame(tick); else n.textContent = text;
  };
  sp.style.setProperty('--p', 0);
  requestAnimationFrame(tick);
}, 0.6);

/* ---------- small touches ---------- */
document.addEventListener('pointerdown', e => {
  if (still.matches) return;
  const b = e.target.closest('.btn, #enq button, .arrows button'); if (!b) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2;
  const sp = document.createElement('span'); sp.className = 'ripple';
  sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.append(sp); setTimeout(() => sp.remove(), 700);
});
once($$('.scroll-row figure'), f => f.classList.add('rise'), 0.2);

/* ---------- timeline thread ---------- */
const tl = $('.tl');
let fill = null, tlItems = [];
if (tl) {
  fill = document.createElement('span'); fill.className = 'tl-fill'; fill.setAttribute('aria-hidden', 'true');
  tl.append(fill);
  tlItems = $$('.tl li');
}

/* ---------- gold thread down the page ---------- */
const NS = 'http://www.w3.org/2000/svg';
const thread = document.createElementNS(NS, 'svg'); thread.id = 'fx-thread'; thread.setAttribute('aria-hidden', 'true');
body.append(thread);
let geo = null;
function buildThread() {
  const start = $('#about'), end = $('#contact');
  if (!start || !end) return;
  const docH = document.documentElement.scrollHeight;
  const narrow = innerWidth < 700;
  const x = narrow ? 7 : Math.max(10, start.getBoundingClientRect().left + scrollX - 26);
  const r = narrow ? 4 : 6;
  const y0 = start.getBoundingClientRect().top + scrollY + 8;
  const y1 = end.getBoundingClientRect().top + scrollY - 8;
  const anchors = $$('.h2, .about .label, .supplier .label, .owner .txt')
    .map(el => el.getBoundingClientRect().top + scrollY + 18)
    .filter(y => y > y0 + 30 && y < y1 - 30).sort((a, b) => a - b);
  let d = `M${x} ${y0}`, prev = y0, k = 0;
  for (const y of anchors) {
    const mid = (prev + y) / 2, sway = (k++ % 2 ? 1 : -1) * (narrow ? 3 : 6);
    d += `Q${x + sway} ${mid} ${x} ${y - r}`;
    d += `a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}m0 ${2 * r}`;
    prev = y + r;
  }
  d += `Q${x + 4} ${(prev + y1) / 2} ${x} ${y1}`;
  thread.setAttribute('width', document.documentElement.clientWidth);
  thread.setAttribute('height', docH);
  thread.style.height = docH + 'px';
  thread.innerHTML = `<path d="${d}" pathLength="1" stroke-dasharray="1 1"/>` +
    anchors.map(y => `<path class="knot" d="M${x} ${y - r - 5}l4 5-4 5-4-5z" data-y="${y}"/>`).join('');
  geo = { y0, y1, path: thread.querySelector('path'), knots: [...thread.querySelectorAll('.knot')] };
  onScroll();
}

/* ---------- on scroll: thread, timeline, header ---------- */
let ticking = false;
function onScroll() {
  ticking = false;
  const vh = innerHeight, sy = scrollY;
  body.classList.toggle('scrolled', sy > 40);
  if (geo) {
    const reach = sy + vh * 0.7;
    const p = still.matches ? 1 : clamp((reach - geo.y0) / (geo.y1 - geo.y0));
    geo.path.style.strokeDashoffset = 1 - p;
    geo.knots.forEach(kn => kn.classList.toggle('on', still.matches || +kn.dataset.y < reach));
  }
  if (tl) {
    const r = tl.getBoundingClientRect();
    const fp = still.matches ? 1 : clamp((vh * 0.65 - r.top) / r.height);
    const h = (r.height - 16) * fp;
    fill.style.height = h + 'px';
    tlItems.forEach(li => li.classList.toggle('lit', li.offsetTop + 12 <= h + 8));
  }
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
const rebuild = () => requestAnimationFrame(buildThread);
new ResizeObserver(rebuild).observe(body);
addEventListener('load', rebuild);
if (document.fonts) document.fonts.ready.then(rebuild);
buildThread();
}
