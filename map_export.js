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

    function drawLine(ctx, line, x, y) {
        ctx.font = line.font;
        ctx.direction = line.dir === 'rtl' ? 'rtl' : 'ltr';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        ctx.lineWidth = Math.max(3, fontPx(line.font) / 4);
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.strokeText(line.text, x, y);
        ctx.fillStyle = line.color || '#222';
        ctx.fillText(line.text, x, y);
        if (line.color2) {                       // two routes: right half in the second colour
            const w = ctx.measureText(line.text).width, h = fontPx(line.font) * 1.4;
            ctx.save();
            ctx.beginPath(); ctx.rect(x, y - h / 2, w / 2 + 2, h); ctx.clip();
            ctx.fillStyle = line.color2;
            ctx.fillText(line.text, x, y);
            ctx.restore();
        }
    }

    function measureItem(ctx, it) {
        let w = 0, h = 0;
        for (const l of it.lines) {
            ctx.font = l.font;
            w = Math.max(w, ctx.measureText(l.text).width);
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
            for (const it of data.items) for (const l of it.lines) if (!fonts.has(l.font)) fonts.set(l.font, l.text);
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

    return { lng0, view, project, tiles, chooseView, layout, run, save, ui };
});
