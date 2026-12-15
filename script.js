document.addEventListener('DOMContentLoaded', () => {
  // 1. БАЗА ДАННЫХ УЗЛОВ ЭКИПИРОВКИ (01–06)
  const gearNodes = {
    '01': {
      code: 'УЗЕЛ 01',
      status: 'НОРМА // АКТИВЕН',
      title: 'Шлем FAST Ballistic + ПНВ GPNVG-18',
      desc: 'Баллистический шлем с четырёхглазым панорамным прибором ночного видения (обзор 97°), боковым тактическим фонарём и активными наушниками с шумоподавлением для работы в плотной городской застройке Манхэттена.',
      specs: ['КЛАСС ЗАЩИТЫ: IIIA', 'РЕЖИМ: IR / ПОДСВЕТКА', 'СВЯЗЬ: ГАРНИТУРА COMTAC']
    },
    '02': {
      code: 'УЗЕЛ 02',
      status: 'ГЕРМЕТИЧЕН // 98.4%',
      title: 'Тактический противогаз СИЗОД (фильтр «Чёрный Свет»)',
      desc: 'Низкопрофильная маска биозащиты с боковым фильтрующим блоком повышенной ёмкости. Обязательный элемент допуска в карантинную зону с уровнем заражения 68% — защищает от аэрозольных штаммов вируса GENTEK.',
      specs: ['ФИЛЬТР: CBRN-BW4', 'РЕСУРС: 14 ЧАСОВ', 'ДАВЛЕНИЕ: СТАБИЛЬНО']
    },
    '03': {
      code: 'УЗЕЛ 03',
      status: 'КАНАЛ ЗАШИФРОВАН',
      title: 'Тактическая радиостанция AN/PRC-152',
      desc: 'Плечевая портативная радиостанция с шифрованием закрытого канала «Чёрного Дозора». Обеспечивает прямую связь со штабом ОГ «Грифон» и корректировку поддержки с борта AC-130.',
      specs: ['ЧАСТОТА: BW-TAC-04', 'ШИФРОВАНИЕ: AES-256', 'СИГНАЛ: УВЕРЕННЫЙ']
    },
    '04': {
      code: 'УЗЕЛ 04',
      status: 'БОЕКОМПЛЕКТ: 100%',
      title: 'Плитник USA DARPA + БК 5.56 / 40 мм',
      desc: 'Модульный бронежилет спецразработки DARPA с керамическими плитами IV класса, административным чехлом на груди, тремя подсумками под магазины STANAG и лентами под 40-мм выстрелы для M203.',
      specs: ['ЗАЩИТА: КЛАСС IV (AP)', 'МАГАЗИНЫ: 6+1 × 30 ПАТР.', 'ГРАНАТЫ: 40мм HEDP / ДЫМ']
    },
    '05': {
      code: 'УЗЕЛ 05',
      status: 'ГОТОВ К ПРИМЕНЕНИЮ',
      title: 'Разгрузочный пояс и набедренная платформа',
      desc: 'Жёсткий тактический пояс с кобурой вторичного оружия, подсумками быстрого сброса, турникетом CAT и медицинским набором первой помощи при осколочных ранениях.',
      specs: ['ВТОРИЧНОЕ: 9×19 мм', 'МЕДПАКЕТ: IFAK-II', 'ФИКСАЦИЯ: MOLLE']
    },
    '06': {
      code: 'УЗЕЛ 06',
      status: 'ЦЕЛОСТНОСТЬ: ОК',
      title: 'Мембранный костюм биозащиты и защита суставов',
      desc: 'Износостойкий полевой комплект с герметичными манжетами и интегрированными демпферными наколенниками для длительных рейдов, штурма лестничных пролётов и работы в завалах.',
      specs: ['ПРОПИТКА: BIO-SHIELD', 'МОБИЛЬНОСТЬ: ВЫСОКАЯ', 'ИЗНОС: МИНИМАЛЬНЫЙ']
    }
  };

  // 2. БАЗА ДАННЫХ МОДУЛЕЙ ОРУЖИЯ (M4A1 + M203)
  const weaponParts = {
    optic: '<strong>AIMPOINT COMPM4 (M68 CCO):</strong> Коллиматорный прицел закрытого типа для мгновенного наведения в условиях задымления и ближнего городского боя.',
    ris: '<strong>ЦЕВЬЁ KAC RIS + КВАДРАНТНЫЙ ПРИЦЕЛ:</strong> Рельсовый интерфейс с откидной прицельной планкой для точной баллистической наводки подствольного гранатомёта.',
    m203: '<strong>ПОДСТВОЛЬНЫЙ ГРАНАТОМЁТ M203 (40 ММ):</strong> Используется Вэнсом для подавления огневых точек на верхних этажах, отсечения подкреплений и постановки дымовых завес при прикрытии звена.',
    mag: '<strong>БОЕПИТАНИЕ 5.56×45 ММ (STANAG 30):</strong> Бронебойные патроны M855A1 для работы по защищённым целям и мутировавшим носителям в карантинной зоне.'
  };

  // Переключение узлов экипировки
  const hotspots = document.querySelectorAll('.hotspot');
  const nodeTabs = document.querySelectorAll('.node-tab');

  function selectGearNode(nodeId) {
    const data = gearNodes[nodeId];
    if (!data) return;

    hotspots.forEach(h => h.classList.toggle('active', h.dataset.node === nodeId));
    nodeTabs.forEach(t => t.classList.toggle('active', t.dataset.node === nodeId));

    document.getElementById('node-code').textContent = data.code;
    document.getElementById('node-status').textContent = data.status;
    document.getElementById('node-title').textContent = data.title;
    document.getElementById('node-desc').textContent = data.desc;

    const specsContainer = document.getElementById('node-specs');
    specsContainer.innerHTML = data.specs.map(s => `<span>${s}</span>`).join('');
  }

  hotspots.forEach(btn => btn.addEventListener('click', () => selectGearNode(btn.dataset.node)));
  nodeTabs.forEach(btn => btn.addEventListener('click', () => selectGearNode(btn.dataset.node)));

  // Переключение точек на оружии
  const wSpots = document.querySelectorAll('.w-spot');
  const wInfoBox = document.getElementById('weapon-info-box');

  wSpots.forEach(spot => {
    spot.addEventListener('click', () => {
      wSpots.forEach(s => s.classList.remove('active'));
      spot.classList.add('active');
      wInfoBox.innerHTML = weaponParts[spot.dataset.wpart] || '';
    });
  });

  // 3. УПРАВЛЕНИЕ ЗВУКОМ (РАЦИЯ + СТРЕЛЬБА)
  const audioRadio = document.getElementById('audio-radio');
  const audioGunfire = document.getElementById('audio-gunfire');
  const btnAudioToggle = document.getElementById('btn-audio-toggle');
  const btnGunfireToggle = document.getElementById('btn-gunfire-toggle');
  const audioStateText = document.getElementById('audio-state');

  let isAudioPlaying = false;
  let isGunfireEnabled = true;

  audioRadio.volume = 0.55;
  audioGunfire.volume = 0.25; // Стрельба фоном чуть тише, чтобы не перекрывать переговоры рации

  function toggleMasterAudio() {
    if (!isAudioPlaying) {
      audioRadio.play().catch(() => {});
      if (isGunfireEnabled) {
        audioGunfire.play().catch(() => {});
      }
      isAudioPlaying = true;
      btnAudioToggle.classList.add('playing');
      audioStateText.textContent = 'ВКЛ';
    } else {
      audioRadio.pause();
      audioGunfire.pause();
      isAudioPlaying = false;
      btnAudioToggle.classList.remove('playing');
      audioStateText.textContent = 'ВЫКЛ';
    }
  }

  btnAudioToggle.addEventListener('click', toggleMasterAudio);

  btnGunfireToggle.addEventListener('click', () => {
    isGunfireEnabled = !isGunfireEnabled;
    if (isGunfireEnabled) {
      btnGunfireToggle.classList.add('active-sub');
      btnGunfireToggle.textContent = 'БОЙ: ВКЛ';
      if (isAudioPlaying) audioGunfire.play().catch(() => {});
    } else {
      btnGunfireToggle.classList.remove('active-sub');
      btnGunfireToggle.textContent = 'БОЙ: ВЫКЛ';
      audioGunfire.pause();
    }
  });

  // 4. ПЕРЕКЛЮЧЕНИЕ ПОЛЯРНОСТИ ТЕПЛОВИЗОРА AC-130 (WHOT / BHOT)
  const btnFlirToggle = document.getElementById('btn-flir-toggle');
  const hudPolarity = document.getElementById('hud-polarity');

  btnFlirToggle.addEventListener('click', () => {
    const isBhot = document.body.classList.toggle('theme-bhot');
    const mode = isBhot ? 'BHOT' : 'WHOT';
    btnFlirToggle.textContent = `FLIR: ${mode}`;
    hudPolarity.textContent = mode;
  });

  // 5. ЖИВАЯ ТЕЛЕМЕТРИЯ HUD AC-130
  const hudClock = document.getElementById('hud-clock');
  const hudAlt = document.getElementById('hud-alt');
  const hudRng = document.getElementById('hud-rng');

  setInterval(() => {
    const now = new Date();
    hudClock.textContent = now.toTimeString().split(' ')[0];

    const alt = 12520 + Math.floor(Math.random() * 45);
    hudAlt.textContent = alt.toLocaleString('en-US');

    const rng = (4.1 + Math.random() * 0.3).toFixed(1);
    hudRng.textContent = rng;
  }, 1000);

  // 6. ПЛАВНАЯ НАВИГАЦИЯ ПО РАЗДЕЛАМ
  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
