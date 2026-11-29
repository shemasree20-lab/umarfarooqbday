// Web Audio API Procedural Luxury Piano & Ambient Pad Generator
// Creates a soothing, cinematic, emotional soundscape with zero external audio assets

class LuxurySoundscape {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timer: number | null = null;
  private masterGain: GainNode | null = null;

  private chords = [
    // Emotional pentatonic & reflective chords in F minor / Ab major
    [174.61, 220.00, 261.63, 329.63], // F, A, C, E (warm jazz/classical)
    [164.81, 207.65, 246.94, 311.13], // E, Ab, B, Eb
    [146.83, 220.00, 261.63, 349.23], // D, A, C, F
    [130.81, 196.00, 261.63, 329.63], // C, G, C, E
  ];

  private currentChordIndex = 0;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private playTone(freq: number, time: number, duration: number, type: OscillatorType = 'sine', gainLevel = 0.15) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    // Warm soft bell / piano envelope
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(gainLevel, time + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration);
  }

  private playChordStep() {
    if (!this.isPlaying || !this.ctx) return;

    const chord = this.chords[this.currentChordIndex];
    const now = this.ctx.currentTime;

    // Arpeggiate chord notes with delicate timing
    chord.forEach((freq, idx) => {
      // Fundamental soft piano-like tone
      this.playTone(freq, now + idx * 0.35, 4.5, 'sine', 0.14);
      // Delicate sparkling overtone
      this.playTone(freq * 2, now + idx * 0.35 + 0.05, 3.0, 'triangle', 0.03);
    });

    // Deep warm root bass
    this.playTone(chord[0] / 2, now, 5.5, 'sine', 0.18);

    this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;

    this.timer = window.setTimeout(() => {
      this.playChordStep();
    }, 4200);
  }

  public playCelebrationChime() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    const now = this.ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);

      gain.gain.setValueAtTime(0.001, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.2, now + idx * 0.12 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 2.5);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 2.6);
    });
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  public play() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playChordStep();
  }

  public pause() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }
}

export const soundscape = new LuxurySoundscape();
