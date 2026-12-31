// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// Joins src/ into main.js, because Pan installs a single file per plug-in.   node build.mjs
// The same main.js is also loaded on the audio thread (see audio/clock.js), so src/ must not touch the page outside functions.
import { readFileSync, writeFileSync } from 'node:fs';
const at = (f) => new URL(f, import.meta.url), read = (f) => readFileSync(at(f), 'utf8'), pj = JSON.parse(read('plugin.json')), strip = (s) => s.replace(/^\/\/ SPDX.*\n/gm, '');
const head = { name: pj.name, version: pj.version, author: pj.author, description: pj.description };
const manual = (l) => read(`../docs/manual.${l}.html`).replace(/<!--[\s\S]*?-->|<figure[\s\S]*?<\/figure>/g, '').replace(/\n\s*/g, '\n').trim();
const words = `const WORDS = ${JSON.stringify({ en: JSON.parse(read('src/i18n/en.json')), it: JSON.parse(read('src/i18n/it.json')) })};\nconst MANUAL = ${JSON.stringify({ en: manual('en'), it: manual('it') })};\n`;
writeFileSync(at('main.js'), `// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors\n// SPDX-License-Identifier: GPL-3.0-or-later\n// @pan-plugin ${JSON.stringify(head)}\n// Built from src/ by build.mjs: edit those files, not this one.\n` + words
  + ['state', 'audio/clock', 'audio/deckproc', 'audio/graph', 'audio/session', 'audio/decks', 'audio/tempo', 'audio/sampler', 'midi', 'ui/css', 'ui/view', 'ui/live', 'ui/dj', 'ui/smp', 'main'].map(f => strip(read(`src/${f}.js`))).join('\n'));
