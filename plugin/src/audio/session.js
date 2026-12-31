// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// Starts and stops clips in time. Everything waits in beats and is handed to the audio engine just before it is due, so tempo changes still move it.
const AHEAD = 0.12, FADE = 0.006;
class Session {
  constructor(ctx, graph) { this.ctx = ctx; this.graph = graph; this.clock = new Clock(ctx.sampleRate); this.on = new Map(); this.queue = new Map(); this.scene = null; this.coming = null; this.halt = null; this.song = null; this.onchange = () => { }; this.locked = () => false; }
  get running() { return this.clock.running; }
  get bpm() { return this.clock.marks.at(-1)?.bpm; }
  start(song) { if (this.running) return; if (M.shared.engine.playing) M.shared.engine.stop(); this.song = song.id; this.clock.start(this.clock.block(this.ctx.currentTime + 0.06), song.bpm); this.onchange(); }
  stop() { if (!this.running) return; const t = this.ctx.currentTime; for (const v of this.on.values()) this.end(v, t); this.on.clear(); this.queue.clear(); this.scene = this.coming = this.halt = null; this.clock.stop(); this.onchange(); }
  soon(set) { return this.clock.next(set.quant, this.ctx.currentTime + 0.02); }
  /** One clip. scene = null stops the channel. */
  launch(ch, scene, set) {
    if (scene && !set.clips[keyOf(ch, scene)]) return; if (!this.running) { if (!scene) return; this.start(songWith(set, scene)); }
    this.queue.set(ch, { scene, beat: this.soon(set) }); this.halt = null; this.tick(set); this.onchange();
  }
  /** A whole scene: its clips start together, and channels without a clip in it stop. */
  launchScene(id, set, beat = null) {
    const song = songWith(set, id); if (!song) return; if (!this.running) this.start(song); beat ??= this.soon(set);
    for (const c of set.channels) { if (set.clips[keyOf(c.id, id)]) this.queue.set(c.id, { scene: id, beat }); else if (this.on.has(c.id) || this.queue.has(c.id)) this.queue.set(c.id, { scene: null, beat }); }
    this.coming = { id, song: song.id, beat }; this.halt = null; this.tick(set); this.onchange();
  }
  stopClips(set, beat = null) { if (!this.running) return; this.halt = beat ?? this.soon(set); this.coming = null; for (const id of this.on.keys()) this.queue.set(id, { scene: null, beat: this.halt }); for (const [id, q] of this.queue) if (q.scene) this.queue.delete(id); this.tick(set); this.onchange(); }
  /** Everything that is sounding goes down to silence, then stops. */
  fade(sec) {
    if (!this.running) return; const t = this.ctx.currentTime; this.queue.clear(); this.coming = null; if (this.scene) this.scene.leaves = Infinity;
    for (const v of this.on.values()) if (!v.fading) { v.fading = t + sec; const g = v.g.gain, now = g.value; g.cancelScheduledValues(t); g.setValueAtTime(now, t); for (let k = 1; k <= 16; k++) g.linearRampToValueAtTime(now * Math.cos(k / 16 * Math.PI / 2) ** 2, t + sec * k / 16); try { v.src.stop(t + sec + 0.01); } catch { } }
    this.fadeEnd = t + sec; if (!this.on.size) this.stop(); this.onchange();
  }
  setBpm(bpm, t = this.ctx.currentTime + 0.01) { if (!this.running) return; const at = this.clock.setBpm(bpm, t); for (const v of this.on.values()) v.src.playbackRate.setValueAtTime(bpm / v.clip.bpm, Math.max(at, v.at)); }
  /** The beat where a scene moves on by itself, or never. */
  leaving(set, sc, beat) {
    if (!sc?.after) return Infinity; if (sc.after !== 'end') return beat + sc.after * set.sig;
    const len = set.channels.map(c => set.clips[keyOf(c.id, sc.id)]?.beats || 0); return Math.max(...len, 0) ? beat + Math.max(...len) : Infinity;
  }
  /** What follows a scene: the next one, the next song's first, or null at the end of the set. */
  static after(set, id) { const g = songWith(set, id), i = g?.scenes.findIndex(x => x.id === id) ?? -1; const full = (x) => x && set.channels.some(c => set.clips[keyOf(c.id, x.id)]); for (const x of g?.scenes.slice(i + 1) || []) if (full(x)) return x.id; for (const n of set.songs.slice(set.songs.indexOf(g) + 1)) { const x = n.scenes.find(full); if (x) return x.id; } return null; }
  tick(set) {
    if (!this.running) return; const now = this.ctx.currentTime, C = this.clock; let ch = false;
    if (this.scene && !this.coming && this.halt === null && C.timeAt(this.scene.leaves) < now + 0.3) {
      const sc = songWith(set, this.scene.id)?.scenes.find(x => x.id === this.scene.id), to = sc?.to === 'stop' ? null : Session.after(set, this.scene.id), b = this.scene.leaves; this.scene.leaves = Infinity;
      if (to) return this.launchScene(to, set, b); return this.stopClips(set, b);
    }
    for (const [id, q] of this.queue) {
      const t = Math.max(now, C.timeAt(q.beat)); if (t > now + AHEAD) continue;
      const old = this.on.get(id); if (old) { this.end(old, t); this.on.delete(id); } this.queue.delete(id); ch = true;
      const clip = q.scene && set.clips[keyOf(id, q.scene)]; if (clip) { const v = this.begin(id, q.scene, clip, t, q.beat); if (v) this.on.set(id, v); }
    }
    if (this.coming && C.timeAt(this.coming.beat) <= now + AHEAD) {
      const { id, beat, song } = this.coming, g = songOf(set, song); this.coming = null; ch = true; this.scene = { id, beat, leaves: this.leaving(set, g.scenes.find(x => x.id === id), beat) };
      if (song !== this.song) { this.song = song; if (g.bpm !== this.bpm) this.setBpm(g.bpm, Math.max(now, C.timeAt(beat))); }
    }
    for (const [id, v] of this.on) if (v.fading ? now > v.fading : !v.clip.loop && C.beatAt(now) > v.beat + v.clip.beats) { try { v.src.stop(now); } catch { } this.on.delete(id); ch = true; }
    if (this.fadeEnd && now > this.fadeEnd) { this.fadeEnd = 0; if (!this.on.size && !this.queue.size) return this.stop(); }
    if (this.halt !== null && now > C.timeAt(this.halt) + 0.05) return this.stop();
    if (ch) this.onchange();
  }
  begin(id, scene, clip, t, beat) {
    const a = M.proj.assetOf(clip.asset); if (!a?.buffer) return null; const g = this.ctx.createGain(), rate = this.clock.mark(t).bpm / clip.bpm, end = Math.min(a.buffer.duration, clip.beats * 60 / clip.bpm); let src;
    if (this.locked(clip)) { src = new LockedClip(this.ctx, clip.asset, a.buffer.sampleRate, rate, clip.loop ? end : 0); for (const m of this.clock.marks) if (m.at > t) src.playbackRate.setValueAtTime(m.bpm / clip.bpm, m.at); }
    else { src = this.ctx.createBufferSource(); src.buffer = a.buffer; src.playbackRate.value = rate; if (clip.loop) { src.loop = true; src.loopStart = 0; src.loopEnd = end; } }
    g.gain.value = M.engine.dbg(clip.gain || 0);
    src.connect(g).connect(this.graph.input(id)); src.start(t); return { src, g, clip: { ...clip }, scene, at: t, beat };
  }
  end(v, t) { const g = v.g.gain; if (v.fading) { try { v.src.stop(t + FADE); } catch { } return; } const a = Math.max(this.ctx.currentTime, t - FADE), b = Math.max(t, a + 0.004); g.setValueAtTime(g.value, a); g.linearRampToValueAtTime(0, b); try { v.src.stop(b); } catch { } }      // silent by t, or a loop would let its next first hit through
  /** 0..1 through the clip that is playing on a channel. */
  progress(id) { const v = this.on.get(id); if (!v || !this.running) return 0; const b = this.clock.beatAt(this.ctx.currentTime) - v.beat; return b < 0 ? 0 : (b % v.clip.beats) / v.clip.beats; }
  /** After an undo or an edit: stop what no longer exists. */
  reconcile(set) {
    const gone = (id, sc) => !set.channels.some(c => c.id === id) || !set.clips[keyOf(id, sc)];
    for (const [id, v] of this.on) if (gone(id, v.scene) || set.clips[keyOf(id, v.scene)].asset !== v.clip.asset) { this.end(v, this.ctx.currentTime); this.on.delete(id); }
    for (const [id, q] of this.queue) if (q.scene ? gone(id, q.scene) : !this.on.has(id)) this.queue.delete(id);
    if (this.coming && !songWith(set, this.coming.id)) this.coming = null;
    if (this.scene) { const g = songWith(set, this.scene.id), sc = g?.scenes.find(x => x.id === this.scene.id); if (!sc) this.scene = null; else { const l = this.leaving(set, sc, this.scene.beat), n = this.clock.beatAt(this.ctx.currentTime), bar = set.sig * (typeof sc.after === 'number' ? sc.after : 1) || set.sig; this.scene.leaves = l >= n + 0.5 || l === Infinity ? l : this.scene.beat + Math.ceil((n - this.scene.beat) / bar) * bar; } }
  }
}
