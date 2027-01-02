/**
 * polyglot/game.js — ことばハンター (Word Hunter): which language is this word?
 *
 * Flow:  title → (pick home region + mode) → stage:
 *          intro of 2–3 new languages → 6–8 questions → pair-match puzzle → clear
 *
 * Difficulty has three dials, all driven by the stage number:
 *   - how many choices (2 → 5)
 *   - how alike the wrong choices are to the answer (similarity 0–6: same script
 *     +2, same family +2, same branch +1, same region +1)
 *   - which languages are in play: the home region first, then neighbouring
 *     regions from stage 4, further ones from 7 and 10 (DIST below)
 * One wrong choice in three is kept "easy" so a good guess can still win.
 *
 * Text: polyglot/i18n/<ui>.js (19 UI languages; strings, language names and
 * word labels), loaded before boot together with en.js as the fallback.
 *
 * Audio: ipa_synth/engine.js renders the cell's IPA on the speaker buttons; it
 * is fetched on the first tap. BGM is polyglot/music.js. On iOS the page's
 * audio is switched to "playback" (or a silent <audio> loop runs) so that the
 * ring/silent switch does not mute the game.
 */
(function () {
    'use strict';
    const UIS = [['ja', '日本語'], ['ko', '한국어'], ['zh', '中文'], ['yue', '粵語'], ['vi', 'Tiếng Việt'], ['th', 'ไทย'],
        ['id', 'Indonesia'], ['hi', 'हिन्दी'], ['en', 'English'], ['de', 'Deutsch'], ['fr', 'Français'], ['it', 'Italiano'],
        ['es', 'Español'], ['pt', 'Português'], ['ru', 'Русский'], ['uk', 'Українська'], ['ar', 'العربية'], ['he', 'עברית'], ['sw', 'Kiswahili']];
    const UI_OK = new Set(UIS.map(u => u[0]));
    const UI = (() => {
        try {
            const q = new URLSearchParams(location.search).get('ui') || new URLSearchParams(location.hash.slice(1)).get('ui');
            if (UI_OK.has(q)) return q;
            const saved = JSON.parse(localStorage.getItem('pq_save_v1') || '{}').ui;
            if (UI_OK.has(saved)) return saved;
        } catch (_) {}
        for (const l of navigator.languages || [navigator.language || 'en']) {
            const b = String(l).toLowerCase();
            if (/^zh-(hk|mo)|^yue/.test(b)) return 'yue';
            if (b === 'iw' || b.startsWith('iw-')) return 'he';
            if (b === 'in' || b.startsWith('in-')) return 'id';
            const k = b.split('-')[0];
            if (UI_OK.has(k)) return k;
        }
        return 'en';
    })();
    const I18N = {};
    function loadScript(src) {
        return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    }
    const IV = '?v=7';
    async function loadI18n(ui) {
        try { await loadScript('/polyglot/i18n/' + ui + '.js' + IV); I18N[ui] = window.PQ_I18N; } catch (_) {}
    }
    Promise.all([loadI18n('en')]).then(() => UI !== 'en' ? loadI18n(UI) : null).then(boot);

    function boot() {
    const D = window.PQ_DATA;
    const SPR = window.PQ_SPRITES;
    const $ = (s, el) => (el || document).querySelector(s);
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const rnd = n => Math.floor(Math.random() * n);
    const pick = a => a[rnd(a.length)];
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

    // ------------------------------------------------------------------ text
    const L10 = I18N[UI] || I18N.en || {}, EN = I18N.en || {};
    const sect = k => Object.assign({}, EN[k] || {}, L10[k] || {});
    const STR = sect('str');
    const T = (k, vars) => {
        let s = STR[k] ?? k;
        if (vars && typeof s === 'string') for (const [a, b] of Object.entries(vars)) s = s.split('{' + a + '}').join(b);
        return s;
    };
    const RTL = UI === 'ar' || UI === 'he';
    document.documentElement.lang = UI === 'yue' ? 'zh-HK' : UI;
    document.documentElement.dir = RTL ? 'rtl' : 'ltr';
    document.title = T('title') + ' | LangMap';
    const NUM_LOCALE = UI === 'yue' ? 'zh-HK' : UI;
    const speakersText = n => {
        let v;
        try { v = new Intl.NumberFormat(NUM_LOCALE, { notation: 'compact', compactDisplay: 'long', maximumFractionDigits: 1 }).format(n); }
        catch (_) { v = n.toLocaleString(); }
        return T('aboutN', { n: v });
    };

    const REGIONS = [
        { k: 'east', em: '🏯' }, { k: 'se', em: '🌴' }, { k: 'south', em: '🪷' }, { k: 'mideast', em: '🐪' },
        { k: 'europe', em: '🏰' }, { k: 'africa', em: '🦁' }, { k: 'americas', em: '🌎' },
    ];
    const REG_NAME = sect('regions');
    const REG = Object.fromEntries(REGIONS.map(r => [r.k, r]));
    const regName = k => REG_NAME[k] || k;
    // How far each region is from a home region: 0 home, 1 neighbour, 2, 3 far.
    const DIST = {
        east:     { east: 0, se: 1, south: 2, mideast: 2, europe: 3, africa: 3, americas: 3 },
        se:       { east: 1, se: 0, south: 1, mideast: 2, europe: 3, africa: 3, americas: 3 },
        south:    { east: 2, se: 1, south: 0, mideast: 1, europe: 2, africa: 2, americas: 3 },
        mideast:  { east: 2, se: 3, south: 1, mideast: 0, europe: 1, africa: 1, americas: 3 },
        europe:   { east: 3, se: 3, south: 2, mideast: 1, europe: 0, africa: 2, americas: 2 },
        africa:   { east: 3, se: 3, south: 2, mideast: 1, europe: 2, africa: 0, americas: 3 },
        americas: { east: 3, se: 3, south: 3, mideast: 3, europe: 2, africa: 3, americas: 0 },
    };
    // Languages that are at home in a region they are not pinned in.
    const HOME_EXTRA = { americas: ['en', 'es', 'pt', 'fr'], africa: ['fr', 'en', 'pt'] };

    const FAM = sect('fam'), BR = sect('br'), SCRIPT = sect('script');
    const scriptName = k => (SCRIPT[k] || [k])[0];
    const scriptHint = k => (SCRIPT[k] || [])[1] || '';

    // ------------------------------------------------------------------ data
    const LANGS = D.langs.map((a, i) => ({ i, code: a[0], region: a[1], fam: a[2], br: a[3], script: a[4], sp: a[5], lat: a[6], lng: a[7], names: a[8], native: a[9], cells: a[10], wr: a[11] }));
    const BY = Object.fromEntries(LANGS.map(l => [l.code, l]));
    const WORDS = D.words.map(([id, em, lab], i) => ({ i, id, em, lab }));
    const LNAME = L10.langs || {}, WLAB = L10.words || {};
    const langName = l => LNAME[l.code] || l.names.en || l.code;
    const wordLabel = w => WLAB[w.id] || w.lab.en || w.id;
    const norm = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
    const sim = (a, b) => (a.script === b.script ? 2 : 0) + (a.fam === b.fam ? 2 : 0) + (a.fam === b.fam && a.br === b.br && a.br !== a.fam ? 1 : 0) + (a.region === b.region ? 1 : 0);

    // ------------------------------------------------------------------ save
    const KEY = 'pq_save_v1';
    const fresh = () => ({ v: 1, ui: UI, home: null, mode: 'see', stage: 1, score: 0, best: 0, dex: {}, stars: {}, items: { loupe: 2, map: 1 }, voice: 'female', sfx: true, bgm: true, rank: 0 });
    let S;
    try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (_) { S = fresh(); }
    // 'hear only' mode was removed: TTS alone was too hard to make out
    S.mode = 'see'; if (S.items) delete S.items.peek;
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} };

    // ------------------------------------------------------------------ progression
    // The order languages are introduced in, for a home region: stage → [codes].
    let QUEUE = null, QUEUE_HOME = null;
    function langDist(home, l) { return (HOME_EXTRA[home] || []).includes(l.code) ? 0 : DIST[home][l.region]; }
    function queueFor(home) {
        if (QUEUE && QUEUE_HOME === home) return QUEUE;
        const left = new Set(LANGS.map(l => l.code));
        const q = [null], taught = [];
        // Early on, a language that looks like one already taught waits its turn:
        // Mandarin, Japanese and Korean come before Cantonese, which shares
        // Mandarin's characters. The penalty fades as the player gets better.
        const clash = (l, s) => { if (s > 24) return 0; let m = 0; for (const t of taught) m = Math.max(m, sim(l, t)); return m * (s <= 8 ? .45 : .2); };
        for (let s = 1; left.size; s++) {
            const n = s === 1 ? 3 : s < 12 ? 2 : 3;
            const got = [];
            for (let k = 0; k < n && left.size; k++) {
                let best = null, bs = -1e9;
                for (const c of left) {
                    const l = BY[c], d = langDist(home, l);
                    if (1 + 3 * d > s) continue;                       // region not open yet
                    const sc = Math.log10(Math.max(l.sp, 1)) - 1.1 * d - clash(l, s);
                    if (sc > bs) { bs = sc; best = c; }
                }
                if (!best) break;
                left.delete(best); got.push(best); taught.push(BY[best]);
            }
            q.push(got);
            if (s > 400) break;
        }
        QUEUE = q; QUEUE_HOME = home;
        return q;
    }
    const lastStage = () => queueFor(S.home).length - 1;
    function poolUpTo(s) { const q = queueFor(S.home), out = []; for (let i = 1; i <= Math.min(s, q.length - 1); i++) out.push(...q[i]); return out; }
    // World-famous names that may appear as (easy) wrong answers before they are taught.
    const GIANTS = (() => {
        const out = new Set(LANGS.slice(0, 10).map(l => l.code));
        for (const r of REGIONS) { const l = LANGS.find(x => x.region === r.k); if (l) out.add(l.code); }
        return [...out];
    })();
    const nChoices = s => s <= 2 ? 2 : s <= 5 ? 3 : s <= 9 ? 4 : 5;
    const band = s => s <= 2 ? [0, 0] : s <= 4 ? [0, 1] : s <= 6 ? [1, 2] : s <= 9 ? [1, 3] : s <= 13 ? [2, 4] : s <= 19 ? [3, 5] : [3, 6];
    const RANK_AT = [0, 5, 12, 25, 45, 80, 130, 200, 300];
    const RANK_NAMES = (L10.ranks && L10.ranks.length === 9) ? L10.ranks : EN.ranks || [];
    const dexCount = () => Object.keys(S.dex).length;
    const rankIdx = () => { let r = 0; RANK_AT.forEach((x, i) => { if (dexCount() >= x) r = i; }); return r; };
    const rankName = i => RANK_NAMES[i] || '';

    // ------------------------------------------------------------------ audio
    /* Phones in silent mode: a page's sound is "ambient" by default, and iOS
     * mutes ambient sound with the ring/silent switch. Declaring "playback"
     * (navigator.audioSession, iOS 16.4+) or, on older iOS, looping a silent
     * <audio> element makes the game audible like a video would be. Both need a
     * user gesture, and both are lost when the page goes to the background, so
     * they are redone on the next tap after a return. */
    const SILENT_WAV = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
    let AC = null, engineP = null, speechSrc = null, silentEl = null, MUS = null, unlocked = false, pageHidden = false;
    function playbackSession() {
        try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; return; } } catch (_) {}
        const play = el => { try { const p = el.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {} };
        if (!silentEl) {
            silentEl = new Audio(SILENT_WAV);
            silentEl.loop = true; silentEl.volume = 1;      // muted / volume 0 would not switch the session
            silentEl.setAttribute('playsinline', '');
        }
        if (silentEl.paused) play(silentEl);
    }
    function audio() {
        try {
            if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
            if (AC.state !== 'running') AC.resume().catch(() => {});
        } catch (_) {}
        return AC;
    }
    function unlock() {
        if (document.hidden || pageHidden) return;
        playbackSession();
        const ac = audio();
        if (!ac) return;
        if (!unlocked) {
            unlocked = true;
            try { const b = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(0); } catch (_) {}
        }
        syncMusic();
    }
    // every tap re-arms the session: cheap, and it covers returns from the background
    ['pointerdown', 'touchend', 'keydown'].forEach(ev => addEventListener(ev, unlock, { passive: true, capture: true }));
    function pauseAll() {
        if (MUS) MUS.stop();
        if (silentEl) silentEl.pause();
        if (AC && AC.state === 'running') AC.suspend().catch(() => {});
    }
    document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAll(); else if (unlocked) unlock(); });
    addEventListener('pagehide', () => { pageHidden = true; pauseAll(); });
    addEventListener('pageshow', () => { pageHidden = false; if (unlocked) unlock(); });

    // BGM: which track the current screen wants ('title', 'puzzle', ['stage', n] or null)
    let wantMusic = null;
    function music(w) { wantMusic = w; syncMusic(); }
    function syncMusic() {
        if (!AC || !unlocked || !window.PQ_MUSIC) return;
        if (!MUS) MUS = window.PQ_MUSIC.create(AC);
        if (!S.bgm || !wantMusic || document.hidden || pageHidden) { MUS.stop(); return; }
        if (Array.isArray(wantMusic)) MUS.play(wantMusic[0], wantMusic[1]); else MUS.play(wantMusic);
    }
    let duckTimer = null;
    function duckFor(sec) {
        if (!MUS) return;
        MUS.duck(true); clearTimeout(duckTimer);
        duckTimer = setTimeout(() => MUS && MUS.duck(false), sec * 1000 + 250);
    }
    function loadEngine() {
        if (window.IPASynth) return Promise.resolve();
        return engineP || (engineP = loadScript('/ipa_synth/engine.js?v=56').catch(e => { engineP = null; throw e; }));
    }
    async function say(ipa, code) {
        const ac = audio();
        if (!ac || !ipa) return 0;
        try { await loadEngine(); } catch (_) { return 0; }
        if (speechSrc) { try { speechSrc.stop(); } catch (_) {} speechSrc = null; }
        const p = window.IPASynth.plan(ipa, { lang: code || '' });
        const out = window.IPASynth.render(p, { voice: S.voice });
        const buf = ac.createBuffer(1, out.samples.length, out.fs);
        buf.getChannelData(0).set(out.samples);
        const src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination);
        src.start(ac.currentTime + .03);
        speechSrc = src;
        duckFor(buf.duration);
        return p.T;
    }
    // Question word read out 3 times with a long pause between (owner 2027-01-02).
    // Any screen change, answer or manual replay cancels the rest of the run.
    let sayTok = 0;
    const SAY_TIMES = 3, SAY_GAP = 1800, SAY_LEAD = 650;
    function stopSay() { sayTok++; if (speechSrc) { try { speechSrc.stop(); } catch (_) {} speechSrc = null; } }
    async function sayTimes(ipa, code, btnSel) {
        const tok = ++sayTok, wait = ms => new Promise(r => setTimeout(r, ms));
        const btn = () => document.querySelector(btnSel);
        await wait(SAY_LEAD);
        for (let k = 0; k < SAY_TIMES && tok === sayTok; k++) {
            if (k) { await wait(SAY_GAP); if (tok !== sayTok) return; }
            const b = btn(); if (b) b.classList.add('playing');
            const ms = await say(ipa, code);
            if (tok !== sayTok) return;
            await wait(ms || 0);
            const b2 = btn(); if (b2) b2.classList.remove('playing');
        }
    }
    function tone(f, t, dur, type, vol, f2) {
        const ac = AC; if (!ac || !S.sfx) return;
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type || 'square'; o.frequency.setValueAtTime(f, ac.currentTime + t);
        if (f2) o.frequency.exponentialRampToValueAtTime(f2, ac.currentTime + t + dur);
        g.gain.setValueAtTime(vol || .06, ac.currentTime + t);
        g.gain.exponentialRampToValueAtTime(.0005, ac.currentTime + t + dur);
        o.connect(g); g.connect(ac.destination);
        o.start(ac.currentTime + t); o.stop(ac.currentTime + t + dur + .02);
    }
    const SFX = {
        tap() { tone(660, 0, .05, 'square', .03); },
        right(c) { const b = 523 * Math.pow(2, Math.min(c, 8) / 12); [0, 4, 7, 12].forEach((n, i) => tone(b * Math.pow(2, n / 12), i * .07, .12, 'square', .05)); },
        wrong() { tone(330, 0, .18, 'sawtooth', .05, 200); tone(220, .16, .3, 'sawtooth', .05, 110); },
        coin() { tone(988, 0, .06, 'square', .04); tone(1319, .06, .18, 'square', .04); },
        heart() { [0, 3, 7, 12, 15].forEach((n, i) => tone(660 * Math.pow(2, n / 12), i * .05, .1, 'triangle', .07)); },
        item() { [0, 7, 12, 19].forEach((n, i) => tone(440 * Math.pow(2, n / 12), i * .06, .1, 'square', .04)); },
        fanfare() { [[0, .12], [0, .12], [0, .12], [5, .36], [2, .12], [5, .12], [9, .6]].reduce((t, [n, d]) => { tone(523 * Math.pow(2, n / 12), t, d, 'square', .05); tone(262 * Math.pow(2, n / 12), t, d, 'triangle', .06); return t + d; }, 0); },
        over() { [7, 6, 5, 4, 0].forEach((n, i) => tone(330 * Math.pow(2, n / 12), i * .18, .2, 'triangle', .07)); },
        intro() { [0, 4, 7, 11, 14].forEach((n, i) => tone(587 * Math.pow(2, n / 12), i * .05, .14, 'triangle', .06)); },
    };

    // ------------------------------------------------------------------ scene
    const cv = $('#scene'), cx = cv.getContext('2d');
    cx.imageSmoothingEnabled = false;
    const sprites = {};       // name → frames (PNG sheet if present, placeholder otherwise)
    function sheet(name, variant) {
        const k = name + (variant != null ? ':' + variant : '');
        if (sprites[k]) return sprites[k];
        sprites[k] = SPR.frames(name, variant);
        // A Codex sheet in polyglot/sprites/ replaces the placeholder when it loads.
        const file = name === 'monster' ? 'monster' + ((variant || 0) % SPR.VARIANTS) : name;
        if (!(SPR.PNG || []).includes(file)) return sprites[k];
        const img = new Image();
        img.onload = () => {
            const h = img.height, n = Math.max(1, Math.round(img.width / h)), fr = [];
            for (let i = 0; i < n; i++) { const c = document.createElement('canvas'); c.width = h; c.height = h; c.getContext('2d').drawImage(img, i * h, 0, h, h, 0, 0, h, h); fr.push(c); }
            sprites[k] = fr;
        };
        img.src = '/polyglot/sprites/' + file + '.png';
        return sprites[k];
    }
    const THEME = {
        east: { sky: ['#9fd8ff', '#d8f0ff'], hill: '#5fae6a', hill2: '#3f8a50', ground: '#c8a46a', g2: '#a8844a', deco: 'pagoda' },
        se: { sky: ['#7fd0f0', '#c8f4ff'], hill: '#3fae7a', hill2: '#24805a', ground: '#f0dca0', g2: '#d8c080', deco: 'palm' },
        south: { sky: ['#ffc070', '#ffe8b0'], hill: '#c08a4a', hill2: '#a0683a', ground: '#d89a5a', g2: '#b8783a', deco: 'temple' },
        mideast: { sky: ['#ffb060', '#ffe0a0'], hill: '#e8c070', hill2: '#c8a050', ground: '#f0d090', g2: '#d8b070', deco: 'dome' },
        europe: { sky: ['#8fb8ff', '#d0e4ff'], hill: '#6aa86a', hill2: '#4a884a', ground: '#9a9a8a', g2: '#7a7a6a', deco: 'castle' },
        africa: { sky: ['#ffd070', '#fff0c0'], hill: '#c8a050', hill2: '#a88030', ground: '#d8a860', g2: '#b88840', deco: 'acacia' },
        americas: { sky: ['#70c8ff', '#c0ecff'], hill: '#6ab06a', hill2: '#4a904a', ground: '#b89070', g2: '#987050', deco: 'pyramid' },
        title: { sky: ['#2a2f6a', '#6a5ab8'], hill: '#3a3a80', hill2: '#2a2a60', ground: '#4a4a90', g2: '#3a3a70', deco: 'stars' },
    };
    const SC = { theme: 'title', t: 0, hero: { act: 'idle', at: 0 }, mon: { on: false, at: 0, act: 'idle', v: 0 }, parts: [], owl: false };
    function heroAct(a) { SC.hero.act = a; SC.hero.at = SC.t; }
    function monAct(a) { SC.mon.act = a; SC.mon.at = SC.t; }
    function burst(x, y, n, colors, coin) {
        for (let i = 0; i < n; i++) SC.parts.push({ x, y, vx: (Math.random() - .5) * 2.4, vy: -Math.random() * 2.6 - .6, life: 40 + rnd(30), c: pick(colors), coin: coin && i % 3 === 0 });
    }
    function drawDeco(kind, x, base, col) {
        cx.fillStyle = col;
        if (kind === 'pagoda') { for (let i = 0; i < 3; i++) { cx.fillRect(x - 7 + i * 2, base - 6 - i * 6, 14 - i * 4, 2); cx.fillRect(x - 4 + i * 2, base - 4 - i * 6, 8 - i * 4, 4); } cx.fillRect(x, base - 22, 1, 4); }
        else if (kind === 'palm') { cx.fillRect(x, base - 18, 2, 18); cx.fillRect(x - 6, base - 19, 14, 2); cx.fillRect(x - 8, base - 17, 3, 2); cx.fillRect(x + 7, base - 17, 3, 2); }
        else if (kind === 'temple') { cx.fillRect(x - 6, base - 8, 12, 8); cx.fillRect(x - 4, base - 14, 8, 6); cx.fillRect(x - 2, base - 19, 4, 5); cx.fillRect(x, base - 22, 1, 3); }
        else if (kind === 'dome') { cx.fillRect(x - 7, base - 8, 14, 8); cx.beginPath(); cx.arc(x, base - 8, 6, Math.PI, 0); cx.fill(); cx.fillRect(x + 9, base - 18, 2, 18); }
        else if (kind === 'castle') { cx.fillRect(x - 8, base - 10, 16, 10); cx.fillRect(x - 10, base - 16, 5, 16); cx.fillRect(x + 5, base - 16, 5, 16); for (let i = 0; i < 3; i++) { cx.fillRect(x - 10 + i * 2, base - 18, 1, 2); cx.fillRect(x + 5 + i * 2, base - 18, 1, 2); } }
        else if (kind === 'acacia') { cx.fillRect(x, base - 12, 2, 12); cx.fillRect(x - 9, base - 15, 20, 3); cx.fillRect(x - 6, base - 17, 14, 2); }
        else if (kind === 'pyramid') { for (let i = 0; i < 5; i++) cx.fillRect(x - 10 + i * 2, base - 3 - i * 3, 20 - i * 4, 3); cx.fillRect(x - 1, base - 18, 3, 3); }
    }
    const bgs = {};
    function bgImage(theme) {
        const f = 'bg_' + theme;
        if (!(SPR.PNG || []).includes(f)) return null;
        if (!bgs[f]) { bgs[f] = new Image(); bgs[f].src = '/polyglot/sprites/' + f + '.png'; }
        return bgs[f].complete && bgs[f].naturalWidth ? bgs[f] : null;
    }
    function drawScene() {
        const th = THEME[SC.theme] || THEME.title, t = SC.t;
        const bg = bgImage(SC.theme);
        if (bg) {
            // a Codex background (160×72, or a wider strip that scrolls slowly)
            const ox = bg.width > 160 ? Math.floor(t * .15) % (bg.width - 160) : 0;
            cx.drawImage(bg, ox, 0, 160, 72, 0, 0, 160, 72);
        } else {
        // sky in 6 bands
        for (let i = 0; i < 6; i++) { cx.fillStyle = i < 3 ? th.sky[0] : th.sky[1]; cx.fillRect(0, i * 9, 160, 9); }
        if (th.deco === 'stars') { cx.fillStyle = '#fff'; for (let i = 0; i < 24; i++) { if ((i * 7 + (t >> 4)) % 9 === 0) continue; cx.fillRect((i * 37) % 160, (i * 23) % 44, 1, 1); } }
        else { cx.fillStyle = '#ffffffcc'; const cl = (t * 0.08) % 200; for (const [x0, y0] of [[10, 8], [90, 14], [150, 5]]) { const x = ((x0 - cl) % 200 + 200) % 200 - 20; cx.fillRect(x, y0, 14, 3); cx.fillRect(x + 3, y0 - 2, 8, 2); } }
        // hills
        cx.fillStyle = th.hill2;
        for (let x = 0; x < 160; x += 2) { const h = 10 + Math.round(5 * Math.sin((x + t * .05) / 13)); cx.fillRect(x, 54 - h, 2, h); }
        if (th.deco !== 'stars') { drawDeco(th.deco, 22, 50, th.hill2); drawDeco(th.deco, 132, 50, th.hill2); }
        cx.fillStyle = th.hill;
        for (let x = 0; x < 160; x += 2) { const h = 4 + Math.round(3 * Math.sin((x + t * .12) / 7)); cx.fillRect(x, 56 - h, 2, h); }
        // ground tiles
        cx.fillStyle = th.ground; cx.fillRect(0, 56, 160, 16);
        cx.fillStyle = th.g2; const off = Math.floor(t * .3) % 8;
        for (let x = -8; x < 168; x += 8) { cx.fillRect(x - off, 56, 4, 2); cx.fillRect(x + 4 - off, 62, 4, 2); }
        }
        // hero
        const hf = sheet('hero'), ha = SC.hero.act, hd = t - SC.hero.at;
        let hx = 28, hy = 40, fr = (t >> 5) % 2;
        if (ha === 'jump') { if (hd > 36) heroAct('idle'); else { hy -= Math.round(Math.sin(hd / 36 * Math.PI) * 12); hx += Math.round(Math.sin(hd / 36 * Math.PI) * 30); fr = 2; } }
        if (ha === 'hurt') { if (hd > 40) heroAct('idle'); else { fr = 3; hx -= Math.round(Math.sin(hd / 40 * Math.PI) * 6); if ((hd >> 2) % 2) fr = -1; } }
        if (ha === 'cheer') { fr = (t >> 3) % 2 ? 2 : 0; hy -= (t >> 3) % 2 ? 3 : 0; }
        if (fr >= 0 && hf[fr]) cx.drawImage(hf[fr], hx, hy, 16, 16);
        // owl on title / intro
        if (SC.owl) { const of = sheet('owl'); const f = of[((t >> 4) % 12 === 0) ? 1 : 0]; if (f) cx.drawImage(f, 120, 38 + ((t >> 5) % 2), 16, 16); }
        // monster
        if (SC.mon.on) {
            const mf = sheet('monster', SC.mon.v), md = t - SC.mon.at;
            let mx = 118, my = 40, f = (t >> 4) % 2, show = true;
            if (SC.mon.act === 'enter') { mx = 118 + Math.max(0, 40 - md * 2); if (md > 20) monAct('idle'); }
            if (SC.mon.act === 'pop') { show = md < 6 && (md >> 1) % 2 === 0; if (md === 6) burst(mx + 8, my + 8, 18, ['#ffcf3f', '#fff', '#ff7eb6', '#8fd3ff'], true); if (md > 30) SC.mon.on = false; }
            if (SC.mon.act === 'hit') { mx -= Math.round(Math.sin(md / 20 * Math.PI) * 50); if (md > 20) monAct('idle'); }
            if (show && mf[f]) cx.drawImage(mf[f], mx, my, 16, 16);
        }
        // particles
        const coin = sheet('coin');
        SC.parts = SC.parts.filter(p => {
            p.x += p.vx; p.y += p.vy; p.vy += .12; p.life--;
            if (p.y > 64) { p.y = 64; p.vy *= -.5; p.vx *= .7; }
            if (p.coin && coin[0]) cx.drawImage(coin[(t >> 3) % 2], Math.round(p.x) - 4, Math.round(p.y) - 4, 8, 8);
            else { cx.fillStyle = p.c; cx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
            return p.life > 0;
        });
    }
    (function loop() { SC.t++; drawScene(); requestAnimationFrame(loop); })();

    function flash(cls) { const w = $('#stageWrap'); w.classList.remove(cls); void w.offsetWidth; w.classList.add(cls); }
    function banner(text, cls) {
        const b = $('#banner'); b.className = ''; b.textContent = text; void b.offsetWidth; b.className = 'go ' + (cls || '');
    }
    function confetti() {
        const c = document.createElement('canvas'); c.className = 'confetti'; c.width = 160; c.height = 240; document.body.appendChild(c);
        const g = c.getContext('2d'), ps = [];
        for (let i = 0; i < 90; i++) ps.push({ x: rnd(160), y: -rnd(200), v: .6 + Math.random() * 1.4, c: pick(['#ffcf3f', '#ff7eb6', '#8fd3ff', '#3fbf5f', '#fff', '#e8494f']) });
        let n = 0;
        (function f() { g.clearRect(0, 0, 160, 240); ps.forEach(p => { p.y += p.v; p.x += Math.sin((p.y + n) / 9) * .4; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }); if (++n < 260) requestAnimationFrame(f); else c.remove(); })();
    }

    // ------------------------------------------------------------------ HUD
    const MAXH = 9;
    let R = null;   // the run: hearts, combo, questions …
    function heartCanvas(full) { const f = sheet(full ? 'heart' : 'heartEmpty')[0], c = document.createElement('canvas'); c.width = 8; c.height = 8; c.getContext('2d').drawImage(f, 0, 0); return c; }
    function drawHearts(lost) {
        const el = $('#hearts'); el.textContent = '';
        const cap = Math.max(R.hearts, R.maxShown);
        el.classList.toggle('many', cap > 6);   // smaller hearts, still one row
        for (let i = 0; i < cap; i++) { const c = heartCanvas(i < R.hearts); if (lost && i === R.hearts) c.classList.add('lost'); el.appendChild(c); }
        el.setAttribute('aria-label', T('hearts') + ' ' + R.hearts);
    }
    function drawHud() {
        $('#hud').hidden = false;
        $('#stageLbl').textContent = T('stage') + ' ' + R.stage;
        $('#score').textContent = R.score.toLocaleString();
        const p = $('#progress');
        p.innerHTML = R.log.map(x => x ? '<b>●</b>' : '<i>●</i>').join('') + '○'.repeat(Math.max(0, R.qs.length - R.log.length));
        drawHearts(false);
    }
    function addScore(n) { R.score += n; const s = $('#score'); s.textContent = R.score.toLocaleString(); s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump'); }
    function setCombo() {
        const c = $('#combo');
        if (R.combo >= 2) { c.textContent = R.combo + ' ' + T('combo'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); c.style.color = R.combo >= 10 ? '#ff7eb6' : R.combo >= 5 ? '#8fd3ff' : '#ffcf3f'; }
        else c.textContent = '';
    }

    // ------------------------------------------------------------------ icons
    // Drawn as SVG, not emoji: an emoji sits on the text baseline and its size
    // and offset differ by platform font, so 🔊 / ⭕ / ❌ never lined up.
    const SPK = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 5.5h3l4-3.5v12l-4-3.5h-3z" fill="currentColor"/><path d="M10.6 5.2q1.6 2.8 0 5.6M12.6 3.4q3 4.6 0 9.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    const MARK_OK = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="none" stroke="#000" stroke-width="9"/><circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="5"/></svg>';
    const MARK_NG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 8L24 24M24 8L8 24" stroke="#000" stroke-width="10" stroke-linecap="round"/><path d="M8 8L24 24M24 8L8 24" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/></svg>';
    // One row shape for every word that can be heard: [left] [word] [speaker].
    // The speaker button is always the last, fixed-width column, so it sits at
    // the right end of the row on every screen whatever the word's length.
    // The foreign word arrives letter by letter (owner 2026-12-05: "make the
    // letters appear in a fun way"). Only scripts whose letters stand alone are
    // split: Arabic joins, and Indic / Thai / Khmer / Myanmar … stack marks and
    // conjuncts across graphemes, so those words pop in as a whole instead.
    const SPLIT_OK = new Set(['Latin', 'Cyrillic', 'Greek', 'Han', 'Japanese', 'Hangul', 'Armenian', 'Georgian', 'Ethiopic', 'Hebrew']);
    const SEG = (() => { try { return new Intl.Segmenter(undefined, { granularity: 'grapheme' }); } catch (_) { return null; } })();
    function fxWord(text, script, kind, delay) {
        const d0 = delay || 0;
        if (!SEG || !SPLIT_OK.has(script)) return `<span class="wfx ${kind}" style="--d:${d0}ms">${esc(text)}</span>`;
        const gs = [...SEG.segment(text)].map(x => x.segment);
        const step = Math.min(70, Math.round(700 / Math.max(1, gs.length)));
        let k = 0;
        return gs.map(g => /^\s+$/.test(g) ? ' ' : `<span class="lt ${kind}" style="--d:${d0 + step * k++}ms">${esc(g)}</span>`).join('');
    }
    const speakBtn = (attrs) => `<button class="px speak" ${attrs} aria-label="${esc(T('listen'))}">${SPK}</button>`;

    // ------------------------------------------------------------------ screens
    const scr = $('#screen');
    // Fixed layout (owner 2026-12-04: parts moved with the length of the words
    // and tired the eyes). Every slot has a fixed size; text marked data-fit
    // shrinks until it fits its box instead of wrapping and pushing things down.
    function fit(el) {
        const min = +el.dataset.fit || 11;
        el.style.fontSize = '';
        let fs = parseFloat(getComputedStyle(el).fontSize);
        // one-line boxes (nowrap) are fitted by width only: tall scripts (Telugu,
        // Tibetan, Myanmar …) reach above/below the line and must not shrink for it
        const oneLine = getComputedStyle(el).whiteSpace === 'nowrap';
        while (fs > min && (el.scrollWidth > el.clientWidth + 1 || (!oneLine && el.scrollHeight > el.clientHeight + 1))) { fs -= 1; el.style.fontSize = fs + 'px'; }
    }
    const fitAll = () => document.querySelectorAll('[data-fit]').forEach(fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
    if (document.fonts) document.fonts.addEventListener('loadingdone', () => fitAll());   // Noto web fonts arrive after first paint
    addEventListener('resize', fitAll);
    function clearHint() { const h = $('#hintOver'); if (h) h.remove(); }
    function view(html) { clearHint(); stopSay(); scr.innerHTML = html; scr.scrollTop = 0; window.scrollTo(0, 0); fitAll(); keyHints(); }
    function hideHud() { $('#hud').hidden = true; $('#combo').textContent = ''; }

    function titleScreen() {
        hideHud(); SC.theme = 'title'; SC.owl = true; SC.mon.on = false; heroAct('idle'); music('title');
        const has = !!S.home;
        view(`
          <div class="title"><div class="logo" role="heading" aria-level="2">${esc(T('title'))}</div><p>${esc(T('tagline'))}</p></div>
          ${has ? `<button class="px btn primary big" id="cont">${esc(T('cont'))}<small>${esc(T('stage'))} ${S.stage} · ${esc(rankName(rankIdx()))}</small></button>` : ''}
          <button class="px btn ${has ? '' : 'primary big'}" id="new">${esc(has ? T('changeHome') : T('start'))}</button>
          ${has ? `<div class="row"><button class="px btn" id="map">🗺 ${esc(T('map'))}</button><button class="px btn" id="dex">📖 ${esc(T('dex'))}</button></div>` : ''}
          <button class="px btn" id="set">⚙ ${esc(T('settings'))}</button>
          <p class="small">${esc(T('note'))}<br><a href="/">${esc(T('toMap'))}</a></p>`);
        if (has) { $('#cont').onclick = () => { loadEngine().catch(() => {}); SFX.tap(); startStage(S.stage); }; $('#map').onclick = () => mapScreen(); $('#dex').onclick = () => dexScreen(); }
        $('#new').onclick = () => { loadEngine().catch(() => {}); SFX.tap(); setupScreen(); };
        $('#set').onclick = () => settings();
    }

    function setupScreen() {
        let home = S.home || null;
        const draw = () => {
            view(`
              <p class="subhead">${esc(T('home'))}</p>
              <div class="grid2 regions">${REGIONS.map(r => `<button class="px region ${home === r.k ? 'sel' : ''}" data-r="${r.k}" aria-pressed="${home === r.k}"><span class="em">${r.em}</span>${esc(regName(r.k))}</button>`).join('')}</div>
              <p class="small">${esc(T('homeSub'))}</p>
              <div class="dock">
                <button class="px btn primary" id="go" ${home ? '' : 'disabled'}>${esc(T('go'))}</button>
                <button class="px btn ghost" id="back">${esc(T('back'))}</button>
              </div>`);
            scr.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { SFX.tap(); home = b.dataset.r; SC.theme = home; draw(); });
            $('#go').onclick = () => {
                if (!home) return;
                if (home !== S.home) { S.stage = 1; S.stars = {}; }   // the collection stays; the road starts over
                S.home = home; save(); startStage(S.stage);
            };
            $('#back').onclick = titleScreen;
        };
        draw();
    }

    // --- stage
    function weightOf(c) { const d = S.dex[c]; if (!d) return 3; return Math.max(.4, 1 + d.wrong * 1.5 - d.right * .25); }
    function weighted(list, w) { const tot = list.reduce((a, x) => a + w(x), 0); let r = Math.random() * tot; for (const x of list) { r -= w(x); if (r <= 0) return x; } return list[list.length - 1]; }
    function startStage(s) {
        const q = queueFor(S.home);
        s = Math.max(1, Math.min(s, q.length - 1));
        S.stage = s; save();
        const intro = q[s], pool = poolUpTo(s), old = pool.filter(c => !intro.includes(c));
        const N = s <= 2 ? 6 : 8;
        // the new languages twice each (once early, once late), the rest review
        const early = shuffle(intro.slice()), late = shuffle(intro.slice()), rev = [];
        while (early.length + late.length + rev.length < N) rev.push(old.length ? weighted(old, weightOf) : pick(intro));
        const mid = shuffle(rev);
        const order = [];
        early.forEach((c, i) => { order.push(c); if (mid.length) order.push(mid.shift()); });
        order.push(...mid, ...late);
        const hearts = Math.max(6, Math.min(MAXH, S.hearts || 6));   // never fewer than 6 at a stage start
        R = { stage: s, intro, pool, qs: order.map(c => ({ code: c })), qi: 0, log: [], hearts, maxShown: hearts, combo: 0, score: S.score || 0, stageScore: 0, wrong: 0, extra: 0, usedWords: [] };
        SC.theme = BY[intro[intro.length - 1]] ? BY[intro[intro.length - 1]].region : S.home;
        SC.owl = true; SC.mon.on = false;
        drawHud(); music(['stage', s - 1]);
        introScreen(0);
    }

    function exampleCells(l, n) {
        const ids = [];
        const pref = ['water', 'cat', 'dog', 'sun', 'moon', 'fire', 'fish', 'mother', 'one', 'hello', 'thanks', 'eye', 'tree', 'bird'];
        for (const id of pref) { const w = WORDS.find(x => x.id === id); if (w && l.cells[w.i]) ids.push(w.i); if (ids.length >= n) break; }
        return ids;
    }
    function owlCanvas() { const c = document.createElement('canvas'); c.width = 16; c.height = 16; const f = sheet('owl')[0]; if (f) c.getContext('2d').drawImage(f, 0, 0); return c; }
    function introScreen(k) {
        if (k >= R.intro.length) { SC.owl = false; return nextQuestion(); }
        const l = BY[R.intro[k]], ex = exampleCells(l, 2);
        const sh = scriptHint(l.script);
        SFX.intro();
        view(`
          <div class="px card intro">
            <h2>✨ ${esc(T('newLang'))} <small>${k + 1}/${R.intro.length}</small></h2>
            <div class="lang">${esc(langName(l))}${l.native && l.native !== langName(l) ? ` <span class="native"><bdi data-s="${l.script}">${esc(l.native)}</bdi></span>` : ''}</div>
            <div class="owl"><span id="owlc"></span><div class="say">${esc(T('owlIntro', { name: langName(l), region: regName(l.region) }))}${sh ? '<br>' + esc(scriptName(l.script)) + ': ' + esc(sh) : ''}</div></div>
            ${ex.map(i => `<div class="wline example">${speakBtn(`data-i="${i}"`)}<bdi class="w" data-s="${l.script}" data-fit="14">${fxWord(l.cells[i][0], l.script, 'drop', 250 + 350 * ex.indexOf(i))}</bdi><span class="gloss"><span class="em">${WORDS[i].em}</span><span class="gl" data-fit="9">${esc(wordLabel(WORDS[i]))}</span></span></div>`).join('')}
            <canvas class="minimap" id="mm" width="120" height="44"></canvas>
          </div>
          <div class="dock"><button class="px btn primary" id="ok">${esc(T('gotIt'))}</button></div>`);
        $('#owlc').appendChild(owlCanvas());
        drawMini($('#mm'), [l], l);
        scr.querySelectorAll('.speak').forEach(b => b.onclick = () => { const c = l.cells[+b.dataset.i]; b.classList.add('playing'); say(c[1], l.code).then(ms => setTimeout(() => b.classList.remove('playing'), ms)); });
        $('#ok').onclick = () => { SFX.tap(); introScreen(k + 1); };
    }

    function chooseWord(l) {
        const avail = l.cells.map((c, i) => c ? i : -1).filter(i => i >= 0 && !R.usedWords.includes(i));
        const i = avail.length ? pick(avail) : pick(l.cells.map((c, i) => c ? i : -1).filter(i => i >= 0));
        R.usedWords.push(i); if (R.usedWords.length > 12) R.usedWords.shift();
        return i;
    }
    function distractors(t, wi, n, s, qi) {
        const [lo, hi] = band(s);
        const ramp = qi < 2 ? -1 : 0;                       // the stage's first questions are a notch easier
        const base = new Set(R.pool);
        if (s <= 6) GIANTS.forEach(c => base.add(c));
        base.delete(t.code);
        const tw = t.cells[wi];
        const ok = l => {
            if (langName(l) === langName(t)) return false;
            const c = l.cells[wi];
            if (c && norm(c[0]) === norm(tw[0])) return false;   // same word: unfair
            return true;
        };
        const cands = shuffle([...base].map(c => BY[c]).filter(l => l && ok(l)));
        const out = [];
        const take = (lo2, hi2, k) => {
            const pref = cands.filter(l => !out.includes(l)).map(l => [l, sim(t, l)]).filter(([, v]) => v >= lo2 && v <= hi2);
            pref.sort((a, b) => (b[0].cells[wi] ? 1 : 0) - (a[0].cells[wi] ? 1 : 0));
            for (const [l] of pref) { if (out.length >= k) break; out.push(l); }
        };
        // one "guessable" wrong answer in three when there are 3+ choices
        if (n >= 3 && Math.random() < .5) take(0, Math.max(0, lo - 1), 1);
        take(Math.max(0, lo + ramp), hi + ramp, n - 1);
        for (let w = 1; out.length < n - 1 && w < 7; w++) take(Math.max(0, lo - w), hi + w, n - 1);
        // with a big pool, fall back to everyone
        if (out.length < n - 1) for (const l of shuffle(LANGS.slice())) { if (out.length >= n - 1) break; if (l !== t && !out.includes(l) && ok(l)) out.push(l); }
        return out;
    }

    function nextQuestion() {
        if (R.qi >= R.qs.length) return puzzleScreen();
        const q = R.qs[R.qi], t = BY[q.code], s = R.stage;
        const n = Math.max(2, nChoices(s) - (R.qi === 0 && s > 2 ? 1 : 0));
        const wi = chooseWord(t), w = WORDS[wi], cell = t.cells[wi];
        const opts = shuffle([t, ...distractors(t, wi, n, s, R.qi)]);
        Object.assign(q, { wi, opts, done: false });
        SC.mon.on = true; SC.mon.v = rnd(SPR.VARIANTS); monAct('enter');
        view(`
          <div class="px q">
            <div class="meaning"><span class="em">${w.em}</span><span class="lab" data-fit="12">${esc(wordLabel(w))}</span></div>
            <div class="wline qw">${speakBtn('id="sp"')}<div class="word" data-fit="16"><bdi data-s="${t.script}">${fxWord(cell[0], t.script, 'drop', 150)}</bdi></div></div>
            <div class="ipa"><bdi class="it" data-fit="10">/${esc(cell[1])}/</bdi></div>
            <div class="ask" data-fit="11">${esc(T('which'))}</div>
          </div>
          <div class="choices c${opts.length}">${opts.map((l, i) => `<button class="px choice" data-i="${i}"><span data-fit="11">${esc(langName(l))}</span></button>`).join('')}</div>
          <div class="dock items">
            <button class="item" id="itL" ${S.items.loupe && opts.length > 2 ? '' : 'disabled'}><span class="nm">🔍 ${esc(T('loupe'))} <b>×${S.items.loupe || 0}</b></span><small data-fit="8">${esc(T('loupeTip'))}</small></button>
            <button class="item" id="itM" ${S.items.map ? '' : 'disabled'}><span class="nm">🗺 ${esc(T('mapItem'))} <b>×${S.items.map || 0}</b></span><small data-fit="8">${esc(T('mapTip'))}</small></button>
          </div>`);
        $('#sp').onclick = () => { stopSay(); const b = $('#sp'); b.classList.add('playing'); say(cell[1], t.code).then(ms => setTimeout(() => { const b2 = $('#sp'); if (b2) b2.classList.remove('playing'); }, ms)); };
        scr.querySelectorAll('.choice').forEach(b => b.onclick = () => answer(+b.dataset.i));
        sayTimes(cell[1], t.code, '#sp');
        $('#itL').onclick = () => {
            if (!S.items.loupe || q.done) return;
            const wrong = [...scr.querySelectorAll('.choice')].filter(b => opts[+b.dataset.i] !== t && !b.classList.contains('gone'));
            if (wrong.length <= 1) return;
            S.items.loupe--; save(); SFX.item(); const g = pick(wrong); g.classList.add('gone'); g.disabled = true;
            $('#itL').querySelector('b').textContent = '×' + S.items.loupe; $('#itL').disabled = !S.items.loupe || wrong.length <= 2;
        };
        $('#itM').onclick = () => {
            if (!S.items.map || q.done || $('#hintMap')) return;
            S.items.map--; save(); SFX.item();
            const hb = document.createElement('div');
            hb.id = 'hintOver'; hb.className = 'hint-over';
            hb.innerHTML = `<canvas class="minimap" id="hintMap" width="120" height="44"></canvas><div class="hl">${esc(regName(t.region))}</div>`;
            $('#stageWrap').appendChild(hb);
            drawMini($('#hintMap'), [t], t);
            $('#itM').querySelector('b').textContent = '×' + S.items.map; $('#itM').disabled = true;
        };
    }

    function giveItem() {
        const k = pick(['loupe', 'loupe', 'map']);
        S.items[k] = Math.min(9, (S.items[k] || 0) + 1);
        SFX.item(); setTimeout(() => banner(T('itemGet') + ' ' + ({ loupe: '🔍', map: '🗺' })[k], 'good'), 700);
    }

    function answer(i) {
        const q = R.qs[R.qi];
        if (q.done) return;
        q.done = true; stopSay();
        const t = BY[q.code], chosen = q.opts[i], ok = chosen === t;
        const btns = [...scr.querySelectorAll('.choice')];
        btns.forEach(b => { b.disabled = true; const l = q.opts[+b.dataset.i]; if (l === t) b.classList.add('right'); else if (+b.dataset.i === i) b.classList.add('wrong'); });
        const d = S.dex[t.code] || (S.dex[t.code] = { right: 0, wrong: 0, first: R.stage });
        const isNew = !d.seen; d.seen = 1;
        R.log.push(ok);
        if (ok) {
            d.right++; R.combo++;
            const pts = 100 + Math.min(200, (R.combo - 1) * 20);
            addScore(pts); R.stageScore += pts; R.lastPts = pts;
            SFX.right(R.combo); heroAct('jump'); setTimeout(() => { monAct('pop'); SFX.coin(); }, 280);
            banner(R.combo >= 5 ? R.combo + ' ' + T('combo') + '!!' : pick(T('right')), 'good');
            setCombo();
            if (R.combo % 5 === 0 && R.hearts < MAXH) { R.hearts++; R.maxShown = Math.max(R.maxShown, R.hearts); setTimeout(() => { SFX.heart(); banner(T('heartUp'), 'good'); drawHearts(false); }, 900); }
            else if (R.combo % 3 === 0) giveItem();
        } else {
            d.wrong++; R.combo = 0; R.wrong++; setCombo();
            R.hearts--; SFX.wrong(); monAct('hit'); setTimeout(() => { heroAct('hurt'); flash('shake'); drawHearts(true); }, 150);
            banner(T('wrong'), 'bad');
            // ask this language again at the end of the stage, with another word
            if (R.extra < 3) { R.qs.push({ code: t.code }); R.extra++; }
        }
        save();
        drawHud();
        // the tapped button flashes green/red for a moment, then the whole
        // screen turns into the result card (no stale choice buttons below it)
        setTimeout(() => reveal(q, t, ok, isNew, chosen), ok ? 650 : 900);
    }

    // ---- "wow" facts for the answer card (owner: make kids say "huh, really?")
    const BY_SP = LANGS.slice().sort((a, b) => b.sp - a.sp);
    const rankOf = l => l.wr || BY_SP.indexOf(l) + 1;   // world rank among all living LangMap languages (data builder)
    const nfmt = x => (x >= 10 ? Math.round(x) : Math.round(x * 10) / 10).toLocaleString(NUM_LOCALE);
    function compareText(t) {
        const me = BY[UI];
        if (!me || !t.sp || !me.sp) return '';
        if (me === t) return T('yours');
        const r = t.sp / me.sp;
        if (r >= 1.5) return T('vsMore', { x: nfmt(r), lang: langName(me) });
        if (r <= 1 / 1.5) return T('vsLess', { x: nfmt(1 / r), lang: langName(me) });
        return T('vsSame', { lang: langName(me) });
    }
    function relativesOf(t) {
        if (!t.fam || /isolate|Creole/i.test(t.fam)) return [];
        const sameBr = t.br && t.br !== t.fam;
        const pool = LANGS.filter(l => l !== t && (sameBr ? l.br === t.br : l.fam === t.fam));
        pool.sort((a, b) => (S.dex[b.code] ? 1 : 0) - (S.dex[a.code] ? 1 : 0) || b.sp - a.sp);
        return pool.slice(0, 3);
    }
    const LIST_SEP = /^(ja|zh|yue)$/.test(UI) ? '・' : UI === 'ar' ? '، ' : ', ';
    function countUp(el, to, ms) {
        const t0 = performance.now();
        (function f(now) {
            if (!document.body.contains(el)) return;
            const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
            el.textContent = speakersText(Math.max(1, Math.round(to * e)));
            if (k < 1) requestAnimationFrame(f); else { el.textContent = speakersText(to); el.classList.add('done'); }
        })(t0);
    }

    function reveal(q, t, ok, isNew, chosen) {
        const cell = t.cells[q.wi], w = WORDS[q.wi];
        const others = q.opts.filter(l => l !== t && l.cells[q.wi]);
        const rank = rankOf(t), cmp = compareText(t), rel = relativesOf(t);
        const bigRatio = BY[UI] && BY[UI] !== t && (t.sp / BY[UI].sp >= 3 || BY[UI].sp / t.sp >= 10);
        view(`
          <div class="verdict ${ok ? 'ok' : 'ng'}">
            ${ok ? `<span class="raybox" aria-hidden="true"><span class="rays"></span></span>${[...Array(8)].map((_, k) => `<span class="spark" aria-hidden="true" style="--x:${[-46, 44, -38, 40, -20, 24, -50, 50][k]}%;--y:${[-30, -26, 22, 20, -44, -40, 4, -2][k]}px;--d:${120 + k * 90}ms">✦</span>`).join('')}` : ''}
            <div class="vrow"><span class="mark">${ok ? MARK_OK : MARK_NG}</span><span class="vh">${ok ? esc(pick(T('right'))) : esc(T('wrong'))}</span></div>
            <small>${ok ? `<b class="pts">+${R.lastPts || 100}</b>${R.combo >= 2 ? `<b class="cmb">${R.combo} ${esc(T('combo'))}!</b>` : ''}` : `<span data-fit="9">${esc(T('youChose', { x: langName(chosen) }))}</span>`}</small>
          </div>
          <div class="px reveal ${ok ? 'ok' : 'ng'}">
            <div class="ans-h">
              <span class="cap">${esc(T('answerIs'))}</span>
              <span class="nm" data-fit="14">${esc(langName(t))}</span>
              ${isNew ? `<span class="new">${esc(T('newBadge'))}</span>` : ''}
              <span class="native" data-fit="9"><bdi data-s="${t.script}">${t.native && t.native !== langName(t) ? esc(t.native) : ''}</bdi></span>
            </div>
            <div class="wline bigword">${speakBtn('id="sp2"')}<bdi class="w" data-s="${t.script}" data-fit="14">${fxWord(cell[0], t.script, ok ? 'jump' : 'drop', 450)}</bdi><span class="gloss"><span class="em">${w.em}</span><span class="gl" data-fit="9">${esc(wordLabel(w))}</span></span></div>
            <div class="ipa" data-fit="9"><bdi>/${esc(cell[1])}/</bdi></div>
            <div class="tiles">
              <div class="tile-f sp" style="--d:.55s"><div class="th">👥 ${esc(T('factSpeakers'))}</div><div class="tv" id="spN" data-fit="11">${esc(speakersText(t.sp))}</div><div class="ts" data-fit="8">${esc(cmp)}</div>${bigRatio ? `<span class="wow">${esc(T('wow'))}</span>` : ''}</div>
              <div class="tile-f rk" style="--d:.75s"><div class="th">🏆 ${esc(T('factRankH'))}</div><div class="tv">#${rank}</div><div class="ts" data-fit="8">${esc(T('factRank', { r: rank, n: LANGS.length }))}</div>${rank <= 10 ? `<span class="wow">${esc(T('wow'))}</span>` : ''}</div>
              <div class="tile-f fm" style="--d:.95s"><div class="th">👪 ${esc(T('factFam'))}</div><div class="tv sm" data-fit="9">${esc(famText(t))}</div><div class="ts" data-fit="8">${rel.length ? esc(T('relatives', { list: rel.map(langName).join(LIST_SEP) })) : esc(T('noRelatives'))}</div></div>
              <div class="tile-f sc" style="--d:1.15s"><div class="th">✏️ ${esc(T('factScript'))}</div><div class="tv sm" data-fit="9">${esc(scriptName(t.script))}</div><div class="ts" data-fit="8">${esc(scriptHint(t.script))}</div></div>
            </div>
            <div class="geo">
            <div class="mapbox"><canvas class="zmap" id="mm" width="240" height="88"></canvas><div class="mapcap" data-fit="9">📍 ${esc(regName(t.region))}</div></div>
            <div class="oth">
            <div class="others-h">${others.length ? `<span class="oh" data-fit="8">🔎 ${esc(T('others'))}</span>` : '&nbsp;'}</div>
            <div class="others">${others.slice(0, 4).map((l, k) => `<button class="oc${l === chosen ? ' picked' : ''}" data-o="${k}" style="--c:${OTHER_COL[k]};--d:${1350 + k * 140}ms" aria-label="${esc(T('listen'))}: ${esc(l.cells[q.wi][0])}"><span class="pin" aria-hidden="true"></span><span class="on" data-fit="8">${esc(langName(l))}</span><bdi class="ow" data-s="${l.script}" data-fit="10">${esc(l.cells[q.wi][0])}</bdi><span class="os" aria-hidden="true">${SPK}</span>${l === chosen ? '<span class="ox" aria-hidden="true">✕</span>' : ''}</button>`).join('')}</div>
            </div></div>
          </div>
          <div class="dock"><button class="px btn primary" id="nx">${esc(T('next'))}</button></div>`);
        // relatives line: whole names only — drop the last relative while the line
        // still does not fit at its smallest size (it used to be cut mid-name: "Shanghai Wu, J")
        const relEl = scr.querySelector('.tile-f.fm .ts');
        for (let k = rel.length - 1; relEl && k >= 1 && relEl.scrollWidth > relEl.clientWidth + 1; k--) { relEl.textContent = T('relatives', { list: rel.slice(0, k).map(langName).join(LIST_SEP) }); fit(relEl); }
        if (ok) { flash('flash'); setTimeout(() => SFX.coin(), 520); if (R.combo >= 5 && R.combo % 5 === 0) confetti(); }
        const spN = $('#spN'); if (spN && t.sp) setTimeout(() => countUp(spN, t.sp, 900), 550);
        if (bigRatio || rank <= 10) setTimeout(() => SFX.item(), 1500);
        zoomMap($('#mm'), q.opts, t, others.slice(0, 4));
        scr.querySelectorAll('.oc').forEach(b => b.onclick = () => { const l = others[+b.dataset.o]; say(l.cells[q.wi][1], l.code); b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap'); });
        $('#sp2').onclick = () => say(cell[1], t.code);
        const nb = $('#nx');
        // a quick double tap on the choice must not also press "next"
        nb.disabled = true; setTimeout(() => { nb.disabled = false; }, 350);
        nb.onclick = () => {
            SFX.tap();
            if (R.hearts <= 0) return gameOver();
            R.qi++; nextQuestion();
        };
    }
    // The whole world (owner 2026-12-05: the zoomed-in map hid where it was),
    // rows 6..50 of the 120×60 land bitmap drawn 2× with a shoreline; the other
    // choices as pins in their card colours, the answer as a bouncing red pin
    // with ripples (animated for a few seconds). Sits beside the choice cards
    // so the strip the map's 2.7:1 shape leaves free is used.
    const OTHER_COL = ['#ffcf3f', '#5cc8ff', '#c58bff', '#6fe38a'];   // pin colour of each "other choice" card on the map
    function zoomMap(c, langs, hi, others) {
        if (!c) return;
        const g = c.getContext('2d'), CW = 120, CH = 44, Y0 = 6, P = c.width / CW;
        const land = (x, y) => { const row = D.land[y + Y0]; return row && row[((x % CW) + CW) % CW] === '1'; };
        const pos = l => [Math.round((l.lng + 180) / 3) % CW, Math.round((90 - l.lat) / 3) - Y0];
        const t0 = performance.now();
        (function draw(now) {
            if (!document.body.contains(c)) return;
            const t = (now - t0) / 1000;
            g.fillStyle = '#2f6db5'; g.fillRect(0, 0, c.width, c.height);
            for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
                if (!land(x, y)) continue;
                g.fillStyle = (x + y) % 2 ? '#7fc06a' : '#74b660'; g.fillRect(x * P, y * P, P, P);
                if (!land(x, y - 1)) { g.fillStyle = '#e8d690'; g.fillRect(x * P, y * P, P, 1); }
            }
            for (const l of langs) {
                if (l === hi) continue;
                const [x, y] = pos(l), k = others ? others.indexOf(l) : -1;
                g.fillStyle = '#000'; g.fillRect(x * P - 3, y * P - 3, 7, 7); g.fillStyle = k >= 0 ? OTHER_COL[k] : '#ffcf3f'; g.fillRect(x * P - 2, y * P - 2, 5, 5);
            }
            const [hx, hy] = pos(hi), px = hx * P + 1, py = hy * P + 1;
            for (let k = 0; k < 3; k++) { const r = ((t * 16 + k * 7) % 21); if (t > 4) break; g.strokeStyle = `rgba(255,70,70,${1 - r / 21})`; g.lineWidth = 2; g.strokeRect(px - r, py - r, r * 2, r * 2); }
            const bob = t < 4 ? Math.round(Math.abs(Math.sin(t * 5)) * 5) : 0;
            g.fillStyle = '#000'; g.fillRect(px - 5, py - 17 - bob, 11, 11); g.fillRect(px - 2, py - 7 - bob, 5, 7);
            g.fillStyle = '#e8494f'; g.fillRect(px - 4, py - 16 - bob, 9, 9); g.fillRect(px - 1, py - 7 - bob, 3, 6);
            g.fillStyle = '#fff'; g.fillRect(px - 2, py - 14 - bob, 3, 3);
            if (t < 6) requestAnimationFrame(draw);
        })(t0);
    }
    function famText(l) {
        const f = FAM[l.fam] || l.fam, b = l.br !== l.fam && BR[l.br];
        return b ? f + ' (' + b + ')' : f;
    }

    // --- mini map: the world, the choices' pins, the answer's pin bigger
    function drawMini(c, langs, hi) {
        if (!c) return;
        const g = c.getContext('2d'), W = 120, H0 = 6, H = 44;   // rows 6..50 of the 60-row bitmap (≈72°N..60°S)
        g.fillStyle = '#2f6db5'; g.fillRect(0, 0, W, H);
        g.fillStyle = '#7fc06a';
        for (let r = 0; r < H; r++) { const row = D.land[r + H0]; for (let x = 0; x < W; x++) if (row[x] === '1') g.fillRect(x, r, 1, 1); }
        for (const l of langs) {
            const x = Math.round((l.lng + 180) / 3), y = Math.round((90 - l.lat) / 3) - H0;
            g.fillStyle = l === hi ? '#e8494f' : '#ffcf3f';
            if (l === hi) { g.fillRect(x - 2, y - 2, 5, 5); g.fillStyle = '#fff'; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = '#e8494f'; g.fillRect(x, y, 1, 1); }
            else g.fillRect(x - 1, y - 1, 2, 2);
        }
    }

    // --- puzzle: pair the same word across this stage's languages
    function puzzleScreen() {
        SC.mon.on = false; music('puzzle');
        const seen = [...new Set(R.qs.map(q => q.code))];
        const k = Math.min(R.stage <= 3 ? 3 : 4, seen.length);
        let langs = shuffle(seen.slice()).slice(0, k);
        while (langs.length < 3) { const c = pick(R.pool); if (!langs.includes(c)) langs.push(c); }
        langs = langs.map(c => BY[c]);
        // one word every language has, written differently in each
        const common = WORDS.filter(w => langs.every(l => l.cells[w.i]) && new Set(langs.map(l => norm(l.cells[w.i][0]))).size === langs.length);
        const shared = common.length ? pick(common) : null;
        const pairs = langs.map(l => { const wi = shared ? shared.i : chooseWord(l); return { l, wi, c: l.cells[wi] }; });
        const left = shuffle(pairs.slice()), right = shuffle(pairs.slice());
        let sel = null, miss = 0, done = 0;
        view(`
          <div class="pz-head">🧩 ${esc(T('pzTitle'))}<br>${shared ? `<span class="pz-word">${shared.em}</span>` : ''}<small>${shared ? esc(T('pzHelp', { w: wordLabel(shared) })) : esc(T('pzHelp2'))}</small></div>
          <div class="pz">
            <div class="col">${left.map((p, i) => `<button class="px tile w" data-w="${i}">${shared ? '' : `<small class="gloss" data-fit="8">${WORDS[p.wi].em} ${esc(wordLabel(WORDS[p.wi]))}</small>`}<bdi class="tw" data-s="${p.l.script}" data-fit="11">${esc(p.c[0])}</bdi></button>`).join('')}</div>
            <div class="col">${right.map((p, i) => `<button class="px tile" data-l="${i}"><span class="tw2" data-fit="10">${esc(langName(p.l))}</span></button>`).join('')}</div>
          </div>`);
        const COLORS = ['#3fbf5f', '#3f7fe8', '#c0407a', '#d8901f'];
        scr.querySelectorAll('[data-w]').forEach(b => b.onclick = () => {
            const p = left[+b.dataset.w];
            scr.querySelectorAll('[data-w]').forEach(x => x.classList.remove('sel'));
            b.classList.add('sel'); sel = b; say(p.c[1], p.l.code);
        });
        scr.querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
            if (!sel) { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 300); return; }
            const p = left[+sel.dataset.w], q = right[+b.dataset.l];
            if (p === q) {
                const col = COLORS[done % COLORS.length];
                [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.style.background = col; });
                done++; sel = null; SFX.coin(); addScore(50); R.stageScore += 50;
                if (done === pairs.length) { setTimeout(() => clearScreen(miss), 600); }
            } else {
                miss++; SFX.wrong(); b.classList.add('bad'); sel.classList.add('bad');
                const s2 = sel; setTimeout(() => { b.classList.remove('bad'); s2.classList.remove('bad'); }, 350);
            }
        });
    }

    function clearScreen(pzMiss) {
        const wrong = R.wrong;
        const stars = wrong === 0 ? 3 : wrong <= 2 ? 2 : 1;
        const bonus = 300 + R.stage * 20, hb = R.hearts * 30, pb = pzMiss === 0 ? 200 : pzMiss <= 2 ? 100 : 0;
        const before = rankIdx();
        R.score += bonus + hb + pb;
        S.score = R.score; S.best = Math.max(S.best, R.score);
        S.stars[R.stage] = Math.max(S.stars[R.stage] || 0, stars);
        const prevRegions = new Set(poolUpTo(R.stage).map(c => BY[c].region));
        const next = Math.min(R.stage + 1, lastStage());
        const newRegions = [...new Set((queueFor(S.home)[next] || []).map(c => BY[c].region))].filter(r => !prevRegions.has(r));
        S.stage = next;
        S.hearts = Math.min(MAXH, R.hearts + 1);
        save();
        const after = rankIdx();
        heroAct('cheer'); SC.owl = true; music(null); SFX.fanfare(); confetti(); flash('flash');
        view(`
          <div class="px card">
            <div class="title" style="padding:0"><div class="logo" style="font-size:30px">${esc(wrong === 0 ? T('perfect') : T('clear'))}</div></div>
            <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? 'on' : ''}" style="animation-delay:${i * .25}s">⭐</span>`).join('')}</div>
            <div class="tally">
              <span>${esc(T('score'))}</span><b>${R.stageScore.toLocaleString()}</b>
              <span>${esc(T('bonus'))}</span><b>+${bonus}</b>
              <span>${esc(T('heartBonus'))} ×${R.hearts}</span><b>+${hb}</b>
              <span>🧩 ${esc(T('pzBonus'))}</span><b>+${pb}</b>
              <span>${esc(T('total'))}</span><b>${R.score.toLocaleString()}</b>
            </div>
            ${after > before ? `<p class="rank">🎖 ${esc(T('rankUp'))} ${esc(rankName(after))}</p>` : `<p class="rank">${esc(rankName(after))}</p>`}
            ${newRegions.length ? `<p class="rank">🌍 ${esc(T('regionOpen'))} ${newRegions.map(r => REG[r].em + ' ' + esc(regName(r))).join(' ')}</p>` : ''}
            <p style="text-align:center;margin:4px 0">❤️ ${esc(T('heartUp'))}</p>
          </div>
          <button class="px btn primary" id="nx">${esc(T('nextStage'))}</button>
          <div class="row"><button class="px btn" id="map">🗺 ${esc(T('map'))}</button><button class="px btn" id="dex">📖 ${esc(T('dex'))}</button></div>`);
        $('#nx').onclick = () => { SFX.tap(); startStage(S.stage); };
        $('#map').onclick = () => mapScreen();
        $('#dex').onclick = () => dexScreen();
        if (after > before) setTimeout(() => banner(T('rankUp'), 'good'), 1200);
    }

    function gameOver() {
        music(null); SFX.over(); SC.mon.on = false; heroAct('hurt');
        S.score = R.score; S.hearts = 6; save();
        view(`
          <div class="px card" style="text-align:center">
            <div class="title" style="padding:0"><div class="logo" style="font-size:30px">${esc(T('over'))}</div></div>
            <p>${esc(T('overSub'))}</p>
            <p class="rank" style="color:#b8402f">${esc(T('collected'))}: ${dexCount()}</p>
          </div>
          <button class="px btn primary" id="rt">${esc(T('retry'))}</button>
          <button class="px btn" id="tt">${esc(T('menu'))}</button>`);
        $('#rt').onclick = () => { SFX.tap(); startStage(R.stage); };
        $('#tt').onclick = titleScreen;
    }

    // --- world map + region bars
    function mapScreen() {
        hideHud(); music('title'); SC.owl = true; SC.mon.on = false;
        const pool = S.home ? poolUpTo(S.stage) : [];
        view(`
          <p class="subhead">🗺 ${esc(T('map'))} — ${esc(rankName(rankIdx()))}</p>
          <canvas class="worldmap" id="wm" width="240" height="88"></canvas>
          <div class="px card"><div class="bars">${REGIONS.map(r => {
              const tot = LANGS.filter(l => l.region === r.k).length, got = LANGS.filter(l => l.region === r.k && S.dex[l.code]).length;
              return `<span>${r.em} ${esc(regName(r.k))}</span><span class="bar"><i style="width:${(got / tot * 100).toFixed(1)}%"></i></span><span>${got}/${tot}</span>`;
          }).join('')}</div>
          <p style="margin:8px 0 0;text-align:center">${esc(T('collected'))}: <b>${dexCount()}</b> / ${LANGS.length}</p></div>
          <button class="px btn primary" id="bk">${esc(T('back'))}</button>`);
        const c = $('#wm'), g = c.getContext('2d');
        let n = 0;
        const draw = () => {
            g.fillStyle = '#2f6db5'; g.fillRect(0, 0, 240, 88);
            for (let r = 0; r < 44; r++) { const row = D.land[r + 6]; for (let x = 0; x < 120; x++) if (row[x] === '1') { g.fillStyle = (x + r) % 2 ? '#7fc06a' : '#74b660'; g.fillRect(x * 2, r * 2, 2, 2); } }
            for (const code of pool) {
                const l = BY[code], d = S.dex[code];
                const x = Math.round((l.lng + 180) / 1.5), y = Math.round((90 - l.lat) / 1.5) - 12;
                if (!d) { g.fillStyle = '#ffffff55'; g.fillRect(x - 1, y - 1, 2, 2); continue; }
                const m = d.right / Math.max(1, d.right + d.wrong);
                g.fillStyle = m > .8 ? '#ffcf3f' : m > .5 ? '#ffe9a0' : '#ff9a9a';
                g.fillRect(x - 1, y - 1, 3, 3);
                if ((n >> 4) % 2 && d.first === S.stage - 1) { g.fillStyle = '#fff'; g.fillRect(x - 2, y - 2, 5, 5); }
            }
            if (++n < 2000 && document.body.contains(c)) requestAnimationFrame(draw);
        };
        draw();
        $('#bk').onclick = () => { SFX.tap(); titleScreen(); };
    }

    function dexScreen() {
        hideHud(); music('title');
        const got = LANGS.filter(l => S.dex[l.code]);
        const ex = l => { const i = exampleCells(l, 1)[0]; return i != null ? l.cells[i][0] : ''; };
        view(`
          <p class="subhead">📖 ${esc(T('dex'))} — ${got.length}</p>
          <div class="dex">${got.map(l => `<button class="px" data-c="${l.code}"><span class="w"><bdi data-s="${l.script}">${esc(ex(l))}</bdi></span>${esc(langName(l))}</button>`).join('')}</div>
          <p class="small">${esc(T('locked', { n: LANGS.length - got.length }))}</p>
          <button class="px btn primary" id="bk">${esc(T('back'))}</button>`);
        scr.querySelectorAll('[data-c]').forEach(b => b.onclick = () => dexCard(BY[b.dataset.c]));
        $('#bk').onclick = () => { SFX.tap(); titleScreen(); };
    }
    function dexCard(l) {
        const ids = l.cells.map((c, i) => c ? i : -1).filter(i => i >= 0).slice(0, 40);
        const m = document.createElement('div'); m.className = 'modal';
        m.innerHTML = `<div class="px card reveal">
            <h2>${esc(langName(l))}</h2>${l.native ? `<div class="native"><bdi data-s="${l.script}">${esc(l.native)}</bdi></div>` : ''}
            <dl class="facts"><dt>${esc(T('factRegion'))}</dt><dd>${esc(regName(l.region))}</dd><dt>${esc(T('factFam'))}</dt><dd>${esc(famText(l))}</dd>
            <dt>${esc(T('factScript'))}</dt><dd>${esc(scriptName(l.script))}</dd>${l.sp ? `<dt>${esc(T('factSpeakers'))}</dt><dd>${esc(speakersText(l.sp))}</dd>` : ''}</dl>
            <canvas class="minimap" id="dm" width="120" height="44"></canvas>
            <p style="margin:8px 0 2px">${esc(T('words'))}</p>
            <div class="dex">${ids.map(i => `<button class="px dw" data-i="${i}" aria-label="${esc(T('listen'))}: ${esc(l.cells[i][0])}"><span class="dwl"><span class="spk">${SPK}</span><bdi class="w" data-s="${l.script}">${esc(l.cells[i][0])}</bdi></span><span class="dg">${WORDS[i].em} ${esc(wordLabel(WORDS[i]))}</span></button>`).join('')}</div>
            <button class="px btn primary" id="cl" style="margin-top:8px">${esc(T('close'))}</button></div>`;
        document.body.appendChild(m);
        drawMini(m.querySelector('#dm'), [l], l);
        m.querySelectorAll('[data-i]').forEach(b => b.onclick = () => say(l.cells[+b.dataset.i][1], l.code));
        m.querySelector('#cl').onclick = () => m.remove();
        m.onclick = e => { if (e.target === m) m.remove(); };
    }

    function settings() {
        const m = document.createElement('div'); m.className = 'modal';
        const onoff = v => esc(v ? T('on') : T('off'));
        const draw = () => {
            m.innerHTML = `<div class="px card">
              <h2 class="mh">⚙ ${esc(T('settings'))}</h2>
              <label class="toggle"><span>🌐 ${esc(T('lang'))}</span><select id="ui">${UIS.map(([c, n]) => `<option value="${c}" ${UI === c ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
              <div class="toggle"><span>🎵 ${esc(T('bgm'))}</span><button class="px sw ${S.bgm ? 'on' : ''}" id="bg" aria-pressed="${!!S.bgm}">${onoff(S.bgm)}</button></div>
              <div class="toggle"><span>🔔 ${esc(T('sfx'))}</span><button class="px sw ${S.sfx ? 'on' : ''}" id="sf" aria-pressed="${!!S.sfx}">${onoff(S.sfx)}</button></div>
              <label class="toggle"><span>🗣 ${esc(T('voice'))}</span><select id="vo">${['female', 'male', 'child'].map(v => `<option value="${v}" ${S.voice === v ? 'selected' : ''}>${esc(T(v))}</option>`).join('')}</select></label>
              <button class="px btn" id="rs" style="margin-top:10px">${esc(T('reset'))}</button>
              <button class="px btn primary" id="cl" style="margin-top:6px">${esc(T('close'))}</button></div>`;
            m.querySelector('#vo').onchange = e => { S.voice = e.target.value; save(); say('həˈloʊ', 'en'); };
            m.querySelector('#sf').onclick = () => { S.sfx = !S.sfx; save(); SFX.coin(); draw(); };
            m.querySelector('#bg').onclick = () => { S.bgm = !S.bgm; save(); syncMusic(); draw(); };
            m.querySelector('#ui').onchange = e => { S.ui = e.target.value; save(); const u = new URL(location.href); u.searchParams.set('ui', e.target.value); location.href = u.toString(); };
            m.querySelector('#rs').onclick = () => { if (confirm(T('resetQ'))) { const keep = { voice: S.voice, sfx: S.sfx, bgm: S.bgm, ui: S.ui }; S = Object.assign(fresh(), keep); save(); m.remove(); titleScreen(); } };
            m.querySelector('#cl').onclick = () => m.remove();
        };
        draw();
        m.onclick = e => { if (e.target === m) m.remove(); };
        document.body.appendChild(m);
    }

    $('#menuBtn').onclick = () => {
        const m = document.createElement('div'); m.className = 'modal';
        m.innerHTML = `<div class="px card">
            <button class="px btn" id="m1">🗺 ${esc(T('map'))}</button>
            <button class="px btn" id="m2">📖 ${esc(T('dex'))}</button>
            <button class="px btn" id="m3">⚙ ${esc(T('settings'))}</button>
            <button class="px btn" id="m4">🏠 ${esc(T('menu'))}</button>
            <button class="px btn primary" id="m5">${esc(T('close'))}</button></div>`;
        document.body.appendChild(m);
        const close = () => m.remove();
        m.querySelector('#m1').onclick = () => { close(); S.score = R ? R.score : S.score; save(); mapScreen(); };
        m.querySelector('#m2').onclick = () => { close(); S.score = R ? R.score : S.score; save(); dexScreen(); };
        m.querySelector('#m3').onclick = () => { close(); settings(); };
        m.querySelector('#m4').onclick = () => { close(); if (R) { S.score = R.score; S.hearts = R.hearts; save(); } titleScreen(); };
        m.querySelector('#m5').onclick = close;
        m.onclick = e => { if (e.target === m) close(); };
    };

    // ---- keyboard play on PC (owner 2027-01-02). Digits pick the numbered
    // buttons of the screen (choices, other-choice cards, example speakers,
    // puzzle words, home regions), Q W E R the puzzle languages, Space plays
    // the word, Enter presses the main button, Esc backs out / opens the menu,
    // arrows move the focus. Key hints (data-k) show only with a fine pointer.
    const PZ_KEYS = ['KeyQ', 'KeyW', 'KeyE', 'KeyR'];
    function keyHints() {
        const num = scr.querySelectorAll('.choice, .oc, .intro .speak, [data-w], [data-r]');
        num.forEach((b, i) => { if (i < 9) b.dataset.k = i + 1; });
        scr.querySelectorAll('[data-l]').forEach((b, i) => { if (i < 4) b.dataset.k = PZ_KEYS[i].slice(3); });
        const sp = scr.querySelector('#sp, #sp2'); if (sp) sp.dataset.k = '␣';
    }
    const usable = b => b && !b.disabled && b.offsetParent !== null && !b.classList.contains('gone') && !b.classList.contains('done');
    function topModal() { const ms = document.querySelectorAll('.modal'); return ms.length ? ms[ms.length - 1] : null; }
    function moveFocus(root, dir) {
        const list = [...root.querySelectorAll('button, a[href]')].filter(usable);
        if (!list.length) return;
        const cur = document.activeElement;
        if (!list.includes(cur)) { (list.find(b => b.classList.contains('primary')) || list[0]).focus(); return; }
        const r0 = cur.getBoundingClientRect(), cx = r0.left + r0.width / 2, cy = r0.top + r0.height / 2;
        const [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[dir];
        let best = null, bs = Infinity;
        for (const b of list) {
            if (b === cur) continue;
            const r = b.getBoundingClientRect(), x = r.left + r.width / 2 - cx, y = r.top + r.height / 2 - cy;
            const along = x * dx + y * dy, across = Math.abs(x * dy) + Math.abs(y * dx);
            if (along <= 2) continue;
            const sc = along + across * 2;
            if (sc < bs) { bs = sc; best = b; }
        }
        if (best) best.focus();
    }
    addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
        const tg = e.target;
        if (tg && (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg.isContentEditable)) return;
        const k = e.key, m = topModal();
        const press = b => { if (!usable(b)) return false; e.preventDefault(); b.click(); return true; };
        if (k.startsWith('Arrow')) { e.preventDefault(); moveFocus(m || document.body, k); return; }
        if (k === 'Escape') {
            e.preventDefault();
            if (m) { const c = m.querySelector('#cl, #m5'); if (c) c.click(); else m.remove(); return; }
            press(scr.querySelector('#back, #bk')) || press($('#menuBtn'));
            return;
        }
        if (m || e.repeat) return;                       // modals: Tab / arrows / Enter work natively
        const act = document.activeElement;
        const onBtn = act && act !== document.body && /^(BUTTON|A)$/.test(act.tagName);
        if ((k === 'Enter' || k === ' ') && onBtn) return;   // the focused button handles it
        const dm = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
        if (dm) { const b = scr.querySelector(`[data-k="${dm[1]}"]`); if (b) press(b); return; }
        const pz = PZ_KEYS.indexOf(e.code);
        if (pz >= 0) { const b = scr.querySelectorAll('[data-l]')[pz]; if (b) press(b); return; }
        if (k === ' ') { press(scr.querySelector('#sp, #sp2')) || e.preventDefault(); return; }
        if (k === 'Enter') { press(scr.querySelector('.dock .primary') || scr.querySelector('.primary')); return; }
    });

    // Test hook (node / console): the stage → languages plan for a home region.
    window.__pq = { queueFor, sim, band, nChoices, LANGS, BY, T, UI, run: () => R, screens: { titleScreen, setupScreen, startStage, puzzleScreen, clearScreen, gameOver, mapScreen, dexScreen, dexCard, settings } };
    titleScreen();
    }
})();
