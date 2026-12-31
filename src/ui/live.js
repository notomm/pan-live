// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// Live: the setlist on the left and a grid of clips. Channels are rows, as in Logic's Live Loops, or columns, as in Ableton Live's Session view.
class LivePage {
  constructor(view) { this.view = view; this.sel = null; }
  get L() { return this.view.live; }
  scene(s) { const g = songOf(s); return g.scenes.find(x => x.id === this.sel) || g.scenes[0]; }
  /** What the Next button starts. */
  next(s) { const ss = this.L.session, on = ss?.coming || ss?.scene; return ss?.running && on ? Session.after(s, on.id) : this.scene(s)?.id; }
  followText(x) { return x.after ? T(x.after === 'end' ? 'whenEnds' : x.after === 1 ? 'afterBar' : 'afterBars', { n: x.after }) + ' → ' + T(x.to === 'stop' ? 'toStop' : 'toNext') : ''; }
  render(root) {
    const s = getSet(), g = songOf(s), rows = LOOK.grid === 'logic', C = s.channels, S = g.scenes, area = (ch, sc) => `style="grid-area:${rows ? `${ch}/${sc}` : `${sc}/${ch}`}"`, E = S.length + 2;
    const side = `<aside class="lv-side" aria-label="${esc(T('setlist'))}"><h4>${esc(T('setlist'))}</h4><div class="lv-songs">${s.songs.map((x, i) => `<div class="lv-song ${x === g ? 'on' : ''}" data-song="${x.id}" data-drop="song:${x.id}" draggable="true" tabindex="0" role="button" title="${esc(T('songTip'))}"><em>${i + 1}</em><span data-user>${esc(x.name)}</span><small>${+x.bpm.toFixed(1)}</small></div>`).join('')}</div>
      <button class="icb" data-a="addsong">${icon('plus', 13)}${esc(T('addSong'))}</button><button class="primary lv-go" data-a="go" title="${esc(T('goTip'))}"><small>${esc(T('nextUp'))}</small><b></b></button></aside>`;
    const mix = (c) => `<button data-a="stop"${attr('stopCh')}>${icon('square', 11)}</button><button data-a="mute" class="${c.mute ? 'on' : ''}" title="${esc(T('mute'))}" aria-pressed="${!!c.mute}">M</button><button data-a="solo" class="${c.solo ? 'on' : ''}" title="${esc(T('solo'))}" aria-pressed="${!!c.solo}">S</button>`;
    const fader = (c) => `<input type="range" data-a="vol" min="-60" max="6" step="0.5" value="${c.vol}"${attr('vol')}><div class="lv-m ${rows ? 'h' : ''}"><u></u></div>`;
    const head = (c, i) => rows ? `<div class="lv-chan" data-ch="${c.id}" data-drop="ch:${c.id}" style="grid-area:${i + 2}/1;--c:${esc(c.color)}"><div class="lv-name" data-user title="${esc(c.name)}">${esc(c.name)}</div><div class="lv-row">${mix(c)}</div><div class="lv-mix">${fader(c)}</div></div>`
      : `<div class="lv-chan top" data-ch="${c.id}" data-drop="ch:${c.id}" style="grid-area:1/${i + 1};--c:${esc(c.color)}"><div class="lv-name" data-user title="${esc(c.name)}">${esc(c.name)}</div></div><div class="lv-chan foot" data-ch="${c.id}" style="grid-area:${E + 1}/${i + 1};--c:${esc(c.color)}"><div class="lv-row">${mix(c)}</div><div class="lv-mix">${fader(c)}</div><div class="lv-db">${dB(c.vol)}</div></div>`;
    const cell = (c, i, x, j) => { const k = s.clips[keyOf(c.id, x.id)], a = `data-cell="${c.id}:${x.id}" data-drop="cell:${c.id}:${x.id}"`, st = area(i + (rows ? 2 : 1), j + 2).replace(/"$/, `;--c:${esc(c.color)}"`); return k ? `<button class="lv-pad" ${a} ${st} draggable="true" title="${esc(T('pad', { name: k.name }))}"><canvas width="240" height="64"></canvas><i></i><span data-user>${esc(k.name)}</span><small>${esc(k.loop ? T('beats', { n: k.beats }) : clock(M.proj.assetOf(k.asset)?.duration || 0))}</small></button>` : `<div class="lv-pad none" ${a} ${st} title="${esc(T('emptyCell'))}"></div>`; };
    const sceneHead = (x, j) => `<div class="lv-scene" data-scene="${x.id}" data-drop="scene:${x.id}" ${area(rows ? 1 : C.length + 1, j + 2)}><button data-a="scene" title="${esc(T('sceneTip'))}">${icon('play', 12)}<span data-user>${esc(x.name)}</span></button><button class="ghost" data-a="follow" title="${esc(T('followTip'))}">${x.after ? esc(this.followText(x)) : icon('ellipsis', 13)}</button></div>`;
    const drop = `<div class="lv-empty"><b>${esc(T('emptyTitle'))}</b>${esc(T('empty'))}<br><button class="primary" data-a="add">${esc(T('choose'))}</button></div>`;
    const tracks = rows ? `grid-template-columns:172px repeat(${S.length},minmax(132px,176px)) 34px;grid-template-rows:42px repeat(${C.length},68px) 34px` : `grid-template-columns:repeat(${C.length},minmax(112px,140px)) 132px 34px;grid-template-rows:30px repeat(${S.length},52px) 34px 190px`;
    const add = (a, r, c, tip) => `<button class="lv-add" data-a="${a}" style="grid-area:${r}/${c}"${attr(tip)}>${icon('plus', 14)}</button>`;
    root.innerHTML = side + `<div class="lv-body" data-drop="new">${C.length ? `<div class="lv-grid ${LOOK.grid}" style="${tracks}">${S.map(sceneHead).join('')}${C.map(head).join('')}${C.map((c, i) => S.map((x, j) => cell(c, i, x, j)).join('')).join('')}${rows ? add('addscene', 1, S.length + 2, 'addScene') + add('add', C.length + 2, 1, 'add') : add('addscene', S.length + 2, C.length + 1, 'addScene') + add('add', 1, C.length + 2, 'add')}</div>` : drop}</div>`;
    for (const n of root.querySelectorAll('.lv-pad canvas')) { const [ch, sc] = n.parentElement.dataset.cell.split(':'); miniWave(n, s.clips[keyOf(ch, sc)].asset, C.find(c => c.id === ch).color); }
    if (this.root !== root) { this.root = root; this.wire(root); }
  }
  lights() {
    const ss = this.L.session, s = getSet(), scene = ss?.scene?.id, wait = ss?.coming?.id, sel = this.scene(s)?.id, nx = this.next(s), g = nx && songWith(s, nx), x = g?.scenes.find(q => q.id === nx);
    for (const n of this.view.page.querySelectorAll('.lv-pad[data-cell]')) { const [ch, sc] = n.dataset.cell.split(':'), v = ss?.on.get(ch), q = ss?.queue.get(ch); n.classList.toggle('play', v?.scene === sc); n.classList.toggle('wait', !!q && (q.scene ? q.scene === sc : v?.scene === sc)); }
    for (const n of this.view.page.querySelectorAll('.lv-scene')) { const id = n.dataset.scene; n.classList.toggle('play', id === scene); n.classList.toggle('wait', id === wait); n.classList.toggle('sel', id === sel); }
    for (const n of this.view.page.querySelectorAll('.lv-song')) n.classList.toggle('play', !!ss?.running && n.dataset.song === ss.song);
    const go = this.view.page.querySelector('.lv-go'); if (go) { go.querySelector('b').textContent = x ? (g.id !== s.cur || s.songs.length > 1 ? g.name + ' · ' : '') + x.name : T('setEnd'); go.disabled = !x; }
  }
  frame(s) {
    const { session: ss, graph: g } = this.L; for (const n of this.view.page.querySelectorAll('.lv-chan')) { const u = n.querySelector('.lv-m u'); if (u) setMeter(u, g.level(n.dataset.ch)); }
    for (const n of this.view.page.querySelectorAll('.lv-pad.play i')) n.style.left = ss.progress(n.parentElement.dataset.cell.split(':')[0]) * 100 + '%';
  }
  wire(root) {
    const L = this.L, at = (e, k) => e.target.closest(`[data-${k}]`)?.dataset[k];
    root.addEventListener('click', async (e) => {
      if (LOOK.view !== 'live') return; const a = e.target.closest('button[data-a]')?.dataset.a, ch = at(e, 'ch'), sc = at(e, 'scene'), cell = at(e, 'cell'), song = at(e, 'song');
      if (a === 'go') return L.go(); if (a === 'add') return this.drop(await L.pick(), 'new'); if (a === 'addsong') return this.addSong(); if (a === 'addscene') return this.addScene(); if (a === 'scene') { this.sel = sc; return L.launchScene(sc); } if (a === 'follow') return this.followMenu(e, sc);
      if (a === 'stop') return L.launch(ch, null); if (a === 'mute' || a === 'solo') return L.move((s) => { const c = s.channels.find(x => x.id === ch); c[a] = !c[a]; });
      if (song) return this.choose(song); if (cell) { const [c, x] = cell.split(':'); this.sel = x; if (e.target.closest('.none')) return this.drop(await L.pick(), 'cell:' + cell); L.launch(c, x); }
    });
    root.addEventListener('input', (e) => { if (LOOK.view !== 'live' || e.target.dataset.a !== 'vol') return; const ch = at(e, 'ch'), v = +e.target.value; this.held ||= L.grab(); L.move((s) => { s.channels.find(c => c.id === ch).vol = v; }, false); const d = e.target.closest('.lv-chan').querySelector('.lv-db'); if (d) d.textContent = dB(v); });
    root.addEventListener('change', () => { this.held = false; });
    root.addEventListener('dblclick', (e) => { if (LOOK.view !== 'live') return; const ch = at(e, 'ch'); if (e.target.dataset.a === 'vol') return L.move((s) => { s.channels.find(c => c.id === ch).vol = 0; }); if (e.target.closest('.lv-name') && ch) this.rename('channels', ch); if (at(e, 'song')) this.renameSong(at(e, 'song')); });
    root.addEventListener('dragstart', (e) => { const c = at(e, 'cell') ? 'cell:' + at(e, 'cell') : at(e, 'song') ? 'song:' + at(e, 'song') : ''; if (c) { e.dataTransfer.setData('application/x-live', c); e.dataTransfer.effectAllowed = 'copyMove'; } });
  }
  choose(id) { this.sel = null; const s = getSet(); if (s.cur === id) return; const set = store(); set.cur = id; this.L.changed(); }
  addSong() { edit((s) => { const g = newSong(T('song', { n: s.songs.length + 1 }), songOf(s).bpm); s.songs.push(g); s.cur = g.id; }); this.sel = null; this.L.changed(); }
  addScene() { edit((s) => { const g = songOf(s); g.scenes.push(newScene(g.scenes.length + 1)); }); this.L.changed(); }
  async rename(kind, id) { const x = kind === 'channels' ? getSet().channels.find(c => c.id === id) : songOf(getSet()).scenes.find(c => c.id === id), r = await M.ui.ask(T('rename'), [{ label: T('name'), value: x.name }], T('ok')); if (!r?.[0].trim()) return; edit((s) => { (kind === 'channels' ? s.channels : songOf(s).scenes).find(c => c.id === id).name = r[0].trim().slice(0, 60); }); this.L.changed(); }
  async renameSong(id) { const g = songOf(getSet(), id), r = await M.ui.ask(T('songTitle'), [{ label: T('name'), value: g.name }, { label: T('bpmField'), value: String(+g.bpm.toFixed(2)) }], T('ok')); if (!r) return; const b = parseFloat(r[1].replace(',', '.')); edit((s) => { const x = songOf(s, id); x.name = r[0].trim().slice(0, 60) || x.name; if (b >= 30 && b <= 300) x.bpm = b; }); this.L.changed(); }
  followMenu(e, id) {
    const x = songOf(getSet()).scenes.find(q => q.id === id), put = (v) => { this.L.quiet((s) => { Object.assign(songOf(s).scenes.find(q => q.id === id), v); }); }, own = async () => { const r = await M.ui.ask(T('followTip'), [{ label: T('barsField'), value: String(x.after > 0 ? x.after : 8) }], T('ok')); const n = Math.round(+r?.[0]); if (n > 0 && n <= 999) put({ after: n }); };
    M.ui.menu(e, [[T('stay'), () => put({ after: 0 }), '', false, !x.after], [T('whenEnds'), () => put({ after: 'end' }), '', false, x.after === 'end'], ...[4, 8, 16].map(n => [T('afterBars', { n }), () => put({ after: n }), '', false, x.after === n]), [T('otherBars'), own, '', false, typeof x.after === 'number' && x.after > 0 && ![4, 8, 16].includes(x.after)], null,
      [T('thenNext'), () => put({ to: 'next' }), '', !x.after, x.to !== 'stop'], [T('thenStop'), () => put({ to: 'stop' }), '', !x.after, x.to === 'stop'], null, [T('renameScene'), () => this.rename('scenes', id)],
      [T('dupScene'), () => { edit((s) => { const S = songOf(s).scenes, i = S.findIndex(q => q.id === id), n = { ...S[i], id: uid('s'), name: S[i].name + ' 2' }; S.splice(i + 1, 0, n); for (const c of s.channels) { const k = s.clips[keyOf(c.id, id)]; if (k) s.clips[keyOf(c.id, n.id)] = { ...k }; } }); this.L.changed(); }],
      [T('delScene'), () => { edit((s) => { const g = songOf(s); g.scenes = g.scenes.filter(q => q.id !== id); this.wipe(s, (c, sc) => sc === id); }); this.L.changed(); }, '', songOf(getSet()).scenes.length < 2]]);
  }
  wipe(s, f) { for (const k of Object.keys(s.clips)) { const [c, sc] = k.split(':'); if (f(c, sc)) delete s.clips[k]; } }
  context(e) {
    const q = (k) => e.target.closest(`[data-${k}]`)?.dataset[k], sc = q('scene'), ch = q('ch'), cell = q('cell'), song = q('song'), s = getSet(); if (sc) return this.followMenu(e, sc);
    if (song) { const i = s.songs.findIndex(g => g.id === song), shift = (d) => { edit((x) => { const [g] = x.songs.splice(i, 1); x.songs.splice(i + d, 0, g); }); this.L.changed(); }; return M.ui.menu(e, [[T('songEdit'), () => this.renameSong(song)], [T('up'), () => shift(-1), '', !i], [T('down'), () => shift(1), '', i === s.songs.length - 1], null, [T('delSong'), () => { edit((x) => { const g = songOf(x, song), ids = new Set(g.scenes.map(z => z.id)); x.songs = x.songs.filter(z => z !== g); if (x.cur === song) x.cur = x.songs[0].id; this.wipe(x, (c, z) => ids.has(z)); }); this.L.changed(); }, '', s.songs.length < 2]]); }
    if (ch) return M.ui.menu(e, [[T('rename'), () => this.rename('channels', ch)], [T('remove'), () => { edit((x) => { x.channels = x.channels.filter(c => c.id !== ch); this.wipe(x, (c) => c === ch); }); this.L.changed(); }]]);
    if (cell && s.clips[cell]) this.clipMenu(e, cell);
  }
  clipMenu(e, k) {
    const c = getSet().clips[k], dur = M.proj.assetOf(c.asset)?.duration || 0, [ch, sc] = k.split(':'), again = () => { this.L.changed(); if (this.L.session?.on.get(ch)?.scene === sc) this.L.launch(ch, sc); }, retime = (bpm) => { if (!(bpm >= 20 && bpm <= 400)) return; edit((x) => { const q = x.clips[k]; q.beats = q.loop ? Math.max(1, Math.round(dur * bpm / 60)) : dur * bpm / 60; q.bpm = bpm; }); again(); };
    M.ui.menu(e, [[T('beatsNow', { bpm: +c.bpm.toFixed(2) }), () => { }, '', true], [T('setBpm'), async () => { const r = await M.ui.ask(T('setBpm'), [{ label: T('bpmField'), value: String(+c.bpm.toFixed(2)) }], T('ok')); if (r) retime(parseFloat(r[0].replace(',', '.'))); }], [T('double'), () => retime(c.bpm * 2)], [T('half'), () => retime(c.bpm / 2)], [T('up32'), () => retime(c.bpm * 1.5)], [T('down32'), () => retime(c.bpm * 2 / 3)], [T('songTempo'), () => { edit((s) => { songWith(s, sc).bpm = c.bpm; }); this.L.changed(); }], null,
      [T('loop'), () => { edit((x) => { const q = x.clips[k]; q.loop = !q.loop; q.beats = dur * q.bpm / 60; if (q.loop) q.beats = Math.max(1, Math.round(q.beats)); }); again(); }, '', false, c.loop], [T('gain'), async () => { const r = await M.ui.ask(T('gain'), [{ label: 'dB', value: String(c.gain || 0) }], T('ok')), v = parseFloat(r?.[0].replace(',', '.')); if (v >= -60 && v <= 24) { edit((x) => { x.clips[k].gain = v; }); again(); } }], null, [T('sliceIt'), () => this.view.pages.smp.open(c.asset)], null, [T('delClip'), () => { edit((x) => { delete x.clips[k]; }); this.L.changed(); }]]);
  }
  /** Sounds land where they are dropped. Several at once (the stems of a song) go to one channel each, in the same scene, so they start together. */
  async drop(ids, to) {
    const list = [], doc = M.proj.P.doc, s0 = getSet(), [kind, a, b] = to.split(':'), song = kind === 'song' ? a : s0.cur, g0 = songOf(s0, song), scene = kind === 'cell' ? b : kind === 'scene' ? a : (kind === 'song' ? g0.scenes[0] : this.scene(s0)).id;
    const fresh = !g0.scenes.some(x => s0.channels.some(c => s0.clips[keyOf(c.id, x.id)])); let bpm = fresh ? 0 : g0.bpm; const seen = [];
    for (const id of ids) { const x = M.proj.assetOf(id); if (!x) continue; const like = seen.find(q => Math.abs(q[0] - x.duration) < 0.02), r = like ? like[1] : await analyse(x.buffer, bpm || g0.bpm); seen.push([x.duration, r]); bpm ||= r.bpm; list.push([x, r]); }
    if (!list.length || M.proj.P.doc !== doc) return;
    edit((s) => {
      if (fresh) songOf(s, song).bpm = Math.round(bpm * 100) / 100; let i = kind === 'cell' || kind === 'ch' ? s.channels.findIndex(c => c.id === a) : kind === 'new' || !to ? s.channels.length : 0;
      for (const [x, r] of list) { if (kind === 'scene' || kind === 'song') while (s.channels[i] && s.clips[keyOf(s.channels[i].id, scene)]) i++; let c = s.channels[i++]; if (!c) { c = M.proj.newTrack(x.name, s.channels.length); s.channels.push(c); } s.clips[keyOf(c.id, scene)] = { asset: x.id, name: x.name, gain: 0, ...r }; }
      if (kind === 'song') s.cur = song;
    });
    this.L.changed();
  }
  dropOwn(from, to, copy) {
    const [k, a, b] = from.split(':'), [k2, c, d] = to.split(':'); if (from === to) return;
    if (k === 'cell' && k2 === 'cell') { edit((s) => { s.clips[keyOf(c, d)] = { ...s.clips[keyOf(a, b)] }; if (!copy) delete s.clips[keyOf(a, b)]; }); this.L.changed(); }
    if (k === 'song' && k2 === 'song') { edit((s) => { const i = s.songs.findIndex(g => g.id === a), j = s.songs.findIndex(g => g.id === c), [g] = s.songs.splice(i, 1); s.songs.splice(j, 0, g); }); this.L.changed(); }
  }
  key(e, k) {
    const s = getSet(), S = songOf(s).scenes, i = S.indexOf(this.scene(s)); if (k === 'enter' || k === 'pagedown') { this.L.go(); return true; }
    if (e.target.matches?.('input[type=range]')) return false; if (k === 'arrowdown' || k === 'arrowup' || k === 'arrowleft' || k === 'arrowright' || k === 'pageup') { this.sel = S[Math.max(0, Math.min(S.length - 1, i + (k === 'arrowdown' || k === 'arrowright' ? 1 : -1)))].id; this.lights(); return true; }
    if (k === 'f') { this.L.session?.fade(LOOK.fade); return true; } if (k === 'backspace') { this.L.session?.stopClips(s); return true; } return false;
  }
}
