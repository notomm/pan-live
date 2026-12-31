// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// MIDI controllers. Learn mode: click a control, then move something on the controller. The links are kept with Pan's settings, so they work in every project.
// A control has a name made of its place: 'go', 'scene.2', 'clip.0.1' (track, scene), 'chan.0.vol', 'deck.1.hot.3', 'deck.0.k.hi', 'xf', 'pad.4'…
function controlOf(el) {
  const at = (k) => el.closest(`[data-${k}]`)?.dataset[k], a = el.closest('button[data-a], input[data-a]')?.dataset.a, s = getSet(), i = +at('deck');
  if (el.closest('.lv-bar')) return { play: 'play', fade: 'fade', tap: 'tap', mvol: 'master' }[a] || null;
  if (LOOK.view === 'live') { const S = songOf(s).scenes, sc = (id) => S.findIndex(x => x.id === id), ch = (id) => s.channels.findIndex(x => x.id === id); if (a === 'go') return 'go'; if (at('cell')) { const [c, x] = at('cell').split(':'); return `clip.${ch(c)}.${sc(x)}`; } if (at('ch') && ['vol', 'mute', 'solo', 'stop'].includes(a)) return `chan.${ch(at('ch'))}.${a}`; if (at('scene') && a === 'scene') return `scene.${sc(at('scene'))}`; if (at('song')) return `song.${s.songs.findIndex(g => g.id === at('song'))}`; return null; }
  if (LOOK.view === 'smp') { const p = at('pad'), k = at('knob'); return p !== undefined ? `pad.${p}` : k ? `smp.${k}` : null; }
  if (a === 'xf') return 'xf'; if (!Number.isInteger(i)) return null; const kill = el.closest('[data-kill]')?.dataset.kill, knob = at('knob'); if (kill) return `deck.${i}.kill.${kill}`; if (knob) return `deck.${i}.k.${knob}`; if (at('hot')) return `deck.${i}.hot.${at('hot')}`; if (at('loop')) return `deck.${i}.loop.${at('loop')}`; if (el.closest('.dj-jog')) return `deck.${i}.jog`;
  return ['play', 'cue', 'sync', 'lock', 'pitch', 'vol', 'back', 'ahead', 'halve', 'twice', 'listen'].includes(a) ? `deck.${i}.${a}` : null;
}
const MAPPABLE = 'button, input[type=range], .lv-k, .dj-jog, .lv-pad, .lv-song';

class Midi {
  constructor(live) { this.L = live; this.names = []; this.learning = false; this.picked = null; this.near = new Map(); this.last = {}; this.map = { ...(M.ui.SET.pan_live_midi || {}) }; }
  async open() {
    if (this.acc || !navigator.requestMIDIAccess) return; this.acc = true; try { this.acc = await navigator.requestMIDIAccess(); } catch { this.acc = null; return; }
    const hook = () => { this.names = []; for (const i of this.acc.inputs.values()) { this.names.push(i.name); if (!i.panLive) { i.panLive = true; i.addEventListener('midimessage', (e) => this.message(e.data)); } } if (this.L.shown) this.L.view.drawBar(); }; hook(); this.acc.addEventListener('statechange', hook);
  }
  keyOf(id) { return Object.keys(this.map).find(k => this.map[k] === id); }
  text(k) { const m = /^([cnp])(\d+)\.(\d+)$/.exec(k || ''); return m ? T({ c: 'mCC', n: 'mNote', p: 'mBend' }[m[1]], { n: m[3], ch: +m[2] + 1 }) : ''; }
  save() { M.ui.setSetting('pan_live_midi', { ...this.map }); this.near.clear(); }
  learn(on = !this.learning) { this.learning = on; this.picked = null; if (on) this.open(); this.L.view.render(); }
  pick(el) { const id = controlOf(el); if (!id) return; const n = el.closest(MAPPABLE); this.picked = { id, name: (n?.getAttribute('aria-label') || n?.title || n?.textContent || id).split(/[.:(]/)[0].trim().slice(0, 60) }; this.L.view.marks(); }
  forget(el) { const id = controlOf(el); for (const k of Object.keys(this.map)) if (this.map[k] === id) delete this.map[k]; this.save(); this.L.view.marks(); }
  clear() { this.map = {}; this.save(); this.L.view.marks(); }
  async message([st, a, b]) {
    const L = this.L, type = st & 0xf0, ch = st & 15; if (!L.shown && !L.playing) return; let k, v, on;
    if (type === 0xb0) { k = `c${ch}.${a}`; v = b / 127; on = b >= 64; } else if (type === 0x90 || type === 0x80) { k = `n${ch}.${a}`; on = type === 0x90 && b > 0; v = on ? b / 127 : 0; } else if (type === 0xe0) { k = `p${ch}.0`; v = ((b << 7) | a) / 16383; on = v > 0.5; } else return;
    if (this.learning) { if (!this.picked || (type === 0x90 && !on) || type === 0x80) return; this.map[k] = this.picked.id; this.save(); return L.view.marks(); }
    const id = this.map[k]; await L.audio(); if (id) return this.act(id, v, on, k, b, type);
    if (type === 0xb0 || type === 0xe0 || !L.shown) return; const kit = kitOf(getSet()), i = a - ROOT; if (on) { L.pads.hit(kit, i, v); if (LOOK.view === 'smp') L.view.pages.smp.pick(i, false); } else L.pads.up(kit, i);
  }
  /** Knobs and faders wait until the hand reaches the value on screen, so nothing jumps. */
  catch(id, now, v) { const n = this.near.get(id); this.near.set(id, { v, t: performance.now(), held: n?.held || false }); const e = this.near.get(id), jump = Math.abs(now - v); if (e.held && jump < 0.25) return true; e.held = jump < 0.04 || (!!n && (n.v - now) * (v - now) <= 0); return e.held; }
  slide(id, lo, hi, get, put, v, bend = 0) {
    const now = (get() - lo) / (hi - lo); if (!this.catch(id, now, v)) return; let x = lo + v * (hi - lo); if (bend && Math.abs(v - 0.5) < 0.006) x = 0; const t = performance.now(); if (this.last.id !== id || t - this.last.t > 1500) this.L.grab(); this.last = { id, t }; this.L.move((s) => put(s, x), false); this.L.view.reflect(id, x);
  }
  /** v: 0..1. on: pressed. Buttons act when pressed; CUE and the pads also listen to the release. */
  act(id, v, on, key, raw, type) {
    const L = this.L, s = getSet(), p = id.split('.'), was = this.last[key]; this.last[key] = on; const down = on && (type === 0x90 || !was), up = !on && (type !== 0xb0 || was), live = L.view.pages.live;
    if (id === 'xf') return this.slide(id, -1, 1, () => s.dj.xf, (q, x) => { q.dj.xf = x; }, v, 1); if (id === 'master') return this.slide(id, -60, 6, () => s.master.vol, (q, x) => { q.master.vol = x; }, v);
    if (p[0] === 'chan' && p[2] === 'vol') { const c = s.channels[p[1]]; return c && this.slide(id, -60, 6, () => c.vol, (q, x) => { q.channels[p[1]].vol = x; }, v); }
    if (p[0] === 'deck' && L.decks) {
      const i = +p[1], d = L.decks.d[i], q = s.dj.decks[i], put = (k) => (z, x) => { z.dj.decks[i][k] = x; };
      if (p[2] === 'k') { const lo = { trim: -12, echo: 0, reverb: 0 }[p[3]] ?? -1; return this.slide(id, lo, p[3] === 'trim' ? 12 : 1, () => q[p[3]], put(p[3]), v, lo < 0); } if (p[2] === 'vol') return this.slide(id, 0, 1, () => q.vol, put('vol'), v);
      if (p[2] === 'pitch') return this.slide(id, -q.range, q.range, () => q.pitch, (z, x) => { z.dj.decks[i].pitch = x; z.dj.decks[i].sync = false; }, v, 1);
      if (p[2] === 'jog') { const n = raw > 32 && raw < 96 ? raw - 64 : raw >= 96 ? raw - 128 : raw; return d.nudge(n * 0.02); }      // turning knobs send either 1 / 127 or 65 / 63
      if (p[2] === 'cue') { if (down) d.cueDown(); else if (up) d.cueUp(); return; } if (!down) return; if (p[2] === 'hot') return d.hot(+p[3]); if (p[2] === 'loop') return d.loopBeats(+id.split('loop.')[1]); if (p[2] === 'kill') return L.quiet((z) => { const e = z.dj.decks[i]; e[p[3]] = e[p[3]] <= -0.99 ? 0 : -1; }); return L.view.pages.dj.act(i, p[2]);
    }
    if (p[0] === 'smp') { const n = L.view.page.querySelector(`[data-knob="${p[1]}"]`); if (n) { const lo = +n.dataset.lo, x = lo + v * (n.dataset.hi - lo); if (this.catch(id, (n._v - lo) / (n.dataset.hi - lo), v)) { paintKnob(n, x); const t = performance.now(), whole = this.last.id !== id || t - this.last.t > 1500; this.last = { id, t }; L.view.pages.smp.knob(p[1], Math.abs(x) < 0.02 && lo < 0 ? 0 : x, n, whole); } } return; }
    if (p[0] === 'pad') { const k = kitOf(s); return down ? L.pads.hit(k, +p[1], type === 0x90 ? v : 0.9) : up && L.pads.up(k, +p[1]); }
    if (!down) return; const S = songOf(s).scenes; if (id === 'go') return L.go(); if (id === 'play') return L.toggle(); if (id === 'fade') return L.session.fade(LOOK.fade); if (id === 'tap') return L.view.tap(); if (p[0] === 'scene' && S[p[1]]) { live.sel = S[p[1]].id; return L.launchScene(S[p[1]].id); } if (p[0] === 'song' && s.songs[p[1]]) return live.choose(s.songs[p[1]].id);
    if (p[0] === 'clip' && s.channels[p[1]] && S[p[2]]) return L.launch(s.channels[p[1]].id, S[p[2]].id); if (p[0] === 'chan' && s.channels[p[1]]) { const c = s.channels[p[1]].id; if (p[2] === 'stop') return L.launch(c, null); L.move((z) => { const e = z.channels[p[1]]; e[p[2]] = !e[p[2]]; }); }
  }
}
