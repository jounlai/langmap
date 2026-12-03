/**
 * polyglot/music.js — the game's chiptune BGM, synthesized with Web Audio (no
 * audio files). Each stage plays one of the STAGE tracks in turn; the title,
 * the pair puzzle and the menus have their own.
 *
 * A track is 8 bars of 8 eighth-notes:
 *   mel    one string per bar, 8 tokens: a note ("e5", "f#4", "bb3"), "-" holds
 *          the previous note, "." is a rest
 *   chords one chord per bar ("C", "Am", "G7", "Cmaj7", "Bm7"); the bass and the
 *          arpeggio are drawn from it
 *   bass   8 tokens per bar: 1 3 5 8 (chord degree; 8 = octave), "-" hold, "." rest
 *   drums  8 tokens per bar: k kick, s snare, h hat, x kick+hat, o open hat, "." none
 *   arp    true: soft 16th-note chord arpeggio
 *   swing  0–.3: how late the off-beat eighths fall
 *
 *   const m = PQ_MUSIC.create(audioContext);
 *   m.play('stage', 3); m.play('title'); m.duck(true); m.stop();
 */
(function () {
    'use strict';
    const NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
    function midi(tok) {
        const m = /^([a-g])(#|b)?(\d)$/.exec(tok);
        if (!m) return null;
        return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    }
    const hz = n => 440 * Math.pow(2, (n - 69) / 12);
    // chord → semitone offsets from its root, and the root's pitch class
    function chord(name) {
        const m = /^([A-G])(#|b)?(maj7|m7|m|7|sus4)?$/.exec(name);
        const root = NOTE[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
        const q = m[3] || '';
        const iv = q === 'm' ? [0, 3, 7] : q === '7' ? [0, 4, 7, 10] : q === 'maj7' ? [0, 4, 7, 11] : q === 'm7' ? [0, 3, 7, 10] : q === 'sus4' ? [0, 5, 7] : [0, 4, 7];
        return { root: (root + 12) % 12, iv };
    }

    const TRACKS = {
        title: {
            bpm: 100, lead: 'pulse25', swing: .08, arp: true,
            chords: ['C', 'Am', 'F', 'G', 'C', 'Am', 'Dm', 'G'],
            mel: ['e5 - g5 - c6 - g5 -', 'a5 - e5 - c5 - e5 -', 'f5 - a5 - c6 - a5 g5', 'g5 - - - d5 - . .',
                'e5 - d5 c5 g4 - c5 -', 'e5 - c5 a4 e4 - a4 -', 'f4 a4 d5 f5 a5 - g5 f5', 'd5 - b4 - g4 - . .'],
            bass: '1 - - - 5 - - -', drums: 'k . . . h . . .',
        },
        puzzle: {
            bpm: 92, lead: 'triangle', swing: .12, arp: true,
            chords: ['Cmaj7', 'Bm7', 'Am7', 'D', 'Cmaj7', 'Bm7', 'Am7', 'D'],
            mel: ['e5 - - g5 b4 - - .', 'd5 - f#5 - a5 - . .', 'c5 - e5 - g5 - e5 -', 'f#5 - a5 - d5 - . .',
                'g5 - e5 - c5 - b4 -', 'a4 - b4 - d5 - f#5 -', 'e5 - c5 - a4 - c5 e5', 'd5 - - - . . . .'],
            bass: '1 - . 5 - . 8 .', drums: '. . h . . . h .',
        },
        stage: [
            {   // "Off we go" — bouncy, G major
                bpm: 132, lead: 'pulse25', swing: 0, arp: false,
                chords: ['G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D'],
                mel: ['d5 - b4 - g4 a4 b4 d5', 'a4 - f#4 - a4 - d5 -', 'g4 - b4 e5 d5 - b4 -', 'c5 b4 a4 g4 e4 - g4 -',
                    'b4 - d5 - g5 - f#5 e5', 'd5 - a4 - f#4 a4 d5 -', 'e5 d5 c5 b4 a4 - g4 a4', 'b4 - a4 - f#4 a4 d5 -'],
                bass: '1 . 8 . 5 . 8 .', drums: 'x . h s x x h s',
            },
            {   // "Market street" — D dorian
                bpm: 120, lead: 'square', swing: .18, arp: true,
                chords: ['Dm', 'G', 'Dm', 'G', 'F', 'C', 'Dm', 'G'],
                mel: ['d5 . f5 d5 a4 . c5 d5', 'b4 - g4 . b4 c5 d5 .', 'f5 e5 d5 . a4 . d5 -', 'e5 - d5 b4 g4 - . .',
                    'a4 c5 f5 . e5 d5 c5 .', 'e5 - g5 . e5 c5 g4 .', 'f5 e5 d5 c5 b4 . a4 .', 'b4 - d5 - g4 - . .'],
                bass: '1 - 5 - 1 - 5 3', drums: 'k h s h k k s h',
            },
            {   // "Caravan" — E phrygian dominant
                bpm: 104, lead: 'pulse25', swing: 0, arp: true,
                chords: ['E', 'F', 'E', 'Dm', 'E', 'F', 'Dm', 'E'],
                mel: ['e5 - f5 e5 g#4 - a4 b4', 'c5 - b4 a4 b4 - . .', 'g#4 a4 b4 c5 b4 a4 g#4 a4', 'f4 - a4 - d5 - c5 b4',
                    'e5 f5 g#5 f5 e5 - d5 c5', 'b4 c5 d5 c5 b4 a4 g#4 -', 'a4 - f4 a4 d5 c5 b4 a4', 'g#4 - f4 - e4 - . .'],
                bass: '1 . 1 5 . 1 8 .', drums: 'k . h k s . h h',
            },
            {   // "Island breeze" — F major pentatonic, swung
                bpm: 116, lead: 'triangle', swing: .22, arp: true,
                chords: ['F', 'Dm', 'Bb', 'C', 'F', 'Dm', 'Bb', 'C'],
                mel: ['a4 c5 - a4 g4 - f4 -', 'd5 - c5 a4 - g4 a4 -', 'f4 g4 a4 - c5 - d5 c5', '. a4 g4 - c5 - . .',
                    'f5 - d5 c5 a4 c5 d5 -', 'c5 a4 g4 - a4 - f4 -', 'd4 f4 g4 a4 c5 a4 g4 f4', 'g4 - - . c5 . . .'],
                bass: '1 . . 5 . . 8 .', drums: 'k . o . s . o h',
            },
            {   // "Castle march" — A minor
                bpm: 124, lead: 'square', swing: 0, arp: false,
                chords: ['Am', 'F', 'G', 'E', 'Am', 'Dm', 'E', 'Am'],
                mel: ['a4 - a4 b4 c5 - b4 a4', 'c5 - a4 - f5 - e5 -', 'd5 - b4 g4 d5 - e5 f5', 'e5 - g#4 - b4 - e5 -',
                    'a5 - e5 - c5 - e5 a5', 'f5 - d5 - a4 - d5 f5', 'e5 d5 c5 b4 g#4 a4 b4 -', 'a4 - e4 - a4 - . .'],
                bass: '1 1 5 5 1 1 5 5', drums: 'k h s h k k s s',
            },
            {   // "Savanna run" — C mixolydian, fast
                bpm: 140, lead: 'pulse25', swing: .1, arp: true,
                chords: ['C', 'Bb', 'F', 'C', 'C', 'Bb', 'F', 'G'],
                mel: ['g4 g4 c5 . e5 . g5 .', 'f5 - d5 bb4 - f4 bb4 d5', 'c5 - a4 f4 a4 c5 f5 -', 'e5 d5 c5 . g4 . c5 .',
                    'e5 e5 g5 . e5 c5 d5 e5', 'f5 - bb4 - d5 - f5 -', 'a5 g5 f5 e5 d5 c5 a4 -', 'b4 - d5 - g5 - . .'],
                bass: '1 . 5 8 . 5 1 5', drums: 'x h s h x k s o',
            },
        ],
    };

    function create(ctx) {
        const master = ctx.createGain();
        master.gain.value = .5;
        master.connect(ctx.destination);
        // narrow pulse for the NES-like lead
        let pulse = null;
        try {
            const n = 32, re = new Float32Array(n), im = new Float32Array(n);
            for (let k = 1; k < n; k++) im[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * .25);
            pulse = ctx.createPeriodicWave(re, im);
        } catch (_) {}
        const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * .3), ctx.sampleRate);
        { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }

        function voice(type, f, t, dur, vol) {
            const o = ctx.createOscillator(), g = ctx.createGain();
            if (type === 'pulse25' && pulse) o.setPeriodicWave(pulse); else o.type = type === 'pulse25' ? 'square' : type;
            o.frequency.setValueAtTime(f, t);
            g.gain.setValueAtTime(.0001, t);
            g.gain.exponentialRampToValueAtTime(vol, t + .008);
            g.gain.exponentialRampToValueAtTime(vol * .6, t + Math.min(.12, dur * .5));
            g.gain.setValueAtTime(vol * .6, t + Math.max(.01, dur - .03));
            g.gain.exponentialRampToValueAtTime(.0001, t + dur);
            o.connect(g); g.connect(master);
            o.start(t); o.stop(t + dur + .02);
        }
        function hit(kind, t) {
            if (kind === 'k') {
                const o = ctx.createOscillator(), g = ctx.createGain();
                o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .1);
                g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.0001, t + .16);
                o.connect(g); g.connect(master); o.start(t); o.stop(t + .18);
                return;
            }
            const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
            s.buffer = noise;
            f.type = kind === 's' ? 'bandpass' : 'highpass';
            f.frequency.value = kind === 's' ? 1800 : 7000;
            const dur = kind === 's' ? .12 : kind === 'o' ? .18 : .035, vol = kind === 's' ? .22 : .07;
            g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
            s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .01);
        }

        // parse a track once into per-step events
        const cache = new Map();
        function compile(tr) {
            if (cache.has(tr)) return cache.get(tr);
            const steps = [];
            const bassPat = tr.bass.split(/\s+/), drumPat = tr.drums.split(/\s+/);
            tr.mel.forEach((bar, b) => {
                const toks = bar.split(/\s+/), ch = chord(tr.chords[b]);
                for (let i = 0; i < 8; i++) {
                    const st = { mel: null, bass: null, drum: drumPat[i], ch };
                    const tk = toks[i];
                    if (tk && tk !== '-' && tk !== '.') {
                        let len = 1; while (i + len < 8 && toks[i + len] === '-') len++;
                        st.mel = { n: midi(tk), len };
                    }
                    const bt = bassPat[i];
                    if (bt && bt !== '-' && bt !== '.') {
                        let len = 1; while (i + len < 8 && bassPat[i + len] === '-') len++;
                        const deg = { 1: 0, 3: ch.iv[1], 5: ch.iv[2], 8: 12 }[bt] || 0;
                        st.bass = { n: 36 + ch.root + deg + (ch.root > 7 ? -12 : 0), len };
                    }
                    steps.push(st);
                }
            });
            cache.set(tr, steps);
            return steps;
        }

        let cur = null, timer = null, nextT = 0, idx = 0, steps = null, curKey = '';
        function tick() {
            if (!cur) return;
            const e8 = 60 / cur.bpm / 2;
            while (nextT < ctx.currentTime + .15) {
                const st = steps[idx % steps.length], t = nextT + (idx % 2 ? cur.swing * e8 : 0);
                if (st.mel && st.mel.n != null) voice(cur.lead, hz(st.mel.n), t, st.mel.len * e8 * .95, cur.lead === 'triangle' ? .16 : .07);
                if (st.bass) voice('triangle', hz(st.bass.n), t, st.bass.len * e8 * .9, .2);
                if (cur.arp) for (let k = 0; k < 2; k++) {
                    const iv = st.ch.iv, n = 60 + st.ch.root + iv[((idx * 2 + k) % iv.length)];
                    voice('square', hz(n), t + k * e8 / 2, e8 / 2 * .8, .018);
                }
                const d = st.drum;
                if (d && d !== '.') { if (d === 'x') { hit('k', t); hit('h', t); } else hit(d, t); }
                nextT += e8; idx++;
            }
        }
        function play(kind, n) {
            const tr = kind === 'stage' ? TRACKS.stage[((n || 0) % TRACKS.stage.length + TRACKS.stage.length) % TRACKS.stage.length] : TRACKS[kind];
            const key = kind + ':' + (kind === 'stage' ? TRACKS.stage.indexOf(tr) : '');
            if (!tr) return;
            if (cur && key === curKey && timer) return;          // already playing it
            stop();
            cur = tr; curKey = key; steps = compile(tr); idx = 0;
            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.setValueAtTime(.0001, ctx.currentTime);
            master.gain.exponentialRampToValueAtTime(ducked ? .12 : .5, ctx.currentTime + .4);
            nextT = ctx.currentTime + .08;
            timer = setInterval(tick, 30);
            tick();
        }
        function stop() {
            if (timer) clearInterval(timer);
            timer = null; cur = null; curKey = '';
            // notes already scheduled fade out instead of cutting off
            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
            master.gain.linearRampToValueAtTime(0, ctx.currentTime + .15);
        }
        let ducked = false;
        function duck(on) {
            ducked = on;
            if (!timer) return;
            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
            master.gain.linearRampToValueAtTime(on ? .12 : .5, ctx.currentTime + (on ? .08 : .5));
        }
        return { play, stop, duck, playing: () => !!timer, key: () => curKey };
    }
    window.PQ_MUSIC = { create, TRACKS };
})();
