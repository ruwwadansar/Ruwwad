/* =========================================================
   RUWWAD — HOME PAGE SCROLL STORY (index.html only)
   Everything on the pinned stage is driven by scroll
   position: line art draws itself, fills in, and the page
   turns from paper to night. Edit the timings in update().
   ========================================================= */
(() => {
  const $ = s => document.querySelector(s);
  const el = id => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const ease = t => t * t * (3 - 2 * t);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mk = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const INK = [10, 26, 69], CREAM = [245, 240, 225];
  const mix = f => INK.map((v, i) => Math.round(v + (CREAM[i] - v) * f));
  const rgb = f => `rgb(${mix(f).join(',')})`;
  const dr = (e, t) => { e.style.strokeDashoffset = (1 - t).toFixed(4); e.style.visibility = t <= .002 ? 'hidden' : 'visible'; };

  const stage = el('stage'), svg = el('svg'), journey = el('journey');
  if (!stage || !svg || !journey) return;

  /* ---------- build the college facade (Arabic college arches) ---------- */
  const Cfill = el('Cfill'), Cout = el('Cout'), Cdet = el('Cdet'), C = el('C');
  const arch = (cx, base, h, w) => {
    const top = base - h, sh = top + w * .6;
    return `M${cx - w / 2} ${base} V${sh} Q${cx - w / 2} ${top + 8} ${cx} ${top} Q${cx + w / 2} ${top + 8} ${cx + w / 2} ${sh} V${base}`;
  };
  const rect = (x, y, w, h) => mk('rect', { x, y, width: w, height: h, class: 'fillink' }, Cfill);
  const fillPath = d => mk('path', { d, class: 'fillink' }, Cfill);
  [[280, 270, 240, 200], [108, 350, 172, 120], [520, 350, 172, 120], [72, 235, 36, 235], [692, 235, 36, 235]].forEach(r => rect(...r));
  fillPath('M300 270 A100 100 0 0 1 500 270 Z');
  fillPath('M72 235 Q90 225 90 172 Q90 225 108 235 Z');
  fillPath('M692 235 Q710 225 710 172 Q710 225 728 235 Z');
  mk('circle', { cx: 400, cy: 132, r: 7, class: 'fillink' }, Cfill);

  const outs = [], dets = [];
  [
    'M20 470 H780', 'M280 470 V270 H520 V470', 'M108 470 V350 H280', 'M520 350 H692 V470',
    'M72 470 V235 H108 V470', 'M692 470 V235 H728 V470',
    'M300 270 A100 100 0 0 1 500 270', 'M72 235 Q90 225 90 172 Q90 225 108 235',
    'M692 235 Q710 225 710 172 Q710 225 728 235', 'M400 170 V140', 'M90 172 V150', 'M710 172 V150'
  ].forEach(d => outs.push(mk('path', { d, class: 'draw', pathLength: 1 }, Cout)));
  [
    'M350 470 V372 Q350 322 400 292 Q450 322 450 372 V470',
    'M400 170 C350 190 330 230 330 270', 'M400 170 C450 190 470 230 470 270',
    arch(148, 440, 70, 28), arch(194, 440, 70, 28), arch(240, 440, 70, 28),
    arch(560, 440, 70, 28), arch(606, 440, 70, 28), arch(652, 440, 70, 28),
    arch(90, 330, 46, 16), arch(710, 330, 46, 16), arch(314, 440, 80, 24), arch(486, 440, 80, 24),
    'M66 300 H114', 'M686 300 H734'
  ].forEach(d => dets.push(mk('path', { d, class: 'det', pathLength: 1 }, Cdet)));

  /* ---------- rings ---------- */
  const ringG = el('rings'), rings = [];
  for (let i = 0; i < 7; i++) {
    rings.push(mk('circle', { cx: 400, cy: 330, class: 'ring', 'stroke-width': (3.2 - i * .3).toFixed(1), opacity: 0 }, ringG));
  }

  /* ---------- elements ---------- */
  const mtn = el('mtn'), mtnPlace = el('mtnPlace'), mtnExit = el('mtnExit');
  const mOut = el('mOut'), mBack = el('mBack'), mCapOut = el('mCapOut');
  const mF = [el('mF1'), el('mF2'), el('mF3')];
  const mFill = el('mFill'), mCapFill = el('mCapFill');
  const trail = el('trail'), flag = el('flag');
  const moonC = el('moonC'), moonGlowC = el('moonGlowC');
  const Q = el('Q'), subject = el('subject'), halo = el('halo');
  const quads = [
    { g: el('qRed'), dx: 0, dy: -1, fill: '#ef5350' },
    { g: el('qBlue'), dx: 1, dy: 0, fill: '#3978e8' },
    { g: el('qGreen'), dx: 0, dy: 1, fill: '#21a675' },
    { g: el('qWhite'), dx: -1, dy: 0, fill: '#aab4c8' }
  ];
  const copies = [...document.querySelectorAll('.c')];
  const dots = [...document.querySelectorAll('#steps li')];
  const word = el('word'), arword = el('arword');
  const WIN = [[0, .25], [.27, .5], [.53, .755], [.775, 1.01]];

  let W = 0, H = 0, intro = reduce ? .12 : 0, darkNow = 0;

  function layout() {
    W = stage.clientWidth; H = stage.clientHeight;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const mobile = W < 900;
    const hs = mobile ? Math.max(H * .5 / 600, W * .8 / 760) : Math.min(W / 1000, H * .95 / 600);
    const px = mobile ? W / 2 : W * .72;
    mtnPlace.setAttribute('transform', `translate(${(px - 680 * hs).toFixed(1)} ${(H - 600 * hs).toFixed(1)}) scale(${hs.toFixed(4)})`);
    const k = mobile ? Math.min(W * .98 / 800, H * .5 / 600) : Math.min(W * .56 / 800, H * .88 / 600);
    const cx = mobile ? W / 2 : W * .72, cy = mobile ? H * .66 : H * .5;
    subject.setAttribute('transform', `translate(${(cx - 400 * k).toFixed(1)} ${(cy - 330 * k).toFixed(1)}) scale(${k.toFixed(4)})`);

    /* wordmark fits the screen */
    const f = el('fstage');
    if (word && f) {
      word.style.fontSize = '100px';
      const target = (f.clientWidth - 32) * .9;
      word.style.fontSize = Math.min(340, 100 * target / word.offsetWidth).toFixed(1) + 'px';
    }
    update();
  }

  function update() {
    const total = journey.offsetHeight - stage.offsetHeight;
    const hd = parseFloat(getComputedStyle(stage).top) || 0;
    const p = clamp((hd - journey.getBoundingClientRect().top) / total, 0, 1);
    const pe = Math.max(p, intro);

    /* 1. mountain: draws, fills navy, trail climbs, flag rises */
    dr(mOut, seg(pe, 0, .1)); dr(mBack, seg(pe, 0, .07)); dr(moonC, seg(pe, 0, .06)); dr(mCapOut, seg(pe, .07, .12));
    dr(mF[0], seg(pe, .06, .12)); dr(mF[1], seg(pe, .07, .13)); dr(mF[2], seg(pe, .08, .14));
    const fm = seg(p, .1, .2);
    mFill.setAttribute('opacity', fm);
    mCapFill.setAttribute('opacity', seg(p, .14, .22));
    mtn.style.setProperty('--md', rgb(fm));
    moonC.setAttribute('fill-opacity', seg(p, .04, .14));
    const moonY = 150 - 30 * ease(seg(p, 0, .22));
    moonC.setAttribute('cx', 880); moonC.setAttribute('cy', moonY); moonGlowC.setAttribute('cx', 880); moonGlowC.setAttribute('cy', moonY);
    moonGlowC.setAttribute('opacity', seg(p, .03, .18));
    dr(trail, seg(p, .13, .23));
    const fl = ease(seg(p, .22, .26));
    flag.style.transform = `scale(${fl.toFixed(3)})`;
    flag.style.opacity = fl;
    const ex = ease(seg(p, .26, .35));
    mtnExit.setAttribute('transform', `translate(0 ${(ex * 240).toFixed(1)})`);
    mtnExit.setAttribute('opacity', 1 - ex);

    /* 2. college arches */
    C.setAttribute('opacity', seg(p, .27, .285) * (1 - ease(seg(p, .49, .54))));
    outs.forEach((o, i) => dr(o, seg(p, .27 + i * .004, .34 + i * .004)));
    dets.forEach((d, i) => dr(d, seg(p, .33 + i * .003, .4 + i * .003)));
    const fc = seg(p, .39, .47);
    Cfill.setAttribute('opacity', fc);
    C.style.setProperty('--d', rgb(fc));

    /* 3. four groups join */
    Q.setAttribute('opacity', seg(p, .5, .53));
    const merge = ease(seg(p, .6, .72));
    const off = 125 - 85 * merge;
    quads.forEach((q, i) => {
      q.g.setAttribute('transform', `translate(${400 + q.dx * off} ${330 + q.dy * off})`);
      const c = q.g.querySelector('.gcircle');
      dr(c, seg(p, .51 + i * .015, .58 + i * .015));
      c.style.fillOpacity = (.22 * seg(p, .56, .62)).toFixed(3);
      c.style.fill = q.fill;
      q.g.querySelector('text').style.opacity = (seg(p, .54, .58) * (1 - seg(p, .6, .65))).toFixed(2);
    });
    const shrink = 1 - .1 * seg(p, .8, 1);
    Q.style.transformBox = 'fill-box';
    Q.setAttribute('transform', `translate(400 330) scale(${shrink.toFixed(3)}) translate(-400 -330)`);

    /* 4. rings + night */
    const u = seg(p, .78, 1);
    rings.forEach((c, i) => {
      const v = clamp(u * 1.5 - i * .11, 0, 1);
      c.setAttribute('r', (110 + v * 560).toFixed(1));
      c.setAttribute('opacity', (Math.sin(Math.PI * v) * .8).toFixed(3));
    });
    const dark = ease(seg(p, .78, .93));
    darkNow = dark;
    stage.style.setProperty('--dark', dark.toFixed(3));
    halo.setAttribute('opacity', dark * seg(p, .84, .98));

    /* copy blocks */
    copies.forEach((c, i) => {
      const [a, b] = WIN[i];
      const inn = i === 0 ? 1 : ease(seg(p, a, a + .035)), out = i === 3 ? 0 : ease(seg(p, b - .035, b));
      const o = inn * (1 - out);
      c.style.opacity = o.toFixed(3);
      c.style.visibility = o < .01 ? 'hidden' : 'visible';
      c.style.transform = `translateY(${((1 - inn) * 28 - out * 28).toFixed(1)}px)`;
    });
    const act = p < .26 ? 0 : p < .515 ? 1 : p < .765 ? 2 : 3;
    dots.forEach((d, i) => d.classList.toggle('on', i === act));
    const hint = el('hint');
    if (hint) { hint.style.opacity = 1 - seg(p, 0, .03); hint.style.visibility = p > .04 ? 'hidden' : 'visible'; }

    /* finale wordmark */
    const fin = el('finale'), fs = el('fstage');
    if (fin && fs) {
      const ft = fin.offsetHeight - fs.offsetHeight;
      const f = clamp((hd - fin.getBoundingClientRect().top) / ft, 0, 1), fe = ease(f);
      word.style.transform = `scale(${(.62 + .38 * fe).toFixed(3)})`;
      word.style.textShadow = `0 0 ${(14 + 90 * fe).toFixed(0)}px rgba(140,100,255,${(.25 + .6 * fe).toFixed(2)}), 0 0 ${(4 + 18 * fe).toFixed(0)}px rgba(210,190,255,${(.2 + .5 * fe).toFixed(2)})`;
      arword.style.opacity = seg(f, .2, .55).toFixed(2);
      arword.style.transform = `translateY(${((1 - seg(f, .2, .55)) * 20).toFixed(1)}px)`;
      el('fsub').style.opacity = seg(f, .4, .75).toFixed(2);
      const sr = el('sunrise');
      sr.style.transform = `translateY(${((1 - fe) * 46).toFixed(1)}vh) scale(${(.6 + .5 * fe).toFixed(3)})`;
      sr.style.opacity = (.35 + .65 * fe).toFixed(2);
    }
    headerTone();
  }

  /* header goes dark while over a dark section */
  const header = $('.header');
  function headerTone() {
    if (!header) return;
    const y = header.getBoundingClientRect().bottom + 2;
    let dark = false;
    for (const z of document.querySelectorAll('[data-zone]')) {
      const r = z.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) { dark = z.dataset.zone === 'dark' || (z.dataset.zone === 'journey' && darkNow > .5); break; }
    }
    header.classList.toggle('dark', dark);
  }

  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  layout();
  if (!reduce) {
    const t0 = performance.now();
    const tick = now => { const t = clamp((now - t0) / 2200, 0, 1); intro = .1 * ease(t); update(); if (t < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
})();
