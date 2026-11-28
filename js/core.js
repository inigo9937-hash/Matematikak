'use strict';
/* ==========================================================================
   MATEMATIKAK — Núcleo compartido Trilingüe (ES · EU · EN):
   Idioma ES/EU/EN, Audio, Lectura Guiada por Voz para No Lectores (TTS + Foco),
   Pictogramas estilo ARASAAC, Accesibilidad (Auto-Voz / Calma / Lectura Fácil),
   Economía de Estrellas + Logros, Telemetría e Informe Docente, y Niveles PIN.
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
const fmt = n => {
  if (Number.isInteger(n)) return String(n);
  const s = String(Math.round(n * 100) / 100);
  return window.LANG === 'en' ? s : s.replace('.', ',');
};

/* ---------- Sistema Trilingüe (Español / Euskara / English) ---------- */
window.LANG = 'es';
const L = (es, eu, en) => ({ es, eu, en: en !== undefined ? en : es });
const LL = v => {
  if (v && typeof v === 'object' && 'es' in v) {
    return { es: v.es, eu: v.eu, en: v.en !== undefined ? v.en : v.es };
  }
  const s = String(v);
  return { es: s, eu: s, en: s };
};
const tr = v => {
  if (v && typeof v === 'object' && 'es' in v) {
    return v[window.LANG] !== undefined ? v[window.LANG] : v.es;
  }
  return v;
};
const fill = (lObj, params = {}) => {
  let s = tr(lObj);
  for (const k in params) s = s.replaceAll('{' + k + '}', params[k]);
  return s;
};

const langListeners = [];
function onLangChange(fn) { langListeners.push(fn); }
function setLang(lang) {
  if (lang !== 'es' && lang !== 'eu' && lang !== 'en') return;
  TTS.stop();
  window.LANG = lang;
  document.documentElement.lang = window.LANG;
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === window.LANG);
  });
  langListeners.forEach(fn => fn());
}
function toggleGlobalLang() {
  const order = ['es', 'eu', 'en'];
  const next = order[(order.indexOf(window.LANG) + 1) % order.length];
  setLang(next);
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
  pop(i = 0) { tone(SCALE_NOTES[Math.abs(i) % SCALE_NOTES.length], 0.11, 'triangle', 0.16); },
  countNote(n) { tone(SCALE_NOTES[Math.max(0, n - 1) % SCALE_NOTES.length], 0.14, 'sine', 0.18); },
  open() { tone(330, 0.1, 'sine', 0.14, 0, 520); tone(520, 0.12, 'sine', 0.12, 0.08); },
  ok() { tone(523, 0.1, 'triangle', 0.18); tone(659, 0.1, 'triangle', 0.18, 0.09); tone(784, 0.18, 'triangle', 0.2, 0.18); },
  repair() { [392, 523, 659, 784].forEach((f, i) => tone(f, 0.12, 'square', 0.07, i * 0.08)); noise(0.15, 0.08, 0.3); },
  softRetry() { tone(350, 0.14, 'sine', 0.12); tone(310, 0.16, 'sine', 0.1, 0.1); },
  bad() { tone(200, 0.2, 'square', 0.1); tone(155, 0.25, 'square', 0.1, 0.12); },
  alarm() { if (AccessConfig.calmMode) return; tone(880, 0.16, 'square', 0.1); tone(660, 0.16, 'square', 0.1, 0.18); },
  overcharge() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.11, 'sawtooth', 0.1, i * 0.07)); },
  freeze() { tone(1200, 0.35, 'sine', 0.14, 0, 300); },
  fifty() { tone(500, 0.08, 'triangle', 0.14); tone(700, 0.08, 'triangle', 0.14, 0.08); },
  bet() { tone(440, 0.1, 'square', 0.1); tone(440, 0.1, 'square', 0.1, 0.14); },
  glitch() { if (AccessConfig.easyRead) return; for (let i = 0; i < 5; i++) tone(rand(200, 900), 0.05, 'sawtooth', 0.08, i * 0.05); },
  tick() { if (AccessConfig.calmMode) return; tone(1000, 0.04, 'sine', 0.08); },
  win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.15, 'triangle', 0.18, i * 0.12)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'triangle', 0.16, i * 0.22)); }
};

function spawnConfetti(count = 26) {
  if (AccessConfig.easyRead) return;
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

/* ==========================================================================
   ACCESIBILIDAD SENSORIAL Y COGNITIVA (Auto-Voz, Modo Calma, Lectura Fácil)
   ========================================================================== */
const ACCESS_KEY = 'matematikak_access_v1';
const AccessConfig = {
  calmMode: false,
  easyRead: false,
  autoRead: false,
  pictosOn: true,
  darkMode: false,
  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(ACCESS_KEY) || '{}');
      this.calmMode = !!raw.calmMode;
      this.easyRead = !!raw.easyRead;
      this.autoRead = !!raw.autoRead;
      this.darkMode = !!raw.darkMode;
      if (typeof raw.pictosOn === 'boolean') this.pictosOn = raw.pictosOn;
    } catch (e) {}
  },
  save() {
    try {
      localStorage.setItem(ACCESS_KEY, JSON.stringify({
        calmMode: this.calmMode,
        easyRead: this.easyRead,
        autoRead: this.autoRead,
        pictosOn: this.pictosOn,
        darkMode: this.darkMode
      }));
    } catch (e) {}
    this.applyDOM();
  },
  applyDOM() {
    if (document.body) {
      document.body.classList.toggle('calm-mode', this.calmMode);
      document.body.classList.toggle('easy-read', this.easyRead);
      document.body.classList.toggle('dark', this.darkMode);
    }
  }
};
AccessConfig.load();

/* ---------- Síntesis de Voz y Lectura Guiada para No Lectores (ES / EU / EN) ---------- */
const TTS = {
  speaking: false,
  seqTimer: null,
  activeBtn: null,
  focusedEls: [],

  cleanForSpeech(rawText, lang) {
    let s = String(rawText || '').replace(/<[^>]+>/g, ' ');
    s = s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ');
    if (lang === 'eu') {
      s = s
        .replace(/\[\s*\?\s*\]/g, ' zein zenbaki ')
        .replace(/=\s*\?/g, ' berdin zenbat ')
        .replace(/\+/g, ' gehi ')
        .replace(/−|-(?![a-zA-ZáéíóúñÁÉÍÓÚÑ])/g, ' ken ')
        .replace(/-/g, ' ')
        .replace(/[×*]/g, ' bider ')
        .replace(/÷/g, ' zati ')
        .replace(/=/g, ' berdin ')
        .replace(/m²/g, ' metro karratu ')
        .replace(/m³/g, ' metro kubiko ')
        .replace(/€/g, ' euro ')
        .replace(/%/g, ' ehuneko ');
    } else if (lang === 'en') {
      s = s
        .replace(/\[\s*\?\s*\]/g, ' what number ')
        .replace(/=\s*\?/g, ' equals how much ')
        .replace(/\+/g, ' plus ')
        .replace(/−|-(?![a-zA-ZáéíóúñÁÉÍÓÚÑ])/g, ' minus ')
        .replace(/-/g, ' ')
        .replace(/[×*]/g, ' times ')
        .replace(/÷/g, ' divided by ')
        .replace(/=/g, ' equals ')
        .replace(/m²/g, ' square meters ')
        .replace(/m³/g, ' cubic meters ')
        .replace(/€/g, ' euros ')
        .replace(/%/g, ' percent ');
    } else {
      s = s
        .replace(/\[\s*\?\s*\]/g, ' qué número ')
        .replace(/=\s*\?/g, ' igual a cuánto ')
        .replace(/\+/g, ' más ')
        .replace(/−|-(?![a-zA-ZáéíóúñÁÉÍÓÚÑ])/g, ' menos ')
        .replace(/-/g, ' ')
        .replace(/[×*]/g, ' por ')
        .replace(/÷/g, ' dividido entre ')
        .replace(/=/g, ' igual a ')
        .replace(/m²/g, ' metros cuadrados ')
        .replace(/m³/g, ' metros cúbicos ')
        .replace(/€/g, ' euros ')
        .replace(/%/g, ' por ciento ');
    }
    return s.replace(/\s+/g, ' ').trim();
  },

  clearHighlights() {
    this.focusedEls.forEach(el => {
      if (el && el.classList) el.classList.remove('tts-reading-focus');
    });
    this.focusedEls = [];
    if (this.activeBtn && this.activeBtn.classList) {
      this.activeBtn.classList.remove('speaking');
    }
    this.activeBtn = null;
    document.querySelectorAll('.speaking').forEach(b => b.classList.remove('speaking'));
    document.querySelectorAll('.tts-reading-focus').forEach(el => el.classList.remove('tts-reading-focus'));
  },

  stop() {
    clearTimeout(this.seqTimer);
    this.seqTimer = null;
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
    this.speaking = false;
    this.clearHighlights();
  },

  pickVoice() {
    const langCode = window.LANG === 'eu' ? 'eu-ES' : window.LANG === 'en' ? 'en-US' : 'es-ES';
    const prefix = window.LANG === 'eu' ? 'eu' : window.LANG === 'en' ? 'en' : 'es';
    const voices = ('speechSynthesis' in window && window.speechSynthesis.getVoices)
      ? window.speechSynthesis.getVoices()
      : [];
    const match = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(langCode.toLowerCase()))
      || voices.find(v => v.lang && v.lang.toLowerCase().startsWith(prefix));
    return { langCode, match };
  },

  speak(text, btnEl = null, focusEl = null) {
    if (!('speechSynthesis' in window)) return;
    if (this.speaking && this.activeBtn === btnEl && btnEl !== null) {
      this.stop();
      return;
    }
    this.stop();
    const clean = this.cleanForSpeech(text, window.LANG);
    if (!clean) return;
    try {
      const { langCode, match } = this.pickVoice();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = langCode;
      u.rate = 0.89;
      if (match) u.voice = match;

      this.speaking = true;
      this.activeBtn = btnEl;
      if (btnEl && btnEl.classList) btnEl.classList.add('speaking');
      if (focusEl && focusEl.classList) {
        focusEl.classList.add('tts-reading-focus');
        this.focusedEls.push(focusEl);
      }
      const done = () => {
        this.speaking = false;
        this.clearHighlights();
      };
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
    } catch (e) {
      this.speaking = false;
      this.clearHighlights();
    }
  },

  // Lee una secuencia (enunciado + opciones una por una iluminando cada botón en pantalla)
  speakSequence(steps, triggerBtn = null) {
    if (!('speechSynthesis' in window)) return;
    if (this.speaking && this.activeBtn === triggerBtn && triggerBtn !== null) {
      this.stop();
      return;
    }
    this.stop();
    const valid = (steps || []).filter(st => st && this.cleanForSpeech(st.text, window.LANG));
    if (!valid.length) return;

    this.speaking = true;
    this.activeBtn = triggerBtn;
    if (triggerBtn && triggerBtn.classList) triggerBtn.classList.add('speaking');

    let idx = 0;
    const playNext = () => {
      if (!this.speaking || idx >= valid.length) {
        this.speaking = false;
        this.clearHighlights();
        return;
      }
      this.focusedEls.forEach(el => el && el.classList && el.classList.remove('tts-reading-focus'));
      this.focusedEls = [];

      const cur = valid[idx++];
      const clean = this.cleanForSpeech(cur.text, window.LANG);
      const { langCode, match } = this.pickVoice();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = langCode;
      u.rate = 0.88;
      if (match) u.voice = match;

      if (cur.focusEl && cur.focusEl.classList) {
        cur.focusEl.classList.add('tts-reading-focus');
        this.focusedEls.push(cur.focusEl);
      }
      u.onend = () => {
        if (!this.speaking) return;
        this.seqTimer = setTimeout(playNext, 260);
      };
      u.onerror = () => {
        this.speaking = false;
        this.clearHighlights();
      };
      try {
        window.speechSynthesis.speak(u);
      } catch (e) {
        this.speaking = false;
        this.clearHighlights();
      }
    };

    playNext();
  }
};

/* ==========================================================================
   APOYO PICTOGRÁFICO EN ENUNCIADOS (ESTILO ARASAAC — ES, EU & EN)
   ========================================================================== */
const PICTO_RULES = [
  // Español
  { re: /\b(manzanas?)\b/gi, ico: '🍎' },
  { re: /\b(cestas?)\b/gi, ico: '🧺' },
  { re: /\b(abuelos?|abuelas?)\b/gi, ico: '👴' },
  { re: /\b(globos?)\b/gi, ico: '🎈' },
  { re: /\b(peceras?)\b/gi, ico: '🏺' },
  { re: /\b(peces|pez)\b/gi, ico: '🐟' },
  { re: /\b(mariposas?)\b/gi, ico: '🦋' },
  { re: /\b(sobres?)\b/gi, ico: '✉️' },
  { re: /\b(cromos?)\b/gi, ico: '🃏' },
  { re: /\b(galletas?)\b/gi, ico: '🍪' },
  { re: /\b(amigos?|amigas?)\b/gi, ico: '🧑‍🤝‍🧑' },
  { re: /\b(cuentos?|libros?)\b/gi, ico: '📘' },
  { re: /\b(libretas?|cuadernos?)\b/gi, ico: '📓' },
  { re: /\b(lápices|lapices|lápiz|lapiz|pinturas?|rotuladores?)\b/gi, ico: '✏️' },
  { re: /\b(estuches?)\b/gi, ico: '🎒' },
  { re: /\b(billetes?)\b/gi, ico: '💵' },
  { re: /(\d+\s*€|\beuros?\b)/gi, ico: '💶' },
  { re: /\b(autobús|autobus|autobuses)\b/gi, ico: '🚌' },
  { re: /\b(personas?|estudiantes?|alumnos?|niños?|niñas?)\b/gi, ico: '🧒' },
  { re: /\b(entradas?)\b/gi, ico: '🎟️' },
  { re: /\b(palomitas)\b/gi, ico: '🍿' },
  { re: /\b(bibliotecas?)\b/gi, ico: '🏛️' },
  { re: /\b(cajas?)\b/gi, ico: '📦' },
  { re: /\b(estanterías?|estanterias?)\b/gi, ico: '🗄️' },
  { re: /\b(bandejas?)\b/gi, ico: '🍽️' },
  { re: /\b(cruasanes|croissants?)\b/gi, ico: '🥐' },
  { re: /\b(caramelos?)\b/gi, ico: '🍬' },
  { re: /\b(pelotas?|balones?)\b/gi, ico: '⚽' },
  // Euskara
  { re: /\b(sagarrak|sagar)\b/gi, ico: '🍎' },
  { re: /\b(saskian|saskia)\b/gi, ico: '🧺' },
  { re: /\b(aitonak|aitona)\b/gi, ico: '👴' },
  { re: /\b(puxikak|puxika)\b/gi, ico: '🎈' },
  { re: /\b(arrainontzian|arrainontzia)\b/gi, ico: '🏺' },
  { re: /\b(arrainak|arrain)\b/gi, ico: '🐟' },
  { re: /\b(tximeletak|tximeleta)\b/gi, ico: '🦋' },
  { re: /\b(kromo-zorro|zorroak|zorro)\b/gi, ico: '✉️' },
  { re: /\b(kromoak|kromo)\b/gi, ico: '🃏' },
  { re: /\b(gailetak|gaileta)\b/gi, ico: '🍪' },
  { re: /\b(lagunen|lagunak|lagun)\b/gi, ico: '🧑‍🤝‍🧑' },
  { re: /\b(ipuin|liburuak|liburu)\b/gi, ico: '📘' },
  { re: /\b(arkatzak|arkatz|margoak)\b/gi, ico: '✏️' },
  { re: /\b(estutxean|estutxea?|estutxe)\b/gi, ico: '🎒' },
  { re: /\b(billetearekin|billetea?|billete)\b/gi, ico: '💵' },
  { re: /\b(autobusean|autobusak|autobus)\b/gi, ico: '🚌' },
  { re: /\b(ikasleak|ikasle|haurrak|haur)\b/gi, ico: '🧒' },
  { re: /\b(sarrerak|sarrera)\b/gi, ico: '🎟️' },
  { re: /\b(krispeta-kutxa|krispeta-ontzi|krispetak)\b/gi, ico: '🍿' },
  { re: /\b(kutxak|kutxa)\b/gi, ico: '📦' },
  { re: /\b(apalategitan|apalategiko|apalategi)\b/gi, ico: '🗄️' },
  { re: /\b(erretiluak|erretilu)\b/gi, ico: '🍽️' },
  { re: /\b(gozokiak|gozoki)\b/gi, ico: '🍬' },
  // English
  { re: /\b(apples?)\b/gi, ico: '🍎' },
  { re: /\b(baskets?)\b/gi, ico: '🧺' },
  { re: /\b(grandpas?|grandfathers?|grandmas?)\b/gi, ico: '👴' },
  { re: /\b(balloons?)\b/gi, ico: '🎈' },
  { re: /\b(fishbowls?|tanks?)\b/gi, ico: '🏺' },
  { re: /\b(fish|fishes)\b/gi, ico: '🐟' },
  { re: /\b(butterflies|butterfly)\b/gi, ico: '🦋' },
  { re: /\b(packs?)\b/gi, ico: '✉️' },
  { re: /\b(stickers?|trading cards?)\b/gi, ico: '🃏' },
  { re: /\b(cookies?|biscuits?)\b/gi, ico: '🍪' },
  { re: /\b(friends?)\b/gi, ico: '🧑‍🤝‍🧑' },
  { re: /\b(storybooks?|books?)\b/gi, ico: '📘' },
  { re: /\b(notebooks?)\b/gi, ico: '📓' },
  { re: /\b(pencils?|markers?)\b/gi, ico: '✏️' },
  { re: /\b(pencil cases?)\b/gi, ico: '🎒' },
  { re: /\b(bills?|banknotes?)\b/gi, ico: '💵' },
  { re: /\b(buses|bus)\b/gi, ico: '🚌' },
  { re: /\b(people|students?|kids?|children)\b/gi, ico: '🧒' },
  { re: /\b(tickets?)\b/gi, ico: '🎟️' },
  { re: /\b(popcorn)\b/gi, ico: '🍿' },
  { re: /\b(libraries|library)\b/gi, ico: '🏛️' },
  { re: /\b(boxes|box)\b/gi, ico: '📦' },
  { re: /\b(shelves|shelf)\b/gi, ico: '🗄️' },
  { re: /\b(trays?)\b/gi, ico: '🍽️' },
  { re: /\b(candies|sweets)\b/gi, ico: '🍬' }
];

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatWithPictograms(rawText) {
  const safe = escapeHTML(rawText);
  if (!AccessConfig.pictosOn) return safe;
  const tokens = [];
  let out = safe;
  PICTO_RULES.forEach(rule => {
    out = out.replace(rule.re, match => {
      const idx = tokens.length;
      tokens.push(`<span class="picto-chip"><span class="picto-ico">${rule.ico}</span>${match}</span>`);
      return `@@PICTO_${idx}@@`;
    });
  });
  tokens.forEach((html, idx) => {
    out = out.replace(`@@PICTO_${idx}@@`, html);
  });
  return out;
}

/* ==========================================================================
   PROGRESO DE ESTRELLAS + ECONOMÍA DE FICHAS + TIENDA E INSIGNIAS
   ========================================================================== */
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
    const prev = this.data[modId][level] || 0;
    if (stars > prev) {
      this.data[modId][level] = stars;
      this.save();
    }
    if (stars > 0) Rewards.addCoins(stars);
    Rewards.checkAllBadges();
  },
  totalStars() {
    let sum = 0;
    const activeMonthKey = window.MonthlyRuntime ? `monthly_${window.MonthlyRuntime.getActivePeriod()}` : null;
    for (const m in this.data) {
      if (m.startsWith('monthly_') && m !== activeMonthKey) continue;
      for (const l in this.data[m]) sum += (this.data[m][l] || 0);
    }
    return sum;
  },
  maxPossibleStars() {
    return 90;
  }
};
Progress.load();

const SHOP_AVATARS = [
  { id: 'pato_ventura', ico: '🐥', cost: 0, name: L('Pato Ventura', 'Pato Ventura', 'Pato Ventura') },
  { id: 'chick',   ico: '🐣', cost: 0,  name: L('Explorador', 'Esploratzailea', 'Explorer') },
  { id: 'fox',     ico: '🦊', cost: 4,  name: L('Zorro Ágil', 'Azeri Bizkorra', 'Clever Fox') },
  { id: 'owl',     ico: '🦉', cost: 6,  name: L('Búho Sabio', 'Hontz Jakintsua', 'Wise Owl') },
  { id: 'dolphin', ico: '🐬', cost: 8,  name: L('Delfín Veloz', 'Izurde Azkarra', 'Swift Dolphin') },
  { id: 'robot',   ico: '🤖', cost: 10, name: L('Robot Pitágoras', 'Pitagoras Robota', 'Pythagoras Bot') },
  { id: 'unicorn', ico: '🦄', cost: 12, name: L('Unicornio Lunar', 'Adarbakar Ilargikoa', 'Moon Unicorn') },
  { id: 'dragon',  ico: '🐉', cost: 15, name: L('Dragón Geométrico', 'Dragoi Geometrikoa', 'Geo Dragon') },
  { id: 'astro',   ico: '👩‍🚀', cost: 18, name: L('Comandante Estelar', 'Izar-Komandantea', 'Star Commander') }
];

const SHOP_THEMES = [
  { id: 'cosmos', ico: '☀️', cost: 0,  preview: '#58cc02', name: L('Blanco HitzBidaia', 'Zuri HitzBidaia', 'HitzBidaia Snow') },
  { id: 'ocean',  ico: '🌊', cost: 5,  preview: '#1cb0f6', name: L('Brisa Turquesa', 'Haize Turkesa', 'Turquoise Breeze') },
  { id: 'forest', ico: '🌲', cost: 5,  preview: '#2ec4b6', name: L('Bosque Esmeralda', 'Baso Esmeralda', 'Emerald Forest') },
  { id: 'sunset', ico: '🌅', cost: 8,  preview: '#ff9600', name: L('Sol Dorado', 'Urrezko Eguzkia', 'Golden Sun') },
  { id: 'galaxy', ico: '👑', cost: 10, preview: '#ce82ff', name: L('Nube Violeta', 'Hodei Morea', 'Violet Cloud') }
];

const BADGES_CATALOG = [
  {
    id: 'ventura_friend', ico: '🐥',
    name: L('Amigo de Pato Ventura', 'Pato Venturaren laguna', 'Pato Ventura’s Buddy'),
    desc: L('Saluda o escucha a tu mascota amarilla Pato Ventura.', 'Agurtu edo entzun Pato Ventura maskota horiari.', 'Greet or listen to your yellow mascot Pato Ventura.')
  },
  {
    id: 'mistake_master', ico: '💪',
    name: L('Superador de errores', 'Akatsen gainditzailea', 'Mistake Overcomer'),
    desc: L('Supera un reto desde el Apartado de Errores (el mismo o uno parecido).', 'Gainditu erronka bat Akatsen Ataletik (berdina edo antzekoa).', 'Overcome a challenge from the Mistake Section (same or similar).')
  },
  {
    id: 'first_step', ico: '🌱',
    name: L('Primeros pasos', 'Lehen urratsak', 'First Steps'),
    desc: L('Completa tu primera sesión de actividades.', 'Osatu zure lehen jarduera-saioa.', 'Complete your first activity round.')
  },
  {
    id: 'ten_master', ico: '🔟',
    name: L('Maestro de las decenas', 'Hamarrekoen maisua', 'Master of Tens'),
    desc: L('Acierta actividades de decenas y bloques Base 10.', 'Asmatu hamarrekoen eta Oinarri 10eko jarduerak.', 'Solve Base-10 and tens activities.')
  },
  {
    id: 'carry_pro', ico: '🧱',
    name: L('Conquistador de llevadas', 'Eramandakoen maisua', 'Regrouping Pro'),
    desc: L('Supera sumas o restas con llevada.', 'Gainditu burukodun batuketak edo kenketak.', 'Master addition or subtraction with regrouping.')
  },
  {
    id: 'streak_5', ico: '🔥',
    name: L('Racha imparable', 'Bolada geldiezina', 'Unstoppable Streak'),
    desc: L('Consigue 5 aciertos seguidos.', 'Lortu 5 asmatze jarraian.', 'Get 5 right answers in a row.')
  },
  {
    id: 'pattern_artist', ico: '🎨',
    name: L('Artista de patrones', 'Patroien artista', 'Pattern Artist'),
    desc: L('Supera una partida de Series con Colores.', 'Gainditu Kolore-Segiden partida bat.', 'Complete a Color Patterns round.')
  },
  {
    id: 'visual_thinker', ico: '🧮',
    name: L('Estratega visual', 'Estratega bisuala', 'Visual Strategist'),
    desc: L('Usa la Recta Numérica o los Bloques Base 10.', 'Erabili Zuzen Numerikoa edo Oinarri 10eko blokeak.', 'Use the Number Line or Base-10 Blocks.')
  },
  {
    id: 'problem_detective', ico: '🧩',
    name: L('Detective de problemas', 'Problemen detektibea', 'Problem Detective'),
    desc: L('Supera una partida de Problemas Matemáticos.', 'Gainditu Problema Matematikoen partida bat.', 'Complete a Word Problems round.')
  },
  {
    id: 'pitagoras_hero', ico: '🛰️',
    name: L('Héroe de Pitágoras‑6', 'Pitagoras‑6ko heroia', 'Pythagoras‑6 Hero'),
    desc: L('Salva la estación espacial en Sala de Control.', 'Salbatu espazio-estazioa Kontrol Gelan.', 'Save the space station in Control Room.')
  },
  {
    id: 'star_collector', ico: '🌟',
    name: L('Coleccionista estelar', 'Izar-biltzailea', 'Star Collector'),
    desc: L('Consigue 15 o más estrellas en total.', 'Lortu guztira 15 izar edo gehiago.', 'Earn 15 or more stars in total.')
  }
];

const REWARDS_KEY = 'matematikak_rewards_v1';
const Rewards = {
  coins: 0,
  avatars: ['pato_ventura', 'chick'],
  currentAvatar: 'pato_ventura',
  themes: ['cosmos'],
  currentTheme: 'cosmos',
  badges: [],
  customBadges: [],
  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(REWARDS_KEY) || 'null');
      if (raw) {
        this.coins = raw.coins || 0;
        this.avatars = raw.avatars || ['pato_ventura', 'chick'];
        if (!this.avatars.includes('pato_ventura')) this.avatars.unshift('pato_ventura');
        this.currentAvatar = raw.currentAvatar || 'pato_ventura';
        this.themes = raw.themes || ['cosmos'];
        this.currentTheme = raw.currentTheme || 'cosmos';
        this.badges = raw.badges || [];
        this.customBadges = raw.customBadges || [];
      } else {
        this.coins = Progress.totalStars();
      }
    } catch (e) {}
    this.applyTheme();
  },
  save() {
    try {
      localStorage.setItem(REWARDS_KEY, JSON.stringify({
        coins: this.coins,
        avatars: this.avatars,
        currentAvatar: this.currentAvatar,
        themes: this.themes,
        currentTheme: this.currentTheme,
        badges: this.badges,
        customBadges: this.customBadges
      }));
    } catch (e) {}
  },
  addCoins(n) {
    this.coins += n;
    this.save();
  },
  buyAvatar(id) {
    const av = SHOP_AVATARS.find(x => x.id === id);
    if (!av) return false;
    if (!this.avatars.includes(id)) {
      if (this.coins < av.cost) return false;
      this.coins -= av.cost;
      this.avatars.push(id);
    }
    this.currentAvatar = id;
    this.save();
    return true;
  },
  buyTheme(id) {
    const th = SHOP_THEMES.find(x => x.id === id);
    if (!th) return false;
    if (!this.themes.includes(id)) {
      if (this.coins < th.cost) return false;
      this.coins -= th.cost;
      this.themes.push(id);
    }
    this.currentTheme = id;
    this.applyTheme();
    this.save();
    return true;
  },
  applyTheme() {
    if (!document.body) return;
    SHOP_THEMES.forEach(t => document.body.classList.remove('theme-' + t.id));
    if (this.currentTheme && this.currentTheme !== 'cosmos') {
      document.body.classList.add('theme-' + this.currentTheme);
    }
  },
  getAvatarIcon() {
    const a = SHOP_AVATARS.find(x => x.id === this.currentAvatar) || SHOP_AVATARS[0];
    return a.ico;
  },
  unlockBadge(badgeId) {
    if (this.badges.includes(badgeId)) return;
    this.badges.push(badgeId);
    this.coins += 2;
    this.save();
    const b = BADGES_CATALOG.find(x => x.id === badgeId);
    if (b && typeof window.showBadgeToast === 'function') {
      window.showBadgeToast(b);
    }
  },
  unlockCustomBadge(badgeObj) {
    if (!badgeObj || !badgeObj.id) return;
    if (!this.customBadges.some(x => x.id === badgeObj.id)) {
      this.customBadges.push(badgeObj);
    }
    if (this.badges.includes(badgeObj.id)) return;
    this.badges.push(badgeObj.id);
    this.coins += 2;
    this.save();
    if (typeof window.showBadgeToast === 'function') {
      window.showBadgeToast(badgeObj);
    }
  },
  checkAllBadges() {
    if (Progress.totalStars() >= 1) this.unlockBadge('first_step');
    if (Progress.totalStars() >= 15) this.unlockBadge('star_collector');
    if (Progress.getStars('series_colores', 'bajo') > 0 || Progress.getStars('series_colores', 'medio') > 0 || Progress.getStars('series_colores', 'alto') > 0) {
      this.unlockBadge('pattern_artist');
    }
    if (Progress.getStars('problemas', 'bajo') > 0 || Progress.getStars('problemas', 'medio') > 0 || Progress.getStars('problemas', 'alto') > 0) {
      this.unlockBadge('problem_detective');
    }
    if (Progress.getStars('sala_control', 'bajo') > 0 || Progress.getStars('sala_control', 'medio') > 0 || Progress.getStars('sala_control', 'alto') > 0) {
      this.unlockBadge('pitagoras_hero');
    }
  }
};
Rewards.load();

/* ==========================================================================
   TELEMETRÍA PEDAGÓGICA E INFORME RÁPIDO PARA EL AULA (ES / EU / EN)
   ========================================================================== */
const SKILL_NAMES = {
  conteo_1_10:           L('Conteo inicial con imágenes (1-10)', 'Hasierako zenbaketa irudiekin (1-10)', 'Early counting with pictures (1-10)'),
  conteo_decenas:        L('Conteo de decenas y tableros de 10', 'Hamarrekoen zenbaketa eta 10eko taulak', 'Counting tens and ten-frames'),
  valor_posicional:      L('Valor posicional (Centenas, Decenas y Unidades)', 'Balio posizionala (Ehunekoak, Hamarrekoak, Unitateak)', 'Place value (Hundreds, Tens & Ones)'),
  atencion_selectiva:    L('Atención selectiva y clasificación visual', 'Arreta selektiboa eta sailkapen bisuala', 'Selective attention & visual sorting'),
  secuencias_numericas:  L('Secuencias y rectas numéricas', 'Zenbaki-segidak eta zuzenak', 'Number sequences & number lines'),
  anterior_posterior:    L('Número anterior y posterior / cambio de decena', 'Aurreko eta ondorengo zenbakia', 'Before & after numbers / crossing tens'),
  ordenar_numeros:       L('Comparación y ordenación de números', 'Zenbakien konparazioa eta ordenazioa', 'Comparing & ordering numbers'),
  series_colores:        L('Series lógicas de colores y formas', 'Kolore eta formen segida logikoak', 'Color & shape logic patterns'),
  sumas_basicas:         L('Sumas básicas y amigos del 10', 'Oinarrizko batuketak eta 10aren lagunak', 'Basic addition & friends of 10'),
  sumas_sin_llevada:     L('Sumas de 2 cifras sin llevada', '2 zifrako batuketak eramandakorik gabe', '2-digit addition without regrouping'),
  sumas_con_llevada:     L('Sumas con llevada', 'Eramandako batuketak', 'Addition with regrouping (carrying)'),
  piramides_numericas:   L('Pirámides numéricas y sumas combinadas', 'Zenbaki-piramideak eta batuketa konbinatuak', 'Number pyramids & multi-addends'),
  restas_basicas:        L('Restas iniciales y cuánto falta para llegar', 'Hasierako kenketak eta zenbat falta den', 'Basic subtraction & how many more'),
  restas_sin_llevada:    L('Restas de 2 cifras sin llevada', '2 zifrako kenketak eramandakorik gabe', '2-digit subtraction without regrouping'),
  restas_con_llevada:    L('Restas con llevada', 'Eramandako kenketak', 'Subtraction with regrouping (borrowing)'),
  restas_con_ceros:      L('Restas de 3 cifras con ceros intermedios', '3 zifrako kenketak tarteko zeroekin', '3-digit subtraction across zeros'),
  termino_desconocido:   L('Cálculo del término desconocido (incógnita)', 'Gai ezezagunaren kalkulua', 'Missing number equations'),
  tablas_iniciales:      L('Concepto de multiplicación y tablas iniciales', 'Biderketaren kontzeptua eta lehen taulak', 'Early multiplication & 1, 2, 5, 10 tables'),
  tablas_3_al_9:         L('Tablas de multiplicar (3 al 9)', 'Biderketa-taulak (3tik 9ra)', 'Times tables (3 to 9)'),
  mult_varias_cifras:    L('Multiplicación de varias cifras', 'Hainbat zifrako biderketa', 'Multi-digit multiplication'),
  reparto_visual:        L('Reparto equitativo y mitades', 'Banaketa berdina eta erdiak', 'Equal sharing & halves'),
  division_exacta:       L('División exacta', 'Zatiketa zehatza', 'Exact division'),
  division_con_resto:    L('División inexacta (cociente y resto)', 'Zatiketa ez-zehatza (zatidura eta hondarra)', 'Division with remainders'),
  problemas_1_paso:      L('Problemas de 1 paso (juntar / quitar)', 'Urrats bakarreko problemak', '1-step word problems (join / take away)'),
  problemas_2_pasos:     L('Problemas de 2 pasos y manejo de euros (€)', '2 urratseko problemak eta euroak (€)', '2-step word problems & money (€)'),
  problemas_multietapa:  L('Problemas multietapa y detección de datos trampa', 'Urrats anitzeko problemak eta datu-tranpak', 'Multi-step word problems & extra data'),
  adaptacion_docente:    L('Actividades personalizadas (Adaptación curricular)', 'Jarduera pertsonalizatuak (Egokitzapena)', 'Custom teacher adaptation'),
  sala_control:          L('Retos aplicados en Sala de Control', 'Kontrol Gelako erronka aplikatuak', 'Applied challenges in Control Room'),
  reto_mensual:          L('Reto Mensual temático renovado', 'Hileko Erronka tematiko berritua', 'Renewed Monthly Challenge'),
  conteo_1_a_1:          L('Conteo visual uno a uno', 'Banakako kontaketa bisuala', 'One-to-one visual counting'),
  conteo_saltos:         L('Conteo a saltos (+2, +5, +10)', 'Jauzika zenbatzea (+2, +5, +10)', 'Skip-counting (+2, +5, +10)'),
  patrones_simples:      L('Patrones de colores simples (ABAB / AABB)', 'Kolore-eredu sinpleak (ABAB / AABB)', 'Simple color patterns (ABAB / AABB)'),
  patrones_compuestos:   L('Patrones compuestos (ABC / huecos)', 'Eredu konposatuak (ABC / hutsuneak)', 'Compound patterns (ABC / gaps)'),
  doble_atributo_y_matrices: L('Doble atributo (color + forma) y matrices', 'Atributu bikoitza (kolorea + forma) eta matrizeak', 'Dual attributes (color + shape) & grids')
};

const TELEMETRY_KEY = 'matematikak_telemetry_v1';
const Telemetry = {
  sessionStart: Date.now(),
  events: [],
  manipUses: 0,
  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(TELEMETRY_KEY) || 'null');
      if (raw && Array.isArray(raw.events)) {
        this.events = raw.events.slice(-250);
        this.manipUses = raw.manipUses || 0;
      }
    } catch (e) {}
  },
  save() {
    try {
      localStorage.setItem(TELEMETRY_KEY, JSON.stringify({
        events: this.events.slice(-250),
        manipUses: this.manipUses
      }));
    } catch (e) {}
  },
  recordManipUse() {
    this.manipUses++;
    Rewards.unlockBadge('visual_thinker');
    this.save();
  },
  recordAttempt({ skillTag, okFirstTry, okEventually, hintsUsed, durationMs }) {
    const tag = skillTag || 'secuencias_numericas';
    this.events.push({
      ts: Date.now(),
      skillTag: tag,
      okFirstTry: !!okFirstTry,
      okEventually: !!okEventually,
      hintsUsed: hintsUsed || 0,
      durationMs: Math.min(durationMs || 0, 300000)
    });
    if (okFirstTry && (tag === 'conteo_decenas' || tag === 'valor_posicional')) {
      Rewards.unlockBadge('ten_master');
    }
    if (okFirstTry && (tag === 'sumas_con_llevada' || tag === 'restas_con_llevada' || tag === 'restas_con_ceros')) {
      Rewards.unlockBadge('carry_pro');
    }
    this.save();
  },
  reset() {
    this.sessionStart = Date.now();
    this.events = [];
    this.manipUses = 0;
    this.save();
  },
  buildReportText() {
    const lang = window.LANG;
    const locale = lang === 'eu' ? 'eu-ES' : lang === 'en' ? 'en-GB' : 'es-ES';
    const now = new Date();
    const dateStr = now.toLocaleDateString(locale) + ' ' + now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    const tot = this.events.length;
    const totalSec = Math.round(this.events.reduce((s, e) => s + (e.durationMs || 0), 0) / 1000);
    const min = Math.floor(totalSec / 60), sec = totalSec % 60;
    const firstHits = this.events.filter(e => e.okFirstTry).length;
    const scaffoldHits = this.events.filter(e => !e.okFirstTry && e.okEventually).length;
    const fails = this.events.filter(e => !e.okEventually).length;
    const hintCount = this.events.filter(e => e.hintsUsed > 0).length;
    const mkPend = typeof MistakeBank !== 'undefined' ? MistakeBank.getPendingCount() : 0;
    const mkMast = typeof MistakeBank !== 'undefined' ? MistakeBank.getMasteredCount() : 0;

    const bySkill = {};
    this.events.forEach(e => {
      if (!bySkill[e.skillTag]) bySkill[e.skillTag] = { total: 0, ok1: 0, err: 0 };
      bySkill[e.skillTag].total++;
      if (e.okFirstTry) bySkill[e.skillTag].ok1++;
      else bySkill[e.skillTag].err++;
    });

    const difficulties = [];
    const strengths = [];
    for (const k in bySkill) {
      const st = bySkill[k];
      const label = tr(SKILL_NAMES[k] || LL(k));
      if (st.err >= 1 && st.err / st.total >= 0.4) {
        const msgWord = lang === 'es' ? 'con dificultad de' : lang === 'eu' ? 'zailtasunekin /' : 'missed on 1st try out of';
        difficulties.push(`  - ${label} (${st.err} ${msgWord} ${st.total})`);
      } else if (st.ok1 >= 2 && st.err === 0) {
        strengths.push(`  - ${label} (${st.ok1}/${st.total})`);
      }
    }

    if (lang === 'en') {
      return [
        `====================================================`,
        `📊 PEDAGOGICAL SESSION REPORT — MATEMATIKAK`,
        `====================================================`,
        `Date: ${dateStr}`,
        `Active learning time: ${min} min ${sec} s`,
        `Active supports: Auto-Read (${AccessConfig.autoRead ? 'YES' : 'NO'}) · Calm Mode (${AccessConfig.calmMode ? 'YES' : 'NO'}) · Easy Read (${AccessConfig.easyRead ? 'YES' : 'NO'}) · Manipulatives used (${this.manipUses})`,
        ``,
        `PERFORMANCE SUMMARY:`,
        `• Activities attempted: ${tot}`,
        `• Solved on 1st try: ${firstHits}${tot ? ` (${Math.round(firstHits / tot * 100)}%)` : ''}`,
        `• Solved with scaffolding / retry: ${scaffoldHits}`,
        `• Not yet mastered: ${fails}`,
        `• Mistake Section (Pato Ventura): ${mkPend} pending review · ${mkMast} mastered`,
        `• Activities using progressive hints 💡: ${hintCount}`,
        ``,
        `⚠️ DETECTED DIFFICULTIES / AREAS TO REINFORCE:`,
        difficulties.length ? difficulties.join('\n') : `  - No recurring difficulties detected in this session.`,
        ``,
        `✅ MASTERED SKILLS:`,
        strengths.length ? strengths.join('\n') : `  - Still gathering samples (complete a few more activities).`,
        `====================================================`
      ].join('\n');
    }

    if (lang === 'es') {
      return [
        `====================================================`,
        `📊 INFORME PEDAGÓGICO DE SESIÓN — MATEMATIKAK`,
        `====================================================`,
        `Fecha: ${dateStr}`,
        `Tiempo efectivo en actividades: ${min} min ${sec} s`,
        `Apoyos activos: Auto-Voz (${AccessConfig.autoRead ? 'SÍ' : 'NO'}) · Modo Calma (${AccessConfig.calmMode ? 'SÍ' : 'NO'}) · Lectura Fácil (${AccessConfig.easyRead ? 'SÍ' : 'NO'}) · Uso manipulativos (${this.manipUses})`,
        ``,
        `RESUMEN DE RENDIMIENTO:`,
        `• Actividades trabajadas: ${tot}`,
        `• Aciertos a la primera: ${firstHits}${tot ? ` (${Math.round(firstHits / tot * 100)}%)` : ''}`,
        `• Resueltas con andamiaje / 2.º intento: ${scaffoldHits}`,
        `• No superadas: ${fails}`,
        `• Apartado de Errores (Pato Ventura): ${mkPend} pendientes · ${mkMast} superados`,
        `• Actividades con pista progresiva 💡: ${hintCount}`,
        ``,
        `⚠️ DIFICULTADES DETECTADAS / ÁREAS A REFORZAR:`,
        difficulties.length ? difficulties.join('\n') : `  - Sin dificultades recurrentes detectadas en esta sesión.`,
        ``,
        `✅ CONTENIDOS CONSOLIDADOS:`,
        strengths.length ? strengths.join('\n') : `  - Aún en fase inicial de recogida de muestras (realiza más actividades).`,
        `====================================================`
      ].join('\n');
    }

    return [
      `====================================================`,
      `📊 SAIOAREN TXOSTEN PEDAGOGIKOA — MATEMATIKAK`,
      `====================================================`,
      `Data: ${dateStr}`,
      `Jardueretan emandako denbora: ${min} min ${sec} s`,
      `Laguntzak: Auto-Ahotsa (${AccessConfig.autoRead ? 'BAI' : 'EZ'}) · Lasaitasun Modua (${AccessConfig.calmMode ? 'BAI' : 'EZ'}) · Irakurketa Erraza (${AccessConfig.easyRead ? 'BAI' : 'EZ'}) · Manipulagarriak (${this.manipUses})`,
      ``,
      `EMAITZEN LABURPENA:`,
      `• Landutako jarduerak: ${tot}`,
      `• Lehen saiakeran asmatuak: ${firstHits}${tot ? ` (%${Math.round(firstHits / tot * 100)})` : ''}`,
      `• Laguntzarekin / 2. saiakeran ebatziak: ${scaffoldHits}`,
      `• Gainditu gabeak: ${fails}`,
      `• Akatsen Atala (Pato Ventura): ${mkPend} berrikusteko · ${mkMast} gaindituta`,
      `• Pista progresiboarekin 💡: ${hintCount}`,
      ``,
      `⚠️ ANTZEMANDAKO ZAILTASUNAK / INDARTZEKO ARLOAK:`,
      difficulties.length ? difficulties.join('\n') : `  - Ez da zailtasun errepikakorrik antzeman saio honetan.`,
      ``,
      `✅ FINKATUTAKO EDUKIAK:`,
      strengths.length ? strengths.join('\n') : `  - Lagin gehiago behar dira finkatutako edukiak zerrendatzeko.`,
      `====================================================`
    ].join('\n');
  }
};
Telemetry.load();

/* ==========================================================================
   GENERADOR DE NIVELES PERSONALIZADOS DEL DOCENTE (ACI / ADAPTACIÓN)
   ========================================================================== */
const CUSTOM_KEY = 'matematikak_custom_lvl_v1';
const CustomLevels = {
  pin: '1234',
  title: 'Adaptación Semanal',
  rawLines: '7 + 5\n15 - 8\n24 + 17\n42 - 16\n6 x 4\nAne tiene 8 manzanas y compra 4 manzanas más. ¿Cuántas tiene? | 12',
  active: false,

  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(CUSTOM_KEY) || 'null');
      if (raw) {
        this.pin = raw.pin || '1234';
        this.title = raw.title || 'Adaptación Semanal';
        this.rawLines = raw.rawLines || this.rawLines;
        this.active = !!raw.active;
      }
    } catch (e) {}
  },
  save() {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify({
        pin: this.pin,
        title: this.title,
        rawLines: this.rawLines,
        active: this.active
      }));
    } catch (e) {}
  },
  parseQuestions() {
    const lines = String(this.rawLines || '')
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean);
    const out = [];

    lines.forEach(line => {
      if (line.includes('|') || (line.includes('=') && !/^\d+\s*[+\-−xX*×/:÷]\s*\d+/.test(line))) {
        const sep = line.includes('|') ? '|' : '=';
        const [qPart, aPart] = line.split(sep).map(s => s.trim());
        const numMatch = aPart.match(/-?\d+/);
        const ansNum = numMatch ? parseInt(numMatch[0], 10) : null;
        const wrongs = ansNum !== null
          ? nearInts(ansNum, 3, 0, 3).map(w => aPart.replace(String(ansNum), String(w)))
          : ['0', '1', '2'];
        out.push(buildChoiceQuestion(
          LL(qPart),
          LL(aPart),
          wrongs,
          {
            usePictos: true,
            skillTag: 'adaptacion_docente',
            hint: L('🔍 Escucha el enunciado con 🔊, mira los pictogramas y usa la Recta o los Bloques Base 10.',
                    '🔍 Entzun enuntziatua 🔊 botoiarekin, begiratu piktogramak eta erabili Zuzena edo Oinarri 10.',
                    '🔍 Tap 🔊 to listen, look at the pictograms, and use the Number Line or Base-10 Blocks.'),
            explain: L(`La respuesta correcta es ${aPart}.`, `Erantzun zuzena ${aPart} da.`, `The correct answer is ${aPart}.`)
          }
        ));
        return;
      }

      const m = line.match(/^(\d+)\s*([+\-−xX*×/:÷])\s*(\d+)$/);
      if (m) {
        const a = parseInt(m[1], 10);
        const rawOp = m[2];
        const b = parseInt(m[3], 10);
        let sign = '+', ans = 0, skillTag = 'adaptacion_docente';
        if (rawOp === '+') {
          sign = '+'; ans = a + b;
          skillTag = ((a % 10) + (b % 10) >= 10) ? 'sumas_con_llevada' : 'sumas_sin_llevada';
        } else if (rawOp === '-' || rawOp === '−') {
          sign = '−'; ans = Math.max(0, a - b);
          skillTag = ((a % 10) < (b % 10)) ? 'restas_con_llevada' : 'restas_sin_llevada';
        } else if ('xX*×'.includes(rawOp)) {
          sign = '×'; ans = a * b;
          skillTag = (a <= 9 && b <= 9) ? 'tablas_3_al_9' : 'mult_varias_cifras';
        } else {
          sign = '÷'; ans = b !== 0 ? Math.floor(a / b) : 0;
          skillTag = 'division_exacta';
        }
        const isMultiDigit = (a >= 10 || b >= 10) && (sign === '+' || sign === '−');
        const cols = (a >= 100 || b >= 100) ? 3 : 2;
        const extra = {
          skillTag,
          colStartHint: isMultiDigit,
          manipPreset: { a, b, sign },
          hint: sign === '+'
            ? L(`🔍 Empieza por las unidades y apóyate en la Recta o en los Bloques Base 10 (${a} + ${b}).`,
                `🔍 Hasi unitateetatik eta erabili Zuzena edo Oinarri 10eko blokeak (${a} + ${b}).`,
                `🔍 Start with the ones column and use the Number Line or Base-10 Blocks (${a} + ${b}).`)
            : sign === '−'
              ? L(`🔍 Si a las unidades de ${a} no puedes quitarles las de ${b}, desagrupa 1 barra roja en 10 azules.`,
                  `🔍 ${a}ren unitateei ezin badiezu kendu, desegin barra gorri 1 = 10 urdin.`,
                  `🔍 If you don't have enough blue ones in ${a}, trade 1 red ten-bar for 10 blue ones.`)
              : L(`🔍 Calcula paso a paso ${a} ${sign} ${b}.`,
                  `🔍 Kalkulatu urratsez urrats ${a} ${sign} ${b}.`,
                  `🔍 Solve ${a} ${sign} ${b} step by step.`),
          explain: L(`${a} ${sign} ${b} = ${ans}.`, `${a} ${sign} ${b} = ${ans}.`, `${a} ${sign} ${b} = ${ans}.`)
        };
        if (isMultiDigit && typeof window.verticalOpBilingualGlobal === 'function') {
          extra.visual = window.verticalOpBilingualGlobal(a, b, sign, cols);
        }
        out.push(buildChoiceQuestion(`${a} ${sign} ${b} = ?`, ans, nearInts(ans, 4, 0, 3), extra));
      }
    });
    return out;
  }
};
CustomLevels.load();

/* ==========================================================================
   GENERADOR DE OPCIONES MÚLTIPLES (4 OPCIONES POR DEFECTO)
   ========================================================================== */
function nearInts(ans, span = 3, min = 0, count = 3) {
  const s = new Set();
  let g = 0;
  while (s.size < count && g++ < 120) {
    const d = rand(1, Math.max(3, span)) * pick([-1, 1]);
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
  const desiredWrongs = extra.optCount ? (extra.optCount - 1) : 3;
  const uniqueWrongs = [];
  const seen = new Set([ansObj.es]);

  for (const w of wrongLabels) {
    const wObj = LL(w);
    if (!seen.has(wObj.es)) {
      seen.add(wObj.es);
      uniqueWrongs.push(wObj);
    }
    if (uniqueWrongs.length >= desiredWrongs) break;
  }

  const targetWrongs = extra.optCount ? (extra.optCount - 1) : (extra.type === 'estimate' ? wrongLabels.length : 3);
  const numMatch = ansObj.es.match(/^(-?\d+)(.*)$/);
  let stepTry = 1;
  while (uniqueWrongs.length < targetWrongs && stepTry < 40) {
    let cand;
    if (numMatch) {
      const baseNum = parseInt(numMatch[1], 10);
      const suffixEs = numMatch[2] || '';
      const euMatch = ansObj.eu.match(/^(-?\d+)(.*)$/);
      const suffixEu = euMatch ? (euMatch[2] || '') : suffixEs;
      const enMatch = ansObj.en.match(/^(-?\d+)(.*)$/);
      const suffixEn = enMatch ? (enMatch[2] || '') : suffixEs;
      const tryVal = Math.max(0, baseNum + (stepTry % 2 === 0 ? stepTry / 2 : -Math.ceil(stepTry / 2)));
      cand = L(`${tryVal}${suffixEs}`, `${tryVal}${suffixEu}`, `${tryVal}${suffixEn}`);
    } else {
      cand = LL(String(stepTry));
    }
    if (!seen.has(cand.es)) {
      seen.add(cand.es);
      uniqueWrongs.push(cand);
    }
    stepTry++;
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
    type: 'normal',
    skillTag: 'secuencias_numericas'
  }, extra);
}

/* ==========================================================================
   BIBLIOTECA DE ILUSTRACIONES VECTORIALES (SVG) PARA CONTAR Y SERIES
   ========================================================================== */
const ITEMS = [
  {
    id: 'manzana',
    esPlural: 'manzanas', esSing: 'manzana', esArt: 'las manzanas', esCuantos: 'Cuántas manzanas',
    euStem: 'sagar', euPlural: 'sagarrak',
    enSing: 'apple', enPlural: 'apples',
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
    enSing: 'star', enPlural: 'stars',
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
    enSing: 'rocket', enPlural: 'rockets',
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
    enSing: 'fish', enPlural: 'fish',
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
    enSing: 'butterfly', enPlural: 'butterflies',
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
    enSing: 'balloon', enPlural: 'balloons',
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
    enSing: 'flower', enPlural: 'flowers',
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
    enSing: 'cookie', enPlural: 'cookies',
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
    enSing: 'planet', enPlural: 'planets',
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="15" fill="#a78bfa" stroke="#7c3aed" stroke-width="2.5"/>
      <ellipse cx="32" cy="32" rx="27" ry="8" transform="rotate(-18 32 32)" fill="none" stroke="#fde047" stroke-width="4.5"/>
    </svg>`
  }
];

function getItemById(id) {
  return ITEMS.find(x => x.id === id) || ITEMS[0];
}

const SERIES_COLORS = [
  { id: 'rojo',     hex: '#ef4444', stroke: '#991b1b', name: L('Rojo', 'Gorria', 'Red') },
  { id: 'azul',     hex: '#2563eb', stroke: '#1e3a8a', name: L('Azul', 'Urdina', 'Blue') },
  { id: 'amarillo', hex: '#facc15', stroke: '#a16207', name: L('Amarillo', 'Horia', 'Yellow') },
  { id: 'verde',    hex: '#22c55e', stroke: '#14532d', name: L('Verde', 'Berdea', 'Green') },
  { id: 'morado',   hex: '#a855f7', stroke: '#581c87', name: L('Morado', 'Morea', 'Purple') },
  { id: 'naranja',  hex: '#f97316', stroke: '#9a3412', name: L('Naranja', 'Laranja', 'Orange') }
];

const SERIES_SHAPES = {
  circle:   { id: 'circle',   name: L('Círculo', 'Zirkulua', 'Circle') },
  square:   { id: 'square',   name: L('Cuadrado', 'Karratua', 'Square') },
  triangle: { id: 'triangle', name: L('Triángulo', 'Triangelua', 'Triangle') },
  star:     { id: 'star',     name: L('Estrella', 'Izarra', 'Star') },
  diamond:  { id: 'diamond',  name: L('Rombo', 'Erronboa', 'Diamond') }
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
  if (!token.shape || (token.shape === 'circle' && !token.showShapeName)) {
    return c.name;
  }
  const sh = SERIES_SHAPES[token.shape] || SERIES_SHAPES.circle;
  return L(
    `${sh.name.es} ${c.name.es.toLowerCase()}`,
    `${sh.name.eu} ${c.name.eu.toLowerCase()}`,
    `${c.name.en} ${sh.name.en.toLowerCase()}`
  );
}
