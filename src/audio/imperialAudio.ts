// 19th-Century Classical BGM & Page-Turn SFX Engine (Web Audio API)
// Zero external dependencies; works offline in all modern browsers.

export type BgmOptionId = 'none' | 'nocturne' | 'waltz' | 'adagio';
export type SfxOptionId = 'none' | 'parchment' | 'gazette' | 'wax';

export interface BgmOption {
  id: Exclude<BgmOptionId, 'none'>;
  code: string;
  title: string;
  subtitle: string;
  mood: string;
  tempo: string;
  instruments: string;
}

export interface SfxOption {
  id: Exclude<SfxOptionId, 'none'>;
  code: string;
  title: string;
  subtitle: string;
  character: string;
}

export const BGM_OPTIONS: BgmOption[] = [
  {
    id: 'nocturne',
    code: 'BGM A',
    title: '밤의 야상곡',
    subtitle: 'Nocturne in E minor',
    mood: '애잔하고 몽환적인 19세기 로맨스 분위기',
    tempo: '느린 6/8박자 (약 56 BPM)',
    instruments: '부드러운 고전 피아노 독주',
  },
  {
    id: 'waltz',
    code: 'BGM B',
    title: '황궁의 왈츠',
    subtitle: 'Imperial Waltz in D minor',
    mood: '우아하지만 미묘한 긴장감이 흐르는 무도회장',
    tempo: '3/4박자 왈츠 (약 112 BPM)',
    instruments: '포르테피아노 · 저음 첼로 반주',
  },
  {
    id: 'adagio',
    code: 'BGM C',
    title: '비밀 서재의 현악',
    subtitle: 'Chamber Adagio in C minor',
    mood: '묵직하고 고풍스러운 기록보관소·기밀 문서 분위기',
    tempo: '장중한 4/4박자 (약 52 BPM)',
    instruments: '따뜻한 현악 앙상블 화성',
  },
];

export const SFX_OPTIONS: SfxOption[] = [
  {
    id: 'parchment',
    code: 'SFX A',
    title: '두꺼운 양피지',
    subtitle: 'Heavy Parchment Folio',
    character: '고서의 묵직한 장이 부드럽게 넘어가는 사각거림',
  },
  {
    id: 'gazette',
    code: 'SFX B',
    title: '얇은 신문지',
    subtitle: 'Crisp Imperial Gazette',
    character: '제국 관보 지면을 가볍고 산뜻하게 펼치는 소리',
  },
  {
    id: 'wax',
    code: 'SFX C',
    title: '밀랍 봉인 서찰',
    subtitle: 'Wax-Sealed Correspondence',
    character: '편지지가 스친 뒤 책상에 가볍게 내려놓는 여운',
  },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class ImperialAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private loopTimer: number | null = null;
  private currentBgm: BgmOptionId = 'none';
  private volume = 0.55;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);

      // Gentle synthetic hall reverb via impulse buffer
      const convolver = this.ctx.createConvolver();
      convolver.buffer = this.createHallImpulse(this.ctx, 2.4, 2.2);

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.34;
      this.reverbSend.connect(convolver);
      convolver.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Autoplay blocked until user gesture
      });
    }
    return this.ctx;
  }

  private createHallImpulse(
    ctx: AudioContext,
    durationSec: number,
    decay: number
  ): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * durationSec);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * 0.45;
      }
    }
    return impulse;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public stopBgm() {
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    this.currentBgm = 'none';
    this.step = 0;
  }

  public playBgm(id: Exclude<BgmOptionId, 'none'>) {
    this.stopBgm();
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.currentBgm = id;
    this.step = 0;

    if (id === 'nocturne') {
      this.scheduleNocturne();
    } else if (id === 'waltz') {
      this.scheduleWaltz();
    } else {
      this.scheduleAdagio();
    }
  }

  private playPianoNote(midi: number, duration: number, velocity = 0.22, delaySec = 0) {
    if (!this.ctx || !this.masterGain || !this.reverbSend) return;
    const now = this.ctx.currentTime + delaySec;
    const freq = midiToFreq(midi);

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    // Subtle warm harmonic overtone
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.18, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.65);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(2600, freq * 5.2), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.6), now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.018);
    env.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.22);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.reverbSend);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  private playStringNote(midi: number, duration: number, velocity = 0.09, delaySec = 0) {
    if (!this.ctx || !this.masterGain || !this.reverbSend) return;
    const now = this.ctx.currentTime + delaySec;
    const freq = midiToFreq(midi);

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    // Slightly detuned pair for warm bowed ensemble shimmer
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, now);
    osc1.detune.setValueAtTime(-5, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq, now);
    osc2.detune.setValueAtTime(5, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(760, now);
    filter.frequency.linearRampToValueAtTime(1180, now + duration * 0.4);
    filter.frequency.linearRampToValueAtTime(580, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + Math.min(1.1, duration * 0.3));
    env.gain.setValueAtTime(velocity * 0.85, now + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.reverbSend);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.1);
    osc2.stop(now + duration + 0.1);
  }

  // BGM A: Nocturne in E minor (romantic solo piano)
  private scheduleNocturne() {
    if (this.currentBgm !== 'nocturne') return;

    const arpeggios = [
      [40, 47, 52, 55, 52, 47], // Em
      [36, 43, 48, 52, 48, 43], // C
      [45, 52, 57, 60, 57, 52], // Am
      [47, 51, 54, 59, 54, 51], // B7
      [40, 47, 52, 55, 59, 55], // Em
      [43, 50, 55, 59, 55, 50], // G
      [38, 45, 50, 54, 50, 45], // D
      [47, 51, 54, 57, 54, 51], // B7
    ];

    const melodies: (number | null)[][] = [
      [71, null, null, 72, null, 71],
      [67, null, null, 69, null, 67],
      [64, null, 67, 69, null, 64],
      [66, null, null, 63, null, null],
      [71, null, 74, 76, null, 74],
      [71, null, null, 67, null, 69],
      [66, null, 69, 67, null, 66],
      [63, null, null, 59, null, null],
    ];

    const bar = Math.floor(this.step / 6) % arpeggios.length;
    const beat = this.step % 6;

    const lhNote = arpeggios[bar][beat];
    this.playPianoNote(lhNote, 1.5, beat === 0 ? 0.16 : 0.11);

    const rhNote = melodies[bar][beat];
    if (rhNote !== null) {
      this.playPianoNote(rhNote, 2.3, 0.24, 0.015);
    }

    this.step++;
    // Subtle rubato feel
    const ms = beat === 5 ? 430 : 385;
    this.loopTimer = window.setTimeout(() => this.scheduleNocturne(), ms);
  }

  // BGM B: Imperial Waltz in D minor (3/4 chamber waltz)
  private scheduleWaltz() {
    if (this.currentBgm !== 'waltz') return;

    const bars = [
      { bass: 38, chord: [53, 57, 62], mel: [69, null, 65] }, // Dm
      { bass: 43, chord: [55, 58, 62], mel: [67, null, 70] }, // Gm
      { bass: 45, chord: [52, 55, 61], mel: [69, null, 64] }, // A7
      { bass: 38, chord: [53, 57, 62], mel: [65, 64, 62] }, // Dm
      { bass: 46, chord: [53, 58, 62], mel: [70, null, 69] }, // Bb
      { bass: 43, chord: [55, 58, 62], mel: [67, null, 62] }, // Gm
      { bass: 40, chord: [55, 58, 61], mel: [64, null, 67] }, // Edim
      { bass: 45, chord: [52, 55, 61], mel: [69, null, null] }, // A7
    ];

    const bar = Math.floor(this.step / 3) % bars.length;
    const beat = this.step % 3;
    const current = bars[bar];

    if (beat === 0) {
      this.playStringNote(current.bass, 1.35, 0.14);
      this.playPianoNote(current.bass + 12, 0.9, 0.12);
    } else {
      current.chord.forEach((n, idx) => {
        this.playPianoNote(n, 0.55, 0.085, idx * 0.01);
      });
    }

    const melNote = current.mel[beat];
    if (melNote !== null) {
      this.playPianoNote(melNote, 1.25, 0.22);
    }

    this.step++;
    this.loopTimer = window.setTimeout(() => this.scheduleWaltz(), 510);
  }

  // BGM C: Chamber Adagio in C minor (warm slow strings)
  private scheduleAdagio() {
    if (this.currentBgm !== 'adagio') return;

    const chords = [
      { notes: [36, 48, 55, 60, 63], mel: 72 }, // Cm
      { notes: [32, 44, 51, 56, 60], mel: 68 }, // Ab
      { notes: [29, 41, 48, 53, 56], mel: 65 }, // Fm
      { notes: [31, 43, 50, 55, 59], mel: 67 }, // G
      { notes: [36, 48, 55, 60, 63], mel: 75 }, // Cm
      { notes: [39, 46, 51, 55, 62], mel: 74 }, // Eb/M7
      { notes: [29, 41, 48, 53, 56], mel: 68 }, // Fm
      { notes: [31, 43, 50, 53, 59], mel: 67 }, // G7
    ];

    const chord = chords[this.step % chords.length];
    chord.notes.forEach((midi, idx) => {
      this.playStringNote(midi, 4.4, idx === 0 ? 0.12 : 0.068, idx * 0.04);
    });
    this.playStringNote(chord.mel, 3.8, 0.085, 0.6);

    this.step++;
    this.loopTimer = window.setTimeout(() => this.scheduleAdagio(), 3600);
  }

  // One-shot realistic page-turn / letter SFX
  public playSfx(id: Exclude<SfxOptionId, 'none'>) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const playNoiseBurst = (
      duration: number,
      startFreq: number,
      endFreq: number,
      q: number,
      gainPeak: number,
      delay = 0
    ) => {
      const length = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(q, now + delay);
      filter.frequency.setValueAtTime(startFreq, now + delay);
      filter.frequency.exponentialRampToValueAtTime(endFreq, now + delay + duration);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now + delay);
      env.gain.linearRampToValueAtTime(gainPeak, now + delay + duration * 0.25);
      env.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);

      source.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain!);

      source.start(now + delay);
      source.stop(now + delay + duration + 0.02);
    };

    if (id === 'parchment') {
      // Heavy cotton parchment two-part brush
      playNoiseBurst(0.24, 650, 1450, 1.3, 0.36, 0);
      playNoiseBurst(0.2, 1200, 520, 1.8, 0.28, 0.09);
    } else if (id === 'gazette') {
      // Crisp bright newspaper snap
      playNoiseBurst(0.14, 1800, 3200, 1.1, 0.34, 0);
      playNoiseBurst(0.12, 2600, 1400, 1.4, 0.22, 0.06);
    } else {
      // Wax-sealed letter slide + soft desk tap
      playNoiseBurst(0.18, 900, 2100, 1.5, 0.26, 0);
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.22);
      env.gain.setValueAtTime(0.0001, now + 0.14);
      env.gain.linearRampToValueAtTime(0.22, now + 0.145);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(now + 0.14);
      osc.stop(now + 0.26);
    }
  }
}

export const imperialAudio = new ImperialAudioEngine();
