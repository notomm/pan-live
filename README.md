<div align="center">

<img src="docs/img/icon.png" width="104" alt="Pan">

# DJ / Live

**Play live, inside Pan.**<br>
Clips and scenes for concerts, two decks for DJ sets, and a quick sampler.

[![License: GPL v3](https://img.shields.io/badge/license-GPL--3.0--or--later-5cbf60?style=flat-square)](LICENSE)
![Version](https://img.shields.io/badge/version-0.9.0-5cbf60?style=flat-square)
![For Pan](https://img.shields.io/badge/for-Pan%201.0.0--beta.9%20or%20newer-555?style=flat-square)
![Languages](https://img.shields.io/badge/languages-English%20·%20Italiano-555?style=flat-square)

<a href="docs/DJ%20Live%20Manual.pdf"><img src="https://img.shields.io/badge/Read-the%20manual-5cbf60?style=for-the-badge" alt="Read the manual"></a>
&nbsp;
<a href="https://github.com/notomm/kitchen-suite"><img src="https://img.shields.io/badge/Get-Kitchen%20Suite-333?style=for-the-badge" alt="Get Kitchen Suite"></a>

<br>

<img src="docs/img/preview.webp" alt="DJ / Live: two decks in sync, and a grid of clips and scenes">

</div>

## Video

https://github.com/user-attachments/assets/bed764a8-7d47-4b59-93d9-65a91733f91b


<br>

> [!NOTE]
> An official plug-in for **Pan**, part of [Kitchen Suite](https://github.com/notomm/kitchen-suite): free, open tools for making
> games. The suite is in open beta, so expect rough edges and please [tell us what breaks](https://github.com/notomm/pan-live/issues).

## What it does

- **Live**: a setlist and a grid of clips and scenes, for concerts and backing tracks.
- **DJ**: two decks and a mixer with sync, key lock, hot cues, loops and effects.
- **Sampler**: cuts a sound into slices, to play on pads or use in your songs and games.
- **MIDI controllers**: link any knob, fader or pad.

| Live | Sampler |
|---|---|
| <img src="docs/img/live.jpg" alt="A grid of clips and scenes"> | <img src="docs/img/sampler.jpg" alt="A loop cut into slices"> |

## Install

1. In Pan, open **Preferences ▸ Plug-ins ▸ Official plug-ins** and choose **Refresh**.
2. Install it, switch it on and reload Pan.

By hand: download `pan-live.zip` from [Releases](../../releases) and choose it with *Install plug-in…*. It needs Pan 1.0.0-beta.9 or newer, which can save a plug-in’s data.

**Manual:** the **?** button in the workspace, or the PDFs in [English](docs/DJ%20Live%20Manual.pdf) and [Italian](docs/DJ%20Live%20Manuale.pdf).

Live only: Pan's Mixer and its exports don't include it. Slices sent from the Sampler to the Mixer or to a kit are exported like any other sound.

## Changing things

The code is in [`plugin/`](plugin): run the commands from there. The manual is in [`docs/`](docs).

- Edit `src/` and `../docs/manual.*.html`, then `node build.mjs` writes `main.js` (Pan installs a single file per plug-in, and the audio thread loads the same file).
- `python ../docs/print.py` prints the PDFs. `python tools/release.py` makes `pan-live.zip` and shows its checksum and registry entry.
- `python test/smoke.py <kitchen-suite folder> [screenshot name]` checks everything inside a real Pan, and `test/stress.py` plays a long set. Both need Playwright.
- It uses some of Pan's own modules (`project`, `layout`, `media`, `kits`, `mixer`, `audio/engine`, `audio/shared`), which are not part of the documented plug-in API.
