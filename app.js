'use strict';
/* ==========================================================================
   CATÁLOGO TRILINGÜE (ES · EU · EN), ACCESIBILIDAD + AUTO-VOZ PARA NO LECTORES,
   TIENDA SIMBÓLICA Y ESPACIO DOCENTE / SEGUIMIENTO
   ========================================================================== */

window.MODULES_CATALOG = [
  {
    id: 'contar_img',
    icon: '🍎',
    color: '#58cc02',
    badge: L('1 · CONTEO VISUAL', '1 · KONTAKETA BISUALA', '1 · VISUAL COUNTING'),
    title: L('Contar con imágenes', 'Irudiekin zenbatzea', 'Counting with Pictures'),
    desc: L('Toca dibujos para contarlos uno a uno, construye cantidades en la bandeja, marcos de 10 y bloques Base 10.',
            'Ukitu marrazkiak banan-banan zenbatzeko, osatu kopuruak erretiluan, 10eko markoak eta Oinarri 10 blokeak.',
            'Tap pictures to count one by one, place items on the tray, use ten-frames, and explore Base-10 blocks.'),
    levelDescs: {
      bajo:  L('Contar del 1 al 10 tocando objetos y poniendo dibujos en la bandeja.',
               '1etik 10era zenbatu objektuak ukituz eta marrazkiak erretiluan jarriz.',
               'Count from 1 to 10 by tapping objects and placing pictures on the tray.'),
      medio: L('Del 11 al 30 con marcos de 10 (decenas visuales) y cestas de 10 + sueltos.',
               '11tik 30era 10eko markoekin eta 10eko saski + ale solteekin.',
               'Numbers 11 to 30 with visual ten-frames and bundles of 10 + loose ones.'),
      alto:  L('Bloques Base 10 (centenas verdes, decenas rojas, unidades azules) y conteo por paquetes.',
               'Oinarri 10 blokeak (ehuneko berdeak, hamarreko gorriak, unitate urdinak) eta paketeak.',
               'Base-10 blocks (green hundreds, red tens, blue ones) and counting equal packs.')
    }
  },
  {
    id: 'contar_num',
    icon: '🔢',
    color: '#1cb0f6',
    badge: L('2 · SENTIDO NUMÉRICO', '2 · ZENBAKI-SENA', '2 · NUMBER SENSE'),
    title: L('Contar sin imágenes', 'Irudirik gabe zenbatzea', 'Counting without Pictures'),
    desc: L('Secuencias numéricas puras, anterior y posterior, saltos de 2, 5 y 10, ordenar números y valor posicional.',
            'Zenbaki-segida hutsak, aurrekoa eta ondorengoa, 2, 5 eta 10eko jauziak, ordenatzea eta balio posizionala.',
            'Pure number sequences, before & after, skip-counting by 2s, 5s, and 10s, ordering, and place value.'),
    levelDescs: {
      bajo:  L('Secuencias hasta 20, número anterior y posterior y ordenar de menor a mayor.',
               '20 arteko segidak, aurreko eta ondorengo zenbakia eta txikienetik handienera ordenatzea.',
               'Sequences up to 20, number before & after, and ordering from smallest to largest.'),
      medio: L('Saltos de 2 en 2, 5 en 5 y 10 en 10 hasta 100, conteo hacia atrás y ordenar 4 números.',
               '2naka, 5enaka eta 10enaka 100 arte, atzeraka zenbatzea eta 4 zenbaki ordenatzea.',
               'Skip-counting by 2s, 5s, and 10s up to 100, counting backward, and ordering 4 numbers.'),
      alto:  L('Números hasta 1.000, saltos de 25/50/100 y descomposición en Centenas, Decenas y Unidades.',
               '1.000 arteko zenbakiak, 25/50/100eko jauziak eta Ehuneko, Hamarreko eta Unitateetan deskonposatzea.',
               'Numbers up to 1,000, jumps of 25/50/100, and Hundreds, Tens, and Ones place value.')
    }
  },
  {
    id: 'series_colores',
    icon: '🎨',
    color: '#ff86d0',
    badge: L('3 · LÓGICA Y PATRONES', '3 · LOGIKA ETA EREDUAK', '3 · LOGIC & PATTERNS'),
    title: L('Series con colores', 'Kolore-segidak', 'Color Pattern Games'),
    desc: L('Descubre el ritmo cromático y geométrico y coloca las fichas que faltan en collares, trenes y matrices.',
            'Aurkitu kolore eta forma erritmoa eta jarri falta diren fitxak lepoko, tren eta matrizeetan.',
            'Spot color and shape rhythms and place the missing tokens in necklaces, trains, and grids.'),
    levelDescs: {
      bajo:  L('Patrones de 2 colores (ABAB y AABB) eligiendo la siguiente ficha de color.',
               '2 koloreko ereduak (ABAB eta AABB) hurrengo kolore-fitxa aukeratuz.',
               '2-color patterns (ABAB and AABB): pick the next color token.'),
      medio: L('Patrones ABC y AABA con huecos intermedios y dobles casillas por completar.',
               'ABC eta AABA ereduak tarteko hutsuneekin eta bi laukirekin.',
               'ABC and AABA patterns with middle gaps and two missing slots.'),
      alto:  L('Doble atributo (color + forma geométrica), series crecientes y matrices lógicas 3×3.',
               'Atributu bikoitza (kolorea + forma geometrikoa), segida hazkorrak eta 3×3 matrize logikoak.',
               'Dual attributes (color + geometric shape), growing patterns, and 3×3 logic grids.')
    }
  },
  {
    id: 'sumar',
    icon: '➕',
    color: '#ffc800',
    badge: L('4 · OPERACIONES', '4 · ERAGIKETAK', '4 · OPERATIONS'),
    title: L('Sumar', 'Batuketak', 'Addition'),
    desc: L('Desde juntar colecciones y los amigos del 10 hasta sumas con llevadas en columna y pirámides numéricas.',
            'Bildumak elkartzetik eta 10aren lagunetatik hasita, burukodun batuketetara eta zenbaki-piramideetara.',
            'From combining groups and Friends of 10 to column addition with regrouping and number pyramids.'),
    levelDescs: {
      bajo:  L('Sumas visuales hasta 20 y parejas de los «Amigos del 10».',
               '20 arteko batuketa bisualak eta «10aren lagunak» bikoteak.',
               'Visual addition up to 20 and “Friends of 10” pairs.'),
      medio: L('Sumas de 2 cifras en columna (con y sin llevada) y sumando desconocido.',
               '2 zifrako batuketak zutabean (burukoarekin eta gabe) eta batugai ezezaguna.',
               '2-digit column addition (with and without regrouping) and missing addends.'),
      alto:  L('Sumas de 3 cifras con llevadas, pirámides numéricas y cálculo mental ágil.',
               '3 zifrako batuketak burukoarekin, zenbaki-piramideak eta buruzko kalkulu arina.',
               '3-digit addition with regrouping, number pyramids, and mental math strategies.')
    }
  },
  {
    id: 'restar',
    icon: '➖',
    color: '#ff4b4b',
    badge: L('5 · OPERACIONES', '5 · ERAGIKETAK', '5 · OPERATIONS'),
    title: L('Restar', 'Kenketak', 'Subtraction'),
    desc: L('Quitar elementos tachados, calcular cuánto falta, restas en columna con llevadas y prueba de la resta.',
            'Elementu marratuak kentzea, zenbat falta den kalkulatzea, burukodun kenketak zutabean eta kenketaren froga.',
            'Take away crossed-out items, find how many more are needed, column borrowing, and inverse checks.'),
    levelDescs: {
      bajo:  L('Restas visuales hasta 18 tachando figuras y retos de «¿cuántos faltan?».',
               '18 arteko kenketa bisualak irudiak marratuz eta «zenbat falta dira?» erronkak.',
               'Visual subtraction up to 18 with crossed-out items and “how many more?” challenges.'),
      medio: L('Restas de 2 cifras en columna (con y sin llevada) y término desconocido.',
               '2 zifrako kenketak zutabean (burukoarekin eta gabe) eta gai ezezaguna.',
               '2-digit column subtraction (with and without borrowing) and missing numbers.'),
      alto:  L('Restas de 3 cifras con ceros intermedios, restas encadenadas y equilibrios.',
               '3 zifrako kenketak tarteko zeroekin, kenketa kateatuak eta orekak.',
               '3-digit subtraction across zeros, multi-step subtraction, and balance puzzles.')
    }
  },
  {
    id: 'multiplicar',
    icon: '✖️',
    color: '#ce82ff',
    badge: L('6 · OPERACIONES', '6 · ERAGIKETAK', '6 · OPERATIONS'),
    title: L('Multiplicar', 'Biderketak', 'Multiplication'),
    desc: L('Filas y columnas visuales, suma repetida, dominio de todas las tablas y multiplicación de varias cifras.',
            'Errenkada eta zutabe bisualak, batuketa errepikatua, taula guztiak eta zifra askoko biderketak.',
            'Visual rows & columns, repeated addition, times tables mastery, and multi-digit multiplication.'),
    levelDescs: {
      bajo:  L('Matrices visuales (filas × columnas), suma repetida y tablas del 1, 2, 5 y 10.',
               'Matrize bisualak (errenkadak × zutabeak), batuketa errepikatua eta 1, 2, 5 eta 10eko taulak.',
               'Visual arrays (rows × columns), repeated addition, and 1, 2, 5, and 10 tables.'),
      medio: L('Tablas completas del 3 al 9, factor oculto y multiplicar por decenas (×20, ×40…).',
               '3tik 9rako taula osoak, biderkagai ezkutua eta hamarrekoekin biderkatzea (×20, ×40…).',
               'Full 3–9 times tables, missing factors, and multiplying by tens (×20, ×40…).'),
      alto:  L('Multiplicaciones verticales de 2 y 3 cifras y propiedad distributiva.',
               '2 eta 3 zifrako biderketa bertikalak eta banakortasun-propietatea.',
               'Vertical 2- and 3-digit multiplication and distributive strategies.')
    }
  },
  {
    id: 'dividir',
    icon: '➗',
    color: '#2ec4b6',
    badge: L('7 · OPERACIONES', '7 · ERAGIKETAK', '7 · OPERATIONS'),
    title: L('Dividir', 'Zatiketak', 'Division'),
    desc: L('Reparto equitativo en cajas, cálculo de la mitad, división exacta, cociente y resto y prueba de la división.',
            'Banaketa berdina kutxetan, erdia kalkulatzea, zatiketa zehatza, zatidura eta hondarra eta zatiketaren froga.',
            'Equal sharing in boxes, finding half, exact division, quotient & remainder, and division check.'),
    levelDescs: {
      bajo:  L('Repartir objetos en cajas iguales, calcular la mitad y divisiones sencillas.',
               'Objektuak kutxa berdinetan banatzea, erdia kalkulatzea eta zatiketa errazak.',
               'Share items equally into boxes, find half, and solve starter divisions.'),
      medio: L('Divisiones exactas con las tablas, caja de dividir y relación con la multiplicación.',
               'Zatiketa zehatzak taulekin, zatiketa-kutxa eta biderketarekiko erlazioa.',
               'Exact divisions using times tables, division box, and inverse multiplication.'),
      alto:  L('División de 2 y 3 cifras, divisiones inexactas (cociente y resto) y prueba D = d × c + r.',
               '2 eta 3 zifrako zatiketa, zatidura eta hondarra eta D = z × q + h froga.',
               '2- and 3-digit division, quotient & remainder, and Dividend = divisor × quotient + remainder.')
    }
  },
  {
    id: 'problemas',
    icon: '🧩',
    color: '#ff9600',
    badge: L('8 · VOZ + PICTOGRAMAS', '8 · AHOTSA + PIKTOGRAMAK', '8 · VOICE + PICTOGRAMS'),
    title: L('Problemas matemáticos', 'Problema matematikoak', 'Math Word Problems'),
    desc: L('Historias cotidianas con pictogramas y lectura por voz pensada para quienes aún no leen: compras, repartos y retos.',
            'Eguneroko istorioak piktogramekin eta irakurtzen ez dakitenentzako ahots-irakurketarekin: erosketak, banaketak eta erronkak.',
            'Everyday stories with pictograms and read-aloud audio designed for non-readers: shopping, sharing, and multi-step puzzles.'),
    levelDescs: {
      bajo:  L('Problemas cercanos de 1 paso con pictogramas, dibujo y botón grande de escuchar 🔊.',
               'Urrats bakarreko problemak piktogramekin, marrazkiekin eta entzuteko botoi handiarekin 🔊.',
               '1-step everyday stories with pictograms, visuals, and big Listen Aloud 🔊 buttons.'),
      medio: L('Problemas de multiplicación, reparto y compras de 2 pasos con dinero (euros) y audio.',
               'Biderketa, banaketa eta 2 urratseko erosketa-problemak euroekin eta audioarekin.',
               '2-step multiplication, equal sharing, and euro shopping problems with read-aloud support.'),
      alto:  L('Problemas multietapa, interpretación del resto (autobuses) y detección de datos trampa.',
               'Urrats anitzeko problemak, hondarraren interpretazioa eta datu-tranpak detektatzea.',
               'Multi-step word problems, interpreting remainders (buses), and spotting extra-info traps.')
    }
  }
];

const APP_TXT = {
  brandSub:      L('Viaje de Números', 'Zenbaki Bidaia', 'Number Journey'),
  sisterAppTxt:  L('🦆 hitzBIDAIA · Palabras', '🦆 hitzBIDAIA · Hitzak', '🦆 hitzBIDAIA · Words'),
  sisterAppAria: L('Abrir hitzBIDAIA · Viaje de Palabras', 'Ireki hitzBIDAIA · Hitz Bidaia', 'Open hitzBIDAIA · Word Journey'),
  sisterMoveTxt: L('🤸 mugiBIDAIA · Movimiento', '🤸 mugiBIDAIA · Mugimendua', '🤸 mugiBIDAIA · Movement'),
  sisterMoveAria: L('Abrir mugiBIDAIA · Viaje en Movimiento', 'Ireki mugiBIDAIA · Mugimendu Bidaia', 'Open mugiBIDAIA · Movement Journey'),
  homeBtn:       L('🏠 Menú', '🏠 Menua', '🏠 Menu'),
  autoReadOff:   L('🔊 Voz auto', '🔊 Auto-ahotsa', '🔊 Auto-read'),
  autoReadOn:    L('🔊 Voz ON', '🔊 Ahotsa ON', '🔊 Voice ON'),
  calmOff:       L('🌿 Calma', '🌿 Lasai', '🌿 Calm'),
  calmOn:        L('🌿 Calma ON', '🌿 Lasai ON', '🌿 Calm ON'),
  easyOff:       L('📖 Lectura fácil', '📖 Irakurketa erraza', '📖 Easy read'),
  easyOn:        L('📖 Lectura ON', '📖 Irakurketa ON', '📖 Easy ON'),
  darkOff:       L('🌙 Noche', '🌙 Gaua', '🌙 Dark'),
  darkOn:        L('☀️ Día', '☀️ Eguna', '☀️ Light'),
  shopBtn:       L('Tienda', 'Denda', 'Shop'),
  teacherBtn:    L('👩‍🏫 Aula', '👩‍🏫 Gela', '👩‍🏫 Teacher'),
  speakCardAria: L('Escuchar descripción', 'Entzun azalpena', 'Listen to description'),

  heroTitle:     L('🦆 mateBIDAIA · Viaje de Números',
                   '🦆 mateBIDAIA · Zenbaki Bidaia',
                   '🦆 mateBIDAIA · Number Journey'),
  heroSub:       L('Elige tu camino por su <b>color (🟢 · 🔵 · 🟣)</b> junto a <b>Pato Ventura</b> con <b>lectura por voz 🔊</b>, pictogramas y bloques, o viaja a <b>Sala de Control</b>.',
                   'Aukeratu zure bidea bere <b>kolorearen arabera (🟢 · 🔵 · 🟣)</b> <b>Pato Venturarekin</b>, <b>ahots-irakurketarekin 🔊</b>, piktogramekin eta blokeekin, edo sartu <b>Kontrol Gelan</b>.',
                   'Pick your path by its <b>color (🟢 · 🔵 · 🟣)</b> with <b>Pato Ventura</b>, <b>read-aloud audio 🔊</b>, pictograms, and Base-10 blocks, or enter the <b>Control Room</b>.'),
  filterLabel:   L('🎨', '🎨', '🎨'),
  filterAll:     L('🌈', '🌈', '🌈'),
  colorSpeech: {
    bajo:  L('Color verde', 'Kolore berdea', 'Green'),
    medio: L('Color azul', 'Kolore urdina', 'Blue'),
    alto:  L('Color morado', 'Kolore morea', 'Purple')
  },

  secMonthly:    L('📅 RETO DEL MES · RENOVACIÓN AUTOMÁTICA (GITHUB CLOCK)',
                   '📅 HILEKO ERRONKA · BERRITZE AUTOMATIKOA (GITHUB CLOCK)',
                   '📅 MONTHLY CHALLENGE · AUTO-RENEWED (GITHUB CLOCK)'),
  mcAutoTag:     L('🕰️ MES ACTIVO · {p}', '🕰️ HILABETE AKTIBOA · {p}', '🕰️ ACTIVE MONTH · {p}'),
  mcSimTag:      L('🧪 SIMULANDO MES · {p}', '🧪 HILABETEA SIMULATZEN · {p}', '🧪 PREVIEWING MONTH · {p}'),
  mcMedalUnlocked: L('✅ Medalla mensual conseguida:', '✅ Hileko domina lortuta:', '✅ Monthly medal earned:'),
  mcMedalLocked:   L('🏅 Consigue ≥2⭐ en cualquier color para ganar:', '🏅 Lortu ≥2⭐ edozein koloretan irabazteko:', '🏅 Earn ≥2⭐ on any color to unlock:'),
  mcLvlDescs: {
    bajo:  L('8 retos del mes con imágenes, series, sumas/restas visuales, pictogramas y voz 🔊.',
             'Hileko 8 erronka irudi, segida, eragiketa bisual, piktograma eta ahotsarekin 🔊.',
             '8 monthly activities with pictures, patterns, visual math, pictograms, and voice 🔊.'),
    medio: L('8 retos del mes con saltos numéricos, llevadas en Base 10, tablas, repartos y compras en €.',
             'Hileko 8 erronka: zenbaki-jauziak, Oinarri 10, taulak, banaketak eta erosketak €-tan.',
             '8 monthly challenges: skip-counting, Base-10 regrouping, tables, and € shopping.'),
    alto:  L('8 retos del mes con 3 cifras, división con resto, doble patrón y problemas de varios pasos.',
             'Hileko 8 erronka: 3 zifra, hondardun zatiketa, eredu bikoitza eta urrats anitzak.',
             '8 monthly challenges: 3-digit math, remainders, dual patterns, and multi-step stories.')
  },
  secCurriculum: L('📚 MÓDULOS DE APRENDIZAJE',
                   '📚 IKASKUNTZA-MODULUAK',
                   '📚 LEARNING MODULES'),
  secMission:    L('🛸 MISIÓN ESPECIAL GAMIFICADA',
                   '🛸 MISIO BEREZI GAMIFIKATUA',
                   '🛸 SPECIAL GAMIFIED MISSION'),

  customTag:     L('👩‍🏫 ADAPTACIÓN PERSONALIZADA ACTIVA',
                   '👩‍🏫 EGOKITZAPEN PERTSONALIZATUA AKTIBO',
                   '👩‍🏫 CUSTOM TEACHER PLAN ACTIVE'),
  customPlay:    L('▶️ Jugar adaptación personalizada ({n} retos)',
                   '▶️ Jokatu egokitzapen pertsonalizatua ({n} erronka)',
                   '▶️ Play custom plan ({n} challenges)'),

  crBadge:       L('⭐ JUEGO INTEGRADO · 3 COLORES',
                   '⭐ JOKO INTEGRATUA · 3 KOLORE',
                   '⭐ INTEGRATED GAME · 3 COLORS'),
  crTitle:       L('🛰️ Sala de Control — Estación Pitágoras-6',
                   '🛰️ Kontrol Gela — Pitagoras-6 Estazioa',
                   '🛰️ Control Room — Pythagoras-6 Station'),
  crDesc:        L('Repara los 6 sistemas averiados usando comodines de energía y modo sobrecarga. Incluye lectura por voz 🔊 y Modo Calma.',
                   'Konpondu matxuratutako 6 sistemak energia-komodinak eta gainkarga erabiliz. Ahotsa 🔊 eta Lasai Modua barne.',
                   'Repair all 6 damaged station systems using energy power-ups and Overcharge Mode. Includes read-aloud 🔊 and Calm Mode.'),
  crPlayBtn:     L('🚀 Entrar a la Estación', '🚀 Sartu Estaziora', '🚀 Enter Station'),

  lvlChoose:     L('🎨 Elige un color para jugar (8 actividades por partida):',
                   '🎨 Aukeratu kolore bat jolasteko (8 jarduera partida bakoitzeko):',
                   '🎨 Choose a color to play (8 activities per round):'),
  timedLabel:    L('⏱️ Activar barra de tiempo por pregunta (reto ágil)',
                   '⏱️ Aktibatu galdera bakoitzeko denbora-barra (erronka arina)',
                   '⏱️ Enable timer bar per question (speed challenge)'),
  backToHub:     L('⬅️ Volver a todos los módulos', '⬅️ Itzuli modulu guztietara', '⬅️ Back to all modules'),
  badgeUnlocked: L('🏅 ¡Insignia desbloqueada!', '🏅 Domina desblokeatuta!', '🏅 Badge unlocked!')
};

const AppNav = {
  currentView: 'hubView',
  selectedModId: null,
  hubLevelFilter: 'all',
  mistakesStatusFilter: 'all',
  mistakesLevelFilter: 'all',
  shopTab: 'avatars',
  teacherTab: 'report',
  teacherUnlocked: false,

  showView(viewId) {
    const target = viewId === 'crWrapper' ? 'controlRoomView' : viewId;
    ['hubView', 'levelSelectView', 'practiceView', 'controlRoomView', 'mistakesView'].forEach(id => {
      const el = $(id);
      if (el) el.classList.toggle('hidden', id !== target);
    });
    this.currentView = target;
    $('btnGoHome').classList.toggle('hidden', target === 'hubView');
    if (typeof MistakeBank !== 'undefined') {
      MistakeBank.syncURL({ view: target });
    }
    const activeView = $(target);
    if (activeView && typeof activeView.scrollTo === 'function') {
      activeView.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  openMistakesView() {
    TTS.stop();
    Practice.stopTimers();
    Practice.phase = 'idle';
    ControlRoom.cleanup();
    sfx.click();
    this.showView('mistakesView');
    this.renderMistakesView();
  },

  goHome() {
    TTS.stop();
    Practice.stopTimers();
    Practice.phase = 'idle';
    ControlRoom.cleanup();
    this.showView('hubView');
    this.renderHub();
  },

  openModuleLevels(modId) {
    TTS.stop();
    sfx.click();
    this.selectedModId = modId;
    this.showView('levelSelectView');
    this.renderLevelSelect();
  },

  openControlRoom(rankOrNull = null) {
    TTS.stop();
    Practice.stopTimers();
    Practice.phase = 'idle';
    this.showView('controlRoomView');
    ControlRoom.openLobby(rankOrNull);
  },

  refreshTopStars() {
    $('topStarsCount').textContent = `${Progress.totalStars()}/${Progress.maxPossibleStars()}`;
    $('topAvatarIcon').textContent = Rewards.getAvatarIcon();
    $('topCoinsCount').textContent = Rewards.coins;
    $('topShopLbl').textContent = tr(APP_TXT.shopBtn);
    if ($('btnMistakesNav') && typeof MistakeBank !== 'undefined') {
      const pend = MistakeBank.getPendingCount();
      const tot = MistakeBank.items.length;
      $('topMistakesLbl').textContent = tr(L('Errores', 'Akatsak', 'Mistakes'));
      $('topMistakesCount').textContent = String(pend > 0 ? pend : tot);
      $('btnMistakesNav').classList.toggle('has-pending', pend > 0);
    }
  },

  refreshAccessBar() {
    $('btnGoHome').textContent = tr(APP_TXT.homeBtn);
    if ($('brandSubTxt')) $('brandSubTxt').textContent = tr(APP_TXT.brandSub);
    if ($('sisterAppLink')) {
      $('sisterAppLink').textContent = tr(APP_TXT.sisterAppTxt);
      $('sisterAppLink').title = tr(APP_TXT.sisterAppAria);
      $('sisterAppLink').setAttribute('aria-label', tr(APP_TXT.sisterAppAria));
    }
    if ($('sisterMoveLink')) {
      $('sisterMoveLink').textContent = tr(APP_TXT.sisterMoveTxt);
      $('sisterMoveLink').title = tr(APP_TXT.sisterMoveAria);
      $('sisterMoveLink').setAttribute('aria-label', tr(APP_TXT.sisterMoveAria));
    }
    if ($('brandPatoMark') && typeof PatoVentura !== 'undefined' && PatoVentura.renderMarkSVG) {
      $('brandPatoMark').innerHTML = PatoVentura.renderMarkSVG(30);
    }

    const autoBtn = $('btnAutoRead');
    if (autoBtn) {
      autoBtn.textContent = tr(AccessConfig.autoRead ? APP_TXT.autoReadOn : APP_TXT.autoReadOff);
      autoBtn.classList.toggle('active-toggle', AccessConfig.autoRead);
      autoBtn.setAttribute('aria-pressed', String(AccessConfig.autoRead));
    }

    const calmBtn = $('btnCalmMode');
    calmBtn.textContent = tr(AccessConfig.calmMode ? APP_TXT.calmOn : APP_TXT.calmOff);
    calmBtn.classList.toggle('active-toggle', AccessConfig.calmMode);
    calmBtn.setAttribute('aria-pressed', String(AccessConfig.calmMode));

    const easyBtn = $('btnEasyRead');
    easyBtn.textContent = tr(AccessConfig.easyRead ? APP_TXT.easyOn : APP_TXT.easyOff);
    easyBtn.classList.toggle('active-toggle', AccessConfig.easyRead);
    easyBtn.setAttribute('aria-pressed', String(AccessConfig.easyRead));

    const darkBtn = $('btnDarkMode');
    if (darkBtn) {
      darkBtn.textContent = tr(AccessConfig.darkMode ? APP_TXT.darkOn : APP_TXT.darkOff);
      darkBtn.classList.toggle('active-toggle', AccessConfig.darkMode);
      darkBtn.setAttribute('aria-pressed', String(AccessConfig.darkMode));
    }

    $('btnTeacherMode').textContent = tr(APP_TXT.teacherBtn);

    const timedChk = $('lvlTimedCheck');
    if (timedChk && AccessConfig.calmMode) timedChk.checked = false;
  },

  renderHub() {
    this.refreshTopStars();
    this.refreshAccessBar();
    $('hubHeroTitle').textContent = tr(APP_TXT.heroTitle);
    $('hubHeroSub').innerHTML = tr(APP_TXT.heroSub);
    $('hubFilterLbl').textContent = tr(APP_TXT.filterLabel);
    $('fltAll').textContent = tr(APP_TXT.filterAll);
    ['bajo', 'medio', 'alto'].forEach(lk => {
      const btnId = 'flt' + lk.charAt(0).toUpperCase() + lk.slice(1);
      const fb = $(btnId);
      if (fb) {
        const spkName = tr(APP_TXT.colorSpeech[lk]);
        fb.innerHTML = `<span class="color-swatch-dot ${lk}" aria-hidden="true"></span>`;
        fb.title = spkName;
        fb.setAttribute('aria-label', spkName);
      }
    });

    document.querySelectorAll('#hubView .lvl-filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === this.hubLevelFilter);
    });

    // Renderizar Tarjeta de Pato Ventura (mascota amarilla) + Acceso al Apartado de Errores
    if ($('patoHubCard') && typeof PatoVentura !== 'undefined') {
      const greet = PatoVentura.getHubGreeting();
      const pending = MistakeBank.getPendingCount();
      const totalSaved = MistakeBank.items.length;
      $('patoHubAvatarBtn').innerHTML = PatoVentura.renderSVG(greet.mood);
      $('patoHubName').textContent = `🦆 ${tr(PatoVentura.name)}`;
      $('patoHubRole').textContent = tr(PatoVentura.roleTag);
      $('patoHubMsg').textContent = tr(greet.text);
      $('patoOpenMistakesBtn').textContent = pending > 0
        ? tr(L(`📓 Apartado de Errores (${pending} por repasar)`, `📓 Akatsen Atala (${pending} berrikusteko)`, `📓 Mistake Section (${pending} to review)`))
        : tr(L(`📓 Apartado de Errores (${totalSaved})`, `📓 Akatsen Atala (${totalSaved})`, `📓 Mistake Section (${totalSaved})`));

      $('patoQuickExactBtn').textContent = tr(L('🔁 Los mismos', '🔁 Berdinak', '🔁 Exact same'));
      $('patoQuickSimBtn').textContent = tr(L('✨ Parecidos', '✨ Antzekoak', '✨ Similar ones'));
      $('patoQuickExactBtn').disabled = totalSaved === 0;
      $('patoQuickSimBtn').disabled = totalSaved === 0;
    }

    $('hubSecMonthly').textContent = tr(APP_TXT.secMonthly);
    $('hubSecCurriculum').textContent = tr(APP_TXT.secCurriculum);
    $('hubSecMission').textContent = tr(APP_TXT.secMission);

    // Renderizar Tarjeta Destacada del Reto del Mes (Reloj de GitHub Actions)
    const mPack = window.MonthlyRuntime.getActivePack();
    const mMeta = mPack.meta;
    const isSim = !!window.MonthlyRuntime.overridePeriod;
    const mcCard = $('monthlyBannerCard');
    mcCard.style.setProperty('--monthly-accent', mMeta.accent);
    $('mcBadge').textContent = fill(isSim ? APP_TXT.mcSimTag : APP_TXT.mcAutoTag, { p: mMeta.period });
    if ($('mcOpenSimBtn')) {
      $('mcOpenSimBtn').textContent = tr(L('📅 Probar meses', '📅 Probatu hilabeteak', '📅 Preview months'));
    }
    $('mcTitle').textContent = tr(mMeta.title);
    $('mcDesc').textContent = tr(mMeta.desc);

    const medalEarned = Rewards.badges.includes(mMeta.badge.id);
    $('mcMedalInfo').innerHTML = `${tr(medalEarned ? APP_TXT.mcMedalUnlocked : APP_TXT.mcMedalLocked)} <b>${mMeta.badge.ico} ${tr(mMeta.badge.name)}</b>`;

    const mcLvls = $('mcLvlsRow');
    mcLvls.innerHTML = '';
    ['bajo', 'medio', 'alto'].forEach(lk => {
      const st = Progress.getStars(`monthly_${mMeta.period}`, lk);
      const starsTxt = st > 0 ? '⭐'.repeat(st) : '☆☆☆';
      const spkName = tr(APP_TXT.colorSpeech[lk]);
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `lvl-pill ${lk}` + (this.hubLevelFilter !== 'all' && this.hubLevelFilter !== lk ? ' dimmed' : '');
      pill.title = spkName;
      pill.setAttribute('aria-label', `${spkName} (${starsTxt})`);
      pill.innerHTML = `<span class="color-swatch-dot ${lk}" aria-hidden="true"></span><span class="p-stars">${starsTxt}</span>`;
      pill.addEventListener('click', e => {
        e.stopPropagation();
        Practice.start('monthly', lk, false);
      });
      mcLvls.appendChild(pill);
    });

    const customBanner = $('hubCustomBanner');
    if (CustomLevels.active && CustomLevels.rawLines.trim()) {
      const qCount = CustomLevels.parseQuestions().length;
      customBanner.classList.remove('hidden');
      $('hubCustomTag').textContent = tr(APP_TXT.customTag);
      $('hubCustomTitle').textContent = CustomLevels.title;
      $('hubCustomPlayBtn').textContent = fill(APP_TXT.customPlay, { n: qCount });
    } else {
      customBanner.classList.add('hidden');
    }

    const grid = $('modulesCatalogGrid');
    grid.innerHTML = '';
    window.MODULES_CATALOG.forEach(mod => {
      const card = document.createElement('div');
      card.className = 'mod-card';
      card.style.setProperty('--card-accent', mod.color);

      const head = document.createElement('div');
      head.className = 'mod-card-head';
      head.innerHTML = `
        <div class="mod-icon-badge">${mod.icon}</div>
        <div class="mod-title-wrap">
          <div class="mod-num">${tr(mod.badge)}</div>
          <div class="mod-title">${tr(mod.title)}</div>
        </div>
      `;
      head.addEventListener('click', () => {
        if (this.hubLevelFilter !== 'all') {
          Practice.start(mod.id, this.hubLevelFilter, false);
        } else {
          this.openModuleLevels(mod.id);
        }
      });

      const spk = document.createElement('button');
      spk.type = 'button';
      spk.className = 'card-speak-btn';
      spk.textContent = '🔊';
      spk.title = tr(APP_TXT.speakCardAria);
      spk.addEventListener('click', e => {
        e.stopPropagation();
        TTS.speak(`${tr(mod.title)}. ${tr(mod.desc)}`, spk, card);
      });
      head.appendChild(spk);

      const desc = document.createElement('div');
      desc.className = 'mod-desc';
      desc.style.cursor = 'pointer';
      desc.textContent = tr(mod.desc);
      desc.addEventListener('click', () => this.openModuleLevels(mod.id));

      const lvlsRow = document.createElement('div');
      lvlsRow.className = 'mod-levels-row';
      ['bajo', 'medio', 'alto'].forEach(lk => {
        const st = Progress.getStars(mod.id, lk);
        const starsTxt = st > 0 ? '⭐'.repeat(st) : '☆☆☆';
        const spkName = tr(APP_TXT.colorSpeech[lk]);
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `lvl-pill ${lk}` + (this.hubLevelFilter !== 'all' && this.hubLevelFilter !== lk ? ' dimmed' : '');
        pill.title = spkName;
        pill.setAttribute('aria-label', `${spkName} (${starsTxt})`);
        pill.innerHTML = `<span class="color-swatch-dot ${lk}" aria-hidden="true"></span><span class="p-stars">${starsTxt}</span>`;
        pill.addEventListener('click', e => {
          e.stopPropagation();
          Practice.start(mod.id, lk, false);
        });
        lvlsRow.appendChild(pill);
      });

      card.append(head, desc, lvlsRow);
      grid.appendChild(card);
    });

    const crB = Progress.getStars('sala_control', 'bajo');
    const crM = Progress.getStars('sala_control', 'medio');
    const crA = Progress.getStars('sala_control', 'alto');
    const crStarsSum = crB + crM + crA;

    $('crCardBadge').textContent = tr(APP_TXT.crBadge) + (crStarsSum ? ` · ⭐ ${crStarsSum}/9` : '');
    $('crCardTitle').textContent = tr(APP_TXT.crTitle);
    $('crCardDesc').textContent = tr(APP_TXT.crDesc);
    $('crCardBtn').textContent = tr(APP_TXT.crPlayBtn);
  },

  renderLevelSelect() {
    if (!this.selectedModId) return;
    let modIcon, modTitle, modDesc, levelDescs, progKey, launchId;
    if (this.selectedModId === 'monthly') {
      const mMeta = window.MonthlyRuntime.getActivePack().meta;
      modIcon = mMeta.icon;
      modTitle = mMeta.title;
      modDesc = mMeta.desc;
      levelDescs = APP_TXT.mcLvlDescs;
      progKey = `monthly_${mMeta.period}`;
      launchId = 'monthly';
    } else {
      const mod = window.MODULES_CATALOG.find(m => m.id === this.selectedModId);
      modIcon = mod.icon;
      modTitle = mod.title;
      modDesc = mod.desc;
      levelDescs = mod.levelDescs;
      progKey = mod.id;
      launchId = mod.id;
    }

    $('lvlModIcon').textContent = modIcon;
    $('lvlModTitle').textContent = tr(modTitle);
    $('lvlModDesc').textContent = tr(modDesc);
    $('lvlChoosePrompt').textContent = tr(APP_TXT.lvlChoose);
    if ($('lvlPatoStrip') && typeof PatoVentura !== 'undefined') {
      const pMsg = L(
        '¡Cuac! Elige el color que más te apetezca explorar hoy 🟢🔵🟣. ¡Yo voy contigo y guardaré cualquier fallo por si luego queremos repasarlo!',
        'Kuak! Aukeratu gaur gehien gustatzen zaizun kolorea 🟢🔵🟣. Zurekin noa eta edozein huts gordeko dut gero berrikusi nahi badugu!',
        'Quack! Pick whichever color you feel like exploring today 🟢🔵🟣. I’ll come along and save any tricky ones in case we want to review them later!'
      );
      $('lvlPatoStrip').innerHTML = `
        <div class="pato-mini-avatar" id="lvlPatoAv">${PatoVentura.renderSVG('happy')}</div>
        <div class="pato-mini-text">${tr(pMsg)}</div>
        <button type="button" class="card-speak-btn" id="lvlPatoSpk" title="🔊">🔊</button>
      `;
      const spkLvl = () => {
        PatoVentura.quack();
        Rewards.unlockBadge('ventura_friend');
        TTS.speak(tr(pMsg), $('lvlPatoSpk'), $('lvlPatoStrip'));
      };
      $('lvlPatoAv').addEventListener('click', spkLvl);
      $('lvlPatoSpk').addEventListener('click', spkLvl);
    }
    $('lvlTimedText').textContent = tr(APP_TXT.timedLabel);
    $('lvlBackHubBtn').textContent = tr(APP_TXT.backToHub);
    $('lvlTimedRow').classList.toggle('hidden', AccessConfig.calmMode);

    const grid = $('lvlCardsGrid');
    grid.innerHTML = '';
    ['bajo', 'medio', 'alto'].forEach(lk => {
      const spkName = tr(APP_TXT.colorSpeech[lk]);
      const st = Progress.getStars(progKey, lk);
      const starsStr = '⭐'.repeat(st) + '☆'.repeat(3 - st);

      const card = document.createElement('div');
      card.className = `lp-card ${lk}`;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${spkName}: ${tr(levelDescs[lk])}`);
      card.tabIndex = 0;

      const topRow = document.createElement('div');
      topRow.style.cssText = 'display:flex;align-items:center;justify-content:flex-end;width:100%;';

      const spk = document.createElement('button');
      spk.type = 'button';
      spk.className = 'card-speak-btn';
      spk.textContent = '🔊';
      spk.title = tr(APP_TXT.speakCardAria);
      spk.addEventListener('click', e => {
        e.stopPropagation();
        TTS.speak(`${spkName}. ${tr(levelDescs[lk])}`, spk, card);
      });
      topRow.appendChild(spk);

      const medSpan = document.createElement('span');
      medSpan.className = `color-medallion ${lk}`;
      medSpan.setAttribute('aria-hidden', 'true');

      const bodyDiv = document.createElement('div');
      bodyDiv.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:0.55rem;width:100%;padding:0.2rem 0 0.35rem;';
      bodyDiv.appendChild(medSpan);
      const starsEl = document.createElement('span');
      starsEl.className = 'lp-stars';
      starsEl.textContent = starsStr;
      bodyDiv.appendChild(starsEl);

      const launch = () => {
        const timed = !AccessConfig.calmMode && $('lvlTimedCheck').checked;
        Practice.start(launchId, lk, timed);
      };
      card.addEventListener('click', launch);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          launch();
        }
      });

      card.append(topRow, bodyDiv);
      grid.appendChild(card);
    });
  },

  /* ================= TIENDA DE RECOMPENSAS SIMBÓLICAS ================= */
  openShop(tab = 'avatars') {
    sfx.click();
    this.shopTab = tab;
    $('shopModal').classList.remove('hidden');
    this.renderShop();
  },

  closeShop() {
    sfx.click();
    $('shopModal').classList.add('hidden');
  },

  renderShop() {
    $('shopTitle').textContent = tr(L('🎁 Tienda de Recompensas Simbólicas', '🎁 Sari Sinbolikoen Denda', '🎁 Symbolic Rewards Shop'));
    $('shopCoinsBanner').innerHTML = `${tr(L('Tus fichas disponibles:', 'Zure fitxa erabilgarriak:', 'Your available star tokens:'))} <b style="color:var(--amber);font-size:1.15rem;">⭐ ${Rewards.coins}</b>`;
    $('shopTabAvatars').textContent = tr(L('🦊 Avatares', '🦊 Abatarrak', '🦊 Avatars'));
    $('shopTabThemes').textContent = tr(L('🎨 Temas de color', '🎨 Kolore-gaiak', '🎨 Color themes'));
    $('shopTabBadges').textContent = tr(L('🏅 Insignias', '🏅 Dominak', '🏅 Badges'));

    ['avatars', 'themes', 'badges'].forEach(t => {
      const cap = t.charAt(0).toUpperCase() + t.slice(1);
      $('shopTab' + cap).classList.toggle('active', this.shopTab === t);
    });

    const body = $('shopBody');
    body.innerHTML = '';

    if (this.shopTab === 'avatars') {
      const grid = document.createElement('div');
      grid.className = 'shop-grid';
      SHOP_AVATARS.forEach(av => {
        const owned = Rewards.avatars.includes(av.id);
        const equipped = Rewards.currentAvatar === av.id;
        const card = document.createElement('div');
        card.className = 'shop-item' + (equipped ? ' equipped' : '');
        const btnLabel = equipped
          ? tr(L('✅ En uso', '✅ Erabiltzen', '✅ Equipped'))
          : owned
            ? tr(L('Usar avatar', 'Erabili abatarra', 'Use avatar'))
            : `⭐ ${av.cost} · ${tr(L('Desbloquear', 'Desblokeatu', 'Unlock'))}`;
        const btnCls = equipped ? 'active-btn' : owned ? 'use-btn' : '';
        card.innerHTML = `
          <span class="sh-ico">${av.ico}</span>
          <span class="sh-name">${tr(av.name)}</span>
        `;
        const buyBtn = document.createElement('button');
        buyBtn.type = 'button';
        buyBtn.className = `shop-buy-btn ${btnCls}`;
        buyBtn.disabled = (!owned && Rewards.coins < av.cost) || equipped;
        buyBtn.textContent = btnLabel;
        buyBtn.addEventListener('click', () => {
          if (Rewards.buyAvatar(av.id)) {
            sfx.win();
            this.refreshTopStars();
            this.renderShop();
          }
        });
        card.appendChild(buyBtn);
        grid.appendChild(card);
      });
      body.appendChild(grid);
      return;
    }

    if (this.shopTab === 'themes') {
      const grid = document.createElement('div');
      grid.className = 'shop-grid';
      SHOP_THEMES.forEach(th => {
        const owned = Rewards.themes.includes(th.id);
        const equipped = Rewards.currentTheme === th.id;
        const card = document.createElement('div');
        card.className = 'shop-item' + (equipped ? ' equipped' : '');
        const btnLabel = equipped
          ? tr(L('✅ Activo', '✅ Aktibo', '✅ Active'))
          : owned
            ? tr(L('Aplicar tema', 'Aplikatu gaia', 'Apply theme'))
            : `⭐ ${th.cost} · ${tr(L('Desbloquear', 'Desblokeatu', 'Unlock'))}`;
        const btnCls = equipped ? 'active-btn' : owned ? 'use-btn' : '';
        card.innerHTML = `
          <span class="sh-ico" style="display:inline-flex;align-items:center;justify-content:center;width:2.8rem;height:2.8rem;border-radius:999px;background:${th.preview};border:2px solid #fff;">${th.ico}</span>
          <span class="sh-name">${tr(th.name)}</span>
        `;
        const buyBtn = document.createElement('button');
        buyBtn.type = 'button';
        buyBtn.className = `shop-buy-btn ${btnCls}`;
        buyBtn.disabled = (!owned && Rewards.coins < th.cost) || equipped;
        buyBtn.textContent = btnLabel;
        buyBtn.addEventListener('click', () => {
          if (Rewards.buyTheme(th.id)) {
            sfx.win();
            this.refreshTopStars();
            this.renderShop();
          }
        });
        card.appendChild(buyBtn);
        grid.appendChild(card);
      });
      body.appendChild(grid);
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'badge-grid';
    const activeMonthlyBadge = window.MonthlyRuntime.getActivePack().meta.badge;
    const allBadges = BADGES_CATALOG.slice();
    const seenIds = new Set(allBadges.map(x => x.id));
    if (activeMonthlyBadge && !seenIds.has(activeMonthlyBadge.id)) {
      allBadges.unshift(activeMonthlyBadge);
      seenIds.add(activeMonthlyBadge.id);
    }
    (Rewards.customBadges || []).forEach(cb => {
      if (cb && !seenIds.has(cb.id)) {
        allBadges.push(cb);
        seenIds.add(cb.id);
      }
    });
    allBadges.forEach(bg => {
      const unlocked = Rewards.badges.includes(bg.id);
      const card = document.createElement('div');
      card.className = 'badge-card ' + (unlocked ? 'unlocked' : 'locked');
      card.innerHTML = `
        <span style="font-size:1.75rem;">${unlocked ? bg.ico : '🔒'}</span>
        <div>
          <div style="font-weight:900;font-size:0.86rem;">${tr(bg.name)}</div>
          <div style="font-size:0.75rem;opacity:0.85;">${tr(bg.desc)}</div>
        </div>
      `;
      grid.appendChild(card);
    });
    body.appendChild(grid);
  },

  showBadgeToast(badge) {
    const t = $('toastBadge');
    if (!t || !badge) return;
    $('toastIcon').textContent = badge.ico || '🏅';
    $('toastHeadline').textContent = tr(APP_TXT.badgeUnlocked);
    $('toastSub').textContent = `${tr(badge.name)} (+2⭐)`;
    t.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => t.classList.add('hidden'), 3600);
  },

  /* ================= MODO DOCENTE / SEGUIMIENTO Y NIVELES ================= */
  openReportModal() {
    sfx.click();
    this.teacherTab = 'report';
    $('teacherModal').classList.remove('hidden');
    this.renderTeacherModal();
  },

  openTeacherModal(tab = 'report') {
    sfx.click();
    this.teacherTab = tab;
    $('teacherModal').classList.remove('hidden');
    this.renderTeacherModal();
  },

  closeTeacherModal() {
    sfx.click();
    $('teacherModal').classList.add('hidden');
  },

  renderTeacherModal() {
    $('teacherTitle').textContent = tr(L('👩‍🏫 Espacio Docente · Seguimiento y Renovación Mensual',
                                         '👩‍🏫 Irakaslearen Gunea · Jarraipena eta Hileko Berritzea',
                                         '👩‍🏫 Teacher Space · Progress & Monthly Clock'));
    $('tTabReport').textContent = tr(L('📊 Informe de sesión', '📊 Saioaren txostena', '📊 Session report'));
    $('tTabMonthly').textContent = tr(L('📅 Reloj Mensual', '📅 Hileko Erlojua', '📅 Monthly Clock'));
    $('tTabCustom').textContent = tr(L('🔐 Adaptación (PIN)', '🔐 Egokitzapena (PIN)', '🔐 Custom plan (PIN)'));

    $('tTabReport').classList.toggle('active', this.teacherTab === 'report');
    $('tTabMonthly').classList.toggle('active', this.teacherTab === 'monthly');
    $('tTabCustom').classList.toggle('active', this.teacherTab === 'custom');

    const body = $('teacherBody');
    body.innerHTML = '';

    if (this.teacherTab === 'monthly') {
      const calPeriod = window.MonthlyRuntime.getCalendarPeriod();
      const activePeriod = window.MonthlyRuntime.getActivePeriod();
      const stamped = window.MONTHLY_STAMPED_PERIOD || calPeriod;
      const activeYear = parseInt(activePeriod.split('-')[0], 10);
      const activeMonth = parseInt(activePeriod.split('-')[1], 10);
      const curMeta = window.MonthlyRuntime.getActivePack().meta;

      body.innerHTML = `
        <div style="background:rgba(79,240,224,0.1);border:1.5px solid var(--cyan);border-radius:0.9rem;padding:0.75rem 0.9rem;font-size:0.88rem;line-height:1.48;">
          <div style="font-weight:900;color:var(--amber);margin-bottom:0.25rem;">
            ${tr(L('🕰️ Reloj automático en GitHub Actions (.github/workflows/renovacion-mensual.yml)',
                   '🕰️ Erloju automatikoa GitHub Actions-en (.github/workflows/renovacion-mensual.yml)',
                   '🕰️ Automatic GitHub Actions Clock (.github/workflows/renovacion-mensual.yml)'))}
          </div>
          <div>${tr(L(
            `• Programación automática: <code>cron: '0 6 1 * *'</code> (día 1 de cada mes a las 06:00 UTC) + botón manual <b>Run workflow</b>.<br>• Pack estampado en el repo: <b>${stamped}</b> · Mes activo en pantalla: <b>${activePeriod}</b> (${tr(curMeta.shortTitle)}).`,
            `• Programazio automatikoa: <code>cron: '0 6 1 * *'</code> (hilero 1ean 06:00 UTC) + <b>Run workflow</b> botoia.<br>• Biltegiko pack-a: <b>${stamped}</b> · Pantailako hilabetea: <b>${activePeriod}</b> (${tr(curMeta.shortTitle)}).`,
            `• Automatic schedule: <code>cron: '0 6 1 * *'</code> (1st of every month at 06:00 UTC) + manual <b>Run workflow</b>.<br>• Repo stamped pack: <b>${stamped}</b> · Active screen month: <b>${activePeriod}</b> (${tr(curMeta.shortTitle)}).`
          ))}</div>
        </div>
        <div style="font-weight:800;font-size:0.88rem;margin-top:0.25rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;">
          <span>${tr(L('🧪 Simulador instantáneo: pulsa cualquier mes para probar cómo se renueva:',
                       '🧪 Berehalako simulagailua: sakatu edozein hilabete nola berritzen den probatzeko:',
                       '🧪 Live simulator: click any month to preview how the challenge renews:'))}</span>
          <div style="display:flex;gap:0.35rem;" id="simYearBtns"></div>
        </div>
        <div class="month-sim-grid" id="monthSimGrid"></div>
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;justify-content:center;margin-top:0.45rem;">
          <button class="btn gold" id="btnPlaySimMonth" type="button">▶️ ${tr(L('Probar este Reto del Mes', 'Probatu Hileko Erronka hau', 'Play this Monthly Challenge'))}</button>
          <button class="btn secondary" id="btnResetSimMonth" type="button">🔄 ${tr(L('Usar mes actual automático', 'Erabili uneko hilabete automatikoa', 'Use automatic current month'))}</button>
        </div>
      `;

      const yrWrap = $('simYearBtns');
      [2026, 2027].forEach(yr => {
        const yb = document.createElement('button');
        yb.type = 'button';
        yb.className = 't-tab' + (yr === activeYear ? ' active' : '');
        yb.textContent = String(yr);
        yb.addEventListener('click', () => {
          sfx.click();
          const p = `${yr}-${String(activeMonth).padStart(2, '0')}`;
          window.MonthlyRuntime.setPreviewPeriod(p === calPeriod ? null : p);
          this.renderHub();
          this.renderTeacherModal();
        });
        yrWrap.appendChild(yb);
      });

      const mGrid = $('monthSimGrid');
      for (let m = 1; m <= 12; m++) {
        const th = window.MonthlyEngine.MONTH_THEMES[m];
        const p = `${activeYear}-${String(m).padStart(2, '0')}`;
        const mb = document.createElement('button');
        mb.type = 'button';
        mb.className = 'month-sim-btn' + (m === activeMonth ? ' active' : '');
        mb.innerHTML = `<span>${th.icon}</span><span>${tr(th.monthName)}</span>`;
        mb.addEventListener('click', () => {
          sfx.click();
          window.MonthlyRuntime.setPreviewPeriod(p === calPeriod ? null : p);
          this.renderHub();
          this.renderTeacherModal();
        });
        mGrid.appendChild(mb);
      }

      $('btnPlaySimMonth').addEventListener('click', () => {
        this.closeTeacherModal();
        this.openModuleLevels('monthly');
      });
      $('btnResetSimMonth').addEventListener('click', () => {
        sfx.click();
        window.MonthlyRuntime.setPreviewPeriod(null);
        this.renderHub();
        this.renderTeacherModal();
      });
      return;
    }

    if (this.teacherTab === 'report') {
      const evs = Telemetry.events;
      const tot = evs.length;
      const resolved = evs.filter(e => e.okEventually).length;
      const firstHits = evs.filter(e => e.okFirstTry).length;
      const pct = tot ? Math.round((firstHits / tot) * 100) : 0;
      const totalSec = Math.round(evs.reduce((sum, e) => sum + (e.durationMs || 0), 0) / 1000);
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;

      const bySkill = {};
      evs.forEach(e => {
        if (!bySkill[e.skillTag]) bySkill[e.skillTag] = { tries: 0, okFirst: 0 };
        bySkill[e.skillTag].tries++;
        if (e.okFirstTry) bySkill[e.skillTag].okFirst++;
      });

      const alerts = Object.entries(bySkill)
        .filter(([, st]) => st.tries >= 2 && (st.okFirst / st.tries) <= 0.6)
        .map(([k, st]) => {
          const name = tr(SKILL_NAMES[k] || LL(k));
          return `<li>⚠️ <b>${name}</b>: ${st.okFirst}/${st.tries} ${tr(L('al 1.er intento', '1. saiakeran', 'on 1st try'))} (${Math.round(st.okFirst / st.tries * 100)}%)</li>`;
        });

      const reportTxt = Telemetry.buildReportText();

      body.innerHTML = `
        <div class="summary" style="margin-bottom:0.75rem;">
          <div class="card"><div class="big">${resolved}/${tot}</div><div class="lbl">${tr(L('Resueltas', 'Ebatziak', 'Solved'))}</div></div>
          <div class="card"><div class="big">${pct}%</div><div class="lbl">${tr(L('1.er intento', '1. saiakeran', '1st try'))}</div></div>
          <div class="card"><div class="big">${mins}m ${secs}s</div><div class="lbl">${tr(L('Tiempo activo', 'Denbora aktiboa', 'Active time'))}</div></div>
          <div class="card"><div class="big">${Telemetry.manipUses}</div><div class="lbl">${tr(L('Uso manipulativos', 'Manipulagarriak', 'Manipulatives'))}</div></div>
        </div>
        ${alerts.length ? `<div style="background:rgba(248,113,113,0.12);border:1.5px solid #f87171;border-radius:10px;padding:0.65rem 0.85rem;margin-bottom:0.75rem;font-size:0.9rem;">
          <b>${tr(L('🔍 Dificultades recurrentes detectadas:', '🔍 Detektatutako zailtasun errepikakorrak:', '🔍 Recurring difficulties detected:'))}</b>
          <ul style="margin:0.35rem 0 0 1.2rem;">${alerts.join('')}</ul>
        </div>` : ''}
        <pre class="report-pre" id="reportTextPre"></pre>
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;justify-content:center;margin-top:0.75rem;">
          <button class="btn gold" id="btnCopyReport" type="button">${tr(L('📋 Copiar informe', '📋 Kopiatu txostena', '📋 Copy report'))}</button>
          <button class="btn secondary" id="btnDownloadReport" type="button">${tr(L('💾 Descargar .txt', '💾 Deskargatu .txt', '💾 Download .txt'))}</button>
          <button class="btn secondary" id="btnResetReport" type="button">${tr(L('🗑️ Nueva sesión', '🗑️ Saio berria', '🗑️ New session'))}</button>
        </div>
      `;
      $('reportTextPre').textContent = reportTxt;

      $('btnCopyReport').addEventListener('click', async () => {
        const copiedTxt = tr(L('✅ ¡Copiado!', '✅ Kopiatuta!', '✅ Copied!'));
        try {
          await navigator.clipboard.writeText(reportTxt);
          $('btnCopyReport').textContent = copiedTxt;
        } catch (e) {
          const ta = document.createElement('textarea');
          ta.value = reportTxt;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          $('btnCopyReport').textContent = copiedTxt;
        }
        sfx.ok();
      });

      $('btnDownloadReport').addEventListener('click', () => {
        sfx.click();
        const blob = new Blob([reportTxt], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `report-mateBIDAIA-${new Date().toISOString().slice(0, 10)}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      });

      $('btnResetReport').addEventListener('click', () => {
        sfx.click();
        Telemetry.reset();
        this.renderTeacherModal();
      });
      return;
    }

    if (!this.teacherUnlocked) {
      body.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:0.75rem;text-align:center;padding:0.7rem 0;">
          <p style="font-size:0.95rem;line-height:1.45;max-width:32rem;">
            ${tr(L('Introduce el <b>PIN docente</b> para configurar una adaptación curricular personalizada (por defecto: <b>1234</b>):',
                   'Sartu <b>irakaslearen PINa</b> egokitzapen pertsonalizatua konfiguratzeko (lehenetsia: <b>1234</b>):',
                   'Enter the <b>Teacher PIN</b> to create a custom individualized math set (default: <b>1234</b>):'))}
          </p>
          <input type="password" id="pinInput" class="teacher-input" style="max-width:11rem;text-align:center;font-size:1.3rem;letter-spacing:0.25em;" maxlength="6" inputmode="numeric" placeholder="••••" />
          <div id="pinErr" class="hidden" style="color:var(--bad);font-weight:800;font-size:0.88rem;">
            ${tr(L('PIN incorrecto. Prueba con 1234.', 'PIN okerra. Saiatu 1234rekin.', 'Wrong PIN. Try 1234.'))}
          </div>
          <button class="btn gold" id="btnUnlockPin" type="button">${tr(L('🔓 Entrar al generador', '🔓 Sartu sorgailura', '🔓 Unlock builder'))}</button>
        </div>
      `;
      const checkPin = () => {
        const val = $('pinInput').value.trim();
        if (val === CustomLevels.pin) {
          sfx.ok();
          this.teacherUnlocked = true;
          this.renderTeacherModal();
        } else {
          sfx.bad();
          $('pinErr').classList.remove('hidden');
        }
      };
      $('btnUnlockPin').addEventListener('click', checkPin);
      $('pinInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkPin(); });
      return;
    }

    body.innerHTML = `
      <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.42;margin-bottom:0.65rem;">
        ${tr(L('Escribe entre <b>5 y 10 operaciones o problemas cortos</b> (uno por línea). Ejemplos: <code>24 + 18</code>, <code>52 - 19</code>, <code>6 x 7</code>, <code>36 / 4</code> o <code>Ane tiene 7 manzanas y le dan 5 = 12</code>.',
               'Idatzi <b>5 eta 10 eragiketa edo problema labur</b> artean (bat lerro bakoitzeko). Adib.: <code>24 + 18</code>, <code>52 - 19</code>, <code>6 x 7</code>, <code>36 / 4</code> edo <code>Anek 7 sagar ditu eta 5 eman dizkiote = 12</code>.',
               'Enter <b>5 to 10 operations or short word problems</b> (one per line). Examples: <code>24 + 18</code>, <code>52 - 19</code>, <code>6 x 7</code>, <code>36 / 4</code>, or <code>Ane has 7 apples and gets 5 more = 12</code>.'))}
      </p>
      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.65rem;">
        <button class="t-tab" id="tplCarry" type="button">${tr(L('📋 Restas con llevada', '📋 Burukodun kenketak', '📋 Borrowing subtraction'))}</button>
        <button class="t-tab" id="tplNoCarry" type="button">${tr(L('📋 Sumas y restas suaves', '📋 Batuketa eta kenketa leunak', '📋 Gentle add & subtract'))}</button>
        <button class="t-tab" id="tplTables" type="button">${tr(L('📋 Tablas 2, 5 y 10', '📋 2, 5 eta 10eko taulak', '📋 2, 5 & 10 tables'))}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.55rem;">
        <label style="font-weight:800;font-size:0.88rem;">${tr(L('Título de la adaptación:', 'Egokitzapenaren izenburua:', 'Custom plan title:'))}</label>
        <input type="text" id="custTitleInp" class="teacher-input" value="${CustomLevels.title.replace(/"/g, '&quot;')}" />
        <label style="font-weight:800;font-size:0.88rem;">${tr(L('Operaciones / retos (1 por línea):', 'Eragiketak / erronkak (1 lerroko):', 'Operations / problems (1 per line):'))}</label>
        <textarea id="custLinesTa" class="teacher-textarea" rows="6"></textarea>
        <label style="display:flex;align-items:center;gap:0.5rem;font-weight:800;font-size:0.9rem;cursor:pointer;">
          <input type="checkbox" id="custEnableChk" ${CustomLevels.active ? 'checked' : ''} style="width:1.15rem;height:1.15rem;accent-color:var(--cyan);" />
          <span>${tr(L('Mostrar esta adaptación destacada en el Menú Principal', 'Erakutsi egokitzapen hau nabarmenduta Menu Nagusian', 'Pin this custom plan on the Main Menu'))}</span>
        </label>
      </div>
      <div style="display:flex;gap:0.55rem;flex-wrap:wrap;justify-content:center;margin-top:0.8rem;">
        <button class="btn gold" id="btnSaveAndPlayCust" type="button">${tr(L('▶️ Guardar y lanzar ahora', '▶️ Gorde eta hasi orain', '▶️ Save & play now'))}</button>
        <button class="btn secondary" id="btnSaveCust" type="button">${tr(L('💾 Guardar cambios', '💾 Gorde aldaketak', '💾 Save changes'))}</button>
      </div>
    `;
    $('custLinesTa').value = CustomLevels.rawLines;

    $('tplCarry').addEventListener('click', () => {
      sfx.click();
      $('custTitleInp').value = tr(L('Refuerzo: Restas con llevada', 'Indartzea: Burukodun kenketak', 'Boost: Subtraction with borrowing'));
      $('custLinesTa').value = ['32 - 15', '41 - 18', '53 - 27', '64 - 29', '70 - 34', '82 - 46'].join('\n');
    });
    $('tplNoCarry').addEventListener('click', () => {
      sfx.click();
      $('custTitleInp').value = tr(L('Adaptación: Paso a paso', 'Egokitzapena: Urratsez urrats', 'Step-by-step add & subtract'));
      $('custLinesTa').value = ['6 + 4', '12 + 5', '18 - 6', '23 + 14', '37 - 12', '45 + 22'].join('\n');
    });
    $('tplTables').addEventListener('click', () => {
      sfx.click();
      $('custTitleInp').value = tr(L('Repaso: Tablas 2, 5 y 10', 'Errepasoa: 2, 5 eta 10eko taulak', 'Review: 2, 5 & 10 tables'));
      $('custLinesTa').value = ['2 x 6', '5 x 4', '10 x 7', '2 x 9', '5 x 8', '20 / 2'].join('\n');
    });

    const saveForm = () => {
      CustomLevels.title = $('custTitleInp').value.trim() || tr(L('Adaptación personalizada', 'Egokitzapen pertsonalizatua', 'Custom plan'));
      CustomLevels.rawLines = $('custLinesTa').value.trim();
      CustomLevels.active = $('custEnableChk').checked;
      CustomLevels.save();
      this.renderHub();
    };

    $('btnSaveCust').addEventListener('click', () => {
      saveForm();
      sfx.ok();
      $('btnSaveCust').textContent = tr(L('✅ Guardado', '✅ Gordeta', '✅ Saved'));
    });

    $('btnSaveAndPlayCust').addEventListener('click', () => {
      $('custEnableChk').checked = true;
      saveForm();
      this.closeTeacherModal();
      Practice.start('custom', 'custom', false);
    });
  },

  /* ================= APARTADO DE ERRORES Y REPASO CON PATO VENTURA + URL ================= */
  renderMistakesView() {
    this.refreshTopStars();
    this.refreshAccessBar();
    if (!$('mistakesView') || typeof MistakeBank === 'undefined') return;

    const pending = MistakeBank.getPendingCount();
    const mastered = MistakeBank.getMasteredCount();
    const total = MistakeBank.items.length;

    $('mkPatoAvatarBtn').innerHTML = PatoVentura.renderSVG(pending > 0 ? 'notebook' : 'celebrate');
    $('mkHeroBadge').textContent = tr(L(
      '📓 APARTADO DE ERRORES · GUARDADO EN LA URL',
      '📓 AKATSEN ATALA · URLAN GORDETA',
      '📓 MISTAKE SECTION · SAVED IN THE URL'
    ));
    $('mkHeroTitle').textContent = tr(L(
      '🐥 Cuaderno de Errores y Repaso con Pato Ventura',
      '🐥 Akatsen eta Berrikuspenaren Koadernoa Pato Venturarekin',
      '🐥 Mistake & Review Notebook with Pato Ventura'
    ));

    const heroMsg = total === 0
      ? L(
          '¡Cuac! Todavía no hay ningún error registrado. Cuando juegues en cualquier módulo y falles una pregunta, la guardaré aquí y en la URL para que puedas repasar el mismo ejercicio o practicar unos parecidos.',
          'Kuak! Oraindik ez dago akatsik erregistratuta. Edozein modulutan huts egitean, hemen eta URLan gordeko dut ariketa bera edo antzekoak berrikusteko.',
          'Quack! No mistakes recorded yet. Whenever you miss a question in any game, I’ll save it here and in the URL so you can review the exact same exercise or practice similar ones!'
        )
      : L(
          `¡Cuac! Tienes ${pending} ${pending === 1 ? 'reto pendiente' : 'retos pendientes'} y ${mastered} ${mastered === 1 ? 'superado' : 'superados'}. Elige si quieres volver a intentar exactamente los mismos o practicar unos parecidos con números nuevos.`,
          `Kuak! ${pending} erronka dituzu berrikusteko eta ${mastered} gaindituta. Aukeratu ariketa berberak errepikatu nahi dituzun edo zenbaki berriekin antzekoak praktikatu!`,
          `Quack! You have ${pending} ${pending === 1 ? 'challenge' : 'challenges'} pending and ${mastered} mastered. Choose whether to retry the exact same ones or practice similar ones with fresh numbers!`
        );
    $('mkHeroDesc').textContent = tr(heroMsg);

    $('mkExactTitle').textContent = tr(L('🔁 Repasar LOS MISMOS', '🔁 Berrikusi BERDINAK', '🔁 Review THE EXACT SAME'));
    $('mkExactDesc').textContent = tr(L(
      'Vuelve a jugar exactamente las preguntas registradas para entender dónde estuvo el fallo y superarlas.',
      'Jokatu berriro erregistratutako galdera berberak akatsa ulertu eta gainditzeko.',
      'Replay the exact saved questions so you can understand what happened and master them.'
    ));
    $('mkSimTitle').textContent = tr(L('✨ Repasar UNOS PARECIDOS', '✨ Berrikusi ANTZEKOAK', '✨ Practice SIMILAR ONES'));
    $('mkSimDesc').textContent = tr(L(
      'Pato Ventura crea retos nuevos del mismo tema, color y tipo, pero cambiando los números y dibujos.',
      'Pato Venturak gai, kolore eta mota bereko erronka berriak sortzen ditu, zenbakiak eta marrazkiak aldatuz.',
      'Pato Ventura creates brand-new exercises of the same topic, color, and style with new numbers and pictures.'
    ));

    const filtered = MistakeBank.getFiltered({
      status: this.mistakesStatusFilter,
      level: this.mistakesLevelFilter
    });
    const playableSet = filtered.length ? filtered : MistakeBank.items;

    $('btnRevPlayExact').textContent = tr(L(
      `🔁 Repasar los mismos (${playableSet.length})`,
      `🔁 Berrikusi berdinak (${playableSet.length})`,
      `🔁 Review exact same (${playableSet.length})`
    ));
    $('btnRevPlaySimilar').textContent = tr(L(
      `✨ Practicar parecidos (${playableSet.length ? Math.max(4, playableSet.length) : 0})`,
      `✨ Praktikatu antzekoak (${playableSet.length ? Math.max(4, playableSet.length) : 0})`,
      `✨ Practice similar (${playableSet.length ? Math.max(4, playableSet.length) : 0})`
    ));
    $('btnRevPlayExact').disabled = playableSet.length === 0;
    $('btnRevPlaySimilar').disabled = playableSet.length === 0;

    // URL sincronizada y compartible
    $('mkUrlLabel').textContent = tr(L(
      '🔗 Estos errores están sincronizados en la URL (puedes guardarla o compartirla):',
      '🔗 Akats hauek URLan sinkronizatuta daude (gorde edo partekatu dezakezu):',
      '🔗 Your mistakes are synced in the URL (bookmark or share this link anytime):'
    ));
    $('btnCopyMistakesUrl').textContent = tr(L('🔗 Copiar URL del apartado', '🔗 Kopiatu atalaren URLa', '🔗 Copy section URL'));
    $('btnCopyExactUrl').textContent = tr(L('🔁 URL: Los mismos', '🔁 URL: Berdinak', '🔁 URL: Exact same'));
    $('btnCopySimUrl').textContent = tr(L('✨ URL: Parecidos', '✨ URL: Antzekoak', '✨ URL: Similar ones'));

    const shareUrl = MistakeBank.buildShareableURL({ vista: 'errores' });
    $('mkUrlPreview').textContent = shareUrl;

    // Pestañas de filtro por estado (Todos / Pendientes / Superados)
    const stTabs = $('mkStatusTabs');
    stTabs.innerHTML = '';
    [
      { id: 'all', lbl: L(`Todos (${total})`, `Denak (${total})`, `All (${total})`) },
      { id: 'pending', lbl: L(`⏳ Por superar (${pending})`, `⏳ Gainditzeko (${pending})`, `⏳ Pending (${pending})`) },
      { id: 'mastered', lbl: L(`✅ Superados (${mastered})`, `✅ Gaindituak (${mastered})`, `✅ Mastered (${mastered})`) }
    ].forEach(t => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 't-tab' + (this.mistakesStatusFilter === t.id ? ' active' : '');
      b.textContent = tr(t.lbl);
      b.addEventListener('click', () => {
        sfx.click();
        this.mistakesStatusFilter = t.id;
        this.renderMistakesView();
      });
      stTabs.appendChild(b);
    });

    // Pestañas de filtro por color
    const lvTabs = $('mkLevelTabs');
    lvTabs.innerHTML = '';
    [
      { id: 'all', isAll: true },
      { id: 'bajo', isAll: false },
      { id: 'medio', isAll: false },
      { id: 'alto', isAll: false }
    ].forEach(t => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lvl-filter-btn' + (t.isAll ? '' : ` ${t.id}`) + (this.mistakesLevelFilter === t.id ? ' active' : '');
      if (t.isAll) {
        b.textContent = tr(APP_TXT.filterAll);
      } else {
        const spkName = tr(APP_TXT.colorSpeech[t.id]);
        b.innerHTML = `<span class="color-swatch-dot ${t.id}" aria-hidden="true"></span>`;
        b.title = spkName;
        b.setAttribute('aria-label', spkName);
      }
      b.addEventListener('click', () => {
        sfx.click();
        this.mistakesLevelFilter = t.id;
        this.renderMistakesView();
      });
      lvTabs.appendChild(b);
    });

    $('btnClearMastered').textContent = tr(L('🧹 Limpiar superados', '🧹 Garbitu gaindituak', '🧹 Clear mastered'));
    $('btnClearMastered').disabled = mastered === 0;
    $('btnMistakesBackHub').textContent = tr(L('⬅️ Menú principal', '⬅️ Menu nagusia', '⬅️ Main menu'));

    const listEl = $('mistakesListGrid');
    listEl.innerHTML = '';
    if (!filtered.length) {
      const emptyCard = document.createElement('div');
      emptyCard.className = 'mistake-card mastered';
      emptyCard.style.textAlign = 'center';
      emptyCard.innerHTML = `
        <div style="font-size:1.1rem;font-weight:900;color:var(--ok);">
          ${total === 0
            ? tr(L('🌟 Aún no hay errores registrados. ¡Elige un módulo y empieza tu aventura con Pato Ventura!',
                   '🌟 Oraindik ez dago akatsik. Aukeratu modulu bat eta hasi abentura Pato Venturarekin!',
                   '🌟 No mistakes recorded yet. Pick a module and start your adventure with Pato Ventura!'))
            : tr(L('🎉 No hay ejercicios en este filtro. Prueba la pestaña «Todos».',
                   '🎉 Ez dago ariketarik iragazki honetan. Probatu «Denak» fitxa.',
                   '🎉 No exercises match this filter. Try the “All” tab.'))}
        </div>
      `;
      listEl.appendChild(emptyCard);
      return;
    }

    filtered.forEach(entry => {
      const card = document.createElement('div');
      card.className = 'mistake-card' + (entry.mastered ? ' mastered' : '');

      const modCat = window.MODULES_CATALOG.find(m => m.id === entry.modId);
      const modTitle = modCat
        ? `${modCat.icon} ${tr(modCat.title)}`
        : entry.modId === 'monthly'
          ? `📅 ${tr(L('Reto del Mes', 'Hileko Erronka', 'Monthly Challenge'))}`
          : entry.modId === 'sala_control'
            ? `🛰️ ${tr(L('Sala de Control', 'Kontrol Gela', 'Control Room'))}`
            : `👩‍🏫 ${tr(L('Adaptación', 'Egokitzapena', 'Custom'))}`;

      const lvlBadgeHtml = PR_UI.renderColorBadge(entry.level);
      const skillLbl = tr(SKILL_NAMES[entry.skillTag] || LL(entry.skillTag));
      const statusTxt = entry.mastered
        ? tr(L('✅ ¡Superado!', '✅ Gaindituta!', '✅ Mastered!'))
        : tr(L('⏳ Por superar', '⏳ Gainditzeko', '⏳ To review'));

      const qTextClean = tr(entry.question.text).replace(/\n/g, ' · ');
      const explainTxt = entry.question.explain ? tr(entry.question.explain) : '';

      const topDiv = document.createElement('div');
      topDiv.className = 'mistake-card-top';
      topDiv.innerHTML = `
        <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
          <span class="pr-tag">${modTitle}</span>
          <span class="pr-lvl-tag ${entry.level}">${lvlBadgeHtml}</span>
          <span style="font-size:0.76rem;opacity:0.85;font-weight:700;">· ${skillLbl}</span>
        </div>
        <div style="display:flex;align-items:center;gap:0.4rem;">
          <span class="mistake-status-pill ${entry.mastered ? 'mastered' : ''}">${statusTxt}</span>
        </div>
      `;

      const spkCard = document.createElement('button');
      spkCard.type = 'button';
      spkCard.className = 'card-speak-btn';
      spkCard.textContent = '🔊';
      spkCard.addEventListener('click', () => {
        TTS.speak(`${qTextClean}. ${explainTxt}`, spkCard, card);
      });
      topDiv.lastElementChild.appendChild(spkCard);

      const midDiv = document.createElement('div');
      midDiv.innerHTML = `
        <div class="mistake-q-title">🔸 ${qTextClean}</div>
        <div style="font-size:var(--fs-xs);margin-top:0.2rem;">
          ${tr(PR_UI.revYour)}: <b style="color:var(--bad);">${tr(entry.given)}</b>
          &nbsp;→&nbsp;
          ${tr(PR_UI.revCorrect)}: <b style="color:var(--ok);">${tr(entry.correct)}</b>
        </div>
        ${explainTxt ? `<div style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:0.18rem;">💡 ${explainTxt}</div>` : ''}
      `;

      const actDiv = document.createElement('div');
      actDiv.className = 'mistake-card-actions';

      const btnOneSame = document.createElement('button');
      btnOneSame.type = 'button';
      btnOneSame.className = 'pato-mini-btn';
      btnOneSame.textContent = tr(L('🔁 Repasar este mismo', '🔁 Berrikusi hau bera', '🔁 Retry this exact one'));
      btnOneSame.addEventListener('click', () => Practice.startMistakeReview('exact', [entry]));

      const btnOneSim = document.createElement('button');
      btnOneSim.type = 'button';
      btnOneSim.className = 'pato-mini-btn';
      btnOneSim.style.borderColor = '#c084fc';
      btnOneSim.textContent = tr(L('✨ Practicar 4 parecidos', '✨ Praktikatu 4 antzeko', '✨ Practice 4 similar'));
      btnOneSim.addEventListener('click', () => Practice.startMistakeReview('similar', [entry], 4));

      const btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.className = 't-tab';
      btnDel.textContent = '🗑️';
      btnDel.title = tr(L('Quitar del registro', 'Kendu erregistrotik', 'Remove entry'));
      btnDel.addEventListener('click', () => {
        sfx.click();
        MistakeBank.removeMistake(entry.id);
        this.renderMistakesView();
      });

      actDiv.append(btnOneSame, btnOneSim, btnDel);
      card.append(topDiv, midDiv, actDiv);
      listEl.appendChild(card);
    });
  }
};

function initApp() {
  window.showBadgeToast = b => AppNav.showBadgeToast(b);
  AccessConfig.load();
  AccessConfig.applyDOM();
  Progress.load();
  Rewards.load();
  Telemetry.load();
  CustomLevels.load();

  document.querySelectorAll('.lang-btn').forEach(b =>
    b.addEventListener('click', () => {
      sfx.click();
      setLang(b.dataset.lang);
    })
  );

  $('btnGoHome').addEventListener('click', () => { sfx.click(); AppNav.goHome(); });
  if ($('brandLogoBtn')) {
    $('brandLogoBtn').addEventListener('click', () => { sfx.click(); AppNav.goHome(); });
  }

  // Filtro rápido por color en el Hub
  document.querySelectorAll('#hubView .lvl-filter-btn').forEach(b => {
    b.addEventListener('click', () => {
      sfx.click();
      AppNav.hubLevelFilter = b.dataset.filter;
      AppNav.renderHub();
    });
  });

  // Auto-lectura por voz para personas que no saben leer
  if ($('btnAutoRead')) {
    $('btnAutoRead').addEventListener('click', () => {
      AccessConfig.autoRead = !AccessConfig.autoRead;
      AccessConfig.save();
      sfx.click();
      AppNav.refreshAccessBar();
      if (AccessConfig.autoRead && AppNav.currentView === 'practiceView' && Practice.phase === 'question') {
        Practice.speakQuestionOnly();
      }
    });
  }

  // Accesibilidad sensorial y cognitiva
  $('btnCalmMode').addEventListener('click', () => {
    AccessConfig.calmMode = !AccessConfig.calmMode;
    AccessConfig.save();
    sfx.click();
    AppNav.refreshAccessBar();
    if (AppNav.currentView === 'levelSelectView') AppNav.renderLevelSelect();
  });

  $('btnEasyRead').addEventListener('click', () => {
    AccessConfig.easyRead = !AccessConfig.easyRead;
    AccessConfig.save();
    sfx.click();
    AppNav.refreshAccessBar();
  });

  if ($('btnDarkMode')) {
    $('btnDarkMode').addEventListener('click', () => {
      AccessConfig.darkMode = !AccessConfig.darkMode;
      AccessConfig.save();
      sfx.click();
      AppNav.refreshAccessBar();
    });
  }

  if ($('brandHomeBtn')) {
    $('brandHomeBtn').addEventListener('click', () => {
      sfx.click();
      AppNav.goHome();
    });
  }

  // Tienda simbólica (accesible desde estrella o avatar)
  $('btnOpenShop').addEventListener('click', () => AppNav.openShop('avatars'));
  if ($('btnMistakesNav')) {
    $('btnMistakesNav').addEventListener('click', () => AppNav.openMistakesView());
  }

  // Pato Ventura y acceso directo al Apartado de Errores en el Hub
  if ($('patoHubAvatarBtn')) {
    const speakPatoHub = () => {
      PatoVentura.quack();
      Rewards.unlockBadge('ventura_friend');
      const greet = PatoVentura.getHubGreeting();
      TTS.speak(tr(greet.text), $('patoHubSpeakBtn'), $('patoHubCard'));
    };
    $('patoHubAvatarBtn').addEventListener('click', speakPatoHub);
    $('patoHubSpeakBtn').addEventListener('click', speakPatoHub);
    $('patoOpenMistakesBtn').addEventListener('click', () => AppNav.openMistakesView());
    $('patoQuickExactBtn').addEventListener('click', () => Practice.startMistakeReview('exact'));
    $('patoQuickSimBtn').addEventListener('click', () => Practice.startMistakeReview('similar', null, 4));
  }

  // Controles de la vista dedicada #mistakesView (Apartado de Errores + URL)
  if ($('mistakesView')) {
    const speakHero = () => {
      PatoVentura.quack();
      Rewards.unlockBadge('ventura_friend');
      TTS.speak(`${$('mkHeroTitle').textContent}. ${$('mkHeroDesc').textContent}`, $('mkHeroSpeakBtn'), $('mkHeroCard'));
    };
    $('mkPatoAvatarBtn').addEventListener('click', speakHero);
    $('mkHeroSpeakBtn').addEventListener('click', speakHero);
    $('mkExactSpeakBtn').addEventListener('click', () => {
      TTS.speak(`${$('mkExactTitle').textContent}. ${$('mkExactDesc').textContent}`, $('mkExactSpeakBtn'));
    });
    $('mkSimSpeakBtn').addEventListener('click', () => {
      TTS.speak(`${$('mkSimTitle').textContent}. ${$('mkSimDesc').textContent}`, $('mkSimSpeakBtn'));
    });

    $('btnRevPlayExact').addEventListener('click', () => {
      const filtered = MistakeBank.getFiltered({ status: AppNav.mistakesStatusFilter, level: AppNav.mistakesLevelFilter });
      Practice.startMistakeReview('exact', filtered.length ? filtered : MistakeBank.items);
    });
    $('btnRevPlaySimilar').addEventListener('click', () => {
      const filtered = MistakeBank.getFiltered({ status: AppNav.mistakesStatusFilter, level: AppNav.mistakesLevelFilter });
      const src = filtered.length ? filtered : MistakeBank.items;
      Practice.startMistakeReview('similar', src, Math.max(4, src.length));
    });

    const copyUrlHelper = async (btnEl, urlStr) => {
      const okTxt = tr(L('✅ ¡URL copiada!', '✅ URLa kopiatuta!', '✅ URL copied!'));
      const origTxt = btnEl.textContent;
      try {
        await navigator.clipboard.writeText(urlStr);
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = urlStr;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        ta.remove();
      }
      sfx.ok();
      btnEl.textContent = okTxt;
      $('mkUrlPreview').textContent = urlStr;
      setTimeout(() => { btnEl.textContent = origTxt; }, 1900);
    };

    $('btnCopyMistakesUrl').addEventListener('click', () => {
      copyUrlHelper($('btnCopyMistakesUrl'), MistakeBank.buildShareableURL({ vista: 'errores' }));
    });
    $('btnCopyExactUrl').addEventListener('click', () => {
      copyUrlHelper($('btnCopyExactUrl'), MistakeBank.buildShareableURL({ vista: 'errores', jugar: 'mismos' }));
    });
    $('btnCopySimUrl').addEventListener('click', () => {
      copyUrlHelper($('btnCopySimUrl'), MistakeBank.buildShareableURL({ vista: 'errores', jugar: 'parecidos' }));
    });

    $('btnClearMastered').addEventListener('click', () => {
      sfx.click();
      MistakeBank.clearMastered();
      AppNav.renderMistakesView();
    });
    $('btnMistakesBackHub').addEventListener('click', () => {
      sfx.click();
      AppNav.goHome();
    });
  }
  if ($('topAvatarBtn')) {
    $('topAvatarBtn').addEventListener('click', () => AppNav.openShop('avatars'));
  }
  $('shopCloseBtn').addEventListener('click', () => AppNav.closeShop());
  $('shopTabAvatars').addEventListener('click', () => { sfx.click(); AppNav.shopTab = 'avatars'; AppNav.renderShop(); });
  $('shopTabThemes').addEventListener('click', () => { sfx.click(); AppNav.shopTab = 'themes'; AppNav.renderShop(); });
  $('shopTabBadges').addEventListener('click', () => { sfx.click(); AppNav.shopTab = 'badges'; AppNav.renderShop(); });

  // Modo Docente / Aula
  $('btnTeacherMode').addEventListener('click', () => AppNav.openTeacherModal('report'));
  $('teacherCloseBtn').addEventListener('click', () => AppNav.closeTeacherModal());
  $('tTabReport').addEventListener('click', () => { sfx.click(); AppNav.teacherTab = 'report'; AppNav.renderTeacherModal(); });
  if ($('tTabMonthly')) {
    $('tTabMonthly').addEventListener('click', () => { sfx.click(); AppNav.teacherTab = 'monthly'; AppNav.renderTeacherModal(); });
  }
  $('tTabCustom').addEventListener('click', () => { sfx.click(); AppNav.teacherTab = 'custom'; AppNav.renderTeacherModal(); });

  // Reto del Mes en Hub (voz + abrir selector de niveles + botón rápido al simulador)
  if ($('mcSpeakBtn')) {
    $('mcSpeakBtn').addEventListener('click', e => {
      e.stopPropagation();
      const mMeta = window.MonthlyRuntime.getActivePack().meta;
      TTS.speak(`${tr(mMeta.title)}. ${tr(mMeta.desc)}`, $('mcSpeakBtn'), $('monthlyBannerCard'));
    });
  }
  if ($('mcInfoArea')) {
    $('mcInfoArea').addEventListener('click', () => AppNav.openModuleLevels('monthly'));
  }
  if ($('mcOpenSimBtn')) {
    $('mcOpenSimBtn').addEventListener('click', e => {
      e.stopPropagation();
      AppNav.openTeacherModal('monthly');
    });
  }

  // Nivel personalizado en Hub
  $('hubCustomPlayBtn').addEventListener('click', () => Practice.start('custom', 'custom', false));

  $('crCardBtn').addEventListener('click', () => AppNav.openControlRoom());
  if ($('crSpeakCardBtn')) {
    $('crSpeakCardBtn').addEventListener('click', e => {
      e.stopPropagation();
      TTS.speak(`${tr(APP_TXT.crTitle)}. ${tr(APP_TXT.crDesc)}`, $('crSpeakCardBtn'), $('crBannerCard'));
    });
  }
  $('lvlBackHubBtn').addEventListener('click', () => { sfx.click(); AppNav.goHome(); });

  // Controles de Práctica (Voz para no lectores, Andamiaje, Pistas 2 pasos, Informe)
  $('prTtsBtn').addEventListener('click', () => Practice.speakQuestionOnly());
  $('prReadOptsBtn').addEventListener('click', () => Practice.speakQuestionAndOptions());
  $('prBtnNL').addEventListener('click', () => Practice.toggleManipDrawer('nl'));
  $('prBtnB10').addEventListener('click', () => Practice.toggleManipDrawer('b10'));
  $('prHintBtn').addEventListener('click', () => Practice.showHint());
  $('prNextBtn').addEventListener('click', () => { sfx.click(); Practice.advance(); });
  $('prExitLevelsBtn').addEventListener('click', () => {
    sfx.click();
    Practice.stopTimers();
    Practice.phase = 'idle';
    if (Practice.modId === 'custom') AppNav.goHome();
    else if (Practice.modId === 'mistakes_exact' || Practice.modId === 'mistakes_similar') AppNav.openMistakesView();
    else AppNav.openModuleLevels(Practice.modId);
  });

  $('prBtnReport').addEventListener('click', () => AppNav.openReportModal());
  $('prBtnRepeat').addEventListener('click', () => {
    if (Practice.modId === 'mistakes_exact') {
      Practice.startMistakeReview('exact', Practice.reviewSourceEntries);
    } else if (Practice.modId === 'mistakes_similar') {
      const cnt = Practice.reviewSourceEntries ? Math.max(4, Practice.reviewSourceEntries.length) : 4;
      Practice.startMistakeReview('similar', Practice.reviewSourceEntries, cnt);
    } else {
      Practice.start(Practice.modId, Practice.level, Practice.timedMode);
    }
  });
  $('prBtnNextLvl').addEventListener('click', () => {
    const nextLvl = Practice.level === 'bajo' ? 'medio' : 'alto';
    Practice.start(Practice.modId, nextLvl, Practice.timedMode);
  });
  $('prBtnLevels').addEventListener('click', () => AppNav.openModuleLevels(Practice.modId));
  $('prBtnHome').addEventListener('click', () => AppNav.goHome());

  ControlRoom.initEvents();

  onLangChange(() => {
    AppNav.refreshAccessBar();
    AppNav.refreshTopStars();
    if (AppNav.currentView === 'hubView') AppNav.renderHub();
    if (AppNav.currentView === 'levelSelectView') AppNav.renderLevelSelect();
    if (AppNav.currentView === 'mistakesView') AppNav.renderMistakesView();
    if (!$('shopModal').classList.contains('hidden')) AppNav.renderShop();
    if (!$('teacherModal').classList.contains('hidden')) AppNav.renderTeacherModal();
  });

  MistakeBank.load();

  // Leer estado inicial desde la URL (?errores=..., ?vista=errores / #errores, ?jugar=mismos|parecidos, ?lang=es|eu|en)
  const applyURLState = () => {
    try {
      if (typeof window === 'undefined' || !window.location) return false;
      const url = new URL(window.location.href);
      const qLang = url.searchParams.get('lang');
      if (qLang === 'es' || qLang === 'eu' || qLang === 'en') {
        setLang(qLang);
      }
      const errTok = url.searchParams.get('errores');
      if (errTok) {
        MistakeBank.loadFromURLToken(errTok);
      }
      const vista = url.searchParams.get('vista');
      const jugar = url.searchParams.get('jugar');
      const hash = (window.location.hash || '').toLowerCase();

      if ((jugar === 'mismos' || jugar === 'exact') && MistakeBank.items.length > 0) {
        AppNav.renderHub();
        ControlRoom.applyLang();
        Practice.startMistakeReview('exact');
        return true;
      }
      if ((jugar === 'parecidos' || jugar === 'similar') && MistakeBank.items.length > 0) {
        AppNav.renderHub();
        ControlRoom.applyLang();
        Practice.startMistakeReview('similar', null, Math.max(4, MistakeBank.items.length));
        return true;
      }
      if (vista === 'errores' || vista === 'repaso' || vista === 'mistakes' || hash === '#errores' || hash === '#repaso') {
        AppNav.renderHub();
        ControlRoom.applyLang();
        AppNav.openMistakesView();
        return true;
      }
    } catch (e) {}
    return false;
  };

  if (!applyURLState()) {
    AppNav.renderHub();
    ControlRoom.applyLang();
    MistakeBank.syncURL({ view: 'hubView' });
  }
}

document.addEventListener('DOMContentLoaded', initApp);
