'use strict';
/* ==========================================================================
   MOTOR INTERACTIVO DE PRÁCTICA INCLUSIVA TRILINGÜE (ES · EU · EN)
   Incluye: Lectura por Voz para No Lectores (Enunciado + Opciones iluminadas
   una a una + Altavoz en cada opción/pista/explicación + Auto-Voz),
   Pictogramas ARASAAC, Recta Numérica y Base 10, Pistas en 2 pasos y Calma.
   ========================================================================== */

const PR_UI = {
  colorSpeech: {
    bajo:   L('Color verde', 'Kolore berdea', 'Green'),
    medio:  L('Color azul', 'Kolore urdina', 'Blue'),
    alto:   L('Color morado', 'Kolore morea', 'Purple')
  },
  lvlNames: {
    bajo:   L('🟢', '🟢', '🟢'),
    medio:  L('🔵', '🔵', '🔵'),
    alto:   L('🟣', '🟣', '🟣'),
    custom: L('👩‍🏫 Adaptación', '👩‍🏫 Egokitzapena', '👩‍🏫 Custom Plan'),
    review: L('🐥 Con Pato Ventura', '🐥 Pato Venturarekin', '🐥 With Pato Ventura')
  },
  renderColorBadge(lvl) {
    if (lvl === 'bajo' || lvl === 'medio' || lvl === 'alto') {
      const lbl = tr(this.colorSpeech[lvl]);
      return `<span class="color-swatch-dot ${lvl}" role="img" aria-label="${lbl}" title="${lbl}"></span>`;
    }
    return tr(this.lvlNames[lvl] || this.lvlNames.medio);
  },
  revExactTag: L('🔁 Repaso: Los mismos', '🔁 Berrikuspena: Berdinak', '🔁 Review: Exact same'),
  revSimTag:   L('✨ Repaso: Parecidos', '✨ Berrikuspena: Antzekoak', '✨ Review: Similar ones'),
  ttsQuestion:  L('Escuchar pregunta', 'Entzun galdera', 'Listen to question'),
  ttsOptions:   L('1·2·3 Opciones', '1·2·3 Aukerak', '1·2·3 Choices'),
  ttsOptAria:   L('Escuchar esta opción', 'Entzun aukera hau', 'Listen to this choice'),
  scafNL:       L('📏 Recta numérica', '📏 Zuzen numerikoa', '📏 Number line'),
  scafB10:      L('🧱 Bloques Base 10', '🧱 Oinarri 10 blokeak', '🧱 Base-10 blocks'),
  hintStep0:    L('💡 Pista (1/2)', '💡 Pista (1/2)', '💡 Hint (1/2)'),
  hintStep1:    L('💡 Apoyo visual (2/2)', '💡 Laguntza bisuala (2/2)', '💡 Visual help (2/2)'),
  hintDone:     L('💡 Pistas activas (2/2)', '💡 Pistak erakutsita (2/2)', '💡 Hints shown (2/2)'),
  hint1Elim:    L('💡 <b>Paso 1/2:</b> He descartado opciones incorrectas para ayudarte.',
                  '💡 <b>1/2 urratsa:</b> Aukera oker batzuk baztertu ditut laguntzeko.',
                  '💡 <b>Step 1/2:</b> I removed wrong choices to help you.'),
  hint1Col:     L(' 👈 <b>Empieza por la columna azul de las UNIDADES</b> a la derecha.',
                  ' 👈 <b>Hasi eskuineko UNITATEEN zutabe urdinetik</b>.',
                  ' 👈 <b>Start with the blue ONES column</b> on the right.'),
  hint1Order:   L('💡 <b>Paso 1/2:</b> Ya te he colocado el primer número en la casilla 1º.',
                  '💡 <b>1/2 urratsa:</b> Lehen zenbakia 1. laukian jarri dizut.',
                  '💡 <b>Step 1/2:</b> I placed the first number into slot 1 for you.'),
  hint1Basket:  L('💡 <b>Paso 1/2:</b> Pulsa ➕ y fíjate en el contador amarillo hasta llegar a {n}.',
                  '💡 <b>1/2 urratsa:</b> Sakatu ➕ eta begiratu zenbaki horia {n}ra iritsi arte.',
                  '💡 <b>Step 1/2:</b> Tap ➕ and watch the yellow badge until you reach {n}.'),
  checkBtn:     L('✅ Comprobar', '✅ Egiaztatu', '✅ Check'),
  nextBtn:      L('Siguiente ➡️', 'Hurrengoa ➡️', 'Next ➡️'),
  finishBtn:    L('Ver resultados 🏁', 'Ikusi emaitzak 🏁', 'See results 🏁'),
  recountBtn:   L('🔄 Volver a contar desde 1', '🔄 Berriro zenbatu 1etik', '🔄 Recount from 1'),
  basketEmpty:  L('La bandeja está vacía (0)', 'Erretilua hutsik dago (0)', 'The tray is empty (0)'),
  addBtn:       L('➕ Poner 1', '➕ Jarri 1', '➕ Add 1'),
  remBtn:       L('➖ Quitar 1', '➖ Kendu 1', '➖ Remove 1'),
  retryMsg:     L('🌱 Intento de entrenamiento: ¡esa no es! Prueba otra opción o pulsa 💡 para recibir ayuda.',
                  '🌱 Entrenamendu-saiakera: hori ez da! Saiatu beste batekin edo sakatu 💡 laguntza jasotzeko.',
                  '🌱 Practice try: not that one! Try another choice or tap 💡 for a hint.'),
  goodMsgs: [
    L('🌟 ¡Genial! ¡Respuesta correcta!', '🌟 Bikain! Erantzun zuzena!', '🌟 Awesome! Right answer!'),
    L('🎉 ¡Muy bien hecho!', '🎉 Oso ondo eginda!', '🎉 Great job!'),
    L('🚀 ¡Exacto! ¡Sigue así!', '🚀 Zehatz! Jarraitu horrela!', '🚀 Spot on! Keep going!'),
    L('✨ ¡Bravo! Lo has logrado.', '✨ Primeran! Lortu duzu.', '✨ Bravo! You nailed it!')
  ],
  badMsg:       L('💡 La respuesta correcta era <b style="color:var(--ok)">{a}</b>.',
                  '💡 Erantzun zuzena <b style="color:var(--ok)">{a}</b> zen.',
                  '💡 The correct answer was <b style="color:var(--ok)">{a}</b>.'),
  timeoutLabel: L('⏰ Tiempo agotado', '⏰ Denbora amaituta', '⏰ Time is up'),
  sumWin3:      L('¡DOMINIO TOTAL! 🏆', 'ERABATEKO MENPERATZEA! 🏆', 'TOTAL MASTERY! 🏆'),
  sumWin2:      L('¡MUY BUEN TRABAJO! 🌟', 'OSO LAN ONA! 🌟', 'GREAT WORK! 🌟'),
  sumWin1:      L('¡BUEN AVANCE! 👍', 'AURRERAPEN ONA! 👍', 'GOOD PROGRESS! 👍'),
  sumTry:       L('¡BUEN ENTRENAMIENTO! 💪', 'ENTRENAMENDU ONA! 💪', 'GREAT PRACTICE! 💪'),
  sumSub:       L('Has resuelto <b style="color:var(--amber)">{ok} de {tot}</b> actividades en <b>{mod}</b> {lvl}',
                  '<b style="color:var(--amber)">{tot}tik {ok}</b> jarduera ebatzi dituzu <b>{mod}</b> atalean {lvl}',
                  'You solved <b style="color:var(--amber)">{ok} out of {tot}</b> activities in <b>{mod}</b> {lvl}'),
  lblHits:      L('✅ Resueltas', '✅ Ebatziak', '✅ Solved'),
  lblStreak:    L('🔥 Mejor racha', '🔥 Bolada onena', '🔥 Best streak'),
  lblScore:     L('⭐ Puntos', '⭐ Puntuak', '⭐ Score'),
  revTitle:     L('📓 CUADERNO DE REPASO', '📓 BERRIKUSPEN KOADERNOA', '📓 REVIEW NOTEBOOK'),
  revEmpty:     L('🎉 ¡Todas las actividades superadas! Excelente trabajo.',
                  '🎉 Jarduera guztiak gaindituta! Lan bikaina.',
                  '🎉 Every activity solved! Fantastic job!'),
  revYour:      L('Tu respuesta', 'Zure erantzuna', 'Your answer'),
  revCorrect:   L('Correcta', 'Zuzena', 'Correct'),
  btnReport:    L('📊 Informe de sesión', '📊 Saioaren txostena', '📊 Session report'),
  btnRepeat:    L('🔁 Repetir', '🔁 Errepikatu', '🔁 Play again'),
  btnNextLvl:   L('🎨 Siguiente color ➡️', '🎨 Hurrengo kolorea ➡️', '🎨 Next color ➡️'),
  btnLevels:    L('🎨 Cambiar color', '🎨 Aldatu kolorea', '🎨 Change color'),
  btnHome:      L('🏠 Menú principal', '🏠 Menu nagusia', '🏠 Main menu')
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
  hintStep: 0,
  eliminatedIndices: [],
  eliminatedPaletteColors: [],
  wrongTriedIndices: [],
  attemptCount: 0,
  qStartTime: 0,
  openDrawer: null,
  lastFeedback: null,
  autoTimer: null,
  autoSpeakTimer: null,
  tickTimer: null,
  timeLeft: 0,
  timeMax: 35,

  tapCount: 0,
  basketCount: 0,
  orderPicked: [],
  seriesSlots: [],
  activeSlotPos: 0,
  optionBtnEls: [],

  stopTimers() {
    clearTimeout(this.autoTimer);
    clearTimeout(this.autoSpeakTimer);
    clearInterval(this.tickTimer);
    TTS.stop();
  },

  start(modId, level, timed = false) {
    this.stopTimers();
    this.modId = modId;
    this.level = level;
    this.timedMode = timed && !AccessConfig.calmMode;
    this.reviewSourceEntries = null;
    this.sessionRecordedMistakeIds = [];

    if (modId === 'custom') {
      this.customQueue = CustomLevels.parseQuestions();
      if (!this.customQueue.length) {
        this.customQueue = [buildChoiceQuestion('5 + 3 = ?', 8, [6, 7, 9], { skillTag: 'adaptacion_docente' })];
      }
      this.TOTAL_Q = this.customQueue.length;
    } else if (modId === 'monthly') {
      this.monthlyPack = window.MonthlyRuntime.getActivePack();
      this.customQueue = (this.monthlyPack.levels[level] || this.monthlyPack.levels.bajo).map((q, idx) => {
        const copy = Object.assign({}, q);
        copy._monthlyPeriod = this.monthlyPack.meta.period;
        copy._monthlyIdx = idx;
        return copy;
      });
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

  startMistakeReview(mode = 'exact', entries = null, minSimilarCount = 0) {
    this.stopTimers();
    const queue = MistakeBank.buildReviewQueue(mode, entries, minSimilarCount);
    if (!queue.length) {
      AppNav.openMistakesView();
      return;
    }
    this.modId = mode === 'similar' ? 'mistakes_similar' : 'mistakes_exact';
    this.level = 'review';
    this.timedMode = false;
    this.reviewSourceEntries = entries ? entries.slice() : null;
    this.sessionRecordedMistakeIds = [];
    this.customQueue = queue;
    this.TOTAL_Q = queue.length;

    this.qIndex = 0;
    this.results = Array(this.TOTAL_Q).fill(null);
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.mistakes = [];
    this.genQueue = [];
    this.phase = 'question';

    AppNav.showView('practiceView');
    MistakeBank.syncURL({ view: 'practiceView', jugar: mode === 'similar' ? 'parecidos' : 'mismos' });
    $('prSummaryArea').classList.add('hidden');
    $('prPlayArea').classList.remove('hidden');

    if (typeof PatoVentura !== 'undefined') PatoVentura.quack();
    else sfx.open();
    this.nextQuestion();
  },

  pickGenerator() {
    if (this.modId === 'custom' || this.modId === 'monthly' || this.modId === 'mistakes_exact' || this.modId === 'mistakes_similar') {
      return this.customQueue[this.qIndex];
    }
    const pool = window.CURRICULUM_GEN[this.modId][this.level];
    if (!this.genQueue.length) {
      this.genQueue = shuffle(pool.map((_, i) => i));
    }
    const idx = this.genQueue.pop();
    const q = pool[idx]();
    q._genIdx = idx;
    return q;
  },

  setPatoState(state, ctx = {}) {
    if (typeof PatoVentura === 'undefined') return;
    this.patoSpeech = PatoVentura.getPracticeSpeech(state, ctx);
  },

  renderPatoCompanion() {
    const bar = $('prPatoBar');
    if (!bar || typeof PatoVentura === 'undefined') return;
    const sp = this.patoSpeech || PatoVentura.getPracticeSpeech('question');
    const txt = tr(sp.text);
    bar.innerHTML = `
      <button type="button" class="pato-avatar-btn" id="prPatoAvatarBtn" title="Pato Ventura">
        ${PatoVentura.renderSVG(sp.mood)}
      </button>
      <div class="pato-bubble">
        <div class="pato-bubble-name">🐥 Pato Ventura</div>
        <div class="pato-bubble-msg">${txt}</div>
      </div>
      <button type="button" class="card-speak-btn" id="prPatoSpeakBtn" title="🔊">🔊</button>
    `;
    const speakNow = () => {
      PatoVentura.quack();
      Rewards.unlockBadge('ventura_friend');
      TTS.speak(txt, $('prPatoSpeakBtn'), bar);
    };
    $('prPatoAvatarBtn').addEventListener('click', speakNow);
    $('prPatoSpeakBtn').addEventListener('click', speakNow);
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
    this._recordedCurrentMistake = false;
    this.qStartTime = Date.now();
    this.openDrawer = null;
    this.lastFeedback = null;
    this.tapCount = 0;
    this.basketCount = 0;
    this.orderPicked = [];
    this.seriesSlots = [];
    this.activeSlotPos = 0;

    if (this.qIndex === 0 && this.modId === 'mistakes_exact') {
      this.setPatoState('start_exact');
    } else if (this.qIndex === 0 && this.modId === 'mistakes_similar') {
      this.setPatoState('start_similar');
    } else {
      this.setPatoState('question');
    }

    const effLvl = this.current._originLevel || ((this.level === 'custom' || this.level === 'review') ? 'medio' : this.level);
    Manipulatives.resetForQuestion(effLvl, this.current.manipPreset || null);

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

    // Si el modo Auto-Voz está activado (para no lectores), leer automáticamente el enunciado al mostrarlo
    if (AccessConfig.autoRead) {
      this.autoSpeakTimer = setTimeout(() => {
        if (this.phase === 'question' && this.current) {
          this.speakQuestionOnly();
        }
      }, 220);
    }
  },

  drawTimer() {
    $('prTimerBar').style.width = (this.timeLeft / this.timeMax * 100) + '%';
  },

  /* ================= LECTURA POR VOZ PARA PERSONAS QUE NO SABEN LEER ================= */
  speakQuestionOnly() {
    if (!this.current) return;
    let txt = tr(this.current.text);
    if (this.current.helperNote) {
      txt += '. ' + tr(this.current.helperNote);
    }
    TTS.speak(txt, $('prTtsBtn'), $('prQuestion'));
  },

  speakQuestionAndOptions() {
    if (!this.current) return;
    const steps = [{ text: tr(this.current.text), focusEl: $('prQuestion') }];
    if (this.current.helperNote) {
      steps.push({ text: tr(this.current.helperNote), focusEl: $('prHelperNote') });
    }
    this.optionBtnEls.forEach(item => {
      if (item && !item.disabled && item.speechText) {
        steps.push({ text: item.speechText, focusEl: item.el });
      }
    });
    TTS.speakSequence(steps, $('prReadOptsBtn'));
  },

  toggleManipDrawer(which) {
    sfx.click();
    if (this.openDrawer === which) {
      this.openDrawer = null;
    } else {
      this.openDrawer = which;
      Telemetry.recordManipUse();
      this.setPatoState('hint');
      this.renderPatoCompanion();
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
    } else if (this.modId === 'mistakes_exact') {
      $('prModTag').textContent = tr(PR_UI.revExactTag);
    } else if (this.modId === 'mistakes_similar') {
      $('prModTag').textContent = tr(PR_UI.revSimTag);
    } else if (this.modId === 'monthly' && this.monthlyPack) {
      $('prModTag').textContent = tr(this.monthlyPack.meta.title);
    } else {
      const modDef = window.MODULES_CATALOG.find(m => m.id === this.modId);
      $('prModTag').textContent = `${modDef.icon} ${tr(modDef.title)}`;
    }
    const lvlEl = $('prLvlTag');
    lvlEl.className = `pr-lvl-tag ${(this.level === 'custom' || this.level === 'review') ? 'medio' : this.level}`;
    lvlEl.innerHTML = PR_UI.renderColorBadge(this.level);
    this.renderPatoCompanion();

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

    // Enunciado con apoyo pictográfico ARASAAC si aplica
    const rawQ = tr(this.current.text);
    const hasWords = /[a-zA-ZáéíóúñÁÉÍÓÚÑ]{4,}/.test(rawQ);
    if (this.current.usePictos || this.modId === 'problemas') {
      $('prQuestion').innerHTML = formatWithPictograms(rawQ);
    } else {
      $('prQuestion').textContent = rawQ;
    }

    // Botones grandes de lectura por voz para no lectores (destacados en Problemas o preguntas con texto)
    const ttsBtn = $('prTtsBtn');
    ttsBtn.innerHTML = `<span class="spk-ico">🔊</span><span>${tr(PR_UI.ttsQuestion)}</span>`;
    ttsBtn.classList.toggle('prominent', this.modId === 'problemas' || !!this.current.usePictos || hasWords);

    const readOptsBtn = $('prReadOptsBtn');
    readOptsBtn.innerHTML = `<span class="spk-ico">🔊</span><span>${tr(PR_UI.ttsOptions)}</span>`;
    readOptsBtn.classList.toggle('hidden', this.current.kind === 'basket' || this.current.kind === 'visual-choice');

    const note = $('prHelperNote');
    if (this.current.helperNote) {
      note.textContent = tr(this.current.helperNote);
      note.classList.remove('hidden');
    } else {
      note.classList.add('hidden');
    }

    this.renderManipDrawer();
    this.renderVisualAndControls();

    if (this.hintStep >= 1 && this.current.colStartHint) {
      const vbox = $('prVisual').querySelector('.op-vertical-box');
      if (vbox) vbox.classList.add('highlight-units');
    }

    // Botón y caja de Pistas Progresivas en 2 pasos (con altavoz propio 🔊)
    const hBtn = $('prHintBtn');
    if (this.hintStep === 0) hBtn.textContent = tr(PR_UI.hintStep0);
    else if (this.hintStep === 1) hBtn.textContent = tr(PR_UI.hintStep1);
    else hBtn.textContent = tr(PR_UI.hintDone);
    hBtn.disabled = this.hintStep >= 2 || this.phase !== 'question';

    const hBox = $('prHintBox');
    if (this.hintStep === 0) {
      hBox.classList.add('hidden');
      hBox.innerHTML = '';
    } else {
      let msgHtml = '';
      if (this.hintStep === 1) {
        msgHtml = tr(PR_UI.hint1Elim);
        if (this.current.colStartHint) msgHtml += tr(PR_UI.hint1Col);
        else if (this.current.kind === 'order') msgHtml = tr(PR_UI.hint1Order);
        else if (this.current.kind === 'basket') msgHtml = fill(PR_UI.hint1Basket, { n: this.current.targetCount });
      } else {
        msgHtml = `💡 <b>2/2:</b> ${tr(this.current.hint)}`;
      }
      hBox.innerHTML = '';
      const spk = document.createElement('button');
      spk.type = 'button';
      spk.className = 'box-tts-btn';
      spk.textContent = '🔊';
      spk.title = tr(PR_UI.ttsQuestion);
      spk.addEventListener('click', () => TTS.speak(msgHtml, spk, hBox));
      const span = document.createElement('span');
      span.innerHTML = msgHtml;
      hBox.append(spk, span);
      hBox.classList.remove('hidden');
    }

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
    this.optionBtnEls = [];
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
        const isElim = this.eliminatedIndices.includes(idx);
        const isWrongTried = this.wrongTriedIndices.includes(idx);
        const labelTxt = tr(lab);

        const wrap = document.createElement('div');
        wrap.className = 'opt-with-audio' + (isElim ? ' ghost' : '');

        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'opt' +
          (q.type === 'estimate' ? ' range' : '') +
          (isElim ? ' ghost' : '') +
          (isWrongTried ? ' wrong' : '');
        b.textContent = labelTxt;
        b.disabled = locked || isElim || isWrongTried;
        if (locked && idx === q.answerIndex) b.classList.add('correct');
        b.addEventListener('click', () => this.submitChoice(idx));

        const spk = document.createElement('button');
        spk.type = 'button';
        spk.className = 'opt-speak-btn';
        spk.textContent = '🔊';
        spk.title = tr(PR_UI.ttsOptAria);
        spk.setAttribute('aria-label', `${tr(PR_UI.ttsOptAria)}: ${labelTxt}`);
        spk.disabled = isElim;
        spk.addEventListener('click', e => {
          e.stopPropagation();
          TTS.speak(labelTxt, spk, b);
        });

        wrap.append(b, spk);
        opts.appendChild(wrap);
        this.optionBtnEls.push({ el: b, speechText: labelTxt, disabled: isElim || isWrongTried });
      });
      return;
    }

    if (q.kind === 'visual-choice') {
      const grid = document.createElement('div');
      grid.className = 'visual-choice-grid';
      q.groups.forEach((grp, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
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
      reset.type = 'button';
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
    remBtn.type = 'button';
    remBtn.className = 'b-ctrl rem';
    remBtn.textContent = tr(PR_UI.remBtn);
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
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
      this.optionBtnEls = [];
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
        b.type = 'button';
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
        this.optionBtnEls.push({ el: b, speechText: String(num), disabled: used });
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
        const elim = this.eliminatedPaletteColors.includes(pIdx);
        const tokLbl = tr(getTokenLabel(tok));

        const wrap = document.createElement('div');
        wrap.className = 'opt-with-audio' + (elim ? ' ghost' : '');

        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pal-btn' + (elim ? ' ghost' : '');
        b.disabled = elim;
        b.innerHTML = `${renderColorShapeSVG(tok.color, tok.shape || 'circle')}<span>${tokLbl}</span>`;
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

        const spk = document.createElement('button');
        spk.type = 'button';
        spk.className = 'opt-speak-btn';
        spk.textContent = '🔊';
        spk.title = tokLbl;
        spk.disabled = elim;
        spk.addEventListener('click', e => {
          e.stopPropagation();
          TTS.speak(tokLbl, spk, b);
        });

        wrap.append(b, spk);
        pal.appendChild(wrap);
        this.optionBtnEls.push({ el: b, speechText: tokLbl, disabled: elim });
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
      this.setPatoState('hint');
      sfx.fifty();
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

    this.hintStep = 2;
    this.setPatoState('hint');
    sfx.click();
    if (!this.openDrawer && q.kind !== 'series') {
      const useB10 = q.colStartHint || q.skillTag === 'valor_posicional' || q.skillTag === 'conteo_decenas' || q.skillTag === 'sumas_con_llevada' || q.skillTag === 'restas_con_llevada' || q.skillTag === 'restas_con_ceros';
      this.openDrawer = useB10 ? 'b10' : 'nl';
    }
    this.renderAll();
  },

  submitChoice(idx) {
    if (this.phase !== 'question') return;
    TTS.stop();
    const q = this.current;
    this.handleAttempt(idx === q.answerIndex, q.options[idx], q.options[q.answerIndex], idx);
  },

  submitVisualChoice(idx) {
    if (this.phase !== 'question') return;
    TTS.stop();
    const q = this.current;
    const it = getItemById(q.itemId);
    const givenCnt = q.groups[idx].count;
    const givenLbl = L(`${givenCnt} ${it.esPlural}`, `${givenCnt} ${it.euStem}`, `${givenCnt} ${it.enPlural}`);
    this.handleAttempt(idx === q.answerIndex, givenLbl, q.correctLabel, idx);
  },

  submitBasket() {
    if (this.phase !== 'question') return;
    TTS.stop();
    const q = this.current;
    const it = getItemById(q.itemId);
    const ok = this.basketCount === q.targetCount;
    const given = L(`${this.basketCount} ${it.esPlural}`, `${this.basketCount} ${it.euStem}`, `${this.basketCount} ${it.enPlural}`);
    const corr = L(`${q.targetCount} ${it.esPlural}`, `${q.targetCount} ${it.euStem}`, `${q.targetCount} ${it.enPlural}`);
    this.handleAttempt(ok, given, corr, -1);
  },

  submitOrder() {
    if (this.phase !== 'question') return;
    TTS.stop();
    const q = this.current;
    const userSeq = this.orderPicked.map(i => q.numbers[i]);
    const ok = userSeq.every((v, i) => v === q.correctOrder[i]);
    this.handleAttempt(ok, LL(userSeq.join(', ')), LL(q.correctOrder.join(', ')), -1);
  },

  submitSeries() {
    if (this.phase !== 'question') return;
    TTS.stop();
    const q = this.current;
    const ok = this.seriesSlots.every(s => {
      const ans = q.sequence[s.seqIdx].answer;
      return s.val && s.val.color === ans.color && (s.val.shape || 'circle') === (ans.shape || 'circle');
    });
    const givenEs = this.seriesSlots.map(s => getTokenLabel(s.val).es).join(' + ');
    const givenEu = this.seriesSlots.map(s => getTokenLabel(s.val).eu).join(' + ');
    const givenEn = this.seriesSlots.map(s => getTokenLabel(s.val).en).join(' + ');
    this.handleAttempt(ok, L(givenEs, givenEu, givenEn), q.correctLabel, -1);
  },

  recordCurrentMistakeOnce(givenLabel, correctLabel) {
    if (typeof MistakeBank === 'undefined' || !this.current) return;
    if (this._recordedCurrentMistake) {
      // Actualizar solo la última respuesta dada sin duplicar contador
      const existing = MistakeBank.items.find(x => x.id === this._recordedMistakeId);
      if (existing && givenLabel) {
        existing.given = LL(givenLabel);
        MistakeBank.save();
      }
      return;
    }
    const entry = MistakeBank.recordMistake({
      modId: this.modId,
      level: this.level,
      question: this.current,
      givenLabel,
      correctLabel,
      monthlyPeriod: this.current._monthlyPeriod || null,
      monthlyIdx: typeof this.current._monthlyIdx === 'number' ? this.current._monthlyIdx : null
    });
    if (entry) {
      this._recordedCurrentMistake = true;
      this._recordedMistakeId = entry.id;
      if (!this.sessionRecordedMistakeIds.includes(entry.id)) {
        this.sessionRecordedMistakeIds.push(entry.id);
      }
      if (typeof AppNav !== 'undefined' && typeof AppNav.refreshTopStars === 'function') {
        AppNav.refreshTopStars();
      }
    }
  },

  handleAttempt(isOk, givenLabel, correctLabel, pickedIdx) {
    this.attemptCount++;

    if (isOk) {
      this.finalizeQuestion(true, givenLabel, correctLabel, pickedIdx);
      return;
    }

    // Registrar inmediatamente el fallo en el Apartado de Errores y en la URL
    this.recordCurrentMistakeOnce(givenLabel, correctLabel);

    const remainingOptions = this.current.kind === 'choice'
      ? this.current.options.length - (this.wrongTriedIndices.length + this.eliminatedIndices.length + 1)
      : 2;

    if ((this.attemptCount === 1 || AccessConfig.calmMode) && remainingOptions >= 1) {
      if (pickedIdx >= 0 && !this.wrongTriedIndices.includes(pickedIdx)) {
        this.wrongTriedIndices.push(pickedIdx);
      }
      if (!AccessConfig.calmMode) this.streak = 0;
      sfx.softRetry();
      this.setPatoState('retry');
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

      const isReviewMode = (this.modId === 'mistakes_exact' || this.modId === 'mistakes_similar');
      if (isReviewMode && this.attemptCount === 1 && this.current._mistakeId && typeof MistakeBank !== 'undefined') {
        MistakeBank.markMastered(this.current._mistakeId);
        this.setPatoState('mastered');
        if (typeof AppNav !== 'undefined' && typeof AppNav.refreshTopStars === 'function') {
          AppNav.refreshTopStars();
        }
      } else {
        this.setPatoState('good', { streak: this.streak });
      }

      if (this.streak >= 3) spawnConfetti(18);
      this.lastFeedback = {
        kind: 'good',
        msgObj: pick(PR_UI.goodMsgs),
        explain: this.current.explain,
        pickedIdx
      };
      this.renderAll();
      this.autoTimer = setTimeout(() => this.advance(), 1750);
    } else {
      this.streak = 0;
      sfx.bad();
      this.recordCurrentMistakeOnce(givenLabel, correctLabel);
      this.setPatoState('bad');
      this.mistakes.push({
        q: {
          es: this.current.text.es.replace(/\n/g, ' · '),
          eu: this.current.text.eu.replace(/\n/g, ' · '),
          en: (this.current.text.en || this.current.text.es).replace(/\n/g, ' · ')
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

    let msgHtml = '';
    if (f.kind === 'retry') {
      fb.className = 'feedback-box retry';
      msgHtml = tr(PR_UI.retryMsg);
      $('prNextBtn').classList.add('hidden');
    } else {
      fb.className = 'feedback-box ' + (f.kind === 'good' ? 'good' : 'bad');
      if (f.kind === 'good') {
        msgHtml = `${tr(f.msgObj)}${f.explain && tr(f.explain) ? `<small>💡 ${tr(f.explain)}</small>` : ''}`;
      } else {
        msgHtml = `${fill(PR_UI.badMsg, { a: tr(f.correct) })}<small>💡 ${tr(f.explain)}</small>`;
      }
      const nxt = $('prNextBtn');
      nxt.textContent = tr(this.qIndex + 1 >= this.TOTAL_Q ? PR_UI.finishBtn : PR_UI.nextBtn);
      nxt.classList.remove('hidden');
    }

    fb.innerHTML = '';
    const spk = document.createElement('button');
    spk.type = 'button';
    spk.className = 'box-tts-btn';
    spk.textContent = '🔊';
    spk.addEventListener('click', () => TTS.speak(msgHtml, spk, fb));
    const span = document.createElement('span');
    span.innerHTML = msgHtml;
    fb.append(spk, span);
    fb.classList.remove('hidden');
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

    if (this.modId === 'custom' || this.modId === 'mistakes_exact' || this.modId === 'mistakes_similar') {
      if (stars > 0) Rewards.addCoins(stars);
      Rewards.unlockBadge('first_step');
    } else if (this.modId === 'monthly' && this.monthlyPack) {
      if (stars > 0) {
        Progress.setStars(`monthly_${this.monthlyPack.meta.period}`, this.level, stars);
      }
      if (stars >= 2) {
        Rewards.unlockCustomBadge(this.monthlyPack.meta.badge);
      }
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
      : this.modId === 'mistakes_exact'
        ? tr(PR_UI.revExactTag)
        : this.modId === 'mistakes_similar'
          ? tr(PR_UI.revSimTag)
          : (this.modId === 'monthly' && this.monthlyPack)
            ? tr(this.monthlyPack.meta.title)
            : tr(window.MODULES_CATALOG.find(m => m.id === this.modId).title);
    $('prSumSub').innerHTML = fill(PR_UI.sumSub, {
      ok: hits,
      tot: this.TOTAL_Q,
      mod: modTitle,
      lvl: PR_UI.renderColorBadge(this.level)
    });

    $('prSumHits').textContent = `${hits}/${this.TOTAL_Q}`;
    $('prSumHitsLbl').textContent = tr(PR_UI.lblHits);
    $('prSumStreak').textContent = this.bestStreak;
    $('prSumStreakLbl').textContent = tr(PR_UI.lblStreak);
    $('prSumScore').textContent = this.score;
    $('prSumScoreLbl').textContent = tr(PR_UI.lblScore);

    // Pato Ventura acompaña en el resumen de ronda y ofrece repasar los mismos o unos parecidos
    const sumPato = $('prSumPatoBox');
    if (sumPato && typeof PatoVentura !== 'undefined') {
      const hasSessionErrs = this.sessionRecordedMistakeIds && this.sessionRecordedMistakeIds.length > 0;
      const sumMsg = hasSessionErrs
        ? L(
            `¡Cuac! Gran esfuerzo 🐥. He guardado ${this.sessionRecordedMistakeIds.length} ${this.sessionRecordedMistakeIds.length === 1 ? 'reto' : 'retos'} en tu Apartado de Errores y en la URL. ¿Quieres repasar ahora los mismos o probar unos parecidos?`,
            `Kuak! Ahalegin bikaina 🐥. ${this.sessionRecordedMistakeIds.length} erronka gorde ditut Akatsen Atalean eta URLan. Nahi duzu orain berdinak edo antzekoak berrikusi?`,
            `Quack! Great effort 🐥. I saved ${this.sessionRecordedMistakeIds.length} ${this.sessionRecordedMistakeIds.length === 1 ? 'challenge' : 'challenges'} in your Mistake Section and URL. Want to review the exact same ones or try similar ones right now?`
          )
        : L(
            '¡Cuaaac! ¡Partida completada sin nuevos errores! Estoy súper orgulloso de acompañarte en tu camino.',
            'Kuaaak! Partida amaituta akats berririk gabe! Oso harro nago zure bidean laguntzeaz.',
            'Quaaack! Round completed with zero new mistakes! I’m super proud to walk beside you!'
          );
      sumPato.innerHTML = `
        <div class="pato-avatar-btn" id="prSumPatoAv">${PatoVentura.renderSVG(hasSessionErrs ? 'notebook' : 'celebrate')}</div>
        <div class="pato-bubble">
          <div class="pato-bubble-name">🐥 Pato Ventura</div>
          <div class="pato-bubble-msg">${tr(sumMsg)}</div>
        </div>
        <button type="button" class="card-speak-btn" id="prSumPatoSpk" title="🔊">🔊</button>
      `;
      const spkSum = () => {
        PatoVentura.quack();
        TTS.speak(tr(sumMsg), $('prSumPatoSpk'), sumPato);
      };
      $('prSumPatoAv').addEventListener('click', spkSum);
      $('prSumPatoSpk').addEventListener('click', spkSum);
    }

    const errBox = $('prSumErrActions');
    if (errBox && typeof MistakeBank !== 'undefined') {
      const sessionEntries = (this.sessionRecordedMistakeIds || [])
        .map(id => MistakeBank.items.find(x => x.id === id))
        .filter(Boolean);
      const targetEntries = sessionEntries.length ? sessionEntries : MistakeBank.getFiltered({ status: 'pending' });
      if (targetEntries.length > 0) {
        errBox.classList.remove('hidden');
        $('prBtnRevSame').textContent = tr(L('🔁 Repasar los mismos', '🔁 Berrikusi berdinak', '🔁 Review exact same'));
        $('prBtnRevSimilar').textContent = tr(L('✨ Practicar parecidos', '✨ Praktikatu antzekoak', '✨ Practice similar ones'));
        $('prBtnOpenMistakes').textContent = tr(L('📓 Apartado de Errores (URL)', '📓 Akatsen Atala (URL)', '📓 Mistake Section (URL)'));
        $('prBtnRevSame').onclick = () => this.startMistakeReview('exact', targetEntries);
        $('prBtnRevSimilar').onclick = () => this.startMistakeReview('similar', targetEntries, Math.max(4, targetEntries.length));
        $('prBtnOpenMistakes').onclick = () => AppNav.openMistakesView();
      } else {
        errBox.classList.add('hidden');
      }
    }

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

    const isRev = (this.modId === 'mistakes_exact' || this.modId === 'mistakes_similar');
    $('prBtnReport').textContent = tr(PR_UI.btnReport);
    $('prBtnRepeat').textContent = tr(PR_UI.btnRepeat);
    const nextLvlBtn = $('prBtnNextLvl');
    if (!isRev && this.modId !== 'custom' && (this.level === 'bajo' || this.level === 'medio')) {
      nextLvlBtn.textContent = tr(PR_UI.btnNextLvl);
      nextLvlBtn.classList.remove('hidden');
    } else {
      nextLvlBtn.classList.add('hidden');
    }
    $('prBtnLevels').classList.toggle('hidden', this.modId === 'custom' || isRev);
    $('prBtnLevels').textContent = tr(PR_UI.btnLevels);
    $('prBtnHome').textContent = tr(PR_UI.btnHome);
  }
};

onLangChange(() => Practice.renderAll());
