'use strict';
/* ==========================================================================
   MISIÓN ESPECIAL INTEGRADA TRILINGÜE (ES · EU · EN):
   🛰️ SALA DE CONTROL / KONTROL GELA / CONTROL ROOM (Pitágoras-6)
   Con Lectura por Voz para No Lectores (Enunciado + Opciones iluminadas + Auto-Voz).
   ========================================================================== */

const ControlRoom = (() => {
  const CR_UI = {
    title:        L('🛰️ SALA DE CONTROL', '🛰️ KONTROL GELA', '🛰️ CONTROL ROOM'),
    sub:          L('La estación espacial <b style="color:var(--amber)">Pitágoras-6</b> ha sufrido una tormenta de plasma y <b>6 sistemas están averiados</b>. Cada reparación es un reto matemático. Tienes <b>3 puntos de casco 🛡️</b>… ¡no los pierdas todos!',
                    '<b style="color:var(--amber)">Pitagoras-6</b> espazio-estazioak plasma-ekaitz bat jasan du eta <b>6 sistema matxuratuta daude</b>. Konponketa bakoitza matematika-erronka bat da. <b>3 kroska-puntu 🛡️</b> dituzu… ez galdu denak!',
                    'Space station <b style="color:var(--amber)">Pythagoras-6</b> was hit by a plasma storm and <b>6 systems are damaged</b>. Each repair is a math challenge. You have <b>3 hull points 🛡️</b>… don’t lose them all!'),
    choose:       L('🎨 Elige el color de tu misión espacial:',
                    '🎨 Aukeratu zure espazio-misioaren kolorea:',
                    '🎨 Pick your space mission color:'),
    powersInfo:   L('🔋 Gana energía al acertar y gástala en comodines: ✂️ 50/50 · 🧊 Congelar · 🎲 Doble o nada<br>⚡ 3 aciertos seguidos = <b>MODO SOBRECARGA</b> (puntos ×2)',
                    '🔋 Irabazi energia asmatzean eta erabili komodinetan: ✂️ 50/50 · 🧊 Izoztu · 🎲 Bikoitza ala ezer ez<br>⚡ 3 asmatze jarraian = <b>GAINKARGA MODUA</b> (puntuak ×2)',
                    '🔋 Earn energy on right answers and spend it on power-ups: ✂️ 50/50 · 🧊 Freeze · 🎲 Double or nothing<br>⚡ 3 in a row = <b>OVERCHARGE MODE</b> (score ×2)'),
    overcharge:   L('⚡ SOBRECARGA — PUNTOS ×2 ⚡', '⚡ GAINKARGA — PUNTUAK ×2 ⚡', '⚡ OVERCHARGE — SCORE ×2 ⚡'),
    missionMsg:   L('⚠️ Misión <b>{r}</b>: repara los 6 sistemas. Cada módulo da una recompensa distinta… ¡elige tu estrategia! 🧠',
                    '⚠️ <b>{r}</b> misioa: konpondu 6 sistemak. Modulu bakoitzak sari desberdina ematen du… aukeratu zure estrategia! 🧠',
                    '⚠️ Mission <b>{r}</b>: repair all 6 systems. Each module grants a different bonus… pick your strategy! 🧠'),
    broken:       L('⚠ AVERIADO', '⚠ MATXURATUTA', '⚠ DAMAGED'),
    operative:    L('✅ OPERATIVO', '✅ MARTXAN', '✅ ONLINE'),
    repairing:    L('REPARANDO', 'KONPONTZEN', 'REPAIRING'),
    sabotage:     L('⚠ SABOTAJE DETECTADO ⚠', '⚠ SABOTAJEA DETEKTATUTA ⚠', '⚠ SABOTAGE DETECTED ⚠'),
    frozen:       L('🧊 SISTEMA CONGELADO', '🧊 SISTEMA IZOZTUTA', '🧊 SYSTEM FROZEN'),
    ttsBtn:       L('Escuchar reto', 'Entzun erronka', 'Listen to challenge'),
    ttsOptsBtn:   L('1·2·3 Opciones', '1·2·3 Aukerak', '1·2·3 Choices'),
    ttsOptAria:   L('Escuchar esta opción', 'Entzun aukera hau', 'Listen to this choice'),
    scanner:      L('🔍 Escáner Visual <span class="cost">GRATIS</span>',
                    '🔍 Eskaner Bisuala <span class="cost">DOAN</span>',
                    '🔍 Visual Scanner <span class="cost">FREE</span>'),
    p5050:        L('✂️ 50/50 <span class="cost">2🔋</span>', '✂️ 50/50 <span class="cost">2🔋</span>', '✂️ 50/50 <span class="cost">2🔋</span>'),
    pFreeze:      L('🧊 Congelar 10 s <span class="cost">2🔋</span>',
                    '🧊 Izoztu 10 s <span class="cost">2🔋</span>',
                    '🧊 Freeze 10 s <span class="cost">2🔋</span>'),
    pDouble:      L('🎲 Doble o nada <span class="cost">¡riesgo!</span>',
                    '🎲 Bikoitza ala ezer ez <span class="cost">arriskua!</span>',
                    '🎲 Double or nothing <span class="cost">risk!</span>'),
    fbRepaired:   L('✅ ¡MÓDULO REPARADO! +{p} puntos',
                    '✅ MODULUA KONPONDUTA! +{p} puntu',
                    '✅ MODULE REPAIRED! +{p} points'),
    fbOCEnter:    L('⚡ ¡ENTRAS EN MODO SOBRECARGA! Puntos ×2 mientras no falles',
                    '⚡ GAINKARGA MODUAN SARTU ZARA! Puntuak ×2 huts egin arte',
                    '⚡ OVERCHARGE ENGAGED! Score ×2 while your streak holds'),
    multOC:       L('⚡×2 sobrecarga', '⚡×2 gainkarga', '⚡×2 overcharge'),
    multMod:      L('⭐×2 módulo', '⭐×2 modulua', '⭐×2 module'),
    multBet:      L('🎲×2 apuesta', '🎲×2 apustua', '🎲×2 bet'),
    fbWrong:      L('❌ ¡Casco dañado! La respuesta era <b style="color:#86efac">{a}</b>.',
                    '❌ Kroska kaltetuta! Erantzuna <b style="color:#86efac">{a}</b> zen.',
                    '❌ Hull damaged! The right answer was <b style="color:#86efac">{a}</b>.'),
    fbBetLost:    L(' 🎲 Apuesta perdida: −{n} puntos.',
                    ' 🎲 Apustua galduta: −{n} puntu.',
                    ' 🎲 Bet lost: −{n} points.'),
    noAnswer:     L('⏰ sin respuesta', '⏰ erantzunik gabe', '⏰ no answer'),
    winTitle:     L('¡ESTACIÓN SALVADA!', 'ESTAZIOA SALBATUTA!', 'STATION SAVED!'),
    loseTitle:    L('EVACUACIÓN DE EMERGENCIA', 'LARRIALDI-EBAKUAZIOA', 'EMERGENCY EVACUATION'),
    winPhrase:    L('Los 6 sistemas vuelven a funcionar. Bonus de casco intacto: <b style="color:var(--amber)">+{b} puntos</b> ({h} 💙 × 25). {x}',
                    '6 sistemak berriro martxan daude. Kroska osoaren bonusa: <b style="color:var(--amber)">+{b} puntu</b> ({h} 💙 × 25). {x}',
                    'All 6 systems are back online! Intact hull bonus: <b style="color:var(--amber)">+{b} points</b> ({h} 💙 × 25). {x}'),
    winPerfect:   L('¡Misión PERFECTA, sin un rasguño! 🌟',
                    'Misio PERFEKTUA, urradurarik gabe! 🌟',
                    'FLAWLESS mission, not a single scratch! 🌟'),
    winGood:      L('¡Gran trabajo, piloto! 🚀', 'Lan bikaina, pilotu! 🚀', 'Great job, pilot! 🚀'),
    losePhrase:   L('El casco no aguantó, pero reparaste <b style="color:var(--amber)">{f} de 6</b> sistemas. Revisa la Caja Negra y vuelve a intentarlo: ¡la estación te necesita! 💪',
                    'Kroskak ez zuen eutsi, baina 6tik <b style="color:var(--amber)">{f}</b> sistema konpondu dituzu. Berrikusi Kutxa Beltza eta saiatu berriro: estazioak behar zaitu! 💪',
                    'The hull gave out, but you repaired <b style="color:var(--amber)">{f} out of 6</b> systems. Check the Black Box and try again: the station needs you! 💪'),
    lblFixed:     L('🔧 Módulos reparados', '🔧 Konpondutako moduluak', '🔧 Repaired modules'),
    lblStreak:    L('🔥 Mejor racha', '🔥 Bolada onena', '🔥 Best streak'),
    lblScore:     L('⭐ Puntuación', '⭐ Puntuazioa', '⭐ Score'),
    bbTitle:      L('📦 CAJA NEGRA — Diario de errores',
                    '📦 KUTXA BELTZA — Akatsen egunkaria',
                    '📦 BLACK BOX — Error log'),
    bbEmpty:      L('🎉 ¡CERO ERRORES! La caja negra está vacía. Precisión del 100%.',
                    '🎉 AKATSIK EZ! Kutxa beltza hutsik dago. %100eko zehaztasuna.',
                    '🎉 ZERO MISTAKES! The black box is empty. 100% accuracy.'),
    bbYour:       L('Tu respuesta', 'Zure erantzuna', 'Your answer'),
    bbCorrect:    L('Correcta', 'Zuzena', 'Correct'),
    bbMore:       L('…y {n} fallo(s) más. ¡A por ellos en la próxima misión!',
                    '…eta beste {n} akats. Ekin hurrengo misioan!',
                    '…and {n} more mistake(s). You’ll get them next mission!'),
    replay:       L('🔁 Volver a jugar', '🔁 Berriro jolastu', '🔁 Play again'),
    changeRank:   L('🎨 Cambiar color', '🎨 Aldatu kolorea', '🎨 Change color'),
    reportBtn:    L('📊 Informe de sesión', '📊 Saioaren txostena', '📊 Session report'),
    backHub:      L('🏠 Volver al Menú Principal', '🏠 Itzuli Menu Nagusira', '🏠 Back to Main Menu')
  };

  const RANKS = {
    cadete: {
      lvlKey: 'bajo',
      speechColor: L('Color verde', 'Kolore berdea', 'Green'),
      time: 45, scanner: true,
      desc: L('Operaciones combinadas, fracciones con barra visual y cálculo mental. Incluye Escáner Visual ilimitado.',
              'Eragiketa konbinatuak, zatikiak barra bisualarekin eta buruzko kalkulua. Eskaner Bisuala mugagabea.',
              'Order of operations, visual fraction bars, and mental math. Includes unlimited Visual Scanner.')
    },
    ingeniero: {
      lvlKey: 'medio',
      speechColor: L('Color azul', 'Kolore urdina', 'Blue'),
      time: 35, scanner: false,
      desc: L('Porcentajes aplicados, decimales, áreas y retos de estimación.',
              'Ehuneko aplikatuak, hamartarrak, azalerak eta estimazio-erronkak.',
              'Applied percentages, decimals, area, and estimation challenges.')
    },
    comandante: {
      lvlKey: 'alto',
      speechColor: L('Color morado', 'Kolore morea', 'Purple'),
      time: 35, scanner: false,
      desc: L('Ecuaciones con balanza, proporcionalidad, volúmenes, datos trampa y Modo Sabotaje.',
              'Balantza-ekuazioak, proportzionaltasuna, bolumenak, datu-tranpak eta Sabotaje Modua.',
              'Balance equations, proportionality, volume, extra-info traps, and Sabotage Mode.')
    }
  };

  const MODULE_DEFS = [
    { id: 'reactor', name: L('REACTOR', 'ERREAKTOREA', 'REACTOR'), icon: '⚛️' },
    { id: 'escudos', name: L('ESCUDOS', 'EZKUTUAK', 'SHIELDS'),    icon: '🛡️' },
    { id: 'oxigeno', name: L('OXÍGENO', 'OXIGENOA', 'OXYGEN'),     icon: '💨' },
    { id: 'radar',   name: L('RADAR', 'RADARRA', 'RADAR'),         icon: '📡' },
    { id: 'motores', name: L('MOTORES', 'MOTORRAK', 'ENGINES'),    icon: '🔥' },
    { id: 'antena',  name: L('ANTENA', 'ANTENA', 'ANTENNA'),       icon: '📶' }
  ];

  const REWARDS = {
    x2:     { tag: L('⭐ Puntos ×2', '⭐ Puntuak ×2', '⭐ Score ×2'),
              desc: L('⭐ Este módulo vale PUNTOS ×2', '⭐ Modulu honek PUNTUAK ×2 balio ditu', '⭐ This module grants SCORE ×2') },
    energy: { tag: L('🔋 +2 energía', '🔋 +2 energia', '🔋 +2 energy'),
              desc: L('🔋 Al repararlo ganas +2 de energía', '🔋 Konpontzean +2 energia irabazten duzu', '🔋 Repairing this grants +2 energy') },
    time:   { tag: L('⏱️ +15 s', '⏱️ +15 s', '⏱️ +15 s'),
              desc: L('⏱️ Este reto tiene 15 segundos EXTRA', '⏱️ Erronka honek 15 segundo GEHIAGO ditu', '⏱️ This challenge gets 15 EXTRA seconds') },
    hint:   { tag: L('🔓 Pista gratis', '🔓 Doako pista', '🔓 Free hint'),
              desc: L('🔓 Pista desbloqueada automáticamente', '🔓 Pista automatikoki desblokeatuta', '🔓 Hint automatically unlocked') }
  };
  const REWARD_POOL = ['x2', 'x2', 'energy', 'energy', 'time', 'hint'];

  function near(ans, span, min = 0) {
    return nearInts(ans, span, min, 2);
  }
  function build(text, ansLabel, wrongLabels, extra = {}) {
    return buildChoiceQuestion(text, ansLabel, wrongLabels, extra);
  }
  function fracBarHTML(filled, total) {
    let s = '';
    for (let i = 0; i < total; i++) s += `<div class="seg ${i < filled ? 'full' : ''}"></div>`;
    return `<div class="fracbar">${s}</div>`;
  }
  function rectSVG(a, b, label) {
    return `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
      <rect x="35" y="30" width="170" height="90" fill="#1f2b5e" stroke="#4ff0e0" stroke-width="4" rx="6"/>
      <line x1="55" y1="45" x2="185" y2="45" stroke="#334488" stroke-width="2"/>
      <line x1="55" y1="105" x2="185" y2="105" stroke="#334488" stroke-width="2"/>
      <text x="120" y="142" fill="#ffd93d" font-size="18" font-weight="bold" text-anchor="middle">${a} m</text>
      <text x="18" y="80" fill="#ffd93d" font-size="18" font-weight="bold" text-anchor="middle">${b} m</text>
      <text x="120" y="82" fill="#9fb3ff" font-size="14" text-anchor="middle">${label}</text>
    </svg>`;
  }
  function panelSVG(a, b) {
    return L(rectSVG(a, b, 'PANEL SOLAR'), rectSVG(a, b, 'EGUZKI-PANELA'), rectSVG(a, b, 'SOLAR PANEL'));
  }
  function balanceHTML(left, right) {
    return `<div class="balance"><div class="pan">${left}</div><span class="scale">⚖️</span><div class="pan">${right}</div></div>`;
  }
  function decL(num) {
    const comma = String(num).replace('.', ',');
    return L(comma, comma, String(num));
  }

  const GEN = {
    cadete: [
      () => {
        const a = rand(2, 12), b = rand(2, 6), c = rand(2, 6), r = a + b * c;
        return build(`${a} + ${b} × ${c} = ?`, r, [(a + b) * c, r + pick([-2, 2])], {
          hint: L(`🔍 Primero la MULTIPLICACIÓN: ${b} × ${c} = ${b * c}. Después suma: ${a} + ${b * c}.`,
                  `🔍 Lehenik BIDERKETA: ${b} × ${c} = ${b * c}. Gero batu: ${a} + ${b * c}.`,
                  `🔍 MULTIPLY first: ${b} × ${c} = ${b * c}. Then add: ${a} + ${b * c}.`),
          explain: L(`Primero se multiplica (${b}×${c}=${b * c}) y luego se suma: ${a}+${b * c}=${r}. ¡La multiplicación siempre va antes que la suma!`,
                     `Lehenik biderkatu (${b}×${c}=${b * c}) eta gero batu: ${a}+${b * c}=${r}. Biderketa beti batuketa baino lehen!`,
                     `Multiply first (${b}×${c}=${b * c}) and then add: ${a}+${b * c}=${r}. Multiplication always comes before addition!`)
        });
      },
      () => {
        const a = rand(3, 8), b = rand(2, 6), c = rand(2, 9), r = a * b - c;
        return build(`${a} × ${b} − ${c} = ?`, r, near(r, 4, 0), {
          hint: L(`🔍 Primero la MULTIPLICACIÓN: ${a} × ${b} = ${a * b}. Después resta ${c}.`,
                  `🔍 Lehenik BIDERKETA: ${a} × ${b} = ${a * b}. Gero kendu ${c}.`,
                  `🔍 MULTIPLY first: ${a} × ${b} = ${a * b}. Then subtract ${c}.`),
          explain: L(`Primero ${a}×${b}=${a * b} y después la resta: ${a * b}−${c}=${r}.`,
                     `Lehenik ${a}×${b}=${a * b} eta gero kenketa: ${a * b}−${c}=${r}.`,
                     `First ${a}×${b}=${a * b}, then subtract: ${a * b}−${c}=${r}.`)
        });
      },
      () => {
        const a = rand(2, 8), b = rand(2, 8), c = rand(2, 5), r = (a + b) * c;
        return build(`(${a} + ${b}) × ${c} = ?`, r, [a + b * c, r + c], {
          hint: L(`🔍 El PARÉNTESIS va primero: ${a} + ${b} = ${a + b}. Luego multiplica por ${c}.`,
                  `🔍 PARENTESIA lehenik: ${a} + ${b} = ${a + b}. Gero biderkatu ${c}z.`,
                  `🔍 PARENTHESES go first: ${a} + ${b} = ${a + b}. Then multiply by ${c}.`),
          explain: L(`El paréntesis manda: (${a}+${b})=${a + b}, y ${a + b}×${c}=${r}.`,
                     `Parentesiak agintzen du: (${a}+${b})=${a + b}, eta ${a + b}×${c}=${r}.`,
                     `Parentheses come first: (${a}+${b})=${a + b}, and ${a + b}×${c}=${r}.`)
        });
      },
      () => {
        const d = rand(3, 6), n = rand(1, d - 1);
        const w1 = `${d - n}/${d}`, w2 = n + 1 <= d ? `${n}/${d + 1}` : `${n - 1}/${d}`;
        return build(
          L(`La batería está dividida en ${d} partes. ¿Qué fracción está CARGADA?`,
            `Bateria ${d} zatitan banatuta dago. Zein zatiki dago KARGATUTA?`,
            `The battery is divided into ${d} equal parts. What fraction is CHARGED?`),
          `${n}/${d}`, [w1, w2], {
            visual: LL(fracBarHTML(n, d)),
            hint: L(`🔍 Cuenta las partes verdes (${n}) y el total de partes (${d}). Fracción = verdes/total.`,
                    `🔍 Zenbatu zati berdeak (${n}) eta zati guztiak (${d}). Zatikia = berdeak/guztira.`,
                    `🔍 Count the green parts (${n}) out of the total parts (${d}). Fraction = green/total.`),
            explain: L(`Hay ${n} partes cargadas de ${d} en total → ${n}/${d}.`,
                       `${d} zatitik ${n} daude kargatuta → ${n}/${d}.`,
                       `${n} out of ${d} parts are charged → ${n}/${d}.`)
          }
        );
      },
      () => {
        const d = pick([2, 3, 4, 5]), u = rand(2, 8), T = d * u;
        return build(
          L(`El tanque lleva ${T} litros. ¿Cuánto es 1/${d} del tanque?`,
            `Tangak ${T} litro ditu. Zenbat da tangaren 1/${d}?`,
            `The tank holds ${T} liters. How much is 1/${d} of the tank?`),
          u, near(u, 3, 1), {
            visual: LL(fracBarHTML(1, d)),
            hint: L(`🔍 1/${d} significa dividir en ${d} partes iguales: ${T} ÷ ${d}.`,
                    `🔍 1/${d} esan nahi du ${d} zati berdinetan banatzea: ${T} ÷ ${d}.`,
                    `🔍 1/${d} means dividing into ${d} equal parts: ${T} ÷ ${d}.`),
            explain: L(`1/${d} de ${T} = ${T} ÷ ${d} = ${u}.`,
                       `${T}-ren 1/${d} = ${T} ÷ ${d} = ${u}.`,
                       `1/${d} of ${T} = ${T} ÷ ${d} = ${u}.`)
          }
        );
      },
      () => {
        const v = pick(['doble', 'mitad', 'suma']);
        if (v === 'doble') {
          const n = rand(16, 48);
          return build(L(`⚡ Rápido: el DOBLE de ${n}`, `⚡ Azkar: ${n}ren BIKOITZA`, `⚡ Quick: DOUBLE ${n}`), n * 2, near(n * 2, 4, 1), {
            hint: L('🔍 Doble = multiplicar por 2. Truco: dobla las decenas y luego las unidades.',
                    '🔍 Bikoitza = bider 2. Trukua: bikoiztu hamarrekoak eta gero unitateak.',
                    '🔍 Double = multiply by 2. Tip: double the tens, then double the ones.'),
            explain: L(`El doble de ${n} es ${n}×2=${n * 2}.`, `${n}ren bikoitza ${n}×2=${n * 2} da.`, `Double ${n} is ${n}×2=${n * 2}.`)
          });
        }
        if (v === 'mitad') {
          const n = rand(12, 49) * 2;
          return build(L(`⚡ Rápido: la MITAD de ${n}`, `⚡ Azkar: ${n}ren ERDIA`, `⚡ Quick: HALF of ${n}`), n / 2, near(n / 2, 4, 1), {
            hint: L('🔍 Mitad = dividir entre 2. Parte el número: mitad de las decenas + mitad del resto.',
                    '🔍 Erdia = zati 2. Banatu zenbakia: hamarrekoen erdia + gainerakoaren erdia.',
                    '🔍 Half = divide by 2. Split the number: half the tens + half the ones.'),
            explain: L(`La mitad de ${n} es ${n}÷2=${n / 2}.`, `${n}ren erdia ${n}÷2=${n / 2} da.`, `Half of ${n} is ${n}÷2=${n / 2}.`)
          });
        }
        const a = rand(25, 70), b = rand(15, 29), r = a + b;
        return build(L(`⚡ Rápido: ${a} + ${b}`, `⚡ Azkar: ${a} + ${b}`, `⚡ Quick: ${a} + ${b}`), r, near(r, 5, 1), {
          hint: L(`🔍 Suma primero las decenas (${Math.floor(a / 10) * 10}+${Math.floor(b / 10) * 10}) y luego las unidades.`,
                  `🔍 Batu lehenik hamarrekoak (${Math.floor(a / 10) * 10}+${Math.floor(b / 10) * 10}) eta gero unitateak.`,
                  `🔍 Add the tens first (${Math.floor(a / 10) * 10}+${Math.floor(b / 10) * 10}), then the ones.`),
          explain: L(`${a}+${b}=${r}. Truco: decenas primero, unidades después.`,
                     `${a}+${b}=${r}. Trukua: hamarrekoak lehenik, unitateak gero.`,
                     `${a}+${b}=${r}. Tip: tens first, ones next.`)
        });
      }
    ],
    ingeniero: [
      () => {
        const p = pick([10, 20, 25, 50, 75]), T = pick([200, 300, 400, 500, 800]);
        const have = T * p / 100, miss = T - have;
        if (Math.random() < 0.5)
          return build(
            L(`🛡️ El escudo está al ${p}% de ${T} unidades. ¿Cuántas unidades TIENE ahora?`,
              `🛡️ Ezkutua ${T} unitateko %${p}ean dago. Zenbat unitate DITU orain?`,
              `🛡️ The shield is at ${p}% of ${T} units. How many units DOES IT HAVE now?`),
            have, [miss, have + T / 10], {
              hint: L(`🔍 ${p}% = ${p}/100. Calcula ${T} × ${p} ÷ 100.`,
                      `🔍 %${p} = ${p}/100. Kalkulatu ${T} × ${p} ÷ 100.`,
                      `🔍 ${p}% = ${p}/100. Compute ${T} × ${p} ÷ 100.`),
              explain: L(`${p}% de ${T} = ${T}×${p}÷100 = ${have}.`,
                         `${T}-ren %${p} = ${T}×${p}÷100 = ${have}.`,
                         `${p}% of ${T} = ${T}×${p}÷100 = ${have}.`)
            }
          );
        return build(
          L(`🛡️ El escudo está al ${p}% de ${T} unidades. ¿Cuántas unidades le FALTAN?`,
            `🛡️ Ezkutua ${T} unitateko %${p}ean dago. Zenbat unitate FALTA zaizkio?`,
            `🛡️ The shield is at ${p}% of ${T} units. How many units are MISSING?`),
          miss, [have, miss + T / 10], {
            hint: L(`🔍 Primero calcula el ${p}% de ${T} (lo que tiene). Luego réstalo del total.`,
                    `🔍 Lehenik kalkulatu ${T}-ren %${p} (duena). Gero kendu guztizkotik.`,
                    `🔍 First find ${p}% of ${T} (what it has). Then subtract from ${T}.`),
            explain: L(`Tiene ${p}% de ${T} = ${have}. Faltan ${T}−${have} = ${miss}. ¡Ojo: preguntaba lo que FALTA!`,
                       `%${p} du: ${have}. Falta: ${T}−${have} = ${miss}. Kontuz: FALTA dena galdetzen zuen!`,
                       `It has ${p}% of ${T} = ${have}. Missing: ${T}−${have} = ${miss}. Watch out: it asked what is MISSING!`)
          }
        );
      },
      () => {
        const a = rand(10, 60) / 10, b = rand(10, 60) / 10, r = Math.round((a + b) * 10) / 10;
        const aL = decL(a), bL = decL(b), rL = decL(r), w1L = decL(Math.round((r + 1) * 10) / 10), w2L = decL(Math.round((r - 0.5) * 10) / 10);
        return build(
          L(`🌡️ Temperatura del reactor: ${aL.es}° + ${bL.es}° = ?`,
            `🌡️ Erreaktorearen tenperatura: ${aL.eu}° + ${bL.eu}° = ?`,
            `🌡️ Reactor temperature: ${aL.en}° + ${bL.en}° = ?`),
          L(`${rL.es}°`, `${rL.eu}°`, `${rL.en}°`),
          [L(`${w1L.es}°`, `${w1L.eu}°`, `${w1L.en}°`), L(`${w2L.es}°`, `${w2L.eu}°`, `${w2L.en}°`)], {
            hint: L('🔍 Alinea las comas: suma los enteros por un lado y los decimales por otro.',
                    '🔍 Lerrokatu komak: batu zati osoak alde batetik eta hamartarrak bestetik.',
                    '🔍 Line up the decimal points: add the whole parts and the tenths carefully.'),
            explain: L(`${aL.es}+${bL.es}=${rL.es}. Recuerda alinear la coma decimal.`,
                       `${aL.eu}+${bL.eu}=${rL.eu}. Gogoratu koma hamartarra lerrokatzea.`,
                       `${aL.en}+${bL.en}=${rL.en}. Always line up the decimal point.`)
          }
        );
      },
      () => {
        const trios = [
          { f: LL('1/2'),  d: decL(0.5),  p: LL('50%'), wrongs: [decL(0.2), LL('25%')] },
          { f: LL('1/4'),  d: decL(0.25), p: LL('25%'), wrongs: [decL(0.4), LL('75%')] },
          { f: LL('3/4'),  d: decL(0.75), p: LL('75%'), wrongs: [decL(0.34), LL('34%')] },
          { f: LL('1/5'),  d: decL(0.2),  p: LL('20%'), wrongs: [decL(0.5), LL('15%')] },
          { f: LL('1/10'), d: decL(0.1),  p: LL('10%'), wrongs: [decL(0.01), LL('1%')] }
        ];
        const t = pick(trios);
        const vals = [t.f, t.d, t.p];
        const from = rand(0, 2); let to = rand(0, 2); if (to === from) to = (to + 1) % 3;
        const kindEs = ['fracción', 'decimal', 'porcentaje'][to];
        const kindEu = ['zatiki', 'hamartar', 'ehuneko'][to];
        const kindEn = ['fraction', 'decimal', 'percentage'][to];
        return build(
          L(`🔄 ¿Qué ${kindEs} equivale a ${vals[from].es}?`,
            `🔄 Zein ${kindEu} da ${vals[from].eu}-ren baliokidea?`,
            `🔄 Which ${kindEn} is equal to ${vals[from].en}?`),
          vals[to], t.wrongs, {
            hint: L('🔍 Pasa primero a decimal: divide numerador entre denominador. Decimal × 100 = porcentaje.',
                    '🔍 Pasa lehenik hamartarrera: zatitu zenbakitzailea izendatzailearekin. Hamartarra × 100 = ehunekoa.',
                    '🔍 Convert to a decimal first: divide numerator by denominator. Decimal × 100 = percentage.'),
            explain: L(`${t.f.es} = ${t.d.es} = ${t.p.es}. Son tres formas de escribir lo mismo.`,
                       `${t.f.eu} = ${t.d.eu} = ${t.p.eu}. Gauza bera idazteko hiru modu dira.`,
                       `${t.f.en} = ${t.d.en} = ${t.p.en}. Three ways to write the same value.`)
          }
        );
      },
      () => {
        const a = rand(5, 12), b = rand(3, 9);
        if (Math.random() < 0.5)
          return build(
            L('☀️ ¿Cuál es el ÁREA del panel solar?',
              '☀️ Zein da eguzki-panelaren AZALERA?',
              '☀️ What is the AREA of the solar panel?'),
            (a * b) + ' m²', [(2 * (a + b)) + ' m²', (a * b + a) + ' m²'], {
              visual: panelSVG(a, b),
              hint: L(`🔍 Área del rectángulo = base × altura = ${a} × ${b}.`,
                      `🔍 Laukizuzenaren azalera = oinarria × altuera = ${a} × ${b}.`,
                      `🔍 Rectangle area = base × height = ${a} × ${b}.`),
              explain: L(`Área = ${a}×${b} = ${a * b} m². (El perímetro sería ${2 * (a + b)} m: ¡no los confundas!)`,
                         `Azalera = ${a}×${b} = ${a * b} m². (Perimetroa ${2 * (a + b)} m izango litzateke: ez nahastu!)`,
                         `Area = ${a}×${b} = ${a * b} m². (Perimeter would be ${2 * (a + b)} m: don’t mix them up!)`)
            }
          );
        return build(
          L('🔲 ¿Cuál es el PERÍMETRO del panel? (el borde completo)',
            '🔲 Zein da panelaren PERIMETROA? (ertz osoa)',
            '🔲 What is the PERIMETER of the panel? (the full outer edge)'),
          (2 * (a + b)) + ' m', [(a * b) + ' m', (a + b) + ' m'], {
            visual: panelSVG(a, b),
            hint: L(`🔍 Perímetro = suma de TODOS los lados: ${a}+${b}+${a}+${b}.`,
                    `🔍 Perimetroa = alde GUZTIEN batura: ${a}+${b}+${a}+${b}.`,
                    `🔍 Perimeter = sum of ALL four sides: ${a}+${b}+${a}+${b}.`),
            explain: L(`Perímetro = 2×(${a}+${b}) = ${2 * (a + b)} m. (${a * b} sería el área.)`,
                       `Perimetroa = 2×(${a}+${b}) = ${2 * (a + b)} m. (${a * b} azalera izango litzateke.)`,
                       `Perimeter = 2×(${a}+${b}) = ${2 * (a + b)} m. (${a * b} would be the area.)`)
          }
        );
      },
      () => {
        const a = rand(18, 49), b = rand(11, 29), p = a * b;
        const step = pick([100, 150, 200]);
        const k = Math.floor(p / step), off = rand(0, Math.min(2, k));
        const lo = (k - off) * step;
        const ranges = [0, 1, 2].map(i => ({ from: lo + i * step, to: lo + (i + 1) * step }));
        const ci = ranges.findIndex(r => p >= r.from && p < r.to);
        const ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10;
        return {
          text: L(`📏 ESTIMA sin calcular exacto: ${a} × ${b} está…`,
                  `📏 ESTIMATU zehatz kalkulatu gabe: ${a} × ${b}…`,
                  `📏 ESTIMATE without exact calculation: ${a} × ${b} is…`),
          options: ranges.map(r => L(`entre ${r.from} y ${r.to}`, `${r.from} eta ${r.to} artean`, `between ${r.from} and ${r.to}`)),
          answerIndex: ci >= 0 ? ci : off,
          visual: '',
          type: 'estimate',
          time: 14,
          hint: L(`🔍 Redondea: ${a}≈${ra} y ${b}≈${rb} → unos ${ra * rb}.`,
                  `🔍 Biribildu: ${a}≈${ra} eta ${b}≈${rb} → ${ra * rb} inguru.`,
                  `🔍 Round: ${a}≈${ra} and ${b}≈${rb} → about ${ra * rb}.`),
          explain: L(`${a}×${b}=${p}. Redondeando (${ra}×${rb}=${ra * rb}) se ve el rango sin calcular exacto.`,
                     `${a}×${b}=${p}. Biribilduz (${ra}×${rb}=${ra * rb}) tartea ikusten da zehatz kalkulatu gabe.`,
                     `${a}×${b}=${p}. Rounding (${ra}×${rb}=${ra * rb}) reveals the range right away.`)
        };
      }
    ],
    comandante: [
      () => {
        const v = pick(['suma', 'mult', 'resta']);
        const qt = L('⚖️ Equilibra el reactor: ¿cuánto vale X?',
                     '⚖️ Orekatu erreaktorea: zenbat balio du X-k?',
                     '⚖️ Balance the reactor: what is the value of X?');
        if (v === 'suma') {
          const x = rand(4, 25), a = rand(5, 30);
          return build(qt, x, near(x, 4, 1), {
            visual: LL(balanceHTML(`X + ${a}`, `${x + a}`)),
            hint: L(`🔍 Lo que suma a un lado, réstalo al otro: X = ${x + a} − ${a}.`,
                    `🔍 Alde batean batzen dena, kendu bestean: X = ${x + a} − ${a}.`,
                    `🔍 Undo the addition on the other side: X = ${x + a} − ${a}.`),
            explain: L(`X + ${a} = ${x + a} → X = ${x + a} − ${a} = ${x}. Operación inversa: la suma se deshace restando.`,
                       `X + ${a} = ${x + a} → X = ${x + a} − ${a} = ${x}. Alderantzizko eragiketa: batuketa kenketarekin desegiten da.`,
                       `X + ${a} = ${x + a} → X = ${x + a} − ${a} = ${x}. Inverse operation: addition is undone by subtraction.`)
          });
        }
        if (v === 'mult') {
          const x = rand(3, 12), a = pick([3, 4, 5, 6, 7, 8]);
          return build(qt, x, near(x, 3, 1), {
            visual: LL(balanceHTML(`${a} × X`, `${a * x}`)),
            hint: L(`🔍 Si ${a} veces X da ${a * x}, divide: X = ${a * x} ÷ ${a}.`,
                    `🔍 ${a} bider X = ${a * x} bada, zatitu: X = ${a * x} ÷ ${a}.`,
                    `🔍 If ${a} times X equals ${a * x}, divide: X = ${a * x} ÷ ${a}.`),
            explain: L(`${a}×X=${a * x} → X=${a * x}÷${a}=${x}. La multiplicación se deshace dividiendo.`,
                       `${a}×X=${a * x} → X=${a * x}÷${a}=${x}. Biderketa zatiketarekin desegiten da.`,
                       `${a}×X=${a * x} → X=${a * x}÷${a}=${x}. Multiplication is undone by division.`)
          });
        }
        const x = rand(10, 40), a = rand(3, 9);
        return build(qt, x, near(x, 4, 1), {
          visual: LL(balanceHTML(`X − ${a}`, `${x - a}`)),
          hint: L(`🔍 Si al quitarle ${a} queda ${x - a}, devuélveselo: X = ${x - a} + ${a}.`,
                  `🔍 ${a} kenduta ${x - a} geratzen bada, itzuli: X = ${x - a} + ${a}.`,
                  `🔍 Taking away ${a} leaves ${x - a}, so add it back: X = ${x - a} + ${a}.`),
          explain: L(`X−${a}=${x - a} → X=${x - a}+${a}=${x}. La resta se deshace sumando.`,
                     `X−${a}=${x - a} → X=${x - a}+${a}=${x}. Kenketa batuketarekin desegiten da.`,
                     `X−${a}=${x - a} → X=${x - a}+${a}=${x}. Subtraction is undone by addition.`)
        });
      },
      () => {
        const a = pick([2, 3, 4, 5]), u = rand(3, 9), c = rand(a + 1, 9 + a), b = a * u, r = c * u;
        return build(
          L(`📡 ${a} antenas captan ${b} señales. ¿Cuántas señales captan ${c} antenas?`,
            `📡 ${a} antenak ${b} seinale jasotzen dituzte. Zenbat seinale jasotzen dituzte ${c} antenak?`,
            `📡 ${a} antennas pick up ${b} signals. How many signals do ${c} antennas pick up?`),
          r, [r + u, (c - 1) * u], {
            hint: L(`🔍 Primero averigua cuánto capta 1 antena: ${b} ÷ ${a} = ${u}. Luego multiplica por ${c}.`,
                    `🔍 Lehenik jakin antena 1ek zenbat jasotzen duen: ${b} ÷ ${a} = ${u}. Gero biderkatu ${c}z.`,
                    `🔍 Find 1 antenna first: ${b} ÷ ${a} = ${u}. Then multiply by ${c}.`),
            explain: L(`1 antena capta ${b}÷${a}=${u} señales → ${c} antenas captan ${c}×${u}=${r}. ¡Regla de la unidad!`,
                       `Antena 1ek ${b}÷${a}=${u} seinale → ${c} antenak ${c}×${u}=${r}. Unitatearen erregela!`,
                       `1 antenna gets ${b}÷${a}=${u} signals → ${c} antennas get ${c}×${u}=${r}. Unit-rate method!`)
          }
        );
      },
      () => {
        const a = rand(3, 8), b = rand(2, 6), c = rand(2, 6), v = a * b * c;
        return build(
          L(`📦 Depósito de combustible de ${a} m × ${b} m × ${c} m. ¿Cuál es su VOLUMEN?`,
            `📦 Erregai-tanga: ${a} m × ${b} m × ${c} m. Zein da bere BOLUMENA?`,
            `📦 Fuel tank measuring ${a} m × ${b} m × ${c} m. What is its VOLUME?`),
          v + ' m³', [(v + a * b) + ' m³', (a + b + c) + ' m³'], {
            hint: L(`🔍 Volumen del prisma = largo × ancho × alto = ${a} × ${b} × ${c}.`,
                    `🔍 Prismaren bolumena = luzera × zabalera × altuera = ${a} × ${b} × ${c}.`,
                    `🔍 Prism volume = length × width × height = ${a} × ${b} × ${c}.`),
            explain: L(`V = ${a}×${b}×${c} = ${v} m³. ¡Las tres dimensiones se multiplican!`,
                       `V = ${a}×${b}×${c} = ${v} m³. Hiru dimentsioak biderkatzen dira!`,
                       `V = ${a}×${b}×${c} = ${v} m³. Multiply all three dimensions!`)
          }
        );
      },
      () => {
        const t = pick([
          () => {
            const c = rand(4, 9), u = pick([25, 50, 20, 30]), d = rand(5, 20);
            return {
              q: L(`🔩 Hay ${c} cajas con ${u} tornillos cada una. El viaje dura ${d} días. ¿Cuántos tornillos hay en TOTAL?`,
                   `🔩 ${c} kutxa daude, bakoitzak ${u} torloju ditu. Bidaiak ${d} egun irauten du. Zenbat torloju daude GUZTIRA?`,
                   `🔩 There are ${c} boxes with ${u} bolts in each box. The trip lasts ${d} days. How many bolts are there IN TOTAL?`),
              ans: c * u, w: [c * u + d, c * u - u],
              trap: L(`los ${d} días`, `${d} egunen datua`, `the ${d} days`), op: `${c}×${u}=${c * u}`
            };
          },
          () => {
            const p = rand(3, 8), r = pick([12, 15, 20]), e = rand(30, 90);
            return {
              q: L(`🧑‍🚀 ${p} astronautas comen ${r} raciones cada uno. La nave pesa ${e} toneladas. ¿Cuántas raciones se necesitan?`,
                   `🧑‍🚀 ${p} astronautek ${r} errazio jaten dituzte bakoitzak. Ontziak ${e} tona pisatzen ditu. Zenbat errazio behar dira?`,
                   `🧑‍🚀 ${p} astronauts eat ${r} rations each. The ship weighs ${e} tons. How many rations are needed?`),
              ans: p * r, w: [p * r + (e % 10) + 1, p * r - r],
              trap: L(`las ${e} toneladas`, `${e} tonen datua`, `the ${e} tons`), op: `${p}×${r}=${p * r}`
            };
          },
          () => {
            const v = pick([120, 150, 200]), h = rand(3, 6), a = rand(8, 20);
            return {
              q: L(`🚀 La sonda recorre ${v} km cada hora durante ${h} horas. Tiene ${a} años. ¿Cuántos km recorre?`,
                   `🚀 Zundak orduko ${v} km egiten ditu ${h} orduz. ${a} urte ditu. Zenbat km egiten ditu?`,
                   `🚀 The probe travels ${v} km per hour for ${h} hours. It is ${a} years old. How many km does it travel?`),
              ans: v * h, w: [v * h + a, v * (h + 1)],
              trap: L(`los ${a} años`, `${a} urteen datua`, `the ${a} years`), op: `${v}×${h}=${v * h}`
            };
          }
        ])();
        return build(t.q, t.ans, t.w, {
          hint: L('🔍 ¡CUIDADO! Hay un dato que NO sirve para nada. Pregúntate: ¿qué me piden y qué necesito de verdad?',
                  '🔍 KONTUZ! Bada ezertarako balio EZ duen datu bat. Galdetu zeure buruari: zer eskatzen didate eta zer behar dut benetan?',
                  '🔍 WATCH OUT! One number is EXTRA info you don’t need. Ask: what is the question actually asking for?'),
          explain: L(`${t.op}. El dato de ${t.trap.es} era una TRAMPA: sobraba. Lee siempre qué te piden exactamente.`,
                     `${t.op}. ${t.trap.eu} TRANPA zen: soberan zegoen. Irakurri beti zer eskatzen dizuten zehazki.`,
                     `${t.op}. Mentioning ${t.trap.en} was a TRAP: extra info! Always check what the question asks.`)
        });
      },
      () => {
        const v = pick(['frac', 'orden', 'prop']);
        if (v === 'frac') {
          const d = pick([5, 7, 9]), n1 = rand(1, 3), n2 = rand(1, d - n1 - 1);
          return build(
            L(`🤖 El ordenador calculó:\n${n1}/${d} + ${n2}/${d} = ${n1 + n2}/${d * 2} ❌\n¿Cuál es el resultado CORRECTO?`,
              `🤖 Ordenagailuak kalkulatu du:\n${n1}/${d} + ${n2}/${d} = ${n1 + n2}/${d * 2} ❌\nZein da emaitza ZUZENA?`,
              `🤖 The computer calculated:\n${n1}/${d} + ${n2}/${d} = ${n1 + n2}/${d * 2} ❌\nWhat is the CORRECT result?`),
            `${n1 + n2}/${d}`, [`${n1 + n2}/${d * 2}`, `${n1 * n2 || n1 + n2 + 1}/${d}`], {
              type: 'sabotage',
              hint: L('🔍 El fallo: ha sumado también los denominadores. Si el denominador es el MISMO, no cambia.',
                      '🔍 Akatsa: izendatzaileak ere batu ditu. Izendatzailea BERA bada, ez da aldatzen.',
                      '🔍 The bug: it added the denominators too! When denominators are the SAME, keep the denominator.'),
              explain: L(`Con el mismo denominador solo se suman los numeradores: ${n1}/${d}+${n2}/${d}=${n1 + n2}/${d}.`,
                         `Izendatzaile bera dutenean, zenbakitzaileak bakarrik batzen dira: ${n1}/${d}+${n2}/${d}=${n1 + n2}/${d}.`,
                         `With like denominators, only add the numerators: ${n1}/${d}+${n2}/${d}=${n1 + n2}/${d}.`)
            }
          );
        }
        if (v === 'orden') {
          const a = rand(2, 9), b = rand(2, 6), c = rand(2, 6), bad = (a + b) * c, good = a + b * c;
          return build(
            L(`🤖 El ordenador calculó:\n${a} + ${b} × ${c} = ${bad} ❌\n¿Cuál es el resultado CORRECTO?`,
              `🤖 Ordenagailuak kalkulatu du:\n${a} + ${b} × ${c} = ${bad} ❌\nZein da emaitza ZUZENA?`,
              `🤖 The computer calculated:\n${a} + ${b} × ${c} = ${bad} ❌\nWhat is the CORRECT result?`),
            good, [bad, good + pick([-2, 2])], {
              type: 'sabotage',
              hint: L('🔍 El fallo: sumó antes de multiplicar. La multiplicación tiene prioridad.',
                      '🔍 Akatsa: biderkatu baino lehen batu du. Biderketak lehentasuna du.',
                      '🔍 The bug: it added before multiplying. Multiplication has priority!'),
              explain: L(`La multiplicación va primero: ${b}×${c}=${b * c}, luego ${a}+${b * c}=${good}.`,
                         `Biderketa lehenik: ${b}×${c}=${b * c}, gero ${a}+${b * c}=${good}.`,
                         `Multiply first: ${b}×${c}=${b * c}, then ${a}+${b * c}=${good}.`)
            }
          );
        }
        const u = rand(3, 7), a = pick([2, 3, 4]), c = a * 2, bad = a * u + u, good = c * u;
        return build(
          L(`🤖 El ordenador calculó:\n"Si ${a} robots limpian ${a * u} salas, ${c} robots limpian ${bad} salas" ❌\n¿Cuántas salas limpian ${c} robots en realidad?`,
            `🤖 Ordenagailuak kalkulatu du:\n"${a} robotek ${a * u} gela garbitzen badituzte, ${c} robotek ${bad} gela garbitzen dituzte" ❌\nZenbat gela garbitzen dituzte benetan ${c} robotek?`,
            `🤖 The computer calculated:\n"If ${a} robots clean ${a * u} rooms, ${c} robots clean ${bad} rooms" ❌\nHow many rooms do ${c} robots actually clean?`),
          good, [bad, good + u], {
            type: 'sabotage',
            hint: L(`🔍 El fallo: ${c} robots son EL DOBLE de ${a}, así que limpian el doble de salas.`,
                    `🔍 Akatsa: ${c} robot ${a}ren BIKOITZA dira, beraz gelen bikoitza garbitzen dute.`,
                    `🔍 The bug: ${c} robots is DOUBLE ${a}, so they clean double the rooms.`),
            explain: L(`Cada robot limpia ${u} salas (${a * u}÷${a}). ${c} robots → ${c}×${u}=${good}.`,
                       `Robot bakoitzak ${u} gela garbitzen ditu (${a * u}÷${a}). ${c} robot → ${c}×${u}=${good}.`,
                       `Each robot cleans ${u} rooms (${a * u}÷${a}). ${c} robots → ${c}×${u}=${good}.`)
          }
        );
      }
    ]
  };

  const S = {
    active: false,
    rank: 'cadete', modules: [], score: 0, streak: 0, best: 0, energy: 1, hull: 3,
    current: null, curModule: null, timer: null, closeTimer: null, autoSpeakTimer: null,
    timeLeft: 0, timeMax: 0,
    frozen: 0, doubleArmed: false, hintShown: false, blackBox: [], phase: 'start',
    lastGen: -1, lastFb: null, endState: null
  };

  function cleanup() {
    S.active = false;
    clearInterval(S.timer);
    clearTimeout(S.closeTimer);
    clearTimeout(S.autoSpeakTimer);
    TTS.stop();
    document.body.classList.remove('overcharge', 'alarm');
    $('overchargeBadge').classList.add('hidden');
    $('challenge').classList.add('hidden');
  }

  function openLobby(rankOrNull = null) {
    cleanup();
    S.active = true;
    AppNav.showView('controlRoomView');
    if (rankOrNull && RANKS[rankOrNull]) {
      startGame(rankOrNull);
    } else {
      S.phase = 'start';
      $('hud').classList.add('hidden');
      $('controlRoom').classList.add('hidden');
      $('endScreen').classList.add('hidden');
      $('startScreen').classList.remove('hidden');
      applyLang();
    }
  }

  function speakChallengeOnly() {
    if (!S.current) return;
    TTS.speak(tr(S.current.text), $('crTtsBtn'), $('chQuestion'));
  }

  function speakChallengeAndOptions() {
    if (!S.current) return;
    const steps = [{ text: tr(S.current.text), focusEl: $('chQuestion') }];
    document.querySelectorAll('#chOptions .opt').forEach(b => {
      if (!b.disabled && !b.classList.contains('ghost')) {
        steps.push({ text: b.textContent, focusEl: b });
      }
    });
    TTS.speakSequence(steps, $('crReadOptsBtn'));
  }

  function applyLang() {
    if (!$('stTitle')) return;
    $('stTitle').innerHTML = tr(CR_UI.title);
    $('stSub').innerHTML = tr(CR_UI.sub);
    $('stChoose').textContent = tr(CR_UI.choose);
    $('stPowers').innerHTML = tr(CR_UI.powersInfo);
    document.querySelectorAll('.rank-btn').forEach(b => {
      const r = RANKS[b.dataset.rank];
      const st = Progress.getStars('sala_control', r.lvlKey);
      const starsStr = '⭐'.repeat(st) + '☆'.repeat(3 - st);
      const spkName = tr(r.speechColor);
      b.setAttribute('aria-label', `${spkName}: ${tr(r.desc)}`);
      b.innerHTML = '';

      const topRow = document.createElement('span');
      topRow.style.cssText = 'display:flex;align-items:center;justify-content:flex-end;width:100%;';
      const spkBtn = document.createElement('span');
      spkBtn.className = 'card-speak-btn';
      spkBtn.setAttribute('role', 'button');
      spkBtn.textContent = '🔊';
      spkBtn.addEventListener('click', e => {
        e.stopPropagation();
        TTS.speak(`${spkName}. ${tr(r.desc)}`, spkBtn, b);
      });
      topRow.appendChild(spkBtn);

      const med = document.createElement('span');
      med.className = `color-medallion ${r.lvlKey}`;
      med.setAttribute('aria-hidden', 'true');

      const starsSpan = document.createElement('span');
      starsSpan.style.cssText = 'font-size:1.15rem;margin-top:0.35rem;';
      starsSpan.textContent = starsStr;

      b.append(topRow, med, starsSpan);
    });
    if ($('crPatoLobby') && typeof PatoVentura !== 'undefined') {
      const msg = L(
        '¡Cuac espacial! Soy Pato Ventura con mi casco de copiloto 🐥🛰️. Si algún sistema nos hace fallar, ¡lo guardaré en el Apartado de Errores para entrenarlo después!',
        'Kuak espaziala! Pato Ventura naiz kopilotu-kaskoarekin 🐥🛰️. Sistemaren batean huts egiten badugu, Akatsen Atalean gordeko dut gero entrenatzeko!',
        'Space quack! I’m Co-Pilot Pato Ventura in my helmet 🐥🛰️. If any system trips us up, I’ll save it in your Mistake Section to practice later!'
      );
      $('crPatoLobby').innerHTML = `
        <div class="pato-mini-avatar" id="crPatoSvgBtn">${PatoVentura.renderSVG('space')}</div>
        <div class="pato-mini-text">${tr(msg)}</div>
        <button type="button" class="card-speak-btn" id="crPatoSpeakBtn" title="🔊">🔊</button>
      `;
      const spk = () => {
        PatoVentura.quack();
        Rewards.unlockBadge('ventura_friend');
        TTS.speak(tr(msg), $('crPatoSpeakBtn'), $('crPatoLobby'));
      };
      $('crPatoSvgBtn').addEventListener('click', spk);
      $('crPatoSpeakBtn').addEventListener('click', spk);
    }
    $('crBackHubStart').textContent = tr(CR_UI.backHub);
    $('crBackHubEnd').textContent = tr(CR_UI.backHub);
    if ($('crReportBtn')) $('crReportBtn').textContent = tr(CR_UI.reportBtn);
    $('overchargeBadge').textContent = tr(CR_UI.overcharge);
    $('challengeBox').setAttribute('data-frozenlabel', tr(CR_UI.frozen));
    $('scannerBtn').innerHTML = tr(CR_UI.scanner);
    $('pw5050').innerHTML = tr(CR_UI.p5050);
    $('pwFreeze').innerHTML = tr(CR_UI.pFreeze);
    $('pwDouble').innerHTML = tr(CR_UI.pDouble);
    if (S.active && S.phase !== 'start') {
      renderMissionMsg();
      renderModules();
    }
    if (S.active && S.current && (S.phase === 'challenge' || S.phase === 'resolve')) {
      renderChallengeTexts();
    }
    $('replayBtn').textContent = tr(CR_UI.replay);
    $('rankBtn').textContent = tr(CR_UI.changeRank);
    $('eFixedLbl').textContent = tr(CR_UI.lblFixed);
    $('eStreakLbl').textContent = tr(CR_UI.lblStreak);
    $('eScoreLbl').textContent = tr(CR_UI.lblScore);
    $('bbTitle').textContent = tr(CR_UI.bbTitle);
    if (S.active && S.endState) renderEnd();
  }

  function renderMissionMsg() {
    const lk = RANKS[S.rank].lvlKey;
    $('missionMsg').innerHTML = fill(CR_UI.missionMsg, { r: `<span class="color-swatch-dot ${lk}" aria-hidden="true"></span>` });
  }

  function renderModules() {
    const g = $('modulesGrid');
    g.innerHTML = '';
    S.modules.forEach(m => {
      const b = document.createElement('button');
      b.className = 'module' + (m.fixed ? ' fixed' : '');
      b.innerHTML = `<span class="light"></span>
        <span class="micon">${m.icon}</span>
        <span class="mname">${tr(m.name)}</span>
        <span class="mstate">${tr(m.fixed ? CR_UI.operative : CR_UI.broken)}</span>
        <span class="reward">${tr(REWARDS[m.reward].tag)}</span>`;
      if (!m.fixed) b.addEventListener('click', () => openChallenge(m));
      g.appendChild(b);
    });
  }

  function renderHintBox() {
    const hBox = $('chHint');
    if (!S.hintShown) {
      hBox.classList.add('hidden');
      hBox.innerHTML = '';
      return;
    }
    const msg = tr(S.current.hint);
    hBox.innerHTML = '';
    const spk = document.createElement('button');
    spk.type = 'button';
    spk.className = 'box-tts-btn';
    spk.textContent = '🔊';
    spk.addEventListener('click', () => TTS.speak(msg, spk, hBox));
    const span = document.createElement('span');
    span.innerHTML = msg;
    hBox.append(spk, span);
    hBox.classList.remove('hidden');
  }

  function renderChallengeTexts() {
    $('chModule').textContent = `${S.curModule.icon} ${tr(CR_UI.repairing)}: ${tr(S.curModule.name)}`;
    $('chSabotage').textContent = tr(CR_UI.sabotage);
    $('chRewardTag').textContent = tr(REWARDS[S.curModule.reward].desc);
    $('chQuestion').textContent = tr(S.current.text);
    if ($('crTtsBtn')) {
      $('crTtsBtn').innerHTML = `<span class="spk-ico">🔊</span><span>${tr(CR_UI.ttsBtn)}</span>`;
    }
    if ($('crReadOptsBtn')) {
      $('crReadOptsBtn').innerHTML = `<span class="spk-ico">🔊</span><span>${tr(CR_UI.ttsOptsBtn)}</span>`;
    }
    $('chVisual').innerHTML = S.current.visual ? tr(S.current.visual) : '';
    document.querySelectorAll('#chOptions .opt-with-audio').forEach(wrap => {
      const b = wrap.querySelector('.opt');
      const spk = wrap.querySelector('.opt-speak-btn');
      const lbl = tr(S.current.options[+b.dataset.index]);
      b.textContent = lbl;
      if (spk) spk.title = `${tr(CR_UI.ttsOptAria)}: ${lbl}`;
    });
    renderHintBox();
    if (S.lastFb) renderFeedback();
  }

  function renderFeedback() {
    const fb = $('chFeedback'), f = S.lastFb;
    if (!f) return;
    fb.className = f.kind;
    fb.id = 'chFeedback';
    let html = '';
    if (f.kind === 'retry') {
      html = tr(L('🌱 Intento de entrenamiento: ¡esa opción no repara el sistema! Prueba otra.',
                  '🌱 Entrenamendu-saiakera: aukera horrek ez du sistema konpontzen! Saiatu beste batekin.',
                  '🌱 Practice try: that choice doesn’t repair the system! Try another one.'));
    } else if (f.kind === 'good') {
      html = fill(CR_UI.fbRepaired, { p: f.pts });
      if (f.mults.length) html += `<small>${f.mults.map(k => tr(CR_UI['mult' + k])).join(' · ')}</small>`;
      if (f.enteredOC) html += `<small>${tr(CR_UI.fbOCEnter)}</small>`;
    } else {
      html = fill(CR_UI.fbWrong, { a: tr(f.correct) });
      if (f.betLost != null) html += fill(CR_UI.fbBetLost, { n: f.betLost });
      html += `<small>💡 ${tr(f.explain)}</small>`;
    }
    fb.innerHTML = '';
    const spk = document.createElement('button');
    spk.type = 'button';
    spk.className = 'box-tts-btn';
    spk.textContent = '🔊';
    spk.addEventListener('click', () => TTS.speak(html, spk, fb));
    const span = document.createElement('span');
    span.innerHTML = html;
    fb.append(spk, span);
    fb.classList.remove('hidden');
  }

  function updateHUD() {
    if (!S.active) return;
    $('hScore').textContent = S.score;
    $('hStreak').textContent = S.streak;
    $('hEnergy').textContent = S.energy;
    $('hHull').textContent = '💙'.repeat(S.hull) + '🖤'.repeat(3 - S.hull);
    $('hFixed').textContent = `${S.modules.filter(m => m.fixed).length}/6`;
    document.body.classList.toggle('alarm', !AccessConfig.calmMode && S.hull === 1 && S.phase !== 'end');
    const oc = !AccessConfig.calmMode && S.streak >= 3;
    document.body.classList.toggle('overcharge', oc);
    $('overchargeBadge').classList.toggle('hidden', !oc);
  }

  function buildModules() {
    const rewards = shuffle(REWARD_POOL);
    S.modules = MODULE_DEFS.map((d, i) => ({ ...d, reward: rewards[i], fixed: false }));
    renderModules();
  }

  function makeChallenge() {
    const pool = GEN[S.rank];
    let idx, q, guard = 0;
    do { idx = rand(0, pool.length - 1); } while (idx === S.lastGen && pool.length > 1 && guard++ < 5);
    S.lastGen = idx;
    guard = 0;
    do { q = pool[idx](); } while (guard++ < 15 && new Set(q.options.map(o => o.es)).size < 3);
    q.kind = 'choice';
    q.skillTag = 'sala_control';
    q._genIdx = idx;
    return q;
  }

  function generateSimilarQuestion(lvlKey, genIdx, avoidTextEs = '') {
    const rankKey = lvlKey === 'alto' ? 'comandante' : lvlKey === 'medio' ? 'ingeniero' : 'cadete';
    const pool = GEN[rankKey] || GEN.cadete;
    const idx = (typeof genIdx === 'number' && pool[genIdx]) ? genIdx : rand(0, pool.length - 1);
    let best = null;
    for (let tries = 0; tries < 14; tries++) {
      const cand = pool[idx]();
      cand.kind = 'choice';
      cand.skillTag = 'sala_control';
      cand._genIdx = idx;
      best = cand;
      if (cand.text.es !== avoidTextEs && new Set(cand.options.map(o => o.es)).size >= 3) break;
    }
    return best;
  }

  function openChallenge(mod) {
    if (S.phase !== 'room') return;
    clearTimeout(S.autoSpeakTimer);
    TTS.stop();
    S.phase = 'challenge';
    S.curModule = mod;
    S.current = makeChallenge();
    S.doubleArmed = false; S.frozen = 0; S.hintShown = false; S.lastFb = null;
    sfx.open();
    if (S.current.type === 'sabotage') sfx.glitch();

    $('chSabotage').classList.toggle('hidden', S.current.type !== 'sabotage');
    $('chHint').classList.add('hidden');
    $('chFeedback').classList.add('hidden');
    $('challengeBox').classList.remove('frozen');

    const box = $('chOptions');
    box.innerHTML = '';
    S.current.options.forEach((lab, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'opt-with-audio';

      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt' + (S.current.type === 'estimate' ? ' range' : '');
      b.dataset.index = i;
      b.addEventListener('click', () => answer(b, i));

      const spk = document.createElement('button');
      spk.type = 'button';
      spk.className = 'opt-speak-btn';
      spk.textContent = '🔊';
      spk.addEventListener('click', e => {
        e.stopPropagation();
        TTS.speak(b.textContent, spk, b);
      });

      wrap.append(b, spk);
      box.appendChild(wrap);
    });
    renderChallengeTexts();

    $('scannerBtn').classList.toggle('hidden', !RANKS[S.rank].scanner);
    $('scannerBtn').disabled = false;
    $('pw5050').disabled = S.energy < 2;
    $('pwFreeze').disabled = S.energy < 2;
    $('pwDouble').disabled = false;
    $('pwDouble').classList.remove('armed');

    if (mod.reward === 'hint') showHint();

    S.timeMax = (S.current.time || RANKS[S.rank].time) + (mod.reward === 'time' ? 15 : 0);
    S.timeLeft = S.timeMax;
    drawTimer();
    clearInterval(S.timer);
    S.timer = setInterval(tick, 100);

    $('challenge').classList.remove('hidden');
    updateHUD();

    if (AccessConfig.autoRead) {
      S.autoSpeakTimer = setTimeout(() => {
        if (S.phase === 'challenge' && S.current) speakChallengeOnly();
      }, 220);
    }
  }

  function tick() {
    if (!S.active) { clearInterval(S.timer); return; }
    if (AccessConfig.calmMode) return;
    if (S.frozen > 0) {
      S.frozen -= 0.1;
      if (S.frozen <= 0) $('challengeBox').classList.remove('frozen');
      return;
    }
    S.timeLeft -= 0.1;
    if (S.timeLeft <= 5.05 && S.timeLeft > 0 && Math.abs(S.timeLeft % 1) < 0.1) sfx.tick();
    if (S.timeLeft <= 0) { S.timeLeft = 0; drawTimer(); timeout(); return; }
    drawTimer();
  }

  function drawTimer() { $('timerBar').style.width = (S.timeLeft / S.timeMax * 100) + '%'; }
  function showHint() {
    S.hintShown = true;
    renderHintBox();
  }

  function lockOptions() { document.querySelectorAll('#chOptions .opt').forEach(b => b.disabled = true); }
  function revealCorrect() {
    document.querySelectorAll('#chOptions .opt').forEach(b => {
      if (+b.dataset.index === S.current.answerIndex) b.classList.add('correct');
    });
  }

  function answer(btn, i) {
    if (S.phase !== 'challenge') return;
    TTS.stop();
    if (i !== S.current.answerIndex && AccessConfig.calmMode) {
      btn.classList.add('wrong');
      btn.disabled = true;
      sfx.softRetry();
      S.lastFb = { kind: 'retry' };
      renderFeedback();
      return;
    }
    clearInterval(S.timer);
    S.phase = 'resolve';
    lockOptions();
    if (i === S.current.answerIndex) onCorrect(btn);
    else onWrong(btn, S.current.options[i]);
  }

  function onCorrect(btn) {
    btn.classList.add('correct');
    Telemetry.recordAttempt({
      skillTag: 'sala_control',
      okFirstTry: true,
      okEventually: true,
      hintsUsed: S.hintShown ? 1 : 0,
      durationMs: Math.max(1000, Math.round((S.timeMax - S.timeLeft) * 1000))
    });
    S.streak++; S.best = Math.max(S.best, S.streak);
    if (S.streak >= 5) Rewards.unlockBadge('streak_5');
    const enteredOC = !AccessConfig.calmMode && S.streak === 3;
    let pts = 10 + 2 * Math.min(S.streak, 5);
    const mults = [];
    if (!AccessConfig.calmMode && S.streak >= 3) { pts *= 2; mults.push('OC'); }
    if (S.curModule.reward === 'x2') { pts *= 2; mults.push('Mod'); }
    if (S.doubleArmed) { pts *= 2; mults.push('Bet'); }
    S.score += pts;
    S.energy += 1 + (S.curModule.reward === 'energy' ? 2 : 0);
    S.curModule.fixed = true;
    if (enteredOC) sfx.overcharge(); else sfx.ok();
    sfx.repair();
    spawnConfetti();
    S.lastFb = { kind: 'good', pts, mults, enteredOC };
    renderFeedback();
    updateHUD();
    S.closeTimer = setTimeout(closeChallenge, enteredOC ? 2000 : 1500);
  }

  function onWrong(btn, givenLabel) {
    if (btn) btn.classList.add('wrong');
    revealCorrect();
    Telemetry.recordAttempt({
      skillTag: 'sala_control',
      okFirstTry: false,
      okEventually: false,
      hintsUsed: S.hintShown ? 1 : 0,
      durationMs: Math.max(1000, Math.round((S.timeMax - S.timeLeft) * 1000))
    });
    S.streak = 0; S.hull--;
    let betLost = null;
    if (S.doubleArmed) { betLost = Math.min(15, S.score); S.score -= betLost; }
    sfx.bad(); if (S.hull > 0) sfx.alarm();
    const correctLabel = S.current.options[S.current.answerIndex];
    S.blackBox.push({
      q: {
        es: S.current.text.es.replace(/\n/g, ' · '),
        eu: S.current.text.eu.replace(/\n/g, ' · '),
        en: (S.current.text.en || S.current.text.es).replace(/\n/g, ' · ')
      },
      given: givenLabel, correct: correctLabel, explain: S.current.explain
    });
    if (typeof MistakeBank !== 'undefined') {
      MistakeBank.recordMistake({
        modId: 'sala_control',
        level: RANKS[S.rank].lvlKey,
        question: S.current,
        givenLabel,
        correctLabel
      });
      if (typeof AppNav !== 'undefined' && typeof AppNav.refreshTopStars === 'function') {
        AppNav.refreshTopStars();
      }
    }
    S.lastFb = { kind: 'bad', correct: correctLabel, betLost, explain: S.current.explain };
    renderFeedback();
    updateHUD();
    S.closeTimer = setTimeout(closeChallenge, 3200);
  }

  function timeout() {
    if (S.phase !== 'challenge') return;
    clearInterval(S.timer);
    S.phase = 'resolve';
    lockOptions();
    onWrong(null, CR_UI.noAnswer);
  }

  function closeChallenge() {
    if (!S.active) return;
    TTS.stop();
    $('challenge').classList.add('hidden');
    S.lastFb = null;
    renderModules();
    updateHUD();
    if (S.hull <= 0) { endGame(false); return; }
    if (S.modules.every(m => m.fixed)) { endGame(true); return; }
    S.phase = 'room';
  }

  function startGame(rank) {
    S.active = true;
    S.rank = rank; S.score = 0; S.streak = 0; S.best = 0; S.energy = 1; S.hull = 3;
    S.blackBox = []; S.phase = 'room'; S.lastGen = -1; S.endState = null; S.lastFb = null;
    buildModules();
    renderMissionMsg();
    $('startScreen').classList.add('hidden');
    $('endScreen').classList.add('hidden');
    $('hud').classList.remove('hidden');
    $('controlRoom').classList.remove('hidden');
    document.body.classList.remove('overcharge', 'alarm');
    tone(392, 0.1, 'triangle', 0.14); tone(523, 0.12, 'triangle', 0.14, 0.1); tone(659, 0.15, 'triangle', 0.16, 0.2);
    updateHUD();
  }

  function endGame(victory) {
    S.phase = 'end';
    clearInterval(S.timer);
    TTS.stop();
    const fixed = S.modules.filter(m => m.fixed).length;
    let bonus = 0;
    if (victory) {
      bonus = S.hull * 25;
      S.score += bonus;
      Progress.setStars('sala_control', RANKS[S.rank].lvlKey, Math.max(1, S.hull));
      Rewards.unlockBadge('pitagoras_hero');
      AppNav.refreshTopStars();
    }
    S.endState = { victory, fixed, bonus, hull: S.hull };
    $('challenge').classList.add('hidden');
    $('controlRoom').classList.add('hidden');
    $('hud').classList.add('hidden');
    $('overchargeBadge').classList.add('hidden');
    document.body.classList.remove('overcharge', 'alarm');
    if (victory) {
      sfx.win();
      spawnConfetti();
      setTimeout(() => S.active && spawnConfetti(), 400);
    } else {
      sfx.lose();
    }
    renderEnd();
    $('endScreen').classList.remove('hidden');
  }

  function renderEnd() {
    const e = S.endState; if (!e) return;
    if (e.victory) {
      $('medal').textContent = e.hull === 3 ? '🏆' : '🥈';
      $('endTitle').textContent = tr(CR_UI.winTitle);
      $('endPhrase').innerHTML = fill(CR_UI.winPhrase, { b: e.bonus, h: e.hull, x: tr(e.hull === 3 ? CR_UI.winPerfect : CR_UI.winGood) });
    } else {
      $('medal').textContent = '🛠️';
      $('endTitle').textContent = tr(CR_UI.loseTitle);
      $('endPhrase').innerHTML = fill(CR_UI.losePhrase, { f: e.fixed });
    }
    $('eFixed').textContent = `${e.fixed}/6`;
    $('eStreak').textContent = S.best;
    $('eScore').textContent = S.score;
    const list = $('bbList'); list.innerHTML = '';
    if (S.blackBox.length === 0) {
      list.innerHTML = `<div class="bb-empty">${tr(CR_UI.bbEmpty)}</div>`;
    } else {
      S.blackBox.slice(0, 3).forEach(it => {
        const d = document.createElement('div'); d.className = 'bb-item';
        d.innerHTML = `<span class="bq">❌ ${tr(it.q)}</span><br>
          ${tr(CR_UI.bbYour)}: <span class="bx">${tr(it.given)}</span> → ${tr(CR_UI.bbCorrect)}: <span class="bc">${tr(it.correct)}</span>
          <span class="be">💡 ${tr(it.explain)}</span>`;
        list.appendChild(d);
      });
      if (S.blackBox.length > 3) {
        const d = document.createElement('div'); d.className = 'bb-item';
        d.innerHTML = `<i>${fill(CR_UI.bbMore, { n: S.blackBox.length - 3 })}</i>`;
        list.appendChild(d);
      }
    }
  }

  function initEvents() {
    document.querySelectorAll('.rank-btn').forEach(b =>
      b.addEventListener('click', () => startGame(b.dataset.rank))
    );
    $('replayBtn').addEventListener('click', () => startGame(S.rank));
    $('rankBtn').addEventListener('click', () => {
      $('endScreen').classList.add('hidden');
      $('startScreen').classList.remove('hidden');
      S.phase = 'start';
    });
    $('crBackHubStart').addEventListener('click', () => AppNav.goHome());
    $('crBackHubEnd').addEventListener('click', () => AppNav.goHome());
    if ($('crTtsBtn')) {
      $('crTtsBtn').addEventListener('click', () => speakChallengeOnly());
    }
    if ($('crReadOptsBtn')) {
      $('crReadOptsBtn').addEventListener('click', () => speakChallengeAndOptions());
    }
    if ($('crReportBtn')) {
      $('crReportBtn').addEventListener('click', () => AppNav.openReportModal());
    }

    $('scannerBtn').addEventListener('click', () => {
      if (S.phase !== 'challenge') return;
      sfx.click(); showHint(); $('scannerBtn').disabled = true;
    });
    $('pw5050').addEventListener('click', () => {
      if (S.phase !== 'challenge' || S.energy < 2) return;
      S.energy -= 2; sfx.fifty();
      const wrongs = [...document.querySelectorAll('#chOptions .opt')]
        .filter(b => +b.dataset.index !== S.current.answerIndex && !b.classList.contains('ghost'));
      if (wrongs.length) {
        const chosen = pick(wrongs);
        chosen.classList.add('ghost');
        if (chosen.parentElement && chosen.parentElement.classList.contains('opt-with-audio')) {
          chosen.parentElement.classList.add('ghost');
        }
      }
      $('pw5050').disabled = true; updateHUD();
    });
    $('pwFreeze').addEventListener('click', () => {
      if (S.phase !== 'challenge' || S.energy < 2) return;
      S.energy -= 2; S.frozen = 10; sfx.freeze();
      $('challengeBox').classList.add('frozen');
      $('pwFreeze').disabled = true; updateHUD();
    });
    $('pwDouble').addEventListener('click', () => {
      if (S.phase !== 'challenge') return;
      S.doubleArmed = !S.doubleArmed; sfx.bet();
      $('pwDouble').classList.toggle('armed', S.doubleArmed);
    });

    onLangChange(applyLang);
  }

  return { openLobby, cleanup, initEvents, applyLang, generateSimilarQuestion };
})();
