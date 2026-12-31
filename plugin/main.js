// SPDX-FileCopyrightText: 2026 the Kitchen Suite contributors
// SPDX-License-Identifier: GPL-3.0-or-later
// @pan-plugin {"name":"DJ / Live","version":"0.9.0","author":"The Kitchen Suite contributors","description":"A workspace for playing live, with three views: Live, a grid of clips and scenes with a setlist for concerts and backing tracks; DJ, two decks and a mixer with sync, key lock, hot cues, loops and effects; and Sampler, which cuts any sound into slices to play on pads or send to Pan's tracks and kits. Works with MIDI controllers. Live only: exports include just what you send to Pan's Mixer or a kit."}
// Built from src/ by build.mjs: edit those files, not this one.
const WORDS = {"en":{"tab":"DJ / Live","tabDesc":"Play live: clips and scenes for a concert, two decks and a mixer, or a sampler","live":"Live","dj":"DJ","liveTip":"Clips, scenes and the setlist (Tab switches)","djTip":"Two decks and a mixer (Tab switches)","start":"Start","stop":"Stop","startTip":"Start or stop everything (Space)","tempo":"Tempo","tempoTip":"Speed of this song, in beats per minute.","tap":"Tap","tapTip":"Click in time with the music, at least four times, to set the tempo","quant":"Start on","quantTip":"When you launch a clip or a scene, it waits for this point so it stays in time","q0":"Right away","q1":"Next beat","q4":"Next bar","q8":"2 bars","q16":"4 bars","fade":"Fade out","fadeTip":"Fade everything to silence in {n} seconds, then stop (F)","fadeTime":"Length of the fade-out","rows":"Rows","cols":"Columns","toAbleton":"Laid out like Logic's Live Loops. Click for tracks in columns, like Ableton Live","toLogic":"Laid out like Ableton Live. Click for tracks in rows, like Logic's Live Loops","master":"Master","vol":"Volume. Double-click for 0 dB.","mute":"Mute","solo":"Solo: hear only this channel","stopCh":"Stop this channel in time","setlist":"Setlist","song":"Song {n}","songTip":"Click to see its scenes, double-click to rename it or set its tempo, drag to reorder. Drop its stems here.","addSong":"Add song","songTitle":"Song","songEdit":"Name and tempo…","up":"Move up","down":"Move down","delSong":"Delete song","nextUp":"Play next","goTip":"Launch the next scene (Enter, or Page Down on a page-turner pedal)","setEnd":"End of the set","sceneTip":"Launch this scene: all its clips start together, and channels with nothing here stop","addScene":"Add a scene","followTip":"What happens after this scene","stay":"Keep playing until I launch something","whenEnds":"When its clips end","afterBar":"After 1 bar","afterBars":"After {n} bars","otherBars":"After other bars…","barsField":"Bars","thenNext":"Then go to the next scene","thenStop":"Then stop","toNext":"next","toStop":"stop","renameScene":"Rename scene…","dupScene":"Duplicate scene","delScene":"Delete scene","emptyTitle":"Drop your loops or stems here","empty":"Each sound becomes a track, and sounds dropped together start together. You can drag from Files, Kits, Library or your computer.","choose":"Choose files…","add":"Add sounds","emptyCell":"Click to choose a sound, or drop one here","pad":"{name}: click to start it in time, drag to move it (Alt to copy), right-click for tempo and loop","beats":"{n} beats","beatsNow":"{bpm} BPM","setBpm":"Tempo of this sound…","bpmField":"Tempo (BPM)","ok":"Set","double":"Tempo × 2","half":"Tempo ÷ 2","up32":"Tempo × 3/2","down32":"Tempo × 2/3","songTempo":"Use its tempo for the song","loop":"Loop","gain":"Clip volume…","delClip":"Remove clip","rename":"Rename…","name":"Name","remove":"Remove this track","liveOn":"Stop Live","liveOnTip":"Clips from the Live view are playing. Click to stop them.","quantize":"Quantize","quantizeTip":"Cues, loops and jumps stay on the beat","deck":"Deck {n}","deckShort":"Deck {n}","noTrack":"No track","noTrackHint":"Drop one here or load it from the list below","deckBusy":"Deck {n} is playing. Stop it before loading another track.","overview":"The whole song. Click to jump there.","waveTip":"Drag to scratch or find a point, wheel to zoom","jog":"Jog wheel: drag the middle to scratch, drag the edge or use the wheel to nudge","hotTip":"Hot cue: click to set it, click again to jump there. Right-click or Shift+click clears it.","syncTip":"Match the other deck's tempo and beat, or the Live view's when only that is playing","pitchTip":"Tempo: down is faster, as on club players. Double-click for the original speed.","rangeTip":"Range of the tempo fader","cueTip":"Cue: goes back to the cue point and stops. When stopped, sets it here, or plays from it while you hold","playTip":"Play or pause","loopTip":"Loop {n} beats. Click again to leave the loop.","halve":"Halve the loop","twice":"Double the loop","jumpBack":"Jump back 4 beats","jumpOn":"Jump ahead 4 beats","mixer":"Mixer","trim":"Trim","trimTip":"Trim: level the two songs before mixing","eqTip":"Drag to cut or boost this band. All the way down removes it.","killTip":"Kill: remove this band, click again to bring it back","filter":"Filter","filterTip":"Left removes the highs, right removes the lows, middle is off","listenTip":"Hear this deck in the headphones before you bring it in","chFader":"Channel volume","echo":"Echo","echoTip":"Echo in time with the song. It keeps ringing when you close the fader.","reverb":"Reverb","reverbTip":"A big room around this deck","xfTip":"Crossfader (← →). Double-click for the middle.","cutOff":"Smooth","cutOn":"Sharp","cutTip":"Crossfader curve: smooth for mixing, sharp for scratching","crate":"Tracks","addTracks":"Add tracks","title":"Title","time":"Time","load":"Load","loadTo":"Load on deck {n}","crateEmpty":"Drop songs here. Pan finds their tempo and beats.","finding":"Finding the beats of {n}…","beatHere":"Put beat 1 here","eject":"Unload","delTrack":"Remove from the list","phones":"Headphone cue","cueOff":"Off","cueSplit":"Split cable: left ear = cue, right = master","cueFour":"Outputs 3 and 4 of this audio device","cueFourNo":"Outputs 3 and 4 (this device has {n} outputs)","splitNote":"Use a DJ splitter cable: the speakers get the right side, your headphones the left. Both are mono.","old":"This version of Pan can't save live sets: the sounds you add here would be missing when you open the project again. Update Pan first.","changed":"DJ / Live doesn't work with this version of Pan. Your projects are not affected.","liveStatus":"Live · Space start or stop · Enter next scene · F fade out · arrows choose a scene · Tab DJ view","djStatus":"DJ · Q W E play, cue, sync deck 1 · P O I deck 2 · 1-4 and 7-0 hot cues · ← → crossfader · Tab Live view","smp":"Sampler","smpTip":"Cut a sound into slices and play them on pads (Tab switches)","smpStatus":"Sampler · Z to V, A to F, Q to R, 1 to 4 play the pads · Space hear the whole sound · ← → choose a slice · Delete join it to the one before · Tab next view","smpEmptyT":"Drop a sound to slice it","smpEmpty":"A drum loop, a stem or a whole song. Pan finds where each hit starts and puts the slices on pads, ready to play.","cutBy":"Cut at","hits":"Hits","beatsMode":"Beats","equal":"Equal parts","sens":"Sensitivity: to the right finds softer hits too","every":"Length of each slice","nBeats":"{n} beats","oneBeat":"1 beat","parts":"{n} parts","kitBpm":"Tempo of this sound. Slices cut at beats follow it.","waveSmp":"Click a slice to hear it. Drag a marker to move it (Alt: without snapping), double-click to add one, wheel to zoom, Shift+wheel to scroll.","kits":"Sliced sounds","kitName":"Rename…","kitDel":"Remove from the sampler","newKit":"Slice another sound…","gate":"Hold","gateTip":"Slices play only while you hold the pad. Off: they play to the end.","cutSelf":"One at a time","cutSelfTip":"A new slice stops the one before, which keeps a chopped loop clean","bank":"Pads {a} to {b}","slice":"Slice {n} of {m}","padTip":"Slice {n}. Click to play it (key {k}, MIDI note {note})","allSl":"Change all slices","allTip":"What you change here is applied to every slice","pitch":"Pitch","pitchK":"Pitch, in semitones","stretch":"Length","stretchK":"Time-stretch: change the length without changing the pitch","gainS":"Volume","gainK":"Volume of the slice","fadeIn":"Fade in","fadeInK":"Fade in: how gradually the slice starts","fadeOut":"Fade out","fadeOutK":"Fade out: how gradually the slice ends","rev":"Reverse","revTip":"Play the slice backwards","norm":"Normalize","normTip":"Bring the slice to full level","keepLen":"Pitch keeps length","keepTip":"Off: higher is also shorter, like a record or an old sampler. Often better for drums.","fit":"Fit to the song's tempo","fitTip":"Stretch all slices from {a} to {b} BPM, the tempo of the current song in Live","resetS":"Reset edits","zoomTo":"Zoom to the slice","zoomAll":"Show the whole sound","addHere":"Cut here","join":"Join to the slice before","dropFirst":"Remove this slice","sendTo":"Send to","toMidi":"Pan's Mixer: MIDI track that plays the slices","toClips":"Pan's Mixer: audio clips on one track","toOne":"Pan's Mixer: only this slice","toKit":"Open kit: all slices, for games","toKitOne":"Open kit: only this slice","toLive":"Live: this slice as a clip","sentMidi":"Added to the Mixer. Open its notes in the MIDI workspace to rearrange the slices.","sentClips":"Added to the Mixer as {n} clips","stretching":"Preparing the slices…","slicesOf":"{name} slices","slicesInst":"Slices (made in DJ / Live)","sliceIt":"Slice it in the Sampler","tooFew":"No hits found: try a higher sensitivity, or cut at beats","lock":"Key lock","lockLive":"Clips keep their pitch when the tempo changes. Applies from the next launch.","lockTip":"Key lock: the pitch stays the same when you change the tempo","help":"How to use DJ / Live","close":"Close","midiTip":"Link the controls to your MIDI controller","midiClear":"Remove all links","midiDone":"Done","midiNone":"No MIDI controller found. Connect one and it will appear here.","midiPick":"Click a control, then move a knob or press a pad on your controller. Right-click a control to remove its link.","midiMove":"{name}: now move a knob or press a pad on your controller","midiIs":"{name}: linked to {what}","mCC":"knob {n} (channel {ch})","mNote":"note {n} (channel {ch})","mBend":"pitch wheel (channel {ch})"},"it":{"tab":"DJ / Live","tabDesc":"Suona dal vivo: clip e scene per un concerto, due deck e un mixer, o un sampler","live":"Live","dj":"DJ","liveTip":"Clip, scene e scaletta (Tab per cambiare)","djTip":"Due deck e un mixer (Tab per cambiare)","start":"Avvia","stop":"Ferma","startTip":"Avvia o ferma tutto (Spazio)","tempo":"Tempo","tempoTip":"Velocità di questo brano, in battiti al minuto.","tap":"Tap","tapTip":"Clicca a tempo con la musica, almeno quattro volte, per impostare il tempo","quant":"Parti","quantTip":"Quando lanci una clip o una scena, aspetta questo punto per restare a tempo","q0":"Subito","q1":"Al prossimo beat","q4":"Alla prossima battuta","q8":"Ogni 2 battute","q16":"Ogni 4 battute","fade":"Sfuma","fadeTip":"Sfuma tutto fino al silenzio in {n} secondi, poi ferma (F)","fadeTime":"Durata della sfumatura","rows":"Righe","cols":"Colonne","toAbleton":"Disposto come i Live Loops di Logic. Clicca per le tracce in colonne, come Ableton Live","toLogic":"Disposto come Ableton Live. Clicca per le tracce in righe, come i Live Loops di Logic","master":"Master","vol":"Volume. Doppio clic per 0 dB.","mute":"Muto","solo":"Solo: ascolta soltanto questo canale","stopCh":"Ferma questo canale a tempo","setlist":"Scaletta","song":"Brano {n}","songTip":"Clicca per vedere le sue scene, doppio clic per nome e tempo, trascina per riordinare. Trascina qui i suoi stem.","addSong":"Aggiungi brano","songTitle":"Brano","songEdit":"Nome e tempo…","up":"Sposta su","down":"Sposta giù","delSong":"Elimina brano","nextUp":"Prossima","goTip":"Lancia la prossima scena (Invio, o Pag giù su un pedale voltapagina)","setEnd":"Fine della scaletta","sceneTip":"Lancia questa scena: le sue clip partono insieme e i canali senza clip qui si fermano","addScene":"Aggiungi una scena","followTip":"Cosa succede dopo questa scena","stay":"Continua finché non lancio altro","whenEnds":"Quando le clip finiscono","afterBar":"Dopo 1 battuta","afterBars":"Dopo {n} battute","otherBars":"Dopo altre battute…","barsField":"Battute","thenNext":"Poi vai alla scena successiva","thenStop":"Poi ferma","toNext":"successiva","toStop":"stop","renameScene":"Rinomina scena…","dupScene":"Duplica scena","delScene":"Elimina scena","emptyTitle":"Trascina qui loop o stem","empty":"Ogni suono diventa una traccia, e i suoni trascinati insieme partono insieme. Puoi trascinare da File, Kit, Libreria o dal computer.","choose":"Scegli i file…","add":"Aggiungi suoni","emptyCell":"Clicca per scegliere un suono, o trascinane uno qui","pad":"{name}: clicca per avviarlo a tempo, trascina per spostarlo (Alt per copiare), clic destro per tempo e loop","beats":"{n} beat","beatsNow":"{bpm} BPM","setBpm":"Tempo di questo suono…","bpmField":"Tempo (BPM)","ok":"Imposta","double":"Tempo × 2","half":"Tempo ÷ 2","up32":"Tempo × 3/2","down32":"Tempo × 2/3","songTempo":"Usa il suo tempo per il brano","loop":"Loop","gain":"Volume della clip…","delClip":"Rimuovi clip","rename":"Rinomina…","name":"Nome","remove":"Rimuovi questa traccia","liveOn":"Ferma Live","liveOnTip":"Le clip della vista Live stanno suonando. Clicca per fermarle.","quantize":"Quantizza","quantizeTip":"Cue, loop e salti restano sul beat","deck":"Deck {n}","deckShort":"Deck {n}","noTrack":"Nessuna traccia","noTrackHint":"Trascinane una qui o caricala dalla lista sotto","deckBusy":"Il deck {n} sta suonando. Fermalo prima di caricare un'altra traccia.","overview":"Tutta la canzone. Clicca per saltare lì.","waveTip":"Trascina per fare scratch o cercare un punto, rotella per lo zoom","jog":"Jog wheel: trascina il centro per lo scratch, il bordo o la rotella per spingere","hotTip":"Hot cue: clicca per impostarlo, clicca di nuovo per saltarci. Clic destro o Maiusc+clic lo cancella.","syncTip":"Segui tempo e beat dell'altro deck, o della vista Live se suona solo quella","pitchTip":"Tempo: giù è più veloce, come sui player da club. Doppio clic per la velocità originale.","rangeTip":"Escursione del fader del tempo","cueTip":"Cue: torna al punto di cue e si ferma. Da fermo lo imposta qui, o suona da lì finché tieni premuto","playTip":"Play o pausa","loopTip":"Loop di {n} beat. Clicca di nuovo per uscire.","halve":"Dimezza il loop","twice":"Raddoppia il loop","jumpBack":"Salta indietro di 4 beat","jumpOn":"Salta avanti di 4 beat","mixer":"Mixer","trim":"Trim","trimTip":"Trim: pareggia il volume dei due brani prima di mixare","eqTip":"Trascina per tagliare o alzare questa banda. Tutto giù la elimina.","killTip":"Kill: elimina questa banda, clicca di nuovo per farla tornare","filter":"Filtro","filterTip":"A sinistra toglie gli alti, a destra i bassi, al centro è spento","listenTip":"Ascolta questo deck in cuffia prima di farlo entrare","chFader":"Volume del canale","echo":"Eco","echoTip":"Eco a tempo con il brano. Continua anche quando chiudi il fader.","reverb":"Riverbero","reverbTip":"Una grande stanza attorno a questo deck","xfTip":"Crossfader (← →). Doppio clic per il centro.","cutOff":"Morbido","cutOn":"Netto","cutTip":"Curva del crossfader: morbida per mixare, netta per lo scratch","crate":"Tracce","addTracks":"Aggiungi tracce","title":"Titolo","time":"Durata","load":"Carica","loadTo":"Carica sul deck {n}","crateEmpty":"Trascina qui i brani. Pan ne trova tempo e beat.","finding":"Cerco i beat di {n}…","beatHere":"Metti il beat 1 qui","eject":"Togli dal deck","delTrack":"Rimuovi dalla lista","phones":"Preascolto in cuffia","cueOff":"Spento","cueSplit":"Cavo sdoppiato: sinistra = cuffia, destra = master","cueFour":"Uscite 3 e 4 di questo dispositivo audio","cueFourNo":"Uscite 3 e 4 (questo dispositivo ha {n} uscite)","splitNote":"Usa un cavo splitter da DJ: alle casse va il lato destro, alle cuffie il sinistro. Entrambi sono mono.","old":"Questa versione di Pan non può salvare i set live: i suoni aggiunti qui mancherebbero alla riapertura del progetto. Aggiorna prima Pan.","changed":"DJ / Live non funziona con questa versione di Pan. I tuoi progetti non sono toccati.","liveStatus":"Live · Spazio avvia o ferma · Invio prossima scena · F sfuma · frecce per scegliere la scena · Tab vista DJ","djStatus":"DJ · Q W E play, cue, sync deck 1 · P O I deck 2 · 1-4 e 7-0 hot cue · ← → crossfader · Tab vista Live","smp":"Sampler","smpTip":"Taglia un suono a fette e suonale sui pad (Tab per cambiare)","smpStatus":"Sampler · da Z a V, da A a F, da Q a R, da 1 a 4 suonano i pad · Spazio ascolta tutto il suono · ← → scegli una fetta · Canc uniscila alla precedente · Tab vista successiva","smpEmptyT":"Trascina un suono per tagliarlo","smpEmpty":"Un loop di batteria, uno stem o un brano intero. Pan trova l'inizio di ogni colpo e mette le fette sui pad, pronte da suonare.","cutBy":"Taglia","hits":"Ai colpi","beatsMode":"Ai beat","equal":"In parti uguali","sens":"Sensibilità: a destra trova anche i colpi più deboli","every":"Lunghezza di ogni fetta","nBeats":"{n} beat","oneBeat":"1 beat","parts":"{n} parti","kitBpm":"Tempo di questo suono. Le fette tagliate ai beat lo seguono.","waveSmp":"Clicca una fetta per ascoltarla. Trascina un marker per spostarlo (Alt: senza aggancio), doppio clic per aggiungerne uno, rotella per lo zoom, Maiusc+rotella per scorrere.","kits":"Suoni tagliati","kitName":"Rinomina…","kitDel":"Rimuovi dal sampler","newKit":"Taglia un altro suono…","gate":"Tieni premuto","gateTip":"Le fette suonano solo finché tieni premuto il pad. Spento: suonano fino alla fine.","cutSelf":"Una alla volta","cutSelfTip":"Una nuova fetta ferma la precedente, così un loop tagliato resta pulito","bank":"Pad da {a} a {b}","slice":"Fetta {n} di {m}","padTip":"Fetta {n}. Clicca per suonarla (tasto {k}, nota MIDI {note})","allSl":"Modifica tutte le fette","allTip":"Quello che cambi qui vale per ogni fetta","pitch":"Tono","pitchK":"Tono, in semitoni","stretch":"Durata","stretchK":"Time-stretch: cambia la durata senza cambiare il tono","gainS":"Volume","gainK":"Volume della fetta","fadeIn":"Entrata","fadeInK":"Entrata: quanto gradualmente inizia la fetta","fadeOut":"Uscita","fadeOutK":"Uscita: quanto gradualmente finisce la fetta","rev":"Inverti","revTip":"Suona la fetta al contrario","norm":"Normalizza","normTip":"Porta la fetta al livello massimo","keepLen":"Tono senza cambiare durata","keepTip":"Spento: più acuto è anche più corto, come un disco o un vecchio sampler. Spesso meglio per la batteria.","fit":"Adatta al tempo del brano","fitTip":"Adatta tutte le fette da {a} a {b} BPM, il tempo del brano attuale in Live","resetS":"Azzera modifiche","zoomTo":"Zoom sulla fetta","zoomAll":"Mostra tutto il suono","addHere":"Taglia qui","join":"Unisci alla fetta precedente","dropFirst":"Rimuovi questa fetta","sendTo":"Invia a","toMidi":"Mixer di Pan: traccia MIDI che suona le fette","toClips":"Mixer di Pan: clip audio su una traccia","toOne":"Mixer di Pan: solo questa fetta","toKit":"Kit aperto: tutte le fette, per i giochi","toKitOne":"Kit aperto: solo questa fetta","toLive":"Live: questa fetta come clip","sentMidi":"Aggiunto al Mixer. Apri le note nello spazio MIDI per riordinare le fette.","sentClips":"Aggiunto al Mixer come {n} clip","stretching":"Preparo le fette…","slicesOf":"{name} fette","slicesInst":"Fette (create in DJ / Live)","sliceIt":"Taglialo nel Sampler","tooFew":"Nessun colpo trovato: prova una sensibilità più alta o taglia ai beat","lock":"Blocca tono","lockLive":"Le clip mantengono il tono quando cambia il tempo. Vale dal prossimo lancio.","lockTip":"Blocca tono: l'intonazione non cambia quando cambi il tempo","help":"Come si usa DJ / Live","close":"Chiudi","midiTip":"Collega i controlli al tuo controller MIDI","midiClear":"Rimuovi tutti i collegamenti","midiDone":"Fatto","midiNone":"Nessun controller MIDI trovato. Collegane uno e comparirà qui.","midiPick":"Clicca un controllo, poi muovi una manopola o premi un pad del tuo controller. Clic destro su un controllo per rimuovere il collegamento.","midiMove":"{name}: ora muovi una manopola o premi un pad del tuo controller","midiIs":"{name}: collegato a {what}","mCC":"manopola {n} (canale {ch})","mNote":"nota {n} (canale {ch})","mBend":"rotella pitch (canale {ch})"}};
const MANUAL = {"en":"<h1>DJ / Live for Pan</h1>\n<p>A workspace for playing live. It has three views of the same set: <a href=\"#live\">Live</a> for concerts and backing tracks, <a href=\"#dj\">DJ</a> for mixing songs, and <a href=\"#sampler\">Sampler</a> for cutting sounds into slices. They can all play at once. Switch with the tabs at the top left, or with <kbd>Tab</kbd>.</p>\n<h2 id=\"live\">Live</h2>\n<p>A <b>track</b> plays one clip at a time. A <b>scene</b> is a set of clips that start together, like the verse or the chorus. A <b>song</b> has its own scenes and tempo, and the songs make the <b>setlist</b>.</p>\n<h3>Prepare a concert</h3>\n<ol><li>Click <b>Add song</b> for each song. Double-click a song to name it and set its tempo; drag songs to reorder them.</li>\n<li>Drop all the stems of a song together on its name. They line up on one track each and start together.</li>\n<li>Click the line under the scene's name and choose <b>When its clips end</b>, then <b>go to the next scene</b> to run into the next song, or <b>stop</b> to talk to the audience.</li>\n<li>On stage, press <kbd>Enter</kbd> (or a page-turner pedal) to start what <b>Play next</b> shows.</li></ol>\n<h3>Play with loops</h3>\n<p>Click a clip or a scene to launch it. It waits for the point you choose in the menu next to <b>Tap</b> (normally the next bar), so it is always in time. Launching a scene stops the tracks that have nothing in it. Drag clips to move them, with <kbd>Alt</kbd> to copy. If Pan read a loop's tempo wrong, right-click it.</p>\n<p><b>Rows</b> puts tracks in rows, like Logic's Live Loops. Click it for <b>Columns</b>, like Ableton Live. <b>Key lock</b> keeps the pitch when you change the tempo; it applies from the next launch.</p>\n<table><tr><th>Key</th><th>What it does</th></tr><tr><td><kbd>Space</kbd></td><td>Start or stop everything</td></tr><tr><td><kbd>Enter</kbd> or <kbd>Page Down</kbd></td><td>Launch the next scene</td></tr><tr><td>Arrows, <kbd>Page Up</kbd></td><td>Choose a scene</td></tr><tr><td><kbd>F</kbd></td><td>Fade out, then stop</td></tr><tr><td><kbd>Backspace</kbd></td><td>Stop the clips in time</td></tr></table>\n<h2 id=\"dj\">DJ</h2>\n<p>Add songs to the list at the bottom, or drop them on a deck. Pan finds the tempo and the beats of the whole song. If they are wrong, right-click the song: change the tempo, or stop the deck on a beat and choose <b>Put beat 1 here</b>.</p>\n<h3>Your first mix</h3>\n<ol><li>Load a song on each deck and play deck 1.</li><li>Press <b>SYNC</b> on deck 2, move the crossfader to the left, then play deck 2. It starts on the beat.</li><li>Turn <b>LOW</b> down on deck 2, bring the crossfader to the middle, then swap the basses: LOW up on deck 2, down on deck 1.</li><li>Finish the crossfade.</li></ol>\n<h3>The controls</h3>\n<table><tr><td><b>CUE</b></td><td>While playing: back to the cue point and stop. When stopped: sets the cue here, or plays from it while you hold.</td></tr><tr><td><b>Pads 1 to 8</b></td><td>Hot cues. Click an empty one to set it, click again to jump there. Right-click clears it.</td></tr><tr><td><b>Jog wheel</b></td><td>Drag the middle to scratch, the edge to nudge.</td></tr><tr><td><b>½ to 16</b></td><td>Loop that many beats. Click again to leave.</td></tr><tr><td><b>SYNC</b></td><td>Follows the other deck, or the Live view when only that is playing.</td></tr><tr><td><b>KEY</b></td><td>Key lock: the tempo fader doesn't change the pitch.</td></tr><tr><td><b>HI, MID, LOW</b></td><td>Turn a knob all the way down, or click its button, to remove that band.</td></tr><tr><td><b>Filter</b></td><td>Left cuts the highs, right cuts the lows.</td></tr><tr><td><b>Quantize</b></td><td>Cues, loops and jumps stay on the beat.</td></tr></table>\n<h3>Headphones</h3>\n<p>The headphones button at the top chooses where you listen before bringing a song in. <b>Split cable</b> works on any computer with a DJ splitter cable: left is your headphones, right is the speakers, both in mono. <b>Outputs 3 and 4</b> needs an audio interface with four outputs. Then press the headphones button of a deck.</p>\n<table><tr><th>Key</th><th>Deck 1</th><th>Deck 2</th></tr><tr><td>Play, cue, sync</td><td><kbd>Q</kbd> <kbd>W</kbd> <kbd>E</kbd></td><td><kbd>P</kbd> <kbd>O</kbd> <kbd>I</kbd></td></tr><tr><td>Hot cues 1 to 4</td><td><kbd>1</kbd> to <kbd>4</kbd></td><td><kbd>7</kbd> to <kbd>0</kbd></td></tr><tr><td>Crossfader</td><td><kbd>←</kbd></td><td><kbd>→</kbd></td></tr></table>\n<h2 id=\"sampler\">Sampler</h2>\n<p>Drop a sound and Pan cuts it where each hit starts. <b>Cut at</b> can also use beats or equal parts. Drag a marker to move it, double-click to add one, and press <kbd>Delete</kbd> to join a slice to the one before. Drag the dotted line at the end of a slice to trim it.</p>\n<p>Play the slices with the mouse, the keyboard (from <kbd>Z</kbd> up to <kbd>4</kbd>, in the shape of the pads) or a MIDI controller, from note 36 up. Each slice has its own pitch, length, volume and fades, and can be reversed or normalized. Turn off <b>Pitch keeps length</b> for the sound of an old sampler, often better on drums.</p>\n<h3>Send slices to your music and games</h3>\n<table><tr><td><b>MIDI track</b></td><td>Plays the slices in Pan's Mixer, at the project's tempo. Move its notes to make a new beat. It needs this plug-in.</td></tr><tr><td><b>Audio clips</b></td><td>The same slices as ordinary clips. They work without the plug-in.</td></tr><tr><td><b>Open kit</b></td><td>To export them for a game.</td></tr><tr><td><b>Live</b></td><td>One slice as a clip.</td></tr></table>\n<p>Sending makes a finished copy: later edits in the Sampler don't change it.</p>\n<h2 id=\"midi\">MIDI controllers</h2>\n<ol><li>Connect the controller and click <b>MIDI</b> at the top.</li><li>Click a control on the screen, then move a knob or press a pad on the controller.</li><li>Do the same for the others, then click <b>Done</b>.</li></ol>\n<p>The links work in every project. Tracks and scenes are linked by their place, so \"first scene\" stays the first scene in every song. Knobs and faders wait until they reach the value on the screen, so nothing jumps. Right-click a control in learn mode to remove its link.</p>\n<h2 id=\"stage\">Before going on stage</h2>\n<ul><li><b>Save the project.</b> Pan doesn't autosave while something plays, because that would freeze the screen for a moment; it does so after you stop.</li>\n<li><b>Check the memory.</b> Pan keeps every song open: about 20 MB per minute for each stereo file, and up to twice that while playing. Ten songs of four minutes with two stems each used about 2.4 GB. If a set is too big, mix the stems you don't need to control into one file.</li>\n<li><b>Use MP3 or FLAC for long songs.</b> They play the same, and saving is much faster than with WAV.</li>\n<li><b>Try the whole set once</b> on the computer and audio interface you will use.</li></ul>\n<h2 id=\"good\">Good to know</h2>\n<ul><li>While something plays, faders, mutes, tempo and cues are not undo steps. Undo works for them when everything is stopped.</li><li>The music keeps playing when you open another tab of Pan. A dot on the DJ / Live tab shows it.</li><li>It has its own mixer: Pan's Mixer and its exports don't include it.</li><li>VST plug-ins can't run live, because Pan renders them first.</li><li>Without the plug-in, the project opens in the Mixer and the live set stays in the file.</li></ul>","it":"<h1>DJ / Live per Pan</h1>\n<p>Uno spazio di lavoro per suonare dal vivo. Ha tre viste dello stesso set: <a href=\"#live\">Live</a> per concerti e basi, <a href=\"#dj\">DJ</a> per mixare brani e <a href=\"#sampler\">Sampler</a> per tagliare i suoni a fette. Possono suonare tutte insieme. Si cambia con le schede in alto a sinistra o con <kbd>Tab</kbd>.</p>\n<h2 id=\"live\">Live</h2>\n<p>Una <b>traccia</b> suona una clip alla volta. Una <b>scena</b> è un gruppo di clip che partono insieme, come la strofa o il ritornello. Un <b>brano</b> ha le sue scene e il suo tempo, e i brani formano la <b>scaletta</b>.</p>\n<h3>Preparare un concerto</h3>\n<ol><li>Clicca <b>Aggiungi brano</b> per ogni brano. Doppio clic su un brano per dargli nome e tempo; trascinali per riordinarli.</li>\n<li>Trascina tutti gli stem di un brano insieme sul suo nome. Si dispongono su una traccia ciascuno e partono insieme.</li>\n<li>Clicca la riga sotto il nome della scena e scegli <b>Quando le clip finiscono</b>, poi <b>vai alla scena successiva</b> per passare al brano dopo, oppure <b>ferma</b> per parlare al pubblico.</li>\n<li>Sul palco, premi <kbd>Invio</kbd> (o un pedale voltapagina) per far partire quello che mostra <b>Prossima</b>.</li></ol>\n<h3>Suonare con i loop</h3>\n<p>Clicca una clip o una scena per lanciarla. Aspetta il punto scelto nel menu accanto a <b>Tap</b> (di solito la prossima battuta), così è sempre a tempo. Lanciare una scena ferma le tracce che lì non hanno niente. Trascina le clip per spostarle, con <kbd>Alt</kbd> per copiarle. Se Pan ha letto male il tempo di un loop, fai clic destro.</p>\n<p><b>Righe</b> mette le tracce in righe, come i Live Loops di Logic. Cliccalo per <b>Colonne</b>, come Ableton Live. <b>Blocca tono</b> mantiene l'intonazione quando cambi il tempo; vale dal prossimo lancio.</p>\n<table><tr><th>Tasto</th><th>Cosa fa</th></tr><tr><td><kbd>Spazio</kbd></td><td>Avvia o ferma tutto</td></tr><tr><td><kbd>Invio</kbd> o <kbd>Pag giù</kbd></td><td>Lancia la prossima scena</td></tr><tr><td>Frecce, <kbd>Pag su</kbd></td><td>Sceglie una scena</td></tr><tr><td><kbd>F</kbd></td><td>Sfuma e poi ferma</td></tr><tr><td><kbd>Backspace</kbd></td><td>Ferma le clip a tempo</td></tr></table>\n<h2 id=\"dj\">DJ</h2>\n<p>Aggiungi i brani alla lista in basso o trascinali su un deck. Pan trova il tempo e i beat di tutto il brano. Se sono sbagliati, clic destro sul brano: cambia il tempo, oppure ferma il deck su un beat e scegli <b>Metti il beat 1 qui</b>.</p>\n<h3>Il tuo primo mix</h3>\n<ol><li>Carica un brano su ogni deck e fai partire il deck 1.</li><li>Premi <b>SYNC</b> sul deck 2, porta il crossfader a sinistra, poi fai partire il deck 2. Parte a tempo.</li><li>Abbassa <b>LOW</b> sul deck 2, porta il crossfader al centro, poi scambia i bassi: LOW su nel deck 2, giù nel deck 1.</li><li>Finisci il passaggio col crossfader.</li></ol>\n<h3>I controlli</h3>\n<table><tr><td><b>CUE</b></td><td>Mentre suona: torna al punto di cue e si ferma. Da fermo: imposta il cue qui, o suona da lì finché tieni premuto.</td></tr><tr><td><b>Pad da 1 a 8</b></td><td>Hot cue. Clicca uno vuoto per impostarlo, clicca di nuovo per saltarci. Clic destro lo cancella.</td></tr><tr><td><b>Jog wheel</b></td><td>Trascina il centro per lo scratch, il bordo per spingere.</td></tr><tr><td><b>Da ½ a 16</b></td><td>Loop di quel numero di beat. Clicca di nuovo per uscire.</td></tr><tr><td><b>SYNC</b></td><td>Segue l'altro deck, o la vista Live se suona solo quella.</td></tr><tr><td><b>KEY</b></td><td>Blocca tono: il fader del tempo non cambia l'intonazione.</td></tr><tr><td><b>HI, MID, LOW</b></td><td>Gira una manopola tutta giù, o clicca il suo pulsante, per eliminare quella banda.</td></tr><tr><td><b>Filtro</b></td><td>A sinistra toglie gli alti, a destra i bassi.</td></tr><tr><td><b>Quantizza</b></td><td>Cue, loop e salti restano sul beat.</td></tr></table>\n<h3>Cuffie</h3>\n<p>Il pulsante con le cuffie in alto sceglie dove ascoltare un brano prima di farlo entrare. <b>Cavo sdoppiato</b> funziona su ogni computer con un cavo splitter da DJ: a sinistra le cuffie, a destra le casse, entrambe in mono. <b>Uscite 3 e 4</b> richiede una scheda audio con quattro uscite. Poi premi il pulsante con le cuffie di un deck.</p>\n<table><tr><th>Tasto</th><th>Deck 1</th><th>Deck 2</th></tr><tr><td>Play, cue, sync</td><td><kbd>Q</kbd> <kbd>W</kbd> <kbd>E</kbd></td><td><kbd>P</kbd> <kbd>O</kbd> <kbd>I</kbd></td></tr><tr><td>Hot cue da 1 a 4</td><td>da <kbd>1</kbd> a <kbd>4</kbd></td><td>da <kbd>7</kbd> a <kbd>0</kbd></td></tr><tr><td>Crossfader</td><td><kbd>←</kbd></td><td><kbd>→</kbd></td></tr></table>\n<h2 id=\"sampler\">Sampler</h2>\n<p>Trascina un suono e Pan lo taglia dove inizia ogni colpo. <b>Taglia</b> può usare anche i beat o parti uguali. Trascina un marker per spostarlo, doppio clic per aggiungerne uno, <kbd>Canc</kbd> per unire una fetta alla precedente. Trascina la linea tratteggiata alla fine di una fetta per accorciarla.</p>\n<p>Suona le fette con il mouse, la tastiera (da <kbd>Z</kbd> fino a <kbd>4</kbd>, nella stessa forma dei pad) o un controller MIDI, dalla nota 36 in su. Ogni fetta ha tono, durata, volume e dissolvenze propri, e si può invertire o normalizzare. Spegni <b>Tono senza cambiare durata</b> per il suono di un vecchio sampler, spesso meglio per la batteria.</p>\n<h3>Mandare le fette alla tua musica e ai giochi</h3>\n<table><tr><td><b>Traccia MIDI</b></td><td>Suona le fette nel Mixer di Pan, al tempo del progetto. Sposta le note per creare un nuovo ritmo. Richiede questo plug-in.</td></tr><tr><td><b>Clip audio</b></td><td>Le stesse fette come normali clip. Funzionano senza il plug-in.</td></tr><tr><td><b>Kit aperto</b></td><td>Per esportarle in un gioco.</td></tr><tr><td><b>Live</b></td><td>Una fetta come clip.</td></tr></table>\n<p>Quello che invii è una copia finita: le modifiche successive nel Sampler non la cambiano.</p>\n<h2 id=\"midi\">Controller MIDI</h2>\n<ol><li>Collega il controller e clicca <b>MIDI</b> in alto.</li><li>Clicca un controllo sullo schermo, poi muovi una manopola o premi un pad del controller.</li><li>Fai lo stesso per gli altri, poi clicca <b>Fatto</b>.</li></ol>\n<p>I collegamenti valgono in ogni progetto. Tracce e scene sono collegate in base alla posizione, quindi \"prima scena\" resta la prima scena di ogni brano. Manopole e fader aspettano di raggiungere il valore sullo schermo, così niente salta. In questa modalità, clic destro su un controllo per rimuovere il collegamento.</p>\n<h2 id=\"stage\">Prima di salire sul palco</h2>\n<ul><li><b>Salva il progetto.</b> Pan non salva da solo mentre qualcosa suona, perché bloccherebbe lo schermo per un attimo; lo fa dopo che hai fermato.</li>\n<li><b>Controlla la memoria.</b> Pan tiene aperti tutti i brani: circa 20 MB al minuto per ogni file stereo, e fino al doppio mentre suoni. Dieci brani da quattro minuti con due stem ciascuno hanno usato circa 2,4 GB. Se un set è troppo grande, unisci in un solo file gli stem che non devi controllare.</li>\n<li><b>Usa MP3 o FLAC per i brani lunghi.</b> Suonano allo stesso modo e il salvataggio è molto più veloce che con i WAV.</li>\n<li><b>Prova tutto il set una volta</b> con il computer e la scheda audio che userai.</li></ul>\n<h2 id=\"good\">Buono a sapersi</h2>\n<ul><li>Mentre qualcosa suona, fader, mute, tempo e cue non si possono annullare. Annulla funziona quando è tutto fermo.</li><li>La musica continua quando apri un'altra scheda di Pan. Un punto sulla scheda DJ / Live lo mostra.</li><li>Ha un mixer tutto suo: il Mixer di Pan e le sue esportazioni non lo includono.</li><li>I plug-in VST non funzionano dal vivo, perché Pan prima li renderizza.</li><li>Senza il plug-in il progetto si apre nel Mixer e il set live resta nel file.</li></ul>"};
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

// Musical time on the audio clock. Ticks come from the audio thread, so they keep coming when Pan is minimised.
if (typeof registerProcessor === 'function') registerProcessor('pan-live-clock', class extends AudioWorkletProcessor {
  constructor() { super(); this.n = 0; this.on = true; this.port.onmessage = () => { this.on = false; }; }
  process() { if (++this.n % 8 === 0) this.port.postMessage(currentTime); return this.on; }      // about every 23 ms
});

class Clock {
  constructor(sr) { this.sr = sr; this.marks = []; this.running = false; }
  /** The audio engine applies speed changes at the start of a 128-sample block, so tempo changes are placed exactly there. */
  block(t) { return Math.ceil(t * this.sr / 128 - 1e-6) * 128 / this.sr; }
  start(at, bpm) { this.marks = [{ at, beat: 0, bpm }]; this.running = true; }
  stop() { this.running = false; this.marks = []; }
  mark(t) { let m = this.marks[0]; for (const x of this.marks) if (x.at <= t) m = x; return m; }
  beatAt(t) { const m = this.mark(t); return m.beat + (t - m.at) * m.bpm / 60; }
  timeAt(beat) { let m = this.marks[0]; for (const x of this.marks) if (x.beat <= beat) m = x; return m.at + (beat - m.beat) * 60 / m.bpm; }
  setBpm(bpm, t) { const at = this.block(t), beat = this.beatAt(at); this.marks = this.marks.filter(m => m.at < at); this.marks.push({ at, beat, bpm }); if (this.marks.length > 8) this.marks.shift(); return at; }
  /** The next multiple of `quant` beats that is not before time t (0 = right away). */
  next(quant, t) { const b = Math.max(0, this.beatAt(t)); return quant ? Math.ceil(b / quant - 1e-6) * quant : b; }
}
async function startTicks(ctx, url, fn) {
  try { await ctx.audioWorklet.addModule(url); const n = new AudioWorkletNode(ctx, 'pan-live-clock', { numberOfInputs: 0 }); n.port.onmessage = fn; n.connect(ctx.destination); return 'audio'; }
  catch (e) { console.warn('pan-live: using a page timer', e); setInterval(fn, 25); return 'page'; }
}

// A player on the audio thread, used by the decks and by key-locked Live clips. It reads a song at any speed and in any direction, so scratching,
// nudging, loops and jumps are exact. With key lock it keeps the pitch: short overlapping pieces are read at normal speed, each one placed where it
// continues the last one best (WSOLA), so there is no delay and the beat stays where it was.
if (typeof registerProcessor === 'function') {
  const HOP = 1024, REACH = 512, STEP = 4, TPL = 224, RISE = new Float32Array(HOP), SONGS = new Map(); for (let i = 0; i < HOP; i++) RISE[i] = 0.5 - 0.5 * Math.cos(Math.PI * (i + 0.5) / HOP);
  const tpl = new Float32Array(TPL), reg = new Float32Array(TPL + 2 * REACH / STEP + 1), FINE = 384, tpl1 = new Float32Array(FINE), reg1 = new Float32Array(FINE + 2 * STEP + 2), sco = new Float64Array(2 * STEP + 3);
  registerProcessor('pan-live-store', class extends AudioWorkletProcessor {
    constructor() { super(); this.port.onmessage = ({ data: d }) => { if (d.put) { const ch = d.ch.map(b => new Int16Array(b)); SONGS.set(d.put, { ch, len: ch[0].length, k: d.sr / sampleRate }); this.port.postMessage(d.put); } if (d.drop) SONGS.delete(d.drop); }; }
    process() { return true; }
  });
  registerProcessor('pan-live-deck', class extends AudioWorkletProcessor {
    constructor() {
      super(); this.s = null; this.pos = 0; this.rate = 1; this.v = 0; this.play = false; this.env = 0; this.loop = null; this.around = false; this.held = false; this.goal = 0; this.bend = 0; this.old = null; this.n = 0; this.live = true; this.key = false; this.g = null; this.plan = []; this.from = null; this.until = Infinity; this.quiet = false; this.wrapping = false;
      this.port.onmessage = ({ data: d }) => this.cmd(d);
    }
    cmd(d) {
      if (d.load !== undefined) { this.s = SONGS.get(d.load) || null; this.pos = d.pos || 0; this.play = false; this.env = 0; this.loop = null; this.around = false; this.old = null; this.g = null; this.held = false; this.bend = 0; }
      if (d.rate !== undefined) { if (d.when === undefined) this.rate = d.rate; else { this.plan = this.plan.filter(p => p[0] < d.when); this.plan.push([d.when, d.rate]); } }
      if (d.key !== undefined) this.key = d.key;
      if (d.loop !== undefined) { this.loop = d.loop; if (!d.loop) this.around = false; }
      if (d.seek !== undefined) this.jump(d.at === undefined || !this.s ? d.seek : d.seek + (currentTime - d.at) * this.rate * this.s.k * sampleRate);      // `at`: be at this point of the song at that moment
      if (d.play !== undefined) this.play = d.play;
      if (d.start !== undefined) { this.quiet = this.wrapping = true; this.from = d.start; }
      if (d.stop !== undefined) this.until = Math.min(this.until, d.stop);
      if (d.hold !== undefined) { this.held = d.hold; this.goal = this.pos; }
      if (d.move) this.goal += d.move;
      if (d.bend !== undefined) this.bend = d.bend;
      if (d.quit) this.live = false;
      this.tell();
    }
    here() { return this.g ? this.g.b + this.g.i * this.s.k : this.pos; }
    jump(p) { if (this.env > 0.01 && this.s) this.old = { pos: this.here(), n: 0 }; this.g = null; this.around = false; this.pos = p; this.goal = p; }      // 5 ms crossfade instead of a click
    tell(t = currentTime) { if (!this.quiet && this.s) this.port.postMessage({ t, pos: this.pos, v: this.held ? this.v : this.play ? this.rate * this.s.k * (1 + this.bend) : 0, play: this.play, held: this.held }); }
    /** In a looped clip, what comes after the end is the beginning. (On a deck the song simply goes on, and the pieces fade into the loop's start.) */
    wrap(p) { const q = this.loop; if (!q || !this.wrapping) return p; const l = q[1] - q[0]; if (p >= q[1]) return q[0] + (p - q[0]) % l; if (p < q[0] && this.around) return p + l; return p; }
    at(c, p) {
      p = this.wrap(p); const i = Math.floor(p), f = p - i, d = this.s.ch[c] || this.s.ch[0]; if (i < -1 || i > this.s.len) return 0; if (f === 0) return (d[i] || 0) / 32768;
      const a = d[i - 1] || 0, b = d[i] || 0; let e = d[i + 1] || 0, g = d[i + 2] || 0; const q = this.loop; if (q && this.wrapping && i + 2 >= q[1]) { const l = q[1] - q[0]; if (i + 1 >= q[1]) e = d[Math.round(i + 1 - l)] || 0; g = d[Math.round(i + 2 - l)] || 0; }
      return (b + 0.5 * f * (e - a + f * (2 * a - 5 * b + 4 * e - g + f * (3 * (b - e) + g - a)))) / 32768;
    }
    /** Both channels added up, `n` samples from p, `step` apart. */
    fill(to, p, n, step) {
      const [a, b] = this.s.ch, len = this.s.len; let i = Math.round(p); if (i >= 0 && i + n * step + 1 < (this.wrapping && this.loop ? this.loop[1] : len)) { if (b) for (let j = 0; j < n; j++, i += step) to[j] = a[i] + a[i + 1] + b[i] + b[i + 1]; else for (let j = 0; j < n; j++, i += step) to[j] = 2 * (a[i] + a[i + 1]); return; }
      for (let j = 0; j < n; j++) { const q = Math.round(this.wrap(p + j * step)); to[j] = q < 0 || q + 1 >= len ? 0 : b ? a[q] + a[q + 1] + b[q] + b[q + 1] : 2 * (a[q] + a[q + 1]); }
    }
    /** Near `want`, the place that sounds most like a continuation of `next`. Close places are preferred, and much more so when a hit is coming, so the beat stays put. */
    place(next, want) {
      const N = reg.length, base = Math.round(want) - REACH, M = N - TPL; this.fill(tpl, next, TPL, STEP); this.fill(reg, base, N, STEP); let et = 1, er = 1, early = 1, late = 1; for (let j = 0; j < TPL; j++) { et += tpl[j] * tpl[j]; er += reg[j] * reg[j]; }
      const mid = REACH / STEP; for (let j = 1; j < TPL; j++) { const d = Math.abs(reg[mid + j] - reg[mid + j - 1]); if (j < TPL / 3) early += d; else late += d; } const pull = late > early * 7 ? 1.6 : 0.3; let best = -9, at = mid;
      for (let o = 0; o < M; o++) { let c = 0; for (let j = 0; j < TPL; j++) c += tpl[j] * reg[o + j]; const d = (o - mid) / mid, sc = c / Math.sqrt(et * er) - pull * d * d; if (sc > best) { best = sc; at = o; } const x = reg[o], y = reg[o + TPL]; er += y * y - x * x; if (er < 1) er = 1; }
      // the same again around that place, sample by sample, then between two samples
      const from = base + at * STEP - STEP - 1; this.fill(tpl1, next, FINE, 1); this.fill(reg1, from, FINE + 2 * STEP + 2, 1); let top = -Infinity, w = STEP + 1; for (let o = 0; o < sco.length; o++) { let c = 0; for (let j = 0; j < FINE; j++) c += tpl1[j] * reg1[o + j]; sco[o] = c; if (c > top) { top = c; w = o; } }
      let fine = 0; if (w > 0 && w < sco.length - 1) { const l = sco[w - 1], r = sco[w + 1], q = l - 2 * top + r; if (q < 0) fine = Math.max(-0.5, Math.min(0.5, 0.5 * (l - r) / q)); } return from + w + fine + (next - Math.round(next));
    }
    process(_, [out]) {
      if (this.s) {
        while (this.plan.length && this.plan[0][0] <= currentTime + 1e-6) this.rate = this.plan.shift()[1];
        const L = out[0], R = out[1], k = this.s.k, base = this.rate * k * (1 + this.bend), up = 1 / (0.004 * sampleRate), len = this.s.len, lock = this.key && !this.held && Math.abs(base / k - 1) > 0.0006 && base > 0.3 * k && base < 3 * k; let i0 = 0;
        if (this.from !== null) { const w = (this.from - currentTime) * sampleRate; if (w >= L.length) return this.until > currentTime; i0 = Math.max(0, Math.ceil(w - 1e-6)); this.pos += Math.max(0, i0 - w) * base; this.from = null; this.play = true; this.env = 1; }
        for (let i = i0; i < L.length; i++) {
          let v = base; if (this.held) { this.v += ((this.goal - this.pos) / (0.012 * sampleRate) - this.v) * 0.02; v = this.v; } else this.v = v;
          const on = this.held ? Math.min(1, Math.abs(v) * 8) : this.play ? 1 : 0; this.env += Math.max(-up, Math.min(up, on - this.env));
          if (this.env > 0) {
            let l, r, g = this.g;
            if (lock) {
              if (!g) { const i = Math.floor(Math.random() * HOP); g = this.g = { a: this.pos - i * k, b: this.pos - i * k, i }; }      // clips that start together look for places at different moments
              if (g.i >= HOP) { const next = g.b + HOP * k; g.b = this.place(next, this.pos + HOP * (v - k)); g.a = next; g.i = 0; }
              const w = RISE[g.i], a = g.a + g.i * k, b = g.b + g.i * k; g.i++; l = this.at(0, a) * (1 - w) + this.at(0, b) * w; r = this.at(1, a) * (1 - w) + this.at(1, b) * w;
            } else { if (g) { this.old = { pos: this.here(), n: 0 }; this.g = null; } l = this.at(0, this.pos); r = this.at(1, this.pos); }
            if (this.old) { const o = this.old, w = o.n / 220; l = l * w + this.at(0, o.pos) * (1 - w); r = r * w + this.at(1, o.pos) * (1 - w); o.pos += lock ? k : v; if (++o.n >= 220) this.old = null; }
            L[i] = l * this.env; R[i] = r * this.env;
          }
          if (this.play || this.held || this.env > 0) { this.pos += v; const q = this.loop; if (q && !this.held && this.pos >= q[1] && this.pos - v < q[1]) { if (!this.g && !this.quiet) this.old = { pos: this.pos, n: 0 }; this.pos = q[0] + (this.pos - q[1]); this.around = true; } }
        }
        if (this.play && !this.held && this.pos >= len && !this.loop) { this.play = false; this.pos = len; }
        this.bend *= 0.985; if (Math.abs(this.bend) < 0.0005) this.bend = 0;
      }
      if (currentTime >= this.until) return false; if (++this.n % 6 === 0) this.tell(currentTime + 128 / sampleRate); return this.live;
    }
  });
}

/** Copies of the songs on the audio thread, as 16-bit samples, shared by the decks and the clips. */
class Store {
  constructor(ctx) { this.node = new AudioWorkletNode(ctx, 'pan-live-store', { numberOfInputs: 0 }); this.node.connect(ctx.destination); this.have = new Set(); this.jobs = new Map(); this.done = new Map(); this.node.port.onmessage = ({ data }) => { this.have.add(data); this.done.get(data)?.(true); this.done.delete(data); }; }
  ready(id) { return this.have.has(id); }
  load(id) {
    if (this.have.has(id)) return Promise.resolve(true); let j = this.jobs.get(id); if (j) return j;
    j = (async () => { const b = M.proj.assetOf(id)?.buffer, ch = []; if (!b) return false; for (let c = 0; c < Math.min(2, b.numberOfChannels); c++) { const s = b.getChannelData(c), d = new Int16Array(s.length); for (let k = 0; k < s.length;) { const e = Math.min(s.length, k + 1e6); for (; k < e; k++) d[k] = Math.max(-32768, Math.min(32767, Math.round(s[k] * 32767))); await new Promise(r => setTimeout(r)); } ch.push(d.buffer); }
      const ok = new Promise(r => this.done.set(id, r)); this.node.port.postMessage({ put: id, ch, sr: b.sampleRate }, ch); return ok; })().finally(() => this.jobs.delete(id)); this.jobs.set(id, j); return j;
  }
  /** Forget the songs nobody needs now. A player that is still using one keeps it until it stops. */
  keep(ids) { for (const id of this.have) if (!ids.has(id)) { this.have.delete(id); this.node.port.postMessage({ drop: id }); } }
}
/** A key-locked clip, with the few parts of an AudioBufferSourceNode that the Session uses. */
class LockedClip {
  constructor(ctx, asset, sr, rate, loopEnd) { this.node = new AudioWorkletNode(ctx, 'pan-live-deck', { numberOfInputs: 0, outputChannelCount: [2] }); this.post({ load: asset }); this.post({ key: true, rate, loop: loopEnd ? [0, loopEnd * sr] : null }); this.playbackRate = { setValueAtTime: (rate, when) => this.post({ rate, when }) }; }
  post(m) { this.node.port.postMessage(m); }
  connect(n) { return this.node.connect(n); }
  start(t) { this.post({ start: t }); }
  stop(t) { this.post({ stop: t }); }
}

// A second mixer made of Pan's own channel strips and effects. It is separate from the project's Mixer and plays into the same output.
const DECKS = ['deck0', 'deck1'], EXTRA = [...DECKS, 'djfx', 'pads'], plain = (id) => ({ id, type: 'audio', vol: 0, pan: 0, fx: [], sends: [], clips: [] });
class Graph {
  constructor(ctx, out) {
    this.ctx = ctx; this.g = null; this.key = ''; this.ins = new Map(); this.end = out; this.mode = '';
    this.main = ctx.createGain(); this.cue = ctx.createGain(); this.clip = ctx.createAnalyser(); this.clip.fftSize = 1024; this.main.connect(this.clip); this.route('off');
  }
  static mix(s) { return { bpm: 120, tracks: [...s.channels, ...EXTRA.map(plain)], buses: [], master: s.master }; }
  /** Sounds play into a point that never changes, so adding a channel does not cut the others. */
  input(id) { let n = this.ins.get(id); if (!n) { n = this.ctx.createGain(); this.ins.set(id, n); const s = this.g?.tracks.get(id); if (s) n.connect(s.input); } return n; }
  sync(s, force = false) {
    const mx = Graph.mix(s), key = M.engine.graphKey(mx);
    if (this.g && key === this.key && !force) M.engine.applyMix(this.ctx, this.g, mx);
    else {
      const old = this.g; this.g = M.engine.buildGraph(this.ctx, mx, this.main, M.shared.RES); this.key = key;
      for (const [id, n] of this.ins) { n.disconnect(); const st = this.g.tracks.get(id); if (st) n.connect(st.input); else this.ins.delete(id); }
      if (old) for (const st of [old.master, ...old.tracks.values()]) { try { st.fader.disconnect(); } catch { } try { st.chain.dispose(); } catch { } }
    }
    // Solo is for the Live channels: it must not silence the decks and the pads
    for (const id of EXTRA) this.g.tracks.get(id)?.fader.gain.setTargetAtTime(1, this.ctx.currentTime, 0.001);
  }
  level(id) { const st = id ? this.g?.tracks.get(id) : this.g?.master; return st ? M.shared.engine.level(st) : 0; }
  /** Where the headphone cue goes: 'off', 'split' (left ear = cue, right = master, for a splitter cable) or 'four' (outputs 3 and 4 of the interface). */
  route(mode) {
    if (mode === this.mode) return; const c = this.ctx, d = c.destination; this.mode = mode; for (const n of [this.main, this.cue]) n.disconnect(); this.main.connect(this.clip); this.merge?.disconnect();
    if (mode === 'split') { const m = this.merge = c.createChannelMerger(2), mono = (n, i) => { const g = c.createGain(); g.channelCount = 1; g.channelCountMode = 'explicit'; n.connect(g).connect(m, 0, i); }; mono(this.cue, 0); mono(this.main, 1); m.connect(this.end); return; }
    this.main.connect(this.end); if (mode !== 'four' || d.maxChannelCount < 4) return;
    d.channelCount = 4; const m = this.merge = c.createChannelMerger(4), s = c.createChannelSplitter(2), g = c.createGain(); g.channelCount = 2; g.channelCountMode = 'explicit'; this.cue.connect(g).connect(s); s.connect(m, 0, 2); s.connect(m, 1, 3); m.connect(d);
  }
}

// Starts and stops clips in time. Everything waits in beats and is handed to the audio engine just before it is due, so tempo changes still move it.
const AHEAD = 0.12, FADE = 0.006;
class Session {
  constructor(ctx, graph) { this.ctx = ctx; this.graph = graph; this.clock = new Clock(ctx.sampleRate); this.on = new Map(); this.queue = new Map(); this.scene = null; this.coming = null; this.halt = null; this.song = null; this.onchange = () => { }; this.locked = () => false; }
  get running() { return this.clock.running; }
  get bpm() { return this.clock.marks.at(-1)?.bpm; }
  start(song) { if (this.running) return; if (M.shared.engine.playing) M.shared.engine.stop(); this.song = song.id; this.clock.start(this.clock.block(this.ctx.currentTime + 0.06), song.bpm); this.onchange(); }
  stop() { if (!this.running) return; const t = this.ctx.currentTime; for (const v of this.on.values()) this.end(v, t); this.on.clear(); this.queue.clear(); this.scene = this.coming = this.halt = null; this.clock.stop(); this.onchange(); }
  soon(set) { return this.clock.next(set.quant, this.ctx.currentTime + 0.02); }
  /** One clip. scene = null stops the channel. */
  launch(ch, scene, set) {
    if (scene && !set.clips[keyOf(ch, scene)]) return; if (!this.running) { if (!scene) return; this.start(songWith(set, scene)); }
    this.queue.set(ch, { scene, beat: this.soon(set) }); this.halt = null; this.tick(set); this.onchange();
  }
  /** A whole scene: its clips start together, and channels without a clip in it stop. */
  launchScene(id, set, beat = null) {
    const song = songWith(set, id); if (!song) return; if (!this.running) this.start(song); beat ??= this.soon(set);
    for (const c of set.channels) { if (set.clips[keyOf(c.id, id)]) this.queue.set(c.id, { scene: id, beat }); else if (this.on.has(c.id) || this.queue.has(c.id)) this.queue.set(c.id, { scene: null, beat }); }
    this.coming = { id, song: song.id, beat }; this.halt = null; this.tick(set); this.onchange();
  }
  stopClips(set, beat = null) { if (!this.running) return; this.halt = beat ?? this.soon(set); this.coming = null; for (const id of this.on.keys()) this.queue.set(id, { scene: null, beat: this.halt }); for (const [id, q] of this.queue) if (q.scene) this.queue.delete(id); this.tick(set); this.onchange(); }
  /** Everything that is sounding goes down to silence, then stops. */
  fade(sec) {
    if (!this.running) return; const t = this.ctx.currentTime; this.queue.clear(); this.coming = null; if (this.scene) this.scene.leaves = Infinity;
    for (const v of this.on.values()) if (!v.fading) { v.fading = t + sec; const g = v.g.gain, now = g.value; g.cancelScheduledValues(t); g.setValueAtTime(now, t); for (let k = 1; k <= 16; k++) g.linearRampToValueAtTime(now * Math.cos(k / 16 * Math.PI / 2) ** 2, t + sec * k / 16); try { v.src.stop(t + sec + 0.01); } catch { } }
    this.fadeEnd = t + sec; if (!this.on.size) this.stop(); this.onchange();
  }
  setBpm(bpm, t = this.ctx.currentTime + 0.01) { if (!this.running) return; const at = this.clock.setBpm(bpm, t); for (const v of this.on.values()) v.src.playbackRate.setValueAtTime(bpm / v.clip.bpm, Math.max(at, v.at)); }
  /** The beat where a scene moves on by itself, or never. */
  leaving(set, sc, beat) {
    if (!sc?.after) return Infinity; if (sc.after !== 'end') return beat + sc.after * set.sig;
    const len = set.channels.map(c => set.clips[keyOf(c.id, sc.id)]?.beats || 0); return Math.max(...len, 0) ? beat + Math.max(...len) : Infinity;
  }
  /** What follows a scene: the next one, the next song's first, or null at the end of the set. */
  static after(set, id) { const g = songWith(set, id), i = g?.scenes.findIndex(x => x.id === id) ?? -1; const full = (x) => x && set.channels.some(c => set.clips[keyOf(c.id, x.id)]); for (const x of g?.scenes.slice(i + 1) || []) if (full(x)) return x.id; for (const n of set.songs.slice(set.songs.indexOf(g) + 1)) { const x = n.scenes.find(full); if (x) return x.id; } return null; }
  tick(set) {
    if (!this.running) return; const now = this.ctx.currentTime, C = this.clock; let ch = false;
    if (this.scene && !this.coming && this.halt === null && C.timeAt(this.scene.leaves) < now + 0.3) {
      const sc = songWith(set, this.scene.id)?.scenes.find(x => x.id === this.scene.id), to = sc?.to === 'stop' ? null : Session.after(set, this.scene.id), b = this.scene.leaves; this.scene.leaves = Infinity;
      if (to) return this.launchScene(to, set, b); return this.stopClips(set, b);
    }
    for (const [id, q] of this.queue) {
      const t = Math.max(now, C.timeAt(q.beat)); if (t > now + AHEAD) continue;
      const old = this.on.get(id); if (old) { this.end(old, t); this.on.delete(id); } this.queue.delete(id); ch = true;
      const clip = q.scene && set.clips[keyOf(id, q.scene)]; if (clip) { const v = this.begin(id, q.scene, clip, t, q.beat); if (v) this.on.set(id, v); }
    }
    if (this.coming && C.timeAt(this.coming.beat) <= now + AHEAD) {
      const { id, beat, song } = this.coming, g = songOf(set, song); this.coming = null; ch = true; this.scene = { id, beat, leaves: this.leaving(set, g.scenes.find(x => x.id === id), beat) };
      if (song !== this.song) { this.song = song; if (g.bpm !== this.bpm) this.setBpm(g.bpm, Math.max(now, C.timeAt(beat))); }
    }
    for (const [id, v] of this.on) if (v.fading ? now > v.fading : !v.clip.loop && C.beatAt(now) > v.beat + v.clip.beats) { try { v.src.stop(now); } catch { } this.on.delete(id); ch = true; }
    if (this.fadeEnd && now > this.fadeEnd) { this.fadeEnd = 0; if (!this.on.size && !this.queue.size) return this.stop(); }
    if (this.halt !== null && now > C.timeAt(this.halt) + 0.05) return this.stop();
    if (ch) this.onchange();
  }
  begin(id, scene, clip, t, beat) {
    const a = M.proj.assetOf(clip.asset); if (!a?.buffer) return null; const g = this.ctx.createGain(), rate = this.clock.mark(t).bpm / clip.bpm, end = Math.min(a.buffer.duration, clip.beats * 60 / clip.bpm); let src;
    if (this.locked(clip)) { src = new LockedClip(this.ctx, clip.asset, a.buffer.sampleRate, rate, clip.loop ? end : 0); for (const m of this.clock.marks) if (m.at > t) src.playbackRate.setValueAtTime(m.bpm / clip.bpm, m.at); }
    else { src = this.ctx.createBufferSource(); src.buffer = a.buffer; src.playbackRate.value = rate; if (clip.loop) { src.loop = true; src.loopStart = 0; src.loopEnd = end; } }
    g.gain.value = M.engine.dbg(clip.gain || 0);
    src.connect(g).connect(this.graph.input(id)); src.start(t); return { src, g, clip: { ...clip }, scene, at: t, beat };
  }
  end(v, t) { const g = v.g.gain; if (v.fading) { try { v.src.stop(t + FADE); } catch { } return; } const a = Math.max(this.ctx.currentTime, t - FADE), b = Math.max(t, a + 0.004); g.setValueAtTime(g.value, a); g.linearRampToValueAtTime(0, b); try { v.src.stop(b); } catch { } }      // silent by t, or a loop would let its next first hit through
  /** 0..1 through the clip that is playing on a channel. */
  progress(id) { const v = this.on.get(id); if (!v || !this.running) return 0; const b = this.clock.beatAt(this.ctx.currentTime) - v.beat; return b < 0 ? 0 : (b % v.clip.beats) / v.clip.beats; }
  /** After an undo or an edit: stop what no longer exists. */
  reconcile(set) {
    const gone = (id, sc) => !set.channels.some(c => c.id === id) || !set.clips[keyOf(id, sc)];
    for (const [id, v] of this.on) if (gone(id, v.scene) || set.clips[keyOf(id, v.scene)].asset !== v.clip.asset) { this.end(v, this.ctx.currentTime); this.on.delete(id); }
    for (const [id, q] of this.queue) if (q.scene ? gone(id, q.scene) : !this.on.has(id)) this.queue.delete(id);
    if (this.coming && !songWith(set, this.coming.id)) this.coming = null;
    if (this.scene) { const g = songWith(set, this.scene.id), sc = g?.scenes.find(x => x.id === this.scene.id); if (!sc) this.scene = null; else { const l = this.leaving(set, sc, this.scene.beat), n = this.clock.beatAt(this.ctx.currentTime), bar = set.sig * (typeof sc.after === 'number' ? sc.after : 1) || set.sig; this.scene.leaves = l >= n + 0.5 || l === Infinity ? l : this.scene.beat + Math.ceil((n - this.scene.beat) / bar) * bar; } }
  }
}

// The two decks: transport, cues, loops, sync, and each deck's channel (gain, kill EQ, filter, fader, crossfader, echo and reverb).
/** Three bands that can be cut completely and add up to the untouched sound when they are level (Linkwitz-Riley crossovers). */
function isolator(ctx) {
  const inp = ctx.createGain(), out = ctx.createGain(), bq = (type, f, q) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; }, BW = -3.0103, two = (type, f, from) => { const a = bq(type, f, BW), b = bq(type, f, BW); from.connect(a).connect(b); return b; };
  const lows = two('lowpass', 250, inp), rest = two('highpass', 250, inp), fix = bq('allpass', 2500, Math.SQRT1_2), g = {}; for (const k of ['low', 'mid', 'hi']) { g[k] = ctx.createGain(); g[k].connect(out); }
  lows.connect(fix).connect(g.low); two('lowpass', 2500, rest).connect(g.mid); two('highpass', 2500, rest).connect(g.hi); return { inp, out, g };
}
const knobGain = (v) => v <= -0.99 ? 0 : v < 0 ? Math.pow(10, v * 26 / 20) : Math.pow(10, v * 6 / 20);      // -1 = kill, 0 = untouched, +1 = +6 dB, like a club mixer
const xfade = (x, cut) => cut ? [Math.min(1, (1 - x) / 0.06), Math.min(1, (1 + x) / 0.06)] : [Math.cos(Math.max(0, x) * Math.PI / 2), Math.cos(Math.max(0, -x) * Math.PI / 2)];

class Deck {
  constructor(D, i) {
    const c = D.ctx; this.D = D; this.i = i; this.st = { t: 0, pos: 0, v: 0, play: false }; this.track = null; this.loop = null; this.cuing = false; this.touch = 0; this.off = 0; this.listen = false;
    this.node = new AudioWorkletNode(c, 'pan-live-deck', { numberOfInputs: 0, outputChannelCount: [2] }); this.node.port.onmessage = ({ data }) => { const was = this.st.play; this.st = data; if (was !== data.play) D.onchange(); };
    this.trim = c.createGain(); this.iso = isolator(c); this.lp = c.createBiquadFilter(); this.hp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.hp.type = 'highpass'; this.lp.frequency.value = 20000; this.hp.frequency.value = 10; this.pfl = c.createGain(); this.pfl.gain.value = 0; this.vu = c.createAnalyser(); this.vu.fftSize = 1024;
    this.fader = c.createGain(); this.xf = c.createGain(); this.echo = c.createGain(); this.reverb = c.createGain(); this.echo.gain.value = this.reverb.gain.value = 0;
    this.node.connect(this.trim).connect(this.iso.inp); this.iso.out.connect(this.lp).connect(this.hp); this.hp.connect(this.vu); this.hp.connect(this.pfl).connect(D.graph.cue); this.hp.connect(this.fader).connect(this.xf).connect(D.graph.input(DECKS[i])); this.xf.connect(this.echo).connect(D.echoIn); this.xf.connect(this.reverb).connect(D.reverbIn);
  }
  get set() { return this.D.set().dj.decks[this.i]; }
  get playing() { return this.st.play; }
  send(m) { this.node.port.postMessage(m); }
  /** Where the needle is now, in samples of the song. */
  pos(t = this.D.ctx.currentTime) { return this.st.pos + (t - this.st.t) * this.st.v * this.D.ctx.sampleRate; }
  get sec() { return this.pos() / this.sr; }
  get ratio() { return 1 + this.set.pitch / 100; }
  get bpm() { return this.track ? this.track.bpm * this.ratio : 0; }
  beat(sec = this.sec) { return (sec - this.track.offset) * this.track.bpm / 60; }
  secAt(beat) { return this.track.offset + beat * 60 / this.track.bpm; }
  async load(track) {
    const b = track && M.proj.assetOf(track.asset)?.buffer; if (!b) return false; if (this.playing) this.send({ play: false }); const job = this.job = {}; if (!await this.D.store.load(track.asset) || this.job !== job) return false;
    this.track = track; this.sr = b.sampleRate; this.len = b.duration; this.loop = null; this.off = 0; this.st = { ...this.st, pos: (track.cue || 0) * this.sr, v: 0, play: false }; this.send({ load: track.asset, pos: (track.cue || 0) * this.sr, rate: this.ratio, key: this.set.key !== false }); this.D.onchange(); return true;
  }
  empty() { this.job = null; if (this.track) { this.send({ play: false }); this.track = null; this.loop = null; } }
  play(on = !this.playing) { if (!this.track) return; this.cuing = false; if (on) { M.shared.engine.playing && M.shared.engine.stop(); if (this.sec >= this.len - 0.05) this.seek(0); } this.send({ play: on }); this.st = { ...this.st, play: on }; if (on) { this.off = 0; if (this.set.sync) this.D.align(this, true); } else this.D.settled(); this.D.onchange(); }
  seek(sec) { this.off = 0; const pos = Math.max(0, Math.min(this.len, sec)) * this.sr; this.send({ seek: pos }); this.st = { ...this.st, pos, t: this.D.ctx.currentTime }; if (this.loop && (sec < this.loop[0] || sec >= this.loop[1])) this.setLoop(null); }
  /** Jump without losing the beat: land at the same place inside the beat. */
  hop(sec) { if (this.playing && this.D.set().dj.quant) { const b = this.beat(), f = b - Math.round(b); sec = this.secAt(this.beat(sec) + f); } this.seek(sec); }
  near(sec = this.sec) { return this.D.set().dj.quant ? Math.max(0, this.secAt(Math.round(this.beat(sec)))) : sec; }
  /** CUE as on club players: while playing it goes back and stops; stopped at the cue it plays while held; stopped elsewhere it sets the cue there. */
  cueDown() { if (!this.track) return; const cue = this.track.cue || 0; if (this.playing) { this.send({ play: false }); this.st = { ...this.st, play: false, v: 0 }; this.seek(cue); this.D.settled(); this.D.onchange(); } else if (Math.abs(this.sec - cue) < 0.02) { this.send({ seek: cue * this.sr, play: true }); this.cuing = true; } else { const p = this.near(); this.D.note((s) => { trackOf(s, this.track.id).cue = p; }); this.seek(p); } }
  cueUp() { if (!this.cuing) return; this.cuing = false; this.send({ play: false }); this.st = { ...this.st, play: false, v: 0 }; this.seek(this.track.cue || 0); this.D.onchange(); }
  hot(n, clear = false) {
    if (!this.track) return; const at = this.track.hot?.[n]; if (clear) return at == null || this.D.note((s) => { trackOf(s, this.track.id).hot[n] = null; });
    if (at == null) { const p = this.near(); return this.D.note((s) => { const h = trackOf(s, this.track.id).hot ||= []; while (h.length < 8) h.push(null); h[n] = p; }); }
    this.hop(at); if (!this.playing) this.play(true);
  }
  setLoop(q) { this.loop = q; this.send({ loop: q && q.map(x => x * this.sr) }); this.D.onchange(); }
  loopBeats(n) { if (!this.track) return; if (this.loop && Math.abs(this.loopLen - n) < 0.01) return this.setLoop(null); const a = this.loop ? this.loop[0] : this.D.set().dj.quant ? this.secAt(Math.floor(this.beat() + 0.1)) : this.sec, b = a + n * 60 / this.track.bpm; if (this.sec >= b) this.hop(a + (this.sec - a) % (b - a)); this.setLoop([a, b]); }
  get loopLen() { return this.loop ? (this.loop[1] - this.loop[0]) * this.track.bpm / 60 : 0; }
  loopScale(k) { const n = this.loopLen * k; if (this.loop && n >= 1 / 32 && n <= 64) this.loopBeats(n); }
  jump(beats) { if (this.track) this.seek(this.sec + beats * 60 / this.track.bpm); }
  setPitch(p) { if (this.track) this.send({ rate: 1 + p / 100, key: this.set.key !== false }); }
  // the jog wheel: the top holds and moves the record, the rim pushes it a little
  hold(on) { if (this.track) { this.send({ hold: on }); this.touch = on ? Infinity : performance.now(); } }
  move(sec) { if (this.track) this.send({ move: sec * this.sr }); }
  nudge(v) { if (!this.track) return; if (!this.playing) return this.seek(this.sec + v * 0.05); this.send({ bend: Math.max(-0.3, Math.min(0.3, v)) }); this.touch = performance.now(); this.pushed = true; }
  level() { const a = this.buf ||= new Float32Array(1024); this.vu.getFloatTimeDomainData(a); let p = 0; for (const v of a) p = Math.max(p, Math.abs(v)); return p; }
}

class Decks {
  constructor(ctx, graph, set, store) {
    this.ctx = ctx; this.store = store; this.graph = graph; this.set = set; this.onchange = () => { }; this.note = () => { }; this.settled = () => { }; this.other = null;
    const fx = graph.input('djfx'), d = ctx.createDelay(2), fb = ctx.createGain(), tone = ctx.createBiquadFilter(), conv = ctx.createConvolver(), n = Math.round(ctx.sampleRate * 2.4), ir = ctx.createBuffer(2, n, ctx.sampleRate);
    this.echoIn = d; this.delay = d; fb.gain.value = 0.55; tone.type = 'bandpass'; tone.frequency.value = 1400; tone.Q.value = 0.4; d.connect(tone).connect(fb).connect(d); tone.connect(fx);
    for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { const e = Math.pow(1 - i / n, 3); y += (Math.random() * 2 - 1 - y) * (0.15 + 0.6 * e); x[i] = y * e; } } conv.buffer = ir; this.reverbIn = conv; conv.connect(fx);
    this.d = [new Deck(this, 0), new Deck(this, 1)];
  }
  /** Mixer values from the set to the sound. */
  apply() {
    const s = this.set().dj, t = this.ctx.currentTime, to = (p, v) => p.setTargetAtTime(v, t, 0.008), X = xfade(s.xf, s.cut);
    this.d.forEach((d, i) => {
      const q = s.decks[i], f = q.filter; to(d.trim.gain, Math.pow(10, q.trim / 20)); for (const k of ['low', 'mid', 'hi']) to(d.iso.g[k].gain, knobGain(q[k])); to(d.fader.gain, q.vol * q.vol); to(d.xf.gain, X[i]); to(d.echo.gain, q.echo); to(d.reverb.gain, q.reverb); to(d.pfl.gain, d.listen ? 1 : 0);
      to(d.lp.frequency, f < -0.02 ? 20000 * Math.pow(0.004, -f) : 20000); to(d.hp.frequency, f > 0.02 ? 20 * Math.pow(400, f) : 10); to(d.lp.Q, f < -0.02 ? 4 : -3); to(d.hp.Q, f > 0.02 ? 4 : -3); d.setPitch(q.pitch);
    });
    const lead = this.d.find(d => d.playing) || this.d[0]; if (lead.track) to(this.delay.delayTime, Math.min(1.9, 45 / lead.bpm));      // a dotted eighth, in time
  }
  /** Follow the project: load what each deck should hold, drop what was removed. */
  async follow() { const s = this.set().dj; await Promise.all(this.d.map(async (d, i) => { const id = s.decks[i].track, tr = s.crate.find(x => x.id === id) || null; if (!tr) d.empty(); else if (d.track?.id !== id) await d.load(tr); else d.track = tr; })); this.apply(); }
  /** What a deck follows: the other deck if it plays, or the Live clock. Returns { bpm, beat } or null. */
  leader(d) { const o = this.d[1 - d.i]; if (o.playing && o.track) return { bpm: o.bpm, beat: o.beat(), deck: o }; const c = this.other?.(); return c || null; }
  match(d, L) { const all = [1, 2, 0.5].map(k => (L.bpm * k / d.track.bpm - 1) * 100).sort((a, b) => Math.abs(a) - Math.abs(b)); return Math.abs(all[0]) <= 50 ? all[0] : null; }
  /** Put the beats of a deck on the leader's beats. */
  align(d, now = false) {
    const L = this.leader(d); if (!L || !d.track) return; const p = this.match(d, L); if (p === null) return; if (Math.abs(p - d.set.pitch) > 1e-6) { this.note((s) => { s.dj.decks[d.i].pitch = p; }, true); d.setPitch(p); }
    if (!d.playing) return; const t = this.ctx.currentTime, k = d.bpm / L.bpm, lb = L.deck ? L.deck.beat(L.deck.pos(t) / L.deck.sr) : L.beat, u = Math.max(1, Math.round(k)), want = lb * k, have = d.beat(d.pos(t) / d.sr); let e = (want - have) % u; if (e > u / 2) e -= u; if (e < -u / 2) e += u; if (k < 0.75) { e = (want - have) % 0.5; if (e > 0.25) e -= 0.5; if (e < -0.25) e += 0.5; }
    if (d.pushed) { d.pushed = false; d.off = e; return; } e -= d.off; if (now || Math.abs(e) * 60 / d.bpm > 0.002) d.send({ seek: d.pos(t) + e * 60 / d.track.bpm * d.sr, at: t });
  }
  tick() { const now = performance.now(); for (const d of this.d) { const o = this.d[1 - d.i]; if (d.set?.sync && d.playing && !d.st.held && now - d.touch > 350 && now - o.touch > 350 && !(o.set.sync && o.playing && d.i === 0) && now - (d.last || 0) > 120) { d.last = now; this.align(d); } } }
}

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

// MIDI controllers. Learn mode: click a control, then move something on the controller. The links are kept with Pan's settings, so they work in every project.
// A control has a name made of its place: 'go', 'scene.2', 'clip.0.1' (track, scene), 'chan.0.vol', 'deck.1.hot.3', 'deck.0.k.hi', 'xf', 'pad.4'…
function controlOf(el) {
  const at = (k) => el.closest(`[data-${k}]`)?.dataset[k], a = el.closest('button[data-a], input[data-a]')?.dataset.a, s = getSet(), i = +at('deck');
  if (el.closest('.lv-bar')) return { play: 'play', fade: 'fade', tap: 'tap', mvol: 'master' }[a] || null;
  if (LOOK.view === 'live') { const S = songOf(s).scenes, sc = (id) => S.findIndex(x => x.id === id), ch = (id) => s.channels.findIndex(x => x.id === id); if (a === 'go') return 'go'; if (at('cell')) { const [c, x] = at('cell').split(':'); return `clip.${ch(c)}.${sc(x)}`; } if (at('ch') && ['vol', 'mute', 'solo', 'stop'].includes(a)) return `chan.${ch(at('ch'))}.${a}`; if (at('scene') && a === 'scene') return `scene.${sc(at('scene'))}`; if (at('song')) return `song.${s.songs.findIndex(g => g.id === at('song'))}`; return null; }
  if (LOOK.view === 'smp') { const p = at('pad'), k = at('knob'); return p !== undefined ? `pad.${p}` : k ? `smp.${k}` : null; }
  if (a === 'xf') return 'xf'; if (!Number.isInteger(i)) return null; const kill = el.closest('[data-kill]')?.dataset.kill, knob = at('knob'); if (kill) return `deck.${i}.kill.${kill}`; if (knob) return `deck.${i}.k.${knob}`; if (at('hot')) return `deck.${i}.hot.${at('hot')}`; if (at('loop')) return `deck.${i}.loop.${at('loop')}`; if (el.closest('.dj-jog')) return `deck.${i}.jog`;
  return ['play', 'cue', 'sync', 'lock', 'pitch', 'vol', 'back', 'ahead', 'halve', 'twice', 'listen'].includes(a) ? `deck.${i}.${a}` : null;
}
const MAPPABLE = 'button, input[type=range], .lv-k, .dj-jog, .lv-pad, .lv-song';

class Midi {
  constructor(live) { this.L = live; this.names = []; this.learning = false; this.picked = null; this.near = new Map(); this.last = {}; this.map = { ...(M.ui.SET.pan_live_midi || {}) }; }
  async open() {
    if (this.acc || !navigator.requestMIDIAccess) return; this.acc = true; try { this.acc = await navigator.requestMIDIAccess(); } catch { this.acc = null; return; }
    const hook = () => { this.names = []; for (const i of this.acc.inputs.values()) { this.names.push(i.name); if (!i.panLive) { i.panLive = true; i.addEventListener('midimessage', (e) => this.message(e.data)); } } if (this.L.shown) this.L.view.drawBar(); }; hook(); this.acc.addEventListener('statechange', hook);
  }
  keyOf(id) { return Object.keys(this.map).find(k => this.map[k] === id); }
  text(k) { const m = /^([cnp])(\d+)\.(\d+)$/.exec(k || ''); return m ? T({ c: 'mCC', n: 'mNote', p: 'mBend' }[m[1]], { n: m[3], ch: +m[2] + 1 }) : ''; }
  save() { M.ui.setSetting('pan_live_midi', { ...this.map }); this.near.clear(); }
  learn(on = !this.learning) { this.learning = on; this.picked = null; if (on) this.open(); this.L.view.render(); }
  pick(el) { const id = controlOf(el); if (!id) return; const n = el.closest(MAPPABLE); this.picked = { id, name: (n?.getAttribute('aria-label') || n?.title || n?.textContent || id).split(/[.:(]/)[0].trim().slice(0, 60) }; this.L.view.marks(); }
  forget(el) { const id = controlOf(el); for (const k of Object.keys(this.map)) if (this.map[k] === id) delete this.map[k]; this.save(); this.L.view.marks(); }
  clear() { this.map = {}; this.save(); this.L.view.marks(); }
  async message([st, a, b]) {
    const L = this.L, type = st & 0xf0, ch = st & 15; if (!L.shown && !L.playing) return; let k, v, on;
    if (type === 0xb0) { k = `c${ch}.${a}`; v = b / 127; on = b >= 64; } else if (type === 0x90 || type === 0x80) { k = `n${ch}.${a}`; on = type === 0x90 && b > 0; v = on ? b / 127 : 0; } else if (type === 0xe0) { k = `p${ch}.0`; v = ((b << 7) | a) / 16383; on = v > 0.5; } else return;
    if (this.learning) { if (!this.picked || (type === 0x90 && !on) || type === 0x80) return; this.map[k] = this.picked.id; this.save(); return L.view.marks(); }
    const id = this.map[k]; await L.audio(); if (id) return this.act(id, v, on, k, b, type);
    if (type === 0xb0 || type === 0xe0 || !L.shown) return; const kit = kitOf(getSet()), i = a - ROOT; if (on) { L.pads.hit(kit, i, v); if (LOOK.view === 'smp') L.view.pages.smp.pick(i, false); } else L.pads.up(kit, i);
  }
  /** Knobs and faders wait until the hand reaches the value on screen, so nothing jumps. */
  catch(id, now, v) { const n = this.near.get(id); this.near.set(id, { v, t: performance.now(), held: n?.held || false }); const e = this.near.get(id), jump = Math.abs(now - v); if (e.held && jump < 0.25) return true; e.held = jump < 0.04 || (!!n && (n.v - now) * (v - now) <= 0); return e.held; }
  slide(id, lo, hi, get, put, v, bend = 0) {
    const now = (get() - lo) / (hi - lo); if (!this.catch(id, now, v)) return; let x = lo + v * (hi - lo); if (bend && Math.abs(v - 0.5) < 0.006) x = 0; const t = performance.now(); if (this.last.id !== id || t - this.last.t > 1500) this.L.grab(); this.last = { id, t }; this.L.move((s) => put(s, x), false); this.L.view.reflect(id, x);
  }
  /** v: 0..1. on: pressed. Buttons act when pressed; CUE and the pads also listen to the release. */
  act(id, v, on, key, raw, type) {
    const L = this.L, s = getSet(), p = id.split('.'), was = this.last[key]; this.last[key] = on; const down = on && (type === 0x90 || !was), up = !on && (type !== 0xb0 || was), live = L.view.pages.live;
    if (id === 'xf') return this.slide(id, -1, 1, () => s.dj.xf, (q, x) => { q.dj.xf = x; }, v, 1); if (id === 'master') return this.slide(id, -60, 6, () => s.master.vol, (q, x) => { q.master.vol = x; }, v);
    if (p[0] === 'chan' && p[2] === 'vol') { const c = s.channels[p[1]]; return c && this.slide(id, -60, 6, () => c.vol, (q, x) => { q.channels[p[1]].vol = x; }, v); }
    if (p[0] === 'deck' && L.decks) {
      const i = +p[1], d = L.decks.d[i], q = s.dj.decks[i], put = (k) => (z, x) => { z.dj.decks[i][k] = x; };
      if (p[2] === 'k') { const lo = { trim: -12, echo: 0, reverb: 0 }[p[3]] ?? -1; return this.slide(id, lo, p[3] === 'trim' ? 12 : 1, () => q[p[3]], put(p[3]), v, lo < 0); } if (p[2] === 'vol') return this.slide(id, 0, 1, () => q.vol, put('vol'), v);
      if (p[2] === 'pitch') return this.slide(id, -q.range, q.range, () => q.pitch, (z, x) => { z.dj.decks[i].pitch = x; z.dj.decks[i].sync = false; }, v, 1);
      if (p[2] === 'jog') { const n = raw > 32 && raw < 96 ? raw - 64 : raw >= 96 ? raw - 128 : raw; return d.nudge(n * 0.02); }      // turning knobs send either 1 / 127 or 65 / 63
      if (p[2] === 'cue') { if (down) d.cueDown(); else if (up) d.cueUp(); return; } if (!down) return; if (p[2] === 'hot') return d.hot(+p[3]); if (p[2] === 'loop') return d.loopBeats(+id.split('loop.')[1]); if (p[2] === 'kill') return L.quiet((z) => { const e = z.dj.decks[i]; e[p[3]] = e[p[3]] <= -0.99 ? 0 : -1; }); return L.view.pages.dj.act(i, p[2]);
    }
    if (p[0] === 'smp') { const n = L.view.page.querySelector(`[data-knob="${p[1]}"]`); if (n) { const lo = +n.dataset.lo, x = lo + v * (n.dataset.hi - lo); if (this.catch(id, (n._v - lo) / (n.dataset.hi - lo), v)) { paintKnob(n, x); const t = performance.now(), whole = this.last.id !== id || t - this.last.t > 1500; this.last = { id, t }; L.view.pages.smp.knob(p[1], Math.abs(x) < 0.02 && lo < 0 ? 0 : x, n, whole); } } return; }
    if (p[0] === 'pad') { const k = kitOf(s); return down ? L.pads.hit(k, +p[1], type === 0x90 ? v : 0.9) : up && L.pads.up(k, +p[1]); }
    if (!down) return; const S = songOf(s).scenes; if (id === 'go') return L.go(); if (id === 'play') return L.toggle(); if (id === 'fade') return L.session.fade(LOOK.fade); if (id === 'tap') return L.view.tap(); if (p[0] === 'scene' && S[p[1]]) { live.sel = S[p[1]].id; return L.launchScene(S[p[1]].id); } if (p[0] === 'song' && s.songs[p[1]]) return live.choose(s.songs[p[1]].id);
    if (p[0] === 'clip' && s.channels[p[1]] && S[p[2]]) return L.launch(s.channels[p[1]].id, S[p[2]].id); if (p[0] === 'chan' && s.channels[p[1]]) { const c = s.channels[p[1]].id; if (p[2] === 'stop') return L.launch(c, null); L.move((z) => { const e = z.channels[p[1]]; e[p[2]] = !e[p[2]]; }); }
  }
}

const CSS = `
#liveWS{display:none;flex-direction:column;overflow:hidden}body.live-tab #liveWS{display:flex}body.live-tab #mixWS{display:none!important}
body.live-on #wsTabs [data-wsid=live]::before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--acc);margin-inline-end:6px}
.lv-bar{display:flex;flex-wrap:wrap;align-items:center;gap:7px;padding:0 12px;min-height:42px;background:var(--header);color:var(--htext,var(--text));border-bottom:1px solid var(--line)}
.lv-bar label{display:flex;align-items:center;gap:6px;color:var(--muted)}.lv-bar input[type=number]{width:66px}.lv-bar input[type=range]{width:66px;accent-color:var(--acc)}.lv-pos{min-width:46px;font-variant-numeric:tabular-nums;font-weight:700}.lv-bar .sp{flex:1}.lv-out{display:flex;align-items:center;gap:8px}.lv-bar .icb,.lv-bar label{white-space:nowrap}.lv-bar select{max-width:112px}.lv-tabs button{padding:0 11px!important}
.lv-tabs{display:flex;align-self:stretch;margin-inline-end:6px}.lv-tabs button{display:flex;align-items:center;gap:6px;border:0;border-radius:0;background:none;padding:0 14px;color:var(--muted);font-weight:700}.lv-tabs button:hover{color:var(--text)}.lv-tabs button.on{background:var(--raised);color:var(--text);box-shadow:inset 0 -2px 0 var(--acc)}
.lv-warn{flex:0 0 calc(100% + 24px);box-sizing:border-box;margin:0 -12px;padding:8px 12px;background:color-mix(in srgb,var(--danger) 18%,var(--panel));border-top:1px solid var(--danger);color:var(--text)}
.lv-page{flex:1;min-height:0;display:flex}.over{outline:2px solid var(--acc);outline-offset:-2px}
.lv-empty{margin:auto;max-width:400px;padding:16px;text-align:center;color:var(--muted);line-height:1.5}.lv-empty b{display:block;color:var(--text);font-size:15px;margin-bottom:6px}.lv-empty button{margin-top:12px}
.lv-m{width:8px;border-radius:4px;background:var(--field);position:relative;overflow:hidden}.lv-m u{--v:0;position:absolute;inset:0;background:var(--c,var(--acc));transform-origin:bottom;transform:scaleY(var(--v))}.lv-m.h{width:auto;height:6px;border-radius:3px;flex:1;min-width:40px}.lv-bar .lv-m.h{flex:0 0 48px}.lv-m.h u{transform-origin:left;transform:scaleX(var(--v))}.lv-m u.hot{background:var(--danger)}
.lv-side{flex:0 0 176px;display:flex;flex-direction:column;gap:8px;padding:10px;background:var(--panel);border-inline-end:1px solid var(--line);min-height:0}.lv-side h4{margin:0;font-size:12px;color:var(--muted)}.lv-songs{overflow:auto;display:flex;flex-direction:column;gap:2px;margin:0 -4px}
.lv-song{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:var(--radius);cursor:pointer}.lv-song:hover{background:var(--raised)}.lv-song.on{background:var(--sel)}.lv-song em{font-style:normal;color:var(--muted);min-width:14px}.lv-song span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lv-song small{color:var(--muted);font-variant-numeric:tabular-nums}.lv-song.play em{color:var(--acc);font-weight:700}
.lv-side>.icb{align-self:flex-start}.lv-go{margin-top:auto;padding:12px;text-align:start;white-space:normal}.lv-go small,.lv-go b{display:block}.lv-go small{opacity:.75}.lv-go b{font-size:15px}
.lv-body{flex:1;min-width:0;overflow:auto;display:flex;padding:10px}.lv-grid{display:grid;gap:4px;align-content:start;justify-content:start;height:max-content}
.lv-name{font-weight:700;flex:none;line-height:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lv-row{display:flex;gap:3px}.lv-row button{flex:1;padding:0;height:20px;font-size:11px;display:flex;align-items:center;justify-content:center}
.lv-chan{display:flex;flex-direction:column;justify-content:center;gap:4px;padding:4px 8px;border-radius:var(--radius);background:var(--panel);box-sizing:border-box;min-width:0}.logic .lv-chan{border-inline-start:3px solid var(--c);position:sticky;left:-10px;z-index:2}.lv-chan.top{border-top:3px solid var(--c);position:sticky;top:-10px;z-index:2}
.logic .lv-mix{display:flex;align-items:center;gap:6px}.logic .lv-mix input{width:78px;accent-color:var(--c)}.ableton .lv-mix{flex:1;min-height:0;display:flex;justify-content:center;gap:10px}.ableton .lv-mix input{writing-mode:vertical-lr;direction:rtl;width:20px;height:100%;accent-color:var(--c)}.lv-db{text-align:center;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.lv-pad{position:relative;padding:0;overflow:hidden;border-radius:var(--radius);background:color-mix(in srgb,var(--c) 22%,var(--field));border:1px solid color-mix(in srgb,var(--c) 45%,var(--field));text-align:start;min-width:0}.lv-pad:hover{background:color-mix(in srgb,var(--c) 32%,var(--field))}.lv-pad.none{background:var(--field);border:1px solid var(--line);cursor:pointer}.lv-pad.none:hover{background:var(--panel)}
.lv-pad canvas{position:absolute;inset:18px 6px 4px;width:calc(100% - 12px);height:calc(100% - 22px)}.lv-pad span{position:absolute;inset-inline:7px 48px;top:3px;font-size:11px;font-weight:700;overflow:hidden;text-overflow:ellipsis}.lv-pad small{position:absolute;inset-inline-end:7px;top:3px;font-size:11px;color:var(--muted)}.lv-pad i{position:absolute;top:0;bottom:0;left:0;width:2px;background:var(--text);opacity:0}
.lv-pad.play{border-color:var(--c);box-shadow:inset 0 0 0 1px var(--c);background:color-mix(in srgb,var(--c) 42%,var(--field))}.lv-pad.play i{opacity:1}.lv-pad.wait,.lv-scene.wait{animation:lvw .4s steps(2) infinite}@keyframes lvw{50%{opacity:.55}}
.lv-scene{display:flex;flex-direction:column;border-radius:var(--radius);background:var(--panel);overflow:hidden;min-width:0;box-shadow:inset 0 0 0 1px transparent}.lv-scene button{display:flex;align-items:center;gap:6px;border:0;border-radius:0;background:none;padding:3px 8px;min-width:0;font-weight:700}.lv-scene button:hover{background:var(--sel)}.lv-scene span{overflow:hidden;text-overflow:ellipsis}.lv-scene .ghost{font-size:11px;font-weight:400;color:var(--muted);padding:1px 8px;min-height:17px}.lv-scene.sel{box-shadow:inset 0 0 0 1px var(--border2)}.lv-scene.play{background:color-mix(in srgb,var(--acc) 35%,var(--panel))}.logic .lv-scene{position:sticky;top:-10px;z-index:3}
.lv-add{display:flex;align-items:center;justify-content:center;padding:0;border-style:dashed;background:none;color:var(--muted)}
.lv-k{display:flex;flex-direction:column;align-items:center;width:52px;cursor:ns-resize;touch-action:none;user-select:none;border-radius:var(--radius)}.lv-k svg{width:36px;height:36px;fill:none;stroke-linecap:round}.lv-k .tr{stroke:var(--sel);stroke-width:3}.lv-k .va{stroke:var(--c,var(--acc));stroke-width:3}.lv-k circle{fill:var(--panel2)}.lv-k line{stroke:var(--text);stroke-width:2}.lv-k span,.lv-k button{font-size:11px;color:var(--muted);padding:0 6px;line-height:17px}.lv-k button{border-radius:3px;background:var(--raised);color:var(--text)}.lv-k.kill button{background:var(--danger);color:var(--bg)}.lv-k:focus-visible{outline:2px solid var(--acc)}
.dj{flex:1;min-width:0;display:flex;flex-direction:column;overflow:auto;container-type:inline-size}.dj-waves{display:flex;flex-direction:column;gap:2px;background:var(--line);flex:none}.dj-waves canvas{width:100%;height:78px;display:block;cursor:grab;touch-action:none}.dj-waves canvas:active{cursor:grabbing}
.dj-desk{display:grid;grid-template-columns:minmax(330px,1fr) 236px minmax(330px,1fr);gap:8px;padding:8px;flex:none}.dj-deck,.dj-mixer{background:var(--panel);border-radius:8px;padding:10px;min-width:0;display:flex;flex-direction:column;gap:8px}.dj-deck{border-top:3px solid var(--c)}
.dj-deck header{display:flex;align-items:center;gap:10px;min-width:0}.dj-deck header em{font-style:normal;font-weight:700;width:24px;height:24px;border-radius:4px;display:grid;place-items:center;background:var(--c);color:var(--bg)}.dj-deck header div{flex:1;min-width:0}.dj-deck header b,.dj-deck header small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dj-deck header small{color:var(--muted);white-space:pre;font-variant-numeric:tabular-nums}.dj-deck strong{font-size:22px;font-variant-numeric:tabular-nums}.dj-deck.late header small{color:var(--danger)}
.dj-over{width:100%;height:36px;border-radius:4px;background:var(--field);cursor:pointer;touch-action:none}.dj-mid{display:flex;gap:10px;align-items:stretch}.dj-jog{flex:0 0 186px;height:186px;border-radius:50%;position:relative;touch-action:none;cursor:grab;background:radial-gradient(circle,var(--field) 0 20%,var(--raised) 20.5% 76%,var(--panel2) 77% 100%);box-shadow:inset 0 0 0 2px var(--border2)}.dj-jog.held{cursor:grabbing}.dj-deck.playing .dj-jog{box-shadow:inset 0 0 0 2px var(--c)}
.dj-jog i{position:absolute;inset:0;pointer-events:none}.dj-jog i::before{content:'';position:absolute;left:50%;top:13%;width:4px;height:24%;margin-left:-2px;border-radius:2px;background:var(--c)}.dj-jog b{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;font-variant-numeric:tabular-nums;pointer-events:none}
.dj-pads{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:5px;min-width:0}.dj-pads button{padding:0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid var(--border2);background:var(--raised);color:var(--muted);touch-action:none}.dj-pads button.set{background:color-mix(in srgb,var(--h) 60%,var(--field));border-color:var(--h);color:var(--text)}.dj-pads small{font-size:10.5px;min-height:13px}
.dj-tempo{display:flex;flex-direction:column;align-items:center;gap:4px;width:54px;height:186px}.dj-tempo input{writing-mode:vertical-lr;flex:1;min-height:0;width:22px;accent-color:var(--c)}.dj-tempo button{padding:2px 6px;font-size:11px;font-weight:700}.dj-tempo .on{background:var(--c);color:var(--bg);box-shadow:none}.dj-tempo .ghost{font-weight:400;color:var(--muted)}
.dj-run{display:flex;align-items:center;gap:10px}.dj-cue,.dj-play{flex:none;width:52px;height:52px;border-radius:50%;padding:0;display:grid;place-items:center;font-weight:700;border:2px solid var(--border2);background:var(--raised);touch-action:none}.dj-cue.on{border-color:var(--warm);color:var(--warm);box-shadow:none;background:var(--raised)}.dj-play svg:last-child{display:none}.dj-deck.playing .dj-play{border-color:var(--c);color:var(--c)}.dj-deck.playing .dj-play svg:first-child{display:none}.dj-deck.playing .dj-play svg:last-child{display:block}
.dj-loops{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0}.dj-loops .seg button{flex:1;padding:2px 0;height:24px;min-width:0}
.dj-mixer{align-items:center;gap:6px;padding:8px}.dj-chans{display:flex;gap:16px}.dj-chan{display:grid;grid-template-columns:52px 40px;grid-auto-rows:min-content;gap:2px 6px;justify-items:center}.dj-chan .lv-k{grid-column:1}.dj-chan .dj-pfl{grid-area:1/2;margin-top:6px;padding:5px 9px;align-self:start}.dj-pfl.on{background:var(--c);color:var(--bg);box-shadow:none}.dj-fad{grid-area:2/2/span 4;display:flex;gap:6px;height:212px}.dj-fad input{writing-mode:vertical-lr;direction:rtl;width:22px;height:100%;accent-color:var(--c)}
.dj-fxs{display:flex;gap:10px;align-self:stretch;justify-content:center;border-top:1px solid var(--border);padding-top:6px}.dj-fx{display:flex}.dj-x{align-self:stretch;display:flex;align-items:center;gap:6px}.dj-x input{flex:1;min-width:0;accent-color:var(--acc)}.dj-x button{font-size:11px;padding:2px 6px}
.dj-crate{flex:1;min-height:120px;margin:0 8px 8px;background:var(--panel);border-radius:8px;overflow:auto}.dj-chead{display:flex;align-items:center;gap:12px;padding:8px 10px;position:sticky;top:0;background:var(--panel);z-index:1}.dj-crate table{width:100%;border-collapse:collapse}.dj-crate th{font-weight:400;color:var(--muted);text-align:start;padding:3px 10px}.dj-crate td{padding:4px 10px;border-top:1px solid var(--line);font-variant-numeric:tabular-nums}.dj-crate tr[data-track]:hover{background:var(--raised)}.dj-crate td:nth-child(2){width:60%}.dj-crate td button{padding:1px 8px;margin-inline-end:4px;font-size:12px}
@container (max-width:1060px){.dj-jog{flex-basis:148px;height:148px}.dj-tempo{height:148px}}
@container (max-width:920px){.dj-desk{grid-template-columns:1fr 1fr}.dj-mixer{grid-column:1/3;grid-row:2;flex-direction:row;justify-content:center;gap:18px}.dj-fxs{border:0;flex-direction:column;align-self:center}.dj-x{flex:1;align-self:center}}
.sm{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;padding:8px;overflow:auto;container-type:inline-size}.sm-wave{width:100%;flex:1 1 200px;min-height:150px;border-radius:8px;display:block;touch-action:none}.sm-low{display:grid;grid-template-columns:minmax(300px,1fr) minmax(330px,1fr);gap:8px;flex:none}.sm-pads,.sm-edit{background:var(--panel);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0}
.sm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;flex:1}.sm-grid button{position:relative;min-width:0;height:74px;padding:0;overflow:hidden;background:color-mix(in srgb,var(--c) 18%,var(--field));border:1px solid color-mix(in srgb,var(--c) 40%,var(--field));touch-action:none}.sm-grid button:disabled{background:var(--field);border-color:var(--line);opacity:1}.sm-grid canvas{position:absolute;inset:18px 6px 6px;width:calc(100% - 12px);height:calc(100% - 24px);opacity:.75;pointer-events:none}.sm-grid b{position:absolute;inset-inline-start:7px;top:3px;font-size:12px}.sm-grid small{position:absolute;inset-inline-end:7px;top:4px;font-size:11px;color:var(--muted)}.sm-grid .sel{border-color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}.sm-grid .hit{background:color-mix(in srgb,var(--c) 62%,var(--field))}
.sm-opts,.sm-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}.sm-row{gap:6px}.sm-opts label,.sm-edit label{display:flex;align-items:center;gap:6px;color:var(--muted)}.sm-edit header{display:flex;align-items:center;gap:10px}.sm-edit header small{color:var(--muted);flex:1;font-variant-numeric:tabular-nums}.sm-one{width:100%;height:64px;flex:1 1 64px;min-height:50px;max-height:130px;border-radius:4px;background:var(--field)}.sm-knobs{display:flex;justify-content:space-between;gap:4px}.sm-knobs .lv-k{width:62px}.lv-k em{font-style:normal;font-size:11px;font-variant-numeric:tabular-nums}
@container (max-width:680px){.sm-low{grid-template-columns:1fr}}
.lv-learn{flex:0 0 calc(100% + 24px);box-sizing:border-box;margin:0 -12px;padding:8px 12px;display:flex;align-items:center;gap:8px;background:color-mix(in srgb,var(--acc) 22%,var(--panel));color:var(--text);border-top:1px solid var(--acc)}.learn .can{outline:1px dashed var(--acc);outline-offset:-1px;cursor:pointer!important}.learn .has{outline-style:solid;outline-width:2px}.learn .pick{outline:3px solid var(--text)}
.lv-help{position:fixed;inset:0;z-index:60;background:#000a;display:grid;place-items:center;padding:24px}.lv-hbox{position:relative;width:min(760px,100%);max-height:100%;overflow:auto;box-sizing:border-box;padding:24px 32px;background:var(--panel);color:var(--text);border:1px solid var(--border2);border-radius:10px;line-height:1.55;user-select:text}.lv-hbox [data-x]{position:sticky;top:0;float:inline-end;background:var(--raised)}.lv-hbox h1{font-size:22px;margin:0 0 8px}.lv-hbox h2{font-size:17px;margin:26px 0 6px}.lv-hbox h3{font-size:14px;margin:16px 0 4px}.lv-hbox table{border-collapse:collapse;margin:8px 0}.lv-hbox td,.lv-hbox th{text-align:start;padding:4px 14px 4px 0;border-bottom:1px solid var(--border);vertical-align:top}.lv-hbox a{color:var(--acc2)}.lv-hbox kbd{padding:1px 6px;border-radius:4px;background:var(--field)}
@media (prefers-reduced-motion:reduce){.lv-pad.wait,.lv-scene.wait{animation:none;outline:1px dashed var(--c,var(--acc))}}`;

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

// Sampler: the sound with its cut points on top, sixteen pads and the chosen slice's edits below.
const PADK = ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'Digit1', 'Digit2', 'Digit3', 'Digit4'], BEATS = [0.25, 0.5, 1, 2, 4, 8, 16], PARTS = [2, 4, 8, 12, 16, 24, 32, 48, 64];
const fadeSec = (v) => Math.round(v * v * 1000) / 1000, fadeKnob = (s) => Math.sqrt(Math.min(1, s)), sign = (v, d = 0) => (v > 0 ? '+' : '') + v.toFixed(d);
class SmpPage {
  constructor(view) { this.view = view; this.i = 0; this.bank = 0; this.all = false; this.v = null; this.held = new Map(); }
  get L() { return this.view.live; }
  kit(s = getSet()) { return kitOf(s); }
  src(k = this.kit()) { return k && M.proj.assetOf(k.asset); }
  bar(s) {
    const k = this.kit(s); if (!k) return ''; const opt = (v, t, on) => `<option value="${v}" ${on ? 'selected' : ''}>${esc(t)}</option>`;
    return `<label><select data-s="kit"${attr('kits')} style="max-width:150px" data-user>${s.smp.kits.map(x => opt(x.id, x.name, x === k)).join('')}</select></label><button class="ghost" data-s="kitmenu"${attr('kits')}>${icon('ellipsis')}</button>
      <label>${esc(T('cutBy'))}<select data-s="mode">${opt('hits', T('hits'), k.mode === 'hits')}${opt('beats', T('beatsMode'), k.mode === 'beats')}${opt('equal', T('equal'), k.mode === 'equal')}</select></label>
      ${k.mode === 'hits' ? `<input type="range" data-s="sens" min="0" max="1" step="0.01" value="${k.amount}"${attr('sens')}>` : `<select data-s="amount"${attr('every')}>${(k.mode === 'beats' ? BEATS : PARTS).map(n => opt(n, k.mode === 'beats' ? (n === 1 ? T('oneBeat') : T('nBeats', { n: { 0.25: '¼', 0.5: '½' }[n] || n })) : T('parts', { n }), n === k.amount)).join('')}</select>`}
      <label title="${esc(T('kitBpm'))}">BPM<input type="number" data-s="bpm" min="30" max="300" step="0.1" value="${+k.bpm.toFixed(2)}"></label><button class="primary icb" data-s="send">${esc(T('sendTo'))} ▾</button>`;
  }
  render(root) {
    const s = getSet(), k = this.kit(s); if (this.root !== root) { this.root = root; this.wire(root); }
    if (!k) { root.innerHTML = `<div class="lv-body" data-drop="kit"><div class="lv-empty"><b>${esc(T('smpEmptyT'))}</b>${esc(T('smpEmpty'))}<br><button class="primary" data-a="add">${esc(T('choose'))}</button></div></div>`; return; }
    if (this.of !== k.id) { this.of = k.id; this.i = 0; this.bank = 0; this.v = null; } this.i = Math.max(0, Math.min(k.slices.length - 1, this.i)); const banks = Math.max(1, Math.ceil(k.slices.length / 16)); this.bank = Math.min(this.bank, banks - 1);
    const pad = (n) => { const i = this.bank * 16 + n, q = k.slices[i], key = PADK[n].slice(-1); return `<button data-pad="${i}" style="--c:${this.color(i)}" ${q ? '' : 'disabled'} class="${i === this.i ? 'sel' : ''}" title="${q ? esc(T('padTip', { n: i + 1, k: key, note: ROOT + i })) : ''}"><b>${q ? i + 1 : ''}</b><canvas width="120" height="40"></canvas><small>${key}</small></button>`; }, q = k.slices[this.i];
    const kn = (id, label, v, lo, hi, tip, txt) => knob(id, T(label), v, lo, hi, T(tip), `<span>${esc(T(label))}</span><em data-v="${id}">${esc(txt)}</em>`), tog = (id, label, tip) => `<button data-t="${id}" class="${q[id] ? 'on' : ''}" aria-pressed="${!!q[id]}" title="${esc(T(tip))}">${esc(T(label))}</button>`, song = songOf(s);
    root.innerHTML = `<div class="sm" data-drop="kit"><canvas class="sm-wave" title="${esc(T('waveSmp'))}"></canvas><div class="sm-low"><section class="sm-pads"><div class="sm-grid">${[3, 2, 1, 0].map(r => [0, 1, 2, 3].map(c => pad(r * 4 + c)).join('')).join('')}</div>
      <div class="sm-opts">${banks > 1 ? `<div class="seg">${Array.from({ length: banks }, (_, b) => `<button data-bank="${b}" class="${b === this.bank ? 'on' : ''}" title="${esc(T('bank', { a: b * 16 + 1, b: Math.min(k.slices.length, b * 16 + 16) }))}">${'ABCD'[b]}</button>`).join('')}</div>` : ''}<label title="${esc(T('gateTip'))}"><input type="checkbox" data-s="gate" ${k.gate ? 'checked' : ''}>${esc(T('gate'))}</label><label title="${esc(T('cutSelfTip'))}"><input type="checkbox" data-s="mono" ${k.mono ? 'checked' : ''}>${esc(T('cutSelf'))}</label></div></section>
      ${q ? `<section class="sm-edit" style="--c:${this.color(this.i)}"><header><b>${esc(T('slice', { n: this.i + 1, m: k.slices.length }))}</b><small data-v="len"></small><label title="${esc(T('allTip'))}"><input type="checkbox" data-s="all" ${this.all ? 'checked' : ''}>${esc(T('allSl'))}</label></header><canvas class="sm-one"></canvas>
        <div class="sm-knobs">${kn('pitch', 'pitch', q.pitch, -24, 24, 'pitchK', sign(q.pitch))}${kn('stretch', 'stretch', q.stretch, -1, 1, 'stretchK', Math.round(2 ** q.stretch * 100) + '%')}${kn('gain', 'gainS', q.gain, -24, 24, 'gainK', sign(q.gain, 1) + ' dB')}${kn('fi', 'fadeIn', fadeKnob(q.fi), 0, 1, 'fadeInK', Math.round(q.fi * 1000) + ' ms')}${kn('fo', 'fadeOut', fadeKnob(q.fo), 0, 1, 'fadeOutK', Math.round(q.fo * 1000) + ' ms')}</div>
        <div class="sm-row">${tog('rev', 'rev', 'revTip')}${tog('norm', 'norm', 'normTip')}${tog('keep', 'keepLen', 'keepTip')}</div><div class="sm-row"><button data-a="fit" title="${esc(T('fitTip', { a: +k.bpm.toFixed(1), b: +song.bpm.toFixed(1) }))}">${esc(T('fit'))}</button><button class="ghost" data-a="reset">${esc(T('resetS'))}</button><button class="ghost" data-a="join">${esc(T(this.i ? 'join' : 'dropFirst'))}</button></div></section>` : `<section class="sm-edit"><div class="lv-empty">${esc(T('tooFew'))}</div></section>`}</div></div>`;
    for (const n of root.querySelectorAll('.lv-k')) paintKnob(n, { fi: fadeKnob(q.fi), fo: fadeKnob(q.fo) }[n.dataset.knob] ?? q[n.dataset.knob]); this.dirty = true; this.paintPads(k); this.warm(k);
  }
  color(i) { return M.proj.COLORS[i % 8]; }
  paintPads(k) { const a = this.src(k); if (!a) return; for (const n of this.root.querySelectorAll('[data-pad]')) { const i = +n.dataset.pad, q = k.slices[i]; if (q) this.shape(n.querySelector('canvas'), a.buffer, q.a, q.b, this.color(i), q.rev); } }
  shape(cv, buffer, a, b, color, rev) { const g = cv.getContext('2d'), W = cv.width, H = cv.height, x = buffer.getChannelData(0), i0 = a * buffer.sampleRate, k = (b - a) * buffer.sampleRate / W; g.clearRect(0, 0, W, H); g.fillStyle = color; for (let p = 0; p < W; p += 2) { let m = 0; const z = rev ? W - p - 2 : p, s = Math.max(1, Math.floor(k * 2 / 40)); for (let i = Math.floor(i0 + z * k); i < i0 + (z + 2) * k && i < x.length; i += s) m = Math.max(m, Math.abs(x[i])); g.fillRect(p, H / 2 - m * H / 2, 1.5, Math.max(1, m * H)); } }
  /** Stretched slices are made ahead, so the pads answer at once. */
  async warm(k) { const job = this.job = {}; for (const [i, q] of k.slices.entries()) { const r = renderSlice(k.asset, q); if (r.wait) { try { await r.wait; } catch { } if (this.job !== job) return; } if (i === this.i) this.showOne(k); } }
  showOne(k) { const q = k.slices[this.i], cv = this.root.querySelector('.sm-one'), b = q && renderSlice(k.asset, q).buffer; if (!cv || !b) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; this.shape(cv, b, 0, b.duration, this.color(this.i), false); this.root.querySelector('[data-v=len]').textContent = b.duration < 1 ? Math.round(b.duration * 1000) + ' ms' : b.duration.toFixed(2) + ' s'; }
  lights() { }
  // ---- the big wave
  frame() {
    const cv = this.view.page.querySelector('.sm-wave'), k = this.kit(), a = this.src(k), pads = this.L.pads; if (!cv || !a) return; const now = pads?.ctx.currentTime || 0, on = pads?.on || []; for (const n of this.view.page.querySelectorAll('[data-pad]')) n.classList.toggle('hit', on.some(v => v.kit === k.id && v.i === +n.dataset.pad));
    const live = on.length > 0, P = this.view.pages.dj.ink.call(this); if (!live && !this.dirty && this.wasLive === false && cv.clientWidth === this.cw && P.bg === this.bg) return; this.dirty = false; this.wasLive = live; this.cw = cv.clientWidth; this.bg = P.bg; const dp = this.view.pages.dj.fit(cv), W = cv.width, H = cv.height, g = cv.getContext('2d'); this.v ||= [0, a.duration]; const [v0, v1] = this.v, X = (t) => (t - v0) / (v1 - v0) * W;
    const key = [k.asset, v0, v1, W, H, P.bg, P.text, JSON.stringify(k.slices.map(q => [q.a, q.b])), this.i].join(); if (this.pic?.key !== key) { const o = document.createElement('canvas'); o.width = W; o.height = H; this.draw(o.getContext('2d'), W, H, dp, k, a, X, P); this.pic = { key, o }; } g.drawImage(this.pic.o, 0, 0);
    g.fillStyle = P.text; for (const v of on) { if (v.at === undefined) continue; let t; if (v.i === -1) t = v.from + now - v.at; else { const q = k.id === v.kit && k.slices[v.i]; if (!q) continue; const f = Math.min(1, (now - v.at) / v.len); t = q.rev ? q.b - f * (q.b - q.a) : q.a + f * (q.b - q.a); } g.fillRect(X(t) - dp, 0, 2 * dp, H); }
  }
  draw(g, W, H, dp, k, a, X, P) {
    g.fillStyle = P.bg; g.fillRect(0, 0, W, H); const top = 18 * dp, x = a.buffer.getChannelData(0), sr = a.buffer.sampleRate, [v0, v1] = this.v, spp = (v1 - v0) * sr / W, mid = top + (H - top) / 2, amp = (H - top) / 2 - 4 * dp, col = new Array(W).fill(P.muted); 
    k.slices.forEach((q, i) => { const l = Math.max(0, X(q.a)), r = Math.min(W, X(q.b)); if (r <= l) return; g.fillStyle = this.color(i); g.globalAlpha = i === this.i ? 0.24 : 0.07; g.fillRect(l, top, r - l, H - top); g.globalAlpha = 1; for (let p = Math.floor(l); p < r; p++) col[p] = this.color(i); });
    if (spp < 6) { g.strokeStyle = P.text; g.lineWidth = dp; g.beginPath(); for (let i = Math.max(0, Math.floor(v0 * sr)); i <= Math.min(x.length - 1, v1 * sr + 1); i++) g.lineTo(X(i / sr), mid - x[i] * amp); g.stroke(); }
    else for (let p = 0; p < W; p += dp) { let mn = 0, mx = 0; const s = Math.floor(v0 * sr + p * spp), e = Math.min(x.length, s + Math.ceil(spp * dp)), st = Math.max(1, Math.floor((e - s) / 60)); for (let i = Math.max(0, s); i < e; i += st) { const v = x[i]; if (v < mn) mn = v; if (v > mx) mx = v; } g.fillStyle = col[Math.floor(p)]; g.fillRect(p, mid - mx * amp, dp, Math.max(1, (mx - mn) * amp)); }
    g.font = `700 ${11 * dp}px sans-serif`; let free = -1e9; k.slices.forEach((q, i) => { const l = X(q.a), sel = i === this.i; if (l < -20 * dp || l > W) return; g.fillStyle = sel ? P.text : this.color(i); g.fillRect(l, 0, (sel ? 2 : 1) * dp, H); const w = (i > 8 ? 20 : 14) * dp; if (l > free || sel) { g.fillRect(l, 0, w, 15 * dp); g.fillStyle = P.bg; g.fillText(i + 1, l + 4 * dp, 11.5 * dp); free = l + w; } });
    const q = k.slices[this.i], e = q && X(q.b); if (e >= 0 && e <= W + 2) { g.fillStyle = P.text; for (let y = 0; y < H; y += 7 * dp) g.fillRect(e - dp, y, 2 * dp, 4 * dp); g.fillRect(e - 7 * dp, H - 14 * dp, 7 * dp, 14 * dp); }
  }
  look(a, b) { const d = this.src().duration, w = Math.max(0.01, Math.min(d, b - a)); a = Math.max(0, Math.min(d - w, a)); this.v = [a, a + w]; this.dirty = true; }
  time(e) { const r = this.view.page.querySelector('.sm-wave').getBoundingClientRect(), [a, b] = this.v; return a + (e.clientX - r.left) / r.width * (b - a); }
  /** What is under the pointer: a start marker, the chosen slice's end, or a slice. */
  under(e) { const k = this.kit(), r = this.view.page.querySelector('.sm-wave').getBoundingClientRect(), px = (this.v[1] - this.v[0]) / r.width, t = this.time(e), q = k.slices[this.i], y = e.clientY - r.top; if (q && Math.abs(q.b - t) < 6 * px && (y > r.height * 0.6 || !k.slices.some(s => Math.abs(s.a - q.b) < 1e-6))) return { end: this.i, t }; let best = -1, d = 7 * px; k.slices.forEach((s, i) => { const m = t - s.a, near = y < 16 ? (m > -4 * px && m < 18 * px ? Math.abs(m) / 3 : 1e9) : Math.abs(m); if (near < d) { d = near; best = i; } }); return best >= 0 ? { mark: best, t } : { slice: k.slices.findIndex(s => t >= s.a && t < s.b), t }; }
  snap(t, free) { if (free) return t; const b = this.src().buffer, sr = b.sampleRate; return zeroNear(b.getChannelData(0), Math.round(t * sr), Math.round(sr * 0.002)) / sr; }
  // ---- changes
  change(fn, redraw = true) { this.L.playing ? perform((s) => fn(this.kit(s), s)) : edit((s) => fn(this.kit(s), s)); this.L.changed(redraw); this.dirty = true; }
  pick(i, play = true) { const k = this.kit(); if (!k?.slices[i]) return; if (i !== this.i || Math.floor(i / 16) !== this.bank) { this.i = i; this.bank = Math.floor(i / 16); this.render(this.view.page); } if (play) this.play(i); }
  async play(i, vel) { const k = this.kit(); await this.L.audio(); return this.L.pads.hit(k, i, vel); }
  recut(k) { const a = this.src(k); k.slices = a ? cutSlices(k, a) : k.slices; }
  each(k) { return this.all ? k.slices : [k.slices[this.i]]; }
  cut(t) { const k = this.kit(); if (k.slices.length >= MAXS) return; this.change((q) => { const i = q.slices.findIndex(s => t > s.a + MINLEN && t < s.b - MINLEN); if (i >= 0) { q.slices.splice(i + 1, 0, { ...q.slices[i], a: t }); q.slices[i].b = t; this.i = i + 1; } else if (!q.slices.some(s => Math.abs(s.a - t) < MINLEN || Math.abs(s.b - t) < MINLEN)) { const j = q.slices.findIndex(s => s.a > t), n = j < 0 ? q.slices.length : j; q.slices.splice(n, 0, plainSlice(t, j < 0 ? this.src(q).duration : q.slices[j].a)); this.i = n; } }); this.play(this.i); }
  join(i = this.i) { const k = this.kit(); if (k.slices.length < 2) return; this.change((q) => { const [s] = q.slices.splice(i, 1), p = q.slices[i - 1]; if (p && Math.abs(p.b - s.a) < 1e-6) p.b = s.b; this.i = Math.max(0, i - 1); }); }
  knob(id, v, n, whole) {
    if (id === 'pitch') v = Math.round(v); if (id === 'gain') v = Math.round(v * 2) / 2; const put = (s) => { if (id === 'fi' || id === 'fo') s[id] = fadeSec(v); else s[id] = v; }; if (whole) this.L.grab(); this.L.move((s) => { for (const q of this.each(this.kit(s))) put(q); }, false);
    const q = this.kit().slices[this.i]; n.querySelector('em').textContent = { pitch: () => sign(q.pitch), stretch: () => Math.round(2 ** q.stretch * 100) + '%', gain: () => sign(q.gain, 1) + ' dB', fi: () => Math.round(q.fi * 1000) + ' ms', fo: () => Math.round(q.fo * 1000) + ' ms' }[id](); clearTimeout(this.wait); this.wait = setTimeout(() => { this.warm(this.kit()); this.play(this.i); }, 220);
  }
  async space() { await this.L.audio(); const p = this.L.pads; if (p.on.length) return p.off(); p.source(this.src(), this.kit().slices[this.i]?.a || 0); }
  open(asset) { this.L.show('smp'); this.drop([asset], 'kit'); }
  async drop(ids) {
    const list = [], doc = M.proj.P.doc; for (const id of ids) { const a = M.proj.assetOf(id); if (!a) continue; const r = await analyse(a.buffer, songOf(getSet()).bpm), long = a.duration > 40, k = { id: uid('k'), name: a.name, asset: id, bpm: r.bpm, mode: long ? 'beats' : 'hits', amount: long ? 16 : 0.6, gate: false, mono: true, slices: [] }; if (long) { const g = await beatGrid(a.buffer); k.bpm = g.bpm; } this.recut(k); if (k.slices.length < 3 && !long && a.duration > 1) { const h = { ...k, amount: 0.85 }; this.recut(h); if (h.slices.length > k.slices.length) Object.assign(k, h); } list.push(k); }
    if (!list.length || M.proj.P.doc !== doc) return; const put = (s) => { s.smp.kits.push(...list); s.smp.cur = list[0].id; }; this.L.playing ? perform(put) : edit(put); this.L.changed();
  }
  dropOwn(from) { const [k, a, b] = from.split(':'), s = getSet(), id = k === 'cell' ? s.clips[keyOf(a, b)]?.asset : k === 'track' ? trackOf(s, a)?.asset : null; if (id) this.drop([id]); }
  /** Beats from the first slice, so slices sent to Pan keep their rhythm at the project's tempo. */
  timing(k) { const f = k.bpm / 60; return k.slices.map((q, i) => [(q.a - k.slices[0].a) * f, ((k.slices[i + 1]?.a ?? q.b) - q.a) * f]); }
  sendMenu(e) {
    const k = this.kit(), i = this.i, busy = async (f) => { const done = M.shared.busy(T('stretching')); try { return await f(); } catch (x) { M.ui.toast(x.message, 'warn'); } finally { done(); } }, mixer = () => import('/static/js/mixer.js'), go = () => document.querySelector('#wsTabs [data-wsid=mix]')?.click(), kits = async (which) => { const ids = await busy(() => Promise.all(which.map(n => sliceAsset(k, n)))); if (ids) (await import('/static/js/kits.js')).addAssets(ids, 'kit'); }; if (!k?.slices.length) return;
    M.ui.menuAt(e.target.closest('button'), [
      [T('toMidi'), () => busy(async () => { const inst = await bakeKit(k), m = await mixer(), tm = this.timing(k), id = uid('m'), end = tm.at(-1)[0] + tm.at(-1)[1], notes = tm.map(([t, d], n) => ({ p: ROOT + n, v: 0.8, t, d: Math.max(0.05, d) })); go(); M.proj.checkpoint(); M.proj.P.doc.midis[id] = { id, name: k.name, beats: Math.max(1, Math.round(end * 100) / 100 % 1 < 0.02 ? Math.round(end) : Math.ceil(end)), notes, instrument: inst }; const d = M.proj.P.doc.mixer, tr = M.proj.newTrack(k.name.slice(0, 30), d.tracks.length, 'midi', inst); tr.clips.push({ id: M.proj.newId('c'), midi: id, start: 0, offset: 0, len: M.proj.P.doc.midis[id].beats * 60 / d.bpm, loop: false }); d.tracks.push(tr); M.proj.markDirty(); m.onShow(); M.ui.toast(T('sentMidi')); }), '', false, false, 'piano'],
      [T('toClips'), () => busy(async () => { const ids = await Promise.all(k.slices.map((_, n) => sliceAsset(k, n))), m = await mixer(), tm = this.timing(k); go(); M.proj.checkpoint(); const d = M.proj.P.doc.mixer, spb = 60 / d.bpm, tr = M.proj.newTrack(k.name.slice(0, 30), d.tracks.length); ids.forEach((id, n) => { const a = M.proj.assetOf(id), room = (n < tm.length - 1 ? tm[n + 1][0] - tm[n][0] : 1e9) * spb; tr.clips.push({ id: M.proj.newId('c'), asset: id, start: tm[n][0] * spb, offset: 0, len: Math.min(a.duration, room), gain: 0, rate: 1, fadeIn: 0, fadeOut: a.duration > room ? 0.004 : 0, name: a.name }); }); d.tracks.push(tr); M.proj.markDirty(); m.onShow(); M.ui.toast(T('sentClips', { n: ids.length })); }), '', false, false, 'audio-lines'],
      [T('toOne'), () => busy(async () => { const id = await sliceAsset(k, i); go(); (await mixer()).placeAssets([id]); }), '', false, false, 'audio-waveform'], null,
      [T('toKit'), () => kits(k.slices.map((_, n) => n)), '', false, false, 'folder-tree'], [T('toKitOne'), () => kits([i]), '', false, false, 'folder-tree'], null, [T('toLive'), () => busy(async () => { const id = await sliceAsset(k, i); await this.L.show('live'); await this.view.pages.live.drop([id], 'new'); }), '', false, false, 'layout-grid']]);
  }
  wire(root) {
    const on = (t, f, o) => root.addEventListener(t, (e) => { if (LOOK.view === 'smp') return f(e); }, o), L = this.L;
    on('click', async (e) => {
      const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a, t = b.dataset.t; if (b.dataset.bank) { this.bank = +b.dataset.bank; return this.render(root); } if (a === 'add') return this.drop(await L.pick());
      if (t) { const v = !this.kit().slices[this.i][t]; this.change((k) => { for (const q of this.each(k)) q[t] = v; }); return this.play(this.i); } if (a === 'join') return this.join(); if (a === 'reset') { this.change((k) => { for (const q of this.each(k)) Object.assign(q, plainSlice(q.a, q.b)); }); return this.play(this.i); }
      if (a === 'fit') { const v = Math.log2(this.kit().bpm / songOf(getSet()).bpm); if (Math.abs(v) <= 1) this.change((k) => { for (const q of k.slices) q.stretch = v; }); }
    });
    on('change', (e) => { const s = e.target.dataset.s, v = e.target.checked; if (s === 'all') this.all = v; if (s === 'gate' || s === 'mono') this.change((k) => { k[s] = v; }); });
    on('pointerdown', (e) => {
      if (e.button) return; const pad = e.target.closest('[data-pad]'), wv = e.target.closest('.sm-wave'); if (pad) { const i = +pad.dataset.pad, k = this.kit(); this.pick(i); const up = () => { removeEventListener('pointerup', up); removeEventListener('pointercancel', up); L.pads?.up(k, i); }; addEventListener('pointerup', up); addEventListener('pointercancel', up); return; } if (!wv) return;
      const u = this.under(e), k = this.kit(); wv.setPointerCapture(e.pointerId); const done = () => { wv.onpointermove = wv.onpointerup = wv.onpointercancel = null; wv.onpointermove = null; };
      if (u.mark !== undefined || u.end !== undefined) {
        const i = u.mark ?? u.end, end = u.end !== undefined, grab = this.time(e) - (end ? k.slices[i].b : k.slices[i].a); let moved = false; if (i !== this.i) { this.i = i; this.bank = Math.floor(i / 16); this.dirty = true; }
        wv.onpointermove = (m) => { if (!moved && Math.abs(m.clientX - e.clientX) < 2) return; if (!moved) L.grab(); moved = true; let t = this.snap(this.time(m) - grab, m.altKey); L.move((s) => { const S = this.kit(s).slices, q = S[i], p = S[i - 1], n = S[i + 1]; if (end) q.b = Math.max(q.a + MINLEN, Math.min(n ? n.a : this.src().duration, t)); else { const joined = p && Math.abs(p.b - q.a) < 1e-6; t = Math.max(p ? (joined ? p.a : p.b) + (joined ? MINLEN : 0) : 0, Math.min(q.b - MINLEN, t)); q.a = t; if (joined) p.b = t; } }, false); this.dirty = true; };
        wv.onpointerup = wv.onpointercancel = () => { done(); this.render(root); this.play(i); }; return;
      }
      if (u.slice >= 0) this.pick(u.slice); const v = [...this.v], w = root.querySelector('.sm-wave').clientWidth; root.querySelector('.sm-wave').onpointermove = (m) => { if (Math.abs(m.clientX - e.clientX) < 4 || !m.buttons) return; const d = (m.clientX - e.clientX) / w * (v[1] - v[0]); this.look(v[0] - d, v[1] - d); };
    });
    on('pointermove', (e) => { const wv = e.target.closest('.sm-wave'); if (wv && !e.buttons && this.v) { const u = this.under(e); wv.style.cursor = u.mark !== undefined || u.end !== undefined ? 'ew-resize' : 'pointer'; } });
    on('dblclick', (e) => { if (e.target.closest('.sm-wave')) { const u = this.under(e); if (u.mark === undefined) this.cut(this.snap(u.t, e.altKey)); } });
    on('wheel', (e) => { if (!e.target.closest('.sm-wave')) return; e.preventDefault(); const [a, b] = this.v, w = b - a; if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) { const d = (e.deltaX || e.deltaY) / 600 * w; return this.look(a + d, b + d); } const t = this.time(e), z = e.deltaY < 0 ? 0.8 : 1.25; this.look(t - (t - a) * z, t + (b - t) * z); }, { passive: false });
    const bar = this.view.bar; let held = false;
    bar.addEventListener('click', (e) => { const s = e.target.closest('button[data-s]')?.dataset.s; if (s === 'send') this.sendMenu(e); if (s === 'kitmenu') this.kitMenu(e); });
    bar.addEventListener('input', (e) => { if (e.target.dataset.s !== 'sens') return; if (!held) L.grab(); held = true; const v = +e.target.value; L.move((s) => { const k = this.kit(s); k.amount = v; this.recut(k); }, false); this.dirty = true; });
    bar.addEventListener('change', (e) => { const s = e.target.dataset.s, v = e.target.value; if (s === 'sens') { held = false; this.render(root); } if (s === 'kit') { store().smp.cur = v; L.changed(); } if (s === 'mode') this.change((k) => { k.mode = v; k.amount = v === 'hits' ? 0.6 : v === 'beats' ? (this.src(k).duration > 40 ? 16 : 1) : 16; this.recut(k); }); if (s === 'amount') this.change((k) => { k.amount = +v; this.recut(k); }); if (s === 'bpm' && +v >= 30 && +v <= 300) this.change((k) => { k.bpm = +v; if (k.mode === 'beats') this.recut(k); }); });
  }
  kitMenu(e) { const k = this.kit(); M.ui.menuAt(e.target.closest('button'), [[T('newKit'), async () => this.drop(await this.L.pick())], [T('kitName'), async () => { const r = await M.ui.ask(T('rename'), [{ label: T('name'), value: k.name }], T('ok')); if (r?.[0].trim()) this.change((q) => { q.name = r[0].trim().slice(0, 60); }); }], null, [T('kitDel'), () => { this.L.pads?.off(); this.change((q, s) => { s.smp.kits = s.smp.kits.filter(x => x.id !== k.id); s.smp.cur = s.smp.kits.at(-1)?.id || null; }); }]]); }
  context(e) { const k = this.kit(); if (!k) return; const pad = e.target.closest('[data-pad]'), wv = e.target.closest('.sm-wave'); if (!pad && !wv) return; const u = wv ? this.under(e) : null, i = pad ? +pad.dataset.pad : u.mark ?? u.end ?? u.slice; if (k.slices[i]) this.pick(i, false); const q = k.slices[this.i]; M.ui.menu(e, [...(wv ? [[T('addHere'), () => this.cut(this.snap(u.t))]] : []), [T(this.i ? 'join' : 'dropFirst'), () => this.join(), 'Del'], null, [T('zoomTo'), () => { const w = q.b - q.a; this.look(q.a - w * 0.1, q.b + w * 0.1); }], [T('zoomAll'), () => this.look(0, this.src().duration)]]); }
  key(e, k) {
    const kit = this.kit(); if (!kit) return false; const n = PADK.indexOf(e.code); if (n >= 0) { if (!e.repeat) { const i = this.bank * 16 + n; this.held.set(e.code, [kit, i]); this.pick(i); } return true; }
    if (e.target.matches?.('input[type=range], .lv-k')) return false; if (k === 'arrowleft' || k === 'arrowright') { this.pick(this.i + (k === 'arrowright' ? 1 : -1)); return true; } if (k === 'delete' || k === 'backspace') { this.join(); return true; } return false;
  }
  keyup(k, e) { const h = this.held.get(e.code); if (h) { this.held.delete(e.code); this.L.pads?.up(...h); } }
}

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
