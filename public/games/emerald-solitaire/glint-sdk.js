(function () {
  if (window.GlintSDK) return;

  const STORAGE_PREFIX = 'glint_arcade_v1_';
  let audioCtx = null;
  let muted = false;
  let paused = false;
  let lang = 'zh';
  let currentSlug = 'game';
  let onPauseCb = null;
  let onRestartCb = null;
  let onLangCb = null;
  let hudRefs = {};
  let overlayEl = null;

  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    const savedLang = localStorage.getItem('glint_lang');
    lang = qLang === 'en' || qLang === 'zh' ? qLang : (savedLang === 'en' ? 'en' : 'zh');
    muted = localStorage.getItem(STORAGE_PREFIX + 'muted') === '1';
  } catch (_) {}

  function ensureAudio() {
    if (muted) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq, dur, type = 'sine', vol = 0.12, slideTo = null, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + dur);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  const sfx = {
    tap() { tone(520, 0.06, 'triangle', 0.10, 680); },
    move() { tone(320, 0.05, 'sine', 0.07, 380); },
    jump() { tone(280, 0.14, 'square', 0.08, 620); },
    shoot() { tone(760, 0.08, 'sawtooth', 0.06, 220); },
    hit() { tone(160, 0.12, 'sawtooth', 0.10, 70); },
    merge() { tone(440, 0.10, 'triangle', 0.11, 660); tone(660, 0.12, 'sine', 0.09, 880, 0.05); },
    score() { tone(587, 0.08, 'triangle', 0.10); tone(880, 0.12, 'triangle', 0.10, null, 0.06); },
    powerup() { tone(523, 0.08, 'sine', 0.10); tone(659, 0.08, 'sine', 0.10, null, 0.06); tone(1046, 0.15, 'triangle', 0.11, null, 0.12); },
    clear() { tone(480, 0.08, 'triangle', 0.10); tone(640, 0.09, 'triangle', 0.10, null, 0.05); tone(960, 0.14, 'sine', 0.10, null, 0.10); },
    win() {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.12, null, i * 0.09));
    },
    fail() {
      [340, 270, 200].forEach((f, i) => tone(f, 0.16, 'sawtooth', 0.09, f * 0.85, i * 0.10));
    },
  };

  function getHighScore(slug = currentSlug) {
    try {
      return Number(localStorage.getItem(STORAGE_PREFIX + 'best_' + slug) || 0) || 0;
    } catch (_) {
      return 0;
    }
  }

  function saveScore(slug, score) {
    const s = slug || currentSlug;
    const val = Math.max(0, Math.floor(Number(score) || 0));
    const prev = getHighScore(s);
    const isNew = val > prev;
    if (isNew) {
      try { localStorage.setItem(STORAGE_PREFIX + 'best_' + s, String(val)); } catch (_) {}
    }
    if (hudRefs.score) hudRefs.score.textContent = String(val);
    if (hudRefs.best) hudRefs.best.textContent = String(Math.max(prev, val));
    return { score: val, best: Math.max(prev, val), isNewBest: isNew };
  }

  function saveState(slug, data) {
    try {
      localStorage.setItem(STORAGE_PREFIX + 'state_' + (slug || currentSlug), JSON.stringify(data));
    } catch (_) {}
  }

  function loadState(slug, fallback = null) {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + 'state_' + (slug || currentSlug));
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function injectStyles() {
    if (document.getElementById('glint-sdk-style')) return;
    const style = document.createElement('style');
    style.id = 'glint-sdk-style';
    style.textContent = `
      :root {
        --glint-bg: #0b1220;
        --glint-surface: #131e33;
        --glint-border: rgba(148, 163, 184, 0.22);
        --glint-text: #f8fafc;
        --glint-muted: #94a3b8;
        --glint-gold: #f59e0b;
        --glint-emerald: #10b981;
      }
      #glint-hud {
        position: fixed; top: 0; left: 0; right: 0; height: 48px; z-index: 9000;
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 0 10px; background: rgba(11, 18, 32, 0.94);
        border-bottom: 1px solid var(--glint-border);
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
        color: var(--glint-text); box-sizing: border-box; user-select: none;
        backdrop-filter: blur(8px);
      }
      #glint-hud .gh-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
      #glint-hud .gh-title {
        font-weight: 800; font-size: 14px; letter-spacing: 0.01em;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #fef3c7;
      }
      #glint-hud .gh-stats { display: flex; align-items: center; gap: 6px; font-size: 12px; }
      #glint-hud .gh-pill {
        background: rgba(30, 41, 59, 0.95); border: 1px solid var(--glint-border);
        border-radius: 999px; padding: 3px 9px; display: flex; align-items: center; gap: 4px;
        white-space: nowrap;
      }
      #glint-hud .gh-pill strong { color: var(--glint-gold); font-variant-numeric: tabular-nums; }
      #glint-hud .gh-pill.best strong { color: var(--glint-emerald); }
      #glint-hud .gh-actions { display: flex; align-items: center; gap: 5px; }
      #glint-hud button {
        appearance: none; border: 1px solid var(--glint-border);
        background: #1e293b; color: #f8fafc; border-radius: 8px;
        height: 32px; min-width: 34px; padding: 0 8px; font-size: 12px; font-weight: 700;
        cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
        transition: transform 0.1s ease, border-color 0.15s ease, background 0.15s ease;
      }
      #glint-hud button:hover { border-color: var(--glint-gold); background: #26354d; }
      #glint-hud button:active { transform: scale(0.95); }
      #glint-overlay {
        position: fixed; inset: 48px 0 0 0; z-index: 8900;
        display: none; align-items: center; justify-content: center; padding: 16px;
        background: rgba(8, 13, 24, 0.84); backdrop-filter: blur(6px);
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #f8fafc;
      }
      #glint-overlay.show { display: flex; }
      #glint-overlay .go-card {
        width: min(400px, 100%); background: #131e33; border: 1px solid rgba(245, 158, 11, 0.4);
        border-radius: 18px; padding: 22px 20px; text-align: center;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
      }
      #glint-overlay .go-badge {
        display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 0.08em;
        text-transform: uppercase; color: #fbbf24; background: rgba(245, 158, 11, 0.14);
        border: 1px solid rgba(245, 158, 11, 0.35); border-radius: 999px; padding: 3px 10px;
        margin-bottom: 10px;
      }
      #glint-overlay h2 { margin: 0 0 8px; font-size: 22px; line-height: 1.25; color: #fff; }
      #glint-overlay p { margin: 0 0 16px; font-size: 14px; line-height: 1.55; color: #cbd5e1; }
      #glint-overlay .go-scores {
        display: flex; justify-content: center; gap: 12px; margin-bottom: 16px;
      }
      #glint-overlay .go-box {
        flex: 1; background: #0b1220; border: 1px solid var(--glint-border);
        border-radius: 12px; padding: 10px;
      }
      #glint-overlay .go-box span { display: block; font-size: 11px; color: #94a3b8; }
      #glint-overlay .go-box strong { font-size: 20px; color: #fbbf24; }
      #glint-overlay .go-box.best strong { color: #34d399; }
      #glint-overlay .go-btn {
        width: 100%; min-height: 44px; border: none; border-radius: 12px;
        background: linear-gradient(135deg, #f59e0b, #fbbf24); color: #0f172a;
        font-size: 15px; font-weight: 800; cursor: pointer;
      }
      #glint-overlay .go-btn:hover { filter: brightness(1.06); }
      @media (max-width: 520px) {
        #glint-hud .gh-title { max-width: 96px; font-size: 13px; }
        #glint-hud .gh-pill { padding: 2px 7px; font-size: 11px; }
      }
    `;
    document.head.appendChild(style);
  }

  function t(zh, en) {
    return lang === 'en' ? en : zh;
  }

  function refreshHUDText() {
    if (!hudRefs.root) return;
    if (hudRefs.title) hudRefs.title.textContent = t(hudRefs.meta.titleZh, hudRefs.meta.titleEn);
    if (hudRefs.scoreLabel) hudRefs.scoreLabel.textContent = t('得分', 'Score');
    if (hudRefs.bestLabel) hudRefs.bestLabel.textContent = t('最高', 'Best');
    if (hudRefs.pauseBtn) hudRefs.pauseBtn.textContent = paused ? '▶' : '⏸';
    if (hudRefs.pauseBtn) hudRefs.pauseBtn.title = paused ? t('继续', 'Resume') : t('暂停', 'Pause');
    if (hudRefs.muteBtn) hudRefs.muteBtn.textContent = muted ? '🔇' : '🔊';
    if (hudRefs.muteBtn) hudRefs.muteBtn.title = muted ? t('取消静音', 'Unmute') : t('静音', 'Mute');
    if (hudRefs.langBtn) hudRefs.langBtn.textContent = lang === 'en' ? '中' : 'EN';
    if (hudRefs.restartBtn) hudRefs.restartBtn.title = t('重新开始', 'Restart');
  }

  function mountHUD(opts = {}) {
    injectStyles();
    currentSlug = opts.slug || currentSlug;
    onPauseCb = opts.onPause || null;
    onRestartCb = opts.onRestart || null;
    onLangCb = opts.onLang || null;

    let bar = document.getElementById('glint-hud');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'glint-hud';
      document.body.prepend(bar);
    }
    const meta = {
      titleZh: opts.titleZh || '微光游乐场',
      titleEn: opts.titleEn || 'Glint Arcade',
    };
    bar.innerHTML = `
      <div class="gh-left">
        <span class="gh-title"></span>
        <div class="gh-stats">
          <span class="gh-pill"><span class="l-score"></span> <strong class="v-score">0</strong></span>
          <span class="gh-pill best"><span class="l-best"></span> <strong class="v-best">0</strong></span>
        </div>
      </div>
      <div class="gh-actions">
        <button type="button" class="b-pause" aria-label="Pause">⏸</button>
        <button type="button" class="b-mute" aria-label="Mute">🔊</button>
        <button type="button" class="b-lang" aria-label="Language">EN</button>
        <button type="button" class="b-restart" aria-label="Restart">↻</button>
      </div>
    `;

    hudRefs = {
      root: bar,
      meta,
      title: bar.querySelector('.gh-title'),
      scoreLabel: bar.querySelector('.l-score'),
      bestLabel: bar.querySelector('.l-best'),
      score: bar.querySelector('.v-score'),
      best: bar.querySelector('.v-best'),
      pauseBtn: bar.querySelector('.b-pause'),
      muteBtn: bar.querySelector('.b-mute'),
      langBtn: bar.querySelector('.b-lang'),
      restartBtn: bar.querySelector('.b-restart'),
    };
    hudRefs.best.textContent = String(getHighScore(currentSlug));

    hudRefs.pauseBtn.addEventListener('click', () => {
      sfx.tap();
      setPaused(!paused);
    });
    hudRefs.muteBtn.addEventListener('click', () => {
      muted = !muted;
      try { localStorage.setItem(STORAGE_PREFIX + 'muted', muted ? '1' : '0'); } catch (_) {}
      refreshHUDText();
      if (!muted) sfx.tap();
    });
    hudRefs.langBtn.addEventListener('click', () => {
      sfx.tap();
      setLang(lang === 'en' ? 'zh' : 'en');
    });
    hudRefs.restartBtn.addEventListener('click', () => {
      sfx.tap();
      hideOverlay();
      paused = false;
      refreshHUDText();
      if (onRestartCb) onRestartCb();
    });

    if (!overlayEl) {
      overlayEl = document.createElement('div');
      overlayEl.id = 'glint-overlay';
      document.body.appendChild(overlayEl);
    }

    refreshHUDText();
    return hudRefs;
  }

  function setPaused(val) {
    paused = !!val;
    refreshHUDText();
    if (onPauseCb) onPauseCb(paused);
    if (paused) {
      showOverlay({
        badgeZh: '已暂停',
        badgeEn: 'PAUSED',
        titleZh: hudRefs.meta ? hudRefs.meta.titleZh : '游戏暂停',
        titleEn: hudRefs.meta ? hudRefs.meta.titleEn : 'Game Paused',
        descZh: '点击下方按钮随时继续当前进度。',
        descEn: 'Tap below whenever you are ready to resume.',
        btnZh: '继续游戏',
        btnEn: 'Resume',
        onAction: () => setPaused(false),
      });
    } else {
      hideOverlay();
    }
  }

  function showOverlay(cfg = {}) {
    if (!overlayEl) {
      injectStyles();
      overlayEl = document.createElement('div');
      overlayEl.id = 'glint-overlay';
      document.body.appendChild(overlayEl);
    }
    const showScores = typeof cfg.score === 'number';
    const best = typeof cfg.best === 'number' ? cfg.best : getHighScore(currentSlug);
    overlayEl.innerHTML = `
      <div class="go-card">
        <div class="go-badge">${t(cfg.badgeZh || '微光游乐场', cfg.badgeEn || 'GLINT ARCADE')}</div>
        <h2>${t(cfg.titleZh || '', cfg.titleEn || '')}</h2>
        <p>${t(cfg.descZh || '', cfg.descEn || '')}</p>
        ${showScores ? `
          <div class="go-scores">
            <div class="go-box"><span>${t('本局得分', 'Score')}</span><strong>${cfg.score}</strong></div>
            <div class="go-box best"><span>${t('历史最高', 'Best')}</span><strong>${best}</strong></div>
          </div>
        ` : ''}
        <button type="button" class="go-btn">${t(cfg.btnZh || '开始游戏', cfg.btnEn || 'Play Now')}</button>
      </div>
    `;
    overlayEl.classList.add('show');
    const btn = overlayEl.querySelector('.go-btn');
    btn.addEventListener('click', () => {
      sfx.tap();
      hideOverlay();
      if (cfg.onAction) cfg.onAction();
    });
  }

  function hideOverlay() {
    if (overlayEl) overlayEl.classList.remove('show');
  }

  function setLang(next) {
    if (next !== 'en' && next !== 'zh') return;
    lang = next;
    try { localStorage.setItem('glint_lang', lang); } catch (_) {}
    refreshHUDText();
    if (onLangCb) onLangCb(lang);
  }

  window.addEventListener('message', (ev) => {
    if (ev && ev.data && ev.data.type === 'glint-set-lang') {
      setLang(ev.data.lang);
    }
  });

  // Platform distribution SDK interface layer (stubbed to no-op for website version)
  const platformAdapter = {
    name: 'web-static',
    gameplayStart() {},
    gameplayStop() {},
    happyTime() {},
    async requestMidgameAd() {
      return { shown: false, reason: 'website-no-ads' };
    },
    async requestRewardedAd() {
      return { shown: false, rewarded: false, reason: 'website-no-ads' };
    },
  };

  window.GlintSDK = {
    version: '1.0.0',
    platform: platformAdapter.name,
    mountHUD,
    showOverlay,
    hideOverlay,
    setScore(v) { return saveScore(currentSlug, v); },
    saveScore,
    getHighScore,
    saveState,
    loadState,
    getLang: () => lang,
    setLang,
    t,
    isMuted: () => muted,
    isPaused: () => paused,
    setPaused,
    sfx,
    gameplayStart: () => platformAdapter.gameplayStart(),
    gameplayStop: () => platformAdapter.gameplayStop(),
    happyTime: () => platformAdapter.happyTime(),
    requestMidgameAd: () => platformAdapter.requestMidgameAd(),
    requestRewardedAd: () => platformAdapter.requestRewardedAd(),
  };
})();
