// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// The sampler: finds the hits in a sound, applies each slice's edits, plays slices on pads, and gives Pan an instrument made of them.
// kit:   { id, name, asset, bpm, mode: 'hits' | 'beats' | 'equal', amount, gate, mono, slices }      the first slice plays from note 36
// slice: { a, b (seconds in the source), pitch (semitones), stretch (octaves of time: 1 = twice as long), keep, rev, norm, gain (dB), fi, fo (seconds) }
const ROOT = 36, MAXS = 64, MINLEN = 0.005, plainSlice = (a, b) => ({ a, b, pitch: 0, stretch: 0, keep: true, rev: false, norm: false, gain: 0, fi: 0.001, fo: 0.004 });
const mono = (buffer) => { const x = buffer.getChannelData(0); if (buffer.numberOfChannels < 2) return x; const y = buffer.getChannelData(1), m = new Float32Array(x.length); for (let i = 0; i < m.length; i++) m[i] = (x[i] + y[i]) / 2; return m; };
const zeroNear = (x, i, r) => { for (let d = 0; d <= r; d++) for (const k of [i - d, i + d]) if (k > 0 && k < x.length && (x[k - 1] <= 0) !== (x[k] <= 0)) return Math.abs(x[k - 1]) < Math.abs(x[k]) ? k - 1 : k; return i; };

/** Every place where something starts, with how strong it is (0..1). Lows, mids and highs are watched apart, so a hi-hat over a loud bass counts. */
const hitCache = new Map();
function findHits(id, buffer) {
  if (hitCache.has(id)) return hitCache.get(id); const x = mono(buffer), sr = buffer.sampleRate, hop = 64, n = Math.floor(x.length / hop), E = [0, 1, 2].map(() => new Float32Array(n)); let a1 = 0, a2 = 0, b1 = 0, b2 = 0, top = 1e-6; const ka = 1 - Math.exp(-2 * Math.PI * 200 / sr), kb = 1 - Math.exp(-2 * Math.PI * 2500 / sr);
  for (let k = 0; k < n; k++) { let l = 0, m = 0, h = 0; for (let i = k * hop, z = i + hop; i < z; i++) { const v = x[i], a = Math.abs(v); if (a > top) top = a; a1 += (v - a1) * ka; a2 += (a1 - a2) * ka; const r = v - a1; b1 += (r - b1) * kb; const q = r - b1; b2 += (q - b2) * kb; const t = q - b2; l += a2 * a2; m += b1 * b1; h += t * t; } E[0][k] = Math.sqrt(l / hop); E[1][k] = Math.sqrt(m / hop); E[2][k] = Math.sqrt(h / hop); }
  // how much louder it is than the moment just before, on a scale the ear would use
  const f = new Float32Array(n), when = new Int32Array(n), eps = top * 0.004, past = 8; E.forEach((e, b) => { const gain = [2, 2, 8][b]; for (let k = 1; k < n; k++) { let p = 0; for (let j = Math.max(0, k - past); j < k; j++) p = Math.max(p, e[j]); const now = Math.max(e[k], e[k + 1] || 0, e[k + 2] || 0), r = Math.log2((now + eps) / (p + eps)); const v = r / 4 * Math.min(1, Math.sqrt(now / top * gain)); if (v > f[k]) { f[k] = v; let j = k; while (j < k + 2 && e[j] < (p + now) / 3) j++; when[k] = j * hop; } } });
  const out = [], w = Math.round(0.03 * sr / hop); let last = -1e9;
  for (let k = 0; k < n; k++) {
    if (f[k] < 0.03) continue; let best = true; for (let j = Math.max(0, k - w); j <= Math.min(n - 1, k + w); j++) if (f[j] > f[k] || (f[j] === f[k] && j < k)) { best = false; break; } if (!best) continue;
    const c = when[k], from = Math.max(0, c - Math.round(0.006 * sr)), to = Math.min(x.length, c + Math.round(0.012 * sr)); let floor = 0, peak = 0; for (let i = Math.max(0, from - 400); i < from; i++) floor = Math.max(floor, Math.abs(x[i])); for (let i = from; i < to; i++) peak = Math.max(peak, Math.abs(x[i]));
    let i = c; if (peak > floor * 2) { const gate = floor + (peak - floor) * 0.12; i = from; while (i < to && Math.abs(x[i]) <= gate) i++; if (i >= to) i = c; }      // a masked hit stays where its band heard it
    for (let j = i, z = Math.max(1, i - Math.round(0.002 * sr)); j > z; j--) if ((x[j - 1] <= 0) !== (x[j] <= 0) || Math.abs(x[j - 1]) < top * 0.002) { i = j; break; }
    const t = i / sr; const h = { t, s: Math.min(1, f[k]) }; if (t - last < 0.04) { if (h.s <= out.at(-1).s) continue; out.pop(); } last = t; out.push(h);
  }
  hitCache.set(id, out); return out;
}
/** Start points for a kit's way of slicing. */
function slicePoints(kit, a) {
  const dur = a.duration; let p = [];
  if (kit.mode === 'hits') { const thr = 0.03 + 0.9 * Math.pow(1 - kit.amount, 2); p = findHits(kit.asset, a.buffer).filter(h => h.s >= thr); if (p.length > MAXS) p = [...p].sort((x, y) => y.s - x.s).slice(0, MAXS).sort((x, y) => x.t - y.t); p = p.map(h => h.t); if (!p.length || p[0] > 0.03) { const x = mono(a.buffer), z = Math.floor((p[0] ?? dur) * a.buffer.sampleRate) - 200; let m = 0, t = 0; for (let i = 0; i < x.length; i++) { const v = Math.abs(x[i]); t = Math.max(t, v); if (i < z) m = Math.max(m, v); } if (!p.length || m > t * 0.03) p = [0, ...p].slice(0, MAXS); } }
  else { const step = kit.mode === 'beats' ? kit.amount * 60 / kit.bpm : dur / kit.amount; for (let t = 0; t < dur - step * 0.05 && p.length < MAXS; t += step) p.push(t); }
  return p;
}
const cutSlices = (kit, a) => { const p = slicePoints(kit, a), end = kit.mode === 'beats' && p.length ? Math.min(a.duration, p.at(-1) + kit.amount * 60 / kit.bpm) : a.duration; return p.map((t, i) => plainSlice(t, p[i + 1] ?? end)); };

/** Read a list of samples at another speed, to an exact length. */
function resample(x, n) { const out = new Float32Array(n), k = x.length / n; for (let i = 0; i < n; i++) { const p = i * k, j = Math.floor(p), f = p - j, a = x[j - 1] || 0, b = x[j] || 0, c = x[j + 1] || 0, d = x[j + 2] || 0; out[i] = b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); } return out; }
const rendered = new Map();
const sliceKey = (asset, s) => JSON.stringify([asset, s.a, s.b, s.pitch, s.stretch, s.keep, s.rev, s.norm, s.gain, s.fi, s.fo]);
/** A slice with its edits, as { buffer } or, while it is being stretched, { wait: Promise }. */
function renderSlice(asset, s) {
  const key = sliceKey(asset, s), hit = rendered.get(key); if (hit) { rendered.delete(key); rendered.set(key, hit); return hit; }
  const src = M.proj.assetOf(asset)?.buffer; if (!src) return {}; const sr = src.sampleRate, i0 = Math.round(s.a * sr), i1 = Math.max(i0 + 32, Math.min(src.length, Math.round(s.b * sr))), ch = Array.from({ length: src.numberOfChannels }, (_, c) => { const d = src.getChannelData(c).slice(i0, i1); return s.rev ? d.reverse() : d; }), r = {};
  const finish = (q) => {
    const n = q[0].length, g = Math.pow(10, s.gain / 20); let k = g; if (s.norm) { let p = 0; for (const d of q) for (const v of d) p = Math.max(p, Math.abs(v)); if (p > 1e-5) k = g * 0.966 / p; }
    const fi = Math.min(n, Math.round(s.fi * sr)), fo = Math.min(n, Math.round(s.fo * sr)); for (const d of q) { if (k !== 1) for (let i = 0; i < n; i++) d[i] *= k; for (let i = 0; i < fi; i++) d[i] *= i / fi; for (let i = 0; i < fo; i++) d[n - 1 - i] *= i / fo; }
    const b = new AudioBuffer({ length: n, sampleRate: sr, numberOfChannels: q.length }); q.forEach((d, c) => b.copyToChannel(d, c)); r.buffer = b; delete r.wait; return b;
  };
  const len = i1 - i0, time = Math.pow(2, s.stretch), tape = Math.pow(2, -s.pitch / 12);
  if (!s.keep) { // like a record or an old sampler: higher is also shorter. A stretch on top still keeps the new pitch.
    const q = tape === 1 ? ch : ch.map(d => resample(d, Math.max(32, Math.round(len * tape)))); if (Math.abs(time - 1) < 0.002) finish(q); else r.wait = dspJob('vocode', { channels: q, sr, stretch: time, keepFormants: false }).then(o => finish(o.map(d => resample(d, Math.max(32, Math.round(q[0].length * time))))));
  } else if (!s.pitch && Math.abs(time - 1) < 0.002) finish(ch);
  else r.wait = dspJob('vocode', { channels: ch, sr, semis: s.pitch, stretch: time, keepFormants: false }).then(o => finish(o.map(d => resample(d, Math.max(32, Math.round(len * time))))));
  r.wait?.catch(() => rendered.delete(key)); rendered.set(key, r); if (rendered.size > 400) rendered.delete(rendered.keys().next().value); return r;
}
const sliceBuffer = async (kit, s) => { const r = renderSlice(kit.asset, s); return r.buffer || r.wait; };
const made = new Map();
/** A slice as one of the project's sounds. */
async function sliceAsset(kit, i) { const k = sliceKey(kit.asset, kit.slices[i]), old = made.get(k); if (old && M.proj.assetOf(old)) return old; const id = M.proj.addBufferAsset(await sliceBuffer(kit, kit.slices[i]), `${kit.name} ${i + 1}`, { source: 'pan-live' }); made.set(k, id); return id; }

class Pads {
  constructor(ctx, graph) { this.ctx = ctx; this.graph = graph; this.on = []; }
  async hit(kit, i, vel = 0.9) {
    const s = kit?.slices[i]; if (!s) return null; const v = { i, kit: kit.id, up: false }, r = renderSlice(kit.asset, s), b = r.buffer || await r.wait; if (!b || (v.up && kit.gate)) return null; const t = this.ctx.currentTime; if (kit.mono) this.off((x) => x.kit === kit.id); else this.off((x) => x.kit === kit.id && x.i === i);
    v.src = this.ctx.createBufferSource(); v.g = this.ctx.createGain(); v.src.buffer = b; v.g.gain.value = vel * vel * 0.4 + vel * 0.6; v.src.connect(v.g).connect(this.graph.input('pads')); v.at = t; v.len = b.duration; v.src.onended = () => { this.on = this.on.filter(x => x !== v); }; v.src.start(); this.on.push(v); return v;
  }
  off(f = () => true) { const t = this.ctx.currentTime; for (const v of this.on) if (f(v)) { v.g.gain.setTargetAtTime(0, t, 0.004); try { v.src.stop(t + 0.03); } catch { } } this.on = this.on.filter(v => !f(v)); }
  up(kit, i) { if (kit?.gate) this.off((v) => v.kit === kit.id && v.i === i); }
  /** The untouched source, from a point. */
  source(a, from) { this.off((v) => v.i === -1); const v = { i: -1, src: this.ctx.createBufferSource(), g: this.ctx.createGain(), at: this.ctx.currentTime, from, len: a.duration }; v.src.buffer = a.buffer; v.src.connect(v.g).connect(this.graph.input('pads')); v.src.onended = () => { this.on = this.on.filter(x => x !== v); }; v.src.start(0, from); this.on.push(v); }
}

/** All slices, edits included, one after the other in a single sound: what a Pan track needs to play them. */
async function bakeKit(kit) {
  const bufs = await Promise.all(kit.slices.map(s => sliceBuffer(kit, s))), sr = bufs[0].sampleRate, gap = 256, n = bufs.reduce((t, b) => t + b.length + gap, 0), out = new AudioBuffer({ length: n, sampleRate: sr, numberOfChannels: Math.max(...bufs.map(b => b.numberOfChannels)) }), map = []; let at = 0;
  for (const b of bufs) { for (let c = 0; c < out.numberOfChannels; c++) out.copyToChannel(b.getChannelData(Math.min(c, b.numberOfChannels - 1)), c, at); map.push([at / sr, b.duration]); at += b.length + gap; }
  const id = M.proj.addBufferAsset(out, T('slicesOf', { name: kit.name }), { source: 'pan-live' }); return { type: 'plugin', id: ID + ':slices', name: kit.name, p: { asset: id, map, root: ROOT, gate: kit.gate, mono: kit.mono }, source: { asset: id } };      // Pan saves an instrument's source sound
}
/** The Pan instrument. It only plays the finished slices, so exports are ready at once and sound the same. */
function slicePlayer(ctx, out, p) {
  let live = []; const start = (n, vel, t) => {
    const q = p.map?.[n - (p.root ?? ROOT)], b = M.proj.assetOf(p.asset)?.buffer; if (!q || !b) return null; if (p.mono) for (const v of live) if (v.t <= t) v.end(t); const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = b; g.gain.value = vel * vel * 0.4 + vel * 0.6; src.connect(g).connect(out); src.start(t, q[0], q[1]);
    const v = { t, n, stop: t + q[1], end(x) { if (x >= v.stop) return; v.stop = x; g.gain.setTargetAtTime(0, x, 0.004); try { src.stop(x + 0.03); } catch { } } }; live = live.filter(x => x.stop > ctx.currentTime - 1); live.push(v); return v;
  };
  return { noteOn: (n, vel = 0.8, t = ctx.currentTime) => { start(n, vel, t); }, noteOff: (n, t = ctx.currentTime) => { if (p.gate) for (const v of live) if (v.n === n) v.end(t); }, note: (n, vel, t, dur) => { const v = start(n, vel, t); if (!v) return t; if (p.gate) v.end(t + dur); return v.stop + 0.03; }, allOff: () => { for (const v of live) v.end(ctx.currentTime); live = []; } };
}
