#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
const jsFiles = [
  'js/core.js',
  'js/monthly-engine.js',
  'js/monthly-pack.js',
  'js/manipulatives.js',
  'js/generators-counting-series.js',
  'js/generators-operations-problems.js',
  'js/pato-ventura.js',
  'js/practice-engine.js',
  'js/control-room.js',
  'js/app.js'
];
const jsCombined = jsFiles
  .map(f => `/* === ${f} === */\n` + fs.readFileSync(path.join(ROOT, f), 'utf8'))
  .join('\n\n');

const FAVICON_SVG = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#58CC02"/><path d="M29 13 C25 5, 32 3, 34 9 C36 4, 43 6, 38 13 Z" fill="#FFB800"/><path d="M32 11 C46 11, 52 20, 51 34 C51 47, 44 55, 32 55 C20 55, 13 47, 13 34 C12 20, 18 11, 32 11 Z" fill="#FFD93D"/><path d="M14 44 Q32 52 50 44 L49 51 Q32 58 15 51 Z" fill="#2EC4B6"/><path d="M23 48 Q32 53 41 48 L32 58 Z" fill="#1FA397"/><ellipse cx="23.5" cy="28" rx="6.2" ry="7.2" fill="#FFF"/><ellipse cx="40.5" cy="28" rx="6.2" ry="7.2" fill="#FFF"/><ellipse cx="24.5" cy="28.5" rx="3.4" ry="4.2" fill="#1E293B"/><ellipse cx="39.5" cy="28.5" rx="3.4" ry="4.2" fill="#1E293B"/><circle cx="26" cy="26.5" r="1.4" fill="#FFF"/><circle cx="41" cy="26.5" r="1.4" fill="#FFF"/><path d="M21 36.5 C21 31.5, 43 31.5, 43 36.5 C43 41.5, 38 44, 32 44 C26 44, 21 41.5, 21 36.5 Z" fill="#FF922B"/><path d="M24 38 Q32 42 40 38" stroke="#D9480F" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`);

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#58CC02" />
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
<meta http-equiv="Pragma" content="no-cache" />
<meta http-equiv="Expires" content="0" />
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${FAVICON_SVG}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet" />
<title>mateBIDAIA · Viaje de Números | Zenbaki Bidaia</title>
<style>
${css}
</style>
</head>
<body>

<div class="stars" aria-hidden="true"></div>

<!-- ================= CONTENEDOR PRINCIPAL (#app) ================= -->
<div id="app">

  <!-- ================= BARRA SUPERIOR GLOBAL + VOZ + ACCESIBILIDAD + IDIOMAS ================= -->
  <header id="topBar">
    <div class="brand-group">
      <button id="brandLogoBtn" class="duo-brand" type="button" title="mateBIDAIA · Viaje de Números">
        <span id="brandPatoMark" class="duo-brand-owl" aria-hidden="true"></span>
        <span class="duo-brand-copy">
          <span class="duo-wordmark">mateBIDAIA</span>
          <span id="brandSubTxt" class="duo-brand-sub">Viaje de Números</span>
        </span>
      </button>
      <a id="sisterAppLink" class="sister-app-pill" href="https://<a id="sisterAppLink" class="sister-app-pill" href="https://inigo9937-hash.github.io/hitzbidaia/" rel="noopener" title="Abrir hitzBIDAIA · Viaje de Palabras">🦆 hitzBIDAIA · Palabras</a>-a44o.onrender.com/-a44o.onrender.com/" rel="noopener" title="Abrir hitzBIDAIA · Viaje de Palabras">🦆 hitzBIDAIA · Palabras</a>
      <a id="sisterMoveLink" class="sister-app-pill move" href="https://inigo9937-hash.github.io/mugibidaia/" rel="noopener" title="Abrir mugiBIDAIA · Viaje en Movimiento">🤸 mugiBIDAIA · Movimiento</a>
      <button id="btnGoHome" class="home-btn hidden" type="button">🏠 Menú</button>
      <button id="topAvatarBtn" class="avatar-chip" type="button" title="Avatar / Tienda">
        <span id="topAvatarIcon">🦆</span>
      </button>
      <button id="btnOpenShop" class="star-pill" type="button" title="Tienda de Recompensas Simbólicas">
        <span>⭐ <span id="topCoinsCount">0</span></span>
        <span id="topShopLbl">Tienda</span>
        <span style="opacity:0.45;">|</span>
        <span style="opacity:0.88;">🏆 <span id="topStarsCount">0/90</span></span>
      </button>
      <button id="btnMistakesNav" class="mistakes-top-pill" type="button" title="Apartado de Errores con Pato Ventura (URL)">
        <span>🦆</span>
        <span id="topMistakesLbl">Errores</span>
        <span id="topMistakesCount" class="mistakes-badge-num">0</span>
      </button>
    </div>

    <div class="top-actions">
      <button id="btnAutoRead" class="ctrl-btn" type="button" aria-pressed="false" title="Leer en voz alta automáticamente cada pregunta (para personas que no saben leer)">🔊 Voz auto</button>
      <button id="btnCalmMode" class="ctrl-btn" type="button" aria-pressed="false" title="Modo Calma / Sin presión">🌿 Calma</button>
      <button id="btnEasyRead" class="ctrl-btn" type="button" aria-pressed="false" title="Lectura fácil y fondo crema">📖 Lectura fácil</button>
      <button id="btnDarkMode" class="ctrl-btn" type="button" aria-pressed="false" title="Modo Noche / Día">🌙 Noche</button>
      <button id="btnTeacherMode" class="ctrl-btn" type="button" title="Espacio Docente: Informe y Adaptaciones Personalizadas">👩‍🏫 Aula</button>
      <div class="lang-bar-group" role="group" aria-label="Idioma / Hizkuntza / Language">
        <button class="lang-btn active" data-lang="es" type="button">ES</button>
        <button class="lang-btn" data-lang="eu" type="button">EU</button>
        <button class="lang-btn" data-lang="en" type="button">EN</button>
      </div>
    </div>
  </header>

  <!-- ================= VISTA 1: HUB PRINCIPAL ================= -->
  <main id="hubView" class="view">
    <section class="hub-hero">
      <h1 id="hubHeroTitle">🦆 mateBIDAIA · Viaje de Números</h1>
      <p id="hubHeroSub"></p>
    </section>

    <!-- Mascota amarilla Pato Ventura + acceso rápido al Apartado de Errores y Repaso -->
    <section id="patoHubCard" class="pato-hub-card" aria-label="Pato Ventura">
      <div class="pato-hub-left">
        <button id="patoHubAvatarBtn" class="pato-big-avatar" type="button" title="Saludar a Pato Ventura"></button>
        <div class="pato-hub-speech">
          <div class="pato-name-row">
            <span id="patoHubName" class="pato-name-badge">🐥 Pato Ventura</span>
            <span id="patoHubRole" class="pato-role-sub">Tu compañero de aventura</span>
            <button id="patoHubSpeakBtn" class="card-speak-btn" type="button" title="Escuchar a Pato Ventura">🔊</button>
          </div>
          <div id="patoHubMsg" class="pato-hub-msg"></div>
        </div>
      </div>
      <div class="pato-hub-actions">
        <button id="patoOpenMistakesBtn" class="btn gold" type="button" style="width:100%;">📓 Apartado de Errores (0)</button>
        <div class="pato-hub-mini-row">
          <button id="patoQuickExactBtn" class="pato-mini-btn" type="button">🔁 Los mismos</button>
          <button id="patoQuickSimBtn" class="pato-mini-btn" type="button">✨ Parecidos</button>
        </div>
      </div>
    </section>

    <div class="level-filter-bar" role="group" aria-label="Filtro por color">
      <span id="hubFilterLbl" class="filter-label">🎨</span>
      <button id="fltAll" class="lvl-filter-btn active" data-filter="all" type="button">🌈</button>
      <button id="fltBajo" class="lvl-filter-btn bajo" data-filter="bajo" type="button" aria-label="Color verde"><span class="color-swatch-dot bajo" aria-hidden="true"></span></button>
      <button id="fltMedio" class="lvl-filter-btn medio" data-filter="medio" type="button" aria-label="Color azul"><span class="color-swatch-dot medio" aria-hidden="true"></span></button>
      <button id="fltAlto" class="lvl-filter-btn alto" data-filter="alto" type="button" aria-label="Color morado"><span class="color-swatch-dot alto" aria-hidden="true"></span></button>
    </div>

    <!-- Banner de Adaptación Curricular Personalizada (visible cuando el docente la activa) -->
    <div id="hubCustomBanner" class="custom-level-banner hidden">
      <div>
        <span id="hubCustomTag" class="special-tag">👩‍🏫 ADAPTACIÓN PERSONALIZADA ACTIVA</span>
        <div id="hubCustomTitle" style="font-weight:900;font-size:1.15rem;margin-top:0.2rem;">Adaptación personalizada</div>
      </div>
      <button id="hubCustomPlayBtn" class="btn gold" type="button">▶️ Jugar adaptación personalizada</button>
    </div>

    <!-- Tarjeta Destacada del Reto del Mes (renovada automáticamente por el Reloj de GitHub Actions) -->
    <div id="hubSecMonthly" class="hub-section-title">📅 RETO DEL MES · RENOVACIÓN AUTOMÁTICA</div>
    <div id="monthlyBannerCard" class="monthly-banner">
      <div id="mcInfoArea" class="special-info" style="cursor:pointer;">
        <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.3rem;">
          <span id="mcBadge" class="special-tag" style="margin-bottom:0;">🕰️ MES ACTIVO</span>
          <button id="mcSpeakBtn" class="card-speak-btn" type="button" title="Escuchar Reto del Mes">🔊</button>
          <button id="mcOpenSimBtn" class="ctrl-btn" type="button" style="padding:0.2rem 0.55rem;font-size:0.75rem;" title="Ver Reloj Mensual / Simular otro mes">📅 Probar meses</button>
        </div>
        <h2 id="mcTitle" style="font-size:clamp(1.15rem,2.4vw,1.55rem);color:#ffffff;margin-bottom:0.25rem;">🔭 Reto del Mes</h2>
        <p id="mcDesc" style="margin-bottom:0.35rem;"></p>
        <div id="mcMedalInfo" style="font-size:var(--fs-xs);color:#ffe066;font-weight:700;"></div>
      </div>
      <div id="mcLvlsRow" class="monthly-lvls-row"></div>
    </div>

    <div id="hubSecCurriculum" class="hub-section-title">📚 MÓDULOS DE APRENDIZAJE</div>
    <div id="modulesCatalogGrid" class="hub-grid"></div>

    <div id="hubSecMission" class="hub-section-title">🛸 MISIÓN ESPECIAL GAMIFICADA</div>
    <div id="crBannerCard" class="special-banner">
      <div class="special-info">
        <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.25rem;">
          <span id="crCardBadge" class="special-tag" style="margin-bottom:0;">⭐ JUEGO INTEGRADO · 3 COLORES</span>
          <button id="crSpeakCardBtn" class="card-speak-btn" type="button" title="Escuchar descripción">🔊</button>
        </div>
        <h2 id="crCardTitle">🛰️ Sala de Control — Estación Pitágoras-6</h2>
        <p id="crCardDesc"></p>
      </div>
      <div class="special-actions" style="min-width:auto;">
        <button id="crCardBtn" class="btn gold" type="button">🚀 Entrar a la Estación</button>
      </div>
    </div>
  </main>

  <!-- ================= VISTA 2: SELECTOR DE COLOR INCLUSIVO ================= -->
  <section id="levelSelectView" class="view hidden">
    <div class="level-picker-box">
      <div id="lvlModIcon" class="lp-icon">🍎</div>
      <h2 id="lvlModTitle" class="lp-title">Módulo</h2>
      <p id="lvlModDesc" class="lp-desc"></p>
      <p id="lvlChoosePrompt" style="font-weight:800;color:var(--cyan);margin-bottom:0.45rem;"></p>
      <div id="lvlPatoStrip" class="pato-mini-strip"></div>

      <div id="lvlCardsGrid" class="lp-cards"></div>

      <div>
        <label id="lvlTimedRow" class="timer-toggle-row" for="lvlTimedCheck">
          <input type="checkbox" id="lvlTimedCheck" />
          <span id="lvlTimedText">⏱️ Activar barra de tiempo por pregunta</span>
        </label>
      </div>

      <div style="display:flex;justify-content:center;margin-top:0.4rem;">
        <button id="lvlBackHubBtn" class="btn secondary" type="button">⬅️ Volver</button>
      </div>
    </div>
  </section>

  <!-- ================= VISTA 3: MOTOR DE PRÁCTICA INTERACTIVA + VOZ NO LECTORES ================= -->
  <section id="practiceView" class="view hidden">
    <!-- Zona de juego -->
    <div id="prPlayArea" class="practice-wrap">
      <div class="pr-hud">
        <div class="pr-meta">
          <button id="prExitLevelsBtn" class="home-btn" type="button" title="Cambiar color">⬅️</button>
          <span id="prModTag" class="pr-tag">🍎 Módulo</span>
          <span id="prLvlTag" class="pr-lvl-tag bajo" aria-label="Color verde"><span class="color-swatch-dot bajo" aria-hidden="true"></span></span>
        </div>
        <div id="prProgressDots" class="pr-progress-dots"></div>
        <div class="pr-stats">
          <span class="pr-stat-chip">⭐ <span id="prScoreVal">0</span></span>
          <span class="pr-stat-chip streak-chip">🔥 <span id="prStreakVal">0</span></span>
          <span class="pr-stat-chip">📋 <span id="prQCounter">1/8</span></span>
        </div>
      </div>

      <!-- Pato Ventura acompaña al alumnado durante cada ejercicio -->
      <div id="prPatoBar" class="pato-practice-bar"></div>

      <div class="pr-card">
        <div id="prTimerWrap" class="hidden" style="width:100%;"><div id="prTimerBar"></div></div>

        <!-- Enunciado + Barra prominente de Lectura por Voz para personas que NO saben leer -->
        <div id="prQuestion" class="pr-question"></div>
        <div id="prAudioBar" class="audio-reader-bar">
          <button id="prTtsBtn" class="tts-big-btn" type="button">
            <span class="spk-ico">🔊</span><span>Escuchar pregunta</span>
          </button>
          <button id="prReadOptsBtn" class="tts-opts-btn" type="button">
            <span class="spk-ico">🔊</span><span>1·2·3 Opciones</span>
          </button>
        </div>
        <div id="prHelperNote" class="pr-helper-note hidden"></div>

        <!-- Barra de Andamiaje Visual NEE (Recta Numérica + Bloques Base 10 + Pistas 2 pasos) -->
        <div class="scaffolding-toolbar">
          <button id="prBtnNL" class="scaf-toggle-btn" type="button">📏 Recta numérica</button>
          <button id="prBtnB10" class="scaf-toggle-btn" type="button">🧱 Bloques Base 10</button>
          <button id="prHintBtn" class="hint-btn" type="button">💡 Pista (1/2)</button>
        </div>
        <div id="prManipDrawer" class="manipulative-drawer hidden"></div>

        <div id="prVisual" class="pr-visual"></div>
        <div id="prOptions" class="pr-options"></div>

        <div class="pr-action-bar">
          <button id="prCheckBtn" class="check-btn hidden" type="button">✅ Comprobar</button>
        </div>

        <div id="prHintBox" class="hint-box hidden"></div>
        <div id="prFeedbackBox" class="feedback-box hidden"></div>

        <div class="pr-action-bar">
          <button id="prNextBtn" class="next-btn hidden" type="button">Siguiente ➡️</button>
        </div>
      </div>
    </div>

    <!-- Resumen de ronda -->
    <div id="prSummaryArea" class="pr-summary-box hidden">
      <div id="prSumStars" class="sum-stars">⭐⭐⭐</div>
      <h2 id="prSumTitle">¡MUY BIEN!</h2>
      <p id="prSumSub" class="subtitle"></p>

      <div class="summary">
        <div class="card"><div class="big" id="prSumHits">8/8</div><div class="lbl" id="prSumHitsLbl">✅ Resueltas</div></div>
        <div class="card streak-chip"><div class="big" id="prSumStreak">0</div><div class="lbl" id="prSumStreakLbl">🔥 Mejor racha</div></div>
        <div class="card"><div class="big" id="prSumScore">0</div><div class="lbl" id="prSumScoreLbl">⭐ Puntos</div></div>
      </div>

      <!-- Pato Ventura y botones rápidos de repaso (los mismos o unos parecidos) -->
      <div id="prSumPatoBox" class="pato-practice-bar" style="max-width:42rem;"></div>
      <div id="prSumErrActions" class="hidden" style="display:flex;gap:0.55rem;flex-wrap:wrap;justify-content:center;margin:0.2rem 0;">
        <button id="prBtnRevSame" class="btn gold" type="button">🔁 Repasar los mismos</button>
        <button id="prBtnRevSimilar" class="btn" type="button">✨ Practicar parecidos</button>
        <button id="prBtnOpenMistakes" class="btn secondary" type="button">📓 Apartado de Errores (URL)</button>
      </div>

      <div class="review-box">
        <h3 id="prRevTitle">📓 CUADERNO DE REPASO</h3>
        <div id="prRevList"></div>
      </div>

      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
        <button id="prBtnRepeat" class="btn gold" type="button">🔁 Repetir</button>
        <button id="prBtnNextLvl" class="btn hidden" type="button">🎨 Siguiente color ➡️</button>
        <button id="prBtnReport" class="btn secondary" type="button">📊 Informe de sesión</button>
        <button id="prBtnLevels" class="btn secondary" type="button">🎨 Cambiar color</button>
        <button id="prBtnHome" class="btn secondary" type="button">🏠 Menú principal</button>
      </div>
    </div>
  </section>

  <!-- ================= VISTA 4: SALA DE CONTROL / KONTROL GELA / CONTROL ROOM ================= -->
  <section id="controlRoomView" class="view hidden" style="padding:0;">
    <div id="crWrapper" style="width:100%;">
      <div id="alarmVignette" aria-hidden="true"></div>

      <div id="hud" class="hidden">
        <div class="hud-chip">⭐ <span class="v" id="hScore">0</span></div>
        <div class="hud-chip streak-chip">🔥 <span class="v" id="hStreak">0</span></div>
        <div class="hud-chip">🔋 <span class="v" id="hEnergy">0</span></div>
        <div class="hud-chip hull-chip">🛡️ <span class="v" id="hHull">💙💙💙</span></div>
        <div class="hud-chip">🔧 <span class="v" id="hFixed">0/6</span></div>
      </div>
      <div id="overchargeBadge" class="hidden">⚡ SOBRECARGA — PUNTOS ×2 ⚡</div>

      <!-- Lobby de Sala de Control -->
      <div id="startScreen" class="cr-screen">
        <h1 id="stTitle" style="font-size:var(--fs-hero);color:var(--cyan);">🛰️ SALA DE CONTROL</h1>
        <p class="subtitle" id="stSub"></p>
        <p style="font-weight:800;color:var(--cyan);font-size:var(--fs-small);" id="stChoose"></p>
        <div class="ranks">
          <button class="rank-btn cadete" data-rank="cadete" type="button"></button>
          <button class="rank-btn ingeniero" data-rank="ingeniero" type="button"></button>
          <button class="rank-btn comandante" data-rank="comandante" type="button"></button>
        </div>
        <p class="subtitle" style="font-size:var(--fs-xs);opacity:0.9;" id="stPowers"></p>
        <div id="crPatoLobby" class="pato-mini-strip"></div>
        <div>
          <button id="crBackHubStart" class="btn secondary" type="button">🏠 Volver al Menú Principal</button>
        </div>
      </div>

      <!-- Tablero de 6 sistemas -->
      <div id="controlRoom" class="hidden">
        <div id="missionMsg"></div>
        <div id="modulesGrid"></div>
      </div>

      <!-- Modal de reto Sala de Control + Lectura por Voz para no lectores -->
      <div id="challenge" class="hidden">
        <div id="challengeBox">
          <div id="chModule">⚛️ REACTOR</div>
          <div class="sabotage-head hidden" id="chSabotage">⚠ SABOTAJE DETECTADO ⚠</div>
          <div id="timerWrap"><div id="timerBar"></div></div>
          <div id="chRewardTag"></div>
          <div id="chQuestion"></div>
          <div class="audio-reader-bar">
            <button id="crTtsBtn" class="tts-big-btn prominent" type="button">
              <span class="spk-ico">🔊</span><span>Escuchar reto</span>
            </button>
            <button id="crReadOptsBtn" class="tts-opts-btn" type="button">
              <span class="spk-ico">🔊</span><span>1·2·3 Opciones</span>
            </button>
          </div>
          <div id="chVisual"></div>
          <div id="chOptions"></div>
          <div id="powerRow">
            <button class="pw hidden" id="scannerBtn" type="button"></button>
            <button class="pw" id="pw5050" type="button"></button>
            <button class="pw" id="pwFreeze" type="button"></button>
            <button class="pw" id="pwDouble" type="button"></button>
          </div>
          <div id="chHint" class="hidden"></div>
          <div id="chFeedback" class="hidden"></div>
        </div>
      </div>

      <!-- Fin de misión Sala de Control -->
      <div id="endScreen" class="cr-screen hidden">
        <div id="medal" style="font-size:clamp(3rem,8vw,4.5rem);">🏆</div>
        <h1 id="endTitle" style="font-size:var(--fs-hero);color:var(--amber);"></h1>
        <p class="subtitle" id="endPhrase"></p>
        <div class="summary">
          <div class="card"><div class="big" id="eFixed">0/6</div><div class="lbl" id="eFixedLbl"></div></div>
          <div class="card streak-chip"><div class="big" id="eStreak">0</div><div class="lbl" id="eStreakLbl"></div></div>
          <div class="card"><div class="big" id="eScore">0</div><div class="lbl" id="eScoreLbl"></div></div>
        </div>
        <div id="blackBox">
          <h3 id="bbTitle"></h3>
          <div id="bbList"></div>
        </div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;justify-content:center;margin-top:0.35rem;">
          <button class="btn gold" id="replayBtn" type="button"></button>
          <button class="btn secondary" id="crReportBtn" type="button">📊 Informe</button>
          <button class="btn secondary" id="rankBtn" type="button"></button>
          <button class="btn secondary" id="crBackHubEnd" type="button"></button>
        </div>
      </div>
    </div>
  </section>

  <!-- ================= VISTA 5: APARTADO DE ERRORES Y REPASO CON PATO VENTURA + URL ================= -->
  <section id="mistakesView" class="view hidden">
    <div class="mistakes-wrap">
      <div id="mkHeroCard" class="mistakes-hero-card">
        <div class="pato-hub-left">
          <button id="mkPatoAvatarBtn" class="pato-big-avatar" type="button" title="Pato Ventura"></button>
          <div class="pato-hub-speech">
            <div class="pato-name-row">
              <span class="pato-name-badge">🦆 Pato Ventura</span>
              <span id="mkHeroBadge" class="special-tag" style="margin-bottom:0;background:var(--duo-yellow-tint);color:#7c5200;">📓 APARTADO DE ERRORES · GUARDADO EN LA URL</span>
              <button id="mkHeroSpeakBtn" class="card-speak-btn" type="button" title="Escuchar explicación">🔊</button>
            </div>
            <h2 id="mkHeroTitle" style="font-size:clamp(1.2rem,2.5vw,1.65rem);color:var(--text-strong);">🦆 Cuaderno de Errores y Repaso con Pato Ventura</h2>
            <p id="mkHeroDesc" class="pato-hub-msg"></p>
          </div>
        </div>

        <div class="mistakes-dual-actions">
          <div class="mistake-mode-card exact">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
                <strong id="mkExactTitle" style="color:var(--sky);font-size:1.05rem;">🔁 Repasar LOS MISMOS</strong>
                <button id="mkExactSpeakBtn" class="card-speak-btn" type="button">🔊</button>
              </div>
              <p id="mkExactDesc" style="font-size:var(--fs-xs);opacity:0.92;margin-top:0.25rem;line-height:1.4;"></p>
            </div>
            <button id="btnRevPlayExact" class="btn gold" type="button" style="width:100%;">🔁 Repasar los mismos</button>
          </div>

          <div class="mistake-mode-card similar">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
                <strong id="mkSimTitle" style="color:var(--violet);font-size:1.05rem;">✨ Repasar UNOS PARECIDOS</strong>
                <button id="mkSimSpeakBtn" class="card-speak-btn" type="button">🔊</button>
              </div>
              <p id="mkSimDesc" style="font-size:var(--fs-xs);opacity:0.92;margin-top:0.25rem;line-height:1.4;"></p>
            </div>
            <button id="btnRevPlaySimilar" class="btn" type="button" style="width:100%;">✨ Practicar parecidos</button>
          </div>
        </div>

        <div class="mistakes-url-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
            <span id="mkUrlLabel" style="font-weight:900;font-size:var(--fs-xs);color:var(--cyan);">🔗 Estos errores están sincronizados en la URL:</span>
            <div style="display:flex;gap:0.38rem;flex-wrap:wrap;">
              <button id="btnCopyMistakesUrl" class="t-tab active" type="button">🔗 Copiar URL del apartado</button>
              <button id="btnCopyExactUrl" class="t-tab" type="button">🔁 URL: Los mismos</button>
              <button id="btnCopySimUrl" class="t-tab" type="button">✨ URL: Parecidos</button>
            </div>
          </div>
          <div id="mkUrlPreview" class="url-preview-code"></div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;">
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;" id="mkStatusTabs"></div>
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;" id="mkLevelTabs"></div>
        <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
          <button id="btnClearMastered" class="t-tab" type="button">🧹 Limpiar superados</button>
          <button id="btnMistakesBackHub" class="t-tab" type="button">⬅️ Menú principal</button>
        </div>
      </div>

      <div id="mistakesListGrid" class="mistakes-grid"></div>
    </div>
  </section>

</div><!-- /#app -->

<!-- ================= MODAL TIENDA DE RECOMPENSAS SIMBÓLICAS ================= -->
<div id="shopModal" class="modal-overlay hidden" role="dialog" aria-modal="true">
  <div class="modal-box">
    <div class="modal-header">
      <h2 id="shopTitle">🎁 Tienda de Recompensas</h2>
      <button id="shopCloseBtn" class="modal-close" type="button" aria-label="Cerrar">✕</button>
    </div>
    <div id="shopCoinsBanner" style="font-size:0.95rem;"></div>
    <div class="teacher-tabs">
      <button id="shopTabAvatars" class="t-tab active" type="button">🦊 Avatares</button>
      <button id="shopTabThemes" class="t-tab" type="button">🎨 Temas</button>
      <button id="shopTabBadges" class="t-tab" type="button">🏅 Insignias</button>
    </div>
    <div id="shopBody"></div>
  </div>
</div>

<!-- ================= MODAL DOCENTE / SEGUIMIENTO Y ADAPTACIONES ================= -->
<div id="teacherModal" class="modal-overlay hidden" role="dialog" aria-modal="true">
  <div class="modal-box">
    <div class="modal-header">
      <h2 id="teacherTitle">👩‍🏫 Espacio Docente</h2>
      <button id="teacherCloseBtn" class="modal-close" type="button" aria-label="Cerrar">✕</button>
    </div>
    <div class="teacher-tabs">
      <button id="tTabReport" class="t-tab active" type="button">📊 Informe de sesión</button>
      <button id="tTabMonthly" class="t-tab" type="button">📅 Reloj Mensual</button>
      <button id="tTabCustom" class="t-tab" type="button">🔐 Adaptación (PIN)</button>
    </div>
    <div id="teacherBody"></div>
  </div>
</div>

<!-- ================= TOAST DE INSIGNIA PEDAGÓGICA ================= -->
<div id="toastBadge" class="hidden" role="status" aria-live="polite">
  <div style="display:flex;align-items:center;gap:0.65rem;">
    <span id="toastIcon" style="font-size:1.8rem;">🏅</span>
    <div>
      <div id="toastHeadline" style="color:var(--amber);font-weight:900;">¡Insignia desbloqueada!</div>
      <div id="toastSub" style="font-size:0.85rem;font-weight:700;"></div>
    </div>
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
