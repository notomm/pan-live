// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// Musical time on the audio clock. Ticks come from the audio thread, so they keep coming when Pan is minimised.
if (typeof registerProcessor === 'function') registerProcessor('pan-live-clock', class extends AudioWorkletProcessor {
  constructor() { super(); this.n = 0; this.on = true; this.port.onmessage = () => { this.on = false; }; }
  process() { if (++this.n % 8 === 0) this.port.postMessage(currentTime); return this.on; }      // about every 23 ms
});

class Clock {
  constructor(sr) { this.sr = sr; this.marks = []; this.running = false; }
  /** The audio engine applies speed changes at the start of a 128-sample block, so tempo changes are placed exactly there. */
  block(t) { return Math.ceil(t * this.sr / 128 - 1e-6) * 128 / this.sr; }
  start(at, bpm) { this.marks = [{ at, beat: 0, bpm }]; this.running = true; }
  stop() { this.running = false; this.marks = []; }
  mark(t) { let m = this.marks[0]; for (const x of this.marks) if (x.at <= t) m = x; return m; }
  beatAt(t) { const m = this.mark(t); return m.beat + (t - m.at) * m.bpm / 60; }
  timeAt(beat) { let m = this.marks[0]; for (const x of this.marks) if (x.beat <= beat) m = x; return m.at + (beat - m.beat) * 60 / m.bpm; }
  setBpm(bpm, t) { const at = this.block(t), beat = this.beatAt(at); this.marks = this.marks.filter(m => m.at < at); this.marks.push({ at, beat, bpm }); if (this.marks.length > 8) this.marks.shift(); return at; }
  /** The next multiple of `quant` beats that is not before time t (0 = right away). */
  next(quant, t) { const b = Math.max(0, this.beatAt(t)); return quant ? Math.ceil(b / quant - 1e-6) * quant : b; }
}
async function startTicks(ctx, url, fn) {
  try { await ctx.audioWorklet.addModule(url); const n = new AudioWorkletNode(ctx, 'pan-live-clock', { numberOfInputs: 0 }); n.port.onmessage = fn; n.connect(ctx.destination); return 'audio'; }
  catch (e) { console.warn('pan-live: using a page timer', e); setInterval(fn, 25); return 'page'; }
}
