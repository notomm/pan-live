// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// A player on the audio thread, used by the decks and by key-locked Live clips. It reads a song at any speed and in any direction, so scratching,
// nudging, loops and jumps are exact. With key lock it keeps the pitch: short overlapping pieces are read at normal speed, each one placed where it
// continues the last one best (WSOLA), so there is no delay and the beat stays where it was.
if (typeof registerProcessor === 'function') {
  const HOP = 1024, REACH = 512, STEP = 4, TPL = 224, RISE = new Float32Array(HOP), SONGS = new Map(); for (let i = 0; i < HOP; i++) RISE[i] = 0.5 - 0.5 * Math.cos(Math.PI * (i + 0.5) / HOP);
  const tpl = new Float32Array(TPL), reg = new Float32Array(TPL + 2 * REACH / STEP + 1), FINE = 384, tpl1 = new Float32Array(FINE), reg1 = new Float32Array(FINE + 2 * STEP + 2), sco = new Float64Array(2 * STEP + 3);
  registerProcessor('pan-live-store', class extends AudioWorkletProcessor {
    constructor() { super(); this.port.onmessage = ({ data: d }) => { if (d.put) { const ch = d.ch.map(b => new Int16Array(b)); SONGS.set(d.put, { ch, len: ch[0].length, k: d.sr / sampleRate }); this.port.postMessage(d.put); } if (d.drop) SONGS.delete(d.drop); }; }
    process() { return true; }
  });
  registerProcessor('pan-live-deck', class extends AudioWorkletProcessor {
    constructor() {
      super(); this.s = null; this.pos = 0; this.rate = 1; this.v = 0; this.play = false; this.env = 0; this.loop = null; this.around = false; this.held = false; this.goal = 0; this.bend = 0; this.old = null; this.n = 0; this.live = true; this.key = false; this.g = null; this.plan = []; this.from = null; this.until = Infinity; this.quiet = false; this.wrapping = false;
      this.port.onmessage = ({ data: d }) => this.cmd(d);
    }
    cmd(d) {
      if (d.load !== undefined) { this.s = SONGS.get(d.load) || null; this.pos = d.pos || 0; this.play = false; this.env = 0; this.loop = null; this.around = false; this.old = null; this.g = null; this.held = false; this.bend = 0; }
      if (d.rate !== undefined) { if (d.when === undefined) this.rate = d.rate; else { this.plan = this.plan.filter(p => p[0] < d.when); this.plan.push([d.when, d.rate]); } }
      if (d.key !== undefined) this.key = d.key;
      if (d.loop !== undefined) { this.loop = d.loop; if (!d.loop) this.around = false; }
      if (d.seek !== undefined) this.jump(d.at === undefined || !this.s ? d.seek : d.seek + (currentTime - d.at) * this.rate * this.s.k * sampleRate);      // `at`: be at this point of the song at that moment
      if (d.play !== undefined) this.play = d.play;
      if (d.start !== undefined) { this.quiet = this.wrapping = true; this.from = d.start; }
      if (d.stop !== undefined) this.until = Math.min(this.until, d.stop);
      if (d.hold !== undefined) { this.held = d.hold; this.goal = this.pos; }
      if (d.move) this.goal += d.move;
      if (d.bend !== undefined) this.bend = d.bend;
      if (d.quit) this.live = false;
      this.tell();
    }
    here() { return this.g ? this.g.b + this.g.i * this.s.k : this.pos; }
    jump(p) { if (this.env > 0.01 && this.s) this.old = { pos: this.here(), n: 0 }; this.g = null; this.around = false; this.pos = p; this.goal = p; }      // 5 ms crossfade instead of a click
    tell(t = currentTime) { if (!this.quiet && this.s) this.port.postMessage({ t, pos: this.pos, v: this.held ? this.v : this.play ? this.rate * this.s.k * (1 + this.bend) : 0, play: this.play, held: this.held }); }
    /** In a looped clip, what comes after the end is the beginning. (On a deck the song simply goes on, and the pieces fade into the loop's start.) */
    wrap(p) { const q = this.loop; if (!q || !this.wrapping) return p; const l = q[1] - q[0]; if (p >= q[1]) return q[0] + (p - q[0]) % l; if (p < q[0] && this.around) return p + l; return p; }
    at(c, p) {
      p = this.wrap(p); const i = Math.floor(p), f = p - i, d = this.s.ch[c] || this.s.ch[0]; if (i < -1 || i > this.s.len) return 0; if (f === 0) return (d[i] || 0) / 32768;
      const a = d[i - 1] || 0, b = d[i] || 0; let e = d[i + 1] || 0, g = d[i + 2] || 0; const q = this.loop; if (q && this.wrapping && i + 2 >= q[1]) { const l = q[1] - q[0]; if (i + 1 >= q[1]) e = d[Math.round(i + 1 - l)] || 0; g = d[Math.round(i + 2 - l)] || 0; }
      return (b + 0.5 * f * (e - a + f * (2 * a - 5 * b + 4 * e - g + f * (3 * (b - e) + g - a)))) / 32768;
    }
    /** Both channels added up, `n` samples from p, `step` apart. */
    fill(to, p, n, step) {
      const [a, b] = this.s.ch, len = this.s.len; let i = Math.round(p); if (i >= 0 && i + n * step + 1 < (this.wrapping && this.loop ? this.loop[1] : len)) { if (b) for (let j = 0; j < n; j++, i += step) to[j] = a[i] + a[i + 1] + b[i] + b[i + 1]; else for (let j = 0; j < n; j++, i += step) to[j] = 2 * (a[i] + a[i + 1]); return; }
      for (let j = 0; j < n; j++) { const q = Math.round(this.wrap(p + j * step)); to[j] = q < 0 || q + 1 >= len ? 0 : b ? a[q] + a[q + 1] + b[q] + b[q + 1] : 2 * (a[q] + a[q + 1]); }
    }
    /** Near `want`, the place that sounds most like a continuation of `next`. Close places are preferred, and much more so when a hit is coming, so the beat stays put. */
    place(next, want) {
      const N = reg.length, base = Math.round(want) - REACH, M = N - TPL; this.fill(tpl, next, TPL, STEP); this.fill(reg, base, N, STEP); let et = 1, er = 1, early = 1, late = 1; for (let j = 0; j < TPL; j++) { et += tpl[j] * tpl[j]; er += reg[j] * reg[j]; }
      const mid = REACH / STEP; for (let j = 1; j < TPL; j++) { const d = Math.abs(reg[mid + j] - reg[mid + j - 1]); if (j < TPL / 3) early += d; else late += d; } const pull = late > early * 7 ? 1.6 : 0.3; let best = -9, at = mid;
      for (let o = 0; o < M; o++) { let c = 0; for (let j = 0; j < TPL; j++) c += tpl[j] * reg[o + j]; const d = (o - mid) / mid, sc = c / Math.sqrt(et * er) - pull * d * d; if (sc > best) { best = sc; at = o; } const x = reg[o], y = reg[o + TPL]; er += y * y - x * x; if (er < 1) er = 1; }
      // the same again around that place, sample by sample, then between two samples
      const from = base + at * STEP - STEP - 1; this.fill(tpl1, next, FINE, 1); this.fill(reg1, from, FINE + 2 * STEP + 2, 1); let top = -Infinity, w = STEP + 1; for (let o = 0; o < sco.length; o++) { let c = 0; for (let j = 0; j < FINE; j++) c += tpl1[j] * reg1[o + j]; sco[o] = c; if (c > top) { top = c; w = o; } }
      let fine = 0; if (w > 0 && w < sco.length - 1) { const l = sco[w - 1], r = sco[w + 1], q = l - 2 * top + r; if (q < 0) fine = Math.max(-0.5, Math.min(0.5, 0.5 * (l - r) / q)); } return from + w + fine + (next - Math.round(next));
    }
    process(_, [out]) {
      if (this.s) {
        while (this.plan.length && this.plan[0][0] <= currentTime + 1e-6) this.rate = this.plan.shift()[1];
        const L = out[0], R = out[1], k = this.s.k, base = this.rate * k * (1 + this.bend), up = 1 / (0.004 * sampleRate), len = this.s.len, lock = this.key && !this.held && Math.abs(base / k - 1) > 0.0006 && base > 0.3 * k && base < 3 * k; let i0 = 0;
        if (this.from !== null) { const w = (this.from - currentTime) * sampleRate; if (w >= L.length) return this.until > currentTime; i0 = Math.max(0, Math.ceil(w - 1e-6)); this.pos += Math.max(0, i0 - w) * base; this.from = null; this.play = true; this.env = 1; }
        for (let i = i0; i < L.length; i++) {
          let v = base; if (this.held) { this.v += ((this.goal - this.pos) / (0.012 * sampleRate) - this.v) * 0.02; v = this.v; } else this.v = v;
          const on = this.held ? Math.min(1, Math.abs(v) * 8) : this.play ? 1 : 0; this.env += Math.max(-up, Math.min(up, on - this.env));
          if (this.env > 0) {
            let l, r, g = this.g;
            if (lock) {
              if (!g) { const i = Math.floor(Math.random() * HOP); g = this.g = { a: this.pos - i * k, b: this.pos - i * k, i }; }      // clips that start together look for places at different moments
              if (g.i >= HOP) { const next = g.b + HOP * k; g.b = this.place(next, this.pos + HOP * (v - k)); g.a = next; g.i = 0; }
              const w = RISE[g.i], a = g.a + g.i * k, b = g.b + g.i * k; g.i++; l = this.at(0, a) * (1 - w) + this.at(0, b) * w; r = this.at(1, a) * (1 - w) + this.at(1, b) * w;
            } else { if (g) { this.old = { pos: this.here(), n: 0 }; this.g = null; } l = this.at(0, this.pos); r = this.at(1, this.pos); }
            if (this.old) { const o = this.old, w = o.n / 220; l = l * w + this.at(0, o.pos) * (1 - w); r = r * w + this.at(1, o.pos) * (1 - w); o.pos += lock ? k : v; if (++o.n >= 220) this.old = null; }
            L[i] = l * this.env; R[i] = r * this.env;
          }
          if (this.play || this.held || this.env > 0) { this.pos += v; const q = this.loop; if (q && !this.held && this.pos >= q[1] && this.pos - v < q[1]) { if (!this.g && !this.quiet) this.old = { pos: this.pos, n: 0 }; this.pos = q[0] + (this.pos - q[1]); this.around = true; } }
        }
        if (this.play && !this.held && this.pos >= len && !this.loop) { this.play = false; this.pos = len; }
        this.bend *= 0.985; if (Math.abs(this.bend) < 0.0005) this.bend = 0;
      }
      if (currentTime >= this.until) return false; if (++this.n % 6 === 0) this.tell(currentTime + 128 / sampleRate); return this.live;
    }
  });
}

/** Copies of the songs on the audio thread, as 16-bit samples, shared by the decks and the clips. */
class Store {
  constructor(ctx) { this.node = new AudioWorkletNode(ctx, 'pan-live-store', { numberOfInputs: 0 }); this.node.connect(ctx.destination); this.have = new Set(); this.jobs = new Map(); this.done = new Map(); this.node.port.onmessage = ({ data }) => { this.have.add(data); this.done.get(data)?.(true); this.done.delete(data); }; }
  ready(id) { return this.have.has(id); }
  load(id) {
    if (this.have.has(id)) return Promise.resolve(true); let j = this.jobs.get(id); if (j) return j;
    j = (async () => { const b = M.proj.assetOf(id)?.buffer, ch = []; if (!b) return false; for (let c = 0; c < Math.min(2, b.numberOfChannels); c++) { const s = b.getChannelData(c), d = new Int16Array(s.length); for (let k = 0; k < s.length;) { const e = Math.min(s.length, k + 1e6); for (; k < e; k++) d[k] = Math.max(-32768, Math.min(32767, Math.round(s[k] * 32767))); await new Promise(r => setTimeout(r)); } ch.push(d.buffer); }
      const ok = new Promise(r => this.done.set(id, r)); this.node.port.postMessage({ put: id, ch, sr: b.sampleRate }, ch); return ok; })().finally(() => this.jobs.delete(id)); this.jobs.set(id, j); return j;
  }
  /** Forget the songs nobody needs now. A player that is still using one keeps it until it stops. */
  keep(ids) { for (const id of this.have) if (!ids.has(id)) { this.have.delete(id); this.node.port.postMessage({ drop: id }); } }
}
/** A key-locked clip, with the few parts of an AudioBufferSourceNode that the Session uses. */
class LockedClip {
  constructor(ctx, asset, sr, rate, loopEnd) { this.node = new AudioWorkletNode(ctx, 'pan-live-deck', { numberOfInputs: 0, outputChannelCount: [2] }); this.post({ load: asset }); this.post({ key: true, rate, loop: loopEnd ? [0, loopEnd * sr] : null }); this.playbackRate = { setValueAtTime: (rate, when) => this.post({ rate, when }) }; }
  post(m) { this.node.port.postMessage(m); }
  connect(n) { return this.node.connect(n); }
  start(t) { this.post({ start: t }); }
  stop(t) { this.post({ stop: t }); }
}
