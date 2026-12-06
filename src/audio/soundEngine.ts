// Web Audio API Synthesizer for Kawaii Sound Effects & World Music

class SoundEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = true;
  private sfxVolume = 0.7;
  private musicVolume = 0.45;
  private musicTimer: number | null = null;
  private currentTheme: string | null = null;
  private noteIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public updateSettings(
    sfxEnabled: boolean,
    musicEnabled: boolean,
    sfxVolume: number,
    musicVolume: number
  ) {
    this.sfxEnabled = sfxEnabled;
    this.musicEnabled = musicEnabled;
    this.sfxVolume = sfxVolume;
    this.musicVolume = musicVolume;
    if (!musicEnabled) {
      this.stopMusic();
    } else if (this.currentTheme && this.musicTimer === null) {
      const theme = this.currentTheme;
      this.currentTheme = null;
      this.startMusic(theme);
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.2,
    delay = 0,
    slideTo?: number
  ) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    const vol = Math.max(0.001, gainPeak * this.sfxVolume);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(620, 0.08, 'sine', 0.14, 0, 840);
  }

  public playJump() {
    this.playTone(340, 0.16, 'triangle', 0.2, 0, 680);
  }

  public playDoubleJump() {
    this.playTone(460, 0.12, 'sine', 0.18, 0, 880);
    this.playTone(720, 0.14, 'triangle', 0.14, 0.06, 1080);
  }

  public playCoin() {
    this.playTone(987.77, 0.09, 'sine', 0.18, 0);
    this.playTone(1318.51, 0.18, 'sine', 0.18, 0.07);
  }

  public playBubblePop() {
    this.playTone(420, 0.09, 'sine', 0.22, 0, 960);
    this.playTone(780, 0.08, 'triangle', 0.12, 0.03, 1200);
  }

  public playLaugh() {
    const notes = [587, 698, 880, 698, 988];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.09, 'triangle', 0.15, idx * 0.065, n * 1.08);
    });
  }

  public playHurt() {
    this.playTone(420, 0.14, 'triangle', 0.18, 0, 260);
    this.playTone(260, 0.2, 'sine', 0.16, 0.12, 180);
  }

  public playPowerUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.14, 'triangle', 0.16, i * 0.07));
  }

  public playFairy() {
    const notes = [784, 988, 1175, 1319, 1568];
    notes.forEach((n, i) => this.playTone(n, 0.18, 'sine', 0.15, i * 0.08));
  }

  public playCheckpoint() {
    this.playTone(523.25, 0.12, 'triangle', 0.18, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.18, 0.1);
    this.playTone(783.99, 0.24, 'triangle', 0.2, 0.2);
  }

  public playQuizCorrect() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.16, 'sine', 0.2, i * 0.08));
  }

  public playQuizWrong() {
    this.playTone(392, 0.16, 'sine', 0.14, 0, 349);
    this.playTone(349, 0.2, 'sine', 0.14, 0.14, 329);
  }

  public playSneeze() {
    this.playTone(310, 0.08, 'sine', 0.14, 0, 520);
    this.playTone(480, 0.14, 'triangle', 0.16, 0.09, 210);
  }

  public playVictory() {
    const melody = [523.25, 659.25, 783.99, 1046.5, 880, 1046.5, 1318.51];
    melody.forEach((n, i) => {
      this.playTone(n, 0.22, 'triangle', 0.18, i * 0.11);
    });
  }

  public playGem() {
    const notes = [880, 1175, 1397, 1760];
    notes.forEach((n, i) => this.playTone(n, 0.16, 'sine', 0.16, i * 0.06));
  }

  public playCombo(combo: number) {
    const base = 600 + Math.min(combo, 10) * 55;
    this.playTone(base, 0.1, 'triangle', 0.14, 0, base * 1.25);
  }

  public playSpeedBoost() {
    this.playTone(480, 0.12, 'triangle', 0.16, 0, 1120);
    this.playTone(720, 0.14, 'sine', 0.14, 0.05, 1440);
  }

  private getThemeMelody(theme: string): { tempoMs: number; notes: number[]; wave: OscillatorType } {
    switch (theme) {
      case 'world1':
        return {
          tempoMs: 280,
          wave: 'triangle',
          notes: [523, 659, 784, 659, 880, 784, 659, 587, 523, 587, 659, 784, 659, 587, 523, 0],
        };
      case 'world2':
        return {
          tempoMs: 290,
          wave: 'sine',
          notes: [440, 523, 587, 659, 587, 523, 440, 392, 440, 523, 659, 587, 523, 440, 392, 0],
        };
      case 'world3':
        return {
          tempoMs: 250,
          wave: 'triangle',
          notes: [587, 698, 880, 784, 698, 587, 659, 784, 880, 988, 880, 784, 698, 659, 587, 0],
        };
      case 'world4':
        return {
          tempoMs: 310,
          wave: 'sine',
          notes: [659, 784, 988, 1046, 988, 784, 659, 587, 659, 784, 880, 784, 659, 523, 587, 0],
        };
      case 'world5':
        return {
          tempoMs: 260,
          wave: 'triangle',
          notes: [523, 659, 784, 1046, 880, 784, 659, 587, 698, 880, 784, 659, 587, 523, 587, 0],
        };
      case 'world6':
        return {
          tempoMs: 240,
          wave: 'triangle',
          notes: [587, 740, 880, 988, 880, 740, 587, 659, 740, 880, 1175, 988, 880, 740, 587, 0],
        };
      case 'world7':
        return {
          tempoMs: 260,
          wave: 'sine',
          notes: [659, 880, 1046, 1175, 1046, 880, 784, 659, 784, 988, 1175, 1318, 1175, 988, 784, 0],
        };
      case 'world8':
        return {
          tempoMs: 230,
          wave: 'triangle',
          notes: [523, 659, 784, 1046, 988, 880, 784, 659, 587, 784, 988, 1175, 1046, 880, 784, 0],
        };
      case 'world9':
        return {
          tempoMs: 250,
          wave: 'triangle',
          notes: [587, 659, 784, 880, 784, 659, 587, 523, 587, 784, 880, 1046, 880, 784, 659, 0],
        };
      case 'world10':
        return {
          tempoMs: 295,
          wave: 'sine',
          notes: [523, 659, 784, 988, 784, 659, 523, 494, 523, 659, 880, 988, 880, 659, 587, 0],
        };
      case 'world11':
        return {
          tempoMs: 245,
          wave: 'triangle',
          notes: [659, 784, 880, 1046, 1175, 1046, 880, 784, 659, 784, 988, 1175, 1046, 880, 784, 0],
        };
      case 'world12':
        return {
          tempoMs: 225,
          wave: 'triangle',
          notes: [523, 659, 784, 1046, 1175, 1318, 1175, 1046, 880, 988, 1046, 1318, 1175, 1046, 784, 0],
        };
      case 'endless':
        return {
          tempoMs: 215,
          wave: 'triangle',
          notes: [523, 784, 659, 880, 784, 1046, 880, 784, 659, 784, 880, 1175, 1046, 880, 784, 0],
        };
      default:
        return {
          tempoMs: 320,
          wave: 'sine',
          notes: [523, 587, 659, 784, 659, 587, 523, 440, 494, 523, 587, 659, 587, 523, 440, 0],
        };
    }
  }

  public startMusic(theme: string) {
    if (this.currentTheme === theme && this.musicTimer !== null) return;
    this.stopMusic();
    this.currentTheme = theme;
    if (!this.musicEnabled) return;

    const { tempoMs, notes, wave } = this.getThemeMelody(theme);
    this.noteIndex = 0;

    const tick = () => {
      if (!this.musicEnabled || this.currentTheme !== theme) return;
      const ctx = this.ensureContext();
      if (ctx && ctx.state === 'running') {
        const freq = notes[this.noteIndex % notes.length];
        if (freq > 0) {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = wave;
          osc.frequency.setValueAtTime(freq, now);
          const vol = Math.max(0.001, 0.075 * this.musicVolume);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(vol, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + (tempoMs / 1000) * 0.9);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + tempoMs / 1000);
        }
        this.noteIndex++;
      }
      this.musicTimer = window.setTimeout(tick, tempoMs);
    };

    this.musicTimer = window.setTimeout(tick, 120);
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
