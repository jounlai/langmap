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
 * Audio: ipa_synth/engine.js renders the cell's IPA; it is fetched on the first
 * tap (the start button) so the title screen stays light.
 */
(function () {
    'use strict';
    const D = window.PQ_DATA;
    const SPR = window.PQ_SPRITES;
    const $ = (s, el) => (el || document).querySelector(s);
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const rnd = n => Math.floor(Math.random() * n);
    const pick = a => a[rnd(a.length)];
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const wait = ms => new Promise(r => setTimeout(r, ms));

    // ------------------------------------------------------------------ text
    const UI = (() => {
        try {
            const q = new URLSearchParams(location.search).get('ui') || new URLSearchParams(location.hash.slice(1)).get('ui');
            if (q === 'ja' || q === 'en') return q;
            const saved = JSON.parse(localStorage.getItem('pq_save_v1') || '{}').ui;
            if (saved === 'ja' || saved === 'en') return saved;
        } catch (_) {}
        return /^ja\b/i.test(navigator.language || '') ? 'ja' : 'en';
    })();
    const STR = {
        ja: {
            title: 'ことばハンター', tagline: '世界のことばを 見て・聞いて 当てよう！',
            start: 'はじめる', cont: 'つづきから', stage: 'ステージ', home: 'とくいな地域を えらんでね',
            homeSub: 'えらんだ地域の ことばから はじまって、だんだん 世界に 広がるよ',
            modeQ: 'あそびかた', see: '見て聞く', seeSub: '文字と発音', hear: '聞くだけ', hearSub: '発音だけ（むずかしい）',
            go: 'しゅっぱつ！', which: 'どの言語かな？', listen: 'きく', again: 'もう一回',
            right: ['せいかい！', 'すごい！', 'やったね！', 'ばっちり！', 'てんさい！'], wrong: 'ざんねん…',
            next: 'つぎへ ▶', newLang: 'あたらしい ことば！', gotIt: 'おぼえた！ ▶', newBadge: 'NEW',
            facts: { fam: 'なかま', script: '文字', speakers: '話す人', region: 'ところ' },
            others: 'ほかの言語では', pzTitle: 'ペアあわせ パズル', pzHelp: '同じ「{w}」を、言語とむすぼう',
            pzHelp2: 'ことばと 言語を むすぼう', clear: 'ステージ クリア！', perfect: 'パーフェクト！',
            nextStage: 'つぎの ステージ ▶', map: 'せかいちず', dex: 'ずかん', menu: 'メニュー', back: 'もどる',
            over: 'ゲームオーバー', overSub: 'だいじょうぶ！ おぼえたことばは のこっているよ', retry: 'もういちど ▶',
            hearts: 'ハート', score: 'スコア', combo: 'コンボ', bonus: 'クリアボーナス', heartBonus: 'のこりハート',
            pzBonus: 'パズル', total: 'ごうけい', heartUp: 'ハート +1', itemGet: 'アイテム ゲット！',
            loupe: 'ルーペ', loupeTip: 'まちがいを 1つ けす', mapItem: 'ちず', mapTip: 'どこの ことばか 見る',
            peek: 'のぞく', peekTip: '文字を 見る', regionOpen: 'あたらしい 地域が ひらいた！',
            rankUp: 'ランクアップ！', collected: 'あつめた言語', locked: 'あと {n} 言語', settings: 'せってい',
            voice: '声', female: '女声', male: '男声', child: '子ども', sfx: '効果音', on: 'オン', off: 'オフ', lang: '言語 / Language',
            reset: 'さいしょから やりなおす', resetQ: 'セーブを けして さいしょから はじめますか？', note: '音声は IPA（発音記号）から規則で合成した近似音です。ネイティブの発音とは ちがうところが あります。',
            changeHome: '地域・あそびかたを かえる', toMap: 'LangMap にもどる', words: 'ことば', close: 'とじる',
            owlIntro: '{name}は {region}で 話されているよ。', tapToStart: 'タップして スタート',
            speakersN: n => n >= 1e8 ? `約${(n / 1e8).toFixed(n >= 1e9 ? 0 : 1).replace(/\.0$/, '')}億人` : n >= 1e4 ? `約${Math.round(n / 1e4).toLocaleString('ja')}万人` : `約${n.toLocaleString('ja')}人`,
        },
        en: {
            title: 'Word Hunter', tagline: 'See it, hear it — guess the language!',
            start: 'Start', cont: 'Continue', stage: 'Stage', home: 'Pick the part of the world you know best',
            homeSub: 'You start with its languages, and the world opens up from there',
            modeQ: 'How to play', see: 'See & hear', seeSub: 'writing + sound', hear: 'Hear only', hearSub: 'sound only (harder)',
            go: "Let's go!", which: 'Which language is it?', listen: 'Listen', again: 'Again',
            right: ['Correct!', 'Great!', 'Nice!', 'Spot on!', 'Genius!'], wrong: 'Not quite…',
            next: 'Next ▶', newLang: 'A new language!', gotIt: 'Got it! ▶', newBadge: 'NEW',
            facts: { fam: 'Family', script: 'Writing', speakers: 'Speakers', region: 'Where' },
            others: 'In the other languages', pzTitle: 'Pair puzzle', pzHelp: 'Match each “{w}” to its language',
            pzHelp2: 'Match each word to its language', clear: 'Stage clear!', perfect: 'Perfect!',
            nextStage: 'Next stage ▶', map: 'World map', dex: 'Collection', menu: 'Menu', back: 'Back',
            over: 'Game over', overSub: "Don't worry — every language you learned stays with you", retry: 'Try again ▶',
            hearts: 'Hearts', score: 'Score', combo: 'Combo', bonus: 'Clear bonus', heartBonus: 'Hearts left',
            pzBonus: 'Puzzle', total: 'Total', heartUp: 'Heart +1', itemGet: 'Item get!',
            loupe: 'Loupe', loupeTip: 'remove one wrong answer', mapItem: 'Map', mapTip: 'see where it is spoken',
            peek: 'Peek', peekTip: 'see the writing', regionOpen: 'A new region opened!',
            rankUp: 'Rank up!', collected: 'Languages found', locked: '{n} more to find', settings: 'Settings',
            voice: 'Voice', female: 'female', male: 'male', child: 'child', sfx: 'Sound effects', on: 'on', off: 'off', lang: 'Language / 言語',
            reset: 'Start over from scratch', resetQ: 'Erase your progress and start over?', note: 'The voice is synthesized from the IPA by rule: an approximation, not a native recording.',
            changeHome: 'Change region / mode', toMap: 'Back to LangMap', words: 'Words', close: 'Close',
            owlIntro: '{name} is spoken in {region}.', tapToStart: 'Tap to start',
            speakersN: n => n >= 1e9 ? `${(n / 1e9).toFixed(1).replace(/\.0$/, '')} billion` : n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '')} million` : n >= 1e3 ? `${Math.round(n / 1e3)} thousand` : String(n),
        },
    };
    const T = (k, vars) => {
        let s = STR[UI][k] ?? STR.en[k] ?? k;
        if (vars && typeof s === 'string') for (const [a, b] of Object.entries(vars)) s = s.split('{' + a + '}').join(b);
        return s;
    };
    document.documentElement.lang = UI;

    const REGIONS = [
        { k: 'east', em: '🏯', ja: '東アジア', en: 'East Asia' },
        { k: 'se', em: '🌴', ja: '東南アジア・太平洋', en: 'Southeast Asia & the Pacific' },
        { k: 'south', em: '🪷', ja: '南アジア', en: 'South Asia' },
        { k: 'mideast', em: '🐪', ja: '中東・中央アジア', en: 'Middle East & Central Asia' },
        { k: 'europe', em: '🏰', ja: 'ヨーロッパ', en: 'Europe' },
        { k: 'africa', em: '🦁', ja: 'アフリカ', en: 'Africa' },
        { k: 'americas', em: '🌎', ja: 'アメリカ大陸', en: 'The Americas' },
    ];
    const REG = Object.fromEntries(REGIONS.map(r => [r.k, r]));
    const regName = k => (REG[k] || {})[UI] || k;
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

    const FAM_JA = {
        'Indo-European': '印欧語族', 'Sino-Tibetan': 'シナ・チベット語族', 'Afro-Asiatic': 'アフロ・アジア語族',
        'Niger-Congo': 'ニジェール・コンゴ語族', 'Austronesian': 'オーストロネシア語族', 'Austroasiatic': 'オーストロアジア語族',
        'Kra-Dai': 'タイ・カダイ語族', 'Turkic': 'テュルク語族', 'Dravidian': 'ドラヴィダ語族', 'Uralic': 'ウラル語族',
        'Japonic': '日琉語族', 'Koreanic': '朝鮮語族', 'Nilo-Saharan': 'ナイル・サハラ語族', 'Creole': 'クレオール語',
        'Mongolic': 'モンゴル語族', 'Quechuan': 'ケチュア語族', 'Mayan': 'マヤ語族', 'Tupian': 'トゥピ語族',
        'Aymaran': 'アイマラ語族', 'Kartvelian': '南コーカサス語族', 'Hmong-Mien': 'ミャオ・ヤオ語族',
        'NE Caucasian': '北東コーカサス語族', 'NW Caucasian': '北西コーカサス語族', 'Songhai': 'ソンガイ語族', 'Language isolate': '孤立した言語',
    };
    const BR_JA = {
        Germanic: 'ゲルマン語派', Romance: 'ロマンス語派', Slavic: 'スラヴ語派', Baltic: 'バルト語派', Celtic: 'ケルト語派',
        'Indo-Aryan': 'インド・アーリア語派', Iranian: 'イラン語派', Hellenic: 'ギリシャ語派', Armenian: 'アルメニア語派',
        Albanian: 'アルバニア語派', Semitic: 'セム語派', Cushitic: 'クシ語派', Berber: 'ベルベル語派', Chadic: 'チャド語派',
        Bantu: 'バントゥー諸語', Mande: 'マンデ諸語', Sinitic: '中国語派', Bodish: 'チベット諸語', Burm: 'ビルマ諸語', Tai: 'タイ諸語',
        Munda: 'ムンダ諸語', Khmer: 'クメール諸語', Philippine: 'フィリピン諸語', Malayic: 'マレー諸語', Oceanic: 'オセアニア諸語',
    };
    const SCRIPT = {
        Latin: ['ラテン文字（アルファベット）', 'Latin alphabet', 'A B C の アルファベットだよ'],
        Cyrillic: ['キリル文字', 'Cyrillic', 'Я や Ж が 出てくる キリル文字だよ'],
        Greek: ['ギリシャ文字', 'Greek alphabet', 'α β γ の ギリシャ文字だよ'],
        Arabic: ['アラビア文字', 'Arabic script', '右から左へ、つながって 書く文字だよ'],
        Hebrew: ['ヘブライ文字', 'Hebrew script', '右から左へ 書く、四角っぽい文字だよ'],
        Devanagari: ['デーヴァナーガリー文字', 'Devanagari', '上に 横線が すーっと 通っているよ'],
        Bengali: ['ベンガル文字', 'Bengali script', '上の横線に、三角の かざりが あるよ'],
        Gurmukhi: ['グルムキー文字', 'Gurmukhi', '上に横線、四角っぽい 形だよ'],
        Gujarati: ['グジャラート文字', 'Gujarati script', 'デーヴァナーガリーに にているけど、上の線が ないよ'],
        Odia: ['オディア文字', 'Odia script', '上に まるい ぼうしを かぶっているよ'],
        Tamil: ['タミル文字', 'Tamil script', 'かくかく・くるっと した 形だよ'],
        Telugu: ['テルグ文字', 'Telugu script', 'まるい形に、上に チェックマークが のるよ'],
        Kannada: ['カンナダ文字', 'Kannada script', 'テルグ文字に そっくりの まるい文字だよ'],
        Malayalam: ['マラヤーラム文字', 'Malayalam script', 'まるが いくつも つながった 形だよ'],
        Sinhala: ['シンハラ文字', 'Sinhala script', 'ぐるぐる まるい 文字だよ'],
        Thai: ['タイ文字', 'Thai script', '小さな わっか（○）が ついた 文字だよ'],
        Lao: ['ラオ文字', 'Lao script', 'タイ文字に にた、まるっこい 文字だよ'],
        Tibetan: ['チベット文字', 'Tibetan script', '文字の あいだに 点（་）が 入るよ'],
        Myanmar: ['ビルマ文字', 'Burmese script', 'まる と まる が ならんだ 文字だよ'],
        Georgian: ['ジョージア文字', 'Georgian script', 'ა ბ გ … まるくて かわいい 文字だよ'],
        Armenian: ['アルメニア文字', 'Armenian script', 'ա բ գ … アーチの 多い 文字だよ'],
        Hangul: ['ハングル', 'Hangul', '四角い ブロックに ○ や ㅏ が 入っているよ'],
        Ethiopic: ['エチオピア文字', 'Ethiopic script', 'ひとつひとつに 小さな かざりが ついているよ'],
        Khmer: ['クメール文字', 'Khmer script', '文字の 下に、小さな 文字が ぶらさがるよ'],
        Japanese: ['漢字・ひらがな・カタカナ', 'kanji + kana', 'ひらがな・カタカナ・漢字を まぜて 書くよ'],
        Han: ['漢字', 'Chinese characters', '漢字だけで 書くよ'],
        Thaana: ['ターナ文字', 'Thaana', '右から左へ 書く、点の多い 文字だよ'],
    };
    const scriptName = k => (SCRIPT[k] || [k, k])[UI === 'ja' ? 0 : 1];

    // ------------------------------------------------------------------ data
    const LANGS = D.langs.map((a, i) => ({ i, code: a[0], region: a[1], fam: a[2], br: a[3], script: a[4], sp: a[5], lat: a[6], lng: a[7], names: a[8], native: a[9], cells: a[10] }));
    const BY = Object.fromEntries(LANGS.map(l => [l.code, l]));
    const WORDS = D.words.map(([id, em, lab], i) => ({ i, id, em, lab }));
    const langName = l => l.names[UI] || l.names.en || l.code;
    const wordLabel = w => w.lab[UI] || w.lab.en || w.id;
    const norm = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
    const sim = (a, b) => (a.script === b.script ? 2 : 0) + (a.fam === b.fam ? 2 : 0) + (a.fam === b.fam && a.br === b.br && a.br !== a.fam ? 1 : 0) + (a.region === b.region ? 1 : 0);

    // ------------------------------------------------------------------ save
    const KEY = 'pq_save_v1';
    const fresh = () => ({ v: 1, ui: UI, home: null, mode: 'see', stage: 1, score: 0, best: 0, dex: {}, stars: {}, items: { loupe: 2, map: 1, peek: 1 }, voice: 'female', sfx: true, rank: 0 });
    let S;
    try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (_) { S = fresh(); }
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
    const RANKS = [
        [0, 'ことばの たまご', 'Word Egg'], [5, 'みならい たんけんか', 'Junior Explorer'], [12, 'ことば ハンター', 'Word Hunter'],
        [25, 'ことばの たびびと', 'Word Traveller'], [45, 'ことばの 名人', 'Word Expert'], [80, 'ポリグロット', 'Polyglot'],
        [130, 'ことばの けんじゃ', 'Word Sage'], [200, 'バベルの 王', 'Monarch of Babel'], [300, 'でんせつの ポリグロット', 'Legendary Polyglot'],
    ];
    const dexCount = () => Object.keys(S.dex).length;
    const rankIdx = () => { let r = 0; RANKS.forEach((x, i) => { if (dexCount() >= x[0]) r = i; }); return r; };
    const rankName = i => RANKS[i][UI === 'ja' ? 1 : 2];

    // ------------------------------------------------------------------ audio
    let AC = null, engineP = null, speechSrc = null;
    function audio() {
        try {
            if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
            if (AC.state !== 'running') AC.resume().catch(() => {});
        } catch (_) {}
        return AC;
    }
    function loadEngine() {
        if (window.IPASynth) return Promise.resolve();
        return engineP || (engineP = new Promise((res, rej) => {
            const s = document.createElement('script');
            s.src = '/ipa_synth/engine.js?v=56';
            s.onload = () => res();
            s.onerror = () => { engineP = null; rej(new Error('engine')); };
            document.head.appendChild(s);
        }));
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
        return p.T;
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

    // ------------------------------------------------------------------ screens
    const scr = $('#screen');
    function view(html) { scr.innerHTML = html; scr.scrollTop = 0; window.scrollTo(0, 0); }
    function hideHud() { $('#hud').hidden = true; $('#combo').textContent = ''; }

    function titleScreen() {
        hideHud(); SC.theme = 'title'; SC.owl = true; SC.mon.on = false; heroAct('idle');
        const has = !!S.home;
        view(`
          <div class="title"><div class="logo" role="heading" aria-level="2">${esc(T('title'))}</div><p>${esc(T('tagline'))}</p></div>
          ${has ? `<button class="px btn primary" id="cont">${esc(T('cont'))}<small>${esc(T('stage'))} ${S.stage} · ${esc(rankName(rankIdx()))}</small></button>` : ''}
          <button class="px btn ${has ? '' : 'primary'}" id="new">${esc(has ? T('changeHome') : T('start'))}</button>
          ${has ? `<div class="row"><button class="px btn" id="map">🗺 ${esc(T('map'))}</button><button class="px btn" id="dex">📖 ${esc(T('dex'))}</button></div>` : ''}
          <button class="px btn" id="set">⚙ ${esc(T('settings'))}</button>
          <p class="small">${esc(T('note'))}<br><a href="/">${esc(T('toMap'))}</a></p>`);
        if (has) { $('#cont').onclick = () => { audio(); loadEngine().catch(() => {}); SFX.tap(); startStage(S.stage); }; $('#map').onclick = () => mapScreen(); $('#dex').onclick = () => dexScreen(); }
        $('#new').onclick = () => { audio(); loadEngine().catch(() => {}); SFX.tap(); setupScreen(); };
        $('#set').onclick = () => settings();
    }

    function setupScreen() {
        let home = S.home || null, mode = S.mode || 'see';
        const draw = () => {
            view(`
              <p class="subhead">${esc(T('home'))}</p>
              <div class="grid2">${REGIONS.map(r => `<button class="px region ${home === r.k ? 'sel' : ''}" data-r="${r.k}"><span class="em">${r.em}</span>${esc(r[UI])}</button>`).join('')}</div>
              <p class="small">${esc(T('homeSub'))}</p>
              <p class="subhead">${esc(T('modeQ'))}</p>
              <div class="modes">
                <button class="px mode ${mode === 'see' ? 'sel' : ''}" data-m="see"><span class="em">👀🔊</span>${esc(T('see'))}<br><small>${esc(T('seeSub'))}</small></button>
                <button class="px mode ${mode === 'hear' ? 'sel' : ''}" data-m="hear"><span class="em">🔊</span>${esc(T('hear'))}<br><small>${esc(T('hearSub'))}</small></button>
              </div>
              <button class="px btn primary" id="go" ${home ? '' : 'disabled'}>${esc(T('go'))}</button>
              <button class="px btn ghost" id="back">${esc(T('back'))}</button>`);
            scr.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { SFX.tap(); home = b.dataset.r; SC.theme = home; draw(); });
            scr.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { SFX.tap(); mode = b.dataset.m; draw(); });
            $('#go').onclick = () => {
                if (!home) return;
                if (home !== S.home) { S.stage = 1; S.stars = {}; }   // the collection stays; the road starts over
                S.home = home; S.mode = mode; save(); startStage(S.stage);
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
        drawHud();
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
        const sh = SCRIPT[l.script] && UI === 'ja' ? SCRIPT[l.script][2] : '';
        SFX.intro();
        view(`
          <div class="px card intro">
            <h2>✨ ${esc(T('newLang'))} <small>${k + 1}/${R.intro.length}</small></h2>
            <div class="lang">${esc(langName(l))} <span class="native" style="font:15px var(--wordfont);color:var(--muted)">${l.native && l.native !== langName(l) ? esc(l.native) : ''}</span></div>
            <div class="owl"><span id="owlc"></span><div class="say">${esc(T('owlIntro', { name: langName(l), region: regName(l.region) }))}${sh ? '<br>' + esc(sh) : ''}</div></div>
            ${ex.map(i => `<div class="example"><span style="font-size:22px">${WORDS[i].em}</span> <bdi>${esc(l.cells[i][0])}</bdi> <button class="px speak" data-i="${i}">🔊</button></div>`).join('')}
            <canvas class="minimap" id="mm" width="120" height="44"></canvas>
          </div>
          <button class="px btn primary" id="ok">${esc(T('gotIt'))}</button>`);
        $('#owlc').appendChild(owlCanvas());
        drawMini($('#mm'), [l], l);
        scr.querySelectorAll('.speak').forEach(b => b.onclick = () => { const c = l.cells[+b.dataset.i]; b.classList.add('playing'); say(c[1], l.code).then(ms => setTimeout(() => b.classList.remove('playing'), ms)); });
        const first = ex[0]; if (first != null) setTimeout(() => say(l.cells[first][1], l.code), 250);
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
            if (c && (S.mode === 'hear' ? c[1] === tw[1] : norm(c[0]) === norm(tw[0]))) return false;   // same word: unfair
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
        Object.assign(q, { wi, opts, done: false, peeked: false });
        SC.mon.on = true; SC.mon.v = rnd(SPR.VARIANTS); monAct('enter');
        const hear = S.mode === 'hear';
        const long = [...cell[0]].length > 12;
        view(`
          <div class="px q">
            <div class="meaning"><span class="em">${w.em}</span>${norm(wordLabel(w)) === norm(cell[0]) ? '' : '「' + esc(wordLabel(w)) + '」'}</div>
            ${hear ? `<div id="hide"><button class="px speak big" id="sp">🔊 ${esc(T('listen'))}</button></div>`
                   : `<div class="word ${long ? 'long' : ''}"><bdi>${esc(cell[0])}</bdi></div><div class="ipa">/${esc(cell[1])}/</div><button class="px speak" id="sp">🔊 ${esc(T('again'))}</button>`}
            <div class="ask">${esc(T('which'))}</div>
          </div>
          <div class="choices c${opts.length}">${opts.map((l, i) => `<button class="px choice" data-i="${i}">${esc(langName(l))}</button>`).join('')}</div>
          <div class="items">
            <button class="item" id="itL" title="${esc(T('loupeTip'))}" ${S.items.loupe && opts.length > 2 ? '' : 'disabled'}>🔍 ${esc(T('loupe'))} <b>×${S.items.loupe}</b></button>
            <button class="item" id="itM" title="${esc(T('mapTip'))}" ${S.items.map ? '' : 'disabled'}>🗺 ${esc(T('mapItem'))} <b>×${S.items.map}</b></button>
            ${hear ? `<button class="item" id="itP" title="${esc(T('peekTip'))}" ${S.items.peek ? '' : 'disabled'}>👀 ${esc(T('peek'))} <b>×${S.items.peek}</b></button>` : ''}
          </div>
          <div id="hintBox"></div>`);
        const play = () => { const b = $('#sp'); if (b) b.classList.add('playing'); say(cell[1], t.code).then(ms => setTimeout(() => { const b2 = $('#sp'); if (b2) b2.classList.remove('playing'); }, ms)); };
        $('#sp').onclick = play;
        setTimeout(play, 350);
        scr.querySelectorAll('.choice').forEach(b => b.onclick = () => answer(+b.dataset.i));
        $('#itL').onclick = () => {
            if (!S.items.loupe || q.done) return;
            const wrong = [...scr.querySelectorAll('.choice')].filter(b => opts[+b.dataset.i] !== t && !b.classList.contains('gone'));
            if (wrong.length <= 1) return;
            S.items.loupe--; save(); SFX.item(); pick(wrong).classList.add('gone');
            $('#itL').innerHTML = `🔍 ${esc(T('loupe'))} <b>×${S.items.loupe}</b>`; $('#itL').disabled = !S.items.loupe || wrong.length <= 2;
        };
        $('#itM').onclick = () => {
            if (!S.items.map || q.done || $('#hintMap')) return;
            S.items.map--; save(); SFX.item();
            $('#hintBox').innerHTML = `<div class="px card"><canvas class="minimap" id="hintMap" width="120" height="44"></canvas><div class="small" style="color:var(--muted)">${esc(regName(t.region))}</div></div>`;
            drawMini($('#hintMap'), [t], t);
            $('#itM').innerHTML = `🗺 ${esc(T('mapItem'))} <b>×${S.items.map}</b>`; $('#itM').disabled = true;
        };
        if (hear) $('#itP').onclick = () => {
            if (!S.items.peek || q.done || q.peeked) return;
            S.items.peek--; q.peeked = true; save(); SFX.item();
            $('#hide').insertAdjacentHTML('afterbegin', `<div class="word ${long ? 'long' : ''}"><bdi>${esc(cell[0])}</bdi></div>`);
            $('#itP').innerHTML = `👀 ${esc(T('peek'))} <b>×${S.items.peek}</b>`; $('#itP').disabled = true;
        };
    }

    function giveItem() {
        const k = pick(S.mode === 'hear' ? ['loupe', 'loupe', 'map', 'peek'] : ['loupe', 'loupe', 'map']);
        S.items[k] = Math.min(9, (S.items[k] || 0) + 1);
        SFX.item(); setTimeout(() => banner(T('itemGet') + ' ' + ({ loupe: '🔍', map: '🗺', peek: '👀' })[k], 'good'), 700);
    }

    function answer(i) {
        const q = R.qs[R.qi];
        if (q.done) return;
        q.done = true;
        const t = BY[q.code], chosen = q.opts[i], ok = chosen === t;
        const btns = [...scr.querySelectorAll('.choice')];
        btns.forEach(b => { b.disabled = true; const l = q.opts[+b.dataset.i]; if (l === t) b.classList.add('right'); else if (+b.dataset.i === i) b.classList.add('wrong'); });
        const d = S.dex[t.code] || (S.dex[t.code] = { right: 0, wrong: 0, first: R.stage });
        const isNew = !d.seen; d.seen = 1;
        R.log.push(ok);
        if (ok) {
            d.right++; R.combo++;
            const pts = 100 + Math.min(200, (R.combo - 1) * 20);
            addScore(pts); R.stageScore += pts;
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
        reveal(q, t, ok, isNew);
    }

    function reveal(q, t, ok, isNew) {
        const cell = t.cells[q.wi], w = WORDS[q.wi];
        const others = q.opts.filter(l => l !== t && l.cells[q.wi]);
        const html = `
          <div class="px reveal">
            <h2>${ok ? '⭕' : '❌'} ${esc(langName(t))} ${isNew ? `<span class="new">${esc(T('newBadge'))}</span>` : ''}</h2>
            ${t.native && t.native !== langName(t) ? `<div class="native"><bdi>${esc(t.native)}</bdi></div>` : ''}
            <div class="bigword">${w.em} <bdi>${esc(cell[0])}</bdi> <button class="px speak" id="sp2">🔊</button></div>
            <div class="ipa" style="font:15px var(--ipafont);color:var(--muted)">/${esc(cell[1])}/</div>
            <dl class="facts">
              <dt>${esc(T('facts').region)}</dt><dd>${esc(regName(t.region))}</dd>
              <dt>${esc(T('facts').fam)}</dt><dd>${esc(famText(t))}</dd>
              <dt>${esc(T('facts').script)}</dt><dd>${esc(scriptName(t.script))}</dd>
              ${t.sp ? `<dt>${esc(T('facts').speakers)}</dt><dd>${esc(T('speakersN')(t.sp))}</dd>` : ''}
            </dl>
            <canvas class="minimap" id="mm" width="120" height="44"></canvas>
            ${others.length ? `<div class="others">${esc(T('others'))}: ${others.map(l => `<span>${esc(langName(l))} <bdi>${esc(l.cells[q.wi][0])}</bdi></span>`).join('')}</div>` : ''}
          </div>`;
        const box = document.createElement('div');
        box.innerHTML = html;
        // The card replaces the question (it shows the word again) and the
        // button sits right under the choices, so a phone needs no scrolling.
        const qc = $('.q'); if (qc) qc.remove();
        const items = $('.items'); if (items) items.remove();
        $('#hintBox').replaceWith(box);
        drawMini($('#mm'), q.opts, t);
        $('#sp2').onclick = () => say(cell[1], t.code);
        const nb = document.createElement('button');
        nb.className = 'px btn primary'; nb.textContent = T('next');
        nb.onclick = () => {
            SFX.tap();
            if (R.hearts <= 0) return gameOver();
            R.qi++; nextQuestion();
        };
        $('.choices').after(nb);
        nb.focus({ preventScroll: true });
        if (S.mode === 'hear' && !ok) setTimeout(() => say(cell[1], t.code), 900);
    }
    function famText(l) {
        if (UI !== 'ja') return l.br && l.br !== l.fam ? `${l.fam} (${l.br})` : l.fam;
        const f = FAM_JA[l.fam] || l.fam, b = BR_JA[l.br];
        return b ? `${f}（${b}）` : f;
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
        SC.mon.on = false;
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
        const hear = S.mode === 'hear';
        view(`
          <div class="pz-head">🧩 ${esc(T('pzTitle'))}<br><small>${shared ? esc(T('pzHelp', { w: shared.em + ' ' + wordLabel(shared) })) : esc(T('pzHelp2'))}</small></div>
          <div class="pz">
            <div class="col">${left.map((p, i) => `<button class="px tile w" data-w="${i}">${shared ? '' : WORDS[p.wi].em + ' '}${hear ? '🔊' : `<bdi>${esc(p.c[0])}</bdi>`}</button>`).join('')}</div>
            <div class="col">${right.map((p, i) => `<button class="px tile" data-l="${i}">${esc(langName(p.l))}</button>`).join('')}</div>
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
                if (hear) sel.innerHTML = `<bdi>${esc(p.c[0])}</bdi>`;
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
        heroAct('cheer'); SC.owl = true; SFX.fanfare(); confetti(); flash('flash');
        view(`
          <div class="px card">
            <div class="title" style="padding:0"><div class="logo" style="font-size:28px">${esc(wrong === 0 ? T('perfect') : T('clear'))}</div></div>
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
        SFX.over(); SC.mon.on = false; heroAct('hurt');
        S.score = R.score; S.hearts = 6; save();
        view(`
          <div class="px card" style="text-align:center">
            <div class="title" style="padding:0"><div class="logo" style="font-size:28px">${esc(T('over'))}</div></div>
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
        hideHud(); SC.owl = true; SC.mon.on = false;
        const pool = S.home ? poolUpTo(S.stage) : [];
        view(`
          <p class="subhead">🗺 ${esc(T('map'))} — ${esc(rankName(rankIdx()))}</p>
          <canvas class="worldmap" id="wm" width="240" height="88"></canvas>
          <div class="px card"><div class="bars">${REGIONS.map(r => {
              const tot = LANGS.filter(l => l.region === r.k).length, got = LANGS.filter(l => l.region === r.k && S.dex[l.code]).length;
              return `<span>${r.em} ${esc(r[UI])}</span><span class="bar"><i style="width:${(got / tot * 100).toFixed(1)}%"></i></span><span>${got}/${tot}</span>`;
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
        hideHud();
        const got = LANGS.filter(l => S.dex[l.code]);
        const ex = l => { const i = exampleCells(l, 1)[0]; return i != null ? l.cells[i][0] : ''; };
        view(`
          <p class="subhead">📖 ${esc(T('dex'))} — ${got.length}</p>
          <div class="dex">${got.map(l => `<button class="px" data-c="${l.code}"><span class="w"><bdi>${esc(ex(l))}</bdi></span>${esc(langName(l))}</button>`).join('')}</div>
          <p class="small">${esc(T('locked', { n: LANGS.length - got.length }))}</p>
          <button class="px btn primary" id="bk">${esc(T('back'))}</button>`);
        scr.querySelectorAll('[data-c]').forEach(b => b.onclick = () => dexCard(BY[b.dataset.c]));
        $('#bk').onclick = () => { SFX.tap(); titleScreen(); };
    }
    function dexCard(l) {
        const ids = l.cells.map((c, i) => c ? i : -1).filter(i => i >= 0).slice(0, 40);
        const m = document.createElement('div'); m.className = 'modal';
        m.innerHTML = `<div class="px card reveal">
            <h2>${esc(langName(l))}</h2>${l.native ? `<div class="native"><bdi>${esc(l.native)}</bdi></div>` : ''}
            <dl class="facts"><dt>${esc(T('facts').region)}</dt><dd>${esc(regName(l.region))}</dd><dt>${esc(T('facts').fam)}</dt><dd>${esc(famText(l))}</dd>
            <dt>${esc(T('facts').script)}</dt><dd>${esc(scriptName(l.script))}</dd>${l.sp ? `<dt>${esc(T('facts').speakers)}</dt><dd>${esc(T('speakersN')(l.sp))}</dd>` : ''}</dl>
            <canvas class="minimap" id="dm" width="120" height="44"></canvas>
            <p style="margin:8px 0 2px">${esc(T('words'))}</p>
            <div class="dex">${ids.map(i => `<button class="px" data-i="${i}"><span class="w"><bdi>${esc(l.cells[i][0])}</bdi></span>${WORDS[i].em} ${esc(wordLabel(WORDS[i]))}</button>`).join('')}</div>
            <button class="px btn primary" id="cl" style="margin-top:8px">${esc(T('close'))}</button></div>`;
        document.body.appendChild(m);
        drawMini(m.querySelector('#dm'), [l], l);
        m.querySelectorAll('[data-i]').forEach(b => b.onclick = () => say(l.cells[+b.dataset.i][1], l.code));
        m.querySelector('#cl').onclick = () => m.remove();
        m.onclick = e => { if (e.target === m) m.remove(); };
    }

    function settings() {
        const m = document.createElement('div'); m.className = 'modal';
        const draw = () => {
            m.innerHTML = `<div class="px card">
              <h2 style="margin:0 0 6px;font-weight:normal">⚙ ${esc(T('settings'))}</h2>
              <div class="toggle"><span>${esc(T('voice'))}</span><select id="vo">${['female', 'male', 'child'].map(v => `<option value="${v}" ${S.voice === v ? 'selected' : ''}>${esc(T(v))}</option>`).join('')}</select></div>
              <div class="toggle"><span>${esc(T('sfx'))}</span><button class="px" id="sf" style="padding:4px 12px">${esc(S.sfx ? T('on') : T('off'))}</button></div>
              <div class="toggle"><span>${esc(T('lang'))}</span><select id="ui"><option value="ja" ${UI === 'ja' ? 'selected' : ''}>日本語</option><option value="en" ${UI === 'en' ? 'selected' : ''}>English</option></select></div>
              <button class="px btn" id="rs" style="margin-top:10px">${esc(T('reset'))}</button>
              <button class="px btn primary" id="cl" style="margin-top:6px">${esc(T('close'))}</button></div>`;
            m.querySelector('#vo').onchange = e => { S.voice = e.target.value; save(); audio(); say('həˈloʊ', 'en'); };
            m.querySelector('#sf').onclick = () => { S.sfx = !S.sfx; save(); audio(); SFX.coin(); draw(); };
            m.querySelector('#ui').onchange = e => { S.ui = e.target.value; save(); const u = new URL(location.href); u.searchParams.set('ui', e.target.value); location.href = u.toString(); };
            m.querySelector('#rs').onclick = () => { if (confirm(T('resetQ'))) { const keep = { voice: S.voice, sfx: S.sfx, ui: S.ui }; S = Object.assign(fresh(), keep); save(); m.remove(); titleScreen(); } };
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

    // Test hook (node / console): the stage → languages plan for a home region.
    window.__pq = { queueFor, sim, band, nChoices, LANGS, BY };
    titleScreen();
})();
