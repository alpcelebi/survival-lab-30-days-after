# Audio Report — SURVIVAL LAB: 30 DAYS AFTER

All sound is **synthesised at runtime with the Web Audio API** (`src/services/audio/`). There are no audio files, no samples
and no network requests. **Licence:** original work for this project.

Files: `types.ts` (contract, unchanged), `audio.ts` (engine: buses, ambience, SFX, lifecycle), `music.ts` (generative
themes and scheduler), `synth.ts` (voices: bell, pad, pluck, thump, glide, noise burst; noise and reverb impulse generators).

## Signal graph

```
themes ─► theme fader ─► musicBus ─┐
theme reverb send ─► convolver ─► musicBus
ambience layers ─► ambBus ─────────┼─► master ─► compressor (-16 dB, 3:1) ─► destination
sfx voices (+ short reverb) ─► sfxBus ┘
```

- **Volumes:** `setVolumes` ramps with `setTargetAtTime` (no clicks). master = `master`; musicBus = `music` (0 if `musicOn` is
  false); ambBus = `music × 0.5` (ambience follows the music switch); sfxBus = `sfx` (0 if `sfxOn` is false).
- **Reverb:** procedural impulse responses (decaying stereo noise). 3.2 s for music, 1.6 s for SFX.

## Music themes (generative, never the same twice)

A look-ahead scheduler (`setInterval` every 200 ms, schedules 0.8 s ahead on the audio clock) asks the theme's generator for
notes on each step. `Math.random` varies note choice and density inside fixed scales and progressions.

| Theme | Key / material | Texture |
|---|---|---|
| `menu` | A natural minor, i–VI–III–VII (Am–F–C–G) | Slow 8 s pad chords, a low A/E saw drone with a slowly moving filter, sparse felt-piano/bell notes (about 30% of steps), and now and then a falling two-note sigh. |
| `explore` | D dorian | A soft muted-pluck pulse (~83 bpm, sometimes skips a beat), a low D/A drone, an occasional pad, and 4-note motifs that wander the scale now and then. |
| `finale` | C minor → C major, 96 s cycle | For about 63 s it builds: pads open the filter, the pulse grows denser, low drum thumps join after ~30%. Then it resolves: F–G–C–C(add8) major pads, bells and slow thumps. Then the cycle repeats. |

- **Crossfade:** `playMusic(theme)` fades the old theme out (time constant 0.6 s, about 2 s) and the new one in (0.7 s).
  `playMusic(null)` fades out.
- **No leaks:** `Theme.stop()` clears its interval, fades the dry and reverb faders, then after 3.2 s stops and disconnects
  every drone oscillator and LFO. Every scheduled note has its own `stop()` time. Measured in Chromium: master output is
  exactly 0 three seconds after `playMusic(null)`.

## Ambience — `setAmbience({ weather, night })`

Layers are filtered noise loops (white or brown noise buffers, generated once) and low oscillators. Each layer is created the
first time it is needed and is crossfaded with `setTargetAtTime` (time constant 0.7 s, about 2 s).

| Layer | Synthesis | Levels |
|---|---|---|
| Wind | brown noise → bandpass 420 Hz, with LFOs on frequency (0.07 Hz) and amplitude (0.11 Hz) | storm 0.55 · cold 0.45 · heavyRain 0.3 · default 0.18 · fog 0.12 |
| Rain | white noise → highpass 900 Hz → lowpass 7 kHz, plus a low brown-noise "patter" bed | rain 0.22 · heavyRain 0.42 · storm 0.5 |
| Distant thunder | storm only, every 10–26 s: a long low-passed brown-noise swell plus a 32 Hz drop | one-shot |
| Abandoned city | 50/100/151 Hz hum plus low-passed brown-noise air; a quiet metallic clank every 18–45 s at a random stereo position | day 0.4 · night 0.25 |
| Radio static | band-passed white noise with a wandering centre frequency | quiet interference in storms (0.025); full bursts via `sfx('radio')` |
| Night | 68 Hz low tone, plus cricket-like triple clicks (4.3–4.6 kHz) every 0.6–2.2 s on calm nights (clear, cloudy, fog) | night 0.5 |

`setAmbience({ weather: null })` fades every layer out and cancels all one-shot timers. One-shots fire only while the
context is running.

## Sound effects — `sfx(name)`

Short, soft, rounded envelopes. Peak levels are kept below about 0.13 at default volume. The same effect is ignored if
triggered again within 45 ms.

| Name | Sound |
|---|---|
| click | 50 ms soft sine tick, 1.4 kHz |
| select | rising triangle blip 660→990 Hz |
| pickup | quick 3-note arpeggio C5–E5–G5 |
| gain | two bell tones (a major third) |
| loss | gentle falling glide 392→220 Hz |
| warning | two muffled low pulses, 233 Hz, low-passed square (critical health; not harsh) |
| achievement | rising bell arpeggio C–E–G–C with reverb |
| dayTransition | short A-minor pad swell plus a high bell |
| endingGood | warm C-major pad with three bells |
| gameOver | dark A-minor pad, slow falling glide, low thump |
| radio | band-passed static burst plus a tuning whistle |

## Autoplay, visibility and safety

- **Autoplay:** the `AudioContext` is created only inside `unlock()`, which the UI calls from a click or key press. Calls made
  earlier (`playMusic`, `setAmbience`, `setVolumes`) are remembered and applied on unlock. `unlock()` is safe to call
  repeatedly and resumes a suspended context.
- **Visibility:** `suspend()` / `resume()` call `ctx.suspend()` / `ctx.resume()`. A manual `suspend()` is respected: the engine
  will not resume on its own. As a safety net, the engine also listens to `visibilitychange` after unlock, suspends when the
  tab is hidden and resumes when it is visible again (unless suspended manually).
- **SSR/tests:** if `window` or `AudioContext` is missing, every method is a no-op. All Web Audio calls are wrapped in
  `try/catch`, so the engine never throws into the UI.
- **CPU:** at most one theme runs at a time (two for ~3 s during a crossfade), there are 4–6 looping noise sources, and the
  timers fire every 200 ms. Silent layers are never created.

## Measured levels (Chromium headless, default volumes 0.8/0.6/0.8)

| Source | Peak | RMS |
|---|---|---|
| music menu / explore / finale | 0.114 / 0.075 / 0.071 | 0.031 / 0.022 / 0.020 |
| ambience rain / storm / cold | 0.055 / 0.113 / 0.052 | 0.015 / 0.028 / 0.014 |
| sfx click / achievement / gameOver | ≤ 0.13 | — |

## Verification

- `npx tsc -b`: no errors. In Node (no `window`) every method was called without throwing.
- In headless Chromium the engine was bundled with esbuild and tested: `unlock` from a click; all three themes; all 7 weathers
  day/night; all 11 SFX; `suspend` (state `suspended`); `resume` (state `running`). No console errors. Output levels were
  measured with an AnalyserNode on the master bus.
