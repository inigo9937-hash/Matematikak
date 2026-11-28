'use strict';
/* ==========================================================================
   PATO VENTURA (MASCOTA AMARILLA ACOMPAÑANTE) + REGISTRO Y REPASO DE ERRORES
   CON SINCRONIZACIÓN EN LA URL (?vista=errores&errores=...&jugar=mismos|parecidos)
   Trilingüe: Español (ES) · Euskara (EU) · English (EN) + Voz No Lectores 🔊
   ========================================================================== */

const PatoVentura = {
  name: L('Pato Ventura', 'Pato Ventura', 'Pato Ventura'),
  roleTag: L('🐥 Tu compañero de aventura', '🐥 Zure abentura-laguna', '🐥 Your learning adventure buddy'),

  /* Sonido suave y simpático de "Cuac" al tocar a Pato Ventura */
  quack() {
    if (!window.soundOn) return;
    if (typeof AccessConfig !== 'undefined' && AccessConfig.calmMode) {
      tone(520, 0.08, 'sine', 0.08);
      return;
    }
    tone(540, 0.09, 'triangle', 0.14, 0, 410);
    tone(590, 0.11, 'triangle', 0.14, 0.11, 440);
  },

  /* Ilustración SVG vectorial de Pato Ventura (pato amarillo expresivo con pañuelo explorador) */
  renderSVG(mood = 'wave', extraClass = '') {
    const isCalm = (typeof AccessConfig !== 'undefined') && (AccessConfig.calmMode || AccessConfig.easyRead);
    const animCls = isCalm ? 'pato-svg static' : 'pato-svg';

    const spaceHelmet = mood === 'space' ? `
      <circle cx="60" cy="48" r="34" fill="rgba(186,230,253,0.18)" stroke="#7dd3fc" stroke-width="2.6"/>
      <path d="M38 30 Q48 20 64 22" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
    ` : '';

    const sparkles = mood === 'celebrate' ? `
      <polygon points="16,24 19,30 25,31 20,35 22,41 16,38 10,41 12,35 7,31 13,30" fill="#fde047" stroke="#f59e0b" stroke-width="1.2"/>
      <polygon points="104,20 106.5,25 112,26 108,30 109,35 104,32.5 99,35 100,30 96,26 101.5,25" fill="#4ff0e0" stroke="#0284c7" stroke-width="1.1"/>
      <circle cx="24" cy="14" r="3" fill="#f472b6"/>
      <circle cx="96" cy="12" r="3" fill="#4ade80"/>
    ` : '';

    const encourageBadge = mood === 'encourage' ? `
      <g transform="translate(88, 20)">
        <circle cx="12" cy="12" r="12" fill="rgba(250,204,21,0.22)" stroke="#fde047" stroke-width="1.6"/>
        <path d="M12 18 C12 18 5 13.5 5 9.2 C5 6.8 7 5.2 9.2 5.2 C10.7 5.2 11.6 6.1 12 7 C12.4 6.1 13.3 5.2 14.8 5.2 C17 5.2 19 6.8 19 9.2 C19 13.5 12 18 12 18Z" fill="#fb7185"/>
      </g>
    ` : '';

    const detectiveProp = mood === 'detective' ? `
      <g transform="translate(84, 54) rotate(-15)">
        <circle cx="12" cy="12" r="9.5" fill="rgba(125,211,252,0.45)" stroke="#0284c7" stroke-width="3"/>
        <line x1="19" y1="19" x2="27" y2="27" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
      </g>
    ` : '';

    const notebookProp = mood === 'notebook' ? `
      <g transform="translate(80, 60) rotate(-8)">
        <rect x="0" y="0" width="24" height="28" rx="3.5" fill="#fef08a" stroke="#ca8a04" stroke-width="2.2"/>
        <rect x="0" y="0" width="5.5" height="28" rx="2" fill="#0284c7"/>
        <line x1="9" y1="8" x2="20" y2="8" stroke="#854d0e" stroke-width="2" stroke-linecap="round"/>
        <line x1="9" y1="14" x2="20" y2="14" stroke="#854d0e" stroke-width="2" stroke-linecap="round"/>
        <path d="M10 21 L13 24 L20 17" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    ` : '';

    let leftWing = `<ellipse cx="29" cy="77" rx="11" ry="17" transform="rotate(18 29 77)" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>`;
    let rightWing = `<ellipse cx="91" cy="77" rx="11" ry="17" transform="rotate(-18 91 77)" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>`;

    if (mood === 'wave') {
      rightWing = `<ellipse cx="95" cy="63" rx="10.5" ry="17" transform="rotate(-48 95 63)" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>`;
    } else if (mood === 'celebrate') {
      leftWing = `<ellipse cx="24" cy="58" rx="10.5" ry="17" transform="rotate(52 24 58)" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>`;
      rightWing = `<ellipse cx="96" cy="58" rx="10.5" ry="17" transform="rotate(-52 96 58)" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>`;
    } else if (mood === 'encourage') {
      leftWing = `<ellipse cx="36" cy="77" rx="11" ry="16" transform="rotate(-24 36 77)" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>`;
    }

    const eyes = mood === 'celebrate' ? `
      <path d="M43 44 Q48 38 53 44" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M67 44 Q72 38 77 44" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
    ` : `
      <circle cx="48" cy="44" r="4.6" fill="#0f172a"/>
      <circle cx="46.4" cy="42.3" r="1.7" fill="#ffffff"/>
      <circle cx="72" cy="44" r="4.6" fill="#0f172a"/>
      <circle cx="70.4" cy="42.3" r="1.7" fill="#ffffff"/>
      ${mood === 'encourage' ? `
        <path d="M42 37 Q48 34 53 37" fill="none" stroke="#854d0e" stroke-width="2" stroke-linecap="round"/>
        <path d="M67 37 Q72 34 78 37" fill="none" stroke="#854d0e" stroke-width="2" stroke-linecap="round"/>
      ` : ''}
    `;

    const beak = mood === 'celebrate' ? `
      <path d="M47 53 Q60 48 73 53 Q74 60 60 61 Q46 60 47 53 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2.2"/>
      <path d="M51 58 Q60 67 69 58 Z" fill="#ea580c" stroke="#c2410c" stroke-width="2"/>
    ` : `
      <path d="M46 53 Q60 48 74 53 C76 58, 70 63, 60 63 C50 63, 44 58, 46 53 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2.2"/>
      <path d="M50 56 Q60 60.5 70 56" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
    `;

    return `<svg class="${animCls} ${extraClass}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pato Ventura">
      ${sparkles}
      <!-- Patitas naranjas -->
      <path d="M41 103 L33 112 L43 111 L48 113 L51 103 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M79 103 L69 103 L72 113 L77 111 L87 112 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/>
      <!-- Cuerpo amarillo de Pato Ventura -->
      <ellipse cx="60" cy="80" rx="31" ry="26" fill="#fde047" stroke="#ca8a04" stroke-width="2.8"/>
      <ellipse cx="60" cy="83" rx="20" ry="17" fill="#fef9c3"/>
      ${leftWing}
      ${rightWing}
      <!-- Pañuelo celeste de explorador ("Ventura") -->
      <path d="M37 63 Q60 73 83 63 L79 71 Q60 80 41 71 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="60,72 67,83 56,82" fill="#0ea5e9" stroke="#0284c7" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="60" cy="71" r="4.2" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
      <!-- Penacho amarillo y cabeza -->
      <path d="M55 20 Q52 9 58 13 Q61 6 64 14 Q70 10 66 20 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="60" cy="45" r="25" fill="#fde047" stroke="#ca8a04" stroke-width="2.8"/>
      <!-- Mejillas sonrosadas -->
      <ellipse cx="40" cy="51" rx="5.2" ry="3.4" fill="#fb7185" opacity="0.42"/>
      <ellipse cx="80" cy="51" rx="5.2" ry="3.4" fill="#fb7185" opacity="0.42"/>
      ${eyes}
      ${beak}
      ${spaceHelmet}
      ${encourageBadge}
      ${detectiveProp}
      ${notebookProp}
    </svg>`;
  },

  /* Mensaje dinámico de Pato Ventura en el Menú Principal */
  getHubGreeting() {
    const pending = MistakeBank.getPendingCount();
    const mastered = MistakeBank.getMasteredCount();
    const stars = Progress.totalStars();

    if (pending > 0) {
      return {
        mood: 'notebook',
        text: L(
          `¡Cuac! Soy Pato Ventura 🐥. Tengo guardados ${pending} ${pending === 1 ? 'reto' : 'retos'} en tu Apartado de Errores (y en la URL). ¡Cuando quieras podemos repasar los mismos o practicar unos parecidos!`,
          `Kuak! Pato Ventura naiz 🐥. ${pending} erronka gorde ditut zure Akatsen Atalean (eta URLan). Nahi duzunean berdinak edo antzekoak berrikusi ditzakegu!`,
          `Quack! I’m Pato Ventura 🐥. I saved ${pending} ${pending === 1 ? 'challenge' : 'challenges'} in your Mistake Notebook (and in the URL). Whenever you’re ready, we can review the exact same ones or try similar ones!`
        )
      };
    }

    if (mastered > 0) {
      return {
        mood: 'celebrate',
        text: L(
          `¡Cuac, qué orgullo! Soy Pato Ventura 🐥 y ya hemos superado juntos ${mastered} ${mastered === 1 ? 'error' : 'errores'} del cuaderno. ¿Qué nueva aventura matemática elegimos hoy?`,
          `Kuak, zein harro nagoen! Pato Ventura naiz 🐥 eta dagoeneko koadernoko ${mastered} akats gainditu ditugu elkarrekin. Zein abentura aukeratuko dugu gaur?`,
          `Quack, I’m so proud of you! I’m Pato Ventura 🐥 and we’ve already mastered ${mastered} ${mastered === 1 ? 'mistake' : 'mistakes'} together. Which math adventure shall we pick today?`
        )
      };
    }

    if (stars > 0) {
      return {
        mood: 'happy',
        text: L(
          `¡Hola, explorador/a! Soy Pato Ventura 🐥 y ya llevamos ${stars} estrellas juntos. Si fallas algún ejercicio, lo guardaré para repasarlo contigo sin prisa.`,
          `Kaixo, esploratzaile! Pato Ventura naiz 🐥 eta dagoeneko ${stars} izar ditugu elkarrekin. Ariketaren batean huts egiten baduzu, zurekin berrikusteko gordeko dut.`,
          `Hi, explorer! I’m Pato Ventura 🐥 and we already have ${stars} stars together. If you miss any question, I’ll save it so we can review it calmly!`
        )
      };
    }

    return {
      mood: 'wave',
      text: L(
        '¡Cuac! ¡Hola! Me llamo Pato Ventura 🐥 y te acompañaré en todo tu camino. Pulsa cualquier altavoz 🔊 si quieres que te lo lea en voz alta, ¡y no temas equivocarte!',
        'Kuak! Kaixo! Pato Ventura dut izena 🐥 eta bide osoan lagunduko dizut. Sakatu edozein bozgorailu 🔊 ozen irakurtzea nahi baduzu, eta ez izan beldurrik huts egiteko!',
        'Quack! Hello! My name is Pato Ventura 🐥 and I’ll walk beside you all the way. Tap any speaker 🔊 to hear things read aloud, and never worry about making mistakes!'
      )
    };
  },

  /* Mensajes dinámicos durante la partida para acompañar al alumnado */
  getPracticeSpeech(state, ctx = {}) {
    if (state === 'start_exact') {
      return {
        mood: 'notebook',
        text: L(
          '¡Cuac! Estamos repasando exactamente los retos donde tropezamos antes. ¡Despacito y con calma, ahora te saldrán genial!',
          'Kuak! Lehen huts egindako erronka berberak berrikusten ari gara. Poliki eta lasai, orain bikain aterako zaizkizu!',
          'Quack! We’re reviewing the exact challenges we missed earlier. Take your time—you’ve got this!'
        )
      };
    }
    if (state === 'start_similar') {
      return {
        mood: 'detective',
        text: L(
          '¡Aventura en marcha! He preparado ejercicios parecidos con números nuevos para comprobar tu superpoder matemático.',
          'Abentura martxan! Antzeko ariketak prestatu ditut zenbaki berriekin zure superbotere matematikoa frogatzeko.',
          'Adventure time! I made similar exercises with fresh numbers so you can show off your math superpower!'
        )
      };
    }
    if (state === 'question') {
      return {
        mood: 'wave',
        text: L(
          '¡Aquí estoy contigo! Escucha con 🔊 o abre la Recta 📏 y los Bloques 🧱 si quieres verlo con dibujos.',
          'Hemen nago zurekin! Entzun 🔊 botoiarekin edo ireki Zuzena 📏 eta Blokeak 🧱 irudiekin ikusteko.',
          'I’m right here with you! Tap 🔊 to listen, or open the Number Line 📏 and Base-10 Blocks 🧱 to see it visually.'
        )
      };
    }
    if (state === 'hint') {
      return {
        mood: 'detective',
        text: L(
          '¡Muy bien pensado, explorador/a! Pedir pistas 💡 o usar bloques es de grandes matemáticos.',
          'Oso ondo pentsatuta, esploratzaile! Pistak 💡 eskatzea edo blokeak erabiltzea matematikari handien kontua da.',
          'Smart move, explorer! Using hints 💡 and visual blocks is what great mathematicians do.'
        )
      };
    }
    if (state === 'retry') {
      return {
        mood: 'encourage',
        text: L(
          '¡Cuac, tranquilo/a! Equivocarse entrena el cerebro 💛. Ya lo apunté en nuestro Cuaderno de Errores; ¡prueba otra opción!',
          'Kuak, lasai! Huts egiteak garuna entrenatzen du 💛. Gure Akatsen Koadernoan gorde dut; saiatu beste aukera batekin!',
          'Quack, no worries! Mistakes help our brains grow 💛. I saved it in our Mistake Notebook—try another choice!'
        )
      };
    }
    if (state === 'mastered') {
      return {
        mood: 'celebrate',
        text: L(
          '🎉 ¡CUAAC, RETO SUPERADO! Has vencido este error en el primer intento. ¡Qué gran avance!',
          '🎉 KUAAK, ERRONKA GAINDITUTA! Akats hau lehen saiakeran gainditu duzu. Aurrerapen bikaina!',
          '🎉 QUAAACK, CHALLENGE MASTERED! You conquered this mistake on the first try. Amazing progress!'
        )
      };
    }
    if (state === 'good') {
      if ((ctx.streak || 0) >= 3) {
        return {
          mood: 'celebrate',
          text: L(
            `🔥 ¡Cuac, cuac! ¡Llevamos ${ctx.streak} aciertos seguidos! ¡Vuelas más alto que un pato explorador!`,
            `🔥 Kuak, kuak! ${ctx.streak} asmatze jarraian daramatzagu! Ahate esploratzaile batek baino gorago egiten duzu hegan!`,
            `🔥 Quack, quack! That’s ${ctx.streak} in a row! You’re flying higher than an explorer duck!`
          )
        };
      }
      return {
        mood: 'celebrate',
        text: pick([
          L('🌟 ¡Cuac, qué bien hecho! Paso a paso llegamos lejísimos.',
            '🌟 Kuak, zein ondo eginda! Urratsez urrats oso urrun iritsiko gara.',
            '🌟 Quack, awesome job! Step by step, we go super far.'),
          L('✨ ¡Bravo! Me encanta ver cómo piensas cada reto.',
            '✨ Primeran! Asko gustatzen zait erronka bakoitza nola pentsatzen duzun ikustea.',
            '✨ Bravo! I love watching how you think through every challenge.')
        ])
      };
    }
    if (state === 'bad') {
      return {
        mood: 'encourage',
        text: L(
          '💛 ¡Ánimo, no pasa nada! He guardado este ejercicio en el Apartado de Errores (y en la URL) para repasar luego el mismo o uno parecido.',
          '💛 Animo, ez da ezer gertatzen! Ariketa hau Akatsen Atalean (eta URLan) gorde dut gero berdina edo antzeko bat berrikusteko.',
          '💛 Cheer up, it’s okay! I saved this exercise in your Mistake Section (and URL) so we can review the same one or a similar one later.'
        )
      };
    }
    return {
      mood: 'happy',
      text: L('¡Seguimos aprendiendo juntos!', 'Elkarrekin ikasten jarraitzen dugu!', 'Let’s keep learning together!')
    };
  }
};

/* ==========================================================================
   REGISTRO PERSISTENTE + URL DE ERRORES («LOS MISMOS O UNOS PARECIDOS»)
   ========================================================================== */
const MISTAKES_STORAGE_KEY = 'matematikak_mistakes_v1';

const SKILL_TO_MODULE_MAP = {
  conteo_1_10: 'contar_img',
  conteo_1_a_1: 'contar_img',
  conteo_decenas: 'contar_img',
  atencion_selectiva: 'contar_img',
  valor_posicional: 'contar_num',
  secuencias_numericas: 'contar_num',
  anterior_posterior: 'contar_num',
  ordenar_numeros: 'contar_num',
  conteo_saltos: 'contar_num',
  series_colores: 'series_colores',
  patrones_simples: 'series_colores',
  patrones_compuestos: 'series_colores',
  doble_atributo_y_matrices: 'series_colores',
  sumas_basicas: 'sumar',
  sumas_sin_llevada: 'sumar',
  sumas_con_llevada: 'sumar',
  piramides_numericas: 'sumar',
  restas_basicas: 'restar',
  restas_sin_llevada: 'restar',
  restas_con_llevada: 'restar',
  restas_con_ceros: 'restar',
  termino_desconocido: 'restar',
  tablas_iniciales: 'multiplicar',
  tablas_3_al_9: 'multiplicar',
  mult_varias_cifras: 'multiplicar',
  reparto_visual: 'dividir',
  division_exacta: 'dividir',
  division_con_resto: 'dividir',
  problemas_1_paso: 'problemas',
  problemas_2_pasos: 'problemas',
  problemas_multietapa: 'problemas'
};

function toBase64UrlUTF8(str) {
  try {
    if (typeof btoa === 'function') {
      const bin = encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode(parseInt(p1, 16)));
      return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(str, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
  } catch (e) {}
  return '';
}

function fromBase64UrlUTF8(token) {
  try {
    let b64 = String(token || '').replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    if (typeof atob === 'function') {
      const bin = atob(b64);
      const pct = Array.from(bin, ch => '%' + ch.charCodeAt(0).toString(16).padStart(2, '0')).join('');
      return decodeURIComponent(pct);
    }
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(b64, 'base64').toString('utf8');
    }
  } catch (e) {}
  return '';
}

function simpleHashId(str) {
  let h = 2166136261 >>> 0;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return 'mk_' + h.toString(36);
}

function cloneQuestionClean(q) {
  const copy = JSON.parse(JSON.stringify(q));
  delete copy._mistakeId;
  delete copy._reviewMode;
  return copy;
}

const MistakeBank = {
  items: [],
  MAX_ITEMS: 40,

  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(MISTAKES_STORAGE_KEY) || 'null');
      if (Array.isArray(raw)) {
        this.items = raw.filter(x => x && x.id && x.question && x.question.text);
      }
    } catch (e) {
      this.items = [];
    }
  },

  save() {
    try {
      localStorage.setItem(MISTAKES_STORAGE_KEY, JSON.stringify(this.items.slice(0, this.MAX_ITEMS)));
    } catch (e) {}
    this.syncURL();
  },

  getPendingCount() {
    return this.items.filter(x => !x.mastered).length;
  },

  getMasteredCount() {
    return this.items.filter(x => x.mastered).length;
  },

  getFiltered({ status = 'pending', level = 'all' } = {}) {
    return this.items.filter(item => {
      if (status === 'pending' && item.mastered) return false;
      if (status === 'mastered' && !item.mastered) return false;
      if (level !== 'all' && item.level !== level) return false;
      return true;
    });
  },

  /* Registra o actualiza un error cometido en cualquier módulo */
  recordMistake({ modId, level, question, givenLabel, correctLabel, monthlyPeriod = null, monthlyIdx = null }) {
    if (!question || !question.text) return null;
    const realMod = (modId === 'mistakes_exact' || modId === 'mistakes_similar')
      ? (question._originModId || SKILL_TO_MODULE_MAP[question.skillTag] || 'sumar')
      : modId;
    const realLvl = ['bajo', 'medio', 'alto'].includes(level) ? level : (question._originLevel || 'bajo');

    const id = question._mistakeId || simpleHashId(`${realMod}|${realLvl}|${question.text.es}`);
    const existingIdx = this.items.findIndex(x => x.id === id);

    const cleanQ = cloneQuestionClean(question);
    cleanQ._originModId = realMod;
    cleanQ._originLevel = realLvl;

    let corr = correctLabel;
    if (!corr) {
      if (cleanQ.kind === 'choice') corr = cleanQ.options[cleanQ.answerIndex];
      else if (cleanQ.correctLabel) corr = cleanQ.correctLabel;
      else if (cleanQ.kind === 'basket') corr = LL(cleanQ.targetCount);
      else if (cleanQ.kind === 'order') corr = LL(cleanQ.correctOrder.join(', '));
      else corr = LL('');
    }

    if (existingIdx !== -1) {
      const prev = this.items[existingIdx];
      prev.ts = Date.now();
      prev.given = LL(givenLabel || prev.given || '—');
      prev.correct = LL(corr);
      prev.failCount = (prev.failCount || 1) + 1;
      prev.mastered = false;
      // Mover al principio (más reciente)
      this.items.splice(existingIdx, 1);
      this.items.unshift(prev);
      this.save();
      return prev;
    }

    const entry = {
      id,
      ts: Date.now(),
      modId: realMod,
      level: realLvl,
      genIdx: typeof question._genIdx === 'number' ? question._genIdx : null,
      monthlyPeriod: monthlyPeriod || question._monthlyPeriod || null,
      monthlyIdx: typeof monthlyIdx === 'number' ? monthlyIdx : (typeof question._monthlyIdx === 'number' ? question._monthlyIdx : null),
      skillTag: question.skillTag || 'secuencias_numericas',
      question: cleanQ,
      given: LL(givenLabel || '—'),
      correct: LL(corr),
      failCount: 1,
      mastered: false
    };

    this.items.unshift(entry);
    if (this.items.length > this.MAX_ITEMS) {
      this.items = this.items.slice(0, this.MAX_ITEMS);
    }
    this.save();
    return entry;
  },

  markMastered(id) {
    const item = this.items.find(x => x.id === id);
    if (!item) return false;
    const wasMastered = item.mastered;
    item.mastered = true;
    item.ts = Date.now();
    this.save();
    if (typeof Rewards !== 'undefined') {
      Rewards.unlockBadge('mistake_master');
      if (!wasMastered) Rewards.addCoins(1);
    }
    return !wasMastered;
  },

  removeMistake(id) {
    this.items = this.items.filter(x => x.id !== id);
    this.save();
  },

  clearMastered() {
    this.items = this.items.filter(x => !x.mastered);
    this.save();
  },

  clearAll() {
    this.items = [];
    this.save();
  },

  /* Genera un ejercicio PARECIDO (mismo concepto, módulo, nivel y estructura, con nuevos datos) */
  generateSimilarQuestion(entry) {
    if (!entry || !entry.question) return null;
    const origTextEs = entry.question.text.es;
    const lvl = ['bajo', 'medio', 'alto'].includes(entry.level) ? entry.level : 'bajo';

    // 1. Si proviene de Sala de Control y existe generador espacial
    if (entry.modId === 'sala_control' && typeof ControlRoom !== 'undefined' && typeof ControlRoom.generateSimilarQuestion === 'function') {
      const crQ = ControlRoom.generateSimilarQuestion(lvl, entry.genIdx, origTextEs);
      if (crQ) {
        crQ._originModId = 'sala_control';
        crQ._originLevel = lvl;
        crQ._mistakeId = entry.id;
        crQ._reviewMode = 'similar';
        return crQ;
      }
    }

    // 2. Resolver módulo curricular objetivo (directo o mapeado desde Reto Mensual / skillTag)
    let targetMod = entry.modId;
    if (!window.CURRICULUM_GEN || !window.CURRICULUM_GEN[targetMod]) {
      targetMod = SKILL_TO_MODULE_MAP[entry.skillTag] || 'sumar';
    }

    // 3. Si es una adaptación docente con operación numérica (manipPreset), clonar estructura exacta con nuevos números
    if (entry.modId === 'custom' && entry.question.manipPreset && entry.question.manipPreset.sign) {
      const mp = entry.question.manipPreset;
      const sign = mp.sign;
      let a = mp.a, b = mp.b, ans = 0;
      for (let tries = 0; tries < 15; tries++) {
        if (sign === '+') {
          const hadCarry = ((mp.a % 10) + (mp.b % 10)) >= 10;
          a = mp.a >= 10 ? rand(12, 78) : rand(2, 12);
          b = mp.b >= 10 ? rand(11, 59) : rand(2, 9);
          if (hadCarry && ((a % 10) + (b % 10) < 10)) b = Math.min(89, b + (10 - (a % 10)));
          ans = a + b;
        } else if (sign === '−' || sign === '-') {
          const hadBorrow = (mp.a % 10) < (mp.b % 10);
          a = mp.a >= 20 ? rand(24, 92) : rand(9, 19);
          b = mp.b >= 10 ? rand(11, a - 4) : rand(2, Math.min(9, a - 1));
          if (hadBorrow && (a % 10) >= (b % 10) && a > 20) {
            a = Math.floor(a / 10) * 10 + rand(1, 4);
            b = Math.min(a - 3, Math.floor(b / 10) * 10 + rand(6, 9));
          }
          ans = Math.max(0, a - b);
        } else if (sign === '×') {
          a = rand(2, 9);
          b = rand(2, 9);
          ans = a * b;
        } else {
          b = rand(2, 8);
          ans = rand(2, 9);
          a = b * ans;
        }
        if (`${a} ${sign} ${b} = ?` !== origTextEs) break;
      }
      const isMulti = (a >= 10 || b >= 10) && (sign === '+' || sign === '−');
      const extra = {
        skillTag: entry.skillTag || 'adaptacion_docente',
        colStartHint: isMulti,
        manipPreset: { a, b, sign },
        hint: entry.question.hint || LL(''),
        explain: L(`${a} ${sign} ${b} = ${ans}.`, `${a} ${sign} ${b} = ${ans}.`, `${a} ${sign} ${b} = ${ans}.`)
      };
      if (isMulti && typeof window.verticalOpBilingualGlobal === 'function') {
        extra.visual = window.verticalOpBilingualGlobal(a, b, sign, (a >= 100 || b >= 100) ? 3 : 2);
      }
      const customSim = buildChoiceQuestion(`${a} ${sign} ${b} = ?`, ans, nearInts(ans, 4, 0, 3), extra);
      customSim._originModId = 'custom';
      customSim._originLevel = lvl;
      customSim._mistakeId = entry.id;
      customSim._reviewMode = 'similar';
      return customSim;
    }

    // 4. Usar el mismo generador exacto (o el del mismo skillTag) en CURRICULUM_GEN
    const modPool = window.CURRICULUM_GEN && window.CURRICULUM_GEN[targetMod];
    if (modPool && modPool[lvl]) {
      const fns = modPool[lvl];
      // 4a. Si conocemos el índice exacto del generador en este módulo, invocarlo hasta que cambien los datos
      if (entry.modId === targetMod && typeof entry.genIdx === 'number' && fns[entry.genIdx]) {
        let best = null;
        for (let attempt = 0; attempt < 16; attempt++) {
          const cand = fns[entry.genIdx]();
          cand._genIdx = entry.genIdx;
          best = cand;
          if (cand.text.es !== origTextEs) break;
        }
        best._originModId = targetMod;
        best._originLevel = lvl;
        best._mistakeId = entry.id;
        best._reviewMode = 'similar';
        return best;
      }

      // 4b. Buscar entre las funciones del nivel aquella que produzca el mismo skillTag o kind
      const indices = shuffle(fns.map((_, idx) => idx));
      let fallback = null;
      for (const idx of indices) {
        for (let attempt = 0; attempt < 6; attempt++) {
          const cand = fns[idx]();
          cand._genIdx = idx;
          if (!fallback) fallback = cand;
          const sameSkill = cand.skillTag === entry.skillTag;
          const sameKind = cand.kind === entry.question.kind;
          if ((sameSkill || sameKind) && cand.text.es !== origTextEs) {
            cand._originModId = targetMod;
            cand._originLevel = lvl;
            cand._mistakeId = entry.id;
            cand._reviewMode = 'similar';
            return cand;
          }
        }
      }
      if (fallback) {
        fallback._originModId = targetMod;
        fallback._originLevel = lvl;
        fallback._mistakeId = entry.id;
        fallback._reviewMode = 'similar';
        return fallback;
      }
    }

    // Respaldo: clonar la original barajando opciones
    const copy = cloneQuestionClean(entry.question);
    copy._mistakeId = entry.id;
    copy._reviewMode = 'similar';
    return copy;
  },

  /* Construye la cola de preguntas para "exact" (los mismos) o "similar" (unos parecidos) */
  buildReviewQueue(mode = 'exact', entries = null, minSimilarCount = 0) {
    let source = entries && entries.length ? entries.slice() : this.getFiltered({ status: 'pending' });
    if (!source.length) source = this.items.slice();
    if (!source.length) return [];

    const chosen = source.slice(0, 10);
    if (mode === 'exact') {
      return chosen.map(entry => {
        const q = cloneQuestionClean(entry.question);
        // Si es de tipo choice, podemos barajar las opciones manteniendo intactos enunciado y respuesta
        if (q.kind === 'choice' && Array.isArray(q.options) && q.options[q.answerIndex]) {
          const rightAnsEs = q.options[q.answerIndex].es;
          q.options = shuffle(q.options);
          q.answerIndex = q.options.findIndex(o => o.es === rightAnsEs);
        }
        q._originModId = entry.modId;
        q._originLevel = entry.level;
        q._mistakeId = entry.id;
        q._reviewMode = 'exact';
        return q;
      });
    }

    // Modo 'similar': genera ejercicios parecidos nuevos (y si el usuario pidió practicar parecidos de 1 solo fallo, genera minSimilarCount variantes)
    const out = [];
    const targetTotal = Math.max(chosen.length, minSimilarCount || chosen.length);
    const usedTexts = new Set();
    let cursor = 0;
    let safety = 0;
    while (out.length < targetTotal && safety++ < 40) {
      const entry = chosen[cursor % chosen.length];
      cursor++;
      const simQ = this.generateSimilarQuestion(entry);
      if (simQ) {
        if (!usedTexts.has(simQ.text.es) || safety > 25) {
          usedTexts.add(simQ.text.es);
          out.push(simQ);
        }
      }
    }
    return out;
  },

  /* ================= CODIFICACIÓN Y SINCRONIZACIÓN EN LA URL ================= */
  compactEntryForURL(entry) {
    // Caso ultracompacto: Reto del Mes determinista
    if (entry.modId === 'monthly' && entry.monthlyPeriod && typeof entry.monthlyIdx === 'number') {
      return {
        u: 'm',
        p: entry.monthlyPeriod,
        l: entry.level,
        i: entry.monthlyIdx,
        gv: entry.given,
        ok: entry.mastered ? 1 : 0
      };
    }

    const q = cloneQuestionClean(entry.question);
    delete q._originModId;
    delete q._originLevel;

    // Aligerar visuales reconstruibles o SVG pesados para mantener la URL limpia y corta
    if (q.colStartHint && q.manipPreset && q.manipPreset.sign) {
      delete q.visual;
    } else if (typeof q.visual === 'string' && q.visual.length > 480) {
      delete q.visual;
    } else if (q.visual && typeof q.visual === 'object' && q.visual.es && q.visual.es.length > 480) {
      delete q.visual;
    }

    return {
      u: 'q',
      id: entry.id,
      m: entry.modId,
      l: entry.level,
      g: entry.genIdx,
      sk: entry.skillTag,
      gv: entry.given,
      co: entry.correct,
      ok: entry.mastered ? 1 : 0,
      q
    };
  },

  expandEntryFromURL(raw) {
    if (!raw || typeof raw !== 'object') return null;
    if (raw.u === 'm' && raw.p && window.MonthlyEngine) {
      const pack = window.MonthlyEngine.buildFullPack(raw.p);
      const lvl = ['bajo', 'medio', 'alto'].includes(raw.l) ? raw.l : 'bajo';
      const qSrc = pack.levels[lvl] && pack.levels[lvl][raw.i];
      if (!qSrc) return null;
      const q = cloneQuestionClean(qSrc);
      q._monthlyPeriod = raw.p;
      q._monthlyIdx = raw.i;
      const corr = q.kind === 'choice' ? q.options[q.answerIndex] : (q.correctLabel || LL(''));
      return {
        id: simpleHashId(`monthly|${lvl}|${q.text.es}`),
        ts: Date.now(),
        modId: 'monthly',
        level: lvl,
        genIdx: null,
        monthlyPeriod: raw.p,
        monthlyIdx: raw.i,
        skillTag: q.skillTag || 'reto_mensual',
        question: q,
        given: LL(raw.gv || '—'),
        correct: LL(corr),
        failCount: 1,
        mastered: !!raw.ok
      };
    }

    if (raw.u === 'q' && raw.q && raw.q.text) {
      const q = raw.q;
      if (!q.visual && q.colStartHint && q.manipPreset && typeof window.verticalOpBilingualGlobal === 'function') {
        const mp = q.manipPreset;
        q.visual = window.verticalOpBilingualGlobal(mp.a, mp.b, mp.sign, (mp.a >= 100 || mp.b >= 100) ? 3 : 2);
      }
      return {
        id: raw.id || simpleHashId(`${raw.m}|${raw.l}|${q.text.es}`),
        ts: Date.now(),
        modId: raw.m || 'sumar',
        level: raw.l || 'bajo',
        genIdx: typeof raw.g === 'number' ? raw.g : null,
        monthlyPeriod: null,
        monthlyIdx: null,
        skillTag: raw.sk || q.skillTag || 'secuencias_numericas',
        question: q,
        given: LL(raw.gv || '—'),
        correct: LL(raw.co || ''),
        failCount: 1,
        mastered: !!raw.ok
      };
    }
    return null;
  },

  toCompactURLToken(maxChars = 2500) {
    if (!this.items.length) return '';
    // Priorizar errores pendientes y luego superados recientes
    const ordered = [
      ...this.items.filter(x => !x.mastered),
      ...this.items.filter(x => x.mastered)
    ].slice(0, 10);

    const packed = [];
    let bestToken = '';
    for (const item of ordered) {
      packed.push(this.compactEntryForURL(item));
      const candidate = toBase64UrlUTF8(JSON.stringify(packed));
      if (candidate.length > maxChars && packed.length > 1) {
        packed.pop();
        break;
      }
      bestToken = candidate;
    }
    return bestToken;
  },

  loadFromURLToken(token) {
    if (!token) return 0;
    const json = fromBase64UrlUTF8(token);
    if (!json) return 0;
    try {
      const arr = JSON.parse(json);
      if (!Array.isArray(arr)) return 0;
      let added = 0;
      arr.forEach(raw => {
        const entry = this.expandEntryFromURL(raw);
        if (!entry) return;
        const exists = this.items.find(x => x.id === entry.id);
        if (!exists) {
          this.items.push(entry);
          added++;
        }
      });
      if (added > 0) {
        try {
          localStorage.setItem(MISTAKES_STORAGE_KEY, JSON.stringify(this.items.slice(0, this.MAX_ITEMS)));
        } catch (e) {}
      }
      return added;
    } catch (e) {
      return 0;
    }
  },

  buildShareableURL(opts = {}) {
    try {
      const baseHref = (typeof window !== 'undefined' && window.location && window.location.href)
        ? window.location.href
        : 'http://localhost:8000/';
      const url = new URL(baseHref);
      url.hash = '';
      if (opts.vista) url.searchParams.set('vista', opts.vista);
      else url.searchParams.delete('vista');

      if (opts.jugar) url.searchParams.set('jugar', opts.jugar);
      else url.searchParams.delete('jugar');

      const token = this.toCompactURLToken();
      if (token) url.searchParams.set('errores', token);
      else url.searchParams.delete('errores');

      return url.toString();
    } catch (e) {
      return '';
    }
  },

  syncURL(extraParams = null) {
    if (typeof window === 'undefined' || !window.location || !window.history || typeof window.history.replaceState !== 'function') {
      return;
    }
    try {
      const url = new URL(window.location.href);
      const viewNow = (extraParams && extraParams.view) || (typeof AppNav !== 'undefined' ? AppNav.currentView : 'hubView');
      const playMode = extraParams && extraParams.jugar ? extraParams.jugar : null;

      if (viewNow === 'mistakesView') {
        url.searchParams.set('vista', 'errores');
        url.searchParams.delete('jugar');
      } else if (viewNow === 'practiceView' && typeof Practice !== 'undefined' && Practice.modId === 'mistakes_exact') {
        url.searchParams.set('vista', 'errores');
        url.searchParams.set('jugar', 'mismos');
      } else if (viewNow === 'practiceView' && typeof Practice !== 'undefined' && Practice.modId === 'mistakes_similar') {
        url.searchParams.set('vista', 'errores');
        url.searchParams.set('jugar', 'parecidos');
      } else if (playMode) {
        url.searchParams.set('vista', 'errores');
        url.searchParams.set('jugar', playMode);
      } else {
        url.searchParams.delete('vista');
        url.searchParams.delete('jugar');
      }

      const token = this.toCompactURLToken();
      if (token) url.searchParams.set('errores', token);
      else url.searchParams.delete('errores');

      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    } catch (e) {}
  }
};

MistakeBank.load();
window.PatoVentura = PatoVentura;
window.MistakeBank = MistakeBank;
