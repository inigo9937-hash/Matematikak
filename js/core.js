'use strict';
/* ==========================================================================
   MATEMATIKAK — Núcleo compartido (Idioma ES/EU, Audio, Progreso, SVGs)
   ========================================================================== */

const $ = id => document.getElementById(id);
const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[rand(0, a.length - 1)];
const shuffle = a => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};
const fmt = n => Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100).replace('.', ',');

/* ---------- Sistema Bilingüe (Español / Euskara) ---------- */
window.LANG = 'es';
const L = (es, eu) => ({ es, eu });
const LL = v => (v && typeof v === 'object' && 'es' in v) ? v : { es: String(v), eu: String(v) };
const tr = v => (v && typeof v === 'object' && 'es' in v) ? v[window.LANG] : v;
const fill = (lObj, params = {}) => {
  let s = tr(lObj);
  for (const k in params) s = s.replaceAll('{' + k + '}', params[k]);
  return s;
};

const langListeners = [];
function onLangChange(fn) { langListeners.push(fn); }
function toggleGlobalLang() {
  window.LANG = window.LANG === 'es' ? 'eu' : 'es';
  sfx.click();
  document.documentElement.lang = window.LANG;
  langListeners.forEach(fn => fn());
}

/* ---------- Motor de Sonido Sintetizado (Web Audio API) ---------- */
let AC = null;
window.soundOn = true;

function ac() {
  if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state === 'suspended') AC.resume();
  return AC;
}

function tone(f, d, type = 'sine', v = 0.16, w = 0, slide = null) {
  if (!window.soundOn) return;
  try {
    const c = ac(), o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, c.currentTime + w);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, c.currentTime + w + d);
    g.gain.setValueAtTime(v, c.currentTime + w);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + w + d);
    o.connect(g).connect(c.destination);
    o.start(c.currentTime + w);
    o.stop(c.currentTime + w + d + 0.05);
  } catch (e) {}
}

function noise(d, v = 0.2, w = 0) {
  if (!window.soundOn) return;
  try {
    const c = ac(), Ln = c.sampleRate * d, b = c.createBuffer(1, Ln, c.sampleRate), dd = b.getChannelData(0);
    for (let i = 0; i < Ln; i++) dd[i] = (Math.random() * 2 - 1) * (1 - i / Ln);
    const s = c.createBufferSource();
    s.buffer = b;
    const g = c.createGain();
    g.gain.setValueAtTime(v, c.currentTime + w);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + w + d);
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1000;
    s.connect(f).connect(g).connect(c.destination);
    s.start(c.currentTime + w);
  } catch (e) {}
}

const SCALE_NOTES = [261.6, 293.7, 329.6, 349.2, 392.0, 440.0, 493.9, 523.3, 587.3, 659.3, 698.5, 784.0];

const sfx = {
  click() { tone(660, 0.07, 'triangle', 0.12); },
  pop(i = 0) { tone(SCALE_NOTES[i % SCALE_NOTES.length], 0.11, 'triangle', 0.16); },
  countNote(n) { tone(SCALE_NOTES[(n - 1) % SCALE_NOTES.length], 0.14, 'sine', 0.18); },
  open() { tone(330, 0.1, 'sine', 0.14, 0, 520); tone(520, 0.12, 'sine', 0.12, 0.08); },
  ok() { tone(523, 0.1, 'triangle', 0.18); tone(659, 0.1, 'triangle', 0.18, 0.09); tone(784, 0.18, 'triangle', 0.2, 0.18); },
  repair() { [392, 523, 659, 784].forEach((f, i) => tone(f, 0.12, 'square', 0.07, i * 0.08)); noise(0.15, 0.08, 0.3); },
  bad() { tone(200, 0.22, 'square', 0.11); tone(150, 0.28, 'square', 0.11, 0.12); },
  alarm() { tone(880, 0.16, 'square', 0.1); tone(660, 0.16, 'square', 0.1, 0.18); },
  overcharge() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.11, 'sawtooth', 0.1, i * 0.07)); },
  freeze() { tone(1200, 0.35, 'sine', 0.14, 0, 300); },
  fifty() { tone(500, 0.08, 'triangle', 0.14); tone(700, 0.08, 'triangle', 0.14, 0.08); },
  bet() { tone(440, 0.1, 'square', 0.1); tone(440, 0.1, 'square', 0.1, 0.14); },
  glitch() { for (let i = 0; i < 5; i++) tone(rand(200, 900), 0.05, 'sawtooth', 0.08, i * 0.05); },
  tick() { tone(1000, 0.04, 'sine', 0.08); },
  win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.15, 'triangle', 0.18, i * 0.12)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'triangle', 0.16, i * 0.22)); }
};

function spawnConfetti(count = 26) {
  const colors = ['#ffd93d', '#4ade80', '#60a5fa', '#f472b6', '#fb923c', '#a78bfa', '#4ff0e0'];
  const root = $('app');
  if (!root) return;
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.cssText = `left:${rand(2, 98)}%;top:-20px;background:${pick(colors)};
      animation-duration:${(Math.random() * 1.2 + 1.1).toFixed(2)}s;
      transform:rotate(${rand(0, 360)}deg);border-radius:${Math.random() > 0.5 ? '50%' : '2px'};`;
    root.appendChild(c);
    setTimeout(() => c.remove(), 2500);
  }
}

/* ---------- Persistencia de Estrellas y Progreso ---------- */
const STORAGE_KEY = 'matematikak_progress_v1';
const Progress = {
  data: {},
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) this.data = JSON.parse(raw) || {};
    } catch (e) { this.data = {}; }
  },
  save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data)); } catch (e) {}
  },
  getStars(modId, level) {
    return (this.data[modId] && this.data[modId][level]) || 0;
  },
  setStars(modId, level, stars) {
    if (!this.data[modId]) this.data[modId] = {};
    if (stars > (this.data[modId][level] || 0)) {
      this.data[modId][level] = stars;
      this.save();
    }
  },
  totalStars() {
    let sum = 0;
    for (const m in this.data) {
      for (const l in this.data[m]) sum += (this.data[m][l] || 0);
    }
    return sum;
  }
};
Progress.load();

/* ---------- Generador robusto de distractores numéricos ---------- */
function nearInts(ans, span = 3, min = 0, count = 2) {
  const s = new Set();
  let g = 0;
  while (s.size < count && g++ < 100) {
    const d = rand(1, Math.max(2, span)) * pick([-1, 1]);
    const w = ans + d;
    if (w !== ans && w >= min) s.add(w);
  }
  let extra = Math.max(min, ans + 1);
  while (s.size < count) {
    if (extra !== ans) s.add(extra);
    extra++;
  }
  return [...s];
}

function buildChoiceQuestion(text, ansLabel, wrongLabels, extra = {}) {
  const ansObj = LL(ansLabel);
  const uniqueWrongs = [];
  const seen = new Set([ansObj.es]);
  for (const w of wrongLabels) {
    const wObj = LL(w);
    if (!seen.has(wObj.es)) {
      seen.add(wObj.es);
      uniqueWrongs.push(wObj);
    }
    if (uniqueWrongs.length >= (extra.optCount ? extra.optCount - 1 : 2)) break;
  }
  let fallback = 1;
  while (uniqueWrongs.length < 2) {
    const fObj = LL(String(fallback++));
    if (!seen.has(fObj.es)) {
      seen.add(fObj.es);
      uniqueWrongs.push(fObj);
    }
  }
  const opts = shuffle([ansObj, ...uniqueWrongs]);
  return Object.assign({
    kind: 'choice',
    text: LL(text),
    options: opts,
    answerIndex: opts.findIndex(o => o.es === ansObj.es),
    visual: '',
    hint: LL(''),
    explain: LL(''),
    type: 'normal'
  }, extra);
}

/* ==========================================================================
   BIBLIOTECA DE ILUSTRACIONES VECTORIALES (SVG) PARA CONTAR Y PROBLEMAS
   ========================================================================== */
const ITEMS = [
  {
    id: 'manzana',
    esPlural: 'manzanas', esSing: 'manzana', esArt: 'las manzanas', esCuantos: 'Cuántas manzanas',
    euStem: 'sagar', euPlural: 'sagarrak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 15 C32 8, 37 5, 40 5" stroke="#78350f" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M34 12 C42 6, 50 10, 45 17 C40 20, 35 16, 34 12Z" fill="#4ade80"/>
      <path d="M32 17 C20 14, 10 23, 12 38 C14 51, 24 58, 32 55 C40 58, 50 51, 52 38 C54 23, 44 14, 32 17Z" fill="#ef4444"/>
      <ellipse cx="22" cy="29" rx="4" ry="7" transform="rotate(-20 22 29)" fill="#fca5a5" opacity="0.65"/>
    </svg>`
  },
  {
    id: 'estrella',
    esPlural: 'estrellas', esSing: 'estrella', esArt: 'las estrellas', esCuantos: 'Cuántas estrellas',
    euStem: 'izar', euPlural: 'izarrak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,5 39.8,21.5 58,24 44.6,36.8 48,55 32,46.2 16,55 19.4,36.8 6,24 24.2,21.5"
        fill="#ffd93d" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="26" cy="30" r="2.4" fill="#422006"/>
      <circle cx="38" cy="30" r="2.4" fill="#422006"/>
      <path d="M27 36 Q32 41 37 36" stroke="#422006" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'cohete',
    esPlural: 'cohetes', esSing: 'cohete', esArt: 'los cohetes', esCuantos: 'Cuántos cohetes',
    euStem: 'suziri', euPlural: 'suziriak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 48 L32 60 L38 48 Z" fill="#fb923c"/>
      <path d="M18 36 L10 48 L22 46 Z" fill="#ef4444"/>
      <path d="M46 36 L54 48 L42 46 Z" fill="#ef4444"/>
      <path d="M32 6 C21 18, 20 34, 22 48 L42 48 C44 34, 43 18, 32 6Z" fill="#e2e8f0" stroke="#38bdf8" stroke-width="2.5"/>
      <path d="M32 6 C26 13, 24 19, 23 22 L41 22 C40 19, 38 13, 32 6Z" fill="#ef4444"/>
      <circle cx="32" cy="33" r="6.5" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'pez',
    esPlural: 'peces', esSing: 'pez', esArt: 'los peces', esCuantos: 'Cuántos peces',
    euStem: 'arrain', euPlural: 'arrainak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="48,32 60,19 58,45" fill="#fb923c"/>
      <path d="M24 18 L34 10 L36 20 Z" fill="#f59e0b"/>
      <ellipse cx="29" cy="32" rx="21" ry="14" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>
      <path d="M28 19 Q33 32 28 45" stroke="#ffd93d" stroke-width="4" fill="none"/>
      <circle cx="17" cy="29" r="3" fill="#0f172a"/>
      <circle cx="16" cy="28" r="1" fill="#fff"/>
    </svg>`
  },
  {
    id: 'mariposa',
    esPlural: 'mariposas', esSing: 'mariposa', esArt: 'las mariposas', esCuantos: 'Cuántas mariposas',
    euStem: 'tximeleta', euPlural: 'tximeletak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="24" rx="13" ry="11" fill="#f472b6" stroke="#db2777" stroke-width="2"/>
      <ellipse cx="44" cy="24" rx="13" ry="11" fill="#f472b6" stroke="#db2777" stroke-width="2"/>
      <ellipse cx="22" cy="42" rx="10" ry="9" fill="#c084fc" stroke="#9333ea" stroke-width="2"/>
      <ellipse cx="42" cy="42" rx="10" ry="9" fill="#c084fc" stroke="#9333ea" stroke-width="2"/>
      <circle cx="19" cy="23" r="4" fill="#fde047"/>
      <circle cx="45" cy="23" r="4" fill="#fde047"/>
      <rect x="29.5" y="16" width="5" height="34" rx="2.5" fill="#1e293b"/>
      <path d="M31 16 Q26 8 22 10 M33 16 Q38 8 42 10" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'globo',
    esPlural: 'globos', esSing: 'globo', esArt: 'los globos', esCuantos: 'Cuántos globos',
    euStem: 'puxika', euPlural: 'puxikak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 45 Q36 53 30 60" stroke="#cbd5e1" stroke-width="2.2" fill="none"/>
      <polygon points="32,43 28,48 36,48" fill="#16a34a"/>
      <ellipse cx="32" cy="25" rx="16" ry="19" fill="#4ade80" stroke="#16a34a" stroke-width="2.5"/>
      <ellipse cx="25" cy="18" rx="4" ry="7" transform="rotate(-20 25 18)" fill="#bbf7d0" opacity="0.75"/>
    </svg>`
  },
  {
    id: 'flor',
    esPlural: 'flores', esSing: 'flor', esArt: 'las flores', esCuantos: 'Cuántas flores',
    euStem: 'lore', euPlural: 'loreak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="14" r="9" fill="#fb7185"/>
      <circle cx="49" cy="26" r="9" fill="#fb7185"/>
      <circle cx="43" cy="46" r="9" fill="#fb7185"/>
      <circle cx="21" cy="46" r="9" fill="#fb7185"/>
      <circle cx="15" cy="26" r="9" fill="#fb7185"/>
      <circle cx="32" cy="31" r="10" fill="#ffd93d" stroke="#f59e0b" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'galleta',
    esPlural: 'galletas', esSing: 'galleta', esArt: 'las galletas', esCuantos: 'Cuántas galletas',
    euStem: 'gaileta', euPlural: 'gailetak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="23" fill="#d97706" stroke="#92400e" stroke-width="3"/>
      <circle cx="23" cy="23" r="3.5" fill="#451a03"/>
      <circle cx="39" cy="21" r="3" fill="#451a03"/>
      <circle cx="33" cy="33" r="3.6" fill="#451a03"/>
      <circle cx="21" cy="38" r="3" fill="#451a03"/>
      <circle cx="42" cy="39" r="3.4" fill="#451a03"/>
      <circle cx="30" cy="46" r="2.8" fill="#451a03"/>
    </svg>`
  },
  {
    id: 'planeta',
    esPlural: 'planetas', esSing: 'planeta', esArt: 'los planetas', esCuantos: 'Cuántos planetas',
    euStem: 'planeta', euPlural: 'planetak',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="15" fill="#a78bfa" stroke="#7c3aed" stroke-width="2.5"/>
      <ellipse cx="32" cy="32" rx="27" ry="8" transform="rotate(-18 32 32)" fill="none" stroke="#fde047" stroke-width="4.5"/>
    </svg>`
  }
];

function getItemById(id) {
  return ITEMS.find(x => x.id === id) || ITEMS[0];
}

/* ---------- Colores y Formas para Juegos de Series ---------- */
const SERIES_COLORS = [
  { id: 'rojo',     hex: '#ef4444', stroke: '#991b1b', name: L('Rojo', 'Gorria') },
  { id: 'azul',     hex: '#2563eb', stroke: '#1e3a8a', name: L('Azul', 'Urdina') },
  { id: 'amarillo', hex: '#facc15', stroke: '#a16207', name: L('Amarillo', 'Horia') },
  { id: 'verde',    hex: '#22c55e', stroke: '#14532d', name: L('Verde', 'Berdea') },
  { id: 'morado',   hex: '#a855f7', stroke: '#581c87', name: L('Morado', 'Morea') },
  { id: 'naranja',  hex: '#f97316', stroke: '#9a3412', name: L('Naranja', 'Laranja') }
];

const SERIES_SHAPES = {
  circle:   { id: 'circle',   name: L('Círculo', 'Zirkulua') },
  square:   { id: 'square',   name: L('Cuadrado', 'Karratua') },
  triangle: { id: 'triangle', name: L('Triángulo', 'Triangelua') },
  star:     { id: 'star',     name: L('Estrella', 'Izarra') },
  diamond:  { id: 'diamond',  name: L('Rombo', 'Erronboa') }
};

function renderColorShapeSVG(colorId, shapeId = 'circle') {
  const c = SERIES_COLORS.find(x => x.id === colorId) || SERIES_COLORS[0];
  if (shapeId === 'square') {
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="48" height="48" rx="9" fill="${c.hex}" stroke="${c.stroke}" stroke-width="4"/>
      <rect x="15" y="14" width="16" height="7" rx="3.5" fill="#fff" opacity="0.4"/>
    </svg>`;
  }
  if (shapeId === 'triangle') {
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,7 58,55 6,55" fill="${c.hex}" stroke="${c.stroke}" stroke-width="4" stroke-linejoin="round"/>
    </svg>`;
  }
  if (shapeId === 'star') {
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,5 39.8,21.5 58,24 44.6,36.8 48,55 32,46.2 16,55 19.4,36.8 6,24 24.2,21.5"
        fill="${c.hex}" stroke="${c.stroke}" stroke-width="3.8" stroke-linejoin="round"/>
    </svg>`;
  }
  if (shapeId === 'diamond') {
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,6 57,32 32,58 7,32" fill="${c.hex}" stroke="${c.stroke}" stroke-width="4" stroke-linejoin="round"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="25" fill="${c.hex}" stroke="${c.stroke}" stroke-width="4"/>
    <ellipse cx="23" cy="22" rx="7" ry="4.5" transform="rotate(-30 23 22)" fill="#fff" opacity="0.45"/>
  </svg>`;
}

function getTokenLabel(token) {
  const c = SERIES_COLORS.find(x => x.id === token.color) || SERIES_COLORS[0];
  if (!token.shape || token.shape === 'circle' && !token.showShapeName) {
    return c.name;
  }
  const sh = SERIES_SHAPES[token.shape] || SERIES_SHAPES.circle;
  return L(`${sh.name.es} ${c.name.es.toLowerCase()}`, `${sh.name.eu} ${c.name.eu.toLowerCase()}`);
}
