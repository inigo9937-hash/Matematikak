#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
const jsFiles = [
  'js/core.js',
  'js/manipulatives.js',
  'js/generators-counting-series.js',
  'js/generators-operations-problems.js',
  'js/practice-engine.js',
  'js/control-room.js',
  'js/app.js'
];
const jsCombined = jsFiles
  .map(f => `/* === ${f} === */\n` + fs.readFileSync(path.join(ROOT, f), 'utf8'))
  .join('\n\n');

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Matematikak · Aula Inclusiva y Estación Espacial</title>
<style>
${css}
</style>
</head>
<body>

<div class="stars" aria-hidden="true"></div>

<!-- ================= BARRA SUPERIOR GLOBAL + ACCESIBILIDAD + TIENDA + DOCENTE ================= -->
<header id="appTopBar">
  <div class="topbar-left">
    <span class="brand-logo">🧮 MATEMATIKAK</span>
    <button id="btnGoHome" class="nav-pill-btn hidden" type="button">🏠 Menú</button>
    <div id="btnOpenShop" class="stars-Wallet" role="button" tabindex="0" title="Tienda de Recompensas Simbólicas">
      <span id="topAvatarIcon" style="font-size:1.25rem;">👩‍🚀</span>
      <span>⭐ <span id="topCoinsCount">0</span></span>
      <span id="topShopLbl" style="font-size:0.78rem;opacity:0.9;">Tienda</span>
      <span style="opacity:0.45;">|</span>
      <span style="font-size:0.76rem;color:var(--muted);">🏆 <span id="topStarsCount">0/81</span></span>
    </div>
  </div>
  <div class="topbar-right">
    <button id="btnCalmMode" class="access-pill" type="button" aria-pressed="false" title="Modo Sin presión / Calma">🌿 Calma</button>
    <button id="btnEasyRead" class="access-pill" type="button" aria-pressed="false" title="Tipografía de lectura fácil y fondo crema">📖 Lectura fácil</button>
    <button id="btnTeacherMode" class="access-pill" type="button" title="Espacio Docente: Informe y Niveles Personalizados">👩‍🏫 Aula</button>
    <div id="langBar" role="group" aria-label="Idioma / Hizkuntza">
      <button class="lang-btn active" data-lang="es" type="button">ES</button>
      <button class="lang-btn" data-lang="eu" type="button">EU</button>
    </div>
  </div>
</header>

<!-- ================= CONTENEDOR PRINCIPAL (#app) ================= -->
<div id="app">

<!-- ================= VISTA 1: HUB PRINCIPAL ================= -->
<main id="hubView" class="app-view">
  <section class="hub-hero">
    <h1 id="hubHeroTitle">✨ MATEMATIKAK · AULA INCLUSIVA ✨</h1>
    <p id="hubHeroSub"></p>
  </section>

  <!-- Banner de Adaptación Curricular Personalizada (visible cuando el docente la activa) -->
  <div id="hubCustomBanner" class="custom-level-banner hidden">
    <div class="cl-info">
      <span id="hubCustomTag" class="cl-tag">👩‍🏫 ADAPTACIÓN PERSONALIZADA ACTIVA</span>
      <div id="hubCustomTitle" class="cl-title">Nivel personalizado</div>
    </div>
    <button id="hubCustomPlayBtn" class="action-btn primary" type="button">▶️ Jugar nivel personalizado</button>
  </div>

  <div id="hubSecCurriculum" class="section-label">📚 MÓDULOS DE APRENDIZAJE (BAJO · MEDIO · ALTO)</div>
  <div id="modulesCatalogGrid" class="modules-catalog"></div>

  <div id="hubSecMission" class="section-label">🛸 MISIÓN ESPECIAL GAMIFICADA</div>
  <div class="special-mission-card">
    <div class="sm-info">
      <span id="crCardBadge" class="sm-tag">⭐ JUEGO INTEGRADO · 3 NIVELES</span>
      <h2 id="crCardTitle">🛰️ Sala de Control — Estación Pitágoras-6</h2>
      <p id="crCardDesc"></p>
    </div>
    <button id="crCardBtn" class="sm-play-btn" type="button">🚀 Entrar</button>
  </div>
</main>

<!-- ================= VISTA 2: SELECTOR DE NIVEL (BAJO · MEDIO · ALTO) ================= -->
<section id="levelSelectView" class="app-view hidden">
  <div class="panel">
    <div class="lvl-header">
      <span id="lvlModIcon" class="big-icon">🍎</span>
      <h2 id="lvlModTitle">Módulo</h2>
      <p id="lvlModDesc" class="sub"></p>
      <p id="lvlChoosePrompt" style="font-weight:700;color:var(--cyan);margin-bottom:0.4rem;"></p>
    </div>

    <div id="lvlCardsGrid" class="lvl-cards-grid"></div>

    <div id="lvlTimedRow" class="timed-toggle-row">
      <label class="toggle-lbl" for="lvlTimedCheck">
        <input type="checkbox" id="lvlTimedCheck" />
        <span id="lvlTimedText">⏱️ Activar barra de tiempo por pregunta</span>
      </label>
    </div>

    <div class="center-actions">
      <button id="lvlBackHubBtn" class="action-btn secondary" type="button">⬅️ Volver</button>
    </div>
  </div>
</section>

<!-- ================= VISTA 3: MOTOR DE PRÁCTICA INTERACTIVA INCLUSIVA ================= -->
<section id="practiceView" class="app-view hidden">
  <!-- Zona de juego -->
  <div id="prPlayArea">
    <div class="practice-hud">
      <div class="pr-left">
        <button id="prExitLevelsBtn" class="nav-pill-btn" type="button" title="Niveles">⬅️</button>
        <span id="prModTag" class="pr-mod-tag">🍎 Módulo</span>
        <span id="prLvlTag" class="pr-lvl-tag bajo">🌱 Nivel Bajo</span>
      </div>
      <div id="prProgressDots" class="pr-progress-dots"></div>
      <div style="display:flex;gap:0.45rem;align-items:center;">
        <span class="chip">⭐ <span id="prScoreVal" class="val">0</span></span>
        <span class="chip streak-chip">🔥 <span id="prStreakVal" class="val">0</span></span>
        <span class="chip">📋 <span id="prQCounter" class="val">1/8</span></span>
      </div>
    </div>

    <div class="practice-card">
      <div id="prTimerWrap" class="timer-wrap hidden"><div id="prTimerBar" class="timer-bar"></div></div>

      <!-- Enunciado + Síntesis de Voz (ES/EU) -->
      <div class="question-row">
        <div id="prQuestion" class="pr-question-text"></div>
        <button id="prTtsBtn" class="tts-btn" type="button">🗣️ Leer enunciado</button>
      </div>
      <div id="prHelperNote" class="pr-helper-note hidden"></div>

      <!-- Barra de Andamiaje Visual NEE (Recta Numérica + Bloques Base 10) -->
      <div class="scaffolding-toolbar">
        <button id="prBtnNL" class="scaf-btn" type="button">📏 Recta numérica</button>
        <button id="prBtnB10" class="scaf-btn" type="button">🧱 Bloques Base 10</button>
        <button id="prHintBtn" class="hint-trigger-btn" type="button">💡 Pista (1/2)</button>
      </div>
      <div id="prManipDrawer" class="manipulative-drawer hidden"></div>

      <div id="prVisual" class="pr-visual-stage"></div>
      <div id="prOptions" class="options"></div>

      <div class="pr-actions-bar">
        <button id="prCheckBtn" class="action-btn primary hidden" type="button">✅ Comprobar</button>
      </div>

      <div id="prHintBox" class="hint-box hidden"></div>
      <div id="prFeedbackBox" class="feedback-box hidden"></div>

      <div class="pr-actions-bar">
        <button id="prNextBtn" class="action-btn primary hidden" type="button">Siguiente ➡️</button>
      </div>
    </div>
  </div>

  <!-- Resumen de ronda -->
  <div id="prSummaryArea" class="panel hidden">
    <div id="prSumStars" class="medal">⭐⭐⭐</div>
    <h2 id="prSumTitle">¡MUY BIEN!</h2>
    <p id="prSumSub" class="sub"></p>

    <div class="summary-grid">
      <div class="stat"><div class="val" id="prSumHits">8/8</div><div class="lbl" id="prSumHitsLbl">✅ Resueltas</div></div>
      <div class="stat streak-chip"><div class="val" id="prSumStreak">0</div><div class="lbl" id="prSumStreakLbl">🔥 Mejor racha</div></div>
      <div class="stat"><div class="val" id="prSumScore">0</div><div class="lbl" id="prSumScoreLbl">⭐ Puntos</div></div>
    </div>

    <div class="blackbox">
      <h3 id="prRevTitle">📓 CUADERNO DE REPASO</h3>
      <div id="prRevList"></div>
    </div>

    <div class="center-actions">
      <button id="prBtnRepeat" class="action-btn primary" type="button">🔁 Repetir</button>
      <button id="prBtnNextLvl" class="action-btn primary hidden" type="button">⬆️ Siguiente nivel</button>
      <button id="prBtnReport" class="action-btn secondary" type="button">📊 Informe de sesión</button>
      <button id="prBtnLevels" class="action-btn secondary" type="button">🎚️ Cambiar nivel</button>
      <button id="prBtnHome" class="action-btn secondary" type="button">🏠 Menú principal</button>
    </div>
  </div>
</section>

<!-- ================= VISTA 4: SALA DE CONTROL / KONTROL GELA ================= -->
<section id="controlRoomView" class="app-view hidden">
  <div id="hud" class="hidden">
    <div class="hud-row">
      <div class="chip">⭐ <span class="val" id="hScore">0</span></div>
      <div class="chip streak-chip">🔥 <span class="val" id="hStreak">0</span></div>
      <div class="chip">🔋 <span class="val" id="hEnergy">0</span></div>
      <div class="chip hull-chip">🛡️ <span class="val" id="hHull">💙💙💙</span></div>
      <div class="chip">🔧 <span class="val" id="hFixed">0/6</span></div>
    </div>
    <div id="overchargeBadge" class="hidden">⚡ SOBRECARGA — PUNTOS ×2 ⚡</div>
  </div>

  <!-- Lobby de Sala de Control -->
  <div id="startScreen" class="panel">
    <h1 id="stTitle">🛰️ SALA DE CONTROL</h1>
    <p class="sub" id="stSub"></p>
    <p style="text-align:center;font-weight:700;color:var(--cyan);font-size:0.95rem;" id="stChoose"></p>
    <div class="ranks">
      <button class="rank-btn" data-rank="cadete" type="button"></button>
      <button class="rank-btn" data-rank="ingeniero" type="button"></button>
      <button class="rank-btn" data-rank="comandante" type="button"></button>
    </div>
    <p class="sub" style="margin-top:1.1rem;margin-bottom:0.4rem;font-size:0.85rem;" id="stPowers"></p>
    <div class="center-actions">
      <button id="crBackHubStart" class="action-btn secondary" type="button">🏠 Volver al Menú Principal</button>
    </div>
  </div>

  <!-- Tablero de 6 sistemas -->
  <div id="controlRoom" class="panel hidden">
    <div class="mission-banner" id="missionMsg"></div>
    <div class="modules-grid" id="modulesGrid"></div>
  </div>

  <!-- Modal de reto Sala de Control -->
  <div id="challenge" class="hidden">
    <div class="challenge-box" id="challengeBox">
      <div class="ch-head">
        <span class="ch-mod" id="chModule">⚛️ REACTOR</span>
        <span class="sabotage-tag hidden" id="chSabotage">⚠ SABOTAJE DETECTADO ⚠</span>
        <span class="freeze-tag" id="chFreezeTag">🧊 SISTEMA CONGELADO</span>
      </div>
      <div class="timer-wrap"><div class="timer-bar" id="timerBar"></div></div>
      <div id="chRewardTag" style="text-align:center;font-size:0.8rem;color:var(--amber);margin-bottom:0.4rem;font-weight:700;"></div>
      <div class="question-row" style="margin-bottom:0.5rem;">
        <div id="chQuestion" style="margin-bottom:0;"></div>
        <button id="crTtsBtn" class="tts-btn" type="button">🗣️ Leer reto</button>
      </div>
      <div id="chVisual"></div>
      <div class="options" id="chOptions"></div>
      <button class="scanner-btn hidden" id="scannerBtn" type="button"></button>
      <div id="chHint" class="hidden"></div>
      <div class="powers">
        <button class="pbtn" id="pw5050" type="button"></button>
        <button class="pbtn" id="pwFreeze" type="button"></button>
        <button class="pbtn" id="pwDouble" type="button"></button>
      </div>
      <div id="chFeedback" class="hidden"></div>
    </div>
  </div>

  <!-- Fin de misión Sala de Control -->
  <div id="endScreen" class="panel hidden">
    <div class="medal" id="medal">🏆</div>
    <h1 id="endTitle"></h1>
    <p class="sub" id="endPhrase"></p>
    <div class="summary-grid">
      <div class="stat"><div class="val" id="eFixed">0/6</div><div class="lbl" id="eFixedLbl"></div></div>
      <div class="stat streak-chip"><div class="val" id="eStreak">0</div><div class="lbl" id="eStreakLbl"></div></div>
      <div class="stat"><div class="val" id="eScore">0</div><div class="lbl" id="eScoreLbl"></div></div>
    </div>
    <div class="blackbox">
      <h3 id="bbTitle"></h3>
      <div id="bbList"></div>
    </div>
    <div class="center-actions">
      <button class="action-btn primary" id="replayBtn" type="button"></button>
      <button class="action-btn secondary" id="crReportBtn" type="button">📊 Informe</button>
      <button class="action-btn secondary" id="rankBtn" type="button"></button>
      <button class="action-btn secondary" id="crBackHubEnd" type="button"></button>
    </div>
  </div>
</section>

</div><!-- /#app -->

<!-- ================= MODAL TIENDA DE RECOMPENSAS SIMBÓLICAS ================= -->
<div id="shopModal" class="modal-backdrop hidden" role="dialog" aria-modal="true">
  <div class="modal-card">
    <div class="modal-header">
      <h2 id="shopTitle">🎁 Tienda de Recompensas</h2>
      <button id="shopCloseBtn" class="modal-close" type="button" aria-label="Cerrar">✕</button>
    </div>
    <div id="shopCoinsBanner" style="margin-bottom:0.75rem;font-size:0.95rem;"></div>
    <div class="shop-tabs">
      <button id="shopTabAvatars" class="shop-tab active" type="button">🦊 Avatares</button>
      <button id="shopTabThemes" class="shop-tab" type="button">🎨 Temas</button>
      <button id="shopTabBadges" class="shop-tab" type="button">🏅 Insignias</button>
    </div>
    <div id="shopBody"></div>
  </div>
</div>

<!-- ================= MODAL DOCENTE / SEGUIMIENTO Y NIVEL PERSONALIZADO ================= -->
<div id="teacherModal" class="modal-backdrop hidden" role="dialog" aria-modal="true">
  <div class="modal-card">
    <div class="modal-header">
      <h2 id="teacherTitle">👩‍🏫 Espacio Docente</h2>
      <button id="teacherCloseBtn" class="modal-close" type="button" aria-label="Cerrar">✕</button>
    </div>
    <div class="shop-tabs">
      <button id="tTabReport" class="shop-tab active" type="button">📊 Informe de sesión</button>
      <button id="tTabCustom" class="shop-tab" type="button">🔐 Nivel personalizado</button>
    </div>
    <div id="teacherBody"></div>
  </div>
</div>

<!-- ================= TOAST DE INSIGNIA PEDAGÓGICA ================= -->
<div id="toastBadge" class="hidden" role="status" aria-live="polite">
  <span id="toastIcon" class="tb-icon">🏅</span>
  <div class="tb-txt">
    <strong id="toastHeadline">¡Insignia desbloqueada!</strong>
    <span id="toastSub"></span>
  </div>
</div>

<script>
${jsCombined}
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'index.html'), html, 'utf8');
console.log('Built standalone index.html:', Buffer.byteLength(html, 'utf8'), 'bytes');
