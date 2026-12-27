{
/* ---- Handloom scene: a wooden loom (top right) weaving a saree that flows out towards the bottom left ---- */
const svg = document.getElementById('loom');
const NS = 'http://www.w3.org/2000/svg';
const GOLD = '#E2C48C', WOOD = '#B98B5E', WOOD_D = '#8A6442', THREAD = '#EAD6AE';
const paisley = 'M0 10 C-6 6 -5 -4 3 -5 C8 -5 10 -1 8 3 C6 6 3 8 0 10 Z';
const FELL = 78, ZW = 44;                 /* fell line (u) and cloth height (z) */
const warpV = []; for (let v = 4; v <= 76; v += 2.4) warpV.push(v);

let U, V, Z, O, W = 0, H = 0, CL = 300, el = {};
const P = (u, v, z) => [O[0] + u * U[0] + v * V[0] + z * Z[0], O[1] + u * U[1] + v * V[1] + z * Z[1]];
const pt = a => a[0].toFixed(1) + ' ' + a[1].toFixed(1);
const seg = (a, b) => `M${pt(P(...a))}L${pt(P(...b))}`;

function layout() {
  W = svg.clientWidth; H = svg.clientHeight;
  if (!W || !H) return false;
  const wide = innerWidth >= 900;
  /* direction the cloth travels: from the loom towards the bottom left */
  const from = wide ? [0.80 * W, 0.34 * H] : [0.70 * W, 0.40 * H];
  const to = wide ? [0.30 * W, 1.12 * H] : [-0.06 * W, 1.02 * H];
  let dx = to[0] - from[0], dy = to[1] - from[1], len = Math.hypot(dx, dy);
  const u1 = [dx / len, dy / len];
  const v1 = [u1[1] * 0.8, -u1[0] * 0.8];       /* across the loom: right and down */
  const z1 = [0, -0.95];                        /* up */
  /* fit the loom's box into the top right corner */
  let xs = [], ys = [];
  for (const u of [0, 100]) for (const v of [-10, 90]) for (const z of [0, 92]) {
    xs.push(u * u1[0] + v * v1[0] + z * z1[0]); ys.push(u * u1[1] + v * v1[1] + z * z1[1]);
  }
  const bw = Math.max(...xs) - Math.min(...xs);
  const s = Math.min(wide ? Math.min(0.36 * W, 520) : 0.64 * W, wide ? 0.62 * H : 0.9 * H) / bw;
  U = [u1[0] * s, u1[1] * s]; V = [v1[0] * s, v1[1] * s]; Z = [z1[0] * s, z1[1] * s];
  const right = W - (wide ? 0.05 * W : 14), top = wide ? 0.06 * H : 10;
  O = [right - Math.max(...xs) * s, top - Math.min(...ys) * s];
  CL = len / s;
  return true;
}

function build() {
  if (!layout()) return;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const F = P(FELL, 40, ZW), far = P(FELL + CL * 1.05, 40, ZW);
  const sw = k => (k * Math.hypot(...U)).toFixed(1);
  const post = (u, v, c) => `<path d="${seg([u, v, 0], [u, v, 92])}" stroke="${c}" stroke-width="${sw(3.5)}" stroke-linecap="round"/>`;
  const clothPoly = [P(FELL, 4, ZW), P(FELL, 76, ZW), P(FELL + 2400, 76, ZW), P(FELL + 2400, 4, ZW)].map(pt).join(' ');
  svg.innerHTML = `
  <defs>
    <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="soft2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.6"/></filter>
    <linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="${F[0]}" y1="${F[1]}" x2="${far[0]}" y2="${far[1]}">
      <stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#fff" stop-opacity=".8"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <mask id="fadeMask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
    <pattern id="sari" patternUnits="userSpaceOnUse" width="72" height="26">
      <rect width="72" height="26" fill="#86283A"/>
      <rect width="4.6" height="26" fill="${GOLD}"/><rect x="67.4" width="4.6" height="26" fill="${GOLD}"/>
      <rect x="6" width=".8" height="26" fill="${GOLD}" opacity=".8"/><rect x="65.2" width=".8" height="26" fill="${GOLD}" opacity=".8"/>
      <path d="M1.3 6 L2.3 4 L3.3 6 L2.3 8 Z M1.3 19 L2.3 17 L3.3 19 L2.3 21 Z M68.7 6 L69.7 4 L70.7 6 L69.7 8 Z M68.7 19 L69.7 17 L70.7 19 L69.7 21 Z" fill="#86283A"/>
      <g fill="${GOLD}"><path transform="translate(24 6) scale(.55)" d="${paisley}"/><path transform="translate(48 6) scale(.55)" d="${paisley}"/><path transform="translate(36 19) scale(.55)" d="${paisley}"/>
      <circle cx="14" cy="19" r=".8"/><circle cx="58" cy="19" r=".8"/><circle cx="36" cy="7" r=".7"/></g>
    </pattern>
  </defs>
  <g opacity=".34" filter="url(#soft)" fill="none">
    ${post(0, -6, WOOD_D)}${post(0, 86, WOOD_D)}
    <path d="${seg([0, -6, 8], [100, -6, 8])}${seg([0, 86, 8], [100, 86, 8])}" stroke="${WOOD_D}" stroke-width="${sw(3)}"/>
    <path d="${seg([6, -6, 52], [6, 86, 52])}" stroke="${WOOD}" stroke-width="${sw(8)}" stroke-linecap="round"/>
    <path id="wa" stroke="${THREAD}" stroke-width=".8" stroke-opacity=".75"/>
    <path id="wb" stroke="${THREAD}" stroke-width=".8" stroke-opacity=".55"/>
    <path id="cords" stroke="${THREAD}" stroke-width=".7" stroke-opacity=".6"/>
    <path id="sa" stroke="${WOOD}" stroke-width="${sw(2.4)}" stroke-linecap="round"/>
    <path id="sb" stroke="${WOOD_D}" stroke-width="${sw(2.4)}" stroke-linecap="round"/>
  </g>
  <g mask="url(#fadeMask)" opacity=".42" filter="url(#soft2)">
    <polygon id="cloth" points="${clothPoly}" fill="url(#sari)"/>
  </g>
  <g opacity=".36" filter="url(#soft)" fill="none">
    <path id="weft" stroke="${GOLD}" stroke-width="1.2"/>
    <path id="swords" stroke="${WOOD}" stroke-width="${sw(2.2)}" stroke-linecap="round"/>
    <path id="reed" stroke="${WOOD}" stroke-width="${sw(3.2)}" stroke-linecap="round"/>
    <path id="shuttle" fill="${GOLD}" stroke="none"/>
    ${post(100, -6, WOOD)}${post(100, 86, WOOD)}
    <path d="${seg([96, -8, ZW - 1], [96, 88, ZW - 1])}" stroke="${WOOD}" stroke-width="${sw(5)}" stroke-linecap="round"/>
    <path d="${seg([0, -6, 92], [100, -6, 92])}${seg([0, 86, 92], [100, 86, 92])}" stroke="${WOOD}" stroke-width="${sw(3)}" stroke-linecap="round"/>
    <path d="${seg([52, -12, 92], [52, 92, 92])}${seg([72, -10, 92], [72, 90, 92])}" stroke="${WOOD}" stroke-width="${sw(3.4)}" stroke-linecap="round"/>
  </g>`;
  for (const id of ['wa', 'wb', 'cords', 'sa', 'sb', 'cloth', 'weft', 'swords', 'reed', 'shuttle']) el[id] = svg.querySelector('#' + id);
  el.pat = svg.querySelector('#sari');
  frame(performance.now());
}

const T = 3000, ease = t => t < .5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
const c01 = t => Math.max(0, Math.min(1, t));
function frame(now) {
  if (!el.wa) return;
  const cyc = now / T, k = Math.floor(cyc), p = cyc - k, flip = k % 2 ? -1 : 1;
  const open = p < .15 ? ease(p / .15) : p > .75 ? 1 - ease((p - .75) / .25) : 1;
  const sh = 5 * open * flip;
  const warp = (odd, dz) => warpV.filter((_, j) => j % 2 === odd)
    .map(v => `M${pt(P(6, v, 55))}L${pt(P(45, v, 48 + dz))}L${pt(P(FELL, v, ZW))}`).join('');
  el.wa.setAttribute('d', warp(0, sh)); el.wb.setAttribute('d', warp(1, -sh));
  el.sa.setAttribute('d', seg([43, -2, 48 + sh], [43, 82, 48 + sh]));
  el.sb.setAttribute('d', seg([47, -2, 48 - sh], [47, 82, 48 - sh]));
  el.cords.setAttribute('d', [[43, 4, sh], [43, 76, sh], [47, 4, -sh], [47, 76, -sh]].map(([u, v, d]) => seg([u, v, 48 + d], [52, v, 92])).join(''));
  /* shuttle crosses .15-.55 */
  const s = ease(c01((p - .15) / .4)), dir = k % 2 ? -1 : 1;
  const v = dir > 0 ? -14 + 108 * s : 94 - 108 * s;
  const c = P(FELL - 4, v, ZW + 1), a = P(FELL - 4, v - 6, ZW + 1), b = P(FELL - 4, v + 6, ZW + 1), up = P(FELL - 4, v, ZW + 2.4), dn = P(FELL - 4, v, ZW - .4);
  el.shuttle.setAttribute('d', `M${pt(a)}Q${pt(up)} ${pt(b)}Q${pt(dn)} ${pt(a)}Z`);
  el.shuttle.style.opacity = p > .13 && p < .58 ? 1 : 0;
  const vs = dir > 0 ? 4 : 76, ve = Math.max(4, Math.min(76, v));
  el.weft.setAttribute('d', p > .15 && p < .75 ? seg([FELL - 2, vs, ZW], [FELL - 2, ve, ZW]) : '');
  /* beater swings to the fell .55-.75 */
  const beat = p > .55 && p < .75 ? Math.sin(Math.PI * (p - .55) / .2) : 0;
  const ru = 68 + 9 * beat;
  el.reed.setAttribute('d', seg([ru, -4, ZW + 2], [ru, 84, ZW + 2]));
  el.swords.setAttribute('d', seg([72, -4, 92], [ru, -4, ZW + 2]) + seg([72, 84, 92], [ru, 84, ZW + 2]));
  /* cloth slides out a little with every beat */
  const adv = (k + (p > .65 ? ease(c01((p - .65) / .25)) : 0)) * 2.2;
  const o = P(0, 4, ZW);
  el.pat.setAttribute('patternTransform', `matrix(${V[0]} ${V[1]} ${U[0]} ${U[1]} ${o[0]} ${o[1]}) translate(0 ${(adv % 26).toFixed(2)})`);
}

const still = matchMedia('(prefers-reduced-motion: reduce)');
let raf = 0, visible = true;
function loop(now) { frame(now); raf = requestAnimationFrame(loop); }
function sync() {
  cancelAnimationFrame(raf); raf = 0;
  if (still.matches) { frame(T * .4); return; }
  if (visible) raf = requestAnimationFrame(loop);
}
build(); sync();
still.addEventListener('change', sync);
const heroObs = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
heroObs.observe(document.querySelector('.hero'));
const sizeObs = new ResizeObserver(() => { const w = svg.clientWidth, h = svg.clientHeight; if (w !== W || h !== H) { build(); sync(); } });
sizeObs.observe(svg);

}
