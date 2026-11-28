'use strict';
/* ==========================================================================
   CATÁLOGO DE MÓDULOS Y CONTROLADOR PRINCIPAL DE NAVEGACIÓN (HUB + VISTAS)
   ========================================================================== */

window.MODULES_CATALOG = [
  {
    id: 'contar_img',
    num: L('Módulo 1', '1. Modulua'),
    icon: '🍎',
    accent: '#4ade80',
    title: L('Contar con Imágenes', 'Irudiekin Zenbatu'),
    desc: L('Aprende a contar tocando dibujos uno a uno, llenando cestas, tableros de 10 y cajas por grupos.',
            'Ikasi zenbatzen irudiak banan-banan ukituz, saskiak betez, 10eko taulekin eta taldekako kutxekin.'),
    levels: {
      bajo:  L('Del 1 al 10 tocando objetos uno a uno, poner N elementos en la bandeja y tableros iniciales.',
               '1etik 10era irudiak banan-banan ukituz, N elementu erretiluan jarriz eta hasierako taulekin.'),
      medio: L('Del 10 al 29 con dobles tableros de 10, cajas de decenas + sueltos y completar huecos.',
               '10etik 29ra 10eko taula bikoitzekin, hamarrekoen kutxak + solteak eta hutsuneak osatuz.'),
      alto:  L('Conteo avanzado por cajas de 10 y 5, bloques Base-10 (100/10/1) y atención selectiva en escenas.',
               'Zenbaketa aurreratua 10eko eta 5eko kutxekin, Oinarri-10 blokeak (100/10/1) eta arreta selektiboa.')
    }
  },
  {
    id: 'contar_num',
    num: L('Módulo 2', '2. Modulua'),
    icon: '🔢',
    accent: '#38bdf8',
    title: L('Contar sin Imágenes', 'Irudirik Gabe Zenbatu'),
    desc: L('Secuencias numéricas, anterior y posterior, rectas numéricas, saltos y ordenar números.',
            'Zenbaki-segidak, aurrekoa eta ondorengoa, zenbaki-zuzenak, jauziak eta zenbakiak ordenatzea.'),
    levels: {
      bajo:  L('Números del 1 al 20: tren numérico (+1), anterior/posterior, número intermedio y ordenar 4 números.',
               '1etik 20ra: zenbakien trena (+1), aurrekoa/ondorengoa, tarteko zenbakia eta 4 zenbaki ordenatzea.'),
      medio: L('Hasta el 100: contar de 2 en 2, 5 en 5 y 10 en 10, cuenta atrás y cambio de decena.',
               '100 arte: 2naka, 5naka eta 10naka zenbatzea, atzerako kontaketa eta hamarreko aldaketa.'),
      alto:  L('Hasta el 1.000: saltos variados (+15, +25, +50…), centenas-decenas-unidades y ordenar 5 números.',
               '1.000 arte: askotariko jauziak (+15, +25, +50…), ehunekoak-hamarrekoak-unitateak eta 5 zenbaki ordenatzea.')
    }
  },
  {
    id: 'series_colores',
    num: L('Módulo 3', '3. Modulua'),
    icon: '🎨',
    accent: '#f472b6',
    title: L('Series con Colores', 'Kolore-Segidak'),
    desc: L('Juegos interactivos de lógica visual y ritmo con colores, formas geométricas y cuadrículas.',
            'Ikus-logikako eta erritmoko jolas interaktiboak koloreekin, forma geometrikoekin eta saretekin.'),
    levels: {
      bajo:  L('Series sencillas con 2 colores (patrones AB, AAB y ABB) completando el color final.',
               '2 koloreko segida errazak (AB, AAB eta ABB patroiak) azken kolorea osatuz.'),
      medio: L('Series de 3 y 4 colores (ABC, AABB, ABAC), huecos en mitad del collar y completar 2 piezas.',
               '3 eta 4 koloreko segidak (ABC, AABB, ABAC), tarteko hutsuneak eta 2 pieza osatzea.'),
      alto:  L('Series crecientes, doble atributo simultáneo (Color + Forma) y cuadrículas lógicas 3×3.',
               'Segida hazkorrak, atributu bikoitza (Kolorea + Forma) eta 3×3 sareta logikoak.')
    }
  },
  {
    id: 'sumar',
    num: L('Módulo 4', '4. Modulua'),
    icon: '➕',
    accent: '#fbbf24',
    title: L('Sumar', 'Batuketak'),
    desc: L('Desde juntar colecciones visuales y amigos del 10 hasta sumas con llevadas y pirámides numéricas.',
            'Multzo bisualak elkartzetik eta 10aren lagunetatik eramandako batuketetara eta zenbaki-piramideetara.'),
    levels: {
      bajo:  L('Sumas iniciales hasta 10 y 20 con grupos visuales de apoyo y parejas de los «Amigos del 10».',
               'Hasierako batuketak 10 eta 20 arte laguntza bisualarekin eta «10aren lagunak» bikoteekin.'),
      medio: L('Sumas verticales de 2 cifras (sin y con llevadas), sumando oculto y suma ágil de 3 números.',
               '2 zifrako batuketa bertikalak (eramandakoekin eta gabe), batugai ezkutua eta 3 zenbakiren batuketa.'),
      alto:  L('Sumas de 3 cifras con llevadas, pirámides numéricas de 3 pisos y cálculo mental estratégico.',
               '3 zifrako batuketak eramandakoekin, 3 solairuko zenbaki-piramideak eta buruzko kalkulua.')
    }
  },
  {
    id: 'restar',
    num: L('Módulo 5', '5. Modulua'),
    icon: '➖',
    accent: '#fb7185',
    title: L('Restar', 'Kenketak'),
    desc: L('Comprende qué es quitar, cuánto falta para llegar y domina las restas con llevadas.',
            'Ulertu zer den kentzea, zenbat falta den iristeko eta menperatu eramandako kenketak.'),
    levels: {
      bajo:  L('Restas hasta 18 con objetos tachados visualmente y retos de «¿cuántos faltan para llegar?».',
               '18 arteko kenketak irudi marratuekin eta «zenbat falta dira iristeko?» erronkekin.'),
      medio: L('Restas verticales de 2 cifras con llevadas y averiguar el número desconocido en la resta.',
               '2 zifrako kenketa bertikalak eramandakoekin eta kenketako zenbaki ezezaguna aurkitzea.'),
      alto:  L('Restas de 3 cifras con ceros intermedios, restas encadenadas y comprobación inversa.',
               '3 zifrako kenketak tarteko zeroekin, kenketa kateatuak eta alderantzizko egiaztapena.')
    }
  },
  {
    id: 'multiplicar',
    num: L('Módulo 6', '6. Modulua'),
    icon: '✖️',
    accent: '#a78bfa',
    title: L('Multiplicar', 'Biderketak'),
    desc: L('Filas y columnas visuales, todas las tablas de multiplicar y multiplicaciones de varias cifras.',
            'Errenkada eta zutabe bisualak, biderketa-taula guztiak eta hainbat zifrako biderketak.'),
    levels: {
      bajo:  L('Matrices visuales (filas × columnas), suma repetida y primeras tablas (×1, ×2, ×5 y ×10).',
               'Matrize bisualak (errenkadak × zutabeak), batuketa errepikatua eta lehen taulak (×1, ×2, ×5, ×10).'),
      medio: L('Dominio de las tablas del 3 al 9, encontrar el factor perdido y multiplicar por decenas.',
               '3tik 9rako taulak menperatzea, falta den biderkagaia aurkitzea eta hamarrekoekin biderkatzea.'),
      alto:  L('Multiplicaciones verticales de 2 y 3 cifras, 2 cifras × 2 cifras y propiedad asociativa.',
               '2 eta 3 zifrako biderketa bertikalak, 2 zifra × 2 zifra eta propietate elkarkorra.')
    }
  },
  {
    id: 'dividir',
    num: L('Módulo 7', '7. Modulua'),
    icon: '➗',
    accent: '#2dd4bf',
    title: L('Dividir', 'Zatiketak'),
    desc: L('Reparto en partes iguales con apoyo visual, divisiones exactas, cociente, resto y prueba.',
            'Zati berdinetako banaketa bisuala, zatiketa zehatzak, zatidura, hondarra eta froga.'),
    levels: {
      bajo:  L('Repartir objetos en cajas iguales, calcular la mitad (÷2) y divisiones sencillas (÷3, ÷5, ÷10).',
               'Objektuak kutxa berdinetan banatzea, erdia kalkulatzea (÷2) eta zatiketa errazak (÷3, ÷5, ÷10).'),
      medio: L('Divisiones exactas con todas las tablas, relación multiplicación-división y dividir decenas.',
               'Taula guztietako zatiketa zehatzak, biderketa-zatiketa erlazioa eta hamarrekoak zatitzea.'),
      alto:  L('Divisiones de 2-3 cifras, divisiones enteras con COCIENTE y RESTO y prueba de la división.',
               '2-3 zifrako zatiketak, ZATIDURA eta HONDARRA duten zatiketak eta zatiketaren froga.')
    }
  },
  {
    id: 'problemas',
    num: L('Módulo 8', '8. Modulua'),
    icon: '🧩',
    accent: '#fb923c',
    title: L('Problemas Matemáticos', 'Problema Matematikoak'),
    desc: L('Historias cotidianas paso a paso para pensar qué operación usar, manejar euros y razonar.',
            'Eguneroko istorioak urratsez urrats: zein eragiketa erabili pentsatu, euroak erabili eta arrazoitu.'),
    levels: {
      bajo:  L('Problemas sencillos de 1 paso con dibujos de apoyo: juntar, quitar y cuántos faltan.',
               'Urrats bakarreko problema errazak irudiekin: elkartu, kendu eta zenbat falta diren.'),
      medio: L('Problemas de 1 y 2 pasos: sobres y cajas, repartos iguales, compras con euros (€) y autobuses.',
               'Urrats 1 eta 2ko problemak: zorroak eta kutxak, banaketak, euroekin (€) erosketak eta autobusak.'),
      alto:  L('Problemas de 2-3 pasos combinados, interpretar el resto real y detectar datos trampa.',
               '2-3 urratseko problema konbinatuak, hondarra interpretatzea eta datu-tranpak antzematea.')
    }
  }
];

const HUB_UI = {
  brandSub:     L('Aprende y juega por niveles', 'Ikasi eta jolastu mailaka'),
  homeBtn:      L('🏠 Menú', '🏠 Menua'),
  heroTitle:    L('🌟 MATEMATIKAK', '🌟 MATEMATIKAK'),
  heroSub:      L('Un recorrido completo desde aprender a contar con dibujos y series de colores hasta dominar las operaciones, los problemas y salvar la estación espacial <b>Pitágoras‑6</b>. Elige módulo y nivel: <b style="color:var(--lvl-bajo)">Bajo</b>, <b style="color:var(--lvl-medio)">Medio</b> o <b style="color:var(--lvl-alto)">Alto</b>.',
                  'Ibilbide osoa: irudiekin zenbatzen eta kolore-segidekin hasi, eragiketak eta problemak menperatu, eta <b>Pitagoras‑6</b> espazio-estazioa salbatu arte. Aukeratu modulua eta maila: <b style="color:var(--lvl-bajo)">Baxua</b>, <b style="color:var(--lvl-medio)">Ertaina</b> edo <b style="color:var(--lvl-alto)">Altua</b>.'),
  filterLabel:  L('Filtrar nivel:', 'Iragazi maila:'),
  fAll:         L('✨ Todos los niveles', '✨ Maila guztiak'),
  fBajo:        L('🌱 Nivel Bajo', '🌱 Maila Baxua'),
  fMedio:       L('⭐ Nivel Medio', '⭐ Maila Ertaina'),
  fAlto:        L('🚀 Nivel Alto', '🚀 Maila Altua'),
  secLearn:     L('📚 MÓDULOS DE APRENDIZAJE POR NIVELES', '📚 MAILAKAKO IKASKUNTZA-MODULUAK'),
  secSpecial:   L('🛰️ MISIÓN ESPECIAL INTEGRADA', '🛰️ INTEGRATUTAKO MISIO BEREZIA'),
  pillBajo:     L('🌱 Bajo', '🌱 Baxua'),
  pillMedio:    L('⭐ Medio', '⭐ Ertaina'),
  pillAlto:     L('🚀 Alto', '🚀 Altua'),
  spBadge:      L('⭐ JUEGO DE AVENTURA DEL PROYECTO', '⭐ PROIEKTUKO ABENTURA-JOLASA'),
  spTitle:      L('🛰️ Sala de Control — Estación Pitágoras‑6', '🛰️ Kontrol Gela — Pitagoras‑6 Estazioa'),
  spDesc:       L('¡Pon a prueba todo lo aprendido en una misión espacial! Repara los 6 sistemas averiados usando comodines de energía, modo sobrecarga y la Caja Negra en 3 rangos: <b>Cadete (Bajo)</b>, <b>Ingeniero (Medio)</b> y <b>Comandante (Alto)</b>.',
                  'Jarri proban ikasitako guztia espazio-misio batean! Konpondu matxuratutako 6 sistemak energia-komodinekin, gainkarga moduarekin eta Kutxa Beltzarekin 3 mailatan: <b>Kadetea (Baxua)</b>, <b>Ingeniaria (Ertaina)</b> eta <b>Komandantea (Altua)</b>.'),
  spOpenBtn:    L('🚀 Entrar a Sala de Control', '🚀 Sartu Kontrol Gelan'),
  lpChoose:     L('Elige el nivel de dificultad (8 actividades variadas):', 'Aukeratu zailtasun-maila (8 jarduera askotariko):'),
  lpTimerLbl:   L('⏱️ Activar contrarreloj opcional', '⏱️ Aktibatu aukerako erlojua'),
  lpBack:       L('⬅️ Volver a todos los módulos', '⬅️ Itzuli modulu guztietara')
};

const AppNav = {
  currentView: 'hubView',
  levelFilter: 'all',
  selectedModId: null,

  init() {
    // Generar fondo de estrellas
    const app = $('app');
    for (let i = 0; i < 60; i++) {
      const s = document.createElement('div');
      s.className = 'star';
      const z = Math.random() * 2.2 + 1;
      s.style.cssText = `width:${z}px;height:${z}px;left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s;`;
      app.appendChild(s);
    }

    // Eventos barra superior
    $('topHomeBtn').addEventListener('click', () => { sfx.click(); this.goHome(); });
    $('topLangBtn').addEventListener('click', () => toggleGlobalLang());
    $('topSoundBtn').addEventListener('click', () => {
      window.soundOn = !window.soundOn;
      $('topSoundBtn').textContent = window.soundOn ? '🔊' : '🔇';
      if (window.soundOn) tone(660, 0.12, 'triangle', 0.16);
    });

    // Filtros rápidos de nivel en Hub
    document.querySelectorAll('.lvl-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sfx.click();
        this.levelFilter = btn.dataset.filter;
        document.querySelectorAll('.lvl-filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        this.renderHub();
      });
    });

    // Eventos vista práctica y selector de nivel
    $('lpBackBtn').addEventListener('click', () => { sfx.click(); this.goHome(); });
    $('prHintBtn').addEventListener('click', () => Practice.showHint());
    $('prNextBtn').addEventListener('click', () => { sfx.click(); Practice.advance(); });
    $('prBtnRepeat').addEventListener('click', () => Practice.start(Practice.modId, Practice.level, Practice.timedMode));
    $('prBtnNextLvl').addEventListener('click', () => {
      const nxt = Practice.level === 'bajo' ? 'medio' : 'alto';
      Practice.start(Practice.modId, nxt, Practice.timedMode);
    });
    $('prBtnLevels').addEventListener('click', () => {
      sfx.click();
      Practice.stopTimers();
      Practice.phase = 'idle';
      this.openLevelPicker(Practice.modId);
    });
    $('prBtnHome').addEventListener('click', () => { sfx.click(); this.goHome(); });

    // Eventos Sala de Control
    ControlRoom.initEvents();
    $('spOpenLobbyBtn').addEventListener('click', () => { sfx.open(); ControlRoom.openLobby(null); });

    onLangChange(() => this.applyLangAll());
    this.applyLangAll();
    this.showView('hubView');
  },

  showView(viewId) {
    this.currentView = viewId;
    ['hubView', 'levelPickerView', 'practiceView', 'crWrapper'].forEach(id => {
      $(id).classList.toggle('hidden', id !== viewId);
    });
    $('topHomeBtn').classList.toggle('hidden', viewId === 'hubView');
    this.refreshTopStars();
  },

  goHome() {
    Practice.stopTimers();
    Practice.phase = 'idle';
    ControlRoom.cleanup();
    this.renderHub();
    this.showView('hubView');
  },

  refreshTopStars() {
    const maxStars = (window.MODULES_CATALOG.length + 1) * 9; // 9 * 9 = 81
    $('topStarsVal').textContent = `${Progress.totalStars()} / ${maxStars}`;
  },

  openLevelPicker(modId) {
    this.selectedModId = modId;
    this.renderLevelPicker();
    this.showView('levelPickerView');
  },

  renderLevelPicker() {
    if (!this.selectedModId) return;
    const mod = window.MODULES_CATALOG.find(m => m.id === this.selectedModId);
    $('lpIcon').textContent = mod.icon;
    $('lpTitle').textContent = tr(mod.title);
    $('lpDesc').textContent = tr(mod.desc);
    $('lpChooseTxt').textContent = tr(HUB_UI.lpChoose);
    $('lpTimerTxt').textContent = tr(HUB_UI.lpTimerLbl);
    $('lpBackBtn').textContent = tr(HUB_UI.lpBack);

    const box = $('lpCards');
    box.innerHTML = '';
    const badges = { bajo: '🌱', medio: '⭐', alto: '🚀' };
    ['bajo', 'medio', 'alto'].forEach(lvl => {
      const stars = Progress.getStars(mod.id, lvl);
      const starStr = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
      const card = document.createElement('button');
      card.className = `lp-card ${lvl}`;
      card.innerHTML = `
        <span class="lp-badge">${badges[lvl]}</span>
        <span class="lp-name">${tr(PR_UI.lvlNames[lvl]).replace(/^[^\s]+\s/, '')}</span>
        <span class="lp-sub">${tr(PR_UI.lvlSubs[lvl])}</span>
        <span class="lp-detail">${tr(mod.levels[lvl])}</span>
        <span class="lp-stars">${starStr}</span>
      `;
      card.addEventListener('click', () => {
        const timed = $('lpTimerChk').checked;
        Practice.start(mod.id, lvl, timed);
      });
      box.appendChild(card);
    });
  },

  renderHub() {
    const grid = $('hubGrid');
    grid.innerHTML = '';
    const f = this.levelFilter;

    window.MODULES_CATALOG.forEach(mod => {
      const card = document.createElement('div');
      card.className = 'mod-card';
      card.style.setProperty('--card-accent', mod.accent);

      const descTxt = f === 'all' ? tr(mod.desc) : tr(mod.levels[f]);

      const head = document.createElement('div');
      head.className = 'mod-card-head';
      head.innerHTML = `
        <div class="mod-icon-badge">${mod.icon}</div>
        <div class="mod-title-wrap">
          <div class="mod-num">${tr(mod.num)}</div>
          <div class="mod-title">${tr(mod.title)}</div>
        </div>
      `;
      head.addEventListener('click', () => {
        sfx.click();
        if (f !== 'all') Practice.start(mod.id, f, false);
        else this.openLevelPicker(mod.id);
      });

      const desc = document.createElement('div');
      desc.className = 'mod-desc';
      desc.textContent = descTxt;

      const row = document.createElement('div');
      row.className = 'mod-levels-row';
      const pillLabels = { bajo: HUB_UI.pillBajo, medio: HUB_UI.pillMedio, alto: HUB_UI.pillAlto };

      ['bajo', 'medio', 'alto'].forEach(lvl => {
        const st = Progress.getStars(mod.id, lvl);
        const pill = document.createElement('button');
        pill.className = `lvl-pill ${lvl}` +
          (f === lvl ? ' highlight' : (f !== 'all' ? ' dimmed' : ''));
        pill.innerHTML = `<span>${tr(pillLabels[lvl])}</span><span class="p-stars">${'⭐'.repeat(st) + '☆'.repeat(3 - st)}</span>`;
        pill.addEventListener('click', () => Practice.start(mod.id, lvl, false));
        row.appendChild(pill);
      });

      card.append(head, desc, row);
      grid.appendChild(card);
    });

    // Mini botones de rangos de Sala de Control en el banner especial
    const spRanks = $('spRanksMini');
    spRanks.innerHTML = '';
    const rankMap = [
      { rank: 'cadete', lvl: 'bajo', label: HUB_UI.pillBajo },
      { rank: 'ingeniero', lvl: 'medio', label: HUB_UI.pillMedio },
      { rank: 'comandante', lvl: 'alto', label: HUB_UI.pillAlto }
    ];
    rankMap.forEach(rm => {
      const st = Progress.getStars('sala_control', rm.lvl);
      const b = document.createElement('button');
      b.className = `lvl-pill ${rm.lvl}` + (f === rm.lvl ? ' highlight' : (f !== 'all' ? ' dimmed' : ''));
      b.innerHTML = `<span>${tr(rm.label)}</span><span class="p-stars">${'⭐'.repeat(st) + '☆'.repeat(3 - st)}</span>`;
      b.addEventListener('click', () => ControlRoom.openLobby(rm.rank));
      spRanks.appendChild(b);
    });
  },

  applyLangAll() {
    $('topLangBtn').innerHTML = window.LANG === 'es' ? '🌐 <b>ES</b> / eu' : '🌐 es / <b>EU</b>';
    $('topHomeBtn').textContent = tr(HUB_UI.homeBtn);
    $('brandSubTxt').textContent = '· ' + tr(HUB_UI.brandSub);

    $('hubHeroTitle').textContent = tr(HUB_UI.heroTitle);
    $('hubHeroSub').innerHTML = tr(HUB_UI.heroSub);
    $('filterLbl').textContent = tr(HUB_UI.filterLabel);
    document.querySelector('.lvl-filter-btn[data-filter="all"]').textContent = tr(HUB_UI.fAll);
    document.querySelector('.lvl-filter-btn[data-filter="bajo"]').textContent = tr(HUB_UI.fBajo);
    document.querySelector('.lvl-filter-btn[data-filter="medio"]').textContent = tr(HUB_UI.fMedio);
    document.querySelector('.lvl-filter-btn[data-filter="alto"]').textContent = tr(HUB_UI.fAlto);

    $('secLearnTitle').textContent = tr(HUB_UI.secLearn);
    $('secSpecialTitle').textContent = tr(HUB_UI.secSpecial);
    $('spBadgeTxt').textContent = tr(HUB_UI.spBadge);
    $('spTitleTxt').textContent = tr(HUB_UI.spTitle);
    $('spDescTxt').innerHTML = tr(HUB_UI.spDesc);
    $('spOpenLobbyBtn').textContent = tr(HUB_UI.spOpenBtn);

    this.renderHub();
    if (this.currentView === 'levelPickerView') this.renderLevelPicker();
    this.refreshTopStars();
  }
};

window.addEventListener('DOMContentLoaded', () => AppNav.init());
