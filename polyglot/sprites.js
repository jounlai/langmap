/**
 * polyglot/sprites.js — placeholder pixel art for ことばハンター.
 *
 * Every sprite here is a stand-in. When a PNG sheet with the same name exists in
 * polyglot/sprites/ (see docs/polyglot_codex_art_brief.md), the game draws that
 * instead; frames are square and laid out left to right, so a 4-frame 32×32
 * sheet is 128×32.
 *
 * Maps are rows of palette characters; '.' is transparent.
 */
(function () {
    'use strict';
    // The finished PNG sheets in polyglot/sprites/ (file names without .png).
    // Add a name here when its sheet lands; anything not listed keeps the placeholder.
    const PNG = [
        'hero', 'owl', 'monster0', 'monster1', 'monster2', 'monster3', 'monster4', 'monster5',
        'heart', 'heartEmpty', 'coin', 'star',
        'bg_title', 'bg_east', 'bg_se', 'bg_south', 'bg_mideast', 'bg_europe', 'bg_africa', 'bg_americas',
    ];
    const PAL = {
        k: '#1a1423', w: '#fffaf0', s: '#f3c39b', S: '#d0906a', h: '#7a4a2a', H: '#c08040',
        r: '#e8494f', R: '#a82838', b: '#3f7fe8', B: '#2a4fa8', g: '#3fbf5f', G: '#24803a',
        y: '#ffcf3f', Y: '#d89a1f', o: '#b8834a', O: '#7a5230', e: '#ffe9a0', p: '#ff7eb6',
        n: '#4a3050', d: '#5a5470', c: '#8fd3ff',
        m: '#8a6cf0', M: '#5a3cb8', l: '#c4b4ff',   // monster: swapped per variant
    };
    const MAPS = {
        hero: [[
            '................',
            '.....kkkkkk.....',
            '....kHHHHHHk....',
            '...kHHhhhhHHk...',
            '..kkkkkkkkkkkk..',
            '....knsssssk....',
            '....ksskssks....',
            '....kssssssk....',
            '.....kSrrSk.....',
            '....kkkkkkkk....',
            '...kgggggggghk..',
            '..ksgGggggGghhk.',
            '..kskGGGGGGkhk..',
            '....kBBkkBBk....',
            '....khhk.khhk...',
            '....kkkk.kkkk...',
        ], [
            '................',
            '................',
            '.....kkkkkk.....',
            '....kHHHHHHk....',
            '...kHHhhhhHHk...',
            '..kkkkkkkkkkkk..',
            '....knsssssk....',
            '....ksskssks....',
            '....kssssssk....',
            '.....kSrrSk.....',
            '...kkkkkkkkkhk..',
            '..ksgGggggGghhk.',
            '..kskGGGGGGkhk..',
            '....kBBkkBBk....',
            '....khhk.khhk...',
            '....kkkk.kkkk...',
        ], [   // jump / cheer
            '..k..........k..',
            '.ksk.kkkkkk.ksk.',
            '.ksskHHHHHHkssk.',
            '..kkHHhhhhHHkk..',
            '..kkkkkkkkkkkk..',
            '....knsssssk....',
            '....kwskswsk....',
            '....kssssssk....',
            '.....kSrrSk.....',
            '....kkkkkkkk....',
            '....kggggggk....',
            '....kGggggGk....',
            '....kGGGGGGk....',
            '...kBBk..kBBk...',
            '..khhk....khhk..',
            '..kkk......kkk..',
        ], [   // hurt
            '................',
            '................',
            '......kkkkkk....',
            '.....kHHHHHHk...',
            '....kHHhhhhHHk..',
            '...kkkkkkkkkkkk.',
            '.....knsssssk...',
            '.....kskkskk....',
            '.....kssssssk...',
            '......kSkkSk....',
            '....kkkkkkkkkk..',
            '...ksgGggggGgsk.',
            '....kkGGGGGGkk..',
            '.....kBBkkBBk...',
            '.....khhk.khhk..',
            '.....kkkk.kkkk..',
        ]],
        owl: [[
            '...k........k...',
            '...kk......kk...',
            '...kokkkkkkok...',
            '..kooooooooook..',
            '.kooeeeooeeeook.',
            '.koewwkeewkweok.',
            '.koewkkeekkweok.',
            '.kooeeeyyeeeook.',
            '.kOooooyyooooOk.',
            '.kOoeoeooeoeoOk.',
            '.kOooeoooeoooOk.',
            '.kOoeoeooeoeoOk.',
            '..kOooooooooOk..',
            '...kkOOOOOOkk...',
            '....ykk..kky....',
            '...yy......yy...',
        ], [
            '...k........k...',
            '...kk......kk...',
            '...kokkkkkkok...',
            '..kooooooooook..',
            '.kooeeeooeeeook.',
            '.koekkkeekkkeok.',
            '.koeeeeeeeeeeok.',
            '.kooeeeyyeeeook.',
            '.kOooooyyooooOk.',
            '.kOoeoeooeoeoOk.',
            '.kOooeoooeoooOk.',
            '.kOoeoeooeoeoOk.',
            '..kOooooooooOk..',
            '...kkOOOOOOkk...',
            '....ykk..kky....',
            '...yy......yy...',
        ]],
        monster: [[
            '................',
            '................',
            '......kkkk......',
            '....kkllmmkk....',
            '...klllmmmmMk...',
            '..klwwkmmwwkMk..',
            '..klwkkmmwkkMk..',
            '..kmmmmmmmmmMk..',
            '.kmmmmkkkkmmmMk.',
            '.kmmmkrrrrkmmMk.',
            '.kmmmmkkkkmmmMk.',
            '.kmmmmmmmmmmmMk.',
            '.kMmmmmmmmmmMMk.',
            '..kMMmmmmmmMMk..',
            '..kkMMMMMMMMkk..',
            '.kMk.kkkkkk.kMk.',
        ], [
            '................',
            '................',
            '................',
            '......kkkk......',
            '....kkllmmkk....',
            '...klllmmmmMk...',
            '..klwwkmmwwkMk..',
            '..klkwkmmkwkMk..',
            '.kmmmmmmmmmmmMk.',
            '.kmmmmkkkkmmmMk.',
            '.kmmmkrrrrkmmMk.',
            '.kmmmmkkkkmmmMk.',
            'kMmmmmmmmmmmmMMk',
            '.kMMmmmmmmmmMMk.',
            '..kkMMMMMMMMkk..',
            '.kMk.kkkkkk.kMk.',
        ]],
        heart: [[
            '.kk..kk.',
            'kwrkkrrk',
            'krrrrrrk',
            'krrrrrRk',
            '.krrrRk.',
            '..krRk..',
            '...kk...',
            '........',
        ]],
        heartEmpty: [[
            '.kk..kk.',
            'kddkkddk',
            'kddddddk',
            'kddddddk',
            '.kddddk.',
            '..kddk..',
            '...kk...',
            '........',
        ]],
        coin: [[
            '..kkkk..',
            '.kyyyyk.',
            'kyywyyYk',
            'kywyyyYk',
            'kyyyyyYk',
            'kyyyyYYk',
            '.kYYYYk.',
            '..kkkk..',
        ], [
            '...kk...',
            '..kyyk..',
            '..kwyk..',
            '..kyyk..',
            '..kyyk..',
            '..kyYk..',
            '..kYYk..',
            '...kk...',
        ]],
        star: [[
            '...kk...',
            '...ky...',
            'kkkyykkk',
            'kyywyyyk',
            '.kyyyyk.',
            '.kyykyk.',
            'kyk..kyk',
            'kk....kk',
        ]],
    };
    // monster colour variants (m, M, l)
    const VARIANTS = [
        ['#8a6cf0', '#5a3cb8', '#c4b4ff'], ['#3fbf5f', '#24803a', '#a8f0b8'], ['#ff7eb6', '#c0407a', '#ffc4de'],
        ['#ff9a3f', '#c0601f', '#ffd2a0'], ['#3fb8e8', '#2070a8', '#b0e8ff'], ['#e8d23f', '#a8901f', '#fff4a0'],
    ];

    function paint(map, pal) {
        const h = map.length, w = map[0].length;
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d');
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            const c = map[y][x];
            if (c === '.' || !pal[c]) continue;
            ctx.fillStyle = pal[c];
            ctx.fillRect(x, y, 1, 1);
        }
        return cv;
    }
    const cache = {};
    // frames(name, variant?) → [canvas, …]
    function frames(name, variant) {
        const key = name + ':' + (variant || 0);
        if (cache[key]) return cache[key];
        const v = VARIANTS[(variant || 0) % VARIANTS.length];
        const pal = Object.assign({}, PAL, name === 'monster' ? { m: v[0], M: v[1], l: v[2] } : {});
        return (cache[key] = (MAPS[name] || []).map(m => paint(m, pal)));
    }
    window.PQ_SPRITES = { frames, VARIANTS: VARIANTS.length, PAL, PNG };
})();
