'use strict';
/* ==========================================================================
   ANDAMIAJE VISUAL Y APOYOS MANIPULATIVOS (ESPECIAL NEE):
   1. Recta Numérica Interactiva Desplegable (0-20 y 0-100 con saltos)
   2. Mesa Manipulativa Bloques Multibase Base 10:
      - Unidades sueltas en AZUL
      - Barras de 10 (decenas) en ROJO
      - Placas de 100 (centenas) en VERDE
      - Agrupar y desagrupar para visualizar las llevadas en sumas y restas
   ========================================================================== */

const MANIP_UI = {
  nlTitle:      L('📏 Recta numérica interactiva (toca un número para situarte y da saltos)',
                  '📏 Zuzen numeriko interaktiboa (ukitu zenbaki bat kokatzeko eta egin jauziak)',
                  '📏 Interactive number line (tap a number to start, then make jumps)'),
  nlScale20:    L('0 al 20', '0tik 20ra', '0 to 20'),
  nlScale100:   L('0 al 100', '0tik 100era', '0 to 100'),
  nlReset:      L('🔄 Reiniciar', '🔄 Berrabiarazi', '🔄 Reset'),
  nlReadout:    L('📍 Inicio: <b>{s}</b> · Saltos: <b>{d}</b> ➡️ Posición: <b style="font-size:1.15em">{p}</b>',
                  '📍 Hasiera: <b>{s}</b> · Jauziak: <b>{d}</b> ➡️ Posizioa: <b style="font-size:1.15em">{p}</b>',
                  '📍 Start: <b>{s}</b> · Jumps: <b>{d}</b> ➡️ Position: <b style="font-size:1.15em">{p}</b>'),
  b10Title:     L('🧱 Bloques Multibase (Base 10): pulsa o arrastra bloques y agrupa las llevadas',
                  '🧱 Oinarri 10eko blokeak: sakatu edo arrastatu blokeak eta elkartu eramandakoak',
                  '🧱 Base-10 Blocks: tap or drag blocks and regroup tens & ones'),
  colHun:       L('Centenas (100)', 'Ehunekoak (100)', 'Hundreds (100)'),
  colTen:       L('Decenas · Barras (10)', 'Hamarrekoak · Barrak (10)', 'Tens · Red Bars (10)'),
  colUnit:      L('Unidades sueltas (1)', 'Unitate solteak (1)', 'Ones · Blue Units (1)'),
  grpUtoT:      L('🔄 Agrupar 10 azules ➡️ 1 barra roja', '🔄 Elkartu 10 urdin ➡️ barra gorri 1', '🔄 Regroup 10 blue ➡️ 1 red bar'),
  ungrpTtoU:    L('🔨 Cambiar 1 barra roja ➡️ 10 azules', '🔨 Aldatu barra gorri 1 ➡️ 10 urdin', '🔨 Trade 1 red bar ➡️ 10 blue ones'),
  grpTtoH:      L('🔄 10 rojas ➡️ 1 placa (100)', '🔄 10 gorri ➡️ plaka 1 (100)', '🔄 10 red bars ➡️ 1 flat (100)'),
  ungrpHtoT:    L('🔨 1 placa ➡️ 10 rojas', '🔨 Plaka 1 ➡️ 10 gorri', '🔨 1 flat ➡️ 10 red bars'),
  b10Clear:     L('🗑️ Vaciar mesa', '🗑️ Hustu mahaia', '🗑️ Clear mat'),
  b10Total:     L('Total en la mesa: <b>{t}</b> ({h}×100 + {d}×10 + {u}×1)',
                  'Mahaian guztira: <b>{t}</b> ({h}×100 + {d}×10 + {u}×1)',
                  'Total on mat: <b>{t}</b> ({h}×100 + {d}×10 + {u}×1)')
};

const Manipulatives = {
  // Estado de la recta numérica
  nlMax: 20,
  nlStart: 0,
  nlPos: 0,
  nlJumps: [], // [{from, to}]

  // Estado de la mesa Base 10
  b10H: 0,
  b10T: 0,
  b10U: 0,

  resetForQuestion(level = 'bajo', preset = null) {
    this.nlMax = level === 'bajo' ? 20 : 100;
    if (preset && typeof preset.a === 'number') {
      if (preset.a > 20 || (preset.b && preset.a + preset.b > 20)) this.nlMax = 100;
      const clampedStart = Math.min(this.nlMax, Math.max(0, preset.a));
      this.nlStart = clampedStart;
      this.nlPos = clampedStart;
    } else {
      this.nlStart = 0;
      this.nlPos = 0;
    }
    this.nlJumps = [];

    if (preset && typeof preset.a === 'number' && preset.a <= 999) {
      this.b10H = Math.floor(preset.a / 100);
      this.b10T = Math.floor((preset.a % 100) / 10);
      this.b10U = preset.a % 10;
    } else {
      this.b10H = 0;
      this.b10T = 0;
      this.b10U = 0;
    }
  },

  /* ================= 1. RECTA NUMÉRICA INTERACTIVA ================= */
  renderNumberLine(container) {
    container.innerHTML = '';
    const topRow = document.createElement('div');
    topRow.className = 'manip-top-row';

    const title = document.createElement('span');
    title.textContent = tr(MANIP_UI.nlTitle);

    const scaleBox = document.createElement('div');
    scaleBox.className = 'manip-scale-btns';

    const b20 = document.createElement('button');
    b20.className = 'mini-pill-btn' + (this.nlMax === 20 ? ' active' : '');
    b20.textContent = tr(MANIP_UI.nlScale20);
    b20.addEventListener('click', () => {
      sfx.click();
      this.nlMax = 20;
      this.nlStart = Math.min(20, this.nlStart);
      this.nlPos = this.nlStart;
      this.nlJumps = [];
      this.renderNumberLine(container);
    });

    const b100 = document.createElement('button');
    b100.className = 'mini-pill-btn' + (this.nlMax === 100 ? ' active' : '');
    b100.textContent = tr(MANIP_UI.nlScale100);
    b100.addEventListener('click', () => {
      sfx.click();
      this.nlMax = 100;
      this.nlJumps = [];
      this.renderNumberLine(container);
    });

    const bReset = document.createElement('button');
    bReset.className = 'mini-pill-btn';
    bReset.textContent = tr(MANIP_UI.nlReset);
    bReset.addEventListener('click', () => {
      sfx.click();
      this.nlStart = 0;
      this.nlPos = 0;
      this.nlJumps = [];
      this.renderNumberLine(container);
    });

    scaleBox.append(b20, b100, bReset);
    topRow.append(title, scaleBox);
    container.appendChild(topRow);

    // Dibujo SVG interactivo de la recta
    const svgWrap = document.createElement('div');
    svgWrap.className = 'nl-svg-scroll';
    const max = this.nlMax;
    const W = max === 20 ? 660 : 780;
    const H = 108;
    const pad = 26;
    const xOf = val => pad + (val / max) * (W - pad * 2);

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.cssText = `width:100%;min-width:${max === 20 ? '480px' : '620px'};max-width:${W}px;height:auto;cursor:pointer;`;

    // Línea base
    const baseLine = document.createElementNS(ns, 'line');
    baseLine.setAttribute('x1', pad);
    baseLine.setAttribute('y1', 64);
    baseLine.setAttribute('x2', W - pad);
    baseLine.setAttribute('y2', 64);
    baseLine.setAttribute('stroke', '#38bdf8');
    baseLine.setAttribute('stroke-width', '3.5');
    svg.appendChild(baseLine);

    // Arcos de salto acumulados
    this.nlJumps.forEach((jmp, idx) => {
      const x1 = xOf(jmp.from), x2 = xOf(jmp.to);
      const midX = (x1 + x2) / 2;
      const arcH = Math.min(46, 18 + Math.abs(jmp.to - jmp.from) * (max === 20 ? 3.2 : 0.8));
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', `M ${x1} 60 Q ${midX} ${60 - arcH} ${x2} 60`);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', jmp.to >= jmp.from ? '#22c55e' : '#ef4444');
      path.setAttribute('stroke-width', idx === this.nlJumps.length - 1 ? '3' : '2');
      svg.appendChild(path);
    });

    // Marcas e interacción táctil en cada número
    const labelEvery = max === 20 ? 1 : 5;
    for (let v = 0; v <= max; v++) {
      const x = xOf(v);
      const isMajor = v % labelEvery === 0;
      const isStart = v === this.nlStart;
      const isCur = v === this.nlPos;

      const tick = document.createElementNS(ns, 'line');
      tick.setAttribute('x1', x);
      tick.setAttribute('y1', isMajor ? 55 : 59);
      tick.setAttribute('x2', x);
      tick.setAttribute('y2', isMajor ? 73 : 69);
      tick.setAttribute('stroke', isCur ? '#f59e0b' : isMajor ? '#94a3b8' : '#64748b');
      tick.setAttribute('stroke-width', isMajor ? '2.2' : '1.2');
      svg.appendChild(tick);

      if (isMajor || isCur || isStart) {
        const txt = document.createElementNS(ns, 'text');
        txt.setAttribute('x', x);
        txt.setAttribute('y', isCur ? 96 : 89);
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('font-size', max === 20 ? '13' : '11.5');
        txt.setAttribute('font-weight', (isCur || isStart) ? '900' : '700');
        txt.setAttribute('fill', isCur ? '#f59e0b' : 'currentColor');
        txt.textContent = v;
        svg.appendChild(txt);
      }

      if (isCur) {
        const dot = document.createElementNS(ns, 'circle');
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', 64);
        dot.setAttribute('r', '7.5');
        dot.setAttribute('fill', '#ffd93d');
        dot.setAttribute('stroke', '#1e293b');
        dot.setAttribute('stroke-width', '2.5');
        svg.appendChild(dot);
      } else if (isStart && this.nlJumps.length > 0) {
        const sDot = document.createElementNS(ns, 'circle');
        sDot.setAttribute('cx', x);
        sDot.setAttribute('cy', 64);
        sDot.setAttribute('r', '5');
        sDot.setAttribute('fill', '#38bdf8');
        svg.appendChild(sDot);
      }

      // Zona clicable para situar el punto de inicio
      const hit = document.createElementNS(ns, 'rect');
      const hitW = (W - pad * 2) / (max + 1);
      hit.setAttribute('x', x - hitW / 2);
      hit.setAttribute('y', 35);
      hit.setAttribute('width', Math.max(6, hitW));
      hit.setAttribute('height', 65);
      hit.setAttribute('fill', 'transparent');
      hit.addEventListener('click', () => {
        sfx.pop(v);
        this.nlStart = v;
        this.nlPos = v;
        this.nlJumps = [];
        Telemetry.recordManipUse();
        this.renderNumberLine(container);
      });
      svg.appendChild(hit);
    }

    svgWrap.appendChild(svg);
    container.appendChild(svgWrap);

    // Botones de salto hacia atrás y hacia delante
    const ctrls = document.createElement('div');
    ctrls.className = 'nl-controls';
    const steps = max === 20 ? [-5, -1, +1, +5] : [-10, -5, -1, +1, +5, +10];
    steps.forEach(st => {
      const btn = document.createElement('button');
      btn.className = 'nl-jump-btn ' + (st < 0 ? 'minus' : 'plus');
      btn.textContent = st > 0 ? `+${st} ▶` : `◀ ${st}`;
      btn.addEventListener('click', () => {
        const next = Math.min(max, Math.max(0, this.nlPos + st));
        if (next === this.nlPos) return;
        this.nlJumps.push({ from: this.nlPos, to: next });
        this.nlPos = next;
        sfx.countNote(this.nlPos + 1);
        Telemetry.recordManipUse();
        this.renderNumberLine(container);
      });
      ctrls.appendChild(btn);
    });

    const net = this.nlPos - this.nlStart;
    const netStr = net >= 0 ? `+${net}` : `${net}`;
    const readout = document.createElement('div');
    readout.className = 'nl-readout';
    readout.innerHTML = fill(MANIP_UI.nlReadout, { s: this.nlStart, d: netStr, p: this.nlPos });

    container.append(ctrls, readout);
  },

  /* ================= 2. BLOQUES MULTIBASE (BASE 10) ================= */
  renderBase10(container) {
    container.innerHTML = '';

    const topRow = document.createElement('div');
    topRow.className = 'manip-top-row';
    const title = document.createElement('span');
    title.textContent = tr(MANIP_UI.b10Title);

    const clearBtn = document.createElement('button');
    clearBtn.className = 'mini-pill-btn';
    clearBtn.textContent = tr(MANIP_UI.b10Clear);
    clearBtn.addEventListener('click', () => {
      sfx.click();
      this.b10H = 0; this.b10T = 0; this.b10U = 0;
      this.renderBase10(container);
    });
    topRow.append(title, clearBtn);
    container.appendChild(topRow);

    const board = document.createElement('div');
    board.className = 'b10-board';

    const cols = [
      { key: 'b10H', cls: 'hun',  lbl: MANIP_UI.colHun,  pieceCls: 'b10-piece-hun',  max: 9 },
      { key: 'b10T', cls: 'ten',  lbl: MANIP_UI.colTen,  pieceCls: 'b10-piece-ten',  max: 19 },
      { key: 'b10U', cls: 'unit', lbl: MANIP_UI.colUnit, pieceCls: 'b10-piece-unit', max: 25 }
    ];

    cols.forEach((cDef, cIdx) => {
      const col = document.createElement('div');
      col.className = `b10-col ${cDef.cls}`;

      const head = document.createElement('div');
      head.className = 'b10-col-head';
      head.textContent = `${tr(cDef.lbl)}: ${this[cDef.key]}`;

      const btns = document.createElement('div');
      btns.className = 'b10-col-btns';

      const minus = document.createElement('button');
      minus.className = 'b10-act-btn';
      minus.textContent = '−1';
      minus.addEventListener('click', () => {
        if (this[cDef.key] > 0) {
          this[cDef.key]--;
          sfx.click();
          Telemetry.recordManipUse();
          this.renderBase10(container);
        }
      });

      const plus = document.createElement('button');
      plus.className = 'b10-act-btn';
      plus.draggable = true;
      plus.textContent = '+1';
      plus.addEventListener('click', () => {
        if (this[cDef.key] < cDef.max) {
          this[cDef.key]++;
          sfx.pop(this[cDef.key] + cIdx * 3);
          Telemetry.recordManipUse();
          this.renderBase10(container);
        }
      });
      plus.addEventListener('dragstart', ev => {
        ev.dataTransfer.setData('text/plain', cDef.key);
      });

      col.addEventListener('dragover', ev => ev.preventDefault());
      col.addEventListener('drop', ev => {
        ev.preventDefault();
        if (this[cDef.key] < cDef.max) {
          this[cDef.key]++;
          sfx.pop(this[cDef.key]);
          Telemetry.recordManipUse();
          this.renderBase10(container);
        }
      });

      btns.append(minus, plus);

      const pieces = document.createElement('div');
      pieces.className = 'b10-pieces';
      for (let i = 0; i < this[cDef.key]; i++) {
        const p = document.createElement('div');
        p.className = cDef.pieceCls;
        p.title = tr(L('Toca para quitar 1', 'Ukitu 1 kentzeko', 'Tap to remove 1'));
        p.addEventListener('click', () => {
          this[cDef.key]--;
          sfx.click();
          this.renderBase10(container);
        });
        pieces.appendChild(p);
      }

      col.append(head, btns, pieces);
      board.appendChild(col);
    });

    container.appendChild(board);

    // Fila de botones para AGRUPAR y DESAGRUPAR (visualizar las llevadas)
    const regRow = document.createElement('div');
    regRow.className = 'b10-regroup-row';

    const btnGrpUT = document.createElement('button');
    btnGrpUT.className = 'regroup-btn';
    btnGrpUT.disabled = this.b10U < 10;
    btnGrpUT.textContent = tr(MANIP_UI.grpUtoT);
    btnGrpUT.addEventListener('click', () => {
      if (this.b10U >= 10) {
        this.b10U -= 10;
        this.b10T += 1;
        sfx.ok();
        Telemetry.recordManipUse();
        Rewards.unlockBadge('ten_master');
        this.renderBase10(container);
      }
    });

    const btnUngrpTU = document.createElement('button');
    btnUngrpTU.className = 'regroup-btn';
    btnUngrpTU.disabled = this.b10T < 1 || this.b10U + 10 > 25;
    btnUngrpTU.textContent = tr(MANIP_UI.ungrpTtoU);
    btnUngrpTU.addEventListener('click', () => {
      if (this.b10T >= 1) {
        this.b10T -= 1;
        this.b10U += 10;
        sfx.fifty();
        Telemetry.recordManipUse();
        this.renderBase10(container);
      }
    });

    const btnGrpTH = document.createElement('button');
    btnGrpTH.className = 'regroup-btn';
    btnGrpTH.disabled = this.b10T < 10;
    btnGrpTH.textContent = tr(MANIP_UI.grpTtoH);
    btnGrpTH.addEventListener('click', () => {
      if (this.b10T >= 10) {
        this.b10T -= 10;
        this.b10H += 1;
        sfx.ok();
        Telemetry.recordManipUse();
        this.renderBase10(container);
      }
    });

    const btnUngrpHT = document.createElement('button');
    btnUngrpHT.className = 'regroup-btn';
    btnUngrpHT.disabled = this.b10H < 1 || this.b10T + 10 > 19;
    btnUngrpHT.textContent = tr(MANIP_UI.ungrpHtoT);
    btnUngrpHT.addEventListener('click', () => {
      if (this.b10H >= 1) {
        this.b10H -= 1;
        this.b10T += 10;
        sfx.fifty();
        Telemetry.recordManipUse();
        this.renderBase10(container);
      }
    });

    regRow.append(btnGrpUT, btnUngrpTU, btnGrpTH, btnUngrpHT);
    container.appendChild(regRow);

    const totalVal = this.b10H * 100 + this.b10T * 10 + this.b10U;
    const totalBox = document.createElement('div');
    totalBox.className = 'nl-readout';
    totalBox.innerHTML = fill(MANIP_UI.b10Total, { t: totalVal, h: this.b10H, d: this.b10T, u: this.b10U });
    container.appendChild(totalBox);
  }
};
