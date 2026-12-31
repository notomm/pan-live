// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// Registers the tab and connects the set, the sound and the views. Pan has no workspace API, so the tab is a Mixer workspace with our page over it:
// a project saved here opens in the Mixer when the plug-in is missing.
class Live {
  constructor(url) { this.url = url; this.session = null; this.graph = null; this.decks = null; this.pads = null; this.store = null; this.midi = new Midi(this); this.seen = null; this.doc = null; this.canSave = M.proj.usedAssets({ mixer: { tracks: [] }, plugins: { x: { assets: ['a'] } } }).has('a'); this.view = new View(this); }
  get shown() { return document.body.classList.contains('live-tab'); }
  get playing() { return !!this.session?.running || !!this.decks?.d.some(d => d.playing); }
  /** Audio starts when it is first needed, not when Pan opens. */
  audio() { return this.ready ||= this.begin().catch((e) => { this.ready = null; throw e; }); }
  async begin() {
    const E = M.shared.engine; await E.init(); this.graph = new Graph(E.ctx, E.out); this.graph.sync(getSet()); this.graph.route(LOOK.cue);
    this.ticks = await startTicks(E.ctx, this.url, () => { this.follow(); this.session?.tick(getSet()); this.decks?.tick(); });
    this.pads = new Pads(E.ctx, this.graph); this.store = new Store(E.ctx); const ss = this.session = new Session(E.ctx, this.graph), dk = this.decks = new Decks(E.ctx, this.graph, getSet, this.store); ss.locked = (c) => getSet().lock !== false && this.store.ready(c.asset);
    ss.onchange = () => { const r = ss.running; if (r && ss.song && ss.song !== this.song) { this.song = ss.song; const s = getSet(); if (s.cur !== ss.song) { s.cur = ss.song; this.view.pages.live.sel = null; this.view.render(); } this.stock(); } if (r !== this.ran) { this.ran = r; if (!r) { this.song = null; this.settled(); } this.view.drawBar(); } this.dot(); this.view.lights(); };
    // Pan autosaves 45 s after the last edit and repacks every song, which freezes the page for a moment. Each new "edit" starts that wait again, so doing it while music plays keeps the autosave for afterwards.
    setInterval(() => { if (this.playing && M.proj.P.dirty) M.proj.markDirty(); }, 15000);
    dk.onchange = () => this.dot(); dk.settled = () => this.settled(); dk.note = (f, quiet) => { if (this.playing || quiet) perform(f); else edit(f); this.seen = getSet(); dk.follow(); }; dk.other = () => ss.running ? { bpm: ss.bpm, beat: ss.clock.beatAt(E.ctx.currentTime) } : null; await dk.follow(); this.stock();
  }
  settled() { if (!this.playing) settle(); }
  dot() { document.body.classList.toggle('live-on', this.playing); }
  /** Undo, redo and opening a project replace the set behind our back. */
  follow() {
    const s = getSet(), d = M.proj.P.doc; if (s === this.seen && d === this.doc) return; const other = d !== this.doc; this.seen = s; this.doc = d;
    if (this.session) { if (other) { owed = false; this.session.stop(); for (const x of this.decks.d) x.empty(); this.pads.off(); } else this.retune(s); this.graph.sync(s, other); this.decks.follow(); this.stock(); } this.view.render();
  }
  retune(s) { const ss = this.session; ss.reconcile(s); const g = songOf(s, ss.song); if (ss.running && g.id === ss.song && ss.bpm !== g.bpm) ss.setBpm(g.bpm); }
  changed(redraw = true) { const s = this.seen = getSet(); this.doc = M.proj.P.doc; if (this.session) { this.graph.sync(s); if (redraw) this.retune(s); this.decks.apply(); if (redraw) this.stock(); } if (redraw) this.view.render(); }
  /** The start of a drag on a fader or a knob: one undo step for the whole drag. */
  grab() { if (!this.playing) M.proj.checkpoint(); return true; }
  /** Mixer moves: undoable while everything is stopped, light while something plays. */
  move(fn, whole = true) { if (this.playing) perform(fn); else { if (whole) M.proj.checkpoint(); fn(store()); M.proj.markDirty(); } this.changed(whole); }
  quiet(fn) { if (this.playing) perform(fn); else edit(fn); this.changed(); this.decks?.follow(); }
  async show(v) { setLook('view', v); this.view.render(); this.status(); if (v === 'dj' && getSet().dj.decks.some(d => d.track)) await this.audio(); }
  status() { document.querySelector('#status').textContent = T(LOOK.view + 'Status'); }
  async toggle() { await this.audio(); if (this.session.running) this.session.stop(); else this.session.start(songOf(getSet())); }
  /** From silence there is time to finish getting the songs ready; while playing, a clip that is not ready starts without key lock rather than late. */
  async readied() { await this.audio(); if (!this.session.running) await Promise.race([this.stock(), new Promise(r => setTimeout(r, 2500))]); }
  async launch(ch, scene) { await this.readied(); this.session.launch(ch, scene, getSet()); }
  async launchScene(id) { await this.readied(); this.session.launchScene(id, getSet()); }
  async go() { await this.readied(); const p = this.view.pages.live, id = p.next(getSet()); if (id) { p.sel = id; this.session.launchScene(id, getSet()); } }
  setBpm(v) { if (!(v >= 30 && v <= 300)) return this.view.drawBar(); this.move((s) => { songOf(s).bpm = v; }); }
  async pick() { const f = await M.media.pickFiles(true); return f?.length ? M.media.importFiles(f, { noPrompt: true }) : []; }
  async resolve(dt) { return dt.files?.length && !dt.types.includes('application/x-pan-asset') ? M.media.importFiles([...dt.files], { noPrompt: true }) : M.media.resolveDrop(dt); }
  async renderForTest(asset, s) { const r = renderSlice(asset, s); return r.buffer || r.wait; }
  async phonesMenu(e) {
    await this.audio(); const n = this.graph.ctx.destination.maxChannelCount, set = (v) => { setLook('cue', v); this.graph.route(v); this.view.drawBar(); };
    M.ui.menu(e, [[T('cueOff'), () => set('off'), '', false, LOOK.cue === 'off'], [T('cueSplit'), () => { set('split'); M.ui.toast(T('splitNote')); }, '', false, LOOK.cue === 'split'], [T(n >= 4 ? 'cueFour' : 'cueFourNo', { n }), () => set('four'), '', n < 4, LOOK.cue === 'four']]);
  }
  /** The songs the audio thread needs now: what the decks hold and, with key lock, the clips of the song on screen, the one playing and the next. One at a time, so nothing stutters. */
  stock() {
    if (!this.store) return Promise.resolve(); const s = getSet(), ids = new Set(), ss = this.session, songs = new Set([s.cur, ss?.song]); const k = s.songs.findIndex(g => g.id === (ss?.song || s.cur)); songs.add(s.songs[k + 1]?.id); for (const d of s.dj.decks) { const t = trackOf(s, d.track); if (t) ids.add(t.asset); }
    if (s.lock !== false) for (const g of s.songs) if (songs.has(g.id)) for (const x of g.scenes) for (const c of s.channels) { const q = s.clips[keyOf(c.id, x.id)]; if (q) ids.add(q.asset); } const key = [...ids].join(); if (key === this.stocked) return this.stocking; this.stocked = key; this.store.keep(ids); return this.stocking = (async () => { for (const id of ids) { await this.store.load(id); if (this.stocked !== key) return; } })();
  }
  /** The Mixer is still the active editor underneath: keep its shortcuts away from the project's tracks. */
  key(e) {
    if (!this.shown || document.querySelector('.modal.open') || e.target.matches?.('input:not([type=range]):not([type=checkbox]), textarea, select')) return; const k = e.key.toLowerCase(), ctrl = e.ctrlKey || e.metaKey;
    if (/^f\d+$/.test(k) || (k === 'escape' && !this.midi.learning && !this.view.help) || (ctrl && (/^[1-9,sozyek]$/.test(k) || (k === 'n' && !e.shiftKey)))) return;
    if (k === 'escape') { e.stopImmediatePropagation(); if (this.view.help) return this.view.closeHelp(); return this.midi.learn(false); }
    if (k === 'tab' && !ctrl && !e.shiftKey && !e.altKey && !e.target.closest?.('#liveWS')) { e.preventDefault(); e.stopImmediatePropagation(); const V = ['live', 'dj', 'smp']; return this.show(V[(V.indexOf(LOOK.view) + 1) % 3]); }
    if (/^arrow/.test(k) && e.target.closest?.('.lv-k')) return; e.stopImmediatePropagation(); if (ctrl && k === 'i') { e.preventDefault(); return this.pick().then(ids => this.view.at.drop(ids, { dj: 'crate', smp: 'kit' }[LOOK.view] || 'new')); }
    if (ctrl || e.altKey) return; if (e.code === 'Space') { e.preventDefault(); if (e.repeat) return; if (LOOK.view === 'smp') return this.view.pages.smp.space(); return LOOK.view === 'dj' ? this.view.pages.dj.act(this.decks?.d[1].playing && !this.decks.d[0].playing ? 1 : 0, 'play') : this.toggle(); }
    if (k === 'enter' && e.target.matches?.('button')) return; if (this.view.at.key(e, k)) e.preventDefault();
  }
}

/** This file is also loaded on the audio thread, which never calls activate(). */
export async function activate(pan) {
  T = window.kitchenI18n?.strings ? window.kitchenI18n.strings(WORDS) : (k, v = {}) => (WORDS.en[k] || k).replace(/\{(\w+)\}/g, (m, n) => v[n] ?? m);
  const J = '/static/js/', [proj, layout, ui, icons, media, shared, engine] = await Promise.all(['project', 'layout', 'ui', 'icons', 'media', 'audio/shared', 'audio/engine'].map(f => import(`${J}${f}.js`)));
  if (![proj.checkpoint, proj.usedAssets, proj.newTrack, layout.renderTabs, layout.currentWs, media.resolveDrop, engine.buildGraph, engine.applyMix, engine.graphKey].every(f => typeof f === 'function') || !Array.isArray(layout.BUILTIN)) throw new Error(T('changed'));
  M = { proj, layout, ui, icons, media, shared, engine }; loadLook();
  pan.addInstrument({ id: 'slices', name: T('slicesInst'), icon: 'audio-waveform', color: proj.COLORS[3], create: slicePlayer });
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  layout.BUILTIN.push({ id: 'live', name: T('tab'), editor: 'mix', desc: T('tabDesc') });
  // sounds on the left, the Mixer's inspector out of the way (only in memory: Pan stores it if the user moves a panel)
  (ui.SET.layouts ||= {}).live ||= { L: { w: 230, groups: [{ tabs: ['files', 'kits', 'library'], act: 'files', size: 1 }] }, R: { w: 340, groups: [] }, B: { h: 190, groups: [] }, C: { groups: [] }, F: [], hide: {} };
  const L = new Live(import.meta.url), nav = document.querySelector('#wsTabs');
  const place = () => { const on = layout.currentWs() === 'live'; if (on !== L.shown) document.body.classList.toggle('live-tab', on); if (on) { L.status(); L.midi.open(); L.follow(); L.view.render(); } };
  new MutationObserver(place).observe(nav, { childList: true }); addEventListener('keydown', (e) => L.key(e), true); addEventListener('keyup', (e) => { L.view.at.keyup?.(e.key.toLowerCase(), e); }, true); addEventListener('pan-ll', () => L.graph?.sync(getSet(), true));
  const loop = () => { if (L.shown) { L.follow(); L.view.frame(); } requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  if (layout.currentWs()) layout.renderTabs(layout.currentWs(), false);
  window.panLive = L;      // for tests
}
