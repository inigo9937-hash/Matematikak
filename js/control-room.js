'use strict';
/* ==========================================================================
   MISIÓN ESPECIAL INTEGRADA: 🛰️ SALA DE CONTROL / KONTROL GELA (Pitágoras-6)
   Conserva íntegramente todo el juego espacial original como parte del proyecto.
   ========================================================================== */

const ControlRoom = (() => {
  const CR_UI = {
    title:        L('🛰️ SALA DE CONTROL', '🛰️ KONTROL GELA'),
    sub:          L('La estación espacial <b style="color:var(--amber)">Pitágoras-6</b> ha sufrido una tormenta de plasma y <b>6 sistemas están averiados</b>. Cada reparación es un reto matemático. Tienes <b>3 puntos de casco 🛡️</b>… ¡no los pierdas todos!',
                    '<b style="color:var(--amber)">Pitagoras-6</b> espazio-estazioak plasma-ekaitz bat jasan du eta <b>6 sistema matxuratuta daude</b>. Konponketa bakoitza matematika-erronka bat da. <b>3 kroska-puntu 🛡️</b> dituzu… ez galdu denak!'),
    choose:       L('Elige tu rango de misión (Nivel Bajo · Medio · Alto):', 'Aukeratu zure misio-maila (Baxua · Ertaina · Altua):'),
    powersInfo:   L('🔋 Gana energía al acertar y gástala en comodines: ✂️ 50/50 · 🧊 Congelar · 🎲 Doble o nada<br>⚡ 3 aciertos seguidos = <b>MODO SOBRECARGA</b> (puntos ×2)',
                    '🔋 Irabazi energia asmatzean eta erabili komodinetan: ✂️ 50/50 · 🧊 Izoztu · 🎲 Bikoitza ala ezer ez<br>⚡ 3 asmatze jarraian = <b>GAINKARGA MODUA</b> (puntuak ×2)'),
    overcharge:   L('⚡ SOBRECARGA — PUNTOS ×2 ⚡', '⚡ GAINKARGA — PUNTUAK ×2 ⚡'),
    missionMsg:   L('⚠️ Misión <b>{r}</b>: repara los 6 sistemas. Cada módulo da una recompensa distinta… ¡elige tu estrategia! 🧠',
                    '⚠️ <b>{r}</b> misioa: konpondu 6 sistemak. Modulu bakoitzak sari desberdina ematen du… aukeratu zure estrategia! 🧠'),
    broken:       L('⚠ AVERIADO', '⚠ MATXURATUTA'),
    operative:    L('✅ OPERATIVO', '✅ MARTXAN'),
    repairing:    L('REPARANDO', 'KONPONTZEN'),
    sabotage:     L('⚠ SABOTAJE DETECTADO ⚠', '⚠ SABOTAJEA DETEKTATUTA ⚠'),
    frozen:       L('🧊 SISTEMA CONGELADO', '🧊 SISTEMA IZOZTUTA'),
    scanner:      L('🔍 Escáner Visual <span class="cost">GRATIS</span>', '🔍 Eskaner Bisuala <span class="cost">DOAN</span>'),
    p5050:        L('✂️ 50/50 <span class="cost">2🔋</span>', '✂️ 50/50 <span class="cost">2🔋</span>'),
    pFreeze:      L('🧊 Congelar 10 s <span class="cost">2🔋</span>', '🧊 Izoztu 10 s <span class="cost">2🔋</span>'),
    pDouble:      L('🎲 Doble o nada <span class="cost">¡riesgo!</span>', '🎲 Bikoitza ala ezer ez <span class="cost">arriskua!</span>'),
    fbRepaired:   L('✅ ¡MÓDULO REPARADO! +{p} puntos', '✅ MODULUA KONPONDUTA! +{p} puntu'),
    fbOCEnter:    L('⚡ ¡ENTRAS EN MODO SOBRECARGA! Puntos ×2 mientras no falles', '⚡ GAINKARGA MODUAN SARTU ZARA! Puntuak ×2 huts egin arte'),
    multOC:       L('⚡×2 sobrecarga', '⚡×2 gainkarga'),
    multMod:      L('⭐×2 módulo', '⭐×2 modulua'),
    multBet:      L('🎲×2 apuesta', '🎲×2 apustua'),
    fbWrong:      L('❌ ¡Casco dañado! La respuesta era <b style="color:#86efac">{a}</b>.', '❌ Kroska kaltetuta! Erantzuna <b style="color:#86efac">{a}</b> zen.'),
    fbBetLost:    L(' 🎲 Apuesta perdida: −{n} puntos.', ' 🎲 Apustua galduta: −{n} puntu.'),
    noAnswer:     L('⏰ sin respuesta', '⏰ erantzunik gabe'),
    winTitle:     L('¡ESTACIÓN SALVADA!', 'ESTAZIOA SALBATUTA!'),
    loseTitle:    L('EVACUACIÓN DE EMERGENCIA', 'LARRIALDI-EBAKUAZIOA'),
    winPhrase:    L('Los 6 sistemas vuelven a funcionar. Bonus de casco intacto: <b style="color:var(--amber)">+{b} puntos</b> ({h} 💙 × 25). {x}',
                    '6 sistemak berriro martxan daude. Kroska osoaren bonusa: <b style="color:var(--amber)">+{b} puntu</b> ({h} 💙 × 25). {x}'),
    winPerfect:   L('¡Misión PERFECTA, sin un rasguño! 🌟', 'Misio PERFEKTUA, urradurarik gabe! 🌟'),
    winGood:      L('¡Gran trabajo, piloto! 🚀', 'Lan bikaina, pilotu! 🚀'),
    losePhrase:   L('El casco no aguantó, pero reparaste <b style="color:var(--amber)">{f} de 6</b> sistemas. Revisa la Caja Negra y vuelve a intentarlo: ¡la estación te necesita! 💪',
                    'Kroskak ez zuen eutsi, baina 6tik <b style="color:var(--amber)">{f}</b> sistema konpondu dituzu. Berrikusi Kutxa Beltza eta saiatu berriro: estazioak behar zaitu! 💪'),
    lblFixed:     L('🔧 Módulos reparados', '🔧 Konpondutako moduluak'),
    lblStreak:    L('🔥 Mejor racha', '🔥 Bolada onena'),
    lblScore:     L('⭐ Puntuación', '⭐ Puntuazioa'),
    bbTitle:      L('📦 CAJA NEGRA — Diario de errores', '📦 KUTXA BELTZA — Akatsen egunkaria'),
    bbEmpty:      L('🎉 ¡CERO ERRORES! La caja negra está vacía. Precisión del 100%.', '🎉 AKATSIK EZ! Kutxa beltza hutsik dago. %100eko zehaztasuna.'),
    bbYour:       L('Tu respuesta', 'Zure erantzuna'),
    bbCorrect:    L('Correcta', 'Zuzena'),
    bbMore:       L('…y {n} fallo(s) más. ¡A por ellos en la próxima misión!', '…eta beste {n} akats. Ekin hurrengo misioan!'),
    replay:       L('🔁 Volver a jugar', '🔁 Berriro jolastu'),
    changeRank:   L('🎚️ Cambiar de rango', '🎚️ Maila aldatu'),
    backHub:      L('🏠 Volver al Menú Principal', '🏠 Itzuli Menu Nagusira')
  };

  const RANKS = {
    cadete: {
      lvlKey: 'bajo',
      label: L('CADETE · NIVEL BAJO 🎓', 'KADETEA · MAILA BAXUA 🎓'),
      time: 45, scanner: true, emoji: '🎓',
      name: L('CADETE', 'KADETEA'),
      sub: L('NIVEL BAJO · CALIBRACIÓN', 'MAILA BAXUA · KALIBRAZIOA'),
      desc: L('Operaciones combinadas, fracciones con barra visual y cálculo mental. Incluye <b>Escáner Visual</b> ilimitado 🔍',
              'Eragiketa konbinatuak, zatikiak barra bisualarekin eta buruzko kalkulua. <b>Eskaner Bisuala</b> mugagabea 🔍')
    },
    ingeniero: {
      lvlKey: 'medio',
      label: L('INGENIERO · NIVEL MEDIO 🛠️', 'INGENIARIA · MAILA ERTAINA 🛠️'),
      time: 35, scanner: false, emoji: '🛠️',
      name: L('INGENIERO', 'INGENIARIA'),
      sub: L('NIVEL MEDIO · OPTIMIZACIÓN', 'MAILA ERTAINA · OPTIMIZAZIOA'),
      desc: L('Porcentajes aplicados, decimales, fracción‑decimal‑%, áreas… y <b>retos de estimación</b> contrarreloj 📏',
              'Ehuneko aplikatuak, hamartarrak, zatiki‑hamartar‑%, azalerak… eta <b>estimazio-erronkak</b> erlojuaren kontra 📏')
    },
    comandante: {
      lvlKey: 'alto',
      label: L('COMANDANTE · NIVEL ALTO 🚨', 'KOMANDANTEA · MAILA ALTUA 🚨'),
      time: 35, scanner: false, emoji: '🚨',
      name: L('COMANDANTE', 'KOMANDANTEA'),
      sub: L('NIVEL ALTO · CRISIS', 'MAILA ALTUA · KRISIA'),
      desc: L('Ecuaciones con balanza, proporcionalidad, volúmenes, datos trampa y <b>Modo Sabotaje</b> 🤖',
              'Balantza-ekuazioak, proportzionaltasuna, bolumenak, datu-tranpak eta <b>Sabotaje Modua</b> 🤖')
    }
  };

  const MODULE_DEFS = [
    { id: 'reactor', name: L('REACTOR', 'ERREAKTOREA'), icon: '⚛️' },
    { id: 'escudos', name: L('ESCUDOS', 'EZKUTUAK'),    icon: '🛡️' },
    { id: 'oxigeno', name: L('OXÍGENO', 'OXIGENOA'),    icon: '💨' },
    { id: 'radar',   name: L('RADAR', 'RADARRA'),       icon: '📡' },
    { id: 'motores', name: L('MOTORES', 'MOTORRAK'),    icon: '🔥' },
    { id: 'antena',  name: L('ANTENA', 'ANTENA'),       icon: '📶' }
  ];

  const REWARDS = {
    x2:     { tag: L('⭐ Puntos ×2', '⭐ Puntuak ×2'),     desc: L('⭐ Este módulo vale PUNTOS ×2', '⭐ Modulu honek PUNTUAK ×2 balio ditu') },
    energy: { tag: L('🔋 +2 energía', '🔋 +2 energia'),    desc: L('🔋 Al repararlo ganas +2 de energía', '🔋 Konpontzean +2 energia irabazten duzu') },
    time:   { tag: L('⏱️ +15 s', '⏱️ +15 s'),             desc: L('⏱️ Este reto tiene 15 segundos EXTRA', '⏱️ Erronka honek 15 segundo GEHIAGO ditu') },
    hint:   { tag: L('🔓 Pista gratis', '🔓 Doako pista'), desc: L('🔓 Pista desbloqueada automáticamente', '🔓 Pista automatikoki desblokeatuta') }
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
  function panelSVG(a, b) { return L(rectSVG(a, b, 'PANEL SOLAR'), rectSVG(a, b, 'EGUZKI-PANELA')); }
  function balanceHTML(left, right) {
    return `<div class="balance"><div class="pan">${left}</div><span class="scale">⚖️</span><div class="pan">${right}</div></div>`;
  }

  const GEN = {
    cadete: [
      () => {
        const a = rand(2, 12), b = rand(2, 6), c = rand(2, 6), r = a + b * c;
        return build(`${a} + ${b} × ${c} = ?`, r, [(a + b) * c, r + pick([-2, 2])], {
          hint: L(`🔍 Primero la MULTIPLICACIÓN: ${b} × ${c} = ${b * c}. Después suma: ${a} + ${b * c}.`,
                  `🔍 Lehenik BIDERKETA: ${b} × ${c} = ${b * c}. Gero batu: ${a} + ${b * c}.`),
          explain: L(`Primero se multiplica (${b}×${c}=${b * c}) y luego se suma: ${a}+${b * c}=${r}. ¡La multiplicación siempre va antes que la suma!`,
                     `Lehenik biderkatu (${b}×${c}=${b * c}) eta gero batu: ${a}+${b * c}=${r}. Biderketa beti batuketa baino lehen!`)
        });
      },
      () => {
        const a = rand(3, 8), b = rand(2, 6), c = rand(2, 9), r = a * b - c;
        return build(`${a} × ${b} − ${c} = ?`, r, near(r, 4, 0), {
          hint: L(`🔍 Primero la MULTIPLICACIÓN: ${a} × ${b} = ${a * b}. Después resta ${c}.`,
                  `🔍 Lehenik BIDERKETA: ${a} × ${b} = ${a * b}. Gero kendu ${c}.`),
          explain: L(`Primero ${a}×${b}=${a * b} y después la resta: ${a * b}−${c}=${r}.`,
                     `Lehenik ${a}×${b}=${a * b} eta gero kenketa: ${a * b}−${c}=${r}.`)
        });
      },
      () => {
        const a = rand(2, 8), b = rand(2, 8), c = rand(2, 5), r = (a + b) * c;
        return build(`(${a} + ${b}) × ${c} = ?`, r, [a + b * c, r + c], {
          hint: L(`🔍 El PARÉNTESIS va primero: ${a} + ${b} = ${a + b}. Luego multiplica por ${c}.`,
                  `🔍 PARENTESIA lehenik: ${a} + ${b} = ${a + b}. Gero biderkatu ${c}z.`),
          explain: L(`El paréntesis manda: (${a}+${b})=${a + b}, y ${a + b}×${c}=${r}.`,
                     `Parentesiak agintzen du: (${a}+${b})=${a + b}, eta ${a + b}×${c}=${r}.`)
        });
      },
      () => {
        const d = rand(3, 6), n = rand(1, d - 1);
        const w1 = `${d - n}/${d}`, w2 = n + 1 <= d ? `${n}/${d + 1}` : `${n - 1}/${d}`;
        return build(
          L(`La batería está dividida en ${d} partes. ¿Qué fracción está CARGADA?`,
            `Bateria ${d} zatitan banatuta dago. Zein zatiki dago KARGATUTA?`),
          `${n}/${d}`, [w1, w2], {
            visual: LL(fracBarHTML(n, d)),
            hint: L(`🔍 Cuenta las partes verdes (${n}) y el total de partes (${d}). Fracción = verdes/total.`,
                    `🔍 Zenbatu zati berdeak (${n}) eta zati guztiak (${d}). Zatikia = berdeak/guztira.`),
            explain: L(`Hay ${n} partes cargadas de ${d} en total → ${n}/${d}.`,
                       `${d} zatitik ${n} daude kargatuta → ${n}/${d}.`)
          }
        );
      },
      () => {
        const d = pick([2, 3, 4, 5]), u = rand(2, 8), T = d * u;
        return build(
          L(`El tanque lleva ${T} litros. ¿Cuánto es 1/${d} del tanque?`,
            `Tangak ${T} litro ditu. Zenbat da tangaren 1/${d}?`),
          u, near(u, 3, 1), {
            visual: LL(fracBarHTML(1, d)),
            hint: L(`🔍 1/${d} significa dividir en ${d} partes iguales: ${T} ÷ ${d}.`,
                    `🔍 1/${d} esan nahi du ${d} zati berdinetan banatzea: ${T} ÷ ${d}.`),
            explain: L(`1/${d} de ${T} = ${T} ÷ ${d} = ${u}.`, `${T}-ren 1/${d} = ${T} ÷ ${d} = ${u}.`)
          }
        );
      },
      () => {
        const v = pick(['doble', 'mitad', 'suma']);
        if (v === 'doble') {
          const n = rand(16, 48);
          return build(L(`⚡ Rápido: el DOBLE de ${n}`, `⚡ Azkar: ${n}ren BIKOITZA`), n * 2, near(n * 2, 4, 1), {
            hint: L('🔍 Doble = multiplicar por 2. Truco: dobla las decenas y luego las unidades.',
                    '🔍 Bikoitza = bider 2. Trukua: bikoiztu hamarrekoak eta gero unitateak.'),
            explain: L(`El doble de ${n} es ${n}×2=${n * 2}.`, `${n}ren bikoitza ${n}×2=${n * 2} da.`)
          });
        }
        if (v === 'mitad') {
          const n = rand(12, 49) * 2;
          return build(L(`⚡ Rápido: la MITAD de ${n}`, `⚡ Azkar: ${n}ren ERDIA`), n / 2, near(n / 2, 4, 1), {
            hint: L('🔍 Mitad = dividir entre 2. Parte el número: mitad de las decenas + mitad del resto.',
                    '🔍 Erdia = zati 2. Banatu zenbakia: hamarrekoen erdia + gainerakoaren erdia.'),
            explain: L(`La mitad de ${n} es ${n}÷2=${n / 2}.`, `${n}ren erdia ${n}÷2=${n / 2} da.`)
          });
        }
        const a = rand(25, 70), b = rand(15, 29), r = a + b;
        return build(L(`⚡ Rápido: ${a} + ${b}`, `⚡ Azkar: ${a} + ${b}`), r, near(r, 5, 1), {
          hint: L(`🔍 Suma primero las decenas (${Math.floor(a / 10) * 10}+${Math.floor(b / 10) * 10}) y luego las unidades.`,
                  `🔍 Batu lehenik hamarrekoak (${Math.floor(a / 10) * 10}+${Math.floor(b / 10) * 10}) eta gero unitateak.`),
          explain: L(`${a}+${b}=${r}. Truco: decenas primero, unidades después.`,
                     `${a}+${b}=${r}. Trukua: hamarrekoak lehenik, unitateak gero.`)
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
              `🛡️ Ezkutua ${T} unitateko %${p}ean dago. Zenbat unitate DITU orain?`),
            have, [miss, have + T / 10], {
              hint: L(`🔍 ${p}% = ${p}/100. Calcula ${T} × ${p} ÷ 100.`, `🔍 %${p} = ${p}/100. Kalkulatu ${T} × ${p} ÷ 100.`),
              explain: L(`${p}% de ${T} = ${T}×${p}÷100 = ${have}.`, `${T}-ren %${p} = ${T}×${p}÷100 = ${have}.`)
            }
          );
        return build(
          L(`🛡️ El escudo está al ${p}% de ${T} unidades. ¿Cuántas unidades le FALTAN?`,
            `🛡️ Ezkutua ${T} unitateko %${p}ean dago. Zenbat unitate FALTA zaizkio?`),
          miss, [have, miss + T / 10], {
            hint: L(`🔍 Primero calcula el ${p}% de ${T} (lo que tiene). Luego réstalo del total.`,
                    `🔍 Lehenik kalkulatu ${T}-ren %${p} (duena). Gero kendu guztizkotik.`),
            explain: L(`Tiene ${p}% de ${T} = ${have}. Faltan ${T}−${have} = ${miss}. ¡Ojo: preguntaba lo que FALTA!`,
                       `%${p} du: ${have}. Falta: ${T}−${have} = ${miss}. Kontuz: FALTA dena galdetzen zuen!`)
          }
        );
      },
      () => {
        const a = rand(10, 60) / 10, b = rand(10, 60) / 10, r = Math.round((a + b) * 10) / 10;
        return build(
          L(`🌡️ Temperatura del reactor: ${fmt(a)}° + ${fmt(b)}° = ?`,
            `🌡️ Erreaktorearen tenperatura: ${fmt(a)}° + ${fmt(b)}° = ?`),
          fmt(r) + '°', [fmt(r + 1) + '°', fmt(r - 0.5) + '°'], {
            hint: L('🔍 Alinea las comas: suma los enteros por un lado y los decimales por otro.',
                    '🔍 Lerrokatu komak: batu zati osoak alde batetik eta hamartarrak bestetik.'),
            explain: L(`${fmt(a)}+${fmt(b)}=${fmt(r)}. Recuerda alinear la coma decimal.`,
                       `${fmt(a)}+${fmt(b)}=${fmt(r)}. Gogoratu koma hamartarra lerrokatzea.`)
          }
        );
      },
      () => {
        const trio = pick([['1/2', '0,5', '50%'], ['1/4', '0,25', '25%'], ['3/4', '0,75', '75%'], ['1/5', '0,2', '20%'], ['1/10', '0,1', '10%']]);
        const others = { '1/2': ['0,2', '25%'], '1/4': ['0,4', '75%'], '3/4': ['0,34', '34%'], '1/5': ['0,5', '15%'], '1/10': ['0,01', '1%'] };
        const from = rand(0, 2); let to = rand(0, 2); if (to === from) to = (to + 1) % 3;
        const kindEs = ['fracción', 'decimal', 'porcentaje'][to], kindEu = ['zatiki', 'hamartar', 'ehuneko'][to];
        return build(
          L(`🔄 ¿Qué ${kindEs} equivale a ${trio[from]}?`, `🔄 Zein ${kindEu} da ${trio[from]}-ren baliokidea?`),
          trio[to], others[trio[0]], {
            hint: L('🔍 Pasa primero a decimal: divide numerador entre denominador. Decimal × 100 = porcentaje.',
                    '🔍 Pasa lehenik hamartarrera: zatitu zenbakitzailea izendatzailearekin. Hamartarra × 100 = ehunekoa.'),
            explain: L(`${trio[0]} = ${trio[1]} = ${trio[2]}. Son tres formas de escribir lo mismo.`,
                       `${trio[0]} = ${trio[1]} = ${trio[2]}. Gauza bera idazteko hiru modu dira.`)
          }
        );
      },
      () => {
        const a = rand(5, 12), b = rand(3, 9);
        if (Math.random() < 0.5)
          return build(
            L('☀️ ¿Cuál es el ÁREA del panel solar?', '☀️ Zein da eguzki-panelaren AZALERA?'),
            (a * b) + ' m²', [(2 * (a + b)) + ' m²', (a * b + a) + ' m²'], {
              visual: panelSVG(a, b),
              hint: L(`🔍 Área del rectángulo = base × altura = ${a} × ${b}.`, `🔍 Laukizuzenaren azalera = oinarria × altuera = ${a} × ${b}.`),
              explain: L(`Área = ${a}×${b} = ${a * b} m². (El perímetro sería ${2 * (a + b)} m: ¡no los confundas!)`,
                         `Azalera = ${a}×${b} = ${a * b} m². (Perimetroa ${2 * (a + b)} m izango litzateke: ez nahastu!)`)
            }
          );
        return build(
          L('🔲 ¿Cuál es el PERÍMETRO del panel? (el borde completo)', '🔲 Zein da panelaren PERIMETROA? (ertz osoa)'),
          (2 * (a + b)) + ' m', [(a * b) + ' m', (a + b) + ' m'], {
            visual: panelSVG(a, b),
            hint: L(`🔍 Perímetro = suma de TODOS los lados: ${a}+${b}+${a}+${b}.`, `🔍 Perimetroa = alde GUZTIEN batura: ${a}+${b}+${a}+${b}.`),
            explain: L(`Perímetro = 2×(${a}+${b}) = ${2 * (a + b)} m. (${a * b} sería el área.)`,
                       `Perimetroa = 2×(${a}+${b}) = ${2 * (a + b)} m. (${a * b} azalera izango litzateke.)`)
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
          text: L(`📏 ESTIMA sin calcular exacto: ${a} × ${b} está…`, `📏 ESTIMATU zehatz kalkulatu gabe: ${a} × ${b}…`),
          options: ranges.map(r => L(`entre ${r.from} y ${r.to}`, `${r.from} eta ${r.to} artean`)),
          answerIndex: ci >= 0 ? ci : off,
          visual: '',
          type: 'estimate',
          time: 14,
          hint: L(`🔍 Redondea: ${a}≈${ra} y ${b}≈${rb} → unos ${ra * rb}.`, `🔍 Biribildu: ${a}≈${ra} eta ${b}≈${rb} → ${ra * rb} inguru.`),
          explain: L(`${a}×${b}=${p}. Redondeando (${ra}×${rb}=${ra * rb}) se ve el rango sin calcular exacto.`,
                     `${a}×${b}=${p}. Biribilduz (${ra}×${rb}=${ra * rb}) tartea ikusten da zehatz kalkulatu gabe.`)
        };
      }
    ],
    comandante: [
      () => {
        const v = pick(['suma', 'mult', 'resta']);
        const qt = L('⚖️ Equilibra el reactor: ¿cuánto vale X?', '⚖️ Orekatu erreaktorea: zenbat balio du X-k?');
        if (v === 'suma') {
          const x = rand(4, 25), a = rand(5, 30);
          return build(qt, x, near(x, 4, 1), {
            visual: LL(balanceHTML(`X + ${a}`, `${x + a}`)),
            hint: L(`🔍 Lo que suma a un lado, réstalo al otro: X = ${x + a} − ${a}.`, `🔍 Alde batean batzen dena, kendu bestean: X = ${x + a} − ${a}.`),
            explain: L(`X + ${a} = ${x + a} → X = ${x + a} − ${a} = ${x}. Operación inversa: la suma se deshace restando.`,
                       `X + ${a} = ${x + a} → X = ${x + a} − ${a} = ${x}. Alderantzizko eragiketa: batuketa kenketarekin desegiten da.`)
          });
        }
        if (v === 'mult') {
          const x = rand(3, 12), a = pick([3, 4, 5, 6, 7, 8]);
          return build(qt, x, near(x, 3, 1), {
            visual: LL(balanceHTML(`${a} × X`, `${a * x}`)),
            hint: L(`🔍 Si ${a} veces X da ${a * x}, divide: X = ${a * x} ÷ ${a}.`, `🔍 ${a} bider X = ${a * x} bada, zatitu: X = ${a * x} ÷ ${a}.`),
            explain: L(`${a}×X=${a * x} → X=${a * x}÷${a}=${x}. La multiplicación se deshace dividiendo.`,
                       `${a}×X=${a * x} → X=${a * x}÷${a}=${x}. Biderketa zatiketarekin desegiten da.`)
          });
        }
        const x = rand(10, 40), a = rand(3, 9);
        return build(qt, x, near(x, 4, 1), {
          visual: LL(balanceHTML(`X − ${a}`, `${x - a}`)),
          hint: L(`🔍 Si al quitarle ${a} queda ${x - a}, devuélveselo: X = ${x - a} + ${a}.`, `🔍 ${a} kenduta ${x - a} geratzen bada, itzuli: X = ${x - a} + ${a}.`),
          explain: L(`X−${a}=${x - a} → X=${x - a}+${a}=${x}. La resta se deshace sumando.`,
                     `X−${a}=${x - a} → X=${x - a}+${a}=${x}. Kenketa batuketarekin desegiten da.`)
        });
      },
      () => {
        const a = pick([2, 3, 4, 5]), u = rand(3, 9), c = rand(a + 1, 9 + a), b = a * u, r = c * u;
        return build(
          L(`📡 ${a} antenas captan ${b} señales. ¿Cuántas señales captan ${c} antenas?`,
            `📡 ${a} antenak ${b} seinale jasotzen dituzte. Zenbat seinale jasotzen dituzte ${c} antenak?`),
          r, [r + u, (c - 1) * u], {
            hint: L(`🔍 Primero averigua cuánto capta 1 antena: ${b} ÷ ${a} = ${u}. Luego multiplica por ${c}.`,
                    `🔍 Lehenik jakin antena 1ek zenbat jasotzen duen: ${b} ÷ ${a} = ${u}. Gero biderkatu ${c}z.`),
            explain: L(`1 antena capta ${b}÷${a}=${u} señales → ${c} antenas captan ${c}×${u}=${r}. ¡Regla de la unidad!`,
                       `Antena 1ek ${b}÷${a}=${u} seinale → ${c} antenak ${c}×${u}=${r}. Unitatearen erregela!`)
          }
        );
      },
      () => {
        const a = rand(3, 8), b = rand(2, 6), c = rand(2, 6), v = a * b * c;
        return build(
          L(`📦 Depósito de combustible de ${a} m × ${b} m × ${c} m. ¿Cuál es su VOLUMEN?`,
            `📦 Erregai-tanga: ${a} m × ${b} m × ${c} m. Zein da bere BOLUMENA?`),
          v + ' m³', [(v + a * b) + ' m³', (a + b + c) + ' m³'], {
            hint: L(`🔍 Volumen del prisma = largo × ancho × alto = ${a} × ${b} × ${c}.`,
                    `🔍 Prismaren bolumena = luzera × zabalera × altuera = ${a} × ${b} × ${c}.`),
            explain: L(`V = ${a}×${b}×${c} = ${v} m³. ¡Las tres dimensiones se multiplican!`,
                       `V = ${a}×${b}×${c} = ${v} m³. Hiru dimentsioak biderkatzen dira!`)
          }
        );
      },
      () => {
        const t = pick([
          () => {
            const c = rand(4, 9), u = pick([25, 50, 20, 30]), d = rand(5, 20);
            return {
              q: L(`🔩 Hay ${c} cajas con ${u} tornillos cada una. El viaje dura ${d} días. ¿Cuántos tornillos hay en TOTAL?`,
                   `🔩 ${c} kutxa daude, bakoitzak ${u} torloju ditu. Bidaiak ${d} egun irauten du. Zenbat torloju daude GUZTIRA?`),
              ans: c * u, w: [c * u + d, c * u - u],
              trap: L(`los ${d} días`, `${d} egunen datua`), op: `${c}×${u}=${c * u}`
            };
          },
          () => {
            const p = rand(3, 8), r = pick([12, 15, 20]), e = rand(30, 90);
            return {
              q: L(`🧑‍🚀 ${p} astronautas comen ${r} raciones cada uno. La nave pesa ${e} toneladas. ¿Cuántas raciones se necesitan?`,
                   `🧑‍🚀 ${p} astronautek ${r} errazio jaten dituzte bakoitzak. Ontziak ${e} tona pisatzen ditu. Zenbat errazio behar dira?`),
              ans: p * r, w: [p * r + (e % 10) + 1, p * r - r],
              trap: L(`las ${e} toneladas`, `${e} tonen datua`), op: `${p}×${r}=${p * r}`
            };
          },
          () => {
            const v = pick([120, 150, 200]), h = rand(3, 6), a = rand(8, 20);
            return {
              q: L(`🚀 La sonda recorre ${v} km cada hora durante ${h} horas. Tiene ${a} años. ¿Cuántos km recorre?`,
                   `🚀 Zundak orduko ${v} km egiten ditu ${h} orduz. ${a} urte ditu. Zenbat km egiten ditu?`),
              ans: v * h, w: [v * h + a, v * (h + 1)],
              trap: L(`los ${a} años`, `${a} urteen datua`), op: `${v}×${h}=${v * h}`
            };
          }
        ])();
        return build(t.q, t.ans, t.w, {
          hint: L('🔍 ¡CUIDADO! Hay un dato que NO sirve para nada. Pregúntate: ¿qué me piden y qué necesito de verdad?',
                  '🔍 KONTUZ! Bada ezertarako balio EZ duen datu bat. Galdetu zeure buruari: zer eskatzen didate eta zer behar dut benetan?'),
          explain: L(`${t.op}. El dato de ${t.trap.es} era una TRAMPA: sobraba. Lee siempre qué te piden exactamente.`,
                     `${t.op}. ${t.trap.eu} TRANPA zen: soberan zegoen. Irakurri beti zer eskatzen dizuten zehazki.`)
        });
      },
      () => {
        const v = pick(['frac', 'orden', 'prop']);
        if (v === 'frac') {
          const d = pick([5, 7, 9]), n1 = rand(1, 3), n2 = rand(1, d - n1 - 1);
          return build(
            L(`🤖 El ordenador calculó:\n${n1}/${d} + ${n2}/${d} = ${n1 + n2}/${d * 2} ❌\n¿Cuál es el resultado CORRECTO?`,
              `🤖 Ordenagailuak kalkulatu du:\n${n1}/${d} + ${n2}/${d} = ${n1 + n2}/${d * 2} ❌\nZein da emaitza ZUZENA?`),
            `${n1 + n2}/${d}`, [`${n1 + n2}/${d * 2}`, `${n1 * n2 || n1 + n2 + 1}/${d}`], {
              type: 'sabotage',
              hint: L('🔍 El fallo: ha sumado también los denominadores. Si el denominador es el MISMO, no cambia.',
                      '🔍 Akatsa: izendatzaileak ere batu ditu. Izendatzailea BERA bada, ez da aldatzen.'),
              explain: L(`Con el mismo denominador solo se suman los numeradores: ${n1}/${d}+${n2}/${d}=${n1 + n2}/${d}. El ordenador sumó los denominadores: error típico.`,
                         `Izendatzaile bera dutenean, zenbakitzaileak bakarrik batzen dira: ${n1}/${d}+${n2}/${d}=${n1 + n2}/${d}. Ordenagailuak izendatzaileak batu zituen: akats tipikoa.`)
            }
          );
        }
        if (v === 'orden') {
          const a = rand(2, 9), b = rand(2, 6), c = rand(2, 6), bad = (a + b) * c, good = a + b * c;
          return build(
            L(`🤖 El ordenador calculó:\n${a} + ${b} × ${c} = ${bad} ❌\n¿Cuál es el resultado CORRECTO?`,
              `🤖 Ordenagailuak kalkulatu du:\n${a} + ${b} × ${c} = ${bad} ❌\nZein da emaitza ZUZENA?`),
            good, [bad, good + pick([-2, 2])], {
              type: 'sabotage',
              hint: L('🔍 El fallo: sumó antes de multiplicar. La multiplicación tiene prioridad.',
                      '🔍 Akatsa: biderkatu baino lehen batu du. Biderketak lehentasuna du.'),
              explain: L(`La multiplicación va primero: ${b}×${c}=${b * c}, luego ${a}+${b * c}=${good}. El ordenador sumó primero (${a}+${b})×${c}=${bad}: error de orden.`,
                         `Biderketa lehenik: ${b}×${c}=${b * c}, gero ${a}+${b * c}=${good}. Ordenagailuak lehenik batu zuen (${a}+${b})×${c}=${bad}: ordena-akatsa.`)
            }
          );
        }
        const u = rand(3, 7), a = pick([2, 3, 4]), c = a * 2, bad = a * u + u, good = c * u;
        return build(
          L(`🤖 El ordenador calculó:\n"Si ${a} robots limpian ${a * u} salas, ${c} robots limpian ${bad} salas" ❌\n¿Cuántas salas limpian ${c} robots en realidad?`,
            `🤖 Ordenagailuak kalkulatu du:\n"${a} robotek ${a * u} gela garbitzen badituzte, ${c} robotek ${bad} gela garbitzen dituzte" ❌\nZenbat gela garbitzen dituzte benetan ${c} robotek?`),
          good, [bad, good + u], {
            type: 'sabotage',
            hint: L(`🔍 El fallo: ${c} robots son EL DOBLE de ${a}, así que limpian el doble de salas.`,
                    `🔍 Akatsa: ${c} robot ${a}ren BIKOITZA dira, beraz gelen bikoitza garbitzen dute.`),
            explain: L(`Cada robot limpia ${u} salas (${a * u}÷${a}). ${c} robots → ${c}×${u}=${good}. El ordenador sumó en vez de usar la proporción.`,
                       `Robot bakoitzak ${u} gela garbitzen ditu (${a * u}÷${a}). ${c} robot → ${c}×${u}=${good}. Ordenagailuak batu egin zuen proportzioa erabili beharrean.`)
          }
        );
      }
    ]
  };

  const S = {
    active: false,
    rank: 'cadete', modules: [], score: 0, streak: 0, best: 0, energy: 1, hull: 3,
    current: null, curModule: null, timer: null, closeTimer: null, timeLeft: 0, timeMax: 0,
    frozen: 0, doubleArmed: false, hintShown: false, blackBox: [], phase: 'start',
    lastGen: -1, lastFb: null, endState: null
  };

  function cleanup() {
    S.active = false;
    clearInterval(S.timer);
    clearTimeout(S.closeTimer);
    document.body.classList.remove('overcharge', 'alarm');
    $('overchargeBadge').classList.add('hidden');
    $('challenge').classList.add('hidden');
  }

  function openLobby(rankOrNull = null) {
    cleanup();
    S.active = true;
    AppNav.showView('crWrapper');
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

  function applyLang() {
    if (!$('stTitle')) return;
    $('stTitle').innerHTML = tr(CR_UI.title);
    $('stSub').innerHTML = tr(CR_UI.sub);
    $('stChoose').textContent = tr(CR_UI.choose);
    $('stPowers').innerHTML = tr(CR_UI.powersInfo);
    document.querySelectorAll('.rank-btn').forEach(b => {
      const r = RANKS[b.dataset.rank];
      b.innerHTML = `<span class="emoji">${r.emoji}</span><span class="name">${tr(r.name)}</span>
        <span class="sub">${tr(r.sub)}</span><span class="desc">${tr(r.desc)}</span>`;
    });
    $('crBackHubStart').textContent = tr(CR_UI.backHub);
    $('crBackHubEnd').textContent = tr(CR_UI.backHub);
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
    $('missionMsg').innerHTML = fill(CR_UI.missionMsg, { r: tr(RANKS[S.rank].label) });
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

  function renderChallengeTexts() {
    $('chModule').textContent = `${S.curModule.icon} ${tr(CR_UI.repairing)}: ${tr(S.curModule.name)}`;
    $('chSabotage').textContent = tr(CR_UI.sabotage);
    $('chRewardTag').textContent = tr(REWARDS[S.curModule.reward].desc);
    $('chQuestion').textContent = tr(S.current.text);
    if ($('crTtsBtn')) $('crTtsBtn').textContent = tr(L('🗣️ Leer reto', '🗣️ Irakurri erronka'));
    $('chVisual').innerHTML = S.current.visual ? tr(S.current.visual) : '';
    document.querySelectorAll('#chOptions .opt').forEach(b => {
      b.textContent = tr(S.current.options[+b.dataset.index]);
    });
    if (S.hintShown) $('chHint').innerHTML = tr(S.current.hint);
    if (S.lastFb) renderFeedback();
  }

  function renderFeedback() {
    const fb = $('chFeedback'), f = S.lastFb;
    if (!f) return;
    fb.className = f.kind;
    fb.id = 'chFeedback';
    if (f.kind === 'retry') {
      fb.innerHTML = tr(L('🌱 Intento de entrenamiento: ¡esa opción no repara el sistema! Prueba otra.',
                          '🌱 Entrenamendu-saiakera: aukera horrek ez du sistema konpontzen! Saiatu beste batekin.'));
    } else if (f.kind === 'good') {
      let html = fill(CR_UI.fbRepaired, { p: f.pts });
      if (f.mults.length) html += `<small>${f.mults.map(k => tr(CR_UI['mult' + k])).join(' · ')}</small>`;
      if (f.enteredOC) html += `<small>${tr(CR_UI.fbOCEnter)}</small>`;
      fb.innerHTML = html;
    } else {
      let html = fill(CR_UI.fbWrong, { a: tr(f.correct) });
      if (f.betLost != null) html += fill(CR_UI.fbBetLost, { n: f.betLost });
      html += `<small>💡 ${tr(f.explain)}</small>`;
      fb.innerHTML = html;
    }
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
    return q;
  }

  function openChallenge(mod) {
    if (S.phase !== 'room') return;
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
      const b = document.createElement('button');
      b.className = 'opt' + (S.current.type === 'estimate' ? ' range' : '');
      b.dataset.index = i;
      b.addEventListener('click', () => answer(b, i));
      box.appendChild(b);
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
    $('chHint').innerHTML = tr(S.current.hint);
    $('chHint').classList.remove('hidden');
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
      q: { es: S.current.text.es.replace(/\n/g, ' · '), eu: S.current.text.eu.replace(/\n/g, ' · ') },
      given: givenLabel, correct: correctLabel, explain: S.current.explain
    });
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
      $('crTtsBtn').addEventListener('click', () => {
        if (S.current) TTS.speak(tr(S.current.text), $('crTtsBtn'));
      });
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
      if (wrongs.length) pick(wrongs).classList.add('ghost');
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

  return { openLobby, cleanup, initEvents, applyLang };
})();
