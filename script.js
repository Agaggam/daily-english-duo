/* Daily English Duo — Main Application Logic
 * Features:
 * - Strict Non-Repetition Daily Material Engine & Global Deduplication Guard
 * - Two Independent Learners (Orang 1 & Orang 2) with Turn-Based Practice & Conversation
 * - Spaced Repetition System (1, 3, 7, 14, 30 days) separated from New Material
 * - Mini Quiz, Weekly Evaluation (every 7 days), Evaluation-Based Level Up
 * - LocalStorage Persistence (try/catch safe) + Export / Import / Reset Modal
 * - Web Speech API (American English en-US)
 * - Chart.js Progress Visualizations
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'daily_english_duo_state_v1';

  const ICONS = {
    volume: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    check: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    circle: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>',
    alert: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    download: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    upload: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    mic: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
    stop: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    cloud: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    trash: '<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>'
  };

  // From Uiverse.io by barisdogansutcu - https://uiverse.io/barisdogansutcu/big-moose-69
  // MIT License, Copyright (c) barisdogansutcu (Barış Doğan Sütçü)
  function renderAmongQuizBtn(playText, nowText, attrs) {
    return `
      <button class="among-quiz-btn" ${attrs}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
          <rect width="36" height="36" x="0" y="0" fill="#fdd835"></rect>
          <path fill="#e53935" d="M38.67,42H11.52C11.27,40.62,11,38.57,11,36c0-5,0-11,0-11s1.44-7.39,3.22-9.59 c1.67-2.06,2.76-3.48,6.78-4.41c3-0.7,7.13-0.23,9,1c2.15,1.42,3.37,6.67,3.81,11.29c1.49-0.3,5.21,0.2,5.5,1.28 C40.89,30.29,39.48,38.31,38.67,42z"></path>
          <path fill="#b71c1c" d="M39.02,42H11.99c-0.22-2.67-0.48-7.05-0.49-12.72c0.83,4.18,1.63,9.59,6.98,9.79 c3.48,0.12,8.27,0.55,9.83-2.45c1.57-3,3.72-8.95,3.51-15.62c-0.19-5.84-1.75-8.2-2.13-8.7c0.59,0.66,3.74,4.49,4.01,11.7 c0.03,0.83,0.06,1.72,0.08,2.66c4.21-0.15,5.93,1.5,6.07,2.35C40.68,33.85,39.8,38.9,39.02,42z"></path>
          <path fill="#212121" d="M35,27.17c0,3.67-0.28,11.2-0.42,14.83h-2C32.72,38.42,33,30.83,33,27.17 c0-5.54-1.46-12.65-3.55-14.02c-1.65-1.08-5.49-1.48-8.23-0.85c-3.62,0.83-4.57,1.99-6.14,3.92L15,16.32 c-1.31,1.6-2.59,6.92-3,8.96v10.8c0,2.58,0.28,4.61,0.54,5.92H10.5c-0.25-1.41-0.5-3.42-0.5-5.92l0.02-11.09 c0.15-0.77,1.55-7.63,3.43-9.94l0.08-0.09c1.65-2.03,2.96-3.63,7.25-4.61c3.28-0.76,7.67-0.25,9.77,1.13 C33.79,13.6,35,22.23,35,27.17z"></path>
          <path fill="#01579b" d="M17.165,17.283c5.217-0.055,9.391,0.283,9,6.011c-0.391,5.728-8.478,5.533-9.391,5.337 c-0.913-0.196-7.826-0.043-7.696-5.337C9.209,18,13.645,17.32,17.165,17.283z"></path>
          <path fill="#212121" d="M40.739,37.38c-0.28,1.99-0.69,3.53-1.22,4.62h-2.43c0.25-0.19,1.13-1.11,1.67-4.9 c0.57-4-0.23-11.79-0.93-12.78c-0.4-0.4-2.63-0.8-4.37-0.89l0.1-1.99c1.04,0.05,4.53,0.31,5.71,1.49 C40.689,24.36,41.289,33.53,40.739,37.38z"></path>
          <path fill="#81d4fa" d="M10.154,20.201c0.261,2.059-0.196,3.351,2.543,3.546s8.076,1.022,9.402-0.554 c1.326-1.576,1.75-4.365-0.891-5.267C19.336,17.287,12.959,16.251,10.154,20.201z"></path>
          <path fill="#212121" d="M17.615,29.677c-0.502,0-0.873-0.03-1.052-0.069c-0.086-0.019-0.236-0.035-0.434-0.06 c-5.344-0.679-8.053-2.784-8.052-6.255c0.001-2.698,1.17-7.238,8.986-7.32l0.181-0.002c3.444-0.038,6.414-0.068,8.272,1.818 c1.173,1.191,1.712,3,1.647,5.53c-0.044,1.688-0.785,3.147-2.144,4.217C22.785,29.296,19.388,29.677,17.615,29.677z M17.086,17.973 c-7.006,0.074-7.008,4.023-7.008,5.321c-0.001,3.109,3.598,3.926,6.305,4.27c0.273,0.035,0.48,0.063,0.601,0.089 c0.563,0.101,4.68,0.035,6.855-1.732c0.865-0.702,1.299-1.57,1.326-2.653c0.051-1.958-0.301-3.291-1.073-4.075 c-1.262-1.281-3.834-1.255-6.825-1.222L17.086,17.973z"></path>
          <path fill="#e1f5fe" d="M15.078,19.043c1.957-0.326,5.122-0.529,4.435,1.304c-0.489,1.304-7.185,2.185-7.185,0.652 C12.328,19.467,15.078,19.043,15.078,19.043z"></path>
        </svg>
        <span class="now">${esc(nowText)}</span>
        <span class="play">${esc(playText)}</span>
      </button>
    `;
  }

  // From Uiverse.io by Javierrocadev - https://uiverse.io/Javierrocadev/nasty-jellyfish-18
  // MIT License, Copyright (c) Javierrocadev (Javier Roca)
  function renderUiverseSelect(id, optionsHtml, ariaLabel) {
    return `
      <div class="uiverse-select-wrap">
        <svg class="uiverse-select-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <path stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none" d="M60.7,53.6,50,64.3m0,0L39.3,53.6M50,64.3V35.7m0,46.4A32.1,32.1,0,1,1,82.1,50,32.1,32.1,0,0,1,50,82.1Z"></path>
        </svg>
        <select class="uiverse-select" id="${esc(id)}" aria-label="${esc(ariaLabel)}">
          ${optionsHtml}
        </select>
      </div>
    `;
  }

  const VIEW_META = {
    dashboard: { title: 'Dashboard', subtitle: 'Ringkasan progres harian, status level, dan perbandingan Fadil & Nana' },
    daily: { title: 'Daily Learning', subtitle: 'Alur belajar harian tanpa pengulangan materi antarhari' },
    vocabulary: { title: 'Vocabulary', subtitle: '10–12 kosakata American English baru setiap hari dengan audio pengucapan' },
    sentences: { title: 'Daily Sentences', subtitle: 'Hafalan kalimat sehari-hari & dialog dua orang (materi baru setiap 2 hari)' },
    practice: { title: 'Practice', subtitle: 'Latihan Vocabulary, Grammar, Translation, dan Mode Bergantian Berdua' },
    conversation: { title: 'Conversation', subtitle: 'Simulasi percakapan interaktif Fadil & Nana dengan koreksi otomatis' },
    review: { title: 'Review & Spaced Repetition', subtitle: 'Pengulangan berkala (1, 3, 7, 14, 30 hari) — tidak dihitung sebagai materi baru' },
    quiz: { title: 'Mini Quiz', subtitle: 'Kuis harian campuran dengan skor, pembahasan, dan rekomendasi review' },
    evaluation: { title: 'Weekly Evaluation', subtitle: 'Evaluasi komprehensif setiap 7 hari sebagai syarat kenaikan level' },
    progress: { title: 'Progress', subtitle: 'Grafik perkembangan dan riwayat lengkap Fadil & Nana' },
    settings: { title: 'Settings', subtitle: 'Profil peserta, audio, backup data, reset, dan manajer kurikulum Day 22–100+' }
  };

  // ==================== DEFAULT STATE ====================
  function createLearner(id, defaultName) {
    return {
      id: id,
      name: defaultName,
      level: 'Beginner',
      completedDays: [],
      vocabProgress: {}, // wordKey -> { word, day, mastered, srsStage, nextReviewDay, wrongCount, lastReviewedDay }
      quizHistory: [],   // { day, score, correct, total, date, missedWords }
      practiceHistory: [], // { day, type, score, total, date }
      weeklyEvals: [],   // { week, score, breakdown, promotedTo, date }
      dailySteps: {},    // day -> { vocab: bool, sentences: bool, practice: bool, quiz: bool }
      practiceProgress: {} // day -> { vocab: { idx, correct, done }, grammar: ..., translation: ... }
    };
  }

  function createDefaultState() {
    return {
      currentDay: 1,
      viewingDay: 1,
      activeView: 'dashboard',
      activeLearner: 'p1',
      learners: {
        p1: createLearner('p1', 'Fadil'),
        p2: createLearner('p2', 'Nana')
      },
      pins: { p1: '1111', p2: '2222' },
      conversations: {},
      duoSessions: {},
      customDays: [],
      settings: {
        speechRate: 0.95,
        voiceName: ''
      }
    };
  }

  let state = loadState();

  // Ephemeral UI state (not persisted)
  const ui = {
    vocabFilter: 'today', // 'today' | 'all'
    vocabSearch: '',
    practiceTab: 'vocab', // 'vocab' | 'grammar' | 'translation' | 'duo'
    practiceIndex: 0,
    practiceOrderSelected: [],
    practiceFeedback: null,
    duoTurn: 'p1',
    duoScore: { p1: 0, p2: 0, total: 0 },
    duoIdx: 0,
    duoFeedback: null,
    convTurnIdx: 0,
    convLog: [],
    convFeedback: null,
    reviewTab: 'session', // 'session' | 'due' | 'mastered'
    reviewFlipped: false,
    reviewIdx: 0,
    quizState: null,      // { day, learnerId, questions, answers, submitted, orderState }
    evalState: null,      // { week, learnerId, questions, answers, submitted }
    speechActiveKey: null,
    speechResults: {},
    charts: {}
  };

  // ==================== STORAGE (TRY/CATCH SAFE) ====================
  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      const loaded = {
        ...base,
        ...parsed,
        learners: {
          p1: { ...base.learners.p1, ...(parsed.learners && parsed.learners.p1 ? parsed.learners.p1 : {}), name: (parsed.learners && parsed.learners.p1 && parsed.learners.p1.name && parsed.learners.p1.name !== 'Orang 1') ? parsed.learners.p1.name : 'Fadil' },
          p2: { ...base.learners.p2, ...(parsed.learners && parsed.learners.p2 ? parsed.learners.p2 : {}), name: (parsed.learners && parsed.learners.p2 && parsed.learners.p2.name && parsed.learners.p2.name !== 'Orang 2') ? parsed.learners.p2.name : 'Nana' }
        },
        pins: { ...base.pins, ...(parsed.pins || {}) },
        conversations: parsed.conversations || {},
        duoSessions: parsed.duoSessions || {},
        settings: { ...base.settings, ...(parsed.settings || {}) },
        customDays: Array.isArray(parsed.customDays) ? parsed.customDays : []
      };
      reconcileAllCompletedDays(loaded);
      return loaded;
    } catch (e) {
      return createDefaultState();
    }
  }

  const SYNC_CFG_KEY = 'daily_english_duo_sync_cfg_v1';
  const SESSION_KEY = 'daily_english_duo_session_v1';
  let authSelectedAccount = 'p1';

  function getLoggedInAccount() {
    try {
      const val = window.localStorage.getItem(SESSION_KEY);
      return (val === 'p1' || val === 'p2') ? val : null;
    } catch (e) {
      return null;
    }
  }

  function setLoggedInAccount(pid) {
    try {
      if (pid) window.localStorage.setItem(SESSION_KEY, pid);
      else window.localStorage.removeItem(SESSION_KEY);
    } catch (e) { }
  }

  function openAuthScreen() {
    const screen = document.getElementById('authScreen');
    if (!screen) return;
    document.getElementById('authNameP1').textContent = state.learners.p1.name;
    document.getElementById('authNameP2').textContent = state.learners.p2.name;
    document.getElementById('authAvatarP1').textContent = (state.learners.p1.name || 'F').charAt(0).toUpperCase();
    document.getElementById('authAvatarP2').textContent = (state.learners.p2.name || 'N').charAt(0).toUpperCase();
    selectAuthAccount(authSelectedAccount);
    document.getElementById('authPinInput').value = '';
    document.getElementById('authErrorMsg').textContent = '';
    screen.classList.add('open');
  }

  function selectAuthAccount(pid) {
    authSelectedAccount = pid === 'p2' ? 'p2' : 'p1';
    const p1Btn = document.getElementById('authPickP1');
    const p2Btn = document.getElementById('authPickP2');
    if (p1Btn && p2Btn) {
      p1Btn.className = 'account-choice' + (authSelectedAccount === 'p1' ? ' selected-p1' : '');
      p2Btn.className = 'account-choice' + (authSelectedAccount === 'p2' ? ' selected-p2' : '');
    }
    const lbl = document.getElementById('authSelectedLabel');
    if (lbl) lbl.textContent = state.learners[authSelectedAccount].name;
    const err = document.getElementById('authErrorMsg');
    if (err) err.textContent = '';
    const submitBtn = document.getElementById('authSubmitBtn');
    if (submitBtn) {
      submitBtn.className = 'btn auth-submit-btn ' + (authSelectedAccount === 'p2' ? 'btn-p2' : 'btn-primary');
    }
    document.body.dataset.theme = authSelectedAccount;
  }

  function attemptPinLogin() {
    const inp = document.getElementById('authPinInput');
    const err = document.getElementById('authErrorMsg');
    const entered = (inp ? inp.value : '').trim();
    const expected = (state.pins && state.pins[authSelectedAccount]) || (authSelectedAccount === 'p1' ? '1111' : '2222');
    if (entered !== expected) {
      if (err) err.textContent = 'PIN tidak cocok. Coba lagi.';
      return;
    }
    state.activeLearner = authSelectedAccount;
    setLoggedInAccount(authSelectedAccount);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { }
    if (inp) {
      inp.value = '';
      inp.blur();
    }
    const screen = document.getElementById('authScreen');
    if (screen) screen.classList.remove('open');
    ui.reviewIdx = 0;
    ui.reviewFlipped = false;
    ui.practiceFeedback = null;
    ui.duoFeedback = null;
    ui.convFeedback = null;
    showToast(`Selamat datang, ${state.learners[authSelectedAccount].name}!`, 'success');
    render();
  }
  const CLIENT_ID = 'c_' + Math.random().toString(36).slice(2, 10);
  const cloud = {
    client: null,
    channel: null,
    status: 'offline', // 'offline' | 'syncing' | 'online' | 'error'
    statusText: 'Lokal',
    pushTimer: null,
    lastSyncAt: null
  };

  function getSyncConfig() {
    const fileCfg = (window.SUPABASE_CONFIG && typeof window.SUPABASE_CONFIG === 'object') ? window.SUPABASE_CONFIG : {};
    let localCfg = {};
    try {
      const raw = window.localStorage.getItem(SYNC_CFG_KEY);
      if (raw) localCfg = JSON.parse(raw);
    } catch (e) { }
    return {
      url: (fileCfg.url || localCfg.url || '').trim(),
      anonKey: (fileCfg.anonKey || localCfg.anonKey || '').trim(),
      roomId: (fileCfg.roomId || localCfg.roomId || 'fadil-nana-duo').trim() || 'fadil-nana-duo',
      fromFile: Boolean(fileCfg.url && fileCfg.anonKey)
    };
  }

  function saveLocalSyncConfig(cfg) {
    try {
      window.localStorage.setItem(SYNC_CFG_KEY, JSON.stringify({
        url: (cfg.url || '').trim(),
        anonKey: (cfg.anonKey || '').trim(),
        roomId: (cfg.roomId || 'fadil-nana-duo').trim() || 'fadil-nana-duo'
      }));
    } catch (e) { }
  }

  function updateSyncPill() {
    const el = document.getElementById('syncStatusPill');
    if (!el) return;
    el.className = 'sync-pill ' + cloud.status;
    el.innerHTML = `${ICONS.cloud} ${esc(cloud.statusText)}`;
  }

  function buildSharedPayload() {
    return {
      currentDay: state.currentDay,
      learners: state.learners,
      pins: state.pins,
      conversations: state.conversations,
      duoSessions: state.duoSessions,
      customDays: state.customDays,
      _lastClientId: CLIENT_ID,
      _updatedAt: Date.now()
    };
  }

  function applyRemoteState(remote) {
    if (!remote || typeof remote !== 'object') return;
    if (remote._lastClientId === CLIENT_ID) return;
    const base = createDefaultState();
    if (typeof remote.currentDay === 'number' && remote.currentDay >= 1) {
      state.currentDay = remote.currentDay;
      if (state.viewingDay > state.currentDay) state.viewingDay = state.currentDay;
    }
    if (remote.learners) {
      state.learners = {
        p1: { ...base.learners.p1, ...(remote.learners.p1 || {}) },
        p2: { ...base.learners.p2, ...(remote.learners.p2 || {}) }
      };
    }
    if (remote.pins && typeof remote.pins === 'object') {
      state.pins = { ...state.pins, ...remote.pins };
    }
    if (remote.conversations && typeof remote.conversations === 'object') {
      state.conversations = remote.conversations;
    }
    if (remote.duoSessions && typeof remote.duoSessions === 'object') {
      state.duoSessions = remote.duoSessions;
    }
    if (Array.isArray(remote.customDays)) {
      state.customDays = remote.customDays;
    }
    reconcileAllCompletedDays(state);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { }
    cloud.lastSyncAt = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    render();
    showToast('Progres Fadil & Nana tersinkronisasi secara real-time.', 'success');
  }

  async function pushStateToCloud() {
    const cfg = getSyncConfig();
    if (!cloud.client || !cfg.url || !cfg.anonKey) return;
    try {
      const payload = buildSharedPayload();
      const { error } = await cloud.client
        .from('duo_state')
        .upsert({
          room_id: cfg.roomId,
          state: payload,
          updated_at: new Date().toISOString()
        }, { onConflict: 'room_id' });
      if (error) {
        cloud.status = 'error';
        cloud.statusText = 'Gagal Sync';
        updateSyncPill();
      } else {
        cloud.status = 'online';
        cloud.statusText = 'Realtime Aktif';
        cloud.lastSyncAt = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        updateSyncPill();
      }
    } catch (e) {
      cloud.status = 'error';
      cloud.statusText = 'Offline';
      updateSyncPill();
    }
  }

  function scheduleCloudPush() {
    if (!cloud.client) return;
    if (cloud.pushTimer) clearTimeout(cloud.pushTimer);
    cloud.pushTimer = setTimeout(() => {
      pushStateToCloud();
    }, 350);
  }

  async function initSupabaseSync(showFeedback) {
    const cfg = getSyncConfig();
    if (cloud.channel && cloud.client) {
      try { cloud.client.removeChannel(cloud.channel); } catch (e) { }
      cloud.channel = null;
    }
    cloud.client = null;

    if (!cfg.url || !cfg.anonKey) {
      cloud.status = 'offline';
      cloud.statusText = 'Lokal';
      updateSyncPill();
      return;
    }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      cloud.status = 'error';
      cloud.statusText = 'SDK Offline';
      updateSyncPill();
      if (showFeedback) showToast('Library Supabase belum termuat (cek koneksi internet).', 'error');
      return;
    }

    cloud.status = 'syncing';
    cloud.statusText = 'Menyambungkan...';
    updateSyncPill();

    try {
      cloud.client = window.supabase.createClient(cfg.url, cfg.anonKey);
      const { data, error } = await cloud.client
        .from('duo_state')
        .select('state, updated_at')
        .eq('room_id', cfg.roomId)
        .maybeSingle();

      if (error) {
        cloud.status = 'error';
        cloud.statusText = 'Cek Koneksi';
        updateSyncPill();
        if (showFeedback) showToast('Gagal terhubung ke Supabase: ' + error.message, 'error');
        return;
      }

      if (data && data.state && data.state.learners) {
        applyRemoteState({ ...data.state, _lastClientId: 'remote_init' });
      } else {
        await pushStateToCloud();
      }

      cloud.channel = cloud.client
        .channel('duo-room-' + cfg.roomId)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'duo_state', filter: 'room_id=eq.' + cfg.roomId },
          payload => {
            if (payload && payload.new && payload.new.state) {
              applyRemoteState(payload.new.state);
            }
          }
        )
        .subscribe(status => {
          if (status === 'SUBSCRIBED') {
            cloud.status = 'online';
            cloud.statusText = 'Realtime Aktif';
            updateSyncPill();
          }
        });

      cloud.status = 'online';
      cloud.statusText = 'Realtime Aktif';
      cloud.lastSyncAt = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      updateSyncPill();
      if (showFeedback) showToast('Supabase Realtime berhasil terhubung untuk ruang "' + cfg.roomId + '"!', 'success');
    } catch (e) {
      cloud.status = 'error';
      cloud.statusText = 'Error Sync';
      updateSyncPill();
      if (showFeedback) showToast('Koneksi Supabase gagal. Periksa Project URL dan Anon Key.', 'error');
    }
  }

  function saveState(skipCloud) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Fallback safely in restricted storage environments
    }
    if (!skipCloud) scheduleCloudPush();
  }

  // ==================== CURRICULUM & ANTI-DUPLICATION ENGINE ====================
  function getAllDays() {
    const merged = [...BASE_CURRICULUM, ...(state.customDays || [])];
    merged.sort((a, b) => a.day - b.day);
    return merged;
  }

  function getDayData(dayNum) {
    const all = getAllDays();
    return all.find(d => d.day === dayNum) || all[0];
  }

  function auditDeduplication() {
    const all = getAllDays();
    const wordMap = {};
    const sentMap = {};
    const duplicates = [];

    all.forEach(d => {
      (d.vocab || []).forEach(v => {
        const key = v.word.trim().toLowerCase();
        if (wordMap[key]) {
          duplicates.push({ type: 'vocab', value: v.word, firstDay: wordMap[key], dupDay: d.day });
        } else {
          wordMap[key] = d.day;
        }
      });
      if (d.sentences && Array.isArray(d.sentences.items)) {
        d.sentences.items.forEach(s => {
          const skey = s.en.trim().toLowerCase();
          if (sentMap[skey]) {
            duplicates.push({ type: 'sentence', value: s.en, firstDay: sentMap[skey], dupDay: d.day });
          } else {
            sentMap[skey] = d.day;
          }
        });
      }
    });

    return {
      totalDays: all.length,
      totalUniqueWords: Object.keys(wordMap).length,
      totalUniqueSentences: Object.keys(sentMap).length,
      duplicates: duplicates,
      wordMap: wordMap,
      sentMap: sentMap
    };
  }

  function validateNewDayPayload(dayObj) {
    const audit = auditDeduplication();
    if (!dayObj || typeof dayObj !== 'object') return { ok: false, error: 'Format JSON tidak valid.' };
    if (!Number.isInteger(dayObj.day) || dayObj.day <= 0) return { ok: false, error: 'Nomor "day" harus berupa bilangan bulat positif.' };
    if (getAllDays().some(d => d.day === dayObj.day)) return { ok: false, error: `Day ${dayObj.day} sudah ada di database.` };
    if (!dayObj.theme || !Array.isArray(dayObj.vocab)) return { ok: false, error: 'Harus memiliki field "theme" dan array "vocab".' };
    if (dayObj.vocab.length < 10 || dayObj.vocab.length > 15) return { ok: false, error: 'Setiap hari wajib memiliki 10–15 kosakata baru.' };

    const localWords = new Set();
    for (const v of dayObj.vocab) {
      if (!v.word || !v.meaning || !v.example) return { ok: false, error: 'Setiap kosakata wajib memiliki word, meaning, dan example.' };
      const key = v.word.trim().toLowerCase();
      if (audit.wordMap[key]) {
        return { ok: false, error: `Duplikasi ditolak! Kata "${v.word}" sudah pernah diberikan di Day ${audit.wordMap[key]}.` };
      }
      if (localWords.has(key)) {
        return { ok: false, error: `Duplikasi internal! Kata "${v.word}" muncul lebih dari sekali di materi baru ini.` };
      }
      localWords.add(key);
    }

    if (dayObj.sentences && Array.isArray(dayObj.sentences.items)) {
      for (const s of dayObj.sentences.items) {
        const skey = (s.en || '').trim().toLowerCase();
        if (audit.sentMap[skey]) {
          return { ok: false, error: `Duplikasi kalimat ditolak! "${s.en}" sudah pernah ada di Day ${audit.sentMap[skey]}.` };
        }
      }
    }
    return { ok: true };
  }

  // ==================== LEARNER HELPERS ====================
  function getLearner(id) {
    return state.learners[id || state.activeLearner];
  }

  function ensureDailySteps(learner, dayNum) {
    if (!learner.dailySteps) learner.dailySteps = {};
    if (!learner.dailySteps[dayNum]) {
      learner.dailySteps[dayNum] = { vocab: false, sentences: false, practice: false, quiz: false };
    }
    return learner.dailySteps[dayNum];
  }

  function registerDayVocabForLearner(learner, dayNum) {
    const dayData = getDayData(dayNum);
    if (!dayData) return;
    dayData.vocab.forEach(v => {
      const key = v.word.trim().toLowerCase();
      if (!learner.vocabProgress[key]) {
        learner.vocabProgress[key] = {
          word: v.word,
          meaning: v.meaning,
          pron: v.pron || '',
          example: v.example,
          translation: v.translation || '',
          day: dayNum,
          mastered: false,
          srsStage: 0,
          nextReviewDay: dayNum + SRS_INTERVALS[0],
          wrongCount: 0,
          lastReviewedDay: dayNum
        };
      }
    });
  }

  function getDueReviewWords(learner) {
    const list = Object.values(learner.vocabProgress || {});
    return list
      .filter(item => item.day < state.currentDay || item.wrongCount > 0 || !item.mastered)
      .filter(item => item.nextReviewDay <= state.currentDay || item.wrongCount > 0)
      .sort((a, b) => {
        if (a.mastered !== b.mastered) return a.mastered ? 1 : -1;
        if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
        return a.nextReviewDay - b.nextReviewDay;
      });
  }

  function getLearnerStats(learner) {
    const allDays = getAllDays();
    const learnedList = Object.values(learner.vocabProgress || {});
    const masteredList = learnedList.filter(v => v.mastered);
    const completedCount = (learner.completedDays || []).length;
    const pct = Math.min(100, Math.round((completedCount / Math.max(1, allDays.length)) * 100));
    const dueCount = getDueReviewWords(learner).length;
    const avgQuiz = learner.quizHistory.length
      ? Math.round(learner.quizHistory.reduce((s, q) => s + q.score, 0) / learner.quizHistory.length)
      : 0;
    return {
      learned: learnedList.length,
      mastered: masteredList.length,
      completedDays: completedCount,
      totalAvailableDays: allDays.length,
      progressPct: pct,
      dueReview: dueCount,
      avgQuiz: avgQuiz
    };
  }

  function syncLearnerCompletedDay(learner, dayNum) {
    if (!learner) return false;
    const steps = ensureDailySteps(learner, dayNum);
    if (steps.vocab && steps.quiz) {
      if (!Array.isArray(learner.completedDays)) learner.completedDays = [];
      if (!learner.completedDays.includes(dayNum)) {
        learner.completedDays.push(dayNum);
        learner.completedDays.sort((a, b) => a - b);
        return true;
      }
    }
    return false;
  }

  function reconcileAllCompletedDays(targetState) {
    const st = targetState || state;
    if (!st || !st.learners) return false;
    let changed = false;
    ['p1', 'p2'].forEach(pid => {
      const learner = st.learners[pid];
      if (!learner || !learner.dailySteps) return;
      Object.keys(learner.dailySteps).forEach(dayKey => {
        const dNum = parseInt(dayKey, 10);
        if (!isNaN(dNum) && syncLearnerCompletedDay(learner, dNum)) {
          changed = true;
        }
      });
    });
    return changed;
  }

  function canAdvanceNextDay() {
    const p1Steps = ensureDailySteps(state.learners.p1, state.currentDay);
    const p2Steps = ensureDailySteps(state.learners.p2, state.currentDay);
    const p1Ready = p1Steps.vocab && p1Steps.quiz;
    const p2Ready = p2Steps.vocab && p2Steps.quiz;
    return p1Ready || p2Ready;
  }

  function advanceToNextDay() {
    const all = getAllDays();
    const maxDay = all[all.length - 1].day;
    if (!canAdvanceNextDay()) {
      showToast('Selesaikan minimal Kosakata Hari Ini dan Mini Quiz terlebih dahulu sebelum lanjut ke Day berikutnya.', 'error');
      return;
    }

    ['p1', 'p2'].forEach(pid => {
      const learner = state.learners[pid];
      const steps = ensureDailySteps(learner, state.currentDay);
      if (steps.vocab || steps.quiz) {
        registerDayVocabForLearner(learner, state.currentDay);
      }
      syncLearnerCompletedDay(learner, state.currentDay);
    });

    if (state.currentDay >= maxDay) {
      saveState();
      showToast(`Selamat! Semua ${maxDay} hari bawaan selesai. Tambahkan Day ${maxDay + 1}–100 di menu Settings.`, 'success');
      render();
      return;
    }

    state.currentDay += 1;
    state.viewingDay = state.currentDay;
    resetEphemeralForDayChange();
    saveState();
    showToast(`Berhasil membuka Day ${state.currentDay}: ${getDayData(state.currentDay).theme}!`, 'success');
    render();
  }

  function resetEphemeralForDayChange() {
    ui.practiceIndex = 0;
    ui.practiceOrderSelected = [];
    ui.practiceFeedback = null;
    ui.duoIdx = 0;
    ui.duoFeedback = null;
    ui.convTurnIdx = 0;
    ui.convLog = [];
    ui.convFeedback = null;
    ui.quizState = null;
  }

  // ==================== WEB SPEECH API (AMERICAN ENGLISH) ====================
  function speakText(text) {
    if (!('speechSynthesis' in window)) {
      showToast('Browser ini belum mendukung Web Speech API untuk audio.', 'error');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = state.settings.speechRate || 0.95;
      const voices = window.speechSynthesis.getVoices();
      let selected = null;
      if (state.settings.voiceName) {
        selected = voices.find(v => v.name === state.settings.voiceName);
      }
      if (!selected) {
        selected = voices.find(v => v.lang === 'en-US') || voices.find(v => v.lang && v.lang.startsWith('en'));
      }
      if (selected) utter.voice = selected;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      showToast('Audio tidak dapat diputar di browser ini.', 'error');
    }
  }

  // ==================== WEB SPEECH RECOGNITION (DUOLINGO-STYLE MIC VALIDATION) ====================
  let activeRecognizer = null;

  function normalizeSpeechTokens(str) {
    const contractions = {
      "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are",
      "it's": "it is", "that's": "that is", "what's": "what is", "how's": "how is",
      "let's": "let us", "don't": "do not", "doesn't": "does not", "didn't": "did not",
      "can't": "cannot", "won't": "will not", "isn't": "is not", "aren't": "are not",
      "i'll": "i will", "we'll": "we will", "i've": "i have", "i'd": "i would"
    };
    let clean = String(str || '').toLowerCase().replace(/[’‘]/g, "'");
    Object.keys(contractions).forEach(k => {
      clean = clean.replace(new RegExp('\\b' + k + '\\b', 'g'), contractions[k]);
    });
    return clean.replace(/[^a-z0-9\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return dp[m][n];
  }

  function scorePronunciation(targetText, transcripts) {
    const targetRawWords = String(targetText || '').trim().split(/\s+/).filter(Boolean);
    const candidates = Array.isArray(transcripts) && transcripts.length ? transcripts : [''];
    let best = null;

    candidates.forEach(spoken => {
      const spokenTokens = normalizeSpeechTokens(spoken);
      const wordChecks = targetRawWords.map(raw => {
        const subTokens = normalizeSpeechTokens(raw);
        if (!subTokens.length) return { raw: raw, hit: true };
        const matched = subTokens.every(tok =>
          spokenTokens.some(st => st === tok || (tok.length >= 4 && levenshtein(st, tok) <= 1))
        );
        return { raw: raw, hit: matched };
      });
      const hitCount = wordChecks.filter(w => w.hit).length;
      const pct = wordChecks.length ? Math.round((hitCount / wordChecks.length) * 100) : 0;
      if (!best || pct > best.pct) {
        best = { pct: pct, spoken: spoken, wordChecks: wordChecks, pass: pct >= 75 };
      }
    });
    return best;
  }

  function stopMicRecognition() {
    if (activeRecognizer) {
      try { activeRecognizer.stop(); } catch (e) { }
      activeRecognizer = null;
    }
    ui.speechActiveKey = null;
  }

  function startMicCheck(speechKey, targetText, onFreeTranscript) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Browser ini belum mendukung pengenalan suara (gunakan Chrome atau Safari terbaru).', 'error');
      return;
    }

    if (ui.speechActiveKey === speechKey) {
      stopMicRecognition();
      render();
      return;
    }

    stopMicRecognition();
    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      activeRecognizer = rec;
      ui.speechActiveKey = speechKey;
      render();

      rec.onresult = evt => {
        const alts = [];
        if (evt.results && evt.results[0]) {
          for (let i = 0; i < evt.results[0].length; i++) {
            alts.push(evt.results[0][i].transcript);
          }
        }
        ui.speechActiveKey = null;
        activeRecognizer = null;

        if (typeof onFreeTranscript === 'function') {
          onFreeTranscript(alts[0] || '');
          return;
        }

        const result = scorePronunciation(targetText, alts);
        ui.speechResults[speechKey] = result;
        if (result.pass) {
          if (speechKey && speechKey.startsWith('vocab-')) {
            const wordKey = speechKey.slice(6);
            const activeL = getLearner();
            registerDayVocabForLearner(activeL, state.viewingDay);
            const entry = activeL.vocabProgress[wordKey];
            if (entry) {
              entry.mastered = true;
              if ((entry.srsStage || 0) < 2) {
                entry.srsStage = 2;
                entry.nextReviewDay = state.currentDay + SRS_INTERVALS[2];
              }
              saveState();
              showToast(`Akurasi ${result.pct}%! Kosakata otomatis ditandai dikuasai untuk ${activeL.name}.`, 'success');
            } else {
              showToast(`Pengucapan bagus! Akurasi ${result.pct}%`, 'success');
            }
          } else {
            showToast(`Pengucapan bagus! Akurasi ${result.pct}%`, 'success');
          }
        } else {
          showToast(`Akurasi ${result.pct}%. Coba ulangi bagian yang ditandai merah.`, 'error');
        }
        render();
      };

      rec.onerror = evt => {
        ui.speechActiveKey = null;
        activeRecognizer = null;
        const msg = evt.error === 'not-allowed'
          ? 'Izin mikrofon ditolak. Aktifkan izin mic di pengaturan browser.'
          : (evt.error === 'no-speech' ? 'Suara tidak terdengar. Coba ucapkan lebih dekat ke mic.' : 'Gagal menangkap suara (' + evt.error + ').');
        showToast(msg, 'error');
        render();
      };

      rec.onend = () => {
        if (ui.speechActiveKey === speechKey) {
          ui.speechActiveKey = null;
          activeRecognizer = null;
          render();
        }
      };

      rec.start();
    } catch (e) {
      ui.speechActiveKey = null;
      activeRecognizer = null;
      showToast('Mikrofon tidak dapat dimulai di browser ini.', 'error');
      render();
    }
  }

  function renderSpeechResultBox(speechKey) {
    const res = ui.speechResults[speechKey];
    if (!res) return '';
    return `
      <div class="speech-result ${res.pass ? 'pass' : 'retry'}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>${res.pass ? ICONS.check + ' Pengucapan Tepat!' : ICONS.alert + ' Coba Ulangi'} · Akurasi ${res.pct}%</strong>
          <span style="font-size:0.78rem;opacity:0.85;">Terdengar: "${esc(res.spoken || '-')}"</span>
        </div>
        <div class="speech-words">
          ${res.wordChecks.map(w => `<span class="sw-chip ${w.hit ? 'hit' : 'miss'}">${esc(w.raw)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  // ==================== UTILITIES ====================
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate() {
    const d = new Date();
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function showToast(msg, type) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type ? ' ' + type : '');
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3400);
  }

  let modalConfirmHandler = null;
  function openModal(title, body, confirmLabel, onConfirm) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').textContent = body;
    document.getElementById('modalConfirm').textContent = confirmLabel || 'Ya, Lanjutkan';
    modalConfirmHandler = onConfirm;
    document.getElementById('modalBackdrop').classList.add('open');
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.remove('open');
    modalConfirmHandler = null;
  }

  function destroyCharts() {
    Object.values(ui.charts).forEach(ch => {
      if (ch && typeof ch.destroy === 'function') ch.destroy();
    });
    ui.charts = {};
  }

  function getDistractors(correctItem, field, count) {
    const allWords = getAllDays().flatMap(d => d.vocab);
    const pool = allWords
      .filter(v => v[field] !== correctItem[field])
      .map(v => v[field]);
    const unique = [...new Set(pool)];
    // Deterministic shuffle based on string length & char codes
    unique.sort((a, b) => ((a.charCodeAt(0) * 17 + a.length) % 31) - ((b.charCodeAt(0) * 17 + b.length) % 31));
    return unique.slice(0, count);
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function evaluateFreeEnglish(input, keywords, sample, direction) {
    const trimmed = (input || '').trim();
    const isIdOutput = direction === 'EN-ID';
    if (!trimmed) {
      return { ok: false, msg: isIdOutput ? 'Tuliskan terjemahan bahasa Indonesiamu terlebih dahulu.' : 'Tuliskan jawabanmu dalam bahasa Inggris terlebih dahulu.' };
    }
    const lower = trimmed.toLowerCase();
    const notes = [];
    if (!isIdOutput) {
      if (trimmed[0] !== trimmed[0].toUpperCase()) {
        notes.push('Awali kalimat dengan huruf kapital.');
      }
      if (!/[.!?]$/.test(trimmed)) {
        notes.push('Akhiri kalimat dengan tanda baca (. / ! / ?).');
      }
      if (/\bi\b/.test(trimmed)) {
        notes.push('Kata ganti "I" dalam bahasa Inggris selalu ditulis huruf kapital.');
      }
    }
    const matched = (keywords || []).filter(k => lower.includes(k.toLowerCase()));
    const hitRatio = keywords && keywords.length ? matched.length / keywords.length : 1;

    if (hitRatio >= 0.5 && trimmed.split(/\s+/).length >= 3) {
      const tip = notes.length ? ` Catatan kecil: ${notes.join(' ')}` : ' Struktur dan penulisan sudah rapi!';
      return {
        ok: true,
        msg: `Bagus! Jawabanmu sudah sesuai konteks.${tip} Contoh referensi: "${sample}"`
      };
    }
    return {
      ok: false,
      msg: `Hampir tepat! Coba sertakan kata kunci (${(keywords || []).join(', ')}) dalam kalimat lengkap.${notes.length ? ' ' + notes.join(' ') : ''} Contoh referensi: "${sample}"`
    };
  }

  // ==================== HEADER & SIDEBAR SYNC ====================
  function syncChrome() {
    const authEl = document.getElementById('authScreen');
    const authOpen = authEl && authEl.classList.contains('open');
    const themeTarget = authOpen ? authSelectedAccount : state.activeLearner;
    document.body.dataset.theme = themeTarget === 'p2' ? 'p2' : 'p1';
    const audit = auditDeduplication();
    const active = getLearner();
    const currentDayData = getDayData(state.currentDay);
    const dueCount = getDueReviewWords(active).length;

    document.getElementById('navDayBadge').textContent = `Day ${state.currentDay}`;
    document.getElementById('navReviewBadge').textContent = String(dueCount);

    const pill = document.getElementById('dedupStatusPill');
    const foot = document.getElementById('dedupFooterText');
    if (audit.duplicates.length === 0) {
      pill.innerHTML = `${ICONS.check} 0 Duplikasi Terdeteksi`;
      foot.textContent = `${audit.totalDays} hari · ${audit.totalUniqueWords} kata & ${audit.totalUniqueSentences} kalimat unik`;
    } else {
      pill.innerHTML = `${ICONS.alert} ${audit.duplicates.length} Duplikasi`;
      foot.textContent = 'Periksa data kurikulum di Settings';
    }

    const meta = VIEW_META[state.activeView] || VIEW_META.dashboard;
    document.getElementById('pageTitle').textContent = meta.title;
    document.getElementById('pageSubtitle').textContent = meta.subtitle;
    document.getElementById('topbarDayPill').textContent = `Day ${state.currentDay} · ${currentDayData.theme}`;

    const userPill = document.getElementById('activeUserPill');
    if (userPill) {
      userPill.textContent = `Akun: ${active.name}`;
      userPill.className = 'badge ' + (state.activeLearner === 'p1' ? 'badge-p1' : 'badge-p2');
    }

    updateSyncPill();
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === state.activeView);
    });
  }

  // ==================== VIEW 1: DASHBOARD ====================
  function renderDashboard() {
    const p1 = state.learners.p1;
    const p2 = state.learners.p2;
    const s1 = getLearnerStats(p1);
    const s2 = getLearnerStats(p2);
    const todayData = getDayData(state.currentDay);
    const active = getLearner();
    const activeStats = getLearnerStats(active);
    const nextReviewText = activeStats.dueReview > 0
      ? `${activeStats.dueReview} kata siap diulang hari ini`
      : 'Semua review terkendali — jadwal berikutnya Day ' + (state.currentDay + 1);

    const recentHistory = [...p1.completedDays.map(d => ({ who: p1.name, cls: 'badge-p1', day: d })),
    ...p2.completedDays.map(d => ({ who: p2.name, cls: 'badge-p2', day: d }))]
      .sort((a, b) => b.day - a.day)
      .slice(0, 6);

    return `
      <div class="stack-16">
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="badge ${state.activeLearner === 'p1' ? 'badge-p1' : 'badge-p2'}">Mode Aktif: ${esc(active.name)} (${esc(active.level)})</span>
              <span class="badge badge-neutral">Day ${state.currentDay}</span>
              <span class="badge badge-neutral">${esc(todayData.recommendedLevel)}</span>
              ${todayData.sentences ? '<span class="badge badge-success">+ Daily Sentences Hari Ini</span>' : ''}
            </div>
            <h2 style="font-size:1.3rem;font-weight:800;letter-spacing:-0.02em;">Day ${state.currentDay}: ${esc(todayData.theme)}</h2>
            <p class="card-sub" style="margin-top:4px;">${esc(todayData.themeId)} — ${esc(todayData.summary)}</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-action="go-view" data-view="daily">Continue Learning →</button>
            <button class="btn btn-secondary" data-action="go-view" data-view="review">Buka Review (${activeStats.dueReview})</button>
          </div>
        </div>

        <div class="grid-4">
          <div class="stat-card">
            <div class="stat-label">Day Saat Ini</div>
            <div class="stat-value">Day ${state.currentDay}</div>
            <div class="stat-meta">Target jangka panjang: Day 100</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Kosakata Hari Ini</div>
            <div class="stat-value">${todayData.vocab.length} Kata</div>
            <div class="stat-meta">100% baru & bebas duplikasi</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Jadwal Review (${esc(active.name)})</div>
            <div class="stat-value">${activeStats.dueReview} Kata</div>
            <div class="stat-meta">${esc(nextReviewText)}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Evaluasi Mingguan</div>
            <div class="stat-value">Week ${Math.ceil(state.currentDay / 7)}</div>
            <div class="stat-meta">Syarat kenaikan level (setiap 7 hari)</div>
          </div>
        </div>

        <div class="grid-2">
          ${renderLearnerSummaryCard(p1, s1, 'p1')}
          ${renderLearnerSummaryCard(p2, s2, 'p2')}
        </div>

        <div class="grid-2">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Riwayat Pembelajaran Terbaru</div>
                <div class="card-sub">Materi yang sudah selesai tidak akan kembali menjadi materi baru</div>
              </div>
              <button class="btn btn-secondary btn-sm" data-action="go-view" data-view="progress">Lihat Semua</button>
            </div>
            ${recentHistory.length === 0 ? `
              <p class="card-sub">Belum ada hari yang diselesaikan. Mulai dari <strong>Day 1</strong> melalui tombol Continue Learning.</p>
            ` : `
              <div class="step-list">
                ${recentHistory.map(h => {
      const dd = getDayData(h.day);
      return `<div class="step-row">
                    <div>
                      <span class="badge ${h.cls}">${esc(h.who)}</span>
                      <strong style="margin-left:8px;">Day ${h.day}: ${esc(dd.theme)}</strong>
                    </div>
                    <button class="btn btn-secondary btn-sm" data-action="open-day" data-day="${h.day}">Buka Materi</button>
                  </div>`;
    }).join('')}
              </div>
            `}
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Jadwal Review Berikutnya (Spaced Repetition)</div>
                <div class="card-sub">Interval otomatis: +1, +3, +7, +14, +30 hari</div>
              </div>
              <button class="btn btn-secondary btn-sm" data-action="go-view" data-view="review">Mulai Review</button>
            </div>
            <div class="step-list">
              ${['p1', 'p2'].map(pid => {
      const l = state.learners[pid];
      const due = getDueReviewWords(l);
      return `<div class="step-row">
                  <div>
                    <span class="badge ${pid === 'p1' ? 'badge-p1' : 'badge-p2'}">${esc(l.name)}</span>
                    <div class="card-sub" style="margin-top:4px;">${due.length > 0 ? `${due.length} kosakata prioritas siap diulang` : 'Belum ada kosakata jatuh tempo review'}</div>
                  </div>
                  ${pid === state.activeLearner
          ? `<button class="btn btn-secondary btn-sm" data-action="go-view" data-view="review">Mulai Review</button>`
          : `<span class="badge badge-neutral">Akun ${esc(l.name)}</span>`}
                </div>`;
    }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderLearnerSummaryCard(learner, stats, pid) {
    const isP1 = pid === 'p1';
    return `
      <div class="card">
        <div class="card-header">
          <div>
            <span class="badge ${isP1 ? 'badge-p1' : 'badge-p2'}">${esc(learner.name)}</span>
            <h3 class="card-title" style="margin-top:6px;">Level: ${esc(learner.level)}</h3>
          </div>
          <span class="badge ${state.activeLearner === pid ? 'badge-success' : 'badge-neutral'}">
            ${state.activeLearner === pid ? `${ICONS.check} Akun Anda` : 'Partner Belajar'}
          </span>
        </div>

        <div class="grid-3-compact" style="margin-bottom:14px;">
          <div>
            <div class="stat-label">Dipelajari</div>
            <div style="font-size:1.25rem;font-weight:800;">${stats.learned}</div>
          </div>
          <div>
            <div class="stat-label">Dikuasai</div>
            <div style="font-size:1.25rem;font-weight:800;color:var(--success);">${stats.mastered}</div>
          </div>
          <div>
            <div class="stat-label">Hari Selesai</div>
            <div style="font-size:1.25rem;font-weight:800;">${stats.completedDays}</div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);margin-bottom:5px;">
          <span>Progres Kurikulum (${stats.completedDays}/${stats.totalAvailableDays} hari)</span>
          <strong>${stats.progressPct}%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${isP1 ? '' : 'p2'}" style="width:${stats.progressPct}%"></div>
        </div>
        <div class="card-sub" style="margin-top:10px;">
          Rata-rata Mini Quiz: <strong>${stats.avgQuiz}%</strong> · Review jatuh tempo: <strong>${stats.dueReview}</strong> kata
        </div>
      </div>
    `;
  }

  // ==================== VIEW 2: DAILY LEARNING ====================
  function renderDailyLearning() {
    const dayData = getDayData(state.viewingDay);
    const learner = getLearner();
    const steps = ensureDailySteps(learner, state.viewingDay);
    const isCurrentDay = state.viewingDay === state.currentDay;
    const readyNext = canAdvanceNextDay();
    const allDays = getAllDays();
    const hasSentences = Boolean(dayData.sentences);

    return `
      <div class="stack-16">
        <div class="card">
          <div class="card-header">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                <span class="badge ${isCurrentDay ? 'badge-p1' : 'badge-neutral'}">
                  ${isCurrentDay ? `Materi Aktif: Day ${dayData.day}` : `Arsip Materi: Day ${dayData.day}`}
                </span>
                <span class="badge badge-success">${dayData.vocab.length} Kosakata Baru</span>
                <span class="badge badge-neutral">Peserta Aktif: ${esc(learner.name)}</span>
              </div>
              <h2 style="font-size:1.25rem;font-weight:800;">Day ${dayData.day}: ${esc(dayData.theme)}</h2>
              <p class="card-sub">${esc(dayData.themeId)} — ${esc(dayData.summary)}</p>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              ${renderUiverseSelect('daySelector', allDays.map(d => {
      const locked = d.day > state.currentDay;
      return `<option value="${d.day}" ${d.day === state.viewingDay ? 'selected' : ''} ${locked ? 'disabled' : ''}>
                    Day ${d.day}: ${esc(d.theme)} ${locked ? '(Terkunci)' : (d.day < state.currentDay ? 'Selesai' : '(Aktif)')}
                  </option>`;
    }).join(''), 'Pilih Materi Harian')}
            </div>
          </div>

          <div class="step-list">
            <div class="step-row ${steps.vocab ? 'done' : ''}">
              <div>
                <strong>1. Pelajari ${dayData.vocab.length} Kosakata Baru (Daily Vocabulary)</strong>
                <div class="card-sub">Status ${esc(learner.name)}: ${steps.vocab ? 'Selesai dipelajari' : 'Belum ditandai selesai'}</div>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-secondary btn-sm" data-action="go-view" data-view="vocabulary">Buka Kosakata</button>
                <button class="btn ${steps.vocab ? 'btn-success' : 'btn-primary'} btn-sm" data-action="mark-vocab-done">
                  ${steps.vocab ? `${ICONS.check} Selesai` : 'Tandai Selesai'}
                </button>
              </div>
            </div>

            <div class="step-row ${steps.practice ? 'done' : ''}">
              <div>
                <strong>2. Latihan Interaktif & Percakapan Berdua</strong>
                <div class="card-sub">Kerjakan Practice (Vocabulary, Grammar, Translation, Duo) & Conversation</div>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-secondary btn-sm" data-action="go-view" data-view="practice">Practice</button>
                <button class="btn btn-secondary btn-sm" data-action="go-view" data-view="conversation">Conversation</button>
              </div>
            </div>

            <div class="step-row ${steps.quiz ? 'done' : ''}">
              <div>
                <strong>3. Selesaikan Mini Quiz Day ${dayData.day}</strong>
                <div class="card-sub">Wajib dikerjakan untuk membuktikan pemahaman sebelum lanjut ke Day ${dayData.day + 1}</div>
              </div>
              ${renderAmongQuizBtn(steps.quiz ? 'ulang' : 'play', 'now!', 'data-action="go-view" data-view="quiz" title="' + (steps.quiz ? 'Ulangi Mini Quiz' : 'Mulai Mini Quiz') + '"')}
            </div>
          </div>

          <div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div class="card-sub">
              ${isCurrentDay
        ? (readyNext
          ? `${ICONS.check} Syarat terpenuhi! Tekan <strong>Next Day</strong> untuk memuat materi baru Day ${state.currentDay + 1}.`
          : `Selesaikan langkah <strong>1 (Kosakata)</strong> dan <strong>3 (Mini Quiz)</strong> untuk membuka tombol Next Day.`)
        : `Anda sedang melihat arsip Day ${dayData.day}. Kembali ke Day ${state.currentDay} untuk melanjutkan progres.`}
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              ${!isCurrentDay ? `<button class="btn btn-secondary" data-action="open-day" data-day="${state.currentDay}">Kembali ke Day ${state.currentDay}</button>` : ''}
              ${isCurrentDay ? `<button class="btn btn-success" data-action="next-day" ${readyNext ? '' : 'disabled'}>Lanjut ke Day ${state.currentDay + 1} (Next Day) →</button>` : ''}
            </div>
          </div>
        </div>

        ${hasSentences ? `
          <div class="card">
            <div class="card-header" style="margin-bottom:10px;">
              <div>
                <span class="badge ${steps.sentences ? 'badge-success' : 'badge-neutral'}">Jadwal Setiap 2 Hari</span>
                <h3 class="card-title" style="margin-top:6px;">Daily English Sentences — Day ${dayData.day}</h3>
                <p class="card-sub">Bagian terpisah setiap 2 hari (${dayData.sentences.items.length} kalimat natural + dialog 2 orang)</p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-secondary btn-sm" data-action="go-view" data-view="sentences">Buka Kalimat</button>
                <button class="btn ${steps.sentences ? 'btn-success' : 'btn-primary'} btn-sm" data-action="mark-sentences-done">
                  ${steps.sentences ? `${ICONS.check} Selesai` : 'Tandai Selesai'}
                </button>
              </div>
            </div>
          </div>
        ` : ''}

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Pratinjau Cepat Kosakata Day ${dayData.day}</div>
              <div class="card-sub">Klik tombol ${ICONS.volume} untuk mendengar pengucapan American English</div>
            </div>
            <button class="btn btn-secondary btn-sm" data-action="go-view" data-view="vocabulary">Buka Tampilan Penuh</button>
          </div>
          <div class="vocab-grid">
            ${dayData.vocab.slice(0, 4).map(v => renderVocabCard(v, dayData.day)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 3: VOCABULARY ====================
  function renderVocabulary() {
    const dayData = getDayData(state.viewingDay);
    const learner = getLearner();
    const steps = ensureDailySteps(learner, state.viewingDay);
    const unlockedDays = getAllDays().filter(d => d.day <= state.currentDay);

    let items = [];
    if (ui.vocabFilter === 'today') {
      items = dayData.vocab.map(v => ({ ...v, day: dayData.day }));
    } else {
      unlockedDays.forEach(d => {
        d.vocab.forEach(v => items.push({ ...v, day: d.day }));
      });
    }

    if (ui.vocabSearch.trim()) {
      const q = ui.vocabSearch.trim().toLowerCase();
      items = items.filter(v =>
        v.word.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.example.toLowerCase().includes(q)
      );
    }

    return `
      <div class="stack-16">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Kosakata Day ${dayData.day}: ${esc(dayData.theme)}</div>
              <div class="card-sub">Menampilkan ${items.length} kosakata · Tandai penguasaan secara terpisah untuk ${esc(state.learners.p1.name)} dan ${esc(state.learners.p2.name)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn ${steps.vocab ? 'btn-success' : 'btn-primary'} btn-sm" data-action="mark-vocab-done">
                ${steps.vocab ? `${ICONS.check} Dipelajari (${esc(learner.name)})` : `Tandai Selesai (${esc(learner.name)})`}
              </button>
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <button class="tab-btn ${ui.vocabFilter === 'today' ? 'active' : ''}" data-action="vocab-filter" data-filter="today">Materi Baru Day ${dayData.day} (${dayData.vocab.length})</button>
            <button class="tab-btn ${ui.vocabFilter === 'all' ? 'active' : ''}" data-action="vocab-filter" data-filter="all">Semua Kosakata Terbuka (Day 1–${state.currentDay})</button>
            <input type="text" class="input" id="vocabSearchInput" placeholder="Cari kosakata atau arti..." value="${esc(ui.vocabSearch)}" style="max-width:260px;margin-left:auto;" />
          </div>
        </div>

        <div class="vocab-grid">
          ${items.length ? items.map(v => renderVocabCard(v, v.day)).join('') : '<div class="card"><p class="card-sub">Tidak ada kosakata yang cocok dengan pencarian.</p></div>'}
        </div>
      </div>
    `;
  }

  function renderVocabCard(v, dayNum) {
    const key = v.word.trim().toLowerCase();
    const p1Prog = state.learners.p1.vocabProgress[key];
    const p2Prog = state.learners.p2.vocabProgress[key];
    const p1Mastered = Boolean(p1Prog && p1Prog.mastered);
    const p2Mastered = Boolean(p2Prog && p2Prog.mastered);
    const activeMastered = state.activeLearner === 'p1' ? p1Mastered : p2Mastered;

    return `
      <div class="vocab-card ${activeMastered ? 'mastered' : ''}">
        <div class="vocab-top">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="vocab-word">${esc(v.word)}</span>
              <span class="badge badge-neutral">Day ${dayNum}</span>
            </div>
            <div class="vocab-pron">/${esc(v.pron)}/</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" data-action="speak" data-text="${esc(v.word)}" title="Dengarkan pengucapan">${ICONS.volume} Kata</button>
            <button class="btn btn-secondary btn-sm btn-mic ${ui.speechActiveKey === 'vocab-' + key ? 'listening' : ''}" data-action="mic-check" data-key="vocab-${esc(key)}" data-target="${esc(v.word)}" title="Latih pengucapan dengan mikrofon">
              ${ui.speechActiveKey === 'vocab-' + key ? ICONS.stop + ' Stop' : ICONS.mic + ' Ucapkan'}
            </button>
          </div>
        </div>

        <div class="vocab-meaning">Arti: ${esc(v.meaning)}</div>

        <div class="vocab-example-box">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
            <div>
              <div class="vocab-example-en">"${esc(v.example)}"</div>
              <div class="vocab-example-id">${esc(v.translation)}</div>
            </div>
            <button class="btn btn-secondary btn-sm" data-action="speak" data-text="${esc(v.example)}" title="Dengarkan kalimat">${ICONS.volume}</button>
          </div>
        </div>

        ${renderSpeechResultBox('vocab-' + key)}
        <div class="vocab-actions">
          ${state.activeLearner === 'p1' ? `
            <button class="btn btn-sm ${p1Mastered ? 'btn-success' : 'btn-secondary'}" data-action="toggle-mastery" data-learner="p1" data-word="${esc(key)}" data-day="${dayNum}">
              ${p1Mastered ? ICONS.check : ICONS.circle} ${esc(state.learners.p1.name)} ${p1Mastered ? '(Dikuasai)' : ''}
            </button>
            <span class="badge ${p2Mastered ? 'badge-success' : 'badge-neutral'}">
              ${esc(state.learners.p2.name)}: ${p2Mastered ? 'Dikuasai' : 'Belum'}
            </span>
          ` : `
            <button class="btn btn-sm ${p2Mastered ? 'btn-success' : 'btn-secondary'}" data-action="toggle-mastery" data-learner="p2" data-word="${esc(key)}" data-day="${dayNum}">
              ${p2Mastered ? ICONS.check : ICONS.circle} ${esc(state.learners.p2.name)} ${p2Mastered ? '(Dikuasai)' : ''}
            </button>
            <span class="badge ${p1Mastered ? 'badge-success' : 'badge-neutral'}">
              ${esc(state.learners.p1.name)}: ${p1Mastered ? 'Dikuasai' : 'Belum'}
            </span>
          `}
        </div>
      </div>
    `;
  }

  // ==================== VIEW 4: DAILY SENTENCES ====================
  function renderDailySentences() {
    const unlockedSentenceDays = getAllDays().filter(d => d.day <= state.currentDay && d.sentences);
    const currentViewDay = getDayData(state.viewingDay);
    const activePackDay = currentViewDay.sentences
      ? currentViewDay
      : (unlockedSentenceDays.length ? unlockedSentenceDays[unlockedSentenceDays.length - 1] : null);

    if (!activePackDay) {
      return `
        <div class="card">
          <h2 class="card-title">Daily English Sentences Dimulai di Day 2</h2>
          <p class="card-sub" style="margin-top:6px;">
            Sesuai jadwal program, materi hafalan kalimat sehari-hari (Daily English Sentences) diberikan <strong>setiap dua hari sekali</strong> (Day 2, Day 4, Day 6, dst.). Selesaikan Day 1 terlebih dahulu untuk membuka paket kalimat pertama di Day 2!
          </p>
          <div style="margin-top:14px;">
            <button class="btn btn-primary" data-action="go-view" data-view="daily">Kembali ke Daily Learning</button>
          </div>
        </div>
      `;
    }

    const pack = activePackDay.sentences;
    const learner = getLearner();
    const steps = ensureDailySteps(learner, activePackDay.day);

    return `
      <div class="stack-16">
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-p1">Day ${activePackDay.day} · Daily Sentences</span>
              <h2 class="card-title" style="margin-top:6px;font-size:1.2rem;">${esc(pack.title)}</h2>
              <p class="card-sub">Kalimat sehari-hari American English yang unik (tidak diulang di sesi lain)</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select class="select" id="sentenceDaySelect" style="width:auto;">
                ${unlockedSentenceDays.map(d => `<option value="${d.day}" ${d.day === activePackDay.day ? 'selected' : ''}>Day ${d.day}: ${esc(d.sentences.title)}</option>`).join('')}
              </select>
              <button class="btn ${steps.sentences ? 'btn-success' : 'btn-primary'} btn-sm" data-action="mark-sentences-done" data-day="${activePackDay.day}">
                ${steps.sentences ? `${ICONS.check} Selesai Dipelajari` : 'Tandai Selesai'}
              </button>
            </div>
          </div>

          <div class="stack-16">
            ${pack.items.map((item, idx) => `
              <div class="sentence-item">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                  <div>
                    <div class="sentence-en">${idx + 1}. ${esc(item.en)}</div>
                    <div class="sentence-id">${esc(item.id)}</div>
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;flex-shrink:0;">
                    <button class="btn btn-secondary btn-sm" data-action="speak" data-text="${esc(item.en)}">${ICONS.volume} Dengar</button>
                    <button class="btn btn-primary btn-sm btn-mic ${ui.speechActiveKey === 'sent-' + activePackDay.day + '-' + idx ? 'listening' : ''}" data-action="mic-check" data-key="sent-${activePackDay.day}-${idx}" data-target="${esc(item.en)}">
                      ${ui.speechActiveKey === 'sent-' + activePackDay.day + '-' + idx ? ICONS.stop + ' Mendengarkan...' : ICONS.mic + ' Latih Baca'}
                    </button>
                  </div>
                </div>
                <div class="sentence-meta">
                  <div><strong>Cara Pengucapan:</strong> /${esc(item.pron)}/</div>
                  <div><strong>Cara Penggunaan:</strong> ${esc(item.usage)}</div>
                  <div><strong>Situasi / Konteks:</strong> ${esc(item.context)}</div>
                </div>
                ${renderSpeechResultBox('sent-' + activePackDay.day + '-' + idx)}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Contoh Dialog: ${esc(state.learners.p1.name)} & ${esc(state.learners.p2.name)}</div>
              <div class="card-sub">Praktikkan bergantian dengan suara lantang agar terbiasa berbicara natural</div>
            </div>
            <button class="btn btn-secondary btn-sm" data-action="speak-dialogue" data-day="${activePackDay.day}">${ICONS.volume} Putar Seluruh Dialog</button>
          </div>
          <div class="dialogue-box">
            ${pack.dialogue.map(line => {
      const isP1 = line.speaker === 1;
      const name = isP1 ? state.learners.p1.name : state.learners.p2.name;
      return `
                <div class="bubble ${isP1 ? 'p1' : 'p2'}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                    <div class="bubble-speaker">${esc(name)}</div>
                    <button class="btn btn-secondary btn-sm" style="padding:3px 8px;" data-action="speak" data-text="${esc(line.en)}">${ICONS.volume}</button>
                  </div>
                  <div style="font-weight:700;">${esc(line.en)}</div>
                  <div style="font-size:0.83rem;color:var(--text-muted);margin-top:3px;">${esc(line.id)}</div>
                </div>
              `;
    }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 5: PRACTICE ====================
  function buildVocabPracticeItems(dayData) {
    const items = [];
    dayData.vocab.slice(0, 6).forEach((v, idx) => {
      if (idx % 2 === 0) {
        const distractors = getDistractors(v, 'meaning', 3);
        items.push({
          kind: 'mc',
          prompt: `Apa arti dari kosakata "${v.word}"?`,
          sub: `Contoh: "${v.example}"`,
          options: [v.meaning, ...distractors].sort(),
          answer: v.meaning,
          explanation: `"${v.word}" (/${v.pron}/) berarti "${v.meaning}". Contoh: "${v.example}" (${v.translation}).`
        });
      } else {
        const distractors = getDistractors(v, 'word', 3);
        const blanked = v.example.replace(new RegExp(v.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____');
        items.push({
          kind: 'mc',
          prompt: `Pilih kosakata yang tepat untuk melengkapi kalimat:`,
          sub: `"${blanked}" (${v.translation})`,
          options: [v.word, ...distractors].sort(),
          answer: v.word,
          explanation: `Kata yang tepat adalah "${v.word}" (${v.meaning}).`
        });
      }
    });
    return items;
  }

  function ensurePracticeProgress(learner, dayNum) {
    if (!learner.practiceProgress) learner.practiceProgress = {};
    if (!learner.practiceProgress[dayNum]) {
      learner.practiceProgress[dayNum] = {
        vocab: { idx: 0, correct: 0, done: false },
        grammar: { idx: 0, correct: 0, done: false },
        translation: { idx: 0, correct: 0, done: false }
      };
    }
    return learner.practiceProgress[dayNum];
  }

  function ensureDuoSession(dayNum) {
    if (!state.duoSessions) state.duoSessions = {};
    if (!state.duoSessions[dayNum]) {
      state.duoSessions[dayNum] = { turn: 'p1', idx: 0, score: { p1: 0, p2: 0 }, done: false };
    }
    return state.duoSessions[dayNum];
  }

  function renderPracticeDoneCard(tabLabel, correct, total, tabKey) {
    const pct = total ? Math.round((correct / total) * 100) : 100;
    return `
      <div class="card" style="border-color:var(--success-border);text-align:center;padding:28px 20px;">
        <span class="badge badge-success" style="margin-bottom:10px;">${ICONS.check} Latihan Selesai</span>
        <h3 class="card-title" style="font-size:1.2rem;">${esc(tabLabel)} Day ${state.viewingDay} Selesai!</h3>
        <p class="card-sub" style="margin-top:6px;">Skor akhir ${esc(getLearner().name)}: <strong>${pct}%</strong> (${correct}/${total} benar). Progres latihan hari ini sudah tercatat.</p>
        <div style="margin-top:16px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-secondary" data-action="practice-restart" data-tab="${tabKey}">Ulangi Latihan Ini</button>
          <button class="btn btn-primary" data-action="go-view" data-view="daily">Kembali ke Daily Learning</button>
        </div>
      </div>
    `;
  }

  function renderPractice() {
    const dayData = getDayData(state.viewingDay);
    const learner = getLearner();
    const prog = ensurePracticeProgress(learner, state.viewingDay);
    const duo = ensureDuoSession(state.viewingDay);

    const vocabItems = buildVocabPracticeItems(dayData);
    const grammarItems = dayData.grammar || [];
    const transItems = dayData.translation || [];

    const badgeFor = (tabProg, total) => tabProg.done
      ? `<span class="badge badge-success" style="margin-left:6px;">${ICONS.check} Selesai</span>`
      : `<span class="badge badge-neutral" style="margin-left:6px;">${Math.min(tabProg.idx, total)}/${total}</span>`;

    let bodyHtml = '';
    if (ui.practiceTab === 'vocab') {
      const tp = prog.vocab;
      if (tp.done || tp.idx >= vocabItems.length) {
        bodyHtml = renderPracticeDoneCard('Vocabulary Practice', tp.correct, vocabItems.length, 'vocab');
      } else {
        const q = vocabItems[tp.idx];
        bodyHtml = `
          <div class="card">
            <div class="card-header">
              <div>
                <span class="badge badge-p1">Vocabulary Practice · Soal ${tp.idx + 1}/${vocabItems.length}</span>
                <h3 class="card-title" style="margin-top:8px;">${esc(q.prompt)}</h3>
                <p class="card-sub">${esc(q.sub)}</p>
              </div>
            </div>
            <div class="option-list">
              ${q.options.map(opt => `
                <button class="option-btn ${ui.practiceFeedback && opt === q.answer ? 'correct' : (ui.practiceFeedback && ui.practiceFeedback.picked === opt && opt !== q.answer ? 'wrong' : '')}"
                  data-action="practice-mc" data-picked="${esc(opt)}" data-answer="${esc(q.answer)}" data-exp="${esc(q.explanation)}" ${ui.practiceFeedback ? 'disabled' : ''}>
                  ${esc(opt)}
                </button>
              `).join('')}
            </div>
            ${ui.practiceFeedback ? `
              <div class="feedback-box ${ui.practiceFeedback.ok ? 'ok' : 'err'}">
                <strong>${ui.practiceFeedback.ok ? `${ICONS.check} Benar!` : `${ICONS.x} Belum tepat.`}</strong> ${esc(ui.practiceFeedback.msg)}
              </div>
              <div style="margin-top:12px;">
                <button class="btn btn-primary" data-action="practice-next">${tp.idx + 1 >= vocabItems.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya →'}</button>
              </div>
            ` : ''}
          </div>
        `;
      }
    } else if (ui.practiceTab === 'grammar') {
      const tp = prog.grammar;
      if (tp.done || tp.idx >= grammarItems.length) {
        bodyHtml = renderPracticeDoneCard('Grammar Practice', tp.correct, grammarItems.length, 'grammar');
      } else {
        const q = grammarItems[tp.idx];
        if (q.type === 'order') {
          bodyHtml = `
            <div class="card">
              <div class="card-header">
                <div>
                  <span class="badge badge-p1">Grammar Practice (Susun Kata) · Soal ${tp.idx + 1}/${grammarItems.length}</span>
                  <h3 class="card-title" style="margin-top:8px;">${esc(q.prompt)}</h3>
                </div>
              </div>
              <div class="answer-tray" id="orderTray">
                ${ui.practiceOrderSelected.length
              ? ui.practiceOrderSelected.map((idx, pos) => `<button class="word-chip" data-action="order-remove" data-pos="${pos}">${esc(q.words[idx])}</button>`).join('')
              : '<span class="card-sub">Klik kata di bawah secara berurutan untuk menyusun kalimat...</span>'}
              </div>
              <div class="word-chips">
                ${q.words.map((w, idx) => {
                const used = ui.practiceOrderSelected.includes(idx);
                return `<button class="word-chip ${used ? 'used' : ''}" data-action="order-add" data-idx="${idx}" ${used || ui.practiceFeedback ? 'disabled' : ''}>${esc(w)}</button>`;
              }).join('')}
              </div>
              <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" data-action="order-check" data-answer="${esc(q.answer)}" data-exp="${esc(q.explanation)}" ${ui.practiceFeedback ? 'disabled' : ''}>Periksa Jawaban</button>
                <button class="btn btn-secondary btn-sm" data-action="order-reset">Ulangi Susunan</button>
              </div>
              ${ui.practiceFeedback ? `
                <div class="feedback-box ${ui.practiceFeedback.ok ? 'ok' : 'err'}">
                  <strong>${ui.practiceFeedback.ok ? `${ICONS.check} Benar!` : `${ICONS.x} Jawaban yang benar: ` + esc(q.answer)}</strong><br/>${esc(ui.practiceFeedback.msg)}
                </div>
                <div style="margin-top:12px;">
                  <button class="btn btn-primary" data-action="practice-next">${tp.idx + 1 >= grammarItems.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya →'}</button>
                </div>
              ` : ''}
            </div>
          `;
        } else {
          bodyHtml = `
            <div class="card">
              <div class="card-header">
                <div>
                  <span class="badge badge-p1">Grammar Practice · Soal ${tp.idx + 1}/${grammarItems.length}</span>
                  <h3 class="card-title" style="margin-top:8px;">${esc(q.prompt)}</h3>
                </div>
              </div>
              <div class="option-list">
                ${q.options.map(opt => `
                  <button class="option-btn ${ui.practiceFeedback && opt === q.answer ? 'correct' : (ui.practiceFeedback && ui.practiceFeedback.picked === opt && opt !== q.answer ? 'wrong' : '')}"
                    data-action="practice-mc" data-picked="${esc(opt)}" data-answer="${esc(q.answer)}" data-exp="${esc(q.explanation)}" ${ui.practiceFeedback ? 'disabled' : ''}>
                    ${esc(opt)}
                  </button>
                `).join('')}
              </div>
              ${ui.practiceFeedback ? `
                <div class="feedback-box ${ui.practiceFeedback.ok ? 'ok' : 'err'}">
                  <strong>${ui.practiceFeedback.ok ? `${ICONS.check} Benar!` : `${ICONS.x} Belum tepat.`}</strong> ${esc(ui.practiceFeedback.msg)}
                </div>
                <div style="margin-top:12px;">
                  <button class="btn btn-primary" data-action="practice-next">${tp.idx + 1 >= grammarItems.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya →'}</button>
                </div>
              ` : ''}
            </div>
          `;
        }
      }
    } else if (ui.practiceTab === 'translation') {
      const tp = prog.translation;
      if (tp.done || tp.idx >= transItems.length) {
        bodyHtml = renderPracticeDoneCard('Translation Practice', tp.correct, transItems.length, 'translation');
      } else {
        const q = transItems[tp.idx];
        const dirLabel = q.direction === 'ID-EN' ? 'Indonesia → Inggris' : (q.direction === 'EN-ID' ? 'Inggris → Indonesia' : 'Buat Kalimat Sendiri');
        const refAnswer = q.answer || q.sample;
        bodyHtml = `
          <div class="card">
            <div class="card-header">
              <div>
                <span class="badge badge-p1">Translation Practice (${dirLabel}) · Soal ${tp.idx + 1}/${transItems.length}</span>
                <h3 class="card-title" style="margin-top:8px;">${esc(q.prompt)}</h3>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label" for="transInput">Jawaban ${esc(learner.name)}:</label>
              <textarea class="textarea" id="transInput" rows="3" placeholder="Ketik jawabanmu di sini..."></textarea>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-primary" data-action="check-translation" data-ref="${esc(refAnswer)}" data-keywords="${esc((q.keywords || []).join('|'))}" data-dir="${esc(q.direction)}" ${ui.practiceFeedback ? 'disabled' : ''}>Periksa & Lihat Pembahasan</button>
              ${ui.practiceFeedback ? `<button class="btn btn-primary" data-action="practice-next">${tp.idx + 1 >= transItems.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya →'}</button>` : ''}
            </div>
            ${ui.practiceFeedback ? `
              <div class="feedback-box ${ui.practiceFeedback.ok ? 'ok' : 'info'}">
                <strong>${ui.practiceFeedback.ok ? `${ICONS.check} Mantap!` : 'Koreksi & Pembahasan:'}</strong> ${esc(ui.practiceFeedback.msg)}
              </div>
            ` : ''}
          </div>
        `;
      }
    } else {
      // Turn-based Duo Mode with STRICT role locking & Realtime sync
      if (duo.done || duo.idx >= vocabItems.length) {
        bodyHtml = `
          <div class="card" style="border-color:var(--success-border);text-align:center;padding:28px 20px;">
            <span class="badge badge-success" style="margin-bottom:10px;">${ICONS.check} Sesi Berdua Selesai</span>
            <h3 class="card-title" style="font-size:1.2rem;">Latihan Bergantian Day ${state.viewingDay} Selesai!</h3>
            <p class="card-sub" style="margin-top:8px;">
              Skor akhir — <strong>${esc(state.learners.p1.name)}: ${duo.score.p1}</strong> · <strong>${esc(state.learners.p2.name)}: ${duo.score.p2}</strong>
            </p>
            <div style="margin-top:16px;">
              <button class="btn btn-secondary" data-action="duo-restart">Mulai Sesi Berdua Baru</button>
            </div>
          </div>
        `;
      } else {
        const q = vocabItems[duo.idx];
        const turnLearner = state.learners[duo.turn];
        const isMyTurn = duo.turn === state.activeLearner;
        const isP1 = duo.turn === 'p1';
        bodyHtml = `
          <div class="card">
            <div class="card-header">
              <div>
                <span class="badge ${isP1 ? 'badge-p1' : 'badge-p2'}">Giliran: ${esc(turnLearner.name)} · Soal ${duo.idx + 1}/${vocabItems.length}</span>
                <h3 class="card-title" style="margin-top:8px;">${esc(q.prompt)}</h3>
                <p class="card-sub">${esc(q.sub)}</p>
              </div>
              <div style="display:flex;gap:8px;align-items:center;">
                <span class="badge badge-p1">${esc(state.learners.p1.name)}: ${duo.score.p1}</span>
                <span class="badge badge-p2">${esc(state.learners.p2.name)}: ${duo.score.p2}</span>
              </div>
            </div>

            ${isMyTurn ? `
              <div class="option-list">
                ${q.options.map(opt => `
                  <button class="option-btn ${ui.duoFeedback && opt === q.answer ? 'correct' : (ui.duoFeedback && ui.duoFeedback.picked === opt && opt !== q.answer ? 'wrong' : '')}"
                    data-action="duo-answer" data-picked="${esc(opt)}" data-answer="${esc(q.answer)}" data-exp="${esc(q.explanation)}" ${ui.duoFeedback ? 'disabled' : ''}>
                    ${esc(opt)}
                  </button>
                `).join('')}
              </div>
              ${ui.duoFeedback ? `
                <div class="feedback-box ${ui.duoFeedback.ok ? 'ok' : 'err'}">
                  <strong>${ui.duoFeedback.ok ? `${ICONS.check} ${esc(turnLearner.name)} benar!` : `${ICONS.x} ${esc(turnLearner.name)} belum tepat.`}</strong> ${esc(ui.duoFeedback.msg)}
                </div>
                <div style="margin-top:12px;">
                  <button class="btn ${isP1 ? 'btn-p2' : 'btn-primary'}" data-action="duo-next">
                    ${duo.idx + 1 >= vocabItems.length ? 'Selesaikan Sesi Berdua' : `Serahkan Giliran ke ${esc(isP1 ? state.learners.p2.name : state.learners.p1.name)} →`}
                  </button>
                </div>
              ` : ''}
            ` : `
              <div class="waiting-box">
                <strong>Menunggu giliran ${esc(turnLearner.name)} menjawab...</strong>
                <div style="margin-top:6px;">Anda sedang login sebagai <strong>${esc(learner.name)}</strong>, jadi bagian <strong>${esc(turnLearner.name)}</strong> terkunci agar tidak saling mengubah. Setelah ${esc(turnLearner.name)} menjawab di perangkatnya, giliran Anda akan otomatis terbuka secara real-time.</div>
              </div>
            `}
          </div>
        `;
      }
    }

    return `
      <div class="stack-16">
        <div class="card" style="padding:14px 18px;">
          <div class="tabs" style="margin-bottom:0;border-bottom:none;padding-bottom:0;">
            <button class="tab-btn ${ui.practiceTab === 'vocab' ? 'active' : ''}" data-action="practice-tab" data-tab="vocab">A. Vocabulary ${badgeFor(prog.vocab, vocabItems.length)}</button>
            <button class="tab-btn ${ui.practiceTab === 'grammar' ? 'active' : ''}" data-action="practice-tab" data-tab="grammar">B. Grammar ${badgeFor(prog.grammar, grammarItems.length)}</button>
            <button class="tab-btn ${ui.practiceTab === 'translation' ? 'active' : ''}" data-action="practice-tab" data-tab="translation">C. Translation ${badgeFor(prog.translation, transItems.length)}</button>
            <button class="tab-btn ${ui.practiceTab === 'duo' ? 'active' : ''}" data-action="practice-tab" data-tab="duo">D. Bergantian Berdua ${badgeFor(duo, vocabItems.length)}</button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  // ==================== VIEW 6: CONVERSATION ====================
  function ensureConvState(dayNum) {
    if (!state.conversations) state.conversations = {};
    if (!state.conversations[dayNum]) {
      state.conversations[dayNum] = { turnIdx: 0, log: [] };
    }
    return state.conversations[dayNum];
  }

  function renderConversation() {
    const dayData = getDayData(state.viewingDay);
    const conv = dayData.conversation;
    const turns = conv.turns || [];
    const convState = ensureConvState(state.viewingDay);
    const currentTurn = turns[convState.turnIdx];
    const isFinished = convState.turnIdx >= turns.length;

    const responderId = currentTurn ? (currentTurn.speaker === 1 ? 'p2' : 'p1') : 'p1';
    const isMyTurn = !isFinished && responderId === state.activeLearner;
    const promptSpeakerName = currentTurn ? (currentTurn.speaker === 1 ? state.learners.p1.name : state.learners.p2.name) : '';
    const responderName = state.learners[responderId].name;

    return `
      <div class="stack-16">
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-p1">Day ${dayData.day} Conversation · Giliran ${Math.min(convState.turnIdx + 1, turns.length)}/${turns.length}</span>
              <h2 class="card-title" style="margin-top:6px;">${esc(conv.title)}</h2>
              <p class="card-sub">${esc(conv.context)}</p>
            </div>
            <button class="btn btn-secondary btn-sm" data-action="conv-reset">Ulangi Percakapan</button>
          </div>

          <div class="dialogue-box" style="margin-bottom:16px;">
            ${convState.log.map(entry => `
              <div class="bubble ${entry.speaker === 1 ? 'p1' : 'p2'}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <div class="bubble-speaker">${esc(entry.name)}</div>
                  <button class="btn btn-secondary btn-sm" style="padding:2px 7px;" data-action="speak" data-text="${esc(entry.text)}">${ICONS.volume}</button>
                </div>
                <div style="font-weight:600;">${esc(entry.text)}</div>
              </div>
            `).join('')}

            ${!isFinished ? `
              <div class="bubble ${currentTurn.speaker === 1 ? 'p1' : 'p2'}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <div class="bubble-speaker">${esc(promptSpeakerName)} (Pemantik)</div>
                  <button class="btn btn-secondary btn-sm" style="padding:2px 7px;" data-action="speak" data-text="${esc(currentTurn.line)}">${ICONS.volume}</button>
                </div>
                <div style="font-weight:700;">${esc(currentTurn.line)}</div>
              </div>
            ` : ''}
          </div>

          ${!isFinished ? (isMyTurn ? `
            <div style="border-top:1px solid var(--border);padding-top:14px;">
              <div style="margin-bottom:8px;">
                <span class="badge ${responderId === 'p1' ? 'badge-p1' : 'badge-p2'}">Giliran Anda (${esc(responderName)})</span>
                <span class="card-sub" style="margin-left:8px;">Petunjuk: ${esc(currentTurn.hint)}</span>
              </div>

              <div class="option-list" style="margin-bottom:12px;">
                ${currentTurn.choices.map(ch => `
                  <button class="option-btn" data-action="conv-pick" data-text="${esc(ch)}" data-responder="${responderId}">
                    ${esc(ch)}
                  </button>
                `).join('')}
              </div>

              <div class="form-group">
                <label class="form-label" for="convFreeInput">Atau jawab langsung dengan suara / ketik respons bahasa Inggris (${esc(responderName)}):</label>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <input type="text" class="input" id="convFreeInput" placeholder="Ketik jawaban bahasa Inggris..." style="flex:1;min-width:220px;" />
                  <button class="btn btn-secondary btn-mic ${ui.speechActiveKey === 'conv-free' ? 'listening' : ''}" data-action="mic-conv" title="Jawab dengan suara (American English)">
                    ${ui.speechActiveKey === 'conv-free' ? ICONS.stop + ' Stop' : ICONS.mic + ' Bicara'}
                  </button>
                  <button class="btn btn-primary" data-action="conv-free" data-responder="${responderId}">Kirim & Koreksi</button>
                </div>
              </div>
            </div>
          ` : `
            <div class="waiting-box">
              <strong>Menunggu giliran ${esc(responderName)} menjawab...</strong>
              <div style="margin-top:6px;">Anda sedang masuk sebagai <strong>${esc(getLearner().name)}</strong>. Bagian <strong>${esc(responderName)}</strong> dikunci agar setiap peserta hanya menjawab gilirannya sendiri. Begitu ${esc(responderName)} merespons di perangkatnya, balasan akan muncul otomatis secara real-time.</div>
            </div>
          `) : `
            <div class="feedback-box ok">
              <strong>${ICONS.check} Simulasi percakapan Day ${dayData.day} selesai!</strong> Kerja bagus untuk ${esc(state.learners.p1.name)} dan ${esc(state.learners.p2.name)}.
            </div>
          `}

          ${ui.convFeedback ? `
            <div class="feedback-box ${ui.convFeedback.ok ? 'ok' : 'info'}">
              ${esc(ui.convFeedback.msg)}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // ==================== VIEW 7: REVIEW & SPACED REPETITION ====================
  function renderReview() {
    const learner = getLearner();
    const allLearned = Object.values(learner.vocabProgress || {});
    const dueWords = getDueReviewWords(learner);
    const masteredWords = allLearned.filter(v => v.mastered);
    const needStudyWords = allLearned.filter(v => !v.mastered);

    let bodyHtml = '';
    if (ui.reviewTab === 'session') {
      if (dueWords.length === 0) {
        bodyHtml = `
          <div class="card" style="text-align:center;padding:32px 20px;">
            <h3 class="card-title">Tidak Ada Kosakata Jatuh Tempo Review</h3>
            <p class="card-sub" style="margin-top:6px;">
              Selesaikan kosakata harian terlebih dahulu atau semua kata sudah dijadwalkan di interval Spaced Repetition berikutnya (1, 3, 7, 14, 30 hari).
            </p>
            <div style="margin-top:14px;">
              <button class="btn btn-primary" data-action="go-view" data-view="vocabulary">Buka Vocabulary</button>
            </div>
          </div>
        `;
      } else {
        const card = dueWords[ui.reviewIdx % dueWords.length];
        const stageDays = SRS_INTERVALS[Math.min(card.srsStage, SRS_INTERVALS.length - 1)];
        const nextStageDays = SRS_INTERVALS[Math.min(card.srsStage + 1, SRS_INTERVALS.length - 1)];
        bodyHtml = `
          <div class="flashcard">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <span class="badge badge-warning">Review Day ${card.day} · Interval ${stageDays} Hari</span>
              <span class="card-sub">Kartu ${(ui.reviewIdx % dueWords.length) + 1} / ${dueWords.length}</span>
            </div>
            <div style="font-size:1.8rem;font-weight:800;margin-bottom:4px;">${esc(card.word)}</div>
            <div class="vocab-pron" style="margin-bottom:12px;">/${esc(card.pron)}/</div>
            <button class="btn btn-secondary btn-sm" data-action="speak" data-text="${esc(card.word)}" style="margin-bottom:16px;">${ICONS.volume} Dengarkan Pengucapan</button>

            ${ui.reviewFlipped ? `
              <div style="background:var(--surface-soft);border-radius:12px;padding:14px;text-align:left;margin-bottom:16px;">
                <div style="font-weight:700;font-size:1rem;">Arti: ${esc(card.meaning)}</div>
                <div style="margin-top:6px;font-weight:600;">"${esc(card.example)}"</div>
                <div class="card-sub">${esc(card.translation)}</div>
              </div>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button class="btn btn-danger" data-action="srs-rate" data-word="${esc(card.word.toLowerCase())}" data-result="hard">Masih Sulit (Ulang +1 Hari)</button>
                <button class="btn btn-success" data-action="srs-rate" data-word="${esc(card.word.toLowerCase())}" data-result="good">Sudah Ingat (Jadwal +${nextStageDays} Hari)</button>
              </div>
            ` : `
              <div style="margin-top:10px;">
                <button class="btn btn-primary" data-action="review-flip">Lihat Arti & Contoh Kalimat</button>
              </div>
            `}
          </div>
        `;
      }
    } else if (ui.reviewTab === 'due') {
      bodyHtml = `
        <div class="card">
          <div class="card-title" style="margin-bottom:10px;">Kosakata Perlu Dipelajari / Diulang (${needStudyWords.length})</div>
          ${needStudyWords.length ? `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Kata</th><th>Arti</th><th>Asal</th><th>Jadwal Review</th><th>Aksi</th></tr></thead>
                <tbody>
                  ${needStudyWords.map(w => `
                    <tr>
                      <td><strong>${esc(w.word)}</strong></td>
                      <td>${esc(w.meaning)}</td>
                      <td>Day ${w.day}</td>
                      <td>Day ${w.nextReviewDay}</td>
                      <td><button class="btn btn-secondary btn-sm" data-action="speak" data-text="${esc(w.word)}">${ICONS.volume}</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : '<p class="card-sub">Belum ada kosakata di daftar ini.</p>'}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="card">
          <div class="card-title" style="margin-bottom:10px;">Kosakata Sudah Dikuasai — ${esc(learner.name)} (${masteredWords.length})</div>
          ${masteredWords.length ? `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Kata</th><th>Arti</th><th>Asal</th><th>Interval SRS</th><th>Audio</th></tr></thead>
                <tbody>
                  ${masteredWords.map(w => `
                    <tr>
                      <td><strong>${esc(w.word)}</strong></td>
                      <td>${esc(w.meaning)}</td>
                      <td>Day ${w.day}</td>
                      <td><span class="badge badge-success">${SRS_INTERVALS[Math.min(w.srsStage, 4)]} hari</span></td>
                      <td><button class="btn btn-secondary btn-sm" data-action="speak" data-text="${esc(w.word)}">${ICONS.volume}</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : '<p class="card-sub">Belum ada kosakata yang ditandai dikuasai. Tandai di menu Vocabulary atau melalui sesi Review.</p>'}
        </div>
      `;
    }

    return `
      <div class="stack-16">
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-warning">Bukan Materi Baru · Sistem Pengulangan Berkala</span>
              <h2 class="card-title" style="margin-top:6px;">Review & Spaced Repetition (${esc(learner.name)})</h2>
              <p class="card-sub">Jadwal otomatis: 1 hari → 3 hari → 7 hari → 14 hari → 30 hari. Kata yang salah di kuis diprioritaskan lebih dulu.</p>
            </div>
          </div>
          <div class="tabs" style="margin-bottom:0;border-bottom:none;padding-bottom:0;">
            <button class="tab-btn ${ui.reviewTab === 'session' ? 'active' : ''}" data-action="review-tab" data-tab="session">Sesi Flashcard (${dueWords.length})</button>
            <button class="tab-btn ${ui.reviewTab === 'due' ? 'active' : ''}" data-action="review-tab" data-tab="due">Perlu Dipelajari (${needStudyWords.length})</button>
            <button class="tab-btn ${ui.reviewTab === 'mastered' ? 'active' : ''}" data-action="review-tab" data-tab="mastered">Sudah Dikuasai (${masteredWords.length})</button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  // ==================== VIEW 8: MINI QUIZ ====================
  function buildMiniQuiz(dayNum, learnerId) {
    const dayData = getDayData(dayNum);
    const v0 = dayData.vocab[0];
    const v1 = dayData.vocab[1];
    const v2 = dayData.vocab[2];
    const g0 = dayData.grammar[0];
    const gOrder = dayData.grammar.find(g => g.type === 'order') || dayData.grammar[1];
    const t0 = dayData.translation[0];
    const conv0 = dayData.conversation.turns[0];

    return {
      day: dayNum,
      learnerId: learnerId,
      submitted: false,
      answers: {},
      orderPicked: [],
      questions: [
        {
          id: 'q1',
          type: 'mc',
          wordKey: v0.word.toLowerCase(),
          label: 'Tebak Arti Kata',
          prompt: `Apa arti dari kata "${v0.word}"?`,
          options: shuffleArray([v0.meaning, ...getDistractors(v0, 'meaning', 3)]),
          answer: v0.meaning,
          explanation: `"${v0.word}" berarti "${v0.meaning}". Contoh: "${v0.example}".`
        },
        {
          id: 'q2',
          type: 'mc',
          wordKey: v1.word.toLowerCase(),
          label: 'Melengkapi Kalimat',
          prompt: `Lengkapi kalimat: "${v1.example.replace(new RegExp(v1.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____')}"`,
          options: shuffleArray([v1.word, ...getDistractors(v1, 'word', 3)]),
          answer: v1.word,
          explanation: `Jawaban yang tepat adalah "${v1.word}" (${v1.meaning}).`
        },
        {
          id: 'q3',
          type: 'mc',
          wordKey: v2.word.toLowerCase(),
          label: 'Grammar',
          prompt: g0.prompt,
          options: shuffleArray(g0.options),
          answer: g0.answer,
          explanation: g0.explanation
        },
        {
          id: 'q4',
          type: gOrder.type === 'order' ? 'order' : 'mc',
          label: 'Menyusun Kata',
          prompt: gOrder.prompt,
          words: gOrder.words || [],
          options: gOrder.options || [],
          answer: gOrder.answer,
          explanation: gOrder.explanation
        },
        {
          id: 'q5',
          type: 'text',
          label: 'Terjemahan',
          prompt: `Terjemahkan ke bahasa Inggris: "${t0.prompt}"`,
          answer: t0.answer,
          keywords: t0.keywords || [],
          explanation: `Contoh terjemahan natural: "${t0.answer}".`
        },
        {
          id: 'q6',
          type: 'mc',
          label: 'Respons Percakapan',
          prompt: `Temanmu berkata: "${conv0.line}" — Pilih respons yang paling natural:`,
          options: shuffleArray([conv0.choices[0], 'I am desk yesterday.', 'No thank you table.', 'Blue tomorrow very.']),
          answer: conv0.choices[0],
          explanation: `Respons "${conv0.choices[0]}" sesuai konteks percakapan sehari-hari.`
        }
      ]
    };
  }

  function renderMiniQuiz() {
    const learner = getLearner();
    if (!ui.quizState || ui.quizState.day !== state.viewingDay || ui.quizState.learnerId !== state.activeLearner) {
      ui.quizState = buildMiniQuiz(state.viewingDay, state.activeLearner);
    }
    const qs = ui.quizState;
    const dayData = getDayData(qs.day);

    let resultBanner = '';
    if (qs.submitted) {
      const scorePct = Math.round((qs.correctCount / qs.questions.length) * 100);
      const wrongCount = qs.questions.length - qs.correctCount;
      resultBanner = `
        <div class="card" style="border-color:${scorePct >= 70 ? 'var(--success-border)' : 'var(--warning-border)'};">
          <div class="card-header">
            <div>
              <span class="badge ${scorePct >= 70 ? 'badge-success' : 'badge-warning'}">Hasil Mini Quiz Day ${qs.day} · ${esc(learner.name)}</span>
              <h2 style="font-size:1.5rem;font-weight:800;margin-top:6px;">Skor: ${scorePct}% (${qs.correctCount} Benar · ${wrongCount} Salah)</h2>
              <p class="card-sub">
                ${qs.missedWords.length
          ? `Rekomendasi materi yang perlu diulang: <strong>${esc(qs.missedWords.join(', '))}</strong> (otomatis dimasukkan ke antrean Review SRS).`
          : 'Luar biasa! Tidak ada kosakata yang terlewat pada sesi ini.'}
              </p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${renderAmongQuizBtn('ulang', 'now!', 'data-action="quiz-retake" title="Kerjakan Lagi Mini Quiz"')}
              <button class="btn btn-primary" data-action="go-view" data-view="daily">Kembali ke Daily Learning</button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="stack-16">
        <div class="card">
          <div class="card-header" style="margin-bottom:0;">
            <div>
              <span class="badge ${state.activeLearner === 'p1' ? 'badge-p1' : 'badge-p2'}">Peserta: ${esc(learner.name)}</span>
              <h2 class="card-title" style="margin-top:6px;">Mini Quiz Day ${qs.day}: ${esc(dayData.theme)}</h2>
              <p class="card-sub">6 soal campuran (Pilihan Ganda, Melengkapi Kalimat, Grammar, Susun Kata, Terjemahan, Percakapan)</p>
            </div>
            <button class="btn btn-secondary btn-sm" data-action="quiz-retake">Acak Ulang Soal</button>
          </div>
        </div>

        ${resultBanner}

        ${qs.questions.map((q, idx) => {
      const userAns = qs.answers[q.id] || '';
      const isRight = qs.submitted && qs.evalResults && qs.evalResults[q.id];
      return `
            <div class="card">
              <div style="margin-bottom:8px;">
                <span class="badge badge-neutral">Soal ${idx + 1} · ${esc(q.label)}</span>
                <h3 class="card-title" style="margin-top:6px;">${esc(q.prompt)}</h3>
              </div>

              ${q.type === 'mc' ? `
                <div class="option-list">
                  ${q.options.map(opt => {
        let cls = '';
        if (qs.submitted) {
          if (opt === q.answer) cls = 'correct';
          else if (opt === userAns && opt !== q.answer) cls = 'wrong';
        } else if (opt === userAns) {
          cls = 'selected';
        }
        return `<button class="option-btn ${cls}" data-action="quiz-pick" data-qid="${q.id}" data-val="${esc(opt)}" ${qs.submitted ? 'disabled' : ''}>${esc(opt)}</button>`;
      }).join('')}
                </div>
              ` : q.type === 'order' ? `
                <div class="answer-tray">
                  ${qs.orderPicked.length
            ? qs.orderPicked.map((wi, pos) => `<button class="word-chip" data-action="quiz-order-remove" data-pos="${pos}" ${qs.submitted ? 'disabled' : ''}>${esc(q.words[wi])}</button>`).join('')
            : '<span class="card-sub">Klik kata di bawah untuk menyusun kalimat...</span>'}
                </div>
                <div class="word-chips">
                  ${q.words.map((w, wi) => {
              const used = qs.orderPicked.includes(wi);
              return `<button class="word-chip ${used ? 'used' : ''}" data-action="quiz-order-add" data-wi="${wi}" ${used || qs.submitted ? 'disabled' : ''}>${esc(w)}</button>`;
            }).join('')}
                </div>
              ` : `
                <input type="text" class="input" data-quiz-text="${q.id}" value="${esc(userAns)}" placeholder="Ketik jawaban bahasa Inggris..." ${qs.submitted ? 'disabled' : ''} />
              `}

              ${qs.submitted ? `
                <div class="feedback-box ${isRight ? 'ok' : 'err'}">
                  <strong>${isRight ? `${ICONS.check} Benar!` : `${ICONS.x} Belum tepat.`}</strong> ${esc(q.explanation)}
                </div>
              ` : ''}
            </div>
          `;
    }).join('')}

        ${!qs.submitted ? `
          <div style="display:flex;justify-content:flex-end;">
            <button class="btn btn-primary" data-action="quiz-submit">Kumpulkan & Hitung Skor</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== VIEW 9: WEEKLY EVALUATION ====================
  function buildWeeklyEval(weekNum, learnerId) {
    const startDay = (weekNum - 1) * 7 + 1;
    const endDay = weekNum * 7;
    const weekDays = getAllDays().filter(d => d.day >= startDay && d.day <= endDay);
    const sampleDayA = weekDays[0] || getDayData(1);
    const sampleDayB = weekDays[Math.min(3, weekDays.length - 1)] || sampleDayA;
    const sampleDayC = weekDays[weekDays.length - 1] || sampleDayA;
    const sentDay = weekDays.find(d => d.sentences) || getDayData(2);

    const vA = sampleDayA.vocab[0];
    const vB = sampleDayB.vocab[1] || sampleDayB.vocab[0];
    const sItem = sentDay.sentences.items[0];
    const gItem = sampleDayB.grammar[0];
    const tItem = sampleDayC.translation[0];
    const cItem = sampleDayC.conversation.turns[0];

    return {
      week: weekNum,
      learnerId: learnerId,
      submitted: false,
      answers: {},
      questions: [
        { id: 'w1', area: 'Kosakata', prompt: `Apa arti kata "${vA.word}" (Day ${sampleDayA.day})?`, type: 'mc', options: shuffleArray([vA.meaning, ...getDistractors(vA, 'meaning', 3)]), answer: vA.meaning, explanation: `"${vA.word}" = "${vA.meaning}".` },
        { id: 'w2', area: 'Kosakata', prompt: `Pilih kata yang tepat untuk arti "${vB.meaning}" (Day ${sampleDayB.day}):`, type: 'mc', options: shuffleArray([vB.word, ...getDistractors(vB, 'word', 3)]), answer: vB.word, explanation: `Kata yang tepat adalah "${vB.word}".` },
        { id: 'w3', area: 'Pemahaman Kalimat', prompt: `Apa makna dari ekspresi "${sItem.en}"?`, type: 'mc', options: shuffleArray([sItem.id, 'Saya sedang mencari buku catatan.', 'Tolong matikan lampu sekarang.', 'Kereta berangkat besok pagi.']), answer: sItem.id, explanation: `"${sItem.en}" berarti "${sItem.id}". ${sItem.usage}` },
        { id: 'w4', area: 'Grammar Dasar', prompt: gItem.prompt, type: 'mc', options: shuffleArray(gItem.options), answer: gItem.answer, explanation: gItem.explanation },
        { id: 'w5', area: 'Terjemahan', prompt: `Terjemahkan ke bahasa Inggris: "${tItem.prompt}"`, type: 'text', answer: tItem.answer, keywords: tItem.keywords || [], explanation: `Referensi: "${tItem.answer}".` },
        { id: 'w6', area: 'Percakapan', prompt: `Respons paling natural untuk "${cItem.line}":`, type: 'mc', options: shuffleArray([cItem.choices[0], 'Yesterday eating very window.', 'I am desk tomorrow.', 'No pencil happy.']), answer: cItem.choices[0], explanation: `"${cItem.choices[0]}" adalah respons natural sesuai konteks.` }
      ]
    };
  }

  function renderWeeklyEvaluation() {
    const learner = getLearner();
    const currentWeek = Math.ceil(state.currentDay / 7);
    const p1Evals = state.learners.p1.weeklyEvals || [];
    const p2Evals = state.learners.p2.weeklyEvals || [];

    if (!ui.evalState || ui.evalState.learnerId !== state.activeLearner) {
      ui.evalState = buildWeeklyEval(currentWeek, state.activeLearner);
    }
    const ev = ui.evalState;

    return `
      <div class="stack-16">
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-warning">Evaluasi Setiap 7 Hari · Syarat Kenaikan Level</span>
              <h2 class="card-title" style="margin-top:6px;">Weekly Evaluation — Week ${ev.week} (Day ${(ev.week - 1) * 7 + 1}–${ev.week * 7})</h2>
              <p class="card-sub">Level tidak naik otomatis karena jumlah hari. Peserta naik level hanya jika lulus Evaluasi Mingguan (≥ 75% Elementary, ≥ 78% Intermediate, ≥ 82% Upper Intermediate).</p>
            </div>
            <select class="select" id="evalWeekSelect" style="width:auto;">
              ${Array.from({ length: Math.max(3, Math.ceil(getAllDays().length / 7)) }, (_, i) => i + 1).map(w => `<option value="${w}" ${ev.week === w ? 'selected' : ''}>Week ${w} (Day ${(w - 1) * 7 + 1}–${w * 7})</option>`).join('')}
            </select>
          </div>

          <div class="grid-2">
            <div class="stat-card">
              <span class="badge badge-p1">${esc(state.learners.p1.name)}</span>
              <div style="font-size:1.15rem;font-weight:800;margin-top:6px;">Level: ${esc(state.learners.p1.level)}</div>
              <div class="stat-meta">Evaluasi selesai: ${p1Evals.length} · Skor terakhir: ${p1Evals.length ? p1Evals[p1Evals.length - 1].score + '%' : '-'}</div>
            </div>
            <div class="stat-card">
              <span class="badge badge-p2">${esc(state.learners.p2.name)}</span>
              <div style="font-size:1.15rem;font-weight:800;margin-top:6px;">Level: ${esc(state.learners.p2.level)}</div>
              <div class="stat-meta">Evaluasi selesai: ${p2Evals.length} · Skor terakhir: ${p2Evals.length ? p2Evals[p2Evals.length - 1].score + '%' : '-'}</div>
            </div>
          </div>
        </div>

        ${ev.submitted ? `
          <div class="card" style="border-color:${ev.score >= 75 ? 'var(--success-border)' : 'var(--warning-border)'};">
            <h3 class="card-title">Hasil Evaluasi Week ${ev.week} (${esc(learner.name)}): ${ev.score}%</h3>
            <p class="card-sub" style="margin-top:6px;">${esc(ev.promotionMsg)}</p>
            <div style="margin-top:12px;">
              <button class="btn btn-secondary btn-sm" data-action="eval-retake">Ulangi Evaluasi Week ${ev.week}</button>
            </div>
          </div>
        ` : ''}

        ${ev.questions.map((q, idx) => {
      const val = ev.answers[q.id] || '';
      const ok = ev.submitted && ev.results && ev.results[q.id];
      return `
            <div class="card">
              <span class="badge badge-neutral">Bagian ${idx + 1}: ${esc(q.area)}</span>
              <h3 class="card-title" style="margin-top:6px;">${esc(q.prompt)}</h3>
              ${q.type === 'mc' ? `
                <div class="option-list">
                  ${q.options.map(opt => {
        let cls = '';
        if (ev.submitted) {
          if (opt === q.answer) cls = 'correct';
          else if (opt === val && opt !== q.answer) cls = 'wrong';
        } else if (opt === val) cls = 'selected';
        return `<button class="option-btn ${cls}" data-action="eval-pick" data-qid="${q.id}" data-val="${esc(opt)}" ${ev.submitted ? 'disabled' : ''}>${esc(opt)}</button>`;
      }).join('')}
                </div>
              ` : `
                <input type="text" class="input" style="margin-top:10px;" data-eval-text="${q.id}" value="${esc(val)}" placeholder="Ketik terjemahan bahasa Inggris..." ${ev.submitted ? 'disabled' : ''} />
              `}
              ${ev.submitted ? `
                <div class="feedback-box ${ok ? 'ok' : 'err'}">
                  <strong>${ok ? `${ICONS.check} Benar` : `${ICONS.x} Perlu penguatan`}</strong> — ${esc(q.explanation)}
                </div>
              ` : ''}
            </div>
          `;
    }).join('')}

        ${!ev.submitted ? `
          <div style="display:flex;justify-content:flex-end;">
            <button class="btn btn-primary" data-action="eval-submit">Selesaikan Evaluasi & Cek Kelayakan Level</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== VIEW 10: PROGRESS ====================
  function renderProgress() {
    const p1 = state.learners.p1;
    const p2 = state.learners.p2;
    const s1 = getLearnerStats(p1);
    const s2 = getLearnerStats(p2);

    return `
      <div class="stack-16">
        <div class="grid-2">
          <div class="card">
            <div class="card-title" style="margin-bottom:4px;">Grafik Skor Mini Quiz (Perbandingan)</div>
            <div class="card-sub" style="margin-bottom:12px;">Perkembangan skor kuis harian ${esc(p1.name)} vs ${esc(p2.name)}</div>
            <div class="chart-box"><canvas id="quizTrendChart"></canvas></div>
          </div>

          <div class="card">
            <div class="card-title" style="margin-bottom:4px;">Penguasaan Kosakata</div>
            <div class="card-sub" style="margin-bottom:12px;">Perbandingan kosakata dipelajari, dikuasai, dan perlu review</div>
            <div class="chart-box"><canvas id="vocabCompareChart"></canvas></div>
          </div>
        </div>

        <div class="card">
          <div class="card-title" style="margin-bottom:12px;">Ringkasan Tabel Perbandingan Peserta</div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Metrik</th><th>${esc(p1.name)}</th><th>${esc(p2.name)}</th></tr>
              </thead>
              <tbody>
                <tr><td>Level Saat Ini</td><td><span class="badge badge-p1">${esc(p1.level)}</span></td><td><span class="badge badge-p2">${esc(p2.level)}</span></td></tr>
                <tr><td>Hari Selesai</td><td>${s1.completedDays} hari</td><td>${s2.completedDays} hari</td></tr>
                <tr><td>Total Kosakata Dipelajari</td><td>${s1.learned} kata</td><td>${s2.learned} kata</td></tr>
                <tr><td>Kosakata Dikuasai</td><td>${s1.mastered} kata</td><td>${s2.mastered} kata</td></tr>
                <tr><td>Rata-Rata Skor Mini Quiz</td><td>${s1.avgQuiz}%</td><td>${s2.avgQuiz}%</td></tr>
                <tr><td>Total Sesi Latihan</td><td>${p1.practiceHistory.length} sesi</td><td>${p2.practiceHistory.length} sesi</td></tr>
                <tr><td>Evaluasi Mingguan Lulus/Selesai</td><td>${p1.weeklyEvals.length} kali</td><td>${p2.weeklyEvals.length} kali</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <div class="card-title" style="margin-bottom:10px;">Riwayat Mini Quiz (${esc(p1.name)})</div>
            ${renderQuizHistoryTable(p1.quizHistory)}
          </div>
          <div class="card">
            <div class="card-title" style="margin-bottom:10px;">Riwayat Mini Quiz (${esc(p2.name)})</div>
            ${renderQuizHistoryTable(p2.quizHistory)}
          </div>
        </div>
      </div>
    `;
  }

  function renderQuizHistoryTable(history) {
    if (!history || !history.length) return '<p class="card-sub">Belum ada riwayat kuis.</p>';
    return `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Day</th><th>Skor</th><th>Benar</th><th>Tanggal</th></tr></thead>
          <tbody>
            ${history.slice().reverse().slice(0, 8).map(q => `
              <tr>
                <td><strong>Day ${q.day}</strong></td>
                <td><span class="badge ${q.score >= 70 ? 'badge-success' : 'badge-warning'}">${q.score}%</span></td>
                <td>${q.correct}/${q.total}</td>
                <td>${esc(q.date)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function mountProgressCharts() {
    if (typeof window.Chart !== 'function') return;
    destroyCharts();

    const p1 = state.learners.p1;
    const p2 = state.learners.p2;
    const s1 = getLearnerStats(p1);
    const s2 = getLearnerStats(p2);

    const daysSet = new Set([
      ...p1.quizHistory.map(q => q.day),
      ...p2.quizHistory.map(q => q.day)
    ]);
    const labels = daysSet.size ? [...daysSet].sort((a, b) => a - b).map(d => 'Day ' + d) : ['Day 1'];
    const p1Data = daysSet.size
      ? [...daysSet].sort((a, b) => a - b).map(d => {
        const found = p1.quizHistory.filter(q => q.day === d);
        return found.length ? found[found.length - 1].score : null;
      })
      : [0];
    const p2Data = daysSet.size
      ? [...daysSet].sort((a, b) => a - b).map(d => {
        const found = p2.quizHistory.filter(q => q.day === d);
        return found.length ? found[found.length - 1].score : null;
      })
      : [0];

    const styles = getComputedStyle(document.documentElement);
    const bodyStyles = getComputedStyle(document.body);
    const chartTextColor = bodyStyles.getPropertyValue('--text-muted').trim() || '#64748b';
    const chartGridColor = bodyStyles.getPropertyValue('--border').trim() || 'rgba(148,163,184,0.18)';
    const p1Color = bodyStyles.getPropertyValue('--p1').trim() || '#2563eb';
    const p2Color = bodyStyles.getPropertyValue('--p2').trim() || '#db2777';

    const c1 = document.getElementById('quizTrendChart');
    if (c1) {
      ui.charts.quiz = new window.Chart(c1, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            { label: p1.name, data: p1Data, borderColor: p1Color, backgroundColor: 'rgba(59,130,246,0.14)', tension: 0.35, spanGaps: true, fill: true },
            { label: p2.name, data: p2Data, borderColor: p2Color, backgroundColor: 'rgba(236,72,153,0.14)', tension: 0.35, spanGaps: true, fill: true }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: chartTextColor } } },
          scales: {
            x: { ticks: { color: chartTextColor }, grid: { color: chartGridColor } },
            y: { beginAtZero: true, max: 100, ticks: { color: chartTextColor }, grid: { color: chartGridColor } }
          }
        }
      });
    }

    const c2 = document.getElementById('vocabCompareChart');
    if (c2) {
      ui.charts.vocab = new window.Chart(c2, {
        type: 'bar',
        data: {
          labels: ['Dipelajari', 'Dikuasai', 'Perlu Review'],
          datasets: [
            { label: p1.name, data: [s1.learned, s1.mastered, s1.dueReview], backgroundColor: p1Color, borderRadius: 6 },
            { label: p2.name, data: [s2.learned, s2.mastered, s2.dueReview], backgroundColor: p2Color, borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: chartTextColor } } },
          scales: {
            x: { ticks: { color: chartTextColor }, grid: { color: chartGridColor } },
            y: { beginAtZero: true, ticks: { precision: 0, color: chartTextColor }, grid: { color: chartGridColor } }
          }
        }
      });
    }
  }

  // ==================== VIEW 11: SETTINGS ====================
  function renderSettings() {
    const audit = auditDeduplication();
    const nextSuggestedDay = audit.totalDays + 1;
    const roadmapPreview = FUTURE_ROADMAP.slice(0, 10);

    return `
      <div class="stack-16">
        <div class="grid-2">
          <div class="card">
            <div class="card-title" style="margin-bottom:12px;">Akun Saya (${esc(getLearner().name)})</div>
            <div class="form-group">
              <label class="form-label" for="myNameInput">Nama Tampilan</label>
              <input type="text" class="input" id="myNameInput" value="${esc(getLearner().name)}" />
            </div>
            <div class="form-group">
              <label class="form-label" for="myPinInput">PIN Login (4–6 digit angka)</label>
              <input type="password" inputmode="numeric" maxlength="6" class="input" id="myPinInput" value="${esc((state.pins && state.pins[state.activeLearner]) || '')}" placeholder="Contoh: 1111" />
            </div>
            <button class="btn btn-primary" data-action="save-names">Simpan Nama & PIN Saya</button>
          </div>

          <div class="card">
            <div class="card-title" style="margin-bottom:12px;">Pengaturan Audio (American English)</div>
            <div class="form-group">
              <label class="form-label" for="speechRateRange">Kecepatan Pengucapan: <strong id="speechRateLabel">${state.settings.speechRate}x</strong></label>
              <input type="range" id="speechRateRange" min="0.7" max="1.2" step="0.05" value="${state.settings.speechRate}" />
            </div>
            <button class="btn btn-secondary" data-action="speak" data-text="Welcome to Daily English Duo! Let's practice American English together.">${ICONS.volume} Tes Suara American English</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Cloud Sync Real-Time (Supabase)</div>
              <div class="card-sub">
                Status: <strong>${esc(cloud.statusText)}</strong>${cloud.lastSyncAt ? ' · Terakhir sinkron: ' + esc(cloud.lastSyncAt) : ''}.
                ${getSyncConfig().fromFile ? 'Konfigurasi aktif dari file <code>config.js</code>.' : 'Isi di bawah atau di file <code>config.js</code> agar otomatis tersambung di HP Fadil & Nana.'}
              </div>
            </div>
          </div>
          <div class="grid-3">
            <div class="form-group">
              <label class="form-label" for="sbUrlInput">Supabase Project URL</label>
              <input type="text" class="input" id="sbUrlInput" value="${esc(getSyncConfig().url)}" placeholder="https://xxxx.supabase.co" />
            </div>
            <div class="form-group">
              <label class="form-label" for="sbKeyInput">Anon / Publishable Key</label>
              <input type="password" class="input" id="sbKeyInput" value="${esc(getSyncConfig().anonKey)}" placeholder="eyJ... atau sb_publishable_..." />
            </div>
            <div class="form-group">
              <label class="form-label" for="sbRoomInput">Kode Ruang Bersama (Room ID)</label>
              <input type="text" class="input" id="sbRoomInput" value="${esc(getSyncConfig().roomId)}" placeholder="fadil-nana-duo" />
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" data-action="save-supabase">Simpan & Hubungkan Realtime</button>
            <button class="btn btn-secondary btn-sm" data-action="sync-now">Sinkronkan Sekarang</button>
          </div>
        </div>

        <div class="card">
          <div class="card-title" style="margin-bottom:6px;">Backup, Import, dan Reset Data Progres</div>
          <p class="card-sub" style="margin-bottom:14px;">Seluruh progres Fadil & Nana tersimpan otomatis di LocalStorage browser.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-primary" data-action="export-data">${ICONS.download} Export Data Progres (JSON)</button>
            <label class="btn btn-secondary" style="margin:0;">
              ${ICONS.upload} Import Data Progres (JSON)
              <input type="file" id="importDataInput" accept="application/json" style="display:none;" />
            </label>
            <button class="btn btn-danger" data-action="reset-progress">${ICONS.trash} Reset Semua Progres</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Manajer Kurikulum & Audit Anti-Duplikasi (Hingga Day 100+)</div>
              <div class="card-sub">Saat ini tersedia <strong>${audit.totalDays} hari</strong> aktif (${audit.totalUniqueWords} kosakata unik, ${audit.totalUniqueSentences} kalimat unik, <strong>${audit.duplicates.length} duplikasi</strong>).</div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="customDayJson">Tambah Materi Day ${nextSuggestedDay}–100 (JSON divalidasi otomatis terhadap seluruh riwayat kosakata & kalimat):</label>
            <textarea class="textarea" id="customDayJson" rows="5" placeholder='{"day": ${nextSuggestedDay}, "theme": "Cooking and Kitchen Talk", "themeId": "Memasak dan Dapur", "recommendedLevel": "Elementary", "summary": "...", "vocab": [ ... 10-15 kata baru ... ]}'></textarea>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
            <button class="btn btn-primary btn-sm" data-action="add-custom-day">Validasi & Tambahkan Day Baru</button>
            <button class="btn btn-secondary btn-sm" data-action="fill-day-template">Isi Contoh Template Day ${nextSuggestedDay}</button>
          </div>

          <div class="card-sub" style="margin-bottom:8px;"><strong>Roadmap Tema Lanjutan (Day 22–100 siap dikembangkan):</strong></div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${roadmapPreview.map(r => `<span class="badge badge-neutral">Day ${r.day}: ${esc(r.theme)}</span>`).join('')}
            <span class="badge badge-p1">+ ${FUTURE_ROADMAP.length - roadmapPreview.length} tema hingga Day 100</span>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== MAIN RENDER ====================
  function render() {
    syncChrome();
    destroyCharts();

    const main = document.getElementById('mainContent');
    let html = '';
    switch (state.activeView) {
      case 'dashboard': html = renderDashboard(); break;
      case 'daily': html = renderDailyLearning(); break;
      case 'vocabulary': html = renderVocabulary(); break;
      case 'sentences': html = renderDailySentences(); break;
      case 'practice': html = renderPractice(); break;
      case 'conversation': html = renderConversation(); break;
      case 'review': html = renderReview(); break;
      case 'quiz': html = renderMiniQuiz(); break;
      case 'evaluation': html = renderWeeklyEvaluation(); break;
      case 'progress': html = renderProgress(); break;
      case 'settings': html = renderSettings(); break;
      default: html = renderDashboard();
    }
    main.innerHTML = html;

    if (state.activeView === 'progress') {
      mountProgressCharts();
    }
  }

  // ==================== EVENT HANDLERS ====================
  const SIDEBAR_COLLAPSE_KEY = 'daily_english_duo_sidebar_collapsed_v1';

  function updateHamburgerAria() {
    const checkbox = document.getElementById('menuToggleCheckbox');
    const isMobile = window.innerWidth <= 960;
    const isOpen = isMobile
      ? document.getElementById('sidebar').classList.contains('open')
      : !document.body.classList.contains('sidebar-collapsed');
    if (checkbox) checkbox.checked = isOpen;
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
    document.body.classList.remove('drawer-open');
    updateHamburgerAria();
  }

  function initDesktopSidebarState() {
    try {
      if (window.localStorage.getItem(SIDEBAR_COLLAPSE_KEY) === '1') {
        document.body.classList.add('sidebar-collapsed');
      }
    } catch (e) { }
    updateHamburgerAria();
  }

  function toggleNavigationPanel() {
    if (window.innerWidth <= 960) {
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('sidebarOverlay');
      const willOpen = !sidebar.classList.contains('open');
      sidebar.classList.toggle('open', willOpen);
      overlay.classList.toggle('open', willOpen);
      document.body.classList.toggle('drawer-open', willOpen);
    } else {
      const collapsed = document.body.classList.toggle('sidebar-collapsed');
      try {
        window.localStorage.setItem(SIDEBAR_COLLAPSE_KEY, collapsed ? '1' : '0');
      } catch (e) { }
    }
    updateHamburgerAria();
  }

  function setupEvents() {
    initDesktopSidebarState();

    // Sidebar navigation
    document.getElementById('navList').addEventListener('click', e => {
      const btn = e.target.closest('.nav-btn');
      if (!btn) return;
      state.activeView = btn.dataset.view;
      saveState();
      closeMobileSidebar();
      render();
    });

    // Hamburger menu & mobile drawer
    const menuCheckbox = document.getElementById('menuToggleCheckbox');
    if (menuCheckbox) menuCheckbox.addEventListener('change', toggleNavigationPanel);
    document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);
    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeMobileSidebar);
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) {
        closeMobileSidebar();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && document.body.classList.contains('drawer-open')) {
        closeMobileSidebar();
      } else {
        updateHamburgerAria();
      }
    });

    // Dark / Light Mode toggle
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleColorMode);
    const authThemeToggleBtn = document.getElementById('authThemeToggleBtn');
    if (authThemeToggleBtn) authThemeToggleBtn.addEventListener('click', toggleColorMode);

    // 2-Account PIN Auth & Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
      closeMobileSidebar();
      setLoggedInAccount(null);
      authSelectedAccount = state.activeLearner === 'p1' ? 'p2' : 'p1';
      openAuthScreen();
    });
    document.getElementById('authPickP1').addEventListener('click', () => selectAuthAccount('p1'));
    document.getElementById('authPickP2').addEventListener('click', () => selectAuthAccount('p2'));
    document.getElementById('authSubmitBtn').addEventListener('click', attemptPinLogin);
    document.getElementById('authPinInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') attemptPinLogin();
    });

    // Modal controls
    document.getElementById('modalCancel').addEventListener('click', closeModal);
    document.getElementById('modalConfirm').addEventListener('click', () => {
      const fn = modalConfirmHandler;
      closeModal();
      if (typeof fn === 'function') fn();
    });

    // Delegated clicks inside #mainContent
    document.getElementById('mainContent').addEventListener('click', e => {
      const el = e.target.closest('[data-action]');
      if (!el) return;
      const action = el.dataset.action;

      if (action === 'go-view') {
        state.activeView = el.dataset.view;
        saveState();
        render();
      } else if (action === 'select-learner') {
        state.activeLearner = el.dataset.learner;
        saveState();
        render();
      } else if (action === 'switch-and-review') {
        state.activeLearner = el.dataset.learner;
        state.activeView = 'review';
        saveState();
        render();
      } else if (action === 'open-day') {
        const d = parseInt(el.dataset.day, 10);
        if (d <= state.currentDay) {
          state.viewingDay = d;
          state.activeView = 'daily';
          resetEphemeralForDayChange();
          saveState();
          render();
        }
      } else if (action === 'speak') {
        speakText(el.dataset.text || '');
      } else if (action === 'mic-check') {
        startMicCheck(el.dataset.key, el.dataset.target);
      } else if (action === 'mic-conv') {
        startMicCheck('conv-free', '', transcript => {
          const inp = document.getElementById('convFreeInput');
          if (inp && transcript) {
            const clean = transcript.charAt(0).toUpperCase() + transcript.slice(1);
            inp.value = /[.!?]$/.test(clean) ? clean : clean + '.';
            showToast('Suara berhasil diubah ke teks! Klik Kirim & Koreksi.', 'success');
          }
          render();
          const inp2 = document.getElementById('convFreeInput');
          if (inp2 && transcript) {
            const clean = transcript.charAt(0).toUpperCase() + transcript.slice(1);
            inp2.value = /[.!?]$/.test(clean) ? clean : clean + '.';
          }
        });
      } else if (action === 'speak-dialogue') {
        const dd = getDayData(parseInt(el.dataset.day, 10));
        if (dd && dd.sentences) {
          const full = dd.sentences.dialogue.map(l => l.en).join('. ');
          speakText(full);
        }
      } else if (action === 'mark-vocab-done') {
        const learner = getLearner();
        const steps = ensureDailySteps(learner, state.viewingDay);
        steps.vocab = true;
        registerDayVocabForLearner(learner, state.viewingDay);
        syncLearnerCompletedDay(learner, state.viewingDay);
        saveState();
        showToast(`Kosakata Day ${state.viewingDay} ditandai selesai untuk ${learner.name}.`, 'success');
        render();
      } else if (action === 'mark-sentences-done') {
        const targetDay = parseInt(el.dataset.day || state.viewingDay, 10);
        const learner = getLearner();
        const steps = ensureDailySteps(learner, targetDay);
        steps.sentences = true;
        saveState();
        showToast(`Daily Sentences Day ${targetDay} ditandai selesai untuk ${learner.name}.`, 'success');
        render();
      } else if (action === 'next-day') {
        advanceToNextDay();
      } else if (action === 'vocab-filter') {
        ui.vocabFilter = el.dataset.filter;
        render();
      } else if (action === 'toggle-mastery') {
        const pid = el.dataset.learner;
        if (pid !== state.activeLearner) return;
        const wordKey = el.dataset.word;
        const dayNum = parseInt(el.dataset.day, 10);
        const learner = state.learners[pid];
        registerDayVocabForLearner(learner, dayNum);
        const entry = learner.vocabProgress[wordKey];
        if (entry) {
          entry.mastered = !entry.mastered;
          if (entry.mastered && entry.srsStage < 2) {
            entry.srsStage = 2;
            entry.nextReviewDay = state.currentDay + SRS_INTERVALS[2];
          }
          saveState();
          render();
        }
      } else if (action === 'practice-tab') {
        ui.practiceTab = el.dataset.tab;
        ui.practiceIndex = 0;
        ui.practiceOrderSelected = [];
        ui.practiceFeedback = null;
        ui.duoFeedback = null;
        render();
      } else if (action === 'practice-mc') {
        const picked = el.dataset.picked;
        const answer = el.dataset.answer;
        const ok = picked === answer;
        ui.practiceFeedback = { ok: ok, picked: picked, msg: el.dataset.exp };
        const learner = getLearner();
        const tp = ensurePracticeProgress(learner, state.viewingDay)[ui.practiceTab];
        if (ok) tp.correct += 1;
        learner.practiceHistory.push({ day: state.viewingDay, type: ui.practiceTab, score: ok ? 100 : 0, total: 1, date: formatDate() });
        saveState();
        render();
      } else if (action === 'practice-next') {
        const learner = getLearner();
        const dayData = getDayData(state.viewingDay);
        const totals = {
          vocab: buildVocabPracticeItems(dayData).length,
          grammar: (dayData.grammar || []).length,
          translation: (dayData.translation || []).length
        };
        const tp = ensurePracticeProgress(learner, state.viewingDay)[ui.practiceTab];
        tp.idx += 1;
        if (tp.idx >= totals[ui.practiceTab]) {
          tp.done = true;
          ensureDailySteps(learner, state.viewingDay).practice = true;
          showToast(`Latihan ${ui.practiceTab} Day ${state.viewingDay} selesai!`, 'success');
        }
        ui.practiceOrderSelected = [];
        ui.practiceFeedback = null;
        saveState();
        render();
      } else if (action === 'practice-restart') {
        const learner = getLearner();
        const tabKey = el.dataset.tab;
        const prog = ensurePracticeProgress(learner, state.viewingDay);
        prog[tabKey] = { idx: 0, correct: 0, done: false };
        ui.practiceOrderSelected = [];
        ui.practiceFeedback = null;
        saveState();
        render();
      } else if (action === 'order-add') {
        ui.practiceOrderSelected.push(parseInt(el.dataset.idx, 10));
        render();
      } else if (action === 'order-remove') {
        ui.practiceOrderSelected.splice(parseInt(el.dataset.pos, 10), 1);
        render();
      } else if (action === 'order-reset') {
        ui.practiceOrderSelected = [];
        ui.practiceFeedback = null;
        render();
      } else if (action === 'order-check') {
        const dayData = getDayData(state.viewingDay);
        const learner = getLearner();
        const tp = ensurePracticeProgress(learner, state.viewingDay).grammar;
        const q = dayData.grammar[tp.idx];
        const built = ui.practiceOrderSelected.map(i => q.words[i]).join(' ');
        const ok = built.trim().toLowerCase() === el.dataset.answer.trim().toLowerCase();
        ui.practiceFeedback = { ok: ok, msg: el.dataset.exp };
        if (ok) tp.correct += 1;
        learner.practiceHistory.push({ day: state.viewingDay, type: 'grammar-order', score: ok ? 100 : 0, total: 1, date: formatDate() });
        saveState();
        render();
      } else if (action === 'check-translation') {
        const inputEl = document.getElementById('transInput');
        const val = inputEl ? inputEl.value : '';
        const kws = (el.dataset.keywords || '').split('|').filter(Boolean);
        const res = evaluateFreeEnglish(val, kws, el.dataset.ref, el.dataset.dir);
        ui.practiceFeedback = res;
        const learner = getLearner();
        const tp = ensurePracticeProgress(learner, state.viewingDay).translation;
        if (res.ok) tp.correct += 1;
        learner.practiceHistory.push({ day: state.viewingDay, type: 'translation', score: res.ok ? 100 : 50, total: 1, date: formatDate() });
        saveState();
        render();
      } else if (action === 'duo-answer') {
        const duo = ensureDuoSession(state.viewingDay);
        if (duo.turn !== state.activeLearner) return;
        const picked = el.dataset.picked;
        const answer = el.dataset.answer;
        const ok = picked === answer;
        ui.duoFeedback = { ok: ok, picked: picked, msg: el.dataset.exp };
        if (ok) duo.score[duo.turn] += 1;
        const turnLearner = state.learners[duo.turn];
        turnLearner.practiceHistory.push({ day: state.viewingDay, type: 'duo', score: ok ? 100 : 0, total: 1, date: formatDate() });
        saveState();
        render();
      } else if (action === 'duo-next') {
        const duo = ensureDuoSession(state.viewingDay);
        const total = buildVocabPracticeItems(getDayData(state.viewingDay)).length;
        duo.idx += 1;
        duo.turn = duo.turn === 'p1' ? 'p2' : 'p1';
        if (duo.idx >= total) {
          duo.done = true;
          ensureDailySteps(state.learners.p1, state.viewingDay).practice = true;
          ensureDailySteps(state.learners.p2, state.viewingDay).practice = true;
        }
        ui.duoFeedback = null;
        saveState();
        render();
      } else if (action === 'duo-restart') {
        state.duoSessions[state.viewingDay] = { turn: 'p1', idx: 0, score: { p1: 0, p2: 0 }, done: false };
        ui.duoFeedback = null;
        saveState();
        render();
      } else if (action === 'conv-pick') {
        const dayData = getDayData(state.viewingDay);
        const convState = ensureConvState(state.viewingDay);
        const turn = dayData.conversation.turns[convState.turnIdx];
        const responderId = el.dataset.responder;
        if (responderId !== state.activeLearner) return;
        convState.log.push({ speaker: turn.speaker, name: turn.speaker === 1 ? state.learners.p1.name : state.learners.p2.name, text: turn.line });
        convState.log.push({ speaker: responderId === 'p1' ? 1 : 2, name: state.learners[responderId].name, text: el.dataset.text });
        convState.turnIdx += 1;
        ui.convFeedback = { ok: true, msg: 'Respons tersimpan & dikirim ke partner secara real-time!' };
        ensureDailySteps(state.learners[responderId], state.viewingDay).practice = true;
        saveState();
        render();
      } else if (action === 'conv-free') {
        const inp = document.getElementById('convFreeInput');
        const val = inp ? inp.value.trim() : '';
        const dayData = getDayData(state.viewingDay);
        const convState = ensureConvState(state.viewingDay);
        const turn = dayData.conversation.turns[convState.turnIdx];
        const responderId = el.dataset.responder;
        if (responderId !== state.activeLearner) return;
        const res = evaluateFreeEnglish(val, [], turn.choices[0]);
        if (!val) {
          ui.convFeedback = res;
          render();
          return;
        }
        convState.log.push({ speaker: turn.speaker, name: turn.speaker === 1 ? state.learners.p1.name : state.learners.p2.name, text: turn.line });
        convState.log.push({ speaker: responderId === 'p1' ? 1 : 2, name: state.learners[responderId].name, text: val });
        convState.turnIdx += 1;
        ui.convFeedback = res;
        ensureDailySteps(state.learners[responderId], state.viewingDay).practice = true;
        saveState();
        render();
      } else if (action === 'conv-reset') {
        state.conversations[state.viewingDay] = { turnIdx: 0, log: [] };
        ui.convFeedback = null;
        saveState();
        render();
      } else if (action === 'review-tab') {
        ui.reviewTab = el.dataset.tab;
        ui.reviewFlipped = false;
        render();
      } else if (action === 'review-flip') {
        ui.reviewFlipped = true;
        render();
      } else if (action === 'srs-rate') {
        const learner = getLearner();
        const entry = learner.vocabProgress[el.dataset.word];
        if (entry) {
          if (el.dataset.result === 'good') {
            entry.srsStage = Math.min(SRS_INTERVALS.length - 1, (entry.srsStage || 0) + 1);
            entry.nextReviewDay = state.currentDay + SRS_INTERVALS[entry.srsStage];
            entry.wrongCount = 0;
            if (entry.srsStage >= 2) entry.mastered = true;
          } else {
            entry.srsStage = 0;
            entry.nextReviewDay = state.currentDay + SRS_INTERVALS[0];
            entry.wrongCount = (entry.wrongCount || 0) + 1;
            entry.mastered = false;
          }
          entry.lastReviewedDay = state.currentDay;
          saveState();
        }
        ui.reviewIdx += 1;
        ui.reviewFlipped = false;
        showToast('Jadwal Spaced Repetition diperbarui.', 'success');
        render();
      } else if (action === 'quiz-pick') {
        ui.quizState.answers[el.dataset.qid] = el.dataset.val;
        render();
      } else if (action === 'quiz-order-add') {
        ui.quizState.orderPicked.push(parseInt(el.dataset.wi, 10));
        const q4 = ui.quizState.questions.find(q => q.id === 'q4');
        ui.quizState.answers.q4 = ui.quizState.orderPicked.map(i => q4.words[i]).join(' ');
        render();
      } else if (action === 'quiz-order-remove') {
        ui.quizState.orderPicked.splice(parseInt(el.dataset.pos, 10), 1);
        const q4 = ui.quizState.questions.find(q => q.id === 'q4');
        ui.quizState.answers.q4 = ui.quizState.orderPicked.map(i => q4.words[i]).join(' ');
        render();
      } else if (action === 'quiz-retake') {
        ui.quizState = buildMiniQuiz(state.viewingDay, state.activeLearner);
        render();
      } else if (action === 'quiz-submit') {
        submitMiniQuiz();
      } else if (action === 'eval-pick') {
        ui.evalState.answers[el.dataset.qid] = el.dataset.val;
        render();
      } else if (action === 'eval-retake') {
        ui.evalState = buildWeeklyEval(ui.evalState.week, state.activeLearner);
        render();
      } else if (action === 'eval-submit') {
        submitWeeklyEval();
      } else if (action === 'save-supabase') {
        const url = (document.getElementById('sbUrlInput').value || '').trim();
        const key = (document.getElementById('sbKeyInput').value || '').trim();
        const room = (document.getElementById('sbRoomInput').value || '').trim() || 'fadil-nana-duo';
        saveLocalSyncConfig({ url: url, anonKey: key, roomId: room });
        initSupabaseSync(true);
      } else if (action === 'sync-now') {
        if (!cloud.client) {
          initSupabaseSync(true);
        } else {
          pushStateToCloud().then(() => showToast('Progres berhasil disinkronkan ke Supabase.', 'success'));
        }
      } else if (action === 'save-names') {
        const pid = state.activeLearner;
        const newName = (document.getElementById('myNameInput').value || '').trim() || (pid === 'p1' ? 'Fadil' : 'Nana');
        const newPin = (document.getElementById('myPinInput').value || '').trim();
        if (newPin && !/^\d{4,6}$/.test(newPin)) {
          showToast('PIN harus terdiri dari 4 sampai 6 digit angka.', 'error');
          return;
        }
        state.learners[pid].name = newName;
        if (newPin) {
          if (!state.pins) state.pins = { p1: '1111', p2: '2222' };
          state.pins[pid] = newPin;
        }
        saveState();
        showToast(`Profil & PIN ${newName} berhasil disimpan.`, 'success');
        render();
      } else if (action === 'export-data') {
        exportProgressJson();
      } else if (action === 'reset-progress') {
        openModal(
          'Reset Semua Progres?',
          'Seluruh progres belajar, nilai kuis, riwayat kosakata, dan evaluasi mingguan untuk Fadil dan Nana akan dikembalikan ke Day 1.',
          'Ya, Reset Progres',
          () => {
            state = createDefaultState();
            resetEphemeralForDayChange();
            saveState();
            showToast('Progres berhasil direset ke Day 1.', 'success');
            render();
          }
        );
      } else if (action === 'fill-day-template') {
        const nextD = auditDeduplication().totalDays + 1;
        const tpl = {
          day: nextD,
          theme: 'Cooking and Kitchen Talk',
          themeId: 'Memasak dan Dapur',
          recommendedLevel: 'Elementary',
          summary: 'Kosakata dapur dan memasak sehari-hari.',
          vocab: [
            { word: 'chop', meaning: 'memotong-motong', pron: 'cap', example: 'Chop the onions finely.', translation: 'Potong bawangnya halus.' },
            { word: 'boil', meaning: 'merebus', pron: 'boil', example: 'Boil the water first.', translation: 'Rebus airnya dulu.' },
            { word: 'simmer', meaning: 'memasak api kecil', pron: 'SI-mer', example: 'Let the soup simmer for ten minutes.', translation: 'Biarkan sup mendidih kecil sepuluh menit.' },
            { word: 'seasoning', meaning: 'bumbu penyedap', pron: 'SI-zuh-ning', example: 'Add a pinch of seasoning.', translation: 'Tambahkan sedikit bumbu.' },
            { word: 'ingredient', meaning: 'bahan masakan', pron: 'in-GRI-di-ent', example: 'Fresh ingredients taste better.', translation: 'Bahan segar rasanya lebih enak.' },
            { word: 'pan', meaning: 'wajan', pron: 'pen', example: 'Heat the pan with a little oil.', translation: 'Panaskan wajan dengan sedikit minyak.' },
            { word: 'stir', meaning: 'mengaduk', pron: 'ster', example: 'Stir the sauce slowly.', translation: 'Aduk sausnya perlahan.' },
            { word: 'recipe', meaning: 'resep masakan', pron: 'RE-suh-pi', example: 'I found an easy pasta recipe.', translation: 'Saya menemukan resep pasta mudah.' },
            { word: 'leftovers', meaning: 'makanan sisa', pron: 'LEFT-ou-verz', example: 'We can reheat the leftovers for lunch.', translation: 'Kita bisa menghangatkan makanan sisa untuk makan siang.' },
            { word: 'apron', meaning: 'celemek', pron: 'EI-pren', example: 'Put on an apron before frying.', translation: 'Pakai celemek sebelum menggoreng.' }
          ],
          grammar: [
            { type: 'fill', prompt: 'Please ___ the sauce so it does not burn.', options: ['stir', 'stirs', 'stirred', 'stirring'], answer: 'stir', explanation: 'Kalimat perintah memakai verb 1.' },
            { type: 'order', prompt: 'Susun kalimat:', words: ['water', 'Boil', 'the', 'first.'], answer: 'Boil the water first.', explanation: 'Kalimat instruksi diawali verb 1.' }
          ],
          translation: [
            { direction: 'ID-EN', prompt: 'Aduk sausnya perlahan.', answer: 'Stir the sauce slowly.', keywords: ['stir', 'sauce'] }
          ],
          conversation: {
            title: 'Cooking Dinner Together',
            context: 'Orang 1 dan Orang 2 memasak bersama di dapur.',
            turns: [
              { speaker: 1, line: 'Can you chop the vegetables while I boil the water?', hint: 'Setuju membantu.', choices: ['Sure, I can handle the veggies!', 'On it! Where is the recipe?'] }
            ]
          }
        };
        const ta = document.getElementById('customDayJson');
        if (ta) ta.value = JSON.stringify(tpl, null, 2);
      } else if (action === 'add-custom-day') {
        const ta = document.getElementById('customDayJson');
        try {
          const obj = JSON.parse(ta.value);
          const check = validateNewDayPayload(obj);
          if (!check.ok) {
            showToast(check.error, 'error');
            return;
          }
          state.customDays.push(obj);
          saveState();
          showToast(`Day ${obj.day} (${obj.theme}) berhasil ditambahkan tanpa duplikasi!`, 'success');
          render();
        } catch (err) {
          showToast('JSON tidak valid. Periksa tanda kutip dan koma.', 'error');
        }
      }
    });

    // Delegated input & change events inside #mainContent
    document.getElementById('mainContent').addEventListener('change', e => {
      if (e.target.id === 'daySelector') {
        state.viewingDay = parseInt(e.target.value, 10);
        resetEphemeralForDayChange();
        saveState();
        render();
      } else if (e.target.id === 'sentenceDaySelect') {
        state.viewingDay = parseInt(e.target.value, 10);
        saveState();
        render();
      } else if (e.target.id === 'evalWeekSelect') {
        ui.evalState = buildWeeklyEval(parseInt(e.target.value, 10), state.activeLearner);
        render();
      } else if (e.target.id === 'speechRateRange') {
        state.settings.speechRate = parseFloat(e.target.value);
        const lbl = document.getElementById('speechRateLabel');
        if (lbl) lbl.textContent = state.settings.speechRate + 'x';
        saveState();
      } else if (e.target.id === 'importDataInput') {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(reader.result);
            if (!imported.learners || !imported.learners.p1 || !imported.learners.p2) {
              showToast('File JSON bukan backup Daily English Duo yang valid.', 'error');
              return;
            }
            state = { ...createDefaultState(), ...imported };
            saveState();
            showToast('Data progres berhasil diimpor!', 'success');
            render();
          } catch (err) {
            showToast('Gagal membaca file JSON.', 'error');
          }
        };
        reader.readAsText(file);
      }
    });

    document.getElementById('mainContent').addEventListener('input', e => {
      if (e.target.id === 'vocabSearchInput') {
        ui.vocabSearch = e.target.value;
        render();
        const inp = document.getElementById('vocabSearchInput');
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      } else if (e.target.dataset.quizText && ui.quizState) {
        ui.quizState.answers[e.target.dataset.quizText] = e.target.value;
      } else if (e.target.dataset.evalText && ui.evalState) {
        ui.evalState.answers[e.target.dataset.evalText] = e.target.value;
      }
    });
  }

  function submitMiniQuiz() {
    const qs = ui.quizState;
    const learner = getLearner();
    registerDayVocabForLearner(learner, qs.day);

    let correct = 0;
    const missedWords = [];
    const evalResults = {};

    qs.questions.forEach(q => {
      const userAns = (qs.answers[q.id] || '').trim();
      let ok = false;
      if (q.type === 'text') {
        const lower = userAns.toLowerCase();
        const hits = (q.keywords || []).filter(k => lower.includes(k.toLowerCase()));
        ok = hits.length >= Math.max(1, Math.ceil((q.keywords || []).length / 2));
      } else {
        ok = userAns.toLowerCase() === q.answer.trim().toLowerCase();
      }
      evalResults[q.id] = ok;
      if (ok) {
        correct += 1;
      } else if (q.wordKey) {
        missedWords.push(q.wordKey);
        const vp = learner.vocabProgress[q.wordKey];
        if (vp) {
          vp.wrongCount = (vp.wrongCount || 0) + 1;
          vp.mastered = false;
          vp.srsStage = 0;
          vp.nextReviewDay = state.currentDay;
        }
      }
    });

    const score = Math.round((correct / qs.questions.length) * 100);
    qs.submitted = true;
    qs.correctCount = correct;
    qs.missedWords = missedWords;
    qs.evalResults = evalResults;

    ensureDailySteps(learner, qs.day).quiz = true;
    syncLearnerCompletedDay(learner, qs.day);
    learner.quizHistory.push({
      day: qs.day,
      score: score,
      correct: correct,
      total: qs.questions.length,
      date: formatDate(),
      missedWords: missedWords
    });
    saveState();
    showToast(`Mini Quiz selesai! Skor ${learner.name}: ${score}%`, 'success');
    render();
  }

  function submitWeeklyEval() {
    const ev = ui.evalState;
    const learner = getLearner();
    let correct = 0;
    const results = {};

    ev.questions.forEach(q => {
      const val = (ev.answers[q.id] || '').trim();
      let ok = false;
      if (q.type === 'text') {
        const lower = val.toLowerCase();
        const hits = (q.keywords || []).filter(k => lower.includes(k.toLowerCase()));
        ok = hits.length >= Math.max(1, Math.ceil((q.keywords || []).length / 2));
      } else {
        ok = val.toLowerCase() === q.answer.trim().toLowerCase();
      }
      results[q.id] = ok;
      if (ok) correct += 1;
    });

    const score = Math.round((correct / ev.questions.length) * 100);
    ev.submitted = true;
    ev.score = score;
    ev.results = results;

    // Evaluation-based level promotion (NEVER purely by day count)
    const currIdx = LEVELS.findIndex(l => l.id === learner.level);
    const nextLevel = LEVELS[currIdx + 1];
    let promotedTo = null;
    if (nextLevel && score >= nextLevel.minEvalScore) {
      learner.level = nextLevel.id;
      promotedTo = nextLevel.id;
      ev.promotionMsg = `Selamat! Berdasarkan hasil evaluasi (${score}% ≥ ${nextLevel.minEvalScore}%), level ${learner.name} resmi naik ke ${nextLevel.label}!`;
    } else if (nextLevel) {
      ev.promotionMsg = `Level tetap di ${learner.level}. Diperlukan skor evaluasi minimal ${nextLevel.minEvalScore}% untuk naik ke ${nextLevel.label}. Ulangi kosakata yang masih lemah di menu Review.`;
    } else {
      ev.promotionMsg = `Mantap! ${learner.name} sudah berada di level tertinggi (Upper Intermediate) dengan skor evaluasi ${score}%.`;
    }

    learner.weeklyEvals.push({
      week: ev.week,
      score: score,
      promotedTo: promotedTo,
      date: formatDate()
    });
    saveState();
    showToast(`Evaluasi Week ${ev.week} tersimpan (${score}%).`, 'success');
    render();
  }

  function exportProgressJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daily-english-duo-backup-day-${state.currentDay}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh.', 'success');
  }

  // ==================== COLOR MODE (LIGHT / DARK) ====================
  const COLOR_MODE_KEY = 'daily_english_duo_color_mode_v1';

  function getColorMode() {
    try {
      const saved = window.localStorage.getItem(COLOR_MODE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) { }
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }

  function applyColorMode(mode) {
    const m = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-color-mode', m);
    try {
      window.localStorage.setItem(COLOR_MODE_KEY, m);
    } catch (e) { }
    const nextTitle = m === 'dark' ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode';
    const topBtn = document.getElementById('themeToggleBtn');
    if (topBtn) topBtn.title = nextTitle;
    const authBtn = document.getElementById('authThemeToggleBtn');
    if (authBtn) authBtn.title = nextTitle;
    if (state && state.activeView === 'progress') {
      renderProgressCharts();
    }
  }

  function toggleColorMode() {
    const current = document.documentElement.getAttribute('data-color-mode') === 'dark' ? 'dark' : 'light';
    applyColorMode(current === 'dark' ? 'light' : 'dark');
  }

  // ==================== INIT ====================
  window.addEventListener('DOMContentLoaded', () => {
    applyColorMode(getColorMode());
    setupEvents();
    const logged = getLoggedInAccount();
    if (logged) {
      state.activeLearner = logged;
      render();
    } else {
      render();
      openAuthScreen();
    }
    initSupabaseSync(false);
  });
})();
