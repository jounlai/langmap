/* map_export.js — whole-world map image export for Word Map, Kanji Map and
 * Time Map (simple display). Spec:
 * docs/superpowers/specs/2026-12-14-map-poster-export-design.md
 *
 * Part 1 (pure, unit-tested in tests/map_export.test.js): Web Mercator view,
 * tile grid, label layout. Nothing is ever dropped by the layout: a label
 * that collides is moved aside (with a leader line when far), and one that
 * finds no free spot stays at its point, flagged `overlap`.
 */
(function (root, factory) {
    const M = factory();
    if (typeof module === 'object' && module.exports) module.exports = M;
    else root.MapExport = M;
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    // The world is cut at the Bering Strait, so Samoa, Tonga and the
    // Aleutians sit at the right edge beside Fiji and Chukotka.
    const lng0 = -169;

    function mercY(lat, scale) {
        const r = lat * Math.PI / 180;
        return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * scale;
    }

    function view({ z, tileScale, latN = 75, latS = -56 }) {
        const scale = 256 * tileScale * Math.pow(2, z);
        const x0 = (lng0 + 180) / 360 * scale;
        const y0 = mercY(latN, scale);
        return { z, tileScale, scale, x0, y0, width: scale, height: Math.round(mercY(latS, scale) - y0) };
    }

    function project(lat, lng, v) {
        let l = lng;
        while (l < lng0) l += 360;
        while (l >= lng0 + 360) l -= 360;
        return { x: (l - lng0) / 360 * v.scale, y: mercY(lat, v.scale) - v.y0 };
    }

    function tiles(v) {
        const ts = 256 * v.tileScale, n = Math.pow(2, v.z), out = [];
        const txStart = Math.floor(v.x0 / ts);
        const tyStart = Math.floor(v.y0 / ts), tyEnd = Math.floor((v.y0 + v.height - 1) / ts);
        for (let i = 0; i <= n; i++) {
            const gx = txStart + i, dx = gx * ts - v.x0;
            if (dx >= v.width) break;
            for (let ty = tyStart; ty <= tyEnd; ty++) {
                out.push({ tx: ((gx % n) + n) % n, ty, z: v.z, dx, dy: ty * ts - v.y0 });
            }
        }
        // The first and last columns are the same tile when the cut at lng0
        // falls inside a tile: both are drawn, at their own positions.
        return out;
    }

    // iOS Safari caps a canvas at ~16.7 megapixels.
    function chooseView({ ios }) {
        return ios ? view({ z: 3, tileScale: 2 }) : view({ z: 4, tileScale: 2 });
    }

    function layout(items, { width, height, ringStep = 6, leaderAt = 1.5 }) {
        const CELL = 64, grid = new Map(), boxes = [];
        const key = (cx, cy) => cx + ',' + cy;
        function cells(x, y, hw, hh, fn) {
            for (let cx = Math.floor((x - hw) / CELL); cx <= Math.floor((x + hw) / CELL); cx++)
                for (let cy = Math.floor((y - hh) / CELL); cy <= Math.floor((y + hh) / CELL); cy++)
                    if (fn(key(cx, cy)) === false) return false;
            return true;
        }
        function free(x, y, hw, hh) {
            if (x - hw < 0 || y - hh < 0 || x + hw > width || y + hh > height) return false;
            return cells(x, y, hw, hh, k => {
                const list = grid.get(k);
                if (!list) return true;
                for (const b of list) if (Math.abs(b.x - x) < b.hw + hw && Math.abs(b.y - y) < b.hh + hh) return false;
                return true;
            });
        }
        function put(b) { boxes.push(b); cells(b.x, b.y, b.hw, b.hh, k => { (grid.get(k) || grid.set(k, []).get(k)).push(b); }); }

        const order = items.map((it, i) => i).sort((a, b) => (items[b].priority || 0) - (items[a].priority || 0));
        const out = new Array(items.length);
        const maxR = Math.min(width, height) / 4;
        for (const i of order) {
            const it = items[i], hw = it.w / 2, hh = it.h / 2;
            let spot = null;
            if (free(it.ax, it.ay, hw, hh)) spot = { x: it.ax, y: it.ay };
            if (!spot) {
                const dx = hw + 2, dy = hh + 2;
                for (const [ox, oy] of [[0, -dy], [0, dy], [dx, 0], [-dx, 0], [dx, -dy], [-dx, -dy], [dx, dy], [-dx, dy]]) {
                    if (free(it.ax + ox, it.ay + oy, hw, hh)) { spot = { x: it.ax + ox, y: it.ay + oy }; break; }
                }
            }
            if (!spot) {
                // Radial and angular steps scale with the label, so a dense
                // cluster of 1,000+ labels stays fast.
                const dr = Math.max(ringStep, hh), da = Math.max(ringStep, Math.min(hw, hh * 2));
                ring:
                for (let r = Math.max(hh, ringStep) * 2; r <= maxR; r += dr) {
                    const n = Math.max(8, Math.round(2 * Math.PI * r / da));
                    for (let k = 0; k < n; k++) {
                        const a = 2 * Math.PI * k / n, x = it.ax + Math.cos(a) * r, y = it.ay + Math.sin(a) * r;
                        if (free(x, y, hw, hh)) { spot = { x, y }; break ring; }
                    }
                }
            }
            const overlap = !spot;
            if (!spot) spot = { x: Math.min(Math.max(it.ax, hw), width - hw), y: Math.min(Math.max(it.ay, hh), height - hh) };
            put({ x: spot.x, y: spot.y, hw, hh });
            const dist = Math.hypot(spot.x - it.ax, spot.y - it.ay);
            out[i] = { id: it.id, x: spot.x, y: spot.y, w: it.w, h: it.h, ax: it.ax, ay: it.ay,
                       leader: dist > leaderAt * it.h, overlap };
        }
        return out;
    }

    // ── Part 2 (browser): tiles, labels, frame, save ──────────────────────
    const MAX_BYTES = 20 * 1024 * 1024;          // Reddit's image limit

    function abortError() {
        try { return new DOMException('Export cancelled', 'AbortError'); }
        catch (_) { const e = new Error('Export cancelled'); e.name = 'AbortError'; return e; }
    }
    function isIOS() {
        if (typeof navigator === 'undefined') return false;
        return /iP(hone|ad|od)/.test(navigator.userAgent || '')
            || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    }
    function tileUrl(style, t, i) {
        const layer = style === 'labels' ? 'light_all' : 'light_nolabels';   // terrain → flat
        const key = (typeof window !== 'undefined' && typeof window.CARTO_BASEMAP_KEY === 'string' && window.CARTO_BASEMAP_KEY)
            ? '?key=' + encodeURIComponent(window.CARTO_BASEMAP_KEY) : '';
        return 'https://' + 'abcd'[i % 4] + '.basemaps.cartocdn.com/' + layer + '/' + t.z + '/' + t.tx + '/' + t.ty + '@2x.png' + key;
    }
    function loadImage(url, signal) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const onAbort = () => { img.onload = img.onerror = null; reject(abortError()); };
            if (signal) {
                if (signal.aborted) return onAbort();
                signal.addEventListener('abort', onAbort, { once: true });
            }
            img.crossOrigin = 'anonymous';
            img.onload = () => { if (signal) signal.removeEventListener('abort', onAbort); resolve(img); };
            img.onerror = () => { if (signal) signal.removeEventListener('abort', onAbort); reject(new Error('tile failed: ' + url)); };
            img.src = url;
        });
    }
    function fontPx(font) { const m = /(\d+(?:\.\d+)?)px/.exec(font || ''); return m ? parseFloat(m[1]) : 16; }
    function toBlob(canvas, type, q) { return new Promise(res => canvas.toBlob(res, type, q)); }
    function stamp() {
        const d = new Date();
        return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    }

    function lineText(line) { return line.segments ? line.segments.map(g => g.text).join('') : line.text; }

    // A line is either { text, color } or { segments: [{ text, color }] }:
    // two-route words draw "form1 / form2" in two colours with a grey slash,
    // as the page's twoRouteHtml does.
    function drawLine(ctx, line, x, y) {
        ctx.font = line.font;
        ctx.direction = line.dir === 'rtl' ? 'rtl' : 'ltr';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        ctx.lineWidth = Math.max(3, fontPx(line.font) / 4);
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        if (!line.segments) {
            ctx.textAlign = 'center';
            ctx.strokeText(line.text, x, y);
            ctx.fillStyle = line.color || '#222';
            ctx.fillText(line.text, x, y);
            return;
        }
        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        const widths = line.segments.map(g => ctx.measureText(g.text).width);
        let cx = x - widths.reduce((a, b) => a + b, 0) / 2;
        line.segments.forEach((g, i) => { ctx.strokeText(g.text, cx, y); cx += widths[i]; });
        cx = x - widths.reduce((a, b) => a + b, 0) / 2;
        line.segments.forEach((g, i) => { ctx.fillStyle = g.color || '#222'; ctx.fillText(g.text, cx, y); cx += widths[i]; });
    }

    function measureItem(ctx, it) {
        let w = 0, h = 0;
        for (const l of it.lines) {
            ctx.font = l.font;
            w = Math.max(w, ctx.measureText(lineText(l)).width);
            h += fontPx(l.font) * 1.2;
        }
        w += 8; h += 4;
        return it.vertical ? { w: h, h: w } : { w, h };
    }

    function drawItem(ctx, it, p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        if (it.vertical) ctx.rotate(Math.PI / 2);
        const bh = it.vertical ? p.w : p.h;
        let y = -bh / 2 + 2;
        for (const l of it.lines) {
            const lh = fontPx(l.font) * 1.2;
            drawLine(ctx, l, 0, y + lh / 2);
            y += lh;
        }
        ctx.restore();
    }

    function drawFrame(ctx, v, data, count) {
        const u = v.height / 100;                // 1% of the image height
        const pad = u * 1.2;
        // Title, top-left.
        ctx.font = 'bold ' + (u * 3).toFixed(1) + 'px system-ui, sans-serif';
        ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.direction = 'ltr';
        const tw = ctx.measureText(data.title).width;
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fillRect(pad, pad, tw + pad * 2, u * 3 + pad * 2);
        ctx.fillStyle = '#111';
        ctx.fillText(data.title, pad * 2, pad * 2);
        // Legend, count and credit, bottom-right.
        const rows = (data.legend || []).map(r => ({ text: r.label, color: r.color }));
        rows.push({ text: (data.strings && data.strings.languages || '{n} languages').replace('{n}', count.toLocaleString()) });
        rows.push({ text: '© CARTO © OpenStreetMap contributors · langmaps.com', small: true });
        const fs = u * 1.4, lh = fs * 1.5;
        ctx.font = fs.toFixed(1) + 'px system-ui, sans-serif';
        const bw = Math.max(...rows.map(r => ctx.measureText(r.text).width)) + fs * 2 + pad * 2;
        const bh = rows.length * lh + pad * 2;
        const bx = v.width - bw - pad, by = v.height - bh - pad;
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fillRect(bx, by, bw, bh);
        rows.forEach((r, i) => {
            const y = by + pad + i * lh + (lh - fs) / 2;
            if (r.color) { ctx.fillStyle = r.color; ctx.fillRect(bx + pad, y, fs, fs); }
            ctx.fillStyle = r.small ? '#555' : '#111';
            ctx.font = (r.small ? fs * 0.85 : fs).toFixed(1) + 'px system-ui, sans-serif';
            ctx.fillText(r.text, bx + pad + fs * 1.5, y);
        });
    }

    // ── UI strings (one table for all three maps) ─────────────────────────
    const STRINGS = {
        en:  { download: 'Download map image', rendering: 'Drawing the map… {p}%', cancel: 'Cancel', failed: 'Could not draw the map. Try again.', languages: '{n} languages', calendars: '{n} calendars' },
        ja:  { download: '地図を画像で保存', rendering: '地図を描いています… {p}%', cancel: 'キャンセル', failed: '地図を描けませんでした。もう一度お試しください。', languages: '{n}言語', calendars: '{n}種類の暦' },
        ko:  { download: '지도 이미지 저장', rendering: '지도를 그리는 중… {p}%', cancel: '취소', failed: '지도를 그리지 못했습니다. 다시 시도해 주세요.', languages: '{n}개 언어', calendars: '달력 {n}종' },
        zh:  { download: '下载地图图片', rendering: '正在绘制地图… {p}%', cancel: '取消', failed: '无法绘制地图，请重试。', languages: '{n}种语言', calendars: '{n}种历法' },
        yue: { download: '下載地圖圖片', rendering: '繪緊地圖… {p}%', cancel: '取消', failed: '畫唔到地圖，請再試一次。', languages: '{n}種語言', calendars: '{n}種曆法' },
        vi:  { download: 'Tải ảnh bản đồ', rendering: 'Đang vẽ bản đồ… {p}%', cancel: 'Hủy', failed: 'Không vẽ được bản đồ. Hãy thử lại.', languages: '{n} ngôn ngữ', calendars: '{n} lịch' },
        th:  { download: 'ดาวน์โหลดภาพแผนที่', rendering: 'กำลังวาดแผนที่… {p}%', cancel: 'ยกเลิก', failed: 'วาดแผนที่ไม่สำเร็จ โปรดลองอีกครั้ง', languages: '{n} ภาษา', calendars: 'ปฏิทิน {n} แบบ' },
        id:  { download: 'Unduh gambar peta', rendering: 'Menggambar peta… {p}%', cancel: 'Batal', failed: 'Peta gagal digambar. Coba lagi.', languages: '{n} bahasa', calendars: '{n} kalender' },
        hi:  { download: 'मानचित्र की छवि डाउनलोड करें', rendering: 'मानचित्र बन रहा है… {p}%', cancel: 'रद्द करें', failed: 'मानचित्र नहीं बन सका। फिर से कोशिश करें।', languages: '{n} भाषाएँ', calendars: '{n} कैलेंडर' },
        de:  { download: 'Kartenbild herunterladen', rendering: 'Karte wird gezeichnet … {p} %', cancel: 'Abbrechen', failed: 'Die Karte konnte nicht gezeichnet werden. Bitte erneut versuchen.', languages: '{n} Sprachen', calendars: '{n} Kalender' },
        fr:  { download: 'Télécharger l’image de la carte', rendering: 'Dessin de la carte… {p} %', cancel: 'Annuler', failed: 'Impossible de dessiner la carte. Réessayez.', languages: '{n} langues', calendars: '{n} calendriers' },
        it:  { download: 'Scarica l’immagine della mappa', rendering: 'Disegno della mappa… {p}%', cancel: 'Annulla', failed: 'Impossibile disegnare la mappa. Riprova.', languages: '{n} lingue', calendars: '{n} calendari' },
        es:  { download: 'Descargar imagen del mapa', rendering: 'Dibujando el mapa… {p} %', cancel: 'Cancelar', failed: 'No se pudo dibujar el mapa. Inténtalo de nuevo.', languages: '{n} lenguas', calendars: '{n} calendarios' },
        pt:  { download: 'Baixar imagem do mapa', rendering: 'Desenhando o mapa… {p}%', cancel: 'Cancelar', failed: 'Não foi possível desenhar o mapa. Tente novamente.', languages: '{n} línguas', calendars: '{n} calendários' },
        ru:  { download: 'Скачать изображение карты', rendering: 'Рисуем карту… {p}%', cancel: 'Отмена', failed: 'Не удалось нарисовать карту. Попробуйте ещё раз.', languages: 'Языков: {n}', calendars: 'Календарей: {n}' },
        uk:  { download: 'Завантажити зображення мапи', rendering: 'Малюємо мапу… {p}%', cancel: 'Скасувати', failed: 'Не вдалося намалювати мапу. Спробуйте ще раз.', languages: 'Мов: {n}', calendars: 'Календарів: {n}' },
        ar:  { download: 'تنزيل صورة الخريطة', rendering: 'جارٍ رسم الخريطة… {p}%', cancel: 'إلغاء', failed: 'تعذّر رسم الخريطة. حاول مرة أخرى.', languages: 'عدد اللغات: {n}', calendars: 'عدد التقاويم: {n}' },
        he:  { download: 'הורדת תמונת המפה', rendering: 'משרטטים את המפה… {p}%', cancel: 'ביטול', failed: 'לא ניתן לשרטט את המפה. נסו שוב.', languages: '{n} שפות', calendars: '{n} לוחות שנה' },
        sw:  { download: 'Pakua picha ya ramani', rendering: 'Inachora ramani… {p}%', cancel: 'Ghairi', failed: 'Imeshindwa kuchora ramani. Jaribu tena.', languages: 'lugha {n}', calendars: 'kalenda {n}' },
    };
    function strings(lang) { return Object.assign({}, STRINGS.en, STRINGS[lang] || {}); }

    // The font a page's CSS gives a label line, read from a hidden probe so
    // the canvas uses the same faces (:lang rules, historic-script subsets).
    const _fontCache = new Map();
    function cssFont(host, classes, lang) {
        const k = classes + '|' + (lang || '');
        if (_fontCache.has(k)) return _fontCache.get(k);
        const outer = document.createElement('div');
        outer.style.cssText = 'position:absolute;visibility:hidden;left:-9999px;top:0';
        const parts = classes.split(' ');
        let el = outer;
        for (const c of parts) { const d = document.createElement('div'); d.className = c; el.appendChild(d); el = d; }
        if (lang) el.setAttribute('lang', lang);
        el.textContent = 'x';
        (host || document.body).appendChild(outer);
        const cs = getComputedStyle(el);
        const f = { family: cs.fontFamily, weight: cs.fontWeight, size: parseFloat(cs.fontSize) || 12, color: cs.color };
        outer.remove();
        _fontCache.set(k, f);
        return f;
    }

    // Turn a page's own label HTML into canvas lines, reading font and colour
    // from the page CSS, so the image says exactly what the screen says. The
    // map's zoom-* classes are lifted for the read, so sizes are the base
    // (close-zoom) sizes rather than the shrunken world-view ones.
    const BLOCK = /^(block|flex|grid|list-item|table)$/;
    function labelLines(html, host) {
        host = host || document.body;
        const zoomCls = Array.from(host.classList).filter(c => /^zoom-/.test(c));
        zoomCls.forEach(c => host.classList.remove(c));
        const wrap = document.createElement('div');
        wrap.style.cssText = 'position:absolute;left:-99999px;top:0;visibility:hidden';
        wrap.innerHTML = html;
        host.appendChild(wrap);
        const label = wrap.querySelector('.lang-label') || wrap.firstElementChild;
        const lines = [];
        const visit = (el) => {
            const kids = Array.from(el.children).filter(k => getComputedStyle(k).display !== 'none');
            const cs = getComputedStyle(el);
            const rowFlex = cs.display === 'flex' && !/column/.test(cs.flexDirection);
            if (el !== label && (!kids.some(k => BLOCK.test(getComputedStyle(k).display)) || rowFlex)) {
                if (cs.display === 'none' || cs.visibility === 'hidden') return;
                const segs = [];
                const walk = (n) => {
                    if (n.nodeType === 3) { if (n.textContent) segs.push({ text: n.textContent, color: getComputedStyle(n.parentElement).color }); return; }
                    if (n.nodeType !== 1 || getComputedStyle(n).display === 'none') return;
                    if (n.classList.contains('lm-map-medal')) return;
                    n.childNodes.forEach(walk);
                };
                el.childNodes.forEach(walk);
                const text = segs.map(g => g.text).join('').replace(/\s+/g, ' ').trim();
                if (!text) return;
                const font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
                const langEl = el.closest('[lang]');
                const lang = langEl ? langEl.getAttribute('lang') : undefined;
                const mixed = segs.some(g => g.color !== segs[0].color);
                lines.push(mixed ? { font, lang, segments: segs.map(g => ({ text: g.text.replace(/\s+/g, ' '), color: g.color })) }
                                 : { text, font, lang, color: segs[0].color, dir: cs.direction });
                return;
            }
            kids.forEach(visit);
        };
        if (label) visit(label);
        const vertical = !!(label && label.classList.contains('vertical'));
        wrap.remove();
        zoomCls.forEach(c => host.classList.add(c));
        return { lines, vertical };
    }

    async function run(adapter, opts) {
        opts = opts || {};
        const signal = opts.signal, progress = opts.onProgress || function () {};
        const check = () => { if (signal && signal.aborted) throw abortError(); };
        const data = adapter();
        const v = chooseView({ ios: opts.ios != null ? opts.ios : isIOS() });
        const canvas = document.createElement('canvas');
        canvas.width = v.width; canvas.height = v.height;
        try {
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#fafaf8'; ctx.fillRect(0, 0, v.width, v.height);
            // Fonts first, so historic scripts do not fall back to tofu.
            const fonts = new Map();
            for (const it of data.items) for (const l of it.lines) if (!fonts.has(l.font)) fonts.set(l.font, lineText(l));
            if (document.fonts && document.fonts.load) {
                await Promise.all([...fonts].map(([f, t]) => document.fonts.load(f, t).catch(() => null)));
            }
            check();
            // Tiles, six at a time.
            const list = tiles(v), ts = 256 * v.tileScale;
            let done = 0, next = 0;
            progress({ phase: 'tiles', done, total: list.length });
            const worker = async () => {
                while (next < list.length) {
                    const i = next++, t = list[i];
                    const img = await loadImage(tileUrl(opts.tileStyle, t, i), signal);
                    ctx.drawImage(img, t.dx, t.dy, ts, ts);
                    progress({ phase: 'tiles', done: ++done, total: list.length });
                }
            };
            await Promise.all(Array.from({ length: 6 }, worker));
            check();
            // Labels.
            progress({ phase: 'labels', done: 0, total: data.items.length });
            const boxes = data.items.map((it, i) => {
                const p = project(it.lat, it.lng, v), m = measureItem(ctx, it);
                return { id: i, ax: p.x, ay: p.y, w: m.w, h: m.h, priority: it.priority || 0 };
            });
            const placed = layout(boxes, { width: v.width, height: v.height });
            ctx.strokeStyle = '#888'; ctx.lineWidth = 1;
            for (const p of placed) if (p.leader) { ctx.beginPath(); ctx.moveTo(p.ax, p.ay); ctx.lineTo(p.x, p.y); ctx.stroke(); }
            ctx.fillStyle = '#c0392b';
            for (const p of placed) { ctx.beginPath(); ctx.arc(p.ax, p.ay, 3, 0, 2 * Math.PI); ctx.fill(); }
            placed.forEach(p => drawItem(ctx, data.items[p.id], p));
            const overlaps = placed.filter(p => p.overlap).map(p => data.items[p.id].id);
            if (overlaps.length && typeof console !== 'undefined') console.info('[map_export] overlaps', overlaps.length, overlaps);
            drawFrame(ctx, v, data, data.items.length);
            check();
            // Encode.
            progress({ phase: 'encode', done: 0, total: 1 });
            let blob = await toBlob(canvas, 'image/png'), ext = 'png';
            if (blob && blob.size > MAX_BYTES) { blob = await toBlob(canvas, 'image/jpeg', 0.92); ext = 'jpg'; }
            check();
            if (!blob) throw new Error('encode failed');
            const id = String(data.id || 'map').replace(/[\\/:*?"<>|\s]+/g, '_');
            return { blob, filename: 'langmap-' + (opts.page || 'map') + '-' + id + '-' + stamp() + '.' + ext,
                     count: data.items.length, overlaps: overlaps.length };
        } finally {
            canvas.width = 0; canvas.height = 0;     // free the memory (iOS above all)
        }
    }

    function save(res) {
        const url = URL.createObjectURL(res.blob);
        const a = document.createElement('a');
        a.href = url; a.download = res.filename;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
    }

    // Button handler with a progress overlay and Cancel. A second press while
    // a run is active is ignored.
    let active = null;
    function ui(adapterFn, opts) {
        if (active) return active;
        opts = opts || {};
        const S = Object.assign({ rendering: 'Drawing the map… {p}%', cancel: 'Cancel', failed: 'Could not draw the map. Try again.' }, opts.strings || {});
        const ctl = new AbortController();
        const box = document.createElement('div');
        box.className = 'map-export-overlay';
        box.setAttribute('role', 'status');
        box.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:100000;background:#fff;color:#111;padding:16px 20px;border-radius:10px;box-shadow:0 4px 24px rgba(0,0,0,.25);font:15px system-ui,sans-serif;display:flex;gap:14px;align-items:center';
        const msg = document.createElement('span');
        const btn = document.createElement('button');
        btn.type = 'button'; btn.textContent = S.cancel;
        btn.onclick = () => ctl.abort();
        box.append(msg, btn);
        document.body.appendChild(box);
        const W = { tiles: [0, 70], labels: [70, 25], encode: [95, 5] };
        const show = (pct) => { msg.textContent = S.rendering.replace('{p}', String(Math.round(pct))); };
        show(0);
        active = run(adapterFn, Object.assign({}, opts, { signal: ctl.signal, onProgress: (e) => {
            const [b, span] = W[e.phase] || [0, 0];
            show(b + (e.total ? span * e.done / e.total : 0));
        } })).then(res => { save(res); box.remove(); return res; }, err => {
            if (err && err.name === 'AbortError') { box.remove(); return null; }
            if (typeof console !== 'undefined') console.error('[map_export]', err);
            msg.textContent = S.failed; btn.textContent = '×'; btn.onclick = () => box.remove();
            setTimeout(() => box.remove(), 6000);
            return null;
        }).finally(() => { active = null; });
        return active;
    }

    // The download button sits right after the page's simple-display toggle
    // (#chrome-toggle) wherever that moves, and shows only in simple display
    // (styles.css: .map-export-btn). opts: { start(), lang() }.
    function mountButton(opts) {
        const btn = document.createElement('button');
        btn.type = 'button'; btn.id = 'map-export-btn'; btn.className = 'chrome-toggle-btn map-export-btn';
        btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>';
        const label = () => { const t = strings(String(opts.lang() || 'en').split('_')[0]).download; btn.setAttribute('aria-label', t); btn.title = t; };
        const place = () => { const t = document.getElementById('chrome-toggle'); if (t && t.nextElementSibling !== btn) t.after(btn); label(); };
        btn.addEventListener('click', () => { label(); opts.start(); });
        btn.addEventListener('pointerenter', label);
        btn.addEventListener('focus', label);
        place();
        // The page moves #chrome-toggle on resize; follow it afterwards.
        window.addEventListener('resize', () => setTimeout(place, 0));
        new MutationObserver(place).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        return btn;
    }

    return { lng0, view, project, tiles, chooseView, layout, run, save, ui, STRINGS, strings, cssFont, labelLines, mountButton };
});
