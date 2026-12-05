/**
 * Generative ambient music themes. Each Theme owns a gain node, a look-ahead scheduler
 * (setInterval 200 ms, schedules 0.8 s ahead) and its persistent drone oscillators.
 * stop() fades out, clears the timer and stops every persistent node — no leaks.
 */
import type { MusicTheme } from './types';
import { bell, midi, pad, pluck, thump, type Out } from './synth';

const LOOKAHEAD = 0.8;
const TICK_MS = 200;
const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];

interface Gen { step: number; next: (t: number, beat: number, elapsed: number) => void }

export class Theme {
  readonly gain: GainNode;
  private timer: ReturnType<typeof setInterval> | null = null;
  private nextTime = 0;
  private beat = 0;
  private start = 0;
  private persistent: (AudioScheduledSourceNode)[] = [];
  private gen: Gen;
  private out: Out;

  private wetGain: GainNode;

  constructor(private ctx: AudioContext, dest: AudioNode, wet: AudioNode, readonly name: MusicTheme) {
    this.gain = ctx.createGain();
    this.gain.gain.value = 0.0001;
    this.gain.connect(dest);
    // reverb send gets its own fader so it fades together with the dry signal
    this.wetGain = ctx.createGain();
    this.wetGain.gain.value = 1;
    this.wetGain.connect(wet);
    this.out = { ctx, dest: this.gain, wet: this.wetGain };
    this.gen = this.makeGen();
  }

  /** Persistent low drone with a slow filter LFO. */
  private drone(freqs: number[], vol: number, cutoff: number, lfoRate = 0.05) {
    const { ctx } = this;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff; lp.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.value = vol;
    lp.connect(g); g.connect(this.gain);
    const lfo = ctx.createOscillator(); lfo.frequency.value = lfoRate;
    const lg = ctx.createGain(); lg.gain.value = cutoff * 0.35;
    lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    this.persistent.push(lfo);
    for (const f of freqs) for (const d of [-4, 5]) {
      const os = ctx.createOscillator(); os.type = 'sawtooth'; os.frequency.value = f; os.detune.value = d;
      os.connect(lp); os.start(); this.persistent.push(os);
    }
  }

  private makeGen(): Gen {
    const o = this.out;
    if (this.name === 'menu') {
      // A natural minor: slow i–VI–III–VII pads, sparse bell/piano notes.
      const chords = [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]];
      const bells = [69, 72, 74, 76, 79, 81, 84];
      this.drone([midi(33), midi(40)], 0.05, 220, 0.03);
      return {
        step: 1.0,
        next: (t, beat) => {
          if (beat % 8 === 0) pad(o, t, pick([chords[(beat / 8) % 4]]).map((n) => midi(n - 12)), 8.5, 0.045, 700);
          if (Math.random() < 0.3) bell(o, t + Math.random() * 0.2, midi(pick(bells)), 0.05 + Math.random() * 0.03, 3.5, 0.7);
          if (beat % 16 === 12 && Math.random() < 0.6) { const n = pick(bells); bell(o, t, midi(n), 0.05, 4); bell(o, t + 0.5, midi(n - 3), 0.04, 4); }
        },
      };
    }
    if (this.name === 'explore') {
      // D dorian: soft pulse, low drone, occasional motifs.
      const scale = [62, 64, 65, 67, 69, 71, 72, 74];
      this.drone([midi(38), midi(45)], 0.04, 300, 0.04);
      return {
        step: 0.72,
        next: (t, beat) => {
          if (Math.random() < 0.82) pluck(o, t, midi(beat % 4 === 2 ? 45 : 50), beat % 4 === 0 ? 0.07 : 0.045, 0.32, 900);
          if (beat % 16 === 0) pad(o, t, [midi(50), midi(57), midi(64)], 11, 0.03, 600);
          if (beat % 16 === 8 && Math.random() < 0.55) {
            let i = Math.floor(Math.random() * 5);
            for (let k = 0; k < 4; k++) { pluck(o, t + k * 0.36, midi(scale[i]), 0.05, 0.9, 1800, 'triangle', 0.5); i = Math.max(0, Math.min(scale.length - 1, i + pick([-2, -1, 1, 2]))); }
          }
          if (Math.random() < 0.05) bell(o, t, midi(pick(scale) + 12), 0.035, 3);
        },
      };
    }
    // finale: C minor tension that builds (pulse density, thumps) then resolves to C major. 96 s cycle.
    const build = [[48, 51, 55], [44, 48, 51], [51, 55, 58], [46, 50, 53]];
    const resolve = [[53, 56, 60], [55, 59, 62], [48, 52, 55], [48, 52, 55, 60]];
    this.drone([midi(36)], 0.045, 260, 0.06);
    return {
      step: 0.5,
      next: (t, beat, elapsed) => {
        const p = (elapsed % 96) / 96, building = p < 0.66, k = building ? p / 0.66 : 1;
        const bar = Math.floor(beat / 8) % 4;
        if (beat % 8 === 0) pad(o, t, (building ? build : resolve)[bar].map(midi), 4.4, building ? 0.035 + 0.025 * k : 0.06, building ? 500 + 1200 * k : 1400);
        if (building && (beat % 2 === 0 || Math.random() < k * 0.8)) pluck(o, t, midi(beat % 4 === 0 ? 48 : 43), 0.04 + 0.04 * k, 0.25, 700 + 900 * k, 'square', 0.15);
        if (building && k > 0.3 && beat % 4 === 0) thump(o, t, 55, 0.08 + 0.1 * k);
        if (!building && beat % 4 === 0) bell(o, t, midi(pick([72, 76, 79, 84])), 0.05, 3.5);
        if (!building && beat % 8 === 0) thump(o, t, 49, 0.06, 1.2);
      },
    };
  }

  play(level: number) {
    this.start = this.ctx.currentTime;
    this.nextTime = this.ctx.currentTime + 0.1;
    this.gain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.gain.gain.setTargetAtTime(level, this.ctx.currentTime, 0.7); // ~2 s crossfade in
    const tick = () => {
      try {
        while (this.nextTime < this.ctx.currentTime + LOOKAHEAD) {
          this.gen.next(this.nextTime, this.beat, this.nextTime - this.start);
          this.nextTime += this.gen.step;
          this.beat++;
        }
      } catch { /* never let audio errors escape the timer */ }
    };
    tick();
    this.timer = setInterval(tick, TICK_MS);
  }

  /** Fade out (~2 s), then stop and disconnect everything. */
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    const t = this.ctx.currentTime;
    try {
      this.gain.gain.cancelScheduledValues(t);
      this.gain.gain.setValueAtTime(this.gain.gain.value, t);
      this.gain.gain.setTargetAtTime(0.0001, t, 0.6);
      this.wetGain.gain.setTargetAtTime(0.0001, t, 0.6);
    } catch { /* ignore */ }
    const nodes = this.persistent;
    this.persistent = [];
    setTimeout(() => {
      for (const n of nodes) { try { n.stop(); n.disconnect(); } catch { /* already stopped */ } }
      try { this.gain.disconnect(); this.wetGain.disconnect(); } catch { /* ignore */ }
    }, 3200);
  }
}
