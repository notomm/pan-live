// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// The tempo of a sound. Pan's detector and time-stretch run in a worker of our own, because Pan's helper covers the window with a progress box.
let dspWorker = null, dspN = 0; const dspJobs = new Map();
function dspJob(op, args) {
  if (!dspWorker) { dspWorker = new Worker('/static/js/audio/dsp-worker.js'); dspWorker.onmessage = ({ data: d }) => { if (d.progress !== undefined) return; const j = dspJobs.get(d.id); dspJobs.delete(d.id); if (d.error) j?.[1](new Error(d.error)); else j?.[0](d.result); }; dspWorker.onerror = (e) => { for (const j of dspJobs.values()) j[1](new Error(e.message)); dspJobs.clear(); dspWorker = null; }; }
  return new Promise((ok, no) => { const id = ++dspN; dspJobs.set(id, [ok, no]); dspWorker.postMessage({ id, op, args }, args.channels.map(c => c.buffer)); });
}
function detectTempo(buffer) { const n = Math.min(buffer.length, buffer.sampleRate * 90); return dspJob('tempo', { channels: Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i).slice(0, n)), sr: buffer.sampleRate }).catch(() => null); }
/** A loop lasts a whole number of beats, which gives a far more exact tempo than listening. The detector (often off by 2, 1/2, 3/2 or 2/3) only picks between the possible ones. */
function fitLoop(dur, heard, project) {
  const all = [1, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128].map(beats => ({ beats, bpm: beats * 60 / dur })).filter(x => x.bpm >= 70 && x.bpm < 180); if (!all.length) return null;
  const off = (a, b) => Math.abs(Math.log2(a / b)), byProject = all.filter(x => off(x.bpm, project) < 0.02)[0]; if (byProject) return byProject;
  const score = (x) => heard ? Math.min(...[1, 2, 0.5, 1.5, 2 / 3].map((r, i) => off(x.bpm, heard * r) + (i ? 0.02 : 0))) : off(x.bpm, project); return all.sort((a, b) => score(a) - score(b))[0];
}
async function analyse(buffer, project) {
  const dur = buffer.duration, heard = dur > 1.5 ? (await detectTempo(buffer))?.bpm : null, loop = dur <= 40 ? fitLoop(dur, heard, project) : null;
  if (loop) return { bpm: loop.bpm, beats: loop.beats, loop: true };
  const bpm = heard > 0 ? heard : project; return { bpm, beats: dur * bpm / 60, loop: false };
}
/** Where the beats are in a whole song. The detector is only good to 0.1 BPM, which drifts by a beat over a few minutes, so the grid is fitted to every hit in the song. */
async function beatGrid(buffer) {
  const sr = buffer.sampleRate, hop = Math.round(sr / 1000), n = Math.floor(buffer.length / hop), on = new Float32Array(n), x = buffer.getChannelData(0), y = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : x; let lp = 0, env = 0, last = 0; const ms = hop / sr * 1000;
  for (let k = 0; k < n; k++) { let e = 0; for (let i = k * hop, z = i + hop; i < z; i++) { const v = (x[i] + y[i]) / 2; lp += (v - lp) * 0.02; e += lp * lp * 6 + v * v; } env = Math.sqrt(e / hop); on[k] = Math.max(0, env - last); last = Math.max(env, last * 0.985); if (k % 60000 === 0) await new Promise(r => setTimeout(r)); }
  let sum = 0; for (let k = 1, block = 0; k < n - 1; k++) if (on[k] > 0.02 && on[k] >= on[k - 1] && on[k] > on[k + 1] && k > block) { sum += on[k]; block = k + 50; }
  const found = await detectTempo(buffer); if (!found?.bpm) return { bpm: 120, offset: 0 };
  /** Follow the beats from the start and keep correcting the tempo with a straight-line fit. */
  const fit = (bpm, off) => {
    let per = 60000 / bpm / ms, a = off * 1000 / ms, sw = 0, si = 0, st = 0, sii = 0, sit = 0, hit = 0, all = 0;
    for (let i = 0; ; i++) { const t = a + i * per; if (t > n - 40) break; let b = 0, at = 0; for (let k = Math.max(0, Math.round(t - 28)); k <= t + 28; k++) if (on[k] > b) { b = on[k]; at = k; } all++; if (b > 0.02) { const w = b; hit += b; sw += w; si += w * i; st += w * at; sii += w * i * i; sit += w * i * at; if (i >= 8) { const q = sw * sii - si * si; if (q > 0) { per = (sw * sit - si * st) / q; a = (st - per * si) / sw; } } } }
    return { bpm: 60000 / per / ms, offset: a * ms / 1000, score: hit / Math.max(1, all) * hit / Math.max(1e-6, sum) };      // beats should be strong, and few strong hits should be left out
  };
  const list = [1, 2, 0.5, 1.5, 2 / 3, 4 / 3, 0.75].map(r => found.bpm * r).filter(b => b >= 70 && b < 185).map(b => { let best = null; for (let p = 0; p < 4; p++) { const f = fit(b, found.offset + p * 15 / b); if (Math.abs(f.bpm / b - 1) < 0.02 && (!best || f.score > best.score)) best = f; } return best; }).filter(Boolean);
  // half and double tempo can fit about as well: then the one nearest to the middle wins
  const top = Math.max(...list.map(f => f.score)), g = list.filter(f => f.score > top * 0.75).sort((a, b) => Math.abs(Math.log2(a.bpm / 122)) - Math.abs(Math.log2(b.bpm / 122)))[0] || { bpm: found.bpm, offset: found.offset };
  const whole = Math.round(g.bpm); if (Math.abs(g.bpm - whole) < 0.03) { g.bpm = whole; }
  const beat = 60 / g.bpm; g.offset = ((g.offset % beat) + beat) % beat; return { bpm: Math.round(g.bpm * 1000) / 1000, offset: g.offset };
}
/** The song's shape in three colours, 150 columns a second: [low, mid, high] peaks. */
async function colours(buffer) {
  const hop = Math.round(buffer.sampleRate / 150), n = Math.ceil(buffer.length / hop), out = new Uint8Array(n * 3), x = buffer.getChannelData(0), y = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : x; let a = 0, b = 0;
  for (let k = 0; k < n; k++) { let l = 0, m = 0, h = 0; for (let i = k * hop, z = Math.min(x.length, i + hop); i < z; i++) { const v = (x[i] + y[i]) / 2; a += (v - a) * 0.025; b += (v - b) * 0.3; l = Math.max(l, Math.abs(a)); m = Math.max(m, Math.abs(b - a)); h = Math.max(h, Math.abs(v - b)); } out[3 * k] = Math.min(255, l * 300); out[3 * k + 1] = Math.min(255, m * 255); out[3 * k + 2] = Math.min(255, h * 255); if (k % 6000 === 0) await new Promise(r => setTimeout(r)); }
  return out;
}
