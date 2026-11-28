'use strict';
/* ==========================================================================
   GENERADORES CURRICULARES (PARTE 2):
   4. Sumar (Bajo, Medio, Alto)
   5. Restar (Bajo, Medio, Alto)
   6. Multiplicar (Bajo, Medio, Alto)
   7. Dividir (Bajo, Medio, Alto)
   8. Problemas Matemáticos (Bajo, Medio, Alto)
   ========================================================================== */

window.CURRICULUM_GEN = window.CURRICULUM_GEN || {};

/* ---------- Helpers visuales de operaciones ---------- */
function verticalOpBilingual(a, b, sign, cols = 2) {
  const headEs = cols === 3 ? 'C D U' : 'D U';
  const headEu = cols === 3 ? 'E H U' : 'H U';
  const pad = n => String(n).padStart(cols + 1, '\u00A0');
  const make = head => `<div class="op-vertical-box">
    <div class="cdu-head">${head}</div>
    <div>${pad(a)}</div>
    <div class="op-line">${sign}${String(b).padStart(cols, '\u00A0')}</div>
    <div class="op-ans-q">?</div>
  </div>`;
  return L(make(headEs), make(headEu));
}

function sumVisualGroupsHTML(a, b, itemId) {
  const it = getItemById(itemId);
  const mk = n => Array.from({ length: n }, () => `<span style="display:inline-block;width:2.1rem;height:2.1rem;">${it.svg}</span>`).join('');
  return `<div style="display:flex;align-items:center;justify-content:center;gap:0.7rem;flex-wrap:wrap;">
    <div class="div-box" style="border-color:#4ade80;max-width:11rem;">${mk(a)}</div>
    <span style="font-size:1.8rem;font-weight:900;color:var(--amber);">+</span>
    <div class="div-box" style="border-color:#38bdf8;max-width:11rem;">${mk(b)}</div>
  </div>`;
}

function subCrossedHTML(total, take, itemId) {
  const it = getItemById(itemId);
  let html = `<div class="sub-visual-wrap">`;
  for (let i = 0; i < total; i++) {
    const crossed = i >= total - take ? ' crossed' : '';
    html += `<div class="sub-token${crossed}">${it.svg}</div>`;
  }
  html += `</div>`;
  return html;
}

function pyramidHTML(top, m1, m2, b1, b2, b3) {
  const cell = v => `<div class="pyr-brick${v === '?' ? ' mystery' : ''}">${v}</div>`;
  return `<div class="sum-pyramid">
    <div class="pyr-row">${cell(top)}</div>
    <div class="pyr-row">${cell(m1)}${cell(m2)}</div>
    <div class="pyr-row">${cell(b1)}${cell(b2)}${cell(b3)}</div>
  </div>`;
}

function multArrayHTML(rows, cols, itemId) {
  const it = getItemById(itemId);
  let cells = '';
  for (let i = 0; i < rows * cols; i++) cells += `<div class="mult-cell">${it.svg}</div>`;
  return `<div class="mult-array" style="grid-template-columns:repeat(${cols}, 1.9rem);">${cells}</div>`;
}

function divBoxesHTML(boxes, perBox, itemId) {
  const it = getItemById(itemId);
  let html = `<div class="div-boxes">`;
  for (let b = 0; b < boxes; b++) {
    html += `<div class="div-box">${Array.from({ length: perBox }, () => it.svg).join('')}</div>`;
  }
  html += `</div>`;
  return html;
}

function schoolDivBoxHTML(dividend, divisor, quo = '?', rem = '') {
  return `<div class="school-div-box">
    <div class="sdb-dividend">${dividend}</div>
    <div class="sdb-divisor">${divisor}</div>
    <div class="sdb-rem">${rem}</div>
    <div class="sdb-quo">${quo}</div>
  </div>`;
}

/* ==========================================================================
   4. SUMAR (sumar)
   ========================================================================== */
window.CURRICULUM_GEN.sumar = {
  bajo: [
    // 1) Sumas hasta 10 con apoyo visual de dos grupos
    () => {
      const a = rand(1, 5), b = rand(1, 5), r = a + b;
      const it = pick(ITEMS);
      return buildChoiceQuestion(
        `${a} + ${b} = ?`,
        r,
        nearInts(r, 2, 1, 2),
        {
          visual: LL(sumVisualGroupsHTML(a, b, it.id)),
          hint: L(`🔍 Junta los dos grupos: empieza en ${Math.max(a, b)} y cuenta ${Math.min(a, b)} más.`,
                  `🔍 Elkartu bi taldeak: hasi ${Math.max(a, b)}tik eta zenbatu beste ${Math.min(a, b)}.`),
          explain: L(`${a} más ${b} es igual a ${r}.`, `${a} gehi ${b} berdin ${r} da.`)
        }
      );
    },
    // 2) Amigos del 10: a + [ ? ] = 10
    () => {
      const a = rand(1, 9), ans = 10 - a;
      let segs = '';
      for (let i = 0; i < 10; i++) segs += `<div class="seg ${i < a ? 'full' : ''}"></div>`;
      return buildChoiceQuestion(
        L(`🤝 Amigos del 10: ${a} + [ ? ] = 10`, `🤝 10aren lagunak: ${a} + [ ? ] = 10`),
        ans,
        nearInts(ans, 2, 1, 2),
        {
          visual: LL(`<div class="fracbar">${segs}</div>`),
          hint: L(`🔍 Tienes ${a} casillas iluminadas de 10. Cuenta cuántas casillas oscuras faltan.`,
                  `🔍 10etik ${a} lauki argituta dituzu. Zenbatu zenbat lauki ilun falta diren.`),
          explain: L(`${a} + ${ans} = 10. ¡${a} y ${ans} son pareja del 10!`,
                     `${a} + ${ans} = 10. ${a} eta ${ans} 10aren bikotea dira!`)
        }
      );
    },
    // 3) Suma mental hasta 20 (pasando de 10)
    () => {
      const a = rand(6, 12), b = rand(3, 8), r = a + b;
      return buildChoiceQuestion(
        `${a} + ${b} = ?`,
        r,
        nearInts(r, 3, 2, 2),
        {
          hint: L(`🔍 Guarda el ${a} en la cabeza y avanza ${b} pasos: ${a + 1}, ${a + 2}…`,
                  `🔍 Gorde ${a} buruan eta aurreratu ${b} pauso: ${a + 1}, ${a + 2}…`),
          explain: L(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      );
    }
  ],

  medio: [
    // 1) Suma vertical de 2 cifras (con y sin llevadas)
    () => {
      const carry = Math.random() < 0.6;
      const u1 = carry ? rand(5, 9) : rand(1, 4);
      const u2 = carry ? rand(10 - u1, 9) : rand(1, 8 - u1);
      const a = rand(1, 5) * 10 + u1;
      const b = rand(1, 3) * 10 + u2;
      const r = a + b;
      return buildChoiceQuestion(
        L('➕ Calcula la suma:', '➕ Kalkulatu batuketa:'),
        r,
        [carry ? r - 10 : r + 10, r + pick([-2, -1, 1, 2])],
        {
          visual: verticalOpBilingual(a, b, '+', 2),
          hint: carry
            ? L(`🔍 Unidades: ${u1} + ${u2} = ${u1 + u2} (pones ${(u1 + u2) % 10} y TE LLEVAS 1 decena).`,
                `🔍 Unitateak: ${u1} + ${u2} = ${u1 + u2} (jarri ${(u1 + u2) % 10} eta eraman hamarreko 1).`)
            : L(`🔍 Suma primero las unidades (${u1}+${u2}) y luego las decenas.`,
                `🔍 Batu lehenik unitateak (${u1}+${u2}) eta gero hamarrekoak.`),
          explain: L(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      );
    },
    // 2) Sumando desconocido: a + [ ? ] = total
    () => {
      const a = rand(12, 38), ans = rand(8, 29), total = a + ans;
      return buildChoiceQuestion(
        L(`🔎 ¿Qué número falta?  ${a} + [ ? ] = ${total}`,
          `🔎 Zein zenbaki falta da?  ${a} + [ ? ] = ${total}`),
        ans,
        [total + a, ans + pick([-2, 2, 10])],
        {
          hint: L(`🔍 Para saber cuánto falta de ${a} hasta ${total}, resta: ${total} − ${a}.`,
                  `🔍 ${a}tik ${total}era zenbat falta den jakiteko, kendu: ${total} − ${a}.`),
          explain: L(`Como ${total} − ${a} = ${ans}, entonces ${a} + ${ans} = ${total}.`,
                     `${total} − ${a} = ${ans} denez, ${a} + ${ans} = ${total} da.`)
        }
      );
    },
    // 3) Tres sumandos buscando pareja de 10
    () => {
      const p1 = rand(2, 8), p2 = 10 - p1, c = rand(5, 19);
      const terms = shuffle([p1, p2, c]);
      const r = 10 + c;
      return buildChoiceQuestion(
        `⚡ ${terms[0]} + ${terms[1]} + ${terms[2]} = ?`,
        r,
        nearInts(r, 3, 5, 2),
        {
          hint: L(`🔍 ¡Truco! Junta primero ${p1} + ${p2} = 10, y luego suma ${c}.`,
                  `🔍 Trukua! Elkartu lehenik ${p1} + ${p2} = 10, eta gero batu ${c}.`),
          explain: L(`(${p1} + ${p2}) + ${c} = 10 + ${c} = ${r}.`, `(${p1} + ${p2}) + ${c} = 10 + ${c} = ${r}.`)
        }
      );
    }
  ],

  alto: [
    // 1) Suma vertical de 3 cifras con llevadas
    () => {
      const a = rand(145, 589), b = rand(136, 388), r = a + b;
      return buildChoiceQuestion(
        L('➕ Suma de tres cifras:', '➕ Hiru zifrako batuketa:'),
        r,
        [r - 10, r + 10, r + pick([-2, 2])],
        {
          visual: verticalOpBilingual(a, b, '+', 3),
          hint: L(`🔍 Empieza por las unidades (${a % 10} + ${b % 10}), luego decenas y por último centenas sin olvidar las llevadas.`,
                  `🔍 Hasi unitateetatik (${a % 10} + ${b % 10}), gero hamarrekoak eta azkenik ehunekoak, eramandakoak ahaztu gabe.`),
          explain: L(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      );
    },
    // 2) Pirámide numérica de sumas (3 pisos)
    () => {
      const b1 = rand(8, 25), b2 = rand(9, 25), b3 = rand(7, 24);
      const m1 = b1 + b2, m2 = b2 + b3, top = m1 + m2;
      const askTop = Math.random() < 0.6;
      if (askTop) {
        return buildChoiceQuestion(
          L('🔺 Pirámide numérica: cada ladrillo es la SUMA de los dos de abajo. ¿Qué va en la cima?',
            '🔺 Zenbaki-piramidea: adreilu bakoitza beheko bien BATURA da. Zer doa gailurrean?'),
          top,
          [b1 + b2 + b3, top + 10, top - pick([2, 4])],
          {
            visual: LL(pyramidHTML('?', m1, m2, b1, b2, b3)),
            hint: L(`🔍 Suma los dos ladrillos del piso intermedio: ${m1} + ${m2}.`,
                    `🔍 Batu tarteko solairuko bi adreiluak: ${m1} + ${m2}.`),
            explain: L(`En la cima va ${m1} + ${m2} = ${top}.`, `Gailurrean ${m1} + ${m2} = ${top} doa.`)
          }
        );
      }
      return buildChoiceQuestion(
        L('🔺 Pirámide numérica: cada ladrillo suma los dos de abajo. ¿Qué número falta?',
          '🔺 Zenbaki-piramidea: adreilu bakoitzak beheko biak batzen ditu. Zein zenbaki falta da?'),
        m2,
        [top + m1, m2 + pick([-3, 3]), b1 + b3],
        {
          visual: LL(pyramidHTML(top, m1, '?', b1, b2, b3)),
          hint: L(`🔍 Puedes sumar ${b2} + ${b3} (los dos de abajo) o restar ${top} − ${m1}.`,
                  `🔍 ${b2} + ${b3} batu dezakezu (beheko biak) edo ${top} − ${m1} kendu.`),
          explain: L(`${b2} + ${b3} = ${m2}, y se comprueba porque ${m1} + ${m2} = ${top}.`,
                     `${b2} + ${b3} = ${m2}, eta egiaztatzen da ${m1} + ${m2} = ${top} delako.`)
        }
      );
    },
    // 3) Suma combinada de 3 números grandes
    () => {
      const a = rand(11, 29) * 5, b = rand(20, 85), c = 100 - (a % 100 || 50);
      const r = a + b + c;
      return buildChoiceQuestion(
        `⚡ ${a} + ${b} + ${c} = ?`,
        r,
        [r + 10, r - 10, r + pick([-5, 5])],
        {
          hint: L(`🔍 Agrupa con astucia: primero suma ${a} + ${c} = ${a + c}, y luego añade ${b}.`,
                  `🔍 Elkartu azkar: lehenik batu ${a} + ${c} = ${a + c}, eta gero gehitu ${b}.`),
          explain: L(`${a} + ${c} = ${a + c}, y ${a + c} + ${b} = ${r}.`,
                     `${a} + ${c} = ${a + c}, eta ${a + c} + ${b} = ${r}.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   5. RESTAR (restar)
   ========================================================================== */
window.CURRICULUM_GEN.restar = {
  bajo: [
    // 1) Resta visual con dibujos tachados (hasta 10)
    () => {
      const a = rand(4, 10), b = rand(1, a - 1), r = a - b;
      const it = pick(ITEMS);
      return buildChoiceQuestion(
        `${a} − ${b} = ?`,
        r,
        nearInts(r, 2, 0, 2),
        {
          visual: LL(subCrossedHTML(a, b, it.id)),
          hint: L(`🔍 Había ${a} y hemos tachado ${b}. Cuenta cuántos quedan SIN tachar.`,
                  `🔍 ${a} zeuden eta ${b} marratu ditugu. Zenbatu zenbat geratzen diren marratu GABE.`),
          explain: L(`Si a ${a} le quitamos ${b}, quedan ${r}.`, `${a}ri ${b} kenduta, ${r} geratzen dira.`)
        }
      );
    },
    // 2) Resta mental del 11 al 18
    () => {
      const a = rand(11, 18), b = rand(3, 8), r = a - b;
      const it = pick(ITEMS);
      return buildChoiceQuestion(
        `${a} − ${b} = ?`,
        r,
        nearInts(r, 2, 1, 2),
        {
          visual: LL(subCrossedHTML(a, b, it.id)),
          hint: L(`🔍 Cuenta hacia atrás ${b} pasos desde ${a}, o cuenta desde ${b} hasta llegar a ${a}.`,
                  `🔍 Zenbatu atzerantz ${b} pauso ${a}tik, edo zenbatu ${b}tik ${a}ra iritsi arte.`),
          explain: L(`${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`)
        }
      );
    },
    // 3) ¿Cuánto falta para llegar?
    () => {
      const goal = pick([10, 12, 15]), have = rand(3, goal - 2), r = goal - have;
      return buildChoiceQuestion(
        L(`🎯 Tienes ${have} puntos y necesitas ${goal}. ¿Cuántos te FALTAN?`,
          `🎯 ${have} puntu dituzu eta ${goal} behar dituzu. Zenbat FALTA zaizkizu?`),
        r,
        nearInts(r, 2, 1, 2),
        {
          hint: L(`🔍 Calcula la resta ${goal} − ${have} (cuenta desde ${have} hasta ${goal}).`,
                  `🔍 Kalkulatu ${goal} − ${have} kenketa (zenbatu ${have}tik ${goal}era).`),
          explain: L(`Te faltan ${goal} − ${have} = ${r} puntos.`, `${goal} − ${have} = ${r} puntu falta zaizkizu.`)
        }
      );
    }
  ],

  medio: [
    // 1) Resta vertical de 2 cifras (sin y con llevadas)
    () => {
      const borrow = Math.random() < 0.6;
      const u1 = borrow ? rand(1, 5) : rand(5, 9);
      const u2 = borrow ? rand(u1 + 1, 9) : rand(1, u1);
      const d1 = rand(4, 9), d2 = rand(1, d1 - 1);
      const a = d1 * 10 + u1, b = d2 * 10 + u2, r = a - b;
      const trapNoBorrow = (d1 - d2) * 10 + Math.abs(u1 - u2);
      return buildChoiceQuestion(
        L('➖ Calcula la resta:', '➖ Kalkulatu kenketa:'),
        r,
        [trapNoBorrow !== r ? trapNoBorrow : r + 10, r + pick([-2, 2, 10])],
        {
          visual: verticalOpBilingual(a, b, '−', 2),
          hint: borrow
            ? L(`🔍 Como a ${u1} no le puedes quitar ${u2}, toma 1 decena: ${10 + u1} − ${u2} = ${10 + u1 - u2}, y resta 1 a las decenas.`,
                `🔍 ${u1}ri ezin diozunez ${u2} kendu, hartu hamarreko 1: ${10 + u1} − ${u2} = ${10 + u1 - u2}, eta kendu 1 hamarrekoei.`)
            : L(`🔍 Resta unidades (${u1}−${u2}) y después decenas (${d1}−${d2}).`,
                `🔍 Kendu unitateak (${u1}−${u2}) eta gero hamarrekoak (${d1}−${d2}).`),
          explain: L(`${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`)
        }
      );
    },
    // 2) Término desconocido en la resta: A − [ ? ] = R  o  [ ? ] − B = R
    () => {
      const findSub = Math.random() < 0.5;
      if (findSub) {
        const a = rand(30, 75), ans = rand(8, 25), rem = a - ans;
        return buildChoiceQuestion(
          L(`🔎 ¿Qué número falta?  ${a} − [ ? ] = ${rem}`,
            `🔎 Zein zenbaki falta da?  ${a} − [ ? ] = ${rem}`),
          ans,
          [a + rem, ans + pick([-3, 3])],
          {
            hint: L(`🔍 Si teníamos ${a} y quedan ${rem}, hemos quitado ${a} − ${rem}.`,
                    `🔍 ${a} bagenuen eta ${rem} geratzen badira, ${a} − ${rem} kendu dugu.`),
            explain: L(`${a} − ${ans} = ${rem} porque ${a} − ${rem} = ${ans}.`,
                       `${a} − ${ans} = ${rem}, ${a} − ${rem} = ${ans} delako.`)
          }
        );
      }
      const b = rand(9, 24), rem = rand(15, 45), ans = b + rem;
      return buildChoiceQuestion(
        L(`🔎 ¿Qué número falta al principio?  [ ? ] − ${b} = ${rem}`,
          `🔎 Zein zenbaki falta da hasieran?  [ ? ] − ${b} = ${rem}`),
        ans,
        [Math.abs(rem - b), ans + pick([-4, 4])],
        {
          hint: L(`🔍 Al quitar ${b} quedaron ${rem}. Para saber cuánto había antes, SUMA: ${rem} + ${b}.`,
                  `🔍 ${b} kenduta ${rem} geratu ziren. Lehen zenbat zegoen jakiteko, BATU: ${rem} + ${b}.`),
          explain: L(`La resta se comprueba sumando: ${rem} + ${b} = ${ans}, así que ${ans} − ${b} = ${rem}.`,
                     `Kenketa batuketarekin egiaztatzen da: ${rem} + ${b} = ${ans}; beraz, ${ans} − ${b} = ${rem}.`)
        }
      );
    }
  ],

  alto: [
    // 1) Resta de 3 cifras con ceros intermedios (ej. 500 - 167 o 604 - 238)
    () => {
      const a = pick([300, 400, 500, 600, 700, 405, 503, 602, 804]);
      const b = rand(126, a - 85);
      const r = a - b;
      return buildChoiceQuestion(
        L('➖ Resta de tres cifras (¡cuidado con los ceros!):',
          '➖ Hiru zifrako kenketa (kontuz zeroekin!):'),
        r,
        [r + 10, r - 10, r + 100],
        {
          visual: verticalOpBilingual(a, b, '−', 3),
          hint: L(`🔍 Comprueba tu respuesta mentalmente: el resultado + ${b} tiene que dar exactamente ${a}.`,
                  `🔍 Egiaztatu buruz: emaitza + ${b} eginda zehazki ${a} eman behar du.`),
          explain: L(`${a} − ${b} = ${r} (comprobación: ${r} + ${b} = ${a}).`,
                     `${a} − ${b} = ${r} (egiaztapena: ${r} + ${b} = ${a}).`)
        }
      );
    },
    // 2) Resta encadenada: A - B - C
    () => {
      const a = rand(90, 160), b = rand(18, 38), c = rand(12, 32);
      const r = a - b - c;
      return buildChoiceQuestion(
        `⚡ ${a} − ${b} − ${c} = ?`,
        r,
        [a - (b - c), r + 10, r - pick([2, 4])],
        {
          hint: L(`🔍 Puedes restar paso a paso (${a} − ${b} = ${a - b}, y luego − ${c}) o juntar lo que quitas (${b} + ${c} = ${b + c}).`,
                  `🔍 Pausoz pauso kendu dezakezu (${a} − ${b} = ${a - b}, eta gero − ${c}) edo kentzen duzuna batu (${b} + ${c} = ${b + c}).`),
          explain: L(`${a} − ${b} = ${a - b}, y ${a - b} − ${c} = ${r}.`,
                     `${a} − ${b} = ${a - b}, eta ${a - b} − ${c} = ${r}.`)
        }
      );
    },
    // 3) Incógnita con 3 cifras
    () => {
      const b = rand(120, 260), rem = rand(140, 320), ans = b + rem;
      return buildChoiceQuestion(
        L(`⚖️ Averigua el número oculto:  [ ? ] − ${b} = ${rem}`,
          `⚖️ Aurkitu ezkutuko zenbakia:  [ ? ] − ${b} = ${rem}`),
        ans,
        [Math.abs(rem - b), ans - 10, ans + 20],
        {
          hint: L(`🔍 Usa la operación inversa: suma ${rem} + ${b}.`,
                  `🔍 Erabili alderantzizko eragiketa: batu ${rem} + ${b}.`),
          explain: L(`El número inicial es ${rem} + ${b} = ${ans}.`, `Hasierako zenbakia ${rem} + ${b} = ${ans} da.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   6. MULTIPLICAR (multiplicar)
   ========================================================================== */
window.CURRICULUM_GEN.multiplicar = {
  bajo: [
    // 1) Matriz visual de filas x columnas
    () => {
      const rows = rand(2, 4), cols = rand(2, 5), r = rows * cols;
      const it = pick(['estrella', 'galleta', 'manzana']);
      return buildChoiceQuestion(
        L(`✖️ Hay ${rows} filas con ${cols} dibujos en cada fila: ${rows} × ${cols} = ?`,
          `✖️ ${rows} errenkada daude, bakoitzean ${cols} irudirekin: ${rows} × ${cols} = ?`),
        r,
        [rows + cols, r + cols, Math.max(1, r - 2)],
        {
          visual: LL(multArrayHTML(rows, cols, it)),
          hint: L(`🔍 Suma ${rows} veces ${cols}: ${Array(rows).fill(cols).join(' + ')} = ${r}.`,
                  `🔍 Batu ${rows} aldiz ${cols}: ${Array(rows).fill(cols).join(' + ')} = ${r}.`),
          explain: L(`${rows} filas × ${cols} columnas = ${r} en total.`,
                     `${rows} errenkada × ${cols} zutabe = ${r} guztira.`)
        }
      );
    },
    // 2) De suma repetida a multiplicación (tablas del 2, 5, 10)
    () => {
      const base = pick([2, 3, 5, 10]), times = rand(2, 5), r = base * times;
      const sumStr = Array(times).fill(base).join(' + ');
      return buildChoiceQuestion(
        L(`🔁 ${sumStr} es lo mismo que ${times} × ${base}. ¿Cuánto da?`,
          `🔁 ${sumStr} eta ${times} × ${base} gauza bera dira. Zenbat da?`),
        r,
        [times + base, r + base],
        {
          hint: L(`🔍 Cuenta de ${base} en ${base} (${times} veces).`,
                  `🔍 Zenbatu ${base}naka (${times} aldiz).`),
          explain: L(`${times} veces ${base} es ${times} × ${base} = ${r}.`,
                     `${times} aldiz ${base} = ${times} × ${base} = ${r}.`)
        }
      );
    },
    // 3) Tablas iniciales (1, 2, 5, 10)
    () => {
      const a = pick([1, 2, 5, 10]), b = rand(2, 9), r = a * b;
      return buildChoiceQuestion(
        `${a} × ${b} = ?`,
        r,
        [a + b, r + a, Math.max(1, r - 2)],
        {
          hint: a === 2
            ? L(`🔍 Multiplicar por 2 es calcular el DOBLE: ${b} + ${b}.`, `🔍 Bider 2 egitea BIKOITZA kalkulatzea da: ${b} + ${b}.`)
            : a === 10
              ? L(`🔍 Multiplicar por 10 es añadir un 0 a la derecha del ${b}.`, `🔍 Bider 10 egitea ${b}ren eskuinean 0 bat gehitzea da.`)
              : L(`🔍 Cuenta con los dedos de ${a} en ${a}.`, `🔍 Zenbatu hatzekin ${a}naka.`),
          explain: L(`${a} × ${b} = ${r}.`, `${a} × ${b} = ${r}.`)
        }
      );
    }
  ],

  medio: [
    // 1) Todas las tablas del 3 al 9
    () => {
      const a = rand(3, 9), b = rand(3, 9), r = a * b;
      return buildChoiceQuestion(
        `⚡ ${a} × ${b} = ?`,
        r,
        [r + a, r - b, a * (b + 1) - 1],
        {
          hint: L(`🔍 Si no recuerdas ${a}×${b}, piensa en ${a}×${b - 1} (${a * (b - 1)}) y súmale ${a}.`,
                  `🔍 ${a}×${b} gogoratzen ez baduzu, pentsatu ${a}×${b - 1} (${a * (b - 1)}) eta gehitu ${a}.`),
          explain: L(`Por la tabla del ${a}: ${a} × ${b} = ${r}.`, `${a}ren taularen arabera: ${a} × ${b} = ${r}.`)
        }
      );
    },
    // 2) Factor perdido: A × [ ? ] = P
    () => {
      const a = rand(3, 9), ans = rand(3, 9), p = a * ans;
      return buildChoiceQuestion(
        L(`🔎 ¿Qué factor falta?  ${a} × [ ? ] = ${p}`,
          `🔎 Zein biderkagai falta da?  ${a} × [ ? ] = ${p}`),
        ans,
        nearInts(ans, 2, 1, 2),
        {
          hint: L(`🔍 Repasa la tabla del ${a}: ¿por qué número multiplicas ${a} para que dé ${p}?`,
                  `🔍 Errepasatu ${a}ren taula: zein zenbakirekin biderkatzen duzu ${a}, ${p} emateko?`),
          explain: L(`${a} × ${ans} = ${p}.`, `${a} × ${ans} = ${p}.`)
        }
      );
    },
    // 3) Multiplicar por decenas exactas (ej. 6 × 40)
    () => {
      const a = rand(3, 9), d = rand(2, 8), b = d * 10, r = a * b;
      return buildChoiceQuestion(
        `${a} × ${b} = ?`,
        r,
        [a * d, r + 10, (a + d) * 10],
        {
          hint: L(`🔍 Multiplica primero sin el cero (${a} × ${d} = ${a * d}) y añade el 0 al final.`,
                  `🔍 Biderkatu lehenik zerorik gabe (${a} × ${d} = ${a * d}) eta gehitu 0a amaieran.`),
          explain: L(`${a} × ${d} = ${a * d}, y añadiendo el cero: ${r}.`,
                     `${a} × ${d} = ${a * d}, eta zeroa gehituta: ${r}.`)
        }
      );
    }
  ],

  alto: [
    // 1) Multiplicación de 2 o 3 cifras por 1 cifra (vertical)
    () => {
      const a = Math.random() < 0.5 ? rand(24, 89) : rand(115, 248);
      const b = rand(3, 7), r = a * b;
      return buildChoiceQuestion(
        L('✖️ Calcula la multiplicación:', '✖️ Kalkulatu biderketa:'),
        r,
        [r - b, r + 10, r - 10],
        {
          visual: verticalOpBilingual(a, b, '×', a >= 100 ? 3 : 2),
          hint: a < 100
            ? L(`🔍 Descompón ${a} = ${Math.floor(a / 10) * 10} + ${a % 10}: calcula ${Math.floor(a / 10) * 10}×${b} (${Math.floor(a / 10) * 10 * b}) + ${a % 10}×${b} (${(a % 10) * b}).`,
                `🔍 Deskonposatu ${a} = ${Math.floor(a / 10) * 10} + ${a % 10}: kalkulatu ${Math.floor(a / 10) * 10}×${b} (${Math.floor(a / 10) * 10 * b}) + ${a % 10}×${b} (${(a % 10) * b}).`)
            : L(`🔍 Multiplica unidades, decenas y centenas por ${b} sumando las llevadas.`,
                `🔍 Biderkatu unitateak, hamarrekoak eta ehunekoak ${b}z, eramandakoak batuz.`),
          explain: L(`${a} × ${b} = ${r}.`, `${a} × ${b} = ${r}.`)
        }
      );
    },
    // 2) Multiplicación de 2 cifras × 2 cifras
    () => {
      const a = rand(12, 26), b = pick([11, 12, 14, 15, 20, 21]), r = a * b;
      const bTens = Math.floor(b / 10) * 10, bUnits = b % 10;
      return buildChoiceQuestion(
        `🚀 ${a} × ${b} = ?`,
        r,
        [a * bTens + bUnits, r + a, r - 10],
        {
          hint: L(`🔍 Separa ${b} en ${bTens} + ${bUnits}: calcula ${a}×${bTens} (${a * bTens}) + ${a}×${bUnits} (${a * bUnits}).`,
                  `🔍 Banatu ${b} = ${bTens} + ${bUnits}: kalkulatu ${a}×${bTens} (${a * bTens}) + ${a}×${bUnits} (${a * bUnits}).`),
          explain: L(`${a}×${bTens}=${a * bTens} y ${a}×${bUnits}=${a * bUnits} → ${a * bTens}+${a * bUnits}=${r}.`,
                     `${a}×${bTens}=${a * bTens} eta ${a}×${bUnits}=${a * bUnits} → ${a * bTens}+${a * bUnits}=${r}.`)
        }
      );
    },
    // 3) Propiedad asociativa inteligente: ej. 25 × 7 × 4 o 5 × 13 × 2
    () => {
      const pair = pick([[2, 5], [4, 25], [2, 50]]);
      const mid = rand(3, 9);
      const terms = [pair[0], mid, pair[1]];
      const roundProd = pair[0] * pair[1];
      const r = roundProd * mid;
      return buildChoiceQuestion(
        `⚡ ${terms[0]} × ${terms[1]} × ${terms[2]} = ?`,
        r,
        [r + roundProd, r - 10, (terms[0] + terms[2]) * mid],
        {
          hint: L(`🔍 ¡El orden de los factores no altera el producto! Multiplica primero ${pair[0]} × ${pair[1]} = ${roundProd}.`,
                  `🔍 Biderkagaien ordenak ez du emaitza aldatzen! Biderkatu lehenik ${pair[0]} × ${pair[1]} = ${roundProd}.`),
          explain: L(`(${pair[0]} × ${pair[1]}) × ${mid} = ${roundProd} × ${mid} = ${r}.`,
                     `(${pair[0]} × ${pair[1]}) × ${mid} = ${roundProd} × ${mid} = ${r}.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   7. DIVIDIR (dividir)
   ========================================================================== */
window.CURRICULUM_GEN.dividir = {
  bajo: [
    // 1) Reparto equitativo visual en cajas iguales
    () => {
      const boxes = rand(2, 4), perBox = rand(2, 5), total = boxes * perBox;
      const it = getItemById(pick(['galleta', 'manzana', 'estrella']));
      return buildChoiceQuestion(
        L(`📦 Repartimos ${total} ${it.esPlural} en ${boxes} cajas iguales (${total} ÷ ${boxes}). ¿Cuántas van en cada caja?`,
          `📦 ${total} ${it.euStem} ${boxes} kutxa berdinetan banatzen ditugu (${total} ÷ ${boxes}). Zenbat doaz kutxa bakoitzean?`),
        perBox,
        [boxes, perBox + 1, perBox + 2],
        {
          visual: LL(divBoxesHTML(boxes, perBox, it.id)),
          hint: L(`🔍 Mira una sola caja del dibujo y cuenta cuántas ${it.esPlural} tiene dentro.`,
                  `🔍 Begiratu marrazkiko kutxa bakar bati eta zenbatu zenbat ${it.euStem} dituen barruan.`),
          explain: L(`${total} ÷ ${boxes} = ${perBox} en cada caja (porque ${boxes} × ${perBox} = ${total}).`,
                     `${total} ÷ ${boxes} = ${perBox} kutxa bakoitzean (${boxes} × ${perBox} = ${total} delako).`)
        }
      );
    },
    // 2) Calcular la MITAD (÷ 2)
    () => {
      const ans = rand(2, 10), total = ans * 2;
      return buildChoiceQuestion(
        L(`✂️ ¿Cuánto es la MITAD de ${total}? (${total} ÷ 2)`,
          `✂️ Zenbat da ${total}ren ERDIA? (${total} ÷ 2)`),
        ans,
        [total * 2, ans + pick([-1, 1, 2]) > 0 ? ans + pick([1, 2]) : ans + 1],
        {
          hint: L(`🔍 Busca qué número sumado consigo mismo da ${total}: [ ? ] + [ ? ] = ${total}.`,
                  `🔍 Bilatu zein zenbakik bere buruarekin batuta ${total} ematen duen: [ ? ] + [ ? ] = ${total}.`),
          explain: L(`La mitad de ${total} es ${total} ÷ 2 = ${ans}.`,
                     `${total}ren erdia ${total} ÷ 2 = ${ans} da.`)
        }
      );
    },
    // 3) Divisiones exactas sencillas (÷2, ÷3, ÷5, ÷10)
    () => {
      const d = pick([2, 3, 5, 10]), ans = rand(2, 6), total = d * ans;
      return buildChoiceQuestion(
        `${total} ÷ ${d} = ?`,
        ans,
        nearInts(ans, 2, 1, 2),
        {
          hint: L(`🔍 Piensa en la tabla del ${d}: ${d} × [ ? ] = ${total}.`,
                  `🔍 Pentsatu ${d}ren taulan: ${d} × [ ? ] = ${total}.`),
          explain: L(`${total} ÷ ${d} = ${ans} porque ${d} × ${ans} = ${total}.`,
                     `${total} ÷ ${d} = ${ans}, ${d} × ${ans} = ${total} delako.`)
        }
      );
    }
  ],

  medio: [
    // 1) Divisiones exactas con todas las tablas (4..9)
    () => {
      const d = rand(4, 9), ans = rand(3, 9), total = d * ans;
      return buildChoiceQuestion(
        `➗ ${total} ÷ ${d} = ?`,
        ans,
        nearInts(ans, 2, 2, 2),
        {
          visual: LL(schoolDivBoxHTML(total, d, '?', '')),
          hint: L(`🔍 Pregúntate: ¿qué número multiplicado por ${d} da ${total}?`,
                  `🔍 Galdetu zeure buruari: zein zenbakik ${d}rekin biderkatuta ematen du ${total}?`),
          explain: L(`${total} ÷ ${d} = ${ans} (ya que ${d} × ${ans} = ${total}).`,
                     `${total} ÷ ${d} = ${ans} (${d} × ${ans} = ${total} baita).`)
        }
      );
    },
    // 2) Familia multiplicación-división
    () => {
      const a = rand(4, 9), b = rand(4, 9), p = a * b;
      return buildChoiceQuestion(
        L(`🔄 Si sabemos que ${a} × ${b} = ${p}, ¿cuánto es ${p} ÷ ${a}?`,
          `🔄 Baldin badakigu ${a} × ${b} = ${p} dela, zenbat da ${p} ÷ ${a}?`),
        b,
        [a !== b ? a : b + 1, b + 2],
        {
          hint: L(`🔍 ¡No hace falta calcular! La división deshace la multiplicación.`,
                  `🔍 Ez da kalkulatu behar! Zatiketak biderketa desegiten du.`),
          explain: L(`Si ${a} × ${b} = ${p}, entonces ${p} ÷ ${a} = ${b}.`,
                     `${a} × ${b} = ${p} bada, orduan ${p} ÷ ${a} = ${b}.`)
        }
      );
    },
    // 3) Dividir decenas exactas (ej. 240 ÷ 6)
    () => {
      const d = rand(3, 8), q = rand(3, 9), total = d * q * 10, ans = q * 10;
      return buildChoiceQuestion(
        `${total} ÷ ${d} = ?`,
        ans,
        [q, ans + 10, ans - 10],
        {
          hint: L(`🔍 Divide primero ${d * q} ÷ ${d} = ${q} y coloca el cero al final.`,
                  `🔍 Zatitu lehenik ${d * q} ÷ ${d} = ${q} eta jarri zeroa amaieran.`),
          explain: L(`${d * q} ÷ ${d} = ${q}, por tanto ${total} ÷ ${d} = ${ans}.`,
                     `${d * q} ÷ ${d} = ${q}; beraz, ${total} ÷ ${d} = ${ans}.`)
        }
      );
    }
  ],

  alto: [
    // 1) División exacta de 2-3 cifras entre 1 cifra con caja de dividir
    () => {
      const d = rand(3, 8), ans = rand(14, 36), total = d * ans;
      return buildChoiceQuestion(
        L('➗ Calcula el cociente exacto de la división:', '➗ Kalkulatu zatiketaren zatidura zehatza:'),
        ans,
        [ans + 2, ans - 2, ans + 10],
        {
          visual: LL(schoolDivBoxHTML(total, d, '?', '0')),
          hint: L(`🔍 Reparte primero las decenas (${Math.floor(ans / 10) * 10 * d} ÷ ${d} = ${Math.floor(ans / 10) * 10}) y luego las unidades restantes (${(ans % 10) * d} ÷ ${d} = ${ans % 10}).`,
                  `🔍 Banatu lehenik hamarrekoak (${Math.floor(ans / 10) * 10 * d} ÷ ${d} = ${Math.floor(ans / 10) * 10}) eta gero gainerako unitateak (${(ans % 10) * d} ÷ ${d} = ${ans % 10}).`),
          explain: L(`${total} ÷ ${d} = ${ans} exactos (${d} × ${ans} = ${total}).`,
                     `${total} ÷ ${d} = ${ans} zehatz (${d} × ${ans} = ${total}).`)
        }
      );
    },
    // 2) División entera CON RESTO (Cociente y Resto)
    () => {
      const d = rand(4, 8), q = rand(5, 9), rem = rand(1, d - 1);
      const D = d * q + rem;
      const ansLbl = L(`Cociente ${q} y resto ${rem}`, `Zatidura ${q} eta hondarra ${rem}`);
      const w1 = L(`Cociente ${q - 1} y resto ${rem + d}`, `Zatidura ${q - 1} eta hondarra ${rem + d}`);
      const w2 = L(`Cociente ${q} y resto ${rem === 1 ? 2 : rem - 1}`, `Zatidura ${q} eta hondarra ${rem === 1 ? 2 : rem - 1}`);
      return buildChoiceQuestion(
        L(`➗ En la división ${D} ÷ ${d}, ¿cuál es el COCIENTE y el RESTO?`,
          `➗ ${D} ÷ ${d} zatiketan, zein dira ZATIDURA eta HONDARRA?`),
        ansLbl,
        [w1, w2],
        {
          visual: LL(schoolDivBoxHTML(D, d, '?', '?')),
          type: 'estimate',
          hint: L(`🔍 Busca en la tabla del ${d} sin pasarte de ${D}: ${d} × ${q} = ${d * q}. Lo que falta hasta ${D} es el resto (y el resto SIEMPRE es menor que ${d}).`,
                  `🔍 Bilatu ${d}ren taulan ${D} pasa gabe: ${d} × ${q} = ${d * q}. ${D} arte falta dena hondarra da (eta hondarra BETI ${d} baino txikiagoa da).`),
          explain: L(`${d} × ${q} = ${d * q}, y hasta ${D} sobra ${rem} (menor que ${d}). Prueba de la división: ${d}×${q}+${rem}=${D}.`,
                     `${d} × ${q} = ${d * q}, eta ${D} arte ${rem} geratzen da (${d} baino txikiagoa). Froga: ${d}×${q}+${rem}=${D}.`)
        }
      );
    },
    // 3) Hallar el Dividendo usando la prueba de la división (D = d × c + r)
    () => {
      const d = rand(4, 7), q = rand(6, 12), rem = rand(1, d - 1);
      const D = d * q + rem;
      return buildChoiceQuestion(
        L(`🧩 Prueba de la división: al dividir un número entre ${d}, el cociente es ${q} y el resto es ${rem}. ¿Cuál era ese número?`,
          `🧩 Zatiketaren froga: zenbaki bat ${d}z zatitzean, zatidura ${q} da eta hondarra ${rem}. Zein zen zenbaki hori?`),
        D,
        [d * q, d * (q + rem), D + d],
        {
          visual: LL(schoolDivBoxHTML('?', d, q, `(${rem})`)),
          hint: L(`🔍 Fórmula de la prueba: Dividendo = divisor × cociente + resto → ${d} × ${q} + ${rem}.`,
                  `🔍 Frogaren formula: Zatikizuna = zatitzailea × zatidura + hondarra → ${d} × ${q} + ${rem}.`),
          explain: L(`${d} × ${q} + ${rem} = ${d * q} + ${rem} = ${D}.`,
                     `${d} × ${q} + ${rem} = ${d * q} + ${rem} = ${D}.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   8. PROBLEMAS MATEMÁTICOS (problemas)
   ========================================================================== */
window.CURRICULUM_GEN.problemas = {
  bajo: [
    // 1) Juntar (Suma con apoyo visual)
    () => {
      const a = rand(3, 8), b = rand(2, 7), r = a + b;
      return buildChoiceQuestion(
        L(`🍎 Ane tiene ${a} manzanas en su cesta y su abuelo le regala ${b} manzanas más.\n¿Cuántas manzanas tiene ahora en total?`,
          `🍎 Anek ${a} sagar ditu saskian eta aitonak beste ${b} sagar oparitu dizkio.\nZenbat sagar ditu orain guztira?`),
        L(`${r} manzanas`, `${r} sagar`),
        [L(`${Math.abs(a - b)} manzanas`, `${Math.abs(a - b)} sagar`), L(`${r + 2} manzanas`, `${r + 2} sagar`)],
        {
          visual: LL(sumVisualGroupsHTML(a, b, 'manzana')),
          hint: L(`🔍 Como le regalan más, tenemos que JUNTAR (sumar): ${a} + ${b}.`,
                  `🔍 Gehiago oparitzen dizkiotenez, ELKARTU (batu) behar dugu: ${a} + ${b}.`),
          explain: L(`Juntamos las ${a} que tenía con las ${b} nuevas: ${a} + ${b} = ${r} manzanas.`,
                     `Zituen ${a}ak eta ${b} berriak elkartzen ditugu: ${a} + ${b} = ${r} sagar.`)
        }
      );
    },
    // 2) Quitar / volar / bajar (Resta con apoyo visual)
    () => {
      const a = rand(6, 12), b = rand(2, a - 2), r = a - b;
      return buildChoiceQuestion(
        L(`🎈 En la fiesta había ${a} globos inflados, pero se han explotado ${b}.\n¿Cuántos globos quedan enteros?`,
          `🎈 Festan ${a} puxika puztuta zeuden, baina ${b} lehertu dira.\nZenbat puxika geratzen dira osorik?`),
        L(`${r} globos`, `${r} puxika`),
        [L(`${a + b} globos`, `${a + b} puxika`), L(`${r + 1} globos`, `${r + 1} puxika`)],
        {
          visual: LL(subCrossedHTML(a, b, 'globo')),
          hint: L(`🔍 Si se explotan globos, quedan MENOS. Tenemos que RESTAR: ${a} − ${b}.`,
                  `🔍 Puxikak lehertzen badira, GUTXIAGO geratzen dira. KENDU behar dugu: ${a} − ${b}.`),
          explain: L(`Había ${a} y quitamos ${b}: ${a} − ${b} = ${r} globos.`,
                     `${a} zeuden eta ${b} kentzen ditugu: ${a} − ${b} = ${r} puxika.`)
        }
      );
    },
    // 3) Cuántos faltan (pecera)
    () => {
      const goal = rand(9, 15), have = rand(3, goal - 3), r = goal - have;
      return buildChoiceQuestion(
        L(`🐟 En la pecera caben ${goal} peces. Ahora mismo nadan ${have} peces.\n¿Cuántos peces más pueden entrar hasta llenarla?`,
          `🐟 Arrainontzian ${goal} arrain sartzen dira. Orain ${have} arrain dabiltza igerian.\nZenbat arrain gehiago sar daitezke bete arte?`),
        L(`${r} peces`, `${r} arrain`),
        [L(`${goal + have} peces`, `${goal + have} arrain`), L(`${r + 2} peces`, `${r + 2} arrain`)],
        {
          visual: LL(`<div class="story-banner">🐟 × ${have}  ➡️  🏠 ${goal}</div>`),
          hint: L(`🔍 Cuenta cuántos faltan desde ${have} hasta llegar a ${goal}: ${goal} − ${have}.`,
                  `🔍 Zenbatu zenbat falta diren ${have}tik ${goal}era iristeko: ${goal} − ${have}.`),
          explain: L(`Faltan ${goal} − ${have} = ${r} peces para llegar a ${goal}.`,
                     `${goal} − ${have} = ${r} arrain falta dira ${goal}era iristeko.`)
        }
      );
    },
    // 4) Dos grupos iguales sencillos
    () => {
      const n = rand(3, 8), r = n + n;
      return buildChoiceQuestion(
        L(`🦋 Jon ha visto ${n} mariposas por la mañana y otras ${n} por la tarde.\n¿Cuántas mariposas ha visto en todo el día?`,
          `🦋 Jonek ${n} tximeleta ikusi ditu goizean eta beste ${n} arratsaldean.\nZenbat tximeleta ikusi ditu egun osoan?`),
        L(`${r} mariposas`, `${r} tximeleta`),
        [L(`${n} mariposas`, `${n} tximeleta`), L(`${r + 2} mariposas`, `${r + 2} tximeleta`)],
        {
          visual: LL(sumVisualGroupsHTML(n, n, 'mariposa')),
          hint: L(`🔍 Suma las de la mañana y las de la tarde: ${n} + ${n}.`,
                  `🔍 Batu goizekoak eta arratsaldekoak: ${n} + ${n}.`),
          explain: L(`${n} + ${n} = ${r} mariposas en total.`, `${n} + ${n} = ${r} tximeleta guztira.`)
        }
      );
    }
  ],

  medio: [
    // 1) Multiplicación en contexto (sobres de cromos / cajas)
    () => {
      const packs = rand(4, 8), each = rand(5, 9), r = packs * each;
      return buildChoiceQuestion(
        L(`🃏 Miren compra ${packs} sobres de cromos. En cada sobre vienen ${each} cromos.\n¿Cuántos cromos consigue en total?`,
          `🃏 Mirenek ${packs} kromo-zorro erosi ditu. Zorro bakoitzean ${each} kromo datoz.\nZenbat kromo lortu ditu guztira?`),
        L(`${r} cromos`, `${r} kromo`),
        [L(`${packs + each} cromos`, `${packs + each} kromo`), L(`${r - each} cromos`, `${r - each} kromo`)],
        {
          visual: LL(`<div class="story-banner">🃏 ${packs} × ${each}</div>`),
          hint: L(`🔍 Todos los sobres traen la misma cantidad (${each}), así que MULTIPLICAMOS: ${packs} × ${each}.`,
                  `🔍 Zorro guztiek kopuru bera dakarte (${each}), beraz BIDERKATU egiten dugu: ${packs} × ${each}.`),
          explain: L(`${packs} sobres × ${each} cromos = ${r} cromos.`,
                     `${packs} zorro × ${each} kromo = ${r} kromo.`)
        }
      );
    },
    // 2) Reparto equitativo (División)
    () => {
      const kids = rand(4, 7), each = rand(4, 8), total = kids * each;
      return buildChoiceQuestion(
        L(`🍪 Queremos repartir ${total} galletas en partes iguales entre ${kids} amigos.\n¿Cuántas galletas recibe cada uno?`,
          `🍪 ${total} gaileta zati berdinetan banatu nahi ditugu ${kids} lagunen artean.\nZenbat gaileta jasoko ditu bakoitzak?`),
        L(`${each} galletas`, `${each} gaileta`),
        [L(`${total - kids} galletas`, `${total - kids} gaileta`), L(`${each + 2} galletas`, `${each + 2} gaileta`)],
        {
          visual: LL(`<div class="story-banner">🍪 ${total} ÷ 🧑‍🤝‍🧑 ${kids}</div>`),
          hint: L(`🔍 Repartir en partes iguales significa DIVIDIR: ${total} ÷ ${kids}.`,
                  `🔍 Zati berdinetan banatzeak ZATITZEA esan nahi du: ${total} ÷ ${kids}.`),
          explain: L(`${total} ÷ ${kids} = ${each} galletas para cada amigo.`,
                     `${total} ÷ ${kids} = ${each} gaileta lagun bakoitzarentzat.`)
        }
      );
    },
    // 3) Problema de 2 pasos con dinero (€): comprar 2 cosas y calcular el cambio
    () => {
      const p1 = rand(4, 8), p2 = rand(3, 7), bill = 20;
      const spent = p1 + p2, change = bill - spent;
      return buildChoiceQuestion(
        L(`💶 Unai compra un cuento de ${p1} € y un estuche de ${p2} €. Paga con un billete de ${bill} €.\n¿Cuánto dinero le devuelven?`,
          `💶 Unaik ${p1} €-ko ipuin bat eta ${p2} €-ko estutxe bat erosi ditu. ${bill} €-ko billete batekin ordaindu du.\nZenbat diru itzuliko diote?`),
        `${change} €`,
        [`${spent} €`, `${bill - p1} €`],
        {
          visual: LL(`<div class="story-banner">📕 ${p1}€ + ✏️ ${p2}€  ⬅️ 💵 ${bill}€</div>`),
          hint: L(`🔍 Paso 1: suma lo que gasta (${p1} + ${p2} = ${spent} €). Paso 2: réstalo de los ${bill} €.`,
                  `🔍 1. urratsa: batu gastatzen duena (${p1} + ${p2} = ${spent} €). 2. urratsa: kendu ${bill} €-tik.`),
          explain: L(`Gasta ${p1}+${p2}=${spent} €, y le devuelven ${bill}−${spent}=${change} €.`,
                     `${p1}+${p2}=${spent} € gastatu ditu, eta ${bill}−${spent}=${change} € itzuliko dizkiote.`)
        }
      );
    },
    // 4) Autobús de 2 pasos (suben y bajan)
    () => {
      const ini = rand(28, 48), up = rand(8, 16), down = rand(6, 15);
      const r = ini + up - down;
      return buildChoiceQuestion(
        L(`🚌 En el autobús viajan ${ini} personas. En la parada suben ${up} personas y bajan ${down}.\n¿Cuántas personas siguen ahora en el autobús?`,
          `🚌 Autobusean ${ini} lagun doaz. Geltokian ${up} lagun igo eta ${down} jaitsi dira.\nZenbat lagun doaz orain autobusean?`),
        L(`${r} personas`, `${r} lagun`),
        [L(`${ini - up + down} personas`, `${ini - up + down} lagun`), L(`${ini + up + down} personas`, `${ini + up + down} lagun`)],
        {
          visual: LL(`<div class="story-banner">🚌 ${ini}  ➕ ${up}  ➖ ${down}</div>`),
          hint: L(`🔍 Las que suben se SUMAN (${ini} + ${up} = ${ini + up}) y las que bajan se RESTAN (− ${down}).`,
                  `🔍 Igotzen direnak BATU (${ini} + ${up} = ${ini + up}) eta jaisten direnak KENDU (− ${down}).`),
          explain: L(`${ini} + ${up} = ${ini + up}, y ${ini + up} − ${down} = ${r} personas.`,
                     `${ini} + ${up} = ${ini + up}, eta ${ini + up} − ${down} = ${r} lagun.`)
        }
      );
    }
  ],

  alto: [
    // 1) Compra combinada (multiplicación + suma + resta de cambio)
    () => {
      const nTickets = rand(3, 5), pTicket = rand(7, 9);
      const nPop = rand(2, 3), pPop = rand(4, 5);
      const totalSpent = nTickets * pTicket + nPop * pPop;
      const bill = 50;
      const change = bill - totalSpent;
      return buildChoiceQuestion(
        L(`🎟️ En el cine compran ${nTickets} entradas a ${pTicket} € cada una y ${nPop} cubos de palomitas a ${pPop} € cada uno. Si pagan con ${bill} €, ¿cuánto les sobra?`,
          `🎟️ Zineman ${pTicket} €-ko ${nTickets} sarrera eta ${pPop} €-ko ${nPop} krispeta-ontzi erosi dituzte. ${bill} €-rekin ordaintzen badute, zenbat geratzen zaie?`),
        `${change} €`,
        [`${totalSpent} €`, `${bill - nTickets * pTicket} €`],
        {
          visual: LL(`<div class="story-banner">🎟️ ${nTickets}×${pTicket}€ + 🍿 ${nPop}×${pPop}€ ⬅️ 💵 ${bill}€</div>`),
          hint: L(`🔍 1º Entradas: ${nTickets}×${pTicket}=${nTickets * pTicket}€. 2º Palomitas: ${nPop}×${pPop}=${nPop * pPop}€. 3º Resta el gasto total a ${bill}€.`,
                  `🔍 1. Sarrerak: ${nTickets}×${pTicket}=${nTickets * pTicket}€. 2. Krispetak: ${nPop}×${pPop}=${nPop * pPop}€. 3. Kendu gastu osoa ${bill}€-tik.`),
          explain: L(`Gasto total: ${nTickets * pTicket} + ${nPop * pPop} = ${totalSpent} €. Vuelta: ${bill} − ${totalSpent} = ${change} €.`,
                     `Gastu osoa: ${nTickets * pTicket} + ${nPop * pPop} = ${totalSpent} €. Itzulera: ${bill} − ${totalSpent} = ${change} €.`)
        }
      );
    },
    // 2) Juntar y luego repartir en estanterías iguales
    () => {
      const shelves = pick([4, 5, 6]);
      const perShelf = rand(12, 22);
      const total = shelves * perShelf;
      const boxA = Math.floor(total * 0.6);
      const boxB = total - boxA;
      return buildChoiceQuestion(
        L(`📚 La biblioteca recibe una caja con ${boxA} libros y otra con ${boxB} libros. Los colocan todos en partes iguales en ${shelves} estanterías.\n¿Cuántos libros van en cada estantería?`,
          `📚 Liburutegiak ${boxA} liburuko kutxa bat eta ${boxB} liburuko beste bat jaso ditu. Denak zati berdinetan jarri dituzte ${shelves} apalategitan.\nZenbat liburu doaz apalategi bakoitzean?`),
        L(`${perShelf} libros`, `${perShelf} liburu`),
        [L(`${total} libros`, `${total} liburu`), L(`${perShelf + 4} libros`, `${perShelf + 4} liburu`)],
        {
          visual: LL(`<div class="story-banner">📦(${boxA} + ${boxB}) ÷ 🗄️ ${shelves}</div>`),
          hint: L(`🔍 Primero suma todos los libros (${boxA} + ${boxB} = ${total}) y luego divide entre ${shelves}.`,
                  `🔍 Lehenik batu liburu guztiak (${boxA} + ${boxB} = ${total}) eta gero zatitu ${shelves}z.`),
          explain: L(`(${boxA} + ${boxB}) ÷ ${shelves} = ${total} ÷ ${shelves} = ${perShelf} libros por estantería.`,
                     `(${boxA} + ${boxB}) ÷ ${shelves} = ${total} ÷ ${shelves} = ${perShelf} liburu apalategiko.`)
        }
      );
    },
    // 3) Interpretación inteligente del resto (autobuses necesarios para una excursión)
    () => {
      const cap = pick([30, 40, 50]);
      const fullBuses = rand(2, 4);
      const extraKids = rand(5, cap - 5);
      const students = fullBuses * cap + extraKids;
      const needed = fullBuses + 1;
      return buildChoiceQuestion(
        L(`🚌 A la excursión del colegio van ${students} estudiantes. En cada autobús caben como máximo ${cap} plazas.\n¿Cuántos autobuses hay que contratar para que NO se quede nadie sin ir?`,
          `🚌 Eskolako txangora ${students} ikasle doaz. Autobus bakoitzean gehienez ${cap} leku daude.\nZenbat autobus kontratatu behar dira INOR kanpoan ez geratzeko?`),
        L(`${needed} autobuses`, `${needed} autobus`),
        [L(`${fullBuses} autobuses`, `${fullBuses} autobus`), L(`${needed + 1} autobuses`, `${needed + 1} autobus`)],
        {
          visual: LL(`<div class="story-banner">🧒 ${students} ÷ 🚌 ${cap}</div>`),
          hint: L(`🔍 ${fullBuses} autobuses llevan ${fullBuses * cap} plazas y aún sobran ${extraKids} estudiantes. ¡Esos ${extraKids} también necesitan autobús!`,
                  `🔍 ${fullBuses} autobusek ${fullBuses * cap} leku dituzte eta oraindik ${extraKids} ikasle geratzen dira. Horiek ere autobusa behar dute!`),
          explain: L(`${students} ÷ ${cap} da cociente ${fullBuses} y resto ${extraKids}. Con ${fullBuses} autobuses faltarían plazas, así que hacen falta ${needed} autobuses.`,
                     `${students} ÷ ${cap} eginda zatidura ${fullBuses} eta hondarra ${extraKids} da. Inor ez geratzeko ${needed} autobus behar dira.`)
        }
      );
    },
    // 4) Problema con dato trampa y dos operaciones
    () => {
      const trays = rand(5, 8), perTray = pick([12, 15, 20]), sold = rand(25, 45), hour = rand(7, 9);
      const made = trays * perTray, left = made - sold;
      return buildChoiceQuestion(
        L(`🥐 Una panadería abre a las ${hour} de la mañana y hornea ${trays} bandejas con ${perTray} cruasanes cada una. Por la mañana vende ${sold} cruasanes.\n¿Cuántos cruasanes quedan por vender?`,
          `🥐 Okindegi batek goizeko ${hour}etan irekitzen du eta ${trays} erretilu labean egiten ditu, bakoitzean ${perTray} croissantekin. Goizean ${sold} croissant saldu ditu.\nZenbat croissant geratzen dira saltzeko?`),
        L(`${left} cruasanes`, `${left} croissant`),
        [L(`${left + hour} cruasanes`, `${left + hour} croissant`), L(`${made} cruasanes`, `${made} croissant`)],
        {
          visual: LL(`<div class="story-banner">🥐 ${trays} × ${perTray} − ${sold}</div>`),
          hint: L(`🔍 ¡Ojo! La hora (${hour}) es un dato que NO hace falta. Multiplica ${trays}×${perTray} y luego resta los ${sold} vendidos.`,
                  `🔍 Kontuz! Ordua (${hour}) behar EZ den datua da. Biderkatu ${trays}×${perTray} eta gero kendu saldutako ${sold}ak.`),
          explain: L(`Hornean ${trays}×${perTray}=${made} y tras vender ${sold} quedan ${made}−${sold}=${left}. (Las ${hour} de la mañana era un dato trampa).`,
                     `${trays}×${perTray}=${made} egin dituzte eta ${sold} saldu ondoren ${made}−${sold}=${left} geratzen dira. (${hour}ak datu-tranpa zen).`)
        }
      );
    }
  ]
};
