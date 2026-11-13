// Cinerie landing. Every interaction here shows something the product does:
//   hover  = look closer (a title, a closer look)
//   swipe / tap = do the real action (log it, remember it, choose it)
//   result = the page changes state, so you see what it would have done for you.
// APP_URL is where every "Go to the app" button points.
const APP_URL = '/app';

const root = document.documentElement;
root.classList.add('js');
document.querySelectorAll('[data-app-link]').forEach((a) => a.setAttribute('href', APP_URL));
const $ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- build poster pieces ----------
const keys = Object.keys(P);
const shuffle = (a, seed = 7) => a.map((v, i) => [v, Math.sin(seed * (i + 1))]).sort((x, y) => x[1] - y[1]).map((x) => x[0]);
const pz = (k, size = 'w342', cls = '') =>
  `<span class="pz mag ${cls}" data-key="${k}"><img src="${poster(k, size)}" alt="${P[k][0]}" loading="lazy"><b class="cap">${P[k][0]}</b></span>`;

// Hero wall: drifting rows of posters
$('[data-wall]').forEach((w) => {
  const rows = [0, 1, 2, 3].map((r) => shuffle(keys, 3 + r * 5).slice(0, 16));
  w.innerHTML = rows.map((row, i) =>
    `<div class="wall-row ${i % 2 ? 'rtl' : ''}"><div class="track">${[...row, ...row].map((k) => pz(k, 'w342')).join('')}</div></div>`).join('');
});

// "You remember a few": a grid of 24, a handful already lit
$('[data-forgot]').forEach((el) => {
  const lit = new Set([3, 8, 13, 16]);
  el.innerHTML = shuffle(keys, 11).slice(0, 24).map((k, i) => pz(k, 'w342', lit.has(i) ? 'lit' : 'dim')).join('');
});

// Library rows
$('[data-seats]').forEach((el) => {
  const you = Number(el.dataset.you);
  el.innerHTML = el.dataset.seats.split(',').map((k, i) =>
    `<figure class="${i === you ? 'you' : ''}"><div class="poster grade mag"><img src="${poster(k, 'w500')}" alt="${P[k][0]}" loading="lazy"><b class="cap">${P[k][0]}</b></div><figcaption class="mono">${i + 1}${i === you ? ' · yours' : ''}</figcaption></figure>`).join('');
});

// Fan of posters
$('[data-fan]').forEach((el) => {
  const ks = el.dataset.fan.split(',');
  const mid = (ks.length - 1) / 2;
  el.innerHTML = ks.map((k, i) => {
    const d = i - mid;
    return `<span class="card mag" style="--r:${d * 7}deg;--y:${Math.abs(d) * 14}px;--z:${10 - Math.abs(d)}"><img src="${poster(k, 'w342')}" alt="${P[k][0]}" loading="lazy"><b class="cap">${P[k][0]}</b></span>`;
  }).join('');
});

$('img[data-p]').forEach((i) => { i.src = poster(i.dataset.p, i.dataset.size || 'w342'); });
$('img[data-backdrop]').forEach((i) => { i.src = backdrop(i.dataset.backdrop); });

// ---------- reveal on scroll ----------
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$('.reveal').forEach((el) => io.observe(el));

// ---------- 1 · HERO: the projector finds the poster you point at ----------
// Raycast: the beam runs from the projector to the poster's two outermost corners and ends behind the
// poster, so only its two edges show. One animation loop glides the poster, the beam and the glow together
// (so every move is smooth, in every browser), and the picture crossfades.
(() => {
  const hero = document.getElementById('hero');
  const wall = hero.querySelector('.wall');
  const ray = hero.querySelector('.ray');
  const beam = ray.querySelector('.beam-fill');
  const grad = ray.querySelector('#rayg');
  const bounce = hero.querySelector('.bounce');
  const spot = hero.querySelector('.spotlight');
  const frame = spot.querySelector('.frame');
  const spotTitle = spot.querySelector('.title');
  const imgs = [frame.querySelector('img'), frame.appendChild(document.createElement('img'))];
  imgs.forEach((i) => { i.alt = ''; });
  const TILT = -8 * Math.PI / 180, SCALE = 1.08;
  let shown = 0, shownKey = null;
  let target = null, cur = null, current = null, leaveTimer = 0, raf = 0, last = 0;

  const paint = () => {
    const { cx, cy, pw, ph } = cur;
    const h = hero.getBoundingClientRect();
    spot.style.width = `${pw}px`; spot.style.height = `${ph}px`;
    spot.style.transform = `translate3d(${cx - pw / 2}px, ${cy - ph / 2}px, 0) rotate(-8deg) scale(${SCALE})`;

    const hw = pw * SCALE / 2, hh = ph * SCALE / 2, cs = Math.cos(TILT), sn = Math.sin(TILT);
    const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => [cx + x * cs - y * sn, cy + x * sn + y * cs]);
    const S = [h.width, -60];                                  // the projector, just off the top right
    const ang = corners.map(([x, y]) => Math.atan2(y - S[1], x - S[0]));
    let iA = 0, iB = 0;
    ang.forEach((a, i) => { if (a < ang[iA]) iA = i; if (a > ang[iB]) iB = i; });
    const chain = (dir) => { const out = []; for (let i = (iA + dir + 4) % 4; i !== iB; i = (i + dir + 4) % 4) out.push(corners[i]); return out; };
    const dist = (p) => Math.hypot(p[0] - S[0], p[1] - S[1]);
    const mean = (a) => a.reduce((s, p) => s + dist(p), 0) / (a.length || 1);
    const c1 = chain(1), c2 = chain(-1);
    const back = (c1.length && (!c2.length || mean(c1) >= mean(c2))) ? c1 : c2;
    const pts = [S, corners[iA], ...back, corners[iB]];
    beam.setAttribute('d', `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')} Z`);
    grad.setAttribute('x1', S[0]); grad.setAttribute('y1', S[1]);
    grad.setAttribute('x2', cx); grad.setAttribute('y2', cy);

    const dx = cx - S[0], dy = cy - S[1], len = Math.hypot(dx, dy) || 1;
    const bw = pw * 3.1, bh = ph * 2.5;
    bounce.style.width = `${bw}px`; bounce.style.height = `${bh}px`;
    bounce.style.transform = `translate3d(${cx - bw / 2 + (dx / len) * pw * 0.35}px, ${cy - bh / 2 + (dy / len) * ph * 0.25}px, 0)`;
  };

  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    const k = 1 - Math.exp(-dt * 11);                          // glide: roughly a quarter of a second
    let moving = false;
    for (const key of ['cx', 'cy', 'pw', 'ph']) {
      const d = target[key] - cur[key];
      if (Math.abs(d) > 0.2) { cur[key] += d * k; moving = true; } else cur[key] = target[key];
    }
    paint();
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

  const measure = (el) => {
    const h = hero.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { cx: r.left + r.width / 2 - h.left, cy: r.top + r.height / 2 - h.top, pw: el.offsetWidth, ph: el.offsetHeight };
  };
  const setImage = (k, instant) => {
    if (k === shownKey) return;
    shownKey = k;
    const next = imgs[1 - shown], prev = imgs[shown];
    next.src = poster(k, 'w342');
    next.classList.add('on'); prev.classList.remove('on');
    if (instant) { next.style.transition = prev.style.transition = 'none'; requestAnimationFrame(() => { next.style.transition = prev.style.transition = ''; }); }
    shown = 1 - shown;
    spotTitle.textContent = P[k][0];
  };

  const light = (el) => {
    clearTimeout(leaveTimer);
    if (current === el) return;
    const first = !hero.classList.contains('focus');
    current = el;
    target = measure(el);
    if (first || !cur) { cur = { ...target }; setImage(el.dataset.key, true); paint(); }
    else { setImage(el.dataset.key, false); go(); }
    hero.classList.add('focus');
  };
  // Easter egg: nothing lights on hover. Tap a poster and the projector finds it; tap it again,
  // tap the dark, or press Esc to put the light out.
  const dark = () => { clearTimeout(leaveTimer); current = null; hero.classList.remove('focus'); };
  wall.addEventListener('click', (e) => {
    const p = e.target.closest('.pz');
    if (!p) return dark();
    if (p === current) dark(); else light(p);
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') dark(); });
  addEventListener('resize', () => { if (current) { target = measure(current); cur = { ...target }; paint(); } });
})();

// ---------- 2 · REMEMBER: tap the ones you remember ----------
(() => {
  const grid = document.querySelector('[data-forgot]');
  const countEl = document.getElementById('count');
  grid.addEventListener('click', (e) => {
    const z = e.target.closest('.pz'); if (!z) return;
    z.classList.toggle('lit'); z.classList.toggle('dim');
    countEl.textContent = $('.lit', grid).length;
  });
})();

// ---------- 3 · LOG: swipe right = watched (add a reason if you like), left = not for me ----------
(() => {
  const DECK = [
    ['breakingbad', 'Series', 2008], ['fightclub', 'Film', 1999], ['spirited', 'Film', 2001], ['office', 'Series', 2005],
    ['interstellar', 'Film', 2014], ['godfather', 'Film', 1972], ['arcane', 'Series', 2021], ['friends', 'Series', 1994],
    ['inception', 'Film', 2010], ['parasite', 'Film', 2019],
  ];
  const deck = document.getElementById('deck');
  const slotsEl = document.getElementById('slots');
  const todayEl = document.getElementById('today');
  const wrap = document.getElementById('note-wrap');
  const noteIn = document.getElementById('note-input');
  const done = document.getElementById('done');
  const actions = document.getElementById('actions');
  const THRESH = 90;
  let cur = 0, pending = null, logged = [];

  slotsEl.innerHTML = DECK.map((_, i) => `<span class="slot" data-i="${i}"><em class="mono">${i + 1}</em></span>`).join('');
  deck.innerHTML = DECK.map(([k, kind, year], i) =>
    `<div class="scard" data-i="${i}"><img src="${poster(k, 'w500')}" alt="${P[k][0]}" draggable="false" loading="lazy">
      <div class="stamp yes">Watched</div><div class="stamp no">Not for me</div>
      <div class="meta"><b>${P[k][0]}</b><span class="mono">${kind} · ${year}</span></div></div>`).join('');
  const cards = $('.scard', deck);

  const layout = () => cards.forEach((c, i) => {
    const pos = i - cur;
    if (c.classList.contains('gone')) return;
    c.style.pointerEvents = pos === 0 ? 'auto' : 'none';
    c.style.opacity = pos > 2 ? 0 : 1;
    c.style.zIndex = 10 - pos;
    c.style.transform = `translateY(${Math.min(pos, 2) * 14}px) scale(${1 - Math.min(pos, 2) * 0.05})`;
    c.style.filter = pos ? `brightness(${1 - pos * 0.18})` : '';
  });

  const closeNote = (save) => {
    if (!pending) return;
    const text = noteIn.value.trim();
    const slot = slotsEl.children[pending.slot];
    if (save && text) { pending.note = text; slot.classList.add('has-note'); slot.title = `${P[pending.k][0]}: “${text}”`; }
    pending = null; wrap.classList.remove('open'); noteIn.blur();
  };
  const openNote = (k, slot) => {
    pending = { k, slot, note: '' };
    document.getElementById('note-img').src = poster(k, 'w185');
    document.getElementById('note-title').textContent = `What stuck with you about ${P[k][0]}?`;
    noteIn.value = ''; wrap.classList.add('open');
    setTimeout(() => wrap.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }), 420);
    if (matchMedia('(hover: hover)').matches) setTimeout(() => noteIn.focus({ preventScroll: true }), 350);
  };

  const finish = () => { done.hidden = false; actions.classList.add('off'); };
  const decide = (yes, fromDrag = false) => {
    if (cur >= cards.length) return;
    closeNote(false);                                   // ignoring the note is allowed
    const c = cards[cur], k = DECK[cur][0];
    c.classList.add('gone'); c.classList.remove('drag');
    c.style.pointerEvents = 'none';
    c.style.transition = 'transform .5s cubic-bezier(.3,.7,.3,1), opacity .5s ease';
    c.style.transform = `translate(${yes ? 520 : -520}px, ${fromDrag ? 0 : -30}px) rotate(${yes ? 24 : -24}deg)`;
    c.style.opacity = 0;
    if (yes) {
      const idx = logged.length; logged.push(k);
      const slot = slotsEl.children[idx];
      slot.classList.add('full'); slot.innerHTML = `<img src="${poster(k, 'w185')}" alt="${P[k][0]}"><i class="q">“</i>`;
      slot.classList.remove('has-note');
      openNote(k, idx);
    }
    cur++; todayEl.textContent = cur;
    layout();
    if (cur >= cards.length) finish();
  };

  // dragging
  let sx = 0, sy = 0, dragging = null;
  deck.addEventListener('pointerdown', (e) => {
    const c = e.target.closest('.scard'); if (!c || c !== cards[cur]) return;
    dragging = c; sx = e.clientX; sy = e.clientY; c.classList.add('drag'); c.setPointerCapture(e.pointerId);
  });
  deck.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - sx, dy = (e.clientY - sy) * 0.25;
    dragging.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 18}deg)`;
    const m = Math.min(Math.abs(dx) / THRESH, 1);
    dragging.style.setProperty('--yes', dx > 0 ? m : 0);
    dragging.querySelector('.stamp.yes').style.opacity = dx > 0 ? m : 0;
    dragging.querySelector('.stamp.no').style.opacity = dx < 0 ? m : 0;
  });
  const release = (e) => {
    if (!dragging) return;
    const c = dragging; dragging = null;
    const dx = e.clientX - sx;
    c.classList.remove('drag'); c.style.setProperty('--yes', 0);
    c.querySelectorAll('.stamp').forEach((s) => { s.style.opacity = 0; });
    if (Math.abs(dx) > THRESH) decide(dx > 0, true);
    else layout();
  };
  deck.addEventListener('pointerup', release);
  deck.addEventListener('pointercancel', release);

  document.getElementById('btn-yes').addEventListener('click', () => decide(true));
  document.getElementById('btn-no').addEventListener('click', () => decide(false));
  // Keyboard: → watched, ← not for me. Works anywhere on the page while the deck is on screen,
  // and while the reason box is empty (so you can fly through a pile without touching the mouse).
  let deckVisible = false;
  new IntersectionObserver((es) => { deckVisible = es[0].isIntersecting; }, { threshold: 0.35 }).observe(deck);
  addEventListener('keydown', (e) => {
    if (!deckVisible || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t.matches('input, textarea') && t.value) return;           // typing a reason: leave the arrows alone
    if (t.matches('button, a, [role="button"]') && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    if (e.key === 'ArrowRight') { e.preventDefault(); decide(true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); decide(false); }
  });

  document.getElementById('note').addEventListener('submit', (e) => { e.preventDefault(); closeNote(true); deck.focus({ preventScroll: true }); });
  document.getElementById('note-skip').addEventListener('click', () => { closeNote(false); deck.focus({ preventScroll: true }); });
  noteIn.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeNote(false); deck.focus({ preventScroll: true }); } });

  document.getElementById('again').addEventListener('click', () => {
    cur = 0; logged = []; pending = null; wrap.classList.remove('open');
    done.hidden = true; actions.classList.remove('off'); todayEl.textContent = 0;
    slotsEl.innerHTML = DECK.map((_, i) => `<span class="slot" data-i="${i}"><em class="mono">${i + 1}</em></span>`).join('');
    cards.forEach((c) => { c.classList.remove('gone'); c.style.transition = 'none'; c.style.opacity = ''; });
    layout(); requestAnimationFrame(() => cards.forEach((c) => { c.style.transition = ''; }));
  });
  layout();
})();

// ---------- 4 · WHY: the same film, with and without a reason ----------
(() => {
  const ticket = document.getElementById('ticket');
  const btns = $('.seg button');
  const set = (m) => { ticket.dataset.mode = m; btns.forEach((b) => b.classList.toggle('on', b.dataset.mode === m)); };
  btns.forEach((b) => b.addEventListener('click', () => { touched = true; set(b.dataset.mode); }));
  let touched = false;
  // show the contrast once on its own, unless the visitor gets there first
  const once = new IntersectionObserver((es) => {
    if (es[0].isIntersecting) { once.disconnect(); setTimeout(() => { if (!touched) set('reason'); }, 2200); }
  }, { threshold: 0.6 });
  once.observe(ticket);
})();

// ---------- 5 · KEEP: tap a seat to make it yours ----------
$('.seats').forEach((row) => row.addEventListener('click', (e) => {
  const f = e.target.closest('figure'); if (!f) return;
  $('figure', row).forEach((x) => {
    x.classList.remove('you');
    const c = x.querySelector('figcaption'); c.textContent = c.textContent.replace(' · yours', '');
  });
  f.classList.add('you'); f.querySelector('figcaption').textContent += ' · yours';
}));

// ---------- 6 · RECOMMEND: pick a mood, get a different title ----------
(() => {
  const picks = [
    { k: 'parasite', because: 'Because you wrote “I love a twist”' },
    { k: 'spirited', because: 'Because you wrote “I wanted to be carried away”' },
    { k: 'coco', because: 'Because you wrote “warm, and a little teary”' },
  ];
  const pool = document.getElementById('pool');
  const chips = $('.chip');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const p = picks[Number(chip.dataset.mood)];
    chips.forEach((c) => c.classList.toggle('on', c === chip));
    pool.classList.add('swap');
    setTimeout(() => {
      document.getElementById('pool-img').src = poster(p.k, 'w500');
      document.getElementById('pool-because').textContent = p.because;
      document.getElementById('pool-title').textContent = P[p.k][0];
      pool.classList.remove('swap');
    }, reduce ? 0 : 220);
  }));
})();

// ---------- 7 · FEEL IT AGAIN: a clip you can play and pause ----------
(() => {
  const scope = document.getElementById('scope'), tc = document.getElementById('tc');
  let t = 6137, playing = true;
  scope.classList.add('playing');
  const fmt = (s) => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0')).join(':');
  setInterval(() => { if (playing) { t++; tc.textContent = `REEL 1 · ${fmt(t)}`; } }, 1000);
  const toggle = () => { playing = !playing; scope.classList.toggle('playing', playing); };
  scope.addEventListener('click', toggle);
  scope.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } });
})();
