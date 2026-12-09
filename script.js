/* ============================================================
   ЖИВОТНЫЕ ПО ГОДАМ
   ============================================================ */
const animals = [
  { name: "зачатие",    year: "2008", emoji: "🐭", icon: "img/mouse.png",   showYear: false,  text: "это ты родилась", video: "", photo: "img/datasilm.jpg" },
  { name: "сэлмэнёнок",      year: "200?", emoji: "🐮", icon: "img/bik.png",     showYear: false,  text: "ты тут ваще пупсик,в этот год еще родилась сашя", video: "", photo: "img/mini.jpg" },
  { name: "сылмуня",     year: "20??", emoji: "🐯", icon: "img/tiger.png",   showYear: false, text: "тут ты мини", video: "", photo: "img/sylm.jpg" },
  { name: "сулмунь",   year: "20??", emoji: "🐰", icon: "img/rabbit.png",  showYear: false, text: "маленький сэлмэжонок", video: "", photo: "img/minisylm.jpg" },
  { name: "дашулик",   year: "20??", emoji: "🐲", icon: "img/dragon.png",  showYear: false, text: "а это даша маленькая", video: "", photo: "img/dashamin.jpg" },
  { name: "сашулик",     year: "20??", emoji: "🐍", icon: "img/snake.png",   showYear: false, text: "а это саша маленькая такая", video: "", photo: "img/sashsmin.jpg" },
  { name: "полинуся",   year: "2014", emoji: "🐴", icon: "img/horse.png",   showYear: false, text: "а это полина мини эльза", video: "", photo: "img/polkamin.jpg" },
  { name: "усята",     year: "2022", emoji: "🐐", icon: "img/kozel.png",   showYear: false, text: "смотри это мы в великом 2022,зарождение усов", video: "", photo: "img/usi2022.jpg" },
  { name: "усята постарше", year: "2023", emoji: "🐵", icon: "img/monkey.png",  showYear: false, text: "тут мы уже сформированные усы", video: "", photo: "img/usi2023.jpg" },
  { name: "уже усы",    year: "2024", emoji: "🐔", icon: "img/cock.png",    showYear: false, text: "мы лучшие усы, каждый волосок в наших крепких подносовых связях важен! ", video: "", photo: "img/usi2024.jpg" },
  { name: "уже густые такие усы",   year: "2025", emoji: "🐶", icon: "img/dog.png",     showYear: false, text: "мы будем вместе еще миллионы лет", video: "", photo: "img/usi2025.jpg" },
  { name: "УСЫЫЫ!!",   year: "2026", emoji: "🐷", icon: "img/pig.png",     showYear: false, text: "мы усатые форевер вместе!!", video: "", photo: "img/usi2026.jpg" },
];

const sectorColors = [
  "#f2d16b", "#e8c04a", "#f2d16b", "#e8c04a",
  "#f2d16b", "#e8c04a", "#f2d16b", "#e8c04a",
  "#f2d16b", "#e8c04a", "#f2d16b", "#e8c04a",
];

const wheelWrap = document.getElementById('wheelWrap');
const wheel = document.getElementById('wheel');
const popup = document.getElementById('popup');
const popupTitle = document.getElementById('popupTitle');
const popupText = document.getElementById('popupText');
const popupMedia = document.getElementById('popupMedia');

const RADIUS_RATIO = 0.40;
let animalEls = [];

/* --- Секторы --- */
function buildSectors() {
  if (!wheel) return;
  wheel.querySelectorAll('.sector').forEach(s => s.remove());

  const n = animals.length;
  const step = (Math.PI * 2) / n;

  animals.forEach((a, i) => {
    const start = i * step - Math.PI / 2;
    const end = start + step;

    const sec = document.createElement('div');
    sec.className = 'sector';

    const cos1 = Math.cos(start);
    const sin1 = Math.sin(start);
    const cos2 = Math.cos(end);
    const sin2 = Math.sin(end);

    sec.style.setProperty('--color', sectorColors[i % sectorColors.length]);
    sec.style.setProperty('--cos1', cos1.toFixed(4));
    sec.style.setProperty('--sin1', sin1.toFixed(4));
    sec.style.setProperty('--cos2', cos2.toFixed(4));
    sec.style.setProperty('--sin2', sin2.toFixed(4));

    wheel.appendChild(sec);
  });
}

/* --- Животные --- */
function buildAnimals() {
  if (!wheelWrap || !wheel) return;
  const size = wheelWrap.offsetWidth;
  const R = size * RADIUS_RATIO;
  const n = animals.length;

  animals.forEach((a, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2 + (Math.PI / n);
    const x = Math.cos(angle) * R;
    const y = Math.sin(angle) * R;

    const el = document.createElement('div');
    el.className = 'animal';
    el.style.left = `calc(50% + ${x}px)`;
    el.style.top  = `calc(50% + ${y}px)`;
    const iconHtml = a.icon
      ? `<img src="${a.icon}" alt="${a.name}" class="icon">`
      : `<div class="emoji">${a.emoji}</div>`;

    const yearHtml = a.showYear ? `<div class="yr">${a.year}</div>` : '';
    el.innerHTML = `${iconHtml}${yearHtml}`;
    el.dataset.index = i;
    wheel.appendChild(el);
    animalEls.push(el);

    el.addEventListener('mouseenter', () => showPopup(i, el));
    el.addEventListener('mouseleave', hidePopup);
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (popup.classList.contains('show') && popup.dataset.current === String(i)) {
        hidePopup();
      } else {
        showPopup(i, el);
      }
    });

    // Двойной клик — открыть медиа в модалке
    el.addEventListener('dblclick', () => {
      const a2 = animals[i];
      if (a2.video) openVideo(a2.video);
      else if (a2.photo) openPhoto(a2.photo);
    });
  });
}

/* --- Popup --- */
let hideTimer = null;

function showPopup(i, el) {
  if (!popup) return;
  clearTimeout(hideTimer);
  const a = animals[i];
  popup.dataset.current = String(i);

  popupTitle.innerHTML = `${a.emoji} ${a.name} <span style="opacity:.5;font-weight:400">${a.year}</span>`;
  popupText.textContent = a.text;

  popupMedia.innerHTML = '';
  if (a.video) {
    const v = document.createElement('video');
    v.src = a.video;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = 'metadata';
    v.addEventListener('click', () => { v.paused ? v.play() : v.pause(); });
    popupMedia.appendChild(v);
    const hint = document.createElement('div');
    hint.className = 'media-hint';
    hint.textContent = 'клик — play / пауза';
    popupMedia.appendChild(hint);
  } else if (a.photo) {
    const img = document.createElement('img');
    img.src = a.photo;
    img.alt = a.name;
    popupMedia.appendChild(img);
  }

  positionPopup(el);
  popup.classList.add('show');
  animalEls.forEach(x => x.classList.remove('active'));
  el.classList.add('active');
}

function positionPopup(el) {
  if (!popup) return;
  const rect = el.getBoundingClientRect();
  const pw = popup.offsetWidth || 280;
  const ph = popup.offsetHeight || 200;
  const gap = 16;

  let left = rect.right + gap;
  let top = rect.top + rect.height / 2 - ph / 2;

  if (left + pw > window.innerWidth - 10) left = rect.left - pw - gap;
  if (top < 10) top = 10;
  if (top + ph > window.innerHeight - 10) top = window.innerHeight - ph - 10;
  if (left < 10) left = 10;

  popup.style.left = left + 'px';
  popup.style.top = top + 'px';
}

function hidePopup() {
  if (!popup) return;
  hideTimer = setTimeout(() => {
    popup.classList.remove('show');
    popupMedia.innerHTML = '';
    animalEls.forEach(x => x.classList.remove('active'));
    popup.dataset.current = '';
  }, 160);
}

if (popup) {
  popup.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  popup.addEventListener('mouseleave', hidePopup);
}

/* --- Вращение --- */
let rotation = 0;
const STEP = 360 / animals.length;

if (wheelWrap) {
  wheelWrap.addEventListener('wheel', (e) => {
    e.preventDefault();
    rotation += e.deltaY > 0 ? STEP : -STEP;
    applyRotation();
  }, { passive: false });
}

let dragging = false;
let startAngle = 0;
let startRotation = 0;

function pointerAngle(e) {
  const r = wheelWrap.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  return Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
}

if (wheelWrap) {
  wheelWrap.addEventListener('pointerdown', (e) => {
    dragging = true;
    wheelWrap.classList.add('dragging');
    startAngle = pointerAngle(e);
    startRotation = rotation;
  });
}

window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const a = pointerAngle(e);
  rotation = startRotation + (a - startAngle);
  applyRotation();
});

window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  wheelWrap.classList.remove('dragging');
  rotation = Math.round(rotation / STEP) * STEP;
  applyRotation();
});

function applyRotation() {
  if (!wheel) return;
  wheel.style.transform = `rotate(${rotation}deg)`;
  animalEls.forEach(el => {
    el.style.setProperty('--rot', `${-rotation}deg`);
    el.style.transform = `rotate(${-rotation}deg)`;
  });
}

/* --- Ресайз --- */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    animalEls.forEach(el => el.remove());
    animalEls = [];
    buildSectors();
    buildAnimals();
    applyRotation();
  }, 200);
});

/* --- Старт --- */
buildSectors();
buildAnimals();

/* ============================================================
   КОНФЕТИ И ШАРИКИ (с защитой от ошибок)
   ============================================================ */
const confettiBtn = document.getElementById('confettiBtn');
const fxLayer = document.getElementById('fxLayer');

const CONFETTI_COLORS = ['#ff4d6d', '#ffd23f', '#4dd4ac', '#4d9bff', '#c77dff', '#ff9f1c'];

function spawnConfetti(count = 120) {
  if (!fxLayer) return;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (10 + Math.random() * 10) + 'px';
    piece.style.opacity = '0.9';
    fxLayer.appendChild(piece);

    const fallDuration = 1800 + Math.random() * 2000;
    const drift = (Math.random() - 0.5) * 220;
    const rotate = Math.random() * 1080 - 540;

    piece.animate([
      { transform: `translate(0, -20px) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${drift}px, 105vh) rotate(${rotate}deg)`, opacity: 0.9 }
    ], {
      duration: fallDuration,
      easing: 'cubic-bezier(.3,.1,.6,1)'
    }).onfinish = () => piece.remove();
  }
}

function spawnBalloons(count = 10) {
  if (!fxLayer) return;
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = (5 + Math.random() * 90) + 'vw';
    b.style.background = `radial-gradient(circle at 30% 30%, ${CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]}, rgba(0,0,0,0.2))`;
    b.style.opacity = '0.95';
    fxLayer.appendChild(b);

    const upDuration = 3000 + Math.random() * 2500;
    const drift = (Math.random() - 0.5) * 160;
    const scale = 0.8 + Math.random() * 0.6;

    b.animate([
      { transform: `translate(0, 0) scale(${scale}) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${drift}px, -120vh) scale(${scale}) rotate(${(Math.random() - 0.5) * 40}deg)`, opacity: 0.9 }
    ], {
      duration: upDuration,
      easing: 'ease-out',
      delay: Math.random() * 400
    }).onfinish = () => b.remove();
  }
}

if (confettiBtn) {
  confettiBtn.addEventListener('click', () => {
    console.log('🎉 Конфети!');
    spawnConfetti(130);
    spawnBalloons(12);
  });
}

/* ============================================================
   КОЛОБКИ
   ============================================================ */
const kolobokBtn = document.getElementById('kolobokBtn');
const kolobokLayer = document.getElementById('kolobokLayer');

const kolobokPhotos = [
  "img/kol1.jpg", "img/kol2.jpg", "img/kol3.jpg", "img/kol4.jpg", "img/kol5.jpg",
  "img/kol6.jpg", "img/kol7.jpg", "img/kol8.jpg", "img/kol9.jpg", "img/kol10.jpg",
];

let kolobokPhotoIndex = 0;
let kolobokCount = 0;
const MAX_KOLOBOKS = 10;

function spawnKolobokAnimated() {
  if (!kolobokBtn || !kolobokLayer) return;
  if (!kolobokPhotos.length) return;
  if (kolobokCount >= MAX_KOLOBOKS) {
    kolobokBtn.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }],
      { duration: 300 }
    );
    return;
  }

  const el = document.createElement('div');
  el.className = 'kolobok';

  const photo = kolobokPhotos[kolobokPhotoIndex % kolobokPhotos.length];
  kolobokPhotoIndex++;

  el.innerHTML = `<img src="${photo}" alt="" draggable="false">`;

  const btnRect = kolobokBtn.getBoundingClientRect();
  const KOLOBOK_SIZE = 100;   // как в .kolobok width/height
  const startX = btnRect.left + btnRect.width / 2 - KOLOBOK_SIZE / 2;
  const startY = btnRect.top + btnRect.height / 2 - KOLOBOK_SIZE / 2;

    /* При изменении масштаба/размера окна — удерживаем колобков в видимой области */
  let kolobokResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(kolobokResizeTimer);
    kolobokResizeTimer = setTimeout(() => {
      document.querySelectorAll('.kolobok').forEach(el => {
        keepInView(el);
      });
    }, 150);
  });

  el.style.left = startX + 'px';
  el.style.top = startY + 'px';
  el.style.opacity = '0';
  el.style.transform = 'rotate(0deg) scale(0.4)';

  kolobokLayer.appendChild(el);
  kolobokCount++;

  const margin = 100;
  const endX = margin + Math.random() * (window.innerWidth - margin * 2) - 45;
  const endY = margin + Math.random() * (window.innerHeight - margin * 2) - 45;
  const endRot = Math.random() * 360 - 180;

  const duration = 1200 + Math.random() * 900;
  const anim = el.animate([
    { left: startX + 'px', top: startY + 'px', opacity: 0, transform: 'rotate(0deg) scale(0.4)' },
    { left: startX + 'px', top: startY + 'px', opacity: 1, transform: 'rotate(0deg) scale(1)', offset: 0.12 },
    { left: endX + 'px', top: endY + 'px', opacity: 1, transform: `rotate(${endRot}deg) scale(1)` }
  ], {
    duration: duration,
    easing: 'cubic-bezier(.34,1.2,.64,1)',
    fill: 'forwards'
  });

  anim.onfinish = () => {
    el.style.left = endX + 'px';
    el.style.top = endY + 'px';
    el.style.opacity = '1';
    el.style.transform = `rotate(${endRot}deg)`;
    el.getAnimations().forEach(a => a.cancel());
    makeDraggable(el);
  };
}

function makeDraggable(el) {
  let dragging2 = false;
  let startX = 0, startY = 0;
  let origLeft = 0, origTop = 0;

  const onDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragging2 = true;
    el.classList.add('dragging');

    el.style.transition = 'transform 0.18s ease, box-shadow 0.15s, border-color 0.15s';
    el.style.transform = 'rotate(0deg) scale(1.08)';

    const point = e.touches ? e.touches[0] : e;
    startX = point.clientX;
    startY = point.clientY;
    origLeft = parseFloat(el.style.left) || 0;
    origTop = parseFloat(el.style.top) || 0;

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const onMove = (e) => {
    if (!dragging2) return;
    const point = e.touches ? e.touches[0] : e;
    const dx = point.clientX - startX;
    const dy = point.clientY - startY;
    el.style.left = (origLeft + dx) + 'px';
    el.style.top = (origTop + dy) + 'px';
  };

  const onUp = () => {
    if (!dragging2) return;
    dragging2 = false;
    el.classList.remove('dragging');
    el.style.transition = 'transform 0.18s ease';
    el.style.transform = 'rotate(0deg) scale(1)';

    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);

    keepInView(el);
  };

  el.addEventListener('pointerdown', onDown);
}

function keepInView(el) {
  const r = el.getBoundingClientRect();
  let left = parseFloat(el.style.left) || 0;
  let top = parseFloat(el.style.top) || 0;

  if (r.left < 0) left += (0 - r.left);
  if (r.top < 0) top += (0 - r.top);
  if (r.right > window.innerWidth) left -= (r.right - window.innerWidth);
  if (r.bottom > window.innerHeight) top -= (r.bottom - window.innerHeight);

  el.style.left = left + 'px';
  el.style.top = top + 'px';
}

if (kolobokBtn) {
  kolobokBtn.addEventListener('click', () => {
    const N = 2;
    for (let i = 0; i < N; i++) {
      setTimeout(() => spawnKolobokAnimated(), i * 150);
    }
  });
}

/* ============================================================
   КАЧАЮЩИЕСЯ КАРТИНКИ ВНИЗУ
   ============================================================ */
const swayLayer = document.getElementById('swayLayer');

const swayImages = [
  { src: "img/chi1.png", left: 5,  width: 90,  delay: 0 },
  { src: "img/chi2.png", left: 20, width: 110, delay: 0.6 },
  { src: "img/chi3.png", left: 38, width: 100, delay: 1.1 },
  { src: "img/chi4.png", left: 55, width: 75,  delay: 0.3 },
  { src: "img/chi5.png", left: 72, width: 95,  delay: 1.4 },
  { src: "img/chi6.png", left: 88, width: 150, delay: 0.8 },
];

function buildSwayImages() {
  if (!swayLayer) return;
  swayImages.forEach(cfg => {
    const img = document.createElement('img');
    img.className = 'sway-item';
    img.src = cfg.src;
    img.alt = '';
    img.draggable = false;

    img.style.left = cfg.left + '%';
    if (cfg.width) img.style.width = cfg.width + 'px';
    if (cfg.delay) img.style.animationDelay = cfg.delay + 's';
    img.style.animationDuration = (2.6 + Math.random() * 1.6).toFixed(2) + 's';

    swayLayer.appendChild(img);
  });
}

buildSwayImages();

/* ============================================================
   КАМНИ + МОДАЛКИ (видео / фото / письмо)
   ============================================================ */
const gemsBar = document.getElementById('gemsBar');
const videoModal = document.getElementById('videoModal');
const videoBackdrop = document.getElementById('videoBackdrop');
const videoClose = document.getElementById('videoClose');
const videoPlayer = document.getElementById('videoPlayer');

const photoModal = document.getElementById('photoModal');
const photoBackdrop = document.getElementById('photoBackdrop');
const photoClose = document.getElementById('photoClose');
const photoViewer = document.getElementById('photoViewer');

/* Сюда вписываешь камни: video / letter / photo */
const gems = [
  { img: "img/kam1.png", video: "img/krutoiedit.mp4" },
  { img: "img/kam2.png", video: "img/miliyedit.mp4" },
  { img: "img/kam3.png", video: "img/chumovoyedit.mp4" },
];

function buildGems() {
  if (!gemsBar) return;
  gems.forEach(g => {
    const img = document.createElement('img');
    img.className = 'gem';
    img.src = g.img;
    img.alt = '';
    img.draggable = false;

    img.addEventListener('click', () => {
      if (g.video) openVideo(g.video);
      else if (g.letter) openLetter(g.letter);
      else if (g.photo) openPhoto(g.photo);
    });
    gemsBar.appendChild(img);
  });
}

function openVideo(src) {
  if (!videoModal || !videoPlayer) return;
  videoPlayer.src = src;
  videoModal.classList.add('show');
  document.body.style.overflow = 'hidden';
  const p = videoPlayer.play();
  if (p && p.catch) p.catch(() => {});
}

function closeVideo() {
  if (!videoModal || !videoPlayer) return;
  videoModal.classList.remove('show');
  videoPlayer.pause();
  videoPlayer.removeAttribute('src');
  videoPlayer.load();
  document.body.style.overflow = '';
}

if (videoClose) videoClose.addEventListener('click', closeVideo);
if (videoBackdrop) videoBackdrop.addEventListener('click', closeVideo);

function openPhoto(src) {
  if (!photoModal || !photoViewer) return;
  photoViewer.src = src;
  photoModal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closePhoto() {
  if (!photoModal || !photoViewer) return;
  photoModal.classList.remove('show');
  photoViewer.removeAttribute('src');
  document.body.style.overflow = '';
}

if (photoClose) photoClose.addEventListener('click', closePhoto);
if (photoBackdrop) photoBackdrop.addEventListener('click', closePhoto);

function openLetter(text) {
  const modal = document.createElement('div');
  modal.className = 'letter-modal';
  modal.innerHTML = `
    <div class="letter-modal-backdrop"></div>
    <div class="letter-modal-content">
      <button class="video-close">✕</button>
      <p>${text}</p>
    </div>`;
  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add('show'));

  const close = () => {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 300);
    document.body.style.overflow = '';
  };
  document.body.style.overflow = 'hidden';
  modal.querySelector('.video-close').addEventListener('click', close);
  modal.querySelector('.letter-modal-backdrop').addEventListener('click', close);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (videoModal && videoModal.classList.contains('show')) closeVideo();
    if (photoModal && photoModal.classList.contains('show')) closePhoto();
    const lm = document.querySelector('.letter-modal.show');
    if (lm) lm.querySelector('.video-close').click();
  }
});

buildGems();

/* ============================================================
   ТОРТ: ЗАДУВАНИЕ СВЕЧЕЙ + БУУЗЫ С ПОЖЕЛАНИЯМИ
   ============================================================ */
(function () {
  const cake = document.getElementById('cake');
  const candle1 = document.getElementById('candle1');
  const candle8 = document.getElementById('candle8');
  const cakeHint = document.getElementById('cakeHint');
  const buuzaLayer = document.getElementById('buuzaLayer');
  const buuzaModal = document.getElementById('buuzaModal');
  const buuzaBackdrop = document.getElementById('buuzaBackdrop');
  const buuzaClose = document.getElementById('buuzaClose');
  const buuzaModalText = document.getElementById('buuzaModalText');

  if (!candle1 || !candle8) {
    console.warn('Свечи не найдены');
    return;
  }

  /* ===== Пожелания — впиши свои ===== */
  const wishes = [
    "Да я ее сестра, да мы супер рич ага)) любимой СилдукСЛПВМНВВ ❤️🩷❤️",
    "ты горячая и сочная прямо как эта буузинка🔥",
    "сэлмэг, дэлхэй дээрэхи эгээл гайхалтай буза бүтээгшэ болохыетнай хүсэнэб❤️❤️",
  ];

  /* ===== SVG буузы ===== */
  function buuzaSVG() {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="78" rx="40" ry="10" fill="rgba(0,0,0,0.25)"/>
        <path d="M12 70 Q12 42 50 42 Q88 42 88 70 Q88 82 50 82 Q12 82 12 70 Z"
              fill="#fdf6e3" stroke="#b8862b" stroke-width="2.5"/>
        <path d="M22 52 Q50 32 78 52" fill="none" stroke="#b8862b" stroke-width="2.5"/>
        <path d="M50 42 L50 32" stroke="#b8862b" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M36 47 Q50 40 64 47" fill="none" stroke="#b8862b" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="38" cy="64" rx="4.5" ry="3" fill="#f3b7c2" opacity="0.7"/>
        <ellipse cx="62" cy="64" rx="4.5" ry="3" fill="#f3b7c2" opacity="0.7"/>
        <ellipse cx="50" cy="70" rx="3" ry="2" fill="#e89aa8" opacity="0.6"/>
      </svg>
    `;
  }

  /* ===== Вылет буузы ===== */
  function spawnBuuza() {
    if (!buuzaLayer) return;

    const el = document.createElement('div');
    el.className = 'buuza';
    el.innerHTML = buuzaSVG();

    // Старт — центр торта (примерно)
    const cakeRect = cake ? cake.getBoundingClientRect() : { left: window.innerWidth/2, top: window.innerHeight/2, width: 0, height: 0 };
    const startX = cakeRect.left + cakeRect.width / 2 - 45;
    const startY = cakeRect.top + cakeRect.height / 2 - 45;

    el.style.left = startX + 'px';
    el.style.top = startY + 'px';
    el.style.opacity = '0';
    el.style.transform = 'scale(0.2)';
    el.style.animation = 'buuzaPop 0.6s ease forwards';

    buuzaLayer.appendChild(el);

    // Через 0.6с — «улетает» в случайную точку
    setTimeout(() => {
      const margin = 120;
      const endX = margin + Math.random() * (window.innerWidth - margin * 2) - 45;
      const endY = margin + Math.random() * (window.innerHeight - margin * 2) - 45;

      el.style.transition = 'left 1.4s cubic-bezier(.34,1.2,.64,1), top 1.4s cubic-bezier(.34,1.2,.64,1), transform 1.4s ease';
      el.style.left = endX + 'px';
      el.style.top = endY + 'px';
      el.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
    }, 600);

    // Клик по буузе — открываем пожелание
    el.addEventListener('click', () => {
      const wish = wishes[Math.floor(Math.random() * wishes.length)];
      if (buuzaModalText) buuzaModalText.textContent = wish;
      if (buuzaModal) buuzaModal.classList.add('show');
      document.body.style.overflow = 'hidden';
    });
  }

  /* ===== Закрытие модалки ===== */
  function closeBuuzaModal() {
    if (buuzaModal) buuzaModal.classList.remove('show');
    document.body.style.overflow = '';
  }
  if (buuzaClose) buuzaClose.addEventListener('click', closeBuuzaModal);
  if (buuzaBackdrop) buuzaBackdrop.addEventListener('click', closeBuuzaModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && buuzaModal && buuzaModal.classList.contains('show')) {
      closeBuuzaModal();
    }
  });

  /* ===== Задувание свечей ===== */
  function blow(el) {
    if (!el) return;
    if (el.classList.contains('blown')) return;
    el.classList.add('blown');
    console.log('Потушена:', el.id);

    if (candle1.classList.contains('blown') && candle8.classList.contains('blown')) {
      if (cakeHint) {
        cakeHint.textContent = 'ураа! все исполнится!';
        cakeHint.style.color = '#ffd23f';
      }
      // Вместо конфети — вылетают буузы!
      setTimeout(() => spawnBuuza(), 200);
      setTimeout(() => spawnBuuza(), 600);
      setTimeout(() => spawnBuuza(), 1000);
    }
  }

  function bind(el) {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      blow(el);
    });
    el.querySelectorAll('*').forEach(child => {
      child.addEventListener('click', (e) => {
        e.stopPropagation();
        blow(el);
      });
    });
  }

  bind(candle1);
  bind(candle8);

  if (cake) {
    cake.addEventListener('click', (e) => {
      if (candle1.contains(e.target) || candle8.contains(e.target)) return;
      blow(candle1);
      blow(candle8);
    });
  }

  console.log('✅ Свечи и буузы готовы');
})();


/* ============================================================
   ОБЩЕЕ ПОСЛАНИЕ: ФОТО/ВИДЕО-СЛОТЫ
   ============================================================ */
/* Впиши пути к фото/видео — они появятся в слотах письма */
const letterMedia = [
  { type: 'photo', src: 'img/silm.jpg' },
  { type: 'photo', src: 'img/selmig.jpg' },
  { type: 'photo', src: 'img/solm.jpg' },
];

document.querySelectorAll('.photo-slot').forEach((slot, i) => {
  const media = letterMedia[i];
  if (!media) return;
  slot.textContent = '';
  if (media.type === 'photo') {
    const img = document.createElement('img');
    img.src = media.src;
    img.alt = `Фото ${i + 1}`;
    slot.appendChild(img);
  } else if (media.type === 'video') {
    const v = document.createElement('video');
    v.src = media.src;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = 'metadata';
    slot.appendChild(v);
    slot.addEventListener('mouseenter', () => v.play().catch(() => {}));
    slot.addEventListener('mouseleave', () => v.pause());
  }
  slot.addEventListener('click', () => {
    if (media.type === 'photo') openPhoto(media.src);
    else openVideo(media.src);
  });
});