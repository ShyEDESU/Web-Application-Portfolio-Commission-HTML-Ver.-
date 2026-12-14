/* ==========================================================================
   Web Audio UI Click SFX Engine (zero external audio files)
   ========================================================================== */
(function () {
  class StudioSfxEngine {
    constructor() {
      this.ctx = null;
      this.outputNode = null;
      this.enabled = true;
    }

    setEnabled(enabled) {
      this.enabled = Boolean(enabled);
    }

    isEnabled() {
      return this.enabled;
    }

    getAudioTarget() {
      if (!this.enabled || typeof window === 'undefined') return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.value = -12;
        compressor.ratio.value = 6;
        compressor.attack.value = 0.002;
        compressor.release.value = 0.08;
        compressor.connect(this.ctx.destination);
        this.outputNode = compressor;
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(function () {});
      }
      return this.outputNode ? { ctx: this.ctx, dest: this.outputNode } : null;
    }

    playClick(interactive) {
      if (interactive === undefined) interactive = true;
      const audio = this.getAudioTarget();
      if (!audio) return;
      const ctx = audio.ctx;
      const dest = audio.dest;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(interactive ? 3200 : 1600, now);

      osc.type = interactive ? 'triangle' : 'sine';
      const startFreq = interactive ? 620 : 340;
      const endFreq = interactive ? 195 : 135;
      const dur = interactive ? 0.052 : 0.038;
      const peakGain = interactive ? 0.26 : 0.13;

      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(dest);

      osc.start(now);
      osc.stop(now + dur + 0.01);

      if (interactive) {
        const snap = ctx.createOscillator();
        const snapGain = ctx.createGain();
        snap.type = 'sine';
        snap.frequency.setValueAtTime(2100, now);
        snap.frequency.exponentialRampToValueAtTime(720, now + 0.014);

        snapGain.gain.setValueAtTime(0.0001, now);
        snapGain.gain.linearRampToValueAtTime(0.13, now + 0.002);
        snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

        snap.connect(snapGain);
        snapGain.connect(dest);
        snap.start(now);
        snap.stop(now + 0.02);
      }
    }

    playOpen() {
      const audio = this.getAudioTarget();
      if (!audio) return;
      const ctx = audio.ctx;
      const dest = audio.dest;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.09);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(now);
      osc.stop(now + 0.11);
    }

    playClose() {
      const audio = this.getAudioTarget();
      if (!audio) return;
      const ctx = audio.ctx;
      const dest = audio.dest;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(390, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.075);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(now);
      osc.stop(now + 0.09);
    }
  }

  window.studioSfx = new StudioSfxEngine();
})();
