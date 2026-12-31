// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// DJ: two players and a mixer laid out like a club booth (waves on top, player - mixer - player, tracks below).
const LOOPS = [1 / 2, 1, 2, 4, 8, 16], KEYS = [{ play: 'q', cue: 'w', hot: '1234', sync: 'e' }, { play: 'p', cue: 'o', hot: '7890', sync: 'i' }];
class DjPage {
  constructor(view) { this.view = view; this.cols = new Map(); this.zoom = 1; }
  get L() { return this.view.live; }
  get D() { return this.L.decks; }
  color(i) { return M.proj.COLORS[i ? 2 : 1]; }
  render(root) {
    const s = getSet().dj, deck = (q, i) => {
      const t = s.crate.find(x => x.id === q.track), K = KEYS[i], key = (k) => ` (${k.toUpperCase()})`;
      return `<section class="dj-deck" data-deck="${i}" data-drop="deck:${i}" style="--c:${this.color(i)}" aria-label="${esc(T('deck', { n: i + 1 }))}">
        <header><em>${i + 1}</em><div><b data-user>${t ? esc(t.name) : esc(T('noTrack'))}</b><small data-t="time">${t ? '' : esc(T('noTrackHint'))}</small></div><strong data-t="bpm">${t ? '' : '–'}</strong></header>
        <canvas class="dj-over" width="760" height="72" title="${esc(T('overview'))}"></canvas>
        <div class="dj-mid"><div class="dj-jog" title="${esc(T('jog'))}"><i></i><b data-t="beat"></b></div>
          <div class="dj-pads">${Array.from({ length: 8 }, (_, n) => `<button data-hot="${n}" style="--h:${M.proj.COLORS[n]}" title="${esc(T('hotTip'))}${K.hot[n] ? key(K.hot[n]) : ''}"><b>${n + 1}</b><small></small></button>`).join('')}</div>
          <div class="dj-tempo"><button data-a="sync" class="${q.sync ? 'on' : ''}" aria-pressed="${q.sync}" title="${esc(T('syncTip'))}${key(K.sync)}">SYNC</button><input type="range" data-a="pitch" min="${-q.range}" max="${q.range}" step="0.02" value="${q.pitch}"${attr('pitchTip')}><button class="ghost" data-a="range" title="${esc(T('rangeTip'))}">±${q.range}%</button><button data-a="lock" class="${q.key !== false ? 'on' : ''}" aria-pressed="${q.key !== false}" title="${esc(T('lockTip'))}">KEY</button></div></div>
        <div class="dj-run"><button class="dj-cue" data-a="cue" title="${esc(T('cueTip'))}${key(K.cue)}">CUE</button><button class="dj-play" data-a="play" title="${esc(T('playTip'))}${key(K.play)}" aria-label="${esc(T('playTip'))}">${icon('play', 18)}${icon('pause', 18)}</button>
          <div class="dj-loops"><div class="seg">${LOOPS.map(n => `<button data-loop="${n}" title="${esc(T('loopTip', { n: n < 1 ? '½' : n }))}">${n < 1 ? '½' : n}</button>`).join('')}</div><div class="seg"><button data-a="back"${attr('jumpBack')}>◂ 4</button><button data-a="halve"${attr('halve')}>÷2</button><button data-a="twice"${attr('twice')}>×2</button><button data-a="ahead"${attr('jumpOn')}>4 ▸</button></div></div></div></section>`;
    };
    const chan = (q, i) => `<div class="dj-chan" data-deck="${i}" style="--c:${this.color(i)}">${knob('trim', T('trim'), q.trim, -12, 12, T('trimTip'))}${['hi', 'mid', 'low'].map(k => knob(k, k.toUpperCase(), q[k], -1, 1, T('eqTip'), `<button data-kill="${k}" title="${esc(T('killTip'))}">${k.toUpperCase()}</button>`)).join('')}${knob('filter', T('filter'), q.filter, -1, 1, T('filterTip'))}
      <button class="dj-pfl icb" data-a="listen"${attr('listenTip')}>${icon('headphones', 14)}</button><div class="dj-fad"><input type="range" data-a="vol" min="0" max="1" step="0.01" value="${q.vol}"${attr('chFader')}><div class="lv-m"><u></u></div></div></div>`, fx = (q, i) => `<div class="dj-fx" data-deck="${i}" style="--c:${this.color(i)}">${knob('echo', T('echo'), q.echo, 0, 1, T('echoTip'))}${knob('reverb', T('reverb'), q.reverb, 0, 1, T('reverbTip'))}</div>`;
    const rows = s.crate.map((t, i) => `<tr data-track="${t.id}" tabindex="0" draggable="true"><td>${i + 1}</td><td data-user>${esc(t.name)}</td><td>${+t.bpm.toFixed(2)}</td><td>${clock(t.dur)}</td><td><button data-load="0" title="${esc(T('loadTo', { n: 1 }))}">${esc(T('deckShort', { n: 1 }))}</button><button data-load="1" title="${esc(T('loadTo', { n: 2 }))}">${esc(T('deckShort', { n: 2 }))}</button></td></tr>`).join('');
    root.innerHTML = `<div class="dj"><div class="dj-waves">${[0, 1].map(i => `<canvas data-wave="${i}" data-drop="deck:${i}" title="${esc(T('waveTip'))}"></canvas>`).join('')}</div>
      <div class="dj-desk">${deck(s.decks[0], 0)}<section class="dj-mixer" aria-label="${esc(T('mixer'))}"><div class="dj-chans">${s.decks.map(chan).join('')}</div><div class="dj-fxs">${s.decks.map(fx).join('')}</div>
        <div class="dj-x"><input type="range" data-a="xf" min="-1" max="1" step="0.01" value="${s.xf}"${attr('xfTip')}><button class="ghost" data-a="cut" title="${esc(T('cutTip'))}">${esc(T(s.cut ? 'cutOn' : 'cutOff'))}</button></div></section>${deck(s.decks[1], 1)}</div>
      <div class="dj-crate" data-drop="crate"><div class="dj-chead"><b>${esc(T('crate'))}</b><button class="icb" data-a="addtracks">${icon('plus', 13)}${esc(T('addTracks'))}</button></div>${rows ? `<table><thead><tr><th>#</th><th>${esc(T('title'))}</th><th>BPM</th><th>${esc(T('time'))}</th><th>${esc(T('load'))}</th></tr></thead><tbody>${rows}</tbody></table>` : `<div class="lv-empty">${esc(T('crateEmpty'))}</div>`}</div></div>`;
    for (const n of root.querySelectorAll('.lv-k')) paintKnob(n, s.decks[n.closest('[data-deck]').dataset.deck][n.dataset.knob]);
    this.lit = ''; this.over = [null, null]; if (this.root !== root) { this.root = root; this.wire(root); }
  }
  /** The colour columns of a song, made once, in small steps. */
  shape(id) { let c = this.cols.get(id); if (c === undefined) { this.cols.set(id, null); const a = M.proj.assetOf(id); if (a) colours(a.buffer).then(x => { this.cols.set(id, x); this.over = [null, null]; }); } return c || null; }
  ink() { const now = performance.now(); if (this.pen && now - this.penT < 1000) return this.pen; const c = getComputedStyle(this.view.el), v = (k) => c.getPropertyValue(k).trim(); this.penT = now; return this.pen = { text: v('--text'), muted: v('--muted'), bg: v('--field'), line: v('--border2'), warm: v('--danger') }; }
  fit(cv) { const d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return d; }
  column(g, x, w, H, c, k, col, P) { const m = H / 2; for (const [q, f, al] of [[0, col, 0.95], [1, P.muted, 0.75], [2, P.text, 0.85]]) { const h = c[3 * k + q] / 255 * m * [1, 0.8, 0.6][q]; if (h < 0.5) continue; g.globalAlpha = al; g.fillStyle = f; g.fillRect(x, m - h, w, h * 2); } }
  wave(cv, d, i, P) {
    const dp = this.fit(cv), g = cv.getContext('2d'), W = cv.width, H = cv.height; g.globalAlpha = 1; g.fillStyle = P.bg; g.fillRect(0, 0, W, H); const c = d?.track && this.shape(d.track.asset); if (!d?.track) return;
    // both waves are drawn in beats, so songs at the same speed scroll side by side
    const now = d.sec, px = 110 * dp * this.zoom / d.ratio, X = (t) => W / 2 + (t - now) * px, step = 2 * dp;
    if (c) for (let x = -((now * px) % step); x < W; x += step) { const a = Math.floor((now + (x - W / 2) / px) * 150), b = Math.max(a + 1, Math.floor((now + (x + step - W / 2) / px) * 150)); let k = -1, m = -1; for (let q = a; q < b; q++) if (q >= 0 && 3 * q < c.length && c[3 * q] + c[3 * q + 2] > m) { m = c[3 * q] + c[3 * q + 2]; k = q; } if (k >= 0) this.column(g, x, step * 0.8, H, c, k, this.color(i), P); }
    if (d.loop) { g.globalAlpha = 0.22; g.fillStyle = this.color(i); g.fillRect(X(d.loop[0]), 0, X(d.loop[1]) - X(d.loop[0]), H); }
    for (let b = Math.ceil(d.beat(now - W / 2 / px)); ; b++) { const x = X(d.secAt(b)); if (x > W) break; if (b < 0) continue; const bar = b % 4 === 0; g.globalAlpha = bar ? 0.9 : 0.45; g.fillStyle = bar ? P.warm : P.text; const h = (bar ? 10 : 6) * dp; g.fillRect(x, 0, dp, h); g.fillRect(x, H - h, dp, h); }
    g.globalAlpha = 1; (d.track.hot || []).forEach((t, n) => { if (t == null) return; const x = X(t); if (x < -20 || x > W) return; g.fillStyle = M.proj.COLORS[n]; g.fillRect(x, 0, 2 * dp, H); g.fillRect(x, 0, 14 * dp, 13 * dp); g.fillStyle = P.bg; g.font = `700 ${10 * dp}px sans-serif`; g.fillText(n + 1, x + 4 * dp, 10 * dp); });
    if (d.track.cue != null) { const x = X(d.track.cue); g.fillStyle = P.warm; g.beginPath(); g.moveTo(x - 5 * dp, H); g.lineTo(x + 5 * dp, H); g.lineTo(x, H - 8 * dp); g.fill(); }
    g.fillStyle = P.text; g.fillRect(W / 2 - dp, 0, 2 * dp, H);
  }
  overview(cv, d, i, P) {
    const c = this.shape(d.track.asset), key = d.track.id + !!c + cv.clientWidth + P.bg; if (this.over[i]?.key !== key) { this.fit(cv); const o = document.createElement('canvas'); o.width = cv.width; o.height = cv.height; const g = o.getContext('2d'); g.fillStyle = P.bg; g.fillRect(0, 0, o.width, o.height); if (c) { const n = c.length / 3; for (let x = 0; x < o.width; x += 2) { let k = 0, m = -1; for (let q = Math.floor(x / o.width * n), z = Math.floor((x + 2) / o.width * n); q <= z && q < n; q += 2) if (c[3 * q] > m) { m = c[3 * q]; k = q; } this.column(g, x, 1.6, o.height, c, k, this.color(i), P); } } this.over[i] = { key, o }; }
    const g = cv.getContext('2d'), x = d.sec / d.len * cv.width; g.globalAlpha = 1; g.drawImage(this.over[i].o, 0, 0); g.globalAlpha = 0.6; g.fillStyle = P.bg; g.fillRect(0, 0, x, cv.height); g.globalAlpha = 1; (d.track.hot || []).forEach((t, n) => { if (t != null) { g.fillStyle = M.proj.COLORS[n]; g.fillRect(t / d.len * cv.width - 1, 0, 3, cv.height / 3); } }); g.fillStyle = P.text; g.fillRect(x - 1, 0, 2, cv.height);
  }
  frame() {
    const pg = this.view.page, P = this.ink(), set = getSet().dj; if (!this.D) return;
    for (const d of this.D.d) {
      const i = d.i, el = pg.querySelector(`.dj-deck[data-deck="${i}"]`), t = d.track, q = set.decks[i]; if (!el) return; this.wave(pg.querySelector(`[data-wave="${i}"]`), d, i, P); setMeter(pg.querySelector(`.dj-chan[data-deck="${i}"] .lv-m u`), t ? d.level() : 0);
      const put = (k, v) => { const n = el.querySelector(`[data-t=${k}]`); if (n.textContent !== v) n.textContent = v; }, pit = pg.querySelector(`.dj-deck[data-deck="${i}"] [data-a=pitch]`); if (document.activeElement !== pit || q.sync) pit.value = q.pitch;
      el.classList.toggle('playing', d.playing); el.classList.toggle('loaded', !!t); if (!t) continue;
      const sec = Math.max(0, d.sec), left = (d.len - sec) / d.ratio; put('time', `${clock(sec)}   -${clock(left)}   ${q.pitch >= 0 ? '+' : ''}${q.pitch.toFixed(2)}%`); put('bpm', d.bpm.toFixed(2)); const b = Math.floor(d.beat(sec) + 1e-3); put('beat', `${Math.floor(b / 4) + 1}.${((b % 4) + 4) % 4 + 1}`); el.classList.toggle('late', d.playing && left < 30);
      el.querySelector('.dj-jog i').style.transform = `rotate(${(sec / 1.8 * 360) % 360}deg)`; this.overview(el.querySelector('.dj-over'), d, i, P); el.querySelector('.dj-cue').classList.toggle('on', !d.playing && Math.abs(sec - (t.cue || 0)) < 0.02);
      for (const n of el.querySelectorAll('[data-hot]')) { const h = t.hot?.[n.dataset.hot]; n.classList.toggle('set', h != null); const m = n.querySelector('small'), v = h != null ? clock(h) : ''; if (m.textContent !== v) m.textContent = v; } for (const n of el.querySelectorAll('[data-loop]')) n.classList.toggle('on', !!d.loop && Math.abs(d.loopLen - n.dataset.loop) < 0.01);
      pg.querySelector(`.dj-chan[data-deck="${i}"] .dj-pfl`).classList.toggle('on', d.listen);
    }
  }
  lights() { }
  knob(k, v, n, whole) { const i = n.closest('[data-deck]').dataset.deck; if (whole) this.L.grab(); this.L.move((s) => { s.dj.decks[i][k] = v; }, false); }
  async act(i, a, e) {
    await this.L.audio(); const d = this.D.d[i], L = this.L; if (a === 'play') return d.play(); if (a === 'back') return d.jump(-4); if (a === 'ahead') return d.jump(4); if (a === 'halve') return d.loopScale(0.5); if (a === 'twice') return d.loopScale(2);
    if (a === 'listen') { if (LOOK.cue === 'off') return L.phonesMenu(e); d.listen = !d.listen; return this.D.apply(); }
    if (a === 'sync') { const on = !d.set.sync; L.quiet((s) => { s.dj.decks[i].sync = on; }); if (on) this.D.align(d, true); return; }
    if (a === 'lock') return L.quiet((s) => { const q = s.dj.decks[i]; q.key = q.key === false; });
    if (a === 'range') { const R = [6, 8, 16, 50], cur = d.set.range, nx = R[(R.indexOf(cur) + 1) % 4]; return L.quiet((s) => { const q = s.dj.decks[i]; q.range = nx; q.pitch = Math.max(-nx, Math.min(nx, q.pitch)); }); }
  }
  async load(i, id) { await this.L.audio(); const d = this.D.d[i]; if (d.playing) return M.ui.toast(T('deckBusy', { n: i + 1 }), 'warn'); if (d.track?.id === id) return; this.L.quiet((s) => { s.dj.decks[i].track = id; s.dj.decks[i].pitch = 0; }); await this.D.follow(); }
  async drop(ids, to) {
    const [k, i] = to.split(':'), list = [], doc = M.proj.P.doc; let done = () => { }; if (ids.length) done = this.busy(ids.length);
    try { for (const id of ids) { const a = M.proj.assetOf(id), has = getSet().dj.crate.find(t => t.asset === id); if (has) { list.push(has); continue; } if (a) list.push({ id: uid('t'), asset: id, name: a.name, dur: a.duration, cue: 0, hot: [], ...await beatGrid(a.buffer) }); } } finally { done(); }
    if (!list.length || M.proj.P.doc !== doc) return; const put = (s) => { for (const t of list) if (!s.dj.crate.some(x => x.id === t.id)) s.dj.crate.push({ ...t, cue: t.cue || t.offset }); }; if (this.L.playing) perform(put); else edit(put); this.L.changed(); if (k === 'deck') this.load(+i, list[0].id);
  }
  busy(n) { const h = this.view.page.querySelector('.dj-chead'); const x = document.createElement('span'); x.className = 'muted'; x.textContent = T('finding', { n }); h?.append(x); return () => x.remove(); }
  dropOwn(from, to) { const [k, id] = from.split(':'), [k2, i] = to.split(':'); if (k === 'track' && k2 === 'deck') this.load(+i, id); }
  wire(root) {
    const on = (t, f, o) => root.addEventListener(t, (e) => { if (LOOK.view === 'dj') return f(e); }, o), deck = (e) => { const n = e.target.closest('[data-deck]'); return n ? +n.dataset.deck : -1; }, L = this.L;
    on('click', async (e) => {
      const b = e.target.closest('button'), i = deck(e); if (!b) return; if (b.dataset.a === 'addtracks') return this.drop(await L.pick(), 'crate'); if (b.dataset.load) return this.load(+b.dataset.load, b.closest('tr').dataset.track); if (b.dataset.a === 'cut') return L.quiet((s) => { s.dj.cut = !s.dj.cut; });
      if (b.dataset.kill) { const k = b.dataset.kill; return L.quiet((s) => { const q = s.dj.decks[i]; q[k] = q[k] <= -0.99 ? 0 : -1; }); } if (b.dataset.loop) { await L.audio(); return this.D.d[i].loopBeats(+b.dataset.loop); } if (b.dataset.a && b.dataset.a !== 'cue') return this.act(i, b.dataset.a, e);
    });
    on('pointerdown', async (e) => {
      if (e.button) return; const i = deck(e), hot = e.target.closest('[data-hot]'), jog = e.target.closest('.dj-jog'), wv = e.target.closest('[data-wave]'), ov = e.target.closest('.dj-over'), cue = e.target.closest('[data-a=cue]'); if (!(hot || jog || wv || ov || cue)) return;
      const n = hot || jog || wv || ov || cue; let up = false; try { n.setPointerCapture(e.pointerId); } catch { } const end = () => { up = true; n._end?.(); n.onpointermove = null; }; n._end = null; n.onpointerup = n.onpointercancel = end; if (!L.decks) await L.audio(); const d = this.D.d[wv ? +wv.dataset.wave : i]; if (!d.track) return;
      if (hot) return d.hot(+hot.dataset.hot, e.shiftKey); if (cue) { d.cueDown(); n._end = () => d.cueUp(); if (up) d.cueUp(); return; }
      if (ov) { const go = (m) => { const r = ov.getBoundingClientRect(); d.hop((m.clientX - r.left) / r.width * d.len); }; go(e); if (!d.playing) n.onpointermove = go; return; }
      if (wv) { let x = e.clientX; d.hold(true); n.onpointermove = (m) => { d.move(-(m.clientX - x) / (110 * this.zoom / d.ratio)); x = m.clientX; }; n._end = () => d.hold(false); if (up) d.hold(false); return; }
      const r = jog.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, ang = (m) => Math.atan2(m.clientY - cy, m.clientX - cx), rim = Math.hypot(e.clientX - cx, e.clientY - cy) > r.width * 0.39; let a = ang(e), tm = e.timeStamp; if (!rim) d.hold(true); jog.classList.add('held');
      n.onpointermove = (m) => { const b = ang(m); let v = b - a; if (v > Math.PI) v -= 2 * Math.PI; if (v < -Math.PI) v += 2 * Math.PI; a = b; const sec = v / (2 * Math.PI) * 1.8; if (!rim) return d.move(sec); const dt = Math.max(4, m.timeStamp - tm) / 1000; tm = m.timeStamp; d.nudge(sec / dt * 0.12); }; n._end = () => { jog.classList.remove('held'); if (!rim) d.hold(false); }; if (up) n._end();
    });
    on('wheel', (e) => { const wv = e.target.closest('[data-wave]'), jog = e.target.closest('.dj-jog'); if (wv) { e.preventDefault(); this.zoom = Math.max(0.3, Math.min(4, this.zoom * (e.deltaY < 0 ? 1.15 : 0.87))); } else if (jog && this.D) { e.preventDefault(); this.D.d[deck(e)].nudge(-Math.sign(e.deltaY) * 0.04); } }, { passive: false });
    on('input', (e) => { const a = e.target.dataset.a, v = +e.target.value, i = deck(e); if (!a) return; this.held ||= L.grab(); if (a === 'xf') L.move((s) => { s.dj.xf = Math.abs(v) < 0.03 ? 0 : v; }, false); if (a === 'vol') L.move((s) => { s.dj.decks[i].vol = v; }, false); if (a === 'pitch') { const off = getSet().dj.decks[i].sync; L.move((s) => { const q = s.dj.decks[i]; q.pitch = Math.abs(v) < q.range / 100 ? 0 : v; q.sync = false; }, false); if (off) { const b = e.target.parentElement.querySelector('[data-a=sync]'); b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); } } });
    on('change', () => { this.held = false; });
    on('dblclick', (e) => { const a = e.target.dataset.a, i = deck(e), tr = e.target.closest('tr[data-track]'); if (a === 'pitch' || a === 'xf' || a === 'vol') L.quiet((s) => { if (a === 'xf') s.dj.xf = 0; else if (a === 'vol') s.dj.decks[i].vol = 1; else { s.dj.decks[i].pitch = 0; s.dj.decks[i].sync = false; } }); else if (tr && !e.target.closest('button')) this.load(this.D?.d[0].playing ? 1 : 0, tr.dataset.track); });
    on('dragstart', (e) => { const t = e.target.closest?.('tr[data-track]'); if (t) { e.dataTransfer.setData('application/x-live', 'track:' + t.dataset.track); e.dataTransfer.effectAllowed = 'copy'; } });
  }
  context(e) {
    const hot = e.target.closest('[data-hot]'), i = +(e.target.closest('[data-deck]')?.dataset.deck ?? e.target.closest('[data-wave]')?.dataset.wave ?? -1), d = this.D?.d[i]; if (hot) return d?.hot(+hot.dataset.hot, true); if (e.target.closest('.dj-mixer')) return;
    const id = e.target.closest('[data-track]')?.dataset.track || d?.track?.id, t = id && trackOf(getSet(), id); if (!t) return; const grid = (v) => { const live = this.L.playing, f = (s) => { Object.assign(trackOf(s, id), v); }; if (live) perform(f); else edit(f); this.L.changed(); this.D?.follow(); };
    M.ui.menu(e, [[T('beatsNow', { bpm: t.bpm }), () => { }, '', true], [T('setBpm'), async () => { const r = await M.ui.ask(T('setBpm'), [{ label: T('bpmField'), value: String(t.bpm) }], T('ok')), v = parseFloat(r?.[0].replace(',', '.')); if (v >= 40 && v <= 300) grid({ bpm: v }); }], [T('double'), () => grid({ bpm: t.bpm * 2 })], [T('half'), () => grid({ bpm: t.bpm / 2 })], [T('up32'), () => grid({ bpm: t.bpm * 1.5 })], [T('down32'), () => grid({ bpm: t.bpm * 2 / 3 })], ...(d ? [[T('beatHere'), () => grid({ offset: d.sec }), '', d.playing]] : []), null,
      ...(d ? [[T('eject'), () => this.L.quiet((s) => { s.dj.decks[i].track = null; }), '', d.playing]] : []), [T('sliceIt'), () => this.view.pages.smp.open(t.asset)], [T('delTrack'), () => { edit((s) => { s.dj.crate = s.dj.crate.filter(x => x.id !== id); for (const q of s.dj.decks) if (q.track === id) q.track = null; }); this.L.changed(); this.D?.follow(); }, '', !!this.D?.d.some(q => q.track?.id === id && q.playing)]]);
  }
  key(e, k) {
    for (const [i, K] of KEYS.entries()) { const h = K.hot.indexOf(k), d = this.D?.d[i]; if (k === K.play) { if (!e.repeat) this.act(i, 'play'); return true; } if (k === K.sync) { if (!e.repeat) this.act(i, 'sync'); return true; } if (k === K.cue) { if (!e.repeat) d?.cueDown(); return true; } if (h >= 0) { if (!e.repeat) d?.hot(h); return true; } }
    if (e.target.matches?.('input[type=range], .lv-k')) return false; const x = { arrowleft: -0.1, arrowright: 0.1 }[k]; if (x) { const v = Math.max(-1, Math.min(1, getSet().dj.xf + x)); this.L.move((s) => { s.dj.xf = Math.abs(v) < 0.03 ? 0 : v; }, false); this.view.$('[data-a=xf]').value = v; return true; } return false;
  }
  keyup(k) { const i = KEYS.findIndex(K => K.cue === k); if (i >= 0) this.D?.d[i].cueUp(); }
}
