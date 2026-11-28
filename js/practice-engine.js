'use strict';
/* ==========================================================================
   MOTOR INTERACTIVO DE PRÁCTICA Y APRENDIZAJE (8 MÓDULOS × 3 NIVELES)
   Soporta: elección múltiple, conteo táctil 1 a 1, cesta interactiva,
   elección visual, ordenación numérica y constructor de series de colores.
   ========================================================================== */

const PR_UI = {
  lvlNames: {
    bajo:  L('🌱 Nivel Bajo', '🌱 Maila Baxua'),
    medio: L('⭐ Nivel Medio', '⭐ Maila Ertaina'),
    alto:  L('🚀 Nivel Alto', '🚀 Maila Altua')
  },
  lvlSubs: {
    bajo:  L('INICIAL · PASO A PASO', 'HASIBERRIA · URRATSEZ URRATS'),
    medio: L('INTERMEDIO · AFIANZAR', 'ERTAINA · FINKATZEA'),
    alto:  L('AVANZADO · DOMINIO', 'AURRERATUA · MENPERATZEA')
  },
  hintBtn:      L('💡 Ver pista', '💡 Ikusi pista'),
  checkBtn:     L('✅ Comprobar', '✅ Egiaztatu'),
  nextBtn:      L('Siguiente ➡️', 'Hurrengoa ➡️'),
  finishBtn:    L('Ver resultados 🏁', 'Ikusi emaitzak 🏁'),
  recountBtn:   L('🔄 Volver a contar desde 1', '🔄 Berriro zenbatu 1etik'),
  basketEmpty:  L('La bandeja está vacía (0)', 'Erretilua hutsik dago (0)'),
  addBtn:       L('➕ Poner 1', '➕ Jarri 1'),
  remBtn:       L('➖ Quitar 1', '➖ Kendu 1'),
  clearBtn:     L('🗑️ Vaciar casillas', '🗑️ Hustu laukiak'),
  goodMsgs: [
    L('🌟 ¡Genial! ¡Respuesta correcta!', '🌟 Bikain! Erantzun zuzena!'),
    L('🎉 ¡Muy bien hecho!', '🎉 Oso ondo eginda!'),
    L('🚀 ¡Exacto! ¡Sigue así!', '🚀 Zehatz! Jarraitu horrela!'),
    L('✨ ¡Bravo! Lo has clavado.', '✨ Primeran! Bete-betean asmatu duzu.')
  ],
  badMsg:       L('❌ Casi… La respuesta correcta era <b style="color:#86efac">{a}</b>.',
                  '❌ Ia-ia… Erantzun zuzena <b style="color:#86efac">{a}</b> zen.'),
  timeoutLabel: L('⏰ Tiempo agotado', '⏰ Denbora amaituta'),
  sumWin3:      L('¡DOMINIO TOTAL! 🏆', 'ERABATEKO MENPERATZEA! 🏆'),
  sumWin2:      L('¡MUY BUEN TRABAJO! 🌟', 'OSO LAN ONA! 🌟'),
  sumWin1:      L('¡BUEN COMIENZO! 👍', 'HASIERA ONA! 👍'),
  sumTry:       L('¡SIGUE PRACTICANDO! 💪', 'JARRAITU PRAKTIKATZEN! 💪'),
  sumSub:       L('Has acertado <b style="color:var(--amber)">{ok} de {tot}</b> actividades en <b>{mod}</b> ({lvl}).',
                  '<b style="color:var(--amber)">{tot}tik {ok}</b> jarduera asmatu dituzu <b>{mod}</b> atalean ({lvl}).'),
  lblHits:      L('✅ Aciertos', '✅ Asmatzeak'),
  lblStreak:    L('🔥 Mejor racha', '🔥 Bolada onena'),
  lblScore:     L('⭐ Puntos', '⭐ Puntuak'),
  revTitle:     L('📓 CUADERNO DE REPASO', '📓 BERRIKUSPEN KOADERNOA'),
  revEmpty:     L('🎉 ¡Sin ningún fallo! Has completado todas las actividades a la primera.',
                  '🎉 Akatsik ez! Jarduera guztiak lehenengoan asmatu dituzu.'),
  revYour:      L('Tu respuesta', 'Zure erantzuna'),
  revCorrect:   L('Correcta', 'Zuzena'),
  btnRepeat:    L('🔁 Repetir nivel', '🔁 Errepikatu maila'),
  btnNextLvl:   L('⬆️ Subir al siguiente nivel', '⬆️ Igo hurrengo mailara'),
  btnLevels:    L('🎚️ Cambiar nivel', '🎚️ Aldatu maila'),
  btnHome:      L('🏠 Menú principal', '🏠 Menu nagusia')
};

const Practice = {
  TOTAL_Q: 8,
  modId: null,
  level: 'bajo',
  timedMode: false,
  qIndex: 0,
  results: [], // 'ok' | 'bad' | null
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: [],
  genQueue: [],
  current: null,
  phase: 'idle', // 'idle' | 'question' | 'feedback' | 'summary'
  hintShown: false,
  lastFeedback: null,
  autoTimer: null,
  tickTimer: null,
  timeLeft: 0,
  timeMax: 30,

  // Estado interactivo temporal de la pregunta actual
  tapCount: 0,
  basketCount: 0,
  orderPicked: [], // índices en current.numbers
  seriesSlots: [], // [{slotIdx, seqIdx, val: null | {color,shape}}]
  activeSlotPos: 0,

  stopTimers() {
    clearTimeout(this.autoTimer);
    clearInterval(this.tickTimer);
  },

  start(modId, level, timed = false) {
    this.stopTimers();
    this.modId = modId;
    this.level = level;
    this.timedMode = timed;
    this.qIndex = 0;
    this.results = Array(this.TOTAL_Q).fill(null);
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.mistakes = [];
    this.genQueue = [];
    this.phase = 'question';

    AppNav.showView('practiceView');
    $('prSummaryArea').classList.add('hidden');
    $('prPlayArea').classList.remove('hidden');

    sfx.open();
    this.nextQuestion();
  },

  pickGenerator() {
    const pool = window.CURRICULUM_GEN[this.modId][this.level];
    if (!this.genQueue.length) {
      this.genQueue = shuffle(pool.map((_, i) => i));
    }
    const idx = this.genQueue.pop();
    return pool[idx]();
  },

  nextQuestion() {
    this.stopTimers();
    if (this.qIndex >= this.TOTAL_Q) {
      this.finishRound();
      return;
    }
    this.phase = 'question';
    this.current = this.pickGenerator();
    this.hintShown = false;
    this.lastFeedback = null;
    this.tapCount = 0;
    this.basketCount = 0;
    this.orderPicked = [];
    this.seriesSlots = [];
    this.activeSlotPos = 0;

    if (this.current.kind === 'series') {
      this.current.sequence.forEach((item, seqIdx) => {
        if (item.missing) this.seriesSlots.push({ seqIdx, val: null });
      });
    }

    if (this.timedMode) {
      this.timeMax = this.level === 'bajo' ? 40 : this.level === 'medio' ? 35 : 30;
      this.timeLeft = this.timeMax;
      $('prTimerWrap').classList.remove('hidden');
      this.drawTimer();
      this.tickTimer = setInterval(() => {
        this.timeLeft -= 0.1;
        if (this.timeLeft <= 5.05 && this.timeLeft > 0 && Math.abs(this.timeLeft % 1) < 0.1) sfx.tick();
        if (this.timeLeft <= 0) {
          this.timeLeft = 0;
          this.drawTimer();
          this.onTimeout();
          return;
        }
        this.drawTimer();
      }, 100);
    } else {
      $('prTimerWrap').classList.add('hidden');
    }

    this.renderAll();
  },

  drawTimer() {
    $('prTimerBar').style.width = (this.timeLeft / this.timeMax * 100) + '%';
  },

  renderAll() {
    if (this.phase === 'idle') return;
    if (this.phase === 'summary') {
      this.renderSummary();
      return;
    }

    const modDef = window.MODULES_CATALOG.find(m => m.id === this.modId);
    $('prModTag').textContent = `${modDef.icon} ${tr(modDef.title)}`;
    const lvlEl = $('prLvlTag');
    lvlEl.className = `pr-lvl-tag ${this.level}`;
    lvlEl.textContent = tr(PR_UI.lvlNames[this.level]);

    $('prScoreVal').textContent = this.score;
    $('prStreakVal').textContent = this.streak;
    $('prQCounter').textContent = `${this.qIndex + 1}/${this.TOTAL_Q}`;

    // Puntos de progreso
    const dots = $('prProgressDots');
    dots.innerHTML = '';
    for (let i = 0; i < this.TOTAL_Q; i++) {
      const d = document.createElement('div');
      d.className = 'pr-dot' +
        (this.results[i] === 'ok' ? ' done-ok' : this.results[i] === 'bad' ? ' done-bad' : i === this.qIndex ? ' current' : '');
      dots.appendChild(d);
    }

    // Enunciado y nota de ayuda
    $('prQuestion').textContent = tr(this.current.text);
    const note = $('prHelperNote');
    if (this.current.helperNote) {
      note.textContent = tr(this.current.helperNote);
      note.classList.remove('hidden');
    } else {
      note.classList.add('hidden');
    }

    // Visual e interacción principal
    this.renderVisualAndControls();

    // Pista
    $('prHintBtn').textContent = tr(PR_UI.hintBtn);
    $('prHintBtn').disabled = this.hintShown || this.phase !== 'question';
    if (this.hintShown) {
      $('prHintBox').innerHTML = tr(this.current.hint);
      $('prHintBox').classList.remove('hidden');
    } else {
      $('prHintBox').classList.add('hidden');
    }

    // Feedback y botón siguiente
    if (this.phase === 'feedback' && this.lastFeedback) {
      this.renderFeedbackBox();
    } else {
      $('prFeedbackBox').classList.add('hidden');
      $('prNextBtn').classList.add('hidden');
    }
  },

  renderVisualAndControls() {
    const vis = $('prVisual');
    const opts = $('prOptions');
    const checkBtn = $('prCheckBtn');
    vis.innerHTML = '';
    opts.innerHTML = '';
    checkBtn.classList.add('hidden');
    checkBtn.textContent = tr(PR_UI.checkBtn);

    const q = this.current;
    const locked = this.phase !== 'question';

    // 1) Visuales enriquecidos para 'choice'
    if (q.visualData) {
      this.renderVisualData(vis, q.visualData);
    } else if (q.visual) {
      vis.innerHTML = tr(q.visual);
    }

    // 2) Controles según tipo de actividad
    if (q.kind === 'choice') {
      q.options.forEach((lab, idx) => {
        const b = document.createElement('button');
        b.className = 'opt' + (q.type === 'estimate' ? ' range' : '');
        b.textContent = tr(lab);
        b.disabled = locked;
        if (locked) {
          if (idx === q.answerIndex) b.classList.add('correct');
          else if (this.lastFeedback && this.lastFeedback.pickedIdx === idx) b.classList.add('wrong');
        }
        b.addEventListener('click', () => this.submitChoice(idx));
        opts.appendChild(b);
      });
      return;
    }

    if (q.kind === 'visual-choice') {
      const grid = document.createElement('div');
      grid.className = 'visual-choice-grid';
      q.groups.forEach((grp, idx) => {
        const b = document.createElement('button');
        b.className = 'vis-opt-btn';
        const svg = getItemById(grp.itemId).svg;
        b.innerHTML = Array.from({ length: grp.count }, () => svg).join('');
        b.disabled = locked;
        if (locked) {
          if (idx === q.answerIndex) b.classList.add('correct');
          else if (this.lastFeedback && this.lastFeedback.pickedIdx === idx) b.classList.add('wrong');
        }
        b.addEventListener('click', () => this.submitVisualChoice(idx));
        grid.appendChild(b);
      });
      opts.appendChild(grid);
      return;
    }

    if (q.kind === 'basket') {
      this.renderBasketUI(vis, checkBtn, locked);
      return;
    }

    if (q.kind === 'order') {
      this.renderOrderUI(vis, checkBtn, locked);
      return;
    }

    if (q.kind === 'series') {
      this.renderSeriesUI(vis, opts, checkBtn, locked);
    }
  },

  renderVisualData(container, vd) {
    if (vd.mode === 'tappable-items') {
      this.tapCount = 0;
      const stage = document.createElement('div');
      stage.className = 'count-stage';
      vd.items.forEach(itemId => {
        const cell = document.createElement('div');
        cell.className = 'count-item';
        cell.innerHTML = getItemById(itemId).svg;
        cell.addEventListener('click', () => {
          if (cell.classList.contains('counted')) return;
          this.tapCount++;
          cell.classList.add('counted');
          const badge = document.createElement('span');
          badge.className = 'c-badge';
          badge.textContent = this.tapCount;
          cell.appendChild(badge);
          sfx.countNote(this.tapCount);
        });
        stage.appendChild(cell);
      });
      container.appendChild(stage);

      const reset = document.createElement('button');
      reset.className = 'recount-btn';
      reset.textContent = tr(PR_UI.recountBtn);
      reset.addEventListener('click', () => {
        sfx.click();
        this.tapCount = 0;
        stage.querySelectorAll('.count-item').forEach(c => {
          c.classList.remove('counted');
          const b = c.querySelector('.c-badge');
          if (b) b.remove();
        });
      });
      container.appendChild(reset);
      return;
    }

    if (vd.mode === 'ten-frames') {
      this.tapCount = 0;
      const wrap = document.createElement('div');
      wrap.className = 'ten-frames-wrap';
      const svg = getItemById(vd.itemId).svg;
      vd.frames.forEach(filledCount => {
        const tf = document.createElement('div');
        tf.className = 'ten-frame';
        for (let i = 0; i < 10; i++) {
          const cell = document.createElement('div');
          cell.className = 'tf-cell' + (i < filledCount ? ' filled' : '');
          if (i < filledCount) {
            cell.innerHTML = svg;
            cell.addEventListener('click', () => {
              if (cell.querySelector('.c-badge')) return;
              this.tapCount++;
              const b = document.createElement('span');
              b.className = 'c-badge';
              b.style.cssText = 'position:absolute;top:-6px;right:-6px;background:var(--amber);color:#111;border-radius:999px;font-size:0.75rem;font-weight:900;padding:0 5px;';
              b.textContent = this.tapCount;
              cell.appendChild(b);
              sfx.countNote(this.tapCount);
            });
          }
          tf.appendChild(cell);
        }
        wrap.appendChild(tf);
      });
      container.appendChild(wrap);
      return;
    }

    if (vd.mode === 'bundles') {
      this.tapCount = vd.tens * 10 + (vd.fives || 0) * 5;
      const wrap = document.createElement('div');
      wrap.className = 'bundles-wrap';
      const svg = getItemById(vd.itemId).svg;
      for (let t = 0; t < vd.tens; t++) {
        const box = document.createElement('div');
        box.className = 'bundle-box';
        box.innerHTML = `<div class="bundle-mini-grid">${Array(10).fill(svg).join('')}</div><span class="bundle-lbl">10</span>`;
        wrap.appendChild(box);
      }
      for (let f = 0; f < (vd.fives || 0); f++) {
        const box = document.createElement('div');
        box.className = 'bundle-box';
        box.style.borderColor = '#4ff0e0';
        box.innerHTML = `<div class="bundle-mini-grid">${Array(5).fill(svg).join('')}</div><span class="bundle-lbl" style="background:#4ff0e0;">5</span>`;
        wrap.appendChild(box);
      }
      for (let u = 0; u < vd.units; u++) {
        const cell = document.createElement('div');
        cell.className = 'count-item';
        cell.style.width = '3.1rem';
        cell.style.height = '3.1rem';
        cell.innerHTML = svg;
        cell.addEventListener('click', () => {
          if (cell.classList.contains('counted')) return;
          this.tapCount++;
          cell.classList.add('counted');
          const b = document.createElement('span');
          b.className = 'c-badge';
          b.textContent = this.tapCount;
          cell.appendChild(b);
          sfx.countNote(this.tapCount);
        });
        wrap.appendChild(cell);
      }
      container.appendChild(wrap);
      return;
    }

    if (vd.mode === 'base10') {
      const wrap = document.createElement('div');
      wrap.className = 'bundles-wrap';
      for (let h = 0; h < vd.hundreds; h++) {
        const el = document.createElement('div');
        el.className = 'bundle-box';
        el.style.borderColor = '#f472b6';
        el.innerHTML = `<svg width="54" height="54" viewBox="0 0 54 54">
          <rect x="2" y="2" width="50" height="50" rx="4" fill="#ec4899" stroke="#fbcfe8" stroke-width="2"/>
          <path d="M12 2v50M22 2v50M32 2v50M42 2v50M2 12h50M2 22h50M2 32h50M2 42h50" stroke="#9d174d" stroke-width="1"/>
        </svg><span class="bundle-lbl" style="background:#f472b6;color:#2a0418;">100</span>`;
        wrap.appendChild(el);
      }
      for (let t = 0; t < vd.tens; t++) {
        const el = document.createElement('div');
        el.className = 'bundle-box';
        el.style.minWidth = '2.4rem';
        el.style.borderColor = '#38bdf8';
        el.innerHTML = `<svg width="18" height="54" viewBox="0 0 18 54">
          <rect x="2" y="2" width="14" height="50" rx="3" fill="#0ea5e9" stroke="#bae6fd" stroke-width="2"/>
          <path d="M2 12h14M2 22h14M2 32h14M2 42h14" stroke="#075985" stroke-width="1"/>
        </svg><span class="bundle-lbl" style="background:#38bdf8;color:#042030;">10</span>`;
        wrap.appendChild(el);
      }
      for (let u = 0; u < vd.units; u++) {
        const el = document.createElement('div');
        el.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#ffd93d" stroke="#b45309" stroke-width="2"/>
        </svg>`;
        wrap.appendChild(el);
      }
      container.appendChild(wrap);
      return;
    }

    if (vd.mode === 'equal-packs') {
      const wrap = document.createElement('div');
      wrap.className = 'bundles-wrap';
      const svg = getItemById(vd.itemId).svg;
      for (let p = 0; p < vd.packs; p++) {
        const box = document.createElement('div');
        box.className = 'div-box';
        box.innerHTML = Array(vd.packSize).fill(svg).join('');
        wrap.appendChild(box);
      }
      for (let l = 0; l < vd.loose; l++) {
        const looseEl = document.createElement('div');
        looseEl.style.cssText = 'width:2.2rem;height:2.2rem;';
        looseEl.innerHTML = svg;
        wrap.appendChild(looseEl);
      }
      container.appendChild(wrap);
    }
  },

  renderBasketUI(vis, checkBtn, locked) {
    const q = this.current;
    const it = getItemById(q.itemId);
    const wrap = document.createElement('div');
    wrap.className = 'basket-builder';

    const zone = document.createElement('div');
    zone.className = 'basket-zone';
    const redrawZone = () => {
      zone.innerHTML = '';
      if (this.basketCount === 0) {
        zone.innerHTML = `<span class="basket-empty-msg">${tr(PR_UI.basketEmpty)}</span>`;
      } else {
        for (let i = 1; i <= this.basketCount; i++) {
          const item = document.createElement('div');
          item.className = 'count-item counted';
          item.style.width = '3.4rem';
          item.style.height = '3.4rem';
          item.innerHTML = `${it.svg}<span class="c-badge">${i}</span>`;
          if (!locked) {
            item.addEventListener('click', () => {
              this.basketCount--;
              sfx.click();
              updateBtns();
            });
          }
          zone.appendChild(item);
        }
      }
    };

    const ctrls = document.createElement('div');
    ctrls.className = 'basket-controls';
    const remBtn = document.createElement('button');
    remBtn.className = 'b-ctrl rem';
    remBtn.textContent = tr(PR_UI.remBtn);
    const addBtn = document.createElement('button');
    addBtn.className = 'b-ctrl add';
    addBtn.textContent = tr(PR_UI.addBtn);

    const updateBtns = () => {
      remBtn.disabled = locked || this.basketCount <= 0;
      addBtn.disabled = locked || this.basketCount >= q.maxCount;
      checkBtn.disabled = locked || this.basketCount === 0;
      redrawZone();
    };

    remBtn.addEventListener('click', () => {
      if (this.basketCount > 0) {
        this.basketCount--;
        sfx.click();
        updateBtns();
      }
    });
    addBtn.addEventListener('click', () => {
      if (this.basketCount < q.maxCount) {
        this.basketCount++;
        sfx.countNote(this.basketCount);
        updateBtns();
      }
    });

    ctrls.append(remBtn, addBtn);
    wrap.append(zone, ctrls);
    vis.appendChild(wrap);

    if (!locked) {
      checkBtn.classList.remove('hidden');
      checkBtn.onclick = () => this.submitBasket();
    }
    updateBtns();
  },

  renderOrderUI(vis, checkBtn, locked) {
    const q = this.current;
    const wrap = document.createElement('div');
    wrap.className = 'order-game';
    const slotsRow = document.createElement('div');
    slotsRow.className = 'order-slots';
    const poolRow = document.createElement('div');
    poolRow.className = 'order-pool';

    const redraw = () => {
      slotsRow.innerHTML = '';
      poolRow.innerHTML = '';
      for (let i = 0; i < q.numbers.length; i++) {
        const sl = document.createElement('div');
        const pickedIdx = this.orderPicked[i];
        sl.className = 'order-slot' + (pickedIdx !== undefined ? ' filled' : '');
        sl.textContent = pickedIdx !== undefined ? q.numbers[pickedIdx] : `${i + 1}º`;
        if (pickedIdx !== undefined && !locked) {
          sl.addEventListener('click', () => {
            this.orderPicked.splice(i, 1);
            sfx.click();
            redraw();
          });
        }
        slotsRow.appendChild(sl);
      }

      q.numbers.forEach((num, idx) => {
        const b = document.createElement('button');
        const used = this.orderPicked.includes(idx);
        b.className = 'order-tile' + (used ? ' used' : '');
        b.textContent = num;
        b.disabled = locked || used;
        b.addEventListener('click', () => {
          if (this.orderPicked.length < q.numbers.length) {
            this.orderPicked.push(idx);
            sfx.pop(this.orderPicked.length);
            redraw();
          }
        });
        poolRow.appendChild(b);
      });

      checkBtn.disabled = locked || this.orderPicked.length < q.numbers.length;
    };

    wrap.append(slotsRow, poolRow);
    vis.appendChild(wrap);
    if (!locked) {
      checkBtn.classList.remove('hidden');
      checkBtn.onclick = () => this.submitOrder();
    }
    redraw();
  },

  renderSeriesUI(vis, opts, checkBtn, locked) {
    const q = this.current;
    const track = document.createElement('div');
    track.className = q.layout === 'matrix' ? 'series-matrix' : 'series-track';

    const redrawTrack = () => {
      track.innerHTML = '';
      q.sequence.forEach((item, seqIdx) => {
        const el = document.createElement('div');
        if (!item.missing) {
          el.className = 'series-token';
          el.innerHTML = renderColorShapeSVG(item.color, item.shape || 'circle');
        } else {
          const sPos = this.seriesSlots.findIndex(s => s.seqIdx === seqIdx);
          const slotObj = this.seriesSlots[sPos];
          el.className = 'series-token slot' +
            (slotObj.val ? ' filled-slot' : '') +
            (!locked && sPos === this.activeSlotPos ? ' active-slot' : '');
          if (slotObj.val) {
            el.innerHTML = renderColorShapeSVG(slotObj.val.color, slotObj.val.shape || 'circle');
          } else {
            el.textContent = '?';
          }
          if (!locked) {
            el.addEventListener('click', () => {
              this.activeSlotPos = sPos;
              slotObj.val = null;
              sfx.click();
              redrawTrack();
            });
          }
        }
        track.appendChild(el);
      });
      checkBtn.disabled = locked || this.seriesSlots.some(s => !s.val);
    };

    vis.appendChild(track);

    if (!locked) {
      const pal = document.createElement('div');
      pal.className = 'color-palette';
      q.palette.forEach((tok, pIdx) => {
        const b = document.createElement('button');
        b.className = 'pal-btn';
        b.innerHTML = `${renderColorShapeSVG(tok.color, tok.shape || 'circle')}<span>${tr(getTokenLabel(tok))}</span>`;
        b.addEventListener('click', () => {
          const targetSlot = this.seriesSlots[this.activeSlotPos];
          if (targetSlot) {
            targetSlot.val = { color: tok.color, shape: tok.shape || 'circle', showShapeName: tok.showShapeName };
            sfx.pop(pIdx + 2);
            const nextEmpty = this.seriesSlots.findIndex(s => !s.val);
            if (nextEmpty !== -1) this.activeSlotPos = nextEmpty;
            redrawTrack();
          }
        });
        pal.appendChild(b);
      });
      opts.appendChild(pal);
      checkBtn.classList.remove('hidden');
      checkBtn.onclick = () => this.submitSeries();
    }

    redrawTrack();
  },

  showHint() {
    if (this.phase !== 'question') return;
    this.hintShown = true;
    sfx.click();
    this.renderAll();
  },

  submitChoice(idx) {
    if (this.phase !== 'question') return;
    const q = this.current;
    const ok = idx === q.answerIndex;
    this.resolve(ok, q.options[idx], q.options[q.answerIndex], idx);
  },

  submitVisualChoice(idx) {
    if (this.phase !== 'question') return;
    const q = this.current;
    const it = getItemById(q.itemId);
    const givenCnt = q.groups[idx].count;
    const givenLbl = L(`${givenCnt} ${it.esPlural}`, `${givenCnt} ${it.euStem}`);
    this.resolve(idx === q.answerIndex, givenLbl, q.correctLabel, idx);
  },

  submitBasket() {
    if (this.phase !== 'question') return;
    const q = this.current;
    const it = getItemById(q.itemId);
    const ok = this.basketCount === q.targetCount;
    const given = L(`${this.basketCount} ${it.esPlural}`, `${this.basketCount} ${it.euStem}`);
    const corr = L(`${q.targetCount} ${it.esPlural}`, `${q.targetCount} ${it.euStem}`);
    this.resolve(ok, given, corr, -1);
  },

  submitOrder() {
    if (this.phase !== 'question') return;
    const q = this.current;
    const userSeq = this.orderPicked.map(i => q.numbers[i]);
    const ok = userSeq.every((v, i) => v === q.correctOrder[i]);
    this.resolve(ok, LL(userSeq.join(', ')), LL(q.correctOrder.join(', ')), -1);
  },

  submitSeries() {
    if (this.phase !== 'question') return;
    const q = this.current;
    const ok = this.seriesSlots.every(s => {
      const ans = q.sequence[s.seqIdx].answer;
      return s.val && s.val.color === ans.color && (s.val.shape || 'circle') === (ans.shape || 'circle');
    });
    const givenEs = this.seriesSlots.map(s => getTokenLabel(s.val).es).join(' + ');
    const givenEu = this.seriesSlots.map(s => getTokenLabel(s.val).eu).join(' + ');
    this.resolve(ok, L(givenEs, givenEu), q.correctLabel, -1);
  },

  onTimeout() {
    if (this.phase !== 'question') return;
    const q = this.current;
    let corr = LL('');
    if (q.kind === 'choice') corr = q.options[q.answerIndex];
    else if (q.kind === 'visual-choice' || q.kind === 'series') corr = q.correctLabel;
    else if (q.kind === 'basket') corr = LL(q.targetCount);
    else if (q.kind === 'order') corr = LL(q.correctOrder.join(', '));
    this.resolve(false, PR_UI.timeoutLabel, corr, -1);
  },

  resolve(isOk, givenLabel, correctLabel, pickedIdx) {
    this.stopTimers();
    this.phase = 'feedback';
    this.results[this.qIndex] = isOk ? 'ok' : 'bad';

    if (isOk) {
      this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const pts = 10 + (this.streak >= 3 ? 5 : 0);
      this.score += pts;
      sfx.ok();
      if (this.streak >= 3) spawnConfetti(18);
      this.lastFeedback = {
        ok: true,
        msgObj: pick(PR_UI.goodMsgs),
        explain: this.current.explain,
        pickedIdx
      };
      this.renderAll();
      this.autoTimer = setTimeout(() => this.advance(), 1500);
    } else {
      this.streak = 0;
      sfx.bad();
      this.mistakes.push({
        q: {
          es: this.current.text.es.replace(/\n/g, ' · '),
          eu: this.current.text.eu.replace(/\n/g, ' · ')
        },
        given: givenLabel,
        correct: correctLabel,
        explain: this.current.explain
      });
      this.lastFeedback = {
        ok: false,
        correct: correctLabel,
        explain: this.current.explain,
        pickedIdx
      };
      this.renderAll();
    }
  },

  renderFeedbackBox() {
    const fb = $('prFeedbackBox');
    const f = this.lastFeedback;
    fb.className = 'feedback-box ' + (f.ok ? 'good' : 'bad');
    if (f.ok) {
      fb.innerHTML = `${tr(f.msgObj)}${f.explain && tr(f.explain) ? `<small>💡 ${tr(f.explain)}</small>` : ''}`;
    } else {
      fb.innerHTML = `${fill(PR_UI.badMsg, { a: tr(f.correct) })}<small>💡 ${tr(f.explain)}</small>`;
    }
    fb.classList.remove('hidden');

    const nxt = $('prNextBtn');
    nxt.textContent = tr(this.qIndex + 1 >= this.TOTAL_Q ? PR_UI.finishBtn : PR_UI.nextBtn);
    nxt.classList.remove('hidden');
  },

  advance() {
    this.stopTimers();
    this.qIndex++;
    this.nextQuestion();
  },

  finishRound() {
    this.stopTimers();
    this.phase = 'summary';
    const hits = this.results.filter(r => r === 'ok').length;
    const stars = hits >= 7 ? 3 : hits >= 5 ? 2 : hits >= 3 ? 1 : 0;
    if (stars > 0) Progress.setStars(this.modId, this.level, stars);
    AppNav.refreshTopStars();

    if (stars >= 2) {
      sfx.win();
      spawnConfetti(32);
    } else {
      sfx.ok();
    }

    $('prPlayArea').classList.add('hidden');
    $('prSummaryArea').classList.remove('hidden');
    this.renderSummary();
  },

  renderSummary() {
    const hits = this.results.filter(r => r === 'ok').length;
    const stars = hits >= 7 ? 3 : hits >= 5 ? 2 : hits >= 3 ? 1 : 0;
    $('prSumStars').textContent = stars > 0 ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars) : '💪';
    $('prSumTitle').textContent = tr(stars === 3 ? PR_UI.sumWin3 : stars === 2 ? PR_UI.sumWin2 : stars === 1 ? PR_UI.sumWin1 : PR_UI.sumTry);

    const modDef = window.MODULES_CATALOG.find(m => m.id === this.modId);
    $('prSumSub').innerHTML = fill(PR_UI.sumSub, {
      ok: hits,
      tot: this.TOTAL_Q,
      mod: tr(modDef.title),
      lvl: tr(PR_UI.lvlNames[this.level])
    });

    $('prSumHits').textContent = `${hits}/${this.TOTAL_Q}`;
    $('prSumHitsLbl').textContent = tr(PR_UI.lblHits);
    $('prSumStreak').textContent = this.bestStreak;
    $('prSumStreakLbl').textContent = tr(PR_UI.lblStreak);
    $('prSumScore').textContent = this.score;
    $('prSumScoreLbl').textContent = tr(PR_UI.lblScore);

    $('prRevTitle').textContent = tr(PR_UI.revTitle);
    const list = $('prRevList');
    list.innerHTML = '';
    if (this.mistakes.length === 0) {
      list.innerHTML = `<div class="bb-empty">${tr(PR_UI.revEmpty)}</div>`;
    } else {
      this.mistakes.forEach(it => {
        const d = document.createElement('div');
        d.className = 'bb-item';
        d.innerHTML = `<span class="bq">❌ ${tr(it.q)}</span><br>
          ${tr(PR_UI.revYour)}: <span class="bx">${tr(it.given)}</span> → ${tr(PR_UI.revCorrect)}: <span class="bc">${tr(it.correct)}</span>
          <span class="be">💡 ${tr(it.explain)}</span>`;
        list.appendChild(d);
      });
    }

    $('prBtnRepeat').textContent = tr(PR_UI.btnRepeat);
    const nextLvlBtn = $('prBtnNextLvl');
    if (this.level === 'bajo' || this.level === 'medio') {
      nextLvlBtn.textContent = tr(PR_UI.btnNextLvl);
      nextLvlBtn.classList.remove('hidden');
    } else {
      nextLvlBtn.classList.add('hidden');
    }
    $('prBtnLevels').textContent = tr(PR_UI.btnLevels);
    $('prBtnHome').textContent = tr(PR_UI.btnHome);
  }
};

onLangChange(() => Practice.renderAll());
