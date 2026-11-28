'use strict';
/* ==========================================================================
   GENERADORES CURRICULARES (PARTE 1):
   1. Contar con imágenes (Bajo, Medio, Alto)
   2. Contar sin imágenes (Bajo, Medio, Alto)
   3. Juegos de series con colores (Bajo, Medio, Alto)
   ========================================================================== */

window.CURRICULUM_GEN = window.CURRICULUM_GEN || {};

/* ---------- Helpers visuales para Rectas y Trenes Numéricos ---------- */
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
      arcs += `<path d="M ${x1} 48 Q ${mx} 16 ${x2} 48" fill="none" stroke="#4ff0e0" stroke-width="2.3" stroke-dasharray="4 3"/>`;
      if (i === 0) {
        arcs += `<text x="${mx}" y="19" fill="#ffd93d" font-size="13" font-weight="bold" text-anchor="middle">${jumpLabel}</text>`;
      }
    }
  }
  let marks = '';
  ticks.forEach((val, i) => {
    const x = pad + i * stepX;
    const isMyst = i === highlightIdx;
    marks += `<line x1="${x}" y1="44" x2="${x}" y2="60" stroke="${isMyst ? '#ffd93d' : '#9fb3ff'}" stroke-width="${isMyst ? 4 : 2.5}"/>`;
    if (isMyst) {
      marks += `<rect x="${x - 20}" y="64" width="40" height="24" rx="6" fill="#ffd93d"/>
                <text x="${x}" y="81" fill="#1a1000" font-size="15" font-weight="900" text-anchor="middle">?</text>`;
    } else {
      marks += `<text x="${x}" y="80" fill="#eaf2ff" font-size="14" font-weight="bold" text-anchor="middle">${val}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${H}" style="max-width:min(100%,28rem);height:auto;" xmlns="http://www.w3.org/2000/svg">
    <line x1="${pad - 14}" y1="52" x2="${W - pad + 14}" y2="52" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round"/>
    ${arcs}${marks}
  </svg>`;
}

/* ==========================================================================
   1. CONTAR CON IMÁGENES (contar_img)
   ========================================================================== */
window.CURRICULUM_GEN.contar_img = {
  bajo: [
    // 1) Tocar y contar de 1 a 10 objetos ilustrados
    () => {
      const it = pick(ITEMS);
      const n = rand(1, 10);
      return buildChoiceQuestion(
        L(`¿${it.esCuantos} hay?`, `Zenbat ${it.euStem} daude?`),
        n,
        nearInts(n, 2, 1, 2),
        {
          visualData: { mode: 'tappable-items', items: Array(n).fill(it.id) },
          helperNote: L('👆 ¡Toca cada dibujo para contarlo uno a uno!', '👆 Ukitu irudi bakoitza banan-banan zenbatzeko!'),
          hint: L(`🔍 Toca ${it.esArt} despacio diciendo 1, 2, 3… El último número que digas es el total (${n}).`,
                  `🔍 Ukitu ${it.euPlural} poliki 1, 2, 3… esanez. Esaten duzun azken zenbakia da guztizkoa (${n}).`),
          explain: L(`Al contar todos los dibujos uno por uno hay exactamente ${n} ${n === 1 ? it.esSing : it.esPlural}.`,
                     `Irudi guztiak banan-banan zenbatuta ${n} ${it.euStem} daude zehazki.`)
        }
      );
    },
    // 2) Cesta interactiva: pon exactamente N objetos (1 a 9)
    () => {
      const it = pick(ITEMS);
      const n = rand(2, 9);
      return {
        kind: 'basket',
        targetCount: n,
        maxCount: 10,
        itemId: it.id,
        text: L(`🧺 Pon exactamente ${n} ${it.esPlural} en la bandeja`,
                `🧺 Jarri zehazki ${n} ${it.euStem} erretiluan`),
        helperNote: L('Pulsa ➕ hasta tener la cantidad pedida y luego pulsa Comprobar.',
                      'Sakatu ➕ eskatutako kopurua izan arte eta gero Egiaztatu.'),
        hint: L(`🔍 Ve añadiendo uno a uno mientras cuentas en voz alta hasta llegar a ${n}.`,
                `🔍 Gehitu banan-banan ozen zenbatuz ${n}ra iritsi arte.`),
        explain: L(`Había que colocar exactamente ${n} ${it.esPlural} en la bandeja.`,
                   `Erretiluan zehazki ${n} ${it.euStem} jarri behar ziren.`)
      };
    },
    // 3) Elegir el grupo visual que tiene N objetos (1 a 8)
    () => {
      const it = pick(ITEMS);
      const n = rand(2, 8);
      const wrongs = nearInts(n, 2, 1, 2);
      const counts = shuffle([n, ...wrongs]);
      return {
        kind: 'visual-choice',
        itemId: it.id,
        groups: counts.map(c => ({ count: c, itemId: it.id })),
        answerIndex: counts.indexOf(n),
        correctLabel: L(`${n} ${it.esPlural}`, `${n} ${it.euStem}`),
        text: L(`👀 ¿En qué recuadro hay exactamente ${n} ${it.esPlural}?`,
                `👀 Zein laukitan daude zehazki ${n} ${it.euStem}?`),
        hint: L(`🔍 Cuenta con el dedo los dibujos de cada recuadro y elige donde haya ${n}.`,
                `🔍 Zenbatu hatzarekin lauki bakoitzeko irudiak eta aukeratu ${n} dituena.`),
        explain: L(`El recuadro correcto es el que contiene ${n} ${it.esPlural}.`,
                   `Lauki zuzena ${n} ${it.euStem} dituena da.`)
      };
    },
    // 4) Marco de 10 (Ten-Frame) del 3 al 10
    () => {
      const it = pick(ITEMS);
      const n = rand(3, 10);
      return buildChoiceQuestion(
        L(`📋 Mira el tablero de 10 casillas. ¿${it.esCuantos} hay?`,
          `📋 Begiratu 10 laukiko taula. Zenbat ${it.euStem} daude?`),
        n,
        nearInts(n, 2, 1, 2),
        {
          visualData: { mode: 'ten-frames', frames: [n], itemId: it.id },
          helperNote: L('💡 Una fila entera del tablero siempre tiene 5.', '💡 Taulako errenkada oso batek beti 5 ditu.'),
          hint: n >= 5
            ? L(`🔍 La fila de arriba está llena (son 5) y abajo hay ${n - 5} más: 5 + ${n - 5} = ${n}.`,
                `🔍 Goiko errenkada beteta dago (5 dira) eta behean beste ${n - 5}: 5 + ${n - 5} = ${n}.`)
            : L(`🔍 Cuenta las casillas ocupadas: hay ${n}.`, `🔍 Zenbatu betetako laukiak: ${n} daude.`),
          explain: L(`En el tablero de 10 hay ${n} casillas con dibujo.`,
                     `10eko taulan irudia duten ${n} lauki daude.`)
        }
      );
    }
  ],

  medio: [
    // 1) Doble Ten-Frame (11 a 20): 10 + unidades
    () => {
      const it = pick(ITEMS);
      const u = rand(1, 9);
      const n = 10 + u;
      return buildChoiceQuestion(
        L(`📋 ¿${it.esCuantos} hay en total entre los dos tableros de 10?`,
          `📋 Zenbat ${it.euStem} daude guztira 10eko bi taulen artean?`),
        n,
        [10 + ((u + 2) % 9) + 1, n - pick([1, 2])],
        {
          visualData: { mode: 'ten-frames', frames: [10, u], itemId: it.id },
          helperNote: L('💡 ¡Un tablero lleno ya son 10! No hace falta contarlo desde 1.',
                        '💡 Taula bete bat jada 10 dira! Ez duzu 1etik zenbatu behar.'),
          hint: L(`🔍 El primer tablero está lleno (10) y el segundo tiene ${u}. 10 + ${u} = ${n}.`,
                  `🔍 Lehen taula beteta dago (10) eta bigarrenak ${u} ditu. 10 + ${u} = ${n}.`),
          explain: L(`1 decena completa (10) más ${u} sueltos son 10 + ${u} = ${n}.`,
                     `Hamarreko oso bat (10) gehi ${u} solte: 10 + ${u} = ${n}.`)
        }
      );
    },
    // 2) Cajas de 10 + objetos sueltos (12 a 29)
    () => {
      const it = pick(ITEMS);
      const tens = rand(1, 2);
      const units = rand(2, 9);
      const n = tens * 10 + units;
      return buildChoiceQuestion(
        L(`📦 Cada caja guarda 10 ${it.esPlural}. ¿Cuántos hay en TOTAL contando los sueltos?`,
          `📦 Kutxa bakoitzak 10 ${it.euStem} ditu. Zenbat daude GUZTIRA solteak ere zenbatuta?`),
        n,
        [units * 10 + tens, n + pick([-2, 1, 2])],
        {
          visualData: { mode: 'bundles', tens, fives: 0, units, itemId: it.id },
          helperNote: L('👆 Puedes tocar los dibujos sueltos para contarlos.', '👆 Irudi solteak ukitu ditzakezu zenbatzeko.'),
          hint: L(`🔍 ${tens} caja(s) de 10 son ${tens * 10}. Ahora suma los ${units} sueltos: ${tens * 10} + ${units} = ${n}.`,
                  `🔍 10eko ${tens} kutxa ${tens * 10} dira. Orain batu ${units} solteak: ${tens * 10} + ${units} = ${n}.`),
          explain: L(`${tens} × 10 = ${tens * 10} en cajas, más ${units} sueltos = ${n}.`,
                     `${tens} × 10 = ${tens * 10} kutxetan, gehi ${units} solte = ${n}.`)
        }
      );
    },
    // 3) ¿Cuántos faltan en el tablero para llegar a 10 o a 20?
    () => {
      const it = pick(ITEMS);
      const goal = pick([10, 20]);
      const have = goal === 10 ? rand(3, 8) : rand(11, 18);
      const miss = goal - have;
      const frames = goal === 10 ? [have] : [10, have - 10];
      return buildChoiceQuestion(
        L(`🕳️ Hay ${have} ${it.esPlural}. ¿Cuántas casillas VACÍAS faltan para completar ${goal}?`,
          `🕳️ ${have} ${it.euStem} daude. Zenbat lauki HUTS falta dira ${goal} osatzeko?`),
        miss,
        nearInts(miss, 2, 1, 2),
        {
          visualData: { mode: 'ten-frames', frames, itemId: it.id },
          hint: L(`🔍 Cuenta los huecos vacíos con borde discontinuo en el tablero: faltan ${miss}.`,
                  `🔍 Zenbatu taulan hutsik dauden laukiak: ${miss} falta dira.`),
          explain: L(`De ${have} hasta ${goal} faltan ${miss} casillas (${have} + ${miss} = ${goal}).`,
                     `${have}tik ${goal}era ${miss} lauki falta dira (${have} + ${miss} = ${goal}).`)
        }
      );
    },
    // 4) Contar dos tipos de dibujos juntos (entre 11 y 18)
    () => {
      const [itA, itB] = shuffle(ITEMS).slice(0, 2);
      const a = rand(5, 9), b = rand(5, 9);
      const total = a + b;
      const mixed = [...Array(a).fill(itA.id), ...Array(b).fill(itB.id)];
      return buildChoiceQuestion(
        L(`🧮 ¿Cuántos dibujos hay en TOTAL juntando ${itA.esPlural} y ${itB.esPlural}?`,
          `🧮 Zenbat irudi daude GUZTIRA ${itA.euPlural} eta ${itB.euPlural} elkartuta?`),
        total,
        nearInts(total, 2, 2, 2),
        {
          visualData: { mode: 'tappable-items', items: mixed },
          helperNote: L('👆 ¡Tócalos todos para contarlos sin perderte!', '👆 Ukitu denak galdu gabe zenbatzeko!'),
          hint: L(`🔍 Hay ${a} ${itA.esPlural} y ${b} ${itB.esPlural}: ${a} + ${b} = ${total}.`,
                  `🔍 ${a} ${itA.euStem} eta ${b} ${itB.euStem} daude: ${a} + ${b} = ${total}.`),
          explain: L(`En total hay ${a} + ${b} = ${total} figuras.`, `Guztira ${a} + ${b} = ${total} irudi daude.`)
        }
      );
    }
  ],

  alto: [
    // 1) Cajas de 10 + bandejas de 5 + sueltos (hasta 89)
    () => {
      const it = pick(ITEMS);
      const tens = rand(3, 7);
      const fives = rand(0, 1);
      const units = rand(1, 4);
      const total = tens * 10 + fives * 5 + units;
      return buildChoiceQuestion(
        L(`📦 Cuenta por grupos: cajas de 10, bandejas de 5 y sueltos. ¿${it.esCuantos} hay en total?`,
          `📦 Zenbatu taldeka: 10eko kutxak, 5eko erretiluak eta solteak. Zenbat ${it.euStem} daude guztira?`),
        total,
        [total + 5, total - 10 > 0 ? total - 10 : total + 10, total + pick([-2, 2])],
        {
          visualData: { mode: 'bundles', tens, fives, units, itemId: it.id },
          hint: L(`🔍 Cajas de 10: ${tens * 10}${fives ? ` · Bandeja de 5: +5` : ''} · Sueltos: +${units} → Total = ${total}.`,
                  `🔍 10eko kutxak: ${tens * 10}${fives ? ` · 5eko erretilua: +5` : ''} · Solteak: +${units} → Guztira = ${total}.`),
          explain: L(`${tens}×10 (${tens * 10}) ${fives ? '+ 5 ' : ''}+ ${units} = ${total}. Agrupar de 10 en 10 y de 5 en 5 permite contar rápido.`,
                     `${tens}×10 (${tens * 10}) ${fives ? '+ 5 ' : ''}+ ${units} = ${total}. 10eko eta 5eko taldeek azkar zenbatzen laguntzen dute.`)
        }
      );
    },
    // 2) Atención selectiva: contar SOLO un tipo de objeto en escena mezclada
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
          `🔎 Adi! Zenbatu BAKARRIK ${target.euPlural.toUpperCase()} (ez zenbatu besteak). Zenbat ${target.euStem} daude?`),
        nTarget,
        [nTarget + nO1, nTarget + pick([-1, 1]), nTarget + 2],
        {
          visualData: { mode: 'tappable-items', items: scene },
          helperNote: L(`👆 Toca únicamente ${target.esArt} para numerarlos.`, `👆 Ukitu bakarrik ${target.euPlural} zenbatzeko.`),
          hint: L(`🔍 No cuentes ${other1.esArt} ni ${other2.esArt}. Ve tocando solo cada ${target.esSing}.`,
                  `🔍 Ez zenbatu ${other1.euPlural} ezta ${other2.euPlural} ere. Ukitu bakarrik ${target.euStem} bakoitza.`),
          explain: L(`Había exactamente ${nTarget} ${target.esPlural} (los otros ${nO1 + nO2} dibujos eran distractores).`,
                     `Zehazki ${nTarget} ${target.euStem} zeuden (beste ${nO1 + nO2} irudiak nahasteko ziren).`)
        }
      );
    },
    // 3) Bloques Base-10 visuales (Centenas 100 + Decenas 10 + Unidades 1)
    () => {
      const c = rand(1, 3), d = rand(0, 6), u = rand(1, 8);
      const num = c * 100 + d * 10 + u;
      const wrong1 = c * 100 + u * 10 + d;
      const wrong2 = (c + 1) * 100 + d * 10 + u;
      return buildChoiceQuestion(
        L(`🧱 Observa los bloques de valor posicional (100, 10 y 1). ¿Qué número forman?`,
          `🧱 Begiratu balio posizionaleko blokeak (100, 10 eta 1). Zein zenbaki osatzen dute?`),
        num,
        [wrong1 !== num ? wrong1 : num + 10, wrong2],
        {
          visualData: { mode: 'base10', hundreds: c, tens: d, units: u },
          hint: L(`🔍 Hay ${c} placa(s) de 100 (${c * 100}), ${d} barra(s) de 10 (${d * 10}) y ${u} unidad(es): ${c * 100} + ${d * 10} + ${u}.`,
                  `🔍 100eko ${c} plaka (${c * 100}), 10eko ${d} barra (${d * 10}) eta ${u} unitate: ${c * 100} + ${d * 10} + ${u}.`),
          explain: L(`${c} centenas + ${d} decenas + ${u} unidades = ${num}.`,
                     `${c} ehuneko + ${d} hamarreko + ${u} unitate = ${num}.`)
        }
      );
    },
    // 4) Paquetes iguales + sueltos con imágenes
    () => {
      const it = pick(ITEMS);
      const packSize = pick([3, 4, 5, 6]);
      const packs = rand(4, 7);
      const loose = rand(1, packSize - 1);
      const total = packs * packSize + loose;
      return buildChoiceQuestion(
        L(`🎁 Hay ${packs} bandejas con ${packSize} ${it.esPlural} en cada una y ${loose} fuera. ¿Cuántos hay en total?`,
          `🎁 ${packs} erretilu daude, bakoitzean ${packSize} ${it.euStem} direla, eta ${loose} kanpoan. Zenbat daude guztira?`),
        total,
        [packs * packSize, total + packSize, total - 1],
        {
          visualData: { mode: 'equal-packs', packs, packSize, loose, itemId: it.id },
          hint: L(`🔍 Cuenta de ${packSize} en ${packSize} las ${packs} bandejas (${packs * packSize}) y suma los ${loose} sueltos.`,
                  `🔍 Zenbatu ${packSize}naka ${packs} erretiluak (${packs * packSize}) eta batu ${loose} solteak.`),
          explain: L(`${packs} × ${packSize} = ${packs * packSize} en bandejas, más ${loose} sueltos = ${total}.`,
                     `${packs} × ${packSize} = ${packs * packSize} erretiluetan, gehi ${loose} solte = ${total}.`)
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
    // 1) Tren de secuencia numérica +1 (1 al 20)
    () => {
      const start = rand(1, 15);
      const pos = rand(1, 3);
      const seq = [0, 1, 2, 3, 4].map(i => start + i);
      const ans = seq[pos];
      const shown = seq.map((v, i) => i === pos ? '?' : v);
      return buildChoiceQuestion(
        L('🚂 ¿Qué número falta en el tren de los números?', '🚂 Zein zenbaki falta da zenbakien trenean?'),
        ans,
        nearInts(ans, 2, 0, 2),
        {
          visual: LL(trainHTML(shown)),
          hint: L(`🔍 Vamos contando de 1 en 1: después del ${ans - 1} viene el ${ans}.`,
                  `🔍 Banan-banan goaz zenbatzen: ${ans - 1}ren ondoren ${ans} dator.`),
          explain: L(`La serie avanza de 1 en 1: ${seq.join(' → ')}.`, `Segida 1etik 1era doa: ${seq.join(' → ')}.`)
        }
      );
    },
    // 2) Número anterior o posterior (1 al 20)
    () => {
      const n = rand(2, 19);
      const after = Math.random() < 0.5;
      const ans = after ? n + 1 : n - 1;
      return buildChoiceQuestion(
        after
          ? L(`🔢 ¿Qué número va JUSTO DESPUÉS del ${n}?`, `🔢 Zein zenbaki doa ${n}ren ONDOREN?`)
          : L(`🔢 ¿Qué número va JUSTO ANTES del ${n}?`, `🔢 Zein zenbaki doa ${n}ren AURRETIK?`),
        ans,
        [after ? n - 1 : n + 1, ans + pick([-2, 2]) >= 0 ? ans + pick([-2, 2]) : ans + 2],
        {
          visual: LL(trainHTML(after ? [n, '?'] : ['?', n])),
          hint: after
            ? L(`🔍 Cuenta hacia delante desde ${n}: ${n}, …`, `🔍 Zenbatu aurrerantz ${n}tik: ${n}, …`)
            : L(`🔍 Piensa qué número dices justo antes de llegar a ${n}.`, `🔍 Pentsatu zein zenbaki esaten duzun ${n}ra iritsi baino lehen.`),
          explain: after
            ? L(`El número posterior a ${n} es ${n + 1}.`, `${n}ren ondorengo zenbakia ${n + 1} da.`)
            : L(`El número anterior a ${n} es ${n - 1}.`, `${n}ren aurreko zenbakia ${n - 1} da.`)
        }
      );
    },
    // 3) Ordenar 4 números del 1 al 20 de menor a mayor
    () => {
      const set = new Set();
      while (set.size < 4) set.add(rand(1, 20));
      const sorted = [...set].sort((a, b) => a - b);
      let pool = shuffle(sorted);
      if (pool.every((v, i) => v === sorted[i])) pool = [sorted[2], sorted[0], sorted[3], sorted[1]];
      return {
        kind: 'order',
        numbers: pool,
        correctOrder: sorted,
        text: L('📊 Ordena estos números de MENOR a MAYOR', '📊 Ordenatu zenbaki hauek TXIKIENETIK HANDIENERA'),
        helperNote: L('👆 Toca los números en orden para colocarlos en las casillas.',
                      '👆 Ukitu zenbakiak ordenan laukietan jartzeko.'),
        hint: L(`🔍 Empieza por el más pequeño (${sorted[0]}) y termina en el más grande (${sorted[3]}).`,
                `🔍 Hasi txikienetik (${sorted[0]}) eta amaitu handienean (${sorted[3]}).`),
        explain: L(`De menor a mayor: ${sorted.join(' < ')}.`, `Txikienetik handienera: ${sorted.join(' < ')}.`)
      };
    },
    // 4) ¿Qué número está ENTRE A y B?
    () => {
      const ans = rand(2, 19);
      return buildChoiceQuestion(
        L(`🎯 ¿Qué número está justo ENTRE el ${ans - 1} y el ${ans + 1}?`,
          `🎯 Zein zenbaki dago ${ans - 1} eta ${ans + 1} zenbakien ARTEAN?`),
        ans,
        [ans - 2 >= 0 ? ans - 2 : ans + 2, ans + 3],
        {
          visual: LL(trainHTML([ans - 1, '?', ans + 1])),
          hint: L(`🔍 ${ans - 1}, [ ? ], ${ans + 1}: uno más que ${ans - 1}.`,
                  `🔍 ${ans - 1}, [ ? ], ${ans + 1}: ${ans - 1} baino bat gehiago.`),
          explain: L(`Entre ${ans - 1} y ${ans + 1} va el ${ans}.`, `${ans - 1} eta ${ans + 1} artean ${ans} doa.`)
        }
      );
    }
  ],

  medio: [
    // 1) Contar de 2 en 2, de 5 en 5 o de 10 en 10 hasta 100 con recta numérica
    () => {
      const step = pick([2, 5, 10]);
      const start = step === 2 ? rand(4, 38) * 2 : step === 5 ? rand(1, 14) * 5 : rand(1, 5) * 10;
      const ticks = [0, 1, 2, 3, 4].map(i => start + i * step);
      const idx = rand(1, 3);
      const ans = ticks[idx];
      return buildChoiceQuestion(
        L(`📏 Contamos de ${step} en ${step}. ¿Qué número falta en la recta?`,
          `📏 ${step}naka zenbatzen dugu. Zein zenbaki falta da zuzenean?`),
        ans,
        [ans + 1, ans - step + 1, ans + step],
        {
          visual: LL(numberLineSVG(ticks, idx, `+${step}`)),
          hint: L(`🔍 Cada salto suma +${step}: ${ticks[idx - 1]} + ${step} = ${ans}.`,
                  `🔍 Jauzi bakoitzak +${step} batzen du: ${ticks[idx - 1]} + ${step} = ${ans}.`),
          explain: L(`La serie salta de ${step} en ${step}: ${ticks.join(', ')}.`,
                     `Segidak ${step}naka egiten du jauzi: ${ticks.join(', ')}.`)
        }
      );
    },
    // 2) Contar hacia atrás (cuenta regresiva hasta 100)
    () => {
      const step = pick([1, 2, 5, 10]);
      const start = rand(45, 95);
      const seq = [0, 1, 2, 3, 4].map(i => start - i * step);
      const idx = rand(2, 4);
      const ans = seq[idx];
      return buildChoiceQuestion(
        L(`⏪ Cuenta HACIA ATRÁS. ¿Qué número sigue en la serie?`,
          `⏪ Zenbatu ATZERANTZ. Zein zenbaki dator segidan?`),
        ans,
        [ans + step * 2, ans - 1 >= 0 ? ans - 1 : ans + 1, ans + 2],
        {
          visual: LL(trainHTML(seq.map((v, i) => i === idx ? '?' : v))),
          hint: L(`🔍 Vamos restando ${step} cada vez: ${seq[idx - 1]} − ${step} = ${ans}.`,
                  `🔍 Aldi bakoitzean ${step} kentzen dugu: ${seq[idx - 1]} − ${step} = ${ans}.`),
          explain: L(`Al contar hacia atrás de ${step} en ${step}: ${seq.join(' → ')}.`,
                     `Atzerantz ${step}naka zenbatzean: ${seq.join(' → ')}.`)
        }
      );
    },
    // 3) Ordenar 4 números de dos cifras (de mayor a menor o menor a mayor)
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
        numbers: pool,
        correctOrder: sorted,
        text: asc
          ? L('📊 Ordena de MENOR a MAYOR (fíjate bien en las decenas)', '📊 Ordenatu TXIKIENETIK HANDIENERA (begiratu hamarrekoei)')
          : L('📊 Ordena de MAYOR a MENOR (empieza por el más grande)', '📊 Ordenatu HANDIENETIK TXIKIENERA (hasi handienetik)'),
        helperNote: L('👆 Toca las tarjetas en el orden correcto.', '👆 Ukitu txartelak ordena zuzenean.'),
        hint: L(`🔍 Compara primero la cifra de las DECENAS. El primero debe ser ${sorted[0]}.`,
                `🔍 Konparatu lehenik HAMARREKOEN zifra. Lehenengoa ${sorted[0]} izan behar da.`),
        explain: L(`Orden correcto: ${sorted.join(asc ? ' < ' : ' > ')}.`,
                   `Ordena zuzena: ${sorted.join(asc ? ' < ' : ' > ')}.`)
      };
    },
    // 4) Vecinos de cambio de decena (ej. 39 -> 40, 70 -> 69)
    () => {
      const dec = rand(2, 9) * 10;
      const askPrev = Math.random() < 0.5;
      const base = askPrev ? dec : dec - 1;
      const ans = askPrev ? dec - 1 : dec;
      return buildChoiceQuestion(
        askPrev
          ? L(`🔢 ¿Cuál es el número ANTERIOR a ${base}?`, `🔢 Zein da ${base}ren AURREKO zenbakia?`)
          : L(`🔢 ¿Cuál es el número POSTERIOR a ${base}?`, `🔢 Zein da ${base}ren ONDORENGO zenbakia?`),
        ans,
        [askPrev ? base - 10 : base + 10, askPrev ? base + 1 : base - 9],
        {
          visual: LL(trainHTML([base - 1, base, base + 1].map(v => v === ans ? '?' : v))),
          hint: L(`🔍 ¡Cuidado con el cambio de decena! Entre ${dec - 1} y ${dec} cambia la decena.`,
                  `🔍 Kontuz hamarreko aldaketarekin! ${dec - 1} eta ${dec} artean hamarrekoa aldatzen da.`),
          explain: L(`La secuencia es ${dec - 2}, ${dec - 1}, ${dec}, ${dec + 1}.`,
                     `Segida hau da: ${dec - 2}, ${dec - 1}, ${dec}, ${dec + 1}.`)
        }
      );
    }
  ],

  alto: [
    // 1) Series numéricas hasta 1.000 con saltos de 3, 4, 15, 25, 50, 100 (adelante y atrás)
    () => {
      const step = pick([3, 4, 6, 15, 25, 50, 100]);
      const forward = Math.random() < 0.6;
      const start = step >= 25 ? rand(3, 12) * step : rand(100, 500);
      const ticks = [0, 1, 2, 3, 4].map(i => forward ? start + i * step : start - i * step);
      const idx = rand(2, 4);
      const ans = ticks[idx];
      return buildChoiceQuestion(
        L(`🚀 Descifra el salto de la serie y encuentra el número oculto:`,
          `🚀 Asmatu segidaren jauzia eta aurkitu ezkutuko zenbakia:`),
        ans,
        [ans + (forward ? 10 : -10), ans + step, ans - (step > 2 ? 2 : 1)],
        {
          visual: LL(numberLineSVG(ticks, idx, (forward ? '+' : '−') + step)),
          hint: L(`🔍 Mira los dos primeros números (${ticks[0]} y ${ticks[1]}): la regla es ${forward ? '+' : '−'}${step}.`,
                  `🔍 Begiratu lehen bi zenbakiak (${ticks[0]} eta ${ticks[1]}): erregela ${forward ? '+' : '−'}${step} da.`),
          explain: L(`Cada paso cambia en ${forward ? '+' : '−'}${step}: ${ticks.join(' → ')}.`,
                     `Urrats bakoitza ${forward ? '+' : '−'}${step} aldatzen da: ${ticks.join(' → ')}.`)
        }
      );
    },
    // 2) Enigma de Centenas, Decenas y Unidades (con ceros intermedios)
    () => {
      const c = rand(2, 9), d = pick([0, 0, rand(1, 8)]), u = rand(1, 9);
      const extraTen = Math.random() < 0.4;
      if (!extraTen) {
        const ans = c * 100 + d * 10 + u;
        const w1 = c * 100 + u * 10 + d;
        const w2 = d === 0 ? c * 10 + u : d * 100 + c * 10 + u;
        return buildChoiceQuestion(
          L(`🧩 ¿Qué número tiene ${c} centenas, ${d} decenas y ${u} unidades?`,
            `🧩 Zein zenbakik ditu ${c} ehuneko, ${d} hamarreko eta ${u} unitate?`),
          ans,
          [w1 !== ans ? w1 : ans + 10, w2 !== ans ? w2 : ans + 100],
          {
            hint: L(`🔍 Centenas = ×100 (${c * 100}), Decenas = ×10 (${d * 10}), Unidades = ${u}.`,
                    `🔍 Ehunekoak = ×100 (${c * 100}), Hamarrekoak = ×10 (${d * 10}), Unitateak = ${u}.`),
            explain: L(`${c}C + ${d}D + ${u}U = ${c * 100} + ${d * 10} + ${u} = ${ans}.`,
                       `${c}E + ${d}H + ${u}U = ${c * 100} + ${d * 10} + ${u} = ${ans}.`)
          }
        );
      }
      const base = c * 100 + 90 + u;
      const ans = base + 10;
      return buildChoiceQuestion(
        L(`🧩 Si al número ${base} le sumamos 1 DECENA más, ¿qué número obtenemos?`,
          `🧩 ${base} zenbakiari HAMARREKO 1 gehitzen badiogu, zein zenbaki lortzen dugu?`),
        ans,
        [base + 1, base + 100, c * 100 + u],
        {
          hint: L(`🔍 1 decena son 10 unidades: calcula ${base} + 10 (¡atención al cambio de centena!).`,
                  `🔍 Hamarreko 1 = 10 unitate: kalkulatu ${base} + 10 (adi ehuneko aldaketari!).`),
          explain: L(`${base} + 10 = ${ans}. Al tener 9 decenas y sumar 1 más, pasamos a la siguiente centena.`,
                     `${base} + 10 = ${ans}. 9 hamarreko izanda 1 gehitzean, hurrengo ehunekora pasatzen gara.`)
        }
      );
    },
    // 3) Ordenar 5 números de 3 cifras con las mismas cifras mezcladas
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
        numbers: pool,
        correctOrder: sorted,
        text: asc
          ? L('📊 Ordena estos 5 números de MENOR a MAYOR', '📊 Ordenatu 5 zenbaki hauek TXIKIENETIK HANDIENERA')
          : L('📊 Ordena estos 5 números de MAYOR a MENOR', '📊 Ordenatu 5 zenbaki hauek HANDIENETIK TXIKIENERA'),
        helperNote: L('👆 ¡Fíjate primero en las centenas, luego en las decenas y por último en las unidades!',
                      '👆 Begiratu lehenik ehunekoei, gero hamarrekoei eta azkenik unitateei!'),
        hint: L(`🔍 El primer número debe ser ${sorted[0]} y el último ${sorted[4]}.`,
                `🔍 Lehen zenbakia ${sorted[0]} izan behar da eta azkena ${sorted[4]}.`),
        explain: L(`Orden correcto: ${sorted.join(asc ? ' < ' : ' > ')}.`,
                   `Ordena zuzena: ${sorted.join(asc ? ' < ' : ' > ')}.`)
      };
    }
  ]
};

/* ==========================================================================
   3. JUEGOS DE SERIES CON COLORES (series_colores)
   ========================================================================== */
window.CURRICULUM_GEN.series_colores = {
  bajo: [
    // Patrones de 2 colores: AB, AAB, ABB (1 hueco al final)
    () => {
      const picked = shuffle(SERIES_COLORS).slice(0, 3);
      const [A, B, C] = picked;
      const patType = pick(['AB', 'AAB', 'ABB']);
      const unit = patType === 'AB' ? [A, B] : patType === 'AAB' ? [A, A, B] : [A, B, B];
      const len = patType === 'AB' ? 6 : 6;
      const full = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
      const ans = full[len - 1];
      const seq = full.map((col, i) => i === len - 1
        ? { missing: true, answer: { color: col.id, shape: 'circle' } }
        : { color: col.id, shape: 'circle' }
      );
      const palette = shuffle([A, B, C]).map(col => ({ color: col.id, shape: 'circle' }));
      return {
        kind: 'series',
        layout: 'row',
        sequence: seq,
        palette,
        correctLabel: ans.name,
        text: L('🎨 ¿Qué color sigue en la serie?', '🎨 Zein kolore dator segidan?'),
        helperNote: L('👆 Toca un color de abajo para colocarlo en la casilla [ ? ] y pulsa Comprobar.',
                      '👆 Ukitu beheko kolore bat [ ? ] laukian jartzeko eta sakatu Egiaztatu.'),
        hint: L(`🔍 Di los colores en voz alta: el bloque que se repite es «${unit.map(u => u.name.es).join(' - ')}».`,
                `🔍 Esan koloreak ozen: errepikatzen den multzoa «${unit.map(u => u.name.eu).join(' - ')}» da.`),
        explain: L(`El patrón es ${unit.map(u => u.name.es).join(' - ')}, por eso tocaba el color ${ans.name.es}.`,
                   `Patroia ${unit.map(u => u.name.eu).join(' - ')} da; beraz, ${ans.name.eu} kolorea zegokion.`)
      };
    }
  ],

  medio: [
    // 1) Patrones de 3 colores (ABC, AABB, ABAC) con hueco en medio o al final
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
        layout: 'row',
        sequence: seq,
        palette,
        correctLabel: ans.name,
        text: missIdx === len - 1
          ? L('🎨 Descubre el ritmo de colores: ¿qué color va al final?', '🎨 Aurkitu koloreen erritmoa: zein kolore doa amaieran?')
          : L('🎨 ¡Falta una pieza en mitad del collar! ¿De qué color es?', '🎨 Pieza bat falta da lepokoaren erdian! Zein koloretakoa da?'),
        helperNote: L('👆 Elige el color que completa el hueco [ ? ].', '👆 Aukeratu [ ? ] hutsunea osatzen duen kolorea.'),
        hint: L(`🔍 El grupo que se repite tiene ${unit.length} colores: «${unit.map(u => u.name.es).join(' - ')}».`,
                `🔍 Errepikatzen den taldeak ${unit.length} kolore ditu: «${unit.map(u => u.name.eu).join(' - ')}».`),
        explain: L(`Siguiendo el ciclo «${unit.map(u => u.name.es).join(' - ')}», en el hueco va ${ans.name.es}.`,
                   `«${unit.map(u => u.name.eu).join(' - ')}» zikloari jarraituz, hutsunean ${ans.name.eu} doa.`)
      };
    },
    // 2) Completar DOS huecos seguidos [ ? ] [ ? ] en serie de 3 colores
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
        layout: 'row',
        sequence: seq,
        palette,
        correctLabel: L(`${ans1.name.es} y ${ans2.name.es}`, `${ans1.name.eu} eta ${ans2.name.eu}`),
        text: L('🎨🎨 Completa los DOS colores que siguen en la serie', '🎨🎨 Osatu segidan datozen BI koloreak'),
        helperNote: L('👆 Toca dos colores en orden para rellenar las 2 casillas [ ? ]. Puedes tocar una casilla para cambiarla.',
                      '👆 Ukitu bi kolore ordenan [ ? ] bi laukiak betetzeko. Lauki bat ukitu dezakezu aldatzeko.'),
        hint: L(`🔍 El patrón es «${unit.map(u => u.name.es).join(' - ')}». Mira en qué color se quedó antes de los dos huecos.`,
                `🔍 Patroia «${unit.map(u => u.name.eu).join(' - ')}» da. Begiratu zein koloretan geratu den bi hutsuneen aurretik.`),
        explain: L(`Los dos colores siguientes eran ${ans1.name.es} y ${ans2.name.es}.`,
                   `Hurrengo bi koloreak ${ans1.name.eu} eta ${ans2.name.eu} ziren.`)
      };
    }
  ],

  alto: [
    // 1) Serie progresiva / creciente: A B A B B A B B [ ? ] (¡cada vez un B más!)
    () => {
      const [A, B, C] = shuffle(SERIES_COLORS).slice(0, 3);
      // Patrón: A, B, A, B, B, A, B, B, B, A -> longitud 10
      const full = [A, B, A, B, B, A, B, B, B, A];
      const variant = pick([8, 9]); // 8 -> tercer B; 9 -> vuelve A tras 3 Bs
      const slice = full.slice(0, variant + 1);
      const ans = slice[slice.length - 1];
      const seq = slice.map((col, i) => i === slice.length - 1
        ? { missing: true, answer: { color: col.id, shape: 'circle' } }
        : { color: col.id, shape: 'circle' }
      );
      return {
        kind: 'series',
        layout: 'row',
        sequence: seq,
        palette: shuffle([A, B, C]).map(col => ({ color: col.id, shape: 'circle' })),
        correctLabel: ans.name,
        text: L('🧠 ¡Serie creciente! Fíjate cómo aumenta el grupo de colores. ¿Cuál sigue?',
                '🧠 Segida hazkorra! Begiratu nola handitzen den kolore-taldea. Zein dator orain?'),
        helperNote: L('👆 Cuenta cuántos colores van entre cada separador.', '👆 Zenbatu zenbat kolore doazen tarte bakoitzean.'),
        hint: L(`🔍 Primero hay 1 ${B.name.es}, luego 2 ${B.name.es}, luego 3 ${B.name.es} separados por ${A.name.es}.`,
                `🔍 Lehenik ${B.name.eu} 1 dago, gero 2 ${B.name.eu}, gero 3 ${B.name.eu}, tartean ${A.name.eu} dela.`),
        explain: L(`Es una serie creciente (1, 2, 3 repeticiones de ${B.name.es} entre cada ${A.name.es}), por eso sigue ${ans.name.es}.`,
                   `Segida hazkorra da (${B.name.eu} kolorearen 1, 2, 3 errepikapen ${A.name.eu} bakoitzaren artean); beraz, ${ans.name.eu} dator.`)
      };
    },
    // 2) Doble atributo simultáneo: COLOR + FORMA (ej. 2 colores alternando + 3 formas rotando)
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
        layout: 'row',
        sequence: seq,
        palette,
        correctLabel: getTokenLabel(ans),
        text: L('🔷🎨 ¡Doble regla! Fíjate a la vez en el COLOR y en la FORMA. ¿Qué pieza sigue?',
                '🔷🎨 Erregela bikoitza! Begiratu aldi berean KOLOREARI eta FORMARI. Zein pieza dator?'),
        helperNote: L('👆 Piensa primero qué color toca y luego qué figura geométrica toca.',
                      '👆 Pentsatu lehenik zein kolore dagokion eta gero zein irudi geometriko.'),
        hint: L(`🔍 Los colores alternan de 2 en 2 (${c1.name.es}, ${c2.name.es}…) y las formas van de 3 en 3 (Círculo, Cuadrado, Triángulo…).`,
                `🔍 Koloreak binaka txandakatzen dira (${c1.name.eu}, ${c2.name.eu}…) eta formak hirunaka (Zirkulua, Karratua, Triangelua…).`),
        explain: L(`Por color tocaba ${getTokenLabel(ans).es} cumpliendo ambas reglas a la vez.`,
                   `Bi erregelak aldi berean betez, ${getTokenLabel(ans).eu} zegokion.`)
      };
    },
    // 3) Matriz lógica 3×3 de colores (Sudoku visual de colores)
    () => {
      const [A, B, C, D] = shuffle(SERIES_COLORS).slice(0, 4);
      const gridColors = [
        [A, B, C],
        [B, C, A],
        [C, A, B]
      ];
      // Permutar filas/columnas al azar manteniendo cuadrado latino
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
        layout: 'matrix',
        sequence: seq,
        palette: shuffle([A, B, C, D]).map(col => ({ color: col.id, shape: 'square' })),
        correctLabel: ans.name,
        text: L('🧩 Cuadrícula lógica 3×3: en cada fila y columna deben estar los 3 colores sin repetirse.',
                '🧩 3×3 sareta logikoa: errenkada eta zutabe bakoitzean 3 koloreek egon behar dute errepikatu gabe.'),
        helperNote: L('👆 Mira la fila y la columna del hueco [ ? ]: ¿qué color falta?',
                      '👆 Begiratu [ ? ] hutsunearen errenkada eta zutabea: zein kolore falta da?'),
        hint: L(`🔍 Los tres colores del cuadrado son ${A.name.es}, ${B.name.es} y ${C.name.es}. Revisa cuáles ya están en esa fila.`,
                `🔍 Karratuko hiru koloreak ${A.name.eu}, ${B.name.eu} eta ${C.name.eu} dira. Begiratu zeintzuk dauden jada errenkada horretan.`),
        explain: L(`Para no repetir color en la fila ni en la columna, faltaba el ${ans.name.es}.`,
                   `Errenkadan eta zutabean kolorerik ez errepikatzeko, ${ans.name.eu} falta zen.`)
      };
    }
  ]
};
