/* ═══════════════════════════════════════════════════════
   ENHYPEN BIRTHDAY SITE · SCRIPT
   Target: May 3 2026, 00:00:00 UTC-3 (8h30m behind IST)
   ═══════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────
   DATA
────────────────────────────────────────────────────── */
const HEESEUNG = {
  name: 'HEESEUNG', initial: '✦',
  color1: '#fbbf24', color2: '#f97316',
  role: 'vocalist · dancer',
  isDistant: true
};

const SIX_MEMBERS = [
  { name: 'JUNGWON',  initial: 'J', color1: '#6366f1', color2: '#8b5cf6', nick: 'Wonnie',   emoji: '🌿' },
  { name: 'JAY',      initial: 'J', color1: '#a855f7', color2: '#d946ef', nick: 'Jay Bird', emoji: '🔥' },
  { name: 'JAKE',     initial: 'J', color1: '#0ea5e9', color2: '#38bdf8', nick: 'Lakey',    emoji: '🐾' },
  { name: 'SUNGHOON', initial: 'S', color1: '#67e8f9', color2: '#a5f3fc', nick: 'Hoonie',   emoji: '❄️' },
  { name: 'SUNOO',    initial: 'S', color1: '#fbbf24', color2: '#fdba74', nick: 'Noonoo',   emoji: '☀️' },
  { name: 'NI-KI',    initial: 'N', color1: '#c084fc', color2: '#e879f9', nick: 'Nini',     emoji: '🕊️' },
];

const ALL_SEVEN = [...SIX_MEMBERS, HEESEUNG];

const EIGHTEEN_MESSAGES = [
  { num: '01', text: 'Your love for them is one of the most beautiful things about you.' },
  { num: '02', text: 'Dancing is your first language — never stop speaking it.' },
  { num: '03', text: 'Feeling deeply is a superpower, not a weakness.' },
  { num: '04', text: 'Eighteen is the beginning, not the middle.' },
  { num: '05', text: 'The music that lives in you will never leave.' },
  { num: '06', text: 'You are allowed to grieve the things you love.' },
  { num: '07', text: 'Seven was never just a number — it was a feeling.' },
  { num: '08', text: 'Six still shine because you and every engene pour light into them.' },
  { num: '09', text: 'Every beat you feel is proof you\'re fully alive.' },
  { num: '10', text: 'The world needs people who care this much.' },
  { num: '11', text: 'Your emotions are valid — every single one.' },
  { num: '12', text: 'You don\'t have to explain your love to anyone.' },
  { num: '13', text: 'Keep dancing — even on the days it\'s the only thing that helps.' },
  { num: '14', text: 'The stars don\'t disappear when they move out of sight.' },
  { num: '15', text: 'Eighteen years of a heart that knows how to love wholly.' },
  { num: '16', text: 'Some bonds are written in constellations, not contracts.' },
  { num: '17', text: 'You are not alone in feeling what you feel.' },
  { num: '18', text: 'Happy birthday. The best is still ahead.' },
];

const SONGS = ['Drunk-Dazed','Fever','Given-Taken','Blessed-Cursed','Future Perfect','Bite Me','Border : Carnival','Forget Me Not','Go Big or Go Home','Polaroid Love'];
const NOTES = ['♩','♪','♫','♬','𝅗𝅥','𝅘𝅥𝅮','𝄞'];

/* ──────────────────────────────────────────────────────
   BACKGROUND MUSIC PLAYLIST
   Place files in audio/ folder:
     audio/orange-blood.mp3
     audio/scream.mp3
     audio/shine-on-me.mp3
────────────────────────────────────────────────────── */
const PLAYLIST = [
  { file: 'audio/blind.mp3', title: 'Blind' },
  { file: 'audio/scream.mp3',       title: 'Scream'       },
  { file: 'audio/shine-on-me.mp3',  title: 'Shine On Me'  },
];
let currentTrack = 0;

function initAudio() {
  const audio   = document.getElementById('bg-audio');
  const player  = document.getElementById('music-player');
  const toggle  = document.getElementById('music-toggle');
  const icon    = document.getElementById('music-icon');
  const titleEl = document.getElementById('music-title');
  const noteSpin = document.getElementById('music-note-spin');
  if (!audio || !player) return;

  function loadTrack(index) {
    currentTrack = index % PLAYLIST.length;
    const track = PLAYLIST[currentTrack];
    audio.src = track.file;
    audio.volume = 0;
    audio.play().catch(() => {});
    // fade in
    let vol = 0;
    const fadeIn = setInterval(() => {
      vol = Math.min(vol + 0.02, 0.55);
      audio.volume = vol;
      if (vol >= 0.55) clearInterval(fadeIn);
    }, 80);
    // update UI title with animation
    titleEl.style.animation = 'none';
    void titleEl.offsetWidth;
    titleEl.textContent = track.title;
    titleEl.style.animation = 'title-fadein 0.5s ease';
  }

  // advance to next track when current ends
  audio.addEventListener('ended', () => loadTrack(currentTrack + 1));

  // play/pause toggle
  toggle.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      icon.textContent = '⏸';
      noteSpin.style.animationPlayState = 'running';
    } else {
      audio.pause();
      icon.textContent = '▶';
      noteSpin.style.animationPlayState = 'paused';
    }
  });

  // show player and start
  player.classList.remove('hidden');
  loadTrack(0);
}

/* ──────────────────────────────────────────────────────
   COUNTDOWN LOGIC
   Midnight UTC-3 = 03:00:00 UTC on May 3 2026
────────────────────────────────────────────────────── */
const TARGET_TIME = new Date('2026-05-03T00:00:00-03:00').getTime();

function pad(n) { return String(n).padStart(2, '0'); }

function updateCountdown() {
  const now  = Date.now();
  const diff = TARGET_TIME - now;

  if (diff <= 0) {
    showReveal();
    return;
  }

  const totalSec = Math.floor(diff / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  setFlip('cd-h', pad(h));
  setFlip('cd-m', pad(m));
  setFlip('cd-s', pad(s));
}

const prevVals = { h: '', m: '', s: '' };
function setFlip(id, val) {
  const el = document.getElementById(id);
  const key = id.split('-')[1];
  if (el && el.textContent !== val) {
    el.textContent = val;
    el.classList.remove('tick');
    void el.offsetWidth;
    el.classList.add('tick');
    prevVals[key] = val;
  }
}

/* ──────────────────────────────────────────────────────
   CANVAS STARS — shared helper
────────────────────────────────────────────────────── */
function initStarCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  let W, H;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    spawnStars();
  }

  function spawnStars() {
    stars = Array.from({ length: 220 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.004 + 0.001,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.alpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.speed * 1000 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  new ResizeObserver(resize).observe(canvas);
  resize();
  requestAnimationFrame(draw);
}

/* ──────────────────────────────────────────────────────
   CONFETTI
────────────────────────────────────────────────────── */
function launchConfetti(canvas) {
  if (!canvas) return;
  const ctx  = canvas.getContext('2d');
  let pieces = [];
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  const colors = ['#9b59d6','#f472b6','#fbbf24','#60a5fa','#34d399','#fff','#c084fc'];

  for (let i = 0; i < 220; i++) {
    pieces.push({
      x: Math.random() * W,
      y: -20 - Math.random() * 300,
      w: 6 + Math.random() * 8,
      h: 3 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 3,
      vy: 2 + Math.random() * 3,
      vr: (Math.random() - 0.5) * 0.15,
      alpha: 1,
    });
  }

  let done = false;
  function tick() {
    if (done) return;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    pieces.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.rot += p.vr;
      if (p.y > H * 0.7) p.alpha -= 0.012;
      if (p.alpha > 0) {
        alive++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });
    if (alive > 0) requestAnimationFrame(tick);
    else { ctx.clearRect(0, 0, W, H); done = true; }
  }
  requestAnimationFrame(tick);
}

/* ──────────────────────────────────────────────────────
   REVEAL
────────────────────────────────────────────────────── */
function showReveal() {
  clearInterval(countdownInterval);
  const cs = document.getElementById('countdown-section');
  const rs = document.getElementById('reveal-section');
  if (!cs || !rs) return;

  cs.style.transition = 'opacity 1.5s ease';
  cs.style.opacity = '0';
  setTimeout(() => {
    cs.classList.add('hidden');
    rs.classList.remove('hidden');
    initStarCanvas(document.getElementById('star-canvas-2'));
    launchConfetti(document.getElementById('confetti-canvas'));

    // trigger animate-in elements
    rs.querySelectorAll('.animate-in').forEach(el => {
      el.classList.add('play');
    });
  }, 1500);
}

/* ──────────────────────────────────────────────────────
   ENTER MAIN SITE
────────────────────────────────────────────────────── */
function enterMainSite() {
  const rs   = document.getElementById('reveal-section');
  const main = document.getElementById('main-site');
  if (!rs || !main) return;

  rs.style.transition = 'opacity 1.2s ease';
  rs.style.opacity = '0';
  setTimeout(() => {
    rs.classList.add('hidden');
    main.classList.remove('hidden');
    initBgCanvas();
    buildGalaxyRing();
    buildMemberCards();
    buildEighteenGrid();
    startFloatingNotes();
    buildLightsticks();
    initScrollReveal();
    animateSongCards();
    initAudio();
    // rebuild galaxy ring on orientation change / resize
    window.addEventListener('resize', debounce(buildGalaxyRing, 250));
  }, 1200);
}

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

/* ──────────────────────────────────────────────────────
   BG STAR CANVAS (main site, fixed)
────────────────────────────────────────────────────── */
function initBgCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  let W = window.innerWidth;
  let H = window.innerHeight;

  canvas.width  = W;
  canvas.height = H;

  function spawn() {
    stars = Array.from({ length: 300 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.1,
      phase: Math.random() * Math.PI * 2,
      speed: 0.0004 + Math.random() * 0.0008,
    }));
  }
  spawn();

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    spawn();
  });

  let t0;
  function draw(t) {
    if (!t0) t0 = t;
    const elapsed = t - t0;
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      const a = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(elapsed * s.speed * 1000 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ──────────────────────────────────────────────────────
   GALAXY RING — Forever 7
────────────────────────────────────────────────────── */
function buildGalaxyRing() {
  const ring = document.getElementById('galaxy-ring');
  if (!ring) return;
  ring.innerHTML = '';

  const size   = ring.getBoundingClientRect().width || ring.offsetWidth;
  const cx     = size / 2;
  const cy     = size / 2;
  const radius = size * 0.38;

  // Center: Heeseung (distant star)
  const heeDiv = document.createElement('div');
  heeDiv.className = 'member-orb orb-heeseung';
  heeDiv.style.cssText = `left:50%; top:50%; transform:translate(-50%,-50%);`;
  heeDiv.innerHTML = `
    <div class="orb-inner">
      <span class="heeseung-star">✦</span>
      <span class="orb-name">${HEESEUNG.name}</span>
    </div>`;
  heeDiv.title = 'some stars wander to different skies — their light always reaches us';
  ring.appendChild(heeDiv);

  // Ring: 6 members
  SIX_MEMBERS.forEach((m, i) => {
    const angle = (i / SIX_MEMBERS.length) * Math.PI * 2 - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);

    const orbSize = size * 0.155;
    const div = document.createElement('div');
    div.className = 'member-orb ring-member';
    div.style.cssText = `
      left: ${x}px;
      top:  ${y}px;
      width: ${orbSize}px;
      height: ${orbSize}px;
      transform: translate(-50%, -50%);
      animation-duration: ${2.2 + i * 0.3}s;
      animation-delay: ${i * 0.15}s;
    `;
    div.innerHTML = `
      <div class="orb-inner" style="
        background: radial-gradient(circle at 35% 35%, ${m.color1}55 0%, ${m.color2}22 60%, transparent 100%);
        border-color: ${m.color1}60;
        box-shadow: 0 0 18px ${m.color1}55, 0 0 40px ${m.color1}22, inset 0 0 12px rgba(255,255,255,0.07);
      ">
        <span class="orb-initial" style="color:${m.color1}; font-size:${orbSize * 0.35}px">${m.initial}</span>
        <span class="orb-name" style="font-size:${Math.max(7, orbSize * 0.14)}px">${m.name}</span>
      </div>`;
    ring.appendChild(div);
  });

  // Orbit line
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;';
  const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  circle.setAttribute('cx', cx);
  circle.setAttribute('cy', cy);
  circle.setAttribute('r',  radius);
  circle.setAttribute('fill', 'none');
  circle.setAttribute('stroke', 'rgba(155,89,214,0.18)');
  circle.setAttribute('stroke-width', '1');
  circle.setAttribute('stroke-dasharray', '4 6');
  svg.appendChild(circle);
  ring.appendChild(svg);
}

/* ──────────────────────────────────────────────────────
   MEMBER CARDS
────────────────────────────────────────────────────── */
function buildMemberCards() {
  const grid = document.getElementById('members-grid');
  if (!grid) return;
  grid.innerHTML = '';

  SIX_MEMBERS.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'member-card';
    card.style.cssText = `
      border-color: ${m.color1}30;
      transition-delay: ${i * 0.1}s;
    `;
    card.innerHTML = `
      <div class="card-avatar" style="
        background: radial-gradient(135deg, ${m.color1} 0%, ${m.color2} 100%);
        box-shadow: 0 0 24px ${m.color1}50;
      ">${m.initial}</div>
      <span class="card-name">${m.name}</span>
      <span class="card-role">${m.nick}</span>
      <span class="card-emoji">${m.emoji}</span>`;

    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = `0 16px 48px ${m.color1}35, 0 0 0 1px ${m.color1}40`;
      card.style.borderColor = `${m.color1}60`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
      card.style.borderColor = `${m.color1}30`;
    });
    grid.appendChild(card);
  });
}

/* ──────────────────────────────────────────────────────
   EIGHTEEN GRID
────────────────────────────────────────────────────── */
function buildEighteenGrid() {
  const grid = document.getElementById('eighteen-grid');
  if (!grid) return;
  grid.innerHTML = '';
  EIGHTEEN_MESSAGES.forEach(item => {
    const div = document.createElement('div');
    div.className = 'eighteen-item scroll-reveal';
    div.innerHTML = `<span class="eighteen-num">${item.num}</span><span class="eighteen-text">${item.text}</span>`;
    grid.appendChild(div);
  });
}

/* ──────────────────────────────────────────────────────
   FLOATING NOTES
────────────────────────────────────────────────────── */
/* ──────────────────────────────────────────────────────
   LIGHTSTICKS
────────────────────────────────────────────────────── */
// ENHYPEN lightstick cycles through purple → pink → white → sky → gold
const LS_COLORS = [
  ['#c084fc','#7c3aed'],  // purple
  ['#f472b6','#be185d'],  // pink
  ['#e0f2fe','#7dd3fc'],  // ice / sky
  ['#fde68a','#fbbf24'],  // gold
  ['#ffffff','#e0e0ff'],  // white
];

function makeLightstick(colorPair, swayDuration, swayDelay, scale = 1) {
  const [c1, c2] = colorPair;
  const ls = document.createElement('div');
  ls.className = 'lightstick';
  ls.style.cssText = `
    animation-duration: ${swayDuration}s;
    animation-delay: ${swayDelay}s;
    transform: scale(${scale});
  `;
  ls.innerHTML = `
    <div class="ls-head" style="
      background: linear-gradient(160deg, ${c1}, ${c2});
      box-shadow: 0 0 10px ${c1}, 0 0 22px ${c1}88, 0 0 40px ${c2}44;
    "></div>
    <div class="ls-neck"></div>
    <div class="ls-handle"></div>`;
  return ls;
}

function buildLightsticks() {
  // Dance section crowd — 18 sticks (one per year!)
  const crowd = document.getElementById('lightstick-crowd');
  if (crowd) {
    for (let i = 0; i < 18; i++) {
      const color    = LS_COLORS[i % LS_COLORS.length];
      const duration = 1.2 + (i % 5) * 0.25;
      const delay    = (i * 0.12) % 1.5;
      const scale    = 0.85 + Math.random() * 0.35;
      crowd.appendChild(makeLightstick(color, duration, delay, scale));
    }
  }

  // Closing section — 7 sticks (one for each member)
  const closing = document.getElementById('closing-lightsticks');
  if (closing) {
    for (let i = 0; i < 7; i++) {
      const color    = LS_COLORS[i % LS_COLORS.length];
      const duration = 1.6 + i * 0.2;
      const delay    = i * 0.18;
      closing.appendChild(makeLightstick(color, duration, delay, 1.1));
    }
  }
}

function startFloatingNotes() {
  const stage = document.getElementById('note-stage');
  if (!stage) return;
  const stageW = stage.offsetWidth;

  function spawnNote() {
    const note = document.createElement('span');
    note.className = 'floating-note';
    note.textContent = NOTES[Math.floor(Math.random() * NOTES.length)];
    const duration = 2.5 + Math.random() * 2;
    note.style.cssText = `
      left: ${Math.random() * 90}%;
      color: hsl(${260 + Math.random() * 60}, 80%, ${70 + Math.random() * 20}%);
      animation-duration: ${duration}s;
      animation-delay: ${Math.random() * 1}s;
      font-size: ${1.2 + Math.random() * 1}rem;
    `;
    stage.appendChild(note);
    setTimeout(() => note.remove(), (duration + 1) * 1000);
  }

  setInterval(spawnNote, 350);
}

/* ──────────────────────────────────────────────────────
   SCROLL REVEAL + MEMBER CARD ANIMATION
────────────────────────────────────────────────────── */
function initScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (e.target.classList.contains('member-card')) {
          e.target.style.animationDelay = e.target.style.transitionDelay;
        }
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.scroll-reveal, .member-card').forEach(el => obs.observe(el));
}

function animateSongCards() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const cards = e.target.querySelectorAll('.song-card');
        cards.forEach((c, i) => {
          setTimeout(() => c.classList.add('visible'), i * 80);
        });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  const list = document.querySelector('.song-list');
  if (list) obs.observe(list);
}

/* ──────────────────────────────────────────────────────
   CUSTOM CURSOR  (skipped on touch devices)
────────────────────────────────────────────────────── */
const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

function initCursor() {
  if (isTouch) return;  // native cursor on touch screens
  const cur   = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');
  if (!cur || !trail) return;

  let mx = 0, my = 0;
  let tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
  });

  function trailLoop() {
    tx += (mx - tx) * 0.14;
    ty += (my - ty) * 0.14;
    trail.style.left = tx + 'px';
    trail.style.top  = ty + 'px';
    requestAnimationFrame(trailLoop);
  }
  trailLoop();

  document.querySelectorAll('button, .member-card, .song-card, .eighteen-item, .member-orb').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cur.style.transform   = 'translate(-50%, -50%) scale(1.6)';
      trail.style.transform = 'translate(-50%, -50%) scale(1.4)';
    });
    el.addEventListener('mouseleave', () => {
      cur.style.transform   = 'translate(-50%, -50%) scale(1)';
      trail.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
}

/* ──────────────────────────────────────────────────────
   BOOT
────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();

  // Countdown canvas
  initStarCanvas(document.getElementById('star-canvas'));

  // Check immediately — if already past target, skip countdown
  if (Date.now() >= TARGET_TIME) {
    showReveal();
  } else {
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  }

  // Enter button
  const enterBtn = document.getElementById('enter-btn');
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      enterBtn.style.transition = 'opacity 0.5s';
      enterBtn.style.opacity = '0';
      setTimeout(enterMainSite, 500);
    });
  }
});

let countdownInterval;
