/**
 * Procedural Web Audio building blocks (no audio files). Every voice schedules its own stop time,
 * so nodes are released by the browser once they finish.
 */

export const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

/** Ramp an AudioParam smoothly from its current value (no clicks). */
export function ramp(p: AudioParam, v: number, ctx: BaseAudioContext, tc = 0.25) {
  const t = ctx.currentTime;
  p.cancelScheduledValues(t);
  p.setValueAtTime(p.value, t);
  p.setTargetAtTime(v, t, tc);
}

/** Looping noise buffer: 'white' or 'brown' (integrated, low-heavy). */
export function noiseBuffer(ctx: BaseAudioContext, kind: 'white' | 'brown' | 'pink', seconds = 4) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0, b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (kind === 'white') d[i] = w * 0.5;
    else if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
    else { b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.12; }
  }
  // crossfade loop seam
  const fade = Math.min(2048, len >> 4);
  for (let i = 0; i < fade; i++) { const k = i / fade; d[i] = d[i] * k + d[len - fade + i] * (1 - k); }
  return buf;
}

/** Small procedural room/hall impulse response for a ConvolverNode. */
export function impulse(ctx: BaseAudioContext, seconds = 2.8, decay = 2.6) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

export interface Out { ctx: AudioContext; dest: AudioNode; wet?: AudioNode }

function env(g: GainNode, t: number, a: number, peak: number, hold: number, rel: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.setValueAtTime(peak, t + a + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
}
function send(o: Out, node: AudioNode, wetAmt: number) {
  node.connect(o.dest);
  if (o.wet && wetAmt > 0) {
    const s = o.ctx.createGain(); s.gain.value = wetAmt;
    node.connect(s); s.connect(o.wet);
  }
}

/** Bell / felt-piano like tone: sine fundamental + inharmonic partial, exponential decay. */
export function bell(o: Out, t: number, freq: number, vol = 0.12, decay = 3, wet = 0.5) {
  const { ctx } = o;
  const g = ctx.createGain();
  env(g, t, 0.006, vol, 0, decay);
  [[1, 1], [2.76, 0.28], [5.4, 0.08], [2, 0.18]].forEach(([m, a]) => {
    const os = ctx.createOscillator(); os.type = 'sine'; os.frequency.value = freq * m;
    const pg = ctx.createGain(); pg.gain.value = a;
    os.connect(pg); pg.connect(g); os.start(t); os.stop(t + decay + 0.1);
  });
  send(o, g, wet);
}

/** Warm pad chord: detuned triangle/saw pairs through a lowpass, slow attack/release. */
export function pad(o: Out, t: number, freqs: number[], dur: number, vol = 0.06, cutoff = 900, wet = 0.6) {
  const { ctx } = o;
  const g = ctx.createGain();
  const att = Math.min(2.5, dur * 0.4);
  env(g, t, att, vol, Math.max(0, dur - att), 2.5);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff; lp.Q.value = 0.4;
  lp.connect(g);
  for (const f of freqs) for (const det of [-6, 6]) {
    const os = ctx.createOscillator(); os.type = det < 0 ? 'triangle' : 'sawtooth'; os.frequency.value = f; os.detune.value = det;
    const pg = ctx.createGain(); pg.gain.value = det < 0 ? 0.7 : 0.18;
    os.connect(pg); pg.connect(lp); os.start(t); os.stop(t + dur + 2.7);
  }
  send(o, g, wet);
}

/** Short soft pluck (muted string / pulse). */
export function pluck(o: Out, t: number, freq: number, vol = 0.08, decay = 0.35, cutoff = 1200, type: OscillatorType = 'triangle', wet = 0.25) {
  const { ctx } = o;
  const os = ctx.createOscillator(); os.type = type; os.frequency.value = freq;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(cutoff, t); lp.frequency.exponentialRampToValueAtTime(Math.max(80, cutoff * 0.25), t + decay);
  const g = ctx.createGain(); env(g, t, 0.004, vol, 0, decay);
  os.connect(lp); lp.connect(g); os.start(t); os.stop(t + decay + 0.05);
  send(o, g, wet);
}

/** Low drum thump: pitch-dropping sine. */
export function thump(o: Out, t: number, freq = 70, vol = 0.18, decay = 0.6) {
  const { ctx } = o;
  const os = ctx.createOscillator(); os.type = 'sine';
  os.frequency.setValueAtTime(freq * 2, t); os.frequency.exponentialRampToValueAtTime(freq, t + 0.08);
  const g = ctx.createGain(); env(g, t, 0.003, vol, 0, decay);
  os.connect(g); os.start(t); os.stop(t + decay + 0.05);
  send(o, g, 0.15);
}

/** Pitch glide (for soft SFX). */
export function glide(o: Out, t: number, f0: number, f1: number, dur: number, vol = 0.08, type: OscillatorType = 'sine', wet = 0.2) {
  const { ctx } = o;
  const os = ctx.createOscillator(); os.type = type;
  os.frequency.setValueAtTime(f0, t); os.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
  const g = ctx.createGain(); env(g, t, 0.01, vol, dur * 0.4, dur * 0.6 + 0.05);
  os.connect(lp); lp.connect(g); os.start(t); os.stop(t + dur + 0.15);
  send(o, g, wet);
}

/** Filtered noise burst. */
export function burst(o: Out, buf: AudioBuffer, t: number, dur: number, vol: number, type: BiquadFilterType, freq: number, q = 0.8, attack = 0.005, wet = 0.2) {
  const { ctx } = o;
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain(); env(g, t, attack, vol, 0, dur);
  src.connect(f); f.connect(g);
  src.start(t, Math.random() * (buf.duration - 0.5)); src.stop(t + attack + dur + 0.05);
  send(o, g, wet);
}
