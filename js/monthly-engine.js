'use strict';
/* ==========================================================================
   MOTOR DE CONTENIDO MENSUAL RENOVABLE (ES · EU · EN)
   Compatible con Navegador (window.MonthlyEngine) y con Node.js / GitHub Actions.
   Cada mes (YYYY-MM) genera un nuevo «Reto del Mes» en 3 niveles (Bajo, Medio, Alto),
   con pictogramas ARASAAC, lectura por voz para no lectores e insignia coleccionable.
   ========================================================================== */

(function (root) {
  function tri(es, eu, en) {
    return { es: String(es), eu: String(eu), en: String(en !== undefined ? en : es) };
  }

  // Generador pseudoaleatorio determinista (Mulberry32) a partir de semilla YYYYMM
  function createSeededRng(seedInt) {
    let a = (seedInt >>> 0) || 202611;
    return function nextFloat() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rngInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
  }

  function rngPick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function rngShuffle(rng, arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  const MONTH_THEMES = {
    1: {
      icon: '❄️',
      accent: '#38bdf8',
      monthName: tri('Enero', 'Urtarrila', 'January'),
      themeTitle: tri('Expedición Polar de Enero', 'Urtarrileko Espedizio Polarra', 'January Polar Expedition'),
      themeDesc: tri(
        'Retos de invierno recién renovados: suministros en el hielo, trineos y cálculo polar en Bajo, Medio y Alto.',
        'Berritutako neguko erronkak: izotzeko hornidurak, larak eta kalkulu polarra Maila Baxu, Ertain eta Altuan.',
        'Freshly renewed winter challenges: ice supplies, sleds, and polar math across Low, Medium, and High levels.'
      ),
      badgeIco: '❄️',
      favItem: 'estrella',
      storyItem: { esP: 'galletas', euS: 'gaileta', enP: 'cookies', id: 'galleta' },
      colors: ['azul', 'morado', 'verde']
    },
    2: {
      icon: '🎭',
      accent: '#f472b6',
      monthName: tri('Febrero', 'Otsaila', 'February'),
      themeTitle: tri('Festival de Carnaval Matemático', 'Inauterietako Matematika Jaialdia', 'Math Carnival Festival'),
      themeDesc: tri(
        'Collares de disfraces, globos de colores y comparsas con lectura por voz 🔊 y pictogramas.',
        'Mozorro-lepokoak, koloretako puxikak eta konpartsak ahotsarekin 🔊 eta piktogramekin.',
        'Costume necklaces, colorful balloons, and parade challenges with read-aloud 🔊 and pictograms.'
      ),
      badgeIco: '🎭',
      favItem: 'globo',
      storyItem: { esP: 'globos', euS: 'puxika', enP: 'balloons', id: 'globo' },
      colors: ['rosa', 'amarillo', 'morado']
    },
    3: {
      icon: '🌱',
      accent: '#4ade80',
      monthName: tri('Marzo', 'Martxoa', 'March'),
      themeTitle: tri('Despertar de Primavera', 'Udaberriaren Esnatzea', 'Spring Garden Awakening'),
      themeDesc: tri(
        'Huertos escolares, cestas de manzanas y series florales adaptadas por niveles.',
        'Eskola-baratzeak, sagar-saskiak eta lore-segidak mailaka egokituta.',
        'School gardens, apple baskets, and spring color patterns tailored to all three levels.'
      ),
      badgeIco: '🌱',
      favItem: 'manzana',
      storyItem: { esP: 'manzanas', euS: 'sagar', enP: 'apples', id: 'manzana' },
      colors: ['verde', 'amarillo', 'rosa']
    },
    4: {
      icon: '📚',
      accent: '#fbbf24',
      monthName: tri('Abril', 'Apirila', 'April'),
      themeTitle: tri('Mes del Libro y las Historias', 'Liburuaren eta Istorioen Hilabetea', 'Book & Story Month'),
      themeDesc: tri(
        'Bibliotecas, cuentos, cromos y acertijos narrados por voz para todos los lectores y no lectores.',
        'Liburutegiak, ipuinak, kromoak eta ahotsez kontatutako igarkizunak guztientzat.',
        'Libraries, storybooks, stickers, and read-aloud math tales for readers and non-readers alike.'
      ),
      badgeIco: '📚',
      favItem: 'estrella',
      storyItem: { esP: 'libros', euS: 'liburu', enP: 'books', id: 'estrella' },
      colors: ['amarillo', 'azul', 'rojo']
    },
    5: {
      icon: '🦋',
      accent: '#2dd4bf',
      monthName: tri('Mayo', 'Maiatza', 'May'),
      themeTitle: tri('Excursión a la Naturaleza', 'Naturarako Txangoa', 'Nature Field Trip'),
      themeDesc: tri(
        'Autobuses de excursión, meriendas compartidas y exploración al aire libre en tres niveles.',
        'Txangoko autobusak, askari partekatuak eta naturako esplorazioa hiru mailatan.',
        'Field-trip buses, shared snacks, and outdoor math adventures across three levels.'
      ),
      badgeIco: '🦋',
      favItem: 'manzana',
      storyItem: { esP: 'manzanas', euS: 'sagar', enP: 'apples', id: 'manzana' },
      colors: ['verde', 'naranja', 'azul']
    },
    6: {
      icon: '🌊',
      accent: '#38bdf8',
      monthName: tri('Junio', 'Ekaina', 'June'),
      themeTitle: tri('Aventura en el Acuario Marino', 'Itsas Akuarioko Abentura', 'Ocean Aquarium Adventure'),
      themeDesc: tri(
        'Peces de colores, corales y repartos marinos para cerrar el curso disfrutando.',
        'Koloretako arrainak, koralak eta itsas banaketak ikasturtea gozatuz amaitzeko.',
        'Colorful fish, coral patterns, and ocean sharing challenges to celebrate the start of summer.'
      ),
      badgeIco: '🐬',
      favItem: 'pez',
      storyItem: { esP: 'peces', euS: 'arrain', enP: 'fish', id: 'pez' },
      colors: ['azul', 'verde', 'naranja']
    },
    7: {
      icon: '☀️',
      accent: '#fb923c',
      monthName: tri('Julio', 'Uztaila', 'July'),
      themeTitle: tri('Campamento de Verano', 'Udako Kanpamentua', 'Summer Camp Challenge'),
      themeDesc: tri(
        'Juegos de agua, meriendas en equipo y retos refrescantes sin prisa.',
        'Ur-jolasak, taldeko askariak eta presarik gabeko erronka freskagarriak.',
        'Water games, team snacks, and refreshing math puzzles at your own pace.'
      ),
      badgeIco: '☀️',
      favItem: 'globo',
      storyItem: { esP: 'globos', euS: 'puxika', enP: 'balloons', id: 'globo' },
      colors: ['amarillo', 'naranja', 'azul']
    },
    8: {
      icon: '🚀',
      accent: '#a78bfa',
      monthName: tri('Agosto', 'Abuztua', 'August'),
      themeTitle: tri('Lluvia de Perseidas', 'Pertseiden Izar-jasak', 'Perseid Meteor Shower'),
      themeDesc: tri(
        'Cuenta estrellas fugaces, cohetes y constelaciones en las noches de verano.',
        'Zenbatu izar iheskorrak, suziriak eta konstelazioak udako gauetan.',
        'Count shooting stars, rockets, and constellations under the August sky.'
      ),
      badgeIco: '🌠',
      favItem: 'cohete',
      storyItem: { esP: 'galletas', euS: 'gaileta', enP: 'cookies', id: 'galleta' },
      colors: ['morado', 'amarillo', 'azul']
    },
    9: {
      icon: '🎒',
      accent: '#4ade80',
      monthName: tri('Septiembre', 'Iraila', 'September'),
      themeTitle: tri('Misión Vuelta al Cole', 'Eskolara Itzultzeko Misioa', 'Back-to-School Mission'),
      themeDesc: tri(
        'Estuches, lápices nuevos, autobuses escolares y retos suaves para arrancar con confianza.',
        'Estutxeak, arkatz berriak, eskola-autobusak eta konfiantzaz hasteko erronkak.',
        'Pencil cases, new pencils, school buses, and confidence-building challenges.'
      ),
      badgeIco: '🎒',
      favItem: 'manzana',
      storyItem: { esP: 'lápices', euS: 'arkatz', enP: 'pencils', id: 'estrella' },
      colors: ['rojo', 'azul', 'amarillo']
    },
    10: {
      icon: '🍂',
      accent: '#fb923c',
      monthName: tri('Octubre', 'Urria', 'October'),
      themeTitle: tri('Cosecha de Otoño', 'Udazkeneko Uzta', 'Autumn Harvest Quest'),
      themeDesc: tri(
        'Cestas de otoño, manzanas, galletas recién horneadas y patrones de hojas.',
        'Udazkeneko saskiak, sagarrak, labean egindako gailetak eta hosto-ereduak.',
        'Autumn baskets, apples, freshly baked cookies, and falling-leaf patterns.'
      ),
      badgeIco: '🍂',
      favItem: 'manzana',
      storyItem: { esP: 'manzanas', euS: 'sagar', enP: 'apples', id: 'manzana' },
      colors: ['naranja', 'amarillo', 'rojo']
    },
    11: {
      icon: '🔭',
      accent: '#4ff0e0',
      monthName: tri('Noviembre', 'Azaroa', 'November'),
      themeTitle: tri('Mes de la Ciencia y el Espacio', 'Zientziaren eta Espazioaren Hilabetea', 'Science & Space Month'),
      themeDesc: tri(
        'Cohetes, estrellas, laboratorios y experimentos matemáticos con voz 🔊 y pictogramas.',
        'Suziriak, izarrak, laborategiak eta matematika-esperimentuak ahotsarekin 🔊 eta piktogramekin.',
        'Rockets, stars, science labs, and math experiments with read-aloud 🔊 and pictograms.'
      ),
      badgeIco: '🔭',
      favItem: 'cohete',
      storyItem: { esP: 'galletas', euS: 'gaileta', enP: 'cookies', id: 'galleta' },
      colors: ['azul', 'morado', 'amarillo']
    },
    12: {
      icon: '🌟',
      accent: '#ffd93d',
      monthName: tri('Diciembre', 'Abendua', 'December'),
      themeTitle: tri('Luces de Invierno y Estrellas', 'Neguko Argiak eta Izarrak', 'Winter Lights & Stars'),
      themeDesc: tri(
        'Guirnaldas luminosas, cajas de regalo iguales y cuentos de invierno en tres niveles.',
        'Argi-girlandak, opari-kutxa berdinak eta neguko ipuinak hiru mailatan.',
        'Glowing garlands, equal gift boxes, and winter story challenges in three levels.'
      ),
      badgeIco: '🌟',
      favItem: 'estrella',
      storyItem: { esP: 'galletas', euS: 'gaileta', enP: 'cookies', id: 'estrella' },
      colors: ['rojo', 'verde', 'amarillo']
    }
  };

  function parsePeriod(periodStr) {
    const now = new Date();
    let year = now.getUTCFullYear();
    let month = now.getUTCMonth() + 1;
    if (typeof periodStr === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(periodStr.trim())) {
      const parts = periodStr.trim().split('-');
      year = parseInt(parts[0], 10);
      month = parseInt(parts[1], 10);
    }
    const period = `${year}-${String(month).padStart(2, '0')}`;
    const seed = year * 100 + month;
    return { year, month, period, seed };
  }

  function makeChoice(rng, textObj, correctObjOrNum, wrongList, extra) {
    const corr = (typeof correctObjOrNum === 'object' && correctObjOrNum !== null && 'es' in correctObjOrNum)
      ? correctObjOrNum
      : tri(correctObjOrNum, correctObjOrNum, correctObjOrNum);
    const pool = [ { lbl: corr, ok: true } ];
    const used = new Set([corr.es]);
    for (let i = 0; i < wrongList.length; i++) {
      const w = wrongList[i];
      const wObj = (typeof w === 'object' && w !== null && 'es' in w) ? w : tri(w, w, w);
      if (!used.has(wObj.es) && pool.length < 4) {
        used.add(wObj.es);
        pool.push({ lbl: wObj, ok: false });
      }
    }
    let fallbackDelta = 1;
    while (pool.length < 4) {
      const cand = tri(`${corr.es} (${fallbackDelta})`, `${corr.eu} (${fallbackDelta})`, `${corr.en} (${fallbackDelta})`);
      if (!used.has(cand.es)) {
        used.add(cand.es);
        pool.push({ lbl: cand, ok: false });
      }
      fallbackDelta++;
    }
    const sh = rngShuffle(rng, pool);
    return Object.assign({
      kind: 'choice',
      text: textObj,
      options: sh.map(x => x.lbl),
      answerIndex: sh.findIndex(x => x.ok),
      visual: null,
      visualData: null,
      helperNote: null,
      skillTag: 'reto_mensual',
      usePictos: false,
      colStartHint: false,
      manipPreset: null,
      hint: tri('Piensa paso a paso.', 'Pentsatu urratsez urrats.', 'Think step by step.'),
      explain: tri('', '', '')
    }, extra || {});
  }

  function nearWrongInts(rng, ans, span, minVal) {
    const out = [];
    const seen = new Set([ans]);
    let guard = 0;
    while (out.length < 3 && guard++ < 40) {
      const d = rngInt(rng, 1, span) * (rng() < 0.5 ? -1 : 1);
      const v = ans + d;
      if (v >= minVal && !seen.has(v)) {
        seen.add(v);
        out.push(v);
      }
    }
    while (out.length < 3) {
      const v = ans + out.length + 1;
      if (!seen.has(v)) { seen.add(v); out.push(v); }
    }
    return out;
  }

  const ITEM_NOUNS = {
    manzana:  { esP: 'manzanas', euS: 'sagar',   enP: 'apples' },
    estrella: { esP: 'estrellas', euS: 'izar',    enP: 'stars' },
    globo:    { esP: 'globos',   euS: 'puxika',  enP: 'balloons' },
    galleta:  { esP: 'galletas', euS: 'gaileta', enP: 'cookies' },
    pez:      { esP: 'peces',    euS: 'arrain',  enP: 'fish' },
    cohete:   { esP: 'cohetes',  euS: 'suziri',  enP: 'rockets' }
  };

  const COLOR_LABELS = {
    rojo:     tri('Rojo', 'Gorria', 'Red'),
    azul:     tri('Azul', 'Urdina', 'Blue'),
    amarillo: tri('Amarillo', 'Horia', 'Yellow'),
    verde:    tri('Verde', 'Berdea', 'Green'),
    morado:   tri('Morado', 'Morea', 'Purple'),
    naranja:  tri('Naranja', 'Laranja', 'Orange'),
    rosa:     tri('Rosa', 'Arrosa', 'Pink')
  };

  function buildMonthlyMetadata(periodStr) {
    const info = parsePeriod(periodStr);
    const th = MONTH_THEMES[info.month];
    const badgeId = `medal_${info.year}_${String(info.month).padStart(2, '0')}`;
    return {
      period: info.period,
      year: info.year,
      month: info.month,
      seed: info.seed,
      icon: th.icon,
      accent: th.accent,
      monthName: th.monthName,
      title: tri(
        `${th.icon} ${th.themeTitle.es} (${th.monthName.es} ${info.year})`,
        `${th.icon} ${th.themeTitle.eu} (${info.year}ko ${th.monthName.eu})`,
        `${th.icon} ${th.themeTitle.en} (${th.monthName.en} ${info.year})`
      ),
      shortTitle: th.themeTitle,
      desc: th.themeDesc,
      badge: {
        id: badgeId,
        ico: th.badgeIco,
        name: tri(
          `Medalla ${th.monthName.es} ${info.year}`,
          `${info.year}ko ${th.monthName.eu}ko Domina`,
          `${th.monthName.en} ${info.year} Medal`
        ),
        desc: tri(
          `Supera el Reto Mensual de ${th.monthName.es} ${info.year}.`,
          `Gainditu ${info.year}ko ${th.monthName.eu}ko Hileko Erronka.`,
          `Complete the ${th.monthName.en} ${info.year} Monthly Challenge.`
        )
      }
    };
  }

  // Genera las 24 actividades deterministas del mes (8 Bajo, 8 Medio, 8 Alto)
  function buildQuestionsForPeriod(periodStr) {
    const info = parsePeriod(periodStr);
    const th = MONTH_THEMES[info.month];
    const favNoun = ITEM_NOUNS[th.favItem] || ITEM_NOUNS.estrella;
    const stItem = th.storyItem;

    // Semillas separadas por nivel para total independencia
    const rngB = createSeededRng(info.seed * 13 + 1);
    const rngM = createSeededRng(info.seed * 17 + 2);
    const rngA = createSeededRng(info.seed * 23 + 3);

    /* ---------------- NIVEL BAJO (8 retos suaves con apoyo visual, voz y pictogramas) ---------------- */
    const bajo = [];

    // B1 & B2: Conteo visual táctil temático del mes
    for (let k = 0; k < 2; k++) {
      const n = rngInt(rngB, 3 + k * 2, 7 + k * 3);
      bajo.push(makeChoice(
        rngB,
        tri(
          `${th.icon} ¿Cuántos dibujos de ${favNoun.esP} hay en la misión de ${th.monthName.es}?`,
          `${th.icon} Zenbat ${favNoun.euS} daude ${th.monthName.eu}ko misioan?`,
          `${th.icon} How many ${favNoun.enP} are in the ${th.monthName.en} mission?`
        ),
        n,
        nearWrongInts(rngB, n, 3, 1),
        {
          skillTag: 'conteo_1_a_1',
          usePictos: true,
          helperNote: tri('👆 Toca cada dibujo para contarlo en voz alta', '👆 Ukitu marrazki bakoitza zenbatzeko', '👆 Tap each picture to count one by one'),
          visualData: { mode: 'tappable-items', items: Array(n).fill(th.favItem) },
          manipPreset: { a: n },
          hint: tri(`🔍 Toca uno a uno todos los dibujos hasta llegar a ${n}.`, `🔍 Ukitu banan-banan marrazki guztiak ${n} arte.`, `🔍 Tap every picture one by one up to ${n}.`),
          explain: tri(`Hay ${n} ${favNoun.esP}.`, `${n} ${favNoun.euS} daude.`, `There are ${n} ${favNoun.enP}.`)
        }
      ));
    }

    // B3: Serie de colores del mes (ABAB)
    {
      const cA = th.colors[0], cB = th.colors[1], cC = th.colors[2];
      const seq = [cA, cB, cA, cB, cA].map(c => ({ color: c, shape: 'circle', missing: false }));
      seq.push({ missing: true, answer: { color: cB, shape: 'circle' } });
      bajo.push({
        kind: 'series',
        layout: 'row',
        skillTag: 'patrones_simples',
        text: tri(
          `🎨 Guirnalda de ${th.monthName.es}: ¿qué color sigue en el patrón?`,
          `🎨 ${th.monthName.eu}ko girlanda: zein kolore doa jarraian?`,
          `🎨 ${th.monthName.en} garland: which color comes next in the pattern?`
        ),
        helperNote: tri('🎨 Toca un color y pulsa Comprobar', '🎨 Ukitu kolore bat eta sakatu Egiaztatu', '🎨 Tap a color and press Check'),
        sequence: seq,
        palette: [cA, cB, cC].map(c => ({ color: c, shape: 'circle', showShapeName: false })),
        correctLabel: COLOR_LABELS[cB],
        hint: tri(`🔍 Se alternan ${COLOR_LABELS[cA].es} y ${COLOR_LABELS[cB].es}.`, `🔍 ${COLOR_LABELS[cA].eu} eta ${COLOR_LABELS[cB].eu} txandakatzen dira.`, `🔍 It alternates ${COLOR_LABELS[cA].en} and ${COLOR_LABELS[cB].en}.`),
        explain: tri(`Sigue ${COLOR_LABELS[cB].es}.`, `Jarraian ${COLOR_LABELS[cB].eu} doa.`, `Next comes ${COLOR_LABELS[cB].en}.`)
      });
    }

    // B4 & B5: Sumas del mes hasta 15
    for (let k = 0; k < 2; k++) {
      const a = rngInt(rngB, 2 + k * 3, 6 + k * 3);
      const b = rngInt(rngB, 2, 6);
      const r = a + b;
      bajo.push(makeChoice(
        rngB,
        tri(`${th.icon} Suma mensual: ${a} + ${b} = ?`, `${th.icon} Hileko batuketa: ${a} + ${b} = ?`, `${th.icon} Monthly addition: ${a} + ${b} = ?`),
        r,
        nearWrongInts(rngB, r, 3, 1),
        {
          skillTag: 'sumas_basicas',
          manipPreset: { a, b, sign: '+' },
          hint: tri(`🔍 Sitúate en ${a} en la Recta Numérica y avanza +${b} saltos.`, `🔍 Kokatu ${a}n Zuzen Numerikoan eta aurreratu +${b} jauzi.`, `🔍 Start at ${a} on the Number Line and hop +${b} steps.`),
          explain: tri(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      ));
    }

    // B6: Resta suave del mes
    {
      const a = rngInt(rngB, 7, 14), b = rngInt(rngB, 2, 5), r = a - b;
      bajo.push(makeChoice(
        rngB,
        tri(`${th.icon} Resta mensual: ${a} − ${b} = ?`, `${th.icon} Hileko kenketa: ${a} − ${b} = ?`, `${th.icon} Monthly subtraction: ${a} − ${b} = ?`),
        r,
        nearWrongInts(rngB, r, 3, 0),
        {
          skillTag: 'restas_basicas',
          manipPreset: { a, b, sign: '−' },
          hint: tri(`🔍 Desde ${a}, retrocede ${b} pasos hacia la izquierda en la Recta.`, `🔍 ${a}tik, atzeratu ${b} pauso ezkerrera Zuzenean.`, `🔍 Start at ${a} and hop ${b} steps backward on the Number Line.`),
          explain: tri(`${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`)
        }
      ));
    }

    // B7 & B8: Problemas cotidianos del mes con pictogramas ARASAAC y audio prominente
    {
      const a = rngInt(rngB, 4, 8), b = rngInt(rngB, 2, 6), r = a + b;
      bajo.push(makeChoice(
        rngB,
        tri(
          `En la fiesta de ${th.monthName.es} tenemos ${a} ${stItem.esP} y traen ${b} ${stItem.esP} más.\n¿Cuántos tenemos ahora en total?`,
          `${th.monthName.eu}ko jaian ${a} ${stItem.euS} ditugu eta beste ${b} ${stItem.euS} ekarri dituzte.\nZenbat ditugu orain guztira?`,
          `At the ${th.monthName.en} party we have ${a} ${stItem.enP} and bring ${b} more ${stItem.enP}.\nHow many do we have in total?`
        ),
        tri(`${r} ${stItem.esP}`, `${r} ${stItem.euS}`, `${r} ${stItem.enP}`),
        [
          tri(`${Math.max(1, a - b)} ${stItem.esP}`, `${Math.max(1, a - b)} ${stItem.euS}`, `${Math.max(1, a - b)} ${stItem.enP}`),
          tri(`${r + 2} ${stItem.esP}`, `${r + 2} ${stItem.euS}`, `${r + 2} ${stItem.enP}`),
          tri(`${r + 1} ${stItem.esP}`, `${r + 1} ${stItem.euS}`, `${r + 1} ${stItem.enP}`)
        ],
        {
          skillTag: 'problemas_1_paso',
          usePictos: true,
          manipPreset: { a, b, sign: '+' },
          hint: tri(`🔍 Juntamos los dos grupos sumando: ${a} + ${b}.`, `🔍 Bi taldeak batuz elkartzen ditugu: ${a} + ${b}.`, `🔍 Put both groups together by adding: ${a} + ${b}.`),
          explain: tri(`${a} + ${b} = ${r} ${stItem.esP}.`, `${a} + ${b} = ${r} ${stItem.euS}.`, `${a} + ${b} = ${r} ${stItem.enP}.`)
        }
      ));
    }
    {
      const a = rngInt(rngB, 8, 13), b = rngInt(rngB, 2, 5), r = a - b;
      bajo.push(makeChoice(
        rngB,
        tri(
          `Para el taller de ${th.monthName.es} había ${a} globos preparados y se volaron ${b} globos.\n¿Cuántos globos quedan?`,
          `${th.monthName.eu}ko tailerrerako ${a} puxika zeuden prest eta ${b} puxika hegan joan dira.\nZenbat puxika geratzen dira?`,
          `For the ${th.monthName.en} workshop there were ${a} balloons ready and ${b} balloons flew away.\nHow many balloons are left?`
        ),
        tri(`${r} globos`, `${r} puxika`, `${r} balloons`),
        [
          tri(`${a + b} globos`, `${a + b} puxika`, `${a + b} balloons`),
          tri(`${r + 2} globos`, `${r + 2} puxika`, `${r + 2} balloons`),
          tri(`${Math.max(1, r - 1)} globos`, `${Math.max(1, r - 1)} puxika`, `${Math.max(1, r - 1)} balloons`)
        ],
        {
          skillTag: 'problemas_1_paso',
          usePictos: true,
          manipPreset: { a, b, sign: '−' },
          hint: tri(`🔍 Como se fueron ${b}, quedan menos. Restamos: ${a} − ${b}.`, `🔍 ${b} joan direnez, kendu: ${a} − ${b}.`, `🔍 Since ${b} flew away, subtract: ${a} − ${b}.`),
          explain: tri(`${a} − ${b} = ${r} globos.`, `${a} − ${b} = ${r} puxika.`, `${a} − ${b} = ${r} balloons.`)
        }
      ));
    }

    /* ---------------- NIVEL MEDIO (8 retos intermedios del mes) ---------------- */
    const medio = [];

    // M1: Salto numérico del mes
    {
      const step = rngPick(rngM, [2, 5, 10]);
      const start = rngInt(rngM, 2, 9) * step;
      const ans = start + step * 3;
      medio.push(makeChoice(
        rngM,
        tri(
          `${th.icon} Serie de ${th.monthName.es} (+${step}): ${start}, ${start + step}, ${start + step * 2}, [ ? ]`,
          `${th.icon} ${th.monthName.eu}ko segida (+${step}): ${start}, ${start + step}, ${start + step * 2}, [ ? ]`,
          `${th.icon} ${th.monthName.en} sequence (+${step}): ${start}, ${start + step}, ${start + step * 2}, [ ? ]`
        ),
        ans,
        [ans + step, ans - step, ans + 1],
        {
          skillTag: 'conteo_saltos',
          manipPreset: { a: start + step * 2, b: step, sign: '+' },
          hint: tri(`🔍 Suma +${step} cada vez: ${start + step * 2} + ${step}.`, `🔍 Gehitu +${step} aldi bakoitzean: ${start + step * 2} + ${step}.`, `🔍 Add +${step} each step: ${start + step * 2} + ${step}.`),
          explain: tri(`${start + step * 2} + ${step} = ${ans}.`, `${start + step * 2} + ${step} = ${ans}.`, `${start + step * 2} + ${step} = ${ans}.`)
        }
      ));
    }

    // M2: Suma de 2 cifras con llevada
    {
      const a = rngInt(rngM, 2, 5) * 10 + rngInt(rngM, 6, 9);
      const b = rngInt(rngM, 1, 3) * 10 + rngInt(rngM, 5, 8);
      const r = a + b;
      medio.push(makeChoice(
        rngM,
        tri(`${th.icon} Calcula la suma de ${th.monthName.es}: ${a} + ${b} = ?`, `${th.icon} Kalkulatu ${th.monthName.eu}ko batuketa: ${a} + ${b} = ?`, `${th.icon} Solve the ${th.monthName.en} addition: ${a} + ${b} = ?`),
        r,
        [r - 10, r + 10, r + 2],
        {
          skillTag: 'sumas_con_llevada',
          manipPreset: { a, b, sign: '+' },
          hint: tri(`🔍 En Bloques Base 10 junta las unidades azules (${a % 10}+${b % 10}) y cambia 10 azules por 1 barra roja.`, `🔍 Oinarri 10ean batu unitate urdinak (${a % 10}+${b % 10}) eta aldatu 10 urdin barra gorri 1ekin.`, `🔍 Add the blue ones (${a % 10}+${b % 10}) and trade 10 blue ones for 1 red ten-bar.`),
          explain: tri(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      ));
    }

    // M3: Resta de 2 cifras con llevada
    {
      const d1 = rngInt(rngM, 5, 8), u1 = rngInt(rngM, 1, 4);
      const d2 = rngInt(rngM, 1, d1 - 2), u2 = rngInt(rngM, u1 + 2, 9);
      const a = d1 * 10 + u1, b = d2 * 10 + u2, r = a - b;
      medio.push(makeChoice(
        rngM,
        tri(`${th.icon} Calcula la resta de ${th.monthName.es}: ${a} − ${b} = ?`, `${th.icon} Kalkulatu ${th.monthName.eu}ko kenketa: ${a} − ${b} = ?`, `${th.icon} Solve the ${th.monthName.en} subtraction: ${a} − ${b} = ?`),
        r,
        [r + 10, Math.max(1, r - 10), (d1 - d2) * 10 + (u2 - u1)],
        {
          skillTag: 'restas_con_llevada',
          manipPreset: { a, b, sign: '−' },
          hint: tri(`🔍 Cambia 1 barra roja de 10 por 10 unidades azules para poder restar ${10 + u1} − ${u2}.`, `🔍 Aldatu 10eko barra gorri 1 = 10 urdin, ${10 + u1} − ${u2} kentzeko.`, `🔍 Trade 1 red ten-bar for 10 blue ones so you can subtract ${10 + u1} − ${u2}.`),
          explain: tri(`${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`)
        }
      ));
    }

    // M4 & M5: Multiplicación y división exacta del mes
    {
      const f1 = rngInt(rngM, 3, 8), f2 = rngInt(rngM, 4, 9), prod = f1 * f2;
      medio.push(makeChoice(
        rngM,
        tri(`✖️ En ${th.monthName.es} preparamos ${f1} cajas con ${f2} ${stItem.esP} cada una. ¿Cuántos hay? (${f1} × ${f2})`,
            `✖️ ${th.monthName.eu}n ${f1} kutxa prestatu ditugu, bakoitzean ${f2} ${stItem.euS}. Zenbat daude? (${f1} × ${f2})`,
            `✖️ In ${th.monthName.en} we pack ${f1} boxes with ${f2} ${stItem.enP} each. How many in total? (${f1} × ${f2})`),
        prod,
        [f1 + f2, prod + f1, prod - f2],
        {
          skillTag: 'tablas_3_al_9',
          usePictos: true,
          hint: tri(`🔍 Multiplica ${f1} × ${f2}.`, `🔍 Biderkatu ${f1} × ${f2}.`, `🔍 Multiply ${f1} × ${f2}.`),
          explain: tri(`${f1} × ${f2} = ${prod}.`, `${f1} × ${f2} = ${prod}.`, `${f1} × ${f2} = ${prod}.`)
        }
      ));
    }
    {
      const kids = rngInt(rngM, 4, 8), each = rngInt(rngM, 4, 9), tot = kids * each;
      medio.push(makeChoice(
        rngM,
        tri(`➗ Repartimos ${tot} galletas en partes iguales entre ${kids} amigos (${tot} ÷ ${kids}). ¿Cuántas recibe cada uno?`,
            `➗ ${tot} gaileta zati berdinetan banatzen ditugu ${kids} lagunen artean (${tot} ÷ ${kids}). Zenbat bakoitzarentzat?`,
            `➗ We share ${tot} cookies equally among ${kids} friends (${tot} ÷ ${kids}). How many does each friend get?`),
        each,
        nearWrongInts(rngM, each, 3, 1),
        {
          skillTag: 'division_exacta',
          usePictos: true,
          hint: tri(`🔍 Busca en la tabla del ${kids}: ${kids} × [ ? ] = ${tot}.`, `🔍 Bilatu ${kids}ren taulan: ${kids} × [ ? ] = ${tot}.`, `🔍 Think of the ${kids} times table: ${kids} × [ ? ] = ${tot}.`),
          explain: tri(`${tot} ÷ ${kids} = ${each}.`, `${tot} ÷ ${kids} = ${each}.`, `${tot} ÷ ${kids} = ${each}.`)
        }
      ));
    }

    // M6: Patrón ABC del mes
    {
      const [cA, cB, cC] = th.colors;
      const base = [cA, cB, cC, cA, cB, cC];
      const hideAt = 4;
      const seq = base.map((c, idx) => idx === hideAt
        ? { missing: true, answer: { color: cB, shape: 'circle' } }
        : { color: c, shape: 'circle', missing: false });
      medio.push({
        kind: 'series',
        layout: 'row',
        skillTag: 'patrones_compuestos',
        text: tri(
          `🎨 Código cromático de ${th.monthName.es}: ¿qué ficha va en el hueco?`,
          `🎨 ${th.monthName.eu}ko kolore-kodea: zein fitxa doa hutsunean?`,
          `🎨 ${th.monthName.en} color code: which token belongs in the gap?`
        ),
        helperNote: tri('🎨 Pulsa la ficha correcta y dale a Comprobar', '🎨 Sakatu fitxa zuzena eta Egiaztatu', '🎨 Tap the right token and press Check'),
        sequence: seq,
        palette: [cA, cB, cC].map(c => ({ color: c, shape: 'circle', showShapeName: false })),
        correctLabel: COLOR_LABELS[cB],
        hint: tri(`🔍 Se repite el trío: ${COLOR_LABELS[cA].es} - ${COLOR_LABELS[cB].es} - ${COLOR_LABELS[cC].es}.`,
                  `🔍 Hirukotea errepikatzen da: ${COLOR_LABELS[cA].eu} - ${COLOR_LABELS[cB].eu} - ${COLOR_LABELS[cC].eu}.`,
                  `🔍 The trio repeats: ${COLOR_LABELS[cA].en} - ${COLOR_LABELS[cB].en} - ${COLOR_LABELS[cC].en}.`),
        explain: tri(`Faltaba ${COLOR_LABELS[cB].es}.`, `${COLOR_LABELS[cB].eu} falta zen.`, `The missing color was ${COLOR_LABELS[cB].en}.`)
      });
    }

    // M7 & M8: Problemas de 2 pasos del mes (euros y autobús)
    {
      const p1 = rngInt(rngM, 5, 9), p2 = rngInt(rngM, 4, 8), bill = 20;
      const spent = p1 + p2, chg = bill - spent;
      medio.push(makeChoice(
        rngM,
        tri(
          `En la feria de ${th.monthName.es} compras un libro de ${p1} € y cromos por ${p2} €. Pagas con un billete de ${bill} €.\n¿Cuántos euros te devuelven?`,
          `${th.monthName.eu}ko azokan ${p1} €-ko liburu bat eta ${p2} €-ko kromoak erosi dituzu. ${bill} €-ko billetearekin ordaindu duzu.\nZenbat euro itzuliko dizkizute?`,
          `At the ${th.monthName.en} fair you buy a book for ${p1} € and stickers for ${p2} €. You pay with a ${bill} € bill.\nHow many euros do you get back?`
        ),
        `${chg} €`,
        [`${spent} €`, `${bill - p1} €`, `${chg + 2} €`],
        {
          skillTag: 'problemas_2_pasos',
          usePictos: true,
          manipPreset: { a: bill, b: spent, sign: '−' },
          hint: tri(`🔍 Suma el gasto (${p1}+${p2}=${spent} €) y réstalo de ${bill} €.`, `🔍 Batu gastua (${p1}+${p2}=${spent} €) eta kendu ${bill} €-tik.`, `🔍 Add what you spent (${p1}+${p2}=${spent} €) and subtract from ${bill} €.`),
          explain: tri(`Gastas ${spent} € y te devuelven ${bill} − ${spent} = ${chg} €.`, `${spent} € gastatu eta ${bill} − ${spent} = ${chg} € itzuli.`, `You spend ${spent} €, so your change is ${bill} − ${spent} = ${chg} €.`)
        }
      ));
    }
    {
      const ini = rngInt(rngM, 24, 42), up = rngInt(rngM, 7, 15), down = rngInt(rngM, 5, 13);
      const r = ini + up - down;
      medio.push(makeChoice(
        rngM,
        tri(
          `En el autobús de ${th.monthName.es} viajan ${ini} personas. En la parada suben ${up} y bajan ${down}.\n¿Cuántas personas siguen en el autobús?`,
          `${th.monthName.eu}ko autobusean ${ini} lagun doaz. Geltokian ${up} igo eta ${down} jaitsi dira.\nZenbat lagun geratzen dira autobusean?`,
          `On the ${th.monthName.en} bus there are ${ini} people. At the stop, ${up} get on and ${down} get off.\nHow many people are on the bus now?`
        ),
        tri(`${r} personas`, `${r} lagun`, `${r} people`),
        [
          tri(`${ini - up + down} personas`, `${ini - up + down} lagun`, `${ini - up + down} people`),
          tri(`${r + 3} personas`, `${r + 3} lagun`, `${r + 3} people`),
          tri(`${ini + up + down} personas`, `${ini + up + down} lagun`, `${ini + up + down} people`)
        ],
        {
          skillTag: 'problemas_2_pasos',
          usePictos: true,
          manipPreset: { a: ini, b: up, sign: '+' },
          hint: tri(`🔍 Suma los que suben (${ini}+${up}=${ini + up}) y resta los que bajan (−${down}).`, `🔍 Batu igotzen direnak (${ini}+${up}=${ini + up}) eta kendu jaisten direnak (−${down}).`, `🔍 Add people getting on (${ini}+${up}=${ini + up}) and subtract people getting off (−${down}).`),
          explain: tri(`${ini} + ${up} − ${down} = ${r}.`, `${ini} + ${up} − ${down} = ${r}.`, `${ini} + ${up} − ${down} = ${r}.`)
        }
      ));
    }

    /* ---------------- NIVEL ALTO (8 retos avanzados del mes) ---------------- */
    const alto = [];

    // A1: Suma de 3 cifras del mes
    {
      const a = rngInt(rngA, 165, 485), b = rngInt(rngA, 145, 375), r = a + b;
      alto.push(makeChoice(
        rngA,
        tri(`${th.icon} Gran suma de ${th.monthName.es}: ${a} + ${b} = ?`, `${th.icon} ${th.monthName.eu}ko batuketa handia: ${a} + ${b} = ?`, `${th.icon} ${th.monthName.en} 3-digit addition: ${a} + ${b} = ?`),
        r,
        [r - 10, r + 10, r + 100],
        {
          skillTag: 'sumas_con_llevada',
          manipPreset: { a, b, sign: '+' },
          hint: tri(`🔍 Suma unidades (${a % 10}+${b % 10}), decenas y centenas.`, `🔍 Batu unitateak (${a % 10}+${b % 10}), hamarrekoak eta ehunekoak.`, `🔍 Add ones (${a % 10}+${b % 10}), tens, and hundreds.`),
          explain: tri(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      ));
    }

    // A2: Resta con ceros del mes
    {
      const a = rngPick(rngA, [400, 500, 600, 700, 504, 603]), b = rngInt(rngA, 138, a - 115), r = a - b;
      alto.push(makeChoice(
        rngA,
        tri(`${th.icon} Resta con ceros (${th.monthName.es}): ${a} − ${b} = ?`, `${th.icon} Zeroekin kenketa (${th.monthName.eu}): ${a} − ${b} = ?`, `${th.icon} Subtraction across zeros (${th.monthName.en}): ${a} − ${b} = ?`),
        r,
        [r + 10, r - 10, r + 100],
        {
          skillTag: 'restas_con_ceros',
          manipPreset: { a, b, sign: '−' },
          hint: tri(`🔍 Desagrupa 1 placa verde (100) en 10 barras rojas en Base 10.`, `🔍 Desegin plaka berde 1 (100) = 10 barra gorri Oinarri 10ean.`, `🔍 Trade 1 green hundred-flat for 10 red ten-bars in Base-10.`),
          explain: tri(`${a} − ${b} = ${r} (porque ${r} + ${b} = ${a}).`, `${a} − ${b} = ${r} (${r} + ${b} = ${a} baita).`, `${a} − ${b} = ${r} (check: ${r} + ${b} = ${a}).`)
        }
      ));
    }

    // A3: Multiplicación multi-cifra del mes
    {
      const a = rngInt(rngA, 24, 68), b = rngInt(rngA, 4, 8), r = a * b;
      alto.push(makeChoice(
        rngA,
        tri(`✖️ Reto de ${th.monthName.es}: ${a} × ${b} = ?`, `✖️ ${th.monthName.eu}ko erronka: ${a} × ${b} = ?`, `✖️ ${th.monthName.en} challenge: ${a} × ${b} = ?`),
        r,
        [r + b, r - 10, (Math.floor(a / 10) * 10 * b) + (a % 10)],
        {
          skillTag: 'mult_varias_cifras',
          hint: tri(`🔍 Separa ${a} en ${Math.floor(a / 10) * 10} + ${a % 10}: multiplica ambos por ${b} y suma.`,
                    `🔍 Banatu ${a} = ${Math.floor(a / 10) * 10} + ${a % 10}: biderkatu biak ${b}z eta batu.`,
                    `🔍 Split ${a} into ${Math.floor(a / 10) * 10} + ${a % 10}: multiply both by ${b} and add.`),
          explain: tri(`${a} × ${b} = ${r}.`, `${a} × ${b} = ${r}.`, `${a} × ${b} = ${r}.`)
        }
      ));
    }

    // A4: División con cociente y resto del mes
    {
      const d = rngInt(rngA, 5, 8), q = rngInt(rngA, 6, 11), rem = rngInt(rngA, 1, d - 1);
      const D = d * q + rem;
      alto.push(makeChoice(
        rngA,
        tri(`➗ En la división mensual ${D} ÷ ${d}, ¿cuál es el COCIENTE y el RESTO?`,
            `➗ ${D} ÷ ${d} hileko zatiketan, zein dira ZATIDURA eta HONDARRA?`,
            `➗ In the monthly division ${D} ÷ ${d}, what are the QUOTIENT and REMAINDER?`),
        tri(`Cociente ${q} y resto ${rem}`, `Zatidura ${q} eta hondarra ${rem}`, `Quotient ${q}, remainder ${rem}`),
        [
          tri(`Cociente ${q} y resto ${rem === 1 ? 2 : rem - 1}`, `Zatidura ${q} eta hondarra ${rem === 1 ? 2 : rem - 1}`, `Quotient ${q}, remainder ${rem === 1 ? 2 : rem - 1}`),
          tri(`Cociente ${q + 1} y resto 0`, `Zatidura ${q + 1} eta hondarra 0`, `Quotient ${q + 1}, remainder 0`),
          tri(`Cociente ${q - 1} y resto ${rem + d}`, `Zatidura ${q - 1} eta hondarra ${rem + d}`, `Quotient ${q - 1}, remainder ${rem + d}`)
        ],
        {
          skillTag: 'division_con_resto',
          type: 'estimate',
          hint: tri(`🔍 ${d} × ${q} = ${d * q}, y hasta ${D} sobran ${rem}.`, `🔍 ${d} × ${q} = ${d * q}, eta ${D} arte ${rem} geratzen dira.`, `🔍 ${d} × ${q} = ${d * q}, leaving a remainder of ${rem} to reach ${D}.`),
          explain: tri(`${D} = ${d} × ${q} + ${rem}.`, `${D} = ${d} × ${q} + ${rem}.`, `${D} = ${d} × ${q} + ${rem}.`)
        }
      ));
    }

    // A5: Serie doble atributo (color + forma) del mes
    {
      const [cA, cB, cC] = th.colors;
      const shs = ['circle', 'triangle', 'square'];
      const seq = [];
      for (let i = 0; i < 5; i++) {
        seq.push({ color: i % 2 === 0 ? cA : cB, shape: shs[i % 3], missing: false });
      }
      const ansTok = { color: cB, shape: shs[5 % 3], showShapeName: true };
      seq.push({ missing: true, answer: ansTok });
      const shapeNames = {
        circle:   tri('Círculo', 'Zirkulu', 'Circle'),
        triangle: tri('Triángulo', 'Triangelu', 'Triangle'),
        square:   tri('Cuadrado', 'Karratu', 'Square')
      };
      const ansLbl = tri(
        `${shapeNames[ansTok.shape].es} ${COLOR_LABELS[cB].es}`,
        `${shapeNames[ansTok.shape].eu} ${COLOR_LABELS[cB].eu}`,
        `${COLOR_LABELS[cB].en} ${shapeNames[ansTok.shape].en}`
      );
      alto.push({
        kind: 'series',
        layout: 'row',
        skillTag: 'doble_atributo_y_matrices',
        text: tri(
          `🔷 Doble patrón de ${th.monthName.es}: fíjate en el COLOR (de 2 en 2) y la FORMA (de 3 en 3).`,
          `🔷 ${th.monthName.eu}ko eredu bikoitza: begiratu KOLOREA (2naka) eta FORMA (3naka).`,
          `🔷 ${th.monthName.en} dual pattern: watch BOTH the COLOR (every 2) and SHAPE (every 3).`
        ),
        helperNote: tri('🎨 Elige la pieza con el color y la forma exactos', '🎨 Aukeratu kolore eta forma zuzeneko pieza', '🎨 Pick the token with the exact color and shape'),
        sequence: seq,
        palette: [
          ansTok,
          { color: cA, shape: ansTok.shape, showShapeName: true },
          { color: cB, shape: 'circle', showShapeName: true },
          { color: cC, shape: 'triangle', showShapeName: true }
        ],
        correctLabel: ansLbl,
        hint: tri(`🔍 El color alterna ${COLOR_LABELS[cA].es}/${COLOR_LABELS[cB].es} y la forma repite Círculo → Triángulo → Cuadrado.`,
                  `🔍 Koloreak ${COLOR_LABELS[cA].eu}/${COLOR_LABELS[cB].eu} txandakatzen du eta formak Zirkulu → Triangelu → Karratu.`,
                  `🔍 Color alternates ${COLOR_LABELS[cA].en}/${COLOR_LABELS[cB].en} and shape cycles Circle → Triangle → Square.`),
        explain: tri(`Toca ${ansLbl.es}.`, `${ansLbl.eu} dagokio.`, `Next is ${ansLbl.en}.`)
      });
    }

    // A6, A7 & A8: Problemas multietapa del mes (compras, autobuses con resto y dato trampa)
    {
      const nBook = rngInt(rngA, 3, 5), pBook = rngInt(rngA, 6, 9);
      const nPack = rngInt(rngA, 2, 4), pPack = rngInt(rngA, 3, 5);
      const spent = nBook * pBook + nPack * pPack;
      const bill = 50, chg = bill - spent;
      alto.push(makeChoice(
        rngA,
        tri(
          `Para el proyecto de ${th.monthName.es} compramos ${nBook} libros a ${pBook} € cada uno y ${nPack} sobres de cromos a ${pPack} € cada uno. Pagamos con ${bill} €.\n¿Cuánto dinero sobra?`,
          `${th.monthName.eu}ko proiekturako ${pBook} €-ko ${nBook} liburu eta ${pPack} €-ko ${nPack} kromo-zorro erosi ditugu. ${bill} €-rekin ordaindu dugu.\nZenbat diru geratzen da?`,
          `For the ${th.monthName.en} project we buy ${nBook} books at ${pBook} € each and ${nPack} sticker packs at ${pPack} € each. We pay with ${bill} €.\nHow much change is left?`
        ),
        `${chg} €`,
        [`${spent} €`, `${bill - nBook * pBook} €`, `${chg + 4} €`],
        {
          skillTag: 'problemas_multietapa',
          usePictos: true,
          manipPreset: { a: bill, b: spent, sign: '−' },
          hint: tri(`🔍 Libros: ${nBook}×${pBook}=${nBook * pBook} €. Cromos: ${nPack}×${pPack}=${nPack * pPack} €. Resta el total a ${bill} €.`,
                    `🔍 Liburuak: ${nBook}×${pBook}=${nBook * pBook} €. Kromoak: ${nPack}×${pPack}=${nPack * pPack} €. Kendu guztira ${bill} €-tik.`,
                    `🔍 Books: ${nBook}×${pBook}=${nBook * pBook} €. Stickers: ${nPack}×${pPack}=${nPack * pPack} €. Subtract total from ${bill} €.`),
          explain: tri(`Gasto: ${spent} €. Cambio: ${bill} − ${spent} = ${chg} €.`, `Gastua: ${spent} €. Itzulera: ${bill} − ${spent} = ${chg} €.`, `Total spent: ${spent} €. Change: ${bill} − ${spent} = ${chg} €.`)
        }
      ));
    }
    {
      const cap = rngPick(rngA, [30, 40, 50]);
      const full = rngInt(rngA, 2, 4);
      const rem = rngInt(rngA, 6, cap - 6);
      const kids = full * cap + rem;
      const needed = full + 1;
      alto.push(makeChoice(
        rngA,
        tri(
          `A la actividad de ${th.monthName.es} van ${kids} estudiantes. En cada autobús caben ${cap} plazas.\n¿Cuántos autobuses necesitamos para que vaya TODO el grupo?`,
          `${th.monthName.eu}ko jarduerara ${kids} ikasle doaz. Autobus bakoitzean ${cap} leku daude.\nZenbat autobus behar ditugu talde OSOA joateko?`,
          `${kids} students are going to the ${th.monthName.en} event. Each bus seats ${cap} students.\nHow many buses are needed so EVERYONE gets a seat?`
        ),
        tri(`${needed} autobuses`, `${needed} autobus`, `${needed} buses`),
        [
          tri(`${full} autobuses`, `${full} autobus`, `${full} buses`),
          tri(`${needed + 1} autobuses`, `${needed + 1} autobus`, `${needed + 1} buses`),
          tri(`${rem} autobuses`, `${rem} autobus`, `${rem} buses`)
        ],
        {
          skillTag: 'problemas_multietapa',
          usePictos: true,
          hint: tri(`🔍 Con ${full} autobuses van ${full * cap} estudiantes y sobran ${rem} que necesitan otro autobús.`,
                    `🔍 ${full} autobusekin ${full * cap} doaz eta beste ${rem} ikaslek beste autobus bat behar dute.`,
                    `🔍 ${full} buses carry ${full * cap} students, and the remaining ${rem} students need one more bus.`),
          explain: tri(`Hacen falta ${needed} autobuses.`, `${needed} autobus behar dira.`, `${needed} buses are needed.`)
        }
      ));
    }
    {
      const boxes = rngInt(rngA, 5, 8), perBox = rngPick(rngA, [12, 15, 20]), sold = rngInt(rngA, 20, 40), dayNum = rngInt(rngA, 3, 25);
      const made = boxes * perBox, left = made - sold;
      alto.push(makeChoice(
        rngA,
        tri(
          `El día ${dayNum} de ${th.monthName.es} preparamos ${boxes} cajas con ${perBox} galletas cada una y repartimos ${sold} galletas.\n¿Cuántas galletas quedan?`,
          `${th.monthName.eu}ren ${dayNum}ean ${boxes} kutxa prestatu ditugu, bakoitzean ${perBox} gailetarekin, eta ${sold} gaileta banatu ditugu.\nZenbat gaileta geratzen dira?`,
          `On ${th.monthName.en} ${dayNum}, we pack ${boxes} boxes with ${perBox} cookies each and hand out ${sold} cookies.\nHow many cookies are left?`
        ),
        tri(`${left} galletas`, `${left} gaileta`, `${left} cookies`),
        [
          tri(`${left + dayNum} galletas`, `${left + dayNum} gaileta`, `${left + dayNum} cookies`),
          tri(`${made} galletas`, `${made} gaileta`, `${made} cookies`),
          tri(`${Math.max(1, left - 5)} galletas`, `${Math.max(1, left - 5)} gaileta`, `${Math.max(1, left - 5)} cookies`)
        ],
        {
          skillTag: 'problemas_multietapa',
          usePictos: true,
          manipPreset: { a: made, b: sold, sign: '−' },
          hint: tri(`🔍 ¡Ojo! El día ${dayNum} es un dato que NO hace falta. Calcula ${boxes}×${perBox} y resta ${sold}.`,
                    `🔍 Kontuz! ${dayNum} eguna EZ da behar. Kalkulatu ${boxes}×${perBox} eta kendu ${sold}.`,
                    `🔍 Careful! Day ${dayNum} is EXTRA info. Multiply ${boxes}×${perBox} and subtract ${sold}.`),
          explain: tri(`${boxes}×${perBox}=${made}, y ${made}−${sold}=${left} galletas.`,
                       `${boxes}×${perBox}=${made}, eta ${made}−${sold}=${left} gaileta.`,
                       `${boxes}×${perBox}=${made}, and ${made}−${sold}=${left} cookies.`)
        }
      ));
    }

    return { bajo, medio, alto };
  }

  function buildFullPack(periodStr) {
    const meta = buildMonthlyMetadata(periodStr);
    const levels = buildQuestionsForPeriod(meta.period);
    return { meta, levels };
  }

  const api = {
    MONTH_THEMES,
    parsePeriod,
    buildMonthlyMetadata,
    buildQuestionsForPeriod,
    buildFullPack
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.MonthlyEngine = api;
    root.MonthlyRuntime = {
      overridePeriod: null,
      getCalendarPeriod() {
        const now = new Date();
        return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
      },
      getActivePeriod() {
        return this.overridePeriod || this.getCalendarPeriod();
      },
      setPreviewPeriod(p) {
        this.overridePeriod = p || null;
      },
      getActivePack() {
        const active = this.getActivePeriod();
        if (root.MONTHLY_STAMPED_PACK && root.MONTHLY_STAMPED_PERIOD === active) {
          return JSON.parse(JSON.stringify(root.MONTHLY_STAMPED_PACK));
        }
        return api.buildFullPack(active);
      }
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
