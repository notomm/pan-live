// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// A second mixer made of Pan's own channel strips and effects. It is separate from the project's Mixer and plays into the same output.
const DECKS = ['deck0', 'deck1'], EXTRA = [...DECKS, 'djfx', 'pads'], plain = (id) => ({ id, type: 'audio', vol: 0, pan: 0, fx: [], sends: [], clips: [] });
class Graph {
  constructor(ctx, out) {
    this.ctx = ctx; this.g = null; this.key = ''; this.ins = new Map(); this.end = out; this.mode = '';
    this.main = ctx.createGain(); this.cue = ctx.createGain(); this.clip = ctx.createAnalyser(); this.clip.fftSize = 1024; this.main.connect(this.clip); this.route('off');
  }
  static mix(s) { return { bpm: 120, tracks: [...s.channels, ...EXTRA.map(plain)], buses: [], master: s.master }; }
  /** Sounds play into a point that never changes, so adding a channel does not cut the others. */
  input(id) { let n = this.ins.get(id); if (!n) { n = this.ctx.createGain(); this.ins.set(id, n); const s = this.g?.tracks.get(id); if (s) n.connect(s.input); } return n; }
  sync(s, force = false) {
    const mx = Graph.mix(s), key = M.engine.graphKey(mx);
    if (this.g && key === this.key && !force) M.engine.applyMix(this.ctx, this.g, mx);
    else {
      const old = this.g; this.g = M.engine.buildGraph(this.ctx, mx, this.main, M.shared.RES); this.key = key;
      for (const [id, n] of this.ins) { n.disconnect(); const st = this.g.tracks.get(id); if (st) n.connect(st.input); else this.ins.delete(id); }
      if (old) for (const st of [old.master, ...old.tracks.values()]) { try { st.fader.disconnect(); } catch { } try { st.chain.dispose(); } catch { } }
    }
    // Solo is for the Live channels: it must not silence the decks and the pads
    for (const id of EXTRA) this.g.tracks.get(id)?.fader.gain.setTargetAtTime(1, this.ctx.currentTime, 0.001);
  }
  level(id) { const st = id ? this.g?.tracks.get(id) : this.g?.master; return st ? M.shared.engine.level(st) : 0; }
  /** Where the headphone cue goes: 'off', 'split' (left ear = cue, right = master, for a splitter cable) or 'four' (outputs 3 and 4 of the interface). */
  route(mode) {
    if (mode === this.mode) return; const c = this.ctx, d = c.destination; this.mode = mode; for (const n of [this.main, this.cue]) n.disconnect(); this.main.connect(this.clip); this.merge?.disconnect();
    if (mode === 'split') { const m = this.merge = c.createChannelMerger(2), mono = (n, i) => { const g = c.createGain(); g.channelCount = 1; g.channelCountMode = 'explicit'; n.connect(g).connect(m, 0, i); }; mono(this.cue, 0); mono(this.main, 1); m.connect(this.end); return; }
    this.main.connect(this.end); if (mode !== 'four' || d.maxChannelCount < 4) return;
    d.channelCount = 4; const m = this.merge = c.createChannelMerger(4), s = c.createChannelSplitter(2), g = c.createGain(); g.channelCount = 2; g.channelCountMode = 'explicit'; this.cue.connect(g).connect(s); s.connect(m, 0, 2); s.connect(m, 1, 3); m.connect(d);
  }
}
