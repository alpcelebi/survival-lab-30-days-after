/**
 * SURVIVAL LAB procedural audio engine (Web Audio API only — no audio files, no network).
 *
 * Graph:  music themes ─┐                     ┌─ musicBus ─┐
 *         music reverb ─┘                     │            ├─ master ─ compressor ─ destination
 *         ambience layers ─ ambBus ───────────┘ (follows music volume)
 *         sfx voices + sfx reverb ─ sfxBus ────────────────┘
 *
 * The AudioContext is created lazily inside unlock() (call it from a user gesture) to respect autoplay
 * rules. Every public method is a safe no-op when Web Audio is unavailable (SSR, tests, old browsers).
 */
import type { AudioEngine, AudioVolumes, MusicTheme, SfxName } from './types';
import type { WeatherId } from '../../game/models/types';
import { Theme } from './music';
import { bell, burst, glide, impulse, noiseBuffer, pad, pluck, ramp, thump, midi, type Out } from './synth';

type Ctor = typeof AudioContext;
const getCtor = (): Ctor | undefined => {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as { AudioContext?: Ctor; webkitAudioContext?: Ctor };
  return w.AudioContext ?? w.webkitAudioContext;
};

type LayerName = 'wind' | 'rain' | 'city' | 'night' | 'static';
interface Layer { gain: GainNode; nodes: AudioScheduledSourceNode[] }

const MUSIC_LEVEL = 1.0;    // theme fader level before the music bus
const AMB_SCALE = 0.5;      // ambience relative to music volume

class ProceduralAudio implements AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicBus!: GainNode;
  private ambBus!: GainNode;
  private sfxBus!: GainNode;
  private musicWet!: ConvolverNode;
  private sfxWet!: ConvolverNode;
  private white!: AudioBuffer;
  private brown!: AudioBuffer;
  private layers = new Map<LayerName, Layer>();
  private theme: Theme | null = null;
  private wantTheme: MusicTheme | null = null;
  private amb: { weather: WeatherId | null; night: boolean } = { weather: null, night: false };
  private vol: AudioVolumes = { master: 0.8, music: 0.6, sfx: 0.8, musicOn: true, sfxOn: true };
  private timers: ReturnType<typeof setTimeout>[] = [];
  private lastSfx = new Map<SfxName, number>();
  private userSuspended = false;
  private onVis = () => {
    if (!this.ctx) return;
    if (document.hidden) this.ctx.suspend().catch(() => undefined);
    else if (!this.userSuspended) this.ctx.resume().catch(() => undefined);
  };

  unlock(): void {
    try {
      if (!this.ctx) {
        const C = getCtor();
        if (!C) return;
        this.ctx = new C();
        this.build();
        if (typeof document !== 'undefined') document.addEventListener('visibilitychange', this.onVis);
        this.setVolumes(this.vol);
        const want = this.wantTheme; this.wantTheme = null;
        this.playMusic(want);
        this.setAmbience(this.amb);
      }
      if (this.ctx.state === 'suspended' && !this.userSuspended) this.ctx.resume().catch(() => undefined);
    } catch { this.ctx = null; }
  }

  private build() {
    const ctx = this.ctx!;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.3;
    comp.connect(ctx.destination);
    this.master = ctx.createGain(); this.master.gain.value = 0; this.master.connect(comp);
    this.musicBus = ctx.createGain(); this.musicBus.connect(this.master);
    this.ambBus = ctx.createGain(); this.ambBus.connect(this.master);
    this.sfxBus = ctx.createGain(); this.sfxBus.connect(this.master);
    this.musicWet = ctx.createConvolver(); this.musicWet.buffer = impulse(ctx, 3.2, 2.4);
    const mw = ctx.createGain(); mw.gain.value = 0.55; this.musicWet.connect(mw); mw.connect(this.musicBus);
    this.sfxWet = ctx.createConvolver(); this.sfxWet.buffer = impulse(ctx, 1.6, 3);
    const sw = ctx.createGain(); sw.gain.value = 0.4; this.sfxWet.connect(sw); sw.connect(this.sfxBus);
    this.white = noiseBuffer(ctx, 'white', 4);
    this.brown = noiseBuffer(ctx, 'brown', 5);
  }

  setVolumes(v: AudioVolumes): void {
    this.vol = { ...v };
    const ctx = this.ctx;
    if (!ctx) return;
    try {
      ramp(this.master.gain, clamp(v.master), ctx, 0.15);
      ramp(this.musicBus.gain, v.musicOn ? clamp(v.music) : 0, ctx, 0.3);
      ramp(this.ambBus.gain, v.musicOn ? clamp(v.music) * AMB_SCALE : 0, ctx, 0.3);
      ramp(this.sfxBus.gain, v.sfxOn ? clamp(v.sfx) : 0, ctx, 0.1);
    } catch { /* ignore */ }
  }

  playMusic(theme: MusicTheme | null): void {
    if (!this.ctx) { this.wantTheme = theme; return; }
    if (this.theme?.name === theme) return;
    try {
      this.theme?.stop();
      this.theme = null;
      if (theme) {
        this.theme = new Theme(this.ctx, this.musicBus, this.musicWet, theme);
        this.theme.play(MUSIC_LEVEL);
      }
    } catch { this.theme = null; }
  }

  // ------------------------------------------------------------------ ambience

  private layer(name: LayerName): Layer {
    const have = this.layers.get(name);
    if (have) return have;
    const ctx = this.ctx!;
    const gain = ctx.createGain(); gain.gain.value = 0; gain.connect(this.ambBus);
    const nodes: AudioScheduledSourceNode[] = [];
    const noise = (buf: AudioBuffer, type: BiquadFilterType, f: number, q: number, dest: AudioNode, f2?: [BiquadFilterType, number]) => {
      const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true;
      const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
      s.connect(fl);
      let last: AudioNode = fl;
      if (f2) { const g2 = ctx.createBiquadFilter(); g2.type = f2[0]; g2.frequency.value = f2[1]; fl.connect(g2); last = g2; }
      last.connect(dest); s.start(0, Math.random() * 2); nodes.push(s);
      return fl;
    };
    const lfo = (rate: number, depth: number, param: AudioParam) => {
      const o = ctx.createOscillator(); o.frequency.value = rate;
      const g = ctx.createGain(); g.gain.value = depth; o.connect(g); g.connect(param); o.start(); nodes.push(o);
    };
    if (name === 'wind') {
      const w = ctx.createGain(); w.gain.value = 0.6; w.connect(gain);
      const fl = noise(this.brown, 'bandpass', 420, 0.6, w);
      lfo(0.07, 220, fl.frequency); lfo(0.11, 0.35, w.gain);
    } else if (name === 'rain') {
      noise(this.white, 'highpass', 900, 0.5, gain, ['lowpass', 7000]);
      const drops = ctx.createGain(); drops.gain.value = 0.5; drops.connect(gain);
      noise(this.brown, 'lowpass', 500, 0.5, drops);
    } else if (name === 'city') {
      const hum = ctx.createGain(); hum.gain.value = 0.05; hum.connect(gain);
      for (const f of [50, 100, 151]) { const o = ctx.createOscillator(); o.frequency.value = f; const g = ctx.createGain(); g.gain.value = f === 50 ? 0.6 : 0.2; o.connect(g); g.connect(hum); o.start(); nodes.push(o); }
      const air = ctx.createGain(); air.gain.value = 0.5; air.connect(gain);
      noise(this.brown, 'lowpass', 240, 0.4, air);
    } else if (name === 'night') {
      const o = ctx.createOscillator(); o.frequency.value = 68; const g = ctx.createGain(); g.gain.value = 0.05;
      o.connect(g); g.connect(gain); o.start(); nodes.push(o);
    } else if (name === 'static') {
      const fl = noise(this.white, 'bandpass', 1800, 1.2, gain);
      lfo(0.3, 600, fl.frequency);
    }
    const l = { gain, nodes };
    this.layers.set(name, l);
    return l;
  }

  setAmbience(a: { weather: WeatherId | null; night: boolean }): void {
    this.amb = { ...a };
    const ctx = this.ctx;
    if (!ctx) return;
    try {
      const w = a.weather;
      const on = w !== null;
      const target: Record<LayerName, number> = {
        wind: !on ? 0 : w === 'storm' ? 0.55 : w === 'cold' ? 0.45 : w === 'heavyRain' ? 0.3 : w === 'fog' ? 0.12 : 0.18,
        rain: w === 'rain' ? 0.22 : w === 'heavyRain' ? 0.42 : w === 'storm' ? 0.5 : 0,
        city: !on ? 0 : a.night ? 0.25 : 0.4,
        night: on && a.night ? 0.5 : 0,
        static: w === 'storm' ? 0.025 : 0,
      };
      (Object.keys(target) as LayerName[]).forEach((k) => {
        if (target[k] === 0 && !this.layers.has(k)) return; // do not create silent layers
        ramp(this.layer(k).gain.gain, target[k], ctx, 0.7); // ~2 s crossfade
      });
      this.scheduleEvents();
    } catch { /* ignore */ }
  }

  /** Occasional one-shots: thunder (storm), distant clank (city), crickets (calm night). */
  private scheduleEvents() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    const { weather: w, night } = this.amb;
    if (!this.ctx || w === null) return;
    const loop = (minS: number, maxS: number, fn: () => void) => {
      const go = () => {
        const id = setTimeout(() => { try { if (this.ctx?.state === 'running') fn(); } catch { /* ignore */ } go(); }, (minS + Math.random() * (maxS - minS)) * 1000);
        this.timers.push(id);
        if (this.timers.length > 16) this.timers.shift();
      };
      go();
    };
    const out = (): Out => ({ ctx: this.ctx!, dest: this.ambBus, wet: this.musicWet });
    if (w === 'storm') loop(10, 26, () => {
      const t = this.ctx!.currentTime + 0.05;
      burst(out(), this.brown, t, 3.5 + Math.random() * 2, 0.6, 'lowpass', 140, 0.5, 0.4, 0.3);
      thump(out(), t + 0.2, 32, 0.12, 2.5);
    });
    loop(18, 45, () => {
      const t = this.ctx!.currentTime + 0.05, f = 300 + Math.random() * 500;
      const pan = this.ctx!.createStereoPanner(); pan.pan.value = Math.random() * 1.6 - 0.8; pan.connect(this.ambBus);
      const o: Out = { ctx: this.ctx!, dest: pan, wet: this.musicWet };
      bell(o, t, f, 0.025, 1.2, 0.9); bell(o, t + 0.09, f * 1.41, 0.015, 0.8, 0.9);
    });
    if (night && (w === 'clear' || w === 'cloudy' || w === 'fog')) loop(0.6, 2.2, () => {
      const t = this.ctx!.currentTime + 0.02;
      for (let i = 0; i < 3; i++) pluck({ ctx: this.ctx!, dest: this.ambBus }, t + i * 0.06, 4300 + Math.random() * 300, 0.012, 0.03, 6000, 'sine', 0);
    });
  }

  // ------------------------------------------------------------------ sfx

  sfx(name: SfxName): void {
    const ctx = this.ctx;
    if (!ctx || !this.vol.sfxOn || ctx.state !== 'running') return;
    const now = performance.now();
    if (now - (this.lastSfx.get(name) ?? 0) < 45) return; // de-duplicate bursts
    this.lastSfx.set(name, now);
    try {
      const t = ctx.currentTime + 0.01;
      const o: Out = { ctx, dest: this.sfxBus, wet: this.sfxWet };
      switch (name) {
        case 'click': pluck(o, t, 1400, 0.06, 0.05, 3000, 'sine', 0.05); break;
        case 'select': glide(o, t, 660, 990, 0.09, 0.07, 'triangle', 0.15); break;
        case 'pickup': [523, 659, 784].forEach((f, i) => pluck(o, t + i * 0.06, f, 0.07, 0.25, 2600, 'triangle', 0.3)); break;
        case 'gain': bell(o, t, midi(76), 0.07, 1.4, 0.4); bell(o, t + 0.08, midi(80), 0.05, 1.4, 0.4); break;
        case 'loss': glide(o, t, 392, 220, 0.35, 0.08, 'triangle', 0.2); break;
        case 'warning': [0, 0.32].forEach((d) => pluck(o, t + d, 233, 0.09, 0.22, 800, 'square', 0.1)); break;
        case 'achievement': [72, 76, 79, 84].forEach((n, i) => bell(o, t + i * 0.11, midi(n), 0.07, 2.2, 0.6)); break;
        case 'dayTransition': pad(o, t, [midi(57), midi(64), midi(69)], 1.4, 0.05, 1100, 0.6); bell(o, t + 0.5, midi(81), 0.04, 2.5, 0.7); break;
        case 'endingGood': pad(o, t, [midi(48), midi(55), midi(64), midi(67)], 3.5, 0.06, 1600, 0.7); [76, 79, 84].forEach((n, i) => bell(o, t + 0.6 + i * 0.4, midi(n), 0.05, 3, 0.7)); break;
        case 'gameOver': pad(o, t, [midi(45), midi(48), midi(52)], 2.5, 0.06, 500, 0.6); glide(o, t + 0.2, 220, 110, 2.2, 0.05, 'sine', 0.4); thump(o, t, 45, 0.12, 2); break;
        case 'radio':
          burst(o, this.white, t, 0.9, 0.05, 'bandpass', 1700, 1.5, 0.02, 0.1);
          glide(o, t + 0.1, 900, 1300, 0.5, 0.025, 'sine', 0.1);
          break;
      }
    } catch { /* ignore */ }
  }

  suspend(): void {
    this.userSuspended = true;
    this.ctx?.suspend().catch(() => undefined);
  }

  resume(): void {
    this.userSuspended = false;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.ctx?.resume().catch(() => undefined);
  }
}

const clamp = (n: number) => Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0));

export const audio: AudioEngine = new ProceduralAudio();
