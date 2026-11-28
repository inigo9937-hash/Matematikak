'use strict';
/* ==========================================================================
   MOTOR INTERACTIVO DE PRÁCTICA INCLUSIVA (8 MÓDULOS + NIVEL PERSONALIZADO)
   Incluye: TTS ES/EU, Pictogramas ARASAAC, Recta Numérica y Base 10 desplegables,
   Pistas progresivas en 2 pasos, Intentos de entrenamiento (Modo Calma) y Telemetría.
   ========================================================================== */

const PR_UI = {
  lvlNames: {
    bajo:   L('🌱 Nivel Bajo', '🌱 Maila Baxua'),
    medio:  L('⭐ Nivel Medio', '⭐ Maila Ertaina'),
    alto:   L('🚀 Nivel Alto', '🚀 Maila Altua'),
    custom: L('👩‍🏫 Adaptación', '👩‍🏫 Egokitzapena')
  },
  lvlSubs: {
    bajo:  L('INICIAL · PASO A PASO', 'HASIBERRIA · URRATSEZ URRATS'),
    medio: L('INTERMEDIO · AFIANZAR', 'ERTAINA · FINKATZEA'),
    alto:  L('AVANZADO · DOMINIO', 'AURRERATUA · MENPERATZEA')
  },
  ttsBtn:       L('🗣️ Leer enunciado', '🗣️ Irakurri ozen'),
  scafNL:       L('📏 Recta numérica', '📏 Zuzen numerikoa'),
  scafB10:      L('🧱 Bloques Base 10', '🧱 Oinarri 10 blokeak'),
  hintStep0:    L('💡 Pista (1/2)', '💡 Pista (1/2)'),
  hintStep1:    L('💡 Ver apoyo visual (2/2)', '💡 Ikusi laguntza bisuala (2/2)'),
  hintDone:     L('💡 Pistas mostradas (2/2)', '💡 Pistak erakutsita (2/2)'),
  hint1Elim:    L('💡 <b>Paso 1/2:</b> He descartado opciones incorrectas para reducir dudas.',
                  '💡 <b>1/2 urratsa:</b> Aukera oker batzuk baztertu ditut zalantzak gutxitzeko.'),
  hint1Col:     L(' 👈 <b>Empieza por la columna U de las UNIDADES (azul)</b> a la derecha.',
                  ' 👈 <b>Hasi eskuineko U zutabetik (UNITATEAK, urdina)</b>.'),
  hint1Order:   L('💡 <b>Paso 1/2:</b> Ya te he colocado el primer número en la casilla 1º.',
                  '💡 <b>1/2 urratsa:</b> Lehen zenbakia 1. laukian jarri dizut.'),
  hint1Basket:  L('💡 <b>Paso 1/2:</b> Fíjate en el contador amarillo de cada dibujo hasta llegar a {n}.',
                  '💡 <b>1/2 urratsa:</b> Begiratu irudi bakoitzaren zenbaki horia {n}ra iritsi arte.'),
  checkBtn:     L('✅ Comprobar', '✅ Egiaztatu'),
  nextBtn:      L('Siguiente ➡️', 'Hurrengoa ➡️'),
  finishBtn:    L('Ver resultados 🏁', 'Ikusi emaitzak 🏁'),
  recountBtn:   L('🔄 Volver a contar desde 1', '🔄 Berriro zenbatu 1etik'),
  basketEmpty:  L('La bandeja está vacía (0)', 'Erretilua hutsik dago (0)'),
  addBtn:       L('➕ Poner 1', '➕ Jarri 1'),
  remBtn:       L('➖ Quitar 1', '➖ Kendu 1'),
  retryMsg:     L('🌱 Intento de entrenamiento: ¡esa no es! Prueba otra vez o pulsa 💡 para una pista.',
                  '🌱 Entrenamendu-saiakera: hori ez da! Saiatu berriro edo sakatu 💡 pista baterako.'),
  goodMsgs: [
    L('🌟 ¡Genial! ¡Respuesta correcta!', '🌟 Bikain! Erantzun zuzena!'),
    L('🎉 ¡Muy bien hecho!', '🎉 Oso ondo eginda!'),
    L('🚀 ¡Exacto! ¡Sigue así!', '🚀 Zehatz! Jarraitu horrela!'),
    L('✨ ¡Bravo! Lo has logrado.', '✨ Primeran! Lortu duzu.')
  ],
  badMsg:       L('💡 La respuesta correcta era <b style="color:#86efac">{a}</b>.',
                  '💡 Erantzun zuzena <b style="color:#86efac">{a}</b> zen.'),
  timeoutLabel: L('⏰ Tiempo agotado', '⏰ Denbora amaituta'),
  sumWin3:      L('¡DOMINIO TOTAL! 🏆', 'ERABATEKO MENPERATZEA! 🏆'),
  sumWin2:      L('¡MUY BUEN TRABAJO! 🌟', 'OSO LAN ONA! 🌟'),
  sumWin1:      L('¡BUEN AVANCE! 👍', 'AURRERAPEN ONA! 👍'),
  sumTry:       L('¡BUEN ENTRENAMIENTO! 💪', 'ENTRENAMENDU ONA! 💪'),
  sumSub:       L('Has resuelto <b style="color:var(--amber)">{ok} de {tot}</b> actividades en <b>{mod}</b> ({lvl}).',
                  '<b style="color:var(--amber)">{tot}tik {ok}</b> jarduera ebatzi dituzu <b>{mod}</b> atalean ({lvl}).'),
  lblHits:      L('✅ Resueltas', '✅ Ebatziak'),
  lblStreak:    L('🔥 Mejor racha', '🔥 Bolada onena'),
  lblScore:     L('⭐ Puntos', '⭐ Puntuak'),
  revTitle:     L('📓 CUADERNO DE REPASO', '📓 BERRIKUSPEN KOADERNOA'),
  revEmpty:     L('🎉 ¡Todas las actividades superadas! Excelente trabajo.',
                  '🎉 Jarduera guztiak gaindituta! Lan bikaina.'),
  revYour:      L('Tu respuesta', 'Zure erantzuna'),
  revCorrect:   L('Correcta', 'Zuzena'),
  btnReport:    L('📊 Informe de sesión', '📊 Saioaren txostena'),
  btnRepeat:    L('🔁 Repetir', '🔁 Errepikatu'),
  btnNextLvl:   L('⬆️ Siguiente nivel', '⬆️ Hurrengo maila'),
  btnLevels:    L('🎚️ Cambiar nivel', '🎚️ Aldatu maila'),
  btnHome:      L('🏠 Menú principal', '🏠 Menu nagusia')
};

const Practice = {
  TOTAL_Q: 8,
  modId: null,
  level: 'bajo',
  timedMode: false,
  customQueue: [],
  qIndex: 0,
  results: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: [],
  genQueue: [],
  current: null,
  phase: 'idle',
  hintStep: 0, // 0 -> sin pista, 1 -> paso 1 (50/50 o columna), 2 -> paso 2 (apoyo visual completo)
  eliminatedIndices: [],
  eliminatedPaletteColors: [],
  wrongTriedIndices: [],
  attemptCount: 0,
  qStartTime: 0,
  openDrawer: null, // null | 'nl' | 'b10'
  lastFeedback: null,
  autoTimer: null,
  tickTimer: null,
  timeLeft: 0,
  timeMax: 35,

  tapCount: 0,
  basketCount: 0,
  orderPicked: [],
  seriesSlots: [],
  activeSlotPos: 0,

  stopTimers() {
    clearTimeout(this.autoTimer);
    clearInterval(this.tickTimer);
    TTS.stop();
  },

  start(modId, level, timed = false) {
    this.stopTimers();
    this.modId = modId;
    this.level = level;
    this.timedMode = timed && !AccessConfig.calmMode;

    if (modId === 'custom') {
      this.customQueue = CustomLevels.parseQuestions();
      if (!this.customQueue.length) {
        this.customQueue = [buildChoiceQuestion('5 + 3 = ?', 8, [6, 7, 9], { skillTag: 'adaptacion_docente' })];
      }
      this.TOTAL_Q = this.customQueue.length;
    } else {
      this.TOTAL_Q = 8;
    }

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
    if (this.modId === 'custom') {
      return this.customQueue[this.qIndex];
    }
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
    this.hintStep = 0;
    this.eliminatedIndices = [];
    this.eliminatedPaletteColors = [];
    this.wrongTriedIndices = [];
    this.attemptCount = 0;
    this.qStartTime = Date.now();
    this.openDrawer = null;
    this.lastFeedback = null;
    this.tapCount = 0;
    this.basketCount = 0;
    this.orderPicked = [];
    this.seriesSlots = [];
    this.activeSlotPos = 0;

    Manipulatives.resetForQuestion(this.level === 'custom' ? 'medio' : this.level, this.current.manipPreset || null);

    if (this.current.kind === 'series') {
      this.current.sequence.forEach((item, seqIdx) => {
        if (item.missing) this.seriesSlots.push({ seqIdx, val: null });
      });
    }

    if (this.timedMode && !AccessConfig.calmMode) {
      this.timeMax = this.level === 'bajo' ? 45 : 35;
      this.timeLeft = this.timeMax;
      $('prTimerWrap').classList.remove('hidden');
      this.drawTimer();
      this.tickTimer = setInterval(() => {
        if (AccessConfig.calmMode) return;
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

  toggleManipDrawer(which) {
    sfx.click();
    if (this.openDrawer === which) {
      this.openDrawer = null;
    } else {
      this.openDrawer = which;
      Telemetry.recordManipUse();
    }
    this.renderManipDrawer();
  },

  renderManipDrawer() {
    const drawer = $('prManipDrawer');
    $('prBtnNL').textContent = tr(PR_UI.scafNL);
    $('prBtnB10').textContent = tr(PR_UI.scafB10);
    $('prBtnNL').classList.toggle('open', this.openDrawer === 'nl');
    $('prBtnB10').classList.toggle('open', this.openDrawer === 'b10');

    if (!this.openDrawer) {
      drawer.classList.add('hidden');
      drawer.innerHTML = '';
      return;
    }
    drawer.classList.remove('hidden');
    if (this.openDrawer === 'nl') Manipulatives.renderNumberLine(drawer);
    else Manipulatives.renderBase10(drawer);
  },

  renderAll() {
    if (this.phase === 'idle') return;
    if (this.phase === 'summary') {
      this.renderSummary();
      return;
    }

    if (this.modId === 'custom') {
      $('prModTag').textContent = `👩‍🏫 ${CustomLevels.title}`;
    } else {
      const modDef = window.MODULES_CATALOG.find(m => m.id === this.modId);
      $('prModTag').textContent = `${modDef.icon} ${tr(modDef.title)}`;
    }
    const lvlEl = $('prLvlTag');
    lvlEl.className = `pr-lvl-tag ${this.level === 'custom' ? 'medio' : this.level}`;
    lvlEl.textContent = tr(PR_UI.lvlNames[this.level] || PR_UI.lvlNames.medio);

    $('prScoreVal').textContent = this.score;
    $('prStreakVal').textContent = this.streak;
    $('prQCounter').textContent = `${this.qIndex + 1}/${this.TOTAL_Q}`;

    const dots = $('prProgressDots');
    dots.innerHTML = '';
    for (let i = 0; i < this.TOTAL_Q; i++) {
      const d = document.createElement('div');
      d.className = 'pr-dot' +
        (this.results[i] === 'ok' ? ' done-ok' : this.results[i] === 'bad' ? ' done-bad' : i === this.qIndex ? ' current' : '');
      dots.appendChild(d);
    }

    // Enunciado con apoyo pictográfico ARASAAC si aplica + botón TTS
    const rawQ = tr(this.current.text);
    if (this.current.usePictos || this.modId === 'problemas') {
      $('prQuestion').innerHTML = formatWithPictograms(rawQ);
    } else {
      $('prQuestion').textContent = rawQ;
    }
    $('prTtsBtn').textContent = tr(PR_UI.ttsBtn);

    const note = $('prHelperNote');
    if (this.current.helperNote) {
      note.textContent = tr(this.current.helperNote);
      note.classList.remove('hidden');
    } else {
      note.classList.add('hidden');
    }

    // Herramientas manipulativas desplegables
    this.renderManipDrawer();

    // Visual e interacción principal
    this.renderVisualAndControls();

    // Resalte de columna U si Pista Paso 1 activa
    if (this.hintStep >= 1 && this.current.colStartHint) {
      const vbox = $('prVisual').querySelector('.op-vertical-box');
      if (vbox) vbox.classList.add('highlight-units');
    }

    // Botón y caja de Pistas Progresivas en 2 pasos
    const hBtn = $('prHintBtn');
    if (this.hintStep === 0) hBtn.textContent = tr(PR_UI.hintStep0);
    else if (this.hintStep === 1) hBtn.textContent = tr(PR_UI.hintStep1);
    else hBtn.textContent = tr(PR_UI.hintDone);
    hBtn.disabled = this.hintStep >= 2 || this.phase !== 'question';

    const hBox = $('prHintBox');
    if (this.hintStep === 0) {
      hBox.classList.add('hidden');
    } else if (this.hintStep === 1) {
      let msg = tr(PR_UI.hint1Elim);
      if (this.current.colStartHint) msg += tr(PR_UI.hint1Col);
      else if (this.current.kind === 'order') msg = tr(PR_UI.hint1Order);
      else if (this.current.kind === 'basket') msg = fill(PR_UI.hint1Basket, { n: this.current.targetCount });
      hBox.innerHTML = msg;
      hBox.classList.remove('hidden');
    } else {
      hBox.innerHTML = `💡 <b>2/2:</b> ${tr(this.current.hint)}`;
      hBox.classList.remove('hidden');
    }

    // Feedback
    if (this.lastFeedback) {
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

    if (q.visualData) {
      this.renderVisualData(vis, q.visualData);
    } else if (q.visual) {
      vis.innerHTML = tr(q.visual);
    }

    if (q.kind === 'choice') {
      q.options.forEach((lab, idx) => {
        const b = document.createElement('button');
        const isElim = this.eliminatedIndices.includes(idx);
        const isWrongTried = this.wrongTriedIndices.includes(idx);
        b.className = 'opt' +
          (q.type === 'estimate' ? ' range' : '') +
          (isElim ? ' ghost' : '') +
          (isWrongTried ? ' wrong' : '');
        b.textContent = tr(lab);
        b.disabled = locked || isElim || isWrongTried;
        if (locked && idx === q.answerIndex) b.classList.add('correct');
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
        const isElim = this.eliminatedIndices.includes(idx);
        const isWrongTried = this.wrongTriedIndices.includes(idx);
        b.className = 'vis-opt-btn' + (isElim ? ' ghost' : '') + (isWrongTried ? ' wrong' : '');
        const svg = getItemById(grp.itemId).svg;
        b.innerHTML = Array.from({ length: grp.count }, () => svg).join('');
        b.disabled = locked || isElim || isWrongTried;
        if (locked && idx === q.answerIndex) b.classList.add('correct');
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
              b.style.cssText = 'position:absolute;top:-6px;right:-6px;background:#ffd93d;color:#111;border-radius:999px;font-size:0.75rem;font-weight:900;padding:0 5px;';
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
        box.style.borderColor = '#ef4444';
        box.innerHTML = `<div class="bundle-mini-grid">${Array(10).fill(svg).join('')}</div><span class="bundle-lbl" style="background:#ef4444;color:#fff;">10</span>`;
        wrap.appendChild(box);
      }
      for (let f = 0; f < (vd.fives || 0); f++) {
        const box = document.createElement('div');
        box.className = 'bundle-box';
        box.style.borderColor = '#4ff0e0';
        box.innerHTML = `<div class="bundle-mini-grid">${Array(5).fill(svg).join('')}</div><span class="bundle-lbl" style="background:#4ff0e0;color:#05222a;">5</span>`;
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

    // Bloques Multibase con colores pedagógicos NEE: Centenas Verde, Decenas Rojo, Unidades Azul
    if (vd.mode === 'base10') {
      const wrap = document.createElement('div');
      wrap.className = 'bundles-wrap';
      for (let h = 0; h < vd.hundreds; h++) {
        const el = document.createElement('div');
        el.className = 'bundle-box';
        el.style.borderColor = '#22c55e';
        el.innerHTML = `<svg width="54" height="54" viewBox="0 0 54 54">
          <rect x="2" y="2" width="50" height="50" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>
          <path d="M12 2v50M22 2v50M32 2v50M42 2v50M2 12h50M2 22h50M2 32h50M2 42h50" stroke="#14532d" stroke-width="1"/>
        </svg><span class="bundle-lbl" style="background:#22c55e;color:#052e16;">100</span>`;
        wrap.appendChild(el);
      }
      for (let t = 0; t < vd.tens; t++) {
        const el = document.createElement('div');
        el.className = 'bundle-box';
        el.style.minWidth = '2.4rem';
        el.style.borderColor = '#ef4444';
        el.innerHTML = `<svg width="18" height="54" viewBox="0 0 18 54">
          <rect x="2" y="2" width="14" height="50" rx="3" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <path d="M2 12h14M2 22h14M2 32h14M2 42h14" stroke="#fecaca" stroke-width="1"/>
        </svg><span class="bundle-lbl" style="background:#ef4444;color:#fff;">10</span>`;
        wrap.appendChild(el);
      }
      for (let u = 0; u < vd.units; u++) {
        const el = document.createElement('div');
        el.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/>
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
          item.style.width = '3.35rem';
          item.style.height = '3.35rem';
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
        const elim = this.eliminatedPaletteColors.includes(pIdx);
        b.className = 'pal-btn' + (elim ? ' ghost' : '');
        b.disabled = elim;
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

  /* ================= PISTAS PROGRESIVAS EN 2 PASOS ================= */
  showHint() {
    if (this.phase !== 'question' || this.hintStep >= 2) return;
    const q = this.current;

    if (this.hintStep === 0) {
      this.hintStep = 1;
      sfx.fifty();
      // Paso 1: eliminar dos opciones incorrectas (o 1 si solo hay 3) / colocar primer elemento
      if (q.kind === 'choice') {
        const candidates = q.options
          .map((_, idx) => idx)
          .filter(idx => idx !== q.answerIndex && !this.wrongTriedIndices.includes(idx));
        const countToRemove = Math.min(2, Math.max(0, q.options.length - 2));
        this.eliminatedIndices = shuffle(candidates).slice(0, countToRemove);
      } else if (q.kind === 'visual-choice') {
        const candidates = q.groups.map((_, idx) => idx).filter(idx => idx !== q.answerIndex);
        this.eliminatedIndices = [pick(candidates)];
      } else if (q.kind === 'order') {
        const firstIdx = q.numbers.indexOf(q.correctOrder[0]);
        if (firstIdx !== -1) this.orderPicked = [firstIdx];
      } else if (q.kind === 'series') {
        const neededKeys = new Set(
          q.sequence.filter(x => x.missing).map(x => `${x.answer.color}:${x.answer.shape || 'circle'}`)
        );
        const wrongPals = q.palette
          .map((p, idx) => ({ key: `${p.color}:${p.shape || 'circle'}`, idx }))
          .filter(x => !neededKeys.has(x.key));
        this.eliminatedPaletteColors = wrongPals.slice(0, 2).map(x => x.idx);
      }
      this.renderAll();
      return;
    }

    // Paso 2: Mostrar apoyo visual interactivo (Recta numérica o Bloques Base 10) + explicación guiada
    this.hintStep = 2;
    sfx.click();
    if (!this.openDrawer && q.kind !== 'series') {
      const useB10 = q.colStartHint || q.skillTag === 'valor_posicional' || q.skillTag === 'conteo_decenas' || q.skillTag === 'sumas_con_llevada' || q.skillTag === 'restas_con_llevada' || q.skillTag === 'restas_con_ceros';
      this.openDrawer = useB10 ? 'b10' : 'nl';
    }
    this.renderAll();
  },

  submitChoice(idx) {
    if (this.phase !== 'question') return;
    const q = this.current;
    this.handleAttempt(idx === q.answerIndex, q.options[idx], q.options[q.answerIndex], idx);
  },

  submitVisualChoice(idx) {
    if (this.phase !== 'question') return;
    const q = this.current;
    const it = getItemById(q.itemId);
    const givenCnt = q.groups[idx].count;
    const givenLbl = L(`${givenCnt} ${it.esPlural}`, `${givenCnt} ${it.euStem}`);
    this.handleAttempt(idx === q.answerIndex, givenLbl, q.correctLabel, idx);
  },

  submitBasket() {
    if (this.phase !== 'question') return;
    const q = this.current;
    const it = getItemById(q.itemId);
    const ok = this.basketCount === q.targetCount;
    const given = L(`${this.basketCount} ${it.esPlural}`, `${this.basketCount} ${it.euStem}`);
    const corr = L(`${q.targetCount} ${it.esPlural}`, `${q.targetCount} ${it.euStem}`);
    this.handleAttempt(ok, given, corr, -1);
  },

  submitOrder() {
    if (this.phase !== 'question') return;
    const q = this.current;
    const userSeq = this.orderPicked.map(i => q.numbers[i]);
    const ok = userSeq.every((v, i) => v === q.correctOrder[i]);
    this.handleAttempt(ok, LL(userSeq.join(', ')), LL(q.correctOrder.join(', ')), -1);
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
    this.handleAttempt(ok, L(givenEs, givenEu), q.correctLabel, -1);
  },

  /* ================= GESTIÓN DE INTENTOS (ENTRENAMIENTO NEE) ================= */
  handleAttempt(isOk, givenLabel, correctLabel, pickedIdx) {
    this.attemptCount++;

    if (isOk) {
      this.finalizeQuestion(true, givenLabel, correctLabel, pickedIdx);
      return;
    }

    // Si falla en el 1.er intento (o está en Modo Calma), ofrecer oportunidad de entrenamiento sin revelar aún la solución
    const remainingOptions = this.current.kind === 'choice'
      ? this.current.options.length - (this.wrongTriedIndices.length + this.eliminatedIndices.length + 1)
      : 2;

    if ((this.attemptCount === 1 || AccessConfig.calmMode) && remainingOptions >= 1) {
      if (pickedIdx >= 0 && !this.wrongTriedIndices.includes(pickedIdx)) {
        this.wrongTriedIndices.push(pickedIdx);
      }
      if (!AccessConfig.calmMode) this.streak = 0;
      sfx.softRetry();
      this.lastFeedback = { kind: 'retry' };
      this.renderAll();
      return;
    }

    this.finalizeQuestion(false, givenLabel, correctLabel, pickedIdx);
  },

  onTimeout() {
    if (this.phase !== 'question') return;
    const q = this.current;
    let corr = LL('');
    if (q.kind === 'choice') corr = q.options[q.answerIndex];
    else if (q.kind === 'visual-choice' || q.kind === 'series') corr = q.correctLabel;
    else if (q.kind === 'basket') corr = LL(q.targetCount);
    else if (q.kind === 'order') corr = LL(q.correctOrder.join(', '));
    this.attemptCount++;
    this.finalizeQuestion(false, PR_UI.timeoutLabel, corr, -1);
  },

  finalizeQuestion(isOk, givenLabel, correctLabel, pickedIdx) {
    this.stopTimers();
    this.phase = 'feedback';
    this.results[this.qIndex] = isOk ? 'ok' : 'bad';
    const dur = Date.now() - this.qStartTime;

    Telemetry.recordAttempt({
      skillTag: this.current.skillTag,
      okFirstTry: isOk && this.attemptCount === 1,
      okEventually: isOk,
      hintsUsed: this.hintStep,
      durationMs: dur
    });

    if (isOk) {
      this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      if (this.streak >= 5) Rewards.unlockBadge('streak_5');
      const pts = (this.attemptCount === 1 ? 10 : 6) + (this.streak >= 3 ? 5 : 0);
      this.score += pts;
      sfx.ok();
      if (this.streak >= 3) spawnConfetti(18);
      this.lastFeedback = {
        kind: 'good',
        msgObj: pick(PR_UI.goodMsgs),
        explain: this.current.explain,
        pickedIdx
      };
      this.renderAll();
      this.autoTimer = setTimeout(() => this.advance(), 1600);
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
        kind: 'bad',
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
    if (!f) return;

    if (f.kind === 'retry') {
      fb.className = 'feedback-box retry';
      fb.innerHTML = tr(PR_UI.retryMsg);
      fb.classList.remove('hidden');
      $('prNextBtn').classList.add('hidden');
      return;
    }

    fb.className = 'feedback-box ' + (f.kind === 'good' ? 'good' : 'bad');
    if (f.kind === 'good') {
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
    const ratio = hits / Math.max(1, this.TOTAL_Q);
    const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : ratio >= 0.35 ? 1 : 0;

    if (this.modId === 'custom') {
      if (stars > 0) Rewards.addCoins(stars);
      Rewards.unlockBadge('first_step');
    } else if (stars > 0) {
      Progress.setStars(this.modId, this.level, stars);
    }
    AppNav.refreshTopStars();

    if (stars >= 2) {
      sfx.win();
      spawnConfetti(30);
    } else {
      sfx.ok();
    }

    $('prPlayArea').classList.add('hidden');
    $('prSummaryArea').classList.remove('hidden');
    this.renderSummary();
  },

  renderSummary() {
    const hits = this.results.filter(r => r === 'ok').length;
    const ratio = hits / Math.max(1, this.TOTAL_Q);
    const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : ratio >= 0.35 ? 1 : 0;
    $('prSumStars').textContent = stars > 0 ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars) : '💪';
    $('prSumTitle').textContent = tr(stars === 3 ? PR_UI.sumWin3 : stars === 2 ? PR_UI.sumWin2 : stars === 1 ? PR_UI.sumWin1 : PR_UI.sumTry);

    const modTitle = this.modId === 'custom'
      ? CustomLevels.title
      : tr(window.MODULES_CATALOG.find(m => m.id === this.modId).title);
    $('prSumSub').innerHTML = fill(PR_UI.sumSub, {
      ok: hits,
      tot: this.TOTAL_Q,
      mod: modTitle,
      lvl: tr(PR_UI.lvlNames[this.level] || PR_UI.lvlNames.medio)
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
        d.innerHTML = `<span class="bq">🔸 ${tr(it.q)}</span><br>
          ${tr(PR_UI.revYour)}: <span class="bx">${tr(it.given)}</span> → ${tr(PR_UI.revCorrect)}: <span class="bc">${tr(it.correct)}</span>
          <span class="be">💡 ${tr(it.explain)}</span>`;
        list.appendChild(d);
      });
    }

    $('prBtnReport').textContent = tr(PR_UI.btnReport);
    $('prBtnRepeat').textContent = tr(PR_UI.btnRepeat);
    const nextLvlBtn = $('prBtnNextLvl');
    if (this.modId !== 'custom' && (this.level === 'bajo' || this.level === 'medio')) {
      nextLvlBtn.textContent = tr(PR_UI.btnNextLvl);
      nextLvlBtn.classList.remove('hidden');
    } else {
      nextLvlBtn.classList.add('hidden');
    }
    $('prBtnLevels').classList.toggle('hidden', this.modId === 'custom');
    $('prBtnLevels').textContent = tr(PR_UI.btnLevels);
    $('prBtnHome').textContent = tr(PR_UI.btnHome);
  }
};

onLangChange(() => Practice.renderAll());
