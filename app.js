(() => {
  const STORAGE_KEY = 'slide_slayers_v2';

  const RANKS = [
    { minXp: 0, title: 'Coffee-Deprived MS3' },
    { minXp: 300, title: 'Slide Sniffer' },
    { minXp: 800, title: 'H&E Wizard' },
    { minXp: 1500, title: 'Biopsy Assassin' },
    { minXp: 2500, title: 'Pathology Menace' },
    { minXp: 3800, title: 'Robbins Final Boss' }
  ];

  const HIT_QUIPS = [
    'CRIT! Microscope goes brrr 🔬💥',
    'Attending nodded once. High praise. 😎',
    'Pure biopsy sniper behavior 🎯',
    'Robbins himself just smiled 👑',
    'Certified slide whisperer 🧠✨',
    'Zero hesitation. Cold-blooded. 🥶'
  ];

  const MISS_QUIPS = [
    'Oof. The tissue has spoken 💀',
    'Wrong stain, bestie 😬',
    'Boss just laughed in H&E 😈',
    'Plot twist! Lock this pearl in 🧠',
    'Nurse! Need 500mg of Pathology STAT 🚨'
  ];

  const BOSS_TAUNTS = [
    '"Is that a teratoma or are you guessing?"',
    '"My mitotic index is higher than your score!"',
    '"Wait until you see my poorly differentiated phase..."',
    '"You call that a diagnosis?! Look closer!"',
    '"Ouch! Okay that actually hurt..."'
  ];

  const DEFAULT_STATE = {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    solvedTotal: 0,
    sound: true,
    theme: 'dark',
    mastery: {},
    missedIds: [],
    bossesSlain: []
  };

  let state = loadState();
  let selectedWard = 'all';
  let run = null;
  let blitzInterval = null;
  let questionShownAt = 0;

  const $ = (id) => document.getElementById(id);
  const views = {
    dash: $('dashView'),
    arena: $('arenaView'),
    summary: $('summaryView'),
    atlas: $('atlasView')
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Confetti
  const fxCanvas = $('fxCanvas');
  const fxCtx = fxCanvas.getContext('2d');
  let particles = [];
  let fxAnimating = false;

  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeFx);
  resizeFx();

  function launchConfetti(count = 42) {
    const colors = ['#22d3ee', '#8b5cf6', '#10b981', '#f59e0b', '#f43f5e'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 11 - 3,
        size: 5 + Math.random() * 6,
        color: colors[i % colors.length],
        life: 65 + Math.random() * 30
      });
    }
    if (!fxAnimating) {
      fxAnimating = true;
      requestAnimationFrame(stepFx);
    }
  }

  function stepFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter((p) => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.33;
      p.life -= 1;
      fxCtx.globalAlpha = Math.max(0, p.life / 85);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(p.x, p.y, p.size, p.size);
    }
    fxCtx.globalAlpha = 1;
    if (particles.length > 0) requestAnimationFrame(stepFx);
    else fxAnimating = false;
  }

  // Audio Player: Web Audio AudioBuffer decoder (instant playback + 5x boost on 1s clip) with HTMLAudio fallback
  let audioCtx = null;
  let activeSource = null;
  const rawAudioBytes = { hit: null, miss: null };
  const decodedBuffers = { hit: null, miss: null };
  const fallbackClips = {
    hit: new Audio('sounds/correct.m4a?v=3'),
    miss: new Audio('sounds/wrong.m4a?v=3')
  };
  fallbackClips.hit.preload = 'auto';
  fallbackClips.miss.preload = 'auto';

  // Fetch bytes immediately on load (no AudioContext needed yet)
  (function prefetchAudio() {
    fetch('sounds/correct.m4a?v=3').then((r) => r.arrayBuffer()).then((b) => { rawAudioBytes.hit = b; }).catch(() => {});
    fetch('sounds/wrong.m4a?v=3').then((r) => r.arrayBuffer()).then((b) => { rawAudioBytes.miss = b; }).catch(() => {});
  })();

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  async function ensureDecoded(kind) {
    if (decodedBuffers[kind]) return decodedBuffers[kind];
    const ctx = getAudioCtx();
    if (!ctx) return null;
    try {
      if (!rawAudioBytes[kind]) {
        const url = kind === 'hit' ? 'sounds/correct.m4a?v=3' : 'sounds/wrong.m4a?v=3';
        rawAudioBytes[kind] = await fetch(url).then((r) => r.arrayBuffer());
      }
      // Clone slice because decodeAudioData detaches the passed ArrayBuffer
      const copy = rawAudioBytes[kind].slice(0);
      decodedBuffers[kind] = await ctx.decodeAudioData(copy);
      return decodedBuffers[kind];
    } catch {
      return null;
    }
  }

  // Unlock & pre-decode on first pointer/key interaction
  function warmAudioOnGesture() {
    getAudioCtx();
    ensureDecoded('hit');
    ensureDecoded('miss');
  }
  window.addEventListener('pointerdown', warmAudioOnGesture, { once: true });
  window.addEventListener('keydown', warmAudioOnGesture, { once: true });

  function stopClips() {
    if (activeSource) {
      try { activeSource.stop(); } catch {}
      activeSource = null;
    }
    [fallbackClips.hit, fallbackClips.miss].forEach((a) => {
      try { a.pause(); a.currentTime = 0; } catch {}
    });
  }

  function playBuffer(buf, gainAmount) {
    const ctx = getAudioCtx();
    if (!ctx || !buf) return false;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gainNode = ctx.createGain();
    gainNode.gain.value = gainAmount;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -4;
    limiter.knee.value = 10;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.12;
    src.connect(gainNode);
    gainNode.connect(limiter);
    limiter.connect(ctx.destination);
    activeSource = src;
    src.start(0);
    return true;
  }

  function sfx(type) {
    if (!state.sound) return;
    if (type === 'hit' || type === 'miss') {
      stopClips();
      const gainAmount = type === 'hit' ? 5.0 : 1.15;
      if (decodedBuffers[type]) {
        playBuffer(decodedBuffers[type], gainAmount);
        return;
      }
      // Play fallback immediately while decoding in background for next clicks
      fallbackClips[type].volume = 1.0;
      fallbackClips[type].play().catch(() => {});
      ensureDecoded(type);
      return;
    }
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'victory') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, t);
        osc.frequency.setValueAtTime(659.25, t + 0.08);
        osc.frequency.setValueAtTime(783.99, t + 0.16);
        osc.frequency.setValueAtTime(1046.5, t + 0.25);
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
        osc.start(t); osc.stop(t + 0.49);
      }
    } catch {
      // Ignore audio blocks
    }
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._id);
    showToast._id = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function getRank(xp) {
    let r = RANKS[0].title;
    for (const item of RANKS) if (xp >= item.minXp) r = item.title;
    return r;
  }

  function getMult(streak) {
    if (streak >= 12) return 4;
    if (streak >= 8) return 3;
    if (streak >= 5) return 2;
    if (streak >= 3) return 1.5;
    return 1;
  }

  function getMastery(id) {
    return state.mastery[id] || 0;
  }

  function masteryBadge(score) {
    if (score >= 80) return { cls: 'm-done', text: `Slain ${score}%` };
    if (score > 0) return { cls: 'm-learn', text: `Warm ${score}%` };
    return { cls: 'm-new', text: 'Fresh' };
  }

  function switchView(name) {
    clearInterval(blitzInterval);
    document.body.classList.remove('fever');
    Object.values(views).forEach((v) => v.classList.remove('active'));
    views[name].classList.add('active');
    window.scrollTo(0, 0);
    if (name === 'dash') renderDashboard();
  }

  function updateHud() {
    $('rankTitle').textContent = getRank(state.xp);
    $('xpVal').textContent = `${state.xp} XP`;
    $('streakVal').textContent = state.streak;
    $('multVal').textContent = `${getMult(state.streak)}x`;

    const mastered = QUESTIONS.filter((q) => getMastery(q.id) >= 80).length;
    const pct = Math.round(QUESTIONS.reduce((s, q) => s + getMastery(q.id), 0) / QUESTIONS.length);

    $('masteryPct').textContent = `${pct}%`;
    $('ringNum').textContent = `${mastered}/${QUESTIONS.length}`;
    $('bestStreakEl').textContent = state.bestStreak;
    $('bossKillsEl').textContent = `${state.bossesSlain.length}/5`;
    $('casesSolvedEl').textContent = state.solvedTotal;

    const circ = 2 * Math.PI * 54;
    $('ringFill').style.strokeDashoffset = (circ - (pct / 100) * circ).toFixed(2);

    const rescueBtn = $('rescueBtn');
    if (state.missedIds.length > 0) {
      rescueBtn.classList.remove('hidden');
      $('missedCount').textContent = state.missedIds.length;
    } else {
      rescueBtn.classList.add('hidden');
    }
  }

  function renderDashboard() {
    updateHud();
    const grid = $('wardsGrid');
    grid.innerHTML = '';

    for (const w of WARDS) {
      const qs = w.id === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.ward === w.id);
      const pct = Math.round(qs.reduce((s, q) => s + getMastery(q.id), 0) / qs.length);
      const slain = w.id !== 'all' && state.bossesSlain.includes(w.id);

      const btn = document.createElement('button');
      btn.className = `ward-card ${selectedWard === w.id ? 'selected' : ''}`;
      btn.innerHTML = `
        <div class="ward-top">
          <span>${w.icon} ${esc(w.name)}</span>
          <span>${slain ? '🏆' : ''}</span>
        </div>
        <div class="ward-sub"><span>${qs.length} Qs</span><span>${pct}%</span></div>
        <div class="ward-bar"><div style="width:${pct}%"></div></div>
      `;
      btn.addEventListener('click', () => {
        selectedWard = w.id;
        renderDashboard();
      });
      grid.appendChild(btn);
    }
  }

  function startArena(mode, customIds = null) {
    if (mode === 'atlas') {
      openAtlas();
      return;
    }

    const basePool = customIds && customIds.length
      ? QUESTIONS.filter((q) => customIds.includes(q.id))
      : (selectedWard === 'all' ? [...QUESTIONS] : QUESTIONS.filter((q) => q.ward === selectedWard));

    const missedSet = new Set(state.missedIds);
    const deck = [
      ...shuffle(basePool.filter((q) => missedSet.has(q.id))),
      ...shuffle(basePool.filter((q) => !missedSet.has(q.id) && getMastery(q.id) < 80)),
      ...shuffle(basePool.filter((q) => !missedSet.has(q.id) && getMastery(q.id) >= 80))
    ];

    const wardObj = WARDS.find((w) => w.id === selectedWard) || WARDS[0];
    const modeNames = {
      boss: 'Boss Rush',
      blitz: '60s Blitz',
      detective: 'Buzzword Hunt',
      survival: 'Sudden Death',
      flash: 'Flash Slap'
    };

    const maxBossHp = deck.length * 100;

    run = {
      mode,
      wardId: selectedWard,
      wardObj,
      deck,
      idx: 0,
      correct: 0,
      attempted: 0,
      xpEarned: 0,
      peakStreak: 0,
      scoreOrDmg: 0,
      shields: mode === 'survival' ? 1 : (mode === 'boss' ? 4 : 99),
      maxBossHp,
      bossHp: maxBossHp,
      blitzTime: 60,
      missedInRun: [],
      customIds,
      awaitingNext: false,
      fiftyCharges: 2
    };

    $('modeTag').textContent = modeNames[mode] || mode;
    $('wardTag').textContent = customIds ? 'Revenge' : wardObj.name;

    if (mode === 'boss') {
      $('bossPanel').classList.remove('hidden');
      $('bossAvatar').textContent = wardObj.bossIcon;
      $('bossName').textContent = wardObj.boss;
      $('bossTaunt').textContent = pick(BOSS_TAUNTS);
      updateBossBar();
    } else {
      $('bossPanel').classList.add('hidden');
    }

    switchView('arena');
    renderArenaHud();
    if (mode === 'blitz') startBlitzTimer();
    renderQuestion();
  }

  function updateBossBar(dmgHit = 0) {
    if (!run || run.mode !== 'boss') return;
    const pct = Math.max(0, Math.round((run.bossHp / run.maxBossHp) * 100));
    $('bossHpText').textContent = `${Math.max(0, run.bossHp)} / ${run.maxBossHp} HP`;
    $('bossFill').style.width = `${pct}%`;

    const av = $('bossAvatar');
    if (pct <= 0) av.textContent = '💀';
    else if (pct <= 40) av.textContent = '😵';
    else av.textContent = run.wardObj.bossIcon;

    if (dmgHit > 0) {
      av.classList.remove('hit');
      void av.offsetWidth;
      av.classList.add('hit');
      const fl = $('dmgFloat');
      fl.textContent = `-${dmgHit} CRIT!`;
      fl.classList.remove('hidden');
      fl.style.animation = 'none';
      void fl.offsetWidth;
      fl.style.animation = '';
      $('bossTaunt').textContent = pct <= 35 ? '"Okay chill!! Put the microscope down!!"' : pick(BOSS_TAUNTS);
    }
  }

  function renderArenaHud() {
    const hud = $('arenaRightHud');
    if (!run) return;
    if (run.mode === 'blitz') {
      hud.innerHTML = `<span class="timer-badge ${run.blitzTime <= 12 ? 'urgent' : ''}" id="blitzClock">⏱ ${run.blitzTime}s</span>`;
    } else if (run.mode === 'boss' || run.mode === 'survival') {
      const maxS = run.mode === 'survival' ? 1 : 4;
      hud.textContent = '🛡️'.repeat(run.shields) + '💥'.repeat(Math.max(0, maxS - run.shields));
    } else {
      hud.textContent = '';
    }
  }

  function startBlitzTimer() {
    clearInterval(blitzInterval);
    blitzInterval = setInterval(() => {
      if (!run || run.mode !== 'blitz') return;
      run.blitzTime -= 1;
      const clock = $('blitzClock');
      if (clock) {
        clock.textContent = `⏱ ${run.blitzTime}s`;
        clock.classList.toggle('urgent', run.blitzTime <= 12);
      }
      if (run.blitzTime <= 0) {
        clearInterval(blitzInterval);
        showToast('⏱ Time Up!');
        endArena();
      }
    }, 1000);
  }

  function recordResult(q, isCorrect) {
    const prev = getMastery(q.id);
    const speedSec = (Date.now() - questionShownAt) / 1000;
    const fastBonus = speedSec <= 7 ? 10 : 0;
    let gained = 0;

    run.attempted += 1;

    if (isCorrect) {
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      if (state.streak > run.peakStreak) run.peakStreak = state.streak;

      const mult = getMult(state.streak);
      const base = run.mode === 'survival' ? 40 : 25;
      gained = Math.round((base + fastBonus) * mult);

      state.mastery[q.id] = Math.min(100, prev + (prev === 0 ? 50 : 35));
      state.missedIds = state.missedIds.filter((id) => id !== q.id);

      run.correct += 1;
      const dmg = Math.round((100 + fastBonus * 3) * mult);
      run.scoreOrDmg += dmg;

      if (run.mode === 'boss') {
        run.bossHp = Math.max(0, run.bossHp - 100);
        updateBossBar(dmg);
      }
      if (run.mode === 'blitz') {
        run.blitzTime += 4;
        renderArenaHud();
        document.body.classList.toggle('fever', state.streak >= 5);
      }
      if (state.streak === 5) {
        launchConfetti(42);
        showToast('🔥 FEVER MODE! 5x Streak — Robbins is shaking!');
      } else if (state.streak > 5 && state.streak % 5 === 0) {
        launchConfetti(45);
        showToast(`⚡ ${state.streak} IN A ROW! Unstoppable!`);
      }
      sfx('hit');
    } else {
      state.streak = 0;
      gained = 5;
      state.mastery[q.id] = Math.max(10, prev - 25);
      if (!state.missedIds.includes(q.id)) state.missedIds.push(q.id);
      run.missedInRun.push(q.id);
      if (run.mode === 'boss' || run.mode === 'survival') {
        run.shields = Math.max(0, run.shields - 1);
        renderArenaHud();
      }
      document.body.classList.remove('fever');
      sfx('miss');
    }

    state.xp += gained;
    state.solvedTotal += 1;
    run.xpEarned += gained;
    saveState();
    updateHud();
    return gained;
  }

  function highlightBuzzword(text, buzz, active) {
    if (!active || !buzz) return esc(text);
    const idx = text.toLowerCase().indexOf(buzz.toLowerCase());
    if (idx === -1) return esc(text);
    return `${esc(text.slice(0, idx))}<span class="buzz-highlight">${esc(text.slice(idx, idx + buzz.length))}</span>${esc(text.slice(idx + buzz.length))}`;
  }

  function nextCase() {
    if (!run) return;
    run.idx += 1;
    run.awaitingNext = false;

    const failedOut = (run.mode === 'boss' || run.mode === 'survival') && run.shields === 0;
    if (failedOut || run.idx >= run.deck.length) endArena();
    else renderQuestion();
  }

  function renderQuestion() {
    const q = run.deck[run.idx];
    questionShownAt = Date.now();
    $('progressTag').textContent = `${run.idx + 1} / ${run.deck.length}`;
    $('runFill').style.width = `${(run.idx / run.deck.length) * 100}%`;

    if (run.mode === 'flash') {
      renderFlashCard(q);
      return;
    }

    const shuffledOpts = shuffle(q.opts.map((label, i) => ({ label, isCorrect: i === q.ans })));
    const m = masteryBadge(getMastery(q.id));
    const wardObj = WARDS.find((w) => w.id === q.ward);

    const mount = $('stageMount');
    mount.innerHTML = `
      <div class="case-card">
        <div class="case-head">
          <div style="display:flex;gap:0.45rem;align-items:center;">
            <span class="q-badge">${q.id}</span>
            <span class="pill pill-dim">${wardObj ? wardObj.icon + ' ' + esc(wardObj.name) : ''}</span>
          </div>
          <span class="m-badge ${m.cls}">${m.text}</span>
        </div>

        <div class="stem-text" id="stemBox">${esc(q.q)}</div>

        <div class="powerups-row">
          <button type="button" class="pwr-btn" id="clueBtn">💡 Buzzword (Space)</button>
          <button type="button" class="pwr-btn" id="fiftyBtn" ${run.fiftyCharges <= 0 ? 'disabled' : ''}>📞 Phone Attending 50/50 (${run.fiftyCharges})</button>
        </div>

        <div class="opts-grid">
          ${shuffledOpts.map((o, idx) => `
            <button type="button" class="opt-btn" data-opt="${idx}">
              <span class="opt-num">${idx + 1}</span>
              <span>${esc(o.label)}</span>
            </button>
          `).join('')}
        </div>

        <div id="pearlMount"></div>
      </div>
    `;

    const optBtns = [...mount.querySelectorAll('.opt-btn')];

    $('clueBtn').addEventListener('click', () => {
      $('stemBox').innerHTML = highlightBuzzword(q.q, q.buzz, true);
      $('clueBtn').disabled = true;
      showToast(`🔍 Clue: ${q.buzz}`);
    });

    $('fiftyBtn').addEventListener('click', () => {
      if (run.fiftyCharges <= 0 || run.awaitingNext) return;
      const wrongIndices = shuffledOpts
        .map((o, idx) => (!o.isCorrect && !optBtns[idx].disabled ? idx : -1))
        .filter((i) => i !== -1);
      const toZap = shuffle(wrongIndices).slice(0, Math.min(2, wrongIndices.length));
      if (toZap.length === 0) return;
      run.fiftyCharges -= 1;
      toZap.forEach((i) => {
        optBtns[i].disabled = true;
        optBtns[i].classList.add('eliminated');
      });
      $('fiftyBtn').textContent = `📞 Phone Attending 50/50 (${run.fiftyCharges})`;
      $('fiftyBtn').disabled = true;
      showToast('📞 Attending: "Definitely not those two!"');
    });

    optBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (run.awaitingNext) return;
        run.awaitingNext = true;

        optBtns.forEach((b, j) => {
          b.disabled = true;
          if (shuffledOpts[j].isCorrect) b.classList.add('correct');
        });
        $('clueBtn').disabled = true;
        $('fiftyBtn').disabled = true;

        const ok = shuffledOpts[idx].isCorrect;
        if (!ok) btn.classList.add('wrong');
        $('stemBox').innerHTML = highlightBuzzword(q.q, q.buzz, true);

        const xp = recordResult(q, ok);
        const quip = ok ? pick(HIT_QUIPS) : pick(MISS_QUIPS);

        $('pearlMount').innerHTML = `
          <div class="pearl-box ${ok ? 'good' : 'bad'}">
            <strong>${ok ? `${quip} (+${xp} XP)` : quip}</strong>
            <div class="pearl-text">${esc(q.pearl)}</div>
          </div>
          <div class="stage-foot">
            <button type="button" class="btn btn-neon" id="nextCaseBtn">Next Slide →</button>
          </div>
        `;
        $('nextCaseBtn').addEventListener('click', nextCase);
      });
    });
  }

  function renderFlashCard(q) {
    let flipped = false;
    const m = masteryBadge(getMastery(q.id));
    const mount = $('stageMount');

    function draw() {
      mount.innerHTML = `
        <div class="case-card">
          <div class="case-head">
            <span class="q-badge">${q.id}</span>
            <span class="m-badge ${m.cls}">${m.text}</span>
          </div>
          <div class="fc-box" id="fcBox">
            ${!flipped
              ? `<div class="stem-text" style="margin-bottom:0.5rem;">${esc(q.q)}</div>
                 <div class="muted">👆 Tap or Space to flip</div>`
              : `<div>
                   <h3 style="color:var(--good);font-size:1.25rem;margin-bottom:0.55rem;">✓ ${esc(q.opts[q.ans])}</h3>
                   <div class="pearl-text">${esc(q.pearl)}</div>
                 </div>`
            }
          </div>
          <div class="stage-foot">
            <button type="button" class="btn btn-bad" id="fcMiss">Forgot 😬</button>
            <button type="button" class="btn btn-good" id="fcHit">Easy 😎</button>
          </div>
        </div>
      `;
      $('fcBox').addEventListener('click', () => { flipped = !flipped; draw(); });
      $('fcMiss').addEventListener('click', () => { recordResult(q, false); nextCase(); });
      $('fcHit').addEventListener('click', () => { recordResult(q, true); nextCase(); });
    }
    draw();
  }

  function endArena() {
    clearInterval(blitzInterval);
    document.body.classList.remove('fever');

    const acc = run.attempted > 0 ? Math.round((run.correct / run.attempted) * 100) : 0;
    const defeated = (run.mode === 'boss' || run.mode === 'survival') && run.shields === 0;

    if (!defeated && run.mode === 'boss' && run.wardId !== 'all' && !run.customIds) {
      if (!state.bossesSlain.includes(run.wardId)) {
        state.bossesSlain.push(run.wardId);
        saveState();
      }
      launchConfetti(65);
      sfx('victory');
    } else if (acc >= 75) {
      launchConfetti(42);
      sfx('victory');
    }

    $('sumIcon').textContent = defeated ? '💀' : acc >= 85 ? '🏆' : '⚔️';
    $('sumHeading').textContent = defeated
      ? (run.mode === 'survival' ? 'Flatlined! (1 HP Mode)' : 'Boss Wiped You! Run It Back!')
      : 'Slides Slain!';
    $('sumSub').textContent = `${run.correct} / ${run.attempted} diagnosed`;
    $('sumAcc').textContent = `${acc}%`;
    $('sumXp').textContent = `+${run.xpEarned}`;
    $('sumStreak').textContent = run.peakStreak;
    $('sumDmg').textContent = run.scoreOrDmg;

    const uniqueWrong = [...new Set(run.missedInRun)];
    const missedSec = $('missedSection');
    const retryBtn = $('retryWrongBtn');

    if (uniqueWrong.length > 0) {
      missedSec.classList.remove('hidden');
      retryBtn.classList.remove('hidden');
      $('missedList').innerHTML = uniqueWrong.map((id) => {
        const q = QUESTIONS.find((item) => item.id === id);
        return `
          <div class="missed-card">
            <strong>${q.id}.</strong> ${esc(q.q)}
            <div style="margin-top:0.4rem;color:var(--good);font-weight:700;">✓ ${esc(q.opts[q.ans])}</div>
            <div class="muted" style="margin-top:0.2rem;">${esc(q.pearl)}</div>
          </div>
        `;
      }).join('');
    } else {
      missedSec.classList.add('hidden');
      retryBtn.classList.add('hidden');
    }

    switchView('summary');
  }

  function openAtlas() {
    $('atlasWard').innerHTML = WARDS.map((w) => `<option value="${w.id}">${esc(w.name)}</option>`).join('');
    $('atlasWard').value = selectedWard;
    $('atlasSearch').value = '';
    $('atlasFilter').value = 'all';
    renderAtlas();
    switchView('atlas');
  }

  function renderAtlas() {
    const qStr = $('atlasSearch').value.trim().toLowerCase();
    const wId = $('atlasWard').value;
    const mFilter = $('atlasFilter').value;
    const missedSet = new Set(state.missedIds);

    const items = QUESTIONS.filter((q) => {
      if (wId !== 'all' && q.ward !== wId) return false;
      const m = getMastery(q.id);
      if (mFilter === 'missed' && !missedSet.has(q.id)) return false;
      if (mFilter === 'unmastered' && m >= 80) return false;
      if (mFilter === 'mastered' && m < 80) return false;
      if (!qStr) return true;
      return (
        q.id.toLowerCase().includes(qStr) ||
        q.q.toLowerCase().includes(qStr) ||
        q.opts[q.ans].toLowerCase().includes(qStr) ||
        q.pearl.toLowerCase().includes(qStr)
      );
    });

    $('atlasList').innerHTML = items.length
      ? items.map((q) => {
          const mb = masteryBadge(getMastery(q.id));
          return `
            <article class="atlas-item">
              <div class="case-head">
                <span class="q-badge">${q.id}</span>
                <span class="m-badge ${mb.cls}">${mb.text}</span>
              </div>
              <p style="font-weight:600;margin-bottom:0.5rem;">${highlightBuzzword(q.q, q.buzz, true)}</p>
              <div style="color:var(--good);font-weight:700;margin-bottom:0.3rem;">✓ ${esc(q.opts[q.ans])}</div>
              <div class="muted">${esc(q.pearl)}</div>
            </article>
          `;
        }).join('')
      : `<div class="case-card muted">Nothing matched.</div>`;
  }

  function initPrefs() {
    document.body.classList.toggle('light', state.theme === 'light');
    $('themeBtn').textContent = state.theme === 'light' ? '🌙' : '☀️';
    $('soundBtn').textContent = state.sound ? '🔊' : '🔇';
  }

  $('themeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    initPrefs();
  });

  $('soundBtn').addEventListener('click', () => {
    state.sound = !state.sound;
    saveState();
    initPrefs();
    if (state.sound) sfx('hit');
  });

  $('homeBtn').addEventListener('click', () => switchView('dash'));
  $('exitArenaBtn').addEventListener('click', () => switchView('dash'));
  $('sumDashBtn').addEventListener('click', () => switchView('dash'));
  $('atlasBackBtn').addEventListener('click', () => switchView('dash'));

  $('smartPlayBtn').addEventListener('click', () => startArena('boss'));
  $('quickBlitzBtn').addEventListener('click', () => startArena('blitz'));
  $('rescueBtn').addEventListener('click', () => startArena('boss', [...state.missedIds]));

  document.querySelectorAll('.arena-card').forEach((card) => {
    card.addEventListener('click', () => startArena(card.dataset.mode));
  });

  $('replayBtn').addEventListener('click', () => {
    if (run) startArena(run.mode, run.customIds);
  });
  $('retryWrongBtn').addEventListener('click', () => {
    if (run && run.missedInRun.length) startArena('boss', [...new Set(run.missedInRun)]);
  });

  $('resetBtn').addEventListener('click', () => {
    if (confirm('Wipe all XP, streaks, and Boss trophies?')) {
      const keepTheme = state.theme;
      const keepSound = state.sound;
      state = structuredClone(DEFAULT_STATE);
      state.theme = keepTheme;
      state.sound = keepSound;
      saveState();
      renderDashboard();
      showToast('Fresh save ready!');
    }
  });

  $('atlasSearch').addEventListener('input', renderAtlas);
  $('atlasWard').addEventListener('change', renderAtlas);
  $('atlasFilter').addEventListener('change', renderAtlas);

  document.addEventListener('keydown', (e) => {
    if (!views.arena.classList.contains('active')) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

    if (['1', '2', '3', '4', '5', '6'].includes(e.key)) {
      const btn = document.querySelectorAll('.opt-btn')[Number(e.key) - 1];
      if (btn && !btn.disabled) btn.click();
    } else if (e.key === 'Enter') {
      const nextBtn = $('nextCaseBtn');
      if (nextBtn) nextBtn.click();
    } else if (e.key === ' ') {
      const fc = $('fcBox');
      const clue = $('clueBtn');
      if (fc) { e.preventDefault(); fc.click(); }
      else if (clue && !clue.disabled) { e.preventDefault(); clue.click(); }
    }
  });

  initPrefs();
  renderDashboard();
})();
