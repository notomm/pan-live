// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// The two decks: transport, cues, loops, sync, and each deck's channel (gain, kill EQ, filter, fader, crossfader, echo and reverb).
/** Three bands that can be cut completely and add up to the untouched sound when they are level (Linkwitz-Riley crossovers). */
function isolator(ctx) {
  const inp = ctx.createGain(), out = ctx.createGain(), bq = (type, f, q) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; }, BW = -3.0103, two = (type, f, from) => { const a = bq(type, f, BW), b = bq(type, f, BW); from.connect(a).connect(b); return b; };
  const lows = two('lowpass', 250, inp), rest = two('highpass', 250, inp), fix = bq('allpass', 2500, Math.SQRT1_2), g = {}; for (const k of ['low', 'mid', 'hi']) { g[k] = ctx.createGain(); g[k].connect(out); }
  lows.connect(fix).connect(g.low); two('lowpass', 2500, rest).connect(g.mid); two('highpass', 2500, rest).connect(g.hi); return { inp, out, g };
}
const knobGain = (v) => v <= -0.99 ? 0 : v < 0 ? Math.pow(10, v * 26 / 20) : Math.pow(10, v * 6 / 20);      // -1 = kill, 0 = untouched, +1 = +6 dB, like a club mixer
const xfade = (x, cut) => cut ? [Math.min(1, (1 - x) / 0.06), Math.min(1, (1 + x) / 0.06)] : [Math.cos(Math.max(0, x) * Math.PI / 2), Math.cos(Math.max(0, -x) * Math.PI / 2)];

class Deck {
  constructor(D, i) {
    const c = D.ctx; this.D = D; this.i = i; this.st = { t: 0, pos: 0, v: 0, play: false }; this.track = null; this.loop = null; this.cuing = false; this.touch = 0; this.off = 0; this.listen = false;
    this.node = new AudioWorkletNode(c, 'pan-live-deck', { numberOfInputs: 0, outputChannelCount: [2] }); this.node.port.onmessage = ({ data }) => { const was = this.st.play; this.st = data; if (was !== data.play) D.onchange(); };
    this.trim = c.createGain(); this.iso = isolator(c); this.lp = c.createBiquadFilter(); this.hp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.hp.type = 'highpass'; this.lp.frequency.value = 20000; this.hp.frequency.value = 10; this.pfl = c.createGain(); this.pfl.gain.value = 0; this.vu = c.createAnalyser(); this.vu.fftSize = 1024;
    this.fader = c.createGain(); this.xf = c.createGain(); this.echo = c.createGain(); this.reverb = c.createGain(); this.echo.gain.value = this.reverb.gain.value = 0;
    this.node.connect(this.trim).connect(this.iso.inp); this.iso.out.connect(this.lp).connect(this.hp); this.hp.connect(this.vu); this.hp.connect(this.pfl).connect(D.graph.cue); this.hp.connect(this.fader).connect(this.xf).connect(D.graph.input(DECKS[i])); this.xf.connect(this.echo).connect(D.echoIn); this.xf.connect(this.reverb).connect(D.reverbIn);
  }
  get set() { return this.D.set().dj.decks[this.i]; }
  get playing() { return this.st.play; }
  send(m) { this.node.port.postMessage(m); }
  /** Where the needle is now, in samples of the song. */
  pos(t = this.D.ctx.currentTime) { return this.st.pos + (t - this.st.t) * this.st.v * this.D.ctx.sampleRate; }
  get sec() { return this.pos() / this.sr; }
  get ratio() { return 1 + this.set.pitch / 100; }
  get bpm() { return this.track ? this.track.bpm * this.ratio : 0; }
  beat(sec = this.sec) { return (sec - this.track.offset) * this.track.bpm / 60; }
  secAt(beat) { return this.track.offset + beat * 60 / this.track.bpm; }
  async load(track) {
    const b = track && M.proj.assetOf(track.asset)?.buffer; if (!b) return false; if (this.playing) this.send({ play: false }); const job = this.job = {}; if (!await this.D.store.load(track.asset) || this.job !== job) return false;
    this.track = track; this.sr = b.sampleRate; this.len = b.duration; this.loop = null; this.off = 0; this.st = { ...this.st, pos: (track.cue || 0) * this.sr, v: 0, play: false }; this.send({ load: track.asset, pos: (track.cue || 0) * this.sr, rate: this.ratio, key: this.set.key !== false }); this.D.onchange(); return true;
  }
  empty() { this.job = null; if (this.track) { this.send({ play: false }); this.track = null; this.loop = null; } }
  play(on = !this.playing) { if (!this.track) return; this.cuing = false; if (on) { M.shared.engine.playing && M.shared.engine.stop(); if (this.sec >= this.len - 0.05) this.seek(0); } this.send({ play: on }); this.st = { ...this.st, play: on }; if (on) { this.off = 0; if (this.set.sync) this.D.align(this, true); } else this.D.settled(); this.D.onchange(); }
  seek(sec) { this.off = 0; const pos = Math.max(0, Math.min(this.len, sec)) * this.sr; this.send({ seek: pos }); this.st = { ...this.st, pos, t: this.D.ctx.currentTime }; if (this.loop && (sec < this.loop[0] || sec >= this.loop[1])) this.setLoop(null); }
  /** Jump without losing the beat: land at the same place inside the beat. */
  hop(sec) { if (this.playing && this.D.set().dj.quant) { const b = this.beat(), f = b - Math.round(b); sec = this.secAt(this.beat(sec) + f); } this.seek(sec); }
  near(sec = this.sec) { return this.D.set().dj.quant ? Math.max(0, this.secAt(Math.round(this.beat(sec)))) : sec; }
  /** CUE as on club players: while playing it goes back and stops; stopped at the cue it plays while held; stopped elsewhere it sets the cue there. */
  cueDown() { if (!this.track) return; const cue = this.track.cue || 0; if (this.playing) { this.send({ play: false }); this.st = { ...this.st, play: false, v: 0 }; this.seek(cue); this.D.settled(); this.D.onchange(); } else if (Math.abs(this.sec - cue) < 0.02) { this.send({ seek: cue * this.sr, play: true }); this.cuing = true; } else { const p = this.near(); this.D.note((s) => { trackOf(s, this.track.id).cue = p; }); this.seek(p); } }
  cueUp() { if (!this.cuing) return; this.cuing = false; this.send({ play: false }); this.st = { ...this.st, play: false, v: 0 }; this.seek(this.track.cue || 0); this.D.onchange(); }
  hot(n, clear = false) {
    if (!this.track) return; const at = this.track.hot?.[n]; if (clear) return at == null || this.D.note((s) => { trackOf(s, this.track.id).hot[n] = null; });
    if (at == null) { const p = this.near(); return this.D.note((s) => { const h = trackOf(s, this.track.id).hot ||= []; while (h.length < 8) h.push(null); h[n] = p; }); }
    this.hop(at); if (!this.playing) this.play(true);
  }
  setLoop(q) { this.loop = q; this.send({ loop: q && q.map(x => x * this.sr) }); this.D.onchange(); }
  loopBeats(n) { if (!this.track) return; if (this.loop && Math.abs(this.loopLen - n) < 0.01) return this.setLoop(null); const a = this.loop ? this.loop[0] : this.D.set().dj.quant ? this.secAt(Math.floor(this.beat() + 0.1)) : this.sec, b = a + n * 60 / this.track.bpm; if (this.sec >= b) this.hop(a + (this.sec - a) % (b - a)); this.setLoop([a, b]); }
  get loopLen() { return this.loop ? (this.loop[1] - this.loop[0]) * this.track.bpm / 60 : 0; }
  loopScale(k) { const n = this.loopLen * k; if (this.loop && n >= 1 / 32 && n <= 64) this.loopBeats(n); }
  jump(beats) { if (this.track) this.seek(this.sec + beats * 60 / this.track.bpm); }
  setPitch(p) { if (this.track) this.send({ rate: 1 + p / 100, key: this.set.key !== false }); }
  // the jog wheel: the top holds and moves the record, the rim pushes it a little
  hold(on) { if (this.track) { this.send({ hold: on }); this.touch = on ? Infinity : performance.now(); } }
  move(sec) { if (this.track) this.send({ move: sec * this.sr }); }
  nudge(v) { if (!this.track) return; if (!this.playing) return this.seek(this.sec + v * 0.05); this.send({ bend: Math.max(-0.3, Math.min(0.3, v)) }); this.touch = performance.now(); this.pushed = true; }
  level() { const a = this.buf ||= new Float32Array(1024); this.vu.getFloatTimeDomainData(a); let p = 0; for (const v of a) p = Math.max(p, Math.abs(v)); return p; }
}

class Decks {
  constructor(ctx, graph, set, store) {
    this.ctx = ctx; this.store = store; this.graph = graph; this.set = set; this.onchange = () => { }; this.note = () => { }; this.settled = () => { }; this.other = null;
    const fx = graph.input('djfx'), d = ctx.createDelay(2), fb = ctx.createGain(), tone = ctx.createBiquadFilter(), conv = ctx.createConvolver(), n = Math.round(ctx.sampleRate * 2.4), ir = ctx.createBuffer(2, n, ctx.sampleRate);
    this.echoIn = d; this.delay = d; fb.gain.value = 0.55; tone.type = 'bandpass'; tone.frequency.value = 1400; tone.Q.value = 0.4; d.connect(tone).connect(fb).connect(d); tone.connect(fx);
    for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { const e = Math.pow(1 - i / n, 3); y += (Math.random() * 2 - 1 - y) * (0.15 + 0.6 * e); x[i] = y * e; } } conv.buffer = ir; this.reverbIn = conv; conv.connect(fx);
    this.d = [new Deck(this, 0), new Deck(this, 1)];
  }
  /** Mixer values from the set to the sound. */
  apply() {
    const s = this.set().dj, t = this.ctx.currentTime, to = (p, v) => p.setTargetAtTime(v, t, 0.008), X = xfade(s.xf, s.cut);
    this.d.forEach((d, i) => {
      const q = s.decks[i], f = q.filter; to(d.trim.gain, Math.pow(10, q.trim / 20)); for (const k of ['low', 'mid', 'hi']) to(d.iso.g[k].gain, knobGain(q[k])); to(d.fader.gain, q.vol * q.vol); to(d.xf.gain, X[i]); to(d.echo.gain, q.echo); to(d.reverb.gain, q.reverb); to(d.pfl.gain, d.listen ? 1 : 0);
      to(d.lp.frequency, f < -0.02 ? 20000 * Math.pow(0.004, -f) : 20000); to(d.hp.frequency, f > 0.02 ? 20 * Math.pow(400, f) : 10); to(d.lp.Q, f < -0.02 ? 4 : -3); to(d.hp.Q, f > 0.02 ? 4 : -3); d.setPitch(q.pitch);
    });
    const lead = this.d.find(d => d.playing) || this.d[0]; if (lead.track) to(this.delay.delayTime, Math.min(1.9, 45 / lead.bpm));      // a dotted eighth, in time
  }
  /** Follow the project: load what each deck should hold, drop what was removed. */
  async follow() { const s = this.set().dj; await Promise.all(this.d.map(async (d, i) => { const id = s.decks[i].track, tr = s.crate.find(x => x.id === id) || null; if (!tr) d.empty(); else if (d.track?.id !== id) await d.load(tr); else d.track = tr; })); this.apply(); }
  /** What a deck follows: the other deck if it plays, or the Live clock. Returns { bpm, beat } or null. */
  leader(d) { const o = this.d[1 - d.i]; if (o.playing && o.track) return { bpm: o.bpm, beat: o.beat(), deck: o }; const c = this.other?.(); return c || null; }
  match(d, L) { const all = [1, 2, 0.5].map(k => (L.bpm * k / d.track.bpm - 1) * 100).sort((a, b) => Math.abs(a) - Math.abs(b)); return Math.abs(all[0]) <= 50 ? all[0] : null; }
  /** Put the beats of a deck on the leader's beats. */
  align(d, now = false) {
    const L = this.leader(d); if (!L || !d.track) return; const p = this.match(d, L); if (p === null) return; if (Math.abs(p - d.set.pitch) > 1e-6) { this.note((s) => { s.dj.decks[d.i].pitch = p; }, true); d.setPitch(p); }
    if (!d.playing) return; const t = this.ctx.currentTime, k = d.bpm / L.bpm, lb = L.deck ? L.deck.beat(L.deck.pos(t) / L.deck.sr) : L.beat, u = Math.max(1, Math.round(k)), want = lb * k, have = d.beat(d.pos(t) / d.sr); let e = (want - have) % u; if (e > u / 2) e -= u; if (e < -u / 2) e += u; if (k < 0.75) { e = (want - have) % 0.5; if (e > 0.25) e -= 0.5; if (e < -0.25) e += 0.5; }
    if (d.pushed) { d.pushed = false; d.off = e; return; } e -= d.off; if (now || Math.abs(e) * 60 / d.bpm > 0.002) d.send({ seek: d.pos(t) + e * 60 / d.track.bpm * d.sr, at: t });
  }
  tick() { const now = performance.now(); for (const d of this.d) { const o = this.d[1 - d.i]; if (d.set?.sync && d.playing && !d.st.held && now - d.touch > 350 && now - o.touch > 350 && !(o.set.sync && o.playing && d.i === 0) && now - (d.last || 0) > 120) { d.last = now; this.align(d); } } }
}
