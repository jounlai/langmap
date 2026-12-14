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

    // A view is a crop of the Web Mercator world at zoom z: by default the
    // whole world cut at lng0, or [lngW, lngE] × [latS, latN] for a regional map.
    function view({ z, tileScale, latN = 75, latS = -56, lngW = lng0, lngE = lngW + 360 }) {
        const scale = 256 * tileScale * Math.pow(2, z);
        const x0 = (lngW + 180) / 360 * scale;
        const y0 = mercY(latN, scale);
        return { z, tileScale, scale, x0, y0, lng0: lngW, width: Math.round((lngE - lngW) / 360 * scale),
                 height: Math.round(mercY(latS, scale) - y0) };
    }

    function project(lat, lng, v) {
        const a = v.lng0 != null ? v.lng0 : lng0;
        let l = lng;
        while (l < a) l += 360;
        while (l >= a + 360) l -= 360;
        return { x: (l - a) / 360 * v.scale, y: mercY(lat, v.scale) - v.y0 };
    }

    // The deepest view of a fixed box (a page's home region) within the size
    // budget: 8192 px a side on desktop, 16.7 MP on iOS.
    function fitBounds(b, { ios } = {}) {
        const maxW = ios ? 4096 : 8192, maxArea = ios ? 16.7e6 : 8192 * 8192;
        for (let z = 10; z >= 0; z--) {
            const v = view(Object.assign({ z, tileScale: 2 }, b));
            if (v.width <= maxW && v.width * v.height <= maxArea) return v;
        }
        return view(Object.assign({ z: 0, tileScale: 2 }, b));
    }

    // The deepest view that holds every point (plus padDeg for the labels)
    // within the size budget: 8192 px a side on desktop, 16.7 MP on iOS.
    function fitView(points, { ios, padDeg = 4 } = {}) {
        let n = -90, sth = 90, w = Infinity, e = -Infinity;
        for (const p of points) {
            let l = p.lng; while (l < lng0) l += 360; while (l >= lng0 + 360) l -= 360;
            n = Math.max(n, p.lat); sth = Math.min(sth, p.lat); w = Math.min(w, l); e = Math.max(e, l);
        }
        if (!points.length) return chooseView({ ios });
        const b = { latN: Math.min(80, n + padDeg), latS: Math.max(-80, sth - padDeg), lngW: w - padDeg * 1.5, lngE: e + padDeg * 1.5 };
        const maxW = ios ? 4096 : 8192, maxArea = ios ? 16.7e6 : 8192 * 8192;
        for (let z = 10; z >= 0; z--) {
            const v = view(Object.assign({ z, tileScale: 2 }, b));
            if (v.width <= maxW && v.width * v.height <= maxArea) return v;
        }
        return view(Object.assign({ z: 0, tileScale: 2 }, b));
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

    // Image px per CSS px at the page's opening zoom: drawing text at its CSS
    // size times this keeps the opening view's map-to-text proportion.
    function textScale(v, pageZoom) { return v.scale / (256 * Math.pow(2, pageZoom)); }
    function scaleFont(font, k) {
        return String(font).replace(/(\d+(?:\.\d+)?)px/, (_, n) => (Math.round(parseFloat(n) * k * 100) / 100) + 'px');
    }

    // iOS Safari caps a canvas at ~16.7 megapixels.
    function chooseView({ ios }) {
        return ios ? view({ z: 3, tileScale: 2 }) : view({ z: 4, tileScale: 2 });
    }

    // drop: the live map's rule (wordmap _maxR, owner r27/2026-10-25: "hidden
    // is better than misplaced") — search outward in fine steps (0.13 label
    // heights) up to maxR (default 1.3 label heights); a label that finds no
    // spot is left out (dropped) instead of being moved far or overlapped.
    function layout(items, { width, height, ringStep = 6, leaderAt = 1.5, drop = false, maxR: dropR }) {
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
        const farR = Math.min(width, height) / 4;
        for (const i of order) {
            const it = items[i], hw = it.w / 2, hh = it.h / 2;
            const maxR = drop ? (dropR != null ? dropR : it.h * 1.3) : farR;
            let spot = null;
            if (free(it.ax, it.ay, hw, hh)) spot = { x: it.ax, y: it.ay };
            if (!spot && !drop) {
                const dx = hw + 2, dy = hh + 2;
                for (const [ox, oy] of [[0, -dy], [0, dy], [dx, 0], [-dx, 0], [dx, -dy], [-dx, -dy], [dx, dy], [-dx, dy]]) {
                    if (free(it.ax + ox, it.ay + oy, hw, hh)) { spot = { x: it.ax + ox, y: it.ay + oy }; break; }
                }
            }
            if (!spot) {
                // Radial and angular steps scale with the label, so a dense
                // cluster of 1,000+ labels stays fast.
                const dr = drop ? Math.max(4, it.h * 0.13) : Math.max(ringStep, hh), da = drop ? dr : Math.max(ringStep, Math.min(hw, hh * 2));
                ring:
                for (let r = drop ? dr : Math.max(hh, ringStep) * 2; r <= maxR; r += dr) {
                    const n = Math.max(8, Math.round(2 * Math.PI * r / da));
                    for (let k = 0; k < n; k++) {
                        const a = 2 * Math.PI * k / n, x = it.ax + Math.cos(a) * r, y = it.ay + Math.sin(a) * r;
                        if (free(x, y, hw, hh)) { spot = { x, y }; break ring; }
                    }
                }
            }
            if (!spot && drop) { out[i] = { id: it.id, x: it.ax, y: it.ay, w: it.w, h: it.h, ax: it.ax, ay: it.ay, leader: false, overlap: false, dropped: true }; continue; }
            if (spot && drop && Math.hypot(spot.x - it.ax, spot.y - it.ay) > maxR + 0.5) { out[i] = { id: it.id, x: it.ax, y: it.ay, w: it.w, h: it.h, ax: it.ax, ay: it.ay, leader: false, overlap: false, dropped: true }; continue; }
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
    // The page's own Leaflet tile template ({s},{z},{x},{y},{r}); anything
    // that is not CARTO (OpenTopoMap has unverified CORS) falls back to flat.
    function tileUrl(template, t, i) {
        let tpl = template;
        if (!tpl || !/basemaps\.cartocdn\.com/.test(tpl)) {
            const key = (typeof window !== 'undefined' && typeof window.CARTO_BASEMAP_KEY === 'string' && window.CARTO_BASEMAP_KEY)
                ? '?key=' + encodeURIComponent(window.CARTO_BASEMAP_KEY) : '';
            tpl = 'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png' + key;
        }
        return tpl.replace('{s}', 'abcd'[i % 4]).replace('{z}', t.z).replace('{x}', t.tx).replace('{y}', t.ty).replace('{r}', '@2x');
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
    // Which FontFaces to load so every character draws in the face the page
    // would use: per character, the first family in the stack with a face
    // whose unicode-range covers it. Loading the whole stack instead would
    // fetch every matching subset (hundreds of files).
    function parseRanges(ur) {
        return String(ur || 'U+0-10FFFF').split(',').map(r => {
            const m = /U\+([0-9A-F?]+)(?:-([0-9A-F]+))?/i.exec(r.trim());
            if (!m) return null;
            const lo = parseInt(m[1].replace(/\?/g, '0'), 16), hi = m[2] ? parseInt(m[2], 16) : parseInt(m[1].replace(/\?/g, 'F'), 16);
            return [lo, hi];
        }).filter(Boolean);
    }
    function familiesOf(stack) { return String(stack).split(',').map(f => f.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean); }
    function facesToLoad(stack, text, faces) {
        const fams = familiesOf(stack), byFam = new Map();
        for (const f of faces) {
            const name = String(f.family).replace(/^['"]|['"]$/g, '');
            if (!fams.includes(name)) continue;
            if (!byFam.has(name)) byFam.set(name, []);
            byFam.get(name).push({ face: f, ranges: parseRanges(f.unicodeRange) });
        }
        const out = new Set();
        for (const ch of new Set(Array.from(text))) {
            const cp = ch.codePointAt(0);
            if (cp <= 0x20) continue;
            found:
            for (const fam of fams) for (const e of byFam.get(fam) || []) {
                if (e.ranges.some(([lo, hi]) => cp >= lo && cp <= hi)) { out.add(e.face); break found; }
            }
        }
        return [...out];
    }
    function stackOf(font) { return String(font).replace(/^.*?\d+(?:\.\d+)?px(?:\s*\/\s*\S+)?\s*/, ''); }
    const nextFrame = () => new Promise(r => (typeof requestAnimationFrame === 'function' ? requestAnimationFrame(() => setTimeout(r, 0)) : setTimeout(r, 0)));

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
        // Laid out left to right; an RTL cell reads its first form on the right.
        const segs = line.dir === 'rtl' ? line.segments.slice().reverse() : line.segments;
        const widths = segs.map(g => ctx.measureText(g.text).width);
        let cx = x - widths.reduce((a, b) => a + b, 0) / 2;
        segs.forEach((g, i) => { ctx.strokeText(g.text, cx, y); cx += widths[i]; });
        cx = x - widths.reduce((a, b) => a + b, 0) / 2;
        segs.forEach((g, i) => { ctx.fillStyle = g.color || '#222'; ctx.fillText(g.text, cx, y); cx += widths[i]; });
    }

    // A label is a column of lines; a vertical line (Mongolian, Manchu …)
    // stands up in its own slot, the rest stay horizontal, as on screen.
    function lineBox(ctx, l) {
        ctx.font = l.font;
        const tw = ctx.measureText(lineText(l)).width, lh = fontPx(l.font) * 1.2;
        return l.vertical ? { w: lh, h: tw + 4 } : { w: tw, h: lh };
    }
    function measureItem(ctx, it) {
        let w = 0, h = 0;
        for (const l of it.lines) { const b = lineBox(ctx, l); w = Math.max(w, b.w); h += b.h; }
        return { w: w + 8, h: h + 4 };
    }

    function drawItem(ctx, it, p) {
        let y = p.y - p.h / 2 + 2;
        for (const l of it.lines) {
            const b = lineBox(ctx, l);
            ctx.save();
            ctx.translate(p.x, y + b.h / 2);
            if (l.vertical) ctx.rotate(Math.PI / 2);
            drawLine(ctx, l, 0, 0);
            ctx.restore();
            y += b.h;
        }
    }

    // Where a box (the legend) covers the least label area: scan a grid of
    // positions, score each by the label area it would hide, skip any that
    // touch an `avoid` box (the title); ties go to the bottom-right corner.
    function placeBox(w, h, rects, W, H, { margin = 20, avoid = [] } = {}) {
        const step = Math.max(16, Math.round(Math.min(w, h) / 4));
        const xs = [], ys = [];
        for (let x = margin; x < W - w - margin; x += step) xs.push(x);
        xs.push(W - w - margin);
        for (let y = margin; y < H - h - margin; y += step) ys.push(y);
        ys.push(H - h - margin);
        const ov = (ax, ay, aw, ah, b) => Math.max(0, Math.min(ax + aw, b.x + b.w) - Math.max(ax, b.x)) * Math.max(0, Math.min(ay + ah, b.y + b.h) - Math.max(ay, b.y));
        let best = null;
        for (const x of xs) for (const y of ys) {
            if (avoid.some(b => ov(x, y, w, h, b) > 0)) continue;
            let score = 0;
            for (const r of rects) { score += ov(x - 6, y - 6, w + 12, h + 12, r); if (best && score > best.score) break; }
            const dist = (W - w - margin - x) + (H - h - margin - y);
            if (!best || score < best.score || (score === best.score && dist < best.dist)) best = { x, y, score, dist };
        }
        return best ? { x: best.x, y: best.y } : { x: W - w - margin, y: H - h - margin };
    }

    // Country fills: the live map's polygon layers (L.geoJSON), as shapes.
    // A Leaflet polygon's getLatLngs() nests rings one or two levels deep.
    function vectorShapes(map) {
        const out = [];
        if (!map || typeof map.eachLayer !== 'function') return out;
        map.eachLayer(l => {
            if (typeof l.getLatLngs !== 'function' || !l.options || l.options.fill === false) return;
            const rings = [];
            (function walk(a) {
                if (!Array.isArray(a) || !a.length) return;
                if (a[0] && a[0].lat != null) rings.push(a.map(p => [p.lat, p.lng]));
                else a.forEach(walk);
            })(l.getLatLngs());
            if (!rings.length) return;
            const o = l.options;
            out.push({ rings, fillColor: o.fillColor || o.color || '#ccc', fillOpacity: o.fillOpacity != null ? o.fillOpacity : 0.2,
                       stroke: o.stroke !== false, color: o.color || '#999', weight: o.weight != null ? o.weight : 1, opacity: o.opacity != null ? o.opacity : 1 });
        });
        return out;
    }

    // A ring's points in canvas px, longitudes unwrapped point to point so a
    // ring across the cut (Chukotka, Fiji) stays one piece; drawShapes repeats
    // it a world-width over where it pokes out of the canvas.
    function ringXY(ring, v) {
        const a = v.lng0 != null ? v.lng0 : lng0;
        const out = [];
        let prev = null;
        for (const [lat, lng0_] of ring) {
            let l = lng0_;
            if (prev == null) { while (l < a) l += 360; while (l >= a + 360) l -= 360; }
            else l += 360 * Math.round((prev - l) / 360);
            prev = l;
            out.push([(l - a) / 360 * v.scale, mercY(Math.max(-85, Math.min(85, lat)), v.scale) - v.y0]);
        }
        return out;
    }

    function drawShapes(ctx, shapes, v, k) {
        for (const s of shapes) {
            const rings = s.rings.map(r => ringXY(r, v));
            let minX = Infinity, maxX = -Infinity;
            for (const r of rings) for (const [x] of r) { if (x < minX) minX = x; if (x > maxX) maxX = x; }
            for (const off of [-v.scale, 0, v.scale]) {
                if (maxX + off < 0 || minX + off > v.width) continue;
                ctx.beginPath();
                for (const r of rings) { r.forEach(([x, y], i) => i ? ctx.lineTo(x + off, y) : ctx.moveTo(x + off, y)); ctx.closePath(); }
                ctx.globalAlpha = s.fillOpacity; ctx.fillStyle = s.fillColor; ctx.fill('evenodd');
                if (s.stroke && s.weight > 0) { ctx.globalAlpha = s.opacity; ctx.strokeStyle = s.color; ctx.lineWidth = s.weight * k; ctx.stroke(); }
                ctx.globalAlpha = 1;
            }
        }
    }

    // Title and legend at their on-screen CSS sizes (frame.title, frame.legend)
    // times k, the same factor as the labels, so they keep the screen's proportion.
    function drawFrame(ctx, v, data, count, placed, frame, k) {
        frame = frame || { title: 40, legend: 12 }; k = k || 1;
        // A title given as { vw, vh } is sized like the page's CSS clamp, with
        // the image as the viewport: min(vw% of width, vh% of height).
        const t = frame.title;
        const tpx = (t && typeof t === 'object')
            ? Math.min(t.vw != null ? t.vw / 100 * v.width : Infinity, t.vh != null ? t.vh / 100 * v.height : Infinity)
            : t * k;
        const pad = Math.max(6, 10 * k);
        // Title, top-left.
        ctx.font = '800 ' + tpx.toFixed(1) + 'px system-ui, sans-serif';
        ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.direction = 'ltr';
        const tw = ctx.measureText(data.title).width;
        const titleBox = { x: pad, y: pad, w: tw + pad * 2, h: tpx + pad * 2 };
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fillRect(titleBox.x, titleBox.y, titleBox.w, titleBox.h);
        ctx.fillStyle = '#111';
        ctx.fillText(data.title, pad * 2, pad * 2);
        // Legend, count and credit: small, in the emptiest part of the map.
        const rows = (data.legend || []).map(r => ({ text: r.label, color: r.color }));
        rows.push({ text: (data.strings && data.strings.languages || '{n} languages').replace('{n}', count.toLocaleString()) });
        rows.push({ text: '© CARTO © OpenStreetMap contributors · langmaps.com', small: true });
        const fs = Math.max(8, frame.legend * k), lh = fs * 1.4, lp = fs * 0.8;
        ctx.font = fs.toFixed(1) + 'px system-ui, sans-serif';
        const bw = Math.max(...rows.map(r => ctx.measureText(r.text).width)) + fs * 1.5 + lp * 2;
        const bh = rows.length * lh + lp * 2;
        const rects = (placed || []).map(p => ({ x: p.x - p.w / 2, y: p.y - p.h / 2, w: p.w, h: p.h }));
        const { x: bx, y: by } = placeBox(bw, bh, rects, v.width, v.height, { margin: pad, avoid: [titleBox] });
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fillRect(bx, by, bw, bh);
        rows.forEach((r, i) => {
            const y = by + lp + i * lh + (lh - fs) / 2;
            if (r.color) { ctx.fillStyle = r.color; ctx.fillRect(bx + lp, y, fs, fs); }
            ctx.fillStyle = r.small ? '#555' : '#111';
            ctx.font = (r.small ? fs * 0.85 : fs).toFixed(1) + 'px system-ui, sans-serif';
            ctx.fillText(r.text, bx + lp + (r.color ? fs * 1.5 : 0), y);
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


    // Turn a page's own label HTML into canvas lines, reading font and colour
    // from the page CSS, so the image says exactly what the screen says. The
    // probe sits off-screen in <body> (label CSS is not scoped to #map), so the
    // live map is never restyled and the map's zoom-* shrink rules do not
    // apply. run() sets the page's default label scale on it (opts.cssVars),
    // so sizes are the opening view's, whatever the reader's slider says.
    const BLOCK = /^(block|flex|grid|list-item|table)$/;
    let _probe = null;
    function probe() {
        if (_probe && _probe.isConnected) return _probe;
        _probe = document.createElement('div');
        _probe.setAttribute('aria-hidden', 'true');
        _probe.style.cssText = 'position:absolute;left:-99999px;top:0;pointer-events:none';
        document.body.appendChild(_probe);
        return _probe;
    }
    let probeVars = {};
    function labelLines(html) {
        const box = probe();
        for (const k in probeVars) box.style.setProperty(k, probeVars[k]);
        try {
            box.innerHTML = html;
            const label = box.querySelector('.lang-label') || box.firstElementChild;
            const lines = [];
            const shown = (k) => { const c = getComputedStyle(k); return c.display !== 'none' && c.visibility !== 'hidden'; };
            // A medal or other absolutely placed decoration never makes its
            // parent a container of lines.
            const lineKids = (el) => Array.from(el.children).filter(k => {
                if (k.classList.contains('lm-map-medal')) return false;
                const c = getComputedStyle(k);
                return c.display !== 'none' && c.position !== 'absolute' && c.position !== 'fixed';
            });
            const visit = (el) => {
                const cs = getComputedStyle(el);
                if (!shown(el)) return;
                const kids = lineKids(el);
                const rowFlex = cs.display === 'flex' && !/column/.test(cs.flexDirection);
                if (el !== label && (rowFlex || !kids.some(k => BLOCK.test(getComputedStyle(k).display)))) {
                    const segs = [];
                    const walk = (n) => {
                        if (n.nodeType === 3) { if (n.textContent) segs.push({ text: n.textContent, color: getComputedStyle(n.parentElement).color }); return; }
                        if (n.nodeType !== 1 || n.classList.contains('lm-map-medal') || !shown(n)) return;
                        n.childNodes.forEach(walk);
                    };
                    el.childNodes.forEach(walk);
                    const text = segs.map(g => g.text).join('').replace(/\s+/g, ' ').trim();
                    if (!text) return;
                    const font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
                    const langEl = el.closest('[lang]');
                    const lang = langEl ? langEl.getAttribute('lang') : undefined;
                    const wm = cs.writingMode || cs.getPropertyValue('writing-mode') || '';
                    const vertical = /^vertical/.test(wm) || undefined;
                    const dir = cs.direction === 'rtl' ? 'rtl' : 'ltr';
                    const mixed = segs.some(g => g.color !== segs[0].color);
                    if (mixed) {
                        const t = segs.map(g => ({ text: g.text.replace(/\s+/g, ' '), color: g.color }));
                        t[0].text = t[0].text.replace(/^\s+/, ''); t[t.length - 1].text = t[t.length - 1].text.replace(/\s+$/, '');
                        lines.push({ font, lang, dir, vertical, segments: t.filter(g => g.text) });
                    } else lines.push({ text, font, lang, dir, vertical, color: segs[0].color });
                    return;
                }
                kids.forEach(visit);
            };
            if (label) visit(label);
            return { lines, vertical: lines.some(l => l.vertical) };
        } finally {
            box.innerHTML = '';
        }
    }

    async function run(adapter, opts) {
        opts = opts || {};
        const signal = opts.signal, progress = opts.onProgress || function () {};
        const check = () => { if (signal && signal.aborted) throw abortError(); };
        const inner = new AbortController();           // stops every worker on failure or Cancel
        const onOuter = () => inner.abort();
        if (signal) { if (signal.aborted) throw abortError(); signal.addEventListener('abort', onOuter, { once: true }); }
        await nextFrame();                                // let the overlay paint first
        probeVars = opts.cssVars || {};
        const data = await adapter();
        check();
        // A regional map (the Kanji Map: East Asia) is cropped to its data.
        const ios = opts.ios != null ? opts.ios : isIOS();
        const v = opts.bounds ? fitBounds(opts.bounds, { ios })
                : opts.fit === 'data' ? fitView(data.items, { ios }) : chooseView({ ios });
        // Text keeps the opening view's map-to-text proportion (opts.pageZoom).
        const k = opts.pageZoom != null ? textScale(v, opts.pageZoom) : 1;
        if (k !== 1) for (const it of data.items) for (const l of it.lines) l.font = scaleFont(l.font, k);
        const canvas = document.createElement('canvas');
        canvas.width = v.width; canvas.height = v.height;
        try {
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#fafaf8'; ctx.fillRect(0, 0, v.width, v.height);
            // Fonts first, so historic scripts do not fall back to tofu: for each
            // font stack, the faces that cover the characters actually drawn.
            const texts = new Map();
            for (const it of data.items) for (const l of it.lines) texts.set(l.font, (texts.get(l.font) || '') + lineText(l));
            const all = (document.fonts && typeof document.fonts[Symbol.iterator] === 'function') ? Array.from(document.fonts) : null;
            if (all) {
                const faces = new Set();
                for (const [f, t] of texts) facesToLoad(stackOf(f), t, all).forEach(x => faces.add(x));
                await Promise.all([...faces].map(x => (x.status === 'loaded' ? null : x.load().catch(() => null))));
            } else if (document.fonts && document.fonts.load) {
                await Promise.all([...texts].map(([f, t]) => document.fonts.load(f, t).catch(() => null)));
            }
            check();
            // Tiles, six at a time.
            const list = tiles(v), ts = 256 * v.tileScale;
            let done = 0, next = 0;
            progress({ phase: 'tiles', done, total: list.length });
            const fetchTile = async (url) => {
                for (let a = 0; ; a++) {
                    try { return await loadImage(url, inner.signal); }
                    catch (e) { if (e.name === 'AbortError' || a >= 2) throw e; await new Promise(r => setTimeout(r, 300 * (a + 1))); }
                }
            };
            const worker = async () => {
                while (next < list.length && !inner.signal.aborted) {
                    const i = next++, t = list[i];
                    const img = await fetchTile(tileUrl(opts.tileTemplate, t, i));
                    if (inner.signal.aborted) return;
                    ctx.drawImage(img, t.dx, t.dy, ts, ts);
                    progress({ phase: 'tiles', done: ++done, total: list.length });
                }
            };
            try { await Promise.all(Array.from({ length: 6 }, worker)); }
            catch (e) { inner.abort(); throw (signal && signal.aborted) ? abortError() : e; }
            check();
            // Country fills over the base tiles, as on the live map.
            if (opts.leafletMap) drawShapes(ctx, vectorShapes(opts.leafletMap), v, k);
            // Labels.
            progress({ phase: 'labels', done: 0, total: data.items.length });
            const boxes = data.items.map((it, i) => {
                const p = project(it.lat, it.lng, v), m = measureItem(ctx, it);
                return { id: i, ax: p.x, ay: p.y, w: m.w, h: m.h, priority: it.priority || 0 };
            });
            const placed = layout(boxes, { width: v.width, height: v.height, drop: !!opts.drop })
                .filter(p => !p.dropped && p.ax >= 0 && p.ay >= 0 && p.ax <= v.width && p.ay <= v.height);
            // Labels sit where the live map puts them, so no leader lines; a dot
            // marks the place only when the page's pin toggle is on.
            if (opts.pins) {
                ctx.fillStyle = '#c0392b';
                for (const p of placed) { ctx.beginPath(); ctx.arc(p.ax, p.ay, Math.max(2, 3 * k), 0, 2 * Math.PI); ctx.fill(); }
            }
            for (let k = 0; k < placed.length; k++) {
                drawItem(ctx, data.items[placed[k].id], placed[k]);
                if (k % 150 === 149) { await nextFrame(); check(); progress({ phase: 'labels', done: k + 1, total: placed.length }); }
            }
            const overlaps = placed.filter(p => p.overlap).map(p => data.items[p.id].id);
            if (overlaps.length && typeof console !== 'undefined') console.info('[map_export] overlaps', overlaps.length, overlaps);
            drawFrame(ctx, v, data, placed.length, placed, Object.assign({ title: 40, legend: 12 }, opts.frame || {}), k);
            check();
            // Encode.
            progress({ phase: 'encode', done: 0, total: 1 });
            let blob = await toBlob(canvas, 'image/png'), ext = 'png';
            if (blob && blob.size > MAX_BYTES) { blob = await toBlob(canvas, 'image/jpeg', 0.92); ext = 'jpg'; }
            check();
            if (!blob) throw new Error('encode failed');
            const id = String(data.id || 'map').replace(/[\\/:*?"<>|\s]+/g, '_');
            return { blob, filename: 'langmap-' + (opts.page || 'map') + '-' + id + '-' + stamp() + '.' + ext,
                     count: placed.length, overlaps: overlaps.length };
        } finally {
            if (signal) signal.removeEventListener('abort', onOuter);
            inner.abort();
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

    // The download button sits right before the page's simple-display toggle
    // (#chrome-toggle) wherever that moves, and shows only in simple display
    // (styles.css: .map-export-btn). opts: { start(), lang() }.
    function mountButton(opts) {
        const btn = document.createElement('button');
        btn.type = 'button'; btn.id = 'map-export-btn'; btn.className = 'map-export-btn';
        btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>';
        const label = () => { const t = strings(String(opts.lang() || 'en').split('_')[0]).download; btn.setAttribute('aria-label', t); btn.title = t; };
        const place = () => { const t = document.getElementById('chrome-toggle'); if (t && t.previousElementSibling !== btn) t.before(btn); label(); };
        btn.addEventListener('click', () => { label(); opts.start(); });
        btn.addEventListener('pointerenter', label);
        btn.addEventListener('focus', label);
        place();
        // The page moves #chrome-toggle on resize; follow it afterwards.
        window.addEventListener('resize', () => setTimeout(place, 0));
        new MutationObserver(place).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        return btn;
    }

    return { lng0, view, project, tiles, chooseView, fitView, fitBounds, textScale, scaleFont, layout, run, save, vectorShapes, ringXY, ui, STRINGS, strings, labelLines, mountButton, facesToLoad, placeBox, _measureItem: measureItem };
});
