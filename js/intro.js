/* Opening intro: warp threads appear, a shuttle crosses the screen and the
   name is woven in behind it; the weft thread then draws in to the ─◇─
   ornament, "Since 1975" appears, and the screen dissolves into the site.
   Tap or Esc skips. */
(() => {
  const box = document.getElementById('azs-intro');
  if (!box || document.documentElement.classList.contains('no-intro')) { box?.remove(); return; }
  const nm = box.querySelector('.nm'), gap = box.querySelector('.gap');
  const weft = box.querySelector('.weft'), knot = box.querySelector('.knot'), sh = box.querySelector('.shuttle');
  let done = false;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function dismiss() {
    if (done) return; done = true;
    timers.forEach(clearTimeout);
    box.classList.add('out');
    setTimeout(() => box.remove(), 650);
  }
  box.addEventListener('click', dismiss);
  addEventListener('keydown', e => { if (e.key === 'Escape') dismiss(); });

  function weave() {
    if (done) return;
    const W = innerWidth, r = nm.getBoundingClientRect(), g = gap.getBoundingClientRect();
    const y = g.top + g.height / 2, cx = r.left + r.width / 2;
    const SW = 84, x0 = -SW, x1 = W + SW, dur = 1350;
    const ease = t => -(Math.cos(Math.PI * t) - 1) / 2;
    sh.style.top = (y - 8.5) + 'px';
    weft.style.top = (y - 0.7) + 'px';
    knot.style.top = y + 'px'; knot.style.left = cx + 'px';
    let t0 = null;
    const step = now => {
      if (done) return;
      t0 ??= now;
      const raw = Math.min((now - t0) / dur, 1), x = x0 + (x1 - x0) * ease(raw);
      sh.style.transform = `translateX(${x - SW / 2}px)`;
      weft.style.width = Math.max(0, x - SW / 2 + 6) + 'px';
      nm.style.setProperty('--p', Math.max(-12, Math.min(112, (x - r.left) / r.width * 100)) + '%');
      if (raw < 1) return requestAnimationFrame(step);
      // thread settles into the ornament under the name
      const half = Math.min(90, r.width * 0.28);
      box.classList.add('tied');
      requestAnimationFrame(() => { weft.style.left = (cx - half) + 'px'; weft.style.width = (half * 2) + 'px'; });
      later(dismiss, 1250);
    };
    requestAnimationFrame(step);
  }

  requestAnimationFrame(() => box.classList.add('show'));
  // start once the display font is in (at most 900 ms), so positions match the real name
  const fontsIn = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]) : Promise.resolve();
  Promise.all([fontsIn, new Promise(r => setTimeout(r, 450))]).then(weave);
  later(dismiss, 6000); // safety net
})();
