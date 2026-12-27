// Sintetizador leve de efeitos sonoros usando Web Audio API (100% offline)
class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  _tone(freq, duration, type = 'sine', delay = 0, volume = 0.14) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  pop() {
    this._tone(520, 0.08, 'triangle', 0, 0.12);
  }

  step() {
    this._tone(440, 0.07, 'sine', 0, 0.1);
  }

  nudge() {
    this._tone(240, 0.15, 'triangle', 0, 0.1);
    this._tone(200, 0.16, 'triangle', 0.08, 0.08);
  }

  win() {
    this._tone(523.25, 0.12, 'triangle', 0.0, 0.15);
    this._tone(659.25, 0.12, 'triangle', 0.1, 0.15);
    this._tone(783.99, 0.14, 'triangle', 0.2, 0.16);
    this._tone(1046.5, 0.28, 'triangle', 0.32, 0.18);
  }
}

export const sound = new SoundEngine();
