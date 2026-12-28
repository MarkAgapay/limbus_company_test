/**
 * Limbus Company: Sinner Compatibility Evaluation (Form 13-B)
 * Main Application Controller
 */

(function () {
  "use strict";

  const DATA = window.LIMBUS_DATA;
  const SINNER_ORDER = [
    "yisang", "faust", "don", "ryoshu", "meursault", "honglu",
    "heathcliff", "ishmael", "rodion", "sinclair", "outis", "gregor"
  ];

  const QUIZ_LENGTH = 10;

  // Application State
  const state = {
    screen: "intro", // 'intro' | 'quiz' | 'processing' | 'result'
    candidateName: "",
    currentQ: 0,
    activeQuestions: [], // 10 randomly drawn & shuffled questions from the full bank
    answers: new Array(QUIZ_LENGTH).fill(null), // stores original option index 0..3
    optionOrders: [], // per-question shuffled display order of original option indices
    isTransitioning: false,
    lastResult: null,
    activeDialogueTab: "reaction",
    previewSinnerId: null,
    chibiVoiceCycle: 0,
    activeCantoBgIndex: -1,
    disclaimerIndex: 0,
    processingTimers: []
  };

  // Initialize Cabin Radio Engine
  const audio = new window.CabinAudioEngine(DATA.musicTracks);

  // DOM Cache
  const el = {
    html: document.documentElement,
    metaTheme: document.getElementById("meta-theme-color"),
    ambientBg: document.getElementById("ambient-bg-image"),

    // Header & Audio Controls
    btnBrandHome: document.getElementById("btn-brand-home"),
    btnAudioToggle: document.getElementById("btn-audio-toggle"),
    audioPlayIcon: document.getElementById("audio-play-icon"),
    audioBtnLabel: document.getElementById("audio-btn-label"),
    btnAudioDrawer: document.getElementById("btn-audio-drawer"),
    audioDrawerBackdrop: document.getElementById("audio-drawer-backdrop"),
    audioDrawer: document.getElementById("audio-drawer"),
    audioSheetHandle: document.getElementById("audio-sheet-handle"),
    audioDrawerHeader: document.getElementById("audio-drawer-header"),
    btnCloseAudioDrawer: document.getElementById("btn-close-audio-drawer"),
    audioTrackTitle: document.getElementById("audio-track-title"),
    audioTrackArtist: document.getElementById("audio-track-artist"),
    audioStatusBar: document.getElementById("audio-status-bar"),
    audioStatusText: document.getElementById("audio-status-text"),
    btnPrevTrack: document.getElementById("btn-prev-track"),
    btnDrawerPlay: document.getElementById("btn-drawer-play"),
    drawerPlayText: document.getElementById("drawer-play-text"),
    btnNextTrack: document.getElementById("btn-next-track"),
    btnShuffleTrack: document.getElementById("btn-shuffle-track"),
    btnQuickMute: document.getElementById("btn-quick-mute"),
    quickMuteIcon: document.getElementById("quick-mute-icon"),
    headerVolumeSlider: document.getElementById("header-volume-slider"),
    btnDrawerMute: document.getElementById("btn-drawer-mute"),
    masterVolumeSlider: document.getElementById("master-volume-slider"),
    masterVolPct: document.getElementById("master-vol-pct"),
    audioVolumeSlider: document.getElementById("audio-volume-slider"),
    musicVolPct: document.getElementById("music-vol-pct"),
    voiceVolumeSlider: document.getElementById("voice-volume-slider"),
    voiceVolPct: document.getElementById("voice-vol-pct"),
    sfxVolumeSlider: document.getElementById("sfx-volume-slider"),
    sfxVolPct: document.getElementById("sfx-vol-pct"),
    btnSfxToggle: document.getElementById("btn-sfx-toggle"),
    audioTrackList: document.getElementById("audio-track-list"),

    btnOpenArchive: document.getElementById("btn-open-archive"),
    btnThemeToggle: document.getElementById("btn-theme-toggle"),
    themeBtnLabel: document.getElementById("theme-btn-label"),

    // Screens
    screenIntro: document.getElementById("screen-intro"),
    screenQuiz: document.getElementById("screen-quiz"),
    screenProcessing: document.getElementById("screen-processing"),
    screenResult: document.getElementById("screen-result"),

    // Intro Elements
    candidateInput: document.getElementById("candidate-name"),
    btnStartQuiz: document.getElementById("btn-start-quiz"),
    btnIntroArchive: document.getElementById("btn-intro-archive"),
    introSinnerStrip: document.getElementById("intro-sinner-strip"),
    btnCycleCantoBg: document.getElementById("btn-cycle-canto-bg"),
    introCantoBgLabel: document.getElementById("intro-canto-bg-label"),

    // Quiz Elements
    quizStepCounter: document.getElementById("quiz-step-counter"),
    quizPercentLabel: document.getElementById("quiz-percent-label"),
    quizProgressStops: document.getElementById("quiz-progress-stops"),
    questionCard: document.getElementById("question-card"),
    questionBannerImg: document.getElementById("question-banner-img"),
    questionCode: document.getElementById("question-code"),
    questionLocation: document.getElementById("question-location"),
    questionPrompt: document.getElementById("question-prompt"),
    questionHrNote: document.getElementById("question-hr-note"),
    optionsGrid: document.getElementById("options-grid"),
    btnPrevQuestion: document.getElementById("btn-prev-question"),
    btnNextQuestion: document.getElementById("btn-next-question"),

    // Processing Elements
    processingLogList: document.getElementById("processing-log-list"),
    btnSkipProcessing: document.getElementById("btn-skip-processing"),

    // Result Elements
    resultCard: document.getElementById("result-card"),
    resultExtractionClass: document.getElementById("result-extraction-class"),
    resultSplashImg: document.getElementById("result-splash-img"),
    resultResonancePill: document.getElementById("result-resonance-pill"),
    resultIdPhoto: document.getElementById("result-id-photo"),
    resultIdSerial: document.getElementById("result-id-serial"),
    resultEmblemImg: document.getElementById("result-emblem-img"),
    resultCardWatermark: document.getElementById("result-card-watermark"),
    btnResultChibi: document.getElementById("btn-result-chibi"),
    resultChibiImg: document.getElementById("result-chibi-img"),
    resultVoiceBar: document.getElementById("result-voice-bar"),
    resultCandidateLine: document.getElementById("result-candidate-line"),
    resultSinnerNumber: document.getElementById("result-sinner-number"),
    resultSinAffinity: document.getElementById("result-sin-affinity"),
    resultSinnerName: document.getElementById("result-sinner-name"),
    resultSinnerEpithet: document.getElementById("result-sinner-epithet"),
    resultSinnerQuote: document.getElementById("result-sinner-quote"),
    resultStamp: document.getElementById("result-stamp"),
    resultManifestPill: document.getElementById("result-manifest-pill"),
    resultPolarityTag: document.getElementById("result-polarity-tag"),
    resultDesignation: document.getElementById("result-designation"),
    resultDirectionCopy: document.getElementById("result-direction-copy"),
    resultAboutHeading: document.getElementById("result-about-heading"),
    resultReactionTag: document.getElementById("result-reaction-tag"),
    resultPersonality: document.getElementById("result-personality"),
    resultVerdictHeadline: document.getElementById("result-verdict-headline"),
    resultVerdictBody: document.getElementById("result-verdict-body"),
    resultDialogueBox: document.getElementById("result-dialogue-box"),
    resultDialogueAvatar: document.getElementById("result-dialogue-avatar"),
    resultDialogueSpeaker: document.getElementById("result-dialogue-speaker"),
    resultDialogueContext: document.getElementById("result-dialogue-context"),
    resultDialogueRecipient: document.getElementById("result-dialogue-recipient"),
    btnDialogueVoice: document.getElementById("btn-dialogue-voice"),
    resultDialogueStage: document.getElementById("result-dialogue-stage"),
    resultDialogueAction: document.getElementById("result-dialogue-action"),
    resultHrMemo: document.getElementById("result-hr-memo"),
    resultDialoguePrompts: document.getElementById("result-dialogue-prompts"),
    btnDialogueReaction: document.getElementById("btn-dialogue-reaction"),
    btnDialogueCombat: document.getElementById("btn-dialogue-combat"),
    btnDialogueCabin: document.getElementById("btn-dialogue-cabin"),
    resultSyncBig: document.getElementById("result-sync-big"),
    resultSyncTier: document.getElementById("result-sync-tier"),
    resultSyncNote: document.getElementById("result-sync-note"),
    resultSyncBar: document.getElementById("result-sync-bar"),
    resultSyncHits: document.getElementById("result-sync-hits"),
    resultSyncKind: document.getElementById("result-sync-kind"),
    resultWeakestSync: document.getElementById("result-weakest-sync"),
    resultTop3: document.getElementById("result-top3"),
    btnRetakeQuiz: document.getElementById("btn-retake-quiz"),
    btnCopyResult: document.getElementById("btn-copy-result"),
    btnResultArchive: document.getElementById("btn-result-archive"),

    // Modals & Toast
    archiveModal: document.getElementById("archive-modal"),
    archiveModalPanel: document.getElementById("archive-modal-panel"),
    archiveSheetHandle: document.getElementById("archive-sheet-handle"),
    archiveModalHead: document.getElementById("archive-modal-head"),
    archiveGrid: document.getElementById("archive-grid"),
    btnCloseArchive: document.getElementById("btn-close-archive"),

    previewModal: document.getElementById("sinner-preview-modal"),
    previewModalPanel: document.getElementById("preview-modal-panel"),
    previewBanner: document.getElementById("preview-banner"),
    btnClosePreview: document.getElementById("btn-close-preview"),
    previewSplashImg: document.getElementById("preview-splash-img"),
    btnPreviewStanding: document.getElementById("btn-preview-standing"),
    previewStandingImg: document.getElementById("preview-standing-img"),
    btnPreviewChibi: document.getElementById("btn-preview-chibi"),
    previewChibiImg: document.getElementById("preview-chibi-img"),
    previewVoiceBar: document.getElementById("preview-voice-bar"),
    previewIdImg: document.getElementById("preview-id-img"),
    previewIdCode: document.getElementById("preview-id-code"),
    previewSinnerNum: document.getElementById("preview-sinner-num"),
    previewSinnerName: document.getElementById("preview-sinner-name"),
    previewSinnerEpithet: document.getElementById("preview-sinner-epithet"),
    previewSinnerQuote: document.getElementById("preview-sinner-quote"),
    previewSinnerBio: document.getElementById("preview-sinner-bio"),
    previewSinnerMemo: document.getElementById("preview-sinner-memo"),
    previewSinnerIdTitle: document.getElementById("preview-sinner-id-title"),
    previewSinnerEgoLabel: document.getElementById("preview-sinner-ego-label"),
    previewSinnerEgoTitle: document.getElementById("preview-sinner-ego-title"),
    previewSinnerCorrosion: document.getElementById("preview-sinner-corrosion"),
    previewSinnerTier: document.getElementById("preview-sinner-tier"),
    btnPreviewPrev: document.getElementById("btn-preview-prev"),
    btnPreviewNext: document.getElementById("btn-preview-next"),
    previewNavCounter: document.getElementById("preview-nav-counter"),

    toast: document.getElementById("toast")
  };

  /* ==================== UTILITIES ==================== */
  function makeFallbackSvg(label, accent = "#d9303e") {
    const safeLabel = String(label || "LCB").slice(0, 14).replace(/[<>&"]/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#161219"/>
      <rect x="10" y="10" width="300" height="180" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="6 4" opacity="0.65"/>
      <text x="160" y="96" fill="#dfb258" font-family="Georgia,serif" font-size="22" font-weight="700" text-anchor="middle">${safeLabel}</text>
      <text x="160" y="124" fill="#9e958b" font-family="monospace" font-size="11" text-anchor="middle">LCB ARCHIVE IMAGE</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const IS_FILE_PROTOCOL = window.location.protocol === "file:";

  function deriveWikiGgMirror(url) {
    if (!url || !url.includes("static.wikia.nocookie.net")) return null;
    const match = url.match(/\/([^/]+\.(?:png|jpg|jpeg|webp))\/revision\//i);
    if (!match) return null;
    const filename = match[1];
    if (filename === "Site-logo.png") return "https://limbuscompany.wiki.gg/images/Limbus_Company_Logo.png";
    if (filename === "Mephistophelese_side_view_TGS.png") return "https://limbuscompany.wiki.gg/images/Mephistopheles_Side.png";
    return `https://limbuscompany.wiki.gg/images/${filename}`;
  }

  function resolveImgUrl(primaryUrl, explicitFallback) {
    if (IS_FILE_PROTOCOL) {
      return explicitFallback || deriveWikiGgMirror(primaryUrl) || primaryUrl;
    }
    return primaryUrl;
  }

  function attachFallback(imgEl, label, accent, explicitFallback) {
    if (!imgEl) return;
    imgEl.dataset.fallbackStage = "0";
    imgEl.onerror = function () {
      const stage = Number(this.dataset.fallbackStage || "0");
      if (stage === 0) {
        const mirror = explicitFallback || deriveWikiGgMirror(this.src);
        if (mirror && mirror !== this.src) {
          this.dataset.fallbackStage = "1";
          this.src = mirror;
          return;
        }
      }
      if (stage < 2) {
        this.dataset.fallbackStage = "2";
        this.src = makeFallbackSvg(label, accent);
      }
    };
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  function setBackdrop(imageUrl, fallbackUrl) {
    const chosen = resolveImgUrl(imageUrl, fallbackUrl);
    if (!chosen) return;
    el.ambientBg.style.backgroundImage = `url("${chosen}")`;
  }

  function applyRandomLandingBackground(avoidCurrent = false) {
    const list = DATA.cantoBackgrounds || [];
    if (!list.length) {
      setBackdrop(DATA.brandAssets.heroBg, DATA.brandAssets.heroBgFallback);
      return;
    }
    let idx = Math.floor(Math.random() * list.length);
    if (avoidCurrent && list.length > 1 && idx === state.activeCantoBgIndex) {
      idx = (idx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    }
    state.activeCantoBgIndex = idx;
    const chosen = list[idx];
    setBackdrop(chosen.url, chosen.url);
    if (el.introCantoBgLabel) {
      el.introCantoBgLabel.textContent = `SECTOR: ${chosen.canto.toUpperCase()} · ${chosen.title.toUpperCase()}`;
    }
  }

  function preloadImage(url, fallbackUrl) {
    const chosen = resolveImgUrl(url, fallbackUrl);
    if (!chosen) return;
    const img = new Image();
    img.src = chosen;
  }

  /* ==================== THEME MANAGEMENT ==================== */
  function applyTheme(theme, notify = false) {
    const normalized = theme === "light" ? "light" : "dark";
    el.html.dataset.theme = normalized;
    el.metaTheme.setAttribute("content", normalized === "light" ? "#efe8d8" : "#0b090c");
    el.themeBtnLabel.textContent = normalized === "light" ? "Dark" : "Light";
    try {
      localStorage.setItem("lcb_theme", normalized);
    } catch (_) { }

    if (notify) {
      audio.playTick();
      showToast(
        normalized === "light"
          ? "Switched to LCE Archival Paper Mode"
          : "Switched to Mephistopheles Night Shift"
      );
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("lcb_theme");
    } catch (_) { }
    applyTheme(saved || "dark", false);
  }

  /* ==================== AUDIO UI BINDING ==================== */
  const PLAY_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  const PAUSE_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
  const SPINNER_SVG = '<svg class="audio-spinner-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="9" opacity="0.25"/><path d="M12 3a9 9 0 0 1 9 9"/></svg>';
  const VOL_HIGH_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  const VOL_LOW_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
  const VOL_MUTED_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

  function renderTrackList() {
    el.audioTrackList.innerHTML = "";
    DATA.musicTracks.forEach((track, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "track-item" + (idx === audio.currentIndex ? " is-current" : "");
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === audio.currentIndex));
      btn.innerHTML = `
        <span>
          <span class="track-item-title">${track.title}</span>
          <span class="track-item-sub">${track.artist} · ${track.cabinLabel}</span>
        </span>
        <span class="track-item-right">
          <span class="track-item-spinner" aria-hidden="true"></span>
          <span class="track-item-num">0${idx + 1}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        audio.selectTrack(idx, true);
      });
      el.audioTrackList.appendChild(btn);
    });
  }

  function syncAudioUi(audioState) {
    const playing = audioState.isPlaying;
    const loading = Boolean(playing && audioState.isLoading);

    el.btnAudioToggle.classList.toggle("is-loading", loading);
    el.btnAudioToggle.classList.toggle("is-playing", playing && !loading);
    el.btnAudioToggle.setAttribute("aria-busy", String(loading));
    el.audioPlayIcon.innerHTML = loading ? SPINNER_SVG : (playing ? PAUSE_SVG : PLAY_SVG);
    el.audioBtnLabel.textContent = loading ? "Loading" : (playing ? "On Air" : "Radio");

    el.btnDrawerPlay.classList.toggle("is-loading", loading);
    el.btnDrawerPlay.setAttribute("aria-busy", String(loading));
    el.drawerPlayText.textContent = loading
      ? "Loading Song..."
      : (playing ? "Pause Cabin Audio" : "Play Cabin Audio");

    el.audioTrackTitle.textContent = audioState.track.title;
    el.audioTrackArtist.textContent = `${audioState.track.artist} · ${audioState.track.source}`;
    if (el.audioStatusBar) {
      el.audioStatusBar.classList.toggle("is-loading", loading);
    }
    el.audioStatusText.textContent = audioState.statusText;

    const muted = audioState.isMuted || audioState.masterVolume === 0;
    const masterVal = muted ? 0 : audioState.masterVolume;

    el.btnQuickMute.classList.toggle("is-muted", muted);
    el.btnQuickMute.setAttribute("aria-pressed", String(muted));
    el.btnAudioDrawer.classList.toggle("has-muted-state", muted);
    el.quickMuteIcon.innerHTML = muted
      ? VOL_MUTED_SVG
      : masterVal < 0.45
        ? VOL_LOW_SVG
        : VOL_HIGH_SVG;

    el.btnDrawerMute.classList.toggle("is-muted-active", muted);
    el.btnDrawerMute.setAttribute("aria-pressed", String(muted));
    el.btnDrawerMute.textContent = muted ? "MUTED" : "MUTE ALL";

    el.headerVolumeSlider.value = String(masterVal);
    el.masterVolumeSlider.value = String(masterVal);
    el.masterVolPct.textContent = `${Math.round(masterVal * 100)}%`;

    el.audioVolumeSlider.value = String(audioState.volume);
    el.musicVolPct.textContent = `${Math.round(audioState.volume * 100)}%`;

    el.voiceVolumeSlider.value = String(audioState.voiceVolume);
    el.voiceVolPct.textContent = `${Math.round(audioState.voiceVolume * 100)}%`;

    el.sfxVolumeSlider.value = String(audioState.sfxEnabled ? audioState.sfxVolume : 0);
    el.sfxVolPct.textContent = audioState.sfxEnabled ? `${Math.round(audioState.sfxVolume * 100)}%` : "OFF";

    el.btnSfxToggle.setAttribute("aria-pressed", String(audioState.sfxEnabled));
    el.btnSfxToggle.textContent = audioState.sfxEnabled ? "SFX: ON" : "SFX: OFF";

    const items = el.audioTrackList.querySelectorAll(".track-item");
    items.forEach((item, idx) => {
      const active = idx === audioState.trackIndex;
      item.classList.toggle("is-current", active);
      item.classList.toggle("is-loading", active && loading);
      item.setAttribute("aria-selected", String(active));
    });
  }

  /* ==================== OFFICIAL VOICELINE CONTROLS ==================== */
  const VOICE_PLAY_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="margin-left:1.5px"><path d="M8 5v14l11-7z"/></svg>';
  const VOICE_STOP_SVG = '<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>';

  function syncVoiceButtons(activeKey) {
    document.querySelectorAll(".voice-chip-btn[data-voice-key]").forEach((btn) => {
      const active = Boolean(activeKey && btn.dataset.voiceKey === activeKey);
      btn.classList.toggle("is-speaking", active);
      const icon = btn.querySelector(".voice-chip-icon");
      if (!icon) return;
      if (btn.classList.contains("is-icon-only")) {
        icon.innerHTML = active ? VOICE_STOP_SVG : VOICE_PLAY_SVG;
      } else {
        icon.textContent = active ? "■" : "▶";
      }
    });
  }

  function triggerSinnerVoiceline(sinnerId, type, context) {
    const s = DATA.sinners[sinnerId];
    if (!s || !s.voicelines || !s.voicelines[type]) return;
    const key = `${context}:${sinnerId}:${type}`;
    audio.playVoiceline(s.voicelines[type], key);
  }

  function cycleSinnerChibiVoice(sinnerId, context, stageEl) {
    const order = ["extract", "chat", "victory"];
    const chosenType = order[state.chibiVoiceCycle % order.length];
    state.chibiVoiceCycle += 1;
    if (stageEl) {
      stageEl.classList.remove("is-popping");
      void stageEl.offsetWidth;
      stageEl.classList.add("is-popping");
    }
    triggerSinnerVoiceline(sinnerId, chosenType, context);
  }

  function isMobileViewport() {
    return window.matchMedia("(max-width: 640px)").matches;
  }

  function syncBodyScrollLock() {
    const modalOpen = !el.archiveModal.hidden || !el.previewModal.hidden;
    const mobileDrawerOpen = !el.audioDrawer.hidden && isMobileViewport();
    document.body.style.overflow = modalOpen || mobileDrawerOpen ? "hidden" : "";
  }

  function setAudioDrawerOpen(open) {
    el.audioDrawer.hidden = !open;
    if (el.audioDrawerBackdrop) {
      el.audioDrawerBackdrop.hidden = !open;
    }
    if (open) {
      el.audioDrawer.style.transform = "";
      el.audioDrawer.style.transition = "";
    }
    el.btnAudioDrawer.setAttribute("aria-expanded", String(open));
    syncBodyScrollLock();
  }

  /* ==================== SCREEN NAVIGATION ==================== */
  function showScreen(target) {
    state.screen = target;
    const map = {
      intro: el.screenIntro,
      quiz: el.screenQuiz,
      processing: el.screenProcessing,
      result: el.screenResult
    };
    Object.entries(map).forEach(([key, node]) => {
      const isTarget = key === target;
      node.hidden = !isTarget;
      node.classList.toggle("is-active", isTarget);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==================== INTRO SETUP ==================== */
  function renderIntroSinnerStrip() {
    el.introSinnerStrip.innerHTML = "";
    SINNER_ORDER.forEach((id) => {
      const s = DATA.sinners[id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sinner-chip-btn";
      btn.title = `No. ${s.number} ${s.name}: ${s.epithet}`;
      btn.setAttribute("aria-label", `Inspect Sinner No. ${s.number} ${s.name}`);

      const img = document.createElement("img");
      attachFallback(img, s.number, s.accentColor);
      img.src = resolveImgUrl(s.profileImage);
      img.alt = s.name;
      img.loading = "lazy";

      const badge = document.createElement("span");
      badge.className = "sinner-chip-num";
      badge.textContent = s.number;

      btn.appendChild(img);
      btn.appendChild(badge);
      btn.addEventListener("click", () => {
        audio.playTick();
        openSinnerPreview(id);
      });
      el.introSinnerStrip.appendChild(btn);
    });
  }

  /* ==================== QUIZ ENGINE ==================== */
  function buildProgressStops() {
    el.quizProgressStops.innerHTML = "";
    for (let i = 0; i < QUIZ_LENGTH; i++) {
      const stop = document.createElement("span");
      stop.className = "progress-stop";
      el.quizProgressStops.appendChild(stop);
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /**
   * Draws a randomized, shuffled subset of QUIZ_LENGTH questions from the full bank
   * while ensuring balanced coverage across all 12 Sinners so every run is fair & unique.
   */
  function drawBalancedQuestions(pool, count) {
    if (pool.length <= count) return shuffleArray(pool);

    let bestSet = null;
    let bestSpread = Infinity;

    for (let attempt = 0; attempt < 36; attempt++) {
      const candidate = shuffleArray(pool).slice(0, count);
      const maxPts = {};
      SINNER_ORDER.forEach((id) => { maxPts[id] = 0; });

      candidate.forEach((q) => {
        q.options.forEach((opt) => {
          Object.entries(opt.scores).forEach(([id, pts]) => {
            if (maxPts[id] !== undefined) maxPts[id] += pts;
          });
        });
      });

      const vals = Object.values(maxPts);
      const spread = Math.max(...vals) - Math.min(...vals);
      if (spread < bestSpread) {
        bestSpread = spread;
        bestSet = candidate;
        if (spread <= 3) break;
      }
    }

    return shuffleArray(bestSet || shuffleArray(pool).slice(0, count));
  }

  function startQuiz(fromIntro = true) {
    if (fromIntro) {
      state.candidateName = (el.candidateInput.value || "").trim();
    }
    audio.playTick();
    state.currentQ = 0;
    state.activeQuestions = drawBalancedQuestions(DATA.questions, QUIZ_LENGTH);
    state.answers = new Array(state.activeQuestions.length).fill(null);
    // Randomize display order of the 4 choices on each question to keep choices non-obvious
    state.optionOrders = state.activeQuestions.map((q) =>
      shuffleArray(q.options.map((_, idx) => idx))
    );
    state.isTransitioning = false;

    showScreen("quiz");
    renderQuestion(0);
  }

  function renderQuestion(index) {
    const q = state.activeQuestions[index];
    const total = state.activeQuestions.length;
    const stepNum = index + 1;
    const pct = Math.round((stepNum / total) * 100);

    // Update ambient background and preload next question image
    setBackdrop(q.bgImage, q.bgFallback);
    if (state.activeQuestions[index + 1]) {
      preloadImage(state.activeQuestions[index + 1].bgImage, state.activeQuestions[index + 1].bgFallback);
    }

    // Progress UI
    el.quizStepCounter.textContent = `PROTOCOL ${String(stepNum).padStart(2, "0")} / ${total}`;
    el.quizPercentLabel.textContent = `${pct}% COMPLETE`;
    el.quizProgressStops.setAttribute("aria-valuenow", String(stepNum));

    const stops = el.quizProgressStops.querySelectorAll(".progress-stop");
    stops.forEach((s, idx) => {
      s.classList.toggle("is-done", idx < index);
      s.classList.toggle("is-current", idx === index);
    });

    // Dynamic Protocol Banner Label (numbered 01..10 for this run + scenario title)
    const scenarioTitle = q.code.includes("//") ? q.code.split("//")[1].trim() : q.code;
    const displayCode = `PROTOCOL ${String(stepNum).padStart(2, "0")} · ${scenarioTitle}`;

    // Banner & Question Content
    attachFallback(el.questionBannerImg, displayCode, "#d9303e", q.bgFallback);
    el.questionBannerImg.src = resolveImgUrl(q.bgImage, q.bgFallback);
    el.questionBannerImg.alt = q.location;

    el.questionCode.textContent = displayCode;
    el.questionLocation.textContent = q.location;
    el.questionPrompt.textContent = q.prompt;
    el.questionHrNote.textContent = q.hrNote;

    // Options (rendered in randomized A to D display order per playthrough)
    const displayLabels = ["A", "B", "C", "D"];
    const order = state.optionOrders[index] || [0, 1, 2, 3];
    const selectedOrigIdx = state.answers[index];
    el.optionsGrid.innerHTML = "";
    order.forEach((origIdx, displayPos) => {
      const opt = q.options[origIdx];
      const isChosen = selectedOrigIdx === origIdx;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (isChosen ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isChosen));
      btn.dataset.optionIndex = String(origIdx);

      btn.innerHTML = `
        <span class="option-key">${displayLabels[displayPos] || opt.key}</span>
        <span class="option-text">${opt.text}</span>
        <span class="option-logged-tag">LOGGED</span>
      `;

      btn.addEventListener("click", () => handleSelectOption(origIdx));
      el.optionsGrid.appendChild(btn);
    });

    // Prev / Next Controls
    el.btnPrevQuestion.disabled = index === 0;
    const canQuickNext = selectedOrigIdx !== null && index < total - 1;
    el.btnNextQuestion.hidden = !canQuickNext;

    // On mobile viewports, smoothly return to the top of the card after advancing
    if (window.scrollY > 12) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSelectOption(origIdx) {
    if (state.isTransitioning) return;
    state.isTransitioning = true;
    state.answers[state.currentQ] = origIdx;
    audio.playTick();

    // Immediately highlight chosen option
    const buttons = el.optionsGrid.querySelectorAll(".option-btn");
    buttons.forEach((b) => {
      const active = Number(b.dataset.optionIndex) === origIdx;
      b.classList.toggle("is-selected", active);
      b.setAttribute("aria-checked", String(active));
    });

    // Smooth slide transition to next question or final evaluation
    window.setTimeout(() => {
      el.questionCard.classList.add("is-transitioning-out");

      window.setTimeout(() => {
        el.questionCard.classList.remove("is-transitioning-out");
        if (state.currentQ < state.activeQuestions.length - 1) {
          state.currentQ += 1;
          renderQuestion(state.currentQ);
          state.isTransitioning = false;
        } else {
          state.isTransitioning = false;
          runProcessingAndReveal();
        }
      }, 210);
    }, 240);
  }

  function goToPrevQuestion() {
    if (state.isTransitioning || state.currentQ === 0) return;
    state.isTransitioning = true;
    audio.playTick();
    el.questionCard.classList.add("is-transitioning-back");
    window.setTimeout(() => {
      el.questionCard.classList.remove("is-transitioning-back");
      state.currentQ -= 1;
      renderQuestion(state.currentQ);
      state.isTransitioning = false;
    }, 180);
  }

  function goToNextQuestion() {
    if (state.isTransitioning || state.answers[state.currentQ] === null) return;
    if (state.currentQ >= state.activeQuestions.length - 1) {
      runProcessingAndReveal();
      return;
    }
    state.isTransitioning = true;
    audio.playTick();
    el.questionCard.classList.add("is-transitioning-out");
    window.setTimeout(() => {
      el.questionCard.classList.remove("is-transitioning-out");
      state.currentQ += 1;
      renderQuestion(state.currentQ);
      state.isTransitioning = false;
    }, 180);
  }

  /* ==================== SCORING & FAIR NORMALIZED TIE-BREAKING ==================== */
  function calculateResult() {
    const scores = {};
    const maxPossible = {};
    const primaryHits = {};
    const secondaryHits = {};

    SINNER_ORDER.forEach((id) => {
      scores[id] = 0;
      maxPossible[id] = 0;
      primaryHits[id] = 0;
      secondaryHits[id] = 0;
    });

    // Compute exact achievable max per Sinner for THIS randomly drawn 10-question set
    state.activeQuestions.forEach((q) => {
      const qBest = {};
      q.options.forEach((opt) => {
        Object.entries(opt.scores).forEach(([id, pts]) => {
          if (qBest[id] === undefined || pts > qBest[id]) qBest[id] = pts;
        });
      });
      Object.entries(qBest).forEach(([id, pts]) => {
        if (maxPossible[id] !== undefined) maxPossible[id] += pts;
      });
    });

    // Track how many of the 10 answers contributed points to each Sinner
    const matchedQuestions = {};
    SINNER_ORDER.forEach((id) => { matchedQuestions[id] = 0; });

    let patternHash = 0;
    state.answers.forEach((optIdx, qIdx) => {
      const q = state.activeQuestions[qIdx];
      if (!q) return;
      const safeIdx = optIdx === null ? 0 : optIdx;
      patternHash = (patternHash * 31 + (q.id + 1) * (safeIdx + 7)) % 997;
      const opt = q.options[safeIdx];
      if (!opt || !opt.scores) return;

      Object.entries(opt.scores).forEach(([sinnerId, pts]) => {
        if (scores[sinnerId] === undefined) return;
        scores[sinnerId] += pts;
        matchedQuestions[sinnerId] += 1;
        if (pts >= 3) primaryHits[sinnerId] += 1;
        else if (pts === 2) secondaryHits[sinnerId] += 1;
      });
    });

    // Rank all 12 Sinners fairly by normalized resonance ratio (earned / maxPossible in this draw)
    const ranked = SINNER_ORDER.map((id, idx) => {
      const denom = Math.max(1, maxPossible[id]);
      const ratio = scores[id] / denom;
      return {
        id,
        score: scores[id],
        maxPossible: denom,
        matchedCount: matchedQuestions[id],
        ratio,
        primary: primaryHits[id],
        secondary: secondaryHits[id],
        tieSalt: (patternHash + idx * 17) % 12
      };
    }).sort((a, b) => {
      if (Math.abs(b.ratio - a.ratio) > 0.0001) return b.ratio - a.ratio;
      if (b.score !== a.score) return b.score - a.score;
      if (b.primary !== a.primary) return b.primary - a.primary;
      if (b.secondary !== a.secondary) return b.secondary - a.secondary;
      return b.tieSalt - a.tieSalt;
    });

    const top = ranked[0];
    const second = ranked[1];
    const bottom = ranked[ranked.length - 1];
    const winner = DATA.sinners[top.id];
    // Map normalized ratio realistically to 78% to 99%
    const topResonance = Math.min(99, Math.max(78, Math.round(74 + top.ratio * 25)));
    const weakestPct = Math.max(4, Math.min(35, Math.round(bottom.ratio * 65)));

    // Compute Mirror Extraction Mode: Identity [000] vs E.G.O., plus Direction Polarity
    const ratioGap = top.ratio - (second ? second.ratio : 0);
    const isEgo = ratioGap <= 0.065;
    const sinnerExtractsYou =
      top.secondary >= 2 || (top.secondary === 1 && ((second ? second.score : 0) + patternHash) % 2 === 1);

    const hasName = Boolean(state.candidateName);
    const subjectName = state.candidateName || "Candidate";
    const subjectPossessive = hasName ? `${state.candidateName}'s` : "your";
    let extraction;

    if (!isEgo && !sinnerExtractsYou) {
      extraction = {
        kind: "IDENTITY",
        shortKind: "[000] Identity",
        isEgo: false,
        direction: "CANDIDATE_WEARS_SINNER",
        headerClass: "MIRROR EXTRACTION · [000] IDENTITY",
        manifestPill: "[000] IDENTITY",
        polarityTag: `YOU ⇄ WEAR NO. ${winner.number}'S IDENTITY`,
        designation: `${winner.identityTitle}${hasName ? ` (${state.candidateName})` : ""}`,
        directionCopy: `${hasName ? `${state.candidateName} steps` : "You step"} out of the Mirror wearing ${winner.name}'s [000] Identity, naturally channeling their temperament and instincts.`
      };
    } else if (!isEgo && sinnerExtractsYou) {
      extraction = {
        kind: "IDENTITY",
        shortKind: "[000] Reverse Identity",
        isEgo: false,
        direction: "SINNER_WEARS_CANDIDATE",
        headerClass: "REVERSE MIRROR · [000] IDENTITY",
        manifestPill: "[000] REVERSE IDENTITY",
        polarityTag: `NO. ${winner.number} ⇄ EXTRACTS YOUR IDENTITY`,
        designation: `[000] Mirror-World "${subjectName}" (${winner.name})`,
        directionCopy: `${winner.name} pulls ${subjectPossessive} Mirror World Identity straight out of Mephistopheles, taking on your habits, worldview, and decision-making.`
      };
    } else if (isEgo && !sinnerExtractsYou) {
      extraction = {
        kind: "EGO",
        shortKind: `[${winner.egoRisk}] E.G.O.`,
        isEgo: true,
        direction: "CANDIDATE_MANIFESTS_SINNER",
        headerClass: `E.G.O. MANIFESTATION · [${winner.egoRisk}]`,
        manifestPill: `[${winner.egoRisk}] E.G.O.`,
        polarityTag: `YOU ⇄ MANIFEST NO. ${winner.number}'S E.G.O.`,
        designation: `E.G.O. [${winner.egoRisk}] ${winner.egoTitle}`,
        directionCopy: `${hasName ? `${state.candidateName} manifests` : "You manifest"} ${winner.name}'s psyche directly as an active [${winner.egoRisk}] E.G.O., drawing on their strongest emotional resonance.`
      };
    } else {
      extraction = {
        kind: "EGO",
        shortKind: `[${winner.egoRisk}] Reverse E.G.O.`,
        isEgo: true,
        direction: "SINNER_MANIFESTS_CANDIDATE",
        headerClass: `REVERSE E.G.O. · [${winner.egoRisk}]`,
        manifestPill: `[${winner.egoRisk}] REVERSE E.G.O.`,
        polarityTag: `NO. ${winner.number} ⇄ MANIFESTS YOUR E.G.O.`,
        designation: `${winner.name} · E.G.O. [${winner.egoRisk}] "${winner.egoTitle}"`,
        directionCopy: `${winner.name} resonates so strongly with your answers that Mephistopheles manifests ${subjectPossessive} psyche directly onto them as a [${winner.egoRisk}] E.G.O.`
      };
    }

    const top3 = ranked.slice(0, 3).map((entry, idx) => {
      let pct;
      if (idx === 0) {
        pct = topResonance;
      } else {
        const rel = top.ratio > 0 ? entry.ratio / top.ratio : 0.7;
        pct = Math.max(42, Math.min(topResonance - (idx === 1 ? 4 : 9), Math.round(topResonance * rel)));
      }
      return {
        sinner: DATA.sinners[entry.id],
        score: entry.score,
        percent: pct
      };
    });

    return {
      winner,
      resonance: topResonance,
      matchedCount: top.matchedCount,
      totalQuestions: state.activeQuestions.length,
      weakest: {
        sinner: DATA.sinners[bottom.id],
        percent: weakestPct
      },
      extraction,
      top3,
      ranked
    };
  }

  /* ==================== PROCESSING & RESULT REVEAL ==================== */
  function clearProcessingTimers() {
    state.processingTimers.forEach((t) => clearTimeout(t));
    state.processingTimers = [];
  }

  function runProcessingAndReveal() {
    clearProcessingTimers();
    const result = calculateResult();
    state.lastResult = result;

    // Preload winner's high-res artwork during processing screen
    preloadImage(result.winner.fullImage);
    preloadImage(result.winner.idPhoto);

    el.processingLogList.innerHTML = "";
    showScreen("processing");

    DATA.processingLogs.forEach((line, idx) => {
      const t = window.setTimeout(() => {
        const li = document.createElement("li");
        li.textContent = line;
        el.processingLogList.appendChild(li);
        audio.playTick();
      }, idx * 210);
      state.processingTimers.push(t);
    });

    const doneTimer = window.setTimeout(() => {
      renderResult(result);
    }, DATA.processingLogs.length * 210 + 340);
    state.processingTimers.push(doneTimer);
  }

  function renderResult(result) {
    clearProcessingTimers();
    const s = result.winner;

    // Apply Sinner theme accent & backdrop
    el.html.style.setProperty("--sinner-accent", s.accentColor);
    setBackdrop(s.fullImage);

    // Hero Images & Badges
    attachFallback(el.resultSplashImg, s.name, s.accentColor);
    el.resultSplashImg.src = resolveImgUrl(s.fullImage);
    el.resultSplashImg.alt = `${s.name}, LCB Sinner Full Portrait`;

    attachFallback(el.resultIdPhoto, `NO. ${s.number}`, s.accentColor);
    el.resultIdPhoto.src = resolveImgUrl(s.idPhoto);
    el.resultIdPhoto.alt = `${s.name} Official LCB ID Photo`;

    attachFallback(el.resultEmblemImg, s.number, s.accentColor);
    el.resultEmblemImg.src = resolveImgUrl(s.iconImage);
    el.resultEmblemImg.alt = `${s.name} Emblem`;

    if (el.resultCardWatermark) {
      el.resultCardWatermark.onerror = function () { this.style.display = "none"; };
      el.resultCardWatermark.style.display = "";
      el.resultCardWatermark.src = resolveImgUrl(s.iconImage);
    }

    // Animated Official Battle Chibi Sprite on Result Hero
    if (el.resultChibiImg) {
      attachFallback(el.resultChibiImg, s.name, s.accentColor, s.idleSprite);
      el.resultChibiImg.src = s.idleGif;
      el.resultChibiImg.alt = `${s.name} Battle Sprite`;
    }

    // Tag result voiceline buttons with active winner key
    if (el.resultVoiceBar) {
      el.resultVoiceBar.querySelectorAll(".voice-chip-btn").forEach((btn) => {
        btn.dataset.voiceKey = `result:${s.id}:${btn.dataset.voiceType}`;
      });
    }

    const ex = result.extraction;
    el.resultExtractionClass.textContent = ex.headerClass;
    el.resultResonancePill.textContent = `${result.resonance}% SYNC`;
    el.resultIdSerial.textContent = `LCB-${s.number}`;

    const candidateLabel = state.candidateName
      ? `SUBJECT: ${state.candidateName.toUpperCase()} · ${ex.polarityTag}`
      : `MIRROR EXTRACTION LOCKED · ${ex.polarityTag}`;
    el.resultCandidateLine.textContent = candidateLabel;

    el.resultSinnerNumber.textContent = `SINNER NO. ${s.number}`;
    el.resultSinAffinity.textContent = `SIN: ${s.sinAffinity.toUpperCase()}`;
    el.resultSinnerName.textContent = s.name;
    el.resultSinnerEpithet.textContent = s.epithet;
    el.resultSinnerQuote.textContent = s.quote;
    el.resultStamp.textContent = s.verdictStamp;

    // Compact Identity / E.G.O. Match Box
    const manifestBox = el.resultManifestPill.closest(".extraction-manifest-box");
    if (manifestBox) manifestBox.classList.toggle("is-ego", ex.isEgo);
    el.resultManifestPill.textContent = ex.manifestPill;
    el.resultPolarityTag.textContent = ex.polarityTag;
    el.resultDesignation.textContent = ex.designation;
    el.resultDirectionCopy.textContent = ex.directionCopy;

    // Concise Who the Sinner Is + Interactive Sinner Dialogue Box
    el.resultAboutHeading.textContent = `Who ${s.name} Is`;
    el.resultReactionTag.textContent = `HOW ${s.name.toUpperCase()} REACTS TO YOU`;
    el.resultPersonality.textContent = s.personality;
    el.resultVerdictHeadline.textContent = s.verdictHeadline;
    el.resultVerdictBody.textContent = s.verdictBody;

    // Populate Sinner Dialogue Cutscene Panel
    if (el.resultDialogueAvatar) {
      attachFallback(el.resultDialogueAvatar, s.number, s.accentColor);
      el.resultDialogueAvatar.src = resolveImgUrl(s.profileImage);
      el.resultDialogueAvatar.alt = s.name;
    }
    if (el.resultDialogueSpeaker) {
      el.resultDialogueSpeaker.textContent = `NO. ${s.number} ${s.name.toUpperCase()}`;
    }
    if (el.resultDialogueRecipient) {
      const dirLabels = {
        CANDIDATE_WEARS_SINNER: "YOU WEAR THEIR IDENTITY",
        SINNER_WEARS_CANDIDATE: "THEY EXTRACT YOUR IDENTITY",
        CANDIDATE_MANIFESTS_SINNER: "YOU MANIFEST THEIR E.G.O.",
        SINNER_MANIFESTS_CANDIDATE: "THEY MANIFEST YOUR E.G.O."
      };
      const dirText = dirLabels[ex.direction] || "MIRROR DIALOGUE";
      el.resultDialogueRecipient.textContent = state.candidateName
        ? `ADDRESSED TO ${state.candidateName.toUpperCase()} · ${dirText}`
        : dirText;
    }
    if (s.interactions) {
      if (el.btnDialogueCombat) el.btnDialogueCombat.textContent = s.interactions.combatPrompt;
      if (el.btnDialogueCabin) el.btnDialogueCabin.textContent = s.interactions.cabinPrompt;
    }
    renderMatchedDialogueTab("reaction", false);

    // Clean Sinner Sync Rate Summary Card
    el.resultSyncBig.textContent = `${result.resonance}%`;
    const syncTier =
      result.resonance >= 93
        ? "PERFECT WAVELENGTH"
        : result.resonance >= 87
          ? "DEEP RESONANCE"
          : "STRONG ALIGNMENT";
    el.resultSyncTier.textContent = syncTier;
    el.resultSyncNote.textContent = `Your answers closely mirrored ${s.name}'s instincts across ${result.matchedCount} of ${result.totalQuestions} protocols.`;
    el.resultSyncBar.style.width = "0";
    el.resultSyncBar.dataset.target = String(result.resonance);
    el.resultSyncHits.textContent = `${result.matchedCount} / ${result.totalQuestions}`;
    el.resultSyncKind.textContent = ex.shortKind;

    // Weakest Sync Card (Lowest-Scoring Sinner + Interactive Banter & Follow-Up)
    const weak = result.weakest.sinner;
    const weakPct = result.weakest.percent;
    const weakIx = weak.interactions || {};
    el.resultWeakestSync.innerHTML = "";

    const weakBtn = document.createElement("button");
    weakBtn.type = "button";
    weakBtn.className = "weakest-header-btn";
    weakBtn.title = `Inspect ${weak.name}'s dossier`;

    const weakImg = document.createElement("img");
    weakImg.className = "weakest-avatar";
    attachFallback(weakImg, weak.number, weak.accentColor);
    weakImg.src = resolveImgUrl(weak.profileImage);
    weakImg.alt = weak.name;

    const weakMeta = document.createElement("div");
    weakMeta.className = "weakest-meta";
    weakMeta.innerHTML = `
      <div class="weakest-name-row">
        <span class="weakest-name">No. ${weak.number} ${weak.name}</span>
        <span class="weakest-pct">${weakPct}% SYNC</span>
      </div>
      <span class="weakest-epithet">${weak.epithet}</span>
    `;

    weakBtn.appendChild(weakImg);
    weakBtn.appendChild(weakMeta);
    weakBtn.addEventListener("click", () => {
      audio.playTick();
      openSinnerPreview(weak.id);
    });

    el.resultWeakestSync.appendChild(weakBtn);

    if (weakIx.weakestReason) {
      const reasonEl = document.createElement("p");
      reasonEl.className = "weakest-reason-line";
      reasonEl.textContent = weakIx.weakestReason;
      el.resultWeakestSync.appendChild(reasonEl);
    }

    const weakDialoguePanel = document.createElement("div");
    weakDialoguePanel.className = "weakest-dialogue-panel";

    const weakReplyTag = document.createElement("div");
    weakReplyTag.className = "weakest-followup-tag mono-micro";
    weakReplyTag.hidden = true;
    weakDialoguePanel.appendChild(weakReplyTag);

    const weakActionEl = document.createElement("p");
    weakActionEl.className = "weakest-action-note";
    weakDialoguePanel.appendChild(weakActionEl);

    const weakQuote = document.createElement("blockquote");
    weakQuote.className = "weakest-quote";
    weakDialoguePanel.appendChild(weakQuote);

    let showingWeakReply = false;
    const callerLabel = state.candidateName ? state.candidateName.toUpperCase() : "YOU";
    const replyPromptText = weakIx.weakestFollowupPrompt || "Say something back";

    function renderWeakDialogue(animate) {
      if (showingWeakReply && weakIx.weakestFollowupLine) {
        weakReplyTag.textContent = `${callerLabel}: ${replyPromptText.toUpperCase()}`;
        weakReplyTag.hidden = false;
        weakActionEl.textContent = weakIx.weakestFollowupAction || "";
        weakActionEl.hidden = !weakIx.weakestFollowupAction;
        weakQuote.textContent = weakIx.weakestFollowupLine;
      } else {
        weakReplyTag.hidden = true;
        weakActionEl.textContent = weakIx.weakestAction || "";
        weakActionEl.hidden = !weakIx.weakestAction;
        weakQuote.textContent = weak.weakestSyncLine;
      }
      weakDialoguePanel.classList.toggle("is-reply-view", showingWeakReply);
      if (animate) {
        weakDialoguePanel.classList.remove("is-swapping");
        void weakDialoguePanel.offsetWidth;
        weakDialoguePanel.classList.add("is-swapping");
      }
    }

    renderWeakDialogue(false);
    el.resultWeakestSync.appendChild(weakDialoguePanel);

    const weakActionsRow = document.createElement("div");
    weakActionsRow.className = "weakest-actions-row";

    if (weakIx.weakestFollowupLine) {
      const weakReplyBtn = document.createElement("button");
      weakReplyBtn.type = "button";
      weakReplyBtn.className = "weakest-reply-btn";
      weakReplyBtn.setAttribute("aria-pressed", "false");
      weakReplyBtn.innerHTML = `<span class="reply-btn-dot" aria-hidden="true">◆</span><span>${replyPromptText}</span>`;
      weakReplyBtn.addEventListener("click", () => {
        audio.playTick();
        showingWeakReply = !showingWeakReply;
        renderWeakDialogue(true);
        weakReplyBtn.classList.toggle("is-open", showingWeakReply);
        weakReplyBtn.setAttribute("aria-pressed", String(showingWeakReply));
        weakReplyBtn.innerHTML = showingWeakReply
          ? `<span class="reply-btn-dot" aria-hidden="true">↺</span><span>Back to First Line</span>`
          : `<span class="reply-btn-dot" aria-hidden="true">◆</span><span>${replyPromptText}</span>`;
      });
      weakActionsRow.appendChild(weakReplyBtn);
    }

    const weakVoiceBtn = document.createElement("button");
    weakVoiceBtn.type = "button";
    weakVoiceBtn.className = "voice-chip-btn weakest-voice-btn is-icon-only";
    weakVoiceBtn.dataset.voiceKey = `weakest:${weak.id}:weakest`;
    weakVoiceBtn.setAttribute("aria-label", `Play ${weak.name}'s voice`);
    weakVoiceBtn.title = `Play ${weak.name}'s voice`;
    weakVoiceBtn.innerHTML = `<span class="voice-chip-icon" aria-hidden="true">${VOICE_PLAY_SVG}</span>`;
    weakVoiceBtn.addEventListener("click", () => {
      triggerSinnerVoiceline(weak.id, "weakest", "weakest");
    });
    weakActionsRow.appendChild(weakVoiceBtn);

    el.resultWeakestSync.appendChild(weakActionsRow);

    // Top 3 Resonance Matches (tappable to inspect Sinner dossier)
    el.resultTop3.innerHTML = "";
    result.top3.forEach((item, rank) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "top3-item";
      row.title = `Inspect No. ${item.sinner.number} ${item.sinner.name}'s dossier`;

      const img = document.createElement("img");
      img.className = "top3-avatar";
      attachFallback(img, item.sinner.number, item.sinner.accentColor);
      img.src = resolveImgUrl(item.sinner.profileImage);
      img.alt = item.sinner.name;

      const info = document.createElement("div");
      info.className = "top3-info";
      info.innerHTML = `
        <div class="top3-head">
          <strong>#${rank + 1} ${item.sinner.name}</strong>
          <span class="top3-pct">${item.percent}%</span>
        </div>
        <div class="metric-track">
          <div class="metric-bar" data-target="${item.percent}"></div>
        </div>
      `;

      row.appendChild(img);
      row.appendChild(info);
      row.addEventListener("click", () => {
        audio.playTick();
        openSinnerPreview(item.sinner.id);
      });
      el.resultTop3.appendChild(row);
    });

    showScreen("result");
    audio.playStamp();
    // Auto-play matched Sinner's official Extraction voiceline after reveal stamp
    if (audio.sfxEnabled && s.voicelines && s.voicelines.extract) {
      window.setTimeout(() => {
        if (state.screen === "result") {
          triggerSinnerVoiceline(s.id, "extract", "result");
        }
      }, 360);
    }

    // Animate bars smoothly after paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelectorAll(".metric-bar[data-target]").forEach((bar) => {
          bar.style.width = `${bar.dataset.target}%`;
        });
      });
    });
  }

  function renderMatchedDialogueTab(tab, animate = true) {
    if (!state.lastResult) return;
    const s = state.lastResult.winner;
    const ex = state.lastResult.extraction;
    const ix = s.interactions || {};
    state.activeDialogueTab = tab;

    let contextLabel = "FIRST REACTION";
    let actionText = ix.action || "";
    let quoteText = (ix.modeLines && ix.modeLines[ex.direction]) || s.hrMemo;
    let voiceType = "extract";

    if (tab === "combat") {
      contextLabel = "FIELD ADVICE";
      actionText = ix.combatAction || ix.action || "";
      quoteText = ix.combatReply || s.hrMemo;
      voiceType = "victory";
    } else if (tab === "cabin") {
      contextLabel = "ON THE BUS";
      actionText = ix.cabinAction || ix.action || "";
      quoteText = ix.cabinReply || s.hrMemo;
      voiceType = "chat";
    }

    if (el.resultDialogueContext) {
      el.resultDialogueContext.textContent = contextLabel;
    }
    if (el.resultDialogueAction) {
      el.resultDialogueAction.textContent = actionText;
      el.resultDialogueAction.hidden = !actionText;
    }
    if (el.resultHrMemo) {
      el.resultHrMemo.textContent = quoteText;
    }
    if (el.btnDialogueVoice) {
      el.btnDialogueVoice.dataset.voiceType = voiceType;
      el.btnDialogueVoice.dataset.voiceKey = `result:${s.id}:${voiceType}`;
      syncVoiceButtons(audio.voiceActiveKey);
    }

    if (el.resultDialoguePrompts) {
      el.resultDialoguePrompts.querySelectorAll(".dialogue-prompt-chip").forEach((chip) => {
        const active = chip.dataset.dialogueTab === tab;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-selected", String(active));
      });
    }

    if (animate && el.resultDialogueStage) {
      el.resultDialogueStage.classList.remove("is-swapping");
      void el.resultDialogueStage.offsetWidth;
      el.resultDialogueStage.classList.add("is-swapping");
    }
  }

  /* ==================== COPY RESULT VERDICT ==================== */
  async function copyResultToClipboard() {
    if (!state.lastResult) return;
    const { winner, resonance, extraction, weakest, top3 } = state.lastResult;
    const who = state.candidateName ? `Candidate: ${state.candidateName}\n` : "";
    const runners = top3
      .slice(1)
      .map((r) => `${r.sinner.name} (${r.percent}%)`)
      .join(", ");

    const summary = [
      "=== LIMBUS COMPANY: SINNER IDENTITY & E.G.O. TEST ===",
      `${who}Matched Sinner: No. ${winner.number} ${winner.name} (${resonance}% Sync)`,
      `Result: ${extraction.manifestPill} · ${extraction.designation}`,
      `${winner.name}'s Reaction: ${winner.verdictHeadline}`,
      `Runner-Ups: ${runners}`,
      `Weakest Sync: No. ${weakest.sinner.number} ${weakest.sinner.name} (${weakest.percent}% Sync)`
    ].join("\n");

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        const ta = document.createElement("textarea");
        ta.value = summary;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      audio.playTick();
      showToast("Official LCB Verdict copied to clipboard!");
    } catch (_) {
      showToast("Unable to access clipboard. Screenshot your dossier instead!");
    }
  }

  /* ==================== SINNER ARCHIVE & PREVIEW MODALS ==================== */
  function openArchiveModal() {
    audio.playTick();
    el.archiveGrid.innerHTML = "";
    const matchedId = state.lastResult ? state.lastResult.winner.id : null;

    SINNER_ORDER.forEach((id) => {
      const s = DATA.sinners[id];
      const isMatch = id === matchedId;

      const card = document.createElement("button");
      card.type = "button";
      card.className = "archive-card" + (isMatch ? " is-matched" : "");

      const wrap = document.createElement("div");
      wrap.className = "archive-card-photo-wrap";

      const img = document.createElement("img");
      img.className = "archive-card-photo";
      attachFallback(img, s.name, s.accentColor);
      img.src = resolveImgUrl(s.idPhoto);
      img.alt = `${s.name} ID Photo`;
      img.loading = "lazy";

      const num = document.createElement("span");
      num.className = "archive-card-num";
      num.textContent = `NO. ${s.number}`;

      wrap.appendChild(img);
      wrap.appendChild(num);

      if (isMatch) {
        const pill = document.createElement("span");
        pill.className = "archive-match-pill";
        pill.textContent = "YOUR MATCH";
        wrap.appendChild(pill);
      }

      const name = document.createElement("div");
      name.className = "archive-card-name";
      name.textContent = s.name;

      const epi = document.createElement("div");
      epi.className = "archive-card-epithet";
      epi.textContent = s.epithet;

      card.appendChild(wrap);
      card.appendChild(name);
      card.appendChild(epi);

      card.addEventListener("click", () => {
        audio.playTick();
        openSinnerPreview(id);
      });

      el.archiveGrid.appendChild(card);
    });

    el.archiveModal.hidden = false;
    if (el.archiveModalPanel) {
      el.archiveModalPanel.style.transform = "";
      el.archiveModalPanel.style.transition = "";
    }
    el.archiveGrid.scrollTop = 0;
    syncBodyScrollLock();
  }

  function closeArchiveModal() {
    el.archiveModal.hidden = true;
    syncBodyScrollLock();
  }

  function openSinnerPreview(id) {
    const s = DATA.sinners[id];
    if (!s) return;
    state.previewSinnerId = id;
    const idx = SINNER_ORDER.indexOf(id);

    attachFallback(el.previewSplashImg, s.name, s.accentColor);
    el.previewSplashImg.src = resolveImgUrl(s.fullImage);
    el.previewSplashImg.alt = `${s.name} Splash Art`;

    if (el.previewStandingImg) {
      attachFallback(el.previewStandingImg, s.name, s.accentColor, s.standingSpriteFallback);
      el.previewStandingImg.src = resolveImgUrl(s.standingSprite, s.standingSpriteFallback);
      el.previewStandingImg.alt = `${s.name} Standing Sprite`;
    }

    if (el.previewChibiImg) {
      attachFallback(el.previewChibiImg, s.name, s.accentColor, s.idleSprite);
      el.previewChibiImg.src = s.idleGif;
      el.previewChibiImg.alt = `${s.name} Animated Chibi Sprite`;
    }

    if (el.previewVoiceBar) {
      el.previewVoiceBar.querySelectorAll(".voice-chip-btn").forEach((btn) => {
        btn.dataset.voiceKey = `preview:${s.id}:${btn.dataset.voiceType}`;
      });
    }
    audio.stopVoiceline();

    attachFallback(el.previewIdImg, `NO. ${s.number}`, s.accentColor);
    el.previewIdImg.src = resolveImgUrl(s.idPhoto);
    el.previewIdImg.alt = `${s.name} LCB ID Portrait`;
    el.previewIdCode.textContent = `LCB-${s.number}`;

    el.previewSinnerNum.textContent = `SINNER NO. ${s.number} · ${s.sinAffinity.toUpperCase()}`;
    el.previewSinnerName.textContent = s.name;
    el.previewSinnerEpithet.textContent = s.epithet;
    el.previewSinnerQuote.textContent = s.quote;
    el.previewSinnerBio.textContent = s.personality;
    el.previewSinnerMemo.textContent = s.hrMemo;

    el.previewSinnerIdTitle.textContent = s.identityTitle;
    el.previewSinnerEgoLabel.textContent = `E.G.O. MANIFESTATION // [${s.egoRisk}]`;
    el.previewSinnerEgoTitle.textContent = s.egoTitle;
    el.previewSinnerCorrosion.textContent = s.corrosionWarning;
    el.previewSinnerTier.textContent = `EXTRACTION PROTOCOL: ${s.extractionTier}`;
    el.previewNavCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${SINNER_ORDER.length}`;

    el.previewModal.hidden = false;
    if (el.previewModalPanel) {
      el.previewModalPanel.style.transform = "";
      el.previewModalPanel.style.transition = "";
    }
    const previewBody = el.previewModal.querySelector(".preview-body");
    if (previewBody) previewBody.scrollTop = 0;
    syncBodyScrollLock();
  }

  function stepSinnerPreview(delta) {
    if (!state.previewSinnerId) return;
    const idx = SINNER_ORDER.indexOf(state.previewSinnerId);
    const nextIdx = (idx + delta + SINNER_ORDER.length) % SINNER_ORDER.length;
    audio.playTick();
    openSinnerPreview(SINNER_ORDER[nextIdx]);
  }

  function closeSinnerPreview() {
    audio.stopVoiceline();
    el.previewModal.hidden = true;
    syncBodyScrollLock();
  }

  /* ==================== MOBILE TOUCH GESTURES ==================== */
  function attachSheetSwipeDismiss(panelEl, triggerEls, onClose) {
    if (!panelEl) return;
    const targets = triggerEls.filter(Boolean);
    if (!targets.length) return;

    let startX = 0;
    let startY = 0;
    let currentDy = 0;
    let tracking = false;
    let dragging = false;

    targets.forEach((target) => {
      target.addEventListener("touchstart", (e) => {
        if (!isMobileViewport() || e.touches.length !== 1) return;
        const t = e.touches[0];
        startX = t.clientX;
        startY = t.clientY;
        currentDy = 0;
        tracking = true;
        dragging = false;
      }, { passive: true });

      target.addEventListener("touchmove", (e) => {
        if (!tracking || e.touches.length !== 1) return;
        const t = e.touches[0];
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;

        if (!dragging) {
          if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
            tracking = false;
            return;
          }
          if (dy > 10 && dy > Math.abs(dx) * 1.25) {
            dragging = true;
            panelEl.style.transition = "none";
          }
        }

        if (dragging) {
          currentDy = Math.max(0, dy);
          panelEl.style.transform = `translateY(${currentDy}px)`;
          e.preventDefault();
        }
      }, { passive: false });

      const finish = () => {
        if (!tracking && !dragging) return;
        const wasDragging = dragging;
        const shouldClose = wasDragging && currentDy > 76;
        tracking = false;
        dragging = false;
        if (shouldClose) {
          panelEl.style.transition = "";
          panelEl.style.transform = "";
          onClose();
        } else if (wasDragging) {
          panelEl.style.transition = "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)";
          panelEl.style.transform = "";
        }
        currentDy = 0;
      };

      target.addEventListener("touchend", finish, { passive: true });
      target.addEventListener("touchcancel", finish, { passive: true });
    });
  }

  function bindMobileGestures() {
    attachSheetSwipeDismiss(
      el.audioDrawer,
      [el.audioSheetHandle, el.audioDrawerHeader],
      () => setAudioDrawerOpen(false)
    );
    attachSheetSwipeDismiss(
      el.archiveModalPanel,
      [el.archiveSheetHandle, el.archiveModalHead],
      closeArchiveModal
    );
    attachSheetSwipeDismiss(
      el.previewModalPanel,
      [el.previewBanner],
      closeSinnerPreview
    );

    // Swipe left/right on Sinner Preview modal to step through Sinners 01–12
    if (el.previewModalPanel) {
      let sx = 0;
      let sy = 0;
      let st = 0;
      el.previewModalPanel.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        if (e.target && e.target.closest("input, textarea")) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        st = Date.now();
      }, { passive: true });

      el.previewModalPanel.addEventListener("touchend", (e) => {
        if (!st || el.previewModal.hidden || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        const elapsed = Date.now() - st;
        st = 0;
        if (elapsed < 650 && Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.55) {
          stepSinnerPreview(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
  }

  /* ==================== EVENT WIRING ==================== */
  function bindEvents() {
    // Theme Toggle
    el.btnThemeToggle.addEventListener("click", () => {
      const next = el.html.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });

    // Brand Home Return
    el.btnBrandHome.addEventListener("click", () => {
      clearProcessingTimers();
      audio.stopVoiceline();
      audio.playTick();
      applyRandomLandingBackground(true);
      showScreen("intro");
    });

    // Clickable Sector Pill to shuffle Canto Battle Background on landing page
    if (el.btnCycleCantoBg) {
      el.btnCycleCantoBg.addEventListener("click", () => {
        audio.playTick();
        applyRandomLandingBackground(true);
      });
    }

    // Audio Controls
    audio.onStateChange = syncAudioUi;
    audio.onVoiceChange = syncVoiceButtons;

    // Result & Preview Voiceline + Interactive Sprite Clicks
    if (el.resultVoiceBar) {
      el.resultVoiceBar.querySelectorAll(".voice-chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.lastResult) return;
          triggerSinnerVoiceline(state.lastResult.winner.id, btn.dataset.voiceType, "result");
        });
      });
    }
    if (el.btnResultChibi) {
      el.btnResultChibi.addEventListener("click", () => {
        if (!state.lastResult) return;
        cycleSinnerChibiVoice(state.lastResult.winner.id, "result", el.btnResultChibi);
      });
    }
    if (el.resultDialoguePrompts) {
      el.resultDialoguePrompts.querySelectorAll(".dialogue-prompt-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          if (!state.lastResult) return;
          const nextTab = chip.dataset.dialogueTab || "reaction";
          audio.playTick();
          renderMatchedDialogueTab(nextTab, true);
        });
      });
    }
    if (el.btnDialogueVoice) {
      el.btnDialogueVoice.addEventListener("click", () => {
        if (!state.lastResult) return;
        const vType = el.btnDialogueVoice.dataset.voiceType || "extract";
        triggerSinnerVoiceline(state.lastResult.winner.id, vType, "result");
      });
    }
    if (el.previewVoiceBar) {
      el.previewVoiceBar.querySelectorAll(".voice-chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.previewSinnerId) return;
          triggerSinnerVoiceline(state.previewSinnerId, btn.dataset.voiceType, "preview");
        });
      });
    }
    if (el.btnPreviewStanding) {
      el.btnPreviewStanding.addEventListener("click", () => {
        if (!state.previewSinnerId) return;
        cycleSinnerChibiVoice(state.previewSinnerId, "preview", null);
      });
    }
    if (el.btnPreviewChibi) {
      el.btnPreviewChibi.addEventListener("click", () => {
        if (!state.previewSinnerId) return;
        cycleSinnerChibiVoice(state.previewSinnerId, "preview", el.btnPreviewChibi);
      });
    }
    el.btnAudioToggle.addEventListener("click", () => audio.togglePlay());
    el.btnDrawerPlay.addEventListener("click", () => audio.togglePlay());
    el.btnPrevTrack.addEventListener("click", () => audio.prevTrack(true));
    el.btnNextTrack.addEventListener("click", () => audio.nextTrack(true));
    el.btnShuffleTrack.addEventListener("click", async () => {
      const track = await audio.playRandomTrack();
      if (track) showToast(`Shuffled Cabin Radio: ${track.title}`);
    });
    el.btnQuickMute.addEventListener("click", () => audio.toggleMute());
    el.btnDrawerMute.addEventListener("click", () => audio.toggleMute());
    el.headerVolumeSlider.addEventListener("input", (e) => audio.setMasterVolume(e.target.value));
    el.masterVolumeSlider.addEventListener("input", (e) => audio.setMasterVolume(e.target.value));
    el.audioVolumeSlider.addEventListener("input", (e) => audio.setVolume(e.target.value));
    el.voiceVolumeSlider.addEventListener("input", (e) => audio.setVoiceVolume(e.target.value));
    el.sfxVolumeSlider.addEventListener("input", (e) => audio.setSfxVolume(e.target.value));
    el.btnSfxToggle.addEventListener("click", () => audio.toggleSfx());

    el.btnAudioDrawer.addEventListener("click", (e) => {
      e.stopPropagation();
      setAudioDrawerOpen(el.audioDrawer.hidden);
    });

    el.btnCloseAudioDrawer.addEventListener("click", () => setAudioDrawerOpen(false));
    if (el.audioDrawerBackdrop) {
      el.audioDrawerBackdrop.addEventListener("click", () => setAudioDrawerOpen(false));
    }
    window.addEventListener("resize", syncBodyScrollLock);

    document.addEventListener("click", (e) => {
      if (
        !el.audioDrawer.hidden &&
        !el.audioDrawer.contains(e.target) &&
        !el.btnAudioDrawer.contains(e.target)
      ) {
        setAudioDrawerOpen(false);
      }
    });

    // Intro Actions
    el.btnStartQuiz.addEventListener("click", () => startQuiz(true));
    el.candidateInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        startQuiz(true);
      }
    });

    // Quiz Navigation
    el.btnPrevQuestion.addEventListener("click", goToPrevQuestion);
    el.btnNextQuestion.addEventListener("click", goToNextQuestion);

    // Processing Skip
    el.btnSkipProcessing.addEventListener("click", () => {
      if (state.lastResult) {
        renderResult(state.lastResult);
      }
    });

    // Result Actions
    el.btnRetakeQuiz.addEventListener("click", () => {
      audio.stopVoiceline();
      startQuiz(false);
    });
    el.btnCopyResult.addEventListener("click", copyResultToClipboard);

    // Modals
    el.btnOpenArchive.addEventListener("click", openArchiveModal);
    el.btnIntroArchive.addEventListener("click", openArchiveModal);
    el.btnResultArchive.addEventListener("click", openArchiveModal);
    el.btnCloseArchive.addEventListener("click", closeArchiveModal);
    el.btnClosePreview.addEventListener("click", closeSinnerPreview);
    el.btnPreviewPrev.addEventListener("click", () => stepSinnerPreview(-1));
    el.btnPreviewNext.addEventListener("click", () => stepSinnerPreview(1));

    el.archiveModal.addEventListener("click", (e) => {
      if (e.target === el.archiveModal) closeArchiveModal();
    });

    el.previewModal.addEventListener("click", (e) => {
      if (e.target === el.previewModal) closeSinnerPreview();
    });

    // Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.previewModal.hidden) return closeSinnerPreview();
        if (!el.archiveModal.hidden) return closeArchiveModal();
        if (!el.audioDrawer.hidden) return setAudioDrawerOpen(false);
      }

      if (!el.previewModal.hidden) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepSinnerPreview(-1);
          return;
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepSinnerPreview(1);
          return;
        }
      }

      // Skip shortcuts if typing or modal open
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || !el.archiveModal.hidden || !el.previewModal.hidden) {
        return;
      }

      if (state.screen === "quiz") {
        const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        const lowered = e.key.toLowerCase();
        if (keyMap[lowered] !== undefined) {
          e.preventDefault();
          const order = state.optionOrders[state.currentQ] || [0, 1, 2, 3];
          const targetOrigIdx = order[keyMap[lowered]];
          if (targetOrigIdx !== undefined) handleSelectOption(targetOrigIdx);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goToPrevQuestion();
        }
      }
    });
  }

  /* ==================== BOOTSTRAP ==================== */
  function init() {
    initTheme();
    applyRandomLandingBackground(false);
    renderTrackList();
    syncAudioUi(audio.getState());
    // Attach fallbacks and resolve protocol-safe URLs on static cover/header images
    document.querySelectorAll(".brand-logo, .clock-core-logo").forEach((img) => {
      attachFallback(img, "LIMBUS CO.", "#d9303e", DATA.brandAssets.logoFallback);
      if (IS_FILE_PROTOCOL) img.src = DATA.brandAssets.logoFallback;
    });
    document.querySelectorAll(".mephi-illustration").forEach((img) => {
      attachFallback(
        img,
        "MEPHISTOPHELES",
        "#dfb258",
        IS_FILE_PROTOCOL ? null : DATA.brandAssets.mephistophelesSideFallback
      );
    });
    renderIntroSinnerStrip();
    buildProgressStops();
    bindEvents();
    bindMobileGestures();
  }

  init();
})();
