// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// The live set, stored in the project as plain data: project().plugins['pan-live'].
// { v, sig, quant (beats), lock (keep the pitch when the tempo changes), cur: song id, channels: [Pan tracks], master, clips: {'<channel>:<scene>': clip}, songs, dj, smp: { cur, kits (see audio/sampler.js) }, assets: [ids] }
// clip:  { asset, name, beats, bpm, loop, gain }
// song:  { id, name, bpm, scenes: [{ id, name, after, to }] }     after: 0 = stay, 'end' = when its clips end, n = bars.  to: 'next' | 'stop'
// dj:    { crate: [{ id, asset, name, bpm, offset, dur, cue, hot: [seconds | null] }], decks: [{ track, pitch, range, trim, hi, mid, low, filter, vol, echo, reverb, sync, key }], xf, cut, quant }
const ID = 'pan-live';
let M = null, T = (k) => k;      // Pan's own modules and the words, filled in by activate()

const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const newScene = (name) => ({ id: uid('s'), name: String(name), after: 0, to: 'next' });
const newSong = (name, bpm = 120, n = 4) => ({ id: uid('g'), name: String(name), bpm, scenes: Array.from({ length: n }, (_, i) => newScene(i + 1)) });
const newDeck = () => ({ track: null, pitch: 0, range: 8, trim: 0, hi: 0, mid: 0, low: 0, filter: 0, vol: 1, echo: 0, reverb: 0, sync: false, key: true });
const newDj = () => ({ crate: [], decks: [newDeck(), newDeck()], xf: 0, cut: false, quant: true });
const newSmp = () => ({ cur: null, kits: [] });
const blankSet = () => { const g = newSong(T('song', { n: 1 })); return { v: 2, sig: 4, quant: 4, lock: true, cur: g.id, channels: [], master: { vol: 0, pan: 0, fx: [] }, clips: {}, songs: [g], dj: newDj(), smp: newSmp(), assets: [] }; };
/** Sets saved by 0.1 had one row of clips and one tempo. */
function upgrade(s) { s.smp ||= newSmp(); if (s.v >= 2) return s; const g = newSong(T('song', { n: 1 }), s.bpm, 3); g.scenes.unshift(...s.scenes.map(x => ({ after: 0, to: 'next', ...x }))); Object.assign(s, { v: 2, songs: [g], cur: g.id, dj: newDj() }); delete s.scenes; delete s.bpm; delete s.buses; return s; }

let blank = null, blankFor = null;
/** The open project's set. An untouched project gets an empty one that is not stored, so opening the tab changes nothing. */
function getSet() {
  const d = M.proj.P.doc, s = d?.plugins?.[ID]; if (s) return upgrade(s);
  if (blankFor !== d) { blankFor = d; blank = blankSet(); } return blank;
}
function store() { const d = M.proj.P.doc; if (!d.plugins?.[ID]) { (d.plugins ||= {})[ID] = JSON.parse(JSON.stringify(getSet())); } return getSet(); }
const keyOf = (ch, sc) => ch + ':' + sc;
const songOf = (s, id = s.cur) => s.songs.find(g => g.id === id) || s.songs[0];
const songWith = (s, scene) => s.songs.find(g => g.scenes.some(x => x.id === scene));
const kitOf = (s, id = s.smp.cur) => s.smp.kits.find(k => k.id === id) || s.smp.kits.at(-1);
const trackOf = (s, id) => s.dj.crate.find(x => x.id === id);
const listAssets = (s) => { s.assets = [...new Set([...Object.values(s.clips), ...s.dj.crate, ...s.smp.kits].map(c => c.asset))]; };
/** An edit, with undo. */
function edit(fn) { M.proj.checkpoint(); const d = M.proj.P.doc; if (!d.plugins?.[ID]) (d.plugins ||= {})[ID] = JSON.parse(JSON.stringify(getSet())); const s = getSet(); fn(s); listAssets(s); }
/** A performance move (faders, mute, tempo, cues while playing): no undo step and no autosave, which would repack the whole project mid-song. */
let owed = false;
function perform(fn) { const s = store(); fn(s); listAssets(s); M.proj.P.dirty = true; M.proj.updateTitle(); owed = true; }
const settle = () => { if (owed) { owed = false; M.proj.markDirty(); } };
/** How the user likes the page: kept with Pan's settings, not in the project. */
const LOOK = { view: 'live', grid: 'logic', fade: 4, cue: 'off' };
const loadLook = () => Object.assign(LOOK, M.ui.SET.pan_live || {});
const setLook = (k, v) => { LOOK[k] = v; M.ui.setSetting('pan_live', { ...LOOK }); };
