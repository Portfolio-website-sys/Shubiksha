/* =========================================================
   Happy Birthday Subiksha, The Leader 👑
   Plain JS: no libraries.
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmall = () => window.innerWidth < 600;

  const COLORS = ['#ff5fa2', '#ffd166', '#c9a7ff', '#7ef0d1', '#ff8a5c', '#ffffff', '#5ec8ff', '#ff9ccf'];

  /* ---------------- Stars ---------------- */
  (function makeStars() {
    const box = $('#stars');
    const n = isSmall() ? 55 : 110;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      s.style.left = rand(0, 100) + '%';
      s.style.top = rand(0, 100) + '%';
      s.style.setProperty('--s', rand(1, 3).toFixed(1) + 'px');
      s.style.setProperty('--d', rand(2, 5).toFixed(2) + 's');
      s.style.setProperty('--delay', rand(0, 5).toFixed(2) + 's');
      frag.appendChild(s);
    }
    box.appendChild(frag);
  })();

  /* ---------------- Floating hearts on intro ---------------- */
  (function makeHearts() {
    const box = $('#floatHearts');
    const icons = ['💖', '💗', '💕', '✨', '🎈', '💝', '🌸', '⭐'];
    const n = isSmall() ? 16 : 26;
    for (let i = 0; i < n; i++) {
      const h = document.createElement('span');
      h.textContent = pick(icons);
      h.style.setProperty('--x', rand(0, 100) + '%');
      h.style.setProperty('--fs', rand(14, 34).toFixed(0) + 'px');
      h.style.setProperty('--t', rand(7, 14).toFixed(1) + 's');
      h.style.setProperty('--delay', rand(0, 10).toFixed(1) + 's');
      h.style.setProperty('--r', rand(-200, 200).toFixed(0) + 'deg');
      box.appendChild(h);
    }
  })();

  /* ---------------- Hero title letters ---------------- */
  (function splitTitle() {
    const el = $('#hbTitle');
    const words = el.textContent.trim().split(/\s+/);
    const tint = ['#ffd166', '#ff9ccf', '#c9a7ff', '#7ef0d1', '#ff8a5c', '#fff8fb'];
    let i = 0;
    el.textContent = '';
    words.forEach((w) => {
      const word = document.createElement('span');
      word.className = 'word';
      [...w].forEach((c) => {
        const ch = document.createElement('span');
        ch.className = 'ch';
        ch.textContent = c;
        ch.style.setProperty('--i', i);
        ch.style.color = tint[i % tint.length];
        ch.setAttribute('aria-hidden', 'true');
        word.appendChild(ch);
        i++;
      });
      el.appendChild(word);
    });
  })();

  /* ---------------- Film strip ---------------- */
  (function makeFilm() {
    const track = $('#filmTrack');
    const imgs = [
      ['assets/img/pongal-1.jpg', ''],
      ['assets/img/subiksha-leader.jpg', 'tall'],
      ['assets/img/pongal-2.jpg', ''],
    ];
    const set = [];
    for (let k = 0; k < 3; k++) set.push(...imgs);
    // two identical halves -> seamless loop with translateX(-50%)
    [...set, ...set].forEach(([src, cls]) => {
      const im = new Image();
      im.src = src;
      im.alt = '';
      im.loading = 'lazy';
      if (cls) im.className = cls;
      track.appendChild(im);
    });
  })();

  /* =========================================================
     MUSIC (Web Audio, synthesized, no files needed)
     ========================================================= */
  const Music = (() => {
    let ctx = null, master = null, timer = null, playing = false, muted = false;
    const VOL = 0.2;
    const N = {
      C4: 261.63, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, C6: 1046.5,
    };
    // Happy Birthday (traditional melody, public domain)
    const song = [
      ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
      ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
      ['G4', .75], ['G4', .25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
      ['F5', .75], ['F5', .25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 3],
    ];
    const BEAT = 0.4;

    function init() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = VOL;
      master.connect(ctx.destination);
      return true;
    }

    function tone(freq, t, dur, type = 'triangle', vol = 0.9) {
      const o = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      const g = ctx.createGain();
      const g2 = ctx.createGain();
      o.type = type; o.frequency.value = freq;
      o2.type = 'sine'; o2.frequency.value = freq * 2;
      g2.gain.value = 0.22;
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
      const end = t + dur * 1.15 + 0.15;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, end);
      o.start(t); o2.start(t); o.stop(end + 0.05); o2.stop(end + 0.05);
    }

    function playSong() {
      let t = ctx.currentTime + 0.12;
      song.forEach(([n, d], idx) => {
        tone(N[n], t, d * BEAT);
        // soft bass on phrase starts
        if (idx === 0 || idx === 6 || idx === 12 || idx === 19) tone(N.C4 / 2, t, 4 * BEAT, 'sine', 0.5);
        t += d * BEAT;
      });
      return t - ctx.currentTime;
    }

    function loop() {
      if (!playing) return;
      const len = playSong();
      timer = setTimeout(loop, (len + 3) * 1000);
    }

    return {
      start() {
        if (!ctx && !init()) return;
        ctx.resume();
        if (playing) return;
        playing = true;
        loop();
      },
      toggle() {
        if (!ctx) return muted;
        muted = !muted;
        master.gain.setTargetAtTime(muted ? 0 : VOL, ctx.currentTime, 0.05);
        return muted;
      },
      duck(on) { // fade out while tab hidden
        if (!ctx || muted) return;
        master.gain.setTargetAtTime(on ? 0 : VOL, ctx.currentTime, 0.1);
      },
      chime() {
        if (!ctx || muted) return;
        const t = ctx.currentTime;
        ['C5', 'E5', 'G5', 'C6'].forEach((n, i) => tone(N[n], t + i * 0.09, 0.5, 'sine', 0.7));
      },
      pop() {
        if (!ctx || muted) return;
        const t = ctx.currentTime;
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(900, t);
        o.frequency.exponentialRampToValueAtTime(120, t + 0.12);
        g.gain.setValueAtTime(0.35, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.16);
      },
      puff() {
        if (!ctx || muted) return;
        const t = ctx.currentTime;
        const len = 0.25;
        const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
        const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        f.type = 'lowpass'; f.frequency.value = 900;
        g.gain.value = 0.6;
        src.buffer = buf; src.connect(f); f.connect(g); g.connect(master); src.start(t);
      },
      boom() {
        if (!ctx || muted) return;
        const t = ctx.currentTime;
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(160, t);
        o.frequency.exponentialRampToValueAtTime(40, t + 0.4);
        g.gain.setValueAtTime(0.5, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.55);
      },
    };
  })();

  /* =========================================================
     FX CANVAS: confetti, fireworks, hearts
     ========================================================= */
  const FX = (() => {
    const c = $('#fx');
    const x = c.getContext('2d');
    let W = 0, H = 0, parts = [], running = false, last = 0;
    const MAX = 1400;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function add(p) {
      if (parts.length > MAX) parts.shift();
      parts.push(p);
      if (!running) { running = true; last = 0; requestAnimationFrame(tick); }
    }

    function tick(t) {
      const dt = last ? Math.min((t - last) / 16.67, 3) : 1;
      last = t;
      x.clearRect(0, 0, W, H);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= dt;
        if (p.life <= 0 || p.y > H + 60) { parts.splice(i, 1); continue; }
        if (p.kind === 'rocket') {
          p.y += p.vy * dt; p.vy += 0.12 * dt; p.x += p.vx * dt;
          add({ kind: 'spark', x: p.x, y: p.y, vx: rand(-.3, .3), vy: rand(0, .8), g: 0.02, drag: 0.94, life: 22, max: 22, size: 1.8, color: '#ffe8b0' });
          if (p.vy >= -1.2) { explode(p.x, p.y, p.color); p.life = 0; }
          continue;
        }
        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.g * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        draw(p);
      }
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
      if (parts.length) requestAnimationFrame(tick);
      else { running = false; x.clearRect(0, 0, W, H); }
    }

    function draw(p) {
      if (p.kind === 'confetti') {
        p.rot += p.vr;
        p.flip += 0.12;
        x.globalCompositeOperation = 'source-over';
        x.globalAlpha = Math.min(1, p.life / 40);
        x.save();
        x.translate(p.x + Math.sin(p.flip) * 1.5, p.y);
        x.rotate(p.rot);
        x.scale(1, Math.cos(p.flip));
        x.fillStyle = p.color;
        if (p.shape === 0) x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        else { x.beginPath(); x.arc(0, 0, p.w / 2, 0, Math.PI * 2); x.fill(); }
        x.restore();
      } else if (p.kind === 'spark') {
        x.globalCompositeOperation = 'lighter';
        x.globalAlpha = Math.max(0, p.life / p.max);
        x.fillStyle = p.color;
        x.beginPath();
        x.arc(p.x, p.y, p.size * (0.4 + 0.6 * p.life / p.max), 0, Math.PI * 2);
        x.fill();
      } else if (p.kind === 'heart') {
        x.globalCompositeOperation = 'source-over';
        x.globalAlpha = Math.max(0, Math.min(1, p.life / 30));
        x.font = `${p.size}px serif`;
        x.textAlign = 'center';
        x.fillText(p.char, p.x, p.y);
      }
    }

    function confetti(cx, cy, n = 140, power = 1, spread = 0.9) {
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * spread * 2;
        const s = rand(5, 14) * power;
        add({
          kind: 'confetti', x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
          g: 0.28, drag: 0.965, w: rand(6, 11), h: rand(10, 16), rot: rand(0, 6.28), vr: rand(-0.2, 0.2),
          flip: rand(0, 6.28), shape: Math.random() < 0.25 ? 1 : 0, color: pick(COLORS), life: rand(160, 240),
        });
      }
    }

    function rain(n = 160) {
      for (let i = 0; i < n; i++) {
        add({
          kind: 'confetti', x: rand(0, W), y: rand(-H * 0.6, -10), vx: rand(-1, 1), vy: rand(1.5, 4),
          g: 0.05, drag: 0.995, w: rand(6, 10), h: rand(10, 15), rot: rand(0, 6.28), vr: rand(-0.15, 0.15),
          flip: rand(0, 6.28), shape: Math.random() < 0.25 ? 1 : 0, color: pick(COLORS), life: 420,
        });
      }
    }

    function explode(ex, ey, color) {
      const n = isSmall() ? 60 : 90;
      const c2 = pick(COLORS);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05);
        const s = rand(1.5, 6.5);
        add({
          kind: 'spark', x: ex, y: ey, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 0.06, drag: 0.955,
          life: rand(50, 80), max: 80, size: rand(1.6, 2.8), color: Math.random() < 0.7 ? color : c2,
        });
      }
      // inner glitter
      for (let i = 0; i < 24; i++) {
        const a = rand(0, Math.PI * 2), s = rand(0.3, 2);
        add({ kind: 'spark', x: ex, y: ey, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 0.03, drag: 0.97, life: rand(60, 100), max: 100, size: 1.4, color: '#fff' });
      }
      Music.boom();
    }

    function launch(lx) {
      const targetH = rand(H * 0.12, H * 0.42);
      // v^2 = 2 g h  (g = 0.12)
      const vy = -Math.sqrt(2 * 0.12 * (H - targetH));
      add({ kind: 'rocket', x: lx ?? rand(W * 0.15, W * 0.85), y: H + 10, vx: rand(-0.6, 0.6), vy, life: 400, color: pick(COLORS) });
    }

    async function show(count = 8, gap = 420) {
      for (let i = 0; i < count; i++) { launch(); await wait(gap + rand(-120, 160)); }
    }

    function hearts(hx, hy, n = 7) {
      const chars = ['💖', '💕', '✨', '💗', '⭐', '🌸'];
      for (let i = 0; i < n; i++) {
        const a = rand(-Math.PI, 0);
        const s = rand(1.5, 4.5);
        add({ kind: 'heart', x: hx, y: hy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, g: -0.02, drag: 0.97, life: rand(60, 90), size: rand(16, 28), char: pick(chars) });
      }
    }

    return { confetti, rain, explode, launch, show, hearts, get W() { return W; }, get H() { return H; } };
  })();

  /* =========================================================
     BALLOONS
     ========================================================= */
  const balloonBox = $('#balloons');
  function releaseBalloons(n = 12, over = 3500) {
    const cols = ['#ff5fa2', '#ffd166', '#c9a7ff', '#7ef0d1', '#ff8a5c', '#5ec8ff', '#ff9ccf'];
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        const b = document.createElement('span');
        b.className = 'balloon';
        const w = isSmall() ? rand(46, 66) : rand(56, 86);
        b.style.setProperty('--w', w.toFixed(0) + 'px');
        b.style.setProperty('--x', rand(2, 92).toFixed(1) + '%');
        b.style.setProperty('--c', pick(cols));
        b.style.setProperty('--t', rand(7, 11).toFixed(1) + 's');
        b.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          const r = b.getBoundingClientRect();
          b.classList.add('pop');
          Music.pop();
          FX.confetti(r.left + r.width / 2, r.top + r.height / 2, 26, 0.55, 1);
          setTimeout(() => b.remove(), 200);
        });
        b.addEventListener('animationend', (e) => { if (e.animationName === 'balloonUp') b.remove(); });
        balloonBox.appendChild(b);
      }, (i / n) * over + rand(0, 300));
    }
  }

  /* =========================================================
     INTRO -> OPEN THE SURPRISE
     ========================================================= */
  const intro = $('#intro');
  const main = $('#main');
  const gift = $('#gift');
  const openBtn = $('#openBtn');
  let opened = false;

  async function openSurprise() {
    if (opened) return;
    opened = true;
    Music.start();
    openBtn.disabled = true;
    $('.hint').style.opacity = 0;

    gift.classList.add('shake');
    if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
    await wait(950);

    gift.classList.remove('shake');
    gift.classList.add('open');
    const r = gift.getBoundingClientRect();
    const gx = r.left + r.width / 2, gy = r.top + r.height * 0.4;
    FX.confetti(gx, gy, isSmall() ? 160 : 240, 1.25, 0.6);
    FX.hearts(gx, gy, 10);
    Music.chime();
    await wait(1100);

    main.hidden = false;
    main.classList.add('show');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
    intro.classList.add('hide');
    setTimeout(() => intro.remove(), 1100);

    FX.rain(isSmall() ? 110 : 180);
    releaseBalloons(isSmall() ? 10 : 16, 4000);
    await wait(1800);
    FX.show(isSmall() ? 5 : 8, 520);
    setTimeout(() => {
      const t = $('#toast');
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 3200);
    }, 5200);
  }
  openBtn.addEventListener('click', openSurprise);
  gift.addEventListener('click', openSurprise);

  /* ---------------- Sound toggle ---------------- */
  const soundBtn = $('#soundBtn');
  soundBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const m = Music.toggle();
    soundBtn.textContent = m ? '🔇' : '🔊';
    soundBtn.setAttribute('aria-label', m ? 'Play music' : 'Mute music');
  });
  document.addEventListener('visibilitychange', () => Music.duck(document.hidden));

  /* ---------------- Tap anywhere for hearts ---------------- */
  main.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, .zoomable, .leader-card')) return;
    FX.hearts(e.clientX, e.clientY, 6);
  });

  /* =========================================================
     SCROLL REVEALS
     ========================================================= */
  const card = $('#leaderCard');
  let typedStarted = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.contains(card)) setTimeout(() => card.classList.add('charged'), 500);
      if (en.target.id === 'quoteBox' && !typedStarted) { typedStarted = true; typeQuote(); }
      if (en.target.id === 'finaleBtn') en.target.classList.add('in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------------- Typewriter ---------------- */
  async function typeQuote() {
    const text = 'Happy Birthday leader 🎉 missing that time when the whole group was together.♥️';
    const out = $('#typed');
    const chars = [...text];
    out.classList.add('typing');
    await wait(500);
    for (let i = 0; i < chars.length; i++) {
      out.textContent += chars[i];
      const c = chars[i];
      await wait(c === ' ' ? 40 : c === '.' ? 380 : reduceMotion ? 5 : rand(38, 85));
    }
    out.classList.remove('typing');
    out.classList.add('done');
    const r = out.getBoundingClientRect();
    FX.hearts(r.left + r.width / 2, r.bottom, 12);
  }

  /* ---------------- 3D tilt on the Leader card ---------------- */
  const wrap = $('#cardWrap');
  const holo = $('.holo', card);
  function tilt(e) {
    const r = wrap.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.transform = `rotateY(${(px - 0.5) * 22}deg) rotateX(${(0.5 - py) * 22}deg) scale(1.03)`;
    holo.style.setProperty('--hx', (px * 100).toFixed(0) + '%');
    holo.style.setProperty('--hy', (py * 100).toFixed(0) + '%');
  }
  wrap.addEventListener('pointermove', tilt);
  wrap.addEventListener('pointerleave', () => { card.style.transform = ''; });
  card.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.zoomable')) return;
    FX.hearts(e.clientX, e.clientY, 8);
  });

  /* ---------------- Lightbox ---------------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  $$('.zoomable').forEach((el) => {
    el.addEventListener('click', () => {
      lbImg.src = el.dataset.src;
      lbImg.alt = el.dataset.caption || '';
      lbCap.textContent = el.dataset.caption || '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ---------------- Cake & candles ---------------- */
  const candles = $$('.candle');
  const cakeMsg = $('#cakeMsg');
  const cakeEl = $('#cakeEl');
  const relight = $('#relight');
  const cakeDefault = cakeMsg.textContent;
  candles.forEach((cd) => {
    cd.addEventListener('click', () => {
      if (cd.classList.contains('out')) return;
      cd.classList.add('out');
      Music.puff();
      const left = candles.filter((c) => !c.classList.contains('out')).length;
      if (left > 0) {
        cakeMsg.textContent = `${left} more to go... 🕯️`;
      } else {
        cakeMsg.textContent = 'Yaaay! 🎉 Your wish is on its way, Leader ✨';
        cakeEl.classList.remove('celebrate'); void cakeEl.offsetWidth; cakeEl.classList.add('celebrate');
        const r = cakeEl.getBoundingClientRect();
        Music.chime();
        FX.confetti(r.left + r.width / 2, r.top + r.height * 0.3, isSmall() ? 150 : 220, 1.15, 0.7);
        setTimeout(() => FX.show(3, 380), 400);
        relight.hidden = false;
      }
    });
  });
  relight.addEventListener('click', () => {
    candles.forEach((c) => c.classList.remove('out'));
    cakeMsg.textContent = cakeDefault;
    relight.hidden = true;
  });

  /* ---------------- Flip cards ---------------- */
  $$('.flip').forEach((f) => {
    f.addEventListener('click', (e) => {
      f.classList.toggle('flipped');
      if (f.classList.contains('flipped')) {
        const r = f.getBoundingClientRect();
        FX.hearts(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 6);
      }
    });
  });

  /* ---------------- Finale ---------------- */
  const finaleBtn = $('#finaleBtn');
  const finalMsg = $('#finalMsg');
  finaleBtn.addEventListener('click', () => {
    Music.start();
    Music.chime();
    FX.show(isSmall() ? 9 : 14, 300);
    FX.rain(isSmall() ? 120 : 200);
    releaseBalloons(isSmall() ? 10 : 14, 3000);
    if (!finalMsg.classList.contains('show')) {
      finalMsg.classList.add('show');
      $('.btn-text', finaleBtn).textContent = 'Again!';
      setTimeout(() => finalMsg.scrollIntoView({ behavior: 'smooth', block: 'center' }), 500);
    }
  });
})();
