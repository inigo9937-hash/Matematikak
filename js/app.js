'use strict';
/* ==========================================================================
   CATÁLOGO DE MÓDULOS, ACCESIBILIDAD, TIENDA SIMBÓLICA Y MODO DOCENTE / AULA
   ========================================================================== */

window.MODULES_CATALOG = [
  {
    id: 'contar_img',
    icon: '🍎',
    color: '#4ade80',
    badge: L('1 · CONTEO VISUAL', '1 · KONTAKETA BISUALA'),
    title: L('Contar con imágenes', 'Irudiekin zenbatzea'),
    desc: L('Toca dibujos para contarlos uno a uno, construye cantidades en la bandeja, marcos de 10 y bloques Base 10.',
            'Ukitu marrazkiak banan-banan zenbatzeko, osatu kopuruak erretiluan, 10eko markoak eta Oinarri 10 blokeak.'),
    levelDescs: {
      bajo:  L('Contar del 1 al 10 tocando objetos y poniendo dibujos en la bandeja.',
               '1etik 10era zenbatu objektuak ukituz eta marrazkiak erretiluan jarriz.'),
      medio: L('Del 11 al 30 con marcos de 10 (decenas visuales) y cestas de 10 + sueltos.',
               '11tik 30era 10eko markoekin eta 10eko saski + ale solteekin.'),
      alto:  L('Bloques Base 10 (centenas verdes, decenas rojas, unidades azules) y conteo por paquetes.',
               'Oinarri 10 blokeak (ehuneko berdeak, hamarreko gorriak, unitate urdinak) eta paketeak.')
    }
  },
  {
    id: 'contar_num',
    icon: '🔢',
    color: '#38bdf8',
    title: L('Contar sin imágenes', 'Irudirik gabe zenbatzea'),
    badge: L('2 · SENTIDO NUMÉRICO', '2 · ZENBAKI-SENA'),
    desc: L('Secuencias numéricas puras, anterior y posterior, saltos de 2, 5 y 10, ordenar números y valor posicional.',
            'Zenbaki-segida hutsak, aurrekoa eta ondorengoa, 2, 5 eta 10eko jauziak, ordenatzea eta balio posizionala.'),
    levelDescs: {
      bajo:  L('Secuencias hasta 20, número anterior y posterior y ordenar de menor a mayor.',
               '20 arteko segidak, aurreko eta ondorengo zenbakia eta txikienetik handienera ordenatzea.'),
      medio: L('Saltos de 2 en 2, 5 en 5 y 10 en 10 hasta 100, conteo hacia atrás y ordenar 4 números.',
               '2naka, 5enaka eta 10enaka 100 arte, atzeraka zenbatzea eta 4 zenbaki ordenatzea.'),
      alto:  L('Números hasta 1.000, saltos de 25/50/100 y descomposición en Centenas, Decenas y Unidades.',
               '1.000 arteko zenbakiak, 25/50/100eko jauziak eta Ehuneko, Hamarreko eta Unitateetan deskonposatzea.')
    }
  },
  {
    id: 'series_colores',
    icon: '🎨',
    color: '#f472b6',
    badge: L('3 · LÓGICA Y PATRONES', '3 · LOGIKA ETA EREDUAK'),
    title: L('Series con colores', 'Kolore-segidak'),
    desc: L('Descubre el ritmo cromático y geométrico y coloca las fichas que faltan en collares, trenes y matrices.',
            'Aurkitu kolore eta forma erritmoa eta jarri falta diren fitxak lepoko, tren eta matrizeetan.'),
    levelDescs: {
      bajo:  L('Patrones de 2 colores (ABAB y AABB) eligiendo la siguiente ficha de color.',
               '2 koloreko ereduak (ABAB eta AABB) hurrengo kolore-fitxa aukeratuz.'),
      medio: L('Patrones ABC y AABA con huecos intermedios y dobles casillas por completar.',
               'ABC eta AABA ereduak tarteko hutsuneekin eta bi laukirekin.'),
      alto:  L('Doble atributo (color + forma geométrica), series crecientes y matrices lógicas 3×3.',
               'ributu bikoitza (kolorea + forma geometrikoa), segida hazkorrak eta 3×3 matrize logikoak.')
    }
  },
  {
    id: 'sumar',
    icon: '➕',
    color: '#fbbf24',
    badge: L('4 · OPERACIONES', '4 · ERAGIKETAK'),
    title: L('Sumar', 'Batuketak'),
    desc: L('Desde juntar colecciones y los amigos del 10 hasta sumas con llevadas en columna y pirámides numéricas.',
            'Bildumak elkartzetik eta 10aren lagunetatik hasita, burukodun batuketetara eta zenbaki-piramideetara.'),
    levelDescs: {
      bajo:  L('Sumas visuales hasta 20 y parejas de los «Amigos del 10».',
               '20 arteko batuketa bisualak eta «10aren lagunak» bikoteak.'),
      medio: L('Sumas de 2 cifras en columna (con y sin llevada) y sumando desconocido.',
               '2 zifrako batuketak zutabean (burukoarekin eta gabe) eta batugai ezezaguna.'),
      alto:  L('Sumas de 3 cifras con llevadas, pirámides numéricas y cálculo mental ágil.',
               '3 zifrako batuketak burukoarekin, zenbaki-piramideak eta buruzko kalkulu arina.')
    }
  },
  {
    id: 'restar',
    icon: '➖',
    color: '#fb7185',
    badge: L('5 · OPERACIONES', '5 · ERAGIKETAK'),
    title: L('Restar', 'Kenketak'),
    desc: L('Quitar elementos tachados, calcular cuánto falta, restas en columna con llevadas y prueba de la resta.',
            'Elementu marratuak kentzea, zenbat falta den kalkulatzea, burukodun kenketak zutabean eta kenketaren froga.'),
    levelDescs: {
      bajo:  L('Restas visuales hasta 18 tachando figuras y retos de «¿cuántos faltan?».',
               '18 arteko kenketa bisualak irudiak marratuz eta «zenbat falta dira?» erronkak.'),
      medio: L('Restas de 2 cifras en columna (con y sin llevada) y término desconocido.',
               '2 zifrako kenketak zutabean (burukoarekin eta gabe) eta gai ezezaguna.'),
      alto:  L('Restas de 3 cifras con ceros intermedios, restas encadenadas y equilibrios.',
               '3 zifrako kenketak tarteko zeroekin, kenketa kateatuak eta orekak.')
    }
  },
  {
    id: 'multiplicar',
    icon: '✖️',
    color: '#a78bfa',
    badge: L('6 · OPERACIONES', '6 · ERAGIKETAK'),
    title: L('Multiplicar', 'Biderketak'),
    desc: L('Filas y columnas visuales, suma repetida, dominio de todas las tablas y multiplicación de varias cifras.',
            'Errenkada eta zutabe bisualak, batuketa errepikatua, taula guztiak eta zifra askoko biderketak.'),
    levelDescs: {
      bajo:  L('Matrices visuales (filas × columnas), suma repetida y tablas del 1, 2, 5 y 10.',
               'Matrize bisualak (errenkadak × zutabeak), batuketa errepikatua eta 1, 2, 5 eta 10eko taulak.'),
      medio: L('Tablas completas del 3 al 9, factor oculto y multiplicar por decenas (×20, ×40…).',
               '3tik 9rako taula osoak, biderkagai ezkutua eta hamarrekoekin biderkatzea (×20, ×40…).'),
      alto:  L('Multiplicaciones verticales de 2 y 3 cifras y propiedad distributiva.',
               '2 eta 3 zifrako biderketa bertikalak eta banakortasun-propietatea.')
    }
  },
  {
    id: 'dividir',
    icon: '➗',
    color: '#2dd4bf',
    badge: L('7 · OPERACIONES', '7 · ERAGIKETAK'),
    title: L('Dividir', 'Zatiketak'),
    desc: L('Reparto equitativo en cajas, cálculo de la mitad, división exacta, cociente y resto y prueba de la división.',
            'Banaketa berdina kutxetan, erdia kalkulatzea, zatiketa zehatza, zatidura eta hondarra eta zatiketaren froga.'),
    levelDescs: {
      bajo:  L('Repartir objetos en cajas iguales, calcular la mitad y divisiones sencillas.',
               'Objektuak kutxa berdinetan banatzea, erdia kalkulatzea eta zatiketa errazak.'),
      medio: L('Divisiones exactas con las tablas, caja de dividir y relación con la multiplicación.',
               'Zatiketa zehatzak taulekin, zatiketa-kutxa eta biderketarekiko erlazioa.'),
      alto:  L('División de 2 y 3 cifras, divisiones inexactas (cociente y resto) y prueba D = d × c + r.',
               '2 eta 3 zifrako zatiketa, zatidura eta hondarra eta D = z × q + h froga.')
    }
  },
  {
    id: 'problemas',
    icon: '🧩',
    color: '#fb923c',
    badge: L('8 · RAZONAMIENTO + PICTOGRAMAS', '8 · ARRAZOIKETA + PIKTOGRAMAK'),
    title: L('Problemas matemáticos', 'Problema matematikoak'),
    desc: L('Situaciones cotidianas con pictogramas de apoyo visual: compras en euros, repartos, autobuses y retos con datos trampa.',
            'Eguneroko egoerak piktograma bisualekin: erosketak eurotan, banaketak, autobusak eta datu-tranpadun erronkak.'),
    levelDescs: {
      bajo:  L('Problemas cercanos de 1 paso (juntar, quitar o completar) con apoyo pictográfico y dibujo.',
               'Urrats bakarreko hurbileko problemak piktograma eta marrazki laguntzarekin.'),
      medio: L('Problemas de multiplicación, reparto y compras de 2 pasos con dinero (euros).',
               'Biderketa, banaketa eta 2 urratseko erosketa-problemak euroekin.'),
      alto:  L('Problemas multietapa, interpretación del resto (autobuses) y detección de datos innecesarios.',
               'Urrats anitzeko problemak, hondarraren interpretazioa eta alferrikako datuak detektatzea.')
    }
  }
];

const APP_TXT = {
  homeBtn:       L('🏠 Menú', '🏠 Menua'),
  calmOff:       L('🌿 Calma', '🌿 Lasai'),
  calmOn:        L('🌿 Calma ON', '🌿 Lasai ON'),
  easyOff:       L('📖 Lectura fácil', '📖 Irakurketa erraza'),
  easyOn:        L('📖 Lectura ON', '📖 Irakurketa ON'),
  shopBtn:       L('Tienda', 'Denda'),
  teacherBtn:    L('👩‍🏫 Aula', '👩‍🏫 Gela'),

  heroTitle:     L('✨ MATEMATIKAK · AULA INCLUSIVA ✨', '✨ MATEMATIKAK · GELA INKLUSIBOA ✨'),
  heroSub:       L('Elige un área para practicar en <b>Nivel Bajo</b>, <b>Medio</b> o <b>Alto</b> con apoyos visuales, voz y bloques manipulativos, o entra en la estación <b>Sala de Control</b>.',
                   'Aukeratu arlo bat <b>Maila Baxuan</b>, <b>Ertainean</b> edo <b>Altuan</b> praktikatzeko laguntza bisual, ahots eta bloke manipulagarriekin, edo sartu <b>Kontrol Gela</b> estazioan.'),
  secCurriculum: L('📚 MÓDULOS DE APRENDIZAJE (BAJO · MEDIO · ALTO)', '📚 IKASKUNTZA-MODULUAK (BAXUA · ERTAINA · ALTUA)'),
  secMission:    L('🛸 MISIÓN ESPECIAL GAMIFICADA', '🛸 MISIO BEREZI GAMIFIKATUA'),

  customTag:     L('👩‍🏫 ADAPTACIÓN PERSONALIZADA ACTIVA', '👩‍🏫 EGOKITZAPEN PERTSONALIZATUA AKTIBO'),
  customPlay:    L('▶️ Jugar nivel personalizado ({n} retos)', '▶️ Jokatu maila pertsonalizatua ({n} erronka)'),

  crBadge:       L('⭐ JUEGO INTEGRADO · 3 NIVELES', '⭐ JOKO INTEGRATUA · 3 MAILA'),
  crTitle:       L('🛰️ Sala de Control — Estación Pitágoras-6', '🛰️ Kontrol Gela — Pitagoras-6 Estazioa'),
  crDesc:        L('Repara los 6 sistemas averiados usando comodines de energía y modo sobrecarga. Compatible con Modo Calma.',
                   'Konpondu matxuratutako 6 sistemak energia-komodinak eta gainkarga modua erabiliz. Lasai Moduarekin bateragarria.'),
  crPlayBtn:     L('🚀 Entrar', '🚀 Sartu'),

  lvlChoose:     L('Selecciona el nivel de dificultad (8 actividades por partida):',
                   'Hautatu zailtasun-maila (8 jarduera partida bakoitzeko):'),
  timedLabel:    L('⏱️ Activar barra de tiempo por pregunta (reto ágil)',
                   '⏱️ Aktibatu galdera bakoitzeko denbora-barra (erronka arina)'),
  backToHub:     L('⬅️ Volver a todos los módulos', '⬅️ Itzuli modulu guztietara'),
  lvlCards: {
    bajo:  { emoji: '🌱', name: L('NIVEL BAJO', 'MAILA BAXUA'),   sub: L('INICIAL · APOYO VISUAL', 'HASIBERRIA · LAGUNTZA BISUALA') },
    medio: { emoji: '⭐', name: L('NIVEL MEDIO', 'MAILA ERTAINA'), sub: L('INTERMEDIO · AFIANZAR', 'ERTAINA · FINKATZEA') },
    alto:  { emoji: '🚀', name: L('NIVEL ALTO', 'MAILA ALTUA'),    sub: L('AVANZADO · RETO', 'AURRERATUA · ERRONKA') }
  },
  badgeUnlocked: L('🏅 ¡Insignia desbloqueada!', '🏅 Domina desblokeatuta!')
};

const AppNav = {
  currentView: 'hubView',
  selectedModId: null,
  shopTab: 'avatars',
  teacherTab: 'report',
  teacherUnlocked: false,

  showView(viewId) {
    ['hubView', 'levelSelectView', 'practiceView', 'controlRoomView'].forEach(id => {
      $(id).classList.toggle('hidden', id !== viewId);
    });
    this.currentView = viewId;
    $('btnGoHome').classList.toggle('hidden', viewId === 'hubView');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  goHome() {
    Practice.stopTimers();
    Practice.phase = 'idle';
    ControlRoom.cleanup();
    this.showView('hubView');
    this.renderHub();
  },

  openModuleLevels(modId) {
    sfx.click();
    this.selectedModId = modId;
    this.showView('levelSelectView');
    this.renderLevelSelect();
  },

  openControlRoom() {
    Practice.stopTimers();
    Practice.phase = 'idle';
    this.showView('controlRoomView');
    ControlRoom.openLobby();
  },

  refreshTopStars() {
    $('topStarsCount').textContent = `${Progress.totalStars()}/${Progress.maxPossibleStars()}`;
    $('topAvatarIcon').textContent = Rewards.getAvatarIcon();
    $('topCoinsCount').textContent = Rewards.coins;
    $('topShopLbl').textContent = tr(APP_TXT.shopBtn);
  },

  refreshAccessBar() {
    $('btnGoHome').textContent = tr(APP_TXT.homeBtn);
    const calmBtn = $('btnCalmMode');
    calmBtn.textContent = tr(AccessConfig.calmMode ? APP_TXT.calmOn : APP_TXT.calmOff);
    calmBtn.classList.toggle('active-calm', AccessConfig.calmMode);
    calmBtn.setAttribute('aria-pressed', String(AccessConfig.calmMode));

    const easyBtn = $('btnEasyRead');
    easyBtn.textContent = tr(AccessConfig.easyRead ? APP_TXT.easyOn : APP_TXT.easyOff);
    easyBtn.classList.toggle('active-easy', AccessConfig.easyRead);
    easyBtn.setAttribute('aria-pressed', String(AccessConfig.easyRead));

    $('btnTeacherMode').textContent = tr(APP_TXT.teacherBtn);

    // En modo calma deshabilitar opción de cronómetro en selector de niveles
    const timedChk = $('lvlTimedCheck');
    if (timedChk && AccessConfig.calmMode) timedChk.checked = false;
  },

  renderHub() {
    this.refreshTopStars();
    this.refreshAccessBar();
    $('hubHeroTitle').textContent = tr(APP_TXT.heroTitle);
    $('hubHeroSub').innerHTML = tr(APP_TXT.heroSub);
    $('hubSecCurriculum').textContent = tr(APP_TXT.secCurriculum);
    $('hubSecMission').textContent = tr(APP_TXT.secMission);

    // Banner de Nivel Personalizado Docente si está activo
    const customBanner = $('hubCustomBanner');
    if (CustomLevels.active && CustomLevels.rawLines.trim()) {
      const qCount = CustomLevels.parseQuestions().length;
      customBanner.classList.remove('hidden');
      $('hubCustomTag').textContent = tr(APP_TXT.customTag);
      $('hubCustomTitle').textContent = CustomLevels.title;
      $('hubCustomPlayBtn').textContent = fill(APP_TXT.customPlay, { n: qCount });
    } else {
      customBanner.classList.add('hidden');
    }

    const grid = $('modulesCatalogGrid');
    grid.innerHTML = '';
    window.MODULES_CATALOG.forEach(mod => {
      const card = document.createElement('button');
      card.className = 'hub-card';
      card.style.setProperty('--card-accent', mod.color);

      const pill = (lvl, label) => {
        const st = Progress.getStars(mod.id, lvl);
        const starsTxt = st > 0 ? '⭐'.repeat(st) : '☆';
        return `<span class="lvl-pill ${lvl}${st > 0 ? ' done' : ''}">${label} ${starsTxt}</span>`;
      };
      const lblB = window.LANG === 'es' ? 'Bajo' : 'Baxua';
      const lblM = window.LANG === 'es' ? 'Medio' : 'Ertaina';
      const lblA = window.LANG === 'es' ? 'Alto' : 'Altua';

      card.innerHTML = `
        <div class="hub-card-top">
          <span class="hub-icon">${mod.icon}</span>
          <span class="hub-badge">${tr(mod.badge)}</span>
        </div>
        <div class="hub-title">${tr(mod.title)}</div>
        <div class="hub-desc">${tr(mod.desc)}</div>
        <div class="hub-levels-row">
          ${pill('bajo', lblB)}
          ${pill('medio', lblM)}
          ${pill('alto', lblA)}
        </div>
      `;
      card.addEventListener('click', () => this.openModuleLevels(mod.id));
      grid.appendChild(card);
    });

    const crB = Progress.getStars('sala_control', 'bajo');
    const crM = Progress.getStars('sala_control', 'medio');
    const crA = Progress.getStars('sala_control', 'alto');
    const crStarsSum = crB + crM + crA;

    $('crCardBadge').textContent = tr(APP_TXT.crBadge) + (crStarsSum ? ` · ⭐ ${crStarsSum}/9` : '');
    $('crCardTitle').textContent = tr(APP_TXT.crTitle);
    $('crCardDesc').textContent = tr(APP_TXT.crDesc);
    $('crCardBtn').textContent = tr(APP_TXT.crPlayBtn);
  },

  renderLevelSelect() {
    if (!this.selectedModId) return;
    const mod = window.MODULES_CATALOG.find(m => m.id === this.selectedModId);
    $('lvlModIcon').textContent = mod.icon;
    $('lvlModTitle').textContent = tr(mod.title);
    $('lvlModDesc').textContent = tr(mod.desc);
    $('lvlChoosePrompt').textContent = tr(APP_TXT.lvlChoose);
    $('lvlTimedText').textContent = tr(APP_TXT.timedLabel);
    $('lvlBackHubBtn').textContent = tr(APP_TXT.backToHub);
    $('lvlTimedRow').classList.toggle('hidden', AccessConfig.calmMode);

    const grid = $('lvlCardsGrid');
    grid.innerHTML = '';
    ['bajo', 'medio', 'alto'].forEach(lk => {
      const meta = APP_TXT.lvlCards[lk];
      const st = Progress.getStars(mod.id, lk);
      const starsStr = '⭐'.repeat(st) + '☆'.repeat(3 - st);
      const btn = document.createElement('button');
      btn.className = `lvl-select-btn ${lk}`;
      btn.innerHTML = `
        <span class="emoji">${meta.emoji}</span>
        <span class="rname">${tr(meta.name)}</span>
        <span class="rsub">${tr(meta.sub)}</span>
        <span class="rdesc">${tr(mod.levelDescs[lk])}</span>
        <span class="lvl-stars-row">${starsStr}</span>
      `;
      btn.addEventListener('click', () => {
        const timed = !AccessConfig.calmMode && $('lvlTimedCheck').checked;
        Practice.start(mod.id, lk, timed);
      });
      grid.appendChild(btn);
    });
  },

  /* ================= TIENDA DE RECOMPENSAS SIMBÓLICAS ================= */
  openShop(tab = 'avatars') {
    sfx.click();
    this.shopTab = tab;
    $('shopModal').classList.remove('hidden');
    this.renderShop();
  },

  closeShop() {
    sfx.click();
    $('shopModal').classList.add('hidden');
  },

  renderShop() {
    $('shopTitle').textContent = tr(L('🎁 Tienda de Recompensas Simbólicas', '🎁 Sari Sinbolikoen Denda'));
    $('shopCoinsBanner').innerHTML = `${tr(L('Tus fichas disponibles:', 'Zure fitxa erabilgarriak:'))} <b style="color:var(--amber);font-size:1.15rem;">⭐ ${Rewards.coins}</b>`;
    $('shopTabAvatars').textContent = tr(L('🦊 Avatares', '🦊 Abatarrak'));
    $('shopTabThemes').textContent = tr(L('🎨 Temas de color', '🎨 Kolore-gaiak'));
    $('shopTabBadges').textContent = tr(L('🏅 Insignias', '🏅 Dominak'));

    ['avatars', 'themes', 'badges'].forEach(t => {
      const cap = t.charAt(0).toUpperCase() + t.slice(1);
      $('shopTab' + cap).classList.toggle('active', this.shopTab === t);
    });

    const body = $('shopBody');
    body.innerHTML = '';

    if (this.shopTab === 'avatars') {
      const grid = document.createElement('div');
      grid.className = 'shop-grid';
      SHOP_AVATARS.forEach(av => {
        const owned = Rewards.avatars.includes(av.id);
        const equipped = Rewards.currentAvatar === av.id;
        const card = document.createElement('div');
        card.className = 'shop-item' + (equipped ? ' equipped' : '');
        const btnLabel = equipped
          ? tr(L('✅ En uso', '✅ Erabiltzen'))
          : owned
            ? tr(L('Usar avatar', 'Erabili abatarra'))
            : `⭐ ${av.cost} · ${tr(L('Desbloquear', 'Desblokeatu'))}`;
        card.innerHTML = `
          <span class="s-icon">${av.ico}</span>
          <span class="s-name">${tr(av.name)}</span>
          <button class="shop-buy-btn ${owned ? 'owned' : ''}" ${(!owned && Rewards.coins < av.cost) || equipped ? 'disabled' : ''}>${btnLabel}</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          if (Rewards.buyAvatar(av.id)) {
            sfx.win();
            this.refreshTopStars();
            this.renderShop();
          }
        });
        grid.appendChild(card);
      });
      body.appendChild(grid);
      return;
    }

    if (this.shopTab === 'themes') {
      const grid = document.createElement('div');
      grid.className = 'shop-grid';
      SHOP_THEMES.forEach(th => {
        const owned = Rewards.themes.includes(th.id);
        const equipped = Rewards.currentTheme === th.id;
        const card = document.createElement('div');
        card.className = 'shop-item' + (equipped ? ' equipped' : '');
        const btnLabel = equipped
          ? tr(L('✅ Activo', '✅ Aktibo'))
          : owned
            ? tr(L('Aplicar tema', 'Aplikatu gaia'))
            : `⭐ ${th.cost} · ${tr(L('Desbloquear', 'Desblokeatu'))}`;
        card.innerHTML = `
          <span class="s-icon" style="display:inline-flex;align-items:center;justify-content:center;width:2.8rem;height:2.8rem;border-radius:999px;background:${th.preview};border:2px solid #fff;">${th.ico}</span>
          <span class="s-name">${tr(th.name)}</span>
          <button class="shop-buy-btn ${owned ? 'owned' : ''}" ${(!owned && Rewards.coins < th.cost) || equipped ? 'disabled' : ''}>${btnLabel}</button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          if (Rewards.buyTheme(th.id)) {
            sfx.win();
            this.refreshTopStars();
            this.renderShop();
          }
        });
        grid.appendChild(card);
      });
      body.appendChild(grid);
      return;
    }

    // Insignias pedagógicas
    const grid = document.createElement('div');
    grid.className = 'badges-grid';
    BADGES_CATALOG.forEach(bg => {
      const unlocked = Rewards.badges.includes(bg.id);
      const card = document.createElement('div');
      card.className = 'badge-card ' + (unlocked ? 'unlocked' : 'locked');
      card.innerHTML = `
        <span class="b-icon">${unlocked ? bg.ico : '🔒'}</span>
        <div>
          <span class="b-title">${tr(bg.name)}</span>
          <span class="b-desc">${tr(bg.desc)}</span>
        </div>
      `;
      grid.appendChild(card);
    });
    body.appendChild(grid);
  },

  showBadgeToast(badge) {
    const t = $('toastBadge');
    if (!t || !badge) return;
    $('toastIcon').textContent = badge.ico || '🏅';
    $('toastHeadline').textContent = tr(APP_TXT.badgeUnlocked);
    $('toastSub').textContent = `${tr(badge.name)} (+2⭐)`;
    t.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => t.classList.add('hidden'), 3600);
  },

  /* ================= MODO DOCENTE / SEGUIMIENTO Y NIVELES ================= */
  openReportModal() {
    sfx.click();
    this.teacherTab = 'report';
    $('teacherModal').classList.remove('hidden');
    this.renderTeacherModal();
  },

  openTeacherModal(tab = 'report') {
    sfx.click();
    this.teacherTab = tab;
    $('teacherModal').classList.remove('hidden');
    this.renderTeacherModal();
  },

  closeTeacherModal() {
    sfx.click();
    $('teacherModal').classList.add('hidden');
  },

  renderTeacherModal() {
    $('teacherTitle').textContent = tr(L('👩‍🏫 Espacio Docente · Seguimiento y Adaptación', '👩‍🏫 Irakaslearen Gunea · Jarraipena eta Egokitzapena'));
    $('tTabReport').textContent = tr(L('📊 Informe de sesión', '📊 Saioaren txostena'));
    $('tTabCustom').textContent = tr(L('🔐 Nivel personalizado (PIN)', '🔐 Maila pertsonalizatua (PIN)'));

    $('tTabReport').classList.toggle('active', this.teacherTab === 'report');
    $('tTabCustom').classList.toggle('active', this.teacherTab === 'custom');

    const body = $('teacherBody');
    body.innerHTML = '';

    if (this.teacherTab === 'report') {
      const evs = Telemetry.events;
      const tot = evs.length;
      const resolved = evs.filter(e => e.okEventually).length;
      const firstHits = evs.filter(e => e.okFirstTry).length;
      const pct = tot ? Math.round((firstHits / tot) * 100) : 0;
      const totalSec = Math.round(evs.reduce((sum, e) => sum + (e.durationMs || 0), 0) / 1000);
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;

      const bySkill = {};
      evs.forEach(e => {
        if (!bySkill[e.skillTag]) bySkill[e.skillTag] = { tries: 0, okFirst: 0 };
        bySkill[e.skillTag].tries++;
        if (e.okFirstTry) bySkill[e.skillTag].okFirst++;
      });

      const alerts = Object.entries(bySkill)
        .filter(([, st]) => st.tries >= 2 && (st.okFirst / st.tries) <= 0.6)
        .map(([k, st]) => {
          const name = tr(SKILL_NAMES[k] || LL(k));
          return `<li>⚠️ <b>${name}</b>: ${st.okFirst}/${st.tries} ${tr(L('al 1.er intento', '1. saiakeran'))} (${Math.round(st.okFirst / st.tries * 100)}%)</li>`;
        });

      const reportTxt = Telemetry.buildReportText();

      body.innerHTML = `
        <div class="report-summary-grid">
          <div class="stat"><div class="val">${resolved}/${tot}</div><div class="lbl">${tr(L('Resueltas', 'Ebatziak'))}</div></div>
          <div class="stat"><div class="val">${pct}%</div><div class="lbl">${tr(L('1.er intento', '1. saiakeran'))}</div></div>
          <div class="stat"><div class="val">${mins}m ${secs}s</div><div class="lbl">${tr(L('Tiempo activo', 'Denbora aktiboa'))}</div></div>
          <div class="stat"><div class="val">${Telemetry.manipUses}</div><div class="lbl">${tr(L('Uso manipulativos', 'Manipulagarriak'))}</div></div>
        </div>
        ${alerts.length ? `<div style="background:rgba(248,113,113,0.12);border:1.5px solid #f87171;border-radius:10px;padding:0.65rem 0.85rem;margin-bottom:0.75rem;font-size:0.9rem;">
          <b>${tr(L('🔍 Dificultades recurrentes detectadas:', '🔍 Detektatutako zailtasun errepikakorrak:'))}</b>
          <ul style="margin:0.35rem 0 0 1.2rem;">${alerts.join('')}</ul>
        </div>` : ''}
        <pre class="report-box" id="reportTextPre"></pre>
        <div class="modal-actions">
          <button class="action-btn primary" id="btnCopyReport">${tr(L('📋 Copiar informe', '📋 Kopiatu txostena'))}</button>
          <button class="action-btn secondary" id="btnDownloadReport">${tr(L('💾 Descargar .txt', '💾 Deskargatu .txt'))}</button>
          <button class="action-btn secondary" id="btnResetReport">${tr(L('🗑️ Nueva sesión', '🗑️ Saio berria'))}</button>
        </div>
      `;
      $('reportTextPre').textContent = reportTxt;

      $('btnCopyReport').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(reportTxt);
          $('btnCopyReport').textContent = tr(L('✅ ¡Copiado!', '✅ Kopiatuta!'));
        } catch (e) {
          const ta = document.createElement('textarea');
          ta.value = reportTxt;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          $('btnCopyReport').textContent = tr(L('✅ ¡Copiado!', '✅ Kopiatuta!'));
        }
        sfx.ok();
      });

      $('btnDownloadReport').addEventListener('click', () => {
        sfx.click();
        const blob = new Blob([reportTxt], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `informe-matematikak-${new Date().toISOString().slice(0, 10)}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      });

      $('btnResetReport').addEventListener('click', () => {
        sfx.click();
        Telemetry.reset();
        this.renderTeacherModal();
      });
      return;
    }

    // Pestaña Generador de Niveles Personalizados (PIN Docente)
    if (!this.teacherUnlocked) {
      body.innerHTML = `
        <div class="pin-gate">
          <p style="font-size:0.95rem;line-height:1.45;">
            ${tr(L('Introduce el <b>PIN docente</b> para configurar una adaptación curricular personalizada (por defecto: <b>1234</b>):',
                   'Sartu <b>irakaslearen PINa</b> egokitzapen pertsonalizatua konfiguratzeko (lehenetsia: <b>1234</b>):'))}
          </p>
          <input type="password" id="pinInput" class="pin-input" maxlength="6" inputmode="numeric" placeholder="••••" />
          <div id="pinErr" class="hidden" style="color:var(--red);font-weight:700;font-size:0.88rem;">
            ${tr(L('PIN incorrecto. Prueba con 1234.', 'PIN okerra. Saiatu 1234rekin.'))}
          </div>
          <button class="action-btn primary" id="btnUnlockPin">${tr(L('🔓 Entrar al generador', '🔓 Sartu sorgailura'))}</button>
        </div>
      `;
      const checkPin = () => {
        const val = $('pinInput').value.trim();
        if (val === CustomLevels.pin) {
          sfx.ok();
          this.teacherUnlocked = true;
          this.renderTeacherModal();
        } else {
          sfx.bad();
          $('pinErr').classList.remove('hidden');
        }
      };
      $('btnUnlockPin').addEventListener('click', checkPin);
      $('pinInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkPin(); });
      return;
    }

    // Formulario desbloqueado de Nivel Personalizado
    body.innerHTML = `
      <p style="font-size:0.9rem;color:var(--muted);line-height:1.4;margin-bottom:0.65rem;">
        ${tr(L('Escribe entre <b>5 y 10 operaciones o problemas cortos</b> (uno por línea). Ejemplos: <code>24 + 18</code>, <code>52 - 19</code>, <code>6 x 7</code>, <code>36 / 4</code> o <code>Ane tiene 7 manzanas y le dan 5 = 12</code>.',
               'Idatzi <b>5 eta 10 eragiketa edo problema labur</b> artean (bat lerro bakoitzeko). Adib.: <code>24 + 18</code>, <code>52 - 19</code>, <code>6 x 7</code>, <code>36 / 4</code> edo <code>Anek 7 sagar ditu eta 5 eman dizkiote = 12</code>.'))}
      </p>
      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.65rem;">
        <button class="m-chip" id="tplCarry">${tr(L('📋 Plantilla: Restas con llevada', '📋 Txantiloia: Burukodun kenketak'))}</button>
        <button class="m-chip" id="tplNoCarry">${tr(L('📋 Plantilla: Sumas y restas suaves', '📋 Txantiloia: Batuketa eta kenketa leunak'))}</button>
        <button class="m-chip" id="tplTables">${tr(L('📋 Plantilla: Tablas 2, 5 y 10', '📋 Txantiloia: 2, 5 eta 10eko taulak'))}</button>
      </div>
      <div class="teacher-form">
        <label style="font-weight:700;font-size:0.88rem;">${tr(L('Título de la adaptación:', 'Egokitzapenaren izenburua:'))}</label>
        <input type="text" id="custTitleInp" value="${CustomLevels.title.replace(/"/g, '&quot;')}" />
        <label style="font-weight:700;font-size:0.88rem;">${tr(L('Operaciones / retos (1 por línea):', 'Eragiketak / erronkak (1 lerroko):'))}</label>
        <textarea id="custLinesTa"></textarea>
        <label style="display:flex;align-items:center;gap:0.5rem;font-weight:700;font-size:0.9rem;cursor:pointer;">
          <input type="checkbox" id="custEnableChk" ${CustomLevels.active ? 'checked' : ''} style="width:1.15rem;height:1.15rem;accent-color:var(--cyan);" />
          <span>${tr(L('Mostrar este nivel destacado en el Menú Principal del alumno/a', 'Erakutsi maila hau nabarmenduta ikaslearen Menu Nagusian'))}</span>
        </label>
      </div>
      <div class="modal-actions">
        <button class="action-btn primary" id="btnSaveAndPlayCust">${tr(L('▶️ Guardar y lanzar ahora', '▶️ Gorde eta hasi orain'))}</button>
        <button class="action-btn secondary" id="btnSaveCust">${tr(L('💾 Guardar cambios', '💾 Gorde aldaketak'))}</button>
      </div>
    `;
    $('custLinesTa').value = CustomLevels.rawLines;

    $('tplCarry').addEventListener('click', () => {
      sfx.click();
      $('custTitleInp').value = window.LANG === 'es' ? 'Refuerzo: Restas con llevada' : 'Indartzea: Burukodun kenketak';
      $('custLinesTa').value = ['32 - 15', '41 - 18', '53 - 27', '64 - 29', '70 - 34', '82 - 46'].join('\n');
    });
    $('tplNoCarry').addEventListener('click', () => {
      sfx.click();
      $('custTitleInp').value = window.LANG === 'es' ? 'Adaptación: Sumas y restas paso a paso' : 'Egokitzapena: Urratsez urrats';
      $('custLinesTa').value = ['6 + 4', '12 + 5', '18 - 6', '23 + 14', '37 - 12', '45 + 22'].join('\n');
    });
    $('tplTables').addEventListener('click', () => {
      sfx.click();
      $('custTitleInp').value = window.LANG === 'es' ? 'Repaso: Tablas 2, 5 y 10' : 'Errepasoa: 2, 5 eta 10eko taulak';
      $('custLinesTa').value = ['2 x 6', '5 x 4', '10 x 7', '2 x 9', '5 x 8', '20 / 2'].join('\n');
    });

    const saveForm = () => {
      CustomLevels.title = $('custTitleInp').value.trim() || 'Nivel personalizado';
      CustomLevels.rawLines = $('custLinesTa').value.trim();
      CustomLevels.active = $('custEnableChk').checked;
      CustomLevels.save();
      this.renderHub();
    };

    $('btnSaveCust').addEventListener('click', () => {
      saveForm();
      sfx.ok();
      $('btnSaveCust').textContent = tr(L('✅ Guardado', '✅ Gordeta'));
    });

    $('btnSaveAndPlayCust').addEventListener('click', () => {
      $('custEnableChk').checked = true;
      saveForm();
      this.closeTeacherModal();
      Practice.start('custom', 'custom', false);
    });
  }
};

function initApp() {
  window.showBadgeToast = b => AppNav.showBadgeToast(b);
  AccessConfig.load();
  AccessConfig.applyDOM();
  Progress.load();
  Rewards.load();
  Telemetry.load();
  CustomLevels.load();

  document.querySelectorAll('.lang-btn').forEach(b =>
    b.addEventListener('click', () => {
      sfx.click();
      setLang(b.dataset.lang);
    })
  );

  $('btnGoHome').addEventListener('click', () => { sfx.click(); AppNav.goHome(); });

  // Accesibilidad sensorial y cognitiva
  $('btnCalmMode').addEventListener('click', () => {
    AccessConfig.calmMode = !AccessConfig.calmMode;
    AccessConfig.save();
    sfx.click();
    AppNav.refreshAccessBar();
    if (AppNav.currentView === 'levelSelectView') AppNav.renderLevelSelect();
  });

  $('btnEasyRead').addEventListener('click', () => {
    AccessConfig.easyRead = !AccessConfig.easyRead;
    AccessConfig.save();
    sfx.click();
    AppNav.refreshAccessBar();
  });

  // Tienda simbólica
  $('btnOpenShop').addEventListener('click', () => AppNav.openShop('avatars'));
  $('shopCloseBtn').addEventListener('click', () => AppNav.closeShop());
  $('shopTabAvatars').addEventListener('click', () => { sfx.click(); AppNav.shopTab = 'avatars'; AppNav.renderShop(); });
  $('shopTabThemes').addEventListener('click', () => { sfx.click(); AppNav.shopTab = 'themes'; AppNav.renderShop(); });
  $('shopTabBadges').addEventListener('click', () => { sfx.click(); AppNav.shopTab = 'badges'; AppNav.renderShop(); });

  // Modo Docente / Aula
  $('btnTeacherMode').addEventListener('click', () => AppNav.openTeacherModal('report'));
  $('teacherCloseBtn').addEventListener('click', () => AppNav.closeTeacherModal());
  $('tTabReport').addEventListener('click', () => { sfx.click(); AppNav.teacherTab = 'report'; AppNav.renderTeacherModal(); });
  $('tTabCustom').addEventListener('click', () => { sfx.click(); AppNav.teacherTab = 'custom'; AppNav.renderTeacherModal(); });

  // Nivel personalizado en Hub
  $('hubCustomPlayBtn').addEventListener('click', () => Practice.start('custom', 'custom', false));

  $('crCardBtn').addEventListener('click', () => AppNav.openControlRoom());
  $('lvlBackHubBtn').addEventListener('click', () => { sfx.click(); AppNav.goHome(); });

  // Controles de Práctica (TTS, Andamiaje, Pistas 2 pasos, Informe)
  $('prTtsBtn').addEventListener('click', () => {
    if (Practice.current) TTS.speak(tr(Practice.current.text), $('prTtsBtn'));
  });
  $('prBtnNL').addEventListener('click', () => Practice.toggleManipDrawer('nl'));
  $('prBtnB10').addEventListener('click', () => Practice.toggleManipDrawer('b10'));
  $('prHintBtn').addEventListener('click', () => Practice.showHint());
  $('prNextBtn').addEventListener('click', () => { sfx.click(); Practice.advance(); });
  $('prExitLevelsBtn').addEventListener('click', () => {
    sfx.click();
    Practice.stopTimers();
    Practice.phase = 'idle';
    if (Practice.modId === 'custom') AppNav.goHome();
    else AppNav.openModuleLevels(Practice.modId);
  });

  $('prBtnReport').addEventListener('click', () => AppNav.openReportModal());
  $('prBtnRepeat').addEventListener('click', () => Practice.start(Practice.modId, Practice.level, Practice.timedMode));
  $('prBtnNextLvl').addEventListener('click', () => {
    const nextLvl = Practice.level === 'bajo' ? 'medio' : 'alto';
    Practice.start(Practice.modId, nextLvl, Practice.timedMode);
  });
  $('prBtnLevels').addEventListener('click', () => AppNav.openModuleLevels(Practice.modId));
  $('prBtnHome').addEventListener('click', () => AppNav.goHome());

  ControlRoom.initEvents();

  onLangChange(() => {
    AppNav.refreshAccessBar();
    AppNav.refreshTopStars();
    if (AppNav.currentView === 'hubView') AppNav.renderHub();
    if (AppNav.currentView === 'levelSelectView') AppNav.renderLevelSelect();
    if (!$('shopModal').classList.contains('hidden')) AppNav.renderShop();
    if (!$('teacherModal').classList.contains('hidden')) AppNav.renderTeacherModal();
  });

  AppNav.renderHub();
  ControlRoom.applyLang();
}

document.addEventListener('DOMContentLoaded', initApp);
