# SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
# SPDX-License-Identifier: GPL-3.0-or-later
"""A long set inside a real Pan: many long songs, key lock on, both decks running.   python stress.py <kitchen-suite folder> [songs] [stems] [minutes per song]"""
import json, os, shutil, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright
suite, here = Path(sys.argv[1]).resolve(), Path(__file__).resolve().parent.parent; songs, stems, mins = [float(x) for x in (sys.argv[2:5] + ["10", "2", "4"][len(sys.argv[2:5]):])]
data, port = Path(tempfile.mkdtemp()), 8794; (data / "plugins").mkdir(); shutil.copy(here / "main.js", data / "plugins/pan-live.js"); (data / "settings.json").write_text(json.dumps({"plugins_enabled": ["pan-live"], "show_start": False, "tour_done": True}))
srv = subprocess.Popen([sys.executable, "pan.py", "serve", "--no-browser", "--port", str(port)], cwd=suite / "apps/pan", env={**os.environ, "PAN_DATA": str(data), "PAN_KITCHEN_UI": str(suite / "packages/suite-core/ui")}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(2)
def rss():
    t = 0
    for p in Path("/proc").glob("[0-9]*"):
        try:
            if b"type=renderer" in (p / "cmdline").read_bytes(): t += int(next(l for l in (p / "status").read_text().splitlines() if l.startswith("VmRSS")).split()[1])
        except (OSError, StopIteration): pass
    return t / 1048576
try:
    with sync_playwright() as pw:
        br = pw.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg = br.new_page(viewport={"width": 1440, "height": 860}); pg.set_default_timeout(280000); errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("crash", lambda: print("CRASH"))
        pg.goto(f"http://127.0.0.1:{port}/"); time.sleep(2); pg.evaluate("document.querySelector('[data-wsid=live]').click()"); t = time.time()
        pg.evaluate("""async ([songs, stems, mins]) => { const P = await import('/static/js/project.js'), sr = 44100, n = Math.round(mins * 60 * sr), ids = []; for (let g = 0; g < songs; g++) { const row = [], bpm = 96 + g * 5; for (let q = 0; q < stems; q++) { const b = new AudioBuffer({ length: n, sampleRate: sr, numberOfChannels: 2 }); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let k = 0; ; k++) { const s = Math.round(k * 60 / bpm * sr); if (s >= n) break; for (let i = 0; i < 2500 && s + i < n; i++) d[s + i] = Math.sin(2 * Math.PI * (q ? 700 : 90) * i / sr) * Math.exp(-i / 500) * .4; } } row.push(P.addBufferAsset(b, `Song ${g + 1} stem ${q + 1}`)); } ids.push([bpm, row]); }
          const L = panLive, p = L.view.pages.live; for (const [g, [bpm, row]] of ids.entries()) { if (g) p.addSong(); const f = (s) => { const G = s.songs.at(-1); G.bpm = bpm * 1.03; G.scenes = G.scenes.slice(0, 1); G.scenes[0].after = 4; row.forEach((id, i) => { if (!s.channels[i]) s.channels.push(P.newTrack('Stem ' + (i + 1), i)); s.clips[s.channels[i].id + ':' + G.scenes[0].id] = { asset: id, name: 'x', bpm, beats: mins * bpm, loop: false, gain: 0 }; }); }; L.quiet(f); }
          L.quiet(s => { s.dj.crate = [0, 1].map(i => ({ id: 't' + i, asset: ids[i][1][0], name: 'T' + i, bpm: ids[i][0], offset: 0, dur: mins * 60, cue: 0, hot: [] })); s.dj.decks[0].track = 't0'; s.dj.decks[1].track = 't1'; s.dj.decks[0].pitch = 4; s.dj.decks[1].sync = true; }); p.choose(L.seen.songs[0].id); }""", [songs, stems, mins])
        print(f"project ready in {time.time() - t:.0f} s, {songs * stems * mins * 60 * 44100 * 8 / 1e9:.1f} GB of audio, renderer {rss():.1f} GB")
        r = pg.evaluate("""async () => { const L = panLive, W = (s) => new Promise(r => setTimeout(r, s * 1000)); await L.audio(); await L.stock(); L.decks.d.forEach(d => d.play(true)); const { engine: E } = await import('/static/js/audio/shared.js'), n = new AudioWorkletNode(E.ctx, 'pan-recorder', { numberOfInputs: 1, numberOfOutputs: 1 }); let last = null, holes = 0; n.port.onmessage = ({ data: d }) => { if (last !== null && Math.abs(d.t - last - d.data[0].length / 44100) > .001) holes++; last = d.t; }; E.out.connect(n); n.connect(E.ctx.destination);
          let gap = 0, slow = 0, frames = 0, prev = performance.now(), run = true; const f = (t) => { const g = t - prev; prev = t; frames++; gap = Math.max(gap, g); if (g > 50) slow++; if (run) requestAnimationFrame(f); }; requestAnimationFrame(f); const c0 = E.ctx.currentTime, w0 = performance.now(), kinds = {}, late = []; let sc = null; await L.go();
          while (L.session.running && performance.now() - w0 < 200000) { await W(.05); const s = L.session.scene; if (s && s.id !== sc) { sc = s.id; for (const v of L.session.on.values()) { kinds[v.src.constructor.name] = (kinds[v.src.constructor.name] || 0) + 1; late.push(Math.abs(v.at - L.session.clock.timeAt(v.beat)) * 1000); } } } run = false; const wall = (performance.now() - w0) / 1000, song = E.ctx.currentTime - c0; L.decks.d.forEach(d => d.play(false)); return { wall, drift: (song - wall) * 1000, holes, frames, gap, slow, kinds, late: Math.max(...late), sync: null }; }""")
        print(f"played {r['wall']:.0f} s: clock vs wall {r['drift']:.0f} ms, holes in the audio {r['holes']}, {r['frames'] / r['wall']:.0f} frames/s, longest frame {r['gap']:.0f} ms, over 50 ms: {r['slow']}, clips {r['kinds']}, latest start {r['late']:.2f} ms, renderer {rss():.1f} GB")
        # Playwright copies every request it sees, which a save this big does not survive, so only Pan's packing is measured here
        r = pg.evaluate("""async () => { const P = await import('/static/js/project.js'); let gap = 0, prev = performance.now(), run = true; const f = (t) => { gap = Math.max(gap, t - prev); prev = t; if (run) requestAnimationFrame(f); }; requestAnimationFrame(f); const t = performance.now(), z = await P.toZip(); await new Promise(r => setTimeout(r, 200)); run = false; return [z.length / 1e9, (performance.now() - t) / 1000, gap]; }"""); print(f"packing the project: {r[0]:.2f} GB in {r[1]:.1f} s, screen frozen for {r[2] / 1000:.1f} s, renderer {rss():.1f} GB"); print("errors:", errs[:3]); br.close()
finally:
    srv.terminate(); shutil.rmtree(data, ignore_errors=True)
