'use strict';
/* ==========================================================================
   GENERADORES CURRICULARES TRILINGÜES (ES · EU · EN) — PARTE 2:
   4. Sumar, 5. Restar, 6. Multiplicar, 7. Dividir, 8. Problemas Matemáticos
   Con apoyo pictográfico ARASAAC, etiquetas skillTag y preajuste manipulativo.
   ========================================================================== */

window.CURRICULUM_GEN = window.CURRICULUM_GEN || {};

function verticalOpBilingual(a, b, sign, cols = 2) {
  const headEs = cols === 3
    ? `<span class="cdu-c">C</span> <span class="cdu-d">D</span> <span class="cdu-u">U</span>`
    : `<span class="cdu-d">D</span> <span class="cdu-u">U</span>`;
  const headEu = cols === 3
    ? `<span class="cdu-c">E</span> <span class="cdu-d">H</span> <span class="cdu-u">U</span>`
    : `<span class="cdu-d">H</span> <span class="cdu-u">U</span>`;
  const headEn = cols === 3
    ? `<span class="cdu-c">H</span> <span class="cdu-d">T</span> <span class="cdu-u">O</span>`
    : `<span class="cdu-d">T</span> <span class="cdu-u">O</span>`;
  const pad = n => String(n).padStart(cols + 1, '\u00A0');
  const make = head => `<div class="op-vertical-box">
    <div class="cdu-head">${head}</div>
    <div>${pad(a)}</div>
    <div class="op-line">${sign}${String(b).padStart(cols, '\u00A0')}</div>
    <div class="op-ans-q">?</div>
  </div>`;
  return L(make(headEs), make(headEu), make(headEn));
}
window.verticalOpBilingualGlobal = verticalOpBilingual;

function sumVisualGroupsHTML(a, b, itemId) {
  const it = getItemById(itemId);
  const mk = n => Array.from({ length: n }, () => `<span style="display:inline-block;width:2.05rem;height:2.05rem;">${it.svg}</span>`).join('');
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
  return `<div class="mult-array" style="grid-template-columns:repeat(${cols}, 1.85rem);">${cells}</div>`;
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
   4. SUMAR / BATUKETAK / ADDITION (sumar)
   ========================================================================== */
window.CURRICULUM_GEN.sumar = {
  bajo: [
    () => {
      const a = rand(1, 5), b = rand(1, 5), r = a + b;
      const it = pick(ITEMS);
      return buildChoiceQuestion(
        `${a} + ${b} = ?`,
        r,
        nearInts(r, 3, 1, 3),
        {
          skillTag: 'sumas_basicas',
          manipPreset: { a, b, sign: '+' },
          visual: LL(sumVisualGroupsHTML(a, b, it.id)),
          hint: L(`🔍 Junta los dos grupos o sitúate en el ${a} de la Recta Numérica y da +${b} saltos.`,
                  `🔍 Elkartu bi taldeak edo kokatu ${a} zenbakian Zuzen Numerikoan eta egin +${b} jauzi.`,
                  `🔍 Count both groups together, or start at ${a} on the Number Line and jump +${b} steps.`),
          explain: L(`${a} más ${b} es igual a ${r}.`, `${a} gehi ${b} berdin ${r} da.`, `${a} plus ${b} equals ${r}.`)
        }
      );
    },
    () => {
      const a = rand(1, 9), ans = 10 - a;
      let segs = '';
      for (let i = 0; i < 10; i++) segs += `<div class="seg ${i < a ? 'full' : ''}"></div>`;
      return buildChoiceQuestion(
        L(`🤝 Amigos del 10: ${a} + [ ? ] = 10`,
          `🤝 10aren lagunak: ${a} + [ ? ] = 10`,
          `🤝 Friends of 10: ${a} + [ ? ] = 10`),
        ans,
        nearInts(ans, 3, 1, 3),
        {
          skillTag: 'sumas_basicas',
          manipPreset: { a, b: ans, sign: '+' },
          visual: LL(`<div class="fracbar">${segs}</div>`),
          hint: L(`🔍 Tienes ${a} casillas llenas de 10. Cuenta cuántas faltan hasta 10 en la barra o en la Recta.`,
                  `🔍 10etik ${a} lauki beteta dituzu. Zenbatu zenbat falta diren 10era iristeko.`,
                  `🔍 ${a} out of 10 spaces are filled. Count how many empty spaces are left to make 10.`),
          explain: L(`${a} + ${ans} = 10. ¡${a} y ${ans} son pareja del 10!`,
                     `${a} + ${ans} = 10. ${a} eta ${ans} 10aren bikotea dira!`,
                     `${a} + ${ans} = 10. ${a} and ${ans} make 10!`)
        }
      );
    },
    () => {
      const a = rand(6, 12), b = rand(3, 8), r = a + b;
      return buildChoiceQuestion(
        `${a} + ${b} = ?`,
        r,
        nearInts(r, 3, 2, 3),
        {
          skillTag: 'sumas_basicas',
          manipPreset: { a, b, sign: '+' },
          hint: L(`🔍 Abre la Recta Numérica (ya situada en ${a}) y pulsa +1 ${b} veces hacia la derecha.`,
                  `🔍 Ireki Zuzen Numerikoa (${a} zenbakian kokatuta) eta sakatu +1 ${b} aldiz eskuinera.`,
                  `🔍 Open the Number Line (already at ${a}) and hop +1 ${b} times to the right.`),
          explain: L(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      );
    }
  ],

  medio: [
    () => {
      const carry = Math.random() < 0.6;
      const u1 = carry ? rand(5, 9) : rand(1, 4);
      const u2 = carry ? rand(10 - u1, 9) : rand(1, 8 - u1);
      const a = rand(1, 5) * 10 + u1;
      const b = rand(1, 3) * 10 + u2;
      const r = a + b;
      return buildChoiceQuestion(
        L('➕ Calcula la suma:', '➕ Kalkulatu batuketa:', '➕ Solve the addition:'),
        r,
        [carry ? r - 10 : r + 10, r + 1, r - 1],
        {
          skillTag: carry ? 'sumas_con_llevada' : 'sumas_sin_llevada',
          colStartHint: true,
          manipPreset: { a, b, sign: '+' },
          visual: verticalOpBilingual(a, b, '+', 2),
          hint: carry
            ? L(`🔍 Unidades (azul): ${u1} + ${u2} = ${u1 + u2}. En Base 10, 10 azules forman 1 barra roja (llevada).`,
                `🔍 Unitateak (urdina): ${u1} + ${u2} = ${u1 + u2}. Oinarri 10ean, 10 urdinek barra gorri 1 osatzen dute.`,
                `🔍 Ones (blue): ${u1} + ${u2} = ${u1 + u2}. In Base-10, 10 blue ones regroup into 1 red ten-bar.`)
            : L(`🔍 Empieza por la columna U (azul): ${u1}+${u2}, y después la columna D (roja).`,
                `🔍 Hasi U zutabetik (urdina): ${u1}+${u2}, eta gero H zutabea (gorria).`,
                `🔍 Start with the O ones column (blue): ${u1}+${u2}, then add the T tens column (red).`),
          explain: L(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      );
    },
    () => {
      const a = rand(12, 38), ans = rand(8, 29), total = a + ans;
      return buildChoiceQuestion(
        L(`🔎 ¿Qué número falta?  ${a} + [ ? ] = ${total}`,
          `🔎 Zein zenbaki falta da?  ${a} + [ ? ] = ${total}`,
          `🔎 Find the missing number:  ${a} + [ ? ] = ${total}`),
        ans,
        [total + a, ans + 2, Math.max(1, ans - 2), ans + 10],
        {
          skillTag: 'termino_desconocido',
          manipPreset: { a, b: ans, sign: '+' },
          hint: L(`🔍 Usa la Recta Numérica desde ${a} y da saltos de +10 y +1 hasta llegar a ${total}.`,
                  `🔍 Erabili Zuzen Numerikoa ${a}tik eta egin +10 eta +1 jauziak ${total}era iritsi arte.`,
                  `🔍 Start at ${a} on the Number Line and jump by +10 and +1 until you reach ${total}.`),
          explain: L(`Como ${total} − ${a} = ${ans}, entonces ${a} + ${ans} = ${total}.`,
                     `${total} − ${a} = ${ans} denez, ${a} + ${ans} = ${total} da.`,
                     `Since ${total} − ${a} = ${ans}, we get ${a} + ${ans} = ${total}.`)
        }
      );
    },
    () => {
      const p1 = rand(2, 8), p2 = 10 - p1, c = rand(5, 19);
      const terms = shuffle([p1, p2, c]);
      const r = 10 + c;
      return buildChoiceQuestion(
        `⚡ ${terms[0]} + ${terms[1]} + ${terms[2]} = ?`,
        r,
        nearInts(r, 3, 5, 3),
        {
          skillTag: 'sumas_basicas',
          manipPreset: { a: 10, b: c, sign: '+' },
          hint: L(`🔍 ¡Truco! Junta primero la pareja que suma 10 (${p1} + ${p2} = 10) y luego añade ${c}.`,
                  `🔍 Trukua! Elkartu lehenik 10 batzen duen bikotea (${p1} + ${p2} = 10) eta gero gehitu ${c}.`,
                  `🔍 Tip! Pair the numbers that make 10 first (${p1} + ${p2} = 10), then add ${c}.`),
          explain: L(`(${p1} + ${p2}) + ${c} = 10 + ${c} = ${r}.`,
                     `(${p1} + ${p2}) + ${c} = 10 + ${c} = ${r}.`,
                     `(${p1} + ${p2}) + ${c} = 10 + ${c} = ${r}.`)
        }
      );
    }
  ],

  alto: [
    () => {
      const a = rand(145, 589), b = rand(136, 388), r = a + b;
      return buildChoiceQuestion(
        L('➕ Suma de tres cifras:', '➕ Hiru zifrako batuketa:', '➕ 3-digit addition:'),
        r,
        [r - 10, r + 10, r + 2],
        {
          skillTag: 'sumas_con_llevada',
          colStartHint: true,
          manipPreset: { a, b, sign: '+' },
          visual: verticalOpBilingual(a, b, '+', 3),
          hint: L(`🔍 Empieza por Unidades (azul: ${a % 10}+${b % 10}), luego Decenas (rojo) y por último Centenas (verde).`,
                  `🔍 Hasi Unitateetatik (urdina: ${a % 10}+${b % 10}), gero Hamarrekoak (gorria) eta Ehunekoak (berdea).`,
                  `🔍 Start with Ones (blue: ${a % 10}+${b % 10}), then Tens (red), and finally Hundreds (green).`),
          explain: L(`${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`, `${a} + ${b} = ${r}.`)
        }
      );
    },
    () => {
      const b1 = rand(8, 25), b2 = rand(9, 25), b3 = rand(7, 24);
      const m1 = b1 + b2, m2 = b2 + b3, top = m1 + m2;
      const askTop = Math.random() < 0.6;
      if (askTop) {
        return buildChoiceQuestion(
          L('🔺 Pirámide numérica: cada ladrillo es la SUMA de los dos de abajo. ¿Qué va en la cima?',
            '🔺 Zenbaki-piramidea: adreilu bakoitza beheko bien BATURA da. Zer doa gailurrean?',
            '🔺 Number pyramid: each brick is the SUM of the two bricks below it. What goes at the top?'),
          top,
          [b1 + b2 + b3, top + 10, top - 2],
          {
            skillTag: 'piramides_numericas',
            manipPreset: { a: m1, b: m2, sign: '+' },
            visual: LL(pyramidHTML('?', m1, m2, b1, b2, b3)),
            hint: L(`🔍 Suma los dos ladrillos del piso intermedio: ${m1} + ${m2}.`,
                    `🔍 Batu tarteko solairuko bi adreiluak: ${m1} + ${m2}.`,
                    `🔍 Add the two middle bricks together: ${m1} + ${m2}.`),
            explain: L(`En la cima va ${m1} + ${m2} = ${top}.`,
                       `Gailurrean ${m1} + ${m2} = ${top} doa.`,
                       `The top brick is ${m1} + ${m2} = ${top}.`)
          }
        );
      }
      return buildChoiceQuestion(
        L('🔺 Pirámide numérica: cada ladrillo suma los dos de abajo. ¿Qué número falta?',
          '🔺 Zenbaki-piramidea: adreilu bakoitzak beheko biak batzen ditu. Zein zenbaki falta da?',
          '🔺 Number pyramid: each brick adds the two below it. Which number is missing?'),
        m2,
        [top + m1, m2 + 3, b1 + b3],
        {
          skillTag: 'piramides_numericas',
          manipPreset: { a: b2, b: b3, sign: '+' },
          visual: LL(pyramidHTML(top, m1, '?', b1, b2, b3)),
          hint: L(`🔍 Suma los dos ladrillos que sostienen el hueco: ${b2} + ${b3}.`,
                  `🔍 Batu hutsunearen azpiko bi adreiluak: ${b2} + ${b3}.`,
                  `🔍 Add the two bricks right under the [ ? ] brick: ${b2} + ${b3}.`),
          explain: L(`${b2} + ${b3} = ${m2}, y se comprueba porque ${m1} + ${m2} = ${top}.`,
                     `${b2} + ${b3} = ${m2}, eta egiaztatzen da ${m1} + ${m2} = ${top} delako.`,
                     `${b2} + ${b3} = ${m2}, and we can check that ${m1} + ${m2} = ${top}.`)
        }
      );
    },
    () => {
      const a = rand(11, 29) * 5, b = rand(20, 85), c = 100 - (a % 100 || 50);
      const r = a + b + c;
      return buildChoiceQuestion(
        `⚡ ${a} + ${b} + ${c} = ?`,
        r,
        [r + 10, r - 10, r + 5],
        {
          skillTag: 'piramides_numericas',
          hint: L(`🔍 Agrupa primero ${a} + ${c} = ${a + c} (decena redonda) y después añade ${b}.`,
                  `🔍 Elkartu lehenik ${a} + ${c} = ${a + c} eta gero gehitu ${b}.`,
                  `🔍 Group ${a} + ${c} = ${a + c} first (a round number), then add ${b}.`),
          explain: L(`${a} + ${c} = ${a + c}, y ${a + c} + ${b} = ${r}.`,
                     `${a} + ${c} = ${a + c}, eta ${a + c} + ${b} = ${r}.`,
                     `${a} + ${c} = ${a + c}, and ${a + c} + ${b} = ${r}.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   5. RESTAR / KENKETAK / SUBTRACTION (restar)
   ========================================================================== */
window.CURRICULUM_GEN.restar = {
  bajo: [
    () => {
      const a = rand(4, 10), b = rand(1, a - 1), r = a - b;
      const it = pick(ITEMS);
      return buildChoiceQuestion(
        `${a} − ${b} = ?`,
        r,
        nearInts(r, 3, 0, 3),
        {
          skillTag: 'restas_basicas',
          manipPreset: { a, b, sign: '−' },
          visual: LL(subCrossedHTML(a, b, it.id)),
          hint: L(`🔍 Cuenta cuántos quedan SIN tachar, o da ${b} saltos hacia atrás (−1) en la Recta desde ${a}.`,
                  `🔍 Zenbatu zenbat geratzen diren marratu GABE, edo egin ${b} jauzi atzera (−1) ${a}tik.`,
                  `🔍 Count how many are NOT crossed out, or hop ${b} steps back (−1) from ${a} on the Number Line.`),
          explain: L(`Si a ${a} le quitamos ${b}, quedan ${r}.`,
                     `${a}ri ${b} kenduta, ${r} geratzen dira.`,
                     `If we take ${b} away from ${a}, ${r} are left.`)
        }
      );
    },
    () => {
      const a = rand(11, 18), b = rand(3, 8), r = a - b;
      const it = pick(ITEMS);
      return buildChoiceQuestion(
        `${a} − ${b} = ?`,
        r,
        nearInts(r, 3, 1, 3),
        {
          skillTag: 'restas_basicas',
          manipPreset: { a, b, sign: '−' },
          visual: LL(subCrossedHTML(a, b, it.id)),
          hint: L(`🔍 Abre la Recta Numérica situada en ${a} y retrocede ${b} pasos hacia la izquierda.`,
                  `🔍 Ireki Zuzen Numerikoa ${a} zenbakian eta atzeratu ${b} pauso ezkerrera.`,
                  `🔍 Open the Number Line at ${a} and step ${b} spaces to the left.`),
          explain: L(`${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`)
        }
      );
    },
    () => {
      const goal = pick([10, 12, 15]), have = rand(3, goal - 2), r = goal - have;
      return buildChoiceQuestion(
        L(`🎯 Tienes ${have} puntos y necesitas ${goal}. ¿Cuántos te FALTAN?`,
          `🎯 ${have} puntu dituzu eta ${goal} behar dituzu. Zenbat FALTA zaizkizu?`,
          `🎯 You have ${have} points and need ${goal}. How many MORE do you need?`),
        r,
        nearInts(r, 3, 1, 3),
        {
          skillTag: 'restas_basicas',
          manipPreset: { a: have, b: r, sign: '+' },
          hint: L(`🔍 Sitúate en ${have} en la Recta Numérica y cuenta cuántos saltos das hasta tocar el ${goal}.`,
                  `🔍 Kokatu ${have} zenbakian Zuzenean eta zenbatu zenbat jauzi behar diren ${goal}era arte.`,
                  `🔍 Start at ${have} on the Number Line and count how many jumps reach ${goal}.`),
          explain: L(`Te faltan ${goal} − ${have} = ${r} puntos.`,
                     `${goal} − ${have} = ${r} puntu falta zaizkizu.`,
                     `You need ${goal} − ${have} = ${r} more points.`)
        }
      );
    }
  ],

  medio: [
    () => {
      const borrow = Math.random() < 0.6;
      const u1 = borrow ? rand(1, 5) : rand(5, 9);
      const u2 = borrow ? rand(u1 + 1, 9) : rand(1, u1);
      const d1 = rand(4, 9), d2 = rand(1, d1 - 1);
      const a = d1 * 10 + u1, b = d2 * 10 + u2, r = a - b;
      const trapNoBorrow = (d1 - d2) * 10 + Math.abs(u1 - u2);
      return buildChoiceQuestion(
        L('➖ Calcula la resta:', '➖ Kalkulatu kenketa:', '➖ Solve the subtraction:'),
        r,
        [trapNoBorrow !== r ? trapNoBorrow : r + 10, r + 2, Math.max(0, r - 2)],
        {
          skillTag: borrow ? 'restas_con_llevada' : 'restas_sin_llevada',
          colStartHint: true,
          manipPreset: { a, b, sign: '−' },
          visual: verticalOpBilingual(a, b, '−', 2),
          hint: borrow
            ? L(`🔍 En Bloques Base 10 tienes ${a}: cambia 1 barra roja por 10 unidades azules (${10 + u1} azules − ${u2}).`,
                `🔍 Oinarri 10ean ${a} duzu: aldatu barra gorri 1 = 10 urdin (${10 + u1} urdin − ${u2}).`,
                `🔍 In Base-10 Blocks you have ${a}: trade 1 red ten-bar for 10 blue ones (${10 + u1} blue − ${u2}).`)
            : L(`🔍 Empieza por Unidades (azul): ${u1}−${u2}, y luego Decenas (rojo): ${d1}−${d2}.`,
                `🔍 Hasi Unitateetatik (urdina): ${u1}−${u2}, eta gero Hamarrekoak (gorria): ${d1}−${d2}.`,
                `🔍 Start with Ones (blue): ${u1}−${u2}, then Tens (red): ${d1}−${d2}.`),
          explain: L(`${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`, `${a} − ${b} = ${r}.`)
        }
      );
    },
    () => {
      const findSub = Math.random() < 0.5;
      if (findSub) {
        const a = rand(30, 75), ans = rand(8, 25), rem = a - ans;
        return buildChoiceQuestion(
          L(`🔎 ¿Qué número falta?  ${a} − [ ? ] = ${rem}`,
            `🔎 Zein zenbaki falta da?  ${a} − [ ? ] = ${rem}`,
            `🔎 Find the missing number:  ${a} − [ ? ] = ${rem}`),
          ans,
          [a + rem, ans + 3, Math.max(1, ans - 3)],
          {
            skillTag: 'termino_desconocido',
            manipPreset: { a, b: rem, sign: '−' },
            hint: L(`🔍 Retrocede en la Recta Numérica desde ${a} hasta ${rem}, o calcula ${a} − ${rem}.`,
                    `🔍 Atzeratu Zuzen Numerikoan ${a}tik ${rem} arte, edo kalkulatu ${a} − ${rem}.`,
                    `🔍 Hop backward on the Number Line from ${a} to ${rem}, or compute ${a} − ${rem}.`),
            explain: L(`${a} − ${ans} = ${rem} porque ${a} − ${rem} = ${ans}.`,
                       `${a} − ${ans} = ${rem}, ${a} − ${rem} = ${ans} delako.`,
                       `${a} − ${ans} = ${rem} because ${a} − ${rem} = ${ans}.`)
          }
        );
      }
      const b = rand(9, 24), rem = rand(15, 45), ans = b + rem;
      return buildChoiceQuestion(
        L(`🔎 ¿Qué número falta al principio?  [ ? ] − ${b} = ${rem}`,
          `🔎 Zein zenbaki falta da hasieran?  [ ? ] − ${b} = ${rem}`,
          `🔎 Find the starting number:  [ ? ] − ${b} = ${rem}`),
        ans,
        [Math.abs(rem - b), ans + 4, ans - 4],
        {
          skillTag: 'termino_desconocido',
          manipPreset: { a: rem, b, sign: '+' },
          hint: L(`🔍 Al quitar ${b} quedaron ${rem}. Junta de nuevo ambos números: ${rem} + ${b}.`,
                  `🔍 ${b} kenduta ${rem} geratu ziren. Elkartu berriro biak: ${rem} + ${b}.`,
                  `🔍 After taking away ${b}, ${rem} were left. Put them back together: ${rem} + ${b}.`),
          explain: L(`La resta se comprueba sumando: ${rem} + ${b} = ${ans}, así que ${ans} − ${b} = ${rem}.`,
                     `Kenketa batuketarekin egiaztatzen da: ${rem} + ${b} = ${ans}; beraz, ${ans} − ${b} = ${rem}.`,
                     `Check subtraction by adding: ${rem} + ${b} = ${ans}, so ${ans} − ${b} = ${rem}.`)
        }
      );
    }
  ],

  alto: [
    () => {
      const a = pick([300, 400, 500, 600, 700, 405, 503, 602, 804]);
      const b = rand(126, a - 85);
      const r = a - b;
      return buildChoiceQuestion(
        L('➖ Resta de tres cifras (¡cuidado con los ceros!):',
          '➖ Hiru zifrako kenketa (kontuz zeroekin!):',
          '➖ 3-digit subtraction (watch out for zeros!):'),
        r,
        [r + 10, r - 10, r + 100],
        {
          skillTag: 'restas_con_ceros',
          colStartHint: true,
          manipPreset: { a, b, sign: '−' },
          visual: verticalOpBilingual(a, b, '−', 3),
          hint: L(`🔍 En Bloques Base 10 puedes cambiar 1 placa verde (100) por 10 barras rojas, y 1 barra roja por 10 azules.`,
                  `🔍 Oinarri 10ean plaka berde 1 = 10 barra gorri, eta barra gorri 1 = 10 urdin alda ditzakezu.`,
                  `🔍 In Base-10 Blocks, trade 1 green flat (100) for 10 red bars, and 1 red bar for 10 blue ones.`),
          explain: L(`${a} − ${b} = ${r} (comprobación: ${r} + ${b} = ${a}).`,
                     `${a} − ${b} = ${r} (egiaztapena: ${r} + ${b} = ${a}).`,
                     `${a} − ${b} = ${r} (check: ${r} + ${b} = ${a}).`)
        }
      );
    },
    () => {
      const a = rand(90, 160), b = rand(18, 38), c = rand(12, 32);
      const r = a - b - c;
      return buildChoiceQuestion(
        `⚡ ${a} − ${b} − ${c} = ?`,
        r,
        [a - (b - c), r + 10, Math.max(0, r - 3)],
        {
          skillTag: 'restas_con_llevada',
          manipPreset: { a: Math.min(100, a), b, sign: '−' },
          hint: L(`🔍 Resta primero ${a} − ${b} = ${a - b}, y al resultado quítale ${c}.`,
                  `🔍 Kendu lehenik ${a} − ${b} = ${a - b}, eta emaitzari kendu ${c}.`,
                  `🔍 Subtract ${a} − ${b} = ${a - b} first, then subtract ${c}.`),
          explain: L(`${a} − ${b} = ${a - b}, y ${a - b} − ${c} = ${r}.`,
                     `${a} − ${b} = ${a - b}, eta ${a - b} − ${c} = ${r}.`,
                     `${a} − ${b} = ${a - b}, and ${a - b} − ${c} = ${r}.`)
        }
      );
    },
    () => {
      const b = rand(120, 260), rem = rand(140, 320), ans = b + rem;
      return buildChoiceQuestion(
        L(`⚖️ Averigua el número oculto:  [ ? ] − ${b} = ${rem}`,
          `⚖️ Aurkitu ezkutuko zenbakia:  [ ? ] − ${b} = ${rem}`,
          `⚖️ Find the hidden number:  [ ? ] − ${b} = ${rem}`),
        ans,
        [Math.abs(rem - b), ans - 10, ans + 20],
        {
          skillTag: 'termino_desconocido',
          manipPreset: { a: rem, b, sign: '+' },
          hint: L(`🔍 Usa la operación inversa: suma ${rem} + ${b}.`,
                  `🔍 Erabili alderantzizko eragiketa: batu ${rem} + ${b}.`,
                  `🔍 Use the inverse operation: add ${rem} + ${b}.`),
          explain: L(`El número inicial es ${rem} + ${b} = ${ans}.`,
                     `Hasierako zenbakia ${rem} + ${b} = ${ans} da.`,
                     `The starting number is ${rem} + ${b} = ${ans}.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   6. MULTIPLICAR / BIDERKETAK / MULTIPLICATION (multiplicar)
   ========================================================================== */
window.CURRICULUM_GEN.multiplicar = {
  bajo: [
    () => {
      const rows = rand(2, 4), cols = rand(2, 5), r = rows * cols;
      const it = pick(['estrella', 'galleta', 'manzana']);
      return buildChoiceQuestion(
        L(`✖️ Hay ${rows} filas con ${cols} dibujos en cada fila: ${rows} × ${cols} = ?`,
          `✖️ ${rows} errenkada daude, bakoitzean ${cols} irudirekin: ${rows} × ${cols} = ?`,
          `✖️ There are ${rows} rows with ${cols} pictures in each row: ${rows} × ${cols} = ?`),
        r,
        [rows + cols, r + cols, Math.max(1, r - 2)],
        {
          skillTag: 'tablas_iniciales',
          visual: LL(multArrayHTML(rows, cols, it)),
          hint: L(`🔍 Suma ${rows} veces ${cols}: ${Array(rows).fill(cols).join(' + ')} = ${r}.`,
                  `🔍 Batu ${rows} aldiz ${cols}: ${Array(rows).fill(cols).join(' + ')} = ${r}.`,
                  `🔍 Add ${cols} together ${rows} times: ${Array(rows).fill(cols).join(' + ')} = ${r}.`),
          explain: L(`${rows} filas × ${cols} columnas = ${r} en total.`,
                     `${rows} errenkada × ${cols} zutabe = ${r} guztira.`,
                     `${rows} rows × ${cols} columns = ${r} in total.`)
        }
      );
    },
    () => {
      const base = pick([2, 3, 5, 10]), times = rand(2, 5), r = base * times;
      const sumStr = Array(times).fill(base).join(' + ');
      return buildChoiceQuestion(
        L(`🔁 ${sumStr} es lo mismo que ${times} × ${base}. ¿Cuánto da?`,
          `🔁 ${sumStr} eta ${times} × ${base} gauza bera dira. Zenbat da?`,
          `🔁 ${sumStr} is the same as ${times} × ${base}. What does it equal?`),
        r,
        [times + base, r + base, Math.max(1, r - base)],
        {
          skillTag: 'tablas_iniciales',
          manipPreset: { a: 0 },
          hint: L(`🔍 Da ${times} saltos de +${base} en la Recta Numérica empezando en 0.`,
                  `🔍 Egin +${base}ko ${times} jauzi Zuzen Numerikoan 0tik hasita.`,
                  `🔍 Make ${times} jumps of +${base} on the Number Line starting from 0.`),
          explain: L(`${times} veces ${base} es ${times} × ${base} = ${r}.`,
                     `${times} aldiz ${base} = ${times} × ${base} = ${r}.`,
                     `${times} groups of ${base} is ${times} × ${base} = ${r}.`)
        }
      );
    },
    () => {
      const a = pick([1, 2, 5, 10]), b = rand(2, 9), r = a * b;
      return buildChoiceQuestion(
        `${a} × ${b} = ?`,
        r,
        [a + b, r + a, Math.max(1, r - 2)],
        {
          skillTag: 'tablas_iniciales',
          hint: a === 2
            ? L(`🔍 Multiplicar por 2 es calcular el DOBLE: ${b} + ${b}.`,
                `🔍 Bider 2 egitea BIKOITZA kalkulatzea da: ${b} + ${b}.`,
                `🔍 Multiplying by 2 means DOUBLING: ${b} + ${b}.`)
            : a === 10
              ? L(`🔍 Multiplicar por 10 son ${b} barras rojas de 10 = ${b * 10}.`,
                  `🔍 Bider 10 egitea 10eko ${b} barra gorri dira = ${b * 10}.`,
                  `🔍 Multiplying by 10 is ${b} red ten-bars = ${b * 10}.`)
              : L(`🔍 Cuenta de ${a} en ${a} en la Recta Numérica.`,
                  `🔍 Zenbatu ${a}naka Zuzen Numerikoan.`,
                  `🔍 Skip-count by ${a}s on the Number Line.`),
          explain: L(`${a} × ${b} = ${r}.`, `${a} × ${b} = ${r}.`, `${a} × ${b} = ${r}.`)
        }
      );
    }
  ],

  medio: [
    () => {
      const a = rand(3, 9), b = rand(3, 9), r = a * b;
      return buildChoiceQuestion(
        `⚡ ${a} × ${b} = ?`,
        r,
        [r + a, r - b, a * (b + 1) - 1],
        {
          skillTag: 'tablas_3_al_9',
          hint: L(`🔍 Si sabes ${a}×${b - 1} = ${a * (b - 1)}, solo súmale ${a} más.`,
                  `🔍 ${a}×${b - 1} = ${a * (b - 1)} badakizu, gehitu beste ${a}.`,
                  `🔍 If you know ${a}×${b - 1} = ${a * (b - 1)}, just add ${a} more.`),
          explain: L(`Por la tabla del ${a}: ${a} × ${b} = ${r}.`,
                     `${a}ren taularen arabera: ${a} × ${b} = ${r}.`,
                     `From the ${a} times table: ${a} × ${b} = ${r}.`)
        }
      );
    },
    () => {
      const a = rand(3, 9), ans = rand(3, 9), p = a * ans;
      return buildChoiceQuestion(
        L(`🔎 ¿Qué factor falta?  ${a} × [ ? ] = ${p}`,
          `🔎 Zein biderkagai falta da?  ${a} × [ ? ] = ${p}`,
          `🔎 Find the missing factor:  ${a} × [ ? ] = ${p}`),
        ans,
        nearInts(ans, 3, 1, 3),
        {
          skillTag: 'tablas_3_al_9',
          hint: L(`🔍 Repasa la tabla del ${a}: ¿cuántos saltos de ${a} llegan hasta ${p}?`,
                  `🔍 Errepasatu ${a}ren taula: ${a}ko zenbat jauzik ematen dute ${p}?`,
                  `🔍 Think of the ${a} times table: how many jumps of ${a} make ${p}?`),
          explain: L(`${a} × ${ans} = ${p}.`, `${a} × ${ans} = ${p}.`, `${a} × ${ans} = ${p}.`)
        }
      );
    },
    () => {
      const a = rand(3, 9), d = rand(2, 8), b = d * 10, r = a * b;
      return buildChoiceQuestion(
        `${a} × ${b} = ?`,
        r,
        [a * d, r + 10, (a + d) * 10],
        {
          skillTag: 'mult_varias_cifras',
          hint: L(`🔍 Multiplica primero sin el cero (${a} × ${d} = ${a * d}) y añade el 0 al final.`,
                  `🔍 Biderkatu lehenik zerorik gabe (${a} × ${d} = ${a * d}) eta gehitu 0a amaieran.`,
                  `🔍 Multiply without the zero first (${a} × ${d} = ${a * d}), then place a 0 at the end.`),
          explain: L(`${a} × ${d} = ${a * d}, y añadiendo el cero: ${r}.`,
                     `${a} × ${d} = ${a * d}, eta zeroa gehituta: ${r}.`,
                     `${a} × ${d} = ${a * d}, and adding the zero gives ${r}.`)
        }
      );
    }
  ],

  alto: [
    () => {
      const a = Math.random() < 0.5 ? rand(24, 89) : rand(115, 248);
      const b = rand(3, 7), r = a * b;
      return buildChoiceQuestion(
        L('✖️ Calcula la multiplicación:', '✖️ Kalkulatu biderketa:', '✖️ Solve the multiplication:'),
        r,
        [r - b, r + 10, r - 10],
        {
          skillTag: 'mult_varias_cifras',
          colStartHint: true,
          visual: verticalOpBilingual(a, b, '×', a >= 100 ? 3 : 2),
          hint: a < 100
            ? L(`🔍 Empieza por Unidades (azul): ${(a % 10)}×${b}=${(a % 10) * b}, y suma a las decenas ${Math.floor(a / 10) * 10}×${b}=${Math.floor(a / 10) * 10 * b}.`,
                `🔍 Hasi Unitateetatik (urdina): ${(a % 10)}×${b}=${(a % 10) * b}, eta batu hamarrekoei ${Math.floor(a / 10) * 10}×${b}=${Math.floor(a / 10) * 10 * b}.`,
                `🔍 Start with Ones (blue): ${(a % 10)}×${b}=${(a % 10) * b}, then add Tens: ${Math.floor(a / 10) * 10}×${b}=${Math.floor(a / 10) * 10 * b}.`)
            : L(`🔍 Multiplica unidades (azul), decenas (rojo) y centenas (verde) por ${b}.`,
                `🔍 Biderkatu unitateak (urdina), hamarrekoak (gorria) eta ehunekoak (berdea) ${b}z.`,
                `🔍 Multiply ones (blue), tens (red), and hundreds (green) by ${b}.`),
          explain: L(`${a} × ${b} = ${r}.`, `${a} × ${b} = ${r}.`, `${a} × ${b} = ${r}.`)
        }
      );
    },
    () => {
      const a = rand(12, 26), b = pick([11, 12, 14, 15, 20, 21]), r = a * b;
      const bTens = Math.floor(b / 10) * 10, bUnits = b % 10;
      return buildChoiceQuestion(
        `🚀 ${a} × ${b} = ?`,
        r,
        [a * bTens + bUnits, r + a, r - 10],
        {
          skillTag: 'mult_varias_cifras',
          hint: L(`🔍 Separa ${b} en ${bTens} + ${bUnits}: calcula ${a}×${bTens} (${a * bTens}) + ${a}×${bUnits} (${a * bUnits}).`,
                  `🔍 Banatu ${b} = ${bTens} + ${bUnits}: kalkulatu ${a}×${bTens} (${a * bTens}) + ${a}×${bUnits} (${a * bUnits}).`,
                  `🔍 Split ${b} into ${bTens} + ${bUnits}: compute ${a}×${bTens} (${a * bTens}) + ${a}×${bUnits} (${a * bUnits}).`),
          explain: L(`${a}×${bTens}=${a * bTens} y ${a}×${bUnits}=${a * bUnits} → ${a * bTens}+${a * bUnits}=${r}.`,
                     `${a}×${bTens}=${a * bTens} eta ${a}×${bUnits}=${a * bUnits} → ${a * bTens}+${a * bUnits}=${r}.`,
                     `${a}×${bTens}=${a * bTens} and ${a}×${bUnits}=${a * bUnits} → ${a * bTens}+${a * bUnits}=${r}.`)
        }
      );
    },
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
          skillTag: 'mult_varias_cifras',
          hint: L(`🔍 Multiplica primero los extremos redondos: ${pair[0]} × ${pair[1]} = ${roundProd}.`,
                  `🔍 Biderkatu lehenik mutur biribilak: ${pair[0]} × ${pair[1]} = ${roundProd}.`,
                  `🔍 Multiply the friendly outer pair first: ${pair[0]} × ${pair[1]} = ${roundProd}.`),
          explain: L(`(${pair[0]} × ${pair[1]}) × ${mid} = ${roundProd} × ${mid} = ${r}.`,
                     `(${pair[0]} × ${pair[1]}) × ${mid} = ${roundProd} × ${mid} = ${r}.`,
                     `(${pair[0]} × ${pair[1]}) × ${mid} = ${roundProd} × ${mid} = ${r}.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   7. DIVIDIR / ZATIKETAK / DIVISION (dividir)
   ========================================================================== */
window.CURRICULUM_GEN.dividir = {
  bajo: [
    () => {
      const boxes = rand(2, 4), perBox = rand(2, 5), total = boxes * perBox;
      const it = getItemById(pick(['galleta', 'manzana', 'estrella']));
      return buildChoiceQuestion(
        L(`📦 Repartimos ${total} ${it.esPlural} en ${boxes} cajas iguales (${total} ÷ ${boxes}). ¿Cuántas van en cada caja?`,
          `📦 ${total} ${it.euStem} ${boxes} kutxa berdinetan banatzen ditugu (${total} ÷ ${boxes}). Zenbat doaz kutxa bakoitzean?`,
          `📦 We share ${total} ${it.enPlural} equally into ${boxes} boxes (${total} ÷ ${boxes}). How many go in each box?`),
        perBox,
        [boxes, perBox + 1, perBox + 2, total],
        {
          skillTag: 'reparto_visual',
          usePictos: true,
          visual: LL(divBoxesHTML(boxes, perBox, it.id)),
          hint: L(`🔍 Mira una sola caja del dibujo y cuenta cuántas tiene dentro.`,
                  `🔍 Begiratu marrazkiko kutxa bakar bati eta zenbatu zenbat dituen barruan.`,
                  `🔍 Look at just one box in the picture and count how many are inside it.`),
          explain: L(`${total} ÷ ${boxes} = ${perBox} en cada caja (porque ${boxes} × ${perBox} = ${total}).`,
                     `${total} ÷ ${boxes} = ${perBox} kutxa bakoitzean (${boxes} × ${perBox} = ${total} delako).`,
                     `${total} ÷ ${boxes} = ${perBox} in each box (because ${boxes} × ${perBox} = ${total}).`)
        }
      );
    },
    () => {
      const ans = rand(2, 10), total = ans * 2;
      return buildChoiceQuestion(
        L(`✂️ ¿Cuánto es la MITAD de ${total}? (${total} ÷ 2)`,
          `✂️ Zenbat da ${total}ren ERDIA? (${total} ÷ 2)`,
          `✂️ What is HALF of ${total}? (${total} ÷ 2)`),
        ans,
        [total * 2, ans + 1, ans + 2],
        {
          skillTag: 'reparto_visual',
          manipPreset: { a: total },
          hint: L(`🔍 Busca qué número sumado consigo mismo da ${total}: [ ? ] + [ ? ] = ${total}.`,
                  `🔍 Bilatu zein zenbakik bere buruarekin batuta ${total} ematen duen: [ ? ] + [ ? ] = ${total}.`,
                  `🔍 Find which number added to itself equals ${total}: [ ? ] + [ ? ] = ${total}.`),
          explain: L(`La mitad de ${total} es ${total} ÷ 2 = ${ans}.`,
                     `${total}ren erdia ${total} ÷ 2 = ${ans} da.`,
                     `Half of ${total} is ${total} ÷ 2 = ${ans}.`)
        }
      );
    },
    () => {
      const d = pick([2, 3, 5, 10]), ans = rand(2, 6), total = d * ans;
      return buildChoiceQuestion(
        `${total} ÷ ${d} = ?`,
        ans,
        nearInts(ans, 3, 1, 3),
        {
          skillTag: 'division_exacta',
          hint: L(`🔍 Piensa en la tabla del ${d}: ${d} × [ ? ] = ${total}.`,
                  `🔍 Pentsatu ${d}ren taulan: ${d} × [ ? ] = ${total}.`,
                  `🔍 Use the ${d} times table: ${d} × [ ? ] = ${total}.`),
          explain: L(`${total} ÷ ${d} = ${ans} porque ${d} × ${ans} = ${total}.`,
                     `${total} ÷ ${d} = ${ans}, ${d} × ${ans} = ${total} delako.`,
                     `${total} ÷ ${d} = ${ans} because ${d} × ${ans} = ${total}.`)
        }
      );
    }
  ],

  medio: [
    () => {
      const d = rand(4, 9), ans = rand(3, 9), total = d * ans;
      return buildChoiceQuestion(
        `➗ ${total} ÷ ${d} = ?`,
        ans,
        nearInts(ans, 3, 2, 3),
        {
          skillTag: 'division_exacta',
          visual: LL(schoolDivBoxHTML(total, d, '?', '')),
          hint: L(`🔍 Pregúntate: ¿qué número multiplicado por ${d} da ${total}?`,
                  `🔍 Galdetu zeure buruari: zein zenbakik ${d}rekin biderkatuta ematen du ${total}?`,
                  `🔍 Ask yourself: what number times ${d} equals ${total}?`),
          explain: L(`${total} ÷ ${d} = ${ans} (ya que ${d} × ${ans} = ${total}).`,
                     `${total} ÷ ${d} = ${ans} (${d} × ${ans} = ${total} baita).`,
                     `${total} ÷ ${d} = ${ans} (since ${d} × ${ans} = ${total}).`)
        }
      );
    },
    () => {
      const a = rand(4, 9), b = rand(4, 9), p = a * b;
      return buildChoiceQuestion(
        L(`🔄 Si sabemos que ${a} × ${b} = ${p}, ¿cuánto es ${p} ÷ ${a}?`,
          `🔄 Baldin badakigu ${a} × ${b} = ${p} dela, zenbat da ${p} ÷ ${a}?`,
          `🔄 If we know that ${a} × ${b} = ${p}, what is ${p} ÷ ${a}?`),
        b,
        [a !== b ? a : b + 1, b + 2, Math.max(1, b - 2)],
        {
          skillTag: 'division_exacta',
          hint: L(`🔍 ¡No hace falta calcular! La división deshace la multiplicación.`,
                  `🔍 Ez da kalkulatu behar! Zatiketak biderketa desegiten du.`,
                  `🔍 No calculation needed! Division undoes multiplication.`),
          explain: L(`Si ${a} × ${b} = ${p}, entonces ${p} ÷ ${a} = ${b}.`,
                     `${a} × ${b} = ${p} bada, orduan ${p} ÷ ${a} = ${b}.`,
                     `If ${a} × ${b} = ${p}, then ${p} ÷ ${a} = ${b}.`)
        }
      );
    },
    () => {
      const d = rand(3, 8), q = rand(3, 9), total = d * q * 10, ans = q * 10;
      return buildChoiceQuestion(
        `${total} ÷ ${d} = ?`,
        ans,
        [q, ans + 10, ans - 10],
        {
          skillTag: 'division_exacta',
          hint: L(`🔍 Divide primero ${d * q} ÷ ${d} = ${q} y coloca el cero al final.`,
                  `🔍 Zatitu lehenik ${d * q} ÷ ${d} = ${q} eta jarri zeroa amaieran.`,
                  `🔍 Divide ${d * q} ÷ ${d} = ${q} first, then place the zero at the end.`),
          explain: L(`${d * q} ÷ ${d} = ${q}, por tanto ${total} ÷ ${d} = ${ans}.`,
                     `${d * q} ÷ ${d} = ${q}; beraz, ${total} ÷ ${d} = ${ans}.`,
                     `${d * q} ÷ ${d} = ${q}, therefore ${total} ÷ ${d} = ${ans}.`)
        }
      );
    }
  ],

  alto: [
    () => {
      const d = rand(3, 8), ans = rand(14, 36), total = d * ans;
      return buildChoiceQuestion(
        L('➗ Calcula el cociente exacto de la división:',
          '➗ Kalkulatu zatiketaren zatidura zehatza:',
          '➗ Find the exact quotient of this division:'),
        ans,
        [ans + 2, ans - 2, ans + 10],
        {
          skillTag: 'division_exacta',
          visual: LL(schoolDivBoxHTML(total, d, '?', '0')),
          hint: L(`🔍 Reparte primero las decenas (${Math.floor(ans / 10) * 10 * d} ÷ ${d} = ${Math.floor(ans / 10) * 10}) y luego las unidades restantes (${(ans % 10) * d} ÷ ${d} = ${ans % 10}).`,
                  `🔍 Banatu lehenik hamarrekoak (${Math.floor(ans / 10) * 10 * d} ÷ ${d} = ${Math.floor(ans / 10) * 10}) eta gero gainerako unitateak (${(ans % 10) * d} ÷ ${d} = ${ans % 10}).`,
                  `🔍 Split into friendly parts: ${Math.floor(ans / 10) * 10 * d} ÷ ${d} = ${Math.floor(ans / 10) * 10}, plus ${(ans % 10) * d} ÷ ${d} = ${ans % 10}.`),
          explain: L(`${total} ÷ ${d} = ${ans} exactos (${d} × ${ans} = ${total}).`,
                     `${total} ÷ ${d} = ${ans} zehatz (${d} × ${ans} = ${total}).`,
                     `${total} ÷ ${d} = ${ans} (${d} × ${ans} = ${total}).`)
        }
      );
    },
    () => {
      const d = rand(4, 8), q = rand(5, 9), rem = rand(1, d - 1);
      const D = d * q + rem;
      const ansLbl = L(`Cociente ${q} y resto ${rem}`, `Zatidura ${q} eta hondarra ${rem}`, `Quotient ${q}, remainder ${rem}`);
      const w1 = L(`Cociente ${q - 1} y resto ${rem + d}`, `Zatidura ${q - 1} eta hondarra ${rem + d}`, `Quotient ${q - 1}, remainder ${rem + d}`);
      const w2 = L(`Cociente ${q} y resto ${rem === 1 ? 2 : rem - 1}`, `Zatidura ${q} eta hondarra ${rem === 1 ? 2 : rem - 1}`, `Quotient ${q}, remainder ${rem === 1 ? 2 : rem - 1}`);
      const w3 = L(`Cociente ${q + 1} y resto 0`, `Zatidura ${q + 1} eta hondarra 0`, `Quotient ${q + 1}, remainder 0`);
      return buildChoiceQuestion(
        L(`➗ En la división ${D} ÷ ${d}, ¿cuál es el COCIENTE y el RESTO?`,
          `➗ ${D} ÷ ${d} zatiketan, zein dira ZATIDURA eta HONDARRA?`,
          `➗ In ${D} ÷ ${d}, what are the QUOTIENT and the REMAINDER?`),
        ansLbl,
        [w1, w2, w3],
        {
          skillTag: 'division_con_resto',
          optCount: 4,
          visual: LL(schoolDivBoxHTML(D, d, '?', '?')),
          type: 'estimate',
          hint: L(`🔍 Busca en la tabla del ${d} sin pasarte de ${D}: ${d} × ${q} = ${d * q}. El resto SIEMPRE es menor que ${d}.`,
                  `🔍 Bilatu ${d}ren taulan ${D} pasa gabe: ${d} × ${q} = ${d * q}. Hondarra BETI ${d} baino txikiagoa da.`,
                  `🔍 Get as close to ${D} as you can in the ${d} table: ${d} × ${q} = ${d * q}. The remainder is ALWAYS less than ${d}.`),
          explain: L(`${d} × ${q} = ${d * q}, y hasta ${D} sobra ${rem}. Prueba: ${d}×${q}+${rem}=${D}.`,
                     `${d} × ${q} = ${d * q}, eta ${D} arte ${rem} geratzen da. Froga: ${d}×${q}+${rem}=${D}.`,
                     `${d} × ${q} = ${d * q}, with ${rem} left over to reach ${D}. Check: ${d}×${q}+${rem}=${D}.`)
        }
      );
    },
    () => {
      const d = rand(4, 7), q = rand(6, 12), rem = rand(1, d - 1);
      const D = d * q + rem;
      return buildChoiceQuestion(
        L(`🧩 Prueba de la división: al dividir un número entre ${d}, el cociente es ${q} y el resto es ${rem}. ¿Cuál era ese número?`,
          `🧩 Zatiketaren froga: zenbaki bat ${d}z zatitzean, zatidura ${q} da eta hondarra ${rem}. Zein zen zenbaki hori?`,
          `🧩 Division check: when dividing a number by ${d}, the quotient is ${q} and the remainder is ${rem}. What was that number?`),
        D,
        [d * q, d * (q + rem), D + d],
        {
          skillTag: 'division_con_resto',
          visual: LL(schoolDivBoxHTML('?', d, q, `(${rem})`)),
          hint: L(`🔍 Fórmula de la prueba: Dividendo = divisor × cociente + resto → ${d} × ${q} + ${rem}.`,
                  `🔍 Frogaren formula: Zatikizuna = zatitzailea × zatidura + hondarra → ${d} × ${q} + ${rem}.`,
                  `🔍 Division rule: Dividend = divisor × quotient + remainder → ${d} × ${q} + ${rem}.`),
          explain: L(`${d} × ${q} + ${rem} = ${d * q} + ${rem} = ${D}.`,
                     `${d} × ${q} + ${rem} = ${d * q} + ${rem} = ${D}.`,
                     `${d} × ${q} + ${rem} = ${d * q} + ${rem} = ${D}.`)
        }
      );
    }
  ]
};

/* ==========================================================================
   8. PROBLEMAS MATEMÁTICOS CON PICTOGRAMAS Y LECTURA POR VOZ (problemas)
   ========================================================================== */
window.CURRICULUM_GEN.problemas = {
  bajo: [
    () => {
      const a = rand(3, 8), b = rand(2, 7), r = a + b;
      return buildChoiceQuestion(
        L(`Ane tiene ${a} manzanas en su cesta y su abuelo le regala ${b} manzanas más.\n¿Cuántas manzanas tiene ahora en total?`,
          `Anek ${a} sagar ditu saskian eta aitonak beste ${b} sagar oparitu dizkio.\nZenbat sagar ditu orain guztira?`,
          `Ane has ${a} apples in her basket and her grandpa gives her ${b} more apples.\nHow many apples does she have now in total?`),
        L(`${r} manzanas`, `${r} sagar`, `${r} apples`),
        [
          L(`${Math.abs(a - b)} manzanas`, `${Math.abs(a - b)} sagar`, `${Math.abs(a - b)} apples`),
          L(`${r + 2} manzanas`, `${r + 2} sagar`, `${r + 2} apples`),
          L(`${r + 1} manzanas`, `${r + 1} sagar`, `${r + 1} apples`)
        ],
        {
          skillTag: 'problemas_1_paso',
          usePictos: true,
          manipPreset: { a, b, sign: '+' },
          visual: LL(sumVisualGroupsHTML(a, b, 'manzana')),
          hint: L(`🔍 Como le regalan más, tenemos que JUNTAR (sumar): ${a} + ${b}.`,
                  `🔍 Gehiago oparitzen dizkiotenez, ELKARTU (batu) behar dugu: ${a} + ${b}.`,
                  `🔍 Since she gets more, we PUT TOGETHER (add): ${a} + ${b}.`),
          explain: L(`Juntamos las ${a} que tenía con las ${b} nuevas: ${a} + ${b} = ${r} manzanas.`,
                     `Zituen ${a}ak eta ${b} berriak elkartzen ditugu: ${a} + ${b} = ${r} sagar.`,
                     `We add the ${a} she had plus ${b} more: ${a} + ${b} = ${r} apples.`)
        }
      );
    },
    () => {
      const a = rand(6, 12), b = rand(2, a - 2), r = a - b;
      return buildChoiceQuestion(
        L(`En la fiesta había ${a} globos inflados, pero se han explotado ${b} globos.\n¿Cuántos globos quedan enteros?`,
          `Festan ${a} puxika puztuta zeuden, baina ${b} puxika lehertu dira.\nZenbat puxika geratzen dira osorik?`,
          `There were ${a} balloons at the party, and ${b} balloons popped.\nHow many balloons are left?`),
        L(`${r} globos`, `${r} puxika`, `${r} balloons`),
        [
          L(`${a + b} globos`, `${a + b} puxika`, `${a + b} balloons`),
          L(`${r + 1} globos`, `${r + 1} puxika`, `${r + 1} balloons`),
          L(`${Math.max(1, r - 1)} globos`, `${Math.max(1, r - 1)} puxika`, `${Math.max(1, r - 1)} balloons`)
        ],
        {
          skillTag: 'problemas_1_paso',
          usePictos: true,
          manipPreset: { a, b, sign: '−' },
          visual: LL(subCrossedHTML(a, b, 'globo')),
          hint: L(`🔍 Si se explotan globos, quedan MENOS. Tenemos que RESTAR: ${a} − ${b}.`,
                  `🔍 Puxikak lehertzen badira, GUTXIAGO geratzen dira. KENDU behar dugu: ${a} − ${b}.`,
                  `🔍 When balloons pop, there are FEWER left. We SUBTRACT: ${a} − ${b}.`),
          explain: L(`Había ${a} y quitamos ${b}: ${a} − ${b} = ${r} globos.`,
                     `${a} zeuden eta ${b} kentzen ditugu: ${a} − ${b} = ${r} puxika.`,
                     `Start with ${a} and take away ${b}: ${a} − ${b} = ${r} balloons.`)
        }
      );
    },
    () => {
      const goal = rand(9, 15), have = rand(3, goal - 3), r = goal - have;
      return buildChoiceQuestion(
        L(`En la pecera caben ${goal} peces. Ahora nadan ${have} peces.\n¿Cuántos peces más pueden entrar hasta llenarla?`,
          `Arrainontzian ${goal} arrain sartzen dira. Orain ${have} arrain dabiltza igerian.\nZenbat arrain gehiago sar daitezke bete arte?`,
          `A fishbowl can hold ${goal} fish. Right now ${have} fish are swimming inside.\nHow many more fish can go in to fill it?`),
        L(`${r} peces`, `${r} arrain`, `${r} fish`),
        [
          L(`${goal + have} peces`, `${goal + have} arrain`, `${goal + have} fish`),
          L(`${r + 2} peces`, `${r + 2} arrain`, `${r + 2} fish`),
          L(`${r + 1} peces`, `${r + 1} arrain`, `${r + 1} fish`)
        ],
        {
          skillTag: 'problemas_1_paso',
          usePictos: true,
          manipPreset: { a: have, b: r, sign: '+' },
          visual: LL(`<div class="story-banner">🐟 × ${have}  ➡️  🏠 ${goal}</div>`),
          hint: L(`🔍 En la Recta Numérica sitúate en ${have} y cuenta los saltos hasta ${goal}: ${goal} − ${have}.`,
                  `🔍 Zuzen Numerikoan kokatu ${have}n eta zenbatu jauziak ${goal}era arte: ${goal} − ${have}.`,
                  `🔍 Start at ${have} on the Number Line and count the jumps up to ${goal}: ${goal} − ${have}.`),
          explain: L(`Faltan ${goal} − ${have} = ${r} peces para llegar a ${goal}.`,
                     `${goal} − ${have} = ${r} arrain falta dira ${goal}era iristeko.`,
                     `${goal} − ${have} = ${r} more fish are needed to reach ${goal}.`)
        }
      );
    },
    () => {
      const a = rand(4, 9), b = rand(2, 6), r = a + b;
      return buildChoiceQuestion(
        L(`En mi estuche tengo ${a} lápices y meto ${b} lápices nuevos.\n¿Cuántos lápices hay en el estuche?`,
          `Nire estutxean ${a} arkatz ditut eta beste ${b} arkatz berri sartu ditut.\nZenbat arkatz daude estutxean?`,
          `I have ${a} pencils in my pencil case and I put ${b} new pencils inside.\nHow many pencils are in the pencil case now?`),
        L(`${r} lápices`, `${r} arkatz`, `${r} pencils`),
        [
          L(`${Math.abs(a - b)} lápices`, `${Math.abs(a - b)} arkatz`, `${Math.abs(a - b)} pencils`),
          L(`${r + 2} lápices`, `${r + 2} arkatz`, `${r + 2} pencils`),
          L(`${r + 1} lápices`, `${r + 1} arkatz`, `${r + 1} pencils`)
        ],
        {
          skillTag: 'problemas_1_paso',
          usePictos: true,
          manipPreset: { a, b, sign: '+' },
          visual: LL(`<div class="story-banner">🎒 ${a} ✏️ ➕ ${b} ✏️</div>`),
          hint: L(`🔍 Al meter lápices nuevos tenemos que SUMAR: ${a} + ${b}.`,
                  `🔍 Arkatz berriak sartzean BATU behar dugu: ${a} + ${b}.`,
                  `🔍 Putting more pencils inside means ADDING: ${a} + ${b}.`),
          explain: L(`${a} + ${b} = ${r} lápices en total.`,
                     `${a} + ${b} = ${r} arkatz guztira.`,
                     `${a} + ${b} = ${r} pencils in total.`)
        }
      );
    }
  ],

  medio: [
    () => {
      const packs = rand(4, 8), each = rand(5, 9), r = packs * each;
      return buildChoiceQuestion(
        L(`Miren compra ${packs} sobres de cromos. En cada sobre vienen ${each} cromos.\n¿Cuántos cromos consigue en total?`,
          `Mirenek ${packs} kromo-zorro erosi ditu. Zorro bakoitzean ${each} kromo datoz.\nZenbat kromo lortu ditu guztira?`,
          `Miren buys ${packs} packs of stickers. Each pack has ${each} stickers.\nHow many stickers does she get in total?`),
        L(`${r} cromos`, `${r} kromo`, `${r} stickers`),
        [
          L(`${packs + each} cromos`, `${packs + each} kromo`, `${packs + each} stickers`),
          L(`${r - each} cromos`, `${r - each} kromo`, `${r - each} stickers`),
          L(`${r + each} cromos`, `${r + each} kromo`, `${r + each} stickers`)
        ],
        {
          skillTag: 'problemas_2_pasos',
          usePictos: true,
          visual: LL(`<div class="story-banner">✉️ ${packs} × 🃏 ${each}</div>`),
          hint: L(`🔍 Todos los sobres traen la misma cantidad (${each}), así que MULTIPLICAMOS: ${packs} × ${each}.`,
                  `🔍 Zorro guztiek kopuru bera dakarte (${each}), beraz BIDERKATU egiten dugu: ${packs} × ${each}.`,
                  `🔍 Every pack has the same amount (${each}), so we MULTIPLY: ${packs} × ${each}.`),
          explain: L(`${packs} sobres × ${each} cromos = ${r} cromos.`,
                     `${packs} zorro × ${each} kromo = ${r} kromo.`,
                     `${packs} packs × ${each} stickers = ${r} stickers.`)
        }
      );
    },
    () => {
      const kids = rand(4, 7), each = rand(4, 8), total = kids * each;
      return buildChoiceQuestion(
        L(`Queremos repartir ${total} galletas en partes iguales entre ${kids} amigos.\n¿Cuántas galletas recibe cada uno?`,
          `${total} gaileta zati berdinetan banatu nahi ditugu ${kids} lagunen artean.\nZenbat gaileta jasoko ditu bakoitzak?`,
          `We want to share ${total} cookies equally among ${kids} friends.\nHow many cookies does each friend get?`),
        L(`${each} galletas`, `${each} gaileta`, `${each} cookies`),
        [
          L(`${total - kids} galletas`, `${total - kids} gaileta`, `${total - kids} cookies`),
          L(`${each + 2} galletas`, `${each + 2} gaileta`, `${each + 2} cookies`),
          L(`${each + 1} galletas`, `${each + 1} gaileta`, `${each + 1} cookies`)
        ],
        {
          skillTag: 'problemas_2_pasos',
          usePictos: true,
          visual: LL(`<div class="story-banner">🍪 ${total} ÷ 🧑‍🤝‍🧑 ${kids}</div>`),
          hint: L(`🔍 Repartir en partes iguales significa DIVIDIR: ${total} ÷ ${kids}.`,
                  `🔍 Zati berdinetan banatzeak ZATITZEA esan nahi du: ${total} ÷ ${kids}.`,
                  `🔍 Sharing equally means DIVIDING: ${total} ÷ ${kids}.`),
          explain: L(`${total} ÷ ${kids} = ${each} galletas para cada amigo.`,
                     `${total} ÷ ${kids} = ${each} gaileta lagun bakoitzarentzat.`,
                     `${total} ÷ ${kids} = ${each} cookies for each friend.`)
        }
      );
    },
    () => {
      const p1 = rand(4, 8), p2 = rand(3, 7), bill = 20;
      const spent = p1 + p2, change = bill - spent;
      return buildChoiceQuestion(
        L(`Unai compra un cuento de ${p1} € y un estuche de ${p2} €. Paga con un billete de ${bill} €.\n¿Cuántos euros le devuelven?`,
          `Unaik ${p1} €-ko ipuin bat eta ${p2} €-ko estutxe bat erosi ditu. ${bill} €-ko billete batekin ordaindu du.\nZenbat euro itzuliko dizkiote?`,
          `Unai buys a storybook for ${p1} € and a pencil case for ${p2} €. He pays with a ${bill} € bill.\nHow many euros does he get back in change?`),
        `${change} €`,
        [`${spent} €`, `${bill - p1} €`, `${change + 2} €`],
        {
          skillTag: 'problemas_2_pasos',
          usePictos: true,
          manipPreset: { a: bill, b: spent, sign: '−' },
          visual: LL(`<div class="story-banner">📘 ${p1}€ + 🎒 ${p2}€  ⬅️ 💵 ${bill}€</div>`),
          hint: L(`🔍 Paso 1: suma lo que gasta (${p1} + ${p2} = ${spent} €). Paso 2: réstalo de los ${bill} € en la Recta.`,
                  `🔍 1. urratsa: batu gastua (${p1} + ${p2} = ${spent} €). 2. urratsa: kendu ${bill} €-tik.`,
                  `🔍 Step 1: add what he spends (${p1} + ${p2} = ${spent} €). Step 2: subtract from ${bill} €.`),
          explain: L(`Gasta ${p1}+${p2}=${spent} €, y le devuelven ${bill}−${spent}=${change} €.`,
                     `${p1}+${p2}=${spent} € gastatu ditu, eta ${bill}−${spent}=${change} € itzuliko dizkiote.`,
                     `He spends ${p1}+${p2}=${spent} €, so his change is ${bill}−${spent}=${change} €.`)
        }
      );
    },
    () => {
      const ini = rand(28, 48), up = rand(8, 16), down = rand(6, 15);
      const r = ini + up - down;
      return buildChoiceQuestion(
        L(`En el autobús viajan ${ini} personas. En la parada suben ${up} personas y bajan ${down} personas.\n¿Cuántas personas siguen ahora en el autobús?`,
          `Autobusean ${ini} lagun doaz. Geltokian ${up} lagun igo eta ${down} lagun jaitsi dira.\nZenbat lagun doaz orain autobusean?`,
          `There are ${ini} people on the bus. At the stop, ${up} people get on and ${down} people get off.\nHow many people are on the bus now?`),
        L(`${r} personas`, `${r} lagun`, `${r} people`),
        [
          L(`${ini - up + down} personas`, `${ini - up + down} lagun`, `${ini - up + down} people`),
          L(`${ini + up + down} personas`, `${ini + up + down} lagun`, `${ini + up + down} people`),
          L(`${r + 2} personas`, `${r + 2} lagun`, `${r + 2} people`)
        ],
        {
          skillTag: 'problemas_2_pasos',
          usePictos: true,
          manipPreset: { a: ini, b: up, sign: '+' },
          visual: LL(`<div class="story-banner">🚌 ${ini}  ➕ ${up}  ➖ ${down}</div>`),
          hint: L(`🔍 Las que suben se SUMAN (${ini} + ${up} = ${ini + up}) y las que bajan se RESTAN (− ${down}).`,
                  `🔍 Igotzen direnak BATU (${ini} + ${up} = ${ini + up}) eta jaisten direnak KENDU (− ${down}).`,
                  `🔍 People getting on are ADDED (${ini} + ${up} = ${ini + up}) and people getting off are SUBTRACTED (− ${down}).`),
          explain: L(`${ini} + ${up} = ${ini + up}, y ${ini + up} − ${down} = ${r} personas.`,
                     `${ini} + ${up} = ${ini + up}, eta ${ini + up} − ${down} = ${r} lagun.`,
                     `${ini} + ${up} = ${ini + up}, and ${ini + up} − ${down} = ${r} people.`)
        }
      );
    }
  ],

  alto: [
    () => {
      const nTickets = rand(3, 5), pTicket = rand(7, 9);
      const nPop = rand(2, 3), pPop = rand(4, 5);
      const totalSpent = nTickets * pTicket + nPop * pPop;
      const bill = 50;
      const change = bill - totalSpent;
      return buildChoiceQuestion(
        L(`En el cine compran ${nTickets} entradas a ${pTicket} € cada una y ${nPop} cajas de palomitas a ${pPop} € cada una. Si pagan con un billete de ${bill} €, ¿cuánto sobra?`,
          `Zineman ${pTicket} €-ko ${nTickets} sarrera eta ${pPop} €-ko ${nPop} krispeta-kutxa erosi dituzte. ${bill} €-ko billetearekin ordaintzen badute, zenbat geratzen zaie?`,
          `At the cinema they buy ${nTickets} tickets at ${pTicket} € each and ${nPop} boxes of popcorn at ${pPop} € each. If they pay with a ${bill} € bill, how much change is left?`),
        `${change} €`,
        [`${totalSpent} €`, `${bill - nTickets * pTicket} €`, `${change + 5} €`],
        {
          skillTag: 'problemas_multietapa',
          usePictos: true,
          manipPreset: { a: bill, b: totalSpent, sign: '−' },
          visual: LL(`<div class="story-banner">🎟️ ${nTickets}×${pTicket}€ + 🍿 ${nPop}×${pPop}€ ⬅️ 💵 ${bill}€</div>`),
          hint: L(`🔍 1º Entradas: ${nTickets}×${pTicket}=${nTickets * pTicket}€. 2º Palomitas: ${nPop}×${pPop}=${nPop * pPop}€. 3º Resta el gasto total a ${bill}€.`,
                  `🔍 1. Sarrerak: ${nTickets}×${pTicket}=${nTickets * pTicket}€. 2. Krispetak: ${nPop}×${pPop}=${nPop * pPop}€. 3. Kendu gastu osoa ${bill}€-tik.`,
                  `🔍 1st Tickets: ${nTickets}×${pTicket}=${nTickets * pTicket}€. 2nd Popcorn: ${nPop}×${pPop}=${nPop * pPop}€. 3rd Subtract total from ${bill}€.`),
          explain: L(`Gasto total: ${nTickets * pTicket} + ${nPop * pPop} = ${totalSpent} €. Vuelta: ${bill} − ${totalSpent} = ${change} €.`,
                     `Gastu osoa: ${nTickets * pTicket} + ${nPop * pPop} = ${totalSpent} €. Itzulera: ${bill} − ${totalSpent} = ${change} €.`,
                     `Total cost: ${nTickets * pTicket} + ${nPop * pPop} = ${totalSpent} €. Change: ${bill} − ${totalSpent} = ${change} €.`)
        }
      );
    },
    () => {
      const shelves = pick([4, 5, 6]);
      const perShelf = rand(12, 22);
      const total = shelves * perShelf;
      const boxA = Math.floor(total * 0.6);
      const boxB = total - boxA;
      return buildChoiceQuestion(
        L(`La biblioteca recibe una caja con ${boxA} libros y otra caja con ${boxB} libros. Los colocan en partes iguales en ${shelves} estanterías.\n¿Cuántos libros van en cada estantería?`,
          `Liburutegiak ${boxA} liburu dituen kutxa bat eta ${boxB} liburu dituen beste kutxa bat jaso ditu. Denak zati berdinetan jarri dituzte ${shelves} apalategitan.\nZenbat liburu doaz apalategi bakoitzean?`,
          `The library receives a box with ${boxA} books and another box with ${boxB} books. They place them equally onto ${shelves} shelves.\nHow many books go on each shelf?`),
        L(`${perShelf} libros`, `${perShelf} liburu`, `${perShelf} books`),
        [
          L(`${total} libros`, `${total} liburu`, `${total} books`),
          L(`${perShelf + 4} libros`, `${perShelf + 4} liburu`, `${perShelf + 4} books`),
          L(`${perShelf - 2} libros`, `${perShelf - 2} liburu`, `${perShelf - 2} books`)
        ],
        {
          skillTag: 'problemas_multietapa',
          usePictos: true,
          manipPreset: { a: boxA, b: boxB, sign: '+' },
          visual: LL(`<div class="story-banner">📦(${boxA} + ${boxB}) ÷ 🗄️ ${shelves}</div>`),
          hint: L(`🔍 Primero suma todos los libros (${boxA} + ${boxB} = ${total}) y luego divide entre ${shelves}.`,
                  `🔍 Lehenik batu liburu guztiak (${boxA} + ${boxB} = ${total}) eta gero zatitu ${shelves}z.`,
                  `🔍 Add all the books first (${boxA} + ${boxB} = ${total}), then divide by ${shelves}.`),
          explain: L(`(${boxA} + ${boxB}) ÷ ${shelves} = ${total} ÷ ${shelves} = ${perShelf} libros por estantería.`,
                     `(${boxA} + ${boxB}) ÷ ${shelves} = ${total} ÷ ${shelves} = ${perShelf} liburu apalategiko.`,
                     `(${boxA} + ${boxB}) ÷ ${shelves} = ${total} ÷ ${shelves} = ${perShelf} books per shelf.`)
        }
      );
    },
    () => {
      const cap = pick([30, 40, 50]);
      const fullBuses = rand(2, 4);
      const extraKids = rand(5, cap - 5);
      const students = fullBuses * cap + extraKids;
      const needed = fullBuses + 1;
      return buildChoiceQuestion(
        L(`A la excursión van ${students} estudiantes. En cada autobús caben ${cap} estudiantes.\n¿Cuántos autobuses hay que pedir para que NO se quede nadie sin ir?`,
          `Txangora ${students} ikasle doaz. Autobus bakoitzean ${cap} ikasle sartzen dira.\nZenbat autobus eskatu behar dira INOR kanpoan ez geratzeko?`,
          `${students} students are going on a field trip. Each bus holds ${cap} students.\nHow many buses must be ordered so NO ONE is left behind?`),
        L(`${needed} autobuses`, `${needed} autobus`, `${needed} buses`),
        [
          L(`${fullBuses} autobuses`, `${fullBuses} autobus`, `${fullBuses} buses`),
          L(`${needed + 1} autobuses`, `${needed + 1} autobus`, `${needed + 1} buses`),
          L(`${extraKids} autobuses`, `${extraKids} autobus`, `${extraKids} buses`)
        ],
        {
          skillTag: 'problemas_multietapa',
          usePictos: true,
          visual: LL(`<div class="story-banner">🧒 ${students} ÷ 🚌 ${cap}</div>`),
          hint: L(`🔍 ${fullBuses} autobuses llevan ${fullBuses * cap} plazas y aún sobran ${extraKids} estudiantes. ¡Esos ${extraKids} también necesitan autobús!`,
                  `🔍 ${fullBuses} autobusek ${fullBuses * cap} leku dituzte eta oraindik ${extraKids} ikasle geratzen dira. Horiek ere autobusa behar dute!`,
                  `🔍 ${fullBuses} buses seat ${fullBuses * cap} students, leaving ${extraKids} students waiting. Those ${extraKids} need a bus too!`),
          explain: L(`${students} ÷ ${cap} da cociente ${fullBuses} y resto ${extraKids}. Con ${fullBuses} autobuses faltarían plazas, así que hacen falta ${needed} autobuses.`,
                     `${students} ÷ ${cap} eginda zatidura ${fullBuses} eta hondarra ${extraKids} da. Inor ez geratzeko ${needed} autobus behar dira.`,
                     `${students} ÷ ${cap} gives ${fullBuses} with remainder ${extraKids}. To fit everyone, ${needed} buses are needed.`)
        }
      );
    },
    () => {
      const trays = rand(5, 8), perTray = pick([12, 15, 20]), sold = rand(25, 45), hour = rand(7, 9);
      const made = trays * perTray, left = made - sold;
      return buildChoiceQuestion(
        L(`Una panadería abre a las ${hour} y hornea ${trays} bandejas con ${perTray} cruasanes cada una. Vende ${sold} cruasanes.\n¿Cuántos cruasanes quedan?`,
          `Okindegi batek ${hour}etan irekitzen du eta ${trays} erretilu egiten ditu, bakoitzean ${perTray} croissantekin. ${sold} croissant saldu ditu.\nZenbat croissant geratzen dira?`,
          `A bakery opens at ${hour} o'clock and bakes ${trays} trays with ${perTray} croissants on each tray. It sells ${sold} croissants.\nHow many croissants are left?`),
        L(`${left} cruasanes`, `${left} croissant`, `${left} croissants`),
        [
          L(`${left + hour} cruasanes`, `${left + hour} croissant`, `${left + hour} croissants`),
          L(`${made} cruasanes`, `${made} croissant`, `${made} croissants`),
          L(`${left - 5} cruasanes`, `${left - 5} croissant`, `${left - 5} croissants`)
        ],
        {
          skillTag: 'problemas_multietapa',
          usePictos: true,
          manipPreset: { a: made, b: sold, sign: '−' },
          visual: LL(`<div class="story-banner">🍽️ ${trays} × 🥐 ${perTray} − ${sold}</div>`),
          hint: L(`🔍 ¡Ojo! La hora (${hour}) NO hace falta. Multiplica ${trays}×${perTray} y resta los ${sold} vendidos.`,
                  `🔍 Kontuz! Ordua (${hour}) EZ da behar. Biderkatu ${trays}×${perTray} eta kendu saldutako ${sold}ak.`,
                  `🔍 Careful! The opening time (${hour}) is EXTRA info. Multiply ${trays}×${perTray} and subtract ${sold}.`),
          explain: L(`Hornean ${trays}×${perTray}=${made} y tras vender ${sold} quedan ${made}−${sold}=${left}.`,
                     `${trays}×${perTray}=${made} egin dituzte eta ${sold} saldu ondoren ${made}−${sold}=${left} geratzen dira.`,
                     `They bake ${trays}×${perTray}=${made}, and after selling ${sold} there are ${made}−${sold}=${left} left.`)
        }
      );
    }
  ]
};
