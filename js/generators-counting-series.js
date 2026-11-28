'use strict';
/* ==========================================================================
   GENERADORES CURRICULARES TRILINGÜES (ES · EU · EN) — PARTE 1:
   1. Contar con imágenes (Bajo, Medio, Alto)
   2. Contar sin imágenes (Bajo, Medio, Alto)
   3. Juegos de series con colores (Bajo, Medio, Alto)
   ========================================================================== */

window.CURRICULUM_GEN = window.CURRICULUM_GEN || {};

function trainHTML(arr) {
  return `<div class="num-train">` + arr.map((v, idx) => {
    const w = v === '?'
      ? `<div class="wagon mystery">?</div>`
      : `<div class="wagon">${v}</div>`;
    return idx < arr.length - 1 ? `${w}<span class="wagon-arrow">→</span>` : w;
  }).join('') + `</div>`;
}

function numberLineSVG(ticks, highlightIdx, jumpLabel = '') {
  const W = 440, H = 95, pad = 36;
  const stepX = (W - pad * 2) / (ticks.length - 1);
  let arcs = '';
  if (jumpLabel) {
    for (let i = 0; i < ticks.length - 1; i++) {
      const x1 = pad + i * stepX, x2 = pad + (i + 1) * stepX, mx = (x1 + x2) / 2;
      arcs += `<path d="M ${x1} 48 Q ${mx} 16 ${x2} 48" fill="none" stroke="#38bdf8" stroke-width="2.3" stroke-dasharray="4 3"/>`;
      if (i === 0) {
        arcs += `<text x="${mx}" y="19" fill="#f59e0b" font-size="13" font-weight="bold" text-anchor="middle">${jumpLabel}</text>`;
      }
    }
  }
  let marks = '';
  ticks.forEach((val, i) => {
    const x = pad + i * stepX;
    const isMyst = i === highlightIdx;
    marks += `<line x1="${x}" y1="44" x2="${x}" y2="60" stroke="${isMyst ? '#f59e0b' : '#64748b'}" stroke-width="${isMyst ? 4 : 2.5}"/>`;
    if (isMyst) {
      marks += `<rect x="${x - 20}" y="64" width="40" height="24" rx="6" fill="#ffd93d"/>
                <text x="${x}" y="81" fill="#1a1000" font-size="15" font-weight="900" text-anchor="middle">?</text>`;
    } else {
      marks += `<text x="${x}" y="80" fill="currentColor" font-size="14" font-weight="bold" text-anchor="middle">${val}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${H}" style="max-width:min(100%,28rem);height:auto;" xmlns="http://www.w3.org/2000/svg">
    <line x1="${pad - 14}" y1="52" x2="${W - pad + 14}" y2="52" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    ${arcs}${marks}
  </svg>`;
}

/* ==========================================================================
   1. CONTAR CON IMÁGENES (contar_img)
   ========================================================================== */
window.CURRICULUM_GEN.contar_img = {
  bajo: [
    () => {
      const it = pick(ITEMS);
      const n = rand(1, 10);
      return buildChoiceQuestion(
        L(`¿${it.esCuantos} hay?`, `Zenbat ${it.euStem} daude?`, `How many ${it.enPlural} are there?`),
        n,
        nearInts(n, 3, 1, 3),
        {
          skillTag: 'conteo_1_10',
          visualData: { mode: 'tappable-items', items: Array(n).fill(it.id) },
          helperNote: L('👆 ¡Toca cada dibujo para contarlo uno a uno!',
                        '👆 Ukitu irudi bakoitza banan-banan zenbatzeko!',
                        '👆 Tap each picture to count them one by one!'),
          hint: L(`🔍 Toca ${it.esArt} despacio diciendo 1, 2, 3… El último número que digas es el total (${n}).`,
                  `🔍 Ukitu ${it.euPlural} poliki 1, 2, 3… esanez. Esaten duzun azken zenbakia da guztizkoa (${n}).`,
                  `🔍 Tap the ${it.enPlural} slowly saying 1, 2, 3… The last number you say is the total (${n}).`),
          explain: L(`Al contar todos los dibujos uno por uno hay exactamente ${n} ${n === 1 ? it.esSing : it.esPlural}.`,
                     `Irudi guztiak banan-banan zenbatuta ${n} ${it.euStem} daude zehazki.`,
                     `Counting one by one, there ${n === 1 ? 'is' : 'are'} exactly ${n} ${n === 1 ? it.enSing : it.enPlural}.`)
        }
      );
    },
    () => {
      const it = pick(ITEMS);
      const n = rand(2, 9);
      return {
        kind: 'basket',
        skillTag: 'conteo_1_10',
        targetCount: n,
        maxCount: 10,
        itemId: it.id,
        text: L(`🧺 Pon exactamente ${n} ${it.esPlural} en la bandeja`,
                `🧺 Jarri zehazki ${n} ${it.euStem} erretiluan`,
                `🧺 Put exactly ${n} ${it.enPlural} on the tray`),
        helperNote: L('Pulsa ➕ hasta tener la cantidad pedida y luego pulsa Comprobar.',
                      'Sakatu ➕ eskatutako kopurua izan arte eta gero Egiaztatu.',
                      'Tap ➕ until you have the right amount, then tap Check.'),
        hint: L(`🔍 Ve añadiendo uno a uno mientras cuentas en voz alta hasta llegar a ${n}.`,
                `🔍 Gehitu banan-banan ozen zenbatuz ${n}ra iritsi arte.`,
                `🔍 Add one at a time while counting out loud up to ${n}.`),
        explain: L(`Había que colocar exactamente ${n} ${it.esPlural} en la bandeja.`,
                   `Erretiluan zehazki ${n} ${it.euStem} jarri behar ziren.`,
                   `You needed to place exactly ${n} ${it.enPlural} on the tray.`)
      };
    },
    () => {
      const it = pick(ITEMS);
      const n = rand(2, 8);
      const wrongs = nearInts(n, 3, 1, 2);
      const counts = shuffle([n, ...wrongs]);
      return {
        kind: 'visual-choice',
        skillTag: 'conteo_1_10',
        itemId: it.id,
        groups: counts.map(c => ({ count: c, itemId: it.id })),
        answerIndex: counts.indexOf(n),
        correctLabel: L(`${n} ${it.esPlural}`, `${n} ${it.euStem}`, `${n} ${it.enPlural}`),
        text: L(`👀 ¿En qué recuadro hay exactamente ${n} ${it.esPlural}?`,
                `👀 Zein laukitan daude zehazki ${n} ${it.euStem}?`,
                `👀 Which box has exactly ${n} ${it.enPlural}?`),
        hint: L(`🔍 Cuenta con el dedo los dibujos de cada recuadro y elige donde haya ${n}.`,
                `🔍 Zenbatu hatzarekin lauki bakoitzeko irudiak eta aukeratu ${n} dituena.`,
                `🔍 Count the pictures in each box with your finger and pick the one with ${n}.`),
        explain: L(`El recuadro correcto es el que contiene ${n} ${it.esPlural}.`,
                   `Lauki zuzena ${n} ${it.euStem} dituena da.`,
                   `The right box is the one containing ${n} ${it.enPlural}.`)
      };
    },
    () => {
      const it = pick(ITEMS);
      const n = rand(3, 10);
      return buildChoiceQuestion(
        L(`📋 Mira el tablero de 10 casillas. ¿${it.esCuantos} hay?`,
          `📋 Begiratu 10 laukiko taula. Zenbat ${it.euStem} daude?`,
          `📋 Look at the ten-frame. How many ${it.enPlural} are there?`),
        n,
        nearInts(n, 3, 1, 3),
        {
          skillTag: 'conteo_decenas',
          visualData: { mode: 'ten-frames', frames: [n], itemId: it.id },
          helperNote: L('💡 Una fila entera del tablero siempre tiene 5.',
                        '💡 Taulako errenkada oso batek beti 5 ditu.',
                        '💡 One full row on the ten-frame always holds 5.'),
          hint: n >= 5
            ? L(`🔍 La fila de arriba está llena (son 5) y abajo hay ${n - 5} más: 5 + ${n - 5} = ${n}.`,
                `🔍 Goiko errenkada beteta dago (5 dira) eta behean beste ${n - 5}: 5 + ${n - 5} = ${n}.`,
                `🔍 The top row is full (5) and there are ${n - 5} more below: 5 + ${n - 5} = ${n}.`)
            : L(`🔍 Cuenta las casillas ocupadas: hay ${n}.`,
                `🔍 Zenbatu betetako laukiak: ${n} daude.`,
                `🔍 Count the filled spaces: there are ${n}.`),
          explain: L(`En el tablero de 10 hay ${n} casillas con dibujo.`,
                     `10eko taulan irudia duten ${n} lauki daude.`,
                     `There are ${n} filled spaces in the ten-frame.`)
        }
      );
    }
  ],

  medio: [
    () => {
      const it = pick(ITEMS);
      const u = rand(1, 9);
      const n = 10 + u;
      return buildChoiceQuestion(
        L(`📋 ¿${it.esCuantos} hay en total entre los dos tableros de 10?`,
          `📋 Zenbat ${it.euStem} daude guztira 10eko bi taulen artean?`,
          `📋 How many ${it.enPlural} are there in total across both ten-frames?`),
        n,
        nearInts(n, 3, 10, 3),
        {
          skillTag: 'conteo_decenas',
          manipPreset: { a: n },
          visualData: { mode: 'ten-frames', frames: [10, u], itemId: it.id },
          helperNote: L('💡 ¡Un tablero lleno ya son 10! No hace falta contarlo desde 1.',
                        '💡 Taula bete bat jada 10 dira! Ez duzu 1etik zenbatu behar.',
                        '💡 One full ten-frame is already 10! No need to count from 1.'),
          hint: L(`🔍 El primer tablero está lleno (10) y el segundo tiene ${u}. 10 + ${u} = ${n}.`,
                  `🔍 Lehen taula beteta dago (10) eta bigarrenak ${u} ditu. 10 + ${u} = ${n}.`,
                  `🔍 The first frame is full (10) and the second has ${u}: 10 + ${u} = ${n}.`),
          explain: L(`1 decena completa (10) más ${u} sueltos son 10 + ${u} = ${n}.`,
                     `Hamarreko oso bat (10) gehi ${u} solte: 10 + ${u} = ${n}.`,
                     `1 full ten (10) plus ${u} ones equals 10 + ${u} = ${n}.`)
        }
      );
    },
    () => {
      const it = pick(ITEMS);
      const tens = rand(1, 2);
      const units = rand(2, 9);
      const n = tens * 10 + units;
      return buildChoiceQuestion(
        L(`📦 Cada caja guarda 10 ${it.esPlural}. ¿Cuántos hay en TOTAL contando los sueltos?`,
          `📦 Kutxa bakoitzak 10 ${it.euStem} ditu. Zenbat daude GUZTIRA solteak ere zenbatuta?`,
          `📦 Each box holds 10 ${it.enPlural}. How many are there IN TOTAL including the loose ones?`),
        n,
        [units * 10 + tens, n + 1, n - 1, n + 10],
        {
          skillTag: 'conteo_decenas',
          manipPreset: { a: n },
          visualData: { mode: 'bundles', tens, fives: 0, units, itemId: it.id },
          helperNote: L('👆 Puedes tocar los dibujos sueltos o abrir Bloques Base 10.',
                        '👆 Irudi solteak ukitu edo Oinarri 10eko blokeak ireki ditzakezu.',
                        '👆 Tap the loose pictures or open Base-10 Blocks.'),
          hint: L(`🔍 ${tens} caja(s) de 10 son ${tens * 10}. Ahora suma los ${units} sueltos: ${tens * 10} + ${units} = ${n}.`,
                  `🔍 10eko ${tens} kutxa ${tens * 10} dira. Orain batu ${units} solteak: ${tens * 10} + ${units} = ${n}.`,
                  `🔍 ${tens} box(es) of 10 make ${tens * 10}. Now add the ${units} loose ones: ${tens * 10} + ${units} = ${n}.`),
          explain: L(`${tens} × 10 = ${tens * 10} en cajas, más ${units} sueltos = ${n}.`,
                     `${tens} × 10 = ${tens * 10} kutxetan, gehi ${units} solte = ${n}.`,
                     `${tens} × 10 = ${tens * 10} in boxes, plus ${units} loose ones = ${n}.`)
        }
      );
    },
    () => {
      const it = pick(ITEMS);
      const goal = pick([10, 20]);
      const have = goal === 10 ? rand(3, 8) : rand(11, 18);
      const miss = goal - have;
      const frames = goal === 10 ? [have] : [10, have - 10];
      return buildChoiceQuestion(
        L(`🕳️ Hay ${have} ${it.esPlural}. ¿Cuántas casillas VACÍAS faltan para completar ${goal}?`,
          `🕳️ ${have} ${it.euStem} daude. Zenbat lauki HUTS falta dira ${goal} osatzeko?`,
          `🕳️ There are ${have} ${it.enPlural}. How many EMPTY spaces are left to make ${goal}?`),
        miss,
        nearInts(miss, 3, 1, 3),
        {
          skillTag: 'conteo_decenas',
          manipPreset: { a: have },
          visualData: { mode: 'ten-frames', frames, itemId: it.id },
          hint: L(`🔍 Cuenta los huecos vacíos con borde discontinuo en el tablero: faltan ${miss}.`,
                  `🔍 Zenbatu taulan hutsik dauden laukiak: ${miss} falta dira.`,
                  `🔍 Count the dashed empty spaces in the frame: ${miss} are left.`),
          explain: L(`De ${have} hasta ${goal} faltan ${miss} casillas (${have} + ${miss} = ${goal}).`,
                     `${have}tik ${goal}era ${miss} lauki falta dira (${have} + ${miss} = ${goal}).`,
                     `From ${have} up to ${goal}, there are ${miss} empty spaces (${have} + ${miss} = ${goal}).`)
        }
      );
    },
    () => {
      const [itA, itB] = shuffle(ITEMS).slice(0, 2);
      const a = rand(5, 9), b = rand(5, 9);
      const total = a + b;
      const mixed = [...Array(a).fill(itA.id), ...Array(b).fill(itB.id)];
      return buildChoiceQuestion(
        L(`🧮 ¿Cuántos dibujos hay en TOTAL juntando ${itA.esPlural} y ${itB.esPlural}?`,
          `🧮 Zenbat irudi daude GUZTIRA ${itA.euPlural} eta ${itB.euPlural} elkartuta?`,
          `🧮 How many pictures are there IN TOTAL counting both ${itA.enPlural} and ${itB.enPlural}?`),
        total,
        nearInts(total, 3, 2, 3),
        {
          skillTag: 'sumas_basicas',
          manipPreset: { a, b, sign: '+' },
          visualData: { mode: 'tappable-items', items: mixed },
          helperNote: L('👆 ¡Tócalos todos para contarlos sin perderte!',
                        '👆 Ukitu denak galdu gabe zenbatzeko!',
                        '👆 Tap every picture so you don\'t lose track!'),
          hint: L(`🔍 Hay ${a} ${itA.esPlural} y ${b} ${itB.esPlural}: ${a} + ${b} = ${total}.`,
                  `🔍 ${a} ${itA.euStem} eta ${b} ${itB.euStem} daude: ${a} + ${b} = ${total}.`,
                  `🔍 There are ${a} ${itA.enPlural} and ${b} ${itB.enPlural}: ${a} + ${b} = ${total}.`),
          explain: L(`En total hay ${a} + ${b} = ${total} figuras.`,
                     `Guztira ${a} + ${b} = ${total} irudi daude.`,
                     `In total there are ${a} + ${b} = ${total} pictures.`)
        }
      );
    }
  ],

  alto: [
    () => {
      const it = pick(ITEMS);
      const tens = rand(3, 7);
      const fives = rand(0, 1);
      const units = rand(1, 4);
      const total = tens * 10 + fives * 5 + units;
      return buildChoiceQuestion(
        L(`📦 Cuenta por grupos: cajas de 10, bandejas de 5 y sueltos. ¿${it.esCuantos} hay en total?`,
          `📦 Zenbatu taldeka: 10eko kutxak, 5eko erretiluak eta solteak. Zenbat ${it.euStem} daude guztira?`,
          `📦 Count by groups: boxes of 10, trays of 5, and loose ones. How many ${it.enPlural} in total?`),
        total,
        [total + 5, total - 10 > 0 ? total - 10 : total + 10, total + 2, total - 2],
        {
          skillTag: 'valor_posicional',
          manipPreset: { a: total },
          visualData: { mode: 'bundles', tens, fives, units, itemId: it.id },
          hint: L(`🔍 Cajas de 10: ${tens * 10}${fives ? ` · Bandeja de 5: +5` : ''} · Sueltos: +${units} → Total = ${total}.`,
                  `🔍 10eko kutxak: ${tens * 10}${fives ? ` · 5eko erretilua: +5` : ''} · Solteak: +${units} → Guztira = ${total}.`,
                  `🔍 Boxes of 10: ${tens * 10}${fives ? ` · Tray of 5: +5` : ''} · Loose: +${units} → Total = ${total}.`),
          explain: L(`${tens}×10 (${tens * 10}) ${fives ? '+ 5 ' : ''}+ ${units} = ${total}. Agrupar de 10 en 10 y de 5 en 5 permite contar rápido.`,
                     `${tens}×10 (${tens * 10}) ${fives ? '+ 5 ' : ''}+ ${units} = ${total}. 10eko eta 5eko taldeek azkar zenbatzen laguntzen dute.`,
                     `${tens}×10 (${tens * 10}) ${fives ? '+ 5 ' : ''}+ ${units} = ${total}. Grouping by 10s and 5s makes counting super fast.`)
        }
      );
    },
    () => {
      const [target, other1, other2] = shuffle(ITEMS).slice(0, 3);
      const nTarget = rand(6, 11);
      const nO1 = rand(4, 6);
      const nO2 = rand(3, 5);
      const scene = shuffle([
        ...Array(nTarget).fill(target.id),
        ...Array(nO1).fill(other1.id),
        ...Array(nO2).fill(other2.id)
      ]);
      return buildChoiceQuestion(
        L(`🔎 ¡Atención! Cuenta SOLO ${target.esArt.toUpperCase()} (ignora los demás dibujos). ¿${target.esCuantos} hay?`,
          `🔎 Adi! Zenbatu BAKARRIK ${target.euPlural.toUpperCase()} (ez zenbatu besteak). Zenbat ${target.euStem} daude?`,
          `🔎 Careful! Count ONLY THE ${target.enPlural.toUpperCase()} (ignore all other pictures). How many ${target.enPlural} are there?`),
        nTarget,
        [nTarget + nO1, nTarget + 1, nTarget - 1, nTarget + 2],
        {
          skillTag: 'atencion_selectiva',
          visualData: { mode: 'tappable-items', items: scene },
          helperNote: L(`👆 Toca únicamente ${target.esArt} para numerarlos.`,
                        `👆 Ukitu bakarrik ${target.euPlural} zenbatzeko.`,
                        `👆 Tap only the ${target.enPlural} to number them.`),
          hint: L(`🔍 No cuentes ${other1.esArt} ni ${other2.esArt}. Ve tocando solo cada ${target.esSing}.`,
                  `🔍 Ez zenbatu ${other1.euPlural} ezta ${other2.euPlural} ere. Ukitu bakarrik ${target.euStem} bakoitza.`,
                  `🔍 Ignore the ${other1.enPlural} and ${other2.enPlural}. Tap only each ${target.enSing}.`),
          explain: L(`Había exactamente ${nTarget} ${target.esPlural} (los otros ${nO1 + nO2} dibujos eran distractores).`,
                     `Zehazki ${nTarget} ${target.euStem} zeuden (beste ${nO1 + nO2} irudiak nahasteko ziren).`,
                     `There were exactly ${nTarget} ${target.enPlural} (the other ${nO1 + nO2} pictures were distractors).`)
        }
      );
    },
    () => {
      const c = rand(1, 3), d = rand(0, 6), u = rand(1, 8);
      const num = c * 100 + d * 10 + u;
      const wrong1 = c * 100 + u * 10 + d;
      const wrong2 = (c + 1) * 100 + d * 10 + u;
      return buildChoiceQuestion(
        L(`🧱 Observa los bloques Multibase (verdes=100, barras rojas=10, azules=1). ¿Qué número forman?`,
          `🧱 Begiratu Oinarri 10eko blokeak (berdeak=100, barra gorriak=10, urdinak=1). Zein zenbaki osatzen dute?`,
          `🧱 Look at the Base-10 blocks (green=100, red bars=10, blue=1). What number do they make?`),
        num,
        [wrong1 !== num ? wrong1 : num + 10, wrong2, num - 10],
        {
          skillTag: 'valor_posicional',
          manipPreset: { a: num },
          visualData: { mode: 'base10', hundreds: c, tens: d, units: u },
          hint: L(`🔍 Hay ${c} placa(s) verde(s) de 100 (${c * 100}), ${d} barra(s) roja(s) de 10 (${d * 10}) y ${u} unidad(es) azul(es): ${c * 100} + ${d * 10} + ${u}.`,
                  `🔍 100eko ${c} plaka berde (${c * 100}), 10eko ${d} barra gorri (${d * 10}) eta ${u} unitate urdin: ${c * 100} + ${d * 10} + ${u}.`,
                  `🔍 There are ${c} green hundred-flat(s) (${c * 100}), ${d} red ten-bar(s) (${d * 10}), and ${u} blue one(s): ${c * 100} + ${d * 10} + ${u}.`),
          explain: L(`${c} centenas + ${d} decenas + ${u} unidades = ${num}.`,
                     `${c} ehuneko + ${d} hamarreko + ${u} unitate = ${num}.`,
                     `${c} hundreds + ${d} tens + ${u} ones = ${num}.`)
        }
      );
    },
    () => {
      const it = pick(ITEMS);
      const packSize = pick([3, 4, 5, 6]);
      const packs = rand(4, 7);
      const loose = rand(1, packSize - 1);
      const total = packs * packSize + loose;
      return buildChoiceQuestion(
        L(`🎁 Hay ${packs} bandejas con ${packSize} ${it.esPlural} en cada una y ${loose} fuera. ¿Cuántos hay en total?`,
          `🎁 ${packs} erretilu daude, bakoitzean ${packSize} ${it.euStem} direla, eta ${loose} kanpoan. Zenbat daude guztira?`,
          `🎁 There are ${packs} trays with ${packSize} ${it.enPlural} each, plus ${loose} outside. How many in total?`),
        total,
        [packs * packSize, total + packSize, total - 1, total + 1],
        {
          skillTag: 'tablas_iniciales',
          visualData: { mode: 'equal-packs', packs, packSize, loose, itemId: it.id },
          hint: L(`🔍 Cuenta de ${packSize} en ${packSize} las ${packs} bandejas (${packs * packSize}) y suma los ${loose} sueltos.`,
                  `🔍 Zenbatu ${packSize}naka ${packs} erretiluak (${packs * packSize}) eta batu ${loose} solteak.`,
                  `🔍 Skip-count by ${packSize} for the ${packs} trays (${packs * packSize}) and add the ${loose} loose ones.`),
          explain: L(`${packs} × ${packSize} = ${packs * packSize} en bandejas, más ${loose} sueltos = ${total}.`,
                     `${packs} × ${packSize} = ${packs * packSize} erretiluetan, gehi ${loose} solte = ${total}.`,
                     `${packs} × ${packSize} = ${packs * packSize} on trays, plus ${loose} loose = ${total}.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   2. CONTAR SIN IMÁGENES (contar_num)
   ========================================================================== */
window.CURRICULUM_GEN.contar_num = {
  bajo: [
    () => {
      const start = rand(1, 15);
      const pos = rand(1, 3);
      const seq = [0, 1, 2, 3, 4].map(i => start + i);
      const ans = seq[pos];
      const shown = seq.map((v, i) => i === pos ? '?' : v);
      return buildChoiceQuestion(
        L('🚂 ¿Qué número falta en el tren de los números?',
          '🚂 Zein zenbaki falta da zenbakien trenean?',
          '🚂 Which number is missing on the number train?'),
        ans,
        nearInts(ans, 3, 0, 3),
        {
          skillTag: 'secuencias_numericas',
          manipPreset: { a: start },
          visual: LL(trainHTML(shown)),
          hint: L(`🔍 Vamos contando de 1 en 1: después del ${ans - 1} viene el ${ans}.`,
                  `🔍 Banan-banan goaz zenbatzen: ${ans - 1}ren ondoren ${ans} dator.`,
                  `🔍 Count by 1s: right after ${ans - 1} comes ${ans}.`),
          explain: L(`La serie avanza de 1 en 1: ${seq.join(' → ')}.`,
                     `Segida 1etik 1era doa: ${seq.join(' → ')}.`,
                     `The sequence counts up by 1: ${seq.join(' → ')}.`)
        }
      );
    },
    () => {
      const n = rand(2, 19);
      const after = Math.random() < 0.5;
      const ans = after ? n + 1 : n - 1;
      return buildChoiceQuestion(
        after
          ? L(`🔢 ¿Qué número va JUSTO DESPUÉS del ${n}?`, `🔢 Zein zenbaki doa ${n}ren ONDOREN?`, `🔢 Which number comes RIGHT AFTER ${n}?`)
          : L(`🔢 ¿Qué número va JUSTO ANTES del ${n}?`, `🔢 Zein zenbaki doa ${n}ren AURRETIK?`, `🔢 Which number comes RIGHT BEFORE ${n}?`),
        ans,
        [after ? n - 1 : n + 1, ans + 2, Math.max(0, ans - 2)],
        {
          skillTag: 'anterior_posterior',
          manipPreset: { a: n },
          visual: LL(trainHTML(after ? [n, '?'] : ['?', n])),
          hint: after
            ? L(`🔍 Mira la recta numérica desde ${n} y da 1 salto a la derecha (+1).`,
                `🔍 Begiratu zuzena ${n}tik eta egin jauzi 1 eskuinera (+1).`,
                `🔍 Look at ${n} on the number line and hop 1 step right (+1).`)
            : L(`🔍 Mira la recta numérica en el ${n} y da 1 salto atrás (−1).`,
                `🔍 Begiratu zuzena ${n}n eta egin jauzi 1 atzera (−1).`,
                `🔍 Look at ${n} on the number line and hop 1 step back (−1).`),
          explain: after
            ? L(`El número posterior a ${n} es ${n + 1}.`, `${n}ren ondorengo zenbakia ${n + 1} da.`, `The number right after ${n} is ${n + 1}.`)
            : L(`El número anterior a ${n} es ${n - 1}.`, `${n}ren aurreko zenbakia ${n - 1} da.`, `The number right before ${n} is ${n - 1}.`)
        }
      );
    },
    () => {
      const set = new Set();
      while (set.size < 4) set.add(rand(1, 20));
      const sorted = [...set].sort((a, b) => a - b);
      let pool = shuffle(sorted);
      if (pool.every((v, i) => v === sorted[i])) pool = [sorted[2], sorted[0], sorted[3], sorted[1]];
      return {
        kind: 'order',
        skillTag: 'ordenar_numeros',
        numbers: pool,
        correctOrder: sorted,
        text: L('📊 Ordena estos números de MENOR a MAYOR',
                '📊 Ordenatu zenbaki hauek TXIKIENETIK HANDIENERA',
                '📊 Put these numbers in order from SMALLEST to LARGEST'),
        helperNote: L('👆 Toca los números en orden para colocarlos en las casillas.',
                      '👆 Ukitu zenbakiak ordenan laukietan jartzeko.',
                      '👆 Tap the numbers in order to place them into the slots.'),
        hint: L(`🔍 Empieza por el más pequeño (${sorted[0]}) y termina en el más grande (${sorted[3]}).`,
                `🔍 Hasi txikienetik (${sorted[0]}) eta amaitu handienean (${sorted[3]}).`,
                `🔍 Start with the smallest (${sorted[0]}) and finish with the largest (${sorted[3]}).`),
        explain: L(`De menor a mayor: ${sorted.join(' < ')}.`,
                   `Txikienetik handienera: ${sorted.join(' < ')}.`,
                   `From smallest to largest: ${sorted.join(' < ')}.`)
      };
    },
    () => {
      const ans = rand(2, 19);
      return buildChoiceQuestion(
        L(`🎯 ¿Qué número está justo ENTRE el ${ans - 1} y el ${ans + 1}?`,
          `🎯 Zein zenbaki dago ${ans - 1} eta ${ans + 1} zenbakien ARTEAN?`,
          `🎯 Which number comes right BETWEEN ${ans - 1} and ${ans + 1}?`),
        ans,
        nearInts(ans, 3, 0, 3),
        {
          skillTag: 'anterior_posterior',
          manipPreset: { a: ans - 1 },
          visual: LL(trainHTML([ans - 1, '?', ans + 1])),
          hint: L(`🔍 ${ans - 1}, [ ? ], ${ans + 1}: uno más que ${ans - 1}.`,
                  `🔍 ${ans - 1}, [ ? ], ${ans + 1}: ${ans - 1} baino bat gehiago.`,
                  `🔍 ${ans - 1}, [ ? ], ${ans + 1}: one more than ${ans - 1}.`),
          explain: L(`Entre ${ans - 1} y ${ans + 1} va el ${ans}.`,
                     `${ans - 1} eta ${ans + 1} artean ${ans} doa.`,
                     `Between ${ans - 1} and ${ans + 1} is ${ans}.`)
        }
      );
    }
  ],

  medio: [
    () => {
      const step = pick([2, 5, 10]);
      const start = step === 2 ? rand(4, 38) * 2 : step === 5 ? rand(1, 14) * 5 : rand(1, 5) * 10;
      const ticks = [0, 1, 2, 3, 4].map(i => start + i * step);
      const idx = rand(1, 3);
      const ans = ticks[idx];
      return buildChoiceQuestion(
        L(`📏 Contamos de ${step} en ${step}. ¿Qué número falta en la recta?`,
          `📏 ${step}naka zenbatzen dugu. Zein zenbaki falta da zuzenean?`,
          `📏 Skip-counting by ${step}s: which number is missing on the line?`),
        ans,
        [ans + 1, ans - step + 1, ans + step, Math.max(0, ans - 2)],
        {
          skillTag: 'secuencias_numericas',
          manipPreset: { a: ticks[idx - 1] },
          visual: LL(numberLineSVG(ticks, idx, `+${step}`)),
          hint: L(`🔍 Cada salto suma +${step}: ${ticks[idx - 1]} + ${step} = ${ans}.`,
                  `🔍 Jauzi bakoitzak +${step} batzen du: ${ticks[idx - 1]} + ${step} = ${ans}.`,
                  `🔍 Each jump adds +${step}: ${ticks[idx - 1]} + ${step} = ${ans}.`),
          explain: L(`La serie salta de ${step} en ${step}: ${ticks.join(', ')}.`,
                     `Segidak ${step}naka egiten du jauzi: ${ticks.join(', ')}.`,
                     `The sequence jumps by ${step}s: ${ticks.join(', ')}.`)
        }
      );
    },
    () => {
      const step = pick([1, 2, 5, 10]);
      const start = rand(45, 95);
      const seq = [0, 1, 2, 3, 4].map(i => start - i * step);
      const idx = rand(2, 4);
      const ans = seq[idx];
      return buildChoiceQuestion(
        L(`⏪ Cuenta HACIA ATRÁS. ¿Qué número sigue en la serie?`,
          `⏪ Zenbatu ATZERANTZ. Zein zenbaki dator segidan?`,
          `⏪ Count BACKWARD. Which number comes next?`),
        ans,
        [ans + step * 2, Math.max(0, ans - 1), ans + 2, ans + step],
        {
          skillTag: 'secuencias_numericas',
          manipPreset: { a: seq[idx - 1] },
          visual: LL(trainHTML(seq.map((v, i) => i === idx ? '?' : v))),
          hint: L(`🔍 Vamos restando ${step} cada vez: ${seq[idx - 1]} − ${step} = ${ans}.`,
                  `🔍 Aldi bakoitzean ${step} kentzen dugu: ${seq[idx - 1]} − ${step} = ${ans}.`,
                  `🔍 Subtract ${step} each time: ${seq[idx - 1]} − ${step} = ${ans}.`),
          explain: L(`Al contar hacia atrás de ${step} en ${step}: ${seq.join(' → ')}.`,
                     `Atzerantz ${step}naka zenbatzean: ${seq.join(' → ')}.`,
                     `Counting backward by ${step}s: ${seq.join(' → ')}.`)
        }
      );
    },
    () => {
      const asc = Math.random() < 0.5;
      const d1 = rand(2, 8), d2 = d1 === 5 ? 7 : 5;
      const set = new Set([d1 * 10 + d2, d2 * 10 + d1]);
      while (set.size < 4) set.add(rand(12, 98));
      const sorted = [...set].sort((a, b) => asc ? a - b : b - a);
      let pool = shuffle(sorted);
      if (pool.every((v, i) => v === sorted[i])) pool = [sorted[1], sorted[3], sorted[0], sorted[2]];
      return {
        kind: 'order',
        skillTag: 'ordenar_numeros',
        numbers: pool,
        correctOrder: sorted,
        text: asc
          ? L('📊 Ordena de MENOR a MAYOR (fíjate bien en las decenas)',
              '📊 Ordenatu TXIKIENETIK HANDIENERA (begiratu hamarrekoei)',
              '📊 Order from SMALLEST to LARGEST (check the tens digit first)')
          : L('📊 Ordena de MAYOR a MENOR (empieza por el más grande)',
              '📊 Ordenatu HANDIENETIK TXIKIENERA (hasi handienetik)',
              '📊 Order from LARGEST to SMALLEST (start with the biggest)'),
        helperNote: L('👆 Toca las tarjetas en el orden correcto.',
                      '👆 Ukitu txartelak ordena zuzenean.',
                      '👆 Tap the tiles in the right order.'),
        hint: L(`🔍 Compara primero la cifra de las DECENAS (barras rojas). El primero debe ser ${sorted[0]}.`,
                `🔍 Konparatu lehenik HAMARREKOEN zifra (barra gorriak). Lehenengoa ${sorted[0]} izan behar da.`,
                `🔍 Compare the TENS digit (red bars) first. The first number should be ${sorted[0]}.`),
        explain: L(`Orden correcto: ${sorted.join(asc ? ' < ' : ' > ')}.`,
                   `Ordena zuzena: ${sorted.join(asc ? ' < ' : ' > ')}.`,
                   `Right order: ${sorted.join(asc ? ' < ' : ' > ')}.`)
      };
    },
    () => {
      const dec = rand(2, 9) * 10;
      const askPrev = Math.random() < 0.5;
      const base = askPrev ? dec : dec - 1;
      const ans = askPrev ? dec - 1 : dec;
      return buildChoiceQuestion(
        askPrev
          ? L(`🔢 ¿Cuál es el número ANTERIOR a ${base}?`, `🔢 Zein da ${base}ren AURREKO zenbakia?`, `🔢 What number comes BEFORE ${base}?`)
          : L(`🔢 ¿Cuál es el número POSTERIOR a ${base}?`, `🔢 Zein da ${base}ren ONDORENGO zenbakia?`, `🔢 What number comes AFTER ${base}?`),
        ans,
        [askPrev ? base - 10 : base + 10, askPrev ? base + 1 : base - 9, ans + 2],
        {
          skillTag: 'anterior_posterior',
          manipPreset: { a: base },
          visual: LL(trainHTML([base - 1, base, base + 1].map(v => v === ans ? '?' : v))),
          hint: L(`🔍 ¡Cuidado con el cambio de decena! Usa la recta numérica situada en ${base}.`,
                  `🔍 Kontuz hamarreko aldaketarekin! Erabili ${base} zenbakian kokatutako zuzena.`,
                  `🔍 Watch out when crossing a ten! Check ${base} on the number line.`),
          explain: L(`La secuencia es ${dec - 2}, ${dec - 1}, ${dec}, ${dec + 1}.`,
                     `Segida hau da: ${dec - 2}, ${dec - 1}, ${dec}, ${dec + 1}.`,
                     `The sequence goes ${dec - 2}, ${dec - 1}, ${dec}, ${dec + 1}.`)
        }
      );
    }
  ],

  alto: [
    () => {
      const step = pick([3, 4, 6, 15, 25, 50, 100]);
      const forward = Math.random() < 0.6;
      const start = step >= 25 ? rand(3, 12) * step : rand(100, 500);
      const ticks = [0, 1, 2, 3, 4].map(i => forward ? start + i * step : start - i * step);
      const idx = rand(2, 4);
      const ans = ticks[idx];
      return buildChoiceQuestion(
        L(`🚀 Descifra el salto de la serie y encuentra el número oculto:`,
          `🚀 Asmatu segidaren jauzia eta aurkitu ezkutuko zenbakia:`,
          `🚀 Find the jump rule and discover the hidden number:`),
        ans,
        [ans + (forward ? 10 : -10), ans + step, ans - (step > 2 ? 2 : 1)],
        {
          skillTag: 'secuencias_numericas',
          visual: LL(numberLineSVG(ticks, idx, (forward ? '+' : '−') + step)),
          hint: L(`🔍 Mira los dos primeros números (${ticks[0]} y ${ticks[1]}): la regla es ${forward ? '+' : '−'}${step}.`,
                  `🔍 Begiratu lehen bi zenbakiak (${ticks[0]} eta ${ticks[1]}): erregela ${forward ? '+' : '−'}${step} da.`,
                  `🔍 Compare the first two numbers (${ticks[0]} and ${ticks[1]}): the rule is ${forward ? '+' : '−'}${step}.`),
          explain: L(`Cada paso cambia en ${forward ? '+' : '−'}${step}: ${ticks.join(' → ')}.`,
                     `Urrats bakoitza ${forward ? '+' : '−'}${step} aldatzen da: ${ticks.join(' → ')}.`,
                     `Each step changes by ${forward ? '+' : '−'}${step}: ${ticks.join(' → ')}.`)
        }
      );
    },
    () => {
      const c = rand(2, 9), d = pick([0, 0, rand(1, 8)]), u = rand(1, 9);
      const extraTen = Math.random() < 0.4;
      if (!extraTen) {
        const ans = c * 100 + d * 10 + u;
        const w1 = c * 100 + u * 10 + d;
        const w2 = d === 0 ? c * 10 + u : d * 100 + c * 10 + u;
        return buildChoiceQuestion(
          L(`🧩 ¿Qué número tiene ${c} centenas, ${d} decenas y ${u} unidades?`,
            `🧩 Zein zenbakik ditu ${c} ehuneko, ${d} hamarreko eta ${u} unitate?`,
            `🧩 Which number has ${c} hundreds, ${d} tens, and ${u} ones?`),
          ans,
          [w1 !== ans ? w1 : ans + 10, w2 !== ans ? w2 : ans + 100, ans + 1],
          {
            skillTag: 'valor_posicional',
            manipPreset: { a: ans },
            hint: L(`🔍 Abre Bloques Base 10: ${c} placas verdes (${c * 100}), ${d} barras rojas (${d * 10}) y ${u} azules (${u}).`,
                    `🔍 Ireki Oinarri 10eko blokeak: ${c} plaka berde (${c * 100}), ${d} barra gorri (${d * 10}) eta ${u} urdin (${u}).`,
                    `🔍 Open Base-10 Blocks: ${c} green flats (${c * 100}), ${d} red bars (${d * 10}), and ${u} blue ones (${u}).`),
            explain: L(`${c}C + ${d}D + ${u}U = ${c * 100} + ${d * 10} + ${u} = ${ans}.`,
                       `${c}E + ${d}H + ${u}U = ${c * 100} + ${d * 10} + ${u} = ${ans}.`,
                       `${c}H + ${d}T + ${u}O = ${c * 100} + ${d * 10} + ${u} = ${ans}.`)
          }
        );
      }
      const base = c * 100 + 90 + u;
      const ans = base + 10;
      return buildChoiceQuestion(
        L(`🧩 Si al número ${base} le sumamos 1 DECENA más, ¿qué número obtenemos?`,
          `🧩 ${base} zenbakiari HAMARREKO 1 gehitzen badiogu, zein zenbaki lortzen dugu?`,
          `🧩 If we add 1 more TEN to ${base}, what number do we get?`),
        ans,
        [base + 1, base + 100, c * 100 + u],
        {
          skillTag: 'valor_posicional',
          manipPreset: { a: base },
          hint: L(`🔍 En Bloques Base 10: 9 barras rojas + 1 barra roja = 10 barras rojas → se agrupan en 1 placa verde más.`,
                  `🔍 Oinarri 10eko blokeetan: 9 barra gorri + 1 = 10 barra gorri → plaka berde 1 gehiago osatzen dute.`,
                  `🔍 In Base-10 Blocks: 9 red bars + 1 red bar = 10 red bars → regroup into 1 more green hundred-flat.`),
          explain: L(`${base} + 10 = ${ans}. Al tener 9 decenas y sumar 1 más, pasamos a la siguiente centena.`,
                     `${base} + 10 = ${ans}. 9 hamarreko izanda 1 gehitzean, hurrengo ehunekora pasatzen gara.`,
                     `${base} + 10 = ${ans}. Adding 1 ten to 9 tens regroups into the next hundred.`)
        }
      );
    },
    () => {
      const a = rand(2, 5), b = rand(6, 9), z = 0;
      const candidates = shuffle([
        a * 100 + z * 10 + b,
        a * 100 + b * 10 + z,
        b * 100 + z * 10 + a,
        b * 100 + a * 10 + z,
        a * 100 + a * 10 + b
      ]);
      const asc = Math.random() < 0.5;
      const sorted = [...candidates].sort((x, y) => asc ? x - y : y - x);
      let pool = shuffle(sorted);
      if (pool.every((v, i) => v === sorted[i])) pool.reverse();
      return {
        kind: 'order',
        skillTag: 'ordenar_numeros',
        numbers: pool,
        correctOrder: sorted,
        text: asc
          ? L('📊 Ordena estos 5 números de MENOR a MAYOR',
              '📊 Ordenatu 5 zenbaki hauek TXIKIENETIK HANDIENERA',
              '📊 Order these 5 numbers from SMALLEST to LARGEST')
          : L('📊 Ordena estos 5 números de MAYOR a MENOR',
              '📊 Ordenatu 5 zenbaki hauek HANDIENETIK TXIKIENERA',
              '📊 Order these 5 numbers from LARGEST to SMALLEST'),
        helperNote: L('👆 ¡Fíjate primero en las centenas, luego en las decenas y por último en las unidades!',
                      '👆 Begiratu lehenik ehunekoei, gero hamarrekoei eta azkenik unitateei!',
                      '👆 Check hundreds first, then tens, and finally ones!'),
        hint: L(`🔍 El primer número debe ser ${sorted[0]} y el último ${sorted[4]}.`,
                `🔍 Lehen zenbakia ${sorted[0]} izan behar da eta azkena ${sorted[4]}.`,
                `🔍 The first number should be ${sorted[0]} and the last one ${sorted[4]}.`),
        explain: L(`Orden correcto: ${sorted.join(asc ? ' < ' : ' > ')}.`,
                   `Ordena zuzena: ${sorted.join(asc ? ' < ' : ' > ')}.`,
                   `Correct order: ${sorted.join(asc ? ' < ' : ' > ')}.`)
      };
    }
  ]
};

/* ==========================================================================
   3. JUEGOS DE SERIES CON COLORES (series_colores)
   ========================================================================== */
window.CURRICULUM_GEN.series_colores = {
  bajo: [
    () => {
      const picked = shuffle(SERIES_COLORS).slice(0, 4);
      const [A, B, C, D] = picked;
      const patType = pick(['AB', 'AAB', 'ABB']);
      const unit = patType === 'AB' ? [A, B] : patType === 'AAB' ? [A, A, B] : [A, B, B];
      const len = 6;
      const full = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
      const ans = full[len - 1];
      const seq = full.map((col, i) => i === len - 1
        ? { missing: true, answer: { color: col.id, shape: 'circle' } }
        : { color: col.id, shape: 'circle' }
      );
      const palette = shuffle([A, B, C, D]).map(col => ({ color: col.id, shape: 'circle' }));
      return {
        kind: 'series',
        skillTag: 'series_colores',
        layout: 'row',
        sequence: seq,
        palette,
        correctLabel: ans.name,
        text: L('🎨 ¿Qué color sigue en la serie?',
                '🎨 Zein kolore dator segidan?',
                '🎨 Which color comes next in the pattern?'),
        helperNote: L('👆 Toca un color de abajo para colocarlo en la casilla [ ? ] y pulsa Comprobar.',
                      '👆 Ukitu beheko kolore bat [ ? ] laukian jartzeko eta sakatu Egiaztatu.',
                      '👆 Tap a color below to fill the [ ? ] slot, then tap Check.'),
        hint: L(`🔍 Di los colores en voz alta: el bloque que se repite es «${unit.map(u => u.name.es).join(' - ')}».`,
                `🔍 Esan koloreak ozen: errepikatzen den multzoa «${unit.map(u => u.name.eu).join(' - ')}» da.`,
                `🔍 Say the colors out loud: the repeating core is "${unit.map(u => u.name.en).join(' - ')}".`),
        explain: L(`El patrón es ${unit.map(u => u.name.es).join(' - ')}, por eso tocaba el color ${ans.name.es}.`,
                   `Patroia ${unit.map(u => u.name.eu).join(' - ')} da; beraz, ${ans.name.eu} kolorea zegokion.`,
                   `The pattern is ${unit.map(u => u.name.en).join(' - ')}, so ${ans.name.en} comes next.`)
      };
    }
  ],

  medio: [
    () => {
      const picked = shuffle(SERIES_COLORS).slice(0, 4);
      const [A, B, C, D] = picked;
      const patType = pick(['ABC', 'AABB', 'ABAC']);
      const unit = patType === 'ABC' ? [A, B, C] : patType === 'AABB' ? [A, A, B, B] : [A, B, A, C];
      const len = 8;
      const full = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
      const missIdx = pick([3, 4, 5, 7]);
      const ans = full[missIdx];
      const seq = full.map((col, i) => i === missIdx
        ? { missing: true, answer: { color: col.id, shape: 'circle' } }
        : { color: col.id, shape: 'circle' }
      );
      const palette = shuffle([A, B, C, D]).map(col => ({ color: col.id, shape: 'circle' }));
      return {
        kind: 'series',
        skillTag: 'series_colores',
        layout: 'row',
        sequence: seq,
        palette,
        correctLabel: ans.name,
        text: missIdx === len - 1
          ? L('🎨 Descubre el ritmo de colores: ¿qué color va al final?',
              '🎨 Aurkitu koloreen erritmoa: zein kolore doa amaieran?',
              '🎨 Spot the color rhythm: which color goes at the end?')
          : L('🎨 ¡Falta una pieza en mitad del collar! ¿De qué color es?',
              '🎨 Pieza bat falta da lepokoaren erdian! Zein koloretakoa da?',
              '🎨 A bead is missing in the middle! What color is it?'),
        helperNote: L('👆 Elige el color que completa el hueco [ ? ].',
                      '👆 Aukeratu [ ? ] hutsunea osatzen duen kolorea.',
                      '👆 Pick the color that fills the [ ? ] gap.'),
        hint: L(`🔍 El grupo que se repite tiene ${unit.length} colores: «${unit.map(u => u.name.es).join(' - ')}».`,
                `🔍 Errepikatzen den taldeak ${unit.length} kolore ditu: «${unit.map(u => u.name.eu).join(' - ')}».`,
                `🔍 The repeating group has ${unit.length} colors: "${unit.map(u => u.name.en).join(' - ')}".`),
        explain: L(`Siguiendo el ciclo «${unit.map(u => u.name.es).join(' - ')}», en el hueco va ${ans.name.es}.`,
                   `«${unit.map(u => u.name.eu).join(' - ')}» zikloari jarraituz, hutsunean ${ans.name.eu} doa.`,
                   `Following the cycle "${unit.map(u => u.name.en).join(' - ')}", the missing color is ${ans.name.en}.`)
      };
    },
    () => {
      const picked = shuffle(SERIES_COLORS).slice(0, 4);
      const [A, B, C, D] = picked;
      const unit = pick([[A, B, C], [A, B, B]]);
      const len = 8;
      const full = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
      const seq = full.map((col, i) => (i >= len - 2)
        ? { missing: true, answer: { color: col.id, shape: 'circle' } }
        : { color: col.id, shape: 'circle' }
      );
      const ans1 = full[len - 2], ans2 = full[len - 1];
      const palette = shuffle([A, B, C, D]).map(col => ({ color: col.id, shape: 'circle' }));
      return {
        kind: 'series',
        skillTag: 'series_colores',
        layout: 'row',
        sequence: seq,
        palette,
        correctLabel: L(`${ans1.name.es} y ${ans2.name.es}`, `${ans1.name.eu} eta ${ans2.name.eu}`, `${ans1.name.en} and ${ans2.name.en}`),
        text: L('🎨🎨 Completa los DOS colores que siguen en la serie',
                '🎨🎨 Osatu segidan datozen BI koloreak',
                '🎨🎨 Complete the TWO colors that come next'),
        helperNote: L('👆 Toca dos colores en orden para rellenar las 2 casillas [ ? ].',
                      '👆 Ukitu bi kolore ordenan [ ? ] bi laukiak betetzeko.',
                      '👆 Tap two colors in order to fill both [ ? ] slots.'),
        hint: L(`🔍 El patrón es «${unit.map(u => u.name.es).join(' - ')}». Mira en qué color se quedó antes de los dos huecos.`,
                `🔍 Patroia «${unit.map(u => u.name.eu).join(' - ')}» da. Begiratu zein koloretan geratu den bi hutsuneen aurretik.`,
                `🔍 The pattern is "${unit.map(u => u.name.en).join(' - ')}". Check which color came right before the two gaps.`),
        explain: L(`Los dos colores siguientes eran ${ans1.name.es} y ${ans2.name.es}.`,
                   `Hurrengo bi koloreak ${ans1.name.eu} eta ${ans2.name.eu} ziren.`,
                   `The next two colors were ${ans1.name.en} and ${ans2.name.en}.`)
      };
    }
  ],

  alto: [
    () => {
      const [A, B, C, D] = shuffle(SERIES_COLORS).slice(0, 4);
      const full = [A, B, A, B, B, A, B, B, B, A];
      const variant = pick([8, 9]);
      const slice = full.slice(0, variant + 1);
      const ans = slice[slice.length - 1];
      const seq = slice.map((col, i) => i === slice.length - 1
        ? { missing: true, answer: { color: col.id, shape: 'circle' } }
        : { color: col.id, shape: 'circle' }
      );
      return {
        kind: 'series',
        skillTag: 'series_colores',
        layout: 'row',
        sequence: seq,
        palette: shuffle([A, B, C, D]).map(col => ({ color: col.id, shape: 'circle' })),
        correctLabel: ans.name,
        text: L('🧠 ¡Serie creciente! Fíjate cómo aumenta el grupo de colores. ¿Cuál sigue?',
                '🧠 Segida hazkorra! Begiratu nola handitzen den kolore-taldea. Zein dator orain?',
                '🧠 Growing pattern! Watch how the color group grows each time. What comes next?'),
        helperNote: L('👆 Cuenta cuántos colores van entre cada separador.',
                      '👆 Zenbatu zenbat kolore doazen tarte bakoitzean.',
                      '👆 Count how many colors appear between each divider.'),
        hint: L(`🔍 Primero hay 1 ${B.name.es}, luego 2 ${B.name.es}, luego 3 ${B.name.es} separados por ${A.name.es}.`,
                `🔍 Lehenik ${B.name.eu} 1 dago, gero 2 ${B.name.eu}, gero 3 ${B.name.eu}, tartean ${A.name.eu} dela.`,
                `🔍 First there is 1 ${B.name.en}, then 2 ${B.name.en}, then 3 ${B.name.en} separated by ${A.name.en}.`),
        explain: L(`Es una serie creciente (1, 2, 3 repeticiones de ${B.name.es} entre cada ${A.name.es}), por eso sigue ${ans.name.es}.`,
                   `Segida hazkorra da (${B.name.eu} kolorearen 1, 2, 3 errepikapen ${A.name.eu} bakoitzaren artean); beraz, ${ans.name.eu} dator.`,
                   `It is a growing pattern (1, 2, 3 repeats of ${B.name.en} between each ${A.name.en}), so ${ans.name.en} comes next.`)
      };
    },
    () => {
      const [c1, c2] = shuffle(SERIES_COLORS).slice(0, 2);
      const shapes = shuffle(['circle', 'square', 'triangle', 'star']).slice(0, 3);
      const len = pick([5, 6, 7, 8]);
      const full = Array.from({ length: len }, (_, i) => ({
        color: (i % 2 === 0 ? c1 : c2).id,
        shape: shapes[i % 3],
        showShapeName: true
      }));
      const ans = full[len - 1];
      const altColor = ans.color === c1.id ? c2.id : c1.id;
      const otherShapes = shapes.filter(s => s !== ans.shape);
      const seq = full.map((tok, i) => i === len - 1 ? { missing: true, answer: tok } : tok);
      const wrong1 = { color: altColor, shape: ans.shape, showShapeName: true };
      const wrong2 = { color: ans.color, shape: otherShapes[0], showShapeName: true };
      const wrong3 = { color: altColor, shape: otherShapes[1], showShapeName: true };
      const palette = shuffle([ans, wrong1, wrong2, wrong3]);
      return {
        kind: 'series',
        skillTag: 'series_colores',
        layout: 'row',
        sequence: seq,
        palette,
        correctLabel: getTokenLabel(ans),
        text: L('🔷🎨 ¡Doble regla! Fíjate a la vez en el COLOR y en la FORMA. ¿Qué pieza sigue?',
                '🔷🎨 Erregela bikoitza! Begiratu aldi berean KOLOREARI eta FORMARI. Zein pieza dator?',
                '🔷🎨 Double rule! Watch BOTH the COLOR and the SHAPE. Which piece comes next?'),
        helperNote: L('👆 Piensa primero qué color toca y luego qué figura geométrica toca.',
                      '👆 Pentsatu lehenik zein kolore dagokion eta gero zein irudi geometriko.',
                      '👆 Figure out the next color first, then the next geometric shape.'),
        hint: L(`🔍 Los colores alternan de 2 en 2 (${c1.name.es}, ${c2.name.es}…) y las formas van de 3 en 3.`,
                `🔍 Koloreak binaka txandakatzen dira (${c1.name.eu}, ${c2.name.eu}…) eta formak hirunaka.`,
                `🔍 Colors alternate by 2s (${c1.name.en}, ${c2.name.en}…) while shapes cycle by 3s.`),
        explain: L(`Cumpliendo ambas reglas a la vez tocaba ${getTokenLabel(ans).es}.`,
                   `Bi erregelak aldi berean betez, ${getTokenLabel(ans).eu} zegokion.`,
                   `Following both rules at once, the next piece is ${getTokenLabel(ans).en}.`)
      };
    },
    () => {
      const [A, B, C, D] = shuffle(SERIES_COLORS).slice(0, 4);
      const gridColors = [
        [A, B, C],
        [B, C, A],
        [C, A, B]
      ];
      const rowOrder = shuffle([0, 1, 2]);
      const flat = [];
      rowOrder.forEach(r => gridColors[r].forEach(col => flat.push(col)));
      const missIdx = rand(0, 8);
      const ans = flat[missIdx];
      const seq = flat.map((col, i) => i === missIdx
        ? { missing: true, answer: { color: col.id, shape: 'square' } }
        : { color: col.id, shape: 'square' }
      );
      return {
        kind: 'series',
        skillTag: 'series_colores',
        layout: 'matrix',
        sequence: seq,
        palette: shuffle([A, B, C, D]).map(col => ({ color: col.id, shape: 'square' })),
        correctLabel: ans.name,
        text: L('🧩 Cuadrícula lógica 3×3: en cada fila y columna deben estar los 3 colores sin repetirse.',
                '🧩 3×3 sareta logikoa: errenkada eta zutabe bakoitzean 3 koloreek egon behar dute errepikatu gabe.',
                '🧩 3×3 Logic Grid: every row and column must contain all 3 colors without repeating.'),
        helperNote: L('👆 Mira la fila y la columna del hueco [ ? ]: ¿qué color falta?',
                      '👆 Begiratu [ ? ] hutsunearen errenkada eta zutabea: zein kolore falta da?',
                      '👆 Check the row and column of [ ? ]: which color is missing?'),
        hint: L(`🔍 Los tres colores del cuadrado son ${A.name.es}, ${B.name.es} y ${C.name.es}. Revisa cuáles ya están en esa fila.`,
                `🔍 Karratuko hiru koloreak ${A.name.eu}, ${B.name.eu} eta ${C.name.eu} dira. Begiratu zeintzuk dauden jada errenkada horretan.`,
                `🔍 The 3 grid colors are ${A.name.en}, ${B.name.en}, and ${C.name.en}. See which ones are already in that row.`),
        explain: L(`Para no repetir color en la fila ni en la columna, faltaba el ${ans.name.es}.`,
                   `Errenkadan eta zutabean kolorerik ez errepikatzeko, ${ans.name.eu} falta zen.`,
                   `To avoid repeating any color in that row or column, ${ans.name.en} was needed.`)
      };
    }
  ]
};
