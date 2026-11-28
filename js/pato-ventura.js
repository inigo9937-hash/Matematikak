'use strict';
/* ==========================================================================
   PATO VENTURA (MASCOTA AMARILLA ACOMPAÑANTE) + REGISTRO Y REPASO DE ERRORES
   CON SINCRONIZACIÓN EN LA URL (?vista=errores&errores=...&jugar=mismos|parecidos)
   Trilingüe: Español (ES) · Euskara (EU) · English (EN) + Voz No Lectores 🔊
   ========================================================================== */

const PatoVentura = {
  _uid: 0,
  name: L('Pato Ventura', 'Pato Ventura', 'Pato Ventura'),
  roleTag: L('🦆 Viaje de Números · hitzbidaia', '🦆 Zenbaki Bidaia · hitzbidaia', '🦆 Number Journey · hitzbidaia'),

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

  /* Insignia compacta oficial de Pato Ventura (idéntica a HitzBidaia) */
  renderMarkSVG(size = 34) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M29 14 C25 5, 32 3, 34 10 C36 4, 43 6, 38 14 Z" fill="#FFB800"/>
      <path d="M32 12 C46 12, 52 21, 51 34 C51 47, 44 55, 32 55 C20 55, 13 47, 13 34 C12 21, 18 12, 32 12 Z" fill="#FFD93D"/>
      <ellipse cx="26" cy="20" rx="8" ry="3.5" transform="rotate(-14 26 20)" fill="#FFF2A6" opacity="0.7"/>
      <path d="M14 44 Q32 52 50 44 L49 51 Q32 58 15 51 Z" fill="#2EC4B6"/>
      <path d="M23 48 Q32 53 41 48 L32 59 Z" fill="#1FA397"/>
      <ellipse cx="23.5" cy="29" rx="6.2" ry="7.2" fill="#FFFFFF"/>
      <ellipse cx="40.5" cy="29" rx="6.2" ry="7.2" fill="#FFFFFF"/>
      <ellipse cx="24.5" cy="29.5" rx="3.4" ry="4.2" fill="#1E293B"/>
      <ellipse cx="39.5" cy="29.5" rx="3.4" ry="4.2" fill="#1E293B"/>
      <circle cx="26" cy="27.5" r="1.4" fill="#FFFFFF"/>
      <circle cx="41" cy="27.5" r="1.4" fill="#FFFFFF"/>
      <ellipse cx="16.5" cy="35.5" rx="3.2" ry="2" fill="#FF7B9C" opacity="0.5"/>
      <ellipse cx="47.5" cy="35.5" rx="3.2" ry="2" fill="#FF7B9C" opacity="0.5"/>
      <path d="M21 37 C21 32, 43 32, 43 37 C43 42, 38 44.5, 32 44.5 C26 44.5, 21 42, 21 37 Z" fill="#FF922B"/>
      <path d="M24 38.5 Q32 42.5 40 38.5" stroke="#D9480F" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    </svg>`;
  },

  /* Ilustración SVG vectorial oficial de Pato Ventura (unificada con HitzBidaia · Viaje de Palabras) */
  renderSVG(mood = 'wave', extraClass = '') {
    const id = ++this._uid;
    const bodyId = `pvb_${id}`;
    const wingId = `pvw_${id}`;
    const billId = `pvk_${id}`;
    const scarfId = `pvs_${id}`;
    const isCalm = (typeof AccessConfig !== 'undefined') && (AccessConfig.calmMode || AccessConfig.easyRead);
    const animCls = isCalm ? 'pato-svg static' : 'pato-svg';
    const celebrating = mood === 'celebrate' || mood === 'excited';
    const openBill = celebrating;

    const leftWing = celebrating
      ? `<path d="M46 106 C19 92, 13 66, 29 58 C42 52, 53 74, 53 100 Z" fill="url(#${wingId})"/>`
      : `<path d="M45 100 C22 109, 20 135, 37 143 C48 148, 56 134, 52 115 Z" fill="url(#${wingId})"/>`;

    const rightWing = (celebrating || mood === 'wave')
      ? `<path d="M134 106 C161 92, 167 66, 151 58 C138 52, 127 74, 127 100 Z" fill="url(#${wingId})"/>`
      : (mood === 'detective' || mood === 'think')
        ? `<path d="M134 114 C150 105, 148 86, 131 85 C120 85, 117 98, 124 110 Z" fill="url(#${wingId})"/>`
        : `<path d="M135 100 C158 109, 160 135, 143 143 C132 148, 124 134, 128 115 Z" fill="url(#${wingId})"/>`;

    const eyes = celebrating ? `
      <g>
        <path d="M55 64 Q69 47 83 64" stroke="#1E293B" stroke-width="5.2" stroke-linecap="round" fill="none"/>
        <path d="M97 64 Q111 47 125 64" stroke="#1E293B" stroke-width="5.2" stroke-linecap="round" fill="none"/>
        <path d="M58 46 Q69 40 79 45" stroke="#D99B00" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M101 45 Q111 40 122 46" stroke="#D99B00" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      </g>
    ` : (mood === 'detective' || mood === 'think') ? `
      <g>
        <ellipse cx="69" cy="62" rx="14.5" ry="16" fill="#FFFFFF"/>
        <ellipse cx="111" cy="62" rx="14.5" ry="16" fill="#FFFFFF"/>
        <ellipse cx="74" cy="57" rx="7.8" ry="9" fill="#1E293B"/>
        <ellipse cx="116" cy="57" rx="7.8" ry="9" fill="#1E293B"/>
        <circle cx="77" cy="53.5" r="3" fill="#FFFFFF"/>
        <circle cx="119" cy="53.5" r="3" fill="#FFFFFF"/>
        <path d="M56 44 Q69 42 81 45" stroke="#C98A00" stroke-width="3.4" stroke-linecap="round" fill="none"/>
        <path d="M99 42 Q112 35 124 41" stroke="#C98A00" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      </g>
    ` : `
      <g>
        <ellipse cx="69" cy="62" rx="14.5" ry="16.5" fill="#FFFFFF"/>
        <ellipse cx="71" cy="63" rx="8.2" ry="9.8" fill="#1E293B"/>
        <circle cx="74.5" cy="58.5" r="3.4" fill="#FFFFFF"/>
        <circle cx="67.5" cy="68.5" r="1.6" fill="#FFFFFF"/>
        <ellipse cx="111" cy="62" rx="14.5" ry="16.5" fill="#FFFFFF"/>
        <ellipse cx="109" cy="63" rx="8.2" ry="9.8" fill="#1E293B"/>
        <circle cx="112.5" cy="58.5" r="3.4" fill="#FFFFFF"/>
        <circle cx="105.5" cy="68.5" r="1.6" fill="#FFFFFF"/>
        <path d="M57 44 Q69 38 80 43" stroke="#D99B00" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M100 43 Q111 38 123 44" stroke="#D99B00" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      </g>
    `;

    const bill = openBill ? `
      <g>
        <path d="M71 83 Q90 103 109 83 Z" fill="#C92A2A"/>
        <ellipse cx="90" cy="91.5" rx="9" ry="4.5" fill="#FF8787"/>
        <path d="M70 83 Q90 104 110 83" stroke="#F76707" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        <path d="M64 79 C64 68, 116 68, 116 79 C116 85.5, 103 88, 90 88 C77 88, 64 85.5, 64 79 Z" fill="url(#${billId})"/>
        <ellipse cx="83" cy="74.5" rx="9" ry="2.6" fill="#FFD09B" opacity="0.55"/>
        <circle cx="83" cy="76.5" r="1.6" fill="#C84B0A" opacity="0.65"/>
        <circle cx="97" cy="76.5" r="1.6" fill="#C84B0A" opacity="0.65"/>
      </g>
    ` : `
      <g>
        <path d="M65 80 C65 69, 115 69, 115 80 C115 89.5, 103 94, 90 94 C77 94, 65 89.5, 65 80 Z" fill="url(#${billId})"/>
        <ellipse cx="83" cy="75.5" rx="9.5" ry="2.6" fill="#FFD09B" opacity="0.55"/>
        <circle cx="83.5" cy="77" r="1.6" fill="#C84B0A" opacity="0.6"/>
        <circle cx="96.5" cy="77" r="1.6" fill="#C84B0A" opacity="0.6"/>
        <path d="M72 83.5 Q90 92 108 83.5" stroke="#C84B0A" stroke-width="2.7" stroke-linecap="round" fill="none"/>
      </g>
    `;

    const spaceHelmet = mood === 'space' ? `
      <circle cx="90" cy="64" r="52" fill="rgba(186,230,253,0.18)" stroke="#1CB0F6" stroke-width="4"/>
      <path d="M56 36 Q74 20 100 24" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    ` : '';

    const notebookProp = mood === 'notebook' ? `
      <g transform="translate(124, 94) rotate(-8)">
        <rect x="0" y="0" width="34" height="40" rx="5" fill="#FFF5D3" stroke="#E0A800" stroke-width="3"/>
        <rect x="0" y="0" width="8" height="40" rx="3" fill="#1CB0F6"/>
        <line x1="13" y1="12" x2="28" y2="12" stroke="#996C00" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="13" y1="20" x2="28" y2="20" stroke="#996C00" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M14 29 L18 33 L28 23" fill="none" stroke="#58CC02" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    ` : '';

    const encourageBadge = mood === 'encourage' ? `
      <g transform="translate(132, 22)">
        <circle cx="18" cy="18" r="17" fill="#FFDFE0" stroke="#FF4B4B" stroke-width="2.5"/>
        <path d="M18 27 C18 27 8 20.5 8 14 C8 10.5 11 8.5 14 8.5 C16.2 8.5 17.4 9.8 18 11 C18.6 9.8 19.8 8.5 22 8.5 C25 8.5 28 10.5 28 14 C28 20.5 18 27 18 27Z" fill="#FF4B4B"/>
      </g>
    ` : '';

    return `<svg class="${animCls} ${extraClass}" viewBox="0 0 180 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pato Ventura">
      <defs>
        <linearGradient id="${bodyId}" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stop-color="#FFE45E"/>
          <stop offset="55%" stop-color="#FFD230"/>
          <stop offset="100%" stop-color="#FFB800"/>
        </linearGradient>
        <linearGradient id="${wingId}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFD43B"/>
          <stop offset="100%" stop-color="#F5A600"/>
        </linearGradient>
        <linearGradient id="${billId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFA94D"/>
          <stop offset="100%" stop-color="#F76707"/>
        </linearGradient>
        <linearGradient id="${scarfId}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38D9C0"/>
          <stop offset="100%" stop-color="#1CA89C"/>
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="176" rx="44" ry="8" fill="#2C3A57" opacity="0.12"/>
      <g>
        <path d="M55 164 Q50 175 63 175 Q69 172 75 175 Q83 174 79 164 L75 151 L63 151 Z" fill="#FF922B"/>
        <path d="M56 171 Q67 176 79 171" stroke="#E8590C" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <path d="M101 164 Q97 174 105 175 Q111 172 117 175 Q130 175 125 164 L117 151 L105 151 Z" fill="#FF922B"/>
        <path d="M101 171 Q113 176 124 171" stroke="#E8590C" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <path d="M132 126 Q160 116 155 98 Q143 106 135 104 Q146 93 139 87 Q127 98 122 114 Z" fill="#F5B200"/>
        ${leftWing}
        ${rightWing}
        <path d="M83 28 C75 11, 88 4, 93 19 C98 5, 113 10, 103 27 C110 19, 118 25, 107 32 Z" fill="#FFC517"/>
        <path d="M90 24 C121 24, 137 44, 135 72 C134 89, 145 107, 143 129 C141 153, 119 164, 90 164 C61 164, 39 153, 37 129 C35 107, 46 89, 45 72 C43 44, 59 24, 90 24 Z" fill="url(#${bodyId})"/>
        <ellipse cx="73" cy="39" rx="22" ry="8.5" transform="rotate(-14 73 39)" fill="#FFF4B5" opacity="0.7"/>
        <ellipse cx="90" cy="135" rx="34" ry="23" fill="#FFF7CE" opacity="0.92"/>
        <g>
          <path d="M133 102 Q151 107 156 121 Q143 122 131 110 Z" fill="#2EC4B6"/>
          <path d="M133 106 Q146 116 144 127 Q135 123 129 112 Z" fill="#1FA397"/>
          <path d="M46 97 Q90 113 134 97 L137 107 Q90 124 43 107 Z" fill="url(#${scarfId})"/>
          <path d="M62 106 Q90 118 118 106 L90 135 Z" fill="#25B5A8"/>
          <path d="M65 107 L90 132 L115 107" stroke="#188C82" stroke-width="2" stroke-linejoin="round" fill="none" opacity="0.55"/>
          <circle cx="133" cy="104" r="6.5" fill="#1BA397"/>
          <path d="M90 111.5 L92 116 L96.8 116.7 L93.3 120 L94.2 124.7 L90 122.4 L85.8 124.7 L86.7 120 L83.2 116.7 L88 116 Z" fill="#FFE066"/>
        </g>
        ${eyes}
        <ellipse cx="50" cy="78" rx="8.5" ry="5" fill="#FF7B9C" opacity="${celebrating ? 0.62 : 0.45}"/>
        <ellipse cx="130" cy="78" rx="8.5" ry="5" fill="#FF7B9C" opacity="${celebrating ? 0.62 : 0.45}"/>
        ${bill}
        ${spaceHelmet}
        ${notebookProp}
        ${encourageBadge}
      </g>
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
