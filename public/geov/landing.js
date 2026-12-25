// The live picture on the GeoV landing page: GeoV's own "Cat on a hill" scene,
// drawn by GeoV's own style library (lib/geov-styles.js), and changed by whoever is looking at it.
(function () {
  'use strict';
  const { floor, sin, cos, PI } = Math;
  const FPS = 12, LOOP = 3;                          // the scene steps 12 times a second and comes round every 3 seconds
  const START = { look: 'paper', sky: '#2b3a78', cat: '#f08c4a', say: 'hello' };

  // how big to letter the sign: 60, as in the studio, and smaller only when a long word would run off the wood
  const wide = ch => /[W@]/.test(ch) ? 68 : /[mwM]/.test(ch) ? 60 : /[ilI1j.,!:;'|() ]/.test(ch) ? 26 : /[A-Z0-9]/.test(ch) ? 48 : 42;
  const signSize = say => Math.min(60, 60 * 284 / Math.max(1, [...say].reduce((sum, ch) => sum + wide(ch), 0)));

  // ---------- src/library/scenes/cat.js from GeoV Studio. g holds the brushes, t is seconds ----------
  function catOnAHill(g, t, LOOK, SKY, CAT, SAY) {
    const { look, page, blob, shape, path, words } = g;
    look(LOOK);
    const s = floor(t * 12) / 12, beat = s * PI / 1.5, sway = sin(beat * 2), shut = (s + 1.6) % 3 < 0.2;
    page(SKY);
    for (const [x, y] of [[70, 90], [128, 262], [352, 52], [520, 170], [596, 62], [880, 84], [985, 200], [1075, 70], [1225, 130]]) blob(x, y, 10, 10, '#fff0b8', { flat: true });
    const mx = 256 + 20 * sin(beat), my = 178 - 8 * cos(beat);
    blob(mx, my, 170, 170, '#ffdf6e'); blob(mx - 28, my - 25, 36, 30, '#eab94c'); blob(mx + 36, my + 29, 26, 22, '#eab94c');   // moon
    shape([[-30, 560], [190, 456], [430, 504], [720, 456], [1010, 508], [1310, 430], [1330, 640], [640, 660], [-40, 640]], '#4a86b8', { curvy: true });
    path([[1138, 580], [1128, 490], [1140, 400]], 38, '#8a5638');                                              // tree
    blob(1076, 366, 150, 134, '#3f9b5c'); blob(1200, 362, 150, 138, '#3f9b5c'); blob(1138, 284, 184, 166, '#58bb6c');
    shape([[92, 424], [236, 424], [236, 550], [92, 550]], '#f0dcb8'); shape([[68, 430], [164, 338], [260, 430]], '#d9544c');                   // house
    shape([[108, 474], [148, 474], [148, 550], [108, 550]], '#7a4a34'); shape([[176, 460], [214, 460], [214, 496], [176, 496]], '#ffd45e', { flat: true });
    shape([[-30, 612], [220, 542], [660, 502], [1060, 548], [1310, 600], [1330, 750], [640, 780], [-50, 750]], '#62a34c', { curvy: true });
    for (const [x, y, c] of [[930, 676, '#f27da2'], [1016, 640, '#fff0d8'], [1096, 684, '#f27da2'], [1196, 652, '#ffd45e'], [560, 672, '#fff0d8']]) { path([[x, y + 34], [x + sway * 3, y]], 6, '#2f7a45'); blob(x + sway * 3, y, 28, 24, c); }   // flowers
    path([[770, 566], [862, 572], [920, 530], [926 + sway * 8, 462], [894 + sway * 20, 408], [908 + sway * 30, 354], [946 + sway * 34, 342]], 34, CAT);   // tail
    shape([[690, 346], [776, 410], [818, 520], [790, 588], [690, 598], [590, 588], [562, 520], [604, 410]], CAT, { curvy: true });       // body
    blob(690, 512, 112, 140, '#ffe8c8'); blob(642, 588, 76, 40, '#ffe8c8'); blob(738, 588, 76, 40, '#ffe8c8');
    shape([[584, 256], [574, 176], [592, 142], [630, 160], [684, 214]], CAT, { curvy: true }); shape([[796, 256], [806, 176], [788, 142], [750, 160], [696, 214]], '#a8552e', { curvy: true });
    blob(690, 286, 246, 192, CAT); blob(752, 262, 86, 92, '#a8552e', { flat: true }); blob(690, 332, 108, 66, '#ffe8c8');               // head
    for (const x of [636, 744]) { blob(x, 270, 30, shut ? 5 : 42, '#1d1a33', { flat: true }); if (!shut) blob(x - 5, 260, 11, 13, '#ffffff', { flat: true }); }
    blob(690, 312, 28, 19, '#e8587a', { flat: true }); path([[662, 328], [670, 340], [682, 340], [690, 328], [698, 340], [710, 340], [718, 328]], 5, '#4a2438');
    for (const k of [-1, 1]) { path([[690 + k * 70, 322], [690 + k * 142, 310]], 4, '#fff0d8'); path([[690 + k * 70, 336], [690 + k * 140, 344]], 4, '#fff0d8'); }
    path([[752, 384], [778, 424], [770 + sway * 4, 462]], 28, '#2fb3a8'); path([[598, 374], [690, 400], [782, 374]], 28, '#2fb3a8');             // scarf
    path([[330, 610], [330, 706]], 20, '#8a5638'); shape([[172, 556], [488, 548], [492, 652], [176, 660]], '#f6e2b4');                           // sign
    words(SAY, 332, 604, signSize(SAY), '#3a2a5a');
  }

  // ---------- brushes for one canvas. the library asks for a p5 sketch, and this is all it uses of one ----------
  const kits = new WeakMap();
  function kitFor(ctx) {
    let kit = kits.get(ctx);
    if (!kit) {
      const after = [], p = { drawingContext: ctx, t: 0, width: 1280, height: 720, registerMethod: (when, fn) => { if (when === 'post') after.push(fn); } };
      kit = { p, brush: window.GEOV_STYLES.forSketch(p), after }; kits.set(ctx, kit);
    }
    return kit;
  }
  // every brush stroke of one frame, in order, as small jobs that can be done one at a time
  function jobsFor(ctx, t, state) {
    const s = Object.assign({}, START, state), kit = kitFor(ctx), jobs = [], note = {};
    kit.p.t = t;
    for (const k of ['look', 'page', 'blob', 'shape', 'path', 'words']) note[k] = (...a) => { jobs.push(() => kit.brush[k](...a)); };
    catOnAHill(note, t, s.look, s.sky, s.cat, s.say);
    for (const fn of kit.after) jobs.push(fn);
    return jobs;
  }
  // one whole frame at once, on any canvas
  function drawAt(ctx, t, state) { for (const job of jobsFor(ctx, t, state)) job(); }
  window.geovLanding = { drawAt, START, signSize };

  if (typeof document === 'undefined' || !document.getElementById) return;
  const stage = document.getElementById('stage'), canvas = document.getElementById('scene');
  if (!stage || !canvas) return;
  const all = q => [...document.querySelectorAll(q)];
  const chips = all('[data-look]'), swatches = all('[data-cat]'), sign = document.getElementById('sign'), play = document.getElementById('play');

  let dead = false;
  function giveUp(why) {                             // the still picture stays, the controls go
    if (dead) return; dead = true;
    document.documentElement.classList.add('still'); canvas.remove();
    if (window.console && why) console.warn('GeoV scene stopped:', why);
  }
  if (!window.GEOV_STYLES) { giveUp('no style library'); return; }

  try {
    const weak = (navigator.deviceMemory && navigator.deviceMemory <= 3) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 3);
    const big = window.matchMedia('(min-width: 900px)').matches && !weak;
    const W = big ? 1280 : weak ? 720 : 960, H = W * 9 / 16;
    canvas.width = W; canvas.height = H;
    const front = canvas.getContext('2d'), sheet = document.createElement('canvas'); sheet.width = W; sheet.height = H;
    const back = sheet.getContext('2d');

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const state = { look: START.look, cat: START.cat, say: START.say };
    let playing = !calm.matches, inView = true, step = 6, busy = false, stale = true, timer = 0, run = 0, shown = state.look;

    const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
    const awake = () => !dead && inView && !document.hidden;

    // paint one frame on the spare sheet, a few strokes at a time so scrolling and typing stay smooth, then show it whole
    function frame() {
      if (busy || !awake() || !(playing || stale)) return;
      busy = true; stale = false;
      if (state.look !== shown) { tidy(); shown = state.look; }
      const mine = ++run, began = performance.now(); let spent = 0, i = 0, jobs;
      const slice = () => {
        if (dead) return;
        if (mine !== run) { busy = false; frame(); return; }          // something changed: start this frame again
        const from = performance.now();
        try {
          if (!jobs) jobs = jobsFor(back, step / FPS, state);
          while (i < jobs.length && performance.now() - from < 9) jobs[i++]();
          spent += performance.now() - from;
          if (i < jobs.length) { setTimeout(slice, 0); return; }
          front.drawImage(sheet, 0, 0);
        } catch (e) { giveUp(e); return; }
        busy = false; stage.classList.add('live');
        if (playing) {
          const took = performance.now() - began;
          step = (step + Math.max(1, Math.round(took * FPS / 1000))) % (FPS * LOOP);       // slow device: skip drawings, keep time
          later(frame, Math.max(1000 / FPS - took, spent * 0.5, 4));
        } else if (stale) later(frame, 0);
      };
      setTimeout(slice, 0);
    }
    function redraw() { stale = true; if (busy) run++; else later(frame, 0); }

    const press = (list, one) => { for (const b of list) b.setAttribute('aria-pressed', String(b === one)); };
    // the library keeps finished drawings. on a change of style let the old ones go once they add up, so an old iPad keeps its memory
    function tidy() {
      const bag = window.__looksBag; if (!bag || !bag.kept || bag.dots < 12e6) return;
      for (const one of bag.kept.values()) for (const l of one.layers || []) if (l.cv) l.cv.width = l.cv.height = 1;
      bag.kept.clear(); bag.dots = 0;
    }
    for (const b of chips) b.addEventListener('click', () => {
      press(chips, b); state.look = b.dataset.look;
      const row = b.parentElement, r = b.getBoundingClientRect(), q = row.getBoundingClientRect();
      if (r.left < q.left + 8 || r.right > q.right - 8) row.scrollBy({ left: r.left - q.left - (q.width - r.width) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
      requestAnimationFrame(() => setTimeout(redraw, 0));             // the chip shows as pressed before the drawing starts
    });
    for (const b of swatches) b.addEventListener('click', () => { press(swatches, b); state.cat = b.dataset.cat; redraw(); });
    if (sign) {
      let wait = 0; sign.value = state.say;
      sign.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => { state.say = sign.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 10); redraw(); }, 180); });
      sign.addEventListener('keydown', e => { if (e.key === 'Enter') sign.blur(); });
    }
    const label = () => { play.setAttribute('aria-label', playing ? 'Pause the cartoon' : 'Play the cartoon'); play.classList.toggle('paused', !playing); };
    if (play) { label(); play.hidden = false; play.addEventListener('click', () => { playing = !playing; label(); if (playing) later(frame, 0); }); }

    if ('IntersectionObserver' in window) new IntersectionObserver(seen => { inView = seen[seen.length - 1].isIntersecting; if (inView) later(frame, 0); }).observe(stage);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) later(frame, 0); });
    later(frame, 0);
  } catch (e) { giveUp(e); }
})();
