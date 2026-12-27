/**
 * Mephistopheles Cabin Radio & Tactile SFX Engine
 * Supports verified public-domain MP3 streams (iOS/Android/Desktop safe)
 * with automatic fallback to an atmospheric Web Audio API Clockwork Synth.
 */

class CabinAudioEngine {
  constructor(tracks) {
    this.tracks = tracks || [];
    this.shuffleQueue = [];
    this.shufflePos = 0;
    this._buildShuffleQueue(null);
    this.currentIndex = this.shuffleQueue.length ? this.shuffleQueue[0] : 0;
    this.isPlaying = false;
    this.isLoading = false;
    this._loadedSrc = null;
    this._playRequestId = 0;
    this.masterVolume = 0.50;
    this.volume = 0.12;      // BGM (Cabin Radio)
    this.voiceVolume = 0.44; // Sinner Voicelines
    this.sfxVolume = 0.60;   // Mechanical Tick / Stamp SFX
    this.isMuted = false;
    this.sfxEnabled = true;
    this._loadPrefs();

    this.usingFallbackSynth = false;
    this.statusText = "Shuffle Ready · Tap Play for Cabin Radio";
    this.onStateChange = null;

    // HTML5 Audio element for MP3 streaming (mobile friendly, works on http/https/file)
    this.audio = new Audio();
    this.audio.preload = "none";
    this.audio.loop = false;
    this.audio.volume = this._effectiveBgmVolume();

    // Dedicated HTML5 Audio channel for official Sinner WAV voicelines (auto-ducks BGM)
    this.voiceAudio = new Audio();
    this.voiceAudio.preload = "none";
    this.voiceAudio.volume = this._effectiveVoiceVolume();
    this.voiceActiveKey = null;
    this.onVoiceChange = null;
    this._isDucked = false;

    // Web Audio context for SFX + procedural Mephistopheles Clockwork Synth
    this.ctx = null;
    this.synthGain = null;
    this.synthNodes = [];
    this.synthTimer = null;

    this._bindAudioEvents();
  }

  _buildShuffleQueue(avoidFirstIdx) {
    const streamIndices = [];
    this.tracks.forEach((t, i) => {
      if (!t.isSynth && t.url) streamIndices.push(i);
    });
    const pool = streamIndices.length ? streamIndices : this.tracks.map((_, i) => i);
    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    if (avoidFirstIdx !== null && pool.length > 1 && pool[0] === avoidFirstIdx) {
      const swapWith = 1 + Math.floor(Math.random() * (pool.length - 1));
      const tmp = pool[0];
      pool[0] = pool[swapWith];
      pool[swapWith] = tmp;
    }
    this.shuffleQueue = pool;
    this.shufflePos = 0;
  }

  _bindAudioEvents() {
    this.audio.addEventListener("ended", () => {
      if (this.isPlaying) {
        this.nextTrack(true);
      }
    });

    this.audio.addEventListener("loadstart", () => {
      if (this.isPlaying && !this.usingFallbackSynth) {
        this.isLoading = true;
        this.statusText = "Loading song... Tuning Mephistopheles receiver";
        this._emit();
      }
    });

    this.audio.addEventListener("playing", () => {
      this.isLoading = false;
      this.usingFallbackSynth = false;
      const track = this.getCurrentTrack();
      this.statusText = `Shuffled · ${track.cabinLabel}`;
      this._emit();
    });

    this.audio.addEventListener("timeupdate", () => {
      if (this.isLoading && this.isPlaying && !this.audio.paused && this.audio.currentTime > 0) {
        this.isLoading = false;
        const track = this.getCurrentTrack();
        this.statusText = `Shuffled · ${track.cabinLabel}`;
        this._emit();
      }
    });

    this.audio.addEventListener("waiting", () => {
      if (this.isPlaying && !this.usingFallbackSynth) {
        this.isLoading = true;
        this.statusText = "Buffering song... Tuning Mephistopheles receiver";
        this._emit();
      }
    });

    this.audio.addEventListener("stalled", () => {
      if (this.isPlaying && !this.usingFallbackSynth && this.audio.readyState < 3) {
        this.isLoading = true;
        this.statusText = "Buffering song... Waiting for signal";
        this._emit();
      }
    });

    this.audio.addEventListener("error", () => {
      if (!this.isPlaying) return;
      this.isLoading = false;
      // Seamless automatic fallback to built-in Web Audio clockwork synth
      this.statusText = "Signal weak · switched to Onboard Bus Synth";
      this._startSynth();
      this._emit();
    });

    // Voiceline playback lifecycle + automatic BGM duck/restore
    const finishVoice = () => {
      this.voiceActiveKey = null;
      this._restoreDuck();
      this._emitVoice();
    };
    this.voiceAudio.addEventListener("ended", finishVoice);
    this.voiceAudio.addEventListener("error", finishVoice);
  }

  _loadPrefs() {
    try {
      const raw = localStorage.getItem("lcb_audio_prefs_v3");
      if (!raw) return;
      const p = JSON.parse(raw);
      if (typeof p.masterVolume === "number") this.masterVolume = Math.max(0, Math.min(1, p.masterVolume));
      if (typeof p.volume === "number") this.volume = Math.max(0, Math.min(1, p.volume));
      if (typeof p.voiceVolume === "number") this.voiceVolume = Math.max(0, Math.min(1, p.voiceVolume));
      if (typeof p.sfxVolume === "number") this.sfxVolume = Math.max(0, Math.min(1, p.sfxVolume));
      if (typeof p.isMuted === "boolean") this.isMuted = p.isMuted;
      if (typeof p.sfxEnabled === "boolean") this.sfxEnabled = p.sfxEnabled;
    } catch (_) {}
  }

  _savePrefs() {
    try {
      localStorage.setItem(
        "lcb_audio_prefs_v3",
        JSON.stringify({
          masterVolume: this.masterVolume,
          volume: this.volume,
          voiceVolume: this.voiceVolume,
          sfxVolume: this.sfxVolume,
          isMuted: this.isMuted,
          sfxEnabled: this.sfxEnabled
        })
      );
    } catch (_) {}
  }

  _effectiveBgmVolume() {
    if (this.isMuted) return 0;
    const base = this.volume * this.masterVolume;
    return this._isDucked ? base * 0.22 : base;
  }

  _effectiveVoiceVolume() {
    if (this.isMuted) return 0;
    return Math.max(0, Math.min(1, this.voiceVolume * this.masterVolume));
  }

  _effectiveSfxGain() {
    if (this.isMuted || !this.sfxEnabled) return 0;
    return this.sfxVolume * this.masterVolume;
  }

  _syncLiveVolumes() {
    this.audio.volume = this._effectiveBgmVolume();
    this.voiceAudio.volume = this._effectiveVoiceVolume();
    if (this.synthGain && this.ctx) {
      const target = this.isMuted
        ? 0.0001
        : Math.max(0.0001, this._effectiveBgmVolume() * 0.28);
      this.synthGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  _applyDuck() {
    this._isDucked = true;
    this._syncLiveVolumes();
  }

  _restoreDuck() {
    if (!this._isDucked) return;
    this._isDucked = false;
    this._syncLiveVolumes();
  }

  async playVoiceline(url, key) {
    if (!url) return false;
    // Toggle off if clicking the exact same active voiceline button
    if (this.voiceActiveKey && this.voiceActiveKey === key && !this.voiceAudio.paused) {
      this.stopVoiceline();
      return false;
    }

    this.stopVoiceline();
    this.voiceActiveKey = key || url;
    this._applyDuck();
    this._emitVoice();

    try {
      this.voiceAudio.src = url;
      this.voiceAudio.volume = this._effectiveVoiceVolume();
      this.voiceAudio.load();
      await this.voiceAudio.play();
      return true;
    } catch (_) {
      this.voiceActiveKey = null;
      this._restoreDuck();
      this._emitVoice();
      return false;
    }
  }

  stopVoiceline() {
    try {
      this.voiceAudio.pause();
      this.voiceAudio.currentTime = 0;
    } catch (_) {}
    const hadActive = Boolean(this.voiceActiveKey);
    this.voiceActiveKey = null;
    this._restoreDuck();
    if (hadActive) this._emitVoice();
  }

  _emitVoice() {
    if (typeof this.onVoiceChange === "function") {
      this.onVoiceChange(this.voiceActiveKey);
    }
  }

  _ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getCurrentTrack() {
    return this.tracks[this.currentIndex] || this.tracks[0];
  }

  setMasterVolume(val) {
    this.masterVolume = Math.max(0, Math.min(1, Number(val)));
    if (this.masterVolume > 0 && this.isMuted) this.isMuted = false;
    this._syncLiveVolumes();
    this._savePrefs();
    this._emit();
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, Number(val)));
    if (this.volume > 0 && this.isMuted) this.isMuted = false;
    this._syncLiveVolumes();
    this._savePrefs();
    this._emit();
  }

  setVoiceVolume(val) {
    this.voiceVolume = Math.max(0, Math.min(1, Number(val)));
    if (this.voiceVolume > 0 && this.isMuted) this.isMuted = false;
    this._syncLiveVolumes();
    this._savePrefs();
    this._emit();
  }

  setSfxVolume(val) {
    this.sfxVolume = Math.max(0, Math.min(1, Number(val)));
    if (this.sfxVolume > 0) {
      this.sfxEnabled = true;
      if (this.isMuted) this.isMuted = false;
    }
    this._savePrefs();
    this._emit();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this._syncLiveVolumes();
    this._savePrefs();
    this._emit();
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    this._savePrefs();
    if (this.sfxEnabled) {
      this.playTick();
    }
    this._emit();
  }

  async play() {
    const reqId = ++this._playRequestId;
    const track = this.getCurrentTrack();
    this.isPlaying = true;
    this._stopSynth();

    if (!track || track.isSynth || !track.url) {
      this.isLoading = false;
      this._startSynth();
      this.statusText = "Onboard Synth · Dante's Pendulum Drone";
      this._emit();
      return;
    }

    try {
      const isNewTrack = this._loadedSrc !== track.url;
      if (isNewTrack) {
        this._loadedSrc = track.url;
        this.audio.src = track.url;
        this.audio.load();
      }
      this.audio.volume = this._effectiveBgmVolume();
      this.isLoading = isNewTrack || this.audio.readyState < 3;
      this.statusText = this.isLoading
        ? "Loading song... Tuning Mephistopheles receiver"
        : `Shuffled · ${track.cabinLabel}`;
      this._emit();

      const playPromise = this.audio.play();
      if (playPromise !== undefined) {
        await playPromise;
      }

      if (reqId !== this._playRequestId || !this.isPlaying) return;
      if (this.audio.readyState >= 3 && !this.audio.paused) {
        this.isLoading = false;
        this.statusText = `Shuffled · ${track.cabinLabel}`;
        this._emit();
      }
    } catch (err) {
      if (reqId !== this._playRequestId) return;
      this.isLoading = false;
      if (err && err.name === "AbortError") {
        if (!this.isPlaying) this._emit();
        return;
      }
      // Mobile autoplay restriction or network issue: gracefully fallback to synth if user triggered
      if (err && err.name === "NotAllowedError") {
        this.isPlaying = false;
        this.statusText = "Tap Play to enable Cabin Radio";
      } else {
        this.statusText = "Signal weak · switched to Onboard Bus Synth";
        this._startSynth();
      }
      this._emit();
    }
  }

  pause() {
    this._playRequestId += 1;
    this.isPlaying = false;
    this.isLoading = false;
    try {
      this.audio.pause();
    } catch (_) {}
    this._stopSynth();
    this.statusText = "Paused · Cabin Radio Standby";
    this._emit();
  }

  async togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      await this.play();
    }
  }

  async selectTrack(index, autoPlay = true) {
    if (!this.tracks.length) return;
    this._playRequestId += 1;
    this.currentIndex = ((index % this.tracks.length) + this.tracks.length) % this.tracks.length;
    const posInQueue = this.shuffleQueue.indexOf(this.currentIndex);
    if (posInQueue !== -1) {
      this.shufflePos = posInQueue;
    }
    try {
      this.audio.pause();
    } catch (_) {}
    this._stopSynth();

    if (autoPlay || this.isPlaying) {
      await this.play();
    } else {
      this.isLoading = false;
      const track = this.getCurrentTrack();
      this.statusText = `Selected · ${track.title}`;
      this._emit();
    }
  }

  async nextTrack(autoPlay = true) {
    if (!this.shuffleQueue.length) {
      await this.selectTrack(this.currentIndex + 1, autoPlay);
      return;
    }
    this.shufflePos += 1;
    if (this.shufflePos >= this.shuffleQueue.length) {
      this._buildShuffleQueue(this.currentIndex);
    }
    await this.selectTrack(this.shuffleQueue[this.shufflePos], autoPlay);
  }

  async prevTrack(autoPlay = true) {
    if (!this.shuffleQueue.length) {
      await this.selectTrack(this.currentIndex - 1, autoPlay);
      return;
    }
    this.shufflePos = (this.shufflePos - 1 + this.shuffleQueue.length) % this.shuffleQueue.length;
    await this.selectTrack(this.shuffleQueue[this.shufflePos], autoPlay);
  }

  async playRandomTrack() {
    this._buildShuffleQueue(this.currentIndex);
    const nextIdx = this.shuffleQueue[0] ?? 0;
    await this.selectTrack(nextIdx, true);
    return this.getCurrentTrack();
  }

  /**
   * Atmospheric Procedural Mephistopheles Synth (D-minor clockwork music-box + bus engine drone)
   */
  _startSynth() {
    const ctx = this._ensureContext();
    if (!ctx) return;
    this._stopSynth();
    this.usingFallbackSynth = true;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.0001, this._effectiveBgmVolume() * 0.28), ctx.currentTime + 1.2);
    master.connect(ctx.destination);
    this.synthGain = master;

    // Low melancholic bus cabin drone (D2 + A2 filtered)
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(340, ctx.currentTime);
    filter.connect(master);

    [73.42, 110.0, 146.83].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      g.gain.setValueAtTime(i === 0 ? 0.28 : 0.12, ctx.currentTime);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      this.synthNodes.push(osc, g);
    });
    this.synthNodes.push(filter);

    // Melancholic Satie-esque sparse D-minor bell/piano arpeggio + subtle clock tick
    const notes = [293.66, 349.23, 440.0, 329.63, 261.63, 392.0, 440.0, 523.25, 493.88, 440.0, 349.23, 329.63];
    let step = 0;

    const triggerNote = () => {
      if (!this.ctx || !this.synthGain || !this.usingFallbackSynth) return;
      const now = this.ctx.currentTime;
      const freq = notes[step % notes.length];

      // Music-box / felted piano tone
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.22, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);
      osc.connect(noteGain);
      noteGain.connect(this.synthGain);
      osc.start(now);
      osc.stop(now + 2.5);

      // Subtle Dante clockwork tick on even beats
      if (step % 2 === 0) {
        const tickOsc = this.ctx.createOscillator();
        const tickGain = this.ctx.createGain();
        tickOsc.type = "square";
        tickOsc.frequency.setValueAtTime(step % 4 === 0 ? 920 : 740, now);
        tickGain.gain.setValueAtTime(0.035, now);
        tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
        tickOsc.connect(tickGain);
        tickGain.connect(this.synthGain);
        tickOsc.start(now);
        tickOsc.stop(now + 0.04);
      }

      step += 1;
    };

    triggerNote();
    this.synthTimer = window.setInterval(triggerNote, 1350);
  }

  _stopSynth() {
    this.usingFallbackSynth = false;
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    this.synthNodes.forEach((n) => {
      try {
        if (typeof n.stop === "function") n.stop();
        if (typeof n.disconnect === "function") n.disconnect();
      } catch (_) {}
    });
    this.synthNodes = [];
    if (this.synthGain) {
      try {
        this.synthGain.disconnect();
      } catch (_) {}
      this.synthGain = null;
    }
  }

  /**
   * Subtle mechanical UI sound effects (Dante clock tick & corporate rubber stamp)
   */
  playTick() {
    const sfxScale = this._effectiveSfxGain();
    if (sfxScale <= 0.005) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.045);
    gain.gain.setValueAtTime(0.09 * sfxScale, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playStamp() {
    const sfxScale = this._effectiveSfxGain();
    if (sfxScale <= 0.005) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Heavy dossier stamp thud + brass chime
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = "sine";
    thud.frequency.setValueAtTime(140, now);
    thud.frequency.exponentialRampToValueAtTime(42, now + 0.16);
    thudGain.gain.setValueAtTime(0.22 * sfxScale, now);
    thudGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.18);
    thud.connect(thudGain);
    thudGain.connect(ctx.destination);
    thud.start(now);
    thud.stop(now + 0.2);

    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = "sine";
    chime.frequency.setValueAtTime(587.33, now + 0.06); // D5
    chimeGain.gain.setValueAtTime(0.09 * sfxScale, now + 0.06);
    chimeGain.gain.exponentialRampToValueAtTime(0.0006, now + 0.65);
    chime.connect(chimeGain);
    chimeGain.connect(ctx.destination);
    chime.start(now + 0.06);
    chime.stop(now + 0.68);
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      isLoading: this.isLoading,
      masterVolume: this.masterVolume,
      volume: this.volume,
      voiceVolume: this.voiceVolume,
      sfxVolume: this.sfxVolume,
      isMuted: this.isMuted,
      sfxEnabled: this.sfxEnabled,
      track: this.getCurrentTrack(),
      trackIndex: this.currentIndex,
      usingFallbackSynth: this.usingFallbackSynth,
      statusText: this.statusText
    };
  }

  _emit() {
    if (typeof this.onStateChange === "function") {
      this.onStateChange(this.getState());
    }
  }
}

window.CabinAudioEngine = CabinAudioEngine;
