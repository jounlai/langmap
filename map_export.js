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

    return { lng0, view, project, tiles, chooseView, layout };
});
