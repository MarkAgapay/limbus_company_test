/**
 * Limbus Company — Sinner Compatibility Evaluation (Form 13-B)
 * Main Application Controller
 */

(function () {
  "use strict";

  const DATA = window.LIMBUS_DATA;
  const SINNER_ORDER = [
    "yisang", "faust", "don", "ryoshu", "meursault", "honglu",
    "heathcliff", "ishmael", "rodion", "sinclair", "outis", "gregor"
  ];

  const QUIZ_WHISPERS = [
    "Faust is logging your response latency in milliseconds...",
    "Vergilius just flipped a clipboard page menacingly.",
    "Dante is ticking softly in the corner (<Tick-Tock...>)",
    "Charon asks if this test comes with vroom-vroom stickers.",
    "LCB HR reminds you that honesty is legally optional.",
    "Mephistopheles engine resonance stabilizing...",
    "Sinclair is nervously nodding from Row 4.",
    "Outis recommends choosing the most tactically sound option.",
    "Reminder: Breaking a table during this test incurs a 50,000 Ahn fee.",
    "Final protocol! HR is warming up the official rubber stamp."
  ];

  // Application State
  const state = {
    screen: "intro", // 'intro' | 'quiz' | 'processing' | 'result'
    candidateName: "",
    currentQ: 0,
    answers: new Array(DATA.questions.length).fill(null), // stores original option index 0..3
    optionOrders: [], // per-question shuffled display order of original option indices
    isTransitioning: false,
    lastResult: null,
    previewSinnerId: null,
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
    audioDrawer: document.getElementById("audio-drawer"),
    btnCloseAudioDrawer: document.getElementById("btn-close-audio-drawer"),
    audioTrackTitle: document.getElementById("audio-track-title"),
    audioTrackArtist: document.getElementById("audio-track-artist"),
    audioStatusText: document.getElementById("audio-status-text"),
    btnPrevTrack: document.getElementById("btn-prev-track"),
    btnDrawerPlay: document.getElementById("btn-drawer-play"),
    drawerPlayText: document.getElementById("drawer-play-text"),
    btnNextTrack: document.getElementById("btn-next-track"),
    btnShuffleTrack: document.getElementById("btn-shuffle-track"),
    audioVolumeSlider: document.getElementById("audio-volume-slider"),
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
    chkAutoRadio: document.getElementById("chk-auto-radio"),
    btnStartQuiz: document.getElementById("btn-start-quiz"),
    btnIntroArchive: document.getElementById("btn-intro-archive"),
    introSinnerStrip: document.getElementById("intro-sinner-strip"),
    introDisclaimerText: document.getElementById("intro-disclaimer-text"),
    btnCycleCantoBg: document.getElementById("btn-cycle-canto-bg"),
    introCantoBgLabel: document.getElementById("intro-canto-bg-label"),

    // Quiz Elements
    quizStepCounter: document.getElementById("quiz-step-counter"),
    quizPercentLabel: document.getElementById("quiz-percent-label"),
    quizProgressBar: document.getElementById("quiz-progressbar"),
    quizProgressFill: document.getElementById("quiz-progress-fill"),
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
    quizWhisper: document.getElementById("quiz-whisper"),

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
    resultCorrosionNote: document.getElementById("result-corrosion-note"),
    resultPersonality: document.getElementById("result-personality"),
    resultVerdictHeadline: document.getElementById("result-verdict-headline"),
    resultVerdictBody: document.getElementById("result-verdict-body"),
    resultHrMemo: document.getElementById("result-hr-memo"),
    resultSeat: document.getElementById("result-seat"),
    resultMetrics: document.getElementById("result-metrics"),
    resultSynergy: document.getElementById("result-synergy"),
    resultTop3: document.getElementById("result-top3"),
    btnRetakeQuiz: document.getElementById("btn-retake-quiz"),
    btnCopyResult: document.getElementById("btn-copy-result"),
    btnResultArchive: document.getElementById("btn-result-archive"),

    // Modals & Toast
    archiveModal: document.getElementById("archive-modal"),
    archiveGrid: document.getElementById("archive-grid"),
    btnCloseArchive: document.getElementById("btn-close-archive"),

    previewModal: document.getElementById("sinner-preview-modal"),
    btnClosePreview: document.getElementById("btn-close-preview"),
    previewSplashImg: document.getElementById("preview-splash-img"),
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
    } catch (_) {}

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
    } catch (_) {}
    applyTheme(saved || "dark", false);
  }

  /* ==================== AUDIO UI BINDING ==================== */
  const PLAY_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  const PAUSE_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';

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
        <span class="track-item-num">0${idx + 1}</span>
      `;
      btn.addEventListener("click", () => {
        audio.selectTrack(idx, true);
      });
      el.audioTrackList.appendChild(btn);
    });
  }

  function syncAudioUi(audioState) {
    const playing = audioState.isPlaying;
    el.btnAudioToggle.classList.toggle("is-playing", playing);
    el.audioPlayIcon.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
    el.audioBtnLabel.textContent = playing ? "On Air" : "Radio";
    el.drawerPlayText.textContent = playing ? "Pause Cabin Audio" : "Play Cabin Audio";

    el.audioTrackTitle.textContent = audioState.track.title;
    el.audioTrackArtist.textContent = `${audioState.track.artist} · ${audioState.track.source}`;
    el.audioStatusText.textContent = audioState.statusText;

    el.btnSfxToggle.setAttribute("aria-pressed", String(audioState.sfxEnabled));
    el.btnSfxToggle.textContent = audioState.sfxEnabled ? "SFX: ON" : "SFX: OFF";
    el.audioVolumeSlider.value = String(audioState.volume);

    const items = el.audioTrackList.querySelectorAll(".track-item");
    items.forEach((item, idx) => {
      const active = idx === audioState.trackIndex;
      item.classList.toggle("is-current", active);
      item.setAttribute("aria-selected", String(active));
    });
  }

  function setAudioDrawerOpen(open) {
    el.audioDrawer.hidden = !open;
    el.btnAudioDrawer.setAttribute("aria-expanded", String(open));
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
      btn.title = `No. ${s.number} ${s.name} — ${s.epithet}`;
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

  function startDisclaimerRotation() {
    const list = DATA.corporateDisclaimers;
    el.introDisclaimerText.textContent = list[0];
    window.setInterval(() => {
      if (state.screen !== "intro") return;
      state.disclaimerIndex = (state.disclaimerIndex + 1) % list.length;
      el.introDisclaimerText.textContent = list[state.disclaimerIndex];
    }, 6500);
  }

  /* ==================== QUIZ ENGINE ==================== */
  function buildProgressStops() {
    el.quizProgressStops.innerHTML = "";
    for (let i = 0; i < DATA.questions.length; i++) {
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

  function startQuiz(fromIntro = true) {
    if (fromIntro) {
      state.candidateName = (el.candidateInput.value || "").trim();
      if (el.chkAutoRadio.checked && !audio.isPlaying) {
        audio.play();
      }
    }
    audio.playTick();
    state.currentQ = 0;
    state.answers = new Array(DATA.questions.length).fill(null);
    // Randomize display order of the 4 choices on each question to keep choices non-obvious
    state.optionOrders = DATA.questions.map((q) =>
      shuffleArray(q.options.map((_, idx) => idx))
    );
    state.isTransitioning = false;

    showScreen("quiz");
    renderQuestion(0);
  }

  function renderQuestion(index) {
    const q = DATA.questions[index];
    const total = DATA.questions.length;
    const stepNum = index + 1;
    const pct = Math.round((stepNum / total) * 100);

    // Update ambient background and preload next question image
    setBackdrop(q.bgImage, q.bgFallback);
    if (DATA.questions[index + 1]) {
      preloadImage(DATA.questions[index + 1].bgImage, DATA.questions[index + 1].bgFallback);
    }

    // Progress UI
    el.quizStepCounter.textContent = `PROTOCOL ${String(stepNum).padStart(2, "0")} / ${total}`;
    el.quizPercentLabel.textContent = `${pct}% COMPLETE`;
    el.quizProgressBar.setAttribute("aria-valuenow", String(stepNum));
    el.quizProgressFill.style.width = `${pct}%`;

    const stops = el.quizProgressStops.querySelectorAll(".progress-stop");
    stops.forEach((s, idx) => {
      s.classList.toggle("is-done", idx < index);
      s.classList.toggle("is-current", idx === index);
    });

    // Banner & Question Content
    attachFallback(el.questionBannerImg, q.code, "#d9303e", q.bgFallback);
    el.questionBannerImg.src = resolveImgUrl(q.bgImage, q.bgFallback);
    el.questionBannerImg.alt = q.location;

    el.questionCode.textContent = q.code;
    el.questionLocation.textContent = q.location;
    el.questionPrompt.textContent = q.prompt;
    el.questionHrNote.textContent = q.hrNote;
    el.quizWhisper.textContent = QUIZ_WHISPERS[index % QUIZ_WHISPERS.length];

    // Options (rendered in randomized A–D display order per playthrough)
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
        if (state.currentQ < DATA.questions.length - 1) {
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
    if (state.currentQ >= DATA.questions.length - 1) {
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

  /* ==================== SCORING & FAIR TIE-BREAKING ==================== */
  function calculateResult() {
    const scores = {};
    const primaryHits = {};
    const secondaryHits = {};

    SINNER_ORDER.forEach((id) => {
      scores[id] = 0;
      primaryHits[id] = 0;
      secondaryHits[id] = 0;
    });

    let patternHash = 0;
    state.answers.forEach((optIdx, qIdx) => {
      const safeIdx = optIdx === null ? 0 : optIdx;
      patternHash = (patternHash * 31 + (qIdx + 1) * (safeIdx + 7)) % 997;
      const opt = DATA.questions[qIdx].options[safeIdx];
      if (!opt || !opt.scores) return;

      Object.entries(opt.scores).forEach(([sinnerId, pts]) => {
        if (scores[sinnerId] === undefined) return;
        scores[sinnerId] += pts;
        if (pts >= 3) primaryHits[sinnerId] += 1;
        else if (pts === 2) secondaryHits[sinnerId] += 1;
      });
    });

    // Sort all 12 Sinners fairly (never biased to index 0)
    const ranked = SINNER_ORDER.map((id, idx) => ({
      id,
      score: scores[id],
      primary: primaryHits[id],
      secondary: secondaryHits[id],
      tieSalt: (patternHash + idx * 17) % 12
    })).sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.primary !== a.primary) return b.primary - a.primary;
      if (b.secondary !== a.secondary) return b.secondary - a.secondary;
      return b.tieSalt - a.tieSalt;
    });

    const top = ranked[0];
    const second = ranked[1];
    const winner = DATA.sinners[top.id];
    // Theoretical max per Sinner is 20 pts; map top match realistically to 78%–99%
    const topResonance = Math.min(99, Math.max(78, Math.round(74 + (top.score / 20) * 25)));

    // Compute Mirror Extraction Mode: Identity [000] vs E.G.O., plus Direction Polarity
    const scoreGap = top.score - (second ? second.score : 0);
    const isEgo = scoreGap <= 1;
    const sinnerExtractsYou =
      top.secondary >= 2 || (top.secondary === 1 && ((second ? second.score : 0) + patternHash) % 2 === 1);

    const subjectName = state.candidateName || "Candidate";
    const subjectPossessive = state.candidateName ? `${state.candidateName}'s` : "your";
    let extraction;

    if (!isEgo && !sinnerExtractsYou) {
      extraction = {
        kind: "IDENTITY",
        isEgo: false,
        direction: "CANDIDATE_WEARS_SINNER",
        headerClass: "MIRROR EXTRACTION // [000] IDENTITY",
        manifestPill: "[000] IDENTITY EXTRACTION",
        polarityTag: `YOU ⇄ WEAR NO. ${winner.number}'S IDENTITY`,
        designation: `${winner.identityTitle}${state.candidateName ? ` — ${state.candidateName}` : ""}`,
        directionCopy: `Mirror World sync locked. Mephistopheles projects ${state.candidateName || "you"} onto the field wearing ${winner.name}'s [000] Identity—channeling their instincts, combat rhythm, and temperament directly through your own body.`
      };
    } else if (!isEgo && sinnerExtractsYou) {
      extraction = {
        kind: "IDENTITY",
        isEgo: false,
        direction: "SINNER_WEARS_CANDIDATE",
        headerClass: "REVERSE MIRROR // [000] IDENTITY",
        manifestPill: "[000] REVERSE IDENTITY",
        polarityTag: `NO. ${winner.number} ⇄ EXTRACTS YOUR IDENTITY`,
        designation: `[000] Mirror-World "${subjectName}" — ${winner.name}`,
        directionCopy: `Reverse extraction triggered! Instead of you stepping into their shoes, ${winner.name} pulled ${subjectPossessive} Mirror World self straight out of Mephistopheles—stepping onto the battlefield wearing your habits, worldview, and questionable instincts.`
      };
    } else if (isEgo && !sinnerExtractsYou) {
      extraction = {
        kind: "EGO",
        isEgo: true,
        direction: "CANDIDATE_MANIFESTS_SINNER",
        headerClass: `E.G.O. MANIFESTATION // [${winner.egoRisk}]`,
        manifestPill: `[${winner.egoRisk}] E.G.O. RESONANCE`,
        polarityTag: `YOU ⇄ MANIFEST NO. ${winner.number}'S E.G.O.`,
        designation: `E.G.O. [${winner.egoRisk}] — ${winner.egoTitle}`,
        directionCopy: `Wavelength turbulence exceeded Identity tolerances! Rather than merely wearing ${winner.name}'s Identity, ${state.candidateName || "you"} manifest their raw psyche directly as an active [${winner.egoRisk}] E.G.O.—immense power paired with volatile Sanity swings.`
      };
    } else {
      extraction = {
        kind: "EGO",
        isEgo: true,
        direction: "SINNER_MANIFESTS_CANDIDATE",
        headerClass: `REVERSE E.G.O. // [${winner.egoRisk}]`,
        manifestPill: `[${winner.egoRisk}] REVERSE E.G.O.`,
        polarityTag: `NO. ${winner.number} ⇄ MANIFESTS YOUR E.G.O.`,
        designation: `${winner.name} — E.G.O. [${winner.egoRisk}] "${winner.egoTitle}"`,
        directionCopy: `Anomalous Mirror feedback! ${winner.name} resonated so sharply with your evaluation answers that Mephistopheles crystallized ${subjectPossessive} psyche into a [${winner.egoRisk}] E.G.O. equipped directly onto them. Dante has pre-queued a clock rewind just in case.`
      };
    }

    const top3 = ranked.slice(0, 3).map((entry, idx) => {
      let pct;
      if (idx === 0) {
        pct = topResonance;
      } else {
        const ratio = top.score > 0 ? entry.score / top.score : 0.7;
        pct = Math.max(42, Math.min(topResonance - (idx === 1 ? 4 : 9), Math.round(topResonance * ratio)));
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
    el.resultSplashImg.alt = `${s.name} — LCB Sinner Full Portrait`;

    attachFallback(el.resultIdPhoto, `NO. ${s.number}`, s.accentColor);
    el.resultIdPhoto.src = resolveImgUrl(s.idPhoto);
    el.resultIdPhoto.alt = `${s.name} Official LCB ID Photo`;

    attachFallback(el.resultEmblemImg, s.number, s.accentColor);
    el.resultEmblemImg.src = resolveImgUrl(s.iconImage);
    el.resultEmblemImg.alt = `${s.name} Emblem`;

    const ex = result.extraction;
    el.resultExtractionClass.textContent = ex.headerClass;
    el.resultResonancePill.textContent = `${result.resonance}% SYNC`;
    el.resultIdSerial.textContent = `LCB-${s.number}`;

    const candidateLabel = state.candidateName
      ? `SUBJECT: ${state.candidateName.toUpperCase()} // ${ex.polarityTag}`
      : `MIRROR EXTRACTION LOCKED // ${ex.polarityTag}`;
    el.resultCandidateLine.textContent = candidateLabel;

    el.resultSinnerNumber.textContent = `SINNER NO. ${s.number}`;
    el.resultSinAffinity.textContent = `SIN: ${s.sinAffinity.toUpperCase()}`;
    el.resultSinnerName.textContent = s.name;
    el.resultSinnerEpithet.textContent = s.epithet;
    el.resultSinnerQuote.textContent = s.quote;
    el.resultStamp.textContent = s.verdictStamp;

    // Identity / E.G.O. Extraction Manifest Box
    const manifestBox = el.resultManifestPill.closest(".extraction-manifest-box");
    if (manifestBox) manifestBox.classList.toggle("is-ego", ex.isEgo);
    el.resultManifestPill.textContent = ex.manifestPill;
    el.resultPolarityTag.textContent = ex.polarityTag;
    el.resultDesignation.textContent = ex.designation;
    el.resultDirectionCopy.textContent = ex.directionCopy;
    el.resultCorrosionNote.textContent = s.corrosionWarning;

    // Main Dossier Copy
    el.resultPersonality.textContent = s.personality;
    el.resultVerdictHeadline.textContent = s.verdictHeadline;
    el.resultVerdictBody.textContent = s.verdictBody;
    el.resultHrMemo.textContent = s.hrMemo;
    el.resultSeat.textContent = s.extractionTier;

    // Telemetry Metrics Bars
    el.resultMetrics.innerHTML = "";
    s.metrics.forEach((m) => {
      const wrap = document.createElement("div");
      wrap.innerHTML = `
        <div class="metric-row-head">
          <span class="metric-label">${m.label}</span>
          <span class="metric-val">${m.value}%</span>
        </div>
        <div class="metric-track">
          <div class="metric-bar" data-target="${m.value}"></div>
        </div>
      `;
      el.resultMetrics.appendChild(wrap);
    });

    // Best / Worst Coworker Synergy Cards
    const best = DATA.sinners[s.bestSynergy];
    const worst = DATA.sinners[s.worstSynergy];
    el.resultSynergy.innerHTML = "";
    [
      { sinner: best, tag: "Optimal Threadspin", cls: "good" },
      { sinner: worst, tag: "Corrosion Hazard", cls: "bad" }
    ].forEach(({ sinner, tag, cls }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "synergy-card";
      btn.title = `Inspect ${sinner.name}'s LCB dossier`;

      const img = document.createElement("img");
      img.className = "synergy-avatar";
      attachFallback(img, sinner.number, sinner.accentColor);
      img.src = resolveImgUrl(sinner.profileImage);
      img.alt = sinner.name;

      const meta = document.createElement("div");
      meta.className = "synergy-meta";
      meta.innerHTML = `
        <span class="synergy-tag ${cls}">${tag}</span>
        <span class="synergy-name">No. ${sinner.number} ${sinner.name}</span>
      `;

      btn.appendChild(img);
      btn.appendChild(meta);
      btn.addEventListener("click", () => {
        audio.playTick();
        openSinnerPreview(sinner.id);
      });
      el.resultSynergy.appendChild(btn);
    });

    // Top 3 Resonance Matches
    el.resultTop3.innerHTML = "";
    result.top3.forEach((item, rank) => {
      const row = document.createElement("div");
      row.className = "top3-item";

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
      el.resultTop3.appendChild(row);
    });

    showScreen("result");
    audio.playStamp();

    // Animate bars smoothly after paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelectorAll(".metric-bar[data-target]").forEach((bar) => {
          bar.style.width = `${bar.dataset.target}%`;
        });
      });
    });
  }

  /* ==================== COPY RESULT VERDICT ==================== */
  async function copyResultToClipboard() {
    if (!state.lastResult) return;
    const { winner, resonance, extraction, top3 } = state.lastResult;
    const who = state.candidateName ? `Subject: ${state.candidateName}\n` : "";
    const runners = top3
      .slice(1)
      .map((r) => `${r.sinner.name} (${r.percent}%)`)
      .join(", ");

    const summary = [
      "=== LIMBUS COMPANY // MIRROR EXTRACTION TICKET (FORM 13-B) ===",
      `${who}Vessel Match: Sinner No. ${winner.number} ${winner.name} (${resonance}% Sync)`,
      `Extraction: ${extraction.manifestPill} — ${extraction.designation}`,
      `Polarity: ${extraction.polarityTag}`,
      `Sin Affinity: ${winner.sinAffinity} | Stamp: [${winner.verdictStamp}]`,
      `Verdict: ${winner.verdictHeadline}`,
      `Secondary Wavelengths: ${runners}`,
      "Logged by LCE Diagnostics. No Mirror royalties guaranteed."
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
      showToast("Unable to access clipboard — screenshot your dossier!");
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
    document.body.style.overflow = "hidden";
  }

  function closeArchiveModal() {
    el.archiveModal.hidden = true;
    if (el.previewModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function openSinnerPreview(id) {
    const s = DATA.sinners[id];
    if (!s) return;
    state.previewSinnerId = id;
    const idx = SINNER_ORDER.indexOf(id);

    attachFallback(el.previewSplashImg, s.name, s.accentColor);
    el.previewSplashImg.src = resolveImgUrl(s.fullImage);
    el.previewSplashImg.alt = `${s.name} Splash Art`;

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
    document.body.style.overflow = "hidden";
  }

  function stepSinnerPreview(delta) {
    if (!state.previewSinnerId) return;
    const idx = SINNER_ORDER.indexOf(state.previewSinnerId);
    const nextIdx = (idx + delta + SINNER_ORDER.length) % SINNER_ORDER.length;
    audio.playTick();
    openSinnerPreview(SINNER_ORDER[nextIdx]);
  }

  function closeSinnerPreview() {
    el.previewModal.hidden = true;
    if (el.archiveModal.hidden) {
      document.body.style.overflow = "";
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
    el.btnAudioToggle.addEventListener("click", () => audio.togglePlay());
    el.btnDrawerPlay.addEventListener("click", () => audio.togglePlay());
    el.btnPrevTrack.addEventListener("click", () => audio.prevTrack(true));
    el.btnNextTrack.addEventListener("click", () => audio.nextTrack(true));
    el.btnShuffleTrack.addEventListener("click", async () => {
      const track = await audio.playRandomTrack();
      if (track) showToast(`Shuffled Cabin Radio: ${track.title}`);
    });
    el.audioVolumeSlider.addEventListener("input", (e) => audio.setVolume(e.target.value));
    el.btnSfxToggle.addEventListener("click", () => audio.toggleSfx());

    el.btnAudioDrawer.addEventListener("click", (e) => {
      e.stopPropagation();
      setAudioDrawerOpen(el.audioDrawer.hidden);
    });

    el.btnCloseAudioDrawer.addEventListener("click", () => setAudioDrawerOpen(false));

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
    el.btnRetakeQuiz.addEventListener("click", () => startQuiz(false));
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
    syncAudioUi({
      isPlaying: audio.isPlaying,
      volume: audio.volume,
      sfxEnabled: audio.sfxEnabled,
      track: audio.getCurrentTrack(),
      trackIndex: audio.currentIndex,
      usingFallbackSynth: audio.usingFallbackSynth,
      statusText: audio.statusText
    });
    // Attach fallbacks and resolve protocol-safe URLs on static cover/header images
    document.querySelectorAll(".brand-logo, .clock-core-logo").forEach((img) => {
      attachFallback(img, "LIMBUS CO.", "#d9303e", DATA.brandAssets.logoFallback);
      if (IS_FILE_PROTOCOL) img.src = DATA.brandAssets.logoFallback;
    });
    document.querySelectorAll(".mephi-illustration").forEach((img) => {
      attachFallback(img, "MEPHISTOPHELES", "#dfb258", DATA.brandAssets.mephistophelesSideFallback);
      if (IS_FILE_PROTOCOL) img.src = DATA.brandAssets.mephistophelesSideFallback;
    });
    renderIntroSinnerStrip();
    buildProgressStops();
    startDisclaimerRotation();
    bindEvents();
  }

  init();
})();
