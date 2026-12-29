/* The cast, live: Mush, Mook, Finley, Puff, Leo and TV Gurl, drawn by the show’s own GeoV rigs (mm_core, mm_palette2020, mm_cast, mm_cast2020, mm_motion, mm_finley, mm_puff, mm_leo) from the episode blocks, poured into one scope the way GeoV does. The rigs are unedited apart from their comments being left out. MM_SCN is GeoV’s scene registry, stubbed. core is what cast2.js borrows. */
"use strict";
window.MushRig = (function () {
    const MM_SCN = {};
    const MM_W = 1280, MM_H = 720, MM_FPS = 30;
    function mmHash(n) { n = n | 0; n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = n ^ (n >>> 16); return (n >>> 0) / 4294967296; }
    function mmH2(a, b) { return mmHash(Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663) ^ 0x5bd1e995); }
    function mmH3(a, b, c) { return mmHash(Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663) ^ Math.imul(c | 0, 83492791)); }
    function mmClamp(x, a, b) { return x < a ? a : x > b ? b : x; }
    function mmC01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
    function mmLerp(a, b, k) { return a + (b - a) * k; }
    function mmSeg(x, a, b) { return b === a ? (x >= b ? 1 : 0) : mmC01((x - a) / (b - a)); }
    function mmSmooth(k) { k = mmC01(k); return k * k * (3 - 2 * k); }
    function mmIO(k) { k = mmC01(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
    function mmOut(k) { k = mmC01(k); return 1 - Math.pow(1 - k, 3); }
    function mmIn(k) { k = mmC01(k); return k * k * k; }
    function mmBack(k, s) { k = mmC01(k); const c = s === undefined ? 1.70158 : s; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); }
    function mmPulse(x, a, b, fin, fout) { return mmSeg(x, a, a + fin) * (1 - mmSeg(x, b - fout, b)); }
    function mmVN1(x, seed) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return mmLerp(mmH2(i, seed | 0), mmH2(i + 1, seed | 0), u); }
    function mmSN1(x, seed) { return mmVN1(x, seed) * 2 - 1; }
    function mmVN2(x, y, seed) {
        const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy), s = seed | 0;
        return mmLerp(mmLerp(mmH3(i, j, s), mmH3(i + 1, j, s), ux), mmLerp(mmH3(i, j + 1, s), mmH3(i + 1, j + 1, s), ux), uy);
    }
    function mmTwos(t) { return Math.floor(t * 15 + 1e-6) / 15; }
    function mmBoil(t) { return Math.floor(t * 7.5 + 1e-6); }
    function mmEase(name, k) {
        k = mmC01(k);
        switch (name) {
            case 'lin': return k;
            case 'in': return mmIn(k);
            case 'out': return mmOut(k);
            case 'hold': return k < 1 ? 0 : 1;
            case 'back': return mmBack(k);
            case 'snap': return mmBack(k, 2.6);
            case 'smooth': return mmSmooth(k);
            default: return mmIO(k);
        }
    }
    function mmMixAny(a, b, k) {
        if (typeof a === 'number' && typeof b === 'number')
            return a + (b - a) * k;
        if (Array.isArray(a) && Array.isArray(b))
            return a.map((v, i) => mmMixAny(v, b[i], k));
        if (a && b && typeof a === 'object' && typeof b === 'object') {
            const o = {};
            for (const key in a)
                o[key] = key in b ? mmMixAny(a[key], b[key], k) : a[key];
            for (const key in b)
                if (!(key in a))
                    o[key] = b[key];
            return o;
        }
        return k < 0.5 ? a : b;
    }
    function mmKey(t, K) {
        if (t <= K[0][0])
            return K[0][1];
        for (let i = 1; i < K.length; i++)
            if (t < K[i][0]) {
                const a = K[i - 1], b = K[i];
                return mmMixAny(a[1], b[1], mmEase(b[2] || 'io', (t - a[0]) / (b[0] - a[0])));
            }
        return K[K.length - 1][1];
    }
    const MM = {
        ink: '#1c1a21', paper: '#f6f1e5', white: '#fdfcf5',
        mkRed: '#d33440', mkTeal: '#4db6c8', mkMaroon: '#7c1b27', mkNavy: '#223f95', mkSprig: '#2848a8',
        muBlue: '#3b79e0', muRed: '#e8506a', muFace: '#f6ebcb', muSpot: '#e7d4a2', muEyePink: '#f2a7b9', muYellow: '#f2c230',
        tvPink: '#d27d9e', tvBlue: '#6e95f2', tvScreen: '#f6b4c3', tvBezel: '#c9bfaa', tvLeg: '#b9b09c', tvDark: '#26222c',
        mouth: '#3c1925', tongue: '#e0707d',
    };
    const MM_DIG = { '0': '#10A6B8', '1': '#D7263D', '2': '#2455D3', '3': '#F2C230', '4': '#2FA84F', '5': '#F07A1A', '6': '#EE6AA7', '7': '#7B3FB5', '8': '#FFFFFF', '9': '#161616' };
    const MM_NOTE = { C: '#e0323f', D: '#f07a1a', E: '#f2c230', F: '#2fa84f', G: '#14a6b5', A: '#7b3fb5', B: '#ee6aa7' };
    function mmRGB(h) {
        if (h[0] === 'r') {
            const m = h.match(/[\d.]+/g);
            return [+m[0], +m[1], +m[2]];
        }
        h = h.replace('#', '');
        if (h.length === 3)
            h = h.split('').map(c => c + c).join('');
        const n = parseInt(h, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    function mmRGBA(h, a) { const c = mmRGB(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
    function mmMix(h1, h2, k) { const a = mmRGB(h1), b = mmRGB(h2); return 'rgb(' + [0, 1, 2].map(i => Math.round(mmLerp(a[i], b[i], mmC01(k)))).join(',') + ')'; }
    function mmShade(h, k) { return k >= 0 ? mmMix(h, '#ffffff', k) : mmMix(h, '#000000', -k); }
    let MM_M = null;
    function mmBegin(g, bg) {
        MM_M = g.getTransform();
        g.save();
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'source-over';
        g.fillStyle = bg || MM.paper;
        g.fillRect(0, 0, g.canvas.width, g.canvas.height);
        g.restore();
        g.globalAlpha = 1;
        g.globalCompositeOperation = 'source-over';
        g.lineJoin = 'round';
        g.lineCap = 'round';
        g.setLineDash([]);
    }
    function mmWob(P, seed, amp, bk) {
        if (!amp)
            return P;
        const n = P.length, out = new Array(n);
        for (let i = 0; i < n; i++) {
            const u = i * 0.37 + bk * 5.31;
            out[i] = [P[i][0] + mmSN1(u, seed * 7 + 1) * amp, P[i][1] + mmSN1(u + 71.3, seed * 7 + 2) * amp];
        }
        return out;
    }
    function mmTrace(g, P, closed, poly) {
        const n = P.length;
        if (n < 2)
            return;
        g.moveTo(P[0][0], P[0][1]);
        if (poly) {
            for (let i = 1; i < n; i++)
                g.lineTo(P[i][0], P[i][1]);
            if (closed)
                g.closePath();
            return;
        }
        const last = closed ? n : n - 1;
        for (let i = 0; i < last; i++) {
            const p0 = P[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
            g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
        }
        if (closed)
            g.closePath();
    }
    function mmInk(g, P, o) {
        const Q = o.amp ? mmWob(P, o.seed | 0, o.amp, o.bk | 0) : P;
        const closed = o.closed !== false;
        const poly = o.poly !== undefined ? o.poly : (closed && P.length <= 6);
        g.beginPath();
        mmTrace(g, Q, closed, poly);
        if (o.fill && closed) {
            g.fillStyle = o.fill;
            g.fill();
        }
        if (o.lw) {
            g.lineWidth = o.lw;
            g.strokeStyle = o.ink || MM.ink;
            g.lineJoin = 'round';
            g.lineCap = 'round';
            g.stroke();
        }
        return Q;
    }
    function mmSplit(g, P, seam, colL, colR, o) {
        const Q = o.amp ? mmWob(P, o.seed | 0, o.amp, o.bk | 0) : P;
        g.save();
        g.beginPath();
        mmTrace(g, Q, true);
        g.fillStyle = colR;
        g.fill();
        g.clip();
        g.beginPath();
        g.moveTo(seam[0][0] - 4000, seam[0][1]);
        for (const p of seam)
            g.lineTo(p[0], p[1]);
        g.lineTo(seam[seam.length - 1][0] - 4000, seam[seam.length - 1][1]);
        g.closePath();
        g.fillStyle = colL;
        g.fill();
        if (o.seamLw) {
            g.beginPath();
            mmTrace(g, seam, false);
            g.lineWidth = o.seamLw;
            g.strokeStyle = o.ink || MM.ink;
            g.stroke();
        }
        g.restore();
        if (o.lw) {
            g.beginPath();
            mmTrace(g, Q, true);
            g.lineWidth = o.lw;
            g.strokeStyle = o.ink || MM.ink;
            g.lineJoin = 'round';
            g.stroke();
        }
        return Q;
    }
    function mmTube(g, P, w, col, lw, o) {
        o = o || {};
        const Q = o.amp ? mmWob(P, o.seed | 0, o.amp, o.bk | 0) : P;
        g.lineJoin = 'round';
        g.lineCap = o.cap || 'round';
        g.beginPath();
        mmTrace(g, Q, false);
        g.strokeStyle = o.ink || MM.ink;
        g.lineWidth = w + 2 * lw;
        g.stroke();
        g.strokeStyle = col;
        g.lineWidth = w;
        g.stroke();
        return Q;
    }
    function mmCirclePts(cx, cy, rx, ry, n, rot, lump, seed) {
        const P = [];
        const c = Math.cos(rot || 0), s = Math.sin(rot || 0);
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2, k = 1 + (lump || 0) * (mmSN1(i * 0.9, seed | 0) * 0.6 + Math.sin(a * 2 + (seed | 0)) * 0.4);
            const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
            P.push([cx + x * c - y * s, cy + x * s + y * c]);
        }
        return P;
    }
    function mmRectPts(x0, y0, x1, y1, r, per) {
        const P = [], k = per || 4;
        const corner = (cx, cy, a0) => { for (let i = 0; i <= k; i++) {
            const a = a0 + (i / k) * Math.PI / 2;
            P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        } };
        corner(x1 - r, y0 + r, -Math.PI / 2);
        corner(x1 - r, y1 - r, 0);
        corner(x0 + r, y1 - r, Math.PI / 2);
        corner(x0 + r, y0 + r, Math.PI);
        return P;
    }
    function mmDot(g, x, y, r, col) { g.beginPath(); g.arc(x, y, Math.max(0.3, r), 0, Math.PI * 2); g.fillStyle = col; g.fill(); }
    function mmMakePaper() {
        const W = MM_W, H = MM_H, c = document.createElement('canvas');
        c.width = W;
        c.height = H;
        const x = c.getContext('2d'), im = x.createImageData(W, H), d = im.data;
        for (let y = 0; y < H; y++)
            for (let i = 0; i < W; i++) {
                const big = mmVN2(i / 210, y / 210, 11) * 0.6 + mmVN2(i / 70, y / 70, 12) * 0.4;
                const streak = mmVN2((i * 0.8 + y * 0.6) / 5.5, (i * 0.6 - y * 0.8) / 90, 13);
                const grain = mmH2(i * 7919 + 13, y);
                let v = 0.965 + 0.03 * big + 0.018 * streak - 0.035 * grain * grain * grain;
                v = Math.min(1, v);
                const o = (y * W + i) * 4;
                d[o] = 255 * v;
                d[o + 1] = 255 * Math.min(1, v * 0.997 + 0.002);
                d[o + 2] = 255 * Math.min(1, v * 0.985 + 0.01);
                d[o + 3] = 255;
            }
        x.putImageData(im, 0, 0);
        return c;
    }
    function mmPaper() { return window.__mmPaper || (window.__mmPaper = mmMakePaper()); }
    function mmFinish(g, o) {
        o = o || {};
        g.save();
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.globalAlpha = o.paper === undefined ? 1 : o.paper;
        g.globalCompositeOperation = 'multiply';
        g.drawImage(mmPaper(), 0, 0, g.canvas.width, g.canvas.height);
        g.globalCompositeOperation = 'source-over';
        g.globalAlpha = 1;
        if (o.fade) {
            g.fillStyle = mmRGBA(o.fadeCol || '#000000', mmC01(o.fade));
            g.fillRect(0, 0, g.canvas.width, g.canvas.height);
        }
        g.restore();
    }
    const MM_CAPS = {
        A: [[[0, 6], [2, 0], [4, 6]], [[0.8, 3.8], [3.2, 3.8]]],
        B: [[[0, 6], [0, 0], [2.8, 0], [3.6, 0.8], [3.6, 2.2], [2.8, 3], [0, 3]], [[2.8, 3], [3.8, 3.8], [3.8, 5.2], [3, 6], [0, 6]]],
        C: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5]]],
        D: [[[0, 0], [0, 6], [2.6, 6], [4, 4.6], [4, 1.4], [2.6, 0], [0, 0]]],
        E: [[[4, 0], [0, 0], [0, 6], [4, 6]], [[0, 3], [3, 3]]],
        F: [[[4, 0], [0, 0], [0, 6]], [[0, 3], [3, 3]]],
        G: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5], [4, 3.4], [2.4, 3.4]]],
        H: [[[0, 0], [0, 6]], [[4, 0], [4, 6]], [[0, 3], [4, 3]]],
        I: [[[1, 0], [3, 0]], [[2, 0], [2, 6]], [[1, 6], [3, 6]]],
        J: [[[1, 0], [4, 0]], [[3, 0], [3, 5], [2, 6], [1, 6], [0, 5]]],
        K: [[[0, 0], [0, 6]], [[4, 0], [0, 3.6]], [[1.3, 2.6], [4, 6]]],
        L: [[[0, 0], [0, 6], [4, 6]]],
        M: [[[0, 6], [0, 0], [2, 3.4], [4, 0], [4, 6]]],
        N: [[[0, 6], [0, 0], [4, 6], [4, 0]]],
        O: [[[1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0, 5], [0, 1], [1, 0]]],
        P: [[[0, 6], [0, 0], [3, 0], [4, 0.8], [4, 2.4], [3, 3.2], [0, 3.2]]],
        Q: [[[1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0, 5], [0, 1], [1, 0]], [[2.6, 4.4], [4.2, 6.4]]],
        R: [[[0, 6], [0, 0], [3, 0], [4, 0.8], [4, 2.4], [3, 3.2], [0, 3.2]], [[1.8, 3.2], [4, 6]]],
        S: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 2.2], [1, 3], [3, 3], [4, 3.8], [4, 5], [3, 6], [1, 6], [0, 5]]],
        T: [[[0, 0], [4, 0]], [[2, 0], [2, 6]]],
        U: [[[0, 0], [0, 5], [1, 6], [3, 6], [4, 5], [4, 0]]],
        V: [[[0, 0], [2, 6], [4, 0]]],
        W: [[[0, 0], [1, 6], [2, 2.6], [3, 6], [4, 0]]],
        X: [[[0, 0], [4, 6]], [[4, 0], [0, 6]]],
        Y: [[[0, 0], [2, 3], [4, 0]], [[2, 3], [2, 6]]],
        Z: [[[0, 0], [4, 0], [0, 6], [4, 6]]],
        '0': [[[1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0, 5], [0, 1], [1, 0]]],
        '1': [[[1, 1], [2, 0], [2, 6]], [[1, 6], [3, 6]]],
        '2': [[[0, 1], [1, 0], [3, 0], [4, 1], [4, 2.3], [0, 6], [4, 6]]],
        '3': [[[0, 0.8], [1, 0], [3, 0], [4, 0.9], [4, 2.2], [3, 3], [1.6, 3]], [[3, 3], [4, 3.8], [4, 5.1], [3, 6], [1, 6], [0, 5.2]]],
        '4': [[[3, 6], [3, 0], [0, 4], [4, 4]]],
        '5': [[[4, 0], [0.4, 0], [0, 2.8], [2.8, 2.6], [4, 3.6], [4, 5], [3, 6], [1, 6], [0, 5.2]]],
        '6': [[[3.6, 0.3], [2.6, 0], [1, 0], [0, 1.2], [0, 5], [1, 6], [3, 6], [4, 5], [4, 3.6], [3, 2.8], [1, 2.8], [0, 3.6]]],
        '7': [[[0, 0], [4, 0], [1.4, 6]]],
        '8': [[[2, 3], [0.6, 2.2], [0.6, 0.8], [1.4, 0], [2.6, 0], [3.4, 0.8], [3.4, 2.2], [2, 3], [0, 4], [0, 5.2], [1, 6], [3, 6], [4, 5.2], [4, 4], [2, 3]]],
        '9': [[[4, 2.6], [3, 3.3], [1, 3.3], [0, 2.4], [0, 1], [1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0.4, 5.6]]],
        '.': [[[2, 5.7], [2, 6]]], ',': [[[2.2, 5.6], [1.6, 6.8]]], '!': [[[2, 0], [2, 4.2]], [[2, 5.7], [2, 6]]],
        '?': [[[0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [2, 3.4], [2, 4.2]], [[2, 5.7], [2, 6]]],
        "'": [[[2, 0], [1.8, 1.4]]], '-': [[[0.8, 3.2], [3.2, 3.2]]], ':': [[[2, 1.7], [2, 2]], [[2, 5.7], [2, 6]]],
        '&': [[[4, 6], [0.8, 1.6], [1.2, 0.2], [2.6, 0.2], [2.8, 1.4], [0, 4], [0, 5.2], [1, 6], [2.4, 6], [4, 3.8]]],
        '(': [[[2.8, 0], [1.6, 1.6], [1.6, 4.4], [2.8, 6]]], ')': [[[1.2, 0], [2.4, 1.6], [2.4, 4.4], [1.2, 6]]],
        '"': [[[1.4, 0], [1.3, 1.3]], [[2.6, 0], [2.5, 1.3]]], '/': [[[4, 0], [0, 6]]], '·': [[[2, 3], [2, 3.2]]], '%': [[[4, 0.2], [0, 5.8]], [[1.70, 1.20], [1.47, 1.77], [0.90, 2.00], [0.33, 1.77], [0.10, 1.20], [0.33, 0.63], [0.90, 0.40], [1.47, 0.63], [1.70, 1.20]], [[3.90, 4.80], [3.67, 5.37], [3.10, 5.60], [2.53, 5.37], [2.30, 4.80], [2.53, 4.23], [3.10, 4.00], [3.67, 4.23], [3.90, 4.80]]],
    };
    const MM_CAPS_ADV = { I: 4.2, '1': 4.2, '.': 3, ',': 3, '!': 3, "'": 3, ':': 3, ' ': 3.2, '·': 3 };
    function mmCapsWidth(str, size, track) {
        let w = 0;
        for (const ch of str)
            w += (MM_CAPS_ADV[ch] || 5) + (track || 0);
        return w * size / 6;
    }
    function mmCaps(g, str, x, y, o) {
        o = o || {};
        const size = o.size || 40, u = size / 6, jit = o.jit === undefined ? 1 : o.jit, seed = o.seed | 0, bk = o.bk | 0;
        const w = o.w || size * 0.13, out = o.out === undefined ? 0 : o.out;
        const total = mmCapsWidth(str, size, o.track);
        let cx = o.align === 'c' ? x - total / 2 : o.align === 'r' ? x - total : x;
        const chars = [...str], passes = [];
        for (let i = 0; i < chars.length; i++) {
            const ch = chars[i].toUpperCase(), adv = ((MM_CAPS_ADV[ch] || 5) + (o.track || 0)) * u, gl = MM_CAPS[ch];
            if (gl) {
                const e = o.each ? (o.each(i, ch) || {}) : {};
                const rot = (mmH2(seed + i, 1) - 0.5) * 0.12 * jit + (e.rot || 0), s = (1 + (mmH2(seed + i, 2) - 0.5) * 0.12 * jit) * (e.s || 1);
                const dy = (mmH2(seed + i, 3) - 0.5) * 0.12 * size * jit + (e.dy || 0), dx = e.dx || 0;
                const gcx = cx + adv / 2 - ((o.track || 0) * u) / 2 + dx, gcy = y - 3 * u + dy;
                const cr = Math.cos(rot), sr = Math.sin(rot);
                const strokes = gl.map((st, k) => st.map(([gx, gy], j) => {
                    const lx = (gx - 2) * u * s, ly = (gy - 3) * u * s;
                    const wx = mmSN1(j * 0.9 + bk * 3.1 + k * 7, seed * 31 + i) * u * 0.07 * jit, wy = mmSN1(j * 0.9 + bk * 3.1 + k * 7 + 50, seed * 31 + i) * u * 0.07 * jit;
                    return [gcx + lx * cr - ly * sr + wx, gcy + lx * sr + ly * cr + wy];
                }));
                passes.push({ strokes, col: e.col || o.col || MM.ink, a: e.a === undefined ? 1 : e.a });
            }
            cx += adv;
        }
        g.save();
        g.lineJoin = 'round';
        g.lineCap = 'round';
        const drawPass = (width, colOf) => {
            for (const p of passes) {
                if (p.a <= 0.003)
                    continue;
                g.globalAlpha = (o.alpha === undefined ? 1 : o.alpha) * p.a;
                g.strokeStyle = colOf(p);
                g.lineWidth = width;
                for (const st of p.strokes) {
                    g.beginPath();
                    mmTrace(g, st, false);
                    g.stroke();
                }
            }
        };
        if (out)
            drawPass(w + 2 * out, () => o.outCol || MM.ink);
        drawPass(w, p => p.col);
        g.restore();
        g.globalAlpha = 1;
        return total;
    }
    const MM_PIX = {
        A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [28, 18, 17, 17, 17, 18, 28],
        E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 23, 17, 17, 15], H: [17, 17, 17, 31, 17, 17, 17],
        I: [14, 4, 4, 4, 4, 4, 14], J: [7, 2, 2, 2, 2, 18, 12], K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31],
        M: [17, 27, 21, 21, 17, 17, 17], N: [17, 17, 25, 21, 19, 17, 17], O: [14, 17, 17, 17, 17, 17, 14], P: [30, 17, 17, 30, 16, 16, 16],
        Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
        U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 21, 10], X: [17, 17, 10, 4, 10, 17, 17],
        Y: [17, 17, 10, 4, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31],
        '0': [14, 17, 19, 21, 25, 17, 14], '1': [4, 12, 4, 4, 4, 4, 14], '2': [14, 17, 1, 2, 4, 8, 31], '3': [31, 2, 4, 2, 1, 17, 14],
        '4': [2, 6, 10, 18, 31, 2, 2], '5': [31, 16, 30, 1, 1, 17, 14], '6': [6, 8, 16, 30, 17, 17, 14], '7': [31, 1, 2, 4, 8, 8, 8],
        '8': [14, 17, 17, 14, 17, 17, 14], '9': [14, 17, 17, 15, 1, 2, 12],
        '.': [0, 0, 0, 0, 0, 12, 12], ':': [0, 12, 12, 0, 12, 12, 0], '!': [4, 4, 4, 4, 4, 0, 4], '?': [14, 17, 1, 2, 4, 0, 4],
        ',': [0, 0, 0, 0, 12, 4, 8], "'": [4, 4, 8, 0, 0, 0, 0], ' ': [0, 0, 0, 0, 0, 0, 0], '-': [0, 0, 0, 31, 0, 0, 0],
    };
    function mmPixText(g, str, x, y, o) {
        o = o || {};
        const c = o.cell || 6, gap = o.gap === undefined ? 0.12 : o.gap, adv = 6 * c;
        const total = str.length * adv - c;
        const x0 = o.align === 'c' ? x - total / 2 : o.align === 'r' ? x - total : x;
        [...str].forEach((ch, i) => {
            const rows = MM_PIX[ch.toUpperCase()];
            if (!rows)
                return;
            g.fillStyle = o.colOf ? o.colOf(i, ch) : (o.col || MM.tvDark);
            for (let r = 0; r < 7; r++)
                for (let k = 0; k < 5; k++)
                    if (rows[r] & (16 >> k)) {
                        g.fillRect(x0 + i * adv + k * c + gap * c / 2, y + r * c + gap * c / 2, c * (1 - gap), c * (1 - gap));
                        if (o.ink) {
                            g.save();
                            g.strokeStyle = MM.tvDark;
                            g.lineWidth = Math.max(1, c * 0.14);
                            g.strokeRect(x0 + i * adv + k * c + gap * c / 2, y + r * c + gap * c / 2, c * (1 - gap), c * (1 - gap));
                            g.restore();
                        }
                    }
        });
        return total;
    }
    const MM_FILM = Object.assign({}, MM);
    const MM_PALETTE_2020 = {
        ink: '#000000',
        paper: '#f6f1e5',
        white: '#FFEDED',
        mkRed: '#EB6D83',
        mkTeal: '#6092DB',
        mkMaroon: '#883F4C',
        mkNavy: '#38557F',
        mkSprig: '#000000',
        muBlue: '#6092DB',
        muRed: '#EB6D83',
        muFace: '#EDEDDC',
        muSpot: '#D2D2B9',
        muEyePink: '#F5B6C1',
        muYellow: '#FFFE3C',
        tvPink: '#CF7B98',
        tvBlue: '#6890FF',
        tvScreen: '#F4ADBA',
        tvBezel: '#C3BEAE',
        tvLeg: '#C3BEAE',
        tvDark: '#000000',
        mouth: '#000000',
        tongue: '#F199A8',
    };
    Object.assign(MM, MM_PALETTE_2020);
    function mmPair(yaw, rightSide, leftSide) { return Math.cos(yaw) >= 0 ? [rightSide, leftSide] : [leftSide, rightSide]; }
    function mmProj(X, Z, yaw) { const c = Math.cos(yaw), s = Math.sin(yaw); return [X * c + Z * s, -X * s + Z * c]; }
    function mmSeamAng(yaw) { return Math.cos(yaw) >= 0 ? yaw : yaw + Math.PI; }
    function mmIK(S, H, L1, L2, pole) {
        let dx = H[0] - S[0], dy = H[1] - S[1], dz = H[2] - S[2];
        let d = Math.hypot(dx, dy, dz) || 1e-6;
        const dmax = (L1 + L2) * 0.999;
        if (d > dmax) {
            const k = dmax / d;
            dx *= k;
            dy *= k;
            dz *= k;
            d = dmax;
        }
        const n = [dx / d, dy / d, dz / d];
        const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
        const pd = pole[0] * n[0] + pole[1] * n[1] + pole[2] * n[2];
        let p = [pole[0] - pd * n[0], pole[1] - pd * n[1], pole[2] - pd * n[2]];
        const pl = Math.hypot(p[0], p[1], p[2]) || 1;
        p = [p[0] / pl, p[1] / pl, p[2] / pl];
        return { E: [S[0] + a * n[0] + h * p[0], S[1] + a * n[1] + h * p[1], S[2] + a * n[2] + h * p[2]], H: [S[0] + dx, S[1] + dy, S[2] + dz] };
    }
    function mmMitt(g, x, y, ang, u, col, lw, o) {
        o = o || {};
        const fist = o.fist || 0, spread = o.spread === undefined ? 1 : o.spread, flip = o.flip ? -1 : 1;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const at = (f, s) => [x + ca * f - sa * s * flip, y + sa * f + ca * s * flip];
        const fl = u * (0.62 - 0.4 * fist), fw = u * 0.3;
        for (let k = 0; k < 4; k++) {
            const a = (k - 1.5) * 0.36 * spread * (1 - 0.6 * fist);
            const b = at(u * 0.35, (k - 1.5) * u * 0.2 * (1 - 0.3 * fist));
            const tip = [b[0] + (ca * Math.cos(a) - sa * Math.sin(a) * flip) * fl, b[1] + (sa * Math.cos(a) + ca * Math.sin(a) * flip) * fl];
            mmTube(g, [b, tip], fw, col, lw);
        }
        const P = mmCirclePts(x + ca * u * 0.12, y + sa * u * 0.12, u * 0.46, u * 0.4, 12, ang, 0.04, 5);
        mmInk(g, P, { fill: col, lw: lw });
    }
    function mmThumbDir(E, W, out) {
        let d = [W[0] - E[0], W[1] - E[1], W[2] - E[2]];
        const dl = Math.hypot(d[0], d[1], d[2]) || 1;
        d = [d[0] / dl, d[1] / dl, d[2] / dl];
        let f = [-out * 0.25, -0.35, 1], k = f[0] * d[0] + f[1] * d[1] + f[2] * d[2];
        let t = [f[0] - k * d[0], f[1] - k * d[1], f[2] - k * d[2]], tl = Math.hypot(t[0], t[1], t[2]);
        if (tl < 0.3) {
            f = [-out * 0.3, -1, 0.2];
            k = f[0] * d[0] + f[1] * d[1] + f[2] * d[2];
            t = [f[0] - k * d[0], f[1] - k * d[1], f[2] - k * d[2]];
            tl = Math.hypot(t[0], t[1], t[2]) || 1;
        }
        return [t[0] / tl, t[1] / tl, t[2] / tl];
    }
    const MM_HAND_BIT = { i: 8, m: 4, r: 2, t: 1 };
    const MM_HAND_GESTURE = {
        open: '0000', fist: '1111', grab: '1111', point: '0111', one: '0111', thumbsUp: '1110', pinch: '1001', ok: '1001',
        peace: '0011', two: '0011', three: '0001', fingerGun: '0110', hold: '1111',
        pinch2: '1100 0000 0000 1100', ok2: '1100 0001 0001 1100', hook: '0110 0110 0110 0000', flat: '1000 1000 1000 0000',
        claw: '0111 0111 0111 0110', spread: '0001 0001 0001 0001', cup: '1100 1100 1100 1000',
    };
    const MM_HAND_FAMILY = {
        Y_LOOP: ['1000', '0100', '0010', '0001'],
        X_LOOP: ['1100', '0101', '0011', '1010'],
        Z_LOOP: ['0111', '1011', '1101', '1110'],
        DIAG_LOOP: ['1001', '0110'],
        GATE: ['0000', '1111'],
    };
    function mmHandBits(m) {
        if (typeof m === 'string' && MM_HAND_GESTURE[m])
            m = MM_HAND_GESTURE[m];
        if (typeof m === 'string' && m.replace(/\s/g, '').length === 16) {
            const J = mmHandJoints(m);
            const o = {};
            for (const d of ['i', 'm', 'r', 't'])
                o[d] = (J[d][0] + J[d][1] + J[d][2]) / 3 > 0.5 ? 1 : 0;
            return o;
        }
        const n = typeof m === 'number' ? m : parseInt(m, 2) || 0;
        return { i: (n >> 3) & 1, m: (n >> 2) & 1, r: (n >> 1) & 1, t: n & 1 };
    }
    function mmHandJoints(m) {
        if (typeof m === 'string' && MM_HAND_GESTURE[m])
            m = MM_HAND_GESTURE[m];
        const str = typeof m === 'string' ? m.replace(/\s/g, '') : null, o = {};
        if (str && str.length === 16) {
            ['i', 'm', 'r', 't'].forEach((d, k) => { o[d] = [0, 1, 2, 3].map(j => str[k * 4 + j] === '1' ? 1 : 0); });
            return o;
        }
        const b = mmHandBits(m);
        for (const d of ['i', 'm', 'r', 't'])
            o[d] = [b[d], b[d], b[d], 0];
        return o;
    }
    function mmHandClock(t, prog, o) {
        o = o || {};
        const B = 60 / (o.bpm || 100), t0 = o.t0 || 0, pulse = o.pulse === undefined ? 0.05 : o.pulse;
        const stag = o.stagger === undefined ? 0.025 : o.stagger, close = o.close || 0.14;
        let seq = null, keys = null;
        if (typeof prog === 'string' && MM_HAND_FAMILY[prog])
            seq = MM_HAND_FAMILY[prog];
        else if (Array.isArray(prog) && prog.length && Array.isArray(prog[0]))
            keys = prog;
        else if (Array.isArray(prog))
            seq = prog;
        const maskAt = (n) => {
            if (n < 0)
                return o.from !== undefined ? o.from : (keys ? keys[0][1] : seq ? seq[0] : prog);
            if (keys) {
                let m = keys[0][1];
                for (const k of keys)
                    if (k[0] <= n)
                        m = k[1];
                return m;
            }
            if (seq)
                return o.loop === false ? seq[Math.min(n, seq.length - 1)] : seq[n % seq.length];
            return prog;
        };
        const nNow = Math.floor((t - t0) / B), order = { i: 0, m: 1, r: 2, t: 3 }, curls = {};
        for (const d of ['i', 'm', 'r', 't']) {
            curls[d] = [0, 1, 2].map((j) => {
                let v = mmHandJoints(maskAt(nNow - 5))[d][j];
                for (let n = nNow - 4; n <= nNow; n++) {
                    const want = mmHandJoints(maskAt(n))[d][j], arrive = t0 + n * B + j * pulse + order[d] * stag;
                    if (t >= arrive && want !== v) {
                        const k = mmIO((t - arrive) / close);
                        v = k >= 1 ? want : mmLerp(v, want, k);
                    }
                    else if (t < arrive)
                        break;
                }
                return v;
            });
        }
        return { mask: maskAt(nNow), curls };
    }
    const MM_HAND_MM = {
        i: { p: [39.8, 22.4, 15.8], s: 1, f: -0.012 }, m: { p: [44.6, 26.3, 17.4], s: 0, f: 0 }, r: { p: [41.4, 25.7, 17.3], s: -1, f: -0.03 },
        t: { mc: 46.2, p: [32.4, 23.0] },
    };
    const MM_HAND_LEN = 172;
    const MM_HAND_REST = { i: [15, 22, 10], m: [20, 30, 13], r: [27, 38, 18] };
    function mmV(a, b, k) { return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
    function mmN3(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
    function mmX3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function mmD3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function mmHandFrame(E, W, out, side) {
        const F = mmN3([W[0] - E[0], W[1] - E[1], W[2] - E[2]]), S = mmThumbDir(E, W, out);
        return { F, S, N: side === 'R' ? mmX3(F, S) : mmX3(S, F) };
    }
    function mmHand(g, x, y, ang, u, col, lw, o) {
        o = o || {};
        const toon = mmC01(o.toon === undefined ? 0.6 : o.toon), noodle = mmC01(o.noodle === undefined ? 1 : o.noodle);
        const spread = o.spread === undefined ? 0.6 : o.spread, relax = mmC01(o.relax === undefined ? (o.curl === undefined ? 1 : o.curl / 0.3) : o.relax);
        let CU = o.curls;
        if (!CU) {
            CU = {};
            if (o.mask !== undefined) {
                const J = mmHandJoints(o.mask);
                for (const d of ['i', 'm', 'r', 't'])
                    CU[d] = J[d].slice(0, 3);
                CU.spread = J;
            }
            else {
                const f = mmC01(o.fist || 0), p = mmC01(o.point || 0) > 0.5, bits = { i: p ? 0 : f, m: p ? 1 : f, r: p ? 1 : f, t: p ? 1 : f };
                for (const d of ['i', 'm', 'r', 't'])
                    CU[d] = [bits[d], bits[d], bits[d]];
            }
        }
        let F, S, N;
        if (o.frame) {
            F = mmN3(o.frame.F);
            S = mmN3(o.frame.S);
            N = mmN3(o.frame.N);
        }
        else {
            F = [Math.cos(ang), Math.sin(ang), 0];
            const th = o.thumb ? mmN3(o.thumb) : [-Math.sin(ang) * (o.flip ? -1 : 1), Math.cos(ang) * (o.flip ? -1 : 1), 0.35];
            S = mmN3(mmV(th, F, -mmD3(th, F)));
            N = o.flip ? mmX3(S, F) : mmX3(F, S);
        }
        if (o.wrist) {
            const wb = o.wrist[0] || 0, ws = o.wrist[1] || 0;
            const F1 = mmN3(mmV(mmV([0, 0, 0], F, Math.cos(wb)), N, Math.sin(wb))), N1 = mmN3(mmV(mmV([0, 0, 0], N, Math.cos(wb)), F, -Math.sin(wb)));
            F = mmN3(mmV(mmV([0, 0, 0], F1, Math.cos(ws)), S, Math.sin(ws)));
            S = mmN3(mmV(mmV([0, 0, 0], S, Math.cos(ws)), F1, -Math.sin(ws)));
            N = N1;
        }
        const W0 = [x, y, 0];
        const H = (f, s, n) => mmV(mmV(mmV(W0, F, f * u), S, s * u), N, n * u);
        const act = {};
        for (const d of ['i', 'm', 'r'])
            act[d] = CU[d].slice();
        for (let j = 0; j < 3; j++) {
            const i0 = CU.i[j], m0 = CU.m[j], r0 = CU.r[j];
            act.i[j] = mmC01(i0 + 0.12 * m0 * (1 - i0));
            act.m[j] = mmC01(m0 + (0.15 * i0 + 0.3 * r0) * (1 - m0));
            act.r[j] = mmC01(r0 + 0.42 * m0 * (1 - r0));
        }
        const D2R = Math.PI / 180, kF = mmLerp(1, 0.84, toon), fwR = mmLerp(0.105, 0.165, toon);
        const fingers = [];
        const knuckleS = { i: 0.16, m: 0.015, r: -0.13 }, palmL = mmLerp(0.49, 0.56, toon);
        for (const d of ['i', 'm', 'r']) {
            const B = MM_HAND_MM[d], a = act[d], rest = MM_HAND_REST[d], aAvg = (a[0] + a[1] + a[2]) / 3;
            const sp = CU.spread ? 1 + 1.4 * CU.spread[d][3] : 1;
            const conv = { i: -4, m: 4, r: 11 }[d], fan = { i: 13, m: 1, r: -11 }[d] * spread * sp;
            const abd = (fan * (1 - aAvg) + conv * aAvg) * D2R;
            const mcp = (rest[0] * relax * (1 - a[0]) + 90 * a[0]) * D2R;
            const pip = (rest[1] * relax * (1 - a[1]) + 105 * a[1]) * D2R;
            const dipOwn = (rest[2] * relax * (1 - a[2]) + 80 * a[2]) * D2R, dip = mmLerp(dipOwn, Math.min(dipOwn, pip * 0.67) + Math.max(0, dipOwn - pip * 0.67) * 0.3, 0.85);
            const cup = d === 'r' ? 0.035 * aAvg : 0;
            let p = H(palmL + B.f, knuckleS[d], -0.02 + cup);
            let dir = mmN3(mmV(mmV([0, 0, 0], F, Math.cos(abd)), S, Math.sin(abd))), nb = N.slice();
            const pts = [p], lens = B.p.map(v => v / MM_HAND_LEN * kF);
            [mcp, pip, dip].forEach((th, j) => {
                const c = Math.cos(th), s2 = Math.sin(th), d2 = mmV(mmV([0, 0, 0], dir, c), nb, s2), n2 = mmV(mmV([0, 0, 0], nb, c), dir, -s2);
                dir = mmN3(d2);
                nb = mmN3(n2);
                p = mmV(p, dir, lens[j] * u);
                pts.push(p);
            });
            fingers.push({ d, pts, w: u * fwR * (d === 'm' ? 1 : 0.96), aAvg, tipFront: pts[3][2] - pts[0][2] });
        }
        const T = MM_HAND_MM.t, at = CU.t, tAvg = (at[0] + at[1] + at[2]) / 3, kT = mmLerp(1, 0.9, toon);
        const TH_OPEN = [[0.55, 0.62, 0.42], [0.78, 0.5, 0.2], [0.88, 0.36, 0.08]], TH_SHUT = [[0.78, 0.0, 0.62], [0.42, -0.86, 0.2], [0.12, -0.96, -0.2]];
        const TH_LEN = [T.mc * 0.72, T.p[0], T.p[1]];
        let tp = H(0.1, 0.11, 0.035);
        const tpts = [tp];
        for (let j = 0; j < 3; j++) {
            const k = mmSmooth(at[j]), o3 = TH_OPEN[j], c3 = TH_SHUT[j], rl = j ? 0.15 * relax * (1 - k) : 0;
            const v = mmN3([mmLerp(o3[0], c3[0], k) - rl, mmLerp(o3[1], c3[1], k), mmLerp(o3[2], c3[2], k) + rl]);
            const dir = mmN3(mmV(mmV(mmV([0, 0, 0], F, v[0]), S, v[1]), N, v[2]));
            tp = mmV(tp, dir, TH_LEN[j] / MM_HAND_LEN * kT * u);
            tpts.push(tp);
        }
        const tw = u * fwR * 1.1;
        const PP = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2, c = Math.cos(a), s2 = Math.sin(a);
            PP.push(H(0.03, c * 0.115, s2 * 0.055));
            PP.push(H(palmL * 0.55, c * 0.17 + 0.01, s2 * 0.07));
            PP.push(H(palmL - 0.015, (c > 0 ? c * (0.16 + fwR * 0.5) : c * (0.13 + fwR * 0.5)) + 0.0, s2 * 0.065 + 0.01));
        }
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            PP.push(H(0.16 + Math.cos(a) * 0.07, 0.12 + Math.sin(a) * 0.05, 0.05));
        }
        const hull = (P) => {
            const Q = P.map(p => [p[0], p[1]]).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
            const cr = (o2, a, b) => (a[0] - o2[0]) * (b[1] - o2[1]) - (a[1] - o2[1]) * (b[0] - o2[0]), lo = [], up = [];
            for (const p of Q) {
                while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0)
                    lo.pop();
                lo.push(p);
            }
            for (let i = Q.length - 1; i >= 0; i--) {
                const p = Q[i];
                while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0)
                    up.pop();
                up.push(p);
            }
            return lo.slice(0, -1).concat(up.slice(0, -1));
        };
        const palm = hull(PP);
        const tubePts = (P) => {
            const Q = P.map(p => [p[0], p[1]]);
            if (noodle >= 0.999)
                return Q;
            const k = 0.18 * (1 - noodle), J = [Q[0]];
            for (let i = 0; i < Q.length - 1; i++) {
                const A = Q[i], B2 = Q[i + 1];
                if (i > 0)
                    J.push([mmLerp(A[0], B2[0], k), mmLerp(A[1], B2[1], k)]);
                if (i < Q.length - 2)
                    J.push([mmLerp(A[0], B2[0], 1 - k), mmLerp(A[1], B2[1], 1 - k)]);
                J.push(B2);
            }
            return J;
        };
        const front = (tipFront) => tipFront > u * 0.06;
        const thumbF = tpts[3][2] - tpts[0][2], thumbFront = front(thumbF) || (tAvg > 0.5 && N[2] > -0.2);
        const back = fingers.filter(F2 => !front(F2.tipFront)).sort((a, b) => a.pts[2][2] - b.pts[2][2]);
        const fore = fingers.filter(F2 => front(F2.tipFront)).sort((a, b) => a.pts[2][2] - b.pts[2][2]);
        const tube = (P, w, c, l) => { g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); mmTrace(g, P, false); g.strokeStyle = c; g.lineWidth = w + (l || 0); g.stroke(); };
        let heldDone = !o.held;
        const doHeld = () => { if (!heldDone) {
            heldDone = true;
            o.held(g);
        } };
        if (!thumbFront)
            mmTube(g, tubePts(tpts.slice(1)), tw, col, lw);
        for (const F2 of back)
            mmTube(g, tubePts(F2.pts), F2.w, col, lw);
        if (N[2] < 0)
            doHeld();
        const mergeThumb = thumbFront && tAvg <= 0.5;
        g.beginPath();
        mmTrace(g, palm, true);
        g.lineJoin = 'round';
        g.lineWidth = lw * 2;
        g.strokeStyle = MM.ink;
        g.stroke();
        if (mergeThumb)
            tube(tubePts(tpts), tw, MM.ink, 2 * lw);
        g.beginPath();
        mmTrace(g, palm, true);
        g.fillStyle = col;
        g.fill();
        if (mergeThumb)
            tube(tubePts(tpts), tw, col, 0);
        doHeld();
        for (const F2 of fore)
            mmTube(g, tubePts(F2.pts), F2.w, col, lw);
        if (thumbFront && !mergeThumb)
            mmTube(g, tubePts(tpts.slice(1)), tw, col, lw);
    }
    const MK_SIDE = {
        head: ['mkRed', 'mkTeal'], hood: ['mkRed', 'mkTeal'], lining: ['mkMaroon', 'mkNavy'], torso: ['mkTeal', 'mkRed'],
        arm: ['mkRed', 'mkTeal'], hand: ['mkTeal', 'mkRed'], leg: ['mkRed', 'mkTeal'], shoe: ['mkTeal', 'mkRed'],
    };
    function mkCol(part, side) { return MM[MK_SIDE[part][side === 'R' ? 0 : 1]]; }
    const MK_POSE = {
        rest: { R: [0.2, 2.3, 0.12], L: [0.2, 2.3, 0.12] },
        hips: { R: [0.62, 1.15, -0.2, { fist: 1, elbowOut: 1 }], L: [0.62, 1.15, -0.2, { fist: 1, elbowOut: 1 }] },
        point: { R: [0.2, -0.35, 2.1, { point: 1 }], L: [0.3, 1.85, 0.1] },
        pointUp: { R: [0.35, -2.1, 0.6, { point: 1 }], L: [0.3, 1.85, 0.1] },
        wag: { R: [0.1, -0.45, 2.0, { point: 1, front: 1 }], L: [0.2, 2.3, 0.12] },
        shrug: { R: [0.95, 0.35, 0.55, { spread: 1.4 }], L: [0.95, 0.35, 0.55, { spread: 1.4 }] },
        armsUp: { R: [1.15, -2.45, 0.1, { spread: 1.5 }], L: [1.15, -2.45, 0.1, { spread: 1.5 }] },
        coverEyes: { R: [-0.5, -1.85, 1.15, { front: 1, spread: 0.7 }], L: [-0.5, -1.85, 1.15, { front: 1, spread: 0.7 }] },
        hug: { R: [-0.75, 0.75, 1.25, { front: 1 }], L: [-0.75, 0.75, 1.25, { front: 1 }] },
        hold: { R: [-0.35, 0.9, 1.5, { front: 1 }], L: [-0.35, 0.9, 1.5, { front: 1 }] },
        cup: { R: [-0.15, 0.55, 1.4, { front: 1, spread: 0.6 }], L: [0.3, 1.85, 0.1] },
        reachBack: { R: [-0.2, -1.1, -0.9, { behind: 1 }], L: [0.3, 1.85, 0.1] },
        string: { R: [0.2, -2.25, 0.3, { fist: 1 }], L: [0.4, 1.6, 0.2] },
        climb: { R: [0.05, -2.2, 0.5, { fist: 0.7 }], L: [0.05, -1.2, 0.7, { fist: 0.7 }] },
        shout: { R: [-0.2, -0.75, 1.05, { front: 1, spread: 0.5 }], L: [-0.2, -0.75, 1.05, { front: 1, spread: 0.5 }] },
        fists: { R: [0.4, 1.5, 0.3, { fist: 1 }], L: [0.4, 1.5, 0.3, { fist: 1 }] },
        knock: { R: [0.25, 0.1, 2.0, { fist: 1 }], L: [0.3, 1.85, 0.1] },
        shh: { R: [-0.9, -1.15, 1.2, { front: 1, fist: 0.8 }], L: [0.3, 1.85, 0.1] },
        flop: { R: [0.9, 0.4, 0.8], L: [0.9, 0.4, 0.8] },
        crayon: { R: [-0.1, 1.6, 1.6, { front: 1, fist: 0.8 }], L: [0.2, 1.6, 1.4, { front: 1 }] },
        poster: { R: [0.35, -0.65, 1.55, { front: 1 }], L: [0.35, -0.65, 1.55, { front: 1 }] },
        wave: { R: [0.9, -1.7, 0.4, { spread: 1.4 }], L: [0.3, 1.85, 0.1] },
        think: { R: [-0.55, -0.55, 1.05, { front: 1, fist: 0.6 }], L: [-0.4, 1.05, 0.7, { front: 1 }] },
        gumball: { R: [-0.2, 0.9, 1.6, { front: 1, spread: 0.5 }], L: [0.3, 1.85, 0.1] },
    };
    function mkPose(name) { return MK_POSE[name] || MK_POSE.rest; }
    function mkPoseMix(a, b, k) {
        const A = typeof a === 'string' ? mkPose(a) : a, B = typeof b === 'string' ? mkPose(b) : b, out = {};
        for (const s of ['R', 'L']) {
            const pa = A[s], pb = B[s], oa = pa[3] || {}, ob = pb[3] || {};
            const o = {};
            for (const key of new Set([...Object.keys(oa), ...Object.keys(ob)]))
                o[key] = mmLerp(oa[key] || 0, ob[key] || 0, k);
            out[s] = [mmLerp(pa[0], pb[0], k), mmLerp(pa[1], pb[1], k), mmLerp(pa[2], pb[2], k), o];
        }
        return out;
    }
    function mookDraw(g, C) {
        const h = C.h, R = h / 8.9, yaw = C.yaw === undefined ? -0.12 : C.yaw, t = C.t || 0, bk = mmBoil(t) + (C.seed | 0) * 17;
        const lw = Math.max(1.6, R * 0.085) * (C.lw || 1), amp = Math.max(0.35, R * 0.022) * (C.wob === undefined ? 1 : C.wob);
        const sx = C.sx || 1, sy = C.sy || 1, lean = C.lean || 0;
        const hyaw = yaw + (C.headTurn || 0);
        g.save();
        g.translate(C.x, C.y);
        g.rotate(lean);
        g.scale(sx, sy);
        const walk = C.walk, legMode = C.legs || 'stand';
        let bob = (C.bob || 0);
        const hipY = -4.2 * R, hipX = 0.46 * R;
        const foot = { R: [-hipX, 0, 0.05 * R], L: [hipX, 0, 0.05 * R] };
        if (walk && walk.amt) {
            const ph = walk.ph * Math.PI * 2, st = (walk.stride || 0.9) * R * walk.amt;
            for (const [s, off] of [['R', 0], ['L', Math.PI]]) {
                const a = ph + off;
                foot[s][2] = Math.cos(a) * st;
                foot[s][1] = -Math.max(0, Math.sin(a)) * R * 0.55 * walk.amt;
            }
            bob += -Math.abs(Math.sin(ph)) * R * 0.18 * walk.amt;
        }
        if (legMode === 'crouch') {
            bob += 1.2 * R;
            foot.R[2] = 0.35 * R;
            foot.L[2] = 0.35 * R;
            foot.R[0] -= 0.25 * R;
            foot.L[0] += 0.25 * R;
        }
        if (legMode === 'kneel') {
            bob += 2.3 * R;
        }
        if (legMode === 'sit') {
            bob += 2.0 * R;
            foot.R = [-hipX, 0, 2.6 * R];
            foot.L = [hipX, 0, 2.6 * R];
        }
        if (legMode === 'dangle') {
            bob += 3.9 * R;
            foot.R = [-hipX - 0.1 * R, 0.4 * R, 1.6 * R];
            foot.L = [hipX + 0.1 * R, 0.4 * R, 1.7 * R];
        }
        if (legMode === 'float') {
            foot.R = [-hipX - 0.2 * R, -0.1 * R, -0.3 * R];
            foot.L = [hipX + 0.35 * R, -0.45 * R, 0.25 * R];
        }
        if (legMode === 'kick') {
            const k = Math.sin(t * 9);
            foot.R = [-hipX - 0.4 * R, -0.4 * R + k * 0.2 * R, 0.6 * R * k];
            foot.L = [hipX + 0.4 * R, -0.5 * R - k * 0.2 * R, -0.6 * R * k];
        }
        C.__bob = bob;
        const legs = [];
        for (const s of ['R', 'L']) {
            const X = s === 'R' ? -hipX : hipX;
            const hip = [X, hipY + bob, 0], F = [foot[s][0], foot[s][1], foot[s][2]];
            let E;
            if (legMode === 'kneel') {
                E = { E: [X, -0.1 * R, 0.4 * R], H: [X, -0.2 * R, -1.6 * R] };
            }
            else
                E = mmIK(hip, F, 2.1 * R, 2.05 * R, [0, 0, 1]);
            const [px0, d0] = mmProj(hip[0], hip[2], yaw), [px1] = mmProj(E.E[0], E.E[2], yaw), [px2, d2] = mmProj(E.H[0], E.H[2], yaw);
            legs.push({ s, d: d0 + d2 * 0.5, pts: [[px0, hip[1]], [px1, E.E[1]], [px2, E.H[1]]], ank: [px2, E.H[1]], X });
        }
        legs.sort((a, b) => a.d - b.d);
        const drawLeg = (L) => {
            mmTube(g, L.pts, 0.4 * R, mkCol('leg', L.s), lw, { amp, seed: 11 + (L.s === 'R' ? 1 : 2), bk });
            const fwd = Math.sin(yaw), side = L.s === 'R' ? -1 : 1, ax = L.ank[0], ay = L.ank[1];
            const toe = fwd * 0.62 * R + side * 0.12 * R * Math.cos(yaw), heel = -fwd * 0.3 * R;
            const w = 0.34 * R + 0.26 * R * Math.abs(Math.cos(yaw));
            const P = [[ax + heel - (1 - Math.abs(fwd)) * w * 0.55 * side * 0 - w * 0.5 * (1 - Math.abs(fwd)), ay - 0.2 * R], [ax + toe + side * w * 0.35 * (1 - Math.abs(fwd)), ay - 0.12 * R],
                [ax + toe + side * w * 0.45 * (1 - Math.abs(fwd)) + fwd * 0.12 * R, ay + 0.12 * R], [ax + heel - w * 0.5 * (1 - Math.abs(fwd)), ay + 0.14 * R]];
            mmInk(g, P, { fill: mkCol('shoe', L.s), lw, amp: amp * 0.6, seed: 21 + (L.s === 'R' ? 1 : 2), bk, poly: false });
        };
        const pose = typeof C.pose === 'object' && C.pose ? C.pose : mkPose(C.pose || 'rest');
        const shY = -6.2 * R + bob, shX = 1.0 * R;
        const arms = [];
        for (const s of ['R', 'L']) {
            const out = s === 'R' ? -1 : 1, tg = pose[s], o = tg[3] || {};
            let hx = tg[0], hy = tg[1], hz = tg[2];
            if (walk && walk.amt && C.pose === undefined) {
                hz += Math.cos(walk.ph * Math.PI * 2 + (s === 'R' ? Math.PI : 0)) * 0.7 * walk.amt;
            }
            const S = [out * shX, shY, 0];
            const H = [S[0] + out * hx * R, S[1] + hy * R, hz * R];
            const pole = o.elbowOut ? [out * 1, 0.2, -0.6] : [out * 0.45, 0.2, -1];
            const k = mmIK(S, H, 1.3 * R, 1.25 * R, pole);
            const [p0, d0] = mmProj(S[0], S[2], yaw), [p1] = mmProj(k.E[0], k.E[2], yaw), [p2, d2] = mmProj(k.H[0], k.H[2], yaw);
            const hf = mmHandFrame(k.E, k.H, out, s), pv = (v) => { const q = mmProj(v[0], v[2], yaw); return [q[0], v[1], q[1]]; };
            arms.push({ s, o, d: d0 * 0.6 + d2 * 0.4, pts: [[p0, S[1]], [p1, k.E[1]], [p2, k.H[1]]], frame: { F: pv(hf.F), S: pv(hf.S), N: pv(hf.N) },
                front: (o.front || 0) > 0.5 || d2 > 1.2 * R, behind: (o.behind || 0) > 0.5 });
        }
        const drawArm = (A) => {
            mmTube(g, A.pts, 0.46 * R, mkCol('arm', A.s), lw, { amp, seed: 31 + (A.s === 'R' ? 1 : 2), bk });
            const [a, b] = [A.pts[1], A.pts[2]];
            const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
            mmHand(g, b[0], b[1], ang, 0.95 * R, mkCol('hand', A.s), lw * 0.9, { toon: 0.85, fist: A.o.fist || 0, spread: A.o.spread === undefined ? 0.8 : A.o.spread, flip: A.s === 'R', frame: A.frame, point: A.o.point || 0, mask: A.o.mask, curls: A.o.curls });
        };
        const Y = (v) => v * R + bob;
        const prof = [[-6.35, 0.92], [-6.0, 1.02], [-5.2, 1.12], [-4.4, 1.24], [-3.85, 1.34]];
        const ca = Math.abs(Math.cos(yaw)), sa = Math.abs(Math.sin(yaw));
        const halfW = (a) => Math.sqrt(a * a * ca * ca + (0.78 * a) * (0.78 * a) * sa * sa) * R;
        const tL = [], tR = [];
        for (const [yy, a] of prof) {
            tL.push([-halfW(a), Y(yy)]);
            tR.push([halfW(a), Y(yy)]);
        }
        const hemY = Y(-3.85);
        const torso = [...tL.slice(0, -1), [-halfW(1.34) * 0.98, hemY], [-halfW(1.34) * 0.3, hemY + 0.12 * R], [halfW(1.34) * 0.3, hemY + 0.12 * R], [halfW(1.34) * 0.98, hemY], ...tR.slice(0, -1).reverse()];
        const ts = mmSeamAng(yaw), torsoSeam = [[Math.sin(ts) * 0.78 * 0.92 * R, Y(-6.8)]];
        for (const [yy, a] of prof)
            torsoSeam.push([Math.sin(ts) * 0.78 * a * R, Y(yy)]);
        torsoSeam.push([Math.sin(ts) * 0.78 * 1.34 * R, hemY + 0.5 * R]);
        const drawTorso = () => {
            const [cL, cR] = mmPair(yaw, mkCol('torso', 'R'), mkCol('torso', 'L'));
            mmSplit(g, torso, torsoSeam, cL, cR, { lw, amp, seed: 41, bk });
            const front = Math.cos(yaw);
            if (front > 0.12) {
                g.save();
                g.globalAlpha = mmSeg(front, 0.12, 0.4);
                mmInk(g, torsoSeam.slice(1, -1), { closed: false, lw: lw * 0.75, amp: amp * 0.6, seed: 43, bk });
                const pw = 0.62 * R * front, px = Math.sin(yaw) * 0.78 * 1.15 * R;
                mmInk(g, [[px - pw, Y(-4.95)], [px + pw, Y(-4.95)], [px + pw * 1.04, Y(-4.2)], [px - pw * 1.04, Y(-4.2)]], { lw: lw * 0.75, amp: amp * 0.5, seed: 44, bk });
                g.restore();
            }
        };
        const hood = C.hood || {};
        const drawPouch = (pass) => {
            const [px, pd] = mmProj(0, -0.72 * R, yaw), fat = hood.mush ? 1 + 0.16 * hood.mush : 1;
            const cx = px, cy = Y(-6.25), rx = (0.5 + 0.22 * sa) * R * fat, ry = 0.46 * R * fat;
            const [cL, cR] = mmPair(yaw, mkCol('hood', 'R'), mkCol('hood', 'L'));
            const P = mmCirclePts(cx, cy - 0.15 * R, rx, ry, 18, 0, 0.03, 51);
            const seam = [[cx + Math.sin(mmSeamAng(yaw)) * rx * 0.2, cy - 2 * R], [cx + Math.sin(mmSeamAng(yaw)) * rx * 0.2, cy + 2 * R]];
            mmSplit(g, P, seam, cL, cR, { lw, amp, seed: 52, bk });
            return { cx, cy: cy - 0.15 * R, rx, ry, d: pd };
        };
        const drawCowl = () => {
            const cy = Y(-6.5), rx = (1.3 - 0.2 * sa) * R, ry = 0.5 * R;
            const hs = mmSeamAng(yaw), sx_ = Math.sin(hs);
            const [cL, cR] = mmPair(yaw, mkCol('hood', 'R'), mkCol('hood', 'L'));
            const roll = mmCirclePts(sx_ * 0.2 * R, cy, rx, ry, 20, 0, 0.03, 61);
            const seam = [[sx_ * 0.95 * R, cy - R], [sx_ * 0.95 * R, cy + R]];
            mmSplit(g, roll, seam, cL, cR, { lw, amp, seed: 62, bk });
            if (Math.cos(yaw) > -0.2) {
                const [lL, lR] = mmPair(yaw, mkCol('lining', 'R'), mkCol('lining', 'L'));
                const band = mmCirclePts(sx_ * 0.5 * R, cy - 0.34 * R, rx * 0.74, ry * 0.62, 16, 0, 0.02, 63);
                mmSplit(g, band, seam, lL, lR, { lw: lw * 0.8, amp: amp * 0.7, seed: 64, bk });
            }
            if (Math.cos(yaw) > 0.05) {
                g.save();
                g.globalAlpha = mmSeg(Math.cos(yaw), 0.05, 0.35);
                for (const side of [-1, 1]) {
                    const [px] = mmProj(side * 0.36 * R, 0.9 * R, yaw);
                    const sw = (C.walk && C.walk.amt ? Math.sin(C.walk.ph * Math.PI * 2 + side) * 0.08 * R : 0);
                    const top = [px, cy + 0.2 * R], bot = [px + sw + side * 0.04 * R, cy + 1.05 * R];
                    mmInk(g, [top, [mmLerp(top[0], bot[0], 0.5) + side * 0.03 * R, mmLerp(top[1], bot[1], 0.5)], bot], { closed: false, lw: lw * 0.65, amp: amp * 0.5, seed: 65 + side, bk });
                    g.beginPath();
                    g.arc(bot[0], bot[1] + 0.09 * R, 0.09 * R, 0, Math.PI * 2);
                    g.lineWidth = lw * 0.6;
                    g.strokeStyle = MM.ink;
                    g.stroke();
                }
                g.restore();
            }
        };
        const head = () => mookHead(g, C, R, hyaw, Y(-7.85), lw, amp, bk);
        const farArm = arms.filter(A => A.behind || (A.d < -0.25 * R && !A.front));
        const midArm = arms.filter(A => !A.behind && !(A.d < -0.25 * R && !A.front) && !A.front);
        const frontArm = arms.filter(A => A.front && !A.behind);
        const pouchBehind = Math.cos(yaw) > -0.35;
        if (pouchBehind)
            C.__pouch = drawPouch('back');
        if (hood.mush && pouchBehind)
            mookHoodMush(g, C, R, yaw, lw, amp, bk, 'back');
        for (const A of farArm)
            drawArm(A);
        drawLeg(legs[0]);
        drawLeg(legs[1]);
        drawTorso();
        if (!pouchBehind) {
            drawCowl();
            C.__pouch = drawPouch('front');
            if (hood.mush)
                mookHoodMush(g, C, R, yaw, lw, amp, bk, 'front');
        }
        else
            drawCowl();
        for (const A of midArm)
            drawArm(A);
        head();
        if (hood.mush && pouchBehind)
            mookHoodMush(g, C, R, yaw, lw, amp, bk, 'over');
        for (const A of frontArm)
            drawArm(A);
        g.restore();
        return { R, headX: C.x, headY: C.y + Y(-7.85) * sy, antTip: C.__antTip ? [C.x + C.__antTip[0] * sx, C.y + C.__antTip[1] * sy] : null };
    }
    function mookHead(g, C, R, yaw, hy, lw, amp, bk) {
        const t = C.t || 0, tilt = C.headTilt || 0;
        g.save();
        g.translate(0, hy);
        g.rotate(tilt);
        const Pc = mmCirclePts(0, 0, R, R * 1.0, 28, 0, 0.025, 71 + (C.seed | 0));
        const front = Math.cos(yaw) >= 0, ps = mmSeamAng(yaw);
        const jut = (yaw > 0 ? 1 : -1) * 0.6 * mmSmooth(Math.abs(Math.sin(yaw)) / 0.1);
        const seam = [];
        const sv = [1.3, 1.0, 0.8, 0.55, 0.3, 0.04, -0.2, -0.3, -0.42, -0.58, -0.75, -0.92, -1.0, -1.3];
        for (const v of sv) {
            const vv = mmClamp(v, -1, 1), rho = Math.sqrt(Math.max(0, 1 - vv * vv));
            let phi = 0, rr = 1;
            if (front && v === -0.2) {
                phi = jut;
                rr = 1.1;
            }
            seam.push([R * rho * rr * Math.sin(ps + phi) + (v > 0.95 ? R * 0.05 : 0), -R * v]);
        }
        const tip = seam[6];
        let outline = Pc;
        if (front && Math.hypot(tip[0], tip[1]) > R * 0.96) {
            const ang = Math.atan2(tip[1], tip[0]);
            outline = Pc.map(p => {
                const a = Math.atan2(p[1], p[0]);
                let da = Math.abs(((a - ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
                const k = Math.max(0, 1 - da / 0.28);
                const r = Math.hypot(p[0], p[1]) + k * (Math.hypot(tip[0], tip[1]) - R * 0.97);
                return [Math.cos(a) * r, Math.sin(a) * r];
            });
        }
        const [cL, cR] = mmPair(yaw, mkCol('head', 'R'), mkCol('head', 'L'));
        const sprigs = [0.16, 0.38, 0.6].map((phi, i) => {
            const a = phi + yaw, v = 0.93, rho = Math.sqrt(1 - v * v);
            return { x: R * rho * Math.sin(a) + R * 0.02, y: -R * v, d: Math.cos(a), i };
        });
        const drawSprig = (s) => {
            const lean = 0.25 + s.i * 0.18 + Math.sin(yaw) * 0.25 + (C.sprigWave ? Math.sin(t * 13 + s.i) * 0.2 : 0);
            const L = R * (0.42 + 0.05 * (s.i === 1));
            const P = [[s.x, s.y + 0.05 * R], [s.x + Math.sin(lean) * L * 0.5, s.y - L * 0.55], [s.x + Math.sin(lean) * L * 1.05 + 0.05 * R, s.y - L]];
            mmInk(g, P, { closed: false, lw: lw * 0.9, ink: MM.mkSprig, amp: amp * 0.4, seed: 81 + s.i, bk });
        };
        for (const s of sprigs)
            if (s.d < 0)
                drawSprig(s);
        mmSplit(g, outline, seam, cL, cR, { lw, amp, seed: 72 + (C.seed | 0), bk, seamLw: lw * 0.9 });
        for (const s of sprigs)
            if (s.d >= 0)
                drawSprig(s);
        if (front)
            mookFace(g, C, R, yaw, outline, seam, lw, amp, bk, t);
        g.restore();
    }
    function mookFace(g, C, R, yaw, outline, seam, lw, amp, bk, t) {
        const E = C.eyes || {}, M = C.mouth || {};
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor((t + (C.seed | 0) * 1.7) / 3.7);
            const bt = bi * 3.7 + mmH2(bi, 9 + (C.seed | 0)) * 2.4 - (C.seed | 0) * 1.7;
            blink = (t >= bt && t < bt + 0.12) ? 1 : 0;
        }
        else
            blink = C.blink;
        g.save();
        g.beginPath();
        mmTrace(g, outline, true);
        g.clip();
        const eyes = [{ side: 'R', phi: -0.55, rim: MM.mkNavy, r: 0.37 }, { side: 'L', phi: 0.55, rim: MM.mkRed, r: 0.37 }];
        for (const e of eyes) {
            const a = e.phi + yaw, v = 0.3, rho = Math.sqrt(1 - v * v), vis = Math.cos(a);
            if (vis < 0.02)
                continue;
            const ex = R * rho * Math.sin(a), ey = -R * v - (e.side === 'R' ? 0.02 * R : 0);
            const wide = 1 + 0.14 * (E.wide || 0), rr = e.r * R * wide;
            const rx = rr * Math.max(0.22, Math.pow(vis, 0.8)), ry = rr * (1 - 0.72 * (E.squint || 0));
            const lid = mmC01(Math.max(E.lid || 0, blink)), happy = E.happy || 0;
            if (happy > 0.5) {
                mmInk(g, [[ex - rx, ey + ry * 0.2], [ex, ey - ry * 0.55], [ex + rx, ey + ry * 0.2]], { closed: false, lw: lw * 1.1, amp: amp * 0.4, seed: 91, bk });
                continue;
            }
            const P = mmCirclePts(ex, ey, rx, ry, 16, 0, 0.02, 92 + (e.side === 'R' ? 1 : 2));
            mmInk(g, P, { fill: MM.white, amp: amp * 0.5, seed: 93, bk });
            const lk = E.look || [0, 0], pr = R * 0.075 * (E.pupil || 1);
            const pxx = ex + lk[0] * rx * 0.5 + Math.sin(yaw) * rx * 0.25, pyy = ey + lk[1] * ry * 0.45;
            if (lid < 0.85)
                mmDot(g, pxx, pyy, pr, e.rim);
            if (lid > 0.02 || E.tilt) {
                const tiltK = (E.tilt || 0) * (e.side === 'R' ? 1 : -1) * 0.5;
                const ly = ey - ry + 2 * ry * lid;
                g.save();
                g.beginPath();
                mmTrace(g, P, true);
                g.clip();
                g.beginPath();
                g.moveTo(ex - rx * 1.3, ly - rx * 1.3 * tiltK - 2 * ry);
                g.lineTo(ex + rx * 1.3, ly + rx * 1.3 * tiltK - 2 * ry);
                g.lineTo(ex + rx * 1.3, ly + rx * 1.3 * tiltK);
                g.lineTo(ex - rx * 1.3, ly - rx * 1.3 * tiltK);
                g.closePath();
                g.fillStyle = mkCol('head', e.side);
                g.fill();
                g.beginPath();
                g.moveTo(ex - rx * 1.3, ly - rx * 1.3 * tiltK);
                g.lineTo(ex + rx * 1.3, ly + rx * 1.3 * tiltK);
                g.lineWidth = lw * 0.9;
                g.strokeStyle = MM.ink;
                g.stroke();
                g.restore();
            }
            mmInk(g, P, { lw: lw * 1.05, ink: e.rim, amp: amp * 0.5, seed: 93, bk });
        }
        const vm = -0.56, rho = Math.sqrt(1 - vm * vm), am = yaw, vis = Math.cos(am);
        if (vis > 0.08) {
            const mx = R * rho * Math.sin(am) + (C.mouthDX || 0) * R, my = R * 0.56;
            const open = mmC01(M.open || 0), shape = M.shape || 'talk', mw = R * (M.w || 1) * 0.3 * Math.max(0.35, vis);
            if (shape === 'smile' && open < 0.15) {
                mmInk(g, [[mx - mw * 1.2, my - 0.06 * R], [mx, my + 0.14 * R], [mx + mw * 1.2, my - 0.06 * R]], { closed: false, lw: lw * 1.05, amp: amp * 0.5, seed: 95, bk });
            }
            else if (shape === 'frown' && open < 0.15) {
                mmInk(g, [[mx - mw * 1.1, my + 0.1 * R], [mx, my - 0.06 * R], [mx + mw * 1.1, my + 0.1 * R]], { closed: false, lw: lw * 1.05, amp: amp * 0.5, seed: 95, bk });
            }
            else if (open < 0.08) {
                mmInk(g, [[mx - mw, my], [mx + mw, my + 0.01 * R]], { closed: false, lw: lw * 1.05, amp: amp * 0.4, seed: 95, bk });
            }
            else {
                const grin = shape === 'grin' || shape === 'smile' ? 1 : 0, o = shape === 'o' ? 1 : 0, shout = shape === 'shout' ? 1 : 0;
                const w = mw * (1.15 + 0.5 * grin + 0.35 * shout - 0.35 * o), hh = R * (0.07 + open * (0.33 + 0.18 * shout));
                const P = grin ? [[mx - w, my - hh * 0.3], [mx, my - hh * 0.1], [mx + w, my - hh * 0.3], [mx + w * 0.6, my + hh * 0.7], [mx, my + hh], [mx - w * 0.6, my + hh * 0.7]]
                    : mmCirclePts(mx, my + hh * 0.2, w, hh, 12, 0, 0.03, 96);
                mmInk(g, P, { fill: MM.mouth, amp: amp * 0.4, seed: 97, bk, poly: false });
                g.save();
                g.beginPath();
                mmTrace(g, P, true);
                g.clip();
                mmDot(g, mx, my + hh * 1.05, Math.max(w, hh) * 0.62, MM.tongue);
                g.restore();
                mmInk(g, P, { lw: lw * 1.0, amp: amp * 0.4, seed: 97, bk, poly: false });
            }
        }
        g.restore();
    }
    function mookHoodMush(g, C, R, yaw, lw, amp, bk, pass) {
        const H = C.hood, P = C.__pouch;
        if (!P)
            return;
        const t = C.t || 0;
        if (pass !== 'back' && pass !== 'front')
            return;
        const bob = C.__bob !== undefined ? C.__bob : (C.bob || 0);
        if (H.peek) {
            const k = mmC01(Math.abs(H.peek)), side = H.peek > 0 ? 1 : -1;
            const D = 0.6 * R, cx = P.cx + side * 0.92 * R * Math.abs(Math.cos(yaw)), cy = -7.3 * R + bob + (1 - k) * 1.1 * R;
            g.save();
            g.beginPath();
            g.rect(cx - 3 * R, cy - 3 * R, 6 * R, (-6.75 * R + bob) - (cy - 3 * R));
            g.clip();
            const dome = mmCirclePts(cx, cy, D, D, 16, 0, 0.02, 104);
            mmInk(g, dome, { fill: '#dfeefa', amp: amp * 0.5, seed: 105, bk });
            mmInk(g, mmCirclePts(cx + side * 0.08 * D, cy + 0.05 * D, 0.74 * D, 0.74 * D, 16, 0, 0.02, 106), { fill: MM.muFace, lw: lw * 0.7, amp: amp * 0.4, seed: 107, bk });
            const lk = H.look || [side * 0.6, 0.1], ex1 = cx - 0.24 * D, ex2 = cx + 0.3 * D, ey = cy - 0.08 * D;
            mmInk(g, mmCirclePts(ex1, ey, 0.24 * D, 0.24 * D, 12, 0, 0, 108), { fill: MM.white, lw: lw * 0.7 });
            mmInk(g, mmCirclePts(ex2, ey + 0.03 * D, 0.16 * D, 0.16 * D, 12, 0, 0, 109), { fill: MM.white, lw: lw * 0.7 });
            mmDot(g, ex1 + lk[0] * 0.1 * D, ey + lk[1] * 0.1 * D, 0.09 * D, MM.ink);
            mmDot(g, ex2 + lk[0] * 0.07 * D, ey + 0.05 * D + lk[1] * 0.07 * D, 0.065 * D, MM.ink);
            g.save();
            g.beginPath();
            g.arc(ex2, ey + 0.03 * D, 0.16 * D, 0, Math.PI * 2);
            g.clip();
            g.fillStyle = MM.muEyePink;
            g.fillRect(ex2 - D, ey - D, 2 * D, D * 0.98);
            g.restore();
            g.globalAlpha = 0.55;
            g.strokeStyle = MM.white;
            g.lineWidth = D * 0.1;
            g.beginPath();
            g.arc(cx, cy, 0.78 * D, -2.5, -1.9);
            g.stroke();
            g.globalAlpha = 1;
            mmInk(g, dome, { lw: lw * 0.9, amp: amp * 0.5, seed: 105, bk });
            if (H.shh) {
                const mk = [cx + side * 0.05 * D, cy + 0.55 * D - H.shh * 0.25 * D];
                mmTube(g, [[cx + side * 0.7 * D, cy + 1.3 * D], mk], 0.26 * D, MM.muRed, lw * 0.8);
                mmInk(g, mmCirclePts(mk[0], mk[1], 0.17 * D, 0.17 * D, 10, 0, 0, 110), { fill: MM.muBlue, lw: lw * 0.8 });
            }
            g.restore();
        }
        if (H.ant !== 0) {
            const wob = (H.wobble || 0) * Math.sin(t * 17), droop = H.droop || 0;
            let bx = P.cx + P.rx * 0.35, by = P.cy - P.ry * 0.8;
            if (H.peek) {
                const k = mmC01(Math.abs(H.peek)), side = H.peek > 0 ? 1 : -1;
                bx = mmLerp(bx, P.cx + side * 0.92 * R * Math.abs(Math.cos(yaw)) + 0.3 * R * side, k);
                by = mmLerp(by, -7.3 * R + bob - 0.55 * R, k);
            }
            const tipA = -1.25 + 0.35 * wob + 1.4 * droop;
            const L = R * (0.95 + 0.25 * (H.antUp || 0));
            const tip = [bx + Math.cos(tipA) * L, by + Math.sin(tipA) * L];
            mmInk(g, [[bx, by + 0.2 * R], [mmLerp(bx, tip[0], 0.5) + 0.08 * R, mmLerp(by, tip[1], 0.5)], tip], { closed: false, lw: lw * 0.9, amp: amp * 0.4, seed: 101, bk });
            mmInk(g, mmCirclePts(tip[0], tip[1], 0.2 * R, 0.2 * R, 10, 0, 0.03, 102), { fill: MM.muBlue, lw: lw * 0.9, amp: amp * 0.4, seed: 103, bk });
            C.__antTip = tip;
        }
    }
    const MU_SIDE = { suit: ['muBlue', 'muRed'], mitt: ['muRed', 'muBlue'], foot: ['muRed', 'muBlue'] };
    function muCol(part, side) { return MM[MU_SIDE[part][side === 'R' ? 0 : 1]]; }
    function mushDraw(g, C) {
        const h = C.h, D = h / 3.7, yaw = C.yaw || 0, t = C.t || 0, bk = mmBoil(t) + 7 + (C.seed | 0) * 13;
        const lw = Math.max(1.5, D * 0.075) * (C.lw || 1), amp = Math.max(0.35, D * 0.02);
        let sx = C.sx || 1, sy = C.sy || 1;
        const flat = C.flat || 0;
        if (flat >= 0.85)
            return mushPancake(g, C, D, lw, amp, bk, t);
        if (flat) {
            sy = mmLerp(sy, 0.16, flat);
            sx = mmLerp(sx, 2.3, flat);
        }
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(sx, sy);
        const walk = C.walk;
        let bob = 0, footLift = [0, 0];
        if (walk && walk.amt) {
            const ph = walk.ph * Math.PI * 2;
            bob = -Math.abs(Math.sin(ph)) * D * 0.18 * walk.amt;
            footLift = [Math.max(0, Math.sin(ph)) * D * 0.25 * walk.amt, Math.max(0, -Math.sin(ph)) * D * 0.25 * walk.amt];
        }
        bob -= (C.hop || 0) * D;
        const ca = Math.abs(Math.cos(yaw)), sa = Math.abs(Math.sin(yaw));
        const top = -1.66 * D + bob, hips = -0.52 * D + bob * 0.5;
        const legsM = [['R', -1], ['L', 1]].map(([s, out]) => {
            const [hx, d] = mmProj(out * 0.24 * D, 0, yaw), [fx, fd] = mmProj(out * 0.46 * D, 0.12 * D, yaw);
            const lift = s === 'R' ? footLift[0] : footLift[1];
            return { s, out, d: (d + fd) / 2, hip: [hx, hips - 0.1 * D], ank: [hx + (fx - hx) * 0.35, -0.2 * D - lift], foot: [fx + Math.sin(yaw) * 0.12 * D, -0.13 * D - lift] };
        }).sort((a, b) => a.d - b.d);
        const drawLegM = (L) => {
            mmTube(g, [L.hip, L.ank], 0.3 * D, muCol('suit', L.s), lw, { amp, seed: 113 + (L.s === 'R' ? 1 : 2), bk });
            const w = D * (0.4 + 0.1 * sa);
            mmInk(g, mmCirclePts(L.foot[0], L.foot[1], w, 0.15 * D, 14, 0, 0.03, 111), { fill: muCol('foot', L.s), lw, amp, seed: 112 + (L.s === 'R' ? 1 : 2), bk });
        };
        const hw = (a) => Math.sqrt(a * a * ca * ca + (0.8 * a) * (0.8 * a) * sa * sa) * D;
        const bot = hips;
        const suit = [[-hw(0.4), top], [-hw(0.44), top + 0.4 * D], [-hw(0.5), bot - 0.2 * D], [-hw(0.47), bot + 0.02 * D], [0, bot + 0.1 * D],
            [hw(0.47), bot + 0.02 * D], [hw(0.5), bot - 0.2 * D], [hw(0.44), top + 0.4 * D], [hw(0.4), top]];
        const ss = mmSeamAng(yaw), sxs = (a) => Math.sin(ss) * 0.8 * a * D;
        const seam = [[sxs(0.4), top - 0.6 * D], [sxs(0.44), top + 0.3 * D], [sxs(0.5), bot], [sxs(0.5), bot + 0.6 * D]];
        const armA = C.arms || {};
        const arms = [['R', -1], ['L', 1]].map(([s, out]) => {
            const [ang, len] = armA[s] || [1.25, 1];
            const [px, d] = mmProj(out * 0.4 * D, 0, yaw);
            const a = ang * out * Math.max(0.4, ca) + (walk && walk.amt ? Math.sin(walk.ph * Math.PI * 2 + (s === 'R' ? 0 : Math.PI)) * 0.3 * walk.amt : 0);
            const L = 0.55 * D * len;
            const base = [px, top + 0.3 * D], tip = [px + Math.sin(a) * L, base[1] + Math.cos(a) * L];
            return { s, d, base, tip, a };
        }).sort((a, b) => a.d - b.d);
        const drawArm = (A) => {
            mmTube(g, [A.base, [mmLerp(A.base[0], A.tip[0], 0.5), mmLerp(A.base[1], A.tip[1], 0.5) + 0.03 * D], A.tip], 0.28 * D, muCol('suit', A.s === 'R' ? 'R' : 'L'), lw, { amp, seed: 121 + (A.s === 'R' ? 1 : 2), bk });
            mmInk(g, mmCirclePts(A.tip[0], A.tip[1], 0.18 * D, 0.17 * D, 10, 0, 0.04, 123), { fill: muCol('mitt', A.s), lw, amp, seed: 124 + (A.s === 'R' ? 1 : 2), bk });
        };
        for (const A of arms)
            if (A.d < -0.2 * D)
                drawArm(A);
        for (const L of legsM)
            drawLegM(L);
        const [cL, cR] = mmPair(yaw, muCol('suit', 'R'), muCol('suit', 'L'));
        mmSplit(g, suit, seam, cL, cR, { lw, amp, seed: 131, bk });
        if (Math.cos(yaw) > 0.15) {
            const zx = Math.sin(yaw) * 0.8 * 0.42 * D;
            mmInk(g, [[zx, top + 0.3 * D], [zx + Math.sin(yaw) * 0.05 * D, bot - 0.08 * D]], { closed: false, lw: lw * 0.7, amp: amp * 0.5, seed: 132, bk });
            mmInk(g, [[zx - 0.12 * D, top + 0.06 * D], [zx + 0.12 * D, top + 0.06 * D], [zx, top + 0.32 * D]], { fill: MM.muYellow, lw: lw * 0.8, amp: amp * 0.4, seed: 133, bk });
        }
        for (const A of arms)
            if (A.d >= -0.2 * D)
                drawArm(A);
        const hc = [0, top - 0.86 * D];
        const ant = C.ant || {};
        const antPhi = 0.62, antA = antPhi + yaw, antX = hc[0] + Math.sin(antA) * 0.72 * D, antD = Math.cos(antA);
        const drawAnt = () => {
            const wob = (ant.wobble || 0) * Math.sin(t * 19) + 0.08 * Math.sin(t * 2.3 + 1), droop = ant.droop || 0;
            const bx = antX, by = hc[1] - 0.72 * D;
            const a = -1.35 + 0.35 * Math.sin(antA) + wob * 0.5 + droop * 1.5;
            const L = D * (0.72 + 0.2 * (ant.up || 0));
            const mid = [bx + Math.cos(a - 0.35) * L * 0.55, by + Math.sin(a - 0.35) * L * 0.55], tip = [bx + Math.cos(a) * L, by + Math.sin(a) * L];
            mmInk(g, mmCirclePts(bx, by + 0.02 * D, 0.13 * D, 0.08 * D, 8, 0, 0, 141), { fill: MM.muRed, lw: lw * 0.8 });
            mmInk(g, [[bx, by], mid, tip], { closed: false, lw: lw * 0.9, amp: amp * 0.4, seed: 142, bk });
            mmInk(g, mmCirclePts(tip[0], tip[1], 0.15 * D, 0.15 * D, 10, 0, 0.03, 143), { fill: MM.muBlue, lw: lw * 0.9, amp: amp * 0.4, seed: 144, bk });
            return tip;
        };
        let antTip = null;
        if (antD < 0)
            antTip = drawAnt();
        const dome = mmCirclePts(hc[0], hc[1], 0.98 * D, 0.95 * D, 26, 0, 0.02, 151);
        mmInk(g, dome, { fill: '#dfeefa', amp, seed: 152, bk });
        const fv = Math.cos(yaw);
        if (fv > -0.1) {
            const fx = hc[0] + Math.sin(yaw) * 0.26 * D, fy = hc[1] + 0.06 * D, frx = 0.74 * D * Math.max(0.5, 0.55 + 0.45 * fv), fry = 0.74 * D;
            g.save();
            g.beginPath();
            mmTrace(g, dome, true);
            g.clip();
            const face = mmCirclePts(fx, fy, frx, fry, 22, 0, 0.02, 153);
            mmInk(g, face, { fill: MM.muFace, lw: lw * 0.8, amp: amp * 0.6, seed: 154, bk });
            g.save();
            g.beginPath();
            mmTrace(g, face, true);
            g.clip();
            for (const [u, v, r] of [[-0.45, 0.42, 0.1], [0.5, 0.5, 0.07], [0.35, -0.55, 0.06], [-0.6, -0.2, 0.05]])
                mmDot(g, fx + u * frx, fy + v * fry, r * D, MM.muSpot);
            mushFace(g, C, D, yaw, fx, fy, frx, fry, lw, amp, bk, t);
            g.restore();
            g.restore();
        }
        else {
            g.save();
            g.beginPath();
            mmTrace(g, dome, true);
            g.clip();
            mmInk(g, mmCirclePts(hc[0] - Math.sin(yaw) * 0.2 * D, hc[1] + 0.06 * D, 0.74 * D, 0.74 * D, 22, 0, 0.02, 153), { fill: MM.muFace, lw: lw * 0.8, amp: amp * 0.6, seed: 154, bk });
            g.restore();
        }
        g.save();
        g.globalAlpha = 0.55;
        g.strokeStyle = MM.white;
        g.lineWidth = D * 0.09;
        g.lineCap = 'round';
        g.beginPath();
        g.arc(hc[0], hc[1], 0.8 * D, -2.55, -1.95);
        g.stroke();
        g.globalAlpha = 1;
        g.restore();
        mmInk(g, dome, { lw: lw * 1.05, amp, seed: 152, bk });
        if (antD >= 0)
            antTip = drawAnt();
        g.restore();
        return { D, top: C.y + (hc[1] - 0.95 * D) * sy, antTip: antTip ? [C.x + antTip[0] * sx, C.y + antTip[1] * sy] : null };
    }
    function mushPancake(g, C, D, lw, amp, bk, t) {
        const x = C.x, y = C.y, w = D * 2.3, hh = D * 0.26, open = C.eyes && C.eyes.lid !== undefined ? 1 - C.eyes.lid : 0;
        const mat = mmCirclePts(x, y - hh * 0.55, w, hh, 30, 0, 0.02, 181);
        mmSplit(g, mat, [[x, y - 2 * hh - 10], [x, y + 10]], MM.muBlue, MM.muRed, { lw, amp, seed: 182, bk });
        const face = mmCirclePts(x + D * 0.1, y - hh * 0.95, D * 0.95, hh * 0.62, 24, 0, 0.02, 183);
        mmInk(g, face, { fill: MM.muFace, lw: lw * 0.8, amp: amp * 0.6, seed: 184, bk });
        for (const [ex, er] of [[-0.35, 0.24], [0.42, 0.17]]) {
            const cx = x + D * 0.1 + ex * D, cy = y - hh * 1.0;
            if (open > 0.05) {
                mmInk(g, mmCirclePts(cx, cy, er * D, er * D * 0.55 * open + 1, 12, 0, 0, 185), { fill: MM.white, lw: lw * 0.8 });
                mmDot(g, cx + (C.eyes.look ? C.eyes.look[0] * er * D * 0.3 : 0), cy, er * D * 0.3 * Math.min(1, open * 1.5), MM.ink);
            }
            else
                mmInk(g, [[cx - er * D, cy], [cx + er * D, cy]], { closed: false, lw: lw * 0.9 });
        }
        return { D, top: y - hh * 2, antTip: null };
    }
    function mushFace(g, C, D, yaw, fx, fy, frx, fry, lw, amp, bk, t) {
        const E = C.eyes || {}, M = C.mouth || {};
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor((t + 0.9) / 4.3);
            const bt = bi * 4.3 + mmH2(bi, 55) * 3 - 0.9;
            blink = (t >= bt && t < bt + 0.12) ? 1 : 0;
        }
        else
            blink = C.blink;
        const sh = Math.sin(yaw) * 0.35 * frx;
        const lk = E.look || [0, 0];
        const big = { x: fx - 0.36 * frx + sh, y: fy - 0.12 * fry, r: 0.3 * D * (1 + 0.12 * (E.wide || 0)) };
        const small = { x: fx + 0.4 * frx + sh, y: fy - 0.06 * fry, r: 0.19 * D * (1 + 0.12 * (E.wide || 0)) };
        const lid = Math.max(E.lid || 0, blink);
        if ((E.happy || 0) > 0.5) {
            for (const e of [big, small])
                mmInk(g, [[e.x - e.r, e.y + e.r * 0.2], [e.x, e.y - e.r * 0.6], [e.x + e.r, e.y + e.r * 0.2]], { closed: false, lw: lw * 1.1, amp: amp * 0.3, seed: 161, bk });
        }
        else {
            for (const [e, droop] of [[big, 0], [small, 0.42]]) {
                const P = mmCirclePts(e.x, e.y, e.r, e.r, 14, 0, 0.02, 162);
                mmInk(g, P, { fill: MM.white, lw: lw * 0.9, amp: amp * 0.3, seed: 163, bk });
                mmDot(g, e.x + lk[0] * e.r * 0.45 + e.r * 0.12, e.y + lk[1] * e.r * 0.4 + (droop ? e.r * 0.25 : 0), e.r * 0.28, MM.ink);
                const L = mmC01(Math.max(droop, lid));
                if (L > 0.02) {
                    g.save();
                    g.beginPath();
                    mmTrace(g, P, true);
                    g.clip();
                    g.fillStyle = droop ? MM.muEyePink : MM.muFace;
                    g.fillRect(e.x - e.r * 1.2, e.y - e.r * 1.2, e.r * 2.4, e.r * 2.4 * L);
                    g.beginPath();
                    g.moveTo(e.x - e.r * 1.2, e.y - e.r * 1.2 + e.r * 2.4 * L);
                    g.lineTo(e.x + e.r * 1.2, e.y - e.r * 1.2 + e.r * 2.4 * L);
                    g.lineWidth = lw * 0.8;
                    g.strokeStyle = MM.ink;
                    g.stroke();
                    g.restore();
                    mmInk(g, P, { lw: lw * 0.9, amp: amp * 0.3, seed: 163, bk });
                }
            }
        }
        mmInk(g, [[fx + sh + 0.02 * D, fy + 0.2 * fry], [fx + sh - 0.06 * D, fy + 0.26 * fry], [fx + sh + 0.01 * D, fy + 0.31 * fry]], { closed: false, lw: lw * 0.7, amp: amp * 0.3, seed: 164, bk });
        const open = mmC01(M.open || 0), shape = M.shape || 'line', mx = fx + sh + 0.02 * D, my = fy + 0.5 * fry;
        if (shape === 'grin' || open > 0.1) {
            const w = 0.2 * D * (shape === 'grin' ? 1.5 : 1), hh = 0.05 * D + open * 0.18 * D;
            const P = shape === 'grin' ? [[mx - w, my - hh * 0.2], [mx + w, my - hh * 0.2], [mx + w * 0.5, my + hh], [mx - w * 0.5, my + hh]] : mmCirclePts(mx, my, w * 0.7, hh, 10, 0, 0, 165);
            mmInk(g, P, { fill: MM.mouth, lw: lw * 0.8, amp: amp * 0.3, seed: 166, bk, poly: false });
        }
        else if (shape === 'frown') {
            mmInk(g, [[mx - 0.12 * D, my + 0.04 * D], [mx, my - 0.03 * D], [mx + 0.12 * D, my + 0.04 * D]], { closed: false, lw: lw * 0.8, amp: amp * 0.3, seed: 167, bk });
        }
        else if (shape === 'smile') {
            mmInk(g, [[mx - 0.14 * D, my - 0.03 * D], [mx, my + 0.05 * D], [mx + 0.14 * D, my - 0.03 * D]], { closed: false, lw: lw * 0.8, amp: amp * 0.3, seed: 167, bk });
        }
        else {
            mmInk(g, [[mx - 0.08 * D, my], [mx + 0.08 * D, my + 0.01 * D]], { closed: false, lw: lw * 0.8, amp: amp * 0.3, seed: 167, bk });
        }
    }
    function mushNotes(g, x, y, notes, t0, t, o) {
        o = o || {};
        const s = o.size || 26;
        let tt = t0;
        const list = notes.split(/\s+/).filter(Boolean);
        list.forEach((n, i) => {
            const [pitch, dur] = n.split(':');
            const L = pitch[0], oct = +pitch.slice(1) || 5;
            const age = t - tt;
            tt += +dur;
            if (age < 0 || age > 2.2)
                return;
            const k = age / 2.2, a = age < 0.08 ? age / 0.08 : 1 - mmSeg(k, 0.55, 1);
            const nx = x + (i - (list.length - 1) / 2) * s * 0.9 + Math.sin(age * 5 + i) * s * 0.25 + (o.dx || 0) * age * s;
            const ny = y - age * s * 2.2 - (oct - 4) * s * 0.5;
            mmNoteGlyph(g, nx, ny, s * (1 + 0.15 * Math.sin(age * 9)), MM_NOTE[L] || MM.ink, a, i);
        });
    }
    function mmNoteGlyph(g, x, y, s, col, a, i) {
        if (a <= 0.01)
            return;
        g.save();
        g.globalAlpha = a;
        const head = mmCirclePts(x, y, s * 0.36, s * 0.27, 12, -0.4, 0, 170 + i);
        mmInk(g, head, { fill: col, lw: Math.max(1.4, s * 0.08) });
        mmInk(g, [[x + s * 0.3, y - s * 0.1], [x + s * 0.3, y - s * 1.15], [x + s * 0.72, y - s * 0.8]], { closed: false, lw: Math.max(1.4, s * 0.09) });
        g.restore();
    }
    function tvDraw(g, C) {
        const H = C.h, t = C.t || 0, bk = mmBoil(t) + 3 + (C.seed | 0) * 29, f = C.flip || 1;
        const lw = Math.max(1.5, H * 0.017) * (C.lw || 1), amp = Math.max(0.3, H * 0.005);
        const bw = 0.86 * H, bh = 0.56 * H, legL = 0.21 * H, side = 0.045 * H;
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(f * (C.sx || 1), C.sy || 1);
        const walk = C.walk;
        let bob = -(C.hop || 0) * H;
        const lift = [0, 0, 0, 0];
        if (walk && walk.amt) {
            const ph = walk.ph * Math.PI * 2;
            bob += -Math.abs(Math.sin(ph * 2)) * 0.03 * H * walk.amt;
            lift[0] = lift[3] = Math.max(0, Math.sin(ph)) * 0.07 * H * walk.amt;
            lift[1] = lift[2] = Math.max(0, -Math.sin(ph)) * 0.07 * H * walk.amt;
        }
        const x0 = -bw / 2, y1 = -legL + bob, y0 = y1 - bh;
        const sw = Math.sin(t * 2.6 + (C.seed | 0)) * 0.08 * H + (walk && walk.amt ? Math.sin(walk.ph * Math.PI * 4) * 0.05 * H : 0);
        const c0 = [bw / 2 + side * 0.5, y1 - 0.08 * H], c1 = [bw / 2 + 0.2 * H + sw, -0.02 * H], c2 = [bw / 2 + 0.33 * H + sw * 1.4, -0.015 * H];
        mmInk(g, [c0, [bw / 2 + 0.12 * H, y1 + 0.02 * H], c1, c2], { closed: false, lw: lw * 1.3, amp: amp * 0.6, seed: 201, bk });
        mmInk(g, [[c2[0], c2[1] - 0.025 * H], [c2[0] + 0.05 * H, c2[1] - 0.025 * H], [c2[0] + 0.05 * H, c2[1] + 0.02 * H], [c2[0], c2[1] + 0.02 * H]], { fill: MM.tvBezel, lw: lw * 0.9 });
        for (const dy of [-0.012, 0.01])
            mmInk(g, [[c2[0] + 0.05 * H, c2[1] + dy * H], [c2[0] + 0.085 * H, c2[1] + dy * H]], { closed: false, lw: lw * 0.8 });
        const legs = [[x0 + 0.2 * bw, 0.55], [x0 + 0.62 * bw, 0.55], [x0 + 0.1 * bw, 1], [x0 + 0.84 * bw, 1]];
        legs.forEach(([lx, depth], i) => {
            const top = [lx, y1 - 0.02 * H], ft = [lx + (depth < 1 ? 0.02 * H : 0), -lift[i] - (depth < 1 ? 0.025 * H : 0)];
            mmTube(g, [top, ft], 0.019 * H, MM.tvLeg, lw * 0.75, { amp: amp * 0.5, seed: 211 + i, bk });
            mmInk(g, mmCirclePts(ft[0], ft[1] - 0.012 * H, 0.034 * H, 0.03 * H, 10, 0, 0, 215 + i), { fill: MM.tvPink, lw: lw * 0.8 });
        });
        for (const [ax, a] of [[x0 + 0.33 * bw, -1.85], [x0 + 0.62 * bw, -1.3]]) {
            const wob = Math.sin(t * 3 + ax) * 0.05;
            const tip = [ax + Math.cos(a + wob) * 0.26 * H, y0 + Math.sin(a + wob) * 0.26 * H];
            mmTube(g, [[ax, y0 + 0.01 * H], tip], 0.022 * H, MM.tvLeg, lw * 0.8, { amp: amp * 0.4, seed: 221, bk });
            mmInk(g, mmCirclePts(tip[0], tip[1], 0.042 * H, 0.042 * H, 10, 0, 0, 222), { fill: MM.tvPink, lw: lw * 0.9 });
        }
        {
            const sd = [[x0 + bw - 0.02 * H, y0 + 0.004 * H], [x0 + bw + side * 0.5, y0 - 0.012 * H], [x0 + bw + side, y0 - 0.028 * H], [x0 + bw + side, y0 + bh * 0.3], [x0 + bw + side, y1 - bh * 0.3], [x0 + bw + side, y1 - 0.05 * H], [x0 + bw + side * 0.5, y1 - 0.026 * H], [x0 + bw - 0.02 * H, y1 - 0.004 * H]];
            mmInk(g, sd, { fill: mmShade(MM.tvBezel, -0.1), lw, amp: amp * 0.6, seed: 231, bk, poly: true });
        }
        const box = mmRectPts(x0, y0, x0 + bw, y1, 0.05 * H, 3);
        const boxW = mmWob(box, 232, amp, bk);
        g.save();
        g.beginPath();
        mmTrace(g, boxW, true);
        g.fillStyle = MM.tvPink;
        g.fill();
        g.clip();
        const nS = 7;
        for (let k = 0; k < nS; k += 2) {
            const yA = y0 + (k / nS) * bh, yB = y0 + ((k + 1) / nS) * bh;
            g.beginPath();
            g.moveTo(x0 - 5, yA);
            for (let i = 0; i <= 16; i++) {
                const xx = x0 + (i / 16) * bw;
                g.lineTo(xx, yA + Math.sin(i * 0.75 + k * 1.3) * 0.045 * H);
            }
            for (let i = 16; i >= 0; i--) {
                const xx = x0 + (i / 16) * bw;
                g.lineTo(xx, yB + Math.sin(i * 0.7 + k * 1.7 + 1) * 0.045 * H);
            }
            g.closePath();
            g.fillStyle = MM.tvBlue;
            g.fill();
            g.lineWidth = lw * 0.45;
            g.strokeStyle = mmRGBA(MM.ink, 0.55);
            g.stroke();
        }
        g.restore();
        mmInk(g, boxW, { lw, amp: 0 });
        const sx0 = x0 + 0.07 * bw, sy0 = y0 + 0.1 * bh, sx1 = x0 + 0.72 * bw, sy1 = y1 - 0.1 * bh;
        mmInk(g, mmRectPts(sx0, sy0, sx1, sy1, 0.05 * H, 3), { fill: MM.tvBezel, lw, amp, seed: 233, bk });
        const scr = [sx0 + 0.045 * bw, sy0 + 0.07 * bh, sx1 - 0.045 * bw, sy1 - 0.07 * bh];
        const scrP = mmRectPts(scr[0], scr[1], scr[2], scr[3], 0.035 * H, 3);
        g.save();
        g.beginPath();
        mmTrace(g, scrP, true);
        g.fillStyle = MM.tvScreen;
        g.fill();
        g.clip();
        g.save();
        if (f < 0) {
            g.translate((scr[0] + scr[2]), 0);
            g.scale(-1, 1);
        }
        tvScreen(g, C, scr[0], scr[1], scr[2] - scr[0], scr[3] - scr[1], t, bk, lw);
        g.restore();
        g.restore();
        mmInk(g, scrP, { lw: lw * 0.9, amp: amp * 0.5, seed: 234, bk });
        const px0 = x0 + 0.77 * bw, px1 = x0 + 0.93 * bw, py0 = y0 + 0.2 * bh, py1 = y1 - 0.2 * bh;
        mmInk(g, mmRectPts(px0, py0, px1, py1, 0.015 * H, 2), { fill: MM.tvBezel, lw: lw * 0.9, amp: amp * 0.5, seed: 235, bk });
        for (let i = 0; i < 4; i++) {
            const by = py0 + (py1 - py0) * (0.1 + i * 0.22), bh2 = (py1 - py0) * 0.14;
            const on = C.buttons ? C.buttons(i, t) : 0;
            mmInk(g, mmRectPts(px0 + 0.025 * bw, by, px1 - 0.025 * bw, by + bh2, 0.01 * H, 1), { fill: on ? MM.tvPink : MM.tvScreen, lw: lw * 0.7 });
        }
        g.restore();
        return { scr: [C.x + f * (scr[0]), C.y + scr[1], C.x + f * scr[2], C.y + scr[3]], top: C.y + y0 };
    }
    function tvScreen(g, C, x, y, w, h, t, bk, lw) { if (typeof C.screen === 'function') { C.screen(g, x, y, w, h); return; }
        const S = C.screen || { mode: 'face' };
        const mode = S.mode || 'face';
        if (mode === 'off') {
            g.fillStyle = '#3a3440';
            g.fillRect(x - 2, y - 2, w + 4, h + 4);
            g.fillStyle = 'rgba(255,255,255,0.12)';
            g.fillRect(x + w * 0.1, y + h * 0.12, w * 0.25, h * 0.08);
            return;
        }
        if (mode === 'static') {
            const n = 18, m = 12, fr = Math.floor(t * 30);
            for (let j = 0; j < m; j++)
                for (let i = 0; i < n; i++) {
                    const v = mmH3(i, j, fr) * 200 + 30;
                    g.fillStyle = 'rgb(' + v + ',' + v + ',' + (v + 10) + ')';
                    g.fillRect(x + i * w / n, y + j * h / m, w / n + 1, h / m + 1);
                }
            return;
        }
        if (mode === 'grid' && S.grid) {
            mmDrawGrid(g, S.grid, x, y, w, h, S.reveal === undefined ? 1 : S.reveal, S.hi);
            if (S.face)
                tvFace(g, x, y, w, h, S, t, bk, lw, true);
            return;
        }
        if (mode === 'text') {
            g.fillStyle = S.bg || MM.tvScreen;
            g.fillRect(x, y, w, h);
            const lines = String(S.text).split('\n');
            const cols = Math.max(...lines.map(l => l.length));
            const cell = Math.min((w * 0.9) / (cols * 6 - 1), (h * 0.8) / (lines.length * 9 - 2));
            const blinkOn = S.blink ? (Math.floor(t * 2.2) % 2 === 0) : true;
            if (blinkOn)
                lines.forEach((l, i) => mmPixText(g, l, x + w / 2, y + h / 2 - (lines.length * 9 - 2) * cell / 2 + i * 9 * cell, { cell, align: 'c', col: S.col || MM.tvDark, colOf: S.colOf }));
            return;
        }
        if (mode === 'clock') {
            g.fillStyle = S.bg || MM.tvScreen;
            g.fillRect(x, y, w, h);
            const s = Math.max(0, Math.ceil(S.left - 1e-6)), str = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
            const cell = Math.min((w * 0.86) / (str.length * 6 - 1), (h * 0.6) / 7);
            mmPixText(g, str, x + w / 2, y + h / 2 - 3.5 * cell, { cell, align: 'c', colOf: (i, ch) => MM_DIG[ch] || MM.tvDark, ink: true });
            const k = S.total ? 1 - S.left / S.total : 0, nb = 16;
            for (let i = 0; i < nb; i++) {
                g.fillStyle = i / nb < k ? MM.tvDark : 'rgba(38,34,44,0.18)';
                g.fillRect(x + w * 0.08 + i * (w * 0.84 / nb), y + h * 0.86, w * 0.84 / nb - 1.5, h * 0.06);
            }
            return;
        }
        if (mode === 'custom' && S.fn) {
            S.fn(g, x, y, w, h, t);
            return;
        }
        tvFace(g, x, y, w, h, S, t, bk, lw, false);
    }
    function tvFace(g, x, y, w, h, S, t, bk, lw, over) {
        const cx = x + w / 2, cy = y + h / 2, u = Math.min(w, h);
        const expr = S.expr || 'smile';
        let blink = 0;
        {
            const bi = Math.floor(t / 3.1);
            const bt = bi * 3.1 + mmH2(bi, 77) * 2;
            blink = (t >= bt && t < bt + 0.1) ? 1 : 0;
        }
        g.save();
        g.strokeStyle = MM.tvDark;
        g.lineCap = 'round';
        g.lineWidth = Math.max(1.4, u * 0.045);
        const look = S.look || [0, 0];
        for (const ex of [-0.23, 0.23]) {
            const X = cx + ex * w + look[0] * u * 0.05, Y = cy - 0.12 * h + look[1] * u * 0.04;
            g.beginPath();
            if (blink || expr === 'happy') {
                g.moveTo(X - u * 0.05, Y + u * 0.02);
                g.quadraticCurveTo(X, Y - u * 0.05, X + u * 0.05, Y + u * 0.02);
            }
            else if (expr === 'wide') {
                g.arc(X, Y, u * 0.045, 0, Math.PI * 2);
            }
            else {
                g.moveTo(X, Y - u * 0.07);
                g.lineTo(X, Y + u * 0.05);
            }
            g.stroke();
        }
        g.strokeRect(cx - u * 0.035, cy + 0.0 * h, u * 0.07, u * 0.11);
        const talk = S.talk || 0;
        g.beginPath();
        if (talk > 0.08) {
            g.ellipse(cx, cy + 0.27 * h, u * 0.1, u * 0.02 + talk * u * 0.07, 0, 0, Math.PI * 2);
            g.fillStyle = MM.tvDark;
            g.fill();
        }
        else if (expr === 'o' || expr === 'wide') {
            g.arc(cx, cy + 0.27 * h, u * 0.04, 0, Math.PI * 2);
            g.stroke();
        }
        else {
            g.moveTo(cx - u * 0.12, cy + 0.24 * h);
            g.quadraticCurveTo(cx, cy + 0.34 * h, cx + u * 0.12, cy + 0.24 * h);
            g.stroke();
        }
        g.restore();
    }
    const MM_PAL = { red: [214, 40, 57], dark_red: [140, 22, 36], pink: [232, 150, 180], orange: [232, 140, 50], brown: [120, 82, 52], tan: [196, 168, 128],
        yellow: [238, 208, 70], green: [78, 140, 66], dark_green: [42, 86, 46], cyan: [70, 200, 215], blue: [46, 86, 200], sky_blue: [140, 184, 232],
        pale_blue: [204, 224, 244], purple: [126, 72, 164], white: [246, 246, 246], light_grey: [196, 196, 196], grey: [128, 124, 116], dark_grey: [72, 72, 72], black: [16, 16, 16] };
    const MM_PALK = Object.keys(MM_PAL);
    function mmGridCol(w) { const c = MM_PAL[w]; return c ? 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')' : w; }
    function mmDrawGrid(g, grid, x, y, w, h, reveal, hi) {
        const N = 16, cw = w / N, ch = h / N;
        for (let r = 0; r < N; r++)
            for (let c = 0; c < N; c++) {
                const i = r * N + c;
                if (reveal < 1 && mmH2(i, 5) > reveal)
                    continue;
                const word = typeof grid === 'string' ? MM_PALK[grid.charCodeAt(i) - 97] : grid[i];
                g.fillStyle = mmGridCol(word);
                g.fillRect(x + c * cw - 0.3, y + r * ch - 0.3, cw + 0.6, ch + 0.6);
            }
        g.save();
        g.strokeStyle = 'rgba(38,34,44,0.22)';
        g.lineWidth = 1;
        for (let k = 1; k < N; k++) {
            g.beginPath();
            g.moveTo(x + k * cw, y);
            g.lineTo(x + k * cw, y + h);
            g.moveTo(x, y + k * ch);
            g.lineTo(x + w, y + k * ch);
            g.stroke();
        }
        if (hi)
            for (const [c, r, col] of hi) {
                g.strokeStyle = col || '#ffffff';
                g.lineWidth = Math.max(2, cw * 0.14);
                g.strokeRect(x + c * cw + 1, y + r * ch + 1, cw - 2, ch - 2);
            }
        g.restore();
    }
    const MM_2020 = {
        mookLegsGrey: true,
        mookLegW: 0.2,
        mookCuffAt: 0.5,
        mookHoodFlip: true,
        mookPocketFill: true,
        mookStringTips: true,
        mookEyesBlack: true,
        mookNoLining: true,
        mookHairBlack: true,
        mookMouthFilled: true,
        mookShoeFix: true,
        mookShoe3D: true,
        mookFace2020: true,
        mushHelmetRing: true,
        mushBigEyeBlue: true,
        mushSmallEyeNoLid: true,
        mushButtons: true,
        mushSeamStitched: true,
        mushRobe: true,
        mushRobeLen: 1.9,
        mushArmRest: 1.25,
        mushSmile2020: true,
        mushSpareFit: true,
        mushCraters: true,
        mushCraterK: 1.0,
        mushAntennaBox: true,
        mushAntenna2020: true,
        mushFace2020: true,
        tvStripeOrder: true,
        tvNoseFilled: true,
        tvButtons: true,
        tvPlugPink: true,
        tvCordTube: true,
        tvUnderside: true,
        tvSideKhaki: true,
        tvEyesFeet: true,
        tvFace2020: true,
    };
    const MM_2020_KEYS = {
        mkLeg: '#9FAFB4',
        mkTip: '#FFFE3C',
        muRing: '#FAFAFA',
        muEyeBig: '#EDF4FF',
        muCraterEdge: '#9FAFB4',
    };
    for (const k in MM_2020_KEYS)
        if (!(k in MM))
            MM[k] = MM_2020_KEYS[k];
    const MK_FLIP_2020 = { hood: ['mkTeal', 'mkRed'], torso: ['mkRed', 'mkTeal'], arm: ['mkTeal', 'mkRed'], hand: ['mkRed', 'mkTeal'] };
    function mkCol(part, side) {
        const i = side === 'R' ? 0 : 1, other = side === 'R' ? 'L' : 'R';
        if (part === 'leg' && MM_2020.mookLegsGrey)
            return MM.mkLeg;
        if (part === 'sock')
            return mkCol('shoe', other);
        if (part === 'pocket')
            return mkCol('torso', other);
        const T = MM_2020.mookHoodFlip && MK_FLIP_2020[part] ? MK_FLIP_2020 : MK_SIDE;
        return MM[T[part][i]];
    }
    const MM20_SHOE = [
        { c: [0.5, 0.15, 0], r: [0.22, 0.15, 0.27] },
        { c: [0.24, 0.17, 0], r: [0.27, 0.17, 0.27] },
        { c: [-0.17, 0.16, 0], r: [0.18, 0.16, 0.22] },
        { c: [-0.02, 0.32, 0], r: [0.17, 0.12, 0.18] },
    ];
    function mm20Hull(P) {
        const Q = P.slice().sort((p, q) => p[0] - q[0] || p[1] - q[1]);
        const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
        for (const p of Q) {
            while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0)
                lo.pop();
            lo.push(p);
        }
        for (let i = Q.length - 1; i >= 0; i--) {
            const p = Q[i];
            while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0)
                up.pop();
            up.push(p);
        }
        return lo.slice(0, -1).concat(up.slice(0, -1));
    }
    function mm20Shoe(g, L, yaw, R, lw, amp, bk) {
        const side = L.s === 'R' ? -1 : 1, phi = yaw + side * 0.42;
        const ax = L.ank[0], ay = L.ank[1], sole = ay + 0.14 * R, fx = Math.sin(phi), fz = Math.cos(phi);
        const pts = [];
        for (const B of MM20_SHOE)
            for (let i = 0; i < 12; i++)
                for (let j = 0; j <= 4; j++) {
                    const th = i / 12 * Math.PI * 2, ph = -Math.PI / 2 + j / 4 * Math.PI;
                    const u = B.c[0] + B.r[0] * Math.cos(ph) * Math.cos(th), v = B.c[2] + B.r[2] * Math.cos(ph) * Math.sin(th), w = Math.max(0, B.c[1] + B.r[1] * Math.sin(ph));
                    pts.push([ax + (u * fx + v * fz) * R, sole - w * R]);
                }
        const H = mm20Hull(pts), D = [];
        for (let i = 0; i < H.length; i++) {
            const a = H[i], b = H[(i + 1) % H.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (0.12 * R)));
            for (let k = 0; k < n; k++)
                D.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
        }
        mmInk(g, D, { fill: mkCol('shoe', L.s), lw, amp: amp * 0.6, seed: 21 + (L.s === 'R' ? 1 : 2), bk, poly: false });
    }
    function mm20SplitQuad(g, P, splitX, colL, colR, o) {
        const Q = o.amp ? mmWob(P, o.seed | 0, o.amp, o.bk | 0) : P;
        g.save();
        g.beginPath();
        mmTrace(g, Q, true, true);
        g.fillStyle = colR;
        g.fill();
        g.clip();
        g.fillStyle = colL;
        g.fillRect(splitX - 4000, -4000, 4000, 8000);
        g.beginPath();
        g.moveTo(splitX, -4000);
        g.lineTo(splitX, 4000);
        g.lineWidth = o.lw;
        g.strokeStyle = MM.ink;
        g.stroke();
        g.restore();
        g.beginPath();
        mmTrace(g, Q, true, true);
        g.lineWidth = o.lw;
        g.strokeStyle = MM.ink;
        g.lineJoin = 'round';
        g.stroke();
        return Q;
    }
    function mm20HoseOpt(v, part, dflt) { if (v === undefined || v === null)
        return dflt; return typeof v === 'object' ? (v[part] === undefined ? dflt : v[part]) : v; }
    function mm20ArcHalf(c) {
        if (c >= 0.99995)
            return Math.sqrt(Math.max(0, 6 * (1 - c)));
        if (c <= 0)
            return Math.PI - 1e-6;
        let lo = 0, hi = Math.PI;
        for (let i = 0; i < 44; i++) {
            const m = (lo + hi) / 2;
            if (Math.sin(m) / m > c)
                lo = m;
            else
                hi = m;
        }
        return (lo + hi) / 2;
    }
    function mm20Limb(A, B, L1, L2, pole, hose, noodle, n) {
        const d = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
        const k = Math.max(1, Math.min(hose || 1, d / ((L1 + L2) * 0.999)));
        const ik = mmIK(A, B, L1 * k, L2 * k, pole), E = ik.E, H = ik.H;
        n = n || 12;
        const half = n / 2, P = [];
        const bez = (b0, b1, b2, b3, s) => { const u = 1 - s; return [0, 1, 2].map(i => u * u * u * b0[i] + 3 * u * u * s * b1[i] + 3 * u * s * s * b2[i] + s * s * s * b3[i]); };
        const add = (p, q, f) => [p[0] + q[0] * f, p[1] + q[1] * f, p[2] + q[2] * f];
        const sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
        const seg0 = [A, add(A, sub(E, A), 1 / 6), add(E, sub(H, A), -1 / 6), E], seg1 = [E, add(E, sub(H, A), 1 / 6), add(H, sub(H, E), -1 / 6), H];
        const V = [];
        for (let i = 0; i <= n; i++)
            V.push(i <= half ? bez(...seg0, i / half) : bez(...seg1, (i - half) / half));
        const nd = mmC01(noodle || 0);
        if (nd <= 0) {
            for (const p of V)
                P.push(p);
            return { E, H, k, P };
        }
        const L = (L1 + L2) * k, ch = Math.hypot(H[0] - A[0], H[1] - A[1], H[2] - A[2]) || 1e-6;
        const nn = [(H[0] - A[0]) / ch, (H[1] - A[1]) / ch, (H[2] - A[2]) / ch];
        const pd = pole[0] * nn[0] + pole[1] * nn[1] + pole[2] * nn[2];
        let pp = [pole[0] - pd * nn[0], pole[1] - pd * nn[1], pole[2] - pd * nn[2]];
        const pl = Math.hypot(pp[0], pp[1], pp[2]) || 1;
        pp = [pp[0] / pl, pp[1] / pl, pp[2] / pl];
        const phi = mm20ArcHalf(Math.min(1, ch / L));
        for (let i = 0; i <= n; i++) {
            const u = i / n, th = phi * (2 * u - 1);
            const along = phi < 1e-6 ? ch * u : (L / (2 * phi)) * (Math.sin(th) + Math.sin(phi)) * (ch / (L * Math.sin(phi) / phi));
            const bulge = phi < 1e-6 ? 0 : (L / (2 * phi)) * (Math.cos(th) - Math.cos(phi));
            const q = [A[0] + nn[0] * along + pp[0] * bulge, A[1] + nn[1] * along + pp[1] * bulge, A[2] + nn[2] * along + pp[2] * bulge];
            P.push([mmLerp(V[i][0], q[0], nd), mmLerp(V[i][1], q[1], nd), mmLerp(V[i][2], q[2], nd)]);
        }
        const T = sub(P[n], P[n - 1]), tl = Math.hypot(T[0], T[1], T[2]) || 1;
        const Ev = add(H, T, -L2 * k / tl);
        return { E: [mmLerp(E[0], Ev[0], nd), mmLerp(E[1], Ev[1], nd), mmLerp(E[2], Ev[2], nd)], H, k, P };
    }
    function mm20LimbScreen(P, yaw, seed, amp, bk) {
        const S = P.map(q => [mmProj(q[0], q[2], yaw)[0], q[1]]), n = S.length - 1;
        if (!amp)
            return S;
        const key = [S[0], S[Math.round(n / 2)], S[n]], W = mmWob(key, seed | 0, amp, bk | 0), O = W.map((w, i) => [w[0] - key[i][0], w[1] - key[i][1]]);
        return S.map((p, i) => {
            const u = i / n, a = u < 0.5 ? O[0] : O[1], b = u < 0.5 ? O[1] : O[2], f = u < 0.5 ? 2 * u : 2 * u - 1;
            return [p[0] + mmLerp(a[0], b[0], f), p[1] + mmLerp(a[1], b[1], f)];
        });
    }
    function mm20CutEnd(S, cut) {
        let acc = 0;
        const lens = [];
        for (let i = 1; i < S.length; i++) {
            const l = Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]);
            lens.push(l);
            acc += l;
        }
        let want = Math.max(acc * 0.15, acc - cut), out = [S[0]];
        for (let i = 1; i < S.length; i++) {
            const l = lens[i - 1];
            if (want > l) {
                out.push(S[i]);
                want -= l;
                continue;
            }
            const f = l ? want / l : 0;
            out.push([mmLerp(S[i - 1][0], S[i][0], f), mmLerp(S[i - 1][1], S[i][1], f)]);
            break;
        }
        return out;
    }
    function mookDraw(g, C) {
        const h = C.h, R = h / 8.9, yaw = C.yaw === undefined ? -0.12 : C.yaw, t = C.t || 0, bk = mmBoil(t) + (C.seed | 0) * 17;
        const lw = Math.max(1.6, R * 0.085) * (C.lw || 1), amp = Math.max(0.35, R * 0.022) * (C.wob === undefined ? 1 : C.wob);
        const sx = C.sx || 1, sy = C.sy || 1, lean = C.lean || 0;
        const hyaw = yaw + (C.headTurn || 0);
        g.save();
        g.translate(C.x, C.y);
        g.rotate(lean);
        g.scale(sx, sy);
        const walk = C.walk, legMode = C.legs || 'stand';
        let bob = (C.bob || 0);
        const hipY = -4.2 * R, hipX = 0.46 * R;
        const foot = { R: [-hipX, 0, 0.05 * R], L: [hipX, 0, 0.05 * R] };
        if (walk && walk.amt) {
            const ph = walk.ph * Math.PI * 2, st = (walk.stride || 0.9) * R * walk.amt;
            for (const [s, off] of [['R', 0], ['L', Math.PI]]) {
                const a = ph + off;
                foot[s][2] = Math.cos(a) * st;
                foot[s][1] = -Math.max(0, Math.sin(a)) * R * 0.55 * walk.amt;
            }
            bob += -Math.abs(Math.sin(ph)) * R * 0.18 * walk.amt;
        }
        if (legMode === 'crouch') {
            bob += 1.2 * R;
            foot.R[2] = 0.35 * R;
            foot.L[2] = 0.35 * R;
            foot.R[0] -= 0.25 * R;
            foot.L[0] += 0.25 * R;
        }
        if (legMode === 'kneel') {
            bob += 2.3 * R;
        }
        if (legMode === 'sit') {
            bob += 2.0 * R;
            foot.R = [-hipX, 0, 2.6 * R];
            foot.L = [hipX, 0, 2.6 * R];
        }
        if (legMode === 'dangle') {
            bob += 3.9 * R;
            foot.R = [-hipX - 0.1 * R, 0.4 * R, 1.6 * R];
            foot.L = [hipX + 0.1 * R, 0.4 * R, 1.7 * R];
        }
        if (legMode === 'float') {
            foot.R = [-hipX - 0.2 * R, -0.1 * R, -0.3 * R];
            foot.L = [hipX + 0.35 * R, -0.45 * R, 0.25 * R];
        }
        if (legMode === 'kick') {
            const k = Math.sin(t * 9);
            foot.R = [-hipX - 0.4 * R, -0.4 * R + k * 0.2 * R, 0.6 * R * k];
            foot.L = [hipX + 0.4 * R, -0.5 * R - k * 0.2 * R, -0.6 * R * k];
        }
        if (C.foot)
            for (const s of ['R', 'L'])
                if (C.foot[s])
                    foot[s] = [C.foot[s][0], C.foot[s][1], C.foot[s][2]];
        C.__bob = bob;
        const bow = C.bow || 0, bY0 = -3.85 * R + bob, bC = Math.cos(bow), bS = Math.sin(bow), ys = Math.sin(yaw), yc = Math.cos(yaw);
        const bowRot = (P) => { const u = Math.max(0, bY0 - P[1]); return [P[0], P[1] + u * (1 - bC), P[2] + u * bS]; };
        const bowed = (fn) => { if (!bow)
            return fn(); g.save(); g.transform(1, 0, -ys * bS, bC, bY0 * ys * bS, bY0 * (1 - bC)); const r = fn(); g.restore(); return r; };
        const bowedAt = (hc, fn) => { if (!bow)
            return fn(); const u = bY0 - hc; g.save(); g.translate(ys * u * bS, (bY0 - u * bC) - hc); fn(); g.restore(); };
        const hoseLeg = mm20HoseOpt(C.hose, 'leg', 1), noodLeg = mm20HoseOpt(C.noodle, 'leg', 0), toonLeg = hoseLeg > 1 || noodLeg > 0;
        const legs = [];
        for (const s of ['R', 'L']) {
            const X = s === 'R' ? -hipX : hipX;
            const hip = [X, hipY + bob, 0], F = [foot[s][0], foot[s][1], foot[s][2]];
            let E;
            if (legMode === 'kneel') {
                E = { E: [X, -0.1 * R, 0.4 * R], H: [X, -0.2 * R, -1.6 * R] };
            }
            else if (toonLeg)
                E = mm20Limb(hip, F, 2.1 * R, 2.05 * R, [0, 0, 1], hoseLeg, noodLeg, 12);
            else
                E = mmIK(hip, F, 2.1 * R, 2.05 * R, [0, 0, 1]);
            const [px0, d0] = mmProj(hip[0], hip[2], yaw), [px1] = mmProj(E.E[0], E.E[2], yaw), [px2, d2] = mmProj(E.H[0], E.H[2], yaw);
            legs.push({ s, d: d0 + d2 * 0.5, pts: [[px0, hip[1]], [px1, E.E[1]], [px2, E.H[1]]], ank: [px2, E.H[1]], X, k: E.k || 1, curve: E.P || null });
        }
        if (C.beacon) {
            for (const s of ['R', 'L']) {
                const X = s === 'R' ? -hipX : hipX, hip = [X, hipY + bob, 0], F = [foot[s][0], foot[s][1], foot[s][2]];
                const E = legMode === 'kneel' ? { E: [X, -0.1 * R, 0.4 * R], H: [X, -0.2 * R, -1.6 * R] } : (toonLeg ? mm20Limb(hip, F, 2.1 * R, 2.05 * R, [0, 0, 1], hoseLeg, noodLeg, 12) : mmIK(hip, F, 2.1 * R, 2.05 * R, [0, 0, 1]));
                C.beacon('leg' + s, E.P && E.P.length ? [hip].concat(E.P.slice(1)) : [hip, E.E, E.H], 0.42 * R);
                C.beacon('foot' + s, [E.H, [E.H[0], E.H[1], E.H[2] + 0.55 * R]], 0.6 * R);
            }
            const bw = (L) => bow ? L.map(bowRot) : L;
            C.beacon('body', bw([[0, -3.73 * R + bob, 0], [0, -5.0 * R + bob, 0], [0, -6.35 * R + bob, 0]]), [2.75 * R, 2.4 * R, 1.9 * R]);
            C.beacon('head', bw([[0, -6.5 * R + bob, 0], [0, -8.9 * R + bob, 0]]), 2.9 * R);
        }
        legs.sort((a, b) => a.d - b.d);
        const drawLeg = (L) => {
            const grey = MM_2020.mookLegsGrey, sd = L.s === 'R' ? 1 : 2;
            if (L.curve) {
                const S0 = mm20LimbScreen(L.curve, yaw), n = S0.length - 1, Sw = mm20LimbScreen(L.curve, yaw, 11 + sd, amp, bk), kq = Math.sqrt(L.k || 1);
                if (!grey)
                    mmTube(g, Sw, 0.4 * R / kq, mkCol('leg', L.s), lw, { amp: 0 });
                else {
                    const A = S0[n], K = S0[n - 2];
                    let ux = A[0] - K[0], uy = A[1] - K[1];
                    const ul = Math.hypot(ux, uy) || 1;
                    ux /= ul;
                    uy /= ul;
                    let shin = 0;
                    for (let i = n / 2 + 1; i <= n; i++)
                        shin += Math.hypot(S0[i][0] - S0[i - 1][0], S0[i][1] - S0[i - 1][1]);
                    const at = (s) => [A[0] - ux * s * R, A[1] - uy * s * R];
                    const ca_ = MM_2020.mookCuffAt, cut = Math.min(ca_ + 0.08, shin / R * 0.8);
                    mmTube(g, mm20CutEnd(Sw, cut * R), MM_2020.mookLegW * R / kq, mkCol('leg', L.s), lw, { amp: 0 });
                    mmTube(g, [at(0.02), at(ca_ - 0.14)], 0.24 * R, mkCol('sock', L.s), lw, { amp: amp * 0.5, seed: 17 + sd, bk });
                    const c = at(ca_), nx = -uy, ny = ux, cw = 0.23 * R, ch = 0.085 * R;
                    mmInk(g, [[c[0] - nx * cw - ux * ch, c[1] - ny * cw - uy * ch], [c[0] + nx * cw - ux * ch, c[1] + ny * cw - uy * ch],
                        [c[0] + nx * cw + ux * ch, c[1] + ny * cw + uy * ch], [c[0] - nx * cw + ux * ch, c[1] - ny * cw + uy * ch]], { fill: mkCol('leg', L.s), lw, amp: amp * 0.5, seed: 19 + sd, bk });
                }
            }
            else if (!grey)
                mmTube(g, L.pts, 0.4 * R, mkCol('leg', L.s), lw, { amp, seed: 11 + sd, bk });
            else {
                const A = L.pts[2], K = L.pts[1];
                let ux = A[0] - K[0], uy = A[1] - K[1];
                const ul = Math.hypot(ux, uy) || 1;
                ux /= ul;
                uy /= ul;
                const at = (s) => [A[0] - ux * s * R, A[1] - uy * s * R];
                const ca_ = MM_2020.mookCuffAt, cut = Math.min(ca_ + 0.08, ul / R * 0.8);
                mmTube(g, [L.pts[0], L.pts[1], at(cut)], MM_2020.mookLegW * R, mkCol('leg', L.s), lw, { amp, seed: 11 + sd, bk });
                mmTube(g, [at(0.02), at(ca_ - 0.14)], 0.24 * R, mkCol('sock', L.s), lw, { amp: amp * 0.5, seed: 17 + sd, bk });
                const c = at(ca_), nx = -uy, ny = ux, cw = 0.23 * R, ch = 0.085 * R;
                mmInk(g, [[c[0] - nx * cw - ux * ch, c[1] - ny * cw - uy * ch], [c[0] + nx * cw - ux * ch, c[1] + ny * cw - uy * ch],
                    [c[0] + nx * cw + ux * ch, c[1] + ny * cw + uy * ch], [c[0] - nx * cw + ux * ch, c[1] - ny * cw + uy * ch]], { fill: mkCol('leg', L.s), lw, amp: amp * 0.5, seed: 19 + sd, bk });
            }
            if (MM_2020.mookShoe3D) {
                mm20Shoe(g, L, yaw, R, lw, amp, bk);
                return;
            }
            const fwd = Math.sin(yaw), side = L.s === 'R' ? -1 : 1, ax = L.ank[0], ay = L.ank[1];
            const toe = fwd * 0.62 * R + side * 0.12 * R * Math.cos(yaw), heel = -fwd * 0.3 * R;
            const w = 0.34 * R + 0.26 * R * Math.abs(Math.cos(yaw));
            const hs = MM_2020.mookShoeFix ? side : 1;
            const P = [[ax + heel - (1 - Math.abs(fwd)) * w * 0.55 * side * 0 - hs * w * 0.5 * (1 - Math.abs(fwd)), ay - 0.2 * R], [ax + toe + side * w * 0.35 * (1 - Math.abs(fwd)), ay - 0.12 * R],
                [ax + toe + side * w * 0.45 * (1 - Math.abs(fwd)) + fwd * 0.12 * R, ay + 0.12 * R], [ax + heel - hs * w * 0.5 * (1 - Math.abs(fwd)), ay + 0.14 * R]];
            mmInk(g, P, { fill: mkCol('shoe', L.s), lw, amp: amp * 0.6, seed: 21 + (L.s === 'R' ? 1 : 2), bk, poly: false });
        };
        const pose = typeof C.pose === 'object' && C.pose ? C.pose : mkPose(C.pose || 'rest');
        const shY = -6.2 * R + bob, shX = 1.0 * R;
        const hoseArm = mm20HoseOpt(C.hose, 'arm', 1), noodArm = mm20HoseOpt(C.noodle, 'arm', 0), toonArm = hoseArm > 1 || noodArm > 0;
        const arms = [];
        for (const s of ['R', 'L']) {
            const out = s === 'R' ? -1 : 1, tg = pose[s], o = tg[3] || {};
            let hx = tg[0], hy = tg[1], hz = tg[2];
            if (walk && walk.amt && C.pose === undefined) {
                hz += Math.cos(walk.ph * Math.PI * 2 + (s === 'R' ? Math.PI : 0)) * 0.7 * walk.amt;
            }
            const S0 = [out * shX, shY, 0];
            const H = [S0[0] + out * hx * R, S0[1] + hy * R, hz * R], S = bow ? bowRot(S0) : S0;
            const pole = o.elbowOut ? [out * 1, 0.2, -0.6] : [out * 0.45, 0.2, -1];
            const k = toonArm ? mm20Limb(S, H, 1.3 * R, 1.25 * R, pole, hoseArm, noodArm, 10) : mmIK(S, H, 1.3 * R, 1.25 * R, pole);
            const [p0, d0] = mmProj(S[0], S[2], yaw), [p1] = mmProj(k.E[0], k.E[2], yaw), [p2, d2] = mmProj(k.H[0], k.H[2], yaw);
            const hf = mmHandFrame(k.E, k.H, out, s), pv = (v) => { const q = mmProj(v[0], v[2], yaw); return [q[0], v[1], q[1]]; };
            if (C.beacon)
                C.beacon('arm' + s, k.P && k.P.length ? [S].concat(k.P.slice(1)) : [S, k.E, k.H], 0.5 * R);
            arms.push({ s, o, d: d0 * 0.6 + d2 * 0.4, pts: [[p0, S[1]], [p1, k.E[1]], [p2, k.H[1]]], frame: { F: pv(hf.F), S: pv(hf.S), N: pv(hf.N) },
                front: (o.front || 0) > 0.5 || d2 > 1.2 * R, behind: (o.behind || 0) > 0.5, k: k.k || 1, curve: k.P || null });
        }
        const drawArm = (A) => {
            if (A.curve)
                mmTube(g, mm20LimbScreen(A.curve, yaw, 31 + (A.s === 'R' ? 1 : 2), amp, bk), 0.46 * R / Math.sqrt(A.k), mkCol('arm', A.s), lw, { amp: 0 });
            else
                mmTube(g, A.pts, 0.46 * R, mkCol('arm', A.s), lw, { amp, seed: 31 + (A.s === 'R' ? 1 : 2), bk });
            const [a, b] = [A.pts[1], A.pts[2]];
            const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
            mmHand(g, b[0], b[1], ang, 0.95 * R, mkCol('hand', A.s), lw * 0.9, { toon: 0.85, fist: A.o.fist || 0, spread: A.o.spread === undefined ? 0.8 : A.o.spread, flip: A.s === 'R', frame: A.frame, point: A.o.point || 0, mask: A.o.mask, curls: A.o.curls,
                held: C.inHand ? (gg) => C.inHand(gg, A.s, b, ang, R, A.d) : undefined });
        };
        const Y = (v) => v * R + bob;
        const prof = [[-6.35, 0.92], [-6.0, 1.02], [-5.2, 1.12], [-4.4, 1.24], [-3.85, 1.34]];
        const ca = Math.abs(Math.cos(yaw)), sa = Math.abs(Math.sin(yaw));
        const halfW = (a) => Math.sqrt(a * a * ca * ca + (0.78 * a) * (0.78 * a) * sa * sa) * R;
        const tL = [], tR = [];
        for (const [yy, a] of prof) {
            tL.push([-halfW(a), Y(yy)]);
            tR.push([halfW(a), Y(yy)]);
        }
        const hemY = Y(-3.85);
        const torso = [...tL.slice(0, -1), [-halfW(1.34) * 0.98, hemY], [-halfW(1.34) * 0.3, hemY + 0.12 * R], [halfW(1.34) * 0.3, hemY + 0.12 * R], [halfW(1.34) * 0.98, hemY], ...tR.slice(0, -1).reverse()];
        const ts = mmSeamAng(yaw), torsoSeam = [[Math.sin(ts) * 0.78 * 0.92 * R, Y(-6.8)]];
        for (const [yy, a] of prof)
            torsoSeam.push([Math.sin(ts) * 0.78 * a * R, Y(yy)]);
        torsoSeam.push([Math.sin(ts) * 0.78 * 1.34 * R, hemY + 0.5 * R]);
        const drawTorso = () => {
            const [cL, cR] = mmPair(yaw, mkCol('torso', 'R'), mkCol('torso', 'L'));
            mmSplit(g, torso, torsoSeam, cL, cR, { lw, amp, seed: 41, bk });
            const front = Math.cos(yaw);
            if (front > 0.12) {
                g.save();
                g.globalAlpha = mmSeg(front, 0.12, 0.4);
                mmInk(g, torsoSeam.slice(1, -1), { closed: false, lw: lw * 0.75, amp: amp * 0.6, seed: 43, bk });
                const P20 = MM_2020.mookPocketFill;
                const pw = (P20 ? 0.68 : 0.62) * R * front, px = Math.sin(yaw) * 0.78 * 1.15 * R, pt = P20 ? -4.89 : -4.95, pb = P20 ? -4.3 : -4.2;
                const pk = [[px - pw, Y(pt)], [px + pw, Y(pt)], [px + pw * 1.04, Y(pb)], [px - pw * 1.04, Y(pb)]];
                if (P20) {
                    const [pL, pR] = mmPair(yaw, mkCol('pocket', 'R'), mkCol('pocket', 'L'));
                    mm20SplitQuad(g, pk, px, pL, pR, { lw: lw * 0.75, amp: amp * 0.5, seed: 44, bk });
                }
                else
                    mmInk(g, pk, { lw: lw * 0.75, amp: amp * 0.5, seed: 44, bk });
                g.restore();
            }
        };
        const hood = C.hood || {};
        const drawPouch = (pass) => {
            const [px, pd] = mmProj(0, -0.72 * R, yaw), fat = hood.mush ? 1 + 0.16 * hood.mush : 1;
            const cx = px, cy = Y(-6.25), rx = (0.5 + 0.22 * sa) * R * fat, ry = 0.46 * R * fat;
            const [cL, cR] = mmPair(yaw, mkCol('hood', 'R'), mkCol('hood', 'L'));
            const P = mmCirclePts(cx, cy - 0.15 * R, rx, ry, 18, 0, 0.03, 51);
            const seam = [[cx + Math.sin(mmSeamAng(yaw)) * rx * 0.2, cy - 2 * R], [cx + Math.sin(mmSeamAng(yaw)) * rx * 0.2, cy + 2 * R]];
            mmSplit(g, P, seam, cL, cR, { lw, amp, seed: 52, bk });
            return { cx, cy: cy - 0.15 * R, rx, ry, d: pd };
        };
        const drawCowl = () => {
            const kU = mmSmooth(mmC01(C.hoodUp || 0));
            const cy = Y(-6.5), rx = (1.3 - 0.2 * sa) * R * (1 - 0.22 * kU), ry = 0.5 * R * (1 - 0.3 * kU);
            const hs = mmSeamAng(yaw), sx_ = Math.sin(hs);
            const [cL, cR] = mmPair(yaw, mkCol('hood', 'R'), mkCol('hood', 'L'));
            const roll = mmCirclePts(sx_ * 0.2 * R, cy, rx, ry, 20, 0, 0.03, 61);
            const seam = [[sx_ * 0.95 * R, cy - R], [sx_ * 0.95 * R, cy + R]];
            mmSplit(g, roll, seam, cL, cR, { lw, amp, seed: 62, bk });
            if (Math.cos(yaw) > -0.2 && !MM_2020.mookNoLining) {
                const [lL, lR] = mmPair(yaw, mkCol('lining', 'R'), mkCol('lining', 'L'));
                const band = mmCirclePts(sx_ * 0.5 * R, cy - 0.34 * R, rx * 0.74, ry * 0.62, 16, 0, 0.02, 63);
                mmSplit(g, band, seam, lL, lR, { lw: lw * 0.8, amp: amp * 0.7, seed: 64, bk });
            }
            if (Math.cos(yaw) > 0.05 && kU < 0.999) {
                g.save();
                g.globalAlpha = mmSeg(Math.cos(yaw), 0.05, 0.35) * (1 - kU);
                for (const side of [-1, 1]) {
                    const [px] = mmProj(side * 0.36 * R, 0.9 * R, yaw);
                    const sw = (C.walk && C.walk.amt ? Math.sin(C.walk.ph * Math.PI * 2 + side) * 0.08 * R : 0);
                    const top = [px, cy + 0.2 * R];
                    let bot = [px + sw + side * 0.04 * R, cy + 1.05 * R];
                    if (C.strings) {
                        const dx = bot[0] - top[0] + C.strings[0] * R, dy = bot[1] - top[1] + C.strings[1] * R, l0 = Math.hypot(bot[0] - top[0], bot[1] - top[1]), l1 = Math.hypot(dx, dy) || 1;
                        bot = [top[0] + dx * l0 / l1, top[1] + dy * l0 / l1];
                    }
                    mmInk(g, [top, [mmLerp(top[0], bot[0], 0.5) + side * 0.03 * R, mmLerp(top[1], bot[1], 0.5)], bot], { closed: false, lw: lw * 0.65, amp: amp * 0.5, seed: 65 + side, bk });
                    g.beginPath();
                    g.arc(bot[0], bot[1] + 0.09 * R, 0.09 * R, 0, Math.PI * 2);
                    if (MM_2020.mookStringTips) {
                        g.fillStyle = MM.mkTip;
                        g.fill();
                    }
                    g.lineWidth = lw * 0.6;
                    g.strokeStyle = MM.ink;
                    g.stroke();
                }
                g.restore();
            }
        };
        const head = () => mookHead(g, C, R, hyaw, Y(-7.85) + (C.headDy || 0) * R, lw, amp, bk);
        const farArm = arms.filter(A => A.behind || (A.d < -0.25 * R && !A.front));
        const midArm = arms.filter(A => !A.behind && !(A.d < -0.25 * R && !A.front) && !A.front);
        const frontArm = arms.filter(A => A.front && !A.behind);
        const pouchBehind = Math.cos(yaw) > -0.35, hoodK = mmSmooth(mmC01(C.hoodUp || 0));
        if (pouchBehind && hoodK < 0.5)
            C.__pouch = bowed(() => drawPouch('back'));
        if (hood.mush && pouchBehind)
            bowed(() => mookHoodMush(g, C, R, yaw, lw, amp, bk, 'back'));
        for (const A of farArm)
            drawArm(A);
        drawLeg(legs[0]);
        drawLeg(legs[1]);
        bowed(drawTorso);
        const fix9 = typeof MK_FIX9 !== 'undefined' && MK_FIX9;
        if (fix9)
            for (const A of midArm)
                drawArm(A);
        if (!pouchBehind)
            bowed(() => { drawCowl(); if (hoodK < 0.5)
                C.__pouch = drawPouch('front'); if (hood.mush && hoodK < 0.5)
                mookHoodMush(g, C, R, yaw, lw, amp, bk, 'front'); });
        else
            bowed(drawCowl);
        if (C.onChest)
            bowed(() => C.onChest(g, R, yaw, Y));
        if (!fix9)
            for (const A of midArm)
                drawArm(A);
        const hc = Y(-7.85) + (C.headDy || 0) * R;
        if (hoodK > 0.001)
            bowedAt(hc, () => mookHoodUp(g, C, R, hyaw, hc, lw, amp, bk, hoodK, head, Math.max(0, (C.hoodUp || 0) - 1)));
        else
            bowedAt(hc, head);
        if (hood.mush && pouchBehind)
            bowed(() => mookHoodMush(g, C, R, yaw, lw, amp, bk, 'over'));
        for (const A of frontArm)
            drawArm(A);
        g.restore();
        return { R, headX: C.x, headY: C.y + Y(-7.85) * sy, antTip: C.__antTip ? [C.x + C.__antTip[0] * sx, C.y + C.__antTip[1] * sy] : null };
    }
    function mookHoodUp(g, C, R, yaw, hy, lw, amp, bk, k, head, over) {
        const sn = Math.sin(yaw), cs = Math.cos(yaw), tilt = C.headTilt || 0, hs = mmSeamAng(yaw);
        over = over || 0;
        const [hL, hR] = mmPair(yaw, mkCol('hood', 'R'), mkCol('hood', 'L'));
        const ox = -sn * mmLerp(0.55, 0.1, k) * R + sn * over * 1.2 * R, oy = mmLerp(1.15, -0.05, k) * R + over * 1.7 * R, sc = mmLerp(0.7, 1, k);
        const ap = -Math.PI / 2 - sn * 0.6;
        const shell = [];
        for (let i = 0; i < 36; i++) {
            const a = i / 36 * Math.PI * 2, da = Math.atan2(Math.sin(a - ap), Math.cos(a - ap));
            const r = R * 1.17 * sc + 0.24 * R * k * Math.exp(-(da * da) / (0.33 * 0.33));
            shell.push([ox + Math.cos(a) * r, oy + Math.sin(a) * r * 1.03]);
        }
        const seamX = ox + Math.sin(hs) * 1.1 * R * sc * 0.92;
        const seam = [[seamX, oy - 2.2 * R], [seamX, oy + 2.2 * R]];
        const drawShell = () => { g.save(); g.translate(0, hy); g.rotate(tilt); mmSplit(g, shell, seam, hL, hR, { lw, amp, seed: 801, bk, seamLw: lw * 0.8 }); g.restore(); };
        const vis = mmSeg(cs, -0.05, 0.25), oc = [sn * 0.5 * R + sn * over * 1.2 * R, 0.1 * R + over * 1.7 * R], orx = R * (0.32 + 0.52 * Math.abs(cs)), ory = 0.88 * R;
        const kc = mmSmooth(mmSeg(k, 0.62, 1));
        if (vis <= 0.01 && k > 0.6) {
            head();
            drawShell();
            return;
        }
        drawShell();
        if (kc <= 0) {
            head();
            return;
        }
        const crx = mmLerp(3.2 * R, orx, kc), cry = mmLerp(3.2 * R, ory, kc);
        g.save();
        g.translate(0, hy);
        g.rotate(tilt);
        g.beginPath();
        g.ellipse(oc[0], oc[1], crx, cry, 0, 0, Math.PI * 2);
        g.rotate(-tilt);
        g.translate(0, -hy);
        g.clip();
        head();
        g.restore();
        const kr = mmSmooth(mmSeg(kc, 0.55, 1));
        if (kr <= 0.001)
            return;
        g.save();
        g.translate(0, hy);
        g.rotate(tilt);
        g.globalAlpha = kr * Math.max(0.35, vis);
        const ring = (rx, ry) => mmCirclePts(oc[0], oc[1], rx, ry, 30, 0, 0.02, 805);
        const outer = ring(crx + 0.15 * R, cry + 0.13 * R), inner = ring(crx, cry);
        g.save();
        g.beginPath();
        mmTrace(g, outer, true);
        mmTrace(g, inner.slice().reverse(), true);
        g.clip('evenodd');
        g.fillStyle = hR;
        g.fillRect(-4 * R, -4 * R, 8 * R, 8 * R);
        g.fillStyle = hL;
        g.fillRect(seamX - 8 * R, -4 * R, 8 * R, 8 * R);
        g.restore();
        mmInk(g, outer, { lw, amp: amp * 0.7, seed: 806, bk });
        mmInk(g, inner, { lw: lw * 0.85, amp: amp * 0.7, seed: 807, bk });
        if (cs > 0.05)
            for (const side of [-1, 1]) {
                const top = [oc[0] + side * crx * 0.55, oc[1] + cry * 0.82], drag = C.strings || [0, 0];
                const bot = [top[0] + side * 0.05 * R + drag[0] * R * 0.5, top[1] + 0.95 * R + Math.min(0, drag[1]) * R * 0.3];
                mmInk(g, [top, [mmLerp(top[0], bot[0], 0.5) + side * 0.03 * R, mmLerp(top[1], bot[1], 0.5)], bot], { closed: false, lw: lw * 0.65, amp: amp * 0.5, seed: 808 + side, bk });
                g.beginPath();
                g.arc(bot[0], bot[1] + 0.09 * R, 0.09 * R, 0, Math.PI * 2);
                if (MM_2020.mookStringTips) {
                    g.fillStyle = MM.mkTip;
                    g.fill();
                }
                g.lineWidth = lw * 0.6;
                g.strokeStyle = MM.ink;
                g.stroke();
            }
        g.restore();
    }
    function mookHead(g, C, R, yaw, hy, lw, amp, bk) {
        const t = C.t || 0, tilt = C.headTilt || 0;
        const kH = (typeof MK_FIX9 !== 'undefined' && MK_FIX9) ? 1.07 : 1;
        g.save();
        g.translate(0, hy - (kH - 1) * R);
        g.rotate(tilt);
        if (kH !== 1) {
            g.scale(kH, kH);
            lw /= kH;
            amp /= kH;
        }
        const Pc = mmCirclePts(0, 0, R, R * 1.0, 28, 0, 0.025, 71 + (C.seed | 0));
        const front = Math.cos(yaw) >= 0, ps = mmSeamAng(yaw);
        const jut = (yaw > 0 ? 1 : -1) * 0.6 * mmSmooth(Math.abs(Math.sin(yaw)) / 0.1);
        const seam = [];
        const fixN = typeof MK_FIX9 !== 'undefined' && MK_FIX9 && typeof MK9_NOSE !== 'undefined' && !MK9_NOSE.og;
        const sv = fixN ? [1.3, 1.0, 0.8, 0.55, (MK9_NOSE.vs !== undefined ? MK9_NOSE.vs : 0.3), MK9_NOSE.vb, MK9_NOSE.vt, MK9_NOSE.vr, -0.42, -0.58, -0.75, -0.92, -1.0, -1.3]
            : [1.3, 1.0, 0.8, 0.55, 0.3, 0.04, -0.2, -0.3, -0.42, -0.58, -0.75, -0.92, -1.0, -1.3];
        for (let si = 0; si < sv.length; si++) {
            const v = sv[si], vv = mmClamp(v, -1, 1), rho = Math.sqrt(Math.max(0, 1 - vv * vv));
            let phi = 0, rr = 1;
            if (front && !fixN && v === -0.2) {
                phi = jut;
                rr = 1.1;
            }
            if (front && fixN) {
                if (si === 5) {
                    phi = jut * MK9_NOSE.bridge;
                    rr = MK9_NOSE.bout !== undefined ? MK9_NOSE.bout : 1.0 + 0.4 * (MK9_NOSE.out - 1);
                }
                if (si === 6) {
                    phi = jut * MK9_NOSE.tip;
                    rr = MK9_NOSE.out;
                }
            }
            seam.push([R * rho * rr * Math.sin(ps + phi) + (v > 0.95 ? R * 0.05 : 0), -R * v]);
        }
        const tip = seam[6];
        let outline = Pc;
        if (front && Math.hypot(tip[0], tip[1]) > R * 0.96) {
            const ang = Math.atan2(tip[1], tip[0]);
            outline = Pc.map(p => {
                const a = Math.atan2(p[1], p[0]);
                let da = Math.abs(((a - ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
                const k = Math.max(0, 1 - da / 0.28);
                const r = Math.hypot(p[0], p[1]) + k * (Math.hypot(tip[0], tip[1]) - R * 0.97);
                return [Math.cos(a) * r, Math.sin(a) * r];
            });
        }
        const [cL, cR] = mmPair(yaw, mkCol('head', 'R'), mkCol('head', 'L'));
        const sprigs = [0.16, 0.38, 0.6].map((phi, i) => {
            const a = phi + yaw, v = 0.93, rho = Math.sqrt(1 - v * v);
            return { x: R * rho * Math.sin(a) + R * 0.02, y: -R * v, d: Math.cos(a), i };
        });
        const sprigInk = MM_2020.mookHairBlack ? MM.ink : MM.mkSprig;
        const drawSprig = (s) => {
            const lean = 0.25 + s.i * 0.18 + Math.sin(yaw) * 0.25 + (C.sprigWave ? Math.sin(t * 13 + s.i) * 0.2 : 0) + (C.sprigLag || 0) * (0.8 + 0.2 * s.i);
            const L = R * (0.42 + 0.05 * (s.i === 1));
            const P = [[s.x, s.y + 0.05 * R], [s.x + Math.sin(lean) * L * 0.5, s.y - L * 0.55], [s.x + Math.sin(lean) * L * 1.05 + 0.05 * R, s.y - L]];
            mmInk(g, P, { closed: false, lw: lw * 0.9, ink: sprigInk, amp: amp * 0.4, seed: 81 + s.i, bk });
        };
        for (const s of sprigs)
            if (s.d < 0)
                drawSprig(s);
        mmSplit(g, outline, seam, cL, cR, { lw, amp, seed: 72 + (C.seed | 0), bk, seamLw: lw * 0.9 });
        for (const s of sprigs)
            if (s.d >= 0)
                drawSprig(s);
        if (front)
            mookFace(g, C, R, yaw, outline, seam, lw, amp, bk, t);
        g.restore();
    }
    function mookFace(g, C, R, yaw, outline, seam, lw, amp, bk, t) {
        const E = C.eyes || {}, M = C.mouth || {};
        const F20 = MM_2020.mookFace2020;
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor((t + (C.seed | 0) * 1.7) / 3.7);
            const bt = bi * 3.7 + mmH2(bi, 9 + (C.seed | 0)) * 2.4 - (C.seed | 0) * 1.7;
            blink = (t >= bt && t < bt + 0.12) ? 1 : 0;
        }
        else
            blink = C.blink;
        g.save();
        g.beginPath();
        mmTrace(g, outline, true);
        g.clip();
        const eyes = F20 ? [{ side: 'R', phi: -0.44, rim: MM.mkNavy, r: 0.33 }, { side: 'L', phi: 0.44, rim: MM.mkRed, r: 0.33 }]
            : [{ side: 'R', phi: -0.55, rim: MM.mkNavy, r: 0.37 }, { side: 'L', phi: 0.55, rim: MM.mkRed, r: 0.37 }];
        const ev = F20 ? 0.02 : 0.3;
        for (const e of eyes) {
            const a = e.phi + yaw, v = ev, rho = Math.sqrt(1 - v * v), vis = Math.cos(a);
            if (vis < 0.02)
                continue;
            const ex = R * rho * Math.sin(a), ey = -R * v - (e.side === 'R' ? 0.02 * R : 0);
            const wide = 1 + 0.14 * (E.wide || 0), rr = e.r * R * wide;
            const rx = rr * Math.max(0.22, Math.pow(vis, 0.8)), ry = rr * (1 - 0.72 * (E.squint || 0));
            const lid = mmC01(Math.max(E.lid || 0, blink)), happy = E.happy || 0;
            const rim = MM_2020.mookEyesBlack ? MM.ink : e.rim;
            if (happy > 0.5) {
                mmInk(g, [[ex - rx, ey + ry * 0.2], [ex, ey - ry * 0.55], [ex + rx, ey + ry * 0.2]], { closed: false, lw: lw * 1.1, amp: amp * 0.4, seed: 91, bk });
                continue;
            }
            if ((E.squeeze || 0) > 0.5) {
                const sd = e.side === 'R' ? 1 : -1;
                mmInk(g, [[ex - sd * rx * 0.85, ey - ry * 0.55], [ex + sd * rx * 0.6, ey], [ex - sd * rx * 0.85, ey + ry * 0.55]], { closed: false, lw: lw * 1.2, amp: amp * 0.4, seed: 91, bk });
                continue;
            }
            const P = mmCirclePts(ex, ey, rx, ry, 16, 0, 0.02, 92 + (e.side === 'R' ? 1 : 2));
            mmInk(g, P, { fill: MM.white, amp: amp * 0.5, seed: 93, bk });
            const lk = E.look || [0, 0], pr = R * 0.075 * (E.pupil || 1);
            const pxx = ex + lk[0] * rx * 0.5 + Math.sin(yaw) * rx * 0.25, pyy = ey + lk[1] * ry * 0.45;
            if (lid < 0.85)
                mmDot(g, pxx, pyy, pr, rim);
            if (lid > 0.02 || E.tilt) {
                const tiltK = (E.tilt || 0) * (e.side === 'R' ? 1 : -1) * 0.5;
                const ly = ey - ry + 2 * ry * lid;
                g.save();
                g.beginPath();
                mmTrace(g, P, true);
                g.clip();
                g.beginPath();
                g.moveTo(ex - rx * 1.3, ly - rx * 1.3 * tiltK - 2 * ry);
                g.lineTo(ex + rx * 1.3, ly + rx * 1.3 * tiltK - 2 * ry);
                g.lineTo(ex + rx * 1.3, ly + rx * 1.3 * tiltK);
                g.lineTo(ex - rx * 1.3, ly - rx * 1.3 * tiltK);
                g.closePath();
                g.fillStyle = mkCol('head', e.side);
                g.fill();
                g.beginPath();
                g.moveTo(ex - rx * 1.3, ly - rx * 1.3 * tiltK);
                g.lineTo(ex + rx * 1.3, ly + rx * 1.3 * tiltK);
                g.lineWidth = lw * 0.9;
                g.strokeStyle = MM.ink;
                g.stroke();
                g.restore();
            }
            mmInk(g, P, { lw: lw * 1.05, ink: rim, amp: amp * 0.5, seed: 93, bk });
        }
        if (typeof MK_FIX9 !== 'undefined' && MK_FIX9 && !(typeof MK9_NOSE !== 'undefined' && MK9_NOSE.og) && seam && seam.length > 8) {
            const n = seam.length, cr = (i) => seam[Math.max(0, Math.min(n - 1, i))], curve = [];
            for (let i = 4; i < 7; i++) {
                const p0 = cr(i - 1), p1 = cr(i), p2 = cr(i + 1), p3 = cr(i + 2);
                const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
                for (let k = (i === 4 ? 0 : 1); k <= 10; k++) {
                    const u = k / 10, v = 1 - u;
                    curve.push([v * v * v * p1[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u * u * u * p2[0], v * v * v * p1[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u * u * u * p2[1]]);
                }
            }
            const [hL, hR] = mmPair(yaw, mkCol('head', 'R'), mkCol('head', 'L')), tipX = seam[6][0] - (seam[4][0] + seam[7][0]) / 2;
            if (Math.abs(tipX) > 0.02 * R) {
                g.beginPath();
                g.moveTo(curve[0][0], curve[0][1]);
                for (const p of curve)
                    g.lineTo(p[0], p[1]);
                g.closePath();
                g.fillStyle = tipX > 0 ? hL : hR;
                g.fill();
            }
            g.beginPath();
            g.moveTo(curve[0][0], curve[0][1]);
            for (const p of curve)
                g.lineTo(p[0], p[1]);
            g.lineWidth = lw * 0.9;
            g.strokeStyle = MM.ink;
            g.lineJoin = 'round';
            g.lineCap = 'round';
            g.stroke();
        }
        const mDrop = (typeof MK_FIX9 !== 'undefined' && MK_FIX9) ? 0.72 : 0.86;
        const vm = F20 ? -mDrop : -0.56, rho = Math.sqrt(1 - vm * vm), am = yaw, vis = Math.cos(am);
        if (vis > 0.08) {
            const mx = R * rho * Math.sin(am) + (C.mouthDX || 0) * R, my = R * (F20 ? mDrop : 0.56);
            const open = mmC01(M.open || 0), shape = M.shape || 'talk', mw = R * (M.w || 1) * 0.3 * Math.max(0.35, vis);
            if (shape === 'smile' && open < 0.15) {
                mmInk(g, [[mx - mw * 1.2, my - 0.06 * R], [mx, my + 0.14 * R], [mx + mw * 1.2, my - 0.06 * R]], { closed: false, lw: lw * 1.05, amp: amp * 0.5, seed: 95, bk });
            }
            else if (shape === 'frown' && open < 0.15) {
                mmInk(g, [[mx - mw * 1.1, my + 0.1 * R], [mx, my - 0.06 * R], [mx + mw * 1.1, my + 0.1 * R]], { closed: false, lw: lw * 1.05, amp: amp * 0.5, seed: 95, bk });
            }
            else if (open < 0.08) {
                if (MM_2020.mookMouthFilled) {
                    const w2 = mw * 0.5, d2 = 0.1 * R;
                    mmInk(g, [[mx - w2, my - d2 * 0.25], [mx - w2 * 0.3, my - d2 * 0.4], [mx + w2 * 0.3, my - d2 * 0.4], [mx + w2, my - d2 * 0.25],
                        [mx + w2 * 0.45, my + d2 * 0.5], [mx - w2 * 0.1, my + d2 * 0.6], [mx - w2 * 0.6, my + d2 * 0.4]], { fill: MM.mouth, lw: lw * 0.6, amp: amp * 0.3, seed: 95, bk, poly: false });
                }
                else
                    mmInk(g, [[mx - mw, my], [mx + mw, my + 0.01 * R]], { closed: false, lw: lw * 1.05, amp: amp * 0.4, seed: 95, bk });
            }
            else {
                const grin = shape === 'grin' || shape === 'smile' ? 1 : 0, o = shape === 'o' ? 1 : 0, shout = shape === 'shout' ? 1 : 0;
                const w = mw * (1.15 + 0.5 * grin + 0.35 * shout - 0.35 * o), hh = R * (0.07 + open * (0.33 + 0.18 * shout));
                const P = grin ? [[mx - w, my - hh * 0.3], [mx, my - hh * 0.1], [mx + w, my - hh * 0.3], [mx + w * 0.6, my + hh * 0.7], [mx, my + hh], [mx - w * 0.6, my + hh * 0.7]]
                    : mmCirclePts(mx, my + hh * 0.2, w, hh, 12, 0, 0.03, 96);
                mmInk(g, P, { fill: MM.mouth, amp: amp * 0.4, seed: 97, bk, poly: false });
                g.save();
                g.beginPath();
                mmTrace(g, P, true);
                g.clip();
                mmDot(g, mx, my + hh * 1.05, Math.max(w, hh) * 0.62, MM.tongue);
                g.restore();
                mmInk(g, P, { lw: lw * 1.0, amp: amp * 0.4, seed: 97, bk, poly: false });
            }
        }
        g.restore();
    }
    function mookHoodMush(g, C, R, yaw, lw, amp, bk, pass) {
        const H = C.hood, P = C.__pouch;
        if (!P)
            return;
        const t = C.t || 0;
        if (pass !== 'back' && pass !== 'front')
            return;
        const bob = C.__bob !== undefined ? C.__bob : (C.bob || 0);
        if (H.peek) {
            const k = mmC01(Math.abs(H.peek)), side = H.peek > 0 ? 1 : -1;
            const D = 0.6 * R, cx = P.cx + side * 0.92 * R * Math.abs(Math.cos(yaw)), cy = -7.3 * R + bob + (1 - k) * 1.1 * R;
            g.save();
            g.beginPath();
            g.rect(cx - 3 * R, cy - 3 * R, 6 * R, (-6.75 * R + bob) - (cy - 3 * R));
            g.clip();
            const dome = mmCirclePts(cx, cy, D, D, 16, 0, 0.02, 104);
            mmInk(g, dome, { fill: MM_2020.mushHelmetRing ? MM.muRing : '#dfeefa', amp: amp * 0.5, seed: 105, bk });
            mmInk(g, mmCirclePts(cx + side * 0.08 * D, cy + 0.05 * D, 0.74 * D, 0.74 * D, 16, 0, 0.02, 106), { fill: MM.muFace, lw: lw * 0.7, amp: amp * 0.4, seed: 107, bk });
            const lk = H.look || [side * 0.6, 0.1], ex1 = cx - 0.24 * D, ex2 = cx + 0.3 * D, ey = cy - 0.08 * D;
            mmInk(g, mmCirclePts(ex1, ey, 0.24 * D, 0.24 * D, 12, 0, 0, 108), { fill: MM_2020.mushBigEyeBlue ? MM.muEyeBig : MM.white, lw: lw * 0.7 });
            mmInk(g, mmCirclePts(ex2, ey + 0.03 * D, 0.16 * D, 0.16 * D, 12, 0, 0, 109), { fill: MM.white, lw: lw * 0.7 });
            mmDot(g, ex1 + lk[0] * 0.1 * D, ey + lk[1] * 0.1 * D, 0.09 * D, MM.ink);
            mmDot(g, ex2 + lk[0] * 0.07 * D, ey + 0.05 * D + lk[1] * 0.07 * D, 0.065 * D, MM.ink);
            if (!MM_2020.mushSmallEyeNoLid) {
                g.save();
                g.beginPath();
                g.arc(ex2, ey + 0.03 * D, 0.16 * D, 0, Math.PI * 2);
                g.clip();
                g.fillStyle = MM.muEyePink;
                g.fillRect(ex2 - D, ey - D, 2 * D, D * 0.98);
                g.restore();
            }
            if (!MM_2020.mushHelmetRing) {
                g.globalAlpha = 0.55;
                g.strokeStyle = MM.white;
                g.lineWidth = D * 0.1;
                g.beginPath();
                g.arc(cx, cy, 0.78 * D, -2.5, -1.9);
                g.stroke();
                g.globalAlpha = 1;
            }
            mmInk(g, dome, { lw: lw * 0.9, amp: amp * 0.5, seed: 105, bk });
            if (H.shh) {
                const mk = [cx + side * 0.05 * D, cy + 0.55 * D - H.shh * 0.25 * D];
                mmTube(g, [[cx + side * 0.7 * D, cy + 1.3 * D], mk], 0.26 * D, MM.muRed, lw * 0.8);
                mmInk(g, mmCirclePts(mk[0], mk[1], 0.17 * D, 0.17 * D, 10, 0, 0, 110), { fill: MM.muBlue, lw: lw * 0.8 });
            }
            g.restore();
        }
        if (H.ant !== 0) {
            const wob = (H.wobble || 0) * Math.sin(t * 17), droop = H.droop || 0;
            let bx = P.cx + P.rx * 0.35, by = P.cy - P.ry * 0.8;
            if (H.peek) {
                const k = mmC01(Math.abs(H.peek)), side = H.peek > 0 ? 1 : -1;
                bx = mmLerp(bx, P.cx + side * 0.92 * R * Math.abs(Math.cos(yaw)) + 0.3 * R * side, k);
                by = mmLerp(by, -7.3 * R + bob - 0.55 * R, k);
            }
            const tipA = -1.25 + 0.35 * wob + 1.4 * droop;
            const L = R * (0.95 + 0.25 * (H.antUp || 0));
            const tip = [bx + Math.cos(tipA) * L, by + Math.sin(tipA) * L];
            mmInk(g, [[bx, by + 0.2 * R], [mmLerp(bx, tip[0], 0.5) + 0.08 * R, mmLerp(by, tip[1], 0.5)], tip], { closed: false, lw: lw * 0.9, amp: amp * 0.4, seed: 101, bk });
            mmInk(g, mmCirclePts(tip[0], tip[1], 0.2 * R, 0.2 * R, 10, 0, 0.03, 102), { fill: MM.muBlue, lw: lw * 0.9, amp: amp * 0.4, seed: 103, bk });
            C.__antTip = tip;
        }
    }
    function mm20Grow(P, k) {
        const seg = [];
        let L = 0;
        for (let i = 1; i < P.length; i++) {
            const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
            seg.push(l);
            L += l;
        }
        let r = mmC01(k) * L;
        const out = [P[0]];
        for (let i = 1; i < P.length; i++) {
            if (r >= seg[i - 1]) {
                out.push(P[i]);
                r -= seg[i - 1];
                continue;
            }
            const t = seg[i - 1] ? r / seg[i - 1] : 0;
            out.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]);
            break;
        }
        return out;
    }
    const MU_ROBE_2020 = [[2.3, 0.6], [2.1, 0.74], [1.9, 0.79], [1.6, 0.85], [1.25, 0.92], [1.0, 0.97], [0.8, 0.99], [0.55, 0.98], [0.35, 0.95], [0.2, 0.91], [0.08, 0.86]];
    const MU_CRATERS_2020 = [
        [[0.115, -0.589], [0.013, -0.589], [-0.045, -0.656], [-0.045, -0.693], [-0.006, -0.718], [-0.019, -0.755], [0.08, -0.889], [0.2, -0.972], [0.257, -0.879], [0.301, -0.755], [0.218, -0.626]],
        [[-0.321, -0.515], [-0.436, -0.577], [-0.538, -0.589], [-0.571, -0.62], [-0.493, -0.836], [-0.347, -0.776], [-0.263, -0.693], [-0.263, -0.571]],
        [[0.743, -0.449], [0.603, -0.454], [0.571, -0.497], [0.589, -0.664], [0.709, -0.838], [0.728, -0.825], [0.816, -0.738], [0.924, -0.597], [0.949, -0.556], [0.931, -0.532]],
        [[0.988, 0.402], [0.834, 0.338], [0.855, 0.316], [0.731, 0.221], [0.564, 0.172], [0.506, 0.117], [0.481, 0.031], [0.442, 0.018], [0.436, -0.122], [0.477, -0.124], [0.529, -0.185], [0.692, -0.086], [0.821, -0.049], [0.951, 0.034], [1.052, 0.121], [1.06, 0.295], [1.018, 0.383]],
        [[-0.981, 0.491], [-1.023, 0.404], [-1.053, 0.317], [-0.895, 0.348], [-0.745, 0.189], [-0.744, 0.331], [-0.705, 0.319], [-0.686, 0.337]],
        [[0.359, 0.479], [0.295, 0.479], [0.256, 0.442], [0.231, 0.454], [0.212, 0.374], [0.263, 0.35], [0.346, 0.221], [0.385, 0.221], [0.494, 0.313], [0.494, 0.387], [0.423, 0.454]],
        [[-0.244, 0.54], [-0.359, 0.528], [-0.417, 0.485], [-0.442, 0.362], [-0.429, 0.325], [-0.455, 0.301], [-0.398, 0.12], [-0.237, 0.264], [-0.135, 0.411], [-0.135, 0.485], [-0.179, 0.528]],
        [[-0.658, 0.882], [-0.685, 0.861], [-0.767, 0.788], [-0.796, 0.69], [-0.822, 0.644], [-0.628, 0.515], [-0.538, 0.515], [-0.468, 0.607], [-0.5, 0.747], [-0.619, 0.896]],
        [[-0.055, 1.099], [-0.225, 1.077], [-0.252, 1.071], [-0.128, 0.798], [-0.013, 0.773], [0.098, 0.874], [0.206, 1.081], [0.056, 1.099], [-0.014, 1.1]],
    ];
    const MU_SLEEVE_2020 = { pivot: [0.84, 0.66], len: 1.0, lean: 0.265, hw0: 0.09, hw1: 0.145, cut: 0.137, tip: 0.273, stroke: 0.36 };
    function mushDraw(g, C) {
        const h = C.h, D = h / 3.7, yaw = C.yaw || 0, t = C.t || 0, bk = mmBoil(t) + 7 + (C.seed | 0) * 13;
        const lw = Math.max(1.5, D * 0.075) * (C.lw || 1), amp = Math.max(0.35, D * 0.02);
        let sx = C.sx || 1, sy = C.sy || 1;
        const flat = C.flat || 0;
        if (flat >= 0.85)
            return mushPancake(g, C, D, lw, amp, bk, t);
        if (flat) {
            sy = mmLerp(sy, 0.16, flat);
            sx = mmLerp(sx, 2.3, flat);
        }
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(sx, sy);
        const walk = C.walk;
        let bob = 0, footLift = [0, 0];
        if (walk && walk.amt) {
            const ph = walk.ph * Math.PI * 2;
            bob = -Math.abs(Math.sin(ph)) * D * 0.18 * walk.amt;
            footLift = [Math.max(0, Math.sin(ph)) * D * 0.25 * walk.amt, Math.max(0, -Math.sin(ph)) * D * 0.25 * walk.amt];
        }
        bob -= (C.hop || 0) * D;
        const ca = Math.abs(Math.cos(yaw)), sa = Math.abs(Math.sin(yaw));
        const front = Math.cos(yaw);
        const ss = mmSeamAng(yaw);
        let hc, Dh = D, robeArms = null;
        const drawPull = (zx, yb, hw, hh, up) => {
            const P = up ? [[zx - hw, yb], [zx + hw, yb], [zx, yb - hh]] : [[zx - hw, yb - hh], [zx + hw, yb - hh], [zx, yb]];
            mmInk(g, P, { fill: MM.muYellow, lw: lw * 0.8, amp: amp * 0.4, seed: 133, bk });
        };
        const drawButton = (x, y, rx, ry, i) => mmInk(g, mmCirclePts(x, y, rx, ry, 12, 0, 0.03, 171 + i), { fill: MM.muYellow, lw: lw * 0.6, amp: amp * 0.3, seed: 172 + i, bk });
        if (!MM_2020.mushRobe) {
            const top = -1.66 * D + bob, hips = -0.52 * D + bob * 0.5;
            const legsM = [['R', -1], ['L', 1]].map(([s, out]) => {
                const [hx, d] = mmProj(out * 0.24 * D, 0, yaw), [fx, fd] = mmProj(out * 0.46 * D, 0.12 * D, yaw);
                const lift = s === 'R' ? footLift[0] : footLift[1];
                return { s, out, d: (d + fd) / 2, hip: [hx, hips - 0.1 * D], ank: [hx + (fx - hx) * 0.35, -0.2 * D - lift], foot: [fx + Math.sin(yaw) * 0.12 * D, -0.13 * D - lift] };
            }).sort((a, b) => a.d - b.d);
            const drawLegM = (L) => {
                mmTube(g, [L.hip, L.ank], 0.3 * D, muCol('suit', L.s), lw, { amp, seed: 113 + (L.s === 'R' ? 1 : 2), bk });
                const w = D * (0.4 + 0.1 * sa);
                mmInk(g, mmCirclePts(L.foot[0], L.foot[1], w, 0.15 * D, 14, 0, 0.03, 111), { fill: muCol('foot', L.s), lw, amp, seed: 112 + (L.s === 'R' ? 1 : 2), bk });
            };
            const hw = (a) => Math.sqrt(a * a * ca * ca + (0.8 * a) * (0.8 * a) * sa * sa) * D;
            const bot = hips;
            const suit = [[-hw(0.4), top], [-hw(0.44), top + 0.4 * D], [-hw(0.5), bot - 0.2 * D], [-hw(0.47), bot + 0.02 * D], [0, bot + 0.1 * D],
                [hw(0.47), bot + 0.02 * D], [hw(0.5), bot - 0.2 * D], [hw(0.44), top + 0.4 * D], [hw(0.4), top]];
            const sxs = (a) => Math.sin(ss) * 0.8 * a * D;
            const seam = [[sxs(0.4), top - 0.6 * D], [sxs(0.44), top + 0.3 * D], [sxs(0.5), bot], [sxs(0.5), bot + 0.6 * D]];
            const armA = C.arms || {};
            const arms = [['R', -1], ['L', 1]].map(([s, out]) => {
                const [ang, len] = armA[s] || [1.25, 1];
                const [px, d] = mmProj(out * 0.4 * D, 0, yaw);
                const a = ang * out * Math.max(0.4, ca) + (walk && walk.amt ? Math.sin(walk.ph * Math.PI * 2 + (s === 'R' ? 0 : Math.PI)) * 0.3 * walk.amt : 0);
                const L = 0.55 * D * len;
                const base = [px, top + 0.3 * D], tip = [px + Math.sin(a) * L, base[1] + Math.cos(a) * L];
                return { s, d, base, tip, a };
            }).sort((a, b) => a.d - b.d);
            const drawArm = (A) => {
                mmTube(g, [A.base, [mmLerp(A.base[0], A.tip[0], 0.5), mmLerp(A.base[1], A.tip[1], 0.5) + 0.03 * D], A.tip], 0.28 * D, muCol('suit', A.s === 'R' ? 'R' : 'L'), lw, { amp, seed: 121 + (A.s === 'R' ? 1 : 2), bk });
                mmInk(g, mmCirclePts(A.tip[0], A.tip[1], 0.18 * D, 0.17 * D, 10, 0, 0.04, 123), { fill: muCol('mitt', A.s), lw, amp, seed: 124 + (A.s === 'R' ? 1 : 2), bk });
            };
            for (const A of arms)
                if (A.d < -0.2 * D)
                    drawArm(A);
            for (const L of legsM)
                drawLegM(L);
            const [cL, cR] = mmPair(yaw, muCol('suit', 'R'), muCol('suit', 'L'));
            mmSplit(g, suit, seam, cL, cR, { lw, amp, seed: 131, bk });
            if (front > 0.15) {
                const zx = Math.sin(yaw) * 0.8 * 0.42 * D;
                const zy0 = top + 0.3 * D, zy1 = bot - 0.08 * D;
                mmInk(g, [[zx, zy0], [zx + Math.sin(yaw) * 0.05 * D, zy1]], { closed: false, lw: lw * 0.7, amp: amp * 0.5, seed: 132, bk });
                if (MM_2020.mushSeamStitched) {
                    [0.27, 0.49, 0.72].forEach((f, i) => {
                        const y = mmLerp(zy0, zy1, f), x = zx + Math.sin(yaw) * 0.05 * D * f;
                        mmInk(g, [[x - 0.06 * D * ca, y - 0.02 * D], [x + 0.06 * D * ca, y + 0.02 * D]], { closed: false, lw: lw * 0.7, amp: amp * 0.3, seed: 135 + i, bk });
                    });
                }
                if (MM_2020.mushButtons) {
                    [[0.13, 0.075], [0.35, 0.056], [0.6, 0.05]].forEach(([f, r], i) => {
                        const X = -0.22 * D, Z = 0.8 * 0.46 * D * Math.sqrt(Math.max(0, 1 - (0.22 / 0.46) ** 2));
                        const [bx, bd] = mmProj(X, Z, yaw);
                        if (bd > 0.05 * D)
                            drawButton(bx, mmLerp(zy0, zy1, f), r * D * Math.max(0.3, bd / Z), r * D, i);
                    });
                }
                if (MM_2020.mushSeamStitched)
                    drawPull(zx, top + 0.3 * D, 0.12 * D, 0.26 * D, true);
                else
                    mmInk(g, [[zx - 0.12 * D, top + 0.06 * D], [zx + 0.12 * D, top + 0.06 * D], [zx, top + 0.32 * D]], { fill: MM.muYellow, lw: lw * 0.8, amp: amp * 0.4, seed: 133, bk });
            }
            for (const A of arms)
                if (A.d >= -0.2 * D)
                    drawArm(A);
            hc = [0, top - 0.86 * D];
        }
        else {
            const Lr = MM_2020.mushRobeLen, Rh = 3.47 * D / (Lr + 2), ky = Lr / 2;
            Dh = Rh / 0.965;
            const sq = mmClamp(C.squash || 0, -1, 1), qy = Math.exp(-0.55 * sq);
            const bulge = (u) => 1 + 0.18 * sq * (0.5 - u);
            let A0 = 0, A1 = 0;
            for (let i = 1; i < MU_ROBE_2020.length; i++) {
                const [y0, a0] = MU_ROBE_2020[i - 1], [y1, a1] = MU_ROBE_2020[i], dy = y0 - y1;
                A0 += (a0 + a1) * 0.5 * dy;
                A1 += (a0 * bulge(y0 / 2.3) + a1 * bulge(y1 / 2.3)) * 0.5 * dy;
            }
            const qx = A0 / (A1 * qy);
            const up2y = (up) => -up * Rh + bob * mmC01(up / (Lr * qy));
            const aAt = (u) => {
                const P = MU_ROBE_2020;
                if (u >= P[0][0])
                    return P[0][1] * bulge(1);
                if (u <= P[P.length - 1][0])
                    return P[P.length - 1][1] * bulge(0);
                for (let i = 1; i < P.length; i++)
                    if (u >= P[i][0]) {
                        const k = (u - P[i][0]) / (P[i - 1][0] - P[i][0]);
                        return mmLerp(P[i][1], P[i - 1][1], k) * bulge(u / 2.3);
                    }
                return P[0][1];
            };
            const hw = (a) => Math.sqrt(a * a * ca * ca + (0.8 * a) * (0.8 * a) * sa * sa) * Rh;
            const ins = 0.5 * lw, side = [];
            for (const [u, a] of MU_ROBE_2020)
                side.push([hw(a * bulge(u / 2.3) * qx) - ins, up2y(u * ky * qy)]);
            const hemA = 0.86 * bulge(0) * qx;
            const robe = [...side.map(p => [-p[0], p[1]]), [-hw(hemA * 0.93) + ins, up2y(0.012) - ins], [-hw(hemA * 0.4), up2y(0) - ins], [hw(hemA * 0.4), up2y(0) - ins], [hw(hemA * 0.93) - ins, up2y(0.012) - ins], ...side.slice().reverse()];
            const sAt = (u) => Math.sin(ss) * 0.8 * aAt(u) * qx * Rh;
            const seam = [[sAt(2.3), up2y(2.3 * ky * qy) - Rh]];
            for (const [u] of MU_ROBE_2020)
                seam.push([sAt(u), up2y(u * ky * qy)]);
            seam.push([sAt(0.05), up2y(0) + 0.6 * Rh]);
            const onRobe = (X, u) => {
                const a = aAt(u) * qx * Rh, Z = 0.8 * a * Math.sqrt(Math.max(0, 1 - (X / a) * (X / a)));
                const [x, d] = mmProj(X, Z, yaw);
                const nX = X / (a * a), nZ = Z / (0.64 * a * a), nl = Math.hypot(nX, nZ) || 1;
                return { x, y: up2y(u * ky * qy), d, face: (-nX * Math.sin(yaw) + nZ * Math.cos(yaw)) / nl };
            };
            const Rw = Rh - 0.525 * lw, S0 = MU_SLEEVE_2020;
            const shUp = Lr * qy;
            const hcY = up2y(shUp) - Rh;
            const armA = C.arms || {}, rest = MM_2020.mushArmRest;
            const toHis = (a) => a <= rest ? a * S0.lean / rest : S0.lean + (a - rest) * (Math.PI - S0.lean) / (Math.PI - rest);
            const kc = Math.abs(Math.cos(yaw));
            const Qr = mmWob(robe, 131, amp, bk);
            const arms = [['R', -1], ['L', 1]].map(([s, out]) => {
                const [angF, len, fwd] = armA[s] || [rest, 1, 0], cfw = Math.cos(fwd || 0), sfw = Math.sin(fwd || 0);
                const ang = toHis(angF) + (walk && walk.amt ? Math.sin(walk.ph * Math.PI * 2 + (s === 'R' ? 0 : Math.PI)) * 0.3 * walk.amt : 0);
                const PX = out * S0.pivot[0] * Rw * Math.min(qx, 1), PY = hcY + S0.pivot[1] * Rw;
                const L = S0.len * Rw * (len === undefined ? 1 : len) * Math.sqrt(qy);
                const CX = PX + out * Math.sin(ang) * L * cfw, CY = PY + Math.cos(ang) * L * cfw;
                const [p0, d0] = mmProj(PX, 0, yaw), [p1, d1] = mmProj(CX, sfw * L, yaw);
                let ax = p1 - p0, ay = CY - PY;
                const al = Math.hypot(ax, ay) || 1;
                ax /= al;
                ay /= al;
                let nx = -ay, ny = ax;
                if (nx * (out * Math.cos(yaw) || 1) < 0) {
                    nx = -nx;
                    ny = -ny;
                }
                const at = (f, v) => [p0 + ax * f + nx * v, PY + ay * f + ny * v];
                const hwAt = (f) => { const u = mmC01(f / al); return (S0.hw1 - (S0.hw1 - S0.hw0) * (1 - u) * (1 - u)) * Rw; };
                const cut = S0.cut * Rw * kc, fo = al - cut, fi = al + cut, fs = S0.stroke * al;
                const P = [];
                for (let i = 0; i <= 6; i++) {
                    const f = fo * i / 6;
                    P.push(at(f, hwAt(f) - 0.5 * lw));
                }
                const k0 = P.length;
                for (const f of [fi, mmLerp(fi, fs, 0.25), mmLerp(fi, fs, 0.5), mmLerp(fi, fs, 0.75), fs, fs * 0.5, 0])
                    P.push(at(f, -hwAt(f) - 0.03 * Rw));
                P.push(at(-0.07 * Rw, -0.03 * Rw), at(-0.09 * Rw, 0.03 * Rw));
                const sd = s === 'R' ? 1 : 2;
                const Q = mmWob(P, 121 + sd, amp * 0.6, bk);
                const mitt = [at(fo, hwAt(fo)), at(al + 0.06 * Rw, mmLerp(0.1, 0.125, kc) * Rw), at(al + 0.19 * Rw, mmLerp(0.06, 0.075, kc) * Rw),
                    at(al + S0.tip * Rw, 0.014 * Rw * kc), at(al + mmLerp(0.13, 0.19, kc) * Rw, -mmLerp(0.08, 0.03, kc) * Rw), at(fi, -hwAt(fi) - 0.03 * Rw)];
                return { s, sd, d: (d0 + d1) / 2, Q, inner: Q.slice(k0, k0 + 5), up: Q.slice(k0 + 5), mitt, col: muCol('suit', s), P0: [p0, PY], al, rise: -Math.cos(ang), fwd: (d1 - d0) / L,
                    hand: at(al + 0.11 * Rw, 0), hAng: Math.atan2(ay, ax) };
            });
            const feet = [['R', -1], ['L', 1]].map(([s, out]) => {
                const X = out * 0.795 * Rw * qx, Z = 0.5 * Rh, [x, d] = mmProj(X, Z, yaw), lift = s === 'R' ? footLift[0] : footLift[1];
                return { s, out, d, x: x + Math.sign(Math.sin(yaw)) * 0.06 * Rh * sa, lift };
            }).sort((a, b) => a.d - b.d);
            const drawFoot = (F) => {
                const fw = mmLerp(0.26, 0.3, sa) * Rh * Math.sqrt(qx), fh = 0.23 * Rh, y0 = -F.lift + 0.01 * Rh, P = [];
                for (let i = 0; i <= 10; i++) {
                    const a = Math.PI * (1 - i / 10);
                    P.push([F.x + Math.cos(a) * fw, y0 - Math.sin(a) * fh]);
                }
                P.push([F.x + fw * 0.7, y0 + 0.005 * Rh], [F.x - fw * 0.7, y0 + 0.005 * Rh]);
                mmInk(g, P, { fill: muCol('foot', F.s), lw, amp: amp * 0.6, seed: 112 + (F.s === 'R' ? 1 : 2), bk, poly: false });
            };
            const drawMitt = (A) => {
                if (C.inHand && C.inHand.under)
                    C.inHand(g, A.s, A.hand, A.hAng, Rw, A.d);
                mmInk(g, A.mitt, { fill: muCol('mitt', A.s), lw, amp: amp * 0.5, seed: 124 + A.sd, bk, poly: false });
            };
            robeArms = { arms, drawMitt, Rw };
            const behind = (A) => A.d < -0.25 * Rw;
            const fade = (A) => mmSeg(Math.abs(A.d), 0.12 * Rw, 0.4 * Rw);
            const fillArm = (A) => { g.beginPath(); mmTrace(g, A.Q, true); g.fillStyle = A.col; g.fill(); };
            for (const F of feet)
                if (F.d < 0)
                    drawFoot(F);
            g.save();
            g.lineJoin = 'round';
            g.strokeStyle = MM.ink;
            g.lineWidth = 2 * lw;
            g.beginPath();
            mmTrace(g, Qr, true);
            g.stroke();
            for (const A of arms) {
                g.beginPath();
                mmTrace(g, A.Q, true);
                g.stroke();
            }
            g.restore();
            for (const A of arms)
                if (A.d < 0) {
                    fillArm(A);
                    if (behind(A))
                        drawMitt(A);
                }
            const [cL, cR] = mmPair(yaw, muCol('suit', 'R'), muCol('suit', 'L'));
            mmSplit(g, Qr, seam, cL, cR, { lw: 0 });
            if (front > 0.15) {
                const pullB = (Lr - 0.23) * qy, pullT = (Lr - 0.07) * qy;
                const uTop = pullB / (ky * qy);
                if (MM_2020.mushSeamStitched) {
                    const S = [];
                    for (let i = 0; i <= 8; i++) {
                        const u = mmLerp(uTop, 0.02, i / 8);
                        S.push([sAt(u), up2y(u * ky * qy)]);
                    }
                    mmInk(g, S, { closed: false, lw: lw * 0.7, amp: amp * 0.5, seed: 132, bk });
                    [1.42, 0.99, 0.54].forEach((u, i) => {
                        const a = onRobe(-0.065 * Rh, u + 0.04), b = onRobe(0.065 * Rh, u - 0.04);
                        mmInk(g, [[a.x, a.y], [b.x, b.y]], { closed: false, lw: lw * 0.7, amp: amp * 0.3, seed: 135 + i, bk });
                    });
                }
                else {
                    const S = [];
                    for (let i = 0; i <= 8; i++) {
                        const u = mmLerp(uTop, 0.02, i / 8);
                        S.push([sAt(u), up2y(u * ky * qy)]);
                    }
                    mmInk(g, S, { closed: false, lw: lw * 0.7, amp: amp * 0.5, seed: 132, bk });
                }
                if (MM_2020.mushButtons) {
                    [[1.68, 0.105], [1.26, 0.078], [0.77, 0.072]].forEach(([u, r], i) => {
                        const B = onRobe(-0.41 * Rh * qx, u);
                        if (B.face > 0.08)
                            drawButton(B.x, B.y, r * Rh * Math.max(0.3, B.face), r * Rh, i);
                    });
                }
                const zx = sAt(uTop), pw = 0.15 * Rh * Math.max(0.4, front);
                if (MM_2020.mushSeamStitched)
                    drawPull(zx, up2y(pullB), pw, (pullT - pullB) * Rh, true);
                else
                    drawPull(zx, up2y(pullT), pw, (pullT - pullB) * Rh, false);
            }
            for (const A of arms)
                if (A.d >= 0)
                    fillArm(A);
            const inkLine = (P, closed, clipP) => {
                g.save();
                if (clipP) {
                    g.beginPath();
                    mmTrace(g, clipP, true);
                    g.clip();
                }
                g.beginPath();
                mmTrace(g, P, closed);
                g.lineWidth = lw;
                g.strokeStyle = MM.ink;
                g.lineJoin = 'round';
                g.lineCap = 'round';
                g.stroke();
                g.restore();
            };
            for (const A of arms) {
                const k = fade(A);
                if (A.d >= 0) {
                    if (k >= 1)
                        inkLine(A.Q, true, Qr);
                    else
                        inkLine(k > 0 ? A.inner.concat(mm20Grow([A.inner[A.inner.length - 1], A.up[0], A.up[1]], k).slice(1)) : A.inner, false);
                }
                else if (k < 0.5)
                    inkLine(A.inner, false);
                else
                    inkLine(Qr, true, A.Q);
            }
            for (const A of arms)
                if (!behind(A))
                    drawMitt(A);
            for (const F of feet)
                if (F.d >= 0)
                    drawFoot(F);
            hc = [0, hcY];
        }
        const ant = C.ant || {};
        const A20 = MM_2020.mushAntenna2020;
        const antPhi = 0.62, antA = antPhi + yaw, antX = hc[0] + Math.sin(antA) * 0.72 * Dh, antD = A20 ? Math.sin(0.715) * Math.sin(yaw) : Math.cos(antA);
        const drawAnt = () => {
            const wob = (ant.wobble || 0) * Math.sin(t * 19) + 0.08 * Math.sin(t * 2.3 + 1), droop = ant.droop || 0;
            if (A20) {
                const Rh = 0.965 * Dh, U = Rh - 0.525 * lw, n3 = [-Math.sin(0.715), -Math.cos(0.715)];
                const [bx0] = mmProj(n3[0], 0, yaw);
                const P0 = [hc[0] + bx0 * 1.18 * U, hc[1] + n3[1] * 1.18 * U];
                let ux = bx0, uy = n3[1];
                const ul = Math.hypot(ux, uy) || 1;
                ux /= ul;
                uy /= ul;
                const turn = wob * 0.5 + droop * 1.5 * (ux < 0 ? -1 : 1), cu = Math.cos(turn), su = Math.sin(turn);
                const vx = ux * cu - uy * su, vy = ux * su + uy * cu, L = U * (0.11 + 0.2 * (ant.up || 0));
                const bw = 0.185 * U, bh = 0.11 * U, nx = -uy, ny = ux;
                if (MM_2020.mushAntennaBox)
                    mmInk(g, [[P0[0] - nx * bw - ux * bh, P0[1] - ny * bw - uy * bh], [P0[0] + nx * bw - ux * bh, P0[1] + ny * bw - uy * bh], [P0[0] + nx * bw + ux * bh, P0[1] + ny * bw + uy * bh], [P0[0] - nx * bw + ux * bh, P0[1] - ny * bw + uy * bh]], { fill: MM.muRed, lw: lw * 0.9, amp: amp * 0.3, seed: 141, bk });
                else
                    mmInk(g, mmCirclePts(P0[0], P0[1], 0.13 * Dh, 0.08 * Dh, 8, Math.atan2(uy, ux) + Math.PI / 2, 0), { fill: MM.muRed, lw: lw * 0.8 });
                const s0 = [P0[0] + ux * bh, P0[1] + uy * bh], tip = [s0[0] + vx * L, s0[1] + vy * L];
                mmInk(g, [s0, [tip[0] + vx * 0.03 * U, tip[1] + vy * 0.03 * U]], { closed: false, lw: lw * 1.1, amp: amp * 0.2, seed: 142, bk });
                const ball = [tip[0] + vx * 0.138 * U, tip[1] + vy * 0.138 * U];
                mmInk(g, mmCirclePts(ball[0], ball[1], 0.138 * U, 0.138 * U, 10, 0, 0.03, 143), { fill: MM.muBlue, lw: lw * 0.9, amp: amp * 0.4, seed: 144, bk });
                return ball;
            }
            const bx = antX, by = hc[1] - 0.72 * Dh;
            const a = -1.35 + 0.35 * Math.sin(antA) + wob * 0.5 + droop * 1.5;
            const L = Dh * (0.72 + 0.2 * (ant.up || 0));
            const mid = [bx + Math.cos(a - 0.35) * L * 0.55, by + Math.sin(a - 0.35) * L * 0.55], tip = [bx + Math.cos(a) * L, by + Math.sin(a) * L];
            if (MM_2020.mushAntennaBox) {
                const ux = Math.cos(a - 0.35), uy = Math.sin(a - 0.35), nx = -uy, ny = ux, bw = 0.12 * Dh, bh = 0.1 * Dh, c = [bx - ux * 0.02 * Dh, by + 0.02 * Dh];
                mmInk(g, [[c[0] - nx * bw - ux * bh, c[1] - ny * bw - uy * bh], [c[0] + nx * bw - ux * bh, c[1] + ny * bw - uy * bh], [c[0] + nx * bw + ux * bh, c[1] + ny * bw + uy * bh], [c[0] - nx * bw + ux * bh, c[1] - ny * bw + uy * bh]], { fill: MM.muRed, lw: lw * 0.8 });
            }
            else
                mmInk(g, mmCirclePts(bx, by + 0.02 * Dh, 0.13 * Dh, 0.08 * Dh, 8, 0, 0, 141), { fill: MM.muRed, lw: lw * 0.8 });
            mmInk(g, [[bx, by], mid, tip], { closed: false, lw: lw * 0.9, amp: amp * 0.4, seed: 142, bk });
            mmInk(g, mmCirclePts(tip[0], tip[1], 0.15 * Dh, 0.15 * Dh, 10, 0, 0.03, 143), { fill: MM.muBlue, lw: lw * 0.9, amp: amp * 0.4, seed: 144, bk });
            return tip;
        };
        let antTip = null;
        if (antD < 0)
            antTip = drawAnt();
        const ring = MM_2020.mushHelmetRing;
        const RwH = 0.965 * Dh - 0.525 * lw;
        const dome = ring ? mmCirclePts(hc[0], hc[1], 0.965 * Dh, 0.965 * Dh, 26, 0, 0.02, 151) : mmCirclePts(hc[0], hc[1], 0.98 * Dh, 0.95 * Dh, 26, 0, 0.02, 151);
        mmInk(g, dome, { fill: ring ? MM.muRing : '#dfeefa', amp, seed: 152, bk });
        const fv = Math.cos(yaw);
        const F0x = ring ? 0.872 * RwH - 0.4 * lw : 0.74 * Dh, F0y = ring ? F0x : 0.74 * Dh, fdy = ring ? 0 : 0.06 * Dh;
        const slide = ring ? 1.3 * mmSmooth(mmSeg(0.15 - fv, 0, 0.6)) : 0;
        if (fv > (ring ? -0.45 : -0.1)) {
            const fx = hc[0] + Math.sin(yaw) * (0.26 + slide) * Dh, fy = hc[1] + fdy, frx = F0x * Math.max(0.5, 0.55 + 0.45 * fv), fry = F0y;
            g.save();
            g.beginPath();
            mmTrace(g, dome, true);
            g.clip();
            const face = mmCirclePts(fx, fy, frx, fry, 22, 0, 0.02, 153);
            mmInk(g, face, { fill: MM.muFace, lw: lw * 0.8, amp: amp * 0.6, seed: 154, bk });
            const F20 = MM_2020.mushFace2020;
            g.save();
            g.beginPath();
            mmTrace(g, face, true);
            g.clip();
            if (MM_2020.mushCraters) {
                const k = MM_2020.mushCraterK;
                MU_CRATERS_2020.forEach((P, i) => {
                    let cx = 0, cy = 0;
                    for (const p of P) {
                        cx += p[0];
                        cy += p[1];
                    }
                    cx /= P.length;
                    cy /= P.length;
                    const Q = P.map(([u, v]) => [fx + (cx + (u - cx) * k) * frx, fy + (cy + (v - cy) * k) * fry]);
                    mmInk(g, Q, { fill: MM.muSpot, lw: lw * 0.28, ink: MM.muCraterEdge, amp: amp * 0.3, seed: 190 + i, bk, poly: false });
                });
            }
            else
                for (const [u, v, r] of [[-0.45, 0.42, 0.1], [0.5, 0.5, 0.07], [0.35, -0.55, 0.06], [-0.6, -0.2, 0.05]])
                    mmDot(g, fx + u * frx, fy + v * fry, r * Dh, MM.muSpot);
            mushFace(g, C, Dh, yaw, fx, fy, frx, fry, lw, amp, bk, t, F20 ? { F0: F0x, U: RwH } : undefined);
            g.restore();
            if (MM_2020.mushCraters || F20)
                mmInk(g, face, { lw: lw * 0.8, amp: amp * 0.6, seed: 154, bk });
            g.restore();
        }
        else if (!ring) {
            g.save();
            g.beginPath();
            mmTrace(g, dome, true);
            g.clip();
            mmInk(g, mmCirclePts(hc[0] - Math.sin(yaw) * 0.2 * Dh, hc[1] + fdy, F0x, F0y, 22, 0, 0.02, 153), { fill: MM.muFace, lw: lw * 0.8, amp: amp * 0.6, seed: 154, bk });
            g.restore();
        }
        if (!ring) {
            g.save();
            g.globalAlpha = 0.55;
            g.strokeStyle = MM.white;
            g.lineWidth = Dh * 0.09;
            g.lineCap = 'round';
            g.beginPath();
            g.arc(hc[0], hc[1], 0.8 * Dh, -2.55, -1.95);
            g.stroke();
            g.globalAlpha = 1;
            g.restore();
        }
        mmInk(g, dome, { lw: lw * 1.05, amp, seed: 152, bk });
        if (robeArms)
            for (const A of robeArms.arms) {
                if (A.d < 0.2 * robeArms.Rw)
                    continue;
                const sl = mmC01((Math.max(A.rise, A.fwd) - 0.3) / 0.5);
                if (sl <= 0)
                    continue;
                const Rc = (1 - sl) * (A.al + 0.35 * robeArms.Rw);
                g.save();
                g.beginPath();
                g.rect(-1e4, -1e4, 2e4, 2e4);
                g.arc(A.P0[0], A.P0[1], Math.max(0.01, Rc), 0, Math.PI * 2, true);
                g.clip('evenodd');
                g.beginPath();
                mmTrace(g, mmWob(dome, 152, amp, bk), true);
                g.clip();
                g.beginPath();
                mmTrace(g, A.Q, true);
                g.fillStyle = A.col;
                g.fill();
                g.lineWidth = lw;
                g.strokeStyle = MM.ink;
                g.lineJoin = 'round';
                g.stroke();
                robeArms.drawMitt(A);
                g.restore();
            }
        if (antD >= 0)
            antTip = drawAnt();
        if (C.inHand && !C.inHand.under && robeArms)
            for (const A of robeArms.arms)
                C.inHand(g, A.s, A.hand, A.hAng, robeArms.Rw, A.d);
        g.restore();
        return { D, top: C.y + (hc[1] - 0.95 * Dh) * sy, antTip: antTip ? [C.x + antTip[0] * sx, C.y + antTip[1] * sy] : null };
    }
    function mushPancake(g, C, D, lw, amp, bk, t) {
        const x = C.x, y = C.y, w = D * 2.3, hh = D * 0.26, open = C.eyes && C.eyes.lid !== undefined ? 1 - C.eyes.lid : 0;
        const mat = mmCirclePts(x, y - hh * 0.55, w, hh, 30, 0, 0.02, 181);
        mmSplit(g, mat, [[x, y - 2 * hh - 10], [x, y + 10]], MM.muBlue, MM.muRed, { lw, amp, seed: 182, bk });
        const face = mmCirclePts(x + D * 0.1, y - hh * 0.95, D * 0.95, hh * 0.62, 24, 0, 0.02, 183);
        mmInk(g, face, { fill: MM.muFace, lw: lw * 0.8, amp: amp * 0.6, seed: 184, bk });
        for (const [ex, er] of [[-0.35, 0.24], [0.42, 0.17]]) {
            const cx = x + D * 0.1 + ex * D, cy = y - hh * 1.0;
            if (open > 0.05) {
                mmInk(g, mmCirclePts(cx, cy, er * D, er * D * 0.55 * open + 1, 12, 0, 0, 185), { fill: ex < 0 && MM_2020.mushBigEyeBlue ? MM.muEyeBig : MM.white, lw: lw * 0.8 });
                mmDot(g, cx + (C.eyes.look ? C.eyes.look[0] * er * D * 0.3 : 0), cy, er * D * 0.3 * Math.min(1, open * 1.5), MM.ink);
            }
            else
                mmInk(g, [[cx - er * D, cy], [cx + er * D, cy]], { closed: false, lw: lw * 0.9 });
        }
        return { D, top: y - hh * 2, antTip: null };
    }
    function mushFace(g, C, D, yaw, fx, fy, frx, fry, lw, amp, bk, t, G) {
        const E = C.eyes || {}, M = C.mouth || (C.talk > 0.06 ? { open: C.talk } : {});
        const F20 = MM_2020.mushFace2020 && G;
        const U = F20 ? G.U : 0, kx = F20 ? frx / G.F0 : 1;
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor((t + 0.9) / 4.3);
            const bt = bi * 4.3 + mmH2(bi, 55) * 3 - 0.9;
            blink = (t >= bt && t < bt + 0.12) ? 1 : 0;
        }
        else
            blink = C.blink;
        const sh = Math.sin(yaw) * 0.35 * frx;
        const lk = E.look || [0, 0];
        const big = F20 ? { x: fx + sh - 0.49 * U * kx, y: fy - 0.10 * U, r: (0.29 * U + 0.45 * lw) * (1 + 0.12 * (E.wide || 0)), pr: 0.03 * U, big: 1 }
            : { x: fx - 0.36 * frx + sh, y: fy - 0.12 * fry, r: 0.3 * D * (1 + 0.12 * (E.wide || 0)), big: 1 };
        const small = F20 ? { x: fx + sh + 0.31 * U * kx, y: fy - 0.20 * U, r: (0.147 * U + 0.45 * lw) * (1 + 0.12 * (E.wide || 0)), pr: 0.026 * U }
            : { x: fx + 0.4 * frx + sh, y: fy - 0.06 * fry, r: 0.19 * D * (1 + 0.12 * (E.wide || 0)) };
        const lid = Math.max(E.lid || 0, blink);
        if ((E.wince || 0) > 0.5) {
            for (const [e, sd] of [[big, 1], [small, -1]]) {
                const r = e.r * 0.85;
                mmInk(g, [[e.x - sd * r, e.y - r * 0.62], [e.x + sd * r * 0.55, e.y], [e.x - sd * r, e.y + r * 0.62]], { closed: false, lw: lw * 1.15, amp: amp * 0.3, seed: 161, bk });
            }
        }
        else if ((E.happy || 0) > 0.5) {
            for (const e of [big, small])
                mmInk(g, [[e.x - e.r, e.y + e.r * 0.2], [e.x, e.y - e.r * 0.6], [e.x + e.r, e.y + e.r * 0.2]], { closed: false, lw: lw * 1.1, amp: amp * 0.3, seed: 161, bk });
        }
        else {
            for (const [e, droop0] of [[big, 0], [small, 0.42]]) {
                const droop = MM_2020.mushSmallEyeNoLid ? 0 : droop0;
                const P = mmCirclePts(e.x, e.y, e.r, e.r, 14, 0, 0.02, 162);
                const white = e.big && MM_2020.mushBigEyeBlue ? MM.muEyeBig : MM.white;
                mmInk(g, P, { fill: white, lw: lw * 0.9, amp: amp * 0.3, seed: 163, bk });
                if (F20)
                    mmDot(g, e.x + lk[0] * e.r * 0.45, e.y + lk[1] * e.r * 0.4, e.pr, MM.ink);
                else
                    mmDot(g, e.x + lk[0] * e.r * 0.45 + e.r * 0.12, e.y + lk[1] * e.r * 0.4 + (droop0 ? e.r * 0.25 : 0), e.r * 0.28, MM.ink);
                const L = mmC01(Math.max(droop, lid));
                if (L > 0.02) {
                    g.save();
                    g.beginPath();
                    mmTrace(g, P, true);
                    g.clip();
                    g.fillStyle = droop ? MM.muEyePink : MM.muFace;
                    g.fillRect(e.x - e.r * 1.2, e.y - e.r * 1.2, e.r * 2.4, e.r * 2.4 * L);
                    g.beginPath();
                    g.moveTo(e.x - e.r * 1.2, e.y - e.r * 1.2 + e.r * 2.4 * L);
                    g.lineTo(e.x + e.r * 1.2, e.y - e.r * 1.2 + e.r * 2.4 * L);
                    g.lineWidth = lw * 0.8;
                    g.strokeStyle = MM.ink;
                    g.stroke();
                    g.restore();
                    mmInk(g, P, { lw: lw * 0.9, amp: amp * 0.3, seed: 163, bk });
                }
            }
        }
        if (F20) {
            const N = [], A = 1.15, nx0 = fx + sh - 0.0375 * U * kx, ny0 = fy + 0.046 * U;
            for (let i = 0; i <= 6; i++) {
                const a = -A + 2 * A * i / 6;
                N.push([nx0 - 0.065 * U * kx * (Math.cos(a) - Math.cos(A)) / (1 - Math.cos(A)), ny0 + 0.108 * U * Math.sin(a) / Math.sin(A)]);
            }
            mmInk(g, N, { closed: false, lw: lw * 0.85, amp: amp * 0.3, seed: 164, bk });
        }
        else
            mmInk(g, [[fx + sh + 0.02 * D, fy + 0.2 * fry], [fx + sh - 0.06 * D, fy + 0.26 * fry], [fx + sh + 0.01 * D, fy + 0.31 * fry]], { closed: false, lw: lw * 0.7, amp: amp * 0.3, seed: 164, bk });
        const open = mmC01(M.open || 0), shape = M.shape || (F20 && MM_2020.mushSmile2020 ? 'smile' : 'line');
        const mx = F20 ? fx + sh + 0.28 * U * kx : fx + sh + 0.02 * D, my = F20 ? fy + 0.585 * U : fy + 0.5 * fry;
        if (shape === 'grin' || open > 0.1) {
            const w = 0.2 * D * (shape === 'grin' ? 1.5 : 1), hh = 0.05 * D + open * 0.18 * D;
            const P = shape === 'grin' ? [[mx - w, my - hh * 0.2], [mx + w, my - hh * 0.2], [mx + w * 0.5, my + hh], [mx - w * 0.5, my + hh]] : mmCirclePts(mx, my, w * 0.7, hh, 10, 0, 0, 165);
            mmInk(g, P, { fill: MM.mouth, lw: lw * 0.8, amp: amp * 0.3, seed: 166, bk, poly: false });
        }
        else if (shape === 'frown') {
            mmInk(g, [[mx - 0.12 * D, my + 0.04 * D], [mx, my - 0.03 * D], [mx + 0.12 * D, my + 0.04 * D]], { closed: false, lw: lw * 0.8, amp: amp * 0.3, seed: 167, bk });
        }
        else if (shape === 'smile') {
            if (F20)
                mmInk(g, [[-0.105, -0.012], [-0.06, 0.03], [0, 0.048], [0.06, 0.035], [0.105, -0.03], [0.07, -0.002], [0, 0.012], [-0.07, 0.002]]
                    .map(([u, v]) => [mx + u * U * kx, my + v * U]), { fill: MM.ink, lw: lw * 0.3, amp: amp * 0.2, seed: 167, bk, poly: false });
            else
                mmInk(g, [[mx - 0.14 * D, my - 0.03 * D], [mx, my + 0.05 * D], [mx + 0.14 * D, my - 0.03 * D]], { closed: false, lw: lw * 0.8, amp: amp * 0.3, seed: 167, bk });
        }
        else {
            mmInk(g, [[mx - 0.08 * D, my], [mx + 0.08 * D, my + 0.01 * D]], { closed: false, lw: lw * 0.8, amp: amp * 0.3, seed: 167, bk });
        }
    }
    function dhCarSpareHelmet(g, U) {
        if (MM_2020.mushSpareFit && MM_2020.mushRobe && MM_2020.mushHelmetRing)
            return mm20SpareHelmet(g, U);
        const D = U.h / 3.7, yaw = U.yaw || 0, t = U.t || 0, bk = mmBoil(t) + 7 + 26;
        const lw = Math.max(1.5, D * 0.075), amp = Math.max(0.35, D * 0.02);
        const top = -1.66 * D - (U.hop || 0) * D, hcY = top - 0.86 * D, f = Math.sin(yaw), fc = Math.cos(yaw);
        g.save();
        g.translate(U.x, U.y);
        g.rotate(U.lean || 0);
        g.scale(U.sx || 1, U.sy || 1);
        const cx = -0.05 * D * f, by = hcY - 0.78 * D, w = 0.42 * D, hh = 0.3 * D;
        for (const s of [-1, 1])
            mmInk(g, [[cx + s * w * 0.9, by + 0.03 * D], [s * 0.93 * D, hcY + 0.05 * D], [s * 0.62 * D, hcY + 0.8 * D]], { closed: false, lw: lw * 1.5, ink: '#3d3a44', amp: amp * 0.4, seed: 301 + s, bk });
        const P = [];
        for (let i = 0; i <= 14; i++) {
            const a = Math.PI + i / 14 * Math.PI;
            P.push([cx + Math.cos(a) * w, by + Math.sin(a) * hh]);
        }
        P.push([cx + w * 1.02 + 0.14 * D * Math.max(0, f), by + 0.04 * D], [cx - w * 1.02 - 0.14 * D * Math.max(0, -f), by + 0.04 * D]);
        mmInk(g, P, { fill: DH_CAR_COL.spare || MM.muRed, lw, amp: amp * 0.5, seed: 303, bk, poly: false });
        for (const u of [-0.4, 0, 0.4]) {
            const x = cx + u * w * 0.8 + f * 0.05 * D;
            mmInk(g, [[x, by - hh * 0.72], [x, by - hh * 0.3]], { closed: false, lw: lw * 0.9, ink: '#3d3a44' });
        }
        g.restore();
    }
    function mm20SpareHelmet(g, U) {
        const D = U.h / 3.7, yaw = U.yaw || 0, t = U.t || 0, bk = mmBoil(t) + 7 + 26, f = Math.sin(yaw);
        const lw = Math.max(1.5, D * 0.075) * (U.lw || 1), amp = Math.max(0.35, D * 0.02);
        const Lr = MM_2020.mushRobeLen, Rh = 3.47 * D / (Lr + 2), qy = Math.exp(-0.55 * mmClamp(U.squash || 0, -1, 1));
        let bob = U.walk && U.walk.amt ? -Math.abs(Math.sin(U.walk.ph * Math.PI * 2)) * D * 0.18 * U.walk.amt : 0;
        bob -= (U.hop || 0) * D;
        const hcY = -(Lr * qy + 1) * Rh + bob, r = Rh - 0.525 * lw - 0.35 * lw;
        g.save();
        g.translate(U.x, U.y);
        g.rotate(U.lean || 0);
        g.scale(U.sx || 1, U.sy || 1);
        const cx = -0.05 * D * f, by = hcY - 0.808 * Rh, w = 0.435 * Rh, hh = 0.31 * Rh;
        for (const s of [-1, 1]) {
            const a0 = Math.atan2(by + 0.03 * D - hcY, cx + s * w * 0.9), a1 = Math.atan2(Math.sin(1.22), s * Math.cos(1.22));
            let da = a1 - a0;
            if (s > 0 && da < 0)
                da += Math.PI * 2;
            if (s < 0 && da > 0)
                da -= Math.PI * 2;
            const P = [[cx + s * w * 0.9, by + 0.03 * D]];
            for (let i = 1; i <= 9; i++) {
                const a = a0 + da * i / 9;
                P.push([Math.cos(a) * r, hcY + Math.sin(a) * r]);
            }
            mmInk(g, P, { closed: false, lw: lw * 1.5, ink: '#3d3a44', amp: amp * 0.4, seed: 301 + s, bk });
        }
        const P = [];
        for (let i = 0; i <= 14; i++) {
            const a = Math.PI + i / 14 * Math.PI;
            P.push([cx + Math.cos(a) * w, by + Math.sin(a) * hh]);
        }
        P.push([cx + w * 1.02 + 0.14 * D * Math.max(0, f), by + 0.04 * D], [cx - w * 1.02 - 0.14 * D * Math.max(0, -f), by + 0.04 * D]);
        mmInk(g, P, { fill: DH_CAR_COL.spare || MM.muRed, lw, amp: amp * 0.5, seed: 303, bk, poly: false });
        for (const u of [-0.4, 0, 0.4]) {
            const x = cx + u * w * 0.8 + f * 0.05 * D;
            mmInk(g, [[x, by - hh * 0.72], [x, by - hh * 0.3]], { closed: false, lw: lw * 0.9, ink: '#3d3a44' });
        }
        g.restore();
    }
    function mm20Pad(g, x, bottom, H, lw, seed) {
        const w = 0.036 * H, hh = 0.033 * H;
        mmInk(g, [[x - w, bottom], [x - w * 0.9, bottom - hh * 0.55], [x - w * 0.5, bottom - hh * 0.93], [x, bottom - hh], [x + w * 0.5, bottom - hh * 0.93],
            [x + w * 0.9, bottom - hh * 0.55], [x + w, bottom], [x + w * 0.35, bottom + 0.002 * H], [x - w * 0.35, bottom + 0.002 * H]], { fill: MM.tvPink, lw: lw * 0.8, poly: false, seed });
    }
    function mm20Plug(g, at, ux, uy, H, lw, amp, bk) {
        const nx = -uy, ny = ux, L = 0.045 * H, W = 0.026 * H;
        const P = [];
        for (let i = 0; i <= 6; i++) {
            const a = Math.PI / 2 + Math.PI * i / 6;
            P.push([at[0] + ux * (W + Math.cos(a) * W) + nx * Math.sin(a) * W, at[1] + uy * (W + Math.cos(a) * W) + ny * Math.sin(a) * W]);
        }
        P.push([at[0] + ux * L - nx * W, at[1] + uy * L - ny * W], [at[0] + ux * L + nx * W, at[1] + uy * L + ny * W]);
        for (const s of [-0.45, 0.45]) {
            const b = [at[0] + ux * L + nx * s * W, at[1] + uy * L + ny * s * W];
            mmTube(g, [b, [b[0] + ux * 0.034 * H, b[1] + uy * 0.034 * H]], 0.008 * H, MM.tvBezel, lw * 0.55);
        }
        mmInk(g, P, { fill: MM.tvPink, lw: lw * 0.9, amp: amp * 0.3, seed: 202, bk, poly: false });
    }
    function mm20Buttons(g, slot, lw, H, C, t, map) {
        const M = map || (P => P);
        for (let i = 0; i < 4; i++) {
            const [a0, b0, a1, b1] = slot(i), on = C.buttons ? C.buttons(i, t) : 0;
            const col = on ? MM.tvScreen : MM.tvPink;
            if (i < 3)
                mmInk(g, M(mmRectPts(a0, b0, a1, b1, 0.01 * H, 1)), { fill: col, lw: lw * 0.7, poly: false });
            else {
                const cx = (a0 + a1) / 2, cy = (b0 + b1) / 2, r = Math.min((a1 - a0) / 2, (b1 - b0) * 0.62);
                mmInk(g, M(mmCirclePts(cx, cy, r, r * 0.9, 14, 0, 0)), { fill: col, lw: lw * 0.7, poly: false });
            }
        }
    }
    function tvDraw(g, C) {
        const H = C.h, t = C.t || 0, bk = mmBoil(t) + 3 + (C.seed | 0) * 29, f = C.flip || 1;
        const lw = Math.max(1.5, H * 0.017) * (C.lw || 1), amp = Math.max(0.3, H * 0.005);
        const bw = 0.86 * H, bh = 0.56 * H, legL = 0.21 * H, side = 0.045 * H;
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(f * (C.sx || 1), C.sy || 1);
        const walk = C.walk;
        let bob = -(C.hop || 0) * H;
        const lift = [0, 0, 0, 0];
        if (walk && walk.amt) {
            const ph = walk.ph * Math.PI * 2;
            bob += -Math.abs(Math.sin(ph * 2)) * 0.03 * H * walk.amt;
            lift[0] = lift[3] = Math.max(0, Math.sin(ph)) * 0.07 * H * walk.amt;
            lift[1] = lift[2] = Math.max(0, -Math.sin(ph)) * 0.07 * H * walk.amt;
        }
        const x0 = -bw / 2, y1 = -legL + bob, y0 = y1 - bh;
        const U20 = MM_2020.tvUnderside, dX = 0.065 * bw, dY = 0.05 * bw;
        const khaki = MM_2020.tvSideKhaki ? MM.tvBezel : mmShade(MM.tvBezel, -0.1);
        const sw = Math.sin(t * 2.6 + (C.seed | 0)) * 0.08 * H + (walk && walk.amt ? Math.sin(walk.ph * Math.PI * 4) * 0.05 * H : 0);
        const c0 = [bw / 2 + side * 0.5, y1 - 0.08 * H], c1 = [bw / 2 + 0.2 * H + sw, -0.02 * H], c2 = [bw / 2 + 0.33 * H + sw * 1.4, -0.015 * H];
        if (MM_2020.tvCordTube) {
            const s0 = U20 ? [x0 + 0.88 * bw + dX * 0.5, y1 + dY * 0.5] : c0;
            mmTube(g, [s0, [bw / 2 + 0.1 * H + sw * 0.3, y1 + 0.07 * H], c1, c2], 0.019 * H, MM.tvLeg, lw * 0.75, { amp: amp * 0.6, seed: 201, bk });
        }
        else
            mmInk(g, [c0, [bw / 2 + 0.12 * H, y1 + 0.02 * H], c1, c2], { closed: false, lw: lw * 1.3, amp: amp * 0.6, seed: 201, bk });
        if (MM_2020.tvPlugPink)
            mm20Plug(g, c2, 1, 0, H, lw, amp, bk);
        else {
            mmInk(g, [[c2[0], c2[1] - 0.025 * H], [c2[0] + 0.05 * H, c2[1] - 0.025 * H], [c2[0] + 0.05 * H, c2[1] + 0.02 * H], [c2[0], c2[1] + 0.02 * H]], { fill: MM.tvBezel, lw: lw * 0.9 });
            for (const dy of [-0.012, 0.01])
                mmInk(g, [[c2[0] + 0.05 * H, c2[1] + dy * H], [c2[0] + 0.085 * H, c2[1] + dy * H]], { closed: false, lw: lw * 0.8 });
        }
        const legs = [[x0 + 0.2 * bw, 0.55], [x0 + 0.62 * bw, 0.55], [x0 + 0.1 * bw, 1], [x0 + 0.84 * bw, 1]];
        legs.forEach(([lx, depth], i) => {
            const top = [lx, y1 - 0.02 * H], ft = [lx + (depth < 1 ? 0.02 * H : 0), -lift[i] - (depth < 1 ? 0.025 * H : 0)];
            mmTube(g, [top, ft], 0.019 * H, MM.tvLeg, lw * 0.75, { amp: amp * 0.5, seed: 211 + i, bk });
            if (MM_2020.tvEyesFeet)
                mm20Pad(g, ft[0], ft[1] + 0.018 * H, H, lw, 215 + i);
            else
                mmInk(g, mmCirclePts(ft[0], ft[1] - 0.012 * H, 0.034 * H, 0.03 * H, 10, 0, 0, 215 + i), { fill: MM.tvPink, lw: lw * 0.8 });
        });
        for (const [ax, a] of [[x0 + 0.33 * bw, -1.85], [x0 + 0.62 * bw, -1.3]]) {
            const wob = Math.sin(t * 3 + ax) * 0.05;
            const tip = [ax + Math.cos(a + wob) * 0.26 * H, y0 + Math.sin(a + wob) * 0.26 * H];
            mmTube(g, [[ax, y0 + 0.01 * H], tip], 0.022 * H, MM.tvLeg, lw * 0.8, { amp: amp * 0.4, seed: 221, bk });
            mmInk(g, mmCirclePts(tip[0], tip[1], 0.042 * H, 0.042 * H, 10, 0, 0, 222), { fill: MM.tvPink, lw: lw * 0.9 });
        }
        if (U20) {
            const xr = x0 + bw;
            mmInk(g, [[x0 + 0.04 * H, y1 - 0.01 * H], [xr, y1 - 0.01 * H], [xr + dX, y1 + dY], [x0 + 0.04 * H + dX, y1 + dY]], { fill: khaki, lw, amp: amp * 0.6, seed: 236, bk, poly: true });
            mmInk(g, [[xr - 0.02 * H, y0 + 0.01 * H], [xr + dX, y0 + dY], [xr + dX, y1 + dY], [xr - 0.02 * H, y1 - 0.01 * H]], { fill: khaki, lw, amp: amp * 0.6, seed: 231, bk, poly: true });
        }
        else {
            const sd = [[x0 + bw - 0.02 * H, y0 + 0.004 * H], [x0 + bw + side * 0.5, y0 - 0.012 * H], [x0 + bw + side, y0 - 0.028 * H], [x0 + bw + side, y0 + bh * 0.3], [x0 + bw + side, y1 - bh * 0.3], [x0 + bw + side, y1 - 0.05 * H], [x0 + bw + side * 0.5, y1 - 0.026 * H], [x0 + bw - 0.02 * H, y1 - 0.004 * H]];
            mmInk(g, sd, { fill: khaki, lw, amp: amp * 0.6, seed: 231, bk, poly: true });
        }
        const S20 = MM_2020.tvStripeOrder;
        const box = mmRectPts(x0, y0, x0 + bw, y1, 0.05 * H, 3);
        const boxW = mmWob(box, 232, amp, bk);
        g.save();
        g.beginPath();
        mmTrace(g, boxW, true);
        g.fillStyle = MM.tvPink;
        g.fill();
        g.clip();
        const nS = 7;
        for (let k = S20 ? 1 : 0; k < nS; k += 2) {
            const yA = y0 + (k / nS) * bh, yB = y0 + ((k + 1) / nS) * bh;
            g.beginPath();
            g.moveTo(x0 - 5, yA);
            for (let i = 0; i <= 16; i++) {
                const xx = x0 + (i / 16) * bw;
                g.lineTo(xx, yA + Math.sin(i * 0.75 + k * 1.3) * 0.045 * H);
            }
            for (let i = 16; i >= 0; i--) {
                const xx = x0 + (i / 16) * bw;
                g.lineTo(xx, yB + Math.sin(i * 0.7 + k * 1.7 + 1) * 0.045 * H);
            }
            g.closePath();
            g.fillStyle = MM.tvBlue;
            g.fill();
            g.lineWidth = lw * (S20 ? 0.7 : 0.45);
            g.strokeStyle = S20 ? MM.ink : mmRGBA(MM.ink, 0.55);
            g.stroke();
        }
        g.restore();
        mmInk(g, boxW, { lw, amp: 0 });
        const sx0 = x0 + 0.07 * bw, sy0 = y0 + 0.1 * bh, sx1 = x0 + 0.72 * bw, sy1 = y1 - 0.1 * bh;
        mmInk(g, mmRectPts(sx0, sy0, sx1, sy1, 0.05 * H, 3), { fill: MM.tvBezel, lw, amp, seed: 233, bk });
        const scr = [sx0 + 0.045 * bw, sy0 + 0.07 * bh, sx1 - 0.045 * bw, sy1 - 0.07 * bh];
        const scrP = mmRectPts(scr[0], scr[1], scr[2], scr[3], 0.035 * H, 3);
        g.save();
        g.beginPath();
        mmTrace(g, scrP, true);
        g.fillStyle = MM.tvScreen;
        g.fill();
        g.clip();
        g.save();
        if (f < 0) {
            g.translate((scr[0] + scr[2]), 0);
            g.scale(-1, 1);
        }
        tvScreen(g, C, scr[0], scr[1], scr[2] - scr[0], scr[3] - scr[1], t, bk, lw);
        g.restore();
        g.restore();
        mmInk(g, scrP, { lw: lw * 0.9, amp: amp * 0.5, seed: 234, bk });
        const px0 = x0 + 0.77 * bw, px1 = x0 + 0.93 * bw, py0 = y0 + 0.2 * bh, py1 = y1 - 0.2 * bh;
        mmInk(g, mmRectPts(px0, py0, px1, py1, 0.015 * H, 2), { fill: MM.tvBezel, lw: lw * 0.9, amp: amp * 0.5, seed: 235, bk });
        const slot = (i) => { const by = py0 + (py1 - py0) * (0.1 + i * 0.22), bh2 = (py1 - py0) * 0.14; return [px0 + 0.025 * bw, by, px1 - 0.025 * bw, by + bh2]; };
        if (MM_2020.tvButtons)
            mm20Buttons(g, slot, lw, H, C, t);
        else
            for (let i = 0; i < 4; i++) {
                const [a0, b0, a1, b1] = slot(i), on = C.buttons ? C.buttons(i, t) : 0;
                mmInk(g, mmRectPts(a0, b0, a1, b1, 0.01 * H, 1), { fill: on ? MM.tvPink : MM.tvScreen, lw: lw * 0.7 });
            }
        g.restore();
        return { scr: [C.x + f * (scr[0]), C.y + scr[1], C.x + f * scr[2], C.y + scr[3]], top: C.y + y0 };
    }
    function tvFace(g, x, y, w, h, S, t, bk, lw, over) {
        const cx = x + w / 2, cy = y + h / 2, u = Math.min(w, h);
        const expr = S.expr || 'smile';
        const L20 = MM_2020.tvEyesFeet;
        const F20 = MM_2020.tvFace2020;
        let blink = 0;
        {
            const bi = Math.floor(t / 3.1);
            const bt = bi * 3.1 + mmH2(bi, 77) * 2;
            blink = (t >= bt && t < bt + 0.1) ? 1 : 0;
        }
        g.save();
        g.strokeStyle = MM.tvDark;
        g.lineCap = 'round';
        g.lineWidth = Math.max(1.4, u * 0.045);
        const look = S.look || [0, 0];
        for (const ex of F20 ? [-0.215, 0.215] : [-0.23, 0.23]) {
            const X = cx + ex * w + look[0] * u * 0.05, Y = cy - (F20 ? 0.207 : 0.12) * h + look[1] * u * 0.04;
            g.beginPath();
            if (blink || expr === 'happy') {
                g.moveTo(X - u * 0.05, Y + u * 0.02);
                g.quadraticCurveTo(X, Y - u * 0.05, X + u * 0.05, Y + u * 0.02);
                g.stroke();
            }
            else if (L20) {
                g.ellipse(X, Y - 0.01 * u, u * (expr === 'wide' ? 0.05 : 0.036), u * (expr === 'wide' ? 0.075 : 0.092), 0, 0, Math.PI * 2);
                g.fillStyle = MM.tvDark;
                g.fill();
            }
            else if (expr === 'wide') {
                g.arc(X, Y, u * 0.045, 0, Math.PI * 2);
                g.stroke();
            }
            else {
                g.moveTo(X, Y - u * 0.07);
                g.lineTo(X, Y + u * 0.05);
                g.stroke();
            }
        }
        const nw = F20 ? 0.075 : 0.07, nh = F20 ? 0.15 : 0.11, ny = F20 ? cy + 0.012 * h - u * nh / 2 : cy + 0.0 * h;
        if (MM_2020.tvNoseFilled) {
            g.fillStyle = MM.tvPink;
            g.fillRect(cx - u * nw / 2, ny, u * nw, u * nh);
        }
        g.strokeRect(cx - u * nw / 2, ny, u * nw, u * nh);
        const talk = S.talk || 0;
        g.beginPath();
        if (talk > 0.08) {
            g.ellipse(cx, cy + 0.27 * h, u * 0.1, u * 0.02 + talk * u * 0.07, 0, 0, Math.PI * 2);
            g.fillStyle = MM.tvDark;
            g.fill();
        }
        else if (expr === 'o' || expr === 'wide') {
            g.arc(cx, cy + 0.27 * h, u * 0.04, 0, Math.PI * 2);
            g.stroke();
        }
        else if (F20) {
            g.moveTo(cx - u * 0.1, cy + 0.31 * h);
            g.quadraticCurveTo(cx, cy + 0.41 * h, cx + u * 0.1, cy + 0.31 * h);
            g.stroke();
        }
        else {
            g.moveTo(cx - u * 0.12, cy + 0.24 * h);
            g.quadraticCurveTo(cx, cy + 0.34 * h, cx + u * 0.12, cy + 0.24 * h);
            g.stroke();
        }
        g.restore();
    }
    function dhTvTurn(g, C) {
        const yaw = C.yaw || 0;
        if (Math.cos(yaw) > Math.cos(C.frontMax === undefined ? 0.9 : C.frontMax)) {
            const r = tvDraw(g, Object.assign({}, C, { flip: Math.sin(yaw) > 0.02 ? -1 : 1 }));
            return Object.assign(r || {}, { approved: true });
        }
        const H = C.h, t = C.t || 0, bk = mmBoil(t) + 3 + (C.seed | 0) * 29;
        const lw = Math.max(1.5, H * 0.017) * (C.lw || 1), amp = Math.max(0.3, H * 0.005);
        const bw = 0.86 * H, bh = 0.56 * H, legL = 0.21 * H, bd = (C.depth || 0.42) * H, wind = C.wind || 0;
        const T = dhAf(dhViewM(yaw, C.elev || 0, 1));
        const bob = (C.hop || 0) * H;
        const P = (x, y, z) => dhPj(T, [x, y + bob, z]);
        const S20 = MM_2020.tvStripeOrder;
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(C.sx || 1, C.sy || 1);
        const y0 = legL, y1 = legL + bh;
        const legs = [[0.37, 0.3], [-0.37, 0.3], [0.37, -0.3], [-0.37, -0.3]].map(([lx, lz], i) => ({ i, X: lx * bw, Z: lz * bd, d: dhAfp(T, [lx * bw, 0, lz * bd])[2] })).sort((a, b) => a.d - b.d);
        for (const L of legs) {
            const top = P(L.X, y0 + 0.02 * H, L.Z), ft = P(L.X, 0.012 * H, L.Z);
            mmTube(g, [top, ft], 0.019 * H, MM.tvLeg, lw * 0.75, { amp: amp * 0.5, seed: 211 + L.i, bk });
            if (MM_2020.tvEyesFeet)
                mm20Pad(g, ft[0], ft[1] + 0.026 * H, H, lw, 215 + L.i);
            else
                mmInk(g, mmCirclePts(ft[0], ft[1] - 0.004 * H, 0.034 * H, 0.03 * H, 10, 0, 0, 215 + L.i), { fill: MM.tvPink, lw: lw * 0.8 });
        }
        const cordPts = () => {
            const ex = -0.3 * bw, ey = y0 + 0.08 * H, ez = -bd / 2, Pn = [];
            for (let i = 0; i <= 6; i++) {
                const s = i / 6, sw = Math.sin(t * 2.6 + (C.seed | 0) + s * 2) * 0.05 * H * s;
                const rest = [ex + sw * 0.6, Math.max(0.012 * H, ey - Math.sin(s * Math.PI / 2) * (ey - 0.012 * H) * 1.1), ez - s * 0.36 * H];
                const fly = [ex + Math.sin(t * 11 - s * 5) * 0.06 * H * s, ey + 0.05 * H * s - 0.03 * H * s * s + Math.sin(t * 13 - s * 6) * 0.03 * H * s, ez - s * 0.5 * H];
                Pn.push(P(mmLerp(rest[0], fly[0], wind), mmLerp(rest[1], fly[1], wind), mmLerp(rest[2], fly[2], wind)));
            }
            return Pn;
        };
        const drawCord = () => {
            const Pn = cordPts();
            if (MM_2020.tvCordTube)
                mmTube(g, Pn, 0.019 * H, MM.tvLeg, lw * 0.75, { amp: amp * 0.6, seed: 201, bk });
            else
                mmInk(g, Pn, { closed: false, lw: lw * 1.3, amp: amp * 0.6, seed: 201, bk });
            const e = Pn[6], d = Pn[5], a = Math.atan2(e[1] - d[1], e[0] - d[0]), ca = Math.cos(a), sa = Math.sin(a), s = 0.05 * H;
            if (MM_2020.tvPlugPink) {
                mm20Plug(g, e, ca, sa, H, lw, amp, bk);
                return;
            }
            const Q = [[0, -0.5], [1, -0.5], [1, 0.45], [0, 0.45]].map(([u, v]) => [e[0] + (ca * u - sa * v) * s, e[1] + (sa * u + ca * v) * s]);
            mmInk(g, Q, { fill: MM.tvBezel, lw: lw * 0.9, poly: true });
            for (const v of [-0.25, 0.2]) {
                const p0 = [e[0] + (ca * 1 - sa * v) * s, e[1] + (sa * 1 + ca * v) * s], p1 = [e[0] + (ca * 1.7 - sa * v) * s, e[1] + (sa * 1.7 + ca * v) * s];
                mmInk(g, [p0, p1], { closed: false, lw: lw * 0.8 });
            }
        };
        const backVis = dhAfv(T, [0, 0, -1])[2] > 0.02;
        if (!backVis)
            drawCord();
        const Tb = dhAfx(T, dhAf(DH_I3, [0, bob, 0]));
        const face = (O, eu, ev, Lu, Lv) => dhFaceOf(Tb, O, eu, ev, Lu, Lv);
        const Ffront = face([bw / 2, y0, bd / 2], [-1, 0, 0], [0, 1, 0], bw, bh), Fback = face([-bw / 2, y0, -bd / 2], [1, 0, 0], [0, 1, 0], bw, bh);
        const Fright = face([bw / 2, y0, -bd / 2], [0, 0, 1], [0, 1, 0], bd, bh), Fleft = face([-bw / 2, y0, bd / 2], [0, 0, -1], [0, 1, 0], bd, bh);
        const Ftop = face([-bw / 2, y1, -bd / 2], [1, 0, 0], [0, 0, 1], bw, bd);
        const khaki = MM_2020.tvSideKhaki ? MM.tvBezel : mmShade(MM.tvBezel, -0.1);
        const stripes = (F, ph) => {
            const box = F.map(mmRectPts(0, 0, bw, bh, 0.05 * H, 3));
            const boxW = mmWob(box, 232 + ph, amp, bk);
            g.save();
            g.beginPath();
            mmTrace(g, boxW, true);
            g.fillStyle = MM.tvPink;
            g.fill();
            g.clip();
            for (let k = S20 ? 1 : 0; k < 7; k += 2) {
                const vA = bh - (k / 7) * bh, vB = bh - ((k + 1) / 7) * bh, S = [];
                for (let i = 0; i <= 16; i++)
                    S.push(F.at((i / 16) * bw, vA - Math.sin(i * 0.75 + k * 1.3 + ph) * 0.045 * H));
                for (let i = 16; i >= 0; i--)
                    S.push(F.at((i / 16) * bw, vB - Math.sin(i * 0.7 + k * 1.7 + 1 + ph) * 0.045 * H));
                g.beginPath();
                g.moveTo(S[0][0] - 0, S[0][1]);
                for (const p of S)
                    g.lineTo(p[0], p[1]);
                g.closePath();
                g.fillStyle = MM.tvBlue;
                g.fill();
                g.lineWidth = lw * (S20 ? 0.7 : 0.45);
                g.strokeStyle = S20 ? MM.ink : mmRGBA(MM.ink, 0.55);
                g.stroke();
            }
            g.restore();
            mmInk(g, boxW, { lw, amp: 0 });
        };
        const sideStripes = C.sides !== 'khaki' && !MM_2020.tvSideKhaki;
        const sideFace = (F, flip) => {
            if (sideStripes) {
                const W0 = F.Lu;
                const box = F.map(mmRectPts(0, 0, W0, bh, 0.04 * H, 3));
                g.save();
                g.beginPath();
                mmTrace(g, box, true);
                g.fillStyle = MM.tvPink;
                g.fill();
                g.clip();
                for (let k = S20 ? 1 : 0; k < 7; k += 2) {
                    const vA = bh - (k / 7) * bh, vB = bh - ((k + 1) / 7) * bh, S = [];
                    for (let i = 0; i <= 8; i++)
                        S.push(F.at((i / 8) * W0, vA - Math.sin(i * 0.9 + k * 1.3 + flip) * 0.045 * H));
                    for (let i = 8; i >= 0; i--)
                        S.push(F.at((i / 8) * W0, vB - Math.sin(i * 0.8 + k * 1.7 + 1 + flip) * 0.045 * H));
                    g.beginPath();
                    g.moveTo(S[0][0], S[0][1]);
                    for (const p of S)
                        g.lineTo(p[0], p[1]);
                    g.closePath();
                    g.fillStyle = MM.tvBlue;
                    g.fill();
                    g.lineWidth = lw * (S20 ? 0.7 : 0.45);
                    g.strokeStyle = S20 ? MM.ink : mmRGBA(MM.ink, 0.55);
                    g.stroke();
                }
                g.restore();
                mmInk(g, box, { lw, amp: 0 });
                return;
            }
            mmInk(g, F.poly(), { fill: khaki, lw, amp: amp * 0.6, seed: 231 + flip, bk, poly: true });
            if (!MM_2020.tvSideKhaki) {
                const u = flip ? 0.035 * H : F.Lu - 0.035 * H;
                mmInk(g, F.map([[u, 0.03 * H], [u, bh - 0.03 * H]]), { closed: false, lw: lw * 0.6, ink: mmRGBA(MM.ink, 0.5) });
            }
        };
        if (MM_2020.tvUnderside) {
            const Fbot = face([-bw / 2, y0, bd / 2], [1, 0, 0], [0, 0, -1], bw, bd);
            if (Fbot.vis)
                mmInk(g, Fbot.poly(), { fill: khaki, lw, amp: amp * 0.6, seed: 236, bk, poly: true });
        }
        if (Fright.vis)
            sideFace(Fright, 0);
        if (Fleft.vis)
            sideFace(Fleft, 1);
        if (Ftop.vis)
            mmInk(g, Ftop.poly(), { fill: MM.tvBezel, lw, amp: amp * 0.6, seed: 237, bk, poly: true });
        if (Fback.vis) {
            stripes(Fback, 2.1);
            const ex = P(-0.3 * bw, y0 + 0.08 * H, -bd / 2);
            mmDot(g, ex[0], ex[1], 0.02 * H, MM.tvDark);
        }
        let scrRect = null;
        if (Ffront.vis) {
            stripes(Ffront, 0);
            const fk = Math.abs(Math.cos(yaw));
            const bz = Ffront.map(mmRectPts(0.07 * bw, 0.1 * bh, 0.72 * bw, 0.9 * bh, 0.05 * H, 3));
            mmInk(g, bz, { fill: MM.tvBezel, lw, amp, seed: 233, bk, poly: false });
            const su0 = 0.07 * bw + 0.045 * bw, su1 = 0.72 * bw - 0.045 * bw, sv0 = 0.1 * bh + 0.07 * bh, sv1 = 0.9 * bh - 0.07 * bh;
            const scrP = Ffront.map(mmRectPts(su0, sv0, su1, sv1, 0.035 * H, 3));
            g.save();
            g.beginPath();
            mmTrace(g, scrP, true);
            g.fillStyle = MM.tvScreen;
            g.fill();
            g.clip();
            if (fk > 0.3) {
                const du = Ffront.du, dv = Ffront.dv, o = Ffront.o, xs = -bw / 2 + su0, ys = -(legL + sv1), w = su1 - su0, h2 = sv1 - sv0;
                g.transform(du[0], du[1], -dv[0], -dv[1], o[0] - du[0] * (-bw / 2) + dv[0] * (-legL - bob * 0), o[1] - du[1] * (-bw / 2) + dv[1] * (-legL));
                tvScreen(g, C, xs, ys, w, h2, t, bk, lw);
                scrRect = [xs, ys, w, h2];
            }
            g.restore();
            mmInk(g, scrP, { lw: lw * 0.9, amp: amp * 0.5, seed: 234, bk, poly: false });
            const pu0 = 0.77 * bw, pu1 = 0.93 * bw, pv0 = 0.2 * bh, pv1 = 0.8 * bh;
            mmInk(g, Ffront.map(mmRectPts(pu0, pv0, pu1, pv1, 0.015 * H, 2)), { fill: MM.tvBezel, lw: lw * 0.9, amp: amp * 0.5, seed: 235, bk, poly: false });
            const slot = (i) => { const bv1 = pv1 - (pv1 - pv0) * (0.1 + i * 0.22), bv0 = bv1 - (pv1 - pv0) * 0.14; return [pu0 + 0.025 * bw, bv0, pu1 - 0.025 * bw, bv1]; };
            if (MM_2020.tvButtons)
                mm20Buttons(g, slot, lw, H, C, t, (Pts) => Ffront.map(Pts));
            else
                for (let i = 0; i < 4; i++) {
                    const [a0, b0, a1, b1] = slot(i);
                    mmInk(g, Ffront.map(mmRectPts(a0, b0, a1, b1, 0.01 * H, 1)), { fill: MM.tvScreen, lw: lw * 0.7, poly: false });
                }
        }
        for (const [ux, a] of [[0.17, -1.85], [-0.12, -1.3]]) {
            const wob = Math.sin(t * 3 + ux * 10) * 0.05 + wind * Math.sin(t * 17 + ux * 20) * 0.08;
            const dx = -Math.cos(a + wob), dy = -Math.sin(a + wob), L = 0.26 * H;
            const base = [ux * bw, y1 - 0.004 * H, 0], tip = [base[0] + dx * L, base[1] + dy * L * (1 - 0.12 * wind), base[2] - wind * 0.12 * H];
            const b2 = P(base[0], base[1], base[2]), t2 = P(tip[0], tip[1], tip[2]);
            mmTube(g, [b2, t2], 0.022 * H, MM.tvLeg, lw * 0.8, { amp: amp * 0.4, seed: 221, bk });
            mmInk(g, mmCirclePts(t2[0], t2[1], 0.042 * H, 0.042 * H, 10, 0, 0, 222), { fill: MM.tvPink, lw: lw * 0.9 });
        }
        if (backVis)
            drawCord();
        g.restore();
        return { approved: false, top: C.y + P(0, y1, 0)[1] };
    }
    function mmoOn(t, n, fps) { const k = (fps || 24) / (n || 2); return Math.floor(t * k + 1e-6) / k; }
    function mmoRate(t, dps) { return Math.floor(t * dps + 1e-6) / dps; }
    function mmoBump(u, c, w) { const x = (u - c) / w; return Math.exp(-x * x); }
    function mmoAAO(k, o) {
        o = o || {};
        const a = o.a === undefined ? 0.12 : o.a, ov = o.o === undefined ? 0.1 : o.o;
        const pa = o.pa === undefined ? 0.3 : o.pa, pb = o.pb === undefined ? 0.62 : o.pb;
        k = mmC01(k);
        if (k < pa)
            return -a * mmIO(k / pa);
        if (k < pb)
            return mmLerp(-a, 1 + ov, mmIn((k - pa) / (pb - pa)) * 0.35 + mmIO((k - pa) / (pb - pa)) * 0.65);
        const s = (k - pb) / (1 - pb);
        return 1 + ov * Math.cos(s * Math.PI * 1.5) * Math.exp(-s * 2.2) * (1 - s);
    }
    function mmoAntic(k, a, pa) { return mmoAAO(k, { a: a === undefined ? 0.15 : a, o: 0, pa: pa === undefined ? 0.35 : pa, pb: 1 }); }
    function mmoOver(k, o, pb) { return mmoAAO(k, { a: 0, o: o === undefined ? 0.12 : o, pa: 0, pb: pb === undefined ? 0.5 : pb }); }
    function mmoSettle(tau, amp, w, damp) {
        if (tau < 0)
            return 0;
        return (amp === undefined ? 1 : amp) * Math.exp(-tau * (damp === undefined ? 9 : damp)) * Math.cos(tau * (w === undefined ? 22 : w));
    }
    function mmoSpring(fn, t, o) {
        o = o || {};
        const w = 2 * Math.PI * (o.hz || 2.2), z = o.damp === undefined ? 0.35 : o.damp, wd = w * Math.sqrt(Math.max(1e-4, 1 - z * z));
        const span = o.span || Math.min(2.5, 5 / (z * w)), n = o.n || 36, ds = span / n;
        let acc = 0, wsum = 0;
        for (let i = 0; i < n; i++) {
            const s = (i + 0.5) * ds, hk = Math.exp(-z * w * s) * Math.sin(wd * s);
            acc += hk * fn(t - s);
            wsum += hk;
        }
        return wsum ? acc / wsum : fn(t);
    }
    function mmoLag(fn, t, o) { return fn(t) - mmoSpring(fn, t, o); }
    function mmoPath(t, K) {
        const x = mmKey(t, K), e = 1 / 120, v = (mmKey(t + e, K) - mmKey(t - e, K)) / (2 * e);
        return { x, v, d: x - K[0][1] };
    }
    const MMO_MK = { hipY: 4.2, hipX: 0.46, L1: 2.1, L2: 2.05, hem: 3.85, ank0: 0.054, liftK: 0.55, bobK: 0.18 };
    function mmoMookWalk(d, o) {
        o = o || {};
        const h = o.h || 300, R = h / 8.9, dir = o.dir || 1, M = MMO_MK;
        const yaw = o.yaw === undefined ? dir * 0.9 : o.yaw;
        const S = (o.step === undefined ? 2.6 : o.step) * R, amt = o.lift === undefined ? 0.75 : o.lift;
        const blend = o.amt === undefined ? 1 : mmC01(o.amt);
        const sy_ = Math.max(0.45, Math.abs(Math.sin(yaw))), leanK = Math.cos(o.lean === undefined ? 0.11 : o.lean);
        const st = S / (2 * sy_ * leanK), stride = st / (R * amt);
        const c = Math.max(0, d) / (2 * S), f = c - Math.floor(c);
        let a, u, side;
        if (f < 0.5) {
            u = 2 * f;
            a = 2 * Math.PI - Math.acos(1 - 2 * u);
            side = 'R';
        }
        else {
            u = 2 * f - 1;
            a = Math.acos(2 * u - 1);
            side = 'L';
        }
        const ph = a / (2 * Math.PI);
        const zs = st * (1 - 2 * u), Lm = (M.L1 + M.L2) * R * 0.997;
        const reach = Math.sqrt(Math.max(0, Lm * Lm - zs * zs));
        const down = (o.down === undefined ? 0.22 : o.down) * R, bend = (o.bend === undefined ? 0.06 : o.bend) * R;
        const hipH = reach - bend - down * mmoBump(u, 0.16, 0.13) + 0.35 * down * mmoBump(u, 0.62, 0.12);
        const hipUp = Math.min(hipH, reach - 0.01 * R);
        const rigBob = -Math.abs(Math.sin(a)) * M.bobK * R * amt;
        let bob = (M.hipY * R - hipUp) - rigBob;
        const sw = (o.arms === undefined ? 0.7 : o.arms) * blend, lag = o.lag === undefined ? 0.06 : o.lag;
        const ca = Math.cos(2 * Math.PI * (f - lag));
        const hand = (fw) => [0.22 + 0.06 * Math.abs(fw), 2.28 - 0.32 * Math.max(0, fw) * Math.abs(fw), 0.12 + fw];
        const pR = hand(-sw * ca), pL = hand(sw * ca);
        const pose = { R: [pR[0], pR[1], pR[2], {}], L: [pL[0], pL[1], pL[2], {}] };
        const lean = dir * (o.lean === undefined ? 0.11 : o.lean) * blend;
        const Xs = (side === 'R' ? -1 : 1) * M.hipX * R;
        const xs = Xs * Math.cos(yaw) + zs * Math.sin(yaw), xo = (side === 'R' ? 1 : -1) * M.hipX * R * Math.cos(yaw) - zs * Math.sin(yaw);
        const near = mmSmooth(mmC01(Math.min(u, 1 - u) / 0.14));
        const xref = mmLerp((xs + xo) / 2, xs, near);
        const dy = -xref * Math.sin(lean) - M.ank0 * R;
        const nod = (o.nod === undefined ? 0.05 : o.nod) * blend;
        const headTilt = dir * nod * (0.6 + 0.4 * Math.cos(2 * Math.PI * (2 * f - 0.22)));
        return { walk: { ph, amt: amt * blend, stride }, bob: bob * blend, lean, pose, headTilt, dy: dy * blend, u, f, side, yaw };
    }
    function mmoMookFoot(s, z, y, R) {
        const M = MMO_MK, L = M.liftK * R;
        let amt = y > 0 ? -1 : 1, sn = Math.abs(y) / L;
        if (sn > 0.95) {
            amt *= sn / 0.95;
            sn = 0.95;
        }
        let cs = Math.sqrt(1 - sn * sn) * (z >= 0 ? 1 : -1) * (y > 0 ? -1 : 1);
        if (Math.abs(cs) < 1e-4)
            cs = 1e-4;
        const stride = z / (cs * R * amt);
        const a = Math.atan2(sn, cs) - (s === 'L' ? Math.PI : 0);
        return { walk: { ph: a / (2 * Math.PI), amt, stride: Math.max(1e-4, stride) }, rigBob: -sn * M.bobK * R * amt };
    }
    function mmoMookLegs(g, C, F, hipBob) {
        const R = C.h / 8.9, M = MMO_MK, front = F.R[0] >= F.L[0] ? 'R' : 'L', back = front === 'R' ? 'L' : 'R';
        const yaw = C.yaw === undefined ? -0.12 : C.yaw, fwd = Math.sin(yaw) >= 0 ? 1 : -1;
        const sx = C.sx || 1, sy = C.sy || 1, bob = hipBob || 0, hemY = (-M.hem * R + bob) * sy;
        const legShape = (s) => {
            const X = (s === 'R' ? -1 : 1) * M.hipX * R, hip = [X, -M.hipY * R + bob, 0], Ft = [X, F[s][1], F[s][0]];
            const k = mmIK(hip, Ft, M.L1 * R, M.L2 * R, [0, 0, 1]);
            const P = [hip, k.E, k.H].map(q => [mmProj(q[0], q[2], yaw)[0] * sx, q[1] * sy]);
            const r = 0.3 * R * Math.max(sx, sy);
            for (let i = 0; i < 2; i++)
                for (let j = 0; j <= 16; j++) {
                    const x = mmLerp(P[i][0], P[i + 1][0], j / 16), y = mmLerp(P[i][1], P[i + 1][1], j / 16);
                    g.moveTo(x + r, y);
                    g.arc(x, y, r, 0, Math.PI * 2);
                }
            const a = P[2], toe = fwd * Math.abs(Math.sin(yaw)) * 0.95 * R * sx, x0 = Math.min(a[0] - 0.55 * R * sx, a[0] + toe), x1 = Math.max(a[0] + 0.55 * R * sx, a[0] + toe + 0.2 * R * fwd);
            g.rect(Math.min(x0, x1), a[1] - 0.35 * R * sy, Math.abs(x1 - x0), 0.62 * R * sy);
        };
        const pass = (s, clip) => {
            const W = mmoMookFoot(s, F[s][0], F[s][1], R);
            const D = Object.assign({}, C, { x: 0, y: 0, lean: 0, walk: W.walk, bob: bob - W.rigBob });
            g.save();
            g.translate(C.x, C.y);
            g.rotate(C.lean || 0);
            clip();
            const r = mookDraw(g, D);
            g.restore();
            return r;
        };
        const BIG = 40 * R;
        const out = pass(front, () => { g.beginPath(); g.rect(-BIG, -BIG, 2 * BIG, BIG + hemY + 0.05 * R); legShape(front); g.clip(); });
        pass(back, () => { g.beginPath(); g.rect(-BIG, hemY - 0.02 * R, 2 * BIG, BIG); g.clip(); g.beginPath(); legShape(back); g.clip(); });
        return out;
    }
    function mmoMookHip(F, R, bend) {
        const Lm = (MMO_MK.L1 + MMO_MK.L2) * R * 0.997;
        let hmax = 1e9;
        for (const s of ['R', 'L']) {
            const [z, y] = F[s];
            hmax = Math.min(hmax, Math.sqrt(Math.max(0, Lm * Lm - z * z)) - Math.max(0, y));
        }
        return hmax - (bend || 0) * R;
    }
    function mmoMookPrelean(F, lean, yaw, R) {
        const out = {}, c = Math.cos(lean || 0), s = Math.sin(lean || 0), cy = Math.cos(yaw), sy = Math.sin(yaw);
        const sY = Math.abs(sy) < 0.3 ? (sy >= 0 ? 0.3 : -0.3) : sy;
        for (const k of ['R', 'L']) {
            const X = (k === 'R' ? -1 : 1) * MMO_MK.hipX * R, xd = X * cy + F[k][0] * sY, yd = F[k][1];
            const xp = xd * c + yd * s, yp = -xd * s + yd * c;
            out[k] = [(xp - X * cy) / sY, yp];
        }
        return out;
    }
    function mmoMookIdle(t, o) {
        o = o || {};
        const R = (o.h || 300) / 8.9, sd = o.seed === undefined ? 11 : o.seed;
        const br = Math.sin(t * 2 * Math.PI / 3.6);
        const shift = mmSN1(t / 2.8, sd);
        const gi = Math.floor(t / 2.2), gk = mmSmooth(mmSeg(t - gi * 2.2, 0, 0.18));
        const look = [mmLerp(mmSN1(gi - 1, sd + 3) * 0.6, mmSN1(gi, sd + 3) * 0.6, gk), mmLerp(mmSN1(gi - 1, sd + 4) * 0.2, mmSN1(gi, sd + 4) * 0.2, gk)];
        const lid = 0.12 + 0.18 * mmSmooth(mmSeg(mmSN1(t / 3.1, sd + 5), 0.2, 0.7));
        return { sy: 1 + 0.008 * br, bob: -0.04 * R * br, lean: 0.012 * shift, headTilt: 0.05 * mmSN1(t / 3.4, sd + 2) + 0.02 * shift,
            eyes: { look, lid } };
    }
    function mmoTurn(t, t0, y0, y1, o) {
        o = o || {};
        const dE = o.eyes === undefined ? 0.08 : o.eyes, dH = o.head === undefined ? 0.32 : o.head, dB = o.body === undefined ? 0.5 : o.body;
        const lag = o.lagBody === undefined ? 0.12 : o.lagBody, ov = o.over === undefined ? 0.1 : o.over, dy = y1 - y0, sg = dy >= 0 ? 1 : -1;
        const kE = mmSmooth(mmSeg(t, t0, t0 + dE)), kE2 = mmSmooth(mmSeg(t, t0 + dE + dH * 0.7, t0 + dE + dH + 0.25));
        const kH = mmoOver(mmSeg(t, t0 + dE, t0 + dE + dH), ov, 0.6), kB = mmIO(mmSeg(t, t0 + dE + lag, t0 + dE + lag + dB));
        const head = y0 + dy * kH, body = y0 + dy * kB;
        const blink = (t > t0 + dE + dH * 0.25 && t < t0 + dE + dH * 0.25 + 0.1) ? 1 : 0;
        const dip = -0.06 * Math.sin(Math.PI * mmSeg(t, t0 + dE, t0 + dE + dH));
        return { yaw: body, headTurn: head - body, look: [sg * 0.55 * kE * (1 - kE2), 0], blink, headTilt: dip * sg };
    }
    const MMO_MUSH = { g: 0.3, keys: [[0, -0.28], [0.045, 0.62, 'out'], [0.12, 0.08, 'io'], [0.22, 0.34, 'io'], [0.3, -0.42, 'in'], [0.46, -0.12, 'out'], [0.64, 0.02, 'io'], [0.86, -0.18, 'io'], [1.0, -0.28, 'in']] };
    function mmoHang(w, p) { return 1 - Math.pow(Math.abs(2 * mmC01(w) - 1), p || 2.4); }
    function mmoMushBounce(t, o) {
        o = o || {};
        const h = o.h || 200, dir = o.dir || 1, rate = o.rate || 1.45, len = (o.len === undefined ? 0.42 : o.len) * h;
        const H = (o.height === undefined ? 0.17 : o.height) * h, N = o.n === undefined ? 1e9 : o.n, g0 = MMO_MUSH.g;
        const tau = Math.max(0, t - (o.t0 || 0)) * rate;
        let n = Math.floor(tau), u = tau - n;
        const done = n >= N;
        if (done) {
            n = N;
            u = 0;
        }
        const air = !done && u >= g0, w = air ? (u - g0) / (1 - g0) : 0;
        const yUp = air ? H * mmoHang(w, o.hang) : 0;
        const sl = mmC01(o.slide || 0), x = (o.x0 || 0) + dir * len * ((1 - sl) * (n + (air ? w : 0)) + sl * (done ? n : tau));
        let sq = mmKey(u, MMO_MUSH.keys) * (o.squash === undefined ? 1.4 : o.squash);
        if (done)
            sq = 0.62 * mmoSettle(Math.max(0, t - (o.t0 || 0) - N / rate), 1, 14, 6);
        const yAt = (tt) => { const tt2 = Math.max(0, tt - (o.t0 || 0)) * rate; let nn = Math.floor(tt2), uu = tt2 - nn; if (nn >= N)
            return 0; return uu >= g0 ? H * mmoHang((uu - g0) / (1 - g0), o.hang) : 0; };
        const lagY = mmoLag(yAt, t, { hz: 2.1, damp: 0.24 }) / h;
        const front = Math.sin(o.yaw === undefined ? dir * 0.9 : o.yaw) * dir;
        const droop = mmClamp(7.0 * lagY + (air ? 0.14 : 0.05) * (o.drag === undefined ? 1 : o.drag), -0.6, 0.8);
        const armL = 1.25 + 0.85 * Math.max(0, -sq) + 0.55 * Math.max(0, sq) + 0.5 * mmSmooth(w) * (1 - w) * 2 + 3.5 * lagY;
        const rest = 1.25, aR = Math.max(0.6, armL), aL = Math.max(0.6, armL * 0.9 + 0.12 * Math.sin(Math.PI * w));
        const skip = (o.skip === undefined ? 0.6 : o.skip) * Math.sin(Math.PI * w);
        const ph = (n % 2 === 0) ? 0.25 : 0.75;
        const lean = -dir * (o.lean === undefined ? 0.08 : o.lean) * (0.7 + 0.3 * Math.cos(Math.PI * w)) + dir * 0.06 * Math.max(0, -sq) * (u < g0 + 0.1 ? 1 : 0);
        return { x, y: yUp, squash: sq, lean, yaw: o.yaw === undefined ? dir * 0.9 : o.yaw,
            arms: { R: [aR, 1], L: [aL, 1] }, ant: { droop, wobble: 0, up: Math.max(0, -sq) * 0.25 },
            walk: air && skip > 0.02 ? { ph, amt: skip } : null, u, n, air, done };
    }
    function mmoMushHop(tau, o) {
        o = o || {};
        const h = o.h || 200, H = (o.height === undefined ? 0.45 : o.height) * h, A = o.antic === undefined ? 0.3 : o.antic, T = o.dur || 0.62, dir = o.dir || 1;
        let sq = 0, y = 0, k = 0, x = 0;
        if (tau < 0)
            sq = 0;
        else if (tau < A) {
            const q = tau / A;
            sq = 0.85 * mmIO(mmSeg(q, 0, 0.75)) - 1.6 * mmIn(mmSeg(q, 0.75, 1));
        }
        else if (tau < A + T) {
            k = (tau - A) / T;
            y = H * mmoHang(k, 2.2);
            sq = -0.75 * (1 - mmSmooth(mmSeg(k, 0, 0.4))) + 0.1 * mmSeg(k, 0.4, 0.55) - 0.35 * mmIn(mmSeg(k, 0.6, 1));
            x = (o.dist || 0) * k;
        }
        else {
            const s = tau - A - T;
            sq = 0.95 * mmoSettle(s, 1, 13, 5.5);
            x = o.dist || 0;
            k = 1;
        }
        const yAt = (tt) => (tt > A && tt < A + T) ? H * mmoHang((tt - A) / T, 2.2) : 0;
        const lagY = mmoLag(yAt, tau, { hz: 2.4, damp: 0.25 }) / h;
        return { y, squash: mmClamp(sq, -1, 1), x: dir * x, ant: { droop: mmClamp(3.5 * lagY + 0.06, -0.6, 0.7), wobble: 0, up: Math.max(0, -sq) * 0.3 },
            arms: { R: [1.25 + 1.2 * Math.max(0, -sq) + 1.5 * lagY, 1], L: [1.25 + 1.1 * Math.max(0, -sq) + 1.5 * lagY, 1] }, air: tau > A && tau < A + T };
    }
    function mmoMushIdle(t, o) {
        o = o || {};
        const sd = o.seed === undefined ? 21 : o.seed;
        const br = Math.sin(t * 2 * Math.PI / 2.6);
        const hi = Math.floor(t / 3.3), hu = t - hi * 3.3 - 1.4 - mmH2(hi, sd) * 0.8;
        const hup = hu > 0 && hu < 0.5 ? Math.sin(Math.PI * hu / 0.5) : 0;
        return { squash: 0.05 * br - 0.22 * hup + 0.18 * mmoSettle(hu - 0.5, 1, 18, 9) * (hu > 0.5 ? 1 : 0), lean: 0.02 * mmSN1(t / 2.4, sd),
            ant: { droop: 0.05 * mmSN1(t / 1.3, sd + 1) + 0.15 * hup, wobble: 0 }, arms: { R: [1.25 + 0.05 * br, 1], L: [1.25 + 0.05 * br, 1] } };
    }
    function mmoPuffHop(t, o) {
        o = o || {};
        const h = o.h || 150, dir = o.dir || 1, rate = o.rate || 1.5, len = (o.len === undefined ? 0.34 : o.len) * h, N = o.n === undefined ? 1e9 : o.n;
        const T0 = 0.26, T1 = 0.74;
        const tau = Math.max(0, t - (o.t0 || 0)) * rate;
        let n = Math.floor(tau), ph = tau - n;
        const done = n >= N;
        if (done) {
            n = N;
            ph = 0;
        }
        const w = mmC01((ph - T0) / (T1 - T0));
        const x = (o.x0 || 0) + dir * len * (n + w);
        const air = !done && ph > T0 && ph < T1;
        return { x, pose: done ? 'stand' : 'hop', ph: done ? 0 : ph, hopH: o.hopH === undefined ? 0.22 : o.hopH, yaw: o.yaw === undefined ? dir * 0.75 : o.yaw,
            lean: dir * 0.1 * Math.sin(Math.PI * w) * (air ? 1 : 0), air, n };
    }
    function mmoPuffWalk(d, o) {
        o = o || {};
        const h = o.h || 150, a = h / (typeof PF !== 'undefined' ? PF.H : 4.1), S = o.step === undefined ? 1.45 : o.step;
        const c = Math.max(0, d) / (a * 2 * S), f = c - Math.floor(c), first = f < 0.5, u = first ? 2 * f : 2 * f - 1;
        const st = first ? 'R' : 'L', sw = first ? 'L' : 'R', feet = {};
        feet[st] = [0, 0, S * (0.5 - u)];
        const lift = o.lift === undefined ? 1.15 : o.lift;
        feet[sw] = [0.04, lift * Math.pow(Math.sin(Math.PI * u), 0.75), -S * 0.5 + S * mmIO(u)];
        const bob = (o.bob === undefined ? 0.48 : o.bob) * Math.sin(Math.PI * u) - (o.drop === undefined ? 0.28 : o.drop) * mmoBump(u, 0.08, 0.12);
        const sq = 1 - (o.squash === undefined ? 0.17 : o.squash) * mmoBump(u, 0.06, 0.1) + 0.06 * mmoBump(u, 0.42, 0.14);
        const du = 0.02, bobAt = (q) => Math.sin(Math.PI * q) - 0.6 * mmoBump(q, 0.08, 0.12);
        const vel = (bobAt(Math.min(1, u + du)) - bobAt(Math.max(0, u - du))) / (2 * du);
        return { pose: 'stand', feet, lift: bob, sy: sq, sx: 1 / Math.sqrt(sq), lean: o.lean === undefined ? 0.12 : o.lean,
            bowWilt: mmClamp(vel * 0.12, -0.35, 0.35), tilt: 0.05 * Math.sin(2 * Math.PI * f), look: [0.35, -0.15], f, u, stance: st };
    }
    function mmoPuffGo(g, C, o) {
        o = o || {};
        const yaw = C.yaw === undefined ? 1.2 : C.yaw, dir = Math.sin(yaw) >= 0 ? 1 : -1;
        const P = o.path || (() => ({ x: C.x, d: 0 })), p = P(C.t || 0), w = mmoPuffWalk(p.d, Object.assign({ h: C.h }, o));
        return puffDraw(g, Object.assign({}, C, { x: o.track ? C.x : p.x, pose: w.pose, feet: w.feet, lift: w.lift, sy: w.sy, sx: w.sx,
            lean: (C.lean || 0) + dir * w.lean, bowWilt: (C.bowWilt || 0) + w.bowWilt, tilt: (C.tilt || 0) + w.tilt, look: C.look || [dir * 0.35, -0.15] }));
    }
    function mmoPuffIdle(t, o) {
        o = o || {};
        const sd = o.seed === undefined ? 31 : o.seed, br = Math.sin(t * 2 * Math.PI / 2.0);
        const gi = Math.floor(t / 1.7), gk = mmSmooth(mmSeg(t - gi * 1.7, 0, 0.12));
        return { sy: 1 + 0.025 * br, sx: 1 - 0.012 * br, bowWilt: 0.06 * mmSN1(t / 1.1, sd), lean: 0.03 * mmSN1(t / 2.2, sd + 1),
            look: [mmLerp(mmSN1(gi - 1, sd + 2) * 0.4, mmSN1(gi, sd + 2) * 0.4, gk) + 0.19, -0.3] };
    }
    function mmoFinleyWalk2(d, o) {
        o = o || {};
        const G = typeof FN_GEO !== 'undefined' ? FN_GEO : { hipY: 0.615, ankleY: 0.905 };
        const S = o.step === undefined ? 0.2 : o.step, lift = o.lift === undefined ? 0.05 : o.lift, L = G.ankleY - G.hipY;
        const c = Math.max(0, d) / ((o.h || 330) * 2 * S), f = c - Math.floor(c), first = f < 0.5, u = first ? 2 * f : 2 * f - 1;
        const zSt = S * (0.5 - u);
        const zSw = -S * 0.5 + S * mmIO(u);
        const ySw = lift * Math.sin(Math.PI * Math.pow(u, 0.85));
        const hipY = -(L - Math.sqrt(Math.max(0, L * L - zSt * zSt))) - (o.dip === undefined ? 0.012 : o.dip) * mmoBump(u, 0.16, 0.18);
        const sway = (o.sway === undefined ? 0.012 : o.sway) * Math.sin(Math.PI * u) * (first ? -1 : 1);
        const st = first ? 'R' : 'L', sw = first ? 'L' : 'R', feet = {}, toe = {};
        feet[st] = [0, 0, zSt];
        feet[sw] = [0, ySw, zSw];
        toe[sw] = -0.55 * mmoBump(u, 0.08, 0.1) + 0.32 * mmoBump(u, 0.9, 0.08);
        toe[st] = -0.25 * mmSeg(u, 0.75, 1);
        const arm = o.arms === undefined ? 0.28 : o.arms, k = arm * Math.sin(2 * Math.PI * (f - 0.04));
        const hand = (q) => [0.26, 0.93 - 0.18 * Math.max(0, q), 0.06 + q, { spread: 0.5 }];
        return { hip: [sway, hipY, 0], feet, toe, lean: o.lean === undefined ? 0.035 : o.lean, pose: { R: hand(k), L: hand(-k) },
            nod: 0.022 * Math.cos(4 * Math.PI * f), f, u, stance: st };
    }
    function mmoHairCore(headFn, t, o) {
        o = o || {};
        const sp = { hz: o.hz || 2.2, damp: o.damp === undefined ? 0.42 : o.damp, n: o.n || 40 }, quick = { hz: 6, damp: 0.9, n: 24 };
        const lx = mmoSpring((q) => headFn(q)[0], t, sp) - mmoSpring((q) => headFn(q)[0], t, quick);
        const ly = mmoSpring((q) => headFn(q)[1], t, sp) - mmoSpring((q) => headFn(q)[1], t, quick);
        const yaw = o.yaw || 0, k = (o.gain === undefined ? 1.6 : o.gain) / (o.r || 30);
        const out = { lag: [lx * Math.cos(yaw) * k, -ly * k, lx * Math.sin(yaw) * k], lift: mmClamp(-ly * k * (o.liftK === undefined ? 0.6 : o.liftK), -0.35, 0.35) };
        if (o.spinFn)
            out.spin = -mmoLag(o.spinFn, t, { hz: sp.hz * 0.9, damp: sp.damp, n: sp.n });
        return out;
    }
    function mmoSkirtCore(hipFn, t, o) {
        o = o || {};
        const sp = { hz: o.hz || 3.2, damp: o.damp === undefined ? 0.5 : o.damp, n: 30 };
        const lx = -mmoLag((q) => hipFn(q)[0], t, sp), yaw = o.yaw || 0, k = (o.gain === undefined ? 0.7 : o.gain) / (o.H || 330);
        return [mmClamp(lx * Math.cos(yaw) * k, -0.05, 0.05), mmClamp(lx * Math.sin(yaw) * k, -0.05, 0.05)];
    }
    function mmoFinleyGo(g, C, o) {
        o = o || {};
        const H = C.h, t = C.t || 0, yaw = C.yaw === undefined ? 1.45 : C.yaw, dir = Math.sin(yaw) >= 0 ? 1 : -1;
        const r = (typeof FN_GEO !== 'undefined' ? FN_GEO.headR : 0.106) * H;
        const P = o.path || (() => ({ x: C.x, d: 0 })), W = (q) => mmoFinleyWalk2(P(q).d, Object.assign({ h: H }, o));
        const headAt = (q) => { const p = P(q), w = W(q); return [p.x + dir * w.lean * 0.5 * H, C.y - (0.81 + w.hip[1]) * H]; };
        const w = W(t), p = P(t);
        const hair = mmoHairCore(headAt, t, { yaw, r, hz: o.hairHz, damp: o.hairDamp, gain: o.hairGain });
        const lag = mmoSkirtCore((q) => [P(q).x, -W(q).hip[1] * H], t, { yaw, H });
        const D = Object.assign({}, C, { x: o.track ? C.x : p.x, hip: w.hip, feet: w.feet, toe: w.toe, lean: (C.lean || 0) + dir * w.lean,
            pose: C.pose || w.pose, nod: (C.nod || 0) + w.nod, hair, skirt: { lag } });
        return finleyDraw(g, D);
    }
    function mmoFinleyIdle(t, o) {
        o = o || {};
        const sd = o.seed === undefined ? 41 : o.seed, br = Math.sin(t * 2 * Math.PI / 3.2);
        const gi = Math.floor(t / 2.6), gk = mmSmooth(mmSeg(t - gi * 2.6, 0, 0.15));
        const look = [mmLerp(mmSN1(gi - 1, sd) * 0.5, mmSN1(gi, sd) * 0.5, gk), 0];
        return { sy: 1 + 0.007 * br, lean: 0.015 * mmSN1(t / 2.9, sd + 1), headTurn: 0.12 * mmSN1(t / 3.7, sd + 3), eyes: { look },
            hair: { lag: [0.05 * mmSN1(t / 1.6, sd + 2), -0.03 * br, 0], spin: 0.05 * mmSN1(t / 2.1, sd + 4) } };
    }
    function mmoFinleyWalk(d, o) { return mmoFinleyWalk2(d, o); }
    function mmoFinleyDraw(g, C, W) { return finleyDraw(g, Object.assign({}, C, { hip: W.hip, feet: W.feet, toe: W.toe, lean: (C.lean || 0) + W.lean, pose: W.pose, nod: W.nod })); }
    const MMO_KEYS = { mmoDeck: MM.mkRed, mmoDeckUnder: MM.mkTeal, mmoGrip: MM.mkLeg || '#9FAFB4', mmoWheel: MM.white, mmoTruck: MM.mkLeg || '#9FAFB4', mmoShadow: '#342848' };
    for (const k in MMO_KEYS)
        if (!(k in MM))
            MM[k] = MMO_KEYS[k];
    const MMO_BOARD = { len: 4.6, top: 0.46, th: 0.13, wheel: 0.17, truck: 0.17, width: 0.95 };
    function mmoBoard(g, B) {
        const R = B.R, Bd = MMO_BOARD, L = Bd.len * R / 2, th = Bd.th * R, wr = Bd.wheel * R, dir = B.dir || 1;
        const t = B.t || 0, bk = mmBoil(t) + (B.seed | 0) * 7 + 401, lw = Math.max(1.4, R * 0.075), amp = Math.max(0.3, R * 0.02);
        const roll = B.roll || 0, cr = Math.cos(roll), sr = Math.sin(roll), Wd = Bd.width * R;
        g.save();
        g.translate(B.x, B.y - (B.lift || 0) - Bd.top * R);
        g.rotate(-(B.pitch || 0) * dir);
        g.scale(dir, 1);
        const halfH = Math.max(th * 0.5, Math.abs(cr) * th * 0.5 + Math.abs(sr) * Wd * 0.5);
        const kick = 0.32 * R;
        const deck = [];
        for (let i = 0; i <= 16; i++) {
            const a = Math.PI / 2 + Math.PI * i / 16;
            deck.push([-L + halfH + Math.cos(a) * halfH * 1.4, Math.sin(a) * halfH - kick * Math.pow(Math.abs(Math.cos(a)), 6) * 0]);
        }
        const top = [], bot = [];
        for (let i = 0; i <= 12; i++) {
            const x = mmLerp(-L + halfH, L - halfH, i / 12), e = Math.pow(Math.abs(2 * i / 12 - 1), 6);
            top.push([x, -halfH - kick * e * cr]);
            bot.push([x, halfH - kick * e * cr]);
        }
        const P = [...top, ...[...Array(9)].map((_, i) => { const a = -Math.PI / 2 + Math.PI * i / 8; return [L - halfH + Math.cos(a) * halfH * 1.3, Math.sin(a) * halfH - kick * cr]; }),
            ...bot.slice().reverse(), ...[...Array(9)].map((_, i) => { const a = Math.PI / 2 + Math.PI * i / 8; return [-L + halfH + Math.cos(a) * halfH * 1.3, Math.sin(a) * halfH - kick * cr]; })];
        const wy = (th * 0.5 + Bd.truck * R + wr * 0.8) * cr, wz = (th * 0.5 + Bd.truck * R + wr * 0.8) * sr;
        const wheels = () => {
            for (const sx of [-1, 1]) {
                const cx = sx * (L - 0.75 * R), cy = wy;
                mmInk(g, [[cx - 0.2 * R, cr * th * 0.4], [cx + 0.2 * R, cr * th * 0.4], [cx + 0.08 * R, cy], [cx - 0.08 * R, cy]], { fill: MM.mmoTruck, lw: lw * 0.8, amp: amp * 0.5, seed: 403 + sx, bk });
                for (const dz of [-1, 1]) {
                    if (Math.abs(sr) < 0.15 && dz < 0)
                        continue;
                    const wx = cx + 0.02 * R * dz, wyy = cy + dz * wz * 0.0 + (dz > 0 ? 0 : 0) - Math.sign(sr || 1) * dz * Wd * 0.38 * Math.abs(sr);
                    const Wp = mmCirclePts(wx, wyy, wr, wr, 12, 0, 0.03, 405 + sx + dz);
                    mmInk(g, Wp, { fill: MM.mmoWheel, lw: lw * 0.9, amp: amp * 0.5, seed: 407 + sx, bk });
                    const sp = B.spin || 0;
                    mmInk(g, [[wx + Math.cos(sp) * wr * 0.15, wyy + Math.sin(sp) * wr * 0.15], [wx + Math.cos(sp) * wr * 0.7, wyy + Math.sin(sp) * wr * 0.7]], { closed: false, lw: lw * 0.6 });
                }
            }
        };
        if (cr >= 0)
            wheels();
        const faceTop = sr > 0.25, faceBot = sr < -0.25;
        const fillC = faceTop ? MM.mmoGrip : faceBot ? MM.mmoDeckUnder : MM.mmoDeck;
        if (faceBot)
            mmSplit(g, P, [[0, -3 * R], [0, 3 * R]], MM.mmoDeckUnder, MM.mmoDeck, { lw, amp, seed: 409, bk });
        else
            mmInk(g, P, { fill: fillC, lw, amp, seed: 409, bk });
        if (!faceTop && !faceBot)
            mmInk(g, top.map(p => [p[0], p[1] + th * 0.35 * Math.sign(cr || 1)]), { closed: false, lw: lw * 0.6, amp: amp * 0.5, seed: 410, bk });
        if (cr < 0)
            wheels();
        g.restore();
    }
    function mmoShadowAt(g, x, y, rx, up) {
        const k = 1 / (1 + Math.max(0, up || 0) * 2.2);
        g.save();
        g.fillStyle = mmRGBA(MM.mmoShadow, 0.16 * k);
        g.beginPath();
        g.ellipse(x, y + 2, rx * (0.6 + 0.4 * k), rx * 0.17 * (0.6 + 0.4 * k), 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
    }
    const MMO_SK = { push: { reach: 0.2, plant: 0.2, contact: 0.32, back: 0.26, dv: 0.32 }, flip: { crouch: 0.26, pop: 0.06, air: 0.56, land: 0.45, jump: 2.0, roll: 0.7 } };
    function mmoSkSpeed(tau, o) {
        const h = o.h || 300, vb = (o.vb === undefined ? 0.62 : o.vb) * h, P = MMO_SK.push;
        let v = vb;
        for (const [m, s0] of (o.script || []))
            if (m === 'push') {
                const a = s0 + P.reach + P.plant * 0, b = a + P.contact, dv = P.dv * h;
                if (tau > a)
                    v += dv * mmSmooth(mmSeg(tau, a, b)) * Math.exp(-Math.max(0, tau - b) / 2.2);
            }
        return v;
    }
    function mmoSkX(tau, o) {
        const n = Math.max(8, Math.ceil(tau * 40)), dt = tau / n;
        let x = 0;
        for (let i = 0; i < n; i++)
            x += mmoSkSpeed((i + 0.5) * dt, o) * dt;
        return x;
    }
    function mmoMookSkate(t, o) {
        o = o || {};
        const h = o.h || 300, R = h / 8.9, dir = o.dir || 1, tau = Math.max(0, t - (o.t0 || 0));
        const Bd = MMO_BOARD, deckH = Bd.top * R + Bd.th * R * 0.5;
        const x = (o.x0 || 0) + dir * mmoSkX(tau, o), v = mmoSkSpeed(tau, o);
        const yawP = o.yaw === undefined ? dir * 1.25 : o.yaw, yawG = o.yawGlide === undefined ? dir * 0.55 : o.yawGlide;
        const st = (o.stance === undefined ? 0.8 : o.stance) * R;
        let move = 'glide', k0 = 0;
        for (const [m, s0] of (o.script || [])) {
            let P = MMO_SK[m];
            if (!P)
                continue;
            if (m === 'flip' && o.toon)
                P = Object.assign({}, MMO_SK.toon, o.toonP || {});
            const dur = m === 'push' ? P.reach + P.plant * 0 + P.contact + P.back : P.crouch + P.pop + P.air + P.land;
            if (tau >= s0 && tau < s0 + dur) {
                move = m;
                k0 = s0;
            }
        }
        const s = tau - k0;
        let lastPush = -1e9, nextPush = 1e9;
        for (const [m, s0] of (o.script || []))
            if (m === 'push') {
                const end = s0 + 0.74;
                if (end <= tau)
                    lastPush = Math.max(lastPush, end);
                if (s0 > tau)
                    nextPush = Math.min(nextPush, s0);
            }
        const kOpen = mmSmooth(mmSeg(tau, lastPush + 0.1, lastPush + 0.55)) * (1 - mmSmooth(mmSeg(tau, nextPush - 0.45, nextPush - 0.05)));
        const kHead = mmSmooth(mmSeg(tau, lastPush, lastPush + 0.35)) * (1 - mmSmooth(mmSeg(tau, nextPush - 0.55, nextPush - 0.15)));
        const yaw = mmLerp(yawP, yawG, (o.script || []).some(q => q[0] === 'push') ? kOpen : 1);
        const headTurn = (mmLerp(yawP, yawG, kHead) - yaw) * 0.9;
        const B = { x, y: o.y || 0, R, dir, pitch: 0, roll: 0, lift: 0, spin: -dir * x / (Bd.wheel * R), t };
        const C = { x, y: (o.y || 0) - deckH, h, yaw, headTurn, t, seed: 1, blink: o.blink, lean: 0, eyes: { look: [dir * 0.4, 0.05] } };
        const sway = Math.sin(tau * 2 * Math.PI / 1.9);
        const glide = { bob: (0.32 + 0.05 * sway) * R, pose: { R: [0.75, 1.55 + 0.1 * sway, 0.35, { spread: 1.2 }], L: [0.7, 1.6 - 0.1 * sway, 0.2, { spread: 1.2 }] }, lean: dir * 0.02 * sway };
        let F = null, bob = glide.bob, pose = glide.pose, lean = glide.lean, wk = { ph: 0.5, amt: 1, stride: st / R }, phase = 'glide';
        if (move === 'push') {
            const P = MMO_SK.push, zF = 0.62 * R, zT = -st * 0.95, zP = 0.12 * R, sYaw = Math.max(0.5, Math.abs(Math.sin(yaw)));
            const a = P.reach, strokeLen = (o.stroke === undefined ? 2.0 : o.stroke) * R * sYaw;
            const xA = mmoSkX(k0 + a, o);
            let b = a + P.contact;
            if (mmoSkX(k0 + b, o) - xA > strokeLen) {
                let lo = a, hi = b;
                for (let i = 0; i < 14; i++) {
                    const m = (lo + hi) / 2;
                    if (mmoSkX(k0 + m, o) - xA > strokeLen)
                        hi = m;
                    else
                        lo = m;
                }
                b = (lo + hi) / 2;
            }
            const c = b + P.back;
            let zb, yb;
            if (s < a) {
                const k = s / a;
                zb = mmLerp(zT, zP, mmIO(k));
                yb = deckH * mmIn(k) - 0.35 * R * Math.sin(Math.PI * Math.min(1, k * 1.15));
                phase = 'reach';
            }
            else if (s < b) {
                zb = zP - (mmoSkX(tau, o) - xA) / sYaw;
                yb = deckH;
                phase = 'push';
            }
            else if (s < c) {
                phase = 'recover';
                const k = (s - b) / P.back, zE = zP - (mmoSkX(k0 + b, o) - xA) / sYaw;
                zb = mmLerp(zE, zT, mmIO(k));
                yb = deckH * (1 - mmOut(k)) - 0.42 * R * Math.sin(Math.PI * k);
            }
            else {
                zb = zT;
                yb = 0;
            }
            const fs = dir > 0 ? 'L' : 'R', bs = fs === 'L' ? 'R' : 'L';
            const reachK = Math.sin(Math.PI * mmSeg(s, 0, c));
            lean = dir * (0.03 + 0.08 * reachK);
            const Fw = {};
            Fw[fs] = [zF, 0];
            Fw[bs] = [zb, yb];
            F = mmoMookPrelean(Fw, lean, yaw, R);
            bob = Math.max(0.3 * R, (MMO_MK.hipY * R - mmoMookHip(F, R, 0.12)));
            const sw = 0.5 * reachK * (bs === 'R' ? 1 : -1);
            pose = { R: [0.55, 1.7, 0.4 + sw, {}], L: [0.55, 1.7, 0.4 - sw, {}] };
            C.eyes = { look: [dir * 0.5, 0.15] };
        }
        else if (move === 'flip' && o.toon) {
            C.walk = undefined;
            C.pose = glide.pose;
            const T = mmoToonFlip(s, o, { C, board: B });
            const e = 1 / 120, rr = (mmoToonFlipBody(s + e, o).roll - mmoToonFlipBody(s - e, o).roll) / (2 * e);
            T.toon.rollRate = rr;
            return { board: B, C: T.C, F: null, bob: 0, x, v, move, phase: T.toon.body.phase, deckH, toon: T.toon };
        }
        else if (move === 'flip') {
            const P = MMO_SK.flip, a = P.crouch, b = a + P.pop, c = b + P.air, J = P.jump * R;
            if (s < a) {
                const k = mmIO(s / a);
                phase = 'crouch';
                bob = mmLerp(glide.bob, 1.15 * R, k);
                lean = dir * 0.06 * k;
                pose = mkPoseMix(glide.pose, { R: [0.5, 2.0, -0.6, { fist: 0.6 }], L: [0.5, 2.0, -0.7, { fist: 0.6 }] }, k);
            }
            else if (s < b) {
                const k = (s - a) / P.pop;
                phase = 'pop';
                bob = mmLerp(1.15 * R, -0.05 * R, mmOut(k));
                C.y -= J * 0.12 * k;
                B.pitch = 0.42 * mmOut(k);
                B.lift = 0.15 * R * k;
                pose = { R: [0.9, -0.6, 0.3, { spread: 1.4 }], L: [0.9, -0.4, 0.2, { spread: 1.4 }] };
                lean = dir * 0.02;
            }
            else if (s < c) {
                const k = (s - b) / P.air, yUp = J * mmoHang(Math.min(1, k * 0.92 + 0.08), 2.2);
                C.y -= yUp + 0.12 * J * (1 - k);
                bob = (0.5 + 1.7 * Math.sin(Math.PI * Math.min(1, k * 1.1))) * R;
                const kr = mmSeg(k, 0.0, P.roll), cat = mmSmooth(mmSeg(k, P.roll * 0.85, 0.86));
                phase = k < P.roll ? 'flip' : 'catch';
                B.roll = -dir * 2 * Math.PI * mmIO(kr);
                B.pitch = 0.42 * (1 - mmSmooth(mmSeg(k, 0, 0.45)));
                B.lift = (yUp + 0.12 * J * (1 - k)) * mmLerp(0.5, 1, cat);
                pose = { R: [1.1, -0.9 + 0.6 * k, 0.4, { spread: 1.5 }], L: [1.05, -0.7 + 0.6 * k, 0.1, { spread: 1.5 }] };
                lean = dir * (0.04 - 0.06 * k);
                C.eyes = { look: [dir * 0.15, 0.85], wide: 0.6 };
            }
            else {
                const k = (s - c);
                phase = k < 0.25 ? 'land' : 'ride';
                bob = glide.bob + 0.75 * R * Math.exp(-k * 7) + 0.25 * R * mmoSettle(k, 1, 16, 7);
                C.sy = 1 - 0.05 * Math.exp(-k * 9);
                C.sx = 1 + 0.04 * Math.exp(-k * 9);
                pose = mkPoseMix({ R: [1.1, 0.6, 0.3, { spread: 1.5 }], L: [1.05, 0.7, 0.1, { spread: 1.5 }] }, glide.pose, mmSmooth(k / P.land));
                C.eyes = { look: [dir * 0.35, 0], happy: k > 0.12 && k < 0.4 ? 0 : 0 };
            }
        }
        Object.assign(C, { bob, pose, lean: (C.lean || 0) + lean });
        if (!F)
            C.walk = wk;
        return { board: B, C, F, bob, x, v, move, phase, deckH };
    }
    function mmoSkateDraw(g, S) {
        const B = S.board, R = B.R;
        mmoShadowAt(g, B.x, B.y, MMO_BOARD.len * R * 0.55, (B.lift || 0) / (4 * R));
        if (S.toon) {
            const up = (B.y - (S.C.y - 4.2 * R * (S.C.sy || 1))) / (4 * R) - 1.3;
            mmoShadowAt(g, S.C.x, B.y, 1.6 * R, Math.max(0, up));
            mmoBoardMultiples(g, B, S.toon.rollRate || 0, 3);
        }
        mmoBoard(g, B);
        if (S.F)
            return mmoMookLegs(g, Object.assign({}, S.C, { walk: undefined }), S.F, S.C.bob);
        return mookDraw(g, S.C);
    }
    function mmoGround(g, y, x0, x1, t, o) {
        o = o || {};
        const P = [];
        for (let x = x0; x <= x1 + 1; x += (x1 - x0) / 24)
            P.push([x, y]);
        mmInk(g, P, { closed: false, lw: o.lw || 2.6, amp: o.amp === undefined ? 0.8 : o.amp, seed: 501, bk: mmBoil(t || 0) });
    }
    const MMO_TOON = { vol: 0.5, hose: 1.75, noodle: 0.6, stretchK: 0.3, v0: 14 };
    function mmoSS(sy, vol) { return { sx: Math.pow(Math.max(0.2, sy), -(vol === undefined ? MMO_TOON.vol : vol)), sy }; }
    function mmoSpeedStretch(v, R, k, v0) { return 1 + (k === undefined ? MMO_TOON.stretchK : k) * Math.tanh(Math.abs(v) / ((v0 === undefined ? MMO_TOON.v0 : v0) * R)); }
    function mmoTrail(fn, t, o) { return mmoSpring(fn, t, o) - fn(t); }
    function mmoRootAt(C, hx, hy) {
        const R = C.h / 8.9, c = 4.2 * R - (C.bob || 0), sy = C.sy || 1, l = C.lean || 0;
        C.x = hx - c * sy * Math.sin(l);
        C.y = hy + c * sy * Math.cos(l);
        return C;
    }
    function mmoFootAt(C, s, X, Y) {
        const R = C.h / 8.9, lean = C.lean || 0, sx = C.sx || 1, sy = C.sy || 1, yaw = C.yaw === undefined ? -0.12 : C.yaw;
        const dx = X - C.x, dy = Y - C.y, c = Math.cos(lean), sn = Math.sin(lean);
        const lx = (dx * c + dy * sn) / sx, ly = (-dx * sn + dy * c) / sy;
        const Xb = (s === 'R' ? -1 : 1) * MMO_MK.hipX * R, cy = Math.cos(yaw);
        let sY = Math.sin(yaw);
        if (Math.abs(sY) < 0.3)
            sY = sY >= 0 ? 0.3 : -0.3;
        return [Xb, ly - MMO_MK.ank0 * R, (lx - Xb * cy) / sY];
    }
    function mmoBoardPt(B, u, v) {
        const dir = B.dir || 1, a = -(B.pitch || 0) * dir, ox = B.x, oy = B.y - (B.lift || 0) - MMO_BOARD.top * B.R;
        const x = dir * u, y = v;
        return [ox + x * Math.cos(a) - y * Math.sin(a), oy + x * Math.sin(a) + y * Math.cos(a)];
    }
    MMO_SK.toon = { crouch: 0.32, pop: 0.07, air: 0.74, land: 0.6, jump: 3.0, bjump: 2.5, flips: 1, hang: 3.0, glue: 0.12, catch: [0.7, 0.88] };
    function mmoToonFlipBody(s, o) {
        const h = o.h || 300, R = h / 8.9, P = Object.assign({}, MMO_SK.toon, o.toonP || {}), J = (o.toonJump === undefined ? P.jump : o.toonJump) * R;
        const a = P.crouch, b = a + P.pop, c = b + P.air, H0 = 3.88 * R, Hc = 2.55 * R, Hp = 5.0 * R;
        const out = { Hh: H0, air: 0, syK: 1, lift: 0, pitch: 0, roll: 0, w: 1, phase: 'glide', k: 0 };
        if (s < 0)
            return out;
        if (s < a) {
            const k = s / a, e = mmIO(Math.min(1, k / 0.8)), hold = Math.max(0, k - 0.8) / 0.2;
            out.Hh = mmLerp(H0, Hc, e) - 0.04 * R * Math.sin(Math.PI * hold);
            out.syK = 1 - 0.15 * e;
            out.phase = 'crouch';
            out.k = k;
        }
        else if (s < b) {
            const k = (s - a) / P.pop;
            out.Hh = mmLerp(Hc, Hp, mmOut(k));
            out.syK = mmLerp(0.85, 1, k);
            out.pitch = 0.5 * mmOut(k);
            out.lift = 0.3 * R * k;
            out.air = k;
            out.phase = 'pop';
            out.k = k;
        }
        else if (s < c) {
            const k = (s - b) / P.air;
            out.Hh = Hp + J * mmoHang(k, P.hang);
            out.air = 1;
            out.k = k;
            out.lift = (o.toonBJump === undefined ? P.bjump : o.toonBJump) * R * mmoHang(k, 2.0) + 0.3 * R * (1 - mmSmooth(mmC01(k / 0.25)));
            out.pitch = 0.5 * (1 - mmSmooth(mmC01(k / 0.4)));
            out.roll = -(o.dir || 1) * 2 * Math.PI * P.flips * mmIO(mmSeg(k, 0.1, 0.58));
            out.w = k < 0.3 ? 1 - mmSmooth(k / P.glue) : mmSmooth(mmSeg(k, P.catch[0], P.catch[1]));
            out.phase = k < 0.1 ? 'rise' : k < 0.58 ? 'flip' : k < P.catch[1] ? 'reach' : 'drop';
        }
        else {
            const k = s - c;
            out.Hh = H0 - 1.45 * R * mmoSettle(k, 1, 13, 7.5);
            out.syK = 1 - 0.3 * mmoSettle(k, 1, 17, 8);
            out.phase = k < 0.12 ? 'splat' : k < 0.3 ? 'rebound' : 'ride';
            out.k = k;
        }
        return out;
    }
    function mmoToonFlip(s, o, base) {
        const h = o.h || 300, R = h / 8.9, dir = o.dir || 1, P = Object.assign({}, MMO_SK.toon, o.toonP || {}), C = base.C, B = base.board;
        const Y0 = o.y || 0, deckTop = Y0 - (MMO_BOARD.top * R + MMO_BOARD.th * R * 0.5);
        const body = mmoToonFlipBody(s, o), hipY = (q) => deckTop - mmoToonFlipBody(q, o).Hh;
        const v = (hipY(s + 1 / 120) - hipY(s - 1 / 120)) * 60;
        const sy = body.syK * (1 + (mmoSpeedStretch(v, R, o.toonStretch) - 1) * body.air), SS = mmoSS(sy, o.toonVol);
        const tA = mmoTrail(hipY, s, { hz: 2.2, damp: 0.3 }), tH = mmoTrail(hipY, s, { hz: 4.2, damp: 0.38 }), tS = mmoTrail(hipY, s, { hz: 1.6, damp: 0.22 });
        Object.assign(B, { pitch: body.pitch, roll: body.roll, lift: body.lift });
        const lean = dir * (body.phase === 'crouch' ? 0.07 * mmSmooth(body.k / 0.6) : body.phase === 'pop' ? 0.07 * (1 - body.k) : body.air ? -0.05 * Math.sin(Math.PI * body.k) : 0.03 * Math.exp(-body.k * 4));
        Object.assign(C, { sx: SS.sx, sy: SS.sy, lean, bob: 0, walk: undefined, hose: o.toonHose === undefined ? MMO_TOON.hose : o.toonHose, noodle: o.toonNoodle === undefined ? MMO_TOON.noodle : o.toonNoodle });
        mmoRootAt(C, B.x, deckTop - body.Hh);
        const fs = dir > 0 ? 'L' : 'R', u = { [fs]: 0.95 * R, [fs === 'L' ? 'R' : 'L']: -0.95 * R }, foot = {};
        for (const sd of ['R', 'L']) {
            const [X, Y] = mmoBoardPt(B, u[sd], -MMO_BOARD.th * R * 0.5), glued = mmoFootAt(C, sd, X, Y);
            const tuck = [(sd === 'R' ? -1 : 1) * MMO_MK.hipX * R, -2.6 * R + (sd === fs ? 0 : 0.3 * R), (sd === fs ? 1.0 : -0.3) * R];
            foot[sd] = [0, 1, 2].map(i => mmLerp(tuck[i], glued[i], body.w));
        }
        C.foot = foot;
        const G = { R: [0.75, 1.55, 0.35, { spread: 1.2 }], L: [0.7, 1.6, 0.2, { spread: 1.2 }] };
        const Cr = { R: [0.45, 2.15, -0.95, { fist: 0.6 }], L: [0.45, 2.1, -1.05, { fist: 0.6 }] };
        const Up = { R: [1.5, -1.9, 0.3, { spread: 1.5 }], L: [1.4, -1.7, 0.1, { spread: 1.5 }] };
        const Out = { R: [2.0, 0.25, 0.3, { spread: 1.5 }], L: [1.9, 0.35, 0.1, { spread: 1.5 }] };
        const Dn = { R: [1.35, 1.2, 0.45, { spread: 1.4 }], L: [1.25, 1.3, 0.25, { spread: 1.4 }] };
        let pose;
        if (body.phase === 'crouch')
            pose = mkPoseMix(G, Cr, mmIO(Math.min(1, body.k / 0.8)));
        else if (body.phase === 'pop')
            pose = mkPoseMix(Cr, Up, mmOut(body.k));
        else if (body.air)
            pose = body.k < 0.3 ? mkPoseMix(Up, Out, mmIO(body.k / 0.3)) : body.k < 0.8 ? Out : mkPoseMix(Out, Dn, mmIO((body.k - 0.8) / 0.2));
        else
            pose = mkPoseMix(Dn, G, mmIO(mmC01(body.k / P.land)));
        const lagA = mmClamp(tA / R, -1.6, 1.2) * (o.toonArmLag === undefined ? 1 : o.toonArmLag), fl = 0.3 * Math.abs(lagA);
        pose = { R: [pose.R[0] + fl, pose.R[1] + lagA, pose.R[2], pose.R[3]], L: [pose.L[0] + fl, pose.L[1] + lagA * 0.9, pose.L[2], pose.L[3]] };
        C.pose = pose;
        C.headDy = mmClamp(0.3 * tH / R, -0.12, 0.45);
        C.strings = [-dir * 0.15 * Math.abs(tS) / R, mmClamp(1.1 * tS / R, -1.6, 0.8)];
        C.sprigLag = mmClamp(-dir * 0.5 * tS / R, -0.9, 0.9);
        if (body.phase === 'crouch')
            C.eyes = { look: [dir * 0.3, 0.55], lid: 0.25 };
        else if (body.phase === 'pop' || body.air)
            C.eyes = { look: [dir * 0.15, 0.85], wide: body.phase === 'flip' ? 0.5 : 0.2 };
        else
            C.eyes = { look: [dir * 0.4, 0.05], lid: body.phase === 'ride' ? 0.18 : 0 };
        return { C, board: B, F: null, toon: { body, sy, v, tA, tH, tS } };
    }
    function mmoBoardMultiples(g, B, rollRate, n) {
        if (Math.abs(rollRate) < 4)
            return;
        const k = mmC01((Math.abs(rollRate) - 4) / 14);
        for (let i = n || 3; i >= 1; i--) {
            g.save();
            g.globalAlpha = 0.16 * k * (1 - (i - 1) / (n || 3));
            mmoBoard(g, Object.assign({}, B, { roll: (B.roll || 0) - rollRate * 0.022 * i }));
            g.restore();
        }
    }
    const MMO_TSK = { push: { reach: 0.16, plantMax: 0.55, snap: 0.15, back: 0.32, dv: 0.6, drop: 0.55, ahead: 0.4 } };
    function mmoTSkDur(m, o) {
        if (m === 'flip') {
            const P = Object.assign({}, MMO_SK.toon, o.toonP || {});
            return P.crouch + P.pop + P.air + P.land;
        }
        const P = MMO_TSK.push;
        return P.reach + P.plantMax + P.snap + P.back;
    }
    function mmoTSkSnaps(o) {
        const key = JSON.stringify([o.script, o.h, o.vb, o.hose]);
        if (o.__snaps && o.__snapsKey === key)
            return o.__snaps;
        const h = o.h || 300, R = h / 8.9, P = MMO_TSK.push, hose = o.hose === undefined ? MMO_TOON.hose : o.hose;
        const deckH = MMO_BOARD.top * R + MMO_BOARD.th * R * 0.5, hipH = 3.88 * R - P.drop * R + deckH;
        const Lmax = Math.sqrt(Math.max(0, Math.pow(0.9 * hose * 4.15 * R, 2) - hipH * hipH));
        const out = [];
        o.__snaps = out;
        o.__snapsKey = key;
        for (const [m, s0] of (o.script || []))
            if (m === 'push') {
                const a = s0 + P.reach, v = mmoTSkSpeed(a, o);
                out.push({ s0, a, sn: a + Math.min(P.plantMax, (Lmax + P.ahead * R) / Math.max(1, v)) });
            }
        return out;
    }
    function mmoTSkSpeed(tau, o) {
        const h = o.h || 300, vb = (o.vb === undefined ? 0.9 : o.vb) * h, P = MMO_TSK.push;
        let v = vb;
        for (const q of (o.__snaps || []))
            if (tau > q.sn)
                v += P.dv * h * mmSmooth(mmSeg(tau, q.sn, q.sn + 0.1)) * Math.exp(-Math.max(0, tau - q.sn - 0.1) / 2.0);
        return v;
    }
    function mmoTSkX(tau, o) {
        mmoTSkSnaps(o);
        const n = Math.max(8, Math.ceil(tau * 40)), dt = tau / n;
        let x = 0;
        for (let i = 0; i < n; i++)
            x += mmoTSkSpeed((i + 0.5) * dt, o) * dt;
        return x;
    }
    function mmoTSkBody(tau, o) {
        const h = o.h || 300, R = h / 8.9, dir = o.dir || 1, th = o.slope || 0;
        const snaps = mmoTSkSnaps(o), X = (o.x0 || 0) + dir * mmoTSkX(Math.max(0, tau), o), Y = (o.y || 0) + Math.tan(th) * (X - (o.x0 || 0));
        const out = { X, Y, Hh: 3.88 * R, pitch: 0, lift: 0, roll: 0, w: 1, syK: 1, air: 0, move: 'glide', s: 0, phase: 'glide', k: 0 };
        let move = 'glide', k0 = 0;
        for (const [m, s0] of (o.script || []))
            if (tau >= s0 && tau < s0 + mmoTSkDur(m, o)) {
                move = m;
                k0 = s0;
            }
        const s = tau - k0;
        out.move = move;
        out.s = s;
        out.Hh += 0.05 * R * Math.sin(tau * 2 * Math.PI / 1.9);
        if (move === 'flip') {
            const F = mmoToonFlipBody(s, o);
            Object.assign(out, { Hh: F.Hh, pitch: F.pitch, lift: F.lift, roll: F.roll, w: F.w, syK: F.syK, air: F.air, phase: F.phase, k: F.k });
        }
        else if (move === 'push') {
            const P = MMO_TSK.push, q = snaps.find(z => Math.abs(z.s0 - k0) < 1e-9), a = P.reach, sn = q.sn - k0, c = sn + P.snap;
            if (s < a) {
                out.phase = 'reach';
                out.k = s / a;
                out.Hh -= P.drop * R * mmIO(s / a);
            }
            else if (s < sn) {
                out.phase = 'push';
                out.k = (s - a) / (sn - a);
                out.Hh -= P.drop * R;
            }
            else if (s < c) {
                out.phase = 'SNAP';
                out.k = (s - sn) / P.snap;
                out.Hh -= P.drop * R * (1 - mmOut(out.k)) - 0.45 * R * mmoSettle(s - sn, 1, 18, 7) * mmSmooth(out.k / 0.3);
                out.syK = 1 + 0.08 * Math.sin(Math.PI * out.k);
            }
            else {
                out.phase = 'settle';
                out.k = (s - c) / P.back;
                out.Hh += 0.45 * R * mmoSettle(s - sn, 1, 18, 7);
            }
            out.push = { a, sn, c, xP: (o.x0 || 0) + dir * mmoTSkX(k0 + a, o) + dir * P.ahead * R };
        }
        return out;
    }
    function mmoToonSkate(t, o) {
        o = o || {};
        const h = o.h || 300, R = h / 8.9, dir = o.dir || 1, tau = Math.max(0, t - (o.t0 || 0)), th = o.slope || 0;
        const Bd = MMO_BOARD, deckH = Bd.top * R + Bd.th * R * 0.5, b = mmoTSkBody(tau, o);
        const B = { x: b.X, y: b.Y, R, dir, pitch: -dir * th + b.pitch, roll: b.roll, lift: b.lift, spin: -dir * b.X / (Bd.wheel * R), t };
        const hipAt = (q) => { const z = mmoTSkBody(q, o); return [z.X, z.Y - deckH - z.Hh]; };
        const hx = (q) => hipAt(q)[0], hy = (q) => hipAt(q)[1];
        const vy = (hy(tau + 1 / 120) - hy(tau - 1 / 120)) * 60, v = mmoTSkSpeed(tau, o);
        const sy = b.syK * (1 + (mmoSpeedStretch(vy, R, o.toonStretch) - 1) * b.air), SS = mmoSS(sy, o.toonVol);
        const tr = { ax: mmoTrail(hx, tau, { hz: 2.0, damp: 0.3 }), ay: mmoTrail(hy, tau, { hz: 2.2, damp: 0.3 }), hd: mmoTrail(hy, tau, { hz: 4.2, damp: 0.38 }),
            sx: mmoTrail(hx, tau, { hz: 1.6, damp: 0.22 }), sy: mmoTrail(hy, tau, { hz: 1.6, damp: 0.22 }) };
        const yawP = o.yaw === undefined ? dir * 1.3 : o.yaw, yawG = o.yawGlide === undefined ? dir * 0.55 : o.yawGlide;
        let kP = 0;
        if (b.move === 'push') {
            const p = b.push;
            kP = b.s < p.a ? mmSmooth(b.s / p.a) : b.s < p.c ? 1 : 1 - mmSmooth((b.s - p.c) / MMO_TSK.push.back);
        }
        const yaw = mmLerp(yawG, yawP, kP), headTurn = (mmLerp(yawG, yawP, b.move === 'push' ? Math.min(1, kP * 1.3) : 0) - yaw);
        const C = { h, yaw, headTurn, t, seed: 1, blink: o.blink, bob: 0, sx: SS.sx, sy: SS.sy,
            hose: o.hose === undefined ? MMO_TOON.hose : o.hose, noodle: o.noodle === undefined ? MMO_TOON.noodle : o.noodle };
        let lean = dir * 0.03;
        if (b.move === 'flip')
            lean = dir * (b.phase === 'crouch' ? 0.07 * mmSmooth(b.k / 0.6) : b.phase === 'pop' ? 0.07 * (1 - b.k) : b.air ? -0.05 * Math.sin(Math.PI * b.k) : 0.03 * Math.exp(-b.k * 4));
        if (b.move === 'push')
            lean = dir * (0.03 + 0.12 * kP * (b.phase === 'SNAP' || b.phase === 'settle' ? 1 - mmSmooth(b.k) : 1));
        C.lean = lean;
        mmoRootAt(C, b.X, b.Y - deckH - b.Hh);
        const fs = dir > 0 ? 'L' : 'R', bs = fs === 'L' ? 'R' : 'L', u = { [fs]: 0.95 * R, [bs]: -0.95 * R }, foot = {};
        for (const sd of ['R', 'L']) {
            const [X, Y] = mmoBoardPt(B, u[sd], -Bd.th * R * 0.5);
            let tgt = mmoFootAt(C, sd, X, Y);
            if (b.move === 'flip' && b.w < 1) {
                const tuck = [(sd === 'R' ? -1 : 1) * MMO_MK.hipX * R, -2.6 * R + (sd === fs ? 0 : 0.3 * R), (sd === fs ? 1.0 : -0.3) * R];
                tgt = [0, 1, 2].map(i => mmLerp(tuck[i], tgt[i], b.w));
            }
            if (b.move === 'push' && sd === bs) {
                const p = b.push, ground = (x) => (o.y || 0) + Math.tan(th) * (x - (o.x0 || 0)) - 0.02 * R;
                const xT = X, yT = Y, xR = (b.s < p.a ? mmLerp(xT, p.xP, mmIO(b.s / p.a)) : p.xP);
                let fx, fy;
                if (b.s < p.a) {
                    const k = b.s / p.a;
                    fx = xR;
                    fy = mmLerp(yT, ground(p.xP), mmIn(k)) - 0.55 * R * Math.sin(Math.PI * Math.min(1, k * 1.1));
                }
                else if (b.s < p.sn) {
                    fx = p.xP;
                    fy = ground(p.xP);
                }
                else if (b.s < p.c) {
                    const k = (b.s - p.sn) / MMO_TSK.push.snap, e = mmoOver(k, 0.3, 0.55);
                    fx = mmLerp(p.xP, xT, e);
                    fy = mmLerp(ground(p.xP), yT, e) - 1.3 * R * Math.sin(Math.PI * Math.min(1, k * 1.15));
                }
                else {
                    fx = xT;
                    fy = yT;
                }
                tgt = mmoFootAt(C, sd, fx, fy);
            }
            foot[sd] = tgt;
        }
        C.foot = foot;
        const G = { R: [0.75, 1.55, 0.35, { spread: 1.2 }], L: [0.7, 1.6, 0.2, { spread: 1.2 }] };
        let pose = G;
        if (b.move === 'flip') {
            const Cr = { R: [0.45, 2.15, -0.95, { fist: 0.6 }], L: [0.45, 2.1, -1.05, { fist: 0.6 }] }, Up = { R: [1.5, -1.9, 0.3, { spread: 1.5 }], L: [1.4, -1.7, 0.1, { spread: 1.5 }] };
            const Out = { R: [2.0, 0.25, 0.3, { spread: 1.5 }], L: [1.9, 0.35, 0.1, { spread: 1.5 }] }, Dn = { R: [1.35, 1.2, 0.45, { spread: 1.4 }], L: [1.25, 1.3, 0.25, { spread: 1.4 }] };
            const P = Object.assign({}, MMO_SK.toon, o.toonP || {});
            if (b.phase === 'crouch')
                pose = mkPoseMix(G, Cr, mmIO(Math.min(1, b.k / 0.8)));
            else if (b.phase === 'pop')
                pose = mkPoseMix(Cr, Up, mmOut(b.k));
            else if (b.air)
                pose = b.k < 0.3 ? mkPoseMix(Up, Out, mmIO(b.k / 0.3)) : b.k < 0.8 ? Out : mkPoseMix(Out, Dn, mmIO((b.k - 0.8) / 0.2));
            else
                pose = mkPoseMix(Dn, G, mmIO(mmC01(b.k / P.land)));
        }
        else if (b.move === 'push') {
            const sw = Math.sin(Math.PI * mmC01(b.phase === 'reach' ? b.k * 0.5 : b.phase === 'push' ? 0.5 + 0.5 * b.k : 1));
            pose = { R: [0.6, 1.6, 0.4 + (bs === 'R' ? 1 : -1) * 0.9 * sw, {}], L: [0.6, 1.6, 0.4 - (bs === 'R' ? 1 : -1) * 0.9 * sw, {}] };
            pose = mkPoseMix(pose, G, b.phase === 'settle' ? mmSmooth(b.k) : 0);
        }
        const syaw = Math.abs(Math.sin(yaw)) < 0.3 ? (Math.sin(yaw) >= 0 ? 0.3 : -0.3) : Math.sin(yaw);
        const lagY = mmClamp(tr.ay / R, -1.6, 1.2), lagZ = mmClamp(tr.ax / R / syaw, -2.0, 2.0), fl = 0.3 * Math.abs(lagY);
        C.pose = { R: [pose.R[0] + fl, pose.R[1] + lagY, pose.R[2] + lagZ, pose.R[3]], L: [pose.L[0] + fl, pose.L[1] + lagY * 0.9, pose.L[2] + lagZ, pose.L[3]] };
        const wind = o.wind || 0;
        C.headDy = mmClamp(0.3 * tr.hd / R, -0.12, 0.45);
        C.strings = [mmClamp(0.8 * tr.sx / R - dir * 0.6 * wind, -1.2, 1.2), mmClamp(1.1 * tr.sy / R - 0.25 * wind, -1.6, 0.8)];
        C.sprigLag = mmClamp(0.5 * tr.sx / R - dir * 0.35 * wind, -0.9, 0.9);
        if (b.move === 'flip')
            C.eyes = b.phase === 'crouch' ? { look: [dir * 0.3, 0.55], lid: 0.25 } : (b.phase === 'pop' || b.air) ? { look: [dir * 0.15, 0.85], wide: b.phase === 'flip' ? 0.5 : 0.2 } : { look: [dir * 0.4, 0.05], lid: b.phase === 'ride' ? 0.18 : 0 };
        else if (b.move === 'push')
            C.eyes = { look: [dir * 0.5, 0.2] };
        else
            C.eyes = { look: [dir * 0.45, 0.0], lid: 0.12 };
        const e = 1 / 120, rollRate = b.move === 'flip' ? (mmoTSkBody(tau + e, o).roll - mmoTSkBody(tau - e, o).roll) / (2 * e) : 0;
        return { board: B, C, x: b.X, v, move: b.move, phase: b.phase, body: b, toon: { trails: tr, rollRate, sy, vy } };
    }
    function mmoToonSkateDraw(g, S, o) {
        const B = S.board, R = B.R;
        o = o || {};
        if (o.shadow !== false) {
            mmoShadowAt(g, B.x, B.y, MMO_BOARD.len * R * 0.55, (B.lift || 0) / (4 * R));
            const up = (B.y - (S.C.y - 4.2 * R * (S.C.sy || 1))) / (4 * R) - 1.3;
            mmoShadowAt(g, S.C.x, B.y, 1.6 * R, Math.max(0, up));
        }
        mmoBoardMultiples(g, B, S.toon.rollRate || 0, 3);
        mmoBoard(g, B);
        return mookDraw(g, S.C);
    }
    function mmoTvSkate(t, o) {
        o = o || {};
        const h = o.h || 200, dir = o.dir || 1, th = o.slope || 0, R = o.boardR || h * 1.2 / (0.47 * 1.2) / 8.9;
        const Bd = MMO_BOARD, deckH = Bd.top * R + Bd.th * R * 0.5, tau = t - (o.t0 || 0);
        let lift = 0, sq = 0, k = 0;
        for (const b of (o.bumps || [])) {
            const s = tau - b, A = 0.12, T = 0.36;
            if (s > -A && s < 0)
                sq += 0.12 * Math.sin(Math.PI * (s + A) / A);
            else if (s >= 0 && s < T) {
                k = s / T;
                lift += (o.hopH === undefined ? 0.25 : o.hopH) * h * mmoHang(k, 2.4);
                sq -= 0.18 * Math.sin(Math.PI * Math.min(1, k * 2)) * (k < 0.5 ? 1 : 0);
            }
            else if (s >= T && s < T + 0.6)
                sq += 0.2 * mmoSettle(s - T, 1, 18, 8);
        }
        const B = { x: 0, y: o.y || 0, R, dir, pitch: -dir * th - (lift > 0 ? 0.25 * Math.sin(Math.PI * Math.min(1, k * 1.4)) * dir * 0 : 0), roll: 0, lift, spin: -dir * tau * 6, t, seed: 2 };
        const sy = 1 - mmClamp(sq, -0.4, 0.4), sx = Math.pow(sy, -0.5);
        const C = { x: 0, y: (o.y || 0) - deckH - lift, h, yaw: o.yaw === undefined ? dir * 0.9 : o.yaw, t, seed: 3, sides: 'stripes', depth: 0.32,
            screen: o.screen || { mode: 'face' }, lean: th, sx, sy, wind: o.wind === undefined ? 1 : o.wind };
        return { board: B, C };
    }
    const MMO_BIKE = { r: 0.165, rearX: -0.37, frontX: 0.3, bbX: -0.03, bbY: 0.13, crank: 0.058, seat: [-0.17, 0.4], head: [0.215, 0.36], bar: [0.205, 0.53], grip: 0.03, barW: 0.13, pedW: 0.075 };
    function mmoBikePt(B, x, y, lat) {
        const yaw = B.yaw === undefined ? (B.dir || 1) * Math.PI / 2 : B.yaw, H = B.H;
        const c = Math.cos(B.slope || 0), s = Math.sin(B.slope || 0), X = ((lat || 0) * Math.cos(yaw) + x * Math.sin(yaw)) * H, Y = -y * H;
        return [B.x + X * c - Y * s, B.y + X * s + Y * c];
    }
    function mmoBikeDepth(B, x, lat) { const yaw = B.yaw === undefined ? (B.dir || 1) * Math.PI / 2 : B.yaw; return -(lat || 0) * Math.sin(yaw) + x * Math.cos(yaw); }
    function mmoBikePedalB(B, side) {
        const K = MMO_BIKE, a = (B.phi || 0) + (side === 'far' ? Math.PI : 0), yaw = B.yaw === undefined ? (B.dir || 1) * Math.PI / 2 : B.yaw;
        const nearLat = -Math.sign(Math.sin(yaw) || 1) * 1;
        const lat = (side === 'near' ? nearLat : -nearLat) * K.pedW;
        return [K.bbX + K.crank * Math.cos(a), K.bbY - K.crank * Math.sin(a), lat];
    }
    function mmoBikePedal(B, side) { const p = mmoBikePedalB(B, side); return mmoBikePt(B, p[0], p[1], p[2]); }
    function mmoBikeDraw(g, B, layer) {
        const K = MMO_BIKE, H = B.H, P = (x, y, l) => mmoBikePt(B, x, y, l), bk = mmBoil(B.t || 0) + 61;
        const yaw = B.yaw === undefined ? (B.dir || 1) * Math.PI / 2 : B.yaw, side = Math.abs(Math.sin(yaw)), sl = B.slope || 0;
        const lw = Math.max(1.3, H * 0.0096), amp = Math.max(0.3, H * 0.0022), tw = 0.024 * H;
        const crank = (sd) => {
            const bb = P(K.bbX, K.bbY, 0), q = mmoBikePedalB(B, sd), pd = P(q[0], q[1], q[2]), pa = P(q[0], q[1], 0);
            mmTube(g, [bb, pa], 0.016 * H, MM.fnGrey, lw * 0.8, { amp: amp * 0.4, seed: 641 + (sd === 'far'), bk });
            const ca = Math.cos(sl), sa = Math.sin(sl), hw = 0.034 * H * Math.max(0.25, side), hh = 0.011 * H;
            mmInk(g, [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([u, v]) => [pd[0] + u * ca - v * sa, pd[1] + u * sa + v * ca]), { fill: '#2a2730', lw: lw * 0.8, poly: true });
        };
        if (layer === 'front') {
            crank('near');
            return;
        }
        crank('far');
        const wheels = [K.rearX, K.frontX].map(wx => ({ wx, d: mmoBikeDepth(B, wx, 0) })).sort((a, b) => a.d - b.d);
        for (const W of wheels) {
            const c = P(W.wx, K.r, 0), R = K.r * H, rx = Math.max(0.07, side) * R;
            const ell = (k, n, sd) => { const Q = []; for (let i = 0; i < n; i++) {
                const a = i / n * Math.PI * 2, x = Math.cos(a) * rx * k, y = Math.sin(a) * R * k;
                Q.push([c[0] + x * Math.cos(sl) - y * Math.sin(sl), c[1] + x * Math.sin(sl) + y * Math.cos(sl)]);
            } return Q; };
            mmInk(g, ell(1, 26, 651), { fill: '#2a2730', lw, amp: amp * 0.6, seed: 652, bk });
            if (side > 0.2) {
                mmInk(g, ell(0.78, 22), { fill: MM.fnGrey, lw: lw * 0.7 });
                mmInk(g, ell(0.66, 22), { fill: mmMix(MM.fnGrey, '#ffffff', 0.45), lw: lw * 0.5 });
                const spin = (B.spin || 0) * (B.dir || 1), fast = Math.abs(B.spinRate || 0) > 14;
                g.save();
                g.translate(c[0], c[1]);
                g.rotate(sl);
                g.scale(Math.max(0.07, side), 1);
                g.strokeStyle = MM.ink;
                g.lineWidth = Math.max(1, lw * 0.45);
                if (fast) {
                    g.globalAlpha = 0.55;
                    for (let i = 0; i < 4; i++) {
                        g.beginPath();
                        g.arc(0, 0, R * (0.2 + 0.11 * i), spin + i * 1.3, spin + i * 1.3 + 1.9);
                        g.stroke();
                    }
                }
                else {
                    g.beginPath();
                    for (let i = 0; i < 8; i++) {
                        const a = spin + i * Math.PI / 4;
                        g.moveTo(0, 0);
                        g.lineTo(Math.cos(a) * R * 0.66, Math.sin(a) * R * 0.66);
                    }
                    g.stroke();
                }
                g.restore();
                mmDot(g, c[0], c[1], 0.028 * H, '#2a2730');
            }
        }
        const rear = P(K.rearX, K.r, 0), front = P(K.frontX, K.r, 0), bb = P(K.bbX, K.bbY, 0), st = P(K.seat[0] + 0.02, K.seat[1] - 0.05, 0), hd = P(K.head[0], K.head[1], 0), hb = P(K.head[0] - 0.02, K.head[1] - 0.09, 0);
        mmTube(g, [rear, bb], tw * 0.8, MM.fnBlue, lw, { amp, seed: 661, bk });
        mmTube(g, [rear, st], tw * 0.8, MM.fnBlue, lw, { amp, seed: 662, bk });
        mmTube(g, [bb, st], tw, MM.fnBlue, lw, { amp, seed: 663, bk });
        mmTube(g, [st, hd], tw, MM.fnBlue, lw, { amp, seed: 664, bk });
        mmTube(g, [bb, hb], tw * 1.1, MM.fnBlue, lw, { amp, seed: 665, bk });
        mmTube(g, [front, hb, hd], tw * 0.9, MM.fnRed, lw, { amp, seed: 666, bk });
        const bar = P(K.bar[0], K.bar[1], 0);
        mmTube(g, [hd, P(K.bar[0] - 0.005, K.bar[1] - 0.06, 0), bar], tw * 0.75, MM.fnRed, lw, { amp, seed: 667, bk });
        mmTube(g, [P(K.bar[0] + K.grip * 0.5, K.bar[1] - 0.005, -K.barW), bar, P(K.bar[0] + K.grip * 0.5, K.bar[1] - 0.005, K.barW)], tw * 0.75, MM.fnRed, lw, { amp, seed: 668, bk });
        mmDot(g, bb[0], bb[1], 0.045 * H * Math.max(0.3, side), MM.fnGrey);
        const s0 = P(K.seat[0] - 0.07, K.seat[1], 0), s1 = P(K.seat[0] + 0.06, K.seat[1] + 0.005, 0), s2 = P(K.seat[0] + 0.05, K.seat[1] - 0.025, 0), s3 = P(K.seat[0] - 0.07, K.seat[1] - 0.02, 0);
        mmTube(g, [P(K.seat[0] + 0.01, K.seat[1] - 0.02, 0), st], tw * 0.6, MM.fnGrey, lw * 0.8, { amp: amp * 0.5, seed: 670, bk });
        if (side > 0.3)
            mmInk(g, [s0, s1, s2, s3], { fill: '#2a2730', lw, amp: amp * 0.5, seed: 671, bk, poly: false });
        else
            mmInk(g, mmCirclePts((s0[0] + s1[0]) / 2, (s0[1] + s1[1]) / 2, 0.045 * H, 0.016 * H, 12, sl, 0, 672), { fill: '#2a2730', lw });
    }
    function mmoFinleyRide(t, o) {
        o = o || {};
        const H = o.H || 282, dir = o.dir || 1, K = MMO_BIKE, G = typeof FN_GEO !== 'undefined' ? FN_GEO : { hipY: 0.615, ankleY: 0.905, shY: 0.358, shX: 0.083, upperL: 0.13, foreL: 0.125, hipX: 0.05 };
        const mH = o.mPerH || 1.128, dist = o.dist || 0, rM = K.r * mH, tau = t - (o.t0 || 0), la = o.liftAt === undefined ? 1e9 : o.liftAt;
        const yaw = o.yaw === undefined ? dir * 1.32 : o.yaw, side = Math.sin(yaw);
        const lo = mmoAAO(mmSeg(tau, la - 0.08, la + 0.42), { a: 0.25, o: 0.18, pa: 0.25, pb: 0.6 });
        const spinRate = (o.v || 3.4) / rM, phi = dist / (rM * (o.gear || 2.2)) + (tau > la ? 6.5 * Math.pow(tau - la, 1.6) : 0);
        const B = { x: 0, y: 0, H, dir, yaw, slope: o.slope || 0, spin: dist / rM, spinRate, phi, t };
        const leanP = 0.2 - 0.06 * mmC01(lo), lean = Math.sign(side || 1) * leanP * Math.abs(side);
        const hip = [0, K.seat[1] + 0.03 - (1 - G.hipY), K.seat[0]];
        const C = { x: 0, y: 0, h: H, yaw, t, seed: 4, colours: 'aug', tilt: o.slope || 0, lean, expr: o.expr || (lo > 0.5 ? 'happy' : 'neutral'), hip };
        const near = Math.sin(yaw) >= 0 ? 'R' : 'L', feet = {}, toe = {};
        for (const s of ['R', 'L']) {
            const q = mmoBikePedalB(B, s === near ? 'near' : 'far');
            const pz = q[0], py = q[1] + 0.1 - (1 - G.ankleY);
            const out = [0, 0.4 + (s === near ? -0.04 : 0.03), 0.12 + (s === near ? 0.03 : 0)];
            const k = mmClamp(lo, -0.3, 1.25);
            feet[s] = [0, mmLerp(py, out[1], k) - (k < 0 ? 0.02 * k : 0), mmLerp(pz, out[2], Math.max(0, k))];
            toe[s] = k > 0 ? 0.5 * k : 0;
        }
        C.feet = feet;
        C.toe = toe;
        const Larm = (G.upperL + G.foreL) * H, pose = {}, a = leanP * Math.abs(side);
        const pvU = (1 - G.hipY) + hip[1], pvZ = hip[2];
        for (const s of ['R', 'L']) {
            const outS = s === 'R' ? -1 : 1, gu = K.bar[1] - 0.005, gz = K.bar[0] + K.grip * 0.5;
            const dz = gz - pvZ, du = gu - pvU, zu = pvZ + dz * Math.cos(a) - du * Math.sin(a), uu = pvU + dz * Math.sin(a) + du * Math.cos(a);
            const X = outS * (G.shX + 0.03) * H, S1 = -(1 - G.shY) * H, S0 = outS * G.shX * H;
            const Hy = (-uu + hip[1]) * H, Hz = (zu - hip[2]) * H;
            pose[s] = [(X - S0) * outS / Larm, (Hy - S1) / Larm, Hz / Larm, { fist: 0.85 }];
        }
        C.pose = pose;
        return { B, C, legsOut: lo };
    }
    function mmoFinleyRideDraw(g, R, o) {
        o = o || {};
        const B = R.B, C = R.C, H = C.h, t = C.t || 0, dir = B.dir || 1, wind = o.wind === undefined ? 1 : o.wind;
        mmoBikeDraw(g, B, 'back');
        const flut = 0.12 * Math.sin(t * 17) + 0.07 * Math.sin(t * 29 + 1);
        C.hair = { lag: [0.15 * flut, 0.35 * wind, -(1.35 + flut) * wind], lift: 0.28 * wind + 0.05 * flut, spin: 0 };
        const packBehind = o.puff !== false && Math.cos(C.yaw || 0) > 0.2;
        if (packBehind) {
            const F0 = finleyDraw(mmoNullG(), C);
            mmoFinleyPack(g, C, F0, Object.assign({ puffPeek: mmC01((Math.cos(C.yaw || 0) - 0.9) / 0.08) }, o));
        }
        const F = finleyDraw(g, C);
        if (!packBehind)
            mmoFinleyPack(g, C, F, o);
        mmoBikeDraw(g, B, 'front');
        return F;
    }
    function mmoFinleyPack(g, C, F, o) {
        o = o || {};
        const H = C.h, t = C.t || 0, dir = Math.sin(C.yaw || 0) >= 0 ? 1 : -1, wind = o.wind === undefined ? 1 : o.wind;
        if (o.puff !== false && F && F.upperAt) {
            const G = FN_GEO, up = (y, z, x) => F.upperAt([x || 0, -(1 - y) * H, z * H]);
            const a0 = up(0.39, -0.1), a1 = up(0.6, -0.1), b0 = up(0.39, -0.33), b1 = up(0.6, -0.33);
            const jolt = (o.bump || 0) * 0.02 * H;
            const cx = (a0[0] + b0[0]) / 2, cyTop = (a0[1] + b0[1]) / 2, ph = 0.36 * H, aP = ph / 4.1;
            const bounce = Math.abs(Math.sin(t * 7.3)) * 0.12 * aP + jolt;
            const duck = mmC01(o.puffDuck || 0);
            const peek = mmC01(o.puffPeek || 0);
            if (!o.empty) {
                if (peek > 0) {
                    const yTop = Math.min(a0[1], b0[1]);
                    g.save();
                    g.beginPath();
                    g.rect(-1e4, -1e4, 2e4, 1e4 + yTop + 0.02 * H);
                    g.clip();
                }
                else {
                    const yBot = Math.max(a1[1], b1[1]);
                    g.save();
                    g.beginPath();
                    g.rect(-1e4, -1e4, 2e4, 1e4 + yBot - 0.01 * H);
                    g.clip();
                }
                puffDraw(g, { x: cx + dir * 0.01 * H + peek * 0.2 * H, y: cyTop + 2.25 * aP - bounce + duck * 0.62 * ph - peek * 0.06 * H, h: ph, yaw: dir * 0.85 - peek * 0.7, t, seed: 5, pose: 'stand',
                    look: o.puffLook || [0.45, -0.35], mouth: o.puffMouth || 'smile', bowWilt: -0.25 * wind + 0.2 * Math.sin(t * 21) + duck * 0.25 * Math.sin(t * 47), tilt: -dir * 0.08 });
                g.restore();
            }
            const P = [a0, b0, b1, a1], lw = Math.max(1.5, H * 0.0096);
            mmInk(g, P, { fill: '#7aa37a', lw, amp: Math.max(0.3, H * 0.002), seed: 681, bk: mmBoil(t), poly: true });
            const f0 = up(0.39, -0.2), f1 = up(0.47, -0.2), f2 = up(0.47, -0.33);
            mmInk(g, [a0, b0, f2, f1, up(0.47, -0.1)], { fill: '#5f8a62', lw: lw * 0.9, poly: true });
            mmTube(g, [up(0.4, -0.1, -0.05), up(0.365, -0.02, -0.06), up(0.39, 0.05, -0.06), up(0.46, 0.04, -0.06)], 0.016 * H, '#5f8a62', lw * 0.8);
        }
    }
    function mmoRamp(t, K) {
        let a = 0, tp = Math.min(t, K[0][0]);
        a += tp - 0 > 0 ? tp * K[0][1] : 0;
        if (t <= K[0][0])
            return t * K[0][1];
        for (let i = 1; i < K.length; i++) {
            const t0 = K[i - 1][0], t1 = K[i][0], r0 = K[i - 1][1], r1 = K[i][1];
            if (t <= t1) {
                const r = mmLerp(r0, r1, (t - t0) / (t1 - t0));
                return a + (t - t0) * (r0 + r) / 2;
            }
            a += (t1 - t0) * (r0 + r1) / 2;
        }
        return a + (t - K[K.length - 1][0]) * K[K.length - 1][1];
    }
    function mmoArc(u, o) {
        u = mmC01(u);
        const pos = (q) => [mmLerp(o.x0, o.x1, q), mmLerp(o.y0, o.y1, q) - 4 * (o.bulge || 0) * q * (1 - q)];
        const p = pos(u), e = 1e-3, pa = pos(Math.max(0, u - e)), pb = pos(Math.min(1, u + e)), du = Math.min(1, u + e) - Math.max(0, u - e);
        const vx = (pb[0] - pa[0]) / du / (o.T || 1), vy = (pb[1] - pa[1]) / du / (o.T || 1), sp = Math.hypot(vx, vy);
        const k = o.turnEase === 'lin' ? u : mmIO(u);
        const lean = mmLerp(o.turn0 || 0, o.turn1 || 0, k) + (o.spin || 0) * u;
        const R = (o.h || 300) / 8.9, sy = mmoSpeedStretch(sp, R, o.stretchK === undefined ? 0.3 : o.stretchK, o.v0 === undefined ? 30 : o.v0);
        return { x: p[0], y: p[1], vx, vy, sp, lean, sy, sx: Math.pow(sy, -0.5) };
    }
    function mmoFeetFor(cx, cy, c, lean, sy) { return [cx - c * (sy || 1) * Math.sin(lean || 0), cy + c * (sy || 1) * Math.cos(lean || 0)]; }
    function mmoToonRun(ph, o) {
        o = o || {};
        const R = (o.h || 300) / 8.9, dir = o.dir || 1, wr = (o.wheel === undefined ? 1.1 : o.wheel) * R, rz = (o.reach === undefined ? 1.5 : o.reach) * R;
        const foot = {}, yaw = o.yaw === undefined ? dir * 1.3 : o.yaw;
        for (const [s, off] of [['R', 0], ['L', 0.5]]) {
            const a = 2 * Math.PI * (ph + off);
            const z = -Math.cos(a) * rz, y = -Math.max(0, Math.sin(a)) * wr * 1.4;
            foot[s] = [(s === 'R' ? -1 : 1) * MMO_MK.hipX * R, y, z];
        }
        const bob = 0.35 * R * Math.abs(Math.sin(2 * Math.PI * ph * 2));
        const sw = Math.cos(2 * Math.PI * ph);
        const pose = { R: [0.4, 1.0, 0.2 + 1.0 * sw, { fist: 0.8 }], L: [0.4, 1.0, 0.2 - 1.0 * sw, { fist: 0.8 }] };
        return { foot, bob: 0.6 * R - bob, lean: dir * (o.lean === undefined ? 0.32 : o.lean), pose, yaw };
    }
    function mmoHoodPull(s, o) {
        o = o || {};
        const u = mmC01(s / 1.3), rise = mmSmooth(mmSeg(u, 0, 0.25)), pull = mmSeg(u, 0.22, 0.62), drop = mmSmooth(mmSeg(u, 0.6, 0.95));
        let k = mmoOver(pull, 0.2, 0.68);
        if (o.down)
            k = 1 - mmSmooth(pull);
        const behind = { R: [-0.15, -1.25, -0.75, { behind: 1, fist: 0.7 }], L: [-0.1, -1.3, -0.7, { behind: 1, fist: 0.7 }] };
        const over = { R: [-0.05, -2.05, 0.35, { fist: 0.8 }], L: [0.0, -2.0, 0.3, { fist: 0.8 }] };
        const rest = { R: [0.2, 2.3, 0.12, {}], L: [0.2, 2.3, 0.12, {}] };
        const front = { R: [-0.25, 0.1, 0.95, { fist: 0.5 }], L: [-0.2, 0.15, 0.9, { fist: 0.5 }] };
        let pose = rise < 0.5 ? mkPoseMix(rest, front, mmSmooth(rise / 0.5)) : mkPoseMix(front, behind, mmSmooth((rise - 0.5) / 0.5));
        if (u > 0.22)
            pose = mkPoseMix(behind, over, mmSmooth(pull));
        if (u > 0.6)
            pose = mkPoseMix(over, rest, drop);
        const duck = 0.12 * Math.sin(Math.PI * mmSeg(u, 0.45, 1));
        return { hoodUp: mmClamp(k, 0, 1.12), pose, headTilt: duck * 0.6, bob: 0.25 * (Math.min(1, s / 1.3) * 0 + rise * (1 - drop)) * 0 - 0.1 * rise * (1 - drop), sy: 1 + 0.03 * rise * (1 - drop) - 0.02 * duck };
    }
    function mmoBoard3D(g, B) {
        const R = B.R, Bd = MMO_BOARD, yaw = B.yaw === undefined ? Math.PI / 2 : B.yaw, el = B.el || 0;
        const t = B.t || 0, bk = mmBoil(t) + (B.seed | 0) * 7 + 401, lw = Math.max(1.4, R * 0.075), amp = Math.max(0.3, R * 0.02);
        const L = Bd.len * R / 2, Wd = Bd.width * R / 2, th = Bd.th * R, wr = Bd.wheel * R, kick = 0.32 * R, yTop = Bd.top * R;
        const cp = Math.cos(B.pitch || 0), sp = Math.sin(B.pitch || 0), cr = Math.cos(B.roll || 0), sr = Math.sin(B.roll || 0);
        const sy = Math.sin(yaw), cy = Math.cos(yaw), ce = Math.cos(el), se = Math.sin(el), yc = yTop - th * 0.5;
        const P = (x, y, lat) => {
            let yy = y - yc, zz = lat;
            const y1 = yy * cr - zz * sr, z1 = yy * sr + zz * cr;
            const x2 = x * cp - y1 * sp, y2 = x * sp + y1 * cp;
            const X = z1 * cy + x2 * sy, D = -z1 * sy + x2 * cy, Y = -(y2 + yc + (B.lift || 0)) * ce + D * se;
            return [B.x + X, B.y + Y, D];
        };
        const kickAt = (x) => { const e = mmC01((Math.abs(x) - 0.62 * L) / (0.38 * L)); return kick * e * e; };
        const rim = (dy) => {
            const Q = [], n = 10;
            for (let i = 0; i <= n; i++) {
                const a = -Math.PI / 2 + Math.PI * i / n, x = L - Wd + Math.cos(a) * Wd, z = Math.sin(a) * Wd;
                Q.push([x, kickAt(x) + dy, z]);
            }
            for (let i = 1; i < 8; i++) {
                const x = mmLerp(L - Wd, -L + Wd, i / 8);
                Q.push([x, kickAt(x) + dy, Wd]);
            }
            for (let i = 0; i <= n; i++) {
                const a = Math.PI / 2 + Math.PI * i / n, x = -L + Wd + Math.cos(a) * Wd, z = Math.sin(a) * Wd;
                Q.push([x, kickAt(x) + dy, z]);
            }
            for (let i = 1; i < 8; i++) {
                const x = mmLerp(-L + Wd, L - Wd, i / 8);
                Q.push([x, kickAt(x) + dy, -Wd]);
            }
            return Q;
        };
        const top = rim(yTop).map(q => P(q[0], q[1], q[2])), bot = rim(yTop - th).map(q => P(q[0], q[1], q[2]));
        const ny1 = cr, nz1 = sr, nx2 = -ny1 * sp, ny2 = ny1 * cp, nD = -nz1 * sy + nx2 * cy, toEye = ny2 * se + nD * ce;
        const faceTop = toEye > 0.03, faceBot = toEye < -0.03;
        const ax = L - 0.75 * R, wy = yTop - th - Bd.truck * R - wr * 0.8 + wr * 0.8;
        const wheel = (sx, sz) => { const c = P(sx * ax, wr, sz * Wd * 0.78); return { c, d: c[2], sx, sz }; };
        const W = [wheel(1, 1), wheel(1, -1), wheel(-1, 1), wheel(-1, -1)].sort((a, b) => a.d - b.d);
        const drawWheel = (w) => {
            const rx = Math.max(wr * Math.abs(sy) * 0.98, wr * 0.42), ry = wr * Math.max(0.35, Math.abs(cr) * ce + Math.abs(sr) * 0.5);
            const off = 0.11 * R * cy * Math.sign(w.sz);
            const Wp = mmCirclePts(w.c[0] + off * 0.5, w.c[1], rx, ry, 12, 0, 0.03, 405 + w.sx + w.sz * 2);
            mmInk(g, Wp, { fill: MM.mmoWheel, lw: lw * 0.9, amp: amp * 0.5, seed: 407 + w.sx, bk });
            if (Math.abs(sy) > 0.35) {
                const s = B.spin || 0;
                mmInk(g, [[w.c[0] + Math.cos(s) * rx * 0.15, w.c[1] + Math.sin(s) * ry * 0.15], [w.c[0] + Math.cos(s) * rx * 0.7, w.c[1] + Math.sin(s) * ry * 0.7]], { closed: false, lw: lw * 0.6 });
            }
        };
        const drawTruck = (sx) => {
            const a = P(sx * ax, wr, Wd * 0.78), b = P(sx * ax, wr, -Wd * 0.78), h0 = P(sx * ax, yTop - th, Wd * 0.35), h1 = P(sx * ax, yTop - th, -Wd * 0.35);
            mmInk(g, [a, b], { closed: false, lw: lw * 1.6, ink: MM.mmoTruck });
            mmInk(g, [[h0[0], h0[1]], [h1[0], h1[1]], [(a[0] + b[0]) / 2 + (h1[0] - h0[0]) * 0.15, (a[1] + b[1]) / 2], [(a[0] + b[0]) / 2 - (h1[0] - h0[0]) * 0.15, (a[1] + b[1]) / 2]], { fill: MM.mmoTruck, lw: lw * 0.8, amp: amp * 0.5, seed: 403 + sx, bk });
        };
        const under = () => { for (const w of W.filter(w => w.d < 0))
            drawWheel(w); drawTruck(1); drawTruck(-1); for (const w of W.filter(w => w.d >= 0))
            drawWheel(w); };
        if (!faceBot)
            under();
        const face = faceBot ? bot : top, walls = [];
        for (let i = 0; i < top.length; i++) {
            const j = (i + 1) % top.length;
            walls.push({ q: [top[i], top[j], bot[j], bot[i]], d: (top[i][2] + top[j][2]) / 2 });
        }
        walls.sort((a, b) => a.d - b.d);
        const pieces = walls.map(w => w.q).concat([face]), fillW = faceBot ? MM.mmoDeckUnder : MM.mmoDeck;
        const path = (Q) => { g.beginPath(); Q.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };
        g.save();
        g.lineJoin = 'round';
        g.lineWidth = lw * 2;
        g.strokeStyle = MM.ink;
        g.fillStyle = fillW;
        for (const Q of pieces) {
            path(Q);
            g.stroke();
            g.fill();
        }
        for (const Q of pieces) {
            path(Q);
            g.fill();
        }
        g.restore();
        if (faceTop)
            mmInk(g, top.map(p => [p[0], p[1]]), { fill: MM.mmoGrip, lw: lw * 0.6, amp: amp * 0.5, seed: 411, bk, poly: false });
        else if (faceBot)
            mmSplit(g, bot.map(p => [p[0], p[1]]), [P(0, yTop - th, -3 * Wd), P(0, yTop - th, 3 * Wd)].map(p => [p[0], p[1]]), MM.mmoDeckUnder, MM.mmoDeck, { lw: lw * 0.6, amp: amp * 0.5, seed: 412, bk });
        else
            mmInk(g, top.map(p => [p[0], p[1]]), { closed: true, lw: lw * 0.45, amp: amp * 0.4, seed: 413, bk, poly: false });
        if (faceBot)
            under();
        return { top, bot, P };
    }
    function mmoHull2(pts) {
        const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        if (p.length < 3)
            return p;
        const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
        const lo = [], hi = [];
        for (const q of p) {
            while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0)
                lo.pop();
            lo.push(q);
        }
        for (let i = p.length - 1; i >= 0; i--) {
            const q = p[i];
            while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0)
                hi.pop();
            hi.push(q);
        }
        return lo.slice(0, -1).concat(hi.slice(0, -1));
    }
    function mmoCliff(t, o) {
        const t0 = o.t0 || 0, v = o.v || 6, gl = o.glide === undefined ? 1.2 : o.glide, st = o.stop || 0.45, pop = o.pop || 0;
        const n = Math.max(1, v * st / Math.max(0.01, gl)), tD = o.tDrop === undefined ? 1e9 : o.tDrop, G = o.g || 40, tick = o.tick === undefined ? 0.06 : o.tick;
        let x, y = 0, vy = 0, phase, u = 0;
        if (t < t0) {
            x = -v * (t0 - t);
            phase = 'ride';
        }
        else {
            u = mmC01((t - t0) / st);
            x = gl * (1 - Math.pow(1 - u, n));
            y = pop * (1 - Math.pow(1 - u, 2));
            phase = u < 1 ? 'glide' : 'hang';
        }
        const tt = 0.09;
        if (t >= tD - tt && t < tD) {
            const k = (t - (tD - tt)) / tt;
            y += tick * Math.sin(Math.PI * 0.5 * k);
            phase = 'tick';
        }
        let fall = 0;
        if (t >= tD) {
            fall = t - tD;
            y += tick - 0.5 * G * fall * fall;
            vy = -G * fall;
            phase = 'fall';
        }
        const sy = phase === 'fall' ? 1 + Math.min(o.stretchMax || 2.2, (o.stretchK || 0.035) * Math.abs(vy)) : phase === 'tick' ? 0.94 : 1, sx = Math.pow(sy, -0.5);
        return { x, y, vy, phase, u, fall, sy, sx };
    }
    function mmoPoof(g, x, y, r, k, seed, o) {
        o = o || {};
        if (k <= 0 || k >= 1)
            return;
        const n = 7, grow = 0.55 + 0.75 * mmOut(k), a = (1 - mmSmooth(mmSeg(k, 0.35, 1))) * (o.alpha === undefined ? 1 : o.alpha);
        g.save();
        g.globalAlpha *= a;
        for (let i = 0; i < n; i++) {
            const ang = i / n * Math.PI * 2 + mmH2(seed, i) * 0.6, d = r * grow * (0.45 + 0.25 * mmH2(seed + 3, i)), rr = r * grow * (0.38 + 0.2 * mmH2(seed + 5, i));
            const P = mmCirclePts(x + Math.cos(ang) * d, y + Math.sin(ang) * d * 0.75 - r * 0.25 * k, rr, rr * 0.9, 12, 0, 0.05, seed + i);
            mmInk(g, P, { fill: o.fill || '#f6ead8', lw: Math.max(1, r * 0.05), ink: o.ink || '#8b6f78', amp: r * 0.02, seed: seed + 20 + i });
        }
        g.restore();
    }
    function mmoZip(g, x0, y0, x1, y1, w, k, seed) {
        if (k <= 0 || k >= 1)
            return;
        const a = 1 - mmSmooth(k), n = 4;
        g.save();
        g.lineCap = 'round';
        g.strokeStyle = 'rgba(52,40,72,' + (0.55 * a) + ')';
        for (let i = 0; i < n; i++) {
            const f = (i - (n - 1) / 2) / (n - 1), ox = f * w, lift = mmLerp(0, 1, mmH2(seed, i) * 0.5 + k * 0.5);
            g.lineWidth = Math.max(1, w * 0.07 * (1 - Math.abs(f)));
            g.beginPath();
            g.moveTo(x0 + ox, mmLerp(y0, y1, lift * 0.6));
            g.lineTo(x1 + ox, y1);
            g.stroke();
        }
        g.restore();
    }
    function mmoTvBars(g, x, y, w, h, t) {
        const C = ['#e9e3d6', '#e8cf59', '#69c1c9', '#77b56a', '#c9679f', '#d4555a', '#4f69b5'], n = C.length, j = 0.6 * Math.sin(t * 40);
        for (let i = 0; i < n; i++) {
            g.fillStyle = C[i];
            g.fillRect(x + i * w / n + j, y, w / n + 1, h * 0.72);
        }
        const D = ['#4f69b5', '#26222c', '#c9679f', '#26222c', '#69c1c9', '#26222c', '#e9e3d6'];
        for (let i = 0; i < n; i++) {
            g.fillStyle = D[i];
            g.fillRect(x + i * w / n + j, y + h * 0.72, w / n + 1, h * 0.28);
        }
    }
    function mmoMookBoard3D(g, o) {
        const h = o.h, R = h / 8.9, Bd = MMO_BOARD, t = o.t || 0, st = o.stance === 'goofy' ? -1 : 1;
        const B = { x: o.x, y: o.y, R, yaw: o.yaw, el: o.el || 0, pitch: o.pitch || 0, roll: o.roll || 0, lift: o.lift || 0, spin: o.spin || 0, t, seed: 3 };
        const D = mmoBoard3D(g, B), yTop = Bd.top * R;
        const pF = D.P(0.95 * R, yTop, 0), pB = D.P(-0.95 * R, yTop, 0), mid = D.P(0, yTop, 0);
        const crouch = o.crouch === undefined ? 0.25 : o.crouch, Hh = (4.0 - 0.85 * crouch) * R;
        const C = Object.assign({ h, yaw: o.yaw - st * 1.02 + (o.open || 0), t, seed: 1, hose: 1.6, noodle: 0.5, blink: undefined }, o.C || {});
        C.h = h;
        mmoRootAt(C, mid[0], mid[1] - Hh * (C.sy || 1));
        const fs = st > 0 ? 'L' : 'R', bs = fs === 'L' ? 'R' : 'L';
        C.foot = { [fs]: mmoFootAt(C, fs, pF[0], pF[1]), [bs]: mmoFootAt(C, bs, pB[0], pB[1]) };
        mookDraw(g, C);
        return { B, C, P: D.P, deck: { front: pF, back: pB, mid } };
    }
    function mmoNullG() { if (!window.__mmoNullG)
        window.__mmoNullG = (typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(2, 2) : Object.assign(document.createElement('canvas'), { width: 2, height: 2 })).getContext('2d'); const q = window.__mmoNullG; q.setTransform(1, 0, 0, 1, 0, 0); return q; }
    Object.assign(MM, {
        fnRed: '#EB6D83',
        fnBlue: '#6092DB',
        fnYellow: '#FFFE3C',
        fnGrey: '#9FAFB4',
        fnWhite: '#FFEDED',
        fnEye: '#EDF2FF',
    });
    const FN_2020 = {
        capF: ['fnRed', 'fnBlue'], capS: ['fnBlue', 'fnRed'], capB: ['fnRed', 'fnBlue'],
        brim: 'fnBlue', button: 'fnBlue', badge: 'fnYellow', badgeIn: ['fnBlue', 'fnRed'], strap: 'fnBlue',
        head: ['fnBlue', 'fnRed'], neck: ['fnRed', 'fnBlue'],
        torso: ['fnBlue', 'fnRed'], sleeve: ['fnRed', 'fnBlue'], arm: ['fnBlue', 'fnRed'], hand: ['fnBlue', 'fnRed'],
        belt: 'fnYellow', star: 'fnYellow', zip: 'fnYellow',
        skirt: ['fnRed', 'fnBlue'], leg: ['fnRed', 'fnBlue'], shoe: ['fnBlue', 'fnRed'],
        sole: 'fnWhite', toecap: 'fnWhite', tongue: 'fnYellow',
        locks: ['fnRed', 'fnBlue'], bangs: ['fnRed', 'fnRed'], back: ['fnRed', 'fnBlue'],
    };
    const FN_AUG = Object.assign({}, FN_2020, { sleeve: ['fnBlue', 'fnRed'], leg: ['fnRed', 'fnBlue'], shoe: ['fnRed', 'fnBlue'] });
    function fnTab(C) {
        if (C && C.tab)
            return C.tab;
        const T = C && C.colours === 'aug' ? FN_AUG : FN_2020;
        return C && C.keds === 0 ? Object.assign({}, T, { sole: null, toecap: null }) : T;
    }
    function fnCol(tab, part, side) { const e = tab[part]; return e === null ? null : MM[Array.isArray(e) ? e[side === 'R' ? 0 : 1] : e]; }
    const FN_GEO = {
        headR: 0.106, headC: 0.19,
        eyeAz: 0.5, eyeV: 0.24, eyeR: 0.27, pupil: 0.44, glint: 0.32, lashes: 1,
        noseTop: -0.10, noseBot: -0.53, noseStep: 0.17, mouthV: -0.555, mouthStep: 0.10,
        capY: 0.42, capZ: -0.04, capA: 1.07, capB: 1.09, capTilt: 0.36, capH: 1.4,
        brimL: 0.88, brimArc: 1.25, brimDip: 0.3, brimCurl: 0.25, brimSpread: 0.22, brimSag: 0.21, brimSagL: 0.15, brimT: 0.06,
        badgeU: 0.3, badgeR: 0.19, badgeW: 0.06,
        buttonR: 0.11, strapW: 0.3, strapUp: 0.72,
        lockW: 0.145, lockTip: 1.18, lockK: 1.07,
        upN: 4, upAz: [1.55, 2.4], upLen: [0.9, 0.92], upOut: [0.58, 0.52], upFlick: 0.34,
        loN: 6, loAz: [1.6, 2.85], loLen: [1.05, 1.36], loOut: [0.3, 0.1], loFlick: 0.26, loBack: 1,
        wave: 0.07,
        neckTop: 0.28, neckBot: 0.335, neckW: 0.028,
        torso: [[0.322, 0.031], [0.331, 0.06], [0.343, 0.087], [0.38, 0.09], [0.43, 0.083], [0.476, 0.075]], torsoD: 0.72,
        zipH: 0.022, zipW: 0.013,
        beltY: 0.48, beltH: 0.0105, beltW: 0.075, starR: 0.029, pitch: 0.13,
        skirt: [[0.478, 0.077], [0.5, 0.086], [0.55, 0.104], [0.6, 0.121], [0.65, 0.138], [0.7, 0.155]], skirtD: 0.86, gathers: 1,
        hipY: 0.615, hipX: 0.05, thighL: 0.151, shinL: 0.141, ankleY: 0.905, legW: 0.04,
        shY: 0.358, shX: 0.083, upperL: 0.13, foreL: 0.125, armW: 0.032, handU: 0.066, handToon: 0.78, handNoodle: 1,
        sleeveL: 0.08, sleeveW0: 0.022, sleeveW1: 0.042, sleeveOut: 0.013, sleeveUp: 0.0,
        shoeL: 0.138, shoeH: 0.095, shoeW: 0.031, splay: 0.42, shoeWk: 1.12,
    };
    function fnTall(G) { return 1; }
    const FN_POSE = {
        rest: { R: [0.27, 0.95, 0.07, { spread: 0.5 }], L: [0.27, 0.95, 0.07, { spread: 0.5 }] },
        wave: { R: [0.62, -0.62, 0.22, { spread: 1.4 }], L: [0.27, 0.95, 0.07, { spread: 0.5 }] },
        hips: { R: [0.08, 0.5, -0.1, { fist: 1, elbowOut: 1 }], L: [0.08, 0.5, -0.1, { fist: 1, elbowOut: 1 }] },
        point: { R: [0.72, 0.1, 0.62, { point: 1 }], L: [0.27, 0.95, 0.07, { spread: 0.5 }] },
    };
    function fnPose(name) { return FN_POSE[name] || FN_POSE.rest; }
    function fnPoseMix(a, b, k) {
        const A = typeof a === 'string' ? fnPose(a) : a, B = typeof b === 'string' ? fnPose(b) : b, out = {};
        for (const s of ['R', 'L']) {
            const pa = A[s], pb = B[s], oa = pa[3] || {}, ob = pb[3] || {}, o = {};
            for (const opt of new Set([...Object.keys(oa), ...Object.keys(ob)]))
                o[opt] = mmLerp(oa[opt] || 0, ob[opt] || 0, k);
            out[s] = [mmLerp(pa[0], pb[0], k), mmLerp(pa[1], pb[1], k), mmLerp(pa[2], pb[2], k), o];
        }
        return out;
    }
    function fnPr(p, yaw) { const c = Math.cos(yaw), s = Math.sin(yaw); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; }
    function fnHullTop(P) {
        const S = P.slice().sort((p, q) => p[0] - q[0] || p[1] - q[1]);
        const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
        const A = [], B = [];
        for (const p of S) {
            while (A.length >= 2 && cr(A[A.length - 2], A[A.length - 1], p) <= 0)
                A.pop();
            A.push(p);
        }
        for (const p of S) {
            while (B.length >= 2 && cr(B[B.length - 2], B[B.length - 1], p) >= 0)
                B.pop();
            B.push(p);
        }
        const my = (Q) => Q.reduce((s, p) => s + p[1], 0) / Q.length;
        return my(A) < my(B) ? A : B;
    }
    function fnHull(P) {
        const S = P.slice().sort((p, q) => p[0] - q[0] || p[1] - q[1]);
        if (S.length < 3)
            return S;
        const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
        const lo = [], up = [];
        for (const p of S) {
            while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0)
                lo.pop();
            lo.push(p);
        }
        for (let i = S.length - 1; i >= 0; i--) {
            const p = S[i];
            while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0)
                up.pop();
            up.push(p);
        }
        return lo.slice(0, -1).concat(up.slice(0, -1));
    }
    function fnDense(P, step) {
        const out = [], n = P.length;
        for (let i = 0; i < n; i++) {
            const a = P[i], b = P[(i + 1) % n], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
            for (let j = 0; j < k; j++)
                out.push([mmLerp(a[0], b[0], j / k), mmLerp(a[1], b[1], j / k)]);
        }
        return out;
    }
    function fnCR(P, n) {
        const out = [], m = P.length;
        for (let i = 0; i < m - 1; i++) {
            const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(m - 1, i + 2)];
            for (let k = 0; k < n; k++) {
                const u = k / n, u2 = u * u, u3 = u2 * u;
                out.push(p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)));
            }
        }
        out.push(P[m - 1].slice());
        return out;
    }
    function fnStrand(Q, W) {
        const n = Q.length, Ls = [], Rs = [];
        for (let i = 0; i < n; i++) {
            const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)];
            let dx = b[0] - a[0], dy = b[1] - a[1];
            const d = Math.hypot(dx, dy) || 1;
            dx /= d;
            dy /= d;
            const u = i / (n - 1);
            Ls.push({ p: [Q[i][0] - dy * W[i], Q[i][1] + dx * W[i]], u });
            Rs.push({ p: [Q[i][0] + dy * W[i], Q[i][1] - dx * W[i]], u });
        }
        const tp = Q[n - 1], pv = Q[n - 2], ang = Math.atan2(tp[1] - pv[1], tp[0] - pv[0]), cap = [], w = W[n - 1];
        for (let k = 1; k < 8; k++) {
            const th = ang + Math.PI / 2 - (k / 8) * Math.PI;
            cap.push({ p: [tp[0] + Math.cos(th) * w, tp[1] + Math.sin(th) * w], u: 1 });
        }
        return [...Ls, ...cap, ...Rs.reverse()];
    }
    function fnRot(p, ax, a) {
        const c = Math.cos(a), s = Math.sin(a), d = p[0] * ax[0] + p[1] * ax[1] + p[2] * ax[2];
        const cx = ax[1] * p[2] - ax[2] * p[1], cy = ax[2] * p[0] - ax[0] * p[2], cz = ax[0] * p[1] - ax[1] * p[0];
        return [p[0] * c + cx * s + ax[0] * d * (1 - c), p[1] * c + cy * s + ax[1] * d * (1 - c), p[2] * c + cz * s + ax[2] * d * (1 - c)];
    }
    function fnJut(yaw) { return yaw >= 0 ? 1 : Math.cos(Math.PI * Math.min(1, -yaw / 0.35)); }
    const FN_LOCK_CACHE = {};
    function fnLocks(G) {
        const key = [G.upN, G.upAz, G.upLen, G.upOut, G.upFlick, G.loN, G.loAz, G.loLen, G.loOut, G.loFlick, G.loBack, G.lockW, G.wave].join('|');
        if (FN_LOCK_CACHE[key])
            return FN_LOCK_CACHE[key];
        const L = [];
        const tier = (name, n, az, len, out, flick, back) => {
            const list = [];
            for (let i = 0; i < n; i++) {
                const k = n > 1 ? i / (n - 1) : 0;
                list.push({ k, a: mmLerp(az[0], az[1], k) });
            }
            const all = [];
            for (const e of list)
                for (const sd of [-1, 1])
                    all.push({ az: sd * e.a, k: e.k });
            if (back)
                all.push({ az: Math.PI, k: 1 });
            all.sort((p, q) => p.az - q.az);
            all.forEach((e, i) => {
                const sd = mmHash(Math.round((e.az + 7) * 1000) + (name === 'up' ? 77 : 13));
                L.push({ tier: name, az: e.az, len: mmLerp(len[0], len[1], e.k) * (0.95 + 0.1 * sd), out: mmLerp(out[0], out[1], e.k),
                    flick: flick * (0.85 + 0.3 * sd), w: G.lockW * (0.94 + 0.12 * sd), col: (i + (name === 'up' ? 1 : 0)) % 2,
                    wave: G.wave * (sd < 0.5 ? -1 : 1) * (0.7 + 0.6 * sd), seed: 300 + L.length });
            });
        };
        tier('lo', G.loN, G.loAz, G.loLen, G.loOut, G.loFlick, G.loBack);
        tier('up', G.upN, G.upAz, G.upLen, G.upOut, G.upFlick, 0);
        FN_LOCK_CACHE[key] = L;
        return L;
    }
    function finleyDraw(g, C) {
        const H = C.h, yaw = C.yaw === undefined ? 0 : C.yaw, t = C.t || 0, bk = mmBoil(t) + (C.seed | 0) * 17;
        const G = C.geo ? Object.assign({}, FN_GEO, C.geo) : FN_GEO, TAB = fnTab(C);
        const r = G.headR * H, hyaw = yaw + (C.headTurn || 0);
        const lw = Math.max(1.6, H * 0.0096) * (C.lw || 1), amp = Math.max(0.35, H * 0.0025) * (C.wob === undefined ? 1 : C.wob);
        const Y = (f) => -(1 - f) * H;
        const col = (part, side) => fnCol(TAB, part, side);
        const front = Math.cos(yaw), DB = C.dbg || {}, on = (k) => DB[k] !== 0;
        const HK = C.hook || null, hk = (name, extra) => { if (HK && HK[name])
            HK[name](Object.assign({ g, H, Y, yaw, lw, amp, bk, col, G, front, C }, extra || {})); };
        const hip = C.hip || [0, 0, 0], HO = fnPr([hip[0] * H, -hip[1] * H, hip[2] * H], yaw);
        const pv = [HO[0], Y(G.hipY) + HO[1]];
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.tilt || 0);
        g.scale(C.sx || 1, C.sy || 1);
        const upper = (fn) => { g.save(); g.translate(pv[0], pv[1]); g.rotate(C.lean || 0); g.translate(-pv[0] + HO[0], -pv[1] + HO[1]); fn(); g.restore(); };
        const leanPt = (q) => {
            const a = C.lean || 0, dx = q[0] + HO[0] - pv[0], dy = q[1] + HO[1] - pv[1];
            return [pv[0] + dx * Math.cos(a) - dy * Math.sin(a), pv[1] + dx * Math.sin(a) + dy * Math.cos(a), q[2]];
        };
        const feet = C.feet || {}, toes = C.toe || {}, legs = [];
        for (const s of ['R', 'L']) {
            const sd = s === 'R' ? -1 : 1, X = sd * G.hipX * H, f = feet[s] || [0, 0, 0];
            const hipJ = [X, Y(G.hipY), 0], hipS = leanPt(fnPr(hipJ, yaw));
            const A = [X + f[0] * H, Y(G.ankleY) - f[1] * H, f[2] * H];
            const hip3 = [X + hip[0] * H, Y(G.hipY) - hip[1] * H, hip[2] * H];
            const k = mmIK(hip3, A, G.thighL * H, G.shinL * H, [0, 0.15, 1]);
            const p1 = fnPr(k.E, yaw), p2 = fnPr(k.H, yaw);
            const dS = [hipS[0] - fnPr(hip3, yaw)[0], hipS[1] - fnPr(hip3, yaw)[1]];
            legs.push({ s, sd, X, hip: [hipS[0], hipS[1], hipS[2]], knee: [p1[0] + dS[0] * 0.45, p1[1] + dS[1] * 0.45, p1[2]], ank: p2, A3: k.H, K3: k.E,
                d: fnPr([X, 0, A[2]], yaw)[2], pitch: toes[s] || 0 });
        }
        if (C.beacon) {
            const ho = [hip[0] * H, -hip[1] * H, hip[2] * H];
            for (const L of legs) {
                C.beacon('leg' + L.s, [[L.X + ho[0], Y(G.hipY) + ho[1], ho[2]], L.K3, L.A3], G.legW * H * 1.2);
                C.beacon('foot' + L.s, [L.A3, [L.A3[0], 0, L.A3[2] + 0.07 * H]], 0.07 * H);
            }
            C.beacon('body', [[ho[0], Y(G.hipY) + ho[1] + 0.03 * H, ho[2]], [ho[0], Y(G.shY) + ho[1], ho[2]]], 0.2 * H);
            C.beacon('skirt', [[ho[0], Y(G.hipY) + ho[1], ho[2]], [ho[0] + (legs[0].K3[0] + legs[1].K3[0]) / 2 * 0, (legs[0].K3[1] + legs[1].K3[1]) / 2, (legs[0].K3[2] + legs[1].K3[2]) / 2]], [0.24 * H, 0.44 * H]);
            C.beacon('head', [[ho[0], Y(G.shY) + ho[1] - 0.02 * H, ho[2]], [ho[0], -H + ho[1], ho[2]]], 0.3 * H);
        }
        legs.sort((a, b) => a.d - b.d);
        const drawLeg = (L) => {
            if (!on('legs'))
                return;
            mmTube(g, [[L.hip[0], L.hip[1]], [L.knee[0], L.knee[1]], [L.ank[0], L.ank[1]]], G.legW * H, col('leg', L.s), lw, { amp, seed: 11 + (L.s === 'R' ? 1 : 2), bk });
            drawShoe(L);
        };
        const SHOE_BLOBS = [
            { k: 'toe', c: [0.068, 0.024, 0], r: [0.034, 0.024, 0.03] }, { k: 'ball', c: [0.035, 0.03, 0], r: [0.04, 0.03, 0.031] },
            { k: 'heel', c: [-0.022, 0.03, 0], r: [0.022, 0.03, 0.026] }, { k: 'ankle', c: [-0.003, 0.07 + (G.bootUp || 0) * 0.5, 0], r: [0.027, 0.03 + (G.bootUp || 0) * 0.5, 0.026] },
            { k: 'collar', c: [-0.003, 0.094 + (G.bootUp || 0), 0], r: [0.025, 0.005, 0.024] },
        ];
        const drawShoe = (L) => {
            if (!on('shoes'))
                return;
            const sp = L.sd * G.splay, fw = [Math.sin(sp), 0, Math.cos(sp)], sideV = [Math.cos(sp), 0, -Math.sin(sp)];
            const pc = Math.cos(L.pitch), ps = Math.sin(L.pitch), kS = G.shoeL / 0.135;
            const A = L.A3, hs = G.shoeH * H, sd = 21 + (L.s === 'R' ? 1 : 2);
            const fdep = (-fw[0] * Math.sin(yaw) + fw[2] * Math.cos(yaw)) * pc, away = (typeof FN_FIX9 !== 'undefined' && FN_FIX9) ? mmC01((-fdep - 0.1) / 0.3) : 0;
            const at = (u, w, s) => {
                const uu = u * kS * H, ww = w * H - hs, u2 = uu * pc - ww * ps, w2 = uu * ps + ww * pc;
                return fnPr([A[0] + fw[0] * u2 + sideV[0] * s * H, A[1] - w2, A[2] + fw[2] * u2 + sideV[2] * s * H], yaw);
            };
            const blob = (B, sel, wMax) => {
                const P = [];
                for (let i = 0; i < 12; i++)
                    for (let j = 0; j <= 6; j++) {
                        const th = (i / 12) * Math.PI * 2, ph = -Math.PI / 2 + (j / 6) * Math.PI;
                        const u = B.c[0] + B.r[0] * Math.cos(ph) * Math.cos(th), s = (B.c[2] + B.r[2] * Math.cos(ph) * Math.sin(th)) * G.shoeWk, w = Math.max(0, B.c[1] + B.r[1] * Math.sin(ph));
                        if (!sel || sel(u, w, s))
                            P.push(at(u, wMax === undefined ? w : Math.min(w, wMax), s));
                    }
                return P;
            };
            const hull2 = (P) => fnHull(P.map(p => [p[0], p[1]]));
            const all = [];
            for (const B of SHOE_BLOBS)
                all.push(...blob(B));
            const body = fnDense(hull2(all), H * 0.01);
            mmInk(g, body, { fill: col('shoe', L.s), lw, amp: amp * 0.6, seed: sd, bk, poly: false });
            g.save();
            g.beginPath();
            mmTrace(g, mmWob(body, sd, amp * 0.6, bk), true);
            g.clip();
            const soleCol = TAB.sole ? MM[TAB.sole] : null;
            if (soleCol) {
                const S = [];
                for (const B of SHOE_BLOBS)
                    if (B.k !== 'collar' && B.k !== 'ankle')
                        S.push(...blob(B, null, 0.013));
                mmInk(g, fnDense(hull2(S), H * 0.008), { fill: soleCol, lw: lw * 0.7, amp: amp * 0.4, seed: 26, bk, poly: false });
                const T = blob(SHOE_BLOBS[0], (u) => u > 0.058);
                if (T.length > 3 && away < 0.5)
                    mmInk(g, fnDense(hull2(T), H * 0.008), { fill: soleCol, lw: lw * 0.7, amp: amp * 0.4, seed: 27, bk, poly: false });
                if (away >= 0.5) {
                    const HT = blob(SHOE_BLOBS[2], (u, w) => u < -0.03 && w > 0.012 && w < 0.05);
                    if (HT.length > 3)
                        mmInk(g, fnDense(hull2(HT), H * 0.008), { fill: soleCol, lw: lw * 0.6, amp: amp * 0.3, seed: 29, bk, poly: false });
                }
            }
            if (away < 0.5)
                for (const [u, w] of [[0.046, 0.058], [0.031, 0.068], [0.016, 0.078]]) {
                    const a = at(u, w + 0.003, -0.016), b = at(u, w + 0.003, 0.016);
                    if (Math.hypot(a[0] - b[0], a[1] - b[1]) > H * 0.01)
                        mmInk(g, [[a[0], a[1]], [b[0], b[1]]], { closed: false, lw: lw * 0.5, amp: 0, bk });
                }
            g.restore();
            mmInk(g, body, { lw, amp: amp * 0.6, seed: sd, bk, poly: false });
            if (on('tongue') && away < 0.5) {
                const TG = [];
                for (const [u, w] of [[0.004, 0.088], [0.024, 0.09], [0.028, 0.108], [0.016, 0.115], [0.003, 0.111]])
                    for (const s of [-0.016, 0.016])
                        TG.push(at(u, w, s));
                const tq = hull2(TG);
                if (tq.length > 2)
                    mmInk(g, fnDense(tq, H * 0.006), { fill: MM[TAB.tongue], lw: lw * 0.8, amp: amp * 0.3, seed: 28, bk, poly: false });
            }
            hk('shoe', { L, at });
        };
        const pose = typeof C.pose === 'object' && C.pose ? C.pose : fnPose(C.pose || 'rest');
        const Larm = (G.upperL + G.foreL) * H, arms = [];
        for (const s of ['R', 'L']) {
            const outS = s === 'R' ? -1 : 1, tg = pose[s], o = tg[3] || {};
            const S = [outS * G.shX * H, Y(G.shY), 0];
            const Hd = [S[0] + outS * tg[0] * Larm, S[1] + tg[1] * Larm, tg[2] * Larm];
            const pole = o.elbowOut ? [outS, 0.2, -0.6] : [outS * 0.45, 0.2, -1];
            const k = mmIK(S, Hd, G.upperL * H, G.foreL * H, pole);
            const p0 = fnPr(S, yaw), p1 = fnPr(k.E, yaw), p2 = fnPr(k.H, yaw);
            if (C.beacon) {
                const ho = [hip[0] * H, -hip[1] * H, hip[2] * H], ad = (q) => [q[0] + ho[0], q[1] + ho[1], q[2] + ho[2]];
                C.beacon('arm' + s, [ad(S), ad(k.E), ad(k.H)], G.armW * H * 1.6);
            }
            arms.push({ s, o, outS, d: p0[2] * 0.6 + p2[2] * 0.4, S: p0, E: p1, W: p2, S3: S, E3: k.E, W3: k.H, front: (o.front || 0) > 0.5 || p2[2] > 0.16 * H });
        }
        const drawArm = (A) => {
            if (!on('arms'))
                return;
            const seed = A.s === 'R' ? 1 : 2, pts = [[A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]]];
            mmTube(g, pts, G.armW * H, col('arm', A.s), lw, { amp, seed: 31 + seed, bk });
            const ang = Math.atan2(A.W[1] - A.E[1], A.W[0] - A.E[0]);
            const hf = mmHandFrame(A.E3, A.W3, A.outS, A.s), pv = (v) => fnPr(v, yaw);
            mmHand(g, A.W[0], A.W[1], ang, G.handU * H, col('hand', A.s), lw * 0.9, { fist: A.o.fist || 0, spread: A.o.spread === undefined ? 0.6 : A.o.spread,
                frame: { F: pv(hf.F), S: pv(hf.S), N: pv(hf.N) }, point: A.o.point || 0, mask: A.o.mask, curls: A.o.curls, relax: A.o.relax, toon: G.handToon, noodle: G.handNoodle,
                held: C.inHand ? (gg) => C.inHand(gg, A.s, [A.W[0], A.W[1]], ang, G.handU * H, A.d) : undefined });
            let dx = A.E[0] - A.S[0], dy = A.E[1] - A.S[1];
            const dl = Math.hypot(dx, dy);
            const dirx = dl > 0.02 * H ? dx / dl : 0, diry = dl > 0.02 * H ? dy / dl : 1;
            const Ls = Math.min(G.sleeveL * H, Math.max(dl, 0.4 * G.sleeveL * H) * 1.02), w0 = G.sleeveW0 * H, w1 = G.sleeveW1 * H;
            const D3 = [A.E3[0] - A.S3[0], A.E3[1] - A.S3[1], A.E3[2] - A.S3[2]], D3l = Math.hypot(D3[0], D3[1], D3[2]) || 1;
            const u3 = [D3[0] / D3l, D3[1] / D3l, D3[2] / D3l], lat = [A.outS, -0.35, 0], ld = lat[0] * u3[0] + lat[1] * u3[1] + lat[2] * u3[2];
            let n3 = [lat[0] - ld * u3[0], lat[1] - ld * u3[1], lat[2] - ld * u3[2]];
            const n3l = Math.hypot(n3[0], n3[1], n3[2]);
            n3 = n3l > 1e-4 ? [n3[0] / n3l, n3[1] / n3l, n3[2] / n3l] : [0, -1, 0];
            const hang = mmC01(u3[1]), wH = w0 + (w1 - w0) * (0.5 + 0.5 * hang);
            const nS = fnPr(n3, yaw), off = G.sleeveOut * H * (0.4 + 0.6 * hang);
            const a0 = [A.S[0] - dirx * G.sleeveUp * H, A.S[1] - diry * G.sleeveUp * H];
            const hc = [A.S[0] + dirx * Ls + nS[0] * off, A.S[1] + diry * Ls + nS[1] * off];
            const px = -diry, py = dirx, P = [];
            for (let i = 0; i <= 8; i++) {
                const th = Math.PI / 2 + (i / 8) * Math.PI, c = Math.cos(th), sn = Math.sin(th);
                P.push([a0[0] + (dirx * c + px * sn) * w0, a0[1] + (diry * c + py * sn) * w0]);
            }
            const hm = [hc[0] - px * wH, hc[1] - py * wH], hp = [hc[0] + px * wH, hc[1] + py * wH], r0 = P[P.length - 1], r1 = P[0];
            for (const k of [0.33, 0.66, 1])
                P.push([mmLerp(r0[0], hm[0], k), mmLerp(r0[1], hm[1], k)]);
            for (const k of [0.33, 0.66, 1])
                P.push([mmLerp(hm[0], hp[0], k), mmLerp(hm[1], hp[1], k)]);
            for (const k of [0.33, 0.66])
                P.push([mmLerp(hp[0], r1[0], k), mmLerp(hp[1], r1[1], k)]);
            mmInk(g, P, { fill: col('sleeve', A.s), lw, amp: amp * 0.7, seed: 35 + seed, bk, poly: false });
        };
        const ca = Math.abs(Math.cos(yaw)), sa = Math.abs(Math.sin(yaw)), ts = mmSeamAng(yaw);
        const halfW = (a, d) => Math.sqrt(a * a * ca * ca + (d * a) * (d * a) * sa * sa) * H;
        const drawNeck = () => {
            const nw = G.neckW * H, y0 = Y(G.neckTop), y1 = Y(G.neckBot);
            const P = [[-nw, y0], [nw, y0], [nw * 1.02, y1], [-nw * 1.02, y1]];
            const [cL, cR] = mmPair(yaw, col('neck', 'R'), col('neck', 'L'));
            const sx = Math.sin(ts) * nw;
            mmSplit(g, P, [[sx, y0 - 0.1 * H], [sx, y1 + 0.1 * H]], cL, cR, { lw, amp: amp * 0.6, seed: 45, bk });
        };
        const drawTorso = () => {
            const tL = [], tR = [], seam = [];
            for (const [f, a] of G.torso) {
                tL.push([-halfW(a, G.torsoD), Y(f)]);
                tR.push([halfW(a, G.torsoD), Y(f)]);
                seam.push([Math.sin(ts) * G.torsoD * a * H, Y(f)]);
            }
            const P = [...tL, ...tR.reverse()];
            seam.unshift([seam[0][0], Y(G.torso[0][0]) - 0.1 * H]);
            seam.push([seam[seam.length - 1][0], Y(G.torso[G.torso.length - 1][0]) + 0.1 * H]);
            const [cL, cR] = mmPair(yaw, col('torso', 'R'), col('torso', 'L'));
            mmSplit(g, P, seam, cL, cR, { lw, amp, seed: 41, bk, seamLw: lw * 0.8 });
            if (front > 0.15 && on('zip')) {
                g.save();
                g.globalAlpha = mmSeg(front, 0.15, 0.4);
                const zx = Math.sin(ts) * G.torsoD * 0.04 * H, zy = Y(G.torso[0][0]) + 0.004 * H, zw = G.zipW * H * Math.max(0.45, front);
                mmInk(g, [[zx, zy], [zx + zw, zy + G.zipH * H], [zx - zw, zy + G.zipH * H]], { fill: col('zip'), lw: lw * 0.85, amp: amp * 0.3, seed: 42, bk });
                g.restore();
            }
        };
        const kneeZ = legs.map(L => L.K3[2] / H), pushF = Math.max(0, ...kneeZ) * 0.85, pushB = Math.min(0, ...kneeZ) * 0.7;
        const kneeX = legs.map(L => (L.K3[0] - L.X) / H), pushX = (kneeX[0] + kneeX[1]) * 0.35;
        const sl = (C.skirt && C.skirt.lag) || [0, 0];
        const f0 = G.skirt[0][0], fH = G.skirt[G.skirt.length - 1][0];
        const ring = (f, a, d, n) => {
            const s = Math.pow(mmC01((f - f0) / (fH - f0)), 1.4), P = [];
            for (let i = 0; i < n; i++) {
                const ph = (i / n) * Math.PI * 2, x = a * Math.sin(ph) * H, z = a * d * Math.cos(ph) * H, c = Math.cos(ph);
                const dz = s * H * ((c > 0 ? c * pushF : -c * pushB) + sl[1]), dx = s * H * (sl[0] + pushX);
                P.push({ p: [x + dx, Y(f), z + dz], ph });
            }
            return P;
        };
        const sag = Math.sin(G.pitch);
        const prS = (p) => { const q = fnPr(p, yaw); return [q[0], q[1] + q[2] * sag, q[2]]; };
        const drawSkirt = () => {
            const rings = G.skirt.map(([f, a]) => ring(f, a, G.skirtD, 36));
            const pts = [];
            for (const R of rings)
                for (const o of R) {
                    const q = prS(o.p);
                    pts.push([q[0], q[1]]);
                }
            const P = fnDense(fnHull(pts), H * 0.014);
            const phs = Math.cos(yaw) >= 0 ? 0 : Math.PI, seam = [];
            for (const R of rings) {
                const o = R.reduce((b, e) => Math.abs(Math.atan2(Math.sin(e.ph - phs), Math.cos(e.ph - phs))) < Math.abs(Math.atan2(Math.sin(b.ph - phs), Math.cos(b.ph - phs))) ? e : b);
                const q = prS(o.p);
                seam.push([q[0], q[1]]);
            }
            seam.unshift([seam[0][0], seam[0][1] - 0.1 * H]);
            seam.push([seam[seam.length - 1][0], seam[seam.length - 1][1] + 0.1 * H]);
            const [cL, cR] = mmPair(yaw, col('skirt', 'R'), col('skirt', 'L'));
            mmSplit(g, P, seam, cL, cR, { lw, amp, seed: 51, bk, seamLw: lw * 0.8 });
            if (G.gathers && on('gathers')) {
                for (const ph0 of [-1.15, -0.72, -0.36, 0.36, 0.72, 1.15, Math.PI - 0.5, Math.PI + 0.5]) {
                    const a = G.skirt[1][1], x = a * Math.sin(ph0) * H, z = a * G.skirtD * Math.cos(ph0) * H;
                    const q0 = prS([x, Y(G.beltY + 0.016), z]), q1 = prS([x * 1.06, Y(G.beltY + 0.034), z * 1.06]);
                    if (q0[2] > 0.02 * H)
                        mmInk(g, [[q0[0], q0[1]], [q1[0], q1[1]]], { closed: false, lw: lw * 0.55, amp: amp * 0.3, seed: 57, bk });
                }
            }
        };
        const drawBelt = () => {
            const R0 = [], R1 = [], n = 36;
            for (let i = 0; i < n; i++) {
                const ph = (i / n) * Math.PI * 2, a = G.beltW * 1.01, x = a * Math.sin(ph) * H, z = a * G.torsoD * 1.02 * Math.cos(ph) * H;
                R0.push(prS([x, Y(G.beltY) - G.beltH * H, z]));
                R1.push(prS([x, Y(G.beltY) + G.beltH * H, z]));
            }
            const band = fnDense(fnHull(R0.concat(R1).map(p => [p[0], p[1]])), H * 0.01);
            const o = { amp: amp * 0.5, seed: 55, bk };
            mmInk(g, band, Object.assign({ fill: col('belt'), lw, poly: false }, o));
            const sq = prS([0, Y(G.beltY), G.beltW * G.torsoD * 1.02 * H]), fz = Math.cos(yaw);
            if (fz > 0.2 && on('star')) {
                const sx = Math.sin(ts) * G.torsoD * G.beltW * H, R = G.starR * H, S = [];
                for (let k = 0; k < 10; k++) {
                    const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? R * 0.5 : R;
                    S.push([sx + Math.cos(a) * rr * Math.max(0.35, fz), sq[1] + Math.sin(a) * rr]);
                }
                mmInk(g, S, Object.assign({ fill: col('star'), lw: lw * 0.85, poly: true }, o, { seed: 56 }));
            }
        };
        const farArm = arms.filter(A => A.d < -0.03 * H && !A.front), nearArm = arms.filter(A => !(A.d < -0.03 * H && !A.front) && !A.front), frontArm = arms.filter(A => A.front);
        const hy = Y(G.headC);
        const HEAD = fnHeadParts(g, C, G, TAB, r, hyaw, hy, lw, amp, bk);
        const nod = C.nod || 0, headDo = (fn) => { g.save(); g.translate(0, hy); g.rotate(nod); g.translate(0, -hy); fn(); g.restore(); };
        upper(() => { headDo(() => HEAD.behind()); for (const A of farArm)
            drawArm(A); });
        drawLeg(legs[0]);
        drawLeg(legs[1]);
        upper(() => {
            if (on('skirt'))
                drawSkirt();
            drawNeck();
            if (on('torso'))
                drawTorso();
            if (on('belt'))
                drawBelt();
            hk('body', { prS, ts, halfW });
            for (const A of nearArm)
                drawArm(A);
            headDo(() => HEAD.head());
            for (const A of frontArm)
                drawArm(A);
        });
        g.restore();
        const hc = leanPt([0, hy, 0]);
        const upperAt = (q) => {
            const lp = leanPt(fnPr(q, yaw)), sx = C.sx || 1, sy = C.sy || 1, tl = C.tilt || 0, X = lp[0] * sx, Yy = lp[1] * sy;
            return [C.x + X * Math.cos(tl) - Yy * Math.sin(tl), C.y + X * Math.sin(tl) + Yy * Math.cos(tl)];
        };
        return { r, headX: C.x + hc[0], headY: C.y + hc[1] * (C.sy || 1), top: C.y - H * (C.sy || 1), stats: HEAD.stats, upperAt };
    }
    function fnHeadParts(g, C, G, TAB, r, yaw, hy, lw, amp, bk) {
        const col = (part, side) => fnCol(TAB, part, side);
        const t = C.t || 0, seed = C.seed | 0, frontH = Math.cos(yaw) >= 0, faceOn = Math.cos(yaw) > -0.4, ps = mmSeamAng(yaw), jk = fnJut(yaw);
        const HR = C.hair || {}, lag = HR.lag || [0, 0, 0], spin = HR.spin !== undefined ? HR.spin : (C.hairYaw !== undefined ? C.hairYaw - (C.yaw || 0) - (C.headTurn || 0) : 0);
        const lift = HR.lift || 0;
        const DB = C.dbg || {}, on = (k) => DB[k] !== 0;
        const stats = { guard: 0, faceHits: 0 };
        const HX = { g, r, hy, yaw, lw, amp, bk, G, C, t, col: (part, side) => fnCol(TAB, part, side) }, hh = (name) => { if (C.hook && C.hook[name])
            C.hook[name](HX); };
        const P2 = (p) => { const q = fnPr([p[0] * r, hy - p[1] * r, p[2] * r], yaw); return q; };
        HX.P2 = P2;
        HX.faceOn = faceOn;
        HX.ps = ps;
        const FACE = { az: 0.84, top: 0.56, bot: -0.95 };
        const tau = G.capTilt, cT = Math.cos(tau), sT = Math.sin(tau);
        const capH = (x, y, z) => [x, G.capY + y * cT + z * sT, G.capZ - y * sT + z * cT];
        const dome = (th, ph, s) => { s = s || 1; return capH(G.capA * s * Math.cos(ph) * Math.sin(th), G.capH * s * Math.sin(ph), G.capB * s * Math.cos(ph) * Math.cos(th)); };
        const domeN = (th, ph) => {
            const x = Math.cos(ph) * Math.sin(th) / G.capA, y = Math.sin(ph) / G.capH, z = Math.cos(ph) * Math.cos(th) / G.capB;
            return [x, y * cT - z * sT, y * sT + z * cT];
        };
        const facing = (n) => -n[0] * Math.sin(yaw) + n[2] * Math.cos(yaw);
        const rimY = (az) => G.capY + G.capB * Math.cos(az) * sT;
        const crownOutline = () => {
            const S = [];
            for (let i = 0; i < 36; i++)
                for (const q of [0, 0.15, 0.35, 0.6, 0.85, 1.1, 1.35, Math.PI / 2]) {
                    const p = P2(dome((i / 36) * Math.PI * 2, q));
                    S.push([p[0], p[1]]);
                }
            const rim = [];
            for (let i = 0; i < 72; i++)
                rim.push(P2(dome((i / 72) * Math.PI * 2, 0)));
            const hull = fnHullTop(S);
            let iR = 0, iL = 0, iN = 0;
            for (let i = 0; i < rim.length; i++) {
                if (rim[i][0] > rim[iR][0])
                    iR = i;
                if (rim[i][0] < rim[iL][0])
                    iL = i;
                if (rim[i][2] > rim[iN][2])
                    iN = i;
            }
            const run = (from, to, step) => { const o = []; for (let i = from;; i = (i + step + rim.length) % rim.length) {
                o.push([rim[i][0], rim[i][1]]);
                if (i === to || o.length > rim.length)
                    break;
            } return o; };
            let near = run(iR, iL, 1);
            if (!near.some((p, k) => (iR + k) % rim.length === iN))
                near = run(iR, iL, -1);
            return hull.concat(near.slice(1, -1));
        };
        const drawCrown = () => {
            const outline = crownOutline();
            const OW = mmWob(outline, 81, amp, bk);
            g.save();
            g.beginPath();
            mmTrace(g, OW, true);
            g.clip();
            const seams = [-Math.PI, -2 * Math.PI / 3, -Math.PI / 3, 0, Math.PI / 3, 2 * Math.PI / 3, Math.PI];
            const panelCol = (k) => {
                const part = k === 0 || k === 5 ? 'capB' : k === 1 || k === 4 ? 'capS' : 'capF';
                return col(part, k < 3 ? 'R' : 'L');
            };
            const panels = [];
            for (let k = 0; k < 6; k++) {
                const a = seams[k], b = seams[k + 1], P = [];
                for (let j = 0; j <= 8; j++) {
                    const q = P2(dome(a, (j / 8) * Math.PI / 2));
                    P.push([q[0], q[1]]);
                }
                for (let j = 8; j >= 0; j--) {
                    const q = P2(dome(b, (j / 8) * Math.PI / 2));
                    P.push([q[0], q[1]]);
                }
                for (let j = 1; j < 8; j++) {
                    const q = P2(dome(b + (a - b) * (j / 8), 0));
                    P.push([q[0], q[1]]);
                }
                const m = P2(dome((a + b) / 2, 0.45));
                panels.push({ P, d: m[2], c: panelCol(k) });
            }
            panels.sort((p, q) => p.d - q.d);
            for (const p of panels) {
                g.beginPath();
                mmTrace(g, p.P, true, true);
                g.fillStyle = p.c;
                g.fill();
            }
            const back = P2(dome(Math.PI, 0.2)), bvis = facing(domeN(Math.PI, 0.2));
            if (bvis > 0.05 && on('strap')) {
                const w = G.strapW, hA = G.strapUp, onDome = (xo, yo) => { const th = Math.PI + xo, ph = Math.asin(mmClamp(yo / G.capH, 0, 0.98)); return P2(dome(th, ph)); };
                const A = [];
                for (let j = 0; j <= 16; j++) {
                    const tt = Math.PI * (j / 16), q = onDome(-w * Math.cos(tt), hA * Math.pow(Math.sin(tt), 0.7));
                    A.push([q[0], q[1]]);
                }
                for (let j = 1; j < 6; j++) {
                    const q = onDome(w - 2 * w * (j / 6), -0.05);
                    A.push([q[0], q[1]]);
                }
                const [hL, hR] = mmPair(yaw, col('back', 'R'), col('back', 'L'));
                const seamX = onDome(0, 0.2)[0];
                mmSplit(g, A, [[seamX, A[0][1] - 2 * r], [seamX, A[0][1] + 2 * r]], hL, hR, { lw: lw * 0.85, amp: amp * 0.5, seed: 86, bk });
                const B0 = [], B1 = [];
                for (let j = 0; j <= 10; j++) {
                    const xo = -w * 1.12 + 2.24 * w * (j / 10);
                    const a1 = onDome(xo, hA * 0.3), b1 = onDome(xo, hA * 0.56);
                    B0.push([a1[0], a1[1]]);
                    B1.push([b1[0], b1[1]]);
                }
                mmInk(g, B0.concat(B1.reverse()), { fill: col('strap'), lw: lw * 0.8, amp: amp * 0.4, seed: 87, bk });
                for (let j = 0; j < 4; j++) {
                    const q = onDome(-w * 0.62 + 1.24 * w * (j / 3), hA * 0.43);
                    mmDot(g, q[0], q[1], r * 0.04, MM.ink);
                }
            }
            g.restore();
            for (let k = 1; k < 7; k++) {
                const th = seams[k] === Math.PI ? Math.PI : seams[k], run = [];
                for (let j = 0; j <= 10; j++) {
                    const ph = (j / 10) * Math.PI / 2 * 0.97, n = domeN(th, ph), q = P2(dome(th, ph));
                    if (facing(n) > 0.02)
                        run.push([q[0], q[1]]);
                    else if (run.length)
                        break;
                }
                if (run.length > 1)
                    mmInk(g, run, { closed: false, lw: lw * 0.75, amp: amp * 0.4, seed: 82 + k, bk });
            }
            mmInk(g, outline, { closed: true, lw: lw * 1.05, amp, seed: 81, bk });
            const bph = G.badgeU * Math.PI / 2, bn = domeN(0, bph), bf = facing(bn);
            if (bf > 0.3 && on('badge')) {
                const c0 = P2(dome(0, bph)), R = G.badgeR * r, kx = Math.max(0.3, Math.abs(Math.cos(yaw))), shift = Math.sin(yaw);
                const ring = (rr, n) => { const P = []; for (let i = 0; i < n; i++) {
                    const a = (i / n) * Math.PI * 2;
                    P.push([c0[0] + Math.cos(a) * rr * kx, c0[1] + Math.sin(a) * rr * 0.92]);
                } return P; };
                g.save();
                g.globalAlpha = mmSeg(bf, 0.3, 0.5);
                mmInk(g, ring(R, 20), { fill: MM[TAB.badge], lw: lw * 0.8, amp: amp * 0.3, seed: 88, bk });
                const inner = ring(R - G.badgeW * r * 1.6, 18), [iL, iR] = mmPair(yaw, col('badgeIn', 'R'), col('badgeIn', 'L'));
                mmSplit(g, inner, [[c0[0] + shift * R * 0.15, c0[1] - R * 2], [c0[0] + shift * R * 0.15, c0[1] + R * 2]], iL, iR, { lw: lw * 0.7, amp: amp * 0.3, seed: 89, bk });
                g.restore();
            }
            if (on('button')) {
                const q = P2(dome(0, Math.PI / 2));
                mmInk(g, mmCirclePts(q[0], q[1] - r * 0.04, G.buttonR * r, G.buttonR * r * 0.62, 12, 0, 0.02, 90), { fill: col('button'), lw: lw * 0.75, amp: amp * 0.3, seed: 90, bk, poly: false });
            }
        };
        const brimPts = () => {
            const inner = [], outer = [], n = 14, A = G.brimArc;
            for (let i = 0; i <= n; i++) {
                const th = -A + 2 * A * (i / n), k = 1 - Math.pow(th / A, 2), e = G.brimL * Math.pow(Math.max(0, k), 0.55);
                const x0 = G.capA * Math.sin(th), z0 = G.capB * Math.cos(th);
                const ux = Math.sin(th) * G.brimSpread, uz = 1, ul = Math.hypot(ux, uz);
                const dip = G.brimDip + G.brimCurl * Math.pow(th / A, 2);
                const a = P2(capH(x0, 0, z0)), b = P2(capH(x0 + ux / ul * e * Math.cos(dip), -e * Math.sin(dip), z0 + uz / ul * e * Math.cos(dip)));
                const hx = x0 + ux / ul * e * Math.cos(dip), hz = (z0 + uz / ul * e * Math.cos(dip)) * cT;
                b[1] += ((hz * Math.cos(yaw)) * G.brimSag + (-hx * Math.sin(yaw)) * G.brimSagL) * (e / G.brimL) * r;
                inner.push(a);
                outer.push(b);
            }
            return { inner, outer };
        };
        const brimDepth = () => P2(capH(0, -G.brimL * Math.sin(G.brimDip), G.capB + G.brimL))[2];
        const drawBrim = () => {
            if (!on('brim'))
                return;
            const B = brimPts(), P = B.inner.map(p => [p[0], p[1]]).concat(B.outer.slice().reverse().map(p => [p[0], p[1]]));
            const th = G.brimT * r * (0.25 + 0.75 * Math.abs(Math.sin(yaw))), U = B.outer.map(p => [p[0], p[1] + th]);
            mmInk(g, B.outer.map(p => [p[0], p[1]]).concat(U.slice().reverse()), { fill: col('brim'), lw: lw * 0.9, amp: amp * 0.5, seed: 79, bk, poly: false });
            mmInk(g, P, { fill: col('brim'), lw: lw * 1.0, amp: amp * 0.6, seed: 80, bk, poly: false });
        };
        const LOCKS = fnLocks(G);
        const lockLine = (L) => {
            const n = 8, az = L.az, rad = [Math.sin(az), 0, Math.cos(az)], tan = [Math.cos(az), 0, -Math.sin(az)];
            const v0 = mmClamp(rimY(az) - 0.02, -0.4, 0.9), rho = Math.sqrt(Math.max(0, 1 - v0 * v0 * 0.35)) * G.lockK;
            let p = [rad[0] * rho, v0, rad[2] * rho];
            const tierK = L.tier === 'up' ? 1.25 : 0.8, out0 = L.out + lift * tierK;
            const Q = [p.slice()], seg = L.len / n;
            for (let i = 0; i < n; i++) {
                const u = (i + 0.5) / n, a = out0 + L.flick * u * u;
                const w = L.wave * Math.sin(Math.PI * 1.6 * u) * 2.2;
                const d = [rad[0] * Math.sin(a) + tan[0] * w, -Math.cos(a), rad[2] * Math.sin(a) + tan[2] * w];
                const dl = Math.hypot(d[0], d[1], d[2]);
                p = [p[0] + d[0] / dl * seg, p[1] + d[1] / dl * seg, p[2] + d[2] / dl * seg];
                Q.push(p.slice());
            }
            const root = Q[0], tip = Q[n], D = [tip[0] - root[0], tip[1] - root[1], tip[2] - root[2]], Dl = Math.hypot(D[0], D[1], D[2]) || 1;
            const lk = L.tier === 'up' ? 1.15 : 1;
            const LG = [lag[0] * lk, lag[1] * lk, lag[2] * lk];
            const ax0 = [D[1] * LG[2] - D[2] * LG[1], D[2] * LG[0] - D[0] * LG[2], D[0] * LG[1] - D[1] * LG[0]], axl = Math.hypot(ax0[0], ax0[1], ax0[2]);
            let R = Q;
            if (axl > 1e-6) {
                const ax = [ax0[0] / axl, ax0[1] / axl, ax0[2] / axl], ang = Math.atan2(axl / Dl, Dl);
                R = Q.map((q, i) => { const u = i / n, a = ang * (0.7 + 0.3 * u); const rel = [q[0] - root[0], q[1] - root[1], q[2] - root[2]]; const o = fnRot(rel, ax, a); return [root[0] + o[0], root[1] + o[1], root[2] + o[2]]; });
            }
            if (spin)
                R = R.map((q, i) => { const a = spin * Math.pow(i / n, 1.2), c = Math.cos(a), s = Math.sin(a); return [q[0] * c + q[2] * s, q[1], -q[0] * s + q[2] * c]; });
            R = R.map(q => {
                const qaz = Math.atan2(q[0], q[2]);
                if (Math.abs(qaz) < FACE.az && q[1] < FACE.top && q[1] > FACE.bot && q[2] > 0) {
                    stats.guard++;
                    const sgn = q[0] >= 0 ? 1 : -1, rr = Math.hypot(q[0], q[2]);
                    return [Math.sin(sgn * FACE.az) * rr, q[1], Math.cos(sgn * FACE.az) * rr];
                }
                return q;
            });
            return R;
        };
        const lockData = LOCKS.map(L => {
            const R = lockLine(L), S = fnCR(R, 2), Q = S.map(P2);
            const Wd = S.map((_, i) => { const u = i / (S.length - 1); return L.w * r * (u < 0.15 ? 0.82 + 1.2 * u : u > 0.7 ? 1 + (G.lockTip - 1) * mmSmooth((u - 0.7) / 0.3) : 1); });
            const k3 = Q[Math.round(Q.length * 0.3)];
            return { L, Q, W: Wd, d: k3[2], dm: Q[Math.round(Q.length * 0.6)][2] };
        });
        const behindLock = (o) => o.d < -0.12 * r;
        const drawLock = (o) => {
            const out = fnStrand(o.Q.map(q => [q[0], q[1]]), o.W).map(e => e.p);
            mmInk(g, out, { fill: col('locks', o.L.col === 0 ? 'R' : 'L'), lw: lw * 0.68, amp: amp * 0.7, seed: o.L.seed, bk });
        };
        const BANGS = [
            [[-0.2, 0.78, 0.1], [-0.22, 0.66, 0.11], [-0.24, 0.57, 0.11], [-0.22, 0.5, 0.1]],
            [[0.12, 0.79, 0.1], [0.14, 0.67, 0.11], [0.15, 0.58, 0.11], [0.12, 0.51, 0.1]],
        ];
        const decal = (X, Yv, k) => {
            let q = X * X + Yv * Yv;
            const kk = k * 0.999;
            if (q > kk * kk) {
                const s = kk / Math.sqrt(q);
                X *= s;
                Yv *= s;
                q = kk * kk;
            }
            const p = fnPr([X * r, hy - Yv * r, Math.sqrt(Math.max(0, k * k - q)) * r], yaw);
            if (p[2] < 0) {
                const rs = Math.sqrt(Math.max(0, k * k - Yv * Yv)) * r;
                p[0] = (p[0] >= 0 ? 1 : -1) * rs;
                p[2] = 0;
                p.hid = 1;
            }
            return p;
        };
        const drawBangs = () => {
            const sw = mmClamp(lag[0] * 0.35 - spin * 0.3, -0.12, 0.12);
            BANGS.forEach((pts, i) => {
                const root = pts[0], P = pts.map((p, j) => {
                    const u = j / (pts.length - 1), a = sw * u;
                    const dx = p[0] - root[0], dy = p[1] - root[1];
                    return [root[0] + dx * Math.cos(a) - dy * Math.sin(a), Math.max(0.49, root[1] + dx * Math.sin(a) + dy * Math.cos(a)), p[2]];
                });
                const S = fnCR(P, 4), Q = S.map(p => [p[0], p[1]]), W = S.map(p => p[2]);
                const O = fnStrand(Q, W).map(o => decal(o.p[0], o.p[1], 1.01));
                if (O.filter(p => !p.hid).length < O.length * 0.3)
                    return;
                mmInk(g, O.map(p => [p[0], p[1]]), { fill: col('bangs', i ? 'L' : 'R'), lw: lw * 0.85, amp: amp * 0.5, seed: 200 + i, bk });
            });
        };
        const drawBackHair = () => {
            const P = [], az0 = Math.PI - 1.45, az1 = Math.PI + 1.45, vT = 0.75, vB = -0.85;
            const addPt = (az, v) => { const vv = mmClamp(v, -1, 1), rho = Math.sqrt(Math.max(0, 1 - vv * vv)) * 1.03; const q = P2([rho * Math.sin(az), vv, rho * Math.cos(az)]); P.push([q[0], q[1]]); };
            for (let k = 0; k <= 12; k++)
                addPt(mmLerp(az0, az1, k / 12), vT);
            for (let k = 1; k <= 8; k++)
                addPt(az1, mmLerp(vT, vB, k / 8));
            for (let k = 1; k <= 12; k++)
                addPt(mmLerp(az1, az0, k / 12), vB);
            for (let k = 1; k < 8; k++)
                addPt(az0, mmLerp(vB, vT, k / 8));
            const H2 = fnHull(P);
            const [cL, cR] = mmPair(yaw, col('back', 'R'), col('back', 'L'));
            const sx = P2([0, 0, -1])[0];
            mmSplit(g, fnDense(H2, r * 0.15), [[sx, hy - 3 * r], [sx, hy + 3 * r]], cL, cR, { lw: lw * 0.9, amp, seed: 95, bk });
        };
        const drawHead = () => {
            let outline = mmCirclePts(0, hy, r, r, 32, 0, 0.018, 71 + seed);
            const SV = frontH
                ? [[1.3, 0], [1.0, 0], [0.7, 0], [0.4, 0], [G.noseTop, 0], [G.noseTop - 0.035, G.noseStep * jk], [G.noseBot, G.noseStep * jk],
                    [G.noseBot - 0.04, G.mouthStep * jk], [-0.8, G.mouthStep * jk], [-0.97, G.mouthStep * jk * 0.6], [-1.3, 0]]
                : [[1.3, 0], [0.6, 0], [0, 0], [-0.6, 0], [-1.3, 0]];
            const seam = SV.map(([v, da]) => { const vv = mmClamp(v, -1, 1), rho = Math.sqrt(Math.max(0, 1 - vv * vv)); return [r * rho * Math.sin(ps + da), hy - r * v]; });
            const nv = mmLerp(G.noseTop, G.noseBot, 0.35), nrho = Math.sqrt(1 - nv * nv), na = yaw + G.noseStep * jk;
            const nx = r * 1.13 * nrho * Math.sin(na), ny = hy - r * nv;
            if (faceOn && Math.abs(nx) > r * nrho * 0.985) {
                const ang = Math.atan2(ny - hy, nx), ext = Math.hypot(nx, ny - hy) - r * 0.985;
                outline = outline.map(p => {
                    const a = Math.atan2(p[1] - hy, p[0]);
                    const da = Math.abs(((a - ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
                    const k = Math.max(0, 1 - da / 0.2), rr = Math.hypot(p[0], p[1] - hy) + k * ext;
                    return [Math.cos(a) * rr, hy + Math.sin(a) * rr];
                });
            }
            const [cL, cR] = mmPair(yaw, col('head', 'R'), col('head', 'L'));
            mmSplit(g, outline, seam, cL, cR, { lw, amp, seed: 72 + seed, bk, seamLw: lw * 0.85 });
            HX.outline = outline;
            HX.seam = seam;
            hh('face');
            if (faceOn)
                fnFace(g, C, G, TAB, r, yaw, hy, outline, seam, lw, amp, bk, t, jk);
        };
        const bd = brimDepth(), brimBehind = bd < -0.25 * r;
        return {
            stats,
            behind() {
                hh('headBehind');
                if (brimBehind)
                    drawBrim();
                if (on('locks'))
                    for (const o of lockData.filter(behindLock).sort((a, b) => a.d - b.d))
                        drawLock(o);
            },
            head() {
                drawHead();
                if (Math.cos(yaw) < 0.3 && on('back'))
                    drawBackHair();
                if (on('locks'))
                    for (const o of lockData.filter(o => !behindLock(o)).sort((a, b) => a.dm - b.dm))
                        drawLock(o);
                if (on('bangs') && Math.cos(yaw) > -0.2)
                    drawBangs();
                if (on('cap'))
                    drawCrown();
                if (!brimBehind)
                    drawBrim();
                if (faceOn && on('brows'))
                    fnBrows(g, C, G, r, yaw, hy, lw, amp, bk);
                if (faceOn)
                    fnSweat(g, C, G, r, yaw, hy, lw, amp, bk);
                hh('headFront');
            },
            lockData, brimPts, P2,
        };
    }
    const FN_EXPR = {
        neutral: { lid: [0.14, 0.14], brow: [[0, 0, 0.2], [0, 0, 0.2]], mouth: { shape: 'smile', curve: 0.35 } },
        happy: { lid: [0.04, 0.04], low: [0.5, 0.5], brow: [[0.45, 0.15, 0.4], [0.45, 0.15, 0.4]], mouth: { shape: 'grin', open: 0.45, curve: 1, w: 1.6 } },
        laugh: { eye: 'happy', brow: [[0.5, 0.2, 0.4], [0.5, 0.2, 0.4]], mouth: { shape: 'laugh', open: 0.9, curve: 1, w: 1.6, tongue: 1 } },
        excited: { eye: 'wide', pupil: 1.18, brow: [[0.85, 0, 0.5], [0.85, 0, 0.5]], mouth: { shape: 'grin', open: 0.65, curve: 1, w: 1.55, tongue: 1 } },
        smirk: { lid: [0.38, 0.3], look: [0.25, 0], brow: [[-0.05, -0.1, 0.1], [0.55, 0.1, 0.4]], mouth: { shape: 'smirk', curve: 0.6, side: 1, w: 1.2 } },
        sad: { lid: [0.32, 0.32], tilt: [0.35, 0.35], look: [0, 0.55], brow: [[0.2, 0.55, -0.1], [0.2, 0.55, -0.1]], mouth: { shape: 'smile', curve: -0.75, w: 1.1 } },
        crying: { eye: 'shut', brow: [[0.3, 0.7, -0.2], [0.3, 0.7, -0.2]], mouth: { shape: 'wail', open: 0.7, curve: -1, w: 1.4 }, tears: 1 },
        angry: { lid: [0.36, 0.36], tilt: [-0.45, -0.45], brow: [[-0.65, -0.7, 0], [-0.65, -0.7, 0]], mouth: { shape: 'teeth', open: 0.5, curve: -0.4, w: 1.45 } },
        determined: { lid: [0.3, 0.3], tilt: [-0.25, -0.25], brow: [[-0.4, -0.4, 0.05], [-0.4, -0.4, 0.05]], mouth: { shape: 'smirk', curve: 0.15, side: -0.6, w: 1.15 } },
        surprised: { eye: 'wide', pupil: 0.72, brow: [[1.0, 0.1, 0.7], [1.0, 0.1, 0.7]], mouth: { shape: 'o', open: 0.6 } },
        scared: { eye: 'wide', pupil: 0.55, brow: [[0.85, 0.6, 0.1], [0.85, 0.6, 0.1]], mouth: { shape: 'wavy', open: 0.45, w: 1.35 }, sweat: 1 },
        worried: { lid: [0.12, 0.12], look: [-0.35, 0.1], brow: [[0.35, 0.5, 0], [0.35, 0.5, 0]], mouth: { shape: 'wavy', open: 0, w: 1.0 }, sweat: 0.7 },
        embarrassed: { lid: [0.28, 0.28], look: [0.55, 0.5], brow: [[0.25, 0.35, 0.1], [0.25, 0.35, 0.1]], mouth: { shape: 'wavy', open: 0, w: 0.8, curve: 0.3 }, blush: 1 },
        bored: { lid: [0.56, 0.56], look: [0.45, 0.05], brow: [[-0.15, 0, -0.05], [-0.15, 0, -0.05]], mouth: { shape: 'flat', w: 0.9, side: -0.4 } },
        sleepy: { lid: [0.74, 0.74], tilt: [0.15, 0.15], brow: [[-0.1, 0.2, 0.1], [-0.1, 0.2, 0.1]], mouth: { shape: 'o', open: 0.22, w: 0.7 } },
        wink: { eye: ['open', 'happy'], brow: [[0.45, 0.1, 0.4], [-0.15, -0.1, 0.2]], mouth: { shape: 'grin', open: 0.3, curve: 1, w: 1.35, side: 0.4 } },
        suspicious: { lid: [0.55, 0.38], look: [0.8, 0], brow: [[-0.35, -0.35, 0], [0.25, 0.05, 0.2]], mouth: { shape: 'flat', w: 0.85, side: 0.5 } },
        thinking: { lid: [0.18, 0.18], look: [0.55, -0.75], brow: [[0.45, 0.2, 0.35], [-0.05, -0.1, 0.1]], mouth: { shape: 'o', open: 0.15, w: 0.55, side: 0.6 } },
        disgusted: { lid: [0.42, 0.42], low: [0.35, 0.35], tilt: [-0.15, -0.15], brow: [[-0.45, 0.2, -0.1], [-0.45, 0.2, -0.1]], mouth: { shape: 'wavy', open: 0.25, curve: -0.6, w: 1.25, side: -0.5, tongue: 1 } },
        eyeroll: { lid: [0.36, 0.36], look: [0.25, -1], brow: [[0.15, 0, 0.2], [0.15, 0, 0.2]], mouth: { shape: 'flat', w: 0.9, side: -0.5 } },
        shout: { eye: 'wide', pupil: 0.8, tilt: [-0.3, -0.3], brow: [[-0.4, -0.6, 0], [-0.4, -0.6, 0]], mouth: { shape: 'open', open: 1, curve: -0.2, w: 1.5, tongue: 1 } },
        dreamy: { eye: 'happy', brow: [[0.35, 0.3, 0.3], [0.35, 0.3, 0.3]], look: [0, -0.4], mouth: { shape: 'smile', curve: 0.7, w: 1.05 }, blush: 0.7 },
    };
    function fnExpr(C) {
        let E = C.expr ? (typeof C.expr === 'string' ? FN_EXPR[C.expr] || FN_EXPR.neutral : C.expr) : FN_EXPR.neutral;
        if (C.expr2) {
            const B = typeof C.expr2 === 'string' ? FN_EXPR[C.expr2] : C.expr2, k = mmC01(C.exprK || 0);
            E = fnExprMix(E, B, k);
        }
        E = Object.assign({}, FN_EXPR.neutral, E);
        const O = C.eyes || {}, M = C.mouth;
        if (O.look)
            E.look = O.look;
        if (O.lid !== undefined)
            E.lid = [O.lid, O.lid];
        if (O.wide)
            E.eye = 'wide';
        if ((O.happy || 0) > 0.5)
            E.eye = 'happy';
        if (M)
            E.mouth = Object.assign({}, E.mouth, M);
        return E;
    }
    function fnExprMix(A, B, k) {
        A = Object.assign({}, FN_EXPR.neutral, A);
        B = Object.assign({}, FN_EXPR.neutral, B);
        const L = (a, b) => (a === undefined ? b : b === undefined ? a : mmLerp(a, b, k));
        const pair = (a, b, d) => [0, 1].map(i => L((a || [d, d])[i], (b || [d, d])[i]));
        return {
            look: pair(A.look, B.look, 0), lid: pair(A.lid, B.lid, 0.14), tilt: pair(A.tilt, B.tilt, 0), low: pair(A.low, B.low, 0),
            eye: k < 0.5 ? A.eye : B.eye, pupil: L(A.pupil || 1, B.pupil || 1),
            brow: [0, 1].map(i => [0, 1, 2].map(j => L(((A.brow || [])[i] || [0, 0, 0.2])[j], ((B.brow || [])[i] || [0, 0, 0.2])[j]))),
            mouth: Object.assign({}, k < 0.5 ? A.mouth : B.mouth, { open: L(A.mouth.open || 0, B.mouth.open || 0), curve: L(A.mouth.curve || 0, B.mouth.curve || 0),
                w: L(A.mouth.w || 1, B.mouth.w || 1), side: L(A.mouth.side || 0, B.mouth.side || 0) }),
            blush: L(A.blush || 0, B.blush || 0), sweat: L(A.sweat || 0, B.sweat || 0), tears: L(A.tears || 0, B.tears || 0),
        };
    }
    function fnEyeAt(G, r, yaw, hy, side, E) {
        const az = (side === 'R' ? -1 : 1) * G.eyeAz, a = az + yaw, vis = Math.cos(a);
        if (vis < 0.03)
            return null;
        const rho = Math.sqrt(1 - G.eyeV * G.eyeV), ex = r * rho * Math.sin(a), ey = hy - r * G.eyeV;
        const shape = Array.isArray(E.eye) ? E.eye[side === 'R' ? 0 : 1] : E.eye;
        const rr = G.eyeR * r * (shape === 'wide' ? 1.12 : 1), rx = rr * Math.max(0.22, Math.pow(vis, 0.75));
        return { ex, ey, rr, rx, ry: rr, vis, shape: shape || 'open', o: side === 'R' ? -1 : 1, k: side === 'R' ? 0 : 1 };
    }
    function fnFace(g, C, G, TAB, r, yaw, hy, outline, seam, lw, amp, bk, t, jk) {
        const E = fnExpr(C);
        const blink = C.blink === undefined ? 0 : C.blink;
        g.save();
        g.beginPath();
        mmTrace(g, outline, true);
        g.clip();
        for (const side of ['R', 'L']) {
            const A = fnEyeAt(G, r, yaw, hy, side, E);
            if (!A)
                continue;
            const { ex, ey, rr, rx, ry, vis, shape, o, k } = A;
            const skin = TAB.lid ? fnCol(TAB, 'lid', side) : fnCol(TAB, 'head', side);
            const lidNow = Math.max(((E.lid || [0, 0])[k]) || 0, blink);
            if (shape === 'happy' || shape === 'closed' || (shape !== 'shut' && lidNow > 0.9)) {
                const up = shape === 'happy' ? 1 : shape === 'closed' ? -0.6 : -0.25;
                mmInk(g, [[ex - rx, ey + ry * 0.15 * up], [ex - rx * 0.35, ey - ry * 0.42 * up], [ex + rx * 0.35, ey - ry * 0.42 * up], [ex + rx, ey + ry * 0.15 * up]], { closed: false, lw: lw * 1.05, amp: amp * 0.4, seed: 101, bk });
                if (shape === 'closed' && G.lashes)
                    for (let q = 0; q < 2; q++) {
                        const x0 = ex + o * rx * (0.75 + 0.18 * q), y0 = ey - ry * 0.05 + q * ry * 0.12;
                        mmInk(g, [[x0, y0], [x0 + o * rr * 0.25, y0 + rr * 0.12]], { closed: false, lw: lw * 0.6, amp: 0, bk });
                    }
                continue;
            }
            if (shape === 'shut') {
                const dx = o * rx * 0.9;
                mmInk(g, [[ex - dx, ey - ry * 0.5], [ex + dx * 0.55, ey], [ex - dx, ey + ry * 0.5]], { closed: false, lw: lw * 1.05, amp: amp * 0.4, seed: 101, bk });
                continue;
            }
            let P = mmCirclePts(ex, ey, rx, ry, 18, 0, 0.02, 102 + (side === 'R' ? 1 : 2));
            if (G.eyeTri)
                P = P.map(q => [ex + (q[0] - ex) * (1 - G.eyeTri * Math.max(0, (q[1] - ey) / ry)) * 1.08, Math.max(q[1], ey - ry * 0.52)]);
            mmInk(g, P, { fill: MM.fnEye, amp: amp * 0.4, seed: 104, bk });
            const lk = (side === 'R' ? E.lookR : E.lookL) || E.look || [0, 0], pr = G.pupil * rr * (E.pupil || 1);
            const px = ex + lk[0] * rx * 0.48 + Math.sin(yaw) * rx * 0.18, py = ey + lk[1] * ry * 0.45 + ry * 0.03;
            const lid = mmC01(Math.max((E.lid || [0, 0])[k], blink)), low = mmC01((E.low || [0, 0])[k]), tl = (E.tilt || [0, 0])[k];
            g.save();
            g.beginPath();
            mmTrace(g, P, true);
            g.clip();
            if (lid < 0.9) {
                const pR = pr * Math.max(0.55, Math.pow(vis, 0.4));
                mmDot(g, px, py, pR, MM.ink);
                if (G.glint)
                    mmDot(g, px - pR * 0.38, py - pR * 0.4, pR * G.glint * (E.pupil > 1.1 ? 1.25 : 1), MM.fnEye);
            }
            const ly = ey - ry + 2 * ry * lid, ta = tl * o;
            const lidPoly = [[ex - rx * 1.6, ey - ry * 1.6], [ex + rx * 1.6, ey - ry * 1.6], [ex + rx * 1.6, ly + Math.tan(ta) * rx * 1.6], [ex - rx * 1.6, ly - Math.tan(ta) * rx * 1.6]];
            if (lid > 0.02 || Math.abs(tl) > 0.02) {
                g.restore();
                g.save();
                g.beginPath();
                g.ellipse(ex, ey, rx * 1.12, ry * 1.12, 0, 0, Math.PI * 2);
                g.clip();
                g.beginPath();
                lidPoly.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
                g.closePath();
                g.fillStyle = skin;
                g.fill();
                g.restore();
                g.save();
                g.beginPath();
                mmTrace(g, P, true);
                g.clip();
                g.beginPath();
                g.moveTo(lidPoly[3][0], lidPoly[3][1]);
                g.lineTo(lidPoly[2][0], lidPoly[2][1]);
                g.lineWidth = lw * 0.95;
                g.strokeStyle = MM.ink;
                g.stroke();
            }
            if (low > 0.02) {
                const by = ey + ry - 2 * ry * low * 0.6;
                g.restore();
                g.save();
                g.beginPath();
                g.ellipse(ex, ey, rx * 1.12, ry * 1.12, 0, 0, Math.PI * 2);
                g.clip();
                g.beginPath();
                g.moveTo(ex - rx * 1.6, ey + ry * 1.6);
                g.lineTo(ex - rx * 1.6, by + ry * 0.25);
                g.quadraticCurveTo(ex, by - ry * 0.35, ex + rx * 1.6, by + ry * 0.25);
                g.lineTo(ex + rx * 1.6, ey + ry * 1.6);
                g.closePath();
                g.fillStyle = skin;
                g.fill();
                g.beginPath();
                g.moveTo(ex - rx * 1.1, by + ry * 0.12);
                g.quadraticCurveTo(ex, by - ry * 0.3, ex + rx * 1.1, by + ry * 0.12);
                g.lineWidth = lw * 0.8;
                g.strokeStyle = MM.ink;
                g.stroke();
            }
            g.restore();
            g.save();
            g.beginPath();
            if (lid > 0.02 || Math.abs(tl) > 0.02) {
                g.moveTo(lidPoly[3][0], lidPoly[3][1] - lw);
                g.lineTo(lidPoly[2][0], lidPoly[2][1] - lw);
            }
            else {
                g.moveTo(ex - rx * 1.7, ey - ry * 1.7);
                g.lineTo(ex + rx * 1.7, ey - ry * 1.7);
            }
            if (low > 0.02) {
                const by = ey + ry - 2 * ry * low * 0.6;
                g.lineTo(ex + rx * 1.6, by + ry * 0.25 + lw);
                g.quadraticCurveTo(ex, by - ry * 0.35 + lw, ex - rx * 1.6, by + ry * 0.25 + lw);
            }
            else {
                g.lineTo(ex + rx * 1.7, ey + ry * 1.7);
                g.lineTo(ex - rx * 1.7, ey + ry * 1.7);
            }
            g.closePath();
            g.clip();
            mmInk(g, P, { lw: lw * 0.8, amp: amp * 0.4, seed: 104, bk });
            g.restore();
            if (G.lashes && lid < 0.6) {
                for (let q = 0; q < 3; q++) {
                    const a0 = -Math.PI / 2 + o * (0.55 + 0.32 * q), x0 = ex + Math.cos(a0) * rx, y0 = ey + Math.sin(a0) * ry + 2 * ry * lid * 0.5 * (q === 0 ? 1 : 0.5);
                    const a1 = a0 + o * 0.25, L = rr * 0.32;
                    mmInk(g, [[x0, y0], [x0 + Math.cos(a1) * L, y0 + Math.sin(a1) * L]], { closed: false, lw: lw * 0.6, amp: 0, bk });
                }
            }
            if ((E.tears || 0) > 0.05) {
                const tx = ex + o * rx * 0.2, P2 = [[tx - rr * 0.16, ey + ry * 0.3], [tx + rr * 0.16, ey + ry * 0.3], [tx + rr * 0.2 + o * rr * 0.1, ey + ry * (0.5 + 1.6 * E.tears)], [tx - rr * 0.2 + o * rr * 0.1, ey + ry * (0.5 + 1.6 * E.tears)]];
                mmInk(g, P2, { fill: MM.fnWhite, lw: lw * 0.7, amp: amp * 0.3, seed: 110, bk, poly: false });
            }
            if ((E.blush || 0) > 0.05) {
                for (let q = 0; q < 3; q++) {
                    const cx = ex + o * rx * 0.15 + (q - 1) * rr * 0.32, cy = ey + ry * 1.55;
                    g.save();
                    g.globalAlpha = mmC01(E.blush);
                    mmInk(g, [[cx + rr * 0.1, cy - rr * 0.16], [cx - rr * 0.1, cy + rr * 0.16]], { closed: false, lw: lw * 0.7, amp: 0, bk });
                    g.restore();
                }
            }
        }
        const vt = G.noseTop - 0.02, rt = Math.sqrt(1 - vt * vt), at = yaw + G.noseStep * jk * 0.5;
        if (Math.cos(at) > 0.25) {
            const x0 = r * rt * Math.sin(yaw + 0.02 * jk), y0 = hy - r * vt;
            mmInk(g, [[x0, y0], [x0 - jk * 0.085 * r * Math.max(0.3, Math.cos(at)), y0 - 0.045 * r]], { closed: false, lw: lw * 0.8, amp: amp * 0.3, seed: 106, bk });
        }
        fnMouth(g, E.mouth || {}, G, r, yaw, hy, lw, amp, bk, jk);
        g.restore();
    }
    function fnMouth(g, M, G, r, yaw, hy, lw, amp, bk, jk) {
        const vm = G.mouthV, rm = Math.sqrt(1 - vm * vm), side = M.side || 0, am = yaw + G.mouthStep * jk * 0.55 + side * 0.06, vis = Math.cos(am);
        if (vis < 0.1)
            return;
        const mx = r * rm * Math.sin(am), my = hy - r * vm, kx = Math.max(0.35, vis), mw = 0.22 * r * (M.w || 1) * kx;
        const open = mmC01(M.open || 0), c = M.curve === undefined ? 0.3 : M.curve, shape = M.shape || 'smile';
        const lift = (u) => -(c * 0.07 * r) * (u * u) + side * 0.05 * r * u;
        const line = (n, f) => { const P = []; for (let i = 0; i <= n; i++) {
            const u = -1 + 2 * i / n;
            P.push([mx + u * mw, my + f(u)]);
        } return P; };
        const ink = (P, o) => mmInk(g, P, Object.assign({ closed: false, lw: lw * 0.95, amp: amp * 0.35, seed: 107, bk }, o || {}));
        if (shape === 'flat') {
            ink(line(4, (u) => side * 0.03 * r * u));
            return;
        }
        if (shape === 'smirk') {
            ink(line(6, (u) => -(c * 0.06 * r) * Math.max(0, u * Math.sign(side || 1)) * Math.abs(u) + 0.01 * r));
            return;
        }
        if (shape === 'wavy' && open < 0.08) {
            ink(line(10, (u) => Math.sin(u * Math.PI * 2) * 0.03 * r + lift(u) * 0.5));
            return;
        }
        if ((shape === 'smile' || shape === 'grin') && open < 0.08) {
            ink(line(6, (u) => lift(u) + c * 0.035 * r));
            return;
        }
        const h = r * (0.06 + open * 0.24);
        let top, bot;
        if (shape === 'o') {
            const P = mmCirclePts(mx, my + h * 0.2, mw * 0.55, h * 0.55, 16, 0, 0.03, 108);
            mmInk(g, P, { fill: MM.mouth, lw: lw * 0.9, amp: amp * 0.3, seed: 109, bk, poly: false });
            return;
        }
        if (shape === 'wail') {
            top = (u) => -c * 0.02 * r + (1 - u * u) * -h * 0.55;
            bot = (u) => (1 - u * u) * h * 0.25 + 0.02 * r;
        }
        else if (shape === 'laugh') {
            top = (u) => lift(u) * 0.6 - 0.01 * r;
            bot = (u) => lift(u) * 0.3 + (1 - u * u) * h * 1.15;
        }
        else if (shape === 'teeth') {
            top = (u) => lift(u) * 0.5 - h * 0.35;
            bot = (u) => lift(u) * 0.5 + h * 0.35;
        }
        else if (shape === 'wavy') {
            top = (u) => Math.sin(u * Math.PI * 2) * 0.025 * r - h * 0.3;
            bot = (u) => Math.sin(u * Math.PI * 2 + 0.6) * 0.025 * r + h * 0.45;
        }
        else {
            top = (u) => lift(u);
            bot = (u) => lift(u) * 0.4 + (1 - u * u) * h;
        }
        const n = 12, T = line(n, top), B2 = line(n, bot).reverse(), P = T.concat(B2);
        mmInk(g, P, { fill: MM.mouth, amp: amp * 0.3, seed: 109, bk, poly: false });
        g.save();
        g.beginPath();
        mmTrace(g, P, true);
        g.clip();
        if (shape === 'grin' || shape === 'teeth' || shape === 'open' || shape === 'laugh') {
            const tH = shape === 'teeth' ? h * 1.1 : h * 0.32;
            g.beginPath();
            T.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
            for (let i = T.length - 1; i >= 0; i--)
                g.lineTo(T[i][0], T[i][1] + tH);
            g.closePath();
            g.fillStyle = MM.fnWhite;
            g.fill();
            if (shape === 'teeth') {
                g.lineWidth = lw * 0.5;
                g.strokeStyle = MM.ink;
                for (let i = 1; i < 5; i++) {
                    const x = mx - mw + 2 * mw * i / 5;
                    g.beginPath();
                    g.moveTo(x, my - h);
                    g.lineTo(x, my + h);
                    g.stroke();
                }
                g.beginPath();
                g.moveTo(mx - mw, my);
                g.lineTo(mx + mw, my);
                g.stroke();
            }
        }
        if (M.tongue && shape !== 'teeth') {
            const tq = mmCirclePts(mx + side * mw * 0.2, my + h * 0.95, mw * 0.55, h * 0.45, 14, 0, 0.03, 111);
            g.beginPath();
            mmTrace(g, tq, true);
            g.fillStyle = MM.tongue;
            g.fill();
        }
        g.restore();
        mmInk(g, P, { lw: lw * 0.95, amp: amp * 0.3, seed: 109, bk, poly: false });
    }
    function fnBrows(g, C, G, r, yaw, hy, lw, amp, bk) {
        const E = fnExpr(C);
        for (const side of ['R', 'L']) {
            const A = fnEyeAt(G, r, yaw, hy, side, E);
            if (!A || A.vis < 0.12)
                continue;
            const b = (E.brow || [])[A.k] || [0, 0, 0.2], y = b[0], tilt = b[1], arch = b[2] || 0;
            const L = A.rr * 1.9 * Math.max(0.45, Math.pow(A.vis, 0.6)), cx = A.ex + A.o * A.rx * 0.1, cy = A.ey - A.ry * (1.6 + 0.62 * y);
            const inner = -A.o;
            const P = [], n = 8;
            for (let i = 0; i <= n; i++) {
                const u = -1 + 2 * i / n, x = cx + u * L * 0.5, yy = cy - u * inner * tilt * L * 0.35 - (1 - u * u) * arch * L * 0.18;
                P.push([x, yy]);
            }
            const w = (u) => r * 0.085 * (1 - 0.5 * u * u);
            const top = P.map((p, i) => { const u = -1 + 2 * i / n; return [p[0], p[1] - w(u)]; });
            const bot = P.map((p, i) => { const u = -1 + 2 * i / n; return [p[0], p[1] + w(u)]; }).reverse();
            mmInk(g, top.concat(bot), { fill: MM.fnRed, lw: lw * 0.7, amp: amp * 0.3, seed: 120 + A.k, bk, poly: false });
        }
    }
    function fnSweat(g, C, G, r, yaw, hy, lw, amp, bk) {
        const E = fnExpr(C);
        if ((E.sweat || 0) < 0.05)
            return;
        const sd = Math.sin(yaw) >= 0 ? -1 : 1, a = yaw + sd * 1.15, x = r * 1.02 * Math.sin(a), y = hy - r * 0.35;
        if (Math.cos(a) < -0.2)
            return;
        const s = r * 0.16 * E.sweat, P = [[x, y - s * 1.3]];
        for (let i = 0; i <= 10; i++) {
            const t2 = Math.PI * (i / 10);
            P.push([x + Math.cos(t2) * s * 0.75, y + Math.sin(t2) * s * 0.75]);
        }
        mmInk(g, P, { fill: MM.fnWhite, lw: lw * 0.75, amp: amp * 0.3, seed: 125, bk, poly: false });
    }
    Object.assign(MM, {
        pfRed: '#EB6D83',
        pfBlue: '#6092DB',
        pfGrey: '#9FAFB4',
        pfYellow: '#FFFE3C',
        pfWhite: '#FFEDED',
        pfBowIn: '#6092DB',
        pfBowOut: '#EB6D83',
    });
    const PF = {
        H: 4.10,
        b: 0.81,
        nTop: 2.0,
        nBot: 2.15,
        cy: 2.923,
        lw: 0.075,
        wob: 0.012,
        kLimb: 0.8, kEye: 1.0, kSeam: 0.55, kMouth: 1.0,
        knee: 1,
        kneeDir: 0,
        eyeX: 0.467, eyeV: -0.175,
        eyeR: 0.21,
        pupR: 0.077,
        look: [0.19, -0.30],
        nose: [[0.0, -0.035], [0.185, 0.042], [0.08, 0.15], [-0.065, 0.066]],
        noseFwd: 0.10,
        stepX: 0.09,
        stepEnd: 0.05,
        mouthV: 0.351,
        mouth: [[-0.179, -0.012], [-0.048, 0.071], [0.179, -0.071]],
        bowK: [0.667, -0.810], bowBt: [0.482, -1.113], bowBc: [0.304, -0.792], bowRt: [0.946, -0.982], bowRc: [0.815, -0.625],
        bowS: 1.0,
        bowRot: 0,
        bowT: 0.20,
        bowFace: 0.45,
        legX: 0.25,
        legOut: 0.29,
        hipIn: 0.35,
        ankleH: 0.14,
        bootTop: 0.95,
        bootOut: 0.29,
        foot: [[0.145, 0.36], [0.22, 0.30], [0.29, 0.24], [0.35, 0.19], [0.39, 0.15], [0.41, 0.11], [0.40, 0.065], [0.36, 0.025], [0.28, 0.0], [-0.145, 0.0]],
        splay: 0.87,
        droop: 1.0,
        droopSink: 0.16,
        sitSplay: 0.25,
    };
    function pfTune(C) { return C.tune ? Object.assign({}, PF, C.tune) : PF; }
    function pfProf(v, P) {
        const k = Math.min(1, Math.abs(v)), n = v < 0 ? P.nTop : P.nBot;
        return Math.pow(Math.max(0, 1 - Math.pow(k, n)), 1 / n);
    }
    function pfBallPts(N, P) {
        const Q = [];
        for (let i = 0; i < N; i++) {
            const th = (i / N) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), n = s < 0 ? P.nTop : P.nBot;
            Q.push([Math.sign(c) * Math.pow(Math.abs(c), 2 / n), P.b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n)]);
        }
        return Q;
    }
    function pfSurf(phi, v, P, out) {
        const r = pfProf(v, P) * (out || 1);
        return [r * Math.sin(phi), v * P.b, r * Math.cos(phi)];
    }
    function pfFacePt(x, y, P) {
        const v = y / P.b, r = pfProf(v, P);
        return pfSurf(Math.asin(mmClamp(x / Math.max(r, 0.05), -1, 1)), v, P);
    }
    function pfHull(Q) {
        const p = Q.slice().sort((u, v) => u[0] - v[0] || u[1] - v[1]);
        if (p.length < 3)
            return p;
        const cr = (o, u, v) => (u[0] - o[0]) * (v[1] - o[1]) - (u[1] - o[1]) * (v[0] - o[0]);
        const lo = [], hi = [];
        for (const q of p) {
            while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0)
                lo.pop();
            lo.push(q);
        }
        for (let i = p.length - 1; i >= 0; i--) {
            const q = p[i];
            while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0)
                hi.pop();
            hi.push(q);
        }
        return lo.slice(0, -1).concat(hi.slice(0, -1));
    }
    function pfHopState(ph) {
        ph = mmC01(ph);
        const T0 = 0.26, T1 = 0.74;
        let lift = 0, sink = 0, sqz = 1;
        if (ph < 0.18) {
            const k = mmIO(ph / 0.18);
            sink = 0.2 * k;
            sqz = 1 - 0.16 * k;
        }
        else if (ph < T0) {
            const k = mmIn((ph - 0.18) / (T0 - 0.18));
            sink = 0.2 * (1 - k);
            sqz = 0.84 + 0.30 * k;
        }
        else if (ph < T1) {
            const u = (ph - T0) / (T1 - T0);
            lift = 4 * u * (1 - u);
            sqz = u < 0.3 ? mmLerp(1.14, 1.0, mmOut(u / 0.3)) : u > 0.72 ? mmLerp(1.0, 1.1, mmIn((u - 0.72) / 0.28)) : 1.0;
        }
        else if (ph < 0.82) {
            const k = mmOut((ph - T1) / (0.82 - T1));
            sink = 0.2 * k;
            sqz = 1.1 - 0.3 * k;
        }
        else {
            const k = (ph - 0.82) / 0.18;
            sink = 0.2 * (1 - mmIO(k)) - 0.03 * Math.sin(k * Math.PI);
            sqz = 0.8 + 0.2 * mmOut(k) + 0.05 * Math.sin(k * Math.PI);
        }
        return { lift, sink, sqz, air: ph >= T0 && ph < T1 };
    }
    function puffDraw(g, C) {
        const P = pfTune(C);
        const h = C.h || 400, a = h / P.H, t = C.t || 0, seed = C.seed | 0;
        const bk = mmBoil(t) + seed * 19 + 3;
        const lw = Math.max(1.4, a * P.lw) * (C.lw || 1), amp = Math.max(0.3, a * P.wob) * (C.wob === undefined ? 1 : C.wob);
        const lwL = lw * P.kLimb, lwE = lw * P.kEye, lwS = lw * P.kSeam, lwM = lw * P.kMouth;
        const yaw = C.yaw || 0, pose = C.pose || 'stand';
        const cyw = Math.cos(yaw), syw = Math.sin(yaw);
        const front = cyw >= 0;
        let lift = 0, sink = 0, sqz = 1, pitch = 0, tilt = C.tilt || 0, air = false, bowWilt = C.bowWilt || 0;
        let look = C.look || P.look, lid = C.lid || 0, mouth = C.mouth || 'smile', legMode = 'stand', armPose = 'hang';
        if (pose === 'hop') {
            const ph = C.ph || 0, S = pfHopState(ph), H0 = (C.hopH === undefined ? 0.24 : C.hopH) * P.H;
            lift = S.lift * H0;
            sink = S.sink;
            sqz = S.sqz;
            air = S.air;
            const ph0 = Math.max(0, ph - 0.03), Sa = pfHopState(ph0), Sb = pfHopState(ph0 + 0.02);
            const vel = (Sb.lift * H0 - Sb.sink - (Sa.lift * H0 - Sa.sink)) / 0.02;
            bowWilt += mmClamp(vel * 0.03, -0.35, 0.35);
            if (!C.look)
                look = [P.look[0], S.air ? -0.55 : ph < 0.18 ? 0.1 : P.look[1]];
            if (!C.mouth)
                mouth = S.air ? 'o' : 'smile';
            armPose = S.air ? 'up' : 'hang';
        }
        else if (pose === 'droop') {
            const k = C.droop === undefined ? P.droop : C.droop;
            sink = P.droopSink * k;
            sqz = 1 - 0.05 * k;
            pitch = 0.32 * k;
            tilt += -0.1 * k;
            bowWilt += 0.5 * k;
            if (!C.look)
                look = [mmLerp(P.look[0], 0.05, Math.min(1, k)), mmLerp(P.look[1], 0.7, Math.min(1, k))];
            lid = Math.max(lid, Math.min(0.45, 0.38 * k));
            if (!C.mouth && k > 0.4)
                mouth = 'frown';
            armPose = 'limp';
        }
        else if (pose === 'sit') {
            legMode = 'sit';
            sqz = 0.97;
        }
        const tk = pose === 'sit' && C.tuck !== undefined ? mmC01(C.tuck) : null;
        if (tk !== null)
            sqz = mmLerp(1, 0.97, tk);
        lift += C.lift || 0;
        const sy = sqz * (C.sy || 1), sx = (1 / Math.sqrt(sqz)) * (C.sx || 1);
        const bottomSit = (C.seat || 0) + lw / (2 * a), bottomStand = (P.cy - P.b) + lift - sink;
        const bottomUp = tk !== null ? mmLerp(bottomStand, bottomSit, tk) : legMode === 'sit' ? bottomSit : bottomStand;
        const yc = -(bottomUp + P.b * sy) * a;
        const cp = Math.cos(pitch), sp = Math.sin(pitch), ct = Math.cos(tilt), st = Math.sin(tilt);
        const psi = pitch * syw, cps = Math.cos(psi), sps = Math.sin(psi);
        const ballXY = (X, Y, Z) => {
            const Y1 = Y * cp + Z * sp, Z1 = -Y * sp + Z * cp;
            const x = X * cyw + Z1 * syw, d = -X * syw + Z1 * cyw;
            const xs = x * sx, ys = Y1 * sy;
            return [(xs * ct - ys * st) * a, yc + (xs * st + ys * ct) * a, d * a];
        };
        const flatXY = (x, y) => {
            const x1 = x * cps - y * sps, y1 = x * sps + y * cps, xs = x1 * sx, ys = y1 * sy;
            return [(xs * ct - ys * st) * a, yc + (xs * st + ys * ct) * a];
        };
        const legXY = (X, Y, Z) => [(X * cyw + Z * syw) * a, Y * a, (-X * syw + Z * cyw) * a];
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        const wLeg = P.legOut * a - 2 * lwL;
        const L0 = (P.cy - P.b) + P.hipIn - P.bootTop;
        const legsFor = (legMode, bottomUp) => {
            const legs = [];
            for (const [s, out] of [['R', -1], ['L', 1]]) {
                const X = out * P.legX, sig = P.splay;
                const hip = ballXY(X, P.b - P.hipIn, 0);
                let pts, bootA, bootD, bootT, dep, shear = 0, inB = null;
                if (legMode === 'sit') {
                    const seat = C.seat || 0, hr = seat + 0.16;
                    const Yb = (-hr + bottomUp + P.b * sy) / sy;
                    const vr = mmClamp(Yb / P.b, -1, 0.97), rr = pfProf(vr, P);
                    const az = out * P.sitSplay;
                    const R = [rr * Math.sin(az) * sx, -hr, rr * Math.cos(az) * sx];
                    const Ls = (P.cy - P.b) - P.bootTop;
                    let T, Dn, Tt, pole;
                    if (seat <= 0) {
                        const dir = [Math.sin(az), 0, Math.cos(az)];
                        T = [R[0] + dir[0] * Ls * 1.04, -P.bootOut / 2, R[2] + dir[2] * Ls * 1.04];
                        Dn = dir;
                        Tt = [out * 0.75, -0.66, 0];
                        pole = [0, -1, 0.15];
                    }
                    else {
                        const hang = hr - Ls * 0.92, drop = hr - P.bootTop;
                        const reach = hang >= P.bootTop ? Ls * 0.35 : Math.max(Ls * 0.35, Math.sqrt(Math.max(0, (Ls * 1.0) * (Ls * 1.0) - drop * drop)));
                        T = [R[0] + out * 0.08, -Math.max(P.bootTop, hang), R[2] + reach];
                        Dn = [0, 1, 0];
                        Tt = [out * Math.sin(sig), 0, Math.cos(sig)];
                        pole = [0, -0.4, 1];
                    }
                    const K = mmIK(R, T, Ls * 0.52, Ls * 0.52, pole).E;
                    pts = [R, [mmLerp(R[0], K[0], 0.6), mmLerp(R[1], K[1], 0.6), mmLerp(R[2], K[2], 0.6)], K,
                        [mmLerp(K[0], T[0], 0.4), mmLerp(K[1], T[1], 0.4), mmLerp(K[2], T[2], 0.4)], T].map(q => { const r = legXY(q[0], q[1], q[2]); return [r[0], r[1]]; });
                    bootA = T;
                    bootD = Dn;
                    bootT = Tt;
                    dep = legXY(R[0], 0, R[2] + 0.5)[2];
                }
                else {
                    const ft = C.feet ? (C.feet[s] || [0, 0, 0]) : null;
                    const ankY = ft ? -P.bootTop - ft[1] : Math.min(-P.bootTop, hip[1] / a + L0 * (air ? 0.96 : 1));
                    const ank = [X + (ft ? out * ft[0] : 0), ankY, ft ? ft[2] : 0], A = legXY(ank[0], ank[1], ank[2]);
                    const d = Math.hypot(A[0] - hip[0], A[1] - hip[1]) / a;
                    const kneeK = C.knee === undefined ? P.knee : C.knee, kd = C.kneeDir === undefined ? P.kneeDir : C.kneeDir;
                    const bx = mmProj(out * Math.sin(kd), Math.cos(kd), yaw)[0];
                    const mid = [(hip[0] + A[0]) / 2, (hip[1] + A[1]) / 2];
                    if (kneeK > 0.5) {
                        const hA = P.ankleH, yS = (ankY + P.bootTop) * a, Ak = [A[0], yS - hA * a];
                        const L2 = L0 + (P.bootTop - hA), d2 = Math.hypot(Ak[0] - hip[0], Ak[1] - hip[1]) / a;
                        const sagK = d2 < L2 ? Math.sqrt(Math.max(0, (L2 / 2) * (L2 / 2) - (d2 / 2) * (d2 / 2))) : 0;
                        const K = [(hip[0] + Ak[0]) / 2 + bx * sagK * a, (hip[1] + Ak[1]) / 2];
                        let ux = Ak[0] - K[0], uy = Ak[1] - K[1];
                        const ul = Math.hypot(ux, uy) || 1;
                        ux /= ul;
                        uy /= ul;
                        const Bt = [Ak[0] - ux * (P.bootTop - hA) * a, Ak[1] - uy * (P.bootTop - hA) * a];
                        if (sagK > 1e-6) {
                            pts = [[hip[0], hip[1]], [mmLerp(hip[0], K[0], 0.6), mmLerp(hip[1], K[1], 0.6)], K, [mmLerp(K[0], Bt[0], 0.4), mmLerp(K[1], Bt[1], 0.4)], Bt];
                            shear = Bt[0] - A[0];
                            inB = [Bt[0] + ux * 0.15 * a, Bt[1] + uy * 0.15 * a];
                        }
                        else {
                            const K0 = [mid[0], mid[1]];
                            pts = [[hip[0], hip[1]], [mmLerp(hip[0], K0[0], 0.6), mmLerp(hip[1], K0[1], 0.6)], K0, [mmLerp(K0[0], A[0], 0.4), mmLerp(K0[1], A[1], 0.4)], [A[0], A[1]]];
                        }
                    }
                    else {
                        const sag = d < L0 ? Math.min(Math.sqrt(3 * d * (L0 - d) / 8), 0.2 * L0) : 0;
                        pts = [[hip[0], hip[1]], [mid[0] + bx * sag * a, mid[1]], [A[0], A[1]]];
                    }
                    bootA = ank;
                    bootD = [0, 1, 0];
                    bootT = [out * Math.sin(sig), 0, Math.cos(sig)];
                    dep = legXY(X, 0, 0)[2];
                    const wOut = out < 0 ? Math.max(0, C.wide || 0) : Math.max(0, -(C.wide || 0));
                    if (wOut > 0 && !air) {
                        const Hl = [X * sx, yc / a + (P.b - P.hipIn) * sy, 0];
                        const Fs = [X + out * wOut, 0, 0];
                        let D = [Fs[0] - Hl[0], Fs[1] - Hl[1], Fs[2] - Hl[2]];
                        const dl = Math.hypot(D[0], D[1], D[2]);
                        D = D.map(v => v / dl);
                        const Ab = [Fs[0] - D[0] * P.bootTop, Fs[1] - D[1] * P.bootTop, Fs[2] - D[2] * P.bootTop];
                        const Hp = legXY(Hl[0], Hl[1], Hl[2]), Ap = legXY(Ab[0], Ab[1], Ab[2]);
                        pts = [[Hp[0], Hp[1]], [(Hp[0] + Ap[0]) / 2, (Hp[1] + Ap[1]) / 2], [Ap[0], Ap[1]]];
                        bootA = Ab;
                        bootD = D;
                        bootT = [out * Math.sin(sig), 0, Math.cos(sig)];
                    }
                }
                legs.push({ s, out, pts, bootA, bootD, bootT, d: dep, shear, inB });
            }
            return legs;
        };
        const legs = tk === null ? legsFor(legMode, bottomUp) : pfTuckLegs(legsFor('stand', bottomUp), legsFor('sit', bottomSit), tk, yc + (bottomSit + P.b * sy) * a, a, legXY);
        const drawLeg = (L) => {
            const dd = L.bootD, inB = L.inB || legXY(L.bootA[0] + dd[0] * 0.15, L.bootA[1] + dd[1] * 0.15, L.bootA[2] + dd[2] * 0.15);
            mmTube(g, L.pts.concat([[inB[0], inB[1]]]), wLeg, MM.pfGrey, lwL, { amp: amp * 0.8, seed: 211 + (L.s === 'R' ? 1 : 2), bk });
            pfBoot(g, L, a, lwL, amp, bk, legXY, P, yaw);
        };
        const arms = [];
        if (C.arms) {
            for (const [s, out] of [['R', -1], ['L', 1]]) {
                const root = pfSurf(out * 1.4, 0.2, P, 0.96);
                const K = armPose === 'up' ? [[0.4, -0.25, 0.05], [0.55, -0.75, 0.1]] : armPose === 'limp' ? [[0.12, 0.5, 0.1], [0.12, 1.0, 0.2]] : [[0.24, 0.45, 0.02], [0.3, 0.95, 0.05]];
                const Q = [root, [root[0] + out * K[0][0], root[1] + K[0][1], root[2] + K[0][2]], [root[0] + out * K[1][0], root[1] + K[1][1], root[2] + K[1][2]]].map(q => ballXY(q[0], q[1], q[2]));
                arms.push({ s, pts: Q.map(q => [q[0], q[1]]), d: Q[0][2] });
            }
        }
        const drawArm = (A) => mmTube(g, A.pts, wLeg, MM.pfGrey, lwL, { amp: amp * 0.8, seed: 231 + (A.s === 'R' ? 1 : 2), bk });
        const ballPts = pfBallPts(32, P).map(q => flatXY(q[0], q[1]));
        const dN = yaw < -0.2 ? -1 : yaw > -0.04 ? 1 : mmLerp(-1, 1, (yaw + 0.2) / 0.16);
        const seamPts = [], pushS = (q) => { const r = ballXY(q[0], q[1], q[2]); seamPts.push([r[0], r[1]]); };
        const vs = (v0, v1, n) => { const o = []; for (let i = 0; i <= n; i++) {
            const u = i / n, w = (1 - Math.cos(u * Math.PI)) / 2;
            o.push(mmLerp(v0, v1, w));
        } return o; };
        const N = P.nose, vN0 = N[0][1] / P.b, vN = N[2][1] / P.b;
        if (front) {
            pushS([0, -P.b * 1.6, 0]);
            for (const v of vs(-1, vN0, 12).slice(0, -1))
                pushS(pfSurf(0, v, P));
            pushS(pfFacePt(dN * N[0][0], N[0][1], P));
            pushS(pfFacePt(dN * N[2][0], N[2][1], P));
            for (const v of vs(vN, 1, 12).slice(1)) {
                const r = pfProf(v, P), off = dN * mmLerp(P.stepX, P.stepEnd, mmSeg(v, vN, 1));
                pushS(pfSurf(Math.asin(mmClamp(off / Math.max(r, 0.05), -1, 1)), v, P));
            }
            pushS([dN * P.stepEnd, P.b * 1.6, 0]);
        }
        else {
            pushS([0, -P.b * 1.6, 0]);
            for (const v of vs(-1, 1, 24))
                pushS(pfSurf(Math.PI, v, P));
            pushS([0, P.b * 1.6, 0]);
        }
        const nose = N.map((q, i) => { const c = pfFacePt(dN * q[0], q[1], P); if (i === 1)
            c[2] += P.noseFwd; return ballXY(c[0], c[1], c[2]); });
        const noseOn = nose[0][2] > -0.12 * a;
        let outline = ballPts;
        if (noseOn) {
            const cc = flatXY(0, 0), tx = nose[1][0] - cc[0], ty = nose[1][1] - cc[1], ang = Math.atan2(ty, tx), tr = Math.hypot(tx, ty);
            const angD = (q) => Math.abs(((Math.atan2(q[1] - cc[1], q[0] - cc[0]) - ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
            let rMax = 0;
            for (const q of ballPts)
                if (angD(q) < 0.2)
                    rMax = Math.max(rMax, Math.hypot(q[0] - cc[0], q[1] - cc[1]));
            if (rMax > 0 && tr > rMax) {
                outline = ballPts.map(q => {
                    const k = Math.max(0, 1 - angD(q) / 0.34), qa = Math.atan2(q[1] - cc[1], q[0] - cc[0]);
                    const rr = Math.hypot(q[0] - cc[0], q[1] - cc[1]) + k * k * (tr - rMax) * 0.9;
                    return [cc[0] + Math.cos(qa) * rr, cc[1] + Math.sin(qa) * rr];
                });
            }
        }
        const bow = pfBowPts(P, bowWilt, ballXY);
        const bowBehind = bow.d < -0.12 * a;
        for (const A of arms)
            if (A.d < 0)
                drawArm(A);
        const legsSorted = legs.slice().sort((p, q) => p.d - q.d);
        for (const L of legsSorted)
            if (tk !== null || legMode !== 'sit' || L.d < 0)
                drawLeg(L);
        if (bowBehind)
            pfBowDraw(g, bow, lw, amp, bk);
        const [cL, cR] = mmPair(yaw, MM.pfRed, MM.pfBlue);
        mmSplit(g, outline, seamPts, cL, cR, { lw: 0, amp, seed: 241 + seed, bk, seamLw: lwS });
        pfFace(g, C, P, { a, lw, lwE, lwM, amp, bk, t, seed, yaw, look, lid, mouth, dN, ballXY, outline, sx, sy, nose: noseOn ? nose : null });
        mmInk(g, outline, { lw, amp, seed: 241 + seed, bk });
        if (!bowBehind)
            pfBowDraw(g, bow, lw, amp, bk);
        for (const L of legsSorted)
            if (tk === null && legMode === 'sit' && L.d >= 0)
                drawLeg(L);
        if (tk !== null && tk > 0) {
            const fr = legsSorted.filter(L => L.fr);
            if (fr.length) {
                const cc = flatXY(0, 0), e = 2 * lw, big = outline.map(q => { const dx = q[0] - cc[0], dy = q[1] - cc[1], r = Math.hypot(dx, dy) || 1; return [q[0] + dx / r * e, q[1] + dy / r * e]; });
                let y0 = Infinity, y1 = -Infinity;
                for (const q of big) {
                    y0 = Math.min(y0, q[1]);
                    y1 = Math.max(y1, q[1]);
                }
                g.save();
                g.beginPath();
                big.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]));
                g.closePath();
                g.clip();
                const lift = (y1 - y0) * tk;
                g.beginPath();
                g.rect(-1e5, -1e5, 2e5, 2e5);
                big.forEach((q, i) => i ? g.lineTo(q[0], q[1] - lift) : g.moveTo(q[0], q[1] - lift));
                g.closePath();
                g.clip('evenodd');
                for (const L of fr)
                    drawLeg(L);
                g.restore();
            }
        }
        for (const A of arms)
            if (A.d >= 0)
                drawArm(A);
        g.restore();
        const top = Math.min(bow.tipY, yc - P.b * sy * a);
        const cosL = Math.cos(C.lean || 0), sinL = Math.sin(C.lean || 0);
        return { a, top: C.y + top, ballX: C.x - yc * sinL, ballY: C.y + yc * cosL };
    }
    function pfTuckLegs(S, T, k, dy, a, legXY) {
        const L5 = (p) => p.length === 5 ? p : [p[0], [mmLerp(p[0][0], p[1][0], 0.6), mmLerp(p[0][1], p[1][1], 0.6)], p[1], [mmLerp(p[1][0], p[2][0], 0.4), mmLerp(p[1][1], p[2][1], 0.4)], p[2]];
        const nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
        const lp = (p, q) => p.map((x, i) => mmLerp(x, q[i], k));
        const inOf = (L, A) => L.inB ? [L.inB[0], L.inB[1]] : legXY(A[0] + L.bootD[0] * 0.15, A[1] + L.bootD[1] * 0.15, A[2] + L.bootD[2] * 0.15);
        return S.map((s, i) => {
            const t = T[i], tA = [t.bootA[0], t.bootA[1] + dy / a, t.bootA[2]], tp = L5(t.pts).map(q => [q[0], q[1] + dy]), sp = L5(s.pts);
            const tIn = t.inB ? [t.inB[0], t.inB[1] + dy] : inOf(t, tA);
            return { s: s.s, out: s.out, pts: sp.map((q, j) => lp(q, tp[j])), bootA: lp(s.bootA, tA), bootD: k > 0 ? nrm(lp(s.bootD, t.bootD)) : s.bootD,
                bootT: k > 0 ? nrm(lp(s.bootT, t.bootT)) : s.bootT, d: mmLerp(s.d, t.d, k), shear: mmLerp(s.shear || 0, t.shear || 0, k),
                inB: s.inB || k > 0 ? lp(inOf(s, s.bootA), tIn) : null, fr: t.d >= 0 };
        });
    }
    function pfBowPts(P, wilt, ballXY) {
        const s = P.bowS, K = P.bowK, T2 = P.bowT / 2;
        const r0 = P.bowRot || 0, c0 = Math.cos(r0), s0 = Math.sin(r0);
        const tf = Math.tan(P.bowFace || 0);
        const at = (q, z) => {
            const ex = (q[0] - K[0]) * s, ey = (q[1] - K[1]) * s, dx = ex * c0 - ey * s0, dy = ex * s0 + ey * c0;
            const an = wilt * (dx >= 0 ? 1 : -1), c = Math.cos(an), sn = Math.sin(an);
            const u = dx * c - dy * sn, v = dx * sn + dy * c;
            return ballXY(K[0] + u, K[1] + v, z * s - u * tf);
        };
        const wing = (tip, cor) => {
            const mid = [(tip[0] + cor[0]) / 2, (tip[1] + cor[1]) / 2];
            const Q = [at(K, T2 * 0.25), at(K, -T2 * 0.25), at(tip, 0), at(cor, 0), at(mid, T2), at(mid, -T2)];
            return { hull: pfHull(Q.map(q => [q[0], q[1]])), d: (Q[4][2] + Q[5][2] + Q[2][2]) / 3, tipY: Q[2][1] };
        };
        const k = ballXY(K[0], K[1], 0), wBlue = wing(P.bowBt, P.bowBc), wRed = wing(P.bowRt, P.bowRc);
        return { k, wBlue, wRed, d: k[2], tipY: Math.min(wBlue.tipY, wRed.tipY, k[1]) };
    }
    function pfBowDraw(g, B, lw, amp, bk) {
        const w = [[B.wBlue, MM.pfBowIn, 251], [B.wRed, MM.pfBowOut, 252]].sort((p, q) => p[0].d - q[0].d);
        for (const [W, col, sd] of w)
            mmInk(g, W.hull, { fill: col, lw, amp: amp * 0.5, seed: sd, bk, poly: true });
        mmDot(g, B.k[0], B.k[1], lw * 0.9, MM.ink);
    }
    function pfBoot(g, L, a, lwB, amp, bk, legXY, P, yaw) {
        if (L.bootD[1] < 0.99)
            return pfBoot3(g, L, a, lwB, amp, bk, legXY, P);
        const T = L.bootT, f = T[0] * Math.cos(yaw) + T[2] * Math.sin(yaw), s = f < 0 ? -1 : 1, fa = Math.abs(f);
        const k = fa / Math.sin(P.splay), ws = P.bootOut / 2, flare = 0.3 * ws * (1 - fa);
        const A = legXY(L.bootA[0], L.bootA[1], L.bootA[2]), ax = A[0], gy = A[1] + P.bootTop * a;
        const Q = [[-s * ws, P.bootTop], [s * ws, P.bootTop]];
        for (const [u, v] of P.foot) {
            const x = u >= ws ? ws + (u - ws) * k + flare : u <= -ws ? -ws - flare : u;
            Q.push([s * x, v]);
        }
        const cx = 0, cyv = P.bootTop * 0.45, ins = lwB / a;
        const R = Q.map(([x, v]) => {
            const dx = x - cx, dv = v - cyv, n = Math.hypot(dx * 0.9, dv * 0.35) || 1;
            return [ax + (x - Math.sign(dx) * Math.min(ins, Math.abs(dx)) * Math.abs(dx * 0.9) / n) * a, gy - (v - Math.sign(dv) * Math.min(ins, Math.abs(dv)) * Math.abs(dv * 0.35) / n) * a];
        });
        R[0][1] = gy - (P.bootTop - ins) * a;
        R[1][1] = R[0][1];
        for (let i = 2; i < R.length; i++)
            if (Q[i][1] <= 0.001)
                R[i][1] = gy - ins * a;
        R[0][0] = ax + (-s * (ws - ins)) * a;
        R[1][0] = ax + s * (ws - ins) * a;
        R[R.length - 1][0] = ax - s * (ws + flare - ins) * a;
        const shr = L.shear || 0;
        if (shr)
            for (let i = 0; i < R.length; i++)
                R[i][0] += shr * mmC01((gy - R[i][1]) / (P.bootTop * a));
        const W = mmWob(R, 221 + (L.s === 'R' ? 1 : 2), amp * 0.6, bk);
        g.save();
        g.lineJoin = 'round';
        g.beginPath();
        mmTrace(g, W, true, true);
        g.strokeStyle = MM.ink;
        g.lineWidth = 2 * lwB;
        g.stroke();
        g.fillStyle = MM.pfYellow;
        g.fill();
        g.restore();
    }
    function pfBoot3(g, L, a, lwB, amp, bk, legXY, P) {
        const A = L.bootA, D = L.bootD, T = L.bootT;
        const S = [D[1] * T[2] - D[2] * T[1], D[2] * T[0] - D[0] * T[2], D[0] * T[1] - D[1] * T[0]];
        const ht = P.bootTop;
        const at = (u, v, w) => { const k = ht - v; return legXY(A[0] + D[0] * k + T[0] * u + S[0] * w, A[1] + D[1] * k + T[1] * u + S[1] * w, A[2] + D[2] * k + T[2] * u + S[2] * w); };
        const wo = P.bootOut / 2, lwa = lwB / a;
        const top = at(0, ht, 0), bot = at(0, 0.3, 0);
        const wy = (wo - lwa) * 2 * a;
        const Q = [];
        for (const [u, v] of P.foot) {
            const wq = (u > 0.3 ? 0.45 : 1) * (wo - lwa);
            for (const w of [-wq, wq]) {
                const q = at(u > 0.2 ? u - lwa : u < -0.1 ? u + lwa : u, Math.max(v, 0) + lwa * (v < 0.05 ? 1 : 0.3), w);
                Q.push([q[0], q[1]]);
            }
        }
        for (const w of [-(wo - lwa), wo - lwa]) {
            const q = at(0, 0.45, w);
            Q.push([q[0], q[1]]);
        }
        const foot = mmWob(pfHull(Q), 221 + (L.s === 'R' ? 1 : 2), amp * 0.6, bk);
        const sh = mmWob([[top[0], top[1]], [bot[0], bot[1]]], 225 + (L.s === 'R' ? 1 : 2), amp * 0.6, bk);
        g.save();
        g.lineJoin = 'round';
        g.strokeStyle = MM.ink;
        g.lineCap = 'butt';
        g.lineWidth = wy + 2 * lwB;
        g.beginPath();
        g.moveTo(sh[0][0], sh[0][1]);
        g.lineTo(sh[1][0], sh[1][1]);
        g.stroke();
        g.beginPath();
        mmTrace(g, foot, true, true);
        g.lineWidth = 2 * lwB;
        g.stroke();
        g.strokeStyle = MM.pfYellow;
        g.fillStyle = MM.pfYellow;
        const k = Math.min(0.9, lwB / (Math.hypot(sh[1][0] - sh[0][0], sh[1][1] - sh[0][1]) || 1));
        g.lineWidth = wy;
        g.beginPath();
        g.moveTo(mmLerp(sh[0][0], sh[1][0], k), mmLerp(sh[0][1], sh[1][1], k));
        g.lineTo(sh[1][0], sh[1][1]);
        g.stroke();
        g.beginPath();
        mmTrace(g, foot, true, true);
        g.fill();
        g.restore();
    }
    function pfFace(g, C, P, F) {
        const { a, lwE, lwM, amp, bk, t, seed, yaw, look, lid, mouth, dN, ballXY, outline, nose } = F;
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor((t + seed * 1.3) / 3.9);
            const bt = bi * 3.9 + mmH2(bi, 29 + seed) * 2.6 - seed * 1.3;
            blink = (t >= bt && t < bt + 0.12) ? 1 : 0;
        }
        else
            blink = C.blink;
        g.save();
        g.beginPath();
        mmTrace(g, outline, true);
        g.clip();
        for (const [side, out] of [['R', -1], ['L', 1]]) {
            const r0 = pfProf(P.eyeV, P), phi = Math.asin(mmClamp(out * P.eyeX / r0, -1, 1));
            const c = pfSurf(phi, P.eyeV, P), E = ballXY(c[0], c[1], c[2]);
            const vis = Math.cos(phi + yaw), vis0 = Math.cos(phi);
            if (E[2] < 0.02 * a || vis < 0.12)
                continue;
            const Rp = P.eyeR * a + lwE / 2;
            const rx = Rp * Math.min(1, Math.max(0.22, Math.pow(vis / vis0, 0.8))) * F.sx, ry = Rp * F.sy;
            const Pe = mmCirclePts(E[0], E[1], rx, ry, 18, 0, 0.015, 261 + (side === 'R' ? 1 : 2));
            mmInk(g, Pe, { fill: MM.pfWhite, amp: amp * 0.4, seed: 263, bk });
            const L = mmC01(Math.max(lid, blink));
            if (L < 0.85) {
                const px = E[0] + look[0] * P.eyeR * a * Math.max(0.3, vis) + Math.sin(yaw) * rx * 0.2, py = E[1] + look[1] * P.eyeR * a * F.sy;
                mmDot(g, px, py, P.pupR * a * Math.sqrt(F.sx * F.sy), MM.ink);
            }
            if (L > 0.02) {
                const ly = E[1] - ry + 2 * ry * L;
                g.save();
                g.beginPath();
                mmTrace(g, Pe, true);
                g.clip();
                g.fillStyle = side === 'R' ? MM.pfRed : MM.pfBlue;
                g.fillRect(E[0] - rx * 1.4, E[1] - ry * 1.4, rx * 2.8, ly - (E[1] - ry * 1.4));
                g.beginPath();
                g.moveTo(E[0] - rx * 1.3, ly);
                g.lineTo(E[0] + rx * 1.3, ly);
                g.lineWidth = lwE;
                g.strokeStyle = MM.ink;
                g.stroke();
                g.restore();
            }
            mmInk(g, Pe, { lw: lwE, amp: amp * 0.4, seed: 263, bk });
        }
        if (nose)
            mmInk(g, nose.map(q => [q[0], q[1]]), { fill: MM.ink, lw: lwM * 0.35, amp: amp * 0.3, seed: 265, bk, poly: true });
        const vm = P.mouthV / P.b;
        const off = dN * mmLerp(P.stepX, P.stepEnd, mmSeg(vm, P.nose[2][1] / P.b, 1));
        const mp = (q, flip) => { const c = pfFacePt(off + dN * q[0], P.mouthV + (flip ? -q[1] + 0.03 : q[1]), P); return ballXY(c[0], c[1], c[2]); };
        const Mc = mp([0, 0]);
        if (Mc[2] > -0.08 * a) {
            if (mouth === 'o') {
                mmInk(g, mmCirclePts(Mc[0], Mc[1] + 0.02 * a, 0.12 * a * Math.max(0.35, Math.cos(yaw)), 0.1 * a, 12, 0, 0.03, 271), { fill: MM.mouth, lw: lwM, amp: amp * 0.4, seed: 272, bk });
            }
            else if (mouth === 'line') {
                const q0 = mp([-0.12, 0]), q1 = mp([0.12, 0]);
                mmInk(g, [[q0[0], q0[1]], [q1[0], q1[1]]], { closed: false, lw: lwM, amp: amp * 0.4, seed: 273, bk });
            }
            else {
                mmInk(g, P.mouth.map(q => { const r = mp(q, mouth === 'frown'); return [r[0], r[1]]; }), { closed: false, lw: lwM, amp: amp * 0.4, seed: 274, bk, poly: true });
            }
        }
        g.restore();
    }
    Object.assign(MM, {
        leoFaceR: '#6092DB',
        leoFaceL: '#D85068',
        leoHatR: '#D85068',
        leoHatL: '#6092DB',
        leoBrim: '#FFFD56',
        leoUnder: '#9FAFB4',
        leoHairR: '#DB60B1',
        leoHairL: '#91AFDA',
        leoGrey: '#9FAFB4',
        leoShoeR: '#D85068',
        leoShoeL: '#6092DB',
        leoWhite: '#FFFFFF',
        leoButton: '#FFFD56',
        leoApron: '#5E9C4C',
        leoApronDk: '#4A8240'
    });
    const LEO = {
        H: 4.07,
        REL: 1.48,
        b: 1.0, nTop: 2, nBot: 2,
        cy: 2.885,
        lwK: 0.0096,
        wob: 0.010,
        kEye: 1.9, kSeam: 0.6, kMouth: 1.0, kLimb: 0.85,
        eyeX: 0.40, eyeV: -0.155, eyeR: 0.235, pupR: 0.05, look: [0, -0.06],
        noseV0: 0.13, noseV1: 0.27, noseW: 0.085, noseFwd: 0.11,
        mouthV: 0.51, mouthW: 0.215, mouthT: 0.095, mouthCurve: 0.035,
        bandV: -0.62, bandR: 0.765,
        crownH: 0.50, topR: 0.60,
        arch: 0.13, topArch: 0.07,
        brimR: 1.26, brimDrop: 0.44,
        rimT: 0.07, rimTs: 0.07,
        underY: 0.66,
        btnV: 0.80, btnR: 0.085,
        hairTop: -0.15, hairTopBack: -0.70, hairBot: 1.705, hairR0: 1.05, hairR1: 1.2, hairPhi0: 1.40, jag: 0.11,
        legX: 0.18, legW: 0.165, legWBot: 0.27, bell: 0.62, hipIn: 0.30,
        shoeH: 0.19, shoeL: 0.42, splay: 0.75,
        bootTop: 0.36, bootOut: 0.20, bootSplay: 0.87, bootFu: 0.69, bootFv: 0.38,
        stX: 0.165, stV: 0.375, stL: 0.095, stT: 0.042, stTilt: 0.55,
        apShX: 1.0, apShV: -0.06, apTopV: 0.66, apPhi: 0.52, apBot: 1.62, apFlare: 0.06, apStrap: 0.085,
        armPhi: 1.28, armV: 0.32, upper: 0.74, fore: 0.70, armW: 0.115, handU: 0.44,
    };
    const LEO_ARMS = {
        rest: { R: [-1.20, 1.18, 0.18, {}], L: [1.20, 1.18, 0.18, {}] },
        limp: { R: [-1.08, 1.40, 0.02, { mask: 'open' }], L: [1.08, 1.40, 0.02, { mask: 'open' }] },
        talk: { R: [-1.62, 0.45, 0.75, { mask: 'open' }], L: [1.20, 1.15, 0.22, {}] },
        explain: { R: [-1.30, 0.55, 0.95, { mask: 'open' }], L: [1.30, 0.55, 0.95, { mask: 'open' }] },
        shrug: { R: [-1.62, 0.20, 0.45, { mask: 'open' }], L: [1.62, 0.20, 0.45, { mask: 'open' }] },
        wave: { R: [-1.20, 1.18, 0.18, {}], L: [1.55, -0.72, 0.35, { mask: 'open', wave: 1 }] },
        hold: { R: [-0.40, 1.02, 1.12, { mask: 'hold' }], L: [0.40, 1.02, 1.12, { mask: 'hold' }] },
        point: { R: [-1.20, 1.18, 0.18, {}], L: [1.45, 0.10, 1.10, { mask: 'point' }] },
        smash: { R: [-0.25, -0.35, 1.25, { mask: 'fist' }], L: [1.20, 1.15, 0.22, {}] },
        yawn: { R: [-1.45, -0.45, 0.25, { mask: 'fist' }], L: [1.45, -0.45, 0.25, { mask: 'fist' }] },
    };
    function leoTune(C) { return C.tune ? Object.assign({}, LEO, C.tune) : LEO; }
    function leoMouthSpec(m) {
        if (!m)
            return { shape: 'smile', open: 0 };
        if (typeof m === 'string')
            return { shape: m, open: m === 'open' || m === 'talk' ? 0.5 : m === 'grin' ? 0.55 : 0 };
        return { shape: m.shape || 'smile', open: m.open === undefined ? (m.shape === 'grin' ? 0.55 : 0.5) : m.open };
    }
    function leoDraw(g, C) {
        const P = leoTune(C);
        const h = C.h || 400, a = h / P.H, t = C.t || 0, seed = C.seed | 0;
        const bk = mmBoil(t) + seed * 19 + 3;
        const lw = Math.max(1.4, P.lwK * h / P.REL) * (C.lw || 1), amp = Math.max(0.3, a * P.wob) * (C.wob === undefined ? 1 : C.wob);
        const lwL = lw * P.kLimb, lwE = lw * P.kEye, lwS = lw * P.kSeam, lwM = lw * P.kMouth;
        const yaw = C.yaw || 0, pose = C.pose || 'stand';
        const cyw = Math.cos(yaw), syw = Math.sin(yaw), front = cyw >= 0;
        let sink = C.sink || 0, lift = C.lift || 0, pitch = C.nod || 0, tilt = C.tilt || 0;
        let look = C.look || P.look, lid = C.lid || 0, mouth = leoMouthSpec(C.mouth), armSet = C.arms || 'rest';
        const breath = C.breath || 0;
        let tuck = null;
        if (pose === 'sleep') {
            tuck = C.tuck || 'R';
            sink += 0.04;
            pitch += 0.12;
            tilt += (tuck === 'R' ? 1 : -1) * 0.06;
            if (!C.arms)
                armSet = 'limp';
            if (!C.mouth)
                mouth = { shape: 'o', open: 0.35 + 0.4 * breath };
            if (!C.look)
                look = [0, 0.02];
        }
        const sqz = 1 + 0.035 * breath;
        const sy = sqz * (C.sy || 1), sx = (1 + 0.03 * breath) * (C.sx || 1);
        const sitting = pose === 'sit';
        const bottomUp = sitting ? (C.seat || 0) + lw / (2 * a) : (P.cy - P.b) + lift - sink;
        const yc = -(bottomUp + P.b * sy) * a;
        const cp = Math.cos(pitch), sp = Math.sin(pitch), ct = Math.cos(tilt), st = Math.sin(tilt);
        const ballXY = (X, Y, Z) => {
            const Y1 = Y * cp + Z * sp, Z1 = -Y * sp + Z * cp;
            const x = X * cyw + Z1 * syw, d = -X * syw + Z1 * cyw;
            const xs = x * sx, ys = Y1 * sy;
            return [(xs * ct - ys * st) * a, yc + (xs * st + ys * ct) * a, d * a];
        };
        const psi = pitch * syw, cps = Math.cos(psi), sps = Math.sin(psi);
        const flatXY = (x, y) => {
            const x1 = x * cps - y * sps, y1 = x * sps + y * cps, xs = x1 * sx, ys = y1 * sy;
            return [(xs * ct - ys * st) * a, yc + (xs * st + ys * ct) * a];
        };
        const legXY = (X, Y, Z) => [(X * cyw + Z * syw) * a, Y * a, (-X * syw + Z * cyw) * a];
        const surf = (phi, v, out) => pfSurf(phi, v, P, out);
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        const hatOn = !C.hatOff;
        const hb = ballXY(0, P.bandV, 0);
        const hatL = (x, y) => { const xs = x * sx, ys = y * sy; return [hb[0] + (xs * ct - ys * st) * a, hb[1] + (xs * st + ys * ct) * a]; };
        const Ri = P.bandR, Ro = P.brimR, Rt = P.topR;
        const bandY = (x) => -P.arch * Math.sqrt(Math.max(0, 1 - (x / Ri) * (x / Ri)));
        const topY = (x) => -P.crownH - P.topArch * Math.sqrt(Math.max(0, 1 - (x / Rt) * (x / Rt)));
        const rimUp = (x) => { const ax = Math.abs(x); return ax <= Ri ? bandY(x) : P.brimDrop * Math.pow((ax - Ri) / (Ro - Ri), 1.35); };
        const rimT = (x) => { const ax = Math.abs(x) / Ro; return (P.rimT + P.rimTs * ax * ax) * (1 - mmSmooth(mmSeg(ax, 0.9, 1.0)) * 0.85); };
        const brimEdges = () => {
            const up = [], lo = [], n = 30;
            for (let i = 0; i <= n; i++) {
                const x = mmLerp(-Ro, Ro, i / n);
                up.push([x, rimUp(x)]);
                lo.push([x, rimUp(x) + rimT(x)]);
            }
            return { up, lo };
        };
        if (hatOn) {
            const E = brimEdges();
            for (const side of [-1, 1]) {
                const pts = E.lo.filter(q => side * q[0] >= Ri * 0.75);
                if (side < 0)
                    pts.reverse();
                const w = pts.concat([[side * Ro * 0.93, P.underY], [side * Ri * 0.75, P.underY]]).map(q => hatL(q[0], q[1]));
                mmInk(g, w, { fill: MM.leoUnder, lw: lw * 0.9, amp: amp * 0.5, seed: 601 + (side < 0 ? 0 : 1), bk, poly: false });
            }
        }
        const hairPatches = [];
        const jagF = (side, u) => {
            const n = side < 0 ? 5 : 3, k = side < 0 ? 1 : 0.55;
            const s = (u * n) % 1;
            return P.jag * k * (s < 0.5 ? s * 2 : (1 - s) * 2) * (1 + 0.35 * mmSN1(Math.floor(u * n) * 1.7, side < 0 ? 31 : 37));
        };
        const hairPt = (side, ph, Yr) => {
            const back = mmSmooth(mmSeg(ph, 2.0, 2.7));
            const yT = mmLerp(P.hairTop, P.hairTopBack, back);
            const u = (ph - P.hairPhi0) / (Math.PI - P.hairPhi0);
            const yB = P.hairBot + jagF(side, u);
            const Y = mmLerp(yT, yB, Yr);
            const v = Y / P.b, rBall = Math.abs(v) < 1 ? pfProf(v, P) : 0;
            const r = Math.max(mmLerp(P.hairR0, P.hairR1, mmC01((Y - P.hairTop) / (P.hairBot - P.hairTop))), rBall + 0.05);
            return ballXY(side * r * Math.sin(ph), Y, r * Math.cos(ph));
        };
        for (const side of [-1, 1]) {
            const cuts = [P.hairPhi0, Math.PI];
            for (const lim of [Math.PI / 2, -Math.PI / 2]) {
                for (let k = -2; k <= 2; k++) {
                    const ph = side * (lim - yaw + k * 2 * Math.PI);
                    if (ph > P.hairPhi0 + 1e-3 && ph < Math.PI - 1e-3)
                        cuts.push(ph);
                }
            }
            cuts.sort((p, q) => p - q);
            for (let c = 0; c < cuts.length - 1; c++) {
                const p0 = cuts[c], p1 = cuts[c + 1];
                if (p1 - p0 < 1e-3)
                    continue;
                const pm = (p0 + p1) / 2, near = Math.cos(side * pm + yaw) > 0;
                const n = Math.max(3, Math.ceil((p1 - p0) / 0.12)), top = [], bot = [], eL = [], eR = [];
                for (let i = 0; i <= n; i++) {
                    const ph = mmLerp(p0, p1, i / n);
                    top.push(hairPt(side, ph, 0));
                    bot.push(hairPt(side, ph, 1));
                }
                for (let j = 1; j < 6; j++) {
                    eR.push(hairPt(side, p1, j / 6));
                    eL.push(hairPt(side, p0, 1 - j / 6));
                }
                const poly = top.concat(eR, bot.slice().reverse(), eL).map(q => [q[0], q[1]]);
                hairPatches.push({ side, near, poly, d: hairPt(side, pm, 0.5)[2] });
            }
        }
        const drawHair = (H) => mmInk(g, H.poly, { fill: H.side < 0 ? MM.leoHairR : MM.leoHairL, lw: lw * 0.9, amp: amp * 0.6, seed: 611 + (H.side < 0 ? 0 : 1), bk, poly: false });
        hairPatches.sort((p, q) => p.d - q.d);
        for (const H of hairPatches)
            if (!H.near)
                drawHair(H);
        const AS = typeof armSet === 'string' ? (LEO_ARMS[armSet] || LEO_ARMS.rest) : armSet;
        const arms = [];
        for (const s of ['R', 'L']) {
            const out = s === 'R' ? -1 : 1, tg = AS[s] || LEO_ARMS.rest[s], o = tg[3] || {};
            const S = surf(out * P.armPhi, P.armV, 0.96);
            let H = [tg[0], tg[1], tg[2]];
            if (o.wave)
                H = [H[0] + 0.18 * Math.sin(t * 9), H[1], H[2]];
            const pole = [out * 0.7, 0.3, -1];
            const k = mmIK(S, H, P.upper, P.fore, pole);
            const pS = ballXY(S[0], S[1], S[2]), pE = ballXY(k.E[0], k.E[1], k.E[2]), pH = ballXY(k.H[0], k.H[1], k.H[2]);
            const hf = mmHandFrame(k.E, k.H, out, s), pv = (v) => { const q = mmProj(v[0], v[2], yaw); return [q[0], v[1], q[1]]; };
            arms.push({ s, o, d: pS[2] * 0.5 + pH[2] * 0.5, root: pS[2] < -0.05 * a && pH[2] < 0.45 * a ? pS[2] : Math.max(pS[2], 0), pts: [[pS[0], pS[1]], [pE[0], pE[1]], [pH[0], pH[1]]], frame: { F: pv(hf.F), S: pv(hf.S), N: pv(hf.N) } });
        }
        const wArm = P.armW * a;
        const drawArm = (A) => {
            mmTube(g, A.pts, wArm, MM.leoGrey, lwL, { amp: amp * 0.8, seed: 621 + (A.s === 'R' ? 1 : 2), bk });
            const [p, q] = [A.pts[1], A.pts[2]], ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
            mmHand(g, q[0], q[1], ang, P.handU * a, MM.leoGrey, lwL * 0.95, { toon: 0.85, spread: 0.8, flip: A.s === 'R', frame: A.frame, mask: A.o.mask, fist: A.o.fist || 0,
                held: C.inHand ? (gg) => C.inHand(gg, A.s, q, ang, P.handU * a, A.d) : undefined });
        };
        for (const A of arms)
            if (A.root < -0.05 * a)
                drawArm(A);
        const slip = !!C.slippers;
        const PB = { splay: P.bootSplay, bootOut: P.bootOut, bootTop: P.bootTop, foot: PF.foot.map(([u, v]) => [u * P.bootFu, v * P.bootFv]) };
        const bt = slip ? 0 : P.bootTop;
        const legs = [];
        const hipY = -(bottomUp + P.b * sy - (P.b - P.hipIn) * sy);
        const Lfull = (P.cy - P.b) + P.hipIn - bt;
        let standKnee = null;
        const order = tuck === 'R' ? [['L', 1], ['R', -1]] : [['R', -1], ['L', 1]];
        for (const [s, out] of order) {
            const X = out * P.legX * sx;
            const hip = [X, hipY, 0];
            let ank, pole = [0, -0.1, 1];
            if (sitting) {
                const seat = C.seat || 0;
                ank = [X * 1.2, -Math.max(bt, seat - Lfull * 0.92), Math.min(1.1, Lfull * 0.55)];
            }
            else if (tuck === s) {
                const K = standKnee || [0, -Lfull * 0.5 - bt, 0];
                ank = [K[0] + out * (P.bootTop + 0.10), K[1] + 0.30, K[2] + 0.18];
                pole = [out * 1.0, -1.0, 0.2];
            }
            else {
                const ft = C.feet ? (C.feet[s] || [0, 0, 0]) : [0, 0, 0];
                const under = tuck ? -P.legX * 0.85 : 0;
                ank = [out * (P.legX + under + ft[0]), -bt - ft[1], ft[2]];
            }
            const kk = mmIK(hip, ank, Lfull * 0.5, Lfull * 0.5, pole);
            if (!tuck || tuck !== s)
                standKnee = kk.E;
            legs.push({ s, out, hip, knee: kk.E, ank: kk.H, d: legXY(hip[0], 0, 0.15)[2] + (tuck === s ? 0.12 * a : 0), tucked: tuck === s });
        }
        const drawLeg = (L) => {
            const P3 = [L.hip, L.knee, L.ank], pts = [];
            for (let i = 0; i <= 12; i++) {
                const u = i / 12, seg = u < 0.5 ? 0 : 1, k = u < 0.5 ? u * 2 : (u - 0.5) * 2;
                const A = P3[seg], B = P3[seg + 1];
                pts.push([mmLerp(A[0], B[0], k), mmLerp(A[1], B[1], k), mmLerp(A[2], B[2], k), u]);
            }
            if (!slip) {
                const A = L.knee, B = L.ank, dl = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]) || 1;
                pts.push([B[0] + (B[0] - A[0]) / dl * 0.12, B[1] + (B[1] - A[1]) / dl * 0.12, B[2] + (B[2] - A[2]) / dl * 0.12, 1]);
            }
            const scr = pts.map(q => { const r = legXY(q[0], q[1], q[2]); return [r[0], r[1], q[3]]; });
            const Lp = [], Rp = [];
            for (let i = 0; i < scr.length; i++) {
                const p = scr[Math.max(0, i - 1)], q = scr[Math.min(scr.length - 1, i + 1)];
                let tx = q[0] - p[0], ty = q[1] - p[1];
                const tl = Math.hypot(tx, ty) || 1;
                tx /= tl;
                ty /= tl;
                const u = scr[i][2], w = (P.legW + (slip ? (P.legWBot - P.legW) * mmSmooth(mmSeg(u, P.bell, 1)) : 0)) * a / 2 - lwL / 2;
                Lp.push([scr[i][0] - ty * w, scr[i][1] + tx * w]);
                Rp.push([scr[i][0] + ty * w, scr[i][1] - tx * w]);
            }
            mmInk(g, Lp.concat(Rp.reverse()), { fill: MM.leoGrey, lw: lwL, amp: amp * 0.6, seed: 631 + (L.s === 'R' ? 1 : 2), bk, poly: false });
            if (!slip) {
                let D = [0, 1, 0], T = [L.out * Math.sin(P.bootSplay), 0, Math.cos(P.bootSplay)];
                if (L.tucked || sitting) {
                    const A = L.knee, B = L.ank;
                    let dv = [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
                    const dl = Math.hypot(dv[0], dv[1], dv[2]) || 1;
                    D = dv.map(v => v / dl);
                    let T0 = L.tucked ? [0, 0.15, 1] : [L.out * 0.4, -0.2, 0.9];
                    const k = T0[0] * D[0] + T0[1] * D[1] + T0[2] * D[2];
                    T = [T0[0] - k * D[0], T0[1] - k * D[1], T0[2] - k * D[2]];
                    const tl = Math.hypot(T[0], T[1], T[2]) || 1;
                    T = T.map(v => v / tl);
                    if (sitting && D[1] > 0.99) {
                        D = [0, 1, 0];
                        T = [L.out * Math.sin(P.bootSplay), 0, Math.cos(P.bootSplay)];
                    }
                }
                pfBoot(g, { s: L.s, bootA: L.ank, bootD: D, bootT: T, shear: 0, inB: null }, a, lwL, amp, bk, legXY, PB, yaw);
                return;
            }
            const A = L.ank, toe = [L.out * Math.sin(P.splay), 0, Math.cos(P.splay)];
            const dir = L.tucked ? [L.out * 0.3, 0.6, 0.75] : toe;
            const ss = P.shoeL, hh = P.shoeH;
            const Q = [[-0.1, 0], [0.05, -hh], [0.30, -hh * 0.7], [ss, -hh * 0.08], [ss * 0.85, 0], [-0.16, 0.0]];
            const sh = Q.map(([u, v]) => legXY(A[0] + dir[0] * u, A[1] + v, A[2] + dir[2] * u)).map(q => [q[0], q[1]]);
            const cx = sh.reduce((s, q) => s + q[0], 0) / sh.length;
            const across = (P.legWBot * 0.5) * a * Math.abs(Math.cos(Math.atan2(dir[0], dir[2]) + yaw));
            const S2 = sh.map(q => [q[0] + Math.sign(q[0] - cx) * across * 0.25, q[1]]);
            mmInk(g, pfHull(S2.concat(sh)), { fill: L.s === 'R' ? MM.leoShoeR : MM.leoShoeL, lw: lwL, amp: amp * 0.5, seed: 641 + (L.s === 'R' ? 1 : 2), bk, poly: false });
        };
        legs.sort((p, q) => p.d - q.d);
        for (const L of legs)
            drawLeg(L);
        const ballPts = pfBallPts(36, P).map(q => flatXY(q[0], q[1]));
        const dN = yaw < -0.2 ? -1 : yaw > -0.04 ? 1 : mmLerp(-1, 1, (yaw + 0.2) / 0.16);
        const seam = [];
        const pushF = (x, y, fwd) => { const c = pfFacePt(x, y, P); if (fwd) {
            c[2] += fwd;
        } const r = ballXY(c[0], c[1], c[2]); seam.push([r[0], r[1]]); };
        if (front) {
            {
                const r = ballXY(0, -P.b * 1.6, 0);
                seam.push([r[0], r[1]]);
            }
            for (let i = 0; i <= 10; i++)
                pushF(0, mmLerp(-0.995, P.noseV0, i / 10) * P.b);
            for (let i = 1; i < 8; i++) {
                const u = i / 8;
                pushF(dN * P.noseW * Math.sin(u * Math.PI) * (1 + 0.25 * u), mmLerp(P.noseV0, P.noseV1, u) * P.b, P.noseFwd * Math.sin(u * Math.PI));
            }
            for (let i = 0; i <= 10; i++)
                pushF(0, mmLerp(P.noseV1, 0.995, i / 10) * P.b);
            {
                const r = ballXY(0, P.b * 1.6, 0);
                seam.push([r[0], r[1]]);
            }
        }
        else {
            {
                const r = ballXY(0, -P.b * 1.6, 0);
                seam.push([r[0], r[1]]);
            }
            for (let i = 0; i <= 20; i++) {
                const v = mmLerp(-1, 1, i / 20), c = pfSurf(Math.PI, v, P);
                const r = ballXY(c[0], c[1], c[2]);
                seam.push([r[0], r[1]]);
            }
            {
                const r = ballXY(0, P.b * 1.6, 0);
                seam.push([r[0], r[1]]);
            }
        }
        let outline = ballPts;
        if (front) {
            const nt = pfFacePt(dN * P.noseW * 1.1, (P.noseV0 + P.noseV1) / 2 * P.b, P);
            nt[2] += P.noseFwd;
            const tip = ballXY(nt[0], nt[1], nt[2]);
            if (tip[2] > -0.1 * a) {
                const cc = flatXY(0, 0), tx = tip[0] - cc[0], ty = tip[1] - cc[1], ang = Math.atan2(ty, tx), tr = Math.hypot(tx, ty);
                const angD = (q) => Math.abs(((Math.atan2(q[1] - cc[1], q[0] - cc[0]) - ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
                let rMax = 0;
                for (const q of ballPts)
                    if (angD(q) < 0.2)
                        rMax = Math.max(rMax, Math.hypot(q[0] - cc[0], q[1] - cc[1]));
                if (rMax > 0 && tr > rMax)
                    outline = ballPts.map(q => {
                        const k = Math.max(0, 1 - angD(q) / 0.22), qa = Math.atan2(q[1] - cc[1], q[0] - cc[0]);
                        const rr = Math.hypot(q[0] - cc[0], q[1] - cc[1]) + k * k * (tr - rMax);
                        return [cc[0] + Math.cos(qa) * rr, cc[1] + Math.sin(qa) * rr];
                    });
            }
        }
        const [cL, cR] = mmPair(yaw, MM.leoFaceR, MM.leoFaceL);
        mmSplit(g, outline, seam, cL, cR, { lw: 0, amp, seed: 651 + seed, bk, seamLw: lwS });
        const face = leoFace(g, C, P, { a, lw, lwE, lwM, amp, bk, t, seed, yaw, look, lid, mouth, ballXY, ballPts: outline, sx, sy, breath });
        mmInk(g, outline, { lw, amp, seed: 651 + seed, bk });
        const apronOn = C.apron !== false;
        if (apronOn)
            leoApron(g, P, { a, lw, amp, bk, ballXY, outline, yaw });
        for (const H of hairPatches)
            if (H.near)
                drawHair(H);
        for (const A of arms)
            if (A.root >= -0.05 * a)
                drawArm(A);
        let hatTop = yc - P.b * sy * a;
        if (hatOn) {
            const crown = [];
            for (let i = 0; i <= 16; i++) {
                const x = mmLerp(-Ri, Ri, i / 16);
                crown.push([x, bandY(x)]);
            }
            for (let i = 0; i <= 16; i++) {
                const x = mmLerp(Rt, -Rt, i / 16);
                crown.push([x, topY(x)]);
            }
            const hull = crown.map(q => hatL(q[0], q[1]));
            hatTop = Math.min(...hull.map(q => q[1]));
            const sg = Math.sin(mmSeamAng(yaw)), xT = Rt * sg, xB = Ri * sg;
            const sT = hatL(xT, topY(xT)), sB = hatL(xB, bandY(xB)), ex = [sT[0] - sB[0], sT[1] - sB[1]];
            const hseam = [[sT[0] + ex[0] * 3, sT[1] + ex[1] * 3], sT, sB, [sB[0] - ex[0] * 3, sB[1] - ex[1] * 3]];
            const [hL, hR] = mmPair(yaw, MM.leoHatR, MM.leoHatL);
            mmSplit(g, hull, hseam, hL, hR, { lw, amp: amp * 0.6, seed: 661, bk, seamLw: lwS });
            const vis = Math.cos(yaw);
            if (vis > 0.08) {
                const k = P.btnV, rr = mmLerp(Ri, Rt, k), xb = rr * Math.sin(yaw);
                const yb = mmLerp(bandY(Ri * Math.sin(yaw)), topY(Rt * Math.sin(yaw)), k), bc = hatL(xb, yb);
                const rx = P.btnR * a * Math.max(0.2, vis) * sx, ry = P.btnR * a * 0.85 * sy;
                mmInk(g, mmCirclePts(bc[0], bc[1], rx, ry, 14, 0, 0.02, 662), { fill: MM.leoButton, lw: lw * 0.8, amp: amp * 0.3, seed: 663, bk });
                const cq = [[bc[0] - rx * 0.1, bc[1] - ry * 0.45], [bc[0] + rx * 0.25, bc[1] - ry * 0.2], [bc[0] + rx * 0.1, bc[1] + ry * 0.1], [bc[0] - rx * 0.15, bc[1] + ry * 0.55]];
                mmInk(g, cq, { closed: false, lw: lw * 0.7, amp: amp * 0.2, seed: 664, bk });
            }
            const E = brimEdges();
            const band = E.up.concat(E.lo.slice().reverse()).map(q => hatL(q[0], q[1]));
            mmInk(g, band, { fill: MM.leoBrim, lw: lw * 0.9, amp: amp * 0.5, seed: 666, bk, poly: false });
        }
        g.restore();
        const cosL = Math.cos(C.lean || 0), sinL = Math.sin(C.lean || 0);
        const rot = (p) => [C.x + p[0] * cosL - p[1] * sinL, C.y + p[0] * sinL + p[1] * cosL];
        const bc = rot([0, yc]), mc = face.mouth ? rot(face.mouth) : bc;
        return { a, top: C.y + hatTop, ballX: bc[0], ballY: bc[1], mouthX: mc[0], mouthY: mc[1] };
    }
    function leoApron(g, P, F) {
        const { a, lw, amp, bk, ballXY, outline, yaw } = F;
        const sp = (phi, v, z) => { const c = pfSurf(phi, v, P); if (z !== undefined)
            c[2] = z; return ballXY(c[0], c[1], c[2]); };
        const cTop = pfSurf(P.apPhi, P.apTopV, P), zA = cTop[2] + 0.02, xA = cTop[0];
        const facing = ballXY(0, P.apTopV, zA)[2] > -0.15 * a;
        if (!facing)
            return;
        g.save();
        g.beginPath();
        mmTrace(g, outline, true);
        g.clip();
        for (const side of [-1, 1]) {
            const sh = Math.asin(mmClamp(P.apShX / Math.max(0.05, pfProf(P.apShV, P)), -1, 1)) * 0.92;
            const pts = [], n = 10;
            for (let i = 0; i <= n; i++) {
                const u = i / n, phi = side * mmLerp(sh, P.apPhi * 0.94, u), v = mmLerp(P.apShV, P.apTopV, u);
                const q = sp(phi, v);
                pts.push(q);
            }
            const vis = pts.filter(q => q[2] > -0.02 * a).map(q => [q[0], q[1]]);
            if (vis.length > 1)
                mmTube(g, vis, P.apStrap * a, MM.leoApron, lw * 0.8, { amp: amp * 0.4, seed: 721 + (side < 0 ? 0 : 1), bk });
        }
        g.restore();
        const top = [], n = 12;
        for (let i = 0; i <= n; i++)
            top.push(sp(mmLerp(-P.apPhi, P.apPhi, i / n), P.apTopV));
        const hemY = P.apBot, fl = P.apFlare;
        const R = ballXY(xA + fl, hemY, zA), L = ballXY(-xA - fl, hemY, zA), Rm = ballXY(xA + fl * 0.5, (P.apTopV + hemY) / 2, zA), Lm = ballXY(-xA - fl * 0.5, (P.apTopV + hemY) / 2, zA);
        const hem = [];
        for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            hem.push(ballXY(mmLerp(xA + fl, -xA - fl, u), hemY + 0.025 * Math.sin(u * Math.PI), zA));
        }
        const poly = top.concat([Rm], hem, [Lm]).map(q => [q[0], q[1]]);
        mmInk(g, poly, { fill: MM.leoApron, lw: lw * 0.9, amp: amp * 0.5, seed: 723, bk, poly: false });
        const pk = [[-0.2, 1.08], [0.2, 1.08], [0.19, 1.34], [-0.19, 1.34]].map(([x, y]) => ballXY(x, y, zA + 0.01));
        mmInk(g, pk.map(q => [q[0], q[1]]), { fill: MM.leoApronDk, lw: lw * 0.75, amp: amp * 0.4, seed: 724, bk });
        const pkl = [ballXY(-0.2, 1.15, zA + 0.01), ballXY(0.2, 1.15, zA + 0.01)];
        mmInk(g, pkl.map(q => [q[0], q[1]]), { closed: false, lw: lw * 0.6, amp: amp * 0.3, seed: 725, bk });
        for (const side of [-1, 1]) {
            const q = sp(side * P.apPhi * 0.94, P.apTopV + 0.06);
            if (q[2] > 0)
                mmInk(g, mmCirclePts(q[0], q[1], 0.045 * a, 0.045 * a, 10, 0, 0, 726), { fill: MM.leoBrim, lw: lw * 0.6 });
        }
    }
    function leoFace(g, C, P, F) {
        const { a, lw, lwE, lwM, amp, bk, t, seed, yaw, look, lid, mouth, ballXY, ballPts, breath } = F;
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor((t + seed * 1.3) / 4.3);
            const bt = bi * 4.3 + mmH2(bi, 41 + seed) * 2.9 - seed * 1.3;
            blink = (t >= bt && t < bt + 0.13) ? 1 : 0;
        }
        else
            blink = C.blink;
        if (C.pose === 'sleep' && C.blink === undefined)
            blink = 0;
        const fp = (x, y) => { const c = pfFacePt(x, y, P); return ballXY(c[0], c[1], c[2]); };
        g.save();
        g.beginPath();
        mmTrace(g, ballPts, true);
        g.clip();
        for (const [x, y0, len, col, sd] of [[-0.86, -0.42, 0.34, MM.leoHairR, 1], [-0.17, -0.70, 0.34, MM.leoHairR, 2], [0.72, -0.70, 0.30, MM.leoHairL, 3]]) {
            const top = fp(x, y0), mid = fp(x + 0.02, y0 + len * 0.6), tip = fp(x + 0.035, y0 + len);
            if (mid[2] < 0.35 * a)
                continue;
            const w = 0.055 * a;
            const pts = [[top[0] - w, top[1] - w], [mid[0] - w * 0.9, mid[1]], [tip[0], tip[1]], [mid[0] + w * 0.9, mid[1]], [top[0] + w, top[1] - w]];
            mmInk(g, pts, { fill: col, lw: lw * 0.75, amp: amp * 0.3, seed: 680 + sd, bk, poly: false });
        }
        for (const [side, out] of [['R', -1], ['L', 1]]) {
            const r0 = pfProf(P.eyeV, P), phi = Math.asin(mmClamp(out * P.eyeX / r0, -1, 1));
            const c = pfSurf(phi, P.eyeV, P), E = ballXY(c[0], c[1], c[2]);
            const vis = Math.cos(phi + yaw), vis0 = Math.cos(phi);
            if (E[2] < 0.02 * a || vis < 0.12)
                continue;
            const Rp = P.eyeR * a + lwE / 2;
            const rx = Rp * Math.min(1, Math.max(0.22, Math.pow(vis / vis0, 0.8))) * F.sx, ry = Rp * F.sy;
            const Pe = mmCirclePts(E[0], E[1], rx, ry, 18, 0, 0.015, 691 + (side === 'R' ? 1 : 2));
            mmInk(g, Pe, { fill: MM.leoWhite, amp: amp * 0.4, seed: 693, bk });
            const L = mmC01(Math.max(lid, blink));
            if (L < 0.85) {
                const px = E[0] + look[0] * P.eyeR * a * Math.max(0.3, vis) + Math.sin(yaw) * rx * 0.2, py = E[1] + look[1] * P.eyeR * a * F.sy;
                mmDot(g, px, py, P.pupR * a * Math.sqrt(F.sx * F.sy), MM.ink);
            }
            if (L > 0.02) {
                const ly = E[1] - ry + 2 * ry * L;
                g.save();
                g.beginPath();
                mmTrace(g, Pe, true);
                g.clip();
                g.fillStyle = side === 'R' ? MM.leoFaceR : MM.leoFaceL;
                g.fillRect(E[0] - rx * 1.4, E[1] - ry * 1.4, rx * 2.8, ly - (E[1] - ry * 1.4));
                g.beginPath();
                g.moveTo(E[0] - rx * 1.3, ly);
                g.lineTo(E[0] + rx * 1.3, ly);
                g.lineWidth = lwE;
                g.strokeStyle = MM.ink;
                g.stroke();
                g.restore();
            }
            mmInk(g, Pe, { lw: lwE, amp: amp * 0.4, seed: 693, bk });
        }
        for (const side of [-1, 1]) {
            const cx = side * P.stX, cy = P.stV, ang = side * P.stTilt, pts = [];
            for (let i = 0; i < 12; i++) {
                const th = i / 12 * Math.PI * 2, u = Math.cos(th) * P.stL, v = Math.sin(th) * P.stT;
                pts.push(fp(cx + u * Math.cos(ang) - v * Math.sin(ang), cy + u * Math.sin(ang) + v * Math.cos(ang)));
            }
            if (pts.some(q => q[2] < 0.02 * a))
                continue;
            const [sR, sL] = [MM.leoFaceL, MM.leoFaceR];
            mmInk(g, pts.map(q => [q[0], q[1]]), { fill: side < 0 ? sR : sL, lw: lw * 0.75, amp: amp * 0.3, seed: 730 + (side < 0 ? 0 : 1), bk, poly: false });
        }
        const M = mouth, w = P.mouthW, T = P.mouthT, cv = P.mouthCurve, y0 = P.mouthV;
        const Mc = fp(0, y0);
        let mouthAt = null;
        if (Mc[2] > -0.06 * a) {
            mouthAt = [Mc[0], Mc[1]];
            const lens = (ww, tt, up, open, curve) => {
                const top = [], bot = [], n = 10;
                for (let i = 0; i <= n; i++) {
                    const u = i / n * 2 - 1, x = u * ww, r = Math.sqrt(Math.max(0, 1 - u * u)), c = y0 + curve * (1 - u * u) - up * u * u;
                    top.push([x, c - tt * 0.5 * r]);
                    bot.push([x, c + tt * 0.5 * r + open * r]);
                }
                return top.concat(bot.reverse()).map(([x, y]) => { const q = fp(x, y); return [q[0], q[1]]; });
            };
            if (M.shape === 'o') {
                const k = 0.75 + 0.6 * M.open, rr = 0.075 * k, c0 = fp(0, y0 - 0.02);
                const vis = Math.max(0.35, Math.cos(yaw));
                const lip = mmCirclePts(c0[0], c0[1], (rr + 0.05) * a * vis, (rr + 0.045) * a, 16, 0, 0.03, 701);
                g.save();
                g.beginPath();
                mmTrace(g, lip, true);
                g.clip();
                const [lL, lR] = mmPair(yaw, MM.leoFaceR, MM.leoFaceL);
                g.fillStyle = lR;
                g.fillRect(c0[0] - a, c0[1] - a, 2 * a, 2 * a);
                g.fillStyle = lL;
                g.fillRect(c0[0] - a, c0[1] - a, a, 2 * a);
                g.restore();
                mmInk(g, lip, { lw: lwM * 0.8, amp: amp * 0.3, seed: 702, bk });
                mmInk(g, mmCirclePts(c0[0], c0[1], rr * a * vis, rr * 0.92 * a, 12, 0, 0.03, 703), { fill: MM.ink, lw: lwM * 0.5, amp: amp * 0.3, seed: 704, bk });
            }
            else if (M.shape === 'line') {
                const q0 = fp(-w * 0.8, y0), q1 = fp(w * 0.8, y0);
                mmInk(g, [[q0[0], q0[1]], [q1[0], q1[1]]], { closed: false, lw: lwM * 1.6, amp: amp * 0.4, seed: 705, bk });
            }
            else if (M.shape === 'frown') {
                mmInk(g, lens(w * 0.9, T * 0.9, 0, 0, -cv * 1.3), { fill: MM.ink, lw: lwM * 0.5, amp: amp * 0.4, seed: 706, bk, poly: false });
            }
            else if (M.shape === 'smile' && !(M.open > 0.04)) {
                mmInk(g, lens(w, T, 0.012, 0, cv), { fill: MM.ink, lw: lwM * 0.5, amp: amp * 0.4, seed: 707, bk, poly: false });
            }
            else {
                const grin = M.shape === 'grin', op = mmC01(M.open) * (grin ? 0.20 : 0.24);
                const P2 = lens(w * (grin ? 1.3 : 0.95), T * 0.8, grin ? -0.02 : 0.01, op, cv * (grin ? 1.4 : 0.8));
                mmInk(g, P2, { fill: MM.ink, lw: lwM * 0.5, amp: amp * 0.4, seed: 708, bk, poly: false });
                if (op > 0.06) {
                    g.save();
                    g.beginPath();
                    mmTrace(g, P2, true);
                    g.clip();
                    const tq = fp(0.04, y0 + op * 0.85 + T * 0.4);
                    mmInk(g, mmCirclePts(tq[0], tq[1], w * 0.55 * a, op * 0.45 * a + 0.02 * a, 12, 0, 0.03, 709), { fill: MM.tongue, lw: 0 });
                    g.restore();
                }
            }
        }
        g.restore();
        return { mouth: mouthAt };
    }
    return { core: { MM, mmCirclePts, mmClamp, mmLerp, mmWob, mmTrace, mmC01, mmInk, mmDot, mmTube, mmBoil, mmSeamAng, mmPair, mmIK, mmSeg, mmMix, mmH2, mmMitt, mmHandFrame, mmN3, mmV, mmD3, mmX3, mmHand, mmSmooth, mmTwos, mmVN1, mmRGBA, mmShade, mmSN1, FN_EXPR, FN_GEO, fnPose, finleyDraw, fnDense, fnHull, mmSplit, fnEyeAt, fnPr, fnCR, fnStrand },  LEO_ARMS, FN_POSE, fnPoseMix, mookDraw, finleyDraw, puffDraw, leoDraw, tvDraw, mmoMookIdle, mmoMookWalk, mmoMookSkate, mmoSkateDraw, mmoToonSkate, mmoToonSkateDraw, mmoMookBoard3D, mmoFinleyIdle, mmoFinleyGo, mmoPuffIdle, mmoPuffHop, mmoPuffWalk, mmoPuffGo, mmoHairCore, mmoSkirtCore, mushDraw, mushNotes, mmoMushBounce, mmoMushHop, mmoMushIdle, mmoShadowAt, mmBoil, MM };
})();
