// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// The page around both views: the Live / DJ tabs, the bar on top, and the small parts both use. Each view draws itself (live.js, dj.js).
const esc = (s) => M.ui.esc(s), icon = (n, s = 14) => M.icons.ic(n, s), attr = (k, v) => ` title="${esc(T(k, v))}" aria-label="${esc(T(k, v))}"`;
const dB = (v) => v <= -60 ? '−∞' : (v > 0 ? '+' : '') + (+v).toFixed(1) + ' dB', clock = (s) => (s < 0 ? '-' : '') + Math.floor(Math.abs(s) / 60) + ':' + String(Math.floor(Math.abs(s) % 60)).padStart(2, '0');
const setMeter = (u, v, k = 0.03) => { u._v = Math.max(v > 0 ? Math.max(0, 1 + 20 * Math.log10(v) / 60) : 0, (u._v || 0) - k); u.style.setProperty('--v', Math.min(1, u._v).toFixed(3)); if (v > 0.99) u._hot = 40; u.classList.toggle('hot', (u._hot = Math.max(0, (u._hot || 0) - 1)) > 0); };
function miniWave(cv, assetId, color, h = cv.height) {
  const a = M.proj.assetOf(assetId); if (!a?.peaks) return; const g = cv.getContext('2d'), w = cv.width, d = a.peaks.data, n = d.length / 2; g.clearRect(0, 0, w, cv.height); g.fillStyle = color; g.globalAlpha = 0.7;
  for (let x = 0; x < w; x += 2) { let mn = 0, mx = 0; const s = Math.floor(x / w * n), e = Math.max(s + 1, Math.floor((x + 2) / w * n)), step = Math.max(1, Math.floor((e - s) / 24)); for (let k = s; k < e && k < n; k += step) { mn = Math.min(mn, d[2 * k]); mx = Math.max(mx, d[2 * k + 1]); } g.fillRect(x, h / 2 - mx * h / 2, 1.5, Math.max(1, (mx - mn) * h / 2)); }
}
/** Drag up or down, Shift = fine, double-click = back to the middle. v goes from lo to hi. */
const knob = (id, label, v, lo, hi, tip, extra = '') => `<div class="lv-k" data-knob="${id}" data-lo="${lo}" data-hi="${hi}" tabindex="0" role="slider" aria-label="${esc(label)}" aria-valuemin="${lo}" aria-valuemax="${hi}" aria-valuenow="${v}" title="${esc(tip)}"><svg viewBox="0 0 40 40"><path class="tr" d="M8.7 31.3A16 16 0 1 1 31.3 31.3"/><path class="va"/><circle cx="20" cy="20" r="11.5"/><line x1="20" y1="11" x2="20" y2="15.5"/></svg>${extra || `<span>${esc(label)}</span>`}</div>`;
function paintKnob(n, v) {
  const lo = +n.dataset.lo, hi = +n.dataset.hi, a = (v - lo) / (hi - lo) * 270 - 135, z = lo < 0 ? 0 : -135, q = (d) => { const t = (d - 90) * Math.PI / 180; return (20 + 16 * Math.cos(t)).toFixed(2) + ' ' + (20 + 16 * Math.sin(t)).toFixed(2); }, l = Math.min(a, z), h = Math.max(a, z);
  n.querySelector('.va').setAttribute('d', h - l < 1 ? '' : `M${q(l)}A16 16 0 ${h - l > 180 ? 1 : 0} 1 ${q(h)}`); n.querySelector('line').setAttribute('transform', `rotate(${a} 20 20)`); n.setAttribute('aria-valuenow', (+v).toFixed(2)); n._v = v; n.classList.toggle('kill', lo < 0 && v <= -0.99 && ['hi', 'mid', 'low'].includes(n.dataset.knob));
}

class View {
  constructor(live) {
    this.live = live; this.el = document.createElement('section'); this.el.id = 'liveWS'; this.el.className = 'ws'; document.querySelector('#mixWS').after(this.el);
    this.el.innerHTML = '<div class="lv-bar" data-drop="bar"></div><div class="lv-page"></div>'; this.bar = this.el.firstChild; this.page = this.el.lastChild; this.taps = []; this.pages = { live: new LivePage(this), dj: new DjPage(this), smp: new SmpPage(this) }; this.wire();
  }
  get at() { return this.pages[LOOK.view] || this.pages.live; }
  $(s) { return this.el.querySelector(s); }
  render() { this.drawBar(); this.page.className = 'lv-page ' + LOOK.view; this.at.render(this.page); this.lights(); this.marks(); }
  drawBar() {
    const s = getSet(), dj = LOOK.view === 'dj', smp = LOOK.view === 'smp', run = !!this.live.session?.running, tab = (k, ic) => `<button role="tab" data-view="${k}" aria-selected="${LOOK.view === k}" class="${LOOK.view === k ? 'on' : ''}"${attr(k + 'Tip')}>${icon(ic)}${esc(T(k))}</button>`;
    this.bar.innerHTML = `<div class="lv-tabs" role="tablist">${tab('live', 'layout-grid')}${tab('dj', 'sliders-horizontal')}${tab('smp', 'audio-waveform')}</div>`
      + (dj || smp ? (run ? `<button class="icb" data-a="play"${attr('liveOnTip')}>${icon('square', 12)}${esc(T('liveOn'))}</button>` : '') + (smp ? this.pages.smp.bar(s) : `<label${attr('quantizeTip')}><input type="checkbox" data-a="djquant" ${s.dj.quant ? 'checked' : ''}>${esc(T('quantize'))}</label>`)
        : `<button class="primary icb" data-a="play"${attr('startTip')}>${icon(run ? 'square' : 'play')}${esc(T(run ? 'stop' : 'start'))}</button><span class="lv-pos">1.1</span>
          <label title="${esc(T('tempoTip'))}">BPM<input type="number" aria-label="${esc(T('tempo'))}" data-a="bpm" min="30" max="300" step="0.1" value="${+songOf(s).bpm.toFixed(2)}"></label><button data-a="tap" title="${esc(T('tapTip'))}">${esc(T('tap'))}</button>
          <label title="${esc(T('quant'))}: ${esc(T('quantTip'))}"><select data-a="quant" aria-label="${esc(T('quant'))}">${[0, 1, 4, 8, 16].map(q => `<option value="${q}" ${q === s.quant ? 'selected' : ''}>${esc(T('q' + q))}</option>`).join('')}</select></label>
          <label title="${esc(T('lockLive'))}"><input type="checkbox" data-a="lock" ${s.lock !== false ? 'checked' : ''}>${esc(T('lock'))}</label><div class="seg"><button class="icb" data-a="fade" title="${esc(T('fadeTip', { n: LOOK.fade }))}">${esc(T('fade'))}</button><button data-a="fadetime"${attr('fadeTime')}>${LOOK.fade} s</button></div>`)
      + `<span class="sp"></span>${dj || smp ? '' : `<button class="ghost icb" data-a="grid"${attr(LOOK.grid === 'logic' ? 'toAbleton' : 'toLogic')}>${icon('grid-3x3', 15)}${esc(T(LOOK.grid === 'logic' ? 'rows' : 'cols'))}</button>`}<button class="ghost ${this.live.midi.learning ? 'on' : ''}" data-a="midi" title="${esc(T('midiTip'))}${this.live.midi.names.length ? ' · ' + esc(this.live.midi.names.join(', ')) : ''}">MIDI</button><button class="ghost" data-a="help"${attr('help')}>?</button><button class="ghost icb ${LOOK.cue !== 'off' ? 'on' : ''}" data-a="phones"${attr('phones')}>${icon('headphones', 15)}</button>
      <span class="lv-out"><label title="${esc(T('master'))}: ${esc(T('vol'))}">${dj || smp ? esc(T('master')) : ''}<input type="range" data-a="mvol" aria-label="${esc(T('master'))}" min="-60" max="6" step="0.5" value="${s.master.vol}"></label><div class="lv-m h" data-m="master"><u></u></div></span>`
      + (this.live.midi.learning ? `<div class="lv-learn" role="status"><b></b><span class="sp"></span><button data-a="midiclear">${esc(T('midiClear'))}</button><button class="primary" data-a="midi">${esc(T('midiDone'))}</button></div>` : '')
      + (this.live.canSave ? '' : `<div class="lv-warn" role="alert">${esc(T('old'))}</div>`);
  }
  lights() { this.at.lights?.(); }
  /** In learn mode: which controls can be linked, and which are. */
  marks() {
    const m = this.live.midi; this.el.classList.toggle('learn', m.learning); if (!m.learning) return; for (const n of this.el.querySelectorAll(MAPPABLE)) { const id = controlOf(n), k = id && m.keyOf(id); n.classList.toggle('can', !!id); n.classList.toggle('has', !!k); n.classList.toggle('pick', !!id && m.picked?.id === id); }
    const b = this.$('.lv-learn b'), p = m.picked, k = p && m.keyOf(p.id); if (b) b.textContent = !m.names.length ? T('midiNone') : !p ? T('midiPick') : k ? T('midiIs', { name: p.name, what: m.text(k) }) : T('midiMove', { name: p.name });
  }
  /** A value changed by the controller: show it on the control, if it is on screen. */
  reflect(id, v) { for (const n of this.el.querySelectorAll('input[type=range], .lv-k')) if (controlOf(n) === id) { if (n._v !== undefined) paintKnob(n, v); else { n.value = v; const d = n.closest('.lv-chan')?.querySelector('.lv-db'); if (d) d.textContent = dB(v); } } }
  openHelp() { this.closeHelp(); const h = this.help = document.createElement('div'); h.className = 'lv-help'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-label', T('help')); h.innerHTML = `<div class="lv-hbox"><button class="ghost" data-x>${esc(T('close'))}</button>${MANUAL[/^it/i.test(T.locale || window.kitchenI18n?.locale || '') ? 'it' : 'en']}</div>`; h.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); h.querySelector(a.getAttribute('href'))?.scrollIntoView(); } else if (e.target === h || e.target.closest('[data-x]')) this.closeHelp(); }); this.el.append(h); h.querySelector('[data-x]').focus(); }
  closeHelp() { this.help?.remove(); this.help = null; }
  frame() {
    const { session: ss, graph: g } = this.live; if (!ss) return; const s = getSet(), b = ss.running ? Math.max(0, ss.clock.beatAt(ss.ctx.currentTime)) : 0, pos = this.$('.lv-pos'), txt = `${Math.floor(b / s.sig) + 1}.${Math.floor(b % s.sig) + 1}`; if (pos && pos.textContent !== txt) pos.textContent = txt;
    setMeter(this.$('[data-m=master] u'), g.level(null)); this.at.frame(s);
  }
  wire() {
    const L = this.live, el = this.el;
    // learn mode takes the clicks: they choose a control instead of using it
    for (const t of ['pointerdown', 'click', 'dblclick', 'contextmenu', 'input', 'change', 'wheel']) el.addEventListener(t, (e) => { if (!L.midi.learning || e.target.closest('.lv-learn, .lv-tabs, [data-a=midi]')) return; e.stopImmediatePropagation(); if (t !== 'input' && t !== 'change') e.preventDefault(); if (t === 'click') L.midi.pick(e.target); if (t === 'contextmenu') L.midi.forget(e.target); }, { capture: true, passive: false });
    this.bar.addEventListener('click', (e) => {
      const v = e.target.closest('[data-view]')?.dataset.view, a = e.target.closest('button[data-a]')?.dataset.a; if (v) return L.show(v);
      if (a === 'midi') L.midi.learn(); else if (a === 'midiclear') L.midi.clear(); else if (a === 'help') this.openHelp(); else if (a === 'play') L.toggle(); else if (a === 'tap') this.tap(); else if (a === 'fade') L.session?.fade(LOOK.fade); else if (a === 'grid') { setLook('grid', LOOK.grid === 'logic' ? 'ableton' : 'logic'); this.render(); } else if (a === 'phones') L.phonesMenu(e);
      else if (a === 'fadetime') M.ui.menuAt(e.target, [1, 2, 4, 8, 12, 20].map(n => [n + ' s', () => { setLook('fade', n); this.drawBar(); }, '', false, n === LOOK.fade]));
    });
    this.bar.addEventListener('input', (e) => { if (e.target.dataset.a === 'mvol') { const v = +e.target.value; this.held ||= L.grab(); L.move((s) => { s.master.vol = v; }, false); } });
    this.bar.addEventListener('dblclick', (e) => { if (e.target.dataset.a === 'mvol') { L.move((s) => { s.master.vol = 0; }); } });
    this.bar.addEventListener('change', (e) => { const a = e.target.dataset.a, v = e.target.value; this.held = false; if (a === 'bpm') L.setBpm(+v); if (a === 'quant') L.move((s) => { s.quant = +v; }); if (a === 'lock') { const on = e.target.checked; L.move((s) => { s.lock = on; }); } if (a === 'djquant') { const on = e.target.checked; L.move((s) => { s.dj.quant = on; }); } });
    // knobs, in every view
    const put = (n, v, whole) => { v = Math.max(+n.dataset.lo, Math.min(+n.dataset.hi, v)); if (Math.abs(v) < 0.02 && +n.dataset.lo < 0) v = 0; paintKnob(n, v); this.at.knob(n.dataset.knob, v, n, whole); };
    el.addEventListener('pointerdown', (e) => { const n = e.target.closest('.lv-k'); if (!n || e.button || e.target.closest('button')) return; e.preventDefault(); n.focus({ preventScroll: true }); n.setPointerCapture(e.pointerId); let y = e.clientY, v = n._v, first = true; const span = n.dataset.hi - n.dataset.lo;
      n.onpointermove = (m) => { const d = (y - m.clientY) / (m.shiftKey ? 800 : 160) * span; y = m.clientY; if (!d) return; if (first) L.grab(); first = false; v = Math.max(+n.dataset.lo, Math.min(+n.dataset.hi, v + d)); put(n, v, false); }; n.onpointerup = n.onpointercancel = () => { n.onpointermove = n.onpointerup = n.onpointercancel = null; }; });
    el.addEventListener('dblclick', (e) => { const n = e.target.closest('.lv-k'); if (n && !e.target.closest('button')) put(n, 0, true); });
    el.addEventListener('wheel', (e) => { const n = e.target.closest('.lv-k'); if (n) { e.preventDefault(); put(n, n._v - Math.sign(e.deltaY) * (n.dataset.hi - n.dataset.lo) / 50, true); } }, { passive: false });
    el.addEventListener('keydown', (e) => { const n = e.target.closest('.lv-k'), d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (n && d) { e.preventDefault(); put(n, n._v + d * (n.dataset.hi - n.dataset.lo) / 50, true); } });
    el.addEventListener('contextmenu', (e) => { e.preventDefault(); this.at.context(e); });
    const over = (n) => { for (const x of el.querySelectorAll('.over')) if (x !== n) x.classList.remove('over'); n?.classList.add('over'); };
    el.addEventListener('dragover', (e) => { if (!M.media.canDrop(e.dataTransfer) && !e.dataTransfer.types.includes('application/x-live')) return; e.preventDefault(); over(e.target.closest('[data-drop]')); });
    el.addEventListener('dragleave', (e) => { if (!el.contains(e.relatedTarget)) over(null); });
    el.addEventListener('drop', async (e) => { const f = [...e.dataTransfer.files]; over(null); if (f.length && f.every(x => /\.(pan|uitheme|json)$/i.test(x.name))) return; e.preventDefault(); e.stopPropagation(); const to = e.target.closest('[data-drop]')?.dataset.drop || '', own = e.dataTransfer.getData('application/x-live'); if (own) return this.at.dropOwn?.(own, to, e.altKey); this.at.drop(await L.resolve(e.dataTransfer), to); });
  }
  tap() { const t = performance.now(); if (t - this.taps.at(-1) > 2000) this.taps = []; this.taps.push(t); this.taps = this.taps.slice(-8); if (this.taps.length >= 4) this.live.setBpm(Math.round(600000 / ((t - this.taps[0]) / (this.taps.length - 1))) / 10); }
}
