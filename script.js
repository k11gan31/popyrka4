document.addEventListener('DOMContentLoaded', () => {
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

  // Здесь можно легко заменить название, калибр и описания любого модуля вооружения
  const weaponConfig = {
    title: 'ОСНОВНОЙ КОМПЛЕКС: M4A1 SOPMOD + M203',
    caliber: '5.56×45 мм NATO // 40×46 мм',
    parts: {
      optic: '<strong>AIMPOINT COMPM4 (M68 CCO):</strong> Коллиматорный прицел закрытого типа для мгновенного наведения в условиях задымления и ближнего городского боя.',
      ris: '<strong>ЦЕВЬЁ KAC RIS + КВАДРАНТНЫЙ ПРИЦЕЛ:</strong> Рельсовый интерфейс с откидной прицельной планкой для точной баллистической наводки подствольного гранатомёта.',
      m203: '<strong>ПОДСТВОЛЬНЫЙ ГРАНАТОМЁТ M203 (40 ММ):</strong> Используется Вэнсом для подавления огневых точек на верхних этажах, отсечения подкреплений и постановки дымовых завес при прикрытии звена.',
      mag: '<strong>БОЕПИТАНИЕ 5.56×45 ММ (STANAG 30):</strong> Бронебойные патроны M855A1 для работы по защищённым целям и мутировавшим носителям в карантинной зоне.'
    }
  };

  document.getElementById('weapon-title').textContent = weaponConfig.title;
  document.getElementById('weapon-cal').textContent = weaponConfig.caliber;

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
    document.getElementById('node-specs').innerHTML = data.specs.map(s => `<span>${s}</span>`).join('');
  }

  hotspots.forEach(btn => btn.addEventListener('click', () => selectGearNode(btn.dataset.node)));
  nodeTabs.forEach(btn => btn.addEventListener('click', () => selectGearNode(btn.dataset.node)));

  const wSpots = document.querySelectorAll('.w-spot');
  const wInfoBox = document.getElementById('weapon-info-box');

  wSpots.forEach(spot => {
    spot.addEventListener('click', () => {
      wSpots.forEach(s => s.classList.remove('active'));
      spot.classList.add('active');
      wInfoBox.innerHTML = weaponConfig.parts[spot.dataset.wpart] || '';
    });
  });

  const audioRadio = document.getElementById('audio-radio');
  const audioGunfire = document.getElementById('audio-gunfire');
  const btnAudioToggle = document.getElementById('btn-audio-toggle');
  const btnGunfireToggle = document.getElementById('btn-gunfire-toggle');
  const audioStateText = document.getElementById('audio-state');

  let isAudioPlaying = false;
  let isGunfireEnabled = true;

  audioRadio.volume = 0.55;
  audioGunfire.volume = 0.25;

  btnAudioToggle.addEventListener('click', () => {
    if (!isAudioPlaying) {
      audioRadio.play().catch(() => {});
      if (isGunfireEnabled) audioGunfire.play().catch(() => {});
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
  });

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

  const btnFlirToggle = document.getElementById('btn-flir-toggle');
  const hudPolarity = document.getElementById('hud-polarity');

  btnFlirToggle.addEventListener('click', () => {
    const isBhot = document.body.classList.toggle('theme-bhot');
    const mode = isBhot ? 'BHOT' : 'WHOT';
    btnFlirToggle.textContent = `FLIR: ${mode}`;
    hudPolarity.textContent = mode;
  });

  const hudClock = document.getElementById('hud-clock');
  const hudAlt = document.getElementById('hud-alt');
  const hudRng = document.getElementById('hud-rng');

  setInterval(() => {
    const now = new Date();
    hudClock.textContent = now.toTimeString().split(' ')[0];
    hudAlt.textContent = (12520 + Math.floor(Math.random() * 45)).toLocaleString('en-US');
    hudRng.textContent = (4.1 + Math.random() * 0.3).toFixed(1);
  }, 1000);

  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
// 7. ЖИВАЯ АНИМАЦИЯ ПОЖАРОВ, ДЫМА И ОГНЕВЫХ КОНТАКТОВ НА ФОНЕ МАНХЭТТЕНА
  const fxCanvas = document.getElementById('ac130-fx-canvas');
  if (fxCanvas) {
    const ctx = fxCanvas.getContext('2d');
    let width = (fxCanvas.width = window.innerWidth);
    let height = (fxCanvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = fxCanvas.width = window.innerWidth;
      height = fxCanvas.height = window.innerHeight;
    });

    const fireZones = [
      { x: 0.34, y: 0.38, size: 26 },
      { x: 0.51, y: 0.21, size: 32 },
      { x: 0.65, y: 0.32, size: 22 },
      { x: 0.59, y: 0.67, size: 34 },
      { x: 0.71, y: 0.81, size: 28 },
      { x: 0.27, y: 0.62, size: 20 }
    ];

    const smokeParticles = [];
    const tracers = [];

    function spawnSmoke(zone) {
      smokeParticles.push({
        x: zone.x * width + (Math.random() - 0.5) * 18,
        y: zone.y * height + (Math.random() - 0.5) * 12,
        vx: 0.25 + Math.random() * 0.45,
        vy: -0.45 - Math.random() * 0.65,
        radius: 6 + Math.random() * 10,
        alpha: 0.22 + Math.random() * 0.18,
        life: 0,
        maxLife: 140 + Math.random() * 100
      });
    }

    function spawnTracer() {
      const targetZone = fireZones[Math.floor(Math.random() * fireZones.length)];
      const tx = targetZone.x * width + (Math.random() - 0.5) * 90;
      const ty = targetZone.y * height + (Math.random() - 0.5) * 90;
      tracers.push({
        sx: tx - 140 - Math.random() * 120,
        sy: ty - 180 - Math.random() * 120,
        tx,
        ty,
        progress: 0,
        speed: 0.08 + Math.random() * 0.05,
        flash: 0
      });
    }

    let frame = 0;
    function renderAc130Fx() {
      frame++;
      ctx.clearRect(0, 0, width, height);

      fireZones.forEach((zone, idx) => {
        const fx = zone.x * width;
        const fy = zone.y * height;
        const flicker = Math.sin(frame * 0.14 + idx * 1.7) * 5 + Math.cos(frame * 0.27 + idx) * 3;
        const r = Math.max(10, zone.size + flicker);

        const grad = ctx.createRadialGradient(fx, fy, 1, fx, fy, r * 2.2);
        grad.addColorStop(0, 'rgba(255, 250, 235, 0.85)');
        grad.addColorStop(0.3, 'rgba(255, 175, 75, 0.42)');
        grad.addColorStop(0.7, 'rgba(220, 70, 30, 0.14)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fx, fy, r * 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (frame % 4 === 0 && smokeParticles.length < 180) {
          spawnSmoke(zone);
        }
      });

      for (let i = smokeParticles.length - 1; i >= 0; i--) {
        const p = smokeParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.radius += 0.14;
        p.life++;

        const fade = 1 - p.life / p.maxLife;
        if (fade <= 0) {
          smokeParticles.splice(i, 1);
          continue;
        }

        const sGrad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius);
        sGrad.addColorStop(0, `rgba(225, 230, 235, ${p.alpha * fade})`);
        sGrad.addColorStop(1, 'rgba(225, 230, 235, 0)');

        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (Math.random() < 0.025 && tracers.length < 4) {
        spawnTracer();
      }

      for (let i = tracers.length - 1; i >= 0; i--) {
        const t = tracers[i];
        if (t.progress < 1) {
          t.progress += t.speed;
          const cx = t.sx + (t.tx - t.sx) * t.progress;
          const cy = t.sy + (t.ty - t.sy) * t.progress;
          const px = t.sx + (t.tx - t.sx) * Math.max(0, t.progress - 0.25);
          const py = t.sy + (t.ty - t.sy) * Math.max(0, t.progress - 0.25);

          ctx.strokeStyle = 'rgba(255, 245, 200, 0.85)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(cx, cy);
          ctx.stroke();
        } else {
          t.flash += 0.08;
          const fAlpha = Math.max(0, 1 - t.flash);
          if (fAlpha <= 0) {
            tracers.splice(i, 1);
            continue;
          }
          const fGrad = ctx.createRadialGradient(t.tx, t.ty, 1, t.tx, t.ty, 36 * t.flash + 8);
          fGrad.addColorStop(0, `rgba(255, 255, 255, ${fAlpha})`);
          fGrad.addColorStop(0.5, `rgba(255, 190, 90, ${fAlpha * 0.5})`);
          fGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = fGrad;
          ctx.beginPath();
          ctx.arc(t.tx, t.ty, 36 * t.flash + 8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      requestAnimationFrame(renderAc130Fx);
    }

    renderAc130Fx();
  }
});
