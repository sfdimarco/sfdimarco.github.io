/* The rest of the cast: Tortimer, Barbarossa, Otis, Smite Force, Fianna and the Fhat, and the HALO holograms, from the same episode blocks (mm_tortimer, mm_barbarossa, mm_smite, mm_fianna, mm_holo). Load after cast.js: it borrows the shared pens and paints from there. */
"use strict";
(function (R) {
    const { MM, mmCirclePts, mmClamp, mmLerp, mmWob, mmTrace, mmC01, mmInk, mmDot, mmTube, mmBoil, mmSeamAng, mmPair, mmIK, mmSeg, mmMix, mmH2, mmMitt, mmHandFrame, mmN3, mmV, mmD3, mmX3, mmHand, mmSmooth, mmTwos, mmVN1, mmRGBA, mmShade, mmSN1, FN_EXPR, FN_GEO, fnPose, finleyDraw, fnDense, fnHull, mmSplit, fnEyeAt, fnPr, fnCR, fnStrand } = R.core;
    Object.assign(MM, {
        brBody: '#8F6BBF', brDot: '#6E4D9C', brCup: '#FFEDED', brOrange: '#EE9458', brOrangeDot: '#C9703A',
        roSkin: '#D96BB9', roSpot: '#8A4E9E', roJacket: '#46B3AC', roTrim: '#FFEDED', roCream: '#F4EAD8', roTongue: '#F4ADBA',
        giFur: '#9FAFB4', giPink: '#F4ADBA', giTooth: '#FFEDED',
        smEye: '#FFEDED',
    });
    function smPr(p, yaw) { const c = Math.cos(yaw), s = Math.sin(yaw); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; }
    function smLw(h, K, C) { return Math.max(1.6, (h / K) * 0.00955) * (C.lw || 1); }
    function smAmp(h, K, C) { return Math.max(0.35, (h / K) * 0.00247) * (C.wob === undefined ? 1 : C.wob); }
    function smArea(P) { let s = 0; for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[(i + 1) % P.length];
        s += a[0] * b[1] - b[0] * a[1];
    } return s / 2; }
    function smCW(P) { return smArea(P) < 0 ? P.slice().reverse() : P; }
    function smCap2(c0, r0, c1, r1, n) {
        n = n || 10;
        const dx = c1[0] - c0[0], dy = c1[1] - c0[1], d = Math.hypot(dx, dy);
        if (d + Math.min(r0, r1) <= Math.max(r0, r1) + 1e-6) {
            const c = r0 >= r1 ? c0 : c1, r = Math.max(r0, r1);
            return mmCirclePts(c[0], c[1], r, r, 2 * n + 2, 0, 0, 0);
        }
        const a = Math.atan2(dy, dx), b = Math.acos(mmClamp((r0 - r1) / d, -1, 1)), P = [];
        for (let i = 0; i <= n; i++) {
            const th = a + b + (2 * Math.PI - 2 * b) * i / n;
            P.push([c0[0] + Math.cos(th) * r0, c0[1] + Math.sin(th) * r0]);
        }
        for (let i = 0; i <= n; i++) {
            const th = a - b + 2 * b * i / n;
            P.push([c1[0] + Math.cos(th) * r1, c1[1] + Math.sin(th) * r1]);
        }
        return smEven(P, 3 * n);
    }
    function smEven(P, m) {
        const L = [0];
        for (let i = 1; i <= P.length; i++)
            L.push(L[i - 1] + Math.hypot(P[i % P.length][0] - P[i - 1][0], P[i % P.length][1] - P[i - 1][1]));
        const tot = L[L.length - 1], out = [];
        let j = 0;
        for (let k = 0; k < m; k++) {
            const s = tot * k / m;
            while (j < P.length - 1 && L[j + 1] < s)
                j++;
            const a = P[j], b = P[(j + 1) % P.length], f = (s - L[j]) / ((L[j + 1] - L[j]) || 1);
            out.push([mmLerp(a[0], b[0], f), mmLerp(a[1], b[1], f)]);
        }
        return out;
    }
    function smEllipsoid(c3, A, B, D, yaw, n) {
        const p = smPr(c3, yaw), ca = Math.cos(yaw), sa = Math.sin(yaw);
        return mmCirclePts(p[0], p[1], Math.sqrt(A * A * ca * ca + D * D * sa * sa), B, n || 26, 0, 0, 0);
    }
    function smMass(g, shapes, col, lw, amp, bk, seed, twoTone) {
        const Q = shapes.map((P, i) => smCW(amp ? mmWob(P, seed + i * 3, amp, bk) : P));
        g.save();
        g.lineJoin = 'round';
        g.lineCap = 'round';
        g.strokeStyle = MM.ink;
        g.lineWidth = 2 * lw;
        for (const P of Q) {
            g.beginPath();
            mmTrace(g, P, true);
            g.stroke();
        }
        g.fillStyle = twoTone ? twoTone.colR : col;
        for (const P of Q) {
            g.beginPath();
            mmTrace(g, P, true);
            g.fill();
        }
        if (twoTone) {
            g.beginPath();
            for (const P of Q)
                mmTrace(g, P, true);
            g.clip();
            const S = twoTone.seam;
            g.beginPath();
            g.moveTo(S[0][0] - 4000, S[0][1]);
            for (const p of S)
                g.lineTo(p[0], p[1]);
            g.lineTo(S[S.length - 1][0] - 4000, S[S.length - 1][1]);
            g.closePath();
            g.fillStyle = twoTone.colL;
            g.fill();
            g.beginPath();
            mmTrace(g, S, false);
            g.lineWidth = lw * 0.9;
            g.strokeStyle = MM.ink;
            g.stroke();
        }
        g.restore();
        return Q;
    }
    function smTaper(Q, W) {
        const q = [Q[0]], w = [W[0]];
        for (let i = 1; i < Q.length; i++)
            if (Math.hypot(Q[i][0] - q[q.length - 1][0], Q[i][1] - q[q.length - 1][1]) > Math.max(0.6, W[i] * 0.25) || i === Q.length - 1) {
                q.push(Q[i]);
                w.push(W[i]);
            }
        Q = q;
        W = w;
        const n = Q.length, Ls = [], Rs = [];
        if (n < 2)
            return mmCirclePts(Q[0][0], Q[0][1], W[0], W[0], 12, 0, 0, 0);
        for (let i = 0; i < n; i++) {
            const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)];
            let dx = b[0] - a[0], dy = b[1] - a[1];
            const d = Math.hypot(dx, dy) || 1;
            dx /= d;
            dy /= d;
            Ls.push([Q[i][0] - dy * W[i], Q[i][1] + dx * W[i]]);
            Rs.push([Q[i][0] + dy * W[i], Q[i][1] - dx * W[i]]);
        }
        const tp = Q[n - 1], pv = Q[Math.max(0, n - 3)], ang = Math.atan2(tp[1] - pv[1], tp[0] - pv[0]), cap = [], wt = W[n - 1];
        for (let k = 1; k < 8; k++) {
            const th = ang + Math.PI / 2 - (k / 8) * Math.PI;
            cap.push([tp[0] + Math.cos(th) * wt, tp[1] + Math.sin(th) * wt]);
        }
        return [...Ls, ...cap, ...Rs.reverse()];
    }
    function smCR3(P, n) {
        const out = [], m = P.length;
        for (let i = 0; i < m - 1; i++) {
            const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(m - 1, i + 2)];
            for (let k = 0; k < n; k++) {
                const u = k / n, u2 = u * u, u3 = u2 * u;
                out.push([0, 1, 2].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)));
            }
        }
        out.push(P[m - 1].slice());
        return out;
    }
    function smEye(g, ex, ey, rx, ry, lw, amp, bk, seed, o) {
        o = o || {};
        const P = mmCirclePts(ex, ey, rx, ry, 16, o.rot || 0, 0.02, seed);
        const Q = mmWob(P, seed, amp * 0.5, bk);
        const lid = mmC01(o.lid || 0), lk = o.look || [0, 0];
        g.beginPath();
        mmTrace(g, Q, true);
        g.fillStyle = MM.smEye;
        g.fill();
        const px = ex + lk[0] * rx * 0.5, py = ey + lk[1] * ry * 0.5, pr = o.pupil || rx * 0.2;
        if (lid < 0.85) {
            g.save();
            g.beginPath();
            mmTrace(g, Q, true);
            g.clip();
            if (o.slit)
                mmInk(g, [[px, py - ry * 0.6], [px + pr * 0.62, py], [px, py + ry * 0.6], [px - pr * 0.62, py]], { fill: MM.ink, poly: false });
            else
                mmDot(g, px, py, pr, MM.ink);
            g.restore();
        }
        if (lid > 0.02) {
            const ly = ey - ry + 2 * ry * lid;
            g.save();
            g.beginPath();
            mmTrace(g, Q, true);
            g.clip();
            g.fillStyle = o.lidCol || MM.smEye;
            g.fillRect(ex - rx * 2, ly - ry * 3, rx * 4, ry * 3);
            g.beginPath();
            g.moveTo(ex - rx * 1.3, ly);
            g.lineTo(ex + rx * 1.3, ly);
            g.lineWidth = lw * 0.9;
            g.strokeStyle = MM.ink;
            g.stroke();
            g.restore();
        }
        g.beginPath();
        mmTrace(g, Q, true);
        g.lineWidth = lw * 1.05;
        g.strokeStyle = MM.ink;
        g.lineJoin = 'round';
        g.stroke();
        if (o.lashes && o.lashes.n) {
            const L = o.lashes, s = L.side || 1;
            for (let i = 0; i < L.n; i++) {
                const a = -Math.PI / 2 + s * (0.25 + i * 0.42) - (lid * 0.0), ca = Math.cos(a), sa = Math.sin(a);
                const r0 = [ex + ca * rx * 0.98, ey + sa * ry * 0.98 + 2 * ry * lid * (sa < 0 ? 1 : 0) * 0];
                const len = L.len * (1 - 0.12 * i), out = [ca, sa];
                const mid = [r0[0] + out[0] * len * 0.55 + s * len * 0.1, r0[1] + out[1] * len * 0.55 - len * 0.05];
                const tip = [r0[0] + out[0] * len + s * len * 0.35, r0[1] + out[1] * len - len * 0.05];
                mmInk(g, [r0, mid, tip], { closed: false, lw: lw * 0.85, amp: amp * 0.3, seed: seed + 5 + i, bk });
            }
        }
    }
    function smMitt(g, x, y, ang, u, col, lw, o) {
        o = o || {};
        const fist = o.fist || 0, spread = o.spread === undefined ? 1 : o.spread, flip = o.flip ? -1 : 1, n = o.n || 4;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const at = (f, s) => [x + ca * f - sa * s * flip, y + sa * f + ca * s * flip];
        const fl = u * (o.len || 0.62) * (1 - 0.65 * fist), fw = u * (o.fw || 0.3);
        const tips = [];
        for (let k = 0; k < n; k++) {
            const m = k - (n - 1) / 2, pointK = o.point && k === n - 1 ? 1 : 0;
            const a = m * 0.36 * spread * (1 - 0.6 * fist) * (1 - pointK);
            const b = at(u * 0.35, m * u * 0.2 * (1 - 0.3 * fist));
            const L = fl * (pointK ? 1.9 / (1 - 0.65 * fist) : 1);
            const tip = [b[0] + (ca * Math.cos(a) - sa * Math.sin(a) * flip) * L, b[1] + (sa * Math.cos(a) + ca * Math.sin(a) * flip) * L];
            mmTube(g, [b, tip], fw, col, lw, { cap: o.tip === 'square' ? 'square' : 'round' });
            tips.push([tip, Math.atan2(tip[1] - b[1], tip[0] - b[0])]);
        }
        if (o.nub) {
            const nb = at(u * 0.1, -u * 0.42), nt = at(u * 0.22, -u * 0.55);
            mmTube(g, [nb, nt], fw * 0.8, col, lw);
        }
        const P = mmCirclePts(x + ca * u * 0.12, y + sa * u * 0.12, u * 0.46, u * 0.4, 12, ang, 0.04, 5);
        mmInk(g, P, { fill: col, lw: lw });
        if (o.tip === 'pad')
            for (const [tp] of tips)
                mmInk(g, mmCirclePts(tp[0], tp[1], fw * 0.95, fw * 0.95, 10, 0, 0, 0), { fill: col, lw: lw * 0.9 });
        if (o.cups) {
            for (const [tp, a] of tips)
                mmInk(g, mmCirclePts(tp[0] - Math.cos(a) * fw * 0.35, tp[1] - Math.sin(a) * fw * 0.35, fw * 0.3, fw * 0.3, 8, 0, 0, 0), { fill: MM.brCup, lw: lw * 0.55 });
            for (const [f, s] of [[0.22, -0.14], [0.22, 0.14], [0.02, 0]]) {
                const c = at(u * f, u * s);
                mmInk(g, mmCirclePts(c[0], c[1], fw * 0.34, fw * 0.34, 8, 0, 0, 0), { fill: MM.brCup, lw: lw * 0.55 });
            }
        }
        return tips;
    }
    function smOnHead(a, b, c, phi, v) {
        const rho = Math.sqrt(Math.max(0, 1 - v * v)), X = a * rho * Math.sin(phi), Y = -b * v, Z = c * rho * Math.cos(phi);
        const nx = X / (a * a), ny = Y / (b * b), nz = Z / (c * c), nl = Math.hypot(nx, ny, nz) || 1;
        return { p: [X, Y, Z], n: [nx / nl, ny / nl, nz / nl] };
    }
    function smFacing(n, yaw) { return -n[0] * Math.sin(yaw) + n[2] * Math.cos(yaw); }
    function smInsignia(g, x, y, w, k, lw) {
        const hw = w / 2 * Math.max(0.05, k), hh = w * 0.34;
        mmInk(g, [[x - hw, y - hh], [x + hw, y - hh], [x + hw, y + hh], [x - hw, y + hh]], { fill: MM.roTrim, lw: lw * 0.6 });
        const P = [];
        for (let i = 0; i <= 28; i++) {
            const th = (i / 28) * Math.PI * 2, d = 1 + Math.sin(th) * Math.sin(th);
            P.push([x + hw * 0.72 * Math.cos(th) / d, y + hh * 1.25 * Math.sin(th) * Math.cos(th) / d]);
        }
        g.beginPath();
        mmTrace(g, P, false);
        g.lineWidth = lw * 0.55;
        g.strokeStyle = MM.ink;
        g.stroke();
    }
    const SM_BR = {
        K: 1.284,
        neckU: 0.66, neckR: 0.15, tipR: 0.032,
        torso: [[0.75, 0.13, 0.11, 0], [0.67, 0.165, 0.14, 0.01], [0.57, 0.147, 0.15, 0.028], [0.46, 0.118, 0.145, 0.03],
            [0.35, 0.088, 0.12, 0.02], [0.25, 0.06, 0.085, 0.005], [0.21, 0.058, 0.07, 0], [0.16, 0.04, 0.055, 0]],
        shRoot: [0.1, 0.645], shR0: 0.09, shTip: [0.34, 0.705], shR1: 0.026,
        legRoot: [0.046, 0.15], legR0: 0.039, legTip: [0.072, 0.022], legR1: 0.022,
        armRoot: [0.2, 0.628], upperL: 0.225, foreL: 0.215, armW: 0.034, handU: 0.064,
        eyeU: 0.69, eyeAz: 0.42, eyeR: 0.05, pupil: 0.2, browLift: 0.5, browLen: 1.3, browW: 0.024, browTilt: 0.32,
        mouthU: 0.6, mouthAz: 0.32, mouthCurl: 0.005,
        faceA: 0.17, faceB: 0.15,
        dots: 1,
        wonk: 1, texture: 1,
    };
    const BR_WONK = { '-1': [1.16, -0.008, 0.16, 1.0], '1': [0.86, 0.011, -0.2, 1.1] };
    const BR_BUMPS = [[0, 0.8, 1.1], [0.012, 0.84, 0.95], [-0.006, 0.875, 0.85], [0.004, 0.905, 0.7], [-0.034, 0.79, 0.7], [0.036, 0.805, 0.65],
        [-0.215, 0.666, 0.95], [-0.262, 0.682, 0.8], [-0.302, 0.694, 0.6], [-0.18, 0.648, 0.7],
        [0.208, 0.664, 0.95], [0.255, 0.68, 0.8], [0.298, 0.693, 0.62], [0.165, 0.642, 0.65],
        [-0.05, 0.11, 0.75], [-0.06, 0.065, 0.6], [0.052, 0.105, 0.75], [0.063, 0.06, 0.6],
        [-0.045, 0.43, 0.8], [0.05, 0.4, 0.7], [0.0, 0.33, 0.85], [-0.03, 0.26, 0.65], [0.034, 0.23, 0.6], [0.075, 0.49, 0.6], [-0.08, 0.5, 0.55],
        [0.02, 0.47, 0.6], [-0.06, 0.36, 0.55], [0.055, 0.31, 0.55]];
    const BR_POSE = {
        rest: { R: [0.1, 0.98, 0.1], L: [0.1, 0.98, 0.1] },
        point: { R: [0.75, 0.1, 0.6, { point: 1 }], L: [0.1, 0.98, 0.1] },
        armsUp: { R: [0.45, -0.85, 0.15, { spread: 1.4 }], L: [0.45, -0.85, 0.15, { spread: 1.4 }] },
        fists: { R: [-0.35, 0.42, 0.6, { fist: 1 }], L: [-0.35, 0.42, 0.6, { fist: 1 }] },
    };
    function smM(C) { return C.col ? Object.assign({}, MM, C.col) : MM; }
    function brCol(C) {
        const k = C.body || 'plum', M = smM(C);
        if (k === 'orange')
            return { body: M.brOrange, dot: M.brOrangeDot };
        if (k === 'rb')
            return { body: M.mkRed || '#EB6D83', dot: null, rb: true };
        return { body: M.brBody, dot: M.brDot };
    }
    const BR_BUILD = {
        noodle: {},
        star: { shRoot: [0.075, 0.62], shR0: 0.088, shR1: 0.034, eyeU: 0.64, mouthU: 0.55, faceA: 0.16, faceB: 0.15, armLen: 0.4 },
        conehead: { eyeU: 0.8, eyeR: 0.036, eyeAz: 0.42, faceA: 0.1, faceB: 0.1, mouthU: 0.735, mouthAz: 0.42, browW: 0.018, browLift: 0.45 },
    };
    function bronconiusDraw(g, C) {
        const build = C.build || 'noodle';
        const G = Object.assign({}, SM_BR, BR_BUILD[build] || {}, C.geo || {});
        const H = C.h, yaw = C.yaw || 0, t = C.t || 0, bk = mmBoil(t) + (C.seed | 0) * 17;
        const lw = smLw(H, G.K, C), amp = smAmp(H, G.K, C), K = brCol(C);
        const ca = Math.cos(yaw), sa = Math.sin(yaw);
        const P3 = (X, u, Z) => smPr([X * H, -u * H, Z * H], yaw);
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(C.sx || 1, C.sy || 1);
        const tw = (a, b) => Math.sqrt(a * a * ca * ca + b * b * sa * sa) * H;
        const TL = [], TR = [];
        for (const [u, a, b, zc] of G.torso) {
            const cx = (zc || 0) * H * sa;
            TL.push([cx - tw(a, b), -u * H]);
            TR.push([cx + tw(a, b), -u * H]);
        }
        const torso = [...TL, ...TR.reverse()];
        const tilt = C.headTilt || 0, tipU = 1 - G.tipR;
        const nk = P3(0, G.neckU, 0), tp = P3(Math.sin(tilt) * (tipU - G.neckU), G.neckU + Math.cos(tilt) * (tipU - G.neckU), 0);
        const head = smCap2([nk[0], nk[1]], G.neckR * H, [tp[0], tp[1]], G.tipR * H, 12);
        const brCone = (x0, u0, r0, x1, u1, r1) => { const a = P3(x0, u0, 0), b = P3(x1, u1, 0); return { P: smCap2([a[0], a[1]], r0 * H, [b[0], b[1]], r1 * H, 10), d: (a[2] + b[2]) / 2, a, b }; };
        const pose = typeof C.pose === 'object' && C.pose ? C.pose : (BR_POSE[C.pose] || BR_POSE.rest);
        let sh;
        if (build === 'star') {
            const tipOf = (s) => {
                const out = s === 'R' ? -1 : 1, tg = pose[s];
                let d = [out * (tg[0] + 0.5), -tg[1], tg[2]];
                const dl = Math.hypot(d[0], d[1], d[2]) || 1;
                return [out * G.shRoot[0] + d[0] / dl * G.armLen, G.shRoot[1] + d[1] / dl * G.armLen, d[2] / dl * G.armLen];
            };
            const cone3 = (s) => {
                const out = s === 'R' ? -1 : 1, t3 = tipOf(s), a = P3(out * G.shRoot[0], G.shRoot[1], 0), b = P3(t3[0], t3[1], t3[2]);
                return { P: smCap2([a[0], a[1]], G.shR0 * H, [b[0], b[1]], G.shR1 * H, 10), d: (a[2] + b[2]) / 2, a, b };
            };
            sh = { R: cone3('R'), L: cone3('L') };
        }
        else
            sh = { R: brCone(-G.shRoot[0], G.shRoot[1], G.shR0, -G.shTip[0], G.shTip[1], G.shR1), L: brCone(G.shRoot[0], G.shRoot[1], G.shR0, G.shTip[0], G.shTip[1], G.shR1) };
        const lg = { R: brCone(-G.legRoot[0], G.legRoot[1], G.legR0, -G.legTip[0], G.legTip[1], G.legR1), L: brCone(G.legRoot[0], G.legRoot[1], G.legR0, G.legTip[0], G.legTip[1], G.legR1) };
        let twoTone = null;
        if (K.rb) {
            const ts = mmSeamAng(yaw), seam = [];
            for (const u of [1.1, 0.95, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, -0.1]) {
                const b = u > 0.7 ? G.neckR * 0.9 : u < 0.16 ? 0.05 : 0.15;
                seam.push([Math.sin(ts) * b * H, -u * H]);
            }
            const [cL, cR] = mmPair(yaw, MM.mkRed, MM.mkTeal);
            twoTone = { seam, colL: cL, colR: cR };
        }
        const Larm = (G.upperL + G.foreL) * H, arms = [];
        for (const s of ['R', 'L']) {
            const out = s === 'R' ? -1 : 1, tg = pose[s], o = tg[3] || {};
            const S = [out * G.armRoot[0] * H, -G.armRoot[1] * H, 0];
            const Hd = [S[0] + out * tg[0] * Larm, S[1] + tg[1] * Larm, tg[2] * Larm];
            const st = o.stretch || 1;
            const k = mmIK(S, Hd, G.upperL * H * st, G.foreL * H * st, o.elbowOut ? [out, 0.2, -0.6] : [out * 0.5, 0.1, -1]);
            const p0 = smPr(S, yaw), p1 = smPr(k.E, yaw), p2 = smPr(k.H, yaw);
            arms.push({ s, o, d: p0[2] * 0.5 + p2[2] * 0.5, pts: [[p0[0], p0[1]], [p1[0], p1[1]], [p2[0], p2[1]]] });
        }
        const armCol = (s) => K.rb ? mmPair(yaw, MM.mkTeal, MM.mkRed)[s === 'R' ? (ca >= 0 ? 0 : 1) : (ca >= 0 ? 1 : 0)] : K.body;
        const drawArm = (A) => {
            const c = K.rb ? (A.s === 'R' ? MM.mkTeal : MM.mkRed) : K.body;
            mmTube(g, A.pts, G.armW * H, c, lw, { amp, seed: 31 + (A.s === 'R' ? 1 : 2), bk });
            const a = A.pts[1], b = A.pts[2], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
            if (C.inHand && C.inHand.under)
                C.inHand(g, A.s, b, ang, G.handU * H, A.d);
            smMitt(g, b[0], b[1], ang, G.handU * H, K.rb ? (A.s === 'R' ? MM.mkRed : MM.mkTeal) : K.body, lw * 0.9, { tip: 'square', cups: ca > 0.15 ? 1 : 0, fist: A.o.fist || 0, spread: A.o.spread === undefined ? 1 : A.o.spread, flip: A.s === 'R', point: A.o.point, len: 0.58, fw: 0.3 });
            if (C.inHand && !C.inHand.under)
                C.inHand(g, A.s, b, ang, G.handU * H, A.d);
        };
        const farArms = build === 'star' ? [] : arms.filter(A => A.d < -0.04 * H), nearArms = build === 'star' ? [] : arms.filter(A => A.d >= -0.04 * H);
        for (const A of farArms)
            drawArm(A);
        const sideArms = nearArms.filter(A => A.d < 0.1 * H);
        for (const A of sideArms)
            drawArm(A);
        smMass(g, [torso, head, sh.R.P, sh.L.P, lg.R.P, lg.L.P], K.body, lw, amp, bk, 101, twoTone);
        if (G.texture && K.dot) {
            const T = G.torso, tAt = (u) => {
                if (u >= T[0][0])
                    return T[0];
                if (u <= T[T.length - 1][0])
                    return T[T.length - 1];
                for (let i = 1; i < T.length; i++)
                    if (u >= T[i][0]) {
                        const k = (u - T[i][0]) / (T[i - 1][0] - T[i][0]);
                        return T[i].map((v, j) => mmLerp(v, T[i - 1][j], k));
                    }
                return T[0];
            };
            const cone = (a, ra, b, rb, x, u) => {
                const ax = b[0] - a[0], au = b[1] - a[1], L2 = ax * ax + au * au || 1;
                const k = mmC01(((x - a[0]) * ax + (u - a[1]) * au) / L2), cx = a[0] + ax * k, cu = a[1] + au * k, rr = mmLerp(ra, rb, k);
                const dx = x - cx, du = u - cu, Z = Math.sqrt(Math.max(0, rr * rr - dx * dx - du * du)), nl = Math.hypot(dx, du, Z) || 1;
                return { Z, n: [dx / nl, -du / nl, Z / nl] };
            };
            const tl = C.headTilt || 0, hU = 1 - G.tipR - G.neckU;
            BR_BUMPS.forEach(([x, u, sz], i) => {
                let X = x, U = u, S;
                if (i < 6) {
                    const hl = u - G.neckU;
                    S = cone([0, 0], G.neckR, [0, hU], G.tipR, x, hl);
                    X = x * Math.cos(tl) + hl * Math.sin(tl);
                    U = G.neckU + hl * Math.cos(tl) - x * Math.sin(tl);
                    S.n = [S.n[0] * Math.cos(tl) + -S.n[1] * Math.sin(tl), S.n[1], S.n[2]];
                }
                else if (i < 14) {
                    const sd = x < 0 ? -1 : 1;
                    S = cone([sd * G.shRoot[0], G.shRoot[1]], G.shR0, [sd * G.shTip[0], G.shTip[1]], G.shR1, x, u);
                }
                else if (i < 18) {
                    const sd = x < 0 ? -1 : 1;
                    S = cone([sd * G.legRoot[0], G.legRoot[1]], G.legR0, [sd * G.legTip[0], G.legTip[1]], G.legR1, x, u);
                }
                else {
                    const [, a, b, zc] = tAt(u), q = mmC01(Math.abs(x) / a), Z = b * Math.sqrt(1 - q * q), nl = Math.hypot(x / (a * a), Z / (b * b)) || 1;
                    S = { Z: Z + (zc || 0), n: [x / (a * a) / nl, 0, Z / (b * b) / nl] };
                }
                if (S.Z <= 0)
                    return;
                const f = smFacing(S.n, yaw);
                if (f < 0.15)
                    return;
                const p = P3(X, U, S.Z * 0.97), rr = sz * 0.0135 * H;
                g.save();
                g.globalAlpha = mmSeg(f, 0.15, 0.4);
                mmInk(g, mmCirclePts(p[0], p[1], rr * Math.max(0.35, f), rr, 9, 0, 0.12, 211 + i), { fill: K.dot, amp: amp * 0.45, seed: 211 + i, bk });
                g.restore();
            });
        }
        for (const A of nearArms.filter(A => A.d >= 0.1 * H)) {
            drawArm(A);
            const c = sh[A.s], ri = (A.s === 'R' ? 2 : 3), Pw = smCW(mmWob(c.P, 101 + ri * 3, amp, bk));
            const w = G.armW * H / 2 + lw * 1.5, cap = smCap2(A.pts[0], w, A.pts[1], w, 10);
            g.save();
            g.beginPath();
            mmTrace(g, cap, true, true);
            g.clip();
            g.lineJoin = 'round';
            g.beginPath();
            mmTrace(g, Pw, true);
            g.strokeStyle = MM.ink;
            g.lineWidth = 2 * lw;
            g.stroke();
            g.fillStyle = twoTone ? twoTone.colR : K.body;
            g.fill();
            if (twoTone) {
                g.clip();
                const S = twoTone.seam;
                g.beginPath();
                g.moveTo(S[0][0] - 4000, S[0][1]);
                for (const q of S)
                    g.lineTo(q[0], q[1]);
                g.lineTo(S[S.length - 1][0] - 4000, S[S.length - 1][1]);
                g.closePath();
                g.fillStyle = twoTone.colL;
                g.fill();
            }
            g.restore();
        }
        if (build === 'star')
            for (const s2 of ['R', 'L']) {
                const c = sh[s2], ang = Math.atan2(c.b[1] - c.a[1], c.b[0] - c.a[0]), o = pose[s2][3] || {};
                smMitt(g, c.b[0], c.b[1], ang, G.handU * H * 0.85, K.body, lw * 0.9, { tip: 'square', cups: ca > 0.15 ? 1 : 0, fist: o.fist || 0, spread: o.spread === undefined ? 1 : o.spread, flip: s2 === 'R', point: o.point, len: 0.58, fw: 0.3 });
            }
        if (G.dots && K.dot && ca < -0.15) {
            g.save();
            g.globalAlpha = mmSeg(-ca, 0.15, 0.45);
            const rows = [[[0, G.neckU - 0.02], [0, 0.92], G.neckR * 0.7, G.tipR],
                [[-0.1, 0.64], [-G.shTip[0] + 0.05, G.shTip[1] - 0.01], G.shR0 * 0.75, G.shR1 * 1.2], [[0.1, 0.64], [G.shTip[0] - 0.05, G.shTip[1] - 0.01], G.shR0 * 0.75, G.shR1 * 1.2],
                [[-0.04, 0.13], [-G.legTip[0] + 0.006, 0.05], G.legR0 * 0.8, G.legR1 * 1.1], [[0.04, 0.13], [G.legTip[0] - 0.006, 0.05], G.legR0 * 0.8, G.legR1 * 1.1],
                [[0, 0.56], [0, 0.22], 0.13, 0.075]];
            for (const [a, b, t0, t1] of rows) {
                const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.06));
                for (let i = 0; i < n; i++) {
                    const k = n > 1 ? i / (n - 1) : 0, X = mmLerp(a[0], b[0], k), u = mmLerp(a[1], b[1], k);
                    const p = P3(X, u, -mmLerp(t0, t1, k)), r = H * 0.011 * (1.2 - 0.45 * k);
                    mmInk(g, mmCirclePts(p[0], p[1], r, r, 8, 0, 0.1, 251 + i), { fill: K.dot, amp: G.texture ? amp * 0.45 : 0, seed: 251 + i, bk });
                }
            }
            g.restore();
        }
        if (C.veins > 0) {
            const vk = mmC01(C.veins), th = 1 + 0.45 * Math.max(0, Math.sin(t * 15)), tl = C.headTilt || 0, hU = 1 - G.tipR - G.neckU;
            const torsoAt = (u) => { const T = G.torso; for (let i = 1; i < T.length; i++)
                if (u >= T[i][0]) {
                    const k = (u - T[i][0]) / (T[i - 1][0] - T[i][0]);
                    return T[i].map((v, j) => mmLerp(v, T[i - 1][j], k));
                } return T[T.length - 1]; };
            const onTorso = (x, u) => { const [, a, b, zc] = torsoAt(u), q = mmC01(Math.abs(x) / a); return [x, u, b * Math.sqrt(1 - q * q) + (zc || 0)]; };
            const onHead = (x, u) => {
                const hl = u - G.neckU, r = mmLerp(G.neckR, G.tipR, mmC01(hl / hU)), Z = Math.sqrt(Math.max(0, r * r - x * x));
                return [x * Math.cos(tl) + hl * Math.sin(tl), G.neckU + hl * Math.cos(tl) - x * Math.sin(tl), Z];
            };
            const VEINS = [];
            for (const sd of [-1, 1])
                VEINS.push([[0.136, 0.528], [0.128, 0.552], [0.127, 0.577], [0.13, 0.6], [0.124, 0.627]].map(([x, u]) => onTorso(sd * x, u)), [[0.127, 0.577], [0.138, 0.592], [0.146, 0.6]].map(([x, u]) => onTorso(sd * x, u)));
            VEINS.push([[0.026, 0.79], [0.017, 0.815], [0.02, 0.842], [0.012, 0.87], [0.014, 0.9]].map(([x, u]) => onHead(x, u)), [[0.02, 0.842], [0.002, 0.855], [-0.012, 0.866]].map(([x, u]) => onHead(x, u)));
            const vc = mmMix(K.body, '#2a1238', 0.5), hi = mmMix(K.body, '#ffffff', 0.4);
            for (const V of VEINS) {
                const vis = Math.cos(yaw + Math.atan2(V[0][0], V[0][2] || 1e-3));
                if (vis < 0.15)
                    continue;
                const P = V.map(([x, u, z]) => { const p = P3(x, u, z * 1.02); return [p[0], p[1]]; });
                g.save();
                g.globalAlpha = vk * mmSeg(vis, 0.15, 0.4);
                mmTube(g, P, 0.02 * H * th * (0.6 + 0.4 * vk), vc, lw * 0.55, { amp: amp * 0.15, seed: 271, bk, cap: 'round' });
                g.beginPath();
                P.forEach((p, i) => i ? g.lineTo(p[0] - 0.003 * H, p[1] - 0.002 * H) : g.moveTo(p[0] - 0.003 * H, p[1] - 0.002 * H));
                g.strokeStyle = hi;
                g.lineWidth = Math.max(1, 0.0035 * H * th);
                g.lineCap = 'round';
                g.stroke();
                g.restore();
            }
        }
        const E = C.eyes || {}, fa = G.faceA, fb = G.faceB;
        let blink = C.blink;
        if (blink === undefined) {
            const bi = Math.floor((t + (C.seed | 0) * 1.3) / 3.3);
            const bt = bi * 3.3 + mmH2(bi, 21) * 2.2 - (C.seed | 0) * 1.3;
            blink = (t >= bt && t < bt + 0.12) ? 1 : 0;
        }
        for (const side of [-1, 1]) {
            const W = BR_WONK[String(side)], wk = G.wonk || 0;
            const ks = 1 + (W[0] - 1) * wk, kq = 1 + (W[3] - 1) * wk, eu = G.eyeU + W[1] * wk, rot = W[2] * wk;
            const phi = side * G.eyeAz, vis = Math.cos(phi + yaw);
            if (vis < 0.05)
                continue;
            const p = P3(fa * Math.sin(phi), eu, fb * Math.cos(phi));
            const r = G.eyeR * H * ks, rx = r * Math.max(0.25, Math.pow(vis, 0.8));
            const lk = E.look || [0, 0];
            smEye(g, p[0], p[1], rx, r * kq, lw, amp, bk, 141 + side, { pupil: G.eyeR * H * G.pupil, look: [lk[0] + sa * 0.35, lk[1]], lid: Math.max(E.lid || 0, blink), lidCol: K.body, rot: rot * Math.max(0.3, vis) });
            const bt = (C.brows === undefined ? 1 : C.brows) * G.browTilt, by = p[1] - r * kq * (1 + G.browLift), bl = G.browLen * rx;
            const inner = [p[0] - side * bl * 0.55, by + bt * r * 0.9], outer = [p[0] + side * bl * 0.6, by - bt * r * 0.35];
            mmTube(g, [inner, [mmLerp(inner[0], outer[0], 0.5), mmLerp(inner[1], outer[1], 0.5) - r * 0.08], outer], G.browW * H, MM.ink, 0, { amp: amp * 0.4, seed: 151 + side, bk, cap: 'round' });
        }
        const mouth = C.mouth || 'line', M = [];
        for (let i = 0; i <= 8; i++) {
            const phi = -G.mouthAz + 2 * G.mouthAz * i / 8, vis = Math.cos(phi + yaw);
            const k = (i / 8) * 2 - 1, curl = (mouth === 'smile' ? -1 : 1) * G.mouthCurl * (k * k);
            const p = P3(fa * 0.97 * Math.sin(phi), G.mouthU - curl, fb * 0.97 * Math.cos(phi));
            if (vis > 0.08)
                M.push([p[0], p[1]]);
        }
        if (M.length > 2) {
            const talk = mouth === 'shout' ? 1 : (C.talk || 0);
            if (talk > 0.04) {
                const cx = M.reduce((s, p) => s + p[0], 0) / M.length, cy = M.reduce((s, p) => s + p[1], 0) / M.length;
                const w = Math.abs(M[M.length - 1][0] - M[0][0]) / 2;
                mmInk(g, mmCirclePts(cx, cy + w * 0.25 * talk, w * (0.6 + 0.35 * talk), Math.max(w * 0.08, w * 0.55 * talk), 14, 0, 0.03, 161), { fill: MM.mouth, lw, amp: amp * 0.4, seed: 162, bk, poly: false });
            }
            else
                mmInk(g, M, { closed: false, lw: lw * 1.1, amp: amp * 0.4, seed: 163, bk });
        }
        g.restore();
        return { eyeY: C.y - G.eyeU * H, top: C.y - H };
    }
    const SM_RO = {
        K: 0.59,
        headR: 0.2, headU: 0.79, headA: 1.08, headC: 1.1,
        snout: [0, 0.3, 0.52, 0.66, 0.46, 0.62],
        eyeAz: 0.86, eyeV: 0.24, eyeR: 0.33, eyeOut: 0.55, pupil: 0.24, slit: 0,
        lashN: 3, lashLen: 0.36,
        mouthV: -0.1, mouthAz: 0.95,
        torso: [[0.575, 0.105, 0.09], [0.54, 0.135, 0.105], [0.45, 0.14, 0.11], [0.35, 0.15, 0.115], [0.3, 0.152, 0.115]],
        hemU: 0.3, band: 0.022,
        shX: 0.12, shU: 0.535, upperL: 0.13, foreL: 0.125, armW: 0.05, handU: 0.068, cuff: 0.03,
        hipX: 0.062, hipU: 0.31, thighL: 0.131, shinL: 0.131, legW: 0.034, footU: 0.05, footK: 0.075,
        spots: 1, jacket: 'teal',
        tail: [[0, 0.3, -0.09], [-0.05, 0.22, -0.17], [-0.13, 0.12, -0.22], [-0.22, 0.05, -0.2], [-0.31, 0.06, -0.15], [-0.37, 0.11, -0.12]],
        tailW: [0.042, 0.04, 0.034, 0.025, 0.018, 0.013],
    };
    const RO_POSE = {
        rest: { R: [0.12, 0.98, 0.05], L: [0.12, 0.98, 0.05] },
        claws: { R: [-0.55, 0.38, 0.5], L: [-0.55, 0.25, 0.42] },
        wave: { R: [0.55, -0.6, 0.2, { spread: 1.4 }], L: [0.12, 0.98, 0.05] },
    };
    const RO_SPOTS_HEAD = [[0, 0.93, 1], [0.45, 0.86, 0.8], [-0.5, 0.84, 0.85], [1.25, 0.66, 0.9], [-1.3, 0.62, 0.8], [1.75, 0.4, 1], [-1.8, 0.35, 0.9],
        [2.3, 0.62, 0.8], [-2.35, 0.66, 0.85], [2.8, 0.3, 1], [-2.75, 0.2, 0.9], [3.14, 0.75, 0.8], [2.05, -0.1, 0.8], [-2.1, -0.05, 0.75],
        [1.5, 0.05, 0.7], [-1.45, 0.1, 0.65], [2.6, -0.25, 0.7], [-2.6, -0.3, 0.7],
        [1.08, -0.22, 0.5], [1.22, -0.08, 0.42], [1.02, -0.4, 0.4], [-1.1, -0.2, 0.5], [-1.2, -0.05, 0.4], [-1.0, -0.38, 0.42], [0.3, 0.72, 0.55], [-0.28, 0.7, 0.5]];
    function roJacketCols(C, G) {
        const k = C.jacket || G.jacket, M = smM(C);
        if (k === 'cream')
            return { body: M.roCream, trim: M.roSkin, stripe: M.roSkin };
        if (k === 'varsity')
            return { body: M.roJacket, sleeve: M.roCream, trim: M.roCream, stripe: M.roJacket };
        return { body: M.roJacket, trim: M.roTrim, stripe: M.roTrim };
    }
    function roseDraw(g, C) {
        const G = C.geo ? Object.assign({}, SM_RO, C.geo) : SM_RO;
        const H = C.h, yaw = C.yaw || 0, t = C.t || 0, bk = mmBoil(t) + (C.seed | 0) * 17;
        const lw = smLw(H, G.K, C), amp = smAmp(H, G.K, C), J = roJacketCols(C, G);
        const ca = Math.cos(yaw), sa = Math.sin(yaw), M0 = smM(C), skin = M0.roSkin, spotCol = M0.roSpot;
        const P3 = (X, u, Z) => smPr([X * H, -u * H, Z * H], yaw);
        const spot = (p, n, r, s) => {
            const f = smFacing(n, yaw);
            if (f < 0.12)
                return;
            mmInk(g, mmCirclePts(p[0], p[1], r * Math.max(0.3, f), r * 0.9, 9, 0, 0.08, s), { fill: spotCol, amp: 0 });
        };
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(C.sx || 1, C.sy || 1);
        const legs = [];
        for (const s of ['R', 'L']) {
            const X = (s === 'R' ? -1 : 1) * G.hipX * H;
            const hip = [X, -G.hipU * H, 0], fo = C.foot && C.foot[s];
            const F = fo ? [X * 1.1 + fo[0] * H, -fo[1] * H, fo[2] * H] : [X * 1.1, -G.footU * H, 0.01 * H];
            const k = mmIK(hip, F, G.thighL * H, G.shinL * H, [0, 0, 1]);
            const p0 = smPr(hip, yaw), p1 = smPr(k.E, yaw), p2 = smPr(k.H, yaw);
            legs.push({ s, d: p0[2] + p2[2] * 0.5, pts: [[p0[0], p0[1]], [p1[0], p1[1]], [p2[0], p2[1]]], ank: p2, X });
        }
        legs.sort((a, b) => a.d - b.d);
        const drawLeg = (L) => {
            const sd = L.s === 'R' ? 1 : 2;
            mmTube(g, L.pts, G.legW * H, skin, lw, { amp, seed: 11 + sd, bk });
            const side = L.s === 'R' ? -1 : 1, ax = L.ank[0], ay = L.ank[1];
            const fd = smPr([side * Math.sin(0.55), 0, Math.cos(0.55)], yaw);
            const fang = Math.atan2(0.3 + Math.max(0, fd[2]) * 0.35, fd[0]);
            smMitt(g, ax + Math.cos(fang) * G.footK * H * 0.15, ay + G.footU * H * 0.35, fang, G.footK * H, skin, lw * 0.9, { n: 3, tip: 'pad', spread: 1.35, len: 0.55, fw: 0.27, flip: L.s === 'R' });
            if (G.spots)
                for (const f of [0.3, 0.7]) {
                    const p = [mmLerp(L.pts[0][0], L.pts[1][0], f), mmLerp(L.pts[0][1], L.pts[1][1], f)];
                    mmDot(g, p[0] + side * G.legW * H * 0.12, p[1], G.legW * H * 0.2, spotCol);
                }
        };
        const T3 = G.tail.map(q => [q[0] * H, -q[1] * H, q[2] * H]), TP = smCR3(T3, 5).map(q => smPr(q, yaw));
        const TW = smCR3(G.tailW.map(w => [w * H, 0, 0]), 5).map(q => q[0]);
        const drawTail = () => {
            const out = smTaper(TP.map(q => [q[0], q[1]]), TW);
            mmInk(g, out, { fill: skin, lw, amp, seed: 21, bk, poly: false });
            if (G.spots)
                for (let i = 4; i < TP.length - 4; i += 5)
                    mmDot(g, TP[i][0], TP[i][1] - TW[i] * 0.2, TW[i] * 0.33, spotCol);
        };
        const tailBehind = ca > -0.15;
        const pose = typeof C.pose === 'object' && C.pose ? C.pose : (RO_POSE[C.pose] || RO_POSE.rest);
        const Larm = (G.upperL + G.foreL) * H, arms = [];
        for (const s of ['R', 'L']) {
            const out = s === 'R' ? -1 : 1, tg = pose[s], o = tg[3] || {};
            const S = [out * G.shX * H, -G.shU * H, 0];
            const Hd = [S[0] + out * tg[0] * Larm, S[1] + tg[1] * Larm, tg[2] * Larm];
            const k = mmIK(S, Hd, G.upperL * H, G.foreL * H, o.pole ? [out * o.pole[0], o.pole[1], o.pole[2]] : (o.elbowOut ? [out * 1.2, 0.3, -0.35] : [out * 0.5, 0.2, -1]));
            const p0 = smPr(S, yaw), p1 = smPr(k.E, yaw), p2 = smPr(k.H, yaw);
            arms.push({ s, o, d: p0[2] * 0.5 + p2[2] * 0.5, front: p2[2] > 0.1 * H, pts: [[p0[0], p0[1]], [p1[0], p1[1]], [p2[0], p2[1]]] });
        }
        const drawArm = (A) => {
            const [a, b, c] = A.pts, ang = Math.atan2(c[1] - b[1], c[0] - b[0]);
            const cuffAt = [c[0] - Math.cos(ang) * G.cuff * H, c[1] - Math.sin(ang) * G.cuff * H];
            if (C.inHand)
                C.inHand(g, A.s, c, ang, G.handU * H, A.d);
            smMitt(g, c[0], c[1], ang, G.handU * H, skin, lw * 0.9, { tip: 'pad', fist: A.o.fist || 0, spread: A.o.spread === undefined ? 0.9 : A.o.spread, flip: A.s === 'R', len: 0.5, fw: 0.26 });
            mmTube(g, [a, b, cuffAt], G.armW * H, J.sleeve || J.body, lw, { amp, seed: 31 + (A.s === 'R' ? 1 : 2), bk });
            const side = (A.s === 'R' ? -1 : 1) * (ca >= 0 ? 1 : -1);
            const off = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], dl = Math.hypot(dx, dy) || 1; return [-dy / dl, dx / dl]; };
            const n0 = off(a, b), n1 = off(b, cuffAt), sg = Math.sign(n0[0] || 1) * side;
            const k = G.armW * H * 0.28 * Math.abs(ca) + G.armW * H * 0.02;
            const S2 = [[a[0] + n0[0] * k * sg, a[1] + n0[1] * k * sg], [b[0] + (n0[0] + n1[0]) / 2 * k * sg, b[1] + (n0[1] + n1[1]) / 2 * k * sg], [cuffAt[0] + n1[0] * k * sg, cuffAt[1] + n1[1] * k * sg]];
            mmInk(g, S2, { closed: false, lw: G.armW * H * 0.22, ink: J.stripe, amp: amp * 0.5, seed: 36, bk });
            const cw = G.armW * H * 0.56, nx = -Math.sin(ang), ny = Math.cos(ang), c0 = cuffAt, c1 = [cuffAt[0] + Math.cos(ang) * G.cuff * H * 0.65, cuffAt[1] + Math.sin(ang) * G.cuff * H * 0.65];
            mmInk(g, [[c0[0] - nx * cw, c0[1] - ny * cw], [c0[0] + nx * cw, c0[1] + ny * cw], [c1[0] + nx * cw * 0.92, c1[1] + ny * cw * 0.92], [c1[0] - nx * cw * 0.92, c1[1] - ny * cw * 0.92]], { fill: J.trim, lw: lw * 0.9, amp: amp * 0.4, seed: 38, bk });
        };
        const tw = (a, b) => Math.sqrt(a * a * ca * ca + b * b * sa * sa) * H;
        const TL = [], TR = [];
        for (const [u, a, b] of G.torso) {
            TL.push([-tw(a, b), -u * H]);
            TR.push([tw(a, b), -u * H]);
        }
        const hemY = -G.hemU * H, aH = G.torso[G.torso.length - 1];
        const torso = [...TL, [-tw(aH[1], aH[2]) * 0.4, hemY + 0.006 * H], [tw(aH[1], aH[2]) * 0.4, hemY + 0.006 * H], ...TR.reverse()];
        const ts = mmSeamAng(yaw);
        const drawTorso = () => {
            mmInk(g, torso, { fill: J.body, lw, amp, seed: 41, bk });
            g.save();
            g.beginPath();
            mmTrace(g, mmWob(torso, 41, amp, bk), true);
            g.clip();
            const bw = tw(aH[1], aH[2]) * 1.2;
            mmInk(g, [[-bw, hemY - G.band * H], [bw, hemY - G.band * H], [bw, hemY + 0.02 * H], [-bw, hemY + 0.02 * H]], { fill: J.trim });
            g.restore();
            mmInk(g, [[-tw(aH[1], aH[2]) * 0.99, hemY - G.band * H], [tw(aH[1], aH[2]) * 0.99, hemY - G.band * H]], { closed: false, lw: lw * 0.8, amp: amp * 0.4, seed: 44, bk });
            mmInk(g, torso, { lw, amp, seed: 41, bk });
            if (ca > 0.08) {
                g.save();
                g.globalAlpha = mmSeg(ca, 0.08, 0.35);
                const Z = G.torso.map(([u, a, b]) => [Math.sin(ts) * b * H, -u * H]);
                mmInk(g, Z, { closed: false, lw: lw * 0.8, amp: amp * 0.4, seed: 45, bk });
                const zp = [Math.sin(ts) * G.torso[1][2] * H, -(G.torso[0][0] - 0.02) * H], zw = 0.012 * H * Math.max(0.4, ca);
                mmInk(g, [[zp[0] - zw, zp[1]], [zp[0] + zw, zp[1]], [zp[0] + zw * 0.8, zp[1] + 0.032 * H], [zp[0] - zw * 0.8, zp[1] + 0.032 * H]], { fill: J.trim, lw: lw * 0.7, amp: amp * 0.3, seed: 46, bk });
                const phi = 0.62, vis = Math.cos(phi + yaw);
                if (vis > 0.1) {
                    const u = G.torso[1][0] - 0.035, row = G.torso[1];
                    const p = P3(row[1] * Math.sin(phi) * 0.98, u, row[2] * Math.cos(phi) * 0.98);
                    smInsignia(g, p[0], p[1], 0.07 * H, Math.pow(vis, 0.8), lw);
                }
                g.restore();
            }
        };
        const r = G.headR * H, hc = [0, -G.headU * H, 0];
        const A = G.headA * r, B = r, D = G.headC * r, sn = G.snout;
        const headE = smEllipsoid(hc, A, B, D, yaw), snE = smEllipsoid([sn[0] * r, hc[1] + sn[1] * r, sn[2] * r], sn[3] * r, sn[4] * r, sn[5] * r, yaw);
        const eyes = [];
        for (const side of [-1, 1]) {
            const S = smOnHead(A, B, D, side * G.eyeAz, G.eyeV);
            const c3 = [S.p[0] + S.n[0] * G.eyeOut * G.eyeR * r, hc[1] + S.p[1] + S.n[1] * G.eyeOut * G.eyeR * r, S.p[2] + S.n[2] * G.eyeOut * G.eyeR * r];
            const p = smPr(c3, yaw), f = smFacing(S.n, yaw);
            eyes.push({ side, p, f, n: S.n, d: p[2] });
        }
        const drawEye = (e) => {
            const er = G.eyeR * r;
            const fwd = [e.n[0] * 0.12, 0, 1], fl = Math.hypot(fwd[0], fwd[2]);
            const dir = smPr([fwd[0] / fl, 0, fwd[2] / fl], yaw), lk = C.look || [0, 0];
            const vis = dir[2];
            if (vis < -0.2) {
                mmInk(g, mmCirclePts(e.p[0], e.p[1], er, er, 16, 0, 0.02, 171 + e.side), { fill: skin, lw, amp: amp * 0.5, seed: 171, bk });
                return;
            }
            const lashSide = e.side * (ca >= 0 ? 1 : -1);
            smEye(g, e.p[0], e.p[1], er, er, lw, amp, bk, 171 + e.side, {
                pupil: er * G.pupil, slit: C.slit === undefined ? G.slit : C.slit, lid: Math.max(C.lid || 0, C.blink || 0), lidCol: skin,
                look: [mmClamp(dir[0] * 1.1 + lk[0], -1, 1) * mmC01(vis * 3 + 0.3), lk[1] - 0.05],
                lashes: { n: G.lashN, len: G.lashLen * r, side: lashSide }
            });
        };
        const drawHead = () => {
            for (const e of eyes)
                if (e.d < hc[2] - 0.2 * r)
                    drawEye(e);
            const Q = smMass(g, [headE, snE], skin, lw, amp, bk, 61);
            if (G.spots)
                for (const [az, v, s] of RO_SPOTS_HEAD) {
                    const S = smOnHead(A, B, D, az, v), p = smPr([S.p[0], hc[1] + S.p[1], S.p[2]], yaw);
                    spot(p, S.n, r * 0.085 * s, 181);
                }
            const M = [], sv = G.mouthV;
            for (let i = 0; i <= 12; i++) {
                const phi = -G.mouthAz + 2 * G.mouthAz * i / 12;
                const S = smOnHead(sn[3] * r, sn[4] * r, sn[5] * r, phi, sv);
                const q = [sn[0] * r + S.p[0], hc[1] + sn[1] * r + S.p[1] + (C.mouth === 'smile' ? -Math.cos(phi * 1.6) * 0.06 * r : 0), sn[2] * r + S.p[2]];
                if (smFacing(S.n, yaw) > 0.02) {
                    const p = smPr(q, yaw);
                    M.push([p[0], p[1]]);
                }
            }
            if (M.length > 2 && (C.talk || 0) > 0.04) {
                const L = M.length, low = M.map((p, i) => [p[0], p[1] + C.talk * r * 0.2 * Math.sin(Math.PI * i / (L - 1))]);
                mmInk(g, M.concat(low.slice().reverse()), { fill: MM.mouth, lw: lw * 0.9, amp: amp * 0.3, seed: 192, bk });
            }
            if (M.length > 2)
                mmInk(g, M, { closed: false, lw: lw * 1.05, amp: amp * 0.4, seed: 191, bk });
            for (const side of [-1, 1]) {
                const S = smOnHead(sn[3] * r, sn[4] * r, sn[5] * r, side * 0.28, 0.42), f = smFacing(S.n, yaw);
                if (f > 0.15) {
                    const p = smPr([sn[0] * r + S.p[0], hc[1] + sn[1] * r + S.p[1], sn[2] * r + S.p[2]], yaw);
                    mmDot(g, p[0], p[1], r * 0.028, MM.ink);
                }
            }
            for (const e of eyes)
                if (e.d >= hc[2] - 0.2 * r)
                    drawEye(e);
            if (C.lick) {
                const e = eyes.slice().sort((a, b) => b.d - a.d)[0], m0 = M[e.side < 0 ? 0 : M.length - 1] || [e.p[0], e.p[1] + r];
                const k = mmC01(C.lick), tip = [mmLerp(m0[0], e.p[0], k), mmLerp(m0[1], e.p[1] + G.eyeR * r * 0.3, k)];
                mmTube(g, [m0, [mmLerp(m0[0], tip[0], 0.5) + e.side * 0.1 * r * (ca >= 0 ? 1 : -1), mmLerp(m0[1], tip[1], 0.5)], tip], r * 0.12, MM.roTongue, lw * 0.9, { amp: amp * 0.4, seed: 195, bk });
            }
        };
        const drawCollar = () => {
            const cy = -(G.torso[0][0] + 0.005) * H, rx = tw(G.torso[0][1] * 1.05, G.torso[0][2] * 1.05), ry = 0.03 * H;
            mmInk(g, mmCirclePts(0, cy, rx, ry, 18, 0, 0.02, 47), { fill: J.trim, lw, amp: amp * 0.5, seed: 47, bk });
        };
        const farArms = arms.filter(A => A.d < -0.03 * H && !A.front), midArms = arms.filter(A => !(A.d < -0.03 * H && !A.front) && !A.front), frontArms = arms.filter(A => A.front);
        if (tailBehind)
            drawTail();
        for (const A of farArms)
            drawArm(A);
        drawLeg(legs[0]);
        drawLeg(legs[1]);
        drawTorso();
        drawCollar();
        for (const A of midArms)
            drawArm(A);
        if (!tailBehind)
            drawTail();
        drawHead();
        for (const A of frontArms)
            drawArm(A);
        g.restore();
        return { headY: C.y - G.headU * H, top: C.y - H };
    }
    const SM_GI = {
        K: 0.632,
        headR: 0.205, headU: 0.72,
        snoutR0: 0.4, snoutR1: 0.13, snoutZ0: 0.62, snoutZ1: 1.5, snoutV: -0.3,
        noseR: 0.15,
        earAz: 1.12, earV: 0.62, earR: 0.36, earIn: 0.62,
        eyeAz: 0.43, eyeV: 0.26, eyeR: 0.28, pupil: 0.24,
        tuft: 1,
        body: [[0.535, 0.085, 0.08], [0.47, 0.115, 0.1], [0.37, 0.145, 0.125], [0.26, 0.16, 0.135], [0.16, 0.15, 0.13], [0.1, 0.11, 0.1]],
        shX: 0.09, shU: 0.46, upperL: 0.12, foreL: 0.11, armW: 0.034, handU: 0.04,
        hipX: 0.075, hipU: 0.14, legL: 0.06, legW: 0.04, footL: 0.12, footW: 0.042,
        tailCol: 'giPink',
        tail: [[0, 0.13, -0.1], [-0.11, 0.1, -0.11], [-0.2, 0.14, 0.0], [-0.11, 0.25, 0.14], [-0.02, 0.31, 0.18], [0.04, 0.3, 0.19],
            [0.07, 0.22, 0.2], [0.08, 0.12, 0.2], [0.1, 0.03, 0.19], [0.2, 0.02, 0.16], [0.29, 0.035, 0.11], [0.33, 0.085, 0.08]],
        tailW: [0.03, 0.028, 0.026, 0.023, 0.021, 0.02, 0.018, 0.016, 0.014, 0.012, 0.01, 0.008],
        tailRest: [[0, 0.13, -0.1], [-0.07, 0.05, -0.17], [-0.17, 0.02, -0.17], [-0.28, 0.02, -0.09], [-0.34, 0.05, -0.01], [-0.36, 0.1, 0.03]],
        tailRestW: [0.03, 0.026, 0.022, 0.017, 0.012, 0.008],
        grip: 0.3,
    };
    const GI_POSE = { clutch: 'clutch', rest: { R: [0.12, 0.98, 0.1], L: [0.12, 0.98, 0.1] } };
    function gilDraw(g, C) {
        const G = C.geo ? Object.assign({}, SM_GI, C.geo) : SM_GI;
        const H = C.h, yaw = C.yaw || 0, t = C.t || 0, bk = mmBoil(t) + (C.seed | 0) * 17;
        const lw = smLw(H, G.K, C), amp = smAmp(H, G.K, C);
        const ca = Math.cos(yaw), sa = Math.sin(yaw), M0 = smM(C), fur = M0.giFur, pink = M0.giPink;
        const tailCol = C.tail === 'grey' ? fur : M0[G.tailCol] || pink;
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(C.sx || 1, C.sy || 1);
        const r = G.headR * H, hc = [0, -G.headU * H, 0];
        const held = (C.pose || 'clutch') === 'clutch', tailPts = held || (C.geo && C.geo.tail) ? G.tail : G.tailRest, tailW = held || (C.geo && C.geo.tail) ? G.tailW : G.tailRestW;
        const T3 = tailPts.map(q => [q[0] * H, -q[1] * H, q[2] * H]), TS = smCR3(T3, 6), TP = TS.map(q => smPr(q, yaw));
        const TW = smCR3(tailW.map(w => [w * H, 0, 0]), 6).map(q => q[0]);
        const bodyFront = (i) => { const q = TS[i]; return Math.abs(q[0]) < 0.17 * H && q[1] < -0.05 * H && q[1] > -0.5 * H; };
        const behind = TP.map((p, i) => { const q = TS[i]; const zb = q[2] * ca - q[0] * sa; return zb < 0; });
        const drawTailRun = (want) => {
            let i = 0;
            while (i < TP.length) {
                if (behind[i] !== want) {
                    i++;
                    continue;
                }
                let j = i;
                while (j + 1 < TP.length && behind[j + 1] === want)
                    j++;
                const a = Math.max(0, i - 1), b = Math.min(TP.length - 1, j + 1);
                if (b - a >= 1) {
                    const Q = TP.slice(a, b + 1).map(p => [p[0], p[1]]), W = TW.slice(a, b + 1);
                    const out = Q.length > 1 ? smTaper(Q, W) : null;
                    if (out)
                        mmInk(g, out, { fill: tailCol, lw, amp: amp * 0.7, seed: 21 + i, bk, poly: false });
                }
                i = j + 1;
            }
        };
        const legs = [];
        for (const s of ['R', 'L']) {
            const X = (s === 'R' ? -1 : 1) * G.hipX * H;
            const fo = C.foot && C.foot[s];
            const hip = smPr([X, -G.hipU * H, 0], yaw), ank = smPr(fo ? [X * 1.05 + fo[0] * H, -fo[1] * H, fo[2] * H] : [X * 1.05, -G.footW * H * 0.7, 0.01 * H], yaw);
            legs.push({ s, X, d: hip[2], hip, ank });
        }
        legs.sort((a, b) => a.d - b.d);
        const drawLeg = (L) => {
            const sd = L.s === 'R' ? 1 : 2;
            mmTube(g, [[L.hip[0], L.hip[1]], [L.ank[0], L.ank[1]]], G.legW * H, fur, lw, { amp, seed: 11 + sd, bk });
            const out = (L.s === 'R' ? -1 : 1) * 0.3, heel = smPr([L.X - Math.sin(out) * 0.02 * H, 0, -0.02 * H], yaw);
            const toe = smPr([L.X + Math.sin(out) * G.footL * H, 0, Math.cos(out) * G.footL * H * 0.85], yaw);
            const fw = G.footW * H;
            const P = smCap2([heel[0], -fw * 0.55], fw * 0.55, [toe[0], -fw * 0.45], fw * 0.5, 8);
            mmInk(g, P, { fill: pink, lw, amp: amp * 0.6, seed: 15 + sd, bk, poly: false });
        };
        const tw = (a, b) => Math.sqrt(a * a * ca * ca + b * b * sa * sa) * H;
        const BL = [], BR = [];
        for (const [u, a, b] of G.body) {
            BL.push([-tw(a, b), -u * H]);
            BR.push([tw(a, b), -u * H]);
        }
        const last = G.body[G.body.length - 1];
        const body = [...BL, [-tw(last[1], last[2]) * 0.5, -(last[0] - 0.035) * H], [tw(last[1], last[2]) * 0.5, -(last[0] - 0.035) * H], ...BR.reverse()];
        const gi = Math.round(G.grip * (TS.length - 1)), grip3 = TS[gi];
        const arms = [];
        for (const s of ['R', 'L']) {
            const out = s === 'R' ? -1 : 1;
            const S = [out * G.shX * H, -G.shU * H, 0.01 * H];
            let Hd;
            if ((C.pose || 'clutch') === 'clutch')
                Hd = [grip3[0] + out * 0.028 * H, grip3[1] + (s === 'R' ? -0.012 : 0.014) * H, grip3[2] + 0.01 * H];
            else {
                const tg = (typeof C.pose === 'object' && C.pose ? C.pose : GI_POSE.rest)[s], L = (G.upperL + G.foreL) * H;
                Hd = [S[0] + out * tg[0] * L, S[1] + tg[1] * L, tg[2] * L];
            }
            const k = mmIK(S, Hd, G.upperL * H, G.foreL * H, [out * 0.9, 0.3, -0.3]);
            const p0 = smPr(S, yaw), p1 = smPr(k.E, yaw), p2 = smPr(k.H, yaw);
            arms.push({ s, d: p0[2] * 0.4 + p2[2] * 0.6, pts: [[p0[0], p0[1]], [p1[0], p1[1]], [p2[0], p2[1]]] });
        }
        const drawArm = (A) => {
            mmTube(g, A.pts, G.armW * H, fur, lw, { amp, seed: 31 + (A.s === 'R' ? 1 : 2), bk });
            const a = A.pts[1], b = A.pts[2], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
            if (C.inHand)
                C.inHand(g, A.s, b, ang, G.handU * H, A.d);
            smMitt(g, b[0], b[1], ang, G.handU * H, pink, lw * 0.85, { nub: 1, fist: (C.pose || 'clutch') === 'clutch' ? 0.7 : 0, spread: 0.8, flip: A.s === 'R', len: 0.55, fw: 0.28 });
        };
        const eye = (side) => { const S = smOnHead(r, r, r, side * G.eyeAz, G.eyeV); return { S, p: smPr([S.p[0], hc[1] + S.p[1], S.p[2]], yaw), f: smFacing(S.n, yaw) }; };
        const sv = G.snoutV * r, s0 = smPr([0, hc[1] - sv, G.snoutZ0 * r], yaw), s1 = smPr([0, hc[1] - sv + 0.12 * r, G.snoutZ1 * r], yaw);
        const snout = smCap2([s0[0], s0[1]], G.snoutR0 * r, [s1[0], s1[1]], G.snoutR1 * r, 12);
        const snoutFront = s1[2] > -0.05 * r;
        const ears = [-1, 1].map(side => {
            const S = smOnHead(r, r, r, side * G.earAz, G.earV), c3 = [S.p[0] * 1.02, hc[1] + S.p[1] * 1.02 - 0.12 * r, S.p[2] * 0.6 - 0.1 * r];
            const p = smPr(c3, yaw), nrm = smPr([S.n[0], 0, S.n[2] + 0.6], yaw), nl = Math.hypot(nrm[0], nrm[2]) || 1;
            return { side, p, f: nrm[2] / nl, d: p[2] };
        });
        const drawEar = (E) => {
            const er = G.earR * r, rx = er * Math.max(0.3, Math.abs(E.f));
            mmInk(g, mmCirclePts(E.p[0], E.p[1], rx, er, 18, 0, 0.03, 201 + E.side), { fill: fur, lw, amp: amp * 0.6, seed: 201, bk });
            if (E.f > 0.1)
                mmInk(g, mmCirclePts(E.p[0] + (1 - Math.abs(E.f)) * er * 0.12 * Math.sign(-E.p[0] || 1), E.p[1] + er * 0.06, rx * G.earIn, er * G.earIn, 16, 0, 0.03, 203 + E.side), { fill: pink, amp: 0 });
        };
        const drawTuft = () => {
            for (const [az, v, lean, k] of [[-0.4, 0.88, -0.6, 0.85], [0, 0.95, 0.1, 1.0], [0.42, 0.88, 0.65, 0.8]]) {
                const S = smOnHead(r, r, r, az, v), p = smPr([S.p[0], hc[1] + S.p[1], S.p[2]], yaw), L = 0.26 * r * k, w = 0.15 * r * k;
                const lx = Math.sin(lean) * Math.max(0.35, Math.abs(ca)) * (ca >= 0 ? 1 : -1), tipX = p[0] + lx * L, tipY = p[1] - Math.cos(lean) * L;
                mmInk(g, [[p[0] - w, p[1] + 0.1 * r], [mmLerp(p[0] - w, tipX, 0.55) - w * 0.35, mmLerp(p[1], tipY, 0.6)], [tipX - w * 0.15, tipY + w * 0.1], [tipX + w * 0.2, tipY + w * 0.25],
                    [mmLerp(p[0] + w, tipX, 0.5) + w * 0.4, mmLerp(p[1], tipY, 0.45)], [p[0] + w, p[1] + 0.1 * r]], { fill: fur, lw, amp: amp * 0.5, seed: 211, bk, poly: false });
            }
        };
        const drawFace = () => {
            const E = C.eyes || {};
            for (const side of [-1, 1]) {
                const e = eye(side);
                if (e.f < 0.05)
                    continue;
                const er = G.eyeR * r, rx = er * Math.max(0.25, Math.pow(e.f, 0.8));
                smEye(g, e.p[0], e.p[1], rx, er, lw, amp, bk, 221 + side, { pupil: er * G.pupil, look: [sa * 0.35 + (E.look ? E.look[0] : 0), E.look ? E.look[1] : 0.05], lid: Math.max(C.worry ? 0.18 * C.worry : 0, C.blink || 0), lidCol: fur });
            }
        };
        const drawSnout = () => {
            const Q = mmWob(snout, 231, amp * 0.6, bk);
            g.beginPath();
            mmTrace(g, Q, true);
            g.fillStyle = fur;
            g.fill();
            g.save();
            g.beginPath();
            g.rect(-5000, -5000, 10000, 10000);
            g.arc(hc[0], hc[1], r * 0.99, 0, Math.PI * 2, true);
            g.clip();
            g.beginPath();
            mmTrace(g, Q, true);
            g.lineWidth = lw;
            g.strokeStyle = MM.ink;
            g.lineJoin = 'round';
            g.stroke();
            g.restore();
            const jawK = mmSeg(Math.abs(sa), 0.25, 0.6);
            if (jawK > 0) {
                g.save();
                g.globalAlpha = jawK;
                g.beginPath();
                g.rect(-5000, s1[1] + G.noseR * r * 0.2, 10000, 5000);
                g.clip();
                g.beginPath();
                mmTrace(g, Q, true);
                g.lineWidth = lw;
                g.strokeStyle = MM.ink;
                g.stroke();
                g.restore();
            }
            const muK = mmSeg(ca, 0.35, 0.75) * (1 - jawK);
            if (muK > 0) {
                g.save();
                g.globalAlpha = muK;
                const my = hc[1] - sv + 0.12 * r + G.noseR * r * 0.85, mz = (G.snoutZ1 - 0.02) * r, M3 = (x, y, z) => { const p = smPr([x, my + y, mz + z], yaw); return [p[0], p[1]]; };
                for (const sd of [-1, 1])
                    mmInk(g, [M3(0, 0, 0), M3(sd * 0.07 * r, 0.1 * r, -0.03 * r), M3(sd * 0.16 * r, 0.07 * r, -0.08 * r), M3(sd * 0.2 * r, 0.01 * r, -0.12 * r)], { closed: false, lw: lw * 0.85, amp: amp * 0.3, seed: 236 + sd, bk });
                g.restore();
            }
            if (ca > -0.2) {
                const tb = smPr([0, hc[1] - sv + 0.12 * r + G.noseR * r * 0.85 + 0.06 * r, (G.snoutZ1 - 0.05) * r], yaw), tw2 = 0.07 * r, th = 0.15 * r;
                if ((C.talk || 0) > 0.04)
                    mmInk(g, mmCirclePts(tb[0], tb[1] + th * 0.55, tw2 * 1.5, th * (0.35 + 0.75 * C.talk), 12, 0, 0.03, 237), { fill: MM.mouth, lw: lw * 0.8, amp: 0, poly: false });
                for (const k of [-1, 1]) {
                    const x0 = tb[0] + k * tw2 * 0.55 * Math.max(0.35, Math.abs(ca));
                    mmInk(g, [[x0 - tw2 * 0.5, tb[1]], [x0 + tw2 * 0.5, tb[1]], [x0 + tw2 * 0.5, tb[1] + th], [x0 - tw2 * 0.5, tb[1] + th]], { fill: MM.giTooth, lw: lw * 0.7, amp: 0 });
                }
            }
            if (ca > -0.3)
                for (const side of [-1, 1])
                    for (const k of [0, 1]) {
                        const root = smPr([side * G.snoutR1 * r * 1.6, hc[1] - sv + 0.05 * r + k * 0.1 * r, (G.snoutZ1 - 0.25) * r], yaw);
                        const end = smPr([side * 0.95 * r, hc[1] - sv - 0.02 * r + k * 0.22 * r, (G.snoutZ1 - 0.55) * r], yaw);
                        mmInk(g, [[root[0], root[1]], [mmLerp(root[0], end[0], 0.5), mmLerp(root[1], end[1], 0.5) - 0.04 * r], [end[0], end[1]]], { closed: false, lw: lw * 0.55, amp: amp * 0.3, seed: 241 + k + side, bk });
                    }
            const nr = G.noseR * r;
            mmInk(g, mmCirclePts(s1[0], s1[1] - 0.02 * r, nr * 1.1, nr * 0.9, 12, 0, 0, 0), { fill: pink, lw: lw * 0.9, amp: amp * 0.3, seed: 251, bk });
        };
        const farArms = arms.filter(A => A.d < -0.02 * H), nearArms = arms.filter(A => A.d >= -0.02 * H);
        drawTailRun(true);
        for (const A of farArms)
            drawArm(A);
        drawLeg(legs[0]);
        drawLeg(legs[1]);
        mmInk(g, body, { fill: fur, lw, amp, seed: 41, bk });
        drawTailRun(false);
        const earsBehind = ca > -0.35;
        if (earsBehind)
            for (const E of ears)
                drawEar(E);
        if (!snoutFront)
            drawSnout();
        mmInk(g, mmCirclePts(hc[0], hc[1], r, r, 28, 0, 0.025, 261), { fill: fur, lw, amp, seed: 261, bk });
        if (G.tuft)
            drawTuft();
        if (!earsBehind)
            for (const E of ears)
                drawEar(E);
        if (snoutFront)
            drawSnout();
        drawFace();
        for (const A of nearArms)
            drawArm(A);
        g.restore();
        return { headY: C.y - G.headU * H, top: C.y - H };
    }
    Object.assign(MM, {
        bbSkin: '#F6B88F',
        bbGinger: '#D96533',
        bbShirt: '#CF7B98',
        bbShorts: '#C3BEAE',
        bbSock: '#FFEDED',
        bbCork: '#C8A47A',
        bbStrap: '#7B4F36',
        bbMug: '#FFEDED',
        bbCoffee: '#7B4F36',
        bbEye: '#FFEDED',
        bbK0: '#56D2DF',
        bbK1: '#EB6D83',
        bbK2: '#6092DB',
        bbK3: '#FFFE3C',
        bbK4: '#69C27E',
        bbK5: '#F2994E',
        bbK6: '#CF7B98',
        bbK7: '#9970C4',
        otTan: '#F59145',
        otTip: '#FFEDED',
        otBlue: '#6890FF',
        otPink: '#CF7B98',
        otKhaki: '#C3BEAE',
        otScreen: '#ADEBF4',
        otGrey: '#9FAFB4',
        otRed: '#FB0A0A',
    });
    const BB = {
        REL: 1.7,
        Hr: 13.8,
        headK: 1.45,
        torso: [[11.55, 0.95], [11.42, 1.75], [11.12, 2.35], [10.5, 2.58], [9.5, 2.7], [8.5, 2.92], [7.5, 2.94], [6.75, 2.72], [6.3, 2.5]],
        torsoD: 0.8,
        belly: [[11.5, -0.1], [10.2, 0.0], [9.2, 0.3], [8.2, 0.55], [7.2, 0.5], [6.3, 0.25]],
        edge: [[11.55, 0.62], [10.6, 0.6], [9.5, 0.62], [8.5, 0.66], [7.5, 0.68], [6.3, 0.64]],
        vApex: 7.75, vHalf: 1.08,
        bands: 7, bandOrder: 'key', wavy: 0.22,
        hipY: 5.7, hipX: 1.12, kneeY: 3.2, ankleY: 0.45, legW: 0.64, sockY: 2.15, sockW: 0.7,
        waistY: 6.55, crotchY: 4.75, hemY: 3.85, shortsW: 1.02, shortsOut: 2.3,
        footL: 2.15, footH: 0.56, soleH: 0.22,
        shY: 10.7, shX: 2.18, shZ: -0.6, upperL: 2.25, foreL: 2.15, armW: 0.92, handU: 0.98, hands: 'mitt', handK: 1.2,
        eyeAz: 0.4, eyeV: 0.2, eyeR: 0.3, pupil: 0.075, lid: 0,
        noseV: -0.08, noseR: 0.2, mouthV: -0.5, mouthW: 0.38,
        hair: 'fringe',
        beard: 'cloud',
        skin: null,
    };
    function bbTune(C) { return C.tune ? Object.assign({}, BB, C.tune) : BB; }
    function bbPr(p, yaw) { const c = Math.cos(yaw), s = Math.sin(yaw); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; }
    function bbProfW(P, y) {
        const T = P.torso;
        if (y >= T[0][0])
            return T[0][1];
        if (y <= T[T.length - 1][0])
            return T[T.length - 1][1];
        for (let i = 1; i < T.length; i++)
            if (y >= T[i][0]) {
                const k = (y - T[i][0]) / (T[i - 1][0] - T[i][0]);
                return mmLerp(T[i][1], T[i - 1][1], k);
            }
        return T[T.length - 1][1];
    }
    function bbEdgeAz(P, y) {
        const T = P.edge;
        if (y >= T[0][0])
            return T[0][1];
        if (y <= T[T.length - 1][0])
            return T[T.length - 1][1];
        for (let i = 1; i < T.length; i++)
            if (y >= T[i][0]) {
                const k = (y - T[i][0]) / (T[i - 1][0] - T[i][0]);
                return mmLerp(T[i][1], T[i - 1][1], k);
            }
        return T[T.length - 1][1];
    }
    function bbBelly(P, y) {
        const T = P.belly;
        if (y >= T[0][0])
            return T[0][1];
        if (y <= T[T.length - 1][0])
            return T[T.length - 1][1];
        for (let i = 1; i < T.length; i++)
            if (y >= T[i][0]) {
                const k = (y - T[i][0]) / (T[i - 1][0] - T[i][0]);
                return mmLerp(T[i][1], T[i - 1][1], k);
            }
        return T[T.length - 1][1];
    }
    function bbBandCol(P, i) {
        const keyOrder = ['bbK1', 'bbK2', 'bbK3', 'bbK4', 'bbK5', 'bbK6', 'bbK7'];
        const spec = ['bbK1', 'bbK5', 'bbK3', 'bbK4', 'bbK2', 'bbK7'];
        const L = P.bandOrder === 'spectrum' ? spec : P.bandOrder === 'key0' ? ['bbK0'].concat(keyOrder) : keyOrder;
        return MM[L[((i % L.length) + L.length) % L.length]];
    }
    function bbBalls(g, balls, col, lw, amp, bk, seed, extra) {
        const pts = balls.map((b, i) => mmCirclePts(b[0], b[1], b[2], b[2], 14, 0, 0.04, seed + i)).concat(extra || []);
        for (let i = 0; i < pts.length; i++)
            mmInk(g, pts[i], { lw: lw * 2, amp, seed: seed + i, bk, poly: false });
        for (let i = 0; i < pts.length; i++)
            mmInk(g, pts[i], { fill: col, amp, seed: seed + i, bk, poly: false });
    }
    const BB_POSE = {
        rest: { R: [0.95, 4.05, 0.5, { fist: 0.25 }], L: [0.95, 4.05, 0.5, { fist: 0.25 }] },
        mug: { R: [0.95, 4.05, 0.5, { fist: 0.25 }], L: [-1.35, 2.75, 3.3, { fist: 0.65, mug: 1, front: 1 }] },
        peace: { R: [1.55, -0.9, 1.1, { peace: 1, front: 1 }], L: [1.55, -0.9, 1.1, { peace: 1, front: 1 }] },
        belly: { R: [-1.0, 3.1, 3.0, { front: 1, spread: 1.2 }], L: [-1.0, 3.1, 3.0, { front: 1, spread: 1.2 }] },
    };
    function barbarossaDraw(g, C) {
        const P = bbTune(C), H = C.h, r = H / P.Hr, yaw = C.yaw === undefined ? 0 : C.yaw, t = C.t || 0;
        const bk = mmBoil(t) + (C.seed | 0) * 17;
        const lw = Math.max(1.4, 0.00955 * H / P.REL) * (C.lw || 1), amp = Math.max(0.3, 0.0022 * H / P.REL) * (C.wob === undefined ? 1 : C.wob);
        const Yb = (v) => -v * r;
        const skin = P.skin || MM.bbSkin;
        const ca = Math.abs(Math.cos(yaw)), sa = Math.abs(Math.sin(yaw)), front = Math.cos(yaw);
        const D = P.torsoD;
        const halfW = (a) => Math.sqrt(a * a * ca * ca + (D * a) * (D * a) * sa * sa) * r;
        const phiS = Math.atan2(Math.cos(yaw), D * Math.sin(yaw));
        const clampAz = (az) => {
            let a = az;
            while (a > phiS)
                a -= Math.PI * 2;
            while (a < phiS - Math.PI * 2)
                a += Math.PI * 2;
            if (a >= phiS - Math.PI)
                return a;
            return (phiS - Math.PI - a) < (a - (phiS - Math.PI * 2)) ? phiS - Math.PI : phiS;
        };
        const onTorso = (az, v, k) => { const a = bbProfW(P, v) * r * (k || 1); return [a * Math.sin(az), Yb(v), D * a * Math.cos(az) + bbBelly(P, v) * r]; };
        const bellyX = (v) => bbBelly(P, v) * r * Math.sin(yaw);
        const scr = (p) => { const q = bbPr(p, yaw); return [q[0], q[1]]; };
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(C.sx || 1, C.sy || 1);
        const SIT = !!(C.hip || C.feet), HOs = C.hip ? (() => { const q = bbPr([C.hip[0] * H, -C.hip[1] * H, C.hip[2] * H], yaw); return [q[0], q[1]]; })() : [0, 0];
        const legs = [];
        for (const s of ['R', 'L']) {
            const X = (s === 'R' ? -1 : 1) * P.hipX * r;
            const hip = [X, Yb(P.hipY), 0], F = [X * 1.04, Yb(P.ankleY), 0.05 * r];
            if (C.hip) {
                hip[0] += C.hip[0] * H;
                hip[1] -= C.hip[1] * H;
                hip[2] += C.hip[2] * H;
            }
            if (C.feet && C.feet[s]) {
                const f = C.feet[s];
                F[0] += f[0] * H;
                F[1] -= f[1] * H;
                F[2] = f[2] * H;
            }
            if (C.walk) {
                const W = C.walk, ph = (W.ph || 0) * Math.PI * 2 + (s === 'R' ? Math.PI : 0);
                F[2] += (W.stride === undefined ? 1.4 : W.stride) * r * Math.sin(ph);
                F[1] -= Math.max(0, Math.cos(ph)) * (W.lift === undefined ? 0.75 : W.lift) * r;
                F[0] += (s === 'R' ? -1 : 1) * 0.25 * r * Math.max(0, Math.cos(ph));
            }
            const k = mmIK(hip, F, (P.hipY - P.kneeY) * r, (P.kneeY - P.ankleY) * r, [0, 0, 1]);
            const p0 = bbPr(hip, yaw), p1 = bbPr(k.E, yaw), p2 = bbPr(k.H, yaw);
            legs.push({ s, X, d: p0[2] + p2[2] * 0.5, hip: p0, knee: p1, ank: p2 });
        }
        legs.sort((a, b) => a.d - b.d);
        const drawLeg = (L) => {
            const sd = L.s === 'R' ? 1 : 2;
            mmTube(g, [[L.hip[0], L.hip[1]], [L.knee[0], L.knee[1]], [L.ank[0], L.ank[1]]], P.legW * r, skin, lw, { amp, seed: 11 + sd, bk });
            const ys = Yb(P.sockY), u = mmC01((ys - L.knee[1]) / ((L.ank[1] - L.knee[1]) || 1));
            const top = [mmLerp(L.knee[0], L.ank[0], u), ys];
            mmTube(g, [top, [L.ank[0], L.ank[1]]], P.sockW * r, MM.bbSock, lw, { amp, seed: 13 + sd, bk, cap: 'butt' });
            bbSandal(g, P, L, yaw, r, lw, amp, bk, sd);
        };
        const drawShorts = () => {
            const wy = Yb(P.waistY), cy = Yb(P.crotchY), hy = Yb(P.hemY);
            const prof = [[P.waistY, P.shortsOut * 0.98], [P.crotchY + 0.6, P.shortsOut], [P.crotchY + 0.15, P.shortsOut * 0.96]];
            const Ls = [], Rs = [];
            for (const [v, a] of prof) {
                Ls.push([-halfW(a) + HOs[0], Yb(v) + HOs[1]]);
                Rs.push([halfW(a) + HOs[0], Yb(v) + HOs[1]]);
            }
            const legQ = [];
            for (const L of legs) {
                const dx = L.knee[0] - L.hip[0], dy = L.knee[1] - L.hip[1], dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
                const kk = SIT ? (P.hipY - P.hemY) / (P.hipY - P.kneeY) : mmC01((hy - L.hip[1]) / (dy || 1)), hx = L.hip[0] + dx * kk, hyy = L.hip[1] + dy * kk;
                const w0 = P.shortsW * r * (0.8 + 0.2 * ca), w1 = P.shortsW * r * (0.86 + 0.14 * ca);
                const top = [L.hip[0], L.hip[1] - 0.5 * r];
                legQ.push({ L, P: [[top[0] - uy * w0, top[1] + ux * w0], [top[0] + uy * w0, top[1] - ux * w0], [hx + uy * w1, hyy - ux * w1], [hx - uy * w1, hyy + ux * w1]], hem: [hx, hyy], w1, ux, uy });
            }
            const seat = [...Ls, ...Rs.slice().reverse()];
            for (const Q of legQ)
                mmInk(g, Q.P, { lw: lw * 2, amp: amp * 0.7, seed: 71, bk });
            mmInk(g, seat, { lw: lw * 2, amp: amp * 0.7, seed: 72, bk, poly: false });
            for (const Q of legQ)
                mmInk(g, Q.P, { fill: MM.bbShorts, amp: amp * 0.7, seed: 71, bk });
            mmInk(g, seat, { fill: MM.bbShorts, amp: amp * 0.7, seed: 72, bk, poly: false });
            if (!SIT)
                mmInk(g, [[0, cy - 0.45 * r], [0, cy + 0.05 * r]], { closed: false, lw: lw * 0.8, amp: amp * 0.5, seed: 73, bk });
            if (!SIT)
                for (const Q of legQ) {
                    const side = Q.L.s === 'R' ? -1 : 1, az = side * 1.2;
                    const a = P.shortsW * 0.92, px = a * Math.sin(az) * r + Q.L.X * 0.0, pz = a * 0.9 * Math.cos(az) * r;
                    const c3 = bbPr([Q.L.X + px, 0, pz], yaw), dep = c3[2] - bbPr([Q.L.X, 0, 0], yaw)[2];
                    if (dep < 0.05 * r)
                        continue;
                    const vis = mmC01(dep / (a * r)), pw = 0.5 * r * (0.35 + 0.65 * vis), y0 = Yb(P.hemY + 1.35), y1 = Yb(P.hemY + 0.3);
                    const cx = c3[0];
                    mmInk(g, [[cx - pw, y0], [cx + pw, y0], [cx + pw * 1.02, y1], [cx - pw * 1.02, y1]], { fill: MM.bbShorts, lw: lw * 0.8, amp: amp * 0.5, seed: 74 + side, bk });
                    mmInk(g, [[cx - pw * 1.08, y0 - 0.02 * r], [cx + pw * 1.08, y0 - 0.02 * r], [cx + pw * 1.08, y0 + 0.36 * r], [cx - pw * 1.08, y0 + 0.36 * r]], { fill: MM.bbShorts, lw: lw * 0.8, amp: amp * 0.5, seed: 76 + side, bk });
                }
        };
        const pose = typeof C.pose === 'object' && C.pose ? C.pose : (BB_POSE[C.pose || 'mug'] || BB_POSE.mug);
        const arms = [];
        for (const s of ['R', 'L']) {
            const outS = s === 'R' ? -1 : 1, tg = pose[s], o = tg[3] || {};
            const S = [outS * P.shX * r, Yb(P.shY), (P.shZ || 0) * r];
            const Hd = [S[0] + outS * tg[0] * r, S[1] + tg[1] * r, tg[2] * r + ((o.front || 0) > 0.5 ? 0 : (P.shZ || 0) * r)];
            const pole = o.pole ? [outS * o.pole[0], o.pole[1], o.pole[2]] : (o.front ? [outS * 0.9, 0.3, -0.4] : [outS * 0.8, 0.2, -0.8]);
            const st = o.stretch || 1, k = mmIK(S, Hd, P.upperL * r * st, P.foreL * r * st, pole);
            const p0 = bbPr(S, yaw), p1 = bbPr(k.E, yaw), p2 = bbPr(k.H, yaw);
            const dS = (P.shZ || 0) * r * Math.cos(yaw);
            arms.push({ s, o, outS, E3: k.E, W3: k.H, d: (p0[2] - dS) * 0.5 + p2[2] * 0.5, S: p0, E: p1, W: p2, front: (o.front || 0) > 0.5 && p2[2] > 1.2 * r });
        }
        const drawArm = (A) => {
            const sd = A.s === 'R' ? 1 : 2, pts = [[A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]]];
            const w = P.armW * r;
            const ang = A.o.ang !== undefined ? A.o.ang : Math.atan2(A.W[1] - A.E[1], A.W[0] - A.E[0]);
            const hx = A.W[0] + Math.cos(ang) * 0.3 * r, hy = A.W[1] + Math.sin(ang) * 0.3 * r;
            const mitt = () => {
                if (P.hands !== 'geo' && A.o.mask === undefined) {
                    if ((A.o.peace || 0) > 0.5)
                        bbPeace(g, hx, hy, ang, P.handU * r, skin, lw * 0.9, A.s === 'R', amp, bk);
                    else
                        mmMitt(g, hx, hy, ang, P.handU * r, skin, lw * 0.9, { fist: A.o.fist || 0, spread: A.o.spread === undefined ? 1 : A.o.spread, flip: A.s === 'R' });
                    return;
                }
                let hf = mmHandFrame(A.E3, A.W3, A.outS, A.s);
                if (A.o.thumbDir) {
                    const d0 = [A.outS * A.o.thumbDir[0], A.o.thumbDir[1], A.o.thumbDir[2]], S2 = mmN3(mmV(d0, hf.F, -mmD3(d0, hf.F)));
                    hf = { F: hf.F, S: S2, N: A.s === 'R' ? mmX3(hf.F, S2) : mmX3(S2, hf.F) };
                }
                const pv = (v) => bbPr(v, yaw), ho = { toon: 0.85, frame: { F: pv(hf.F), S: pv(hf.S), N: pv(hf.N) } };
                if (A.o.mask !== undefined)
                    Object.assign(ho, { mask: A.o.mask, spread: 0.5 });
                else if ((A.o.peace || 0) > 0.5)
                    Object.assign(ho, { mask: 'peace', spread: 0.9 });
                else
                    Object.assign(ho, { fist: A.o.fist || 0, spread: A.o.spread === undefined ? 0.8 : Math.min(1.4, A.o.spread) });
                mmHand(g, A.W[0], A.W[1], ang, P.handK * (A.o.hand || 1) * P.handU * r, skin, lw * 0.9, ho);
            };
            const held = (A.o.mug || 0) > 0.5;
            if (C.inHand)
                C.inHand(g, A.s, [hx, hy], ang, P.handU * r, A.W[2]);
            const toUs = !held && (A.W[2] - A.E[2]) > 0.35 * r && !A.o.underSleeve;
            if (!held && !toUs)
                mitt();
            bbStripedTube(g, P, pts, w, lw, amp, bk, 31 + sd, r);
            if (toUs)
                mitt();
            if (held)
                bbMugHeld(g, A, P, r, yaw, lw, amp, bk, skin);
            if (A.o.card) {
                const cd = typeof A.o.card === 'object' ? A.o.card : {}, cw = 0.82 * r * (cd.k || 1), ch = 1.16 * r * (cd.k || 1);
                const tx = hx + Math.cos(ang) * 0.42 * P.handU * r, ty = hy + Math.sin(ang) * 0.42 * P.handU * r;
                g.save();
                g.translate(tx, ty);
                g.rotate((cd.rot || 0) + 0.12 * Math.sin(ang));
                const R4 = [[-cw / 2, -ch * 0.92], [cw / 2, -ch * 0.92], [cw / 2, ch * 0.08], [-cw / 2, ch * 0.08]];
                if (cd.draw) {
                    cd.draw(g, cw, ch, lw, amp, bk);
                    g.restore();
                    {
                        const M = g.getTransform();
                        A.scr = [M.a * hx + M.c * hy + M.e, M.b * hx + M.d * hy + M.f];
                    }
                    return;
                }
                mmInk(g, R4, { fill: cd.back ? '#6b4f86' : '#fbf6ec', lw: lw * 0.8, amp: amp * 0.3, seed: 57, bk, poly: true });
                if (!cd.back)
                    mmInk(g, [[-cw * 0.36, -ch * 0.8], [cw * 0.36, -ch * 0.8], [cw * 0.36, -ch * 0.3], [-cw * 0.36, -ch * 0.3]], { fill: cd.col || '#D7263D', lw: 0, amp: 0, seed: 58, bk, poly: true });
                else
                    mmInk(g, mmCirclePts(0, -ch * 0.42, cw * 0.28, cw * 0.28, 16, 0, 0, 59), { fill: null, lw: lw * 0.7, amp: 0, seed: 59, bk, poly: false, closed: true });
                g.restore();
            }
            {
                const M = g.getTransform();
                A.scr = [M.a * hx + M.c * hy + M.e, M.b * hx + M.d * hy + M.f];
            }
        };
        const T = P.torso, tL = [], tR = [];
        for (const [v, a] of T) {
            tL.push([bellyX(v) - halfW(a), Yb(v)]);
            tR.push([bellyX(v) + halfW(a), Yb(v)]);
        }
        const hemV = T[T.length - 1][0], hemA = halfW(T[T.length - 1][1]), hx = bellyX(hemV);
        const torsoP = [...tL.slice(0, -1), [hx - hemA, Yb(hemV)], [hx - hemA * 0.4, Yb(hemV) + 0.08 * r], [hx + hemA * 0.4, Yb(hemV) + 0.08 * r], [hx + hemA, Yb(hemV)], ...tR.slice(0, -1).reverse()];
        const drawTorso = () => {
            const TW = mmInk(g, torsoP, { fill: bbBandCol(P, 0), amp, seed: 41, bk, poly: false });
            g.save();
            g.beginPath();
            mmTrace(g, TW, true);
            g.clip();
            const v0 = T[0][0] + 0.3, v1 = hemV - 0.3, n = P.bands, bw = (v0 - v1) / n;
            const azs = [];
            for (let i = 0; i <= 48; i++)
                azs.push(phiS - Math.PI + (i / 48) * Math.PI);
            const bound = (j) => azs.map((az) => { const v = v0 - j * bw + (j > 0 && j < n ? P.wavy * Math.sin(az * 3.2 + j * 1.7) : 0); const p = scr(onTorso(az, v)); return p; });
            for (let j = 0; j < n; j++) {
                const A = bound(j), B = bound(j + 1);
                const ext = 6 * r;
                const poly = [[A[0][0] - ext, A[0][1]], ...A, [A[A.length - 1][0] + ext, A[A.length - 1][1]], [B[B.length - 1][0] + ext, B[B.length - 1][1]], ...B.slice().reverse(), [B[0][0] - ext, B[0][1]]];
                g.beginPath();
                mmTrace(g, poly, true, true);
                g.fillStyle = bbBandCol(P, j);
                g.fill();
                if (j > 0) {
                    g.beginPath();
                    mmTrace(g, [[A[0][0] - ext, A[0][1]], ...A, [A[A.length - 1][0] + ext, A[A.length - 1][1]]], false, true);
                    g.lineJoin = 'round';
                    g.lineWidth = lw * 0.55;
                    g.strokeStyle = MM.ink;
                    g.stroke();
                }
            }
            const VEST = C.vest ? (C.vest === true ? {} : C.vest) : null;
            if (VEST) {
                const vt = T[0][0] - 0.1, vb = hemV + 1.15, strip = (va, vb2) => {
                    const A = azs.map(az => scr(onTorso(az, va))), B = azs.map(az => scr(onTorso(az, vb2))), ext = 6 * r;
                    return [[A[0][0] - ext, A[0][1]], ...A, [A[A.length - 1][0] + ext, A[A.length - 1][1]], [B[B.length - 1][0] + ext, B[B.length - 1][1]], ...B.slice().reverse(), [B[0][0] - ext, B[0][1]]];
                };
                g.beginPath();
                mmTrace(g, strip(vt, vb), true, true);
                g.fillStyle = VEST.col || '#F07A1A';
                g.fill();
                for (const [a, b] of [[8.75, 8.35], [7.85, 7.45]]) {
                    g.beginPath();
                    mmTrace(g, strip(a, b), true, true);
                    g.fillStyle = VEST.band || '#E4ECF2';
                    g.fill();
                }
                g.lineJoin = 'round';
                g.lineWidth = lw * 0.7;
                g.strokeStyle = MM.ink;
                g.beginPath();
                mmTrace(g, azs.map(az => scr(onTorso(az, vb))), false, true);
                g.stroke();
            }
            const rows = [];
            for (let i = 0; i <= 14; i++)
                rows.push(mmLerp(T[0][0], hemV, i / 14));
            const edgeL = [], edgeR = [];
            for (const v of rows) {
                const e = bbEdgeAz(P, v);
                edgeL.push(scr(onTorso(clampAz(-e), v)));
                edgeR.push(scr(onTorso(clampAz(e), v)));
            }
            const wid = edgeR.reduce((s, p, i) => s + Math.max(0, p[0] - edgeL[i][0]), 0) / rows.length;
            if (front > -0.05 && wid > 0.04 * r) {
                const shirt = [...edgeL, [edgeL[edgeL.length - 1][0], Yb(hemV) + 0.1 * r], [edgeR[edgeR.length - 1][0], Yb(hemV) + 0.1 * r], ...edgeR.slice().reverse()];
                if (!VEST)
                    mmInk(g, shirt, { fill: MM.bbShirt, amp: amp * 0.6, seed: 43, bk, poly: false });
                else {
                    const pl = [], pr = [];
                    for (let i = 0; i <= 8; i++) {
                        const v = mmLerp(T[0][0] + 0.2, P.vApex - 0.45, i / 8), k = (v - (P.vApex - 0.45)) / (T[0][0] + 0.2 - (P.vApex - 0.45)), hw = P.vHalf * 1.3 * Math.pow(mmC01(k), 0.9), a = bbProfW(P, v), az = Math.asin(mmClamp(hw / a, -1, 1));
                        pl.push(scr(onTorso(clampAz(-az), v)));
                        pr.push(scr(onTorso(clampAz(az), v)));
                    }
                    mmInk(g, [...pl, ...pr.slice().reverse()], { fill: MM.bbShirt, lw: lw * 0.8, amp: amp * 0.5, seed: 43, bk, poly: false });
                }
                const vrows = [];
                for (let i = 0; i <= 8; i++)
                    vrows.push(mmLerp(T[0][0] + 0.2, P.vApex, i / 8));
                const vl = [], vr = [];
                for (const v of vrows) {
                    const k = (v - P.vApex) / (T[0][0] + 0.2 - P.vApex), hw = P.vHalf * Math.pow(mmC01(k), 0.9), a = bbProfW(P, v);
                    const az = Math.asin(mmClamp(hw / a, -1, 1));
                    vl.push(scr(onTorso(clampAz(-az), v)));
                    vr.push(scr(onTorso(clampAz(az), v)));
                }
                const V = [...vl, ...vr.slice().reverse()];
                mmInk(g, V, { fill: skin, amp: amp * 0.5, seed: 45, bk, poly: false });
                mmInk(g, V, { lw: lw * 0.85, amp: amp * 0.5, seed: 45, bk, poly: false });
                const ch = [[0, 8.95, 0.24], [-0.26, 9.12, 0.21], [0.26, 9.1, 0.21], [-0.13, 8.7, 0.2], [0.13, 8.68, 0.2], [0, 8.45, 0.17], [-0.46, 9.3, 0.17], [0.46, 9.28, 0.17], [0, 9.25, 0.19]];
                const balls = [];
                for (const [x, v, rr] of ch) {
                    const a = bbProfW(P, v);
                    const az = Math.asin(mmClamp(x / a, -1, 1));
                    if (Math.abs(clampAz(az) - az) > 0.01)
                        continue;
                    const p = bbPr(onTorso(az, v, 1.02), yaw);
                    if (p[2] < 0)
                        continue;
                    balls.push([p[0], p[1], rr * r * (0.55 + 0.45 * mmC01(p[2] / (D * a * r)))]);
                }
                if (balls.length)
                    bbBalls(g, balls, MM.bbGinger, lw * 0.8, amp * 0.4, bk, 47);
                if (!VEST) {
                    mmInk(g, edgeL, { closed: false, lw, amp: amp * 0.6, seed: 48, bk });
                    mmInk(g, edgeR, { closed: false, lw, amp: amp * 0.6, seed: 49, bk });
                }
            }
            g.restore();
            mmInk(g, TW, { lw, amp: 0, bk, poly: false });
        };
        const hyB = Yb(P.Hr - P.headK);
        const HEAD = bbHeadParts(g, C, P, P.headK * r, yaw, hyB, lw, amp, bk, skin, front);
        const farArm = arms.filter(A => A.d < -0.2 * r && !A.front), midArm = arms.filter(A => !(A.d < -0.2 * r && !A.front) && !A.front), frontArm = arms.filter(A => A.front);
        const bw = C.bow || 0, bwA = bw * Math.sin(yaw), bwS = 1 - (1 - Math.cos(bw)) * Math.cos(yaw) * Math.cos(yaw), bwY = Yb(P.waistY);
        const bowOn = () => { if (!bw)
            return; g.translate(0, bwY); g.rotate(bwA); g.scale(1, bwS); g.translate(0, -bwY); };
        const bowPt = (x, y) => { if (!bw)
            return [x, y]; const yy = (y - bwY) * bwS; return [x * Math.cos(bwA) - yy * Math.sin(bwA), bwY + x * Math.sin(bwA) + yy * Math.cos(bwA)]; };
        g.save();
        g.translate(HOs[0], HOs[1]);
        bowOn();
        HEAD.behind();
        for (const A of farArm)
            drawArm(A);
        g.restore();
        drawLeg(legs[0]);
        drawLeg(legs[1]);
        drawShorts();
        g.save();
        g.translate(HOs[0], HOs[1]);
        bowOn();
        drawTorso();
        for (const A of midArm)
            drawArm(A);
        HEAD.head();
        for (const A of frontArm)
            drawArm(A);
        g.restore();
        g.restore();
        const hands = {};
        for (const A of arms)
            hands[A.s] = A.scr;
        const sxx = C.sx || 1, syy = C.sy || 1, hd0 = bowPt(0, hyB), sh0 = bowPt(0, Yb(P.shY)), tp0 = bowPt(0, -H), hd = [hd0[0] + HOs[0], hd0[1] + HOs[1]], sh = [sh0[0] + HOs[0], sh0[1] + HOs[1]], tp = [tp0[0] + HOs[0], tp0[1] + HOs[1]];
        const lnA = C.lean || 0, cl = Math.cos(lnA), sl = Math.sin(lnA);
        const at = (p) => { const q = bbPr(p, yaw), b = bowPt(q[0], q[1]), X = (b[0] + HOs[0]) * sxx, Y = (b[1] + HOs[1]) * syy; return [C.x + X * cl - Y * sl, C.y + X * sl + Y * cl, q[2]]; };
        return { r, top: C.y + tp[1] * syy, headX: C.x + hd[0] * sxx, headY: C.y + hd[1] * syy, shoulderY: C.y + sh[1] * syy, shoulderX: C.x + sh[0] * sxx, hands,
            at, yaw, bowA: bwA + lnA, P };
    }
    function bbStripedTube(g, P, pts, w, lw, amp, bk, seed, r) {
        const Q = mmWob(pts, seed, amp, bk);
        g.lineJoin = 'round';
        g.lineCap = 'round';
        g.beginPath();
        mmTrace(g, Q, false);
        g.strokeStyle = MM.ink;
        g.lineWidth = w + 2 * lw;
        g.stroke();
        const S = [];
        {
            g.save();
            const n = 40;
            for (let i = 0; i <= n; i++) {
                const u = i / n, seg = u * (Q.length - 1), k = Math.min(Q.length - 2, Math.floor(seg)), f = seg - k;
                S.push([mmLerp(Q[k][0], Q[k + 1][0], f), mmLerp(Q[k][1], Q[k + 1][1], f)]);
            }
            g.restore();
        }
        let len = 0;
        const cum = [0];
        for (let i = 1; i < S.length; i++) {
            len += Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]);
            cum.push(len);
        }
        const bandL = 0.95 * r, nb = Math.max(1, Math.round(len / bandL));
        const at = (a) => {
            let i = 1;
            while (i < cum.length - 1 && cum[i] < a)
                i++;
            const f = (a - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1);
            return { i, p: [mmLerp(S[i - 1][0], S[i][0], f), mmLerp(S[i - 1][1], S[i][1], f)] };
        };
        for (let b = 0; b < nb; b++) {
            const a0 = (b / nb) * len, st = at(a0), seg = [st.p];
            for (let i = st.i; i < S.length; i++)
                if (cum[i] > a0 + 1e-6)
                    seg.push(S[i]);
            if (seg.length < 2)
                continue;
            g.save();
            if (b > 0) {
                const q0 = S[st.i - 1], q1 = S[st.i];
                let ux = q1[0] - q0[0], uy = q1[1] - q0[1];
                const ul = Math.hypot(ux, uy) || 1;
                ux /= ul;
                uy /= ul;
                g.beginPath();
                g.rect(-1e5, -1e5, 2e5, 2e5);
                for (let k = 0; k <= 12; k++) {
                    const th = Math.PI / 2 + (k / 12) * Math.PI, c = Math.cos(th), sn = Math.sin(th);
                    const x = st.p[0] + (ux * c - uy * sn) * w, y = st.p[1] + (uy * c + ux * sn) * w;
                    if (k === 0)
                        g.moveTo(x, y);
                    else
                        g.lineTo(x, y);
                }
                g.closePath();
                g.clip('evenodd');
            }
            g.beginPath();
            mmTrace(g, seg, false, true);
            g.lineJoin = 'round';
            g.lineCap = b === 0 ? 'round' : 'butt';
            g.strokeStyle = bbBandCol(P, b + 1);
            g.lineWidth = w;
            g.stroke();
            g.restore();
            if (b > 0) {
                const i = st.i, dx = S[i][0] - S[i - 1][0], dy = S[i][1] - S[i - 1][1], dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl, x = st.p[0], y = st.p[1];
                g.beginPath();
                g.moveTo(x - nx * w / 2, y - ny * w / 2);
                g.lineTo(x + nx * w / 2, y + ny * w / 2);
                g.lineWidth = lw * 0.55;
                g.strokeStyle = MM.ink;
                g.lineCap = 'butt';
                g.stroke();
            }
        }
        if (nb > 1) {
            const tp = S[S.length - 1];
            g.beginPath();
            g.arc(tp[0], tp[1], w / 2, 0, Math.PI * 2);
            g.fillStyle = bbBandCol(P, nb);
            g.fill();
        }
        g.lineCap = 'round';
    }
    function bbStrand(Q, W) {
        const n = Q.length, Ls = [], Rs = [];
        for (let i = 0; i < n; i++) {
            const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)];
            let dx = b[0] - a[0], dy = b[1] - a[1];
            const d = Math.hypot(dx, dy) || 1;
            dx /= d;
            dy /= d;
            Ls.push([Q[i][0] - dy * W[i], Q[i][1] + dx * W[i]]);
            Rs.push([Q[i][0] + dy * W[i], Q[i][1] - dx * W[i]]);
        }
        const tp = Q[n - 1], pv = Q[n - 2], ang = Math.atan2(tp[1] - pv[1], tp[0] - pv[0]), cap = [];
        for (let k = 1; k < 6; k++) {
            const th = ang + Math.PI / 2 - (k / 6) * Math.PI;
            cap.push([tp[0] + Math.cos(th) * W[n - 1], tp[1] + Math.sin(th) * W[n - 1]]);
        }
        return [...Ls, ...cap, ...Rs.reverse()];
    }
    function bbPeace(g, x, y, ang, u, col, lw, flip, amp, bk) {
        const ca = Math.cos(ang), sa = Math.sin(ang), fl = flip ? -1 : 1;
        const at = (f, s) => [x + ca * f - sa * s * fl, y + sa * f + ca * s * fl];
        for (const k of [-1, 1]) {
            const b = at(u * 0.3, k * u * 0.14), a = ang + k * 0.28 * fl;
            mmTube(g, [b, [b[0] + Math.cos(a) * u * 0.8, b[1] + Math.sin(a) * u * 0.8]], u * 0.28, col, lw);
        }
        mmInk(g, mmCirclePts(x + ca * u * 0.05, y + sa * u * 0.05, u * 0.44, u * 0.4, 12, ang, 0.04, 5), { fill: col, lw });
    }
    function bbMugDraw(g, x, y, r, yaw, lw, amp, bk) {
        const w = 0.42 * r, h = 0.95 * r, cx = x, cy = y;
        const side = Math.sin(yaw) >= 0 ? 1 : -1;
        g.beginPath();
        g.ellipse(cx - side * w * 1.05, cy, w * 0.42, h * 0.3, 0, 0, Math.PI * 2);
        g.lineWidth = lw * 2.6;
        g.strokeStyle = MM.ink;
        g.stroke();
        g.lineWidth = lw * 1.1;
        g.strokeStyle = MM.bbMug;
        g.stroke();
        const body = [[cx - w, cy - h / 2], [cx + w, cy - h / 2], [cx + w * 0.94, cy + h / 2], [cx - w * 0.94, cy + h / 2]];
        mmInk(g, body, { fill: MM.bbMug, lw, amp: amp * 0.4, seed: 91, bk });
        mmInk(g, mmCirclePts(cx, cy - h / 2, w, w * 0.28, 14, 0, 0, 92), { fill: MM.bbCoffee, lw: lw * 0.9, amp: amp * 0.3, seed: 93, bk });
        const dx = cx + Math.sin(yaw) * w * 0.25, dy = cy + h * 0.14, u = w * 0.34;
        if (Math.cos(yaw) > -0.3) {
            g.save();
            g.lineWidth = Math.max(0.8, lw * 0.42);
            g.strokeStyle = MM.ink;
            g.lineCap = 'round';
            g.lineJoin = 'round';
            g.beginPath();
            g.ellipse(dx, dy + u * 0.35, u * 1.25, u * 0.55, 0, Math.PI, 0);
            g.stroke();
            g.beginPath();
            g.moveTo(dx - u * 1.25, dy + u * 0.35);
            g.lineTo(dx + u * 1.25, dy + u * 0.35);
            g.stroke();
            g.beginPath();
            g.arc(dx - u * 0.75, dy + u * 0.05, u * 0.42, 0, Math.PI * 2);
            g.fillStyle = MM.bbMug;
            g.fill();
            g.stroke();
            g.beginPath();
            g.moveTo(dx - u * 0.95, dy + u * 0.05);
            g.quadraticCurveTo(dx - u * 0.75, dy + u * 0.18, dx - u * 0.55, dy + u * 0.05);
            g.stroke();
            g.beginPath();
            g.moveTo(dx - u * 1.12, dy - u * 0.2);
            g.quadraticCurveTo(dx - u * 0.6, dy - u * 1.05, dx - u * 0.1, dy - u * 0.95);
            g.lineTo(dx - u * 0.38, dy - u * 0.28);
            g.stroke();
            g.beginPath();
            g.arc(dx - u * 0.05, dy - u * 0.95, u * 0.13, 0, Math.PI * 2);
            g.fillStyle = MM.ink;
            g.fill();
            g.beginPath();
            g.moveTo(dx + u * 0.35, dy - u * 0.75);
            g.lineTo(dx + u * 0.7, dy - u * 0.75);
            g.lineTo(dx + u * 0.35, dy - u * 0.4);
            g.lineTo(dx + u * 0.7, dy - u * 0.4);
            g.stroke();
            g.restore();
        }
    }
    function bbMugHeld(g, A, P, r, yaw, lw, amp, bk, skin) {
        const o = A.o, pr = (v) => bbPr(v, yaw), side = A.s, outS = A.outS;
        const n3 = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
        const add = (a, b2, k) => [a[0] + b2[0] * k, a[1] + b2[1] * k, a[2] + b2[2] * k], dot = (a, b2) => a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2];
        const cross = (a, b2) => [a[1] * b2[2] - a[2] * b2[1], a[2] * b2[0] - a[0] * b2[2], a[0] * b2[1] - a[1] * b2[0]];
        const W3 = A.W3, E3 = A.E3, F0 = n3([W3[0] - E3[0], W3[1] - E3[1], W3[2] - E3[2]]), cy = Math.cos(yaw), sy0 = Math.sin(yaw);
        const fs = pr(F0), fd = fs[2] * (P.mugCheat === undefined ? 0.35 : P.mugCheat);
        const F = n3([fs[0] * cy - fd * sy0, fs[1], fs[0] * sy0 + fd * cy]);
        let N = [F[2], 0, -F[0]];
        if (Math.hypot(N[0], N[2]) < 0.2)
            N = [-outS, 0, 0];
        N = n3(N);
        if (N[0] * outS > 0)
            N = [-N[0], -N[1], -N[2]];
        N = n3(add(N, F, -dot(N, F)));
        let S = n3(add(add([0, -1, 0], F, -dot([0, -1, 0], F)), N, -dot([0, -1, 0], N)));
        const Nc = side === 'R' ? cross(F, S) : cross(S, F);
        if (dot(Nc, N) < 0)
            S = [-S[0], -S[1], -S[2]];
        const u = P.handK * P.handU * r, mw = 0.42 * r, mh = 0.95 * r, hw = 0.3 * r, hh = 0.28 * mh;
        const G3 = add(add(W3, F, 0.6 * u), N, 0.1 * u), M3 = add(add(G3, N, mw + hw * 0.7), [0, 1, 0], 0.12 * r);
        const Ws = pr(W3), Gs = pr(G3), Ms = pr(M3), d = pr([-N[0], -N[1], -N[2]]);
        const tilt = o.tilt || 0;
        const drawMug = () => {
            g.save();
            g.translate(Gs[0], Gs[1]);
            g.rotate(tilt);
            g.translate(-Gs[0], -Gs[1]);
            const cx = Ms[0], cy = Ms[1];
            const HP = [];
            for (let i = 0; i <= 10; i++) {
                const th = Math.PI * i / 10;
                HP.push([cx + d[0] * (mw * 0.9 + hw * Math.sin(th)), cy - hh * Math.cos(th)]);
            }
            const handle = () => { g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); mmTrace(g, HP, false); g.lineWidth = 0.13 * r + 2 * lw; g.strokeStyle = MM.ink; g.stroke(); g.lineWidth = 0.13 * r; g.strokeStyle = MM.bbMug; g.stroke(); };
            if (d[2] < -0.05)
                handle();
            const body = [[cx - mw, cy - mh / 2], [cx + mw, cy - mh / 2], [cx + mw * 0.94, cy + mh / 2], [cx - mw * 0.94, cy + mh / 2]];
            mmInk(g, body, { fill: MM.bbMug, lw, amp: amp * 0.4, seed: 91, bk });
            mmInk(g, mmCirclePts(cx, cy - mh / 2, mw, mw * 0.28, 14, 0, 0, 92), { fill: MM.bbCoffee, lw: lw * 0.9, amp: amp * 0.3, seed: 93, bk });
            const pf = pr(n3(cross([0, -1, 0], [-N[0], -N[1], -N[2]]))), pz = Math.abs(pf[2]), px = pf[2] >= 0 ? pf[0] : -pf[0];
            if (pz > 0.25) {
                g.save();
                g.translate(cx + px * mw * 0.75, cy);
                g.scale(pz, 1);
                bbMugPrint(g, 0, mh * 0.14, mw * 0.34, lw);
                g.restore();
            }
            if (d[2] >= -0.05)
                handle();
            if (typeof window !== 'undefined') {
                const T = g.getTransform(), bx = cx, by = cy + mh / 2;
                window.__bbMug = [T.a * bx + T.c * by + T.e, T.b * bx + T.d * by + T.f];
            }
            g.restore();
        };
        const drawHand = () => {
            const ang = Math.atan2(Gs[1] - Ws[1], Gs[0] - Ws[0]);
            mmHand(g, Ws[0], Ws[1], ang, u, skin, lw * 0.9, { toon: 0.85, frame: { F: pr(F), S: pr(S), N: pr(N) },
                curls: { i: [0.85, 0.9, 0.7], m: [0.9, 0.95, 0.75], r: [0.95, 1, 0.8], t: [0.35, 0.25, 0.15] }, relax: 0, spread: 0.2 });
        };
        if (d[2] < -0.05) {
            drawHand();
            drawMug();
        }
        else {
            drawMug();
            drawHand();
        }
        if (typeof window !== 'undefined' && window.__dbgHand) {
            const Es = pr(E3), dot = (p, c) => { g.beginPath(); g.arc(p[0], p[1], 5, 0, 7); g.fillStyle = c; g.fill(); }, ray = (v, c) => { const q = pr(v); g.beginPath(); g.moveTo(Ws[0], Ws[1]); g.lineTo(Ws[0] + q[0] * 60, Ws[1] + q[1] * 60); g.strokeStyle = c; g.lineWidth = 4; g.stroke(); };
            dot(Ws, '#ff0000');
            dot(Es, '#0000ff');
            ray(F, '#00c000');
            ray(N, '#ff00ff');
            ray(S, '#00e0ff');
            dot(Gs, '#ffa000');
        }
    }
    function bbMugPrint(g, dx, dy, u, lw) {
        g.save();
        g.lineWidth = Math.max(0.8, lw * 0.42);
        g.strokeStyle = MM.ink;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.beginPath();
        g.ellipse(dx, dy + u * 0.35, u * 1.25, u * 0.55, 0, Math.PI, 0);
        g.stroke();
        g.beginPath();
        g.moveTo(dx - u * 1.25, dy + u * 0.35);
        g.lineTo(dx + u * 1.25, dy + u * 0.35);
        g.stroke();
        g.beginPath();
        g.arc(dx - u * 0.75, dy + u * 0.05, u * 0.42, 0, Math.PI * 2);
        g.fillStyle = MM.bbMug;
        g.fill();
        g.stroke();
        g.beginPath();
        g.moveTo(dx - u * 0.95, dy + u * 0.05);
        g.quadraticCurveTo(dx - u * 0.75, dy + u * 0.18, dx - u * 0.55, dy + u * 0.05);
        g.stroke();
        g.beginPath();
        g.moveTo(dx - u * 1.12, dy - u * 0.2);
        g.quadraticCurveTo(dx - u * 0.6, dy - u * 1.05, dx - u * 0.1, dy - u * 0.95);
        g.lineTo(dx - u * 0.38, dy - u * 0.28);
        g.stroke();
        g.beginPath();
        g.arc(dx - u * 0.05, dy - u * 0.95, u * 0.13, 0, Math.PI * 2);
        g.fillStyle = MM.ink;
        g.fill();
        g.beginPath();
        g.moveTo(dx + u * 0.35, dy - u * 0.75);
        g.lineTo(dx + u * 0.7, dy - u * 0.75);
        g.lineTo(dx + u * 0.35, dy - u * 0.4);
        g.lineTo(dx + u * 0.7, dy - u * 0.4);
        g.stroke();
        g.restore();
    }
    function bbSandal(g, P, L, yaw, r, lw, amp, bk, sd) {
        const side = L.s === 'R' ? -1 : 1, fwd = Math.sin(yaw), outK = Math.abs(Math.cos(yaw));
        const sideScr = side * Math.sign(Math.cos(yaw) || 1);
        const Ls = P.footL * r, Hs = P.footH * r, ax = L.ank[0], ay = L.ank[1] + 0.05 * r;
        const dir = fwd * 0.95 + sideScr * outK * 0.55, len = Ls * (0.5 + 0.5 * Math.min(1, Math.abs(dir)));
        const sg = Math.sign(dir) || sideScr, heel = ax - sg * Ls * 0.24, toe = ax + sg * (len - Ls * 0.24);
        const wide = 1 + 0.5 * outK;
        const foot = [[heel, ay - Hs * 0.62], [mmLerp(heel, toe, 0.5), ay - Hs * 0.5 * wide * 0.8], [toe - sg * Hs * 0.35, ay - Hs * 0.28], [toe, ay + Hs * 0.05],
            [mmLerp(heel, toe, 0.5), ay + Hs * 0.2], [heel - sg * Hs * 0.15, ay + Hs * 0.12]];
        const sy0 = ay + Hs * 0.08, sy1 = ay + Hs * 0.08 + P.soleH * r;
        const sole = [[heel - sg * Hs * 0.2, sy0], [toe + sg * Hs * 0.12, sy0], [toe + sg * Hs * 0.1, sy1], [heel - sg * Hs * 0.18, sy1]];
        mmInk(g, sole, { fill: MM.bbCork, lw, amp: amp * 0.4, seed: 21 + sd, bk });
        const FW = mmInk(g, foot, { fill: MM.bbSock, amp: amp * 0.6, seed: 23 + sd, bk, poly: false });
        g.save();
        g.beginPath();
        mmTrace(g, FW, true);
        g.clip();
        for (const k of [0.3, 0.62]) {
            const x0 = mmLerp(heel, toe, k), sw = Ls * 0.1 * (0.5 + 0.5 * Math.min(1, Math.abs(dir)));
            const Q = [[x0 - sw, ay - Hs * 1.2], [x0 + sw, ay - Hs * 1.2], [x0 + sw, ay + Hs * 0.6], [x0 - sw, ay + Hs * 0.6]];
            mmInk(g, Q, { fill: MM.bbStrap, lw: lw * 0.7, amp: amp * 0.3, seed: 25 + sd, bk });
        }
        g.restore();
        mmInk(g, foot, { lw, amp: amp * 0.6, seed: 23 + sd, bk, poly: false });
    }
    function bbHeadParts(g, C, P, r, yaw, hy, lw, amp, bk, skin, frontT) {
        const t = C.t || 0, seed = C.seed | 0, E = C.eyes || {}, M = C.mouth || {};
        const onS = (az, v, k) => { const vv = mmClamp(v, -1, 1), rho = Math.sqrt(Math.max(0, 1 - vv * vv)) * r * (k || 1); return [rho * Math.sin(az), hy - r * vv * (k || 1), rho * Math.cos(az)]; };
        const beard3 = (X, Y, k) => {
            const q = X * X + Y * Y, zs = Math.sqrt(Math.max(0, k * k - q)), zc = Math.sqrt(Math.max(0, k * k - X * X)) * 0.92;
            const w = mmSmooth((-Y - 0.25) / 0.8), z = mmLerp(zs, zc, w);
            return [X * r, hy - Y * r, z * r];
        };
        const nd = C.nod || 0, cn = Math.cos(nd), sn = Math.sin(nd);
        const pr = (p) => bbPr(nd ? [p[0], hy + (p[1] - hy) * cn - p[2] * sn, (p[1] - hy) * sn + p[2] * cn] : p, yaw);
        const hairB = [];
        const hair3 = (az, v, k) => {
            if (v > -0.75)
                return onS(az, v, k);
            const R = k * r * 0.9;
            return [R * Math.sin(az), hy - r * v, R * Math.cos(az)];
        };
        const addHair = (az, v, k, rr) => { const p = pr(hair3(az, v, k)); hairB.push([p[0], p[1], rr * r, p[2]]); };
        if (P.hair === 'mane') {
            for (let i = 0; i <= 10; i++) {
                const az = Math.PI * (0.5 + 1.0 * i / 10);
                addHair(az, 0.62, 1.04, 0.4);
                addHair(az, 0.02, 1.12, 0.46);
            }
            for (let i = 0; i <= 8; i++) {
                const az = Math.PI * (0.62 + 0.76 * i / 8);
                addHair(az, -0.7, 1.12, 0.46);
                addHair(az, -1.3, 1.1, 0.42);
                addHair(az, -1.8, 1.05, 0.36);
            }
            for (let i = 0; i <= 4; i++) {
                const az = Math.PI * (-0.2 + 0.4 * i / 4);
                addHair(az, 0.93, 1.0, 0.27);
            }
        }
        else if (P.hair === 'fringe' || P.hair === 'pony') {
            for (let i = 0; i <= 12; i++) {
                const az = Math.PI * (0.56 + 0.88 * i / 12), k = mmC01((-Math.cos(az) - 0.17) / 0.83);
                addHair(az, mmLerp(-0.4, 0.22, k), 1.02, mmLerp(0.2, 0.28, k));
            }
        }
        else {
            for (let i = 0; i <= 12; i++) {
                const az = Math.PI * (0.56 + 0.88 * i / 12), k = mmC01((-Math.cos(az) - 0.17) / 0.83);
                addHair(az, mmLerp(-0.4, 0.22, k), 1.02, mmLerp(0.2, 0.28, k));
            }
            for (let i = 0; i <= 5; i++) {
                const az = Math.PI * (0.76 + 0.48 * i / 5);
                addHair(az, -0.5, 1.05, 0.34);
                addHair(az, -1.05, 1.06, 0.34);
                addHair(az, -1.55, 1.02, 0.3);
            }
        }
        let pony = null;
        if (P.hair === 'pony') {
            const a = pr(onS(Math.PI, 0.0, 1.0)), b = pr(hair3(Math.PI, -0.95, 1.12)), c = pr(hair3(Math.PI, -1.7, 1.08)), e = pr(hair3(Math.PI, -2.25, 1.02));
            const band = pr(onS(Math.PI, -0.3, 1.08));
            pony = { d: a[2], pts: [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]], [e[0], e[1]]], band };
        }
        const BEARD = [
            [-0.95, -0.3, 0.18], [0.95, -0.3, 0.18], [-0.98, -0.5, 0.25], [0.98, -0.5, 0.25],
            [-0.86, -0.72, 0.33], [0.86, -0.72, 0.33], [-0.6, -0.9, 0.36], [0.6, -0.9, 0.36],
            [-0.28, -1.0, 0.38], [0.28, -1.0, 0.38], [0, -1.02, 0.38],
            [-0.68, -1.12, 0.3], [0.68, -1.12, 0.3], [-0.38, -1.28, 0.34], [0.38, -1.28, 0.34], [0, -1.36, 0.36],
            [-0.62, -0.5, 0.24], [0.62, -0.5, 0.24], [-0.33, -0.68, 0.28], [0.33, -0.68, 0.28], [0, -0.72, 0.3],
        ];
        const beardB = [];
        for (const [X, Y, rr] of BEARD) {
            const p = pr(beard3(X, Y, 1.06));
            beardB.push([p[0], p[1], rr * r, p[2]]);
        }
        const tongues = [];
        if (P.beard === 'flame') {
            const TG = [[-0.72, -1.05, -0.95, -1.75, 0.2], [-0.38, -1.25, -0.5, -2.05, 0.22], [0, -1.35, 0.05, -2.3, 0.24], [0.38, -1.25, 0.52, -2.02, 0.22], [0.72, -1.05, 0.98, -1.7, 0.2]];
            for (const [x0, y0, x1, y1, w] of TG) {
                const a = pr(beard3(x0, y0, 1.06)), m = pr(beard3(mmLerp(x0, x1, 0.55) + (x1 - x0) * 0.25, mmLerp(y0, y1, 0.55), 1.06)), b = pr(beard3(x1, y1, 1.02));
                tongues.push({ d: m[2], pts: [[a[0], a[1]], [m[0], m[1]], [b[0], b[1]]], W: [w * r, w * r * 0.7, 0.02 * r] });
            }
        }
        const MUST = [[-0.36, -0.3, 0.2], [0.36, -0.3, 0.2], [-0.14, -0.26, 0.18], [0.14, -0.26, 0.18], [-0.54, -0.38, 0.15], [0.54, -0.38, 0.15]];
        const mustB = [];
        for (const [X, Y, rr] of MUST) {
            const p = pr(beard3(X, Y, 1.1));
            mustB.push([p[0], p[1], rr * r, p[2]]);
        }
        const hc = pr([0, hy, 0]);
        const behindB = (B) => B.filter(b => b[3] < hc[2] - 0.25 * r), frontB = (B) => B.filter(b => b[3] >= hc[2] - 0.25 * r);
        const showFace = Math.cos(yaw) > -0.3;
        const drawPony = () => {
            if (!pony)
                return;
            mmInk(g, bbStrand(pony.pts, [0.26 * r, 0.3 * r, 0.24 * r, 0.1 * r]), { fill: MM.bbGinger, lw, amp: amp * 0.6, seed: 111, bk, poly: false });
            mmInk(g, mmCirclePts(pony.band[0], pony.band[1], 0.24 * r, 0.1 * r, 12, 0, 0, 112), { fill: MM.bbK6, lw: lw * 0.9, amp: amp * 0.3, seed: 113, bk, poly: false });
        };
        const behind = () => {
            if (pony && pony.d < hc[2])
                drawPony();
            const hb = behindB(hairB);
            if (hb.length)
                bbBalls(g, hb, MM.bbGinger, lw, amp * 0.6, bk, 101);
            const bb = behindB(beardB);
            if (bb.length)
                bbBalls(g, bb, MM.bbGinger, lw, amp * 0.6, bk, 131, tongues.filter(q => q.d < hc[2] - 0.25 * r).map(q => bbStrand(q.pts, q.W)));
        };
        const head = () => {
            const circ = mmCirclePts(hc[0], hy, r, r, 30, 0, 0.02, 161 + seed);
            mmInk(g, circ, { fill: skin, lw, amp, seed: 162 + seed, bk, poly: false });
            const hf = frontB(hairB);
            if (hf.length)
                bbBalls(g, hf, MM.bbGinger, lw, amp * 0.6, bk, 121);
            let blink = 0;
            if (C.blink === undefined) {
                const bi = Math.floor((t + seed * 1.7) / 3.9);
                const bt = bi * 3.9 + mmH2(bi, 19 + seed) * 2.4 - seed * 1.7;
                blink = (t >= bt && t < bt + 0.12) ? 1 : 0;
            }
            else
                blink = C.blink;
            if (showFace) {
                for (const sd of [-1, 1]) {
                    const az = sd * P.eyeAz, a = az + yaw, vis = Math.cos(a);
                    if (vis < 0.05)
                        continue;
                    const c3 = pr(onS(az, P.eyeV, 1.0));
                    const rr = P.eyeR * r, rx = rr * Math.max(0.25, Math.pow(vis, 0.8)), ry = rr;
                    const EP = mmCirclePts(c3[0], c3[1], rx, ry, 16, 0, 0.02, 171 + sd);
                    mmInk(g, EP, { fill: MM.bbEye, amp: amp * 0.5, seed: 172 + sd, bk, poly: false });
                    const lk = E.look || [0, 0], lid = mmC01(Math.max(E.lid === undefined ? P.lid : E.lid, blink));
                    const px = c3[0] + lk[0] * rx * 0.45 + Math.sin(yaw) * rx * 0.3, py = c3[1] + lk[1] * ry * 0.4 + ry * 0.08;
                    if (lid < 0.85)
                        mmDot(g, px, py, P.pupil * r, MM.ink);
                    if (lid > 0.02) {
                        const ly = c3[1] - ry + 2 * ry * lid;
                        g.save();
                        g.beginPath();
                        mmTrace(g, EP, true);
                        g.clip();
                        g.fillStyle = skin;
                        g.fillRect(c3[0] - rx * 1.5, ly - 3 * ry, rx * 3, 3 * ry);
                        g.beginPath();
                        g.moveTo(c3[0] - rx * 1.3, ly);
                        g.lineTo(c3[0] + rx * 1.3, ly);
                        g.lineWidth = lw * 0.9;
                        g.strokeStyle = MM.ink;
                        g.stroke();
                        g.restore();
                    }
                    mmInk(g, EP, { lw: lw * 1.0, amp: amp * 0.5, seed: 172 + sd, bk, poly: false });
                }
            }
            const fb = frontB(beardB);
            if (fb.length)
                bbBalls(g, fb, MM.bbGinger, lw, amp * 0.6, bk, 141, tongues.filter(q => q.d >= hc[2] - 0.25 * r).map(q => bbStrand(q.pts, q.W)));
            if (showFace) {
                const mv = Math.cos(yaw);
                if (mv > 0.1) {
                    const c3 = pr(beard3(0, P.mouthV, 1.08)), w = P.mouthW * r * Math.max(0.35, mv), hh = 0.22 * r;
                    const mShape = M.shape || 'grin';
                    if (mShape === 'line')
                        mmInk(g, [[c3[0] - w, c3[1]], [c3[0] + w, c3[1]]], { closed: false, lw: lw * 1.1, amp: amp * 0.4, seed: 181, bk });
                    else if (mShape === 'o')
                        mmInk(g, mmCirclePts(c3[0], c3[1] + hh * 0.3, w * 0.4, hh * 0.7, 12, 0, 0, 182), { fill: MM.mouth, lw, amp: amp * 0.4, seed: 183, bk, poly: false });
                    else {
                        const open = mShape === 'smile' ? 0.35 : 1;
                        const GP = [[c3[0] - w, c3[1] - hh * 0.35], [c3[0] - w * 0.4, c3[1] - hh * 0.15], [c3[0] + w * 0.4, c3[1] - hh * 0.15], [c3[0] + w, c3[1] - hh * 0.35], [c3[0] + w * 0.62, c3[1] + hh * open * 0.75], [c3[0], c3[1] + hh * open], [c3[0] - w * 0.62, c3[1] + hh * open * 0.75]];
                        mmInk(g, GP, { fill: MM.mouth, lw, amp: amp * 0.4, seed: 184, bk, poly: false });
                    }
                }
                const fm = frontB(mustB);
                if (fm.length)
                    bbBalls(g, fm, MM.bbGinger, lw, amp * 0.5, bk, 151);
                const na = yaw, nvis = Math.cos(na);
                if (nvis > -0.1) {
                    const c3 = pr(onS(0, P.noseV, 1.1)), nr = P.noseR * r;
                    mmInk(g, mmCirclePts(c3[0], c3[1], nr * (0.8 + 0.2 * Math.abs(nvis)), nr * 0.92, 14, 0, 0.02, 191), { fill: skin, lw, amp: amp * 0.4, seed: 192, bk, poly: false });
                }
            }
            if (pony && pony.d >= hc[2])
                drawPony();
        };
        return { behind, head };
    }
    const OT = {
        REL: 0.4,
        bw: 0.82, bh: 0.5, bd: 0.4,
        tvY: 0.5, tvZ: 0.1,
        chest: [0, 0.3, 0.0, 0.2, 0.15, 0.2], hips: [0, 0.3, -0.38, 0.15, 0.13, 0.16],
        legF: [0.11, 0.02], legB: [0.12, -0.4], legW: 0.052, pawR: 0.05,
        tailW: 0.058, tipK: 0.3,
        fur: 'bbGinger', tip: 'otTip', fat: 1.25, legK: 1.45, tailK: 1.3,
        earW: 0.42, earH: 0.58,
        pitch: 0.13,
        stripes: 6,
        body: 'dog',
    };
    function otTune(C) { const T = C.tune ? Object.assign({}, OT, C.tune) : Object.assign({}, OT); if (C.body)
        T.body = C.body; return T; }
    function otEll(c, R, yaw, pitch, n) {
        const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
        const rx = [cy, 0, sy], ry = [-sy * sp, cp, cy * sp];
        const D = [R[0] * R[0], R[1] * R[1], R[2] * R[2]];
        const a = rx[0] * rx[0] * D[0] + rx[1] * rx[1] * D[1] + rx[2] * rx[2] * D[2];
        const b = rx[0] * ry[0] * D[0] + rx[1] * ry[1] * D[1] + rx[2] * ry[2] * D[2];
        const d = ry[0] * ry[0] * D[0] + ry[1] * ry[1] * D[1] + ry[2] * ry[2] * D[2];
        const l11 = Math.sqrt(a), l21 = b / l11, l22 = Math.sqrt(Math.max(1e-9, d - l21 * l21));
        const P = [];
        for (let i = 0; i < n; i++) {
            const th = (i / n) * Math.PI * 2, u = Math.cos(th), v = Math.sin(th);
            P.push([c[0] + l11 * u, c[1] + l21 * u + l22 * v]);
        }
        return P;
    }
    function otisDraw(g, C) {
        const P = otTune(C), H = C.h, yaw = C.yaw === undefined ? 0 : C.yaw, t = C.t || 0, pitch = P.pitch;
        const bk = mmBoil(t) + (C.seed | 0) * 23;
        const lw = Math.max(1.2, 0.00955 * H / P.REL) * (C.lw || 1), amp = Math.max(0.25, 0.0022 * H / P.REL) * (C.wob === undefined ? 1 : C.wob);
        const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
        const pr = (X, Hh, Z) => { const x = X * cyw + Z * syw, d = -X * syw + Z * cyw, Y = -Hh; return [x * H, (Y * cp + d * sp) * H, (d * cp - Y * sp) * H]; };
        const body = P.body;
        const fur = MM[P.fur] || MM.bbGinger || MM.otTan, tipC = P.tip ? MM[P.tip] : null;
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(C.sx || 1, C.sy || 1);
        const parts = [];
        const tvY0 = body === 'tv' ? 0.22 : body === 'pit' ? 0.46 : P.tvY, tvZ = body === 'tv' ? -0.02 : P.tvZ;
        const bw = P.bw, bh = P.bh, bd = body === 'tv' ? 0.5 : P.bd;
        const X0 = -bw / 2, X1 = bw / 2, Yt = tvY0 + bh, Yb2 = tvY0, Zf = tvZ + bd / 2, Zb = tvZ - bd / 2;
        const tvC = pr(0, tvY0 + bh / 2, tvZ);
        parts.push({ d: tvC[2], draw: () => otTV(g, C, P, pr, { X0, X1, Yt, Yb: Yb2, Zf, Zb }, yaw, pitch, lw, amp, bk, t, H) });
        for (const s of [-1, 1]) {
            const root = pr(s * (bw / 2 - 0.02), Yt - 0.03, Zb + bd * 0.3);
            parts.push({ d: root[2] - (s === 0 ? 0 : 0.001), draw: () => otEar(g, P, root, s, yaw, pitch, lw, amp, bk, H, t) });
        }
        if (body !== 'tv') {
            const ch = P.chest.slice(), hp = P.hips.slice();
            if (body === 'chi') {
                ch[3] = 0.13;
                ch[4] = 0.11;
                ch[5] = 0.16;
                hp[3] = 0.11;
                hp[4] = 0.1;
                ch[1] = hp[1] = 0.36;
            }
            if (body === 'pit') {
                ch[3] = 0.27;
                ch[4] = 0.2;
                ch[5] = 0.24;
                ch[1] = 0.29;
                hp[3] = 0.18;
                hp[4] = 0.15;
                hp[1] = 0.27;
                hp[2] = -0.36;
            }
            const fat = body === 'dog' ? (P.fat || 1) : 1;
            for (const E of [ch, hp]) {
                E[3] *= fat;
                E[4] *= 1 + (fat - 1) * 0.4;
                E[5] *= fat;
            }
            const lift = Math.max(0, ch[1] + ch[4] - tvY0 + 0.005);
            ch[1] -= lift;
            hp[1] -= lift;
            const bodyY = ch[1], legTop = bodyY - ch[4] * 0.3;
            const wideL = body === 'pit' ? 1.45 : body === 'dog' ? Math.max(1, 0.55 + 0.45 * fat) : 1;
            const legs = [[-P.legF[0] * wideL, P.legF[1]], [P.legF[0] * wideL, P.legF[1]], [-P.legB[0] * wideL, P.legB[1]], [P.legB[0] * wideL, P.legB[1]]];
            const legW = body === 'chi' ? 0.05 : body === 'pit' ? 0.095 : P.legW * (P.legK || 1);
            const cC0 = pr(ch[0], ch[1], ch[2]), hC0 = pr(hp[0], hp[1], hp[2]), dBody = Math.min(cC0[2], hC0[2]) + 0.001;
            legs.forEach(([lx, lz], i) => {
                const back = i >= 2, top = pr(lx, legTop, lz), knee = pr(lx * 1.02, (back ? 0.14 : 0.12), lz + (back ? -0.05 : 0.02)), paw = pr(lx * 1.04, 0.03, lz + 0.03);
                parts.push({ d: body === 'dog' && fat >= 1 ? dBody - 0.002 : top[2] - 0.02 * H, draw: () => {
                        const pw = pr(lx * 1.04, 0.032, lz + 0.05), pR = Math.max(P.pawR, legW * 0.78);
                        mmInk(g, otEll(pw, [pR * H, 0.042 * H, pR * 1.25 * H], yaw, pitch, 16), { fill: fur, lw, amp: amp * 0.5, seed: 305 + i, bk, poly: false });
                        mmTube(g, [[top[0], top[1]], [knee[0], knee[1]], [paw[0], paw[1] - 0.012 * H]], legW * H, fur, lw, { amp, seed: 301 + i, bk });
                    } });
            });
            const neckA = pr(0, bodyY + 0.08, ch[2] + 0.06), neckB = pr(0, tvY0 + 0.04, tvZ - 0.04);
            const cC = pr(ch[0], ch[1], ch[2]), hC = pr(hp[0], hp[1], hp[2]);
            parts.push({ d: Math.min(cC[2], hC[2]) + 0.001, draw: () => {
                    const E1 = otEll(cC, ch.slice(3).map(v => v * H), yaw, pitch, 26), E2 = otEll(hC, hp.slice(3).map(v => v * H), yaw, pitch, 26);
                    const neckW = (body === 'chi' ? 0.1 : body === 'pit' ? 0.22 : 0.15 * fat) * H;
                    g.lineJoin = 'round';
                    g.lineCap = 'round';
                    mmInk(g, E1, { lw: lw * 2, amp, seed: 311, bk, poly: false });
                    mmInk(g, E2, { lw: lw * 2, amp, seed: 312, bk, poly: false });
                    g.beginPath();
                    g.moveTo(neckA[0], neckA[1]);
                    g.lineTo(neckB[0], neckB[1]);
                    g.strokeStyle = MM.ink;
                    g.lineWidth = neckW + 2 * lw;
                    g.stroke();
                    const waistW = Math.min(ch[4], hp[4]) * (body === 'dog' && fat > 1 ? 1.9 : 1.5) * H;
                    g.beginPath();
                    g.moveTo(cC[0], cC[1]);
                    g.lineTo(hC[0], hC[1]);
                    g.lineWidth = waistW + 2 * lw;
                    g.stroke();
                    mmInk(g, E1, { fill: fur, amp, seed: 311, bk, poly: false });
                    mmInk(g, E2, { fill: fur, amp, seed: 312, bk, poly: false });
                    g.beginPath();
                    g.moveTo(cC[0], cC[1]);
                    g.lineTo(hC[0], hC[1]);
                    g.strokeStyle = fur;
                    g.lineWidth = waistW;
                    g.stroke();
                    g.beginPath();
                    g.moveTo(neckA[0], neckA[1]);
                    g.lineTo(neckB[0], neckB[1]);
                    g.strokeStyle = fur;
                    g.lineWidth = neckW;
                    g.stroke();
                } });
            const wag = (C.wag === undefined ? 1 : C.wag) * Math.sin(t * 9) * 0.07;
            const tr = [0, hp[1] + 0.06, hp[2] - hp[5] * 0.85], tm = [wag * 0.6, hp[1] + 0.2, hp[2] - hp[5] - 0.1], tt = [wag * 1.6 + 0.02, hp[1] + 0.38, hp[2] - hp[5] - 0.08];
            const T0 = pr(...tr), T1 = pr(...tm), T2 = pr(...tt);
            parts.push({ d: T0[2] + 0.001, draw: () => {
                    const Q = [[T0[0], T0[1]], [T1[0], T1[1]], [T2[0], T2[1]]];
                    mmTube(g, Q, P.tailW * (P.tailK || 1) * H, fur, lw, { amp, seed: 321, bk });
                    if (tipC) {
                        const k = 1 - P.tipK, a = [mmLerp(T1[0], T2[0], k * 0.9), mmLerp(T1[1], T2[1], k * 0.9)];
                        mmTube(g, [a, [T2[0], T2[1]]], P.tailW * (P.tailK || 1) * H, tipC, lw, { amp: amp * 0.5, seed: 322, bk });
                    }
                } });
        }
        else {
            const legs = [[X0 + 0.14, Zf - 0.08], [X1 - 0.14, Zf - 0.08], [X0 + 0.16, Zb + 0.1], [X1 - 0.16, Zb + 0.1]];
            legs.forEach(([lx, lz], i) => {
                const top = pr(lx, tvY0 + 0.02, lz), paw = pr(lx, 0.02, lz);
                parts.push({ d: top[2] - 0.3 * H, draw: () => {
                        mmTube(g, [[top[0], top[1]], [paw[0], paw[1]]], 0.1 * H, fur, lw, { amp, seed: 331 + i, bk, cap: 'butt' });
                        mmInk(g, otEll(pr(lx, 0.02, lz + 0.02), [0.065 * H, 0.03 * H, 0.075 * H], yaw, pitch, 14), { fill: fur, lw, amp: amp * 0.5, seed: 335 + i, bk, poly: false });
                    } });
            });
            const wag = Math.sin(t * 9) * 0.06;
            const T0 = pr(0, tvY0 + 0.1, Zb - 0.01), T1 = pr(wag * 0.5, tvY0 + 0.3, Zb - 0.12), T2 = pr(wag * 1.4 + 0.03, tvY0 + 0.52, Zb - 0.1);
            parts.push({ d: T0[2], draw: () => {
                    mmTube(g, [[T0[0], T0[1]], [T1[0], T1[1]], [T2[0], T2[1]]], P.tailW * H, fur, lw, { amp, seed: 341, bk });
                    if (tipC)
                        mmTube(g, [[mmLerp(T1[0], T2[0], 0.6), mmLerp(T1[1], T2[1], 0.6)], [T2[0], T2[1]]], P.tailW * H, tipC, lw, { amp: amp * 0.5, seed: 342, bk });
                } });
        }
        if (C.zoom) {
            const Z = [[-0.42, 0.12], [-0.05, 0.02], [0.3, -0.06], [0.55, 0.1]];
            parts.push({ d: -9e9, draw: () => Z.forEach(([zx, zy], i) => { const c = pr(zx * 0.9, zy * 0.1, 0.25 - i * 0.12); otMark(g, c[0], c[1] + 0.03 * H, 0.09 * H * C.zoom, i, lw, amp, bk); }) });
        }
        parts.sort((a, b) => a.d - b.d);
        for (const p of parts)
            p.draw();
        g.restore();
        return { top: C.y - (tvY0 + bh) * H * (C.sy || 1) };
    }
    function otMark(g, x, y, s, i, lw, amp, bk) {
        const P = [[x - s * 0.5, y + s * 0.2], [x - s * 0.1, y - s * 0.6], [x + s * 0.05, y - s * 0.05], [x + s * 0.35, y - s * 0.55], [x + s * 0.55, y + s * 0.25], [x, y + s * 0.5]];
        mmInk(g, P, { fill: MM.otRed, lw: lw * 0.8, amp: amp * 0.6, seed: 351 + i, bk, poly: false });
    }
    function otEar(g, P, root, s, yaw, pitch, lw, amp, bk, H, t) {
        const ox = s * 0.94 * Math.cos(yaw) + (-0.34) * Math.sin(yaw);
        const sgn = Math.sign(ox) || s, wk = Math.max(0.78, Math.abs(ox));
        const W = P.earW * H * wk, Hh = P.earH * H;
        const flop = Math.sin(t * 5 + s) * 0.02;
        const L = [[0.3, 0.12, 0.3], [0.62, 0.3, 0.3], [0.52, 0.62, 0.3], [0.3, 0.84, 0.24], [0.22, 0.45, 0.28]];
        const col = s < 0 ? MM.otBlue : MM.otPink;
        const pts = L.map(([u, v, rr]) => [root[0] + sgn * u * W, root[1] + (v + flop) * Hh * 0.9, rr * Math.min(W, Hh) * 0.95]);
        const cir = pts.map((b, i) => mmCirclePts(b[0], b[1], b[2] * (sgn * s > 0 ? 1 : 1), b[2], 14, 0, 0.05, 361 + i));
        for (let i = 0; i < cir.length; i++)
            mmInk(g, cir[i], { lw: lw * 2, amp, seed: 361 + i + (s > 0 ? 10 : 0), bk, poly: false });
        for (let i = 0; i < cir.length; i++)
            mmInk(g, cir[i], { fill: col, amp, seed: 361 + i + (s > 0 ? 10 : 0), bk, poly: false });
    }
    function otTV(g, C, P, pr, B, yaw, pitch, lw, amp, bk, t, H) {
        const { X0, X1, Yt, Yb, Zf, Zb } = B;
        const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
        const V = (X, Hh, Z) => { const p = pr(X, Hh, Z); return [p[0], p[1]]; };
        const vis = (nx, nup, nz) => ((-nx * syw + nz * cyw) * cp + nup * sp) > 0.02;
        const faces = [];
        if (vis(0, 0, -1))
            faces.push({ k: 'back', P: [V(X1, Yt, Zb), V(X0, Yt, Zb), V(X0, Yb, Zb), V(X1, Yb, Zb)] });
        if (vis(-1, 0, 0))
            faces.push({ k: 'side', P: [V(X0, Yt, Zb), V(X0, Yt, Zf), V(X0, Yb, Zf), V(X0, Yb, Zb)] });
        if (vis(1, 0, 0))
            faces.push({ k: 'side', P: [V(X1, Yt, Zf), V(X1, Yt, Zb), V(X1, Yb, Zb), V(X1, Yb, Zf)] });
        if (vis(0, 1, 0))
            faces.push({ k: 'top', P: [V(X0, Yt, Zb), V(X1, Yt, Zb), V(X1, Yt, Zf), V(X0, Yt, Zf)] });
        const frontOn = vis(0, 0, 1);
        for (const f of faces)
            mmInk(g, f.P, { fill: MM.otKhaki, lw, amp: amp * 0.6, seed: 401 + faces.indexOf(f), bk, poly: true });
        if (!frontOn)
            return;
        const F = (u, v) => V(mmLerp(X0, X1, u), mmLerp(Yt, Yb, v), Zf);
        const FP = [F(0, 0), F(1, 0), F(1, 1), F(0, 1)];
        const FW = mmInk(g, FP, { fill: MM.otPink, amp: amp * 0.6, seed: 411, bk, poly: true });
        g.save();
        g.beginPath();
        mmTrace(g, FW, true, true);
        g.clip();
        const n = P.stripes, samp = 18;
        for (let k = 0; k < n; k += 2) {
            const top = [], bot = [];
            for (let i = 0; i <= samp; i++) {
                const u = -0.05 + 1.1 * i / samp;
                top.push(F(u, k / n + (k === 0 ? -0.1 : Math.sin(u * 7 + k * 1.3) * 0.035)));
                bot.push(F(u, (k + 1) / n + Math.sin(u * 6.5 + k * 1.9 + 1) * 0.04));
            }
            const poly = [...top, ...bot.reverse()];
            g.beginPath();
            mmTrace(g, poly, true, true);
            g.fillStyle = MM.otBlue;
            g.fill();
            g.beginPath();
            mmTrace(g, bot.reverse(), false);
            g.lineWidth = lw * 0.8;
            g.strokeStyle = MM.ink;
            g.stroke();
            if (k > 0) {
                g.beginPath();
                mmTrace(g, top, false);
                g.lineWidth = lw * 0.8;
                g.strokeStyle = MM.ink;
                g.stroke();
            }
        }
        g.restore();
        mmInk(g, FP, { lw, amp: 0, poly: true });
        const s0 = 0.1, s1 = 0.6, v0 = 0.16, v1 = 0.84;
        const SP = [];
        const rc = 0.05;
        for (const [cu, cv, a0] of [[s1 - rc, v0 + rc * 1.6, -Math.PI / 2], [s1 - rc, v1 - rc * 1.6, 0], [s0 + rc, v1 - rc * 1.6, Math.PI / 2], [s0 + rc, v0 + rc * 1.6, Math.PI]])
            for (let i = 0; i <= 3; i++) {
                const a = a0 + (i / 3) * Math.PI / 2;
                SP.push(F(cu + Math.cos(a) * rc, cv + Math.sin(a) * rc * 1.6));
            }
        mmInk(g, SP, { fill: MM.otScreen, lw, amp: amp * 0.5, seed: 421, bk, poly: false });
        const S = C.screen || {}, expr = S.expr || 'smile';
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor(t / 3.3);
            const bt = bi * 3.3 + mmH2(bi, 97) * 2;
            blink = (t >= bt && t < bt + 0.1) ? 1 : 0;
        }
        else
            blink = C.blink;
        const su = (u) => mmLerp(s0, s1, u), sv = (v) => mmLerp(v0, v1, v);
        g.save();
        g.lineCap = 'round';
        g.strokeStyle = MM.ink;
        g.lineWidth = lw * 1.05;
        for (const eu of [0.36, 0.66]) {
            g.beginPath();
            if (blink || expr === 'happy') {
                const a = F(su(eu - 0.07), sv(0.34)), b = F(su(eu), sv(0.27)), c = F(su(eu + 0.07), sv(0.34));
                g.moveTo(a[0], a[1]);
                g.quadraticCurveTo(b[0], b[1], c[0], c[1]);
            }
            else if (expr === 'wide') {
                const c = F(su(eu), sv(0.3));
                g.arc(c[0], c[1], lw * 1.6, 0, Math.PI * 2);
            }
            else {
                const a = F(su(eu), sv(0.22)), b = F(su(eu + 0.004), sv(0.4));
                g.moveTo(a[0], a[1]);
                g.lineTo(b[0], b[1]);
            }
            g.stroke();
        }
        {
            const pts = [];
            for (let i = 0; i <= 8; i++) {
                const a = -Math.PI * 0.2 + (i / 8) * Math.PI * 1.25;
                pts.push(F(su(0.47) - Math.cos(a) * 0.035, sv(0.55) - Math.sin(a) * 0.07));
            }
            g.beginPath();
            mmTrace(g, pts, false);
            g.stroke();
        }
        {
            const a = F(su(0.36), sv(0.74)), b = F(su(0.51), sv(0.86)), c = F(su(0.66), sv(0.74));
            g.beginPath();
            g.moveTo(a[0], a[1]);
            g.quadraticCurveTo(b[0], b[1], c[0], c[1]);
            g.stroke();
        }
        if (C.whiskers) {
            g.strokeStyle = MM.otRed;
            g.lineWidth = lw * 0.8;
            for (const sd of [-1, 1])
                for (const k of [-1, 0, 1]) {
                    const a = F(su(0.47 + sd * 0.12), sv(0.6 + k * 0.05)), b = F(su(0.47 + sd * 0.3), sv(0.6 + k * 0.1));
                    g.beginPath();
                    g.moveTo(a[0], a[1]);
                    g.lineTo(b[0], b[1]);
                    g.stroke();
                }
        }
        g.restore();
        const p0 = 0.7, p1 = 0.86;
        const panelQ = (va, vb) => [F(p0, va), F(p1, va), F(p1, vb), F(p0, vb)];
        mmInk(g, panelQ(0.18, 0.46), { fill: MM.otKhaki, lw: lw * 0.9, amp: amp * 0.4, seed: 431, bk, poly: true });
        for (const v of [0.27, 0.37]) {
            const a = F(p0 + 0.04, v), b = F(p1 - 0.04, v);
            mmInk(g, [a, b], { closed: false, lw: lw * 0.9 });
        }
        mmInk(g, panelQ(0.52, 0.9), { fill: MM.otKhaki, lw: lw * 0.9, amp: amp * 0.4, seed: 432, bk, poly: true });
        for (const v of [0.62, 0.8]) {
            const c = F((p0 + p1) / 2, v), e = F((p0 + p1) / 2 + 0.045, v), rx = Math.abs(e[0] - c[0]) + 0.3, ry = (0.07 * (Yt - Yb)) * H * Math.cos(pitch) * 0.95;
            mmInk(g, mmCirclePts(c[0], c[1], Math.max(rx, 0.6), ry, 12, 0, 0, 433), { fill: MM.otBlue, lw: lw * 0.9, amp: amp * 0.3, seed: 434, bk, poly: false });
        }
    }
    Object.assign(MM, {
        hoLight: '#10A6B8',
        hoRed: '#EB6D83',
        hoBlue: '#6092DB',
        hoWhite: '#FFEDED',
        hoPupil: '#000000',
        hoBarbarossa: '#D7263D',
        hoBloom: '#F07A1A',
        hoArch: '#2FA84F',
        hoDoria: '#FFFFFF',
        hoPius: '#7B3FB5',
        hoTitania: '#EE6AA7',
        hoCapone: '#9FAFB4',
        hoMate: '#D7263D',
    });
    const HOLO_LOOKS = {
        one: { hue: 'hoLight', fill: 0.0, scan: 0.0, glow: 1.0, prism: 0, ink: 0 },
        fill: { hue: 'hoLight', fill: 0.2, scan: 0.55, glow: 1.0, prism: 0, ink: 0 },
        prism: { hue: 'hoWhite', fill: 0.1, scan: 0.45, glow: 0.8, prism: 1, ink: 0 },
        own: { hue: null, fill: 0.2, scan: 0.55, glow: 1.0, prism: 0, ink: 0 },
        ink: { hue: 'hoLight', fill: 0.34, scan: 0.5, glow: 0.55, prism: 0, ink: 1 },
    };
    const HOLO_LOOK_DEFAULT = 'fill';
    function hoAdd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
    function hoLerpP(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
    function hoProfile(prof, cx) {
        cx = cx || 0;
        const L = [], R = [];
        for (const [y, w] of prof) {
            R.push([cx + w, y]);
            L.push([cx - w, y]);
        }
        return R.concat(L.reverse());
    }
    function hoIK2(S, H, a, b, bend) {
        let dx = H[0] - S[0], dy = H[1] - S[1], d = Math.hypot(dx, dy) || 1e-6;
        const dm = (a + b) * 0.999;
        if (d > dm) {
            dx *= dm / d;
            dy *= dm / d;
            d = dm;
        }
        const along = (a * a - b * b + d * d) / (2 * d), off = Math.sqrt(Math.max(0, a * a - along * along));
        const ux = dx / d, uy = dy / d;
        return [[S[0], S[1]], [S[0] + ux * along - uy * off * bend, S[1] + uy * along + ux * off * bend], [S[0] + dx, S[1] + dy]];
    }
    function hoMitt(x, y, ang, s, o) {
        o = o || {};
        const ca = Math.cos(ang), sa = Math.sin(ang), side = o.side || 1, fist = o.fist || 0;
        const at = (f, q) => [x + ca * f - sa * q * side, y + sa * f + ca * q * side];
        if (fist > 0.5) {
            const P = [];
            for (let i = 0; i < 14; i++) {
                const a = i / 14 * Math.PI * 2;
                P.push(at(0.42 * s + Math.cos(a) * 0.42 * s, Math.sin(a) * 0.38 * s));
            }
            return P;
        }
        return [at(0, -0.2 * s), at(0.28 * s, -0.27 * s), at(0.62 * s, -0.3 * s), at(0.9 * s, -0.2 * s), at(1.0 * s, 0),
            at(0.9 * s, 0.2 * s), at(0.62 * s, 0.3 * s), at(0.5 * s, 0.34 * s), at(0.52 * s, 0.56 * s), at(0.36 * s, 0.6 * s),
            at(0.22 * s, 0.36 * s), at(0, 0.2 * s)];
    }
    function hoArm(sh, P, side, a, b) {
        const L = hoIK2(sh, [sh[0] + side * P[0], sh[1] + P[1]], a, b, -side * P[2]);
        return { L, ang: Math.atan2(L[2][1] - L[1][1], L[2][0] - L[1][0]), fist: P[3] || 0, side, hand: L[2] };
    }
    function hoDrawArm(K, A, w, m) { K.tube(A.L, w); K.shape(hoMitt(A.L[2][0], A.L[2][1], A.ang, m, { fist: A.fist, side: -A.side })); }
    function hoTaper(P, w0, w1) {
        const n = P.length, Lf = [], Rt = [];
        for (let i = 0; i < n; i++) {
            const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)];
            let tx = b[0] - a[0], ty = b[1] - a[1];
            const l = Math.hypot(tx, ty) || 1;
            tx /= l;
            ty /= l;
            const w = mmLerp(w0, w1, i / (n - 1)) / 2;
            Lf.push([P[i][0] - ty * w, P[i][1] + tx * w]);
            Rt.push([P[i][0] + ty * w, P[i][1] - tx * w]);
        }
        return Lf.concat(Rt.reverse());
    }
    function hoScallop(cx, cy, rx, ry, n, d, rot, m) {
        const P = [], M = m || n * 6, c = Math.cos(rot || 0), s = Math.sin(rot || 0);
        for (let i = 0; i < M; i++) {
            const a = i / M * Math.PI * 2, k = 1 - d * (1 - Math.abs(Math.cos(a * n / 2)));
            const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
            P.push([cx + x * c - y * s, cy + x * s + y * c]);
        }
        return P;
    }
    function hoSpiral(cx, cy, r0, r1, turns, a0, dir, n) {
        const P = [];
        n = n || 28;
        for (let i = 0; i < n; i++) {
            const u = i / (n - 1), a = a0 + dir * u * turns * Math.PI * 2, r = mmLerp(r0, r1, u);
            P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        }
        return P;
    }
    function hoPump(x, dir) {
        const d = dir || 1;
        return [[x - d * 0.2, -0.62], [x + d * 0.14, -0.58], [x + d * 0.62, -0.12], [x + d * 0.72, 0], [x + d * 0.02, 0], [x - d * 0.04, -0.2],
            [x - d * 0.14, -0.2], [x - d * 0.17, 0], [x - d * 0.27, 0], [x - d * 0.27, -0.3]];
    }
    function hoKit() {
        const K = { parts: [], face: [] };
        K.shape = (P, o) => { K.parts.push(Object.assign({ kind: 'shape', P }, o || {})); };
        K.tube = (P, w, o) => { K.parts.push(Object.assign({ kind: 'tube', P, w }, o || {})); };
        K.line = (P, o) => { K.parts.push(Object.assign({ kind: 'line', P }, o || {})); };
        K.dot = (p, r, o) => { K.parts.push(Object.assign({ kind: 'dot', P: [p], r }, o || {})); };
        return K;
    }
    function hoFace(K, F, C, cx, cy) {
        const yaw = mmClamp(C.yaw || 0, -0.9, 0.9), sy = Math.sin(yaw), cyw = Math.cos(yaw);
        const t = C.t || 0, seed = C.seed | 0;
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor((t + seed * 1.3) / 3.3);
            const bt = bi * 3.3 + mmH2(bi, 40 + seed) * 2.2 - seed * 1.3;
            blink = (t >= bt && t < bt + 0.12) ? 1 : 0;
        }
        else
            blink = C.blink;
        const lk = C.gaze || F.gaze || [0, 0];
        for (const s of [-1, 1]) {
            const vis = mmClamp(cyw + s * sy * 0.35, 0.35, 1);
            const ex = cx + (s * F.eyeX) * cyw + sy * 0.55, ey = cy + F.eyeY, rx = F.eyeR * vis, ry = F.eyeR;
            K.face.push({ kind: 'eye', x: ex, y: ey, rx, ry, pupil: F.pupil || 0.075, look: lk, lid: Math.max(F.lid || 0, blink, C.lid || 0, C.wink === s ? 1 : 0), s,
                brow: (F.brow || 0) * (C.browK === undefined ? 1 : C.browK), browY: F.browY === undefined ? -1.25 : F.browY, lash: F.lash || 0, shades: F.shades || 0 });
        }
        const open = C.talk === true ? holoChatter(t, seed) : mmC01(C.talk || 0);
        K.face.push({ kind: 'mouth', x: cx + (F.mouthX || 0) + sy * 0.5, y: cy + F.mouthY, w: F.mouthW * (0.75 + 0.25 * cyw), open, smirk: (F.smirk || 0) + (C.smirk || 0), teeth: F.teeth || 0 });
        if (F.shades)
            K.face.push({ kind: 'shades', x: cx + sy * 0.55, y: cy + F.eyeY, sep: F.eyeX * cyw, r: F.eyeR * 1.35 });
        if (F.nose)
            K.face.push({ kind: 'nose', x: cx + sy * 0.62, y: cy + F.noseY, s: F.nose, side: sy >= 0 ? 1 : -1 });
    }
    function holoChatter(t, seed) {
        const tq = mmTwos(t), v = mmVN1(tq * 6.3, 300 + (seed | 0)), rest = mmVN1(tq * 0.9, 310 + (seed | 0));
        return rest < 0.3 ? 0 : mmC01((v - 0.22) * 1.6);
    }
    const HOLO_WHO = {};
    function HO_BEARD(wv, dy) {
        return [[-0.96, -6.55], [-0.5, -6.28], [0, -6.36], [0.5, -6.28], [0.96, -6.55], [1.08, -5.95], [0.92, -5.3], [1.12 + wv(7) * 0.5, -4.85],
            [0.55, -4.98], [0.28 + wv(8) * 0.5, -4.42], [-0.12, -4.9], [-0.62 + wv(9) * 0.5, -4.5], [-0.72, -5.0], [-1.22 + wv(9), -4.92], [-0.95, -5.4], [-1.1, -5.95]].map(([x, y]) => [x, y + dy]);
    }
    HOLO_WHO.barbarossa = {
        seed: 11, top: 7.7, lw: 0.1, own: 'hoBarbarossa', tall: 1.0,
        poses: {
            rest: { R: [0.25, 2.05, 1, 1], L: [0.55, -0.35, -1, 0], skull: 1 },
            fists: { R: [-0.9, 0.35, -1, 1], L: [-0.55, -0.15, -1, 1] },
            shout: { R: [0.25, 2.05, 1, 1], L: [1.0, -2.4, 1, 1] },
        },
        build(K, C) {
            const hc = -6.7, t = C.t || 0;
            let pose = C.poseObj || this.poses[C.pose] || this.poses.rest;
            const fid = C.fidget || 0;
            if (fid && pose.skull)
                pose = Object.assign({}, pose, { L: [pose.L[0] + 0.14 * fid * Math.sin(t * 3.1), pose.L[1] + 0.12 * fid * Math.sin(t * 2.3 + 1), pose.L[2], pose.L[3]] });
            const sRoll = C.skullRoll !== undefined ? C.skullRoll : (fid ? 0.55 * Math.sin(t * 2.6) + 0.25 * Math.sin(t * 5.3 + 0.7) : 0);
            const wv = (i) => 0.13 * Math.sin(t * 2.3 + i * 0.9);
            K.shape([[0.72, -7.42], [0.45, -7.82], [-0.25, -7.98], [-1.05, -7.95], [-2.25 + wv(1), -8.5], [-1.85 + wv(1), -7.85],
                [-3.15 + wv(2), -7.72], [-2.3 + wv(2), -7.25], [-3.35 + wv(3), -6.72], [-2.35 + wv(3), -6.55], [-2.85 + wv(4), -6.0],
                [-1.8, -5.95], [-1.05, -6.15], [-0.45, -6.9], [0.3, -7.25]]);
            const pg = C.__mir || 1, PG = (P) => P.map(([x, y]) => [x * pg, y]);
            K.tube(PG([[-0.72, -2.85], [-0.98, -1.4]]), 0.74);
            K.shape(PG([[-1.32, -1.62], [-0.66, -1.62], [-0.8, -1.2], [-1.24, -1.2]]));
            K.shape(PG([[-1.2, -1.24], [-0.86, -1.24], [-1.17, -0.02], [-1.33, -0.02]]));
            K.tube(PG([[0.72, -2.85], [0.95, -1.45], [0.98, -0.5]]), 0.68);
            K.shape(PG([[0.52, -1.0], [1.42, -1.02], [1.46, -0.34], [1.98, -0.25], [2.02, 0], [0.56, 0], [0.5, -0.5]]));
            const arm = (side, P) => {
                const sh = [side * 2.2, -5.25], tgt = [sh[0] + side * P[0], sh[1] + P[1]];
                const L = hoIK2(sh, tgt, 1.45, 1.4, -side * P[2]);
                return { L, ang: Math.atan2(L[2][1] - L[1][1], L[2][0] - L[1][0]), fist: P[3], side };
            };
            const aR = arm(-1, pose.R), aL = arm(1, pose.L);
            const drawArm = (A) => { K.tube(A.L, 0.62); K.shape(hoMitt(A.L[2][0], A.L[2][1], A.ang, 0.9, { fist: A.fist, side: -A.side })); };
            K.shape([[-2.6, -5.02], [-2.35, -5.52], [-1.4, -5.78], [0, -5.84], [1.4, -5.78], [2.35, -5.52], [2.6, -5.02], [2.05, -4.15],
                [1.3, -3.15], [1.22, -2.7], [0, -2.6], [-1.22, -2.7], [-1.3, -3.15], [-2.05, -4.15]]);
            K.line([[-0.95, -5.6], [-0.3, -4.3], [0, -3.85], [0.3, -4.3], [0.95, -5.6]], { w: 0.8 });
            K.shape([[-1.38, -3.3], [0, -3.22], [1.38, -3.3], [1.32, -2.88], [0, -2.8], [-1.32, -2.88]], { poly: false });
            K.shape([[-1.2, -3.2], [-1.75 + wv(5), -2.55], [-2.05 + wv(6), -1.95], [-1.62 + wv(6), -2.1], [-1.45, -2.55], [-1.05, -2.9]], { poly: false });
            K.shape(mmCirclePts(-1.22, -3.05, 0.26, 0.24, 10, 0, 0.02, 9));
            drawArm(aR);
            K.shape(mmCirclePts(0, hc, 1.0, 1.0, 26, 0, 0.02, 3));
            if (C.beard !== false)
                K.shape(HO_BEARD(wv, 0));
            hoFace(K, { eyeX: 0.42, eyeY: -0.1, eyeR: 0.32, pupil: 0.085, mouthY: 0.72, mouthW: 0.4, brow: 0.6, browY: -1.02, nose: 0.2, noseY: 0.3 }, C, 0, hc);
            drawArm(aL);
            if (C.bindle) {
                const h = aR.L[2], sw = 0.12 * Math.sin(t * 3.2), e = [h[0] - 2.1, h[1] - 1.55];
                K.line([[h[0] + 0.35, h[1] + 0.25], e], { w: 0.75 });
                const c = [e[0] - 0.15 + sw, e[1] + 0.55];
                K.shape(mmCirclePts(c[0], c[1], 0.62, 0.55, 16, 0.2, 0.04, 21));
                K.shape([[e[0] - 0.2, e[1] + 0.05], [e[0] + 0.25, e[1] - 0.18], [e[0] + 0.12, e[1] + 0.22]]);
            }
            if (pose.skull && !aL.fist) {
                const hx = aL.L[2][0] + 0.2, hy = aL.L[2][1] - 0.95, cr = Math.cos(sRoll), sr = Math.sin(sRoll);
                const R = (P) => P.map(([x, y]) => [hx + (x - hx) * cr - (y - hy) * sr, hy + (x - hx) * sr + (y - hy) * cr]);
                K.shape(R([[hx - 0.25, hy + 0.3], [hx + 0.25, hy + 0.3], [hx + 0.21, hy + 0.74], [hx - 0.21, hy + 0.74]]));
                K.shape(R(mmCirclePts(hx, hy, 0.56, 0.5, 18, 0, 0.02, 5)));
                K.dot(R([[hx - 0.2, hy + 0.06]])[0], 0.13, { hole: 1 });
                K.dot(R([[hx + 0.2, hy + 0.06]])[0], 0.13, { hole: 1 });
                K.line(R([[hx - 0.07, hy + 0.5], [hx - 0.07, hy + 0.72]]), { w: 0.6 });
                K.line(R([[hx + 0.07, hy + 0.5], [hx + 0.07, hy + 0.72]]), { w: 0.6 });
            }
        },
    };
    HOLO_WHO.bloom = {
        seed: 21, top: 7.2, lw: 0.1, own: 'hoBloom', tall: 1.0,
        poses: {
            rest: { R: [0.25, 1.75, 1, 0], L: [1.25, -0.35, -1, 0] },
            bow: { R: [-0.2, 1.8, 1, 0], L: [-0.2, 1.8, 1, 0], bow: 1 },
        },
        build(K, C) {
            const pose = this.poses[C.pose] || this.poses.rest, t = C.t || 0, bw = pose.bow ? 0.35 : 0;
            const sit = C.throne ? 1 : 0, dy = sit ? 1.15 : 0, hc = -5.35 + dy, U = (P) => P.map(([x, y]) => [x, y + dy]);
            if (sit) {
                K.shape(hoScallop(0, -3.55, 2.3, 2.75, 7, 0.07));
                for (const [x, y, rx, ry] of [[-1.62, -5.05, 0.22, 0.3], [1.58, -4.35, 0.2, 0.26], [-1.72, -2.85, 0.18, 0.24], [1.7, -5.55, 0.14, 0.18]]) {
                    const P = mmCirclePts(x, y, rx, ry, 12, 0.3, 0.05, 30);
                    K.line(P.concat([P[0]]), { w: 0.6 });
                }
                for (const [x0, x1, y1, wv] of [[-1.05, -1.4, 0.05, 0.1], [0.25, 0.15, 0.2, -0.08], [1.1, 1.38, 0.0, 0.08]]) {
                    const P = [];
                    for (let i = 0; i < 6; i++) {
                        const u = i / 5;
                        P.push([mmLerp(x0, x1, u) + Math.sin(u * Math.PI * 2 + (t * 1.7 + x0)) * wv * u, mmLerp(-0.6, y1, u)]);
                    }
                    K.shape(hoTaper(P, 0.3, 0.1));
                }
                K.shape(hoScallop(0, -0.95, 1.95, 0.72, 6, 0.1));
            }
            else {
                K.shape([[-0.85, -4.55], [-1.7, -3.95], [-2.05, -3.2], [-2.45, -2.9], [-2.3, -2.2], [-2.8, -1.75], [-2.7, -1.05], [-3.35, -0.75],
                    [-3.4, -0.25], [-3.95, -0.1], [-3.55, 0.03], [-2.6, 0.02], [-1.5, 0.03], [0, 0], [1.5, 0.03], [2.05, -0.1], [2.35, -0.7],
                    [2.05, -1.35], [2.3, -2.0], [1.85, -2.6], [1.95, -3.3], [1.45, -3.95], [0.85, -4.55]]);
            }
            if (sit)
                K.shape([[0.72, -3.2], [0.6, -2.45], [0.48, -1.85], [1.05, -1.55], [1.3, -1.2], [1.38, -0.4], [1.0, -0.28], [0.5, -0.38], [0, -0.28],
                    [-0.5, -0.38], [-1.0, -0.28], [-1.38, -0.4], [-1.3, -1.2], [-1.05, -1.55], [-0.48, -1.85], [-0.6, -2.45], [-0.72, -3.2]]);
            else
                K.shape([[0.72, -4.35], [0.6, -3.6], [0.48, -3.0], [0.85, -2.2], [1.4, -1.1], [1.9, -0.06], [1.42, 0.03], [0.95, -0.1], [0.48, 0.03], [0, -0.1],
                    [-0.48, 0.03], [-0.95, -0.1], [-1.42, 0.03], [-1.9, -0.06], [-1.4, -1.1], [-0.85, -2.2], [-0.48, -3.0], [-0.6, -3.6], [-0.72, -4.35]]);
            for (const u of [-0.55, -0.2, 0.2, 0.55])
                K.line(U([[u * 1.05, -4.25], [u * 0.62, -3.4], [u * 0.8, -3.02]]), { w: 0.6 });
            if (sit)
                for (const u of [-1.0, -0.5, 0.5, 1.0])
                    K.line([[u * 0.35, -1.8], [u * 0.8, -1.2], [u, -0.36]], { w: 0.6 });
            else
                for (const u of [-1.42, -0.48, 0.48, 1.42])
                    K.line([[u * 0.3, -2.95], [u * 0.62, -1.6], [u, -0.12]], { w: 0.6 });
            if (sit)
                for (const q of [-1, 1])
                    K.shape([[q * 1.3, -2.45], [q * 1.95, -2.55], [q * 2.32, -2.3], [q * 2.3, -1.6], [q * 1.95, -1.42], [q * 1.4, -1.5], [q * 1.25, -2.0]]);
            const PR = sit ? [0.85, 0.85, 1, 0] : pose.R;
            const aR = hoArm([-0.92, -4.1 + dy], PR, -1, 1.15, 1.1), aL = hoArm([0.92, -4.1 + dy], pose.L, 1, 1.15, 1.1);
            hoDrawArm(K, aR, 0.3, 0.55);
            hoDrawArm(K, aL, 0.3, 0.55);
            K.shape(hoScallop(0, -4.42 + dy, 1.72, 0.5, 9, 0.16));
            const hy = hc + bw, egg = [];
            for (let i = 0; i < 30; i++) {
                const a = i / 30 * Math.PI * 2, up = Math.sin(a) < 0;
                egg.push([Math.cos(a) * (up ? 1 - 0.2 * Math.sin(a) * Math.sin(a) : 1), hy + Math.sin(a) * (up ? 1.85 : 1.0)]);
            }
            K.shape(egg);
            const half = (y) => { const u = mmC01((hy - y) / 1.85); return Math.sqrt(Math.max(0, 1 - u * u)) * (1 - 0.2 * u * u) * 0.94; };
            for (const yy of [hy - 0.66, hy - 1.18, hy - 1.58]) {
                const w = half(yy);
                K.line([[-w, yy + 0.05], [-w * 0.5, yy - 0.04], [0, yy + 0.03], [w * 0.5, yy - 0.05], [w, yy + 0.04]], { w: 0.6 });
            }
            for (const [x, ya, yb] of [[-0.62, 0.66, 1.18], [-0.12, 0.66, 1.18], [0.42, 0.66, 1.18], [-0.35, 1.18, 1.58], [0.22, 1.18, 1.58], [-0.05, 1.58, 1.8]])
                K.line([[x, hy - ya], [x + 0.06, hy - (ya + yb) / 2], [x - 0.02, hy - yb]], { w: 0.6 });
            for (const [x, y0, sc, tilt] of [[-0.42, hy - 1.66, 0.75, -0.35], [0, hy - 1.88, 1.0, 0], [0.42, hy - 1.66, 0.75, 0.35]]) {
                const b = 0.04 * Math.sin(t * 3.1 + x * 5), sx = Math.sin(tilt), cx2 = Math.cos(tilt);
                const st = [[x - 0.07 * sc, y0], [x + 0.07 * sc, y0], [x + 0.07 * sc + sx * 0.32 * sc, y0 - 0.3 * sc * cx2 + b], [x - 0.07 * sc + sx * 0.32 * sc, y0 - 0.3 * sc * cx2 + b]];
                K.shape(st);
                const cxp = x + sx * 0.36 * sc, cyp = y0 - 0.32 * sc * cx2 + b;
                const cap = [];
                for (let i = 0; i <= 10; i++) {
                    const a = Math.PI + i / 10 * Math.PI;
                    cap.push([cxp + Math.cos(a) * 0.3 * sc, cyp + Math.sin(a) * 0.26 * sc]);
                }
                K.shape(cap);
            }
            hoFace(K, { eyeX: 0.4, eyeY: -0.02, eyeR: 0.28, pupil: 0.075, lid: 0.22, lash: 1, mouthY: 0.52, mouthW: 0.32, smirk: 0.25, nose: 0.14, noseY: 0.28 }, C, 0, hy);
        },
    };
    HOLO_WHO.arch = {
        seed: 31, top: 8.6, lw: 0.1, own: 'hoArch', tall: 1.08,
        poses: {
            rest: { R: [0.12, 1.85, 1, 1], L: [-0.45, 1.15, 1, 0], calc: 1 },
            win: { R: [0.45, -2.5, 1, 1], L: [0.45, -2.5, 1, 1] },
        },
        build(K, C) {
            const hc = -7.6, pose = this.poses[C.pose] || this.poses.rest;
            K.shape([[0, hc - 1.16], [0.92, hc - 0.9], [1.25, hc - 0.15], [1.26, hc + 0.55], [1.1, hc + 1.02], [0.72, hc + 0.62], [0, hc + 0.3],
                [-0.72, hc + 0.62], [-1.1, hc + 1.02], [-1.26, hc + 0.55], [-1.25, hc - 0.15], [-0.92, hc - 0.9]]);
            const pa = [1.55, hc - 0.62], pb = [-1.75, hc - 0.18];
            K.shape(hoTaper([hoLerpP(pa, pb, 0.12), pb], 0.26, 0.26));
            K.shape([pa, hoLerpP(pa, pb, 0.12).map((v, i) => v + (i ? -0.13 : 0)), hoLerpP(pa, pb, 0.12).map((v, i) => v + (i ? 0.13 : 0))]);
            K.shape(hoTaper([hoLerpP(pa, pb, 0.94), hoLerpP(pa, pb, 1.04)], 0.3, 0.3));
            K.line([hoLerpP(pa, pb, 0.9).map((v, i) => v + (i ? -0.14 : 0)), hoLerpP(pa, pb, 0.9).map((v, i) => v + (i ? 0.14 : 0))], { w: 0.6 });
            K.tube([[0.42, -3.95], [0.5, -2.1], [0.52, -0.62]], 0.52);
            K.shape(hoPump(0.52, 1));
            K.tube([[-0.42, -3.95], [-0.02, -2.15], [0.18, -0.66]], 0.52);
            K.shape(hoPump(0.2, -1));
            K.tube([[0, hc + 0.75], [0, hc + 1.4]], 0.38);
            K.shape([[-1.62, hc + 1.33], [-1.15, hc + 1.18], [-0.32, hc + 1.12], [0.32, hc + 1.12], [1.15, hc + 1.18], [1.62, hc + 1.33], [1.25, hc + 2.25],
                [0.72, hc + 3.0], [1.02, hc + 3.62], [0, hc + 3.72], [-1.02, hc + 3.62], [-0.72, hc + 3.0], [-1.25, hc + 2.25]]);
            K.line([[-0.32, hc + 1.14], [-0.08, hc + 2.2], [0, hc + 2.45], [0.08, hc + 2.2], [0.32, hc + 1.14]], { w: 0.75 });
            K.line([[-0.3, hc + 1.5], [-0.52, hc + 1.42]], { w: 0.6 });
            K.line([[0.3, hc + 1.5], [0.52, hc + 1.42]], { w: 0.6 });
            K.dot([0, hc + 2.85], 0.08);
            if (C.armour) {
                K.shape([[-0.6, hc + 0.92], [0.6, hc + 0.92], [0.8, hc + 1.36], [-0.8, hc + 1.36]]);
                K.line([[-0.7, hc + 1.14], [0.7, hc + 1.14]], { w: 0.55 });
                K.shape([[-1.08, hc + 1.3], [1.08, hc + 1.3], [1.2, hc + 5.4], [-1.2, hc + 5.4]]);
                K.line([[-1.12, hc + 3.55], [1.12, hc + 3.55]], { w: 1.0 });
                const A = HO_ARCH_ARMS(hc);
                K.shape(A.shield);
                K.line([[-A.w, A.chief], [A.w, A.chief]], { w: 0.6 });
                for (const fx of [-0.44, 0, 0.44])
                    for (const f of hoFleur(fx, A.y + 0.2, 0.16))
                        K.shape(f, { w: 0.5 });
                for (const y of A.bars) {
                    const w = A.wAt(y);
                    K.line([[-w, y], [w, y]], { w: 0.5 });
                }
                K.shape(mmCirclePts(0, A.cy, A.cr, A.cr, 20, 0, 0, 0), { w: 0.6 });
            }
            const aR = hoArm([-1.3, hc + 1.5], pose.R, -1, 1.3, 1.25), aL = hoArm([1.3, hc + 1.5], pose.L, 1, 1.3, 1.25);
            hoDrawArm(K, aR, 0.34, 0.58);
            K.shape(mmCirclePts(0, hc, 1.0, 1.0, 26, 0, 0.02, 4));
            const fr = [];
            for (let i = 0; i <= 12; i++) {
                const a = Math.PI + 0.26 + i / 12 * (Math.PI - 0.52);
                fr.push([Math.cos(a) * 1.06, hc + Math.sin(a) * 1.08]);
            }
            fr.push([0.98, hc - 0.36], [-0.98, hc - 0.36]);
            K.shape(fr);
            hoFace(K, { eyeX: 0.4, eyeY: 0.02, eyeR: 0.28, pupil: 0.075, lash: 1.1, mouthY: 0.56, mouthW: 0.34, smirk: 0.7, nose: 0.15, noseY: 0.3 }, C, 0, hc);
            hoDrawArm(K, aL, 0.34, 0.58);
            if (pose.calc) {
                const cx = aL.hand[0] + 0.1, cy = aL.hand[1] - 0.55;
                K.shape([[cx - 0.4, cy - 0.55], [cx + 0.4, cy - 0.55], [cx + 0.4, cy + 0.55], [cx - 0.4, cy + 0.55]]);
                K.shape([[cx - 0.28, cy - 0.43], [cx + 0.28, cy - 0.43], [cx + 0.28, cy - 0.15], [cx - 0.28, cy - 0.15]], { w: 0.6 });
                for (let i = 0; i < 3; i++)
                    for (let j = 0; j < 3; j++)
                        K.dot([cx - 0.22 + i * 0.22, cy + 0.05 + j * 0.18], 0.05);
                K.shape(hoMitt(aL.hand[0], aL.hand[1], aL.ang, 0.58, { side: -1 }));
            }
            if (C.armour)
                for (const q of [-1, 1]) {
                    const sx = q * 1.36, sy = hc + 1.42, dome = [];
                    for (let i = 0; i <= 16; i++) {
                        const th = Math.PI * i / 16;
                        dome.push([sx + 0.56 * Math.cos(th), sy - 0.62 * Math.sin(th)]);
                    }
                    for (let i = 1; i < 8; i++) {
                        const u = i / 8;
                        dome.push([sx - 0.56 + 1.12 * u, sy + 0.22 * Math.sin(u * Math.PI)]);
                    }
                    K.shape(dome);
                    K.line([[sx - 0.38, sy - 0.12], [sx - 0.2, sy - 0.28], [sx, sy - 0.34], [sx + 0.2, sy - 0.28], [sx + 0.38, sy - 0.12]], { w: 0.55 });
                }
        },
    };
    function HO_ARCH_ARMS(hc) {
        const w = 0.72, y = hc + 1.72, h = 1.55, chief = y + 0.42;
        const wAt = (yy) => { const u = (yy - y) / h; return u < 0.55 ? w : w * Math.max(0, 1 - (u - 0.55) / 0.45 * 0.92); };
        const shield = [[-w, y], [w, y], [w, y + h * 0.55], [w * 0.62, y + h * 0.82], [0, y + h], [-w * 0.62, y + h * 0.82], [-w, y + h * 0.55]];
        const bars = [];
        for (let i = 1; i < 4; i++)
            bars.push(chief + i * (h - 0.42) / 4.4);
        return { w, y, h, chief, wAt, shield, bars, cy: chief + (h - 0.42) * 0.42, cr: 0.24 };
    }
    function hoFleur(x, y, s) {
        const mid = [[x, y - s * 1.25], [x + s * 0.3, y - s * 0.55], [x + s * 0.16, y + s * 0.1], [x - s * 0.16, y + s * 0.1], [x - s * 0.3, y - s * 0.55]];
        const side = (q) => [[x + q * s * 0.12, y - s * 0.05], [x + q * s * 0.55, y - s * 0.65], [x + q * s * 0.95, y - s * 0.45], [x + q * s * 0.8, y - s * 0.12], [x + q * s * 0.6, y - s * 0.3], [x + q * s * 0.3, y + s * 0.15]];
        const band = [[x - s * 0.45, y + s * 0.08], [x + s * 0.45, y + s * 0.08], [x + s * 0.45, y + s * 0.3], [x - s * 0.45, y + s * 0.3]];
        return [side(-1), side(1), mid, band];
    }
    function hoArchArms(g, r, a, mode) {
        if (!r || !r.top)
            return;
        a = a === undefined ? 0.5 : a;
        const k = r.k, top = 8.6, X = (p) => [r.top[0] + (r.mir || 1) * k * p[0], r.top[1] + k * (p[1] + top)], hc = -7.6, A = HO_ARCH_ARMS(hc);
        const RED = '#D7263D', BLUE = '#2f6fe0';
        g.save();
        g.globalCompositeOperation = mode || 'source-over';
        g.beginPath();
        A.shield.forEach((p, i) => { const q = X(p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); });
        g.closePath();
        g.clip();
        const ys = [A.chief].concat(A.bars, [A.y + A.h]);
        for (let pass = 0; pass < 2; pass++) {
            g.save();
            if (pass === 1) {
                const c = X([0, A.cy]);
                g.beginPath();
                g.arc(c[0], c[1], A.cr * k, 0, Math.PI * 2);
                g.clip();
            }
            for (let i = 0; i < ys.length - 1; i++) {
                const p0 = X([-A.w, ys[i]]), p1 = X([A.w, ys[i + 1]]);
                g.fillStyle = mmRGBA(((i + pass) % 2) ? BLUE : RED, a);
                g.fillRect(Math.min(p0[0], p1[0]), p0[1], Math.abs(p1[0] - p0[0]), p1[1] - p0[1]);
            }
            g.restore();
        }
        g.restore();
    }
    HOLO_WHO.doria = {
        seed: 41, top: 7.6, lw: 0.1, own: 'hoDoria', tall: 0.98,
        poses: {
            rest: { R: [0.2, 1.9, 1, 0], L: [0.95, -1.15, -1, 0] },
            slam: { R: [-0.35, 1.7, 1, 1], L: [-0.35, 1.7, 1, 1] },
            kneel: { R: [-0.75, 0.2, 1, 0], L: [0.2, 1.7, 1, 0], kneel: 1 },
        },
        build(K, C) {
            const pose = C.poseObj || this.poses[C.pose] || this.poses.rest, kn = pose.kneel ? 0.95 : 0, hc = -6.6 + kn, t = C.t || 0, rk = C.reachR || 1;
            const furl = (C.furl === undefined ? 0.2 : C.furl) * (1 + 0.3 * Math.sin(t * 2));
            K.shape([[0, hc - 1.06], [0.95, hc - 0.62], [1.25, hc + 0.15], [1.46, hc + 0.78], [1.3, hc + 1.28], [1.58, hc + 1.78], [1.02, hc + 1.7],
                [0.55, hc + 1.15], [-0.55, hc + 1.15], [-1.02, hc + 1.7], [-1.58, hc + 1.78], [-1.3, hc + 1.28], [-1.46, hc + 0.78], [-1.25, hc + 0.15], [-0.95, hc - 0.62]]);
            if (pose.kneel) {
                K.tube([[0.45, -2.2 + kn], [0.62, -0.28], [1.7, -0.22]], 0.46);
                K.shape([[1.55, -0.52], [2.2, -0.48], [2.3, 0], [1.6, 0]]);
                K.tube([[-0.45, -2.2 + kn], [-1.35, -1.55], [-1.3, -0.62]], 0.46);
                K.shape([[-1.75, -1.1], [-0.9, -1.1], [-1.05, -0.62], [-1.05, -0.2], [-1.62, -0.12], [-1.66, 0], [-0.7, 0], [-0.75, -0.62]].map(([x, y]) => [x - 0.08, y]));
            }
            else {
                for (const q of [-1, 1]) {
                    K.tube([[q * 0.45, -2.2], [q * 0.5, -1.2]], 0.46);
                    K.shape([[q * 0.08, -1.42], [q * 0.95, -1.42], [q * 0.78, -0.9], [q * 0.74, -0.25], [q * 1.12, -0.12], [q * 1.15, 0], [q * 0.25, 0], [q * 0.22, -0.9]]);
                }
            }
            K.shape([[-1.35, -5.2 + kn], [1.35, -5.2 + kn], [1.08, -4.0 + kn], [1.55 + furl, -2.0 + kn * 0.6], [0.18, -1.95 + kn * 0.6], [0, -2.5 + kn * 0.6],
                [-0.18, -1.95 + kn * 0.6], [-1.55 - furl, -2.0 + kn * 0.6], [-1.08, -4.0 + kn]]);
            K.line([[0, -5.15 + kn], [0, -2.55 + kn * 0.6]], { w: 0.7 });
            for (const y of [-4.75, -4.2, -3.65])
                K.dot([0.16, y + kn], 0.07);
            const aR = hoArm([-1.3, -4.95 + kn], pose.R, -1, 1.3 * rk, 1.25 * rk), aL = hoArm([1.3, -4.95 + kn], pose.L, 1, 1.3, 1.25);
            hoDrawArm(K, aR, 0.36, 0.6);
            hoDrawArm(K, aL, 0.36, 0.6);
            K.shape(mmCirclePts(0, hc, 1.0, 1.0, 26, 0, 0.02, 6));
            hoFace(K, { eyeX: 0.4, eyeY: 0.0, eyeR: 0.28, pupil: 0.07, lid: 0.48, brow: 0.12, browY: -1.12, mouthY: 0.56, mouthW: 0.36, smirk: 0, nose: 0.2, noseY: 0.3 }, C, 0, hc);
            const hat = C.hat === undefined ? 1 : C.hat;
            const hu = mmC01(C.hatUp || 0);
            let hx = 0.1 - 0.75 * hu, hy = hc - 0.95 - 1.0 * hu, rot = -0.14 - 0.3 * hu;
            if (C.hatHand) {
                const A = C.hatHand === 'L' ? aL : aR, k2 = C.hatHandK === undefined ? 1 : mmC01(C.hatHandK), off = C.hatOff || [0, -0.25];
                hx = mmLerp(hx, A.hand[0] + off[0], k2);
                hy = mmLerp(hy, A.hand[1] + off[1], k2);
                rot = mmLerp(rot, C.hatRot || 0, k2);
            }
            const cr = Math.cos(rot), sr = Math.sin(rot);
            const R = (p) => [hx + p[0] * cr - p[1] * sr, hy + p[0] * sr + p[1] * cr];
            if (!hat && C.hatFloor !== 0) {
                const fx = 2.05, Fh = (p) => [fx + p[0] * 0.8, p[1] * 0.8 - 0.02];
                K.shape([[-1.95, -0.05], [-1.2, -0.3], [1.2, -0.3], [1.95, -0.05], [1.2, 0.12], [-1.2, 0.12]].map(Fh), { poly: false });
                K.shape([[-0.85, -0.25], [-0.8, -0.9], [-0.4, -1.2], [0.4, -1.2], [0.8, -0.9], [0.85, -0.25]].map(Fh), { poly: false });
            }
            if (hat) {
                K.shape([[-0.9, 0.05], [-0.86, -0.55], [-0.5, -0.92], [0, -1.0], [0.5, -0.92], [0.86, -0.55], [0.9, 0.05]].map(R));
                K.shape([[1.95, 0.02], [1.5, 0.3], [0.5, 0.42], [-0.6, 0.35], [-1.35, 0.05], [-1.7, -0.45], [-1.55, -0.95], [-1.15, -0.5], [-0.3, -0.12], [0.8, -0.14], [1.6, -0.18]].map(R));
                K.line([[-0.88, -0.2], [0, -0.26], [0.88, -0.2]].map(R), { w: 0.7 });
            }
            const fd = C.feather !== undefined ? mmC01(C.feather) : (hat ? 0 : 1);
            let fdx = -1.4 * fd, fdy = 5.5 * mmSmooth(fd), frot = fd * 0.9 + (fd > 0 ? 0.15 * Math.sin(t * 3) : 0) + (C.featherWob || 0);
            if (C.featherHand)
                frot = C.featherRot || 0;
            if (hat || C.feather !== undefined || C.featherHand) {
                const S0 = [[0.55, -0.35], [0.45, -1.5], [-0.35, -2.35], [-1.6, -2.45], [-2.55, -1.75], [-2.85, -0.95]].map(R);
                const sp = [];
                for (let i = 0; i < 26; i++) {
                    const u = i / 25 * (S0.length - 1), j = Math.min(S0.length - 2, Math.floor(u));
                    sp.push(hoLerpP(S0[j], S0[j + 1], u - j));
                }
                const pc = sp[10], fc = Math.cos(frot), fs = Math.sin(frot);
                if (C.featherHand) {
                    const A = C.featherHand === 'L' ? aL : aR, q0 = sp[0];
                    fdx = A.hand[0] - (pc[0] + (q0[0] - pc[0]) * fc - (q0[1] - pc[1]) * fs);
                    fdy = A.hand[1] - (pc[1] + (q0[0] - pc[0]) * fs + (q0[1] - pc[1]) * fc);
                }
                const F = (p) => [pc[0] + (p[0] - pc[0]) * fc - (p[1] - pc[1]) * fs + fdx, pc[1] + (p[0] - pc[0]) * fs + (p[1] - pc[1]) * fc + fdy];
                const n = sp.length, Lf = [], Rt = [];
                for (let i = 0; i < n; i++) {
                    const a = sp[Math.max(0, i - 1)], b = sp[Math.min(n - 1, i + 1)];
                    let tx = b[0] - a[0], ty = b[1] - a[1];
                    const l = Math.hypot(tx, ty) || 1;
                    tx /= l;
                    ty /= l;
                    const u = i / (n - 1), env = Math.sin(Math.min(1, u * 1.08) * Math.PI) * 0.62 + 0.04, fr = 1 - 0.22 * Math.abs(Math.sin(u * Math.PI * 7));
                    Lf.push([sp[i][0] - ty * env * fr, sp[i][1] + tx * env * fr]);
                    Rt.push([sp[i][0] + ty * env * 0.62 * fr, sp[i][1] - tx * env * 0.62 * fr]);
                }
                K.shape(Lf.concat(Rt.reverse()).map(F));
                K.line(sp.slice(0, 23).map(F), { w: 0.6 });
                for (const i of [6, 10, 14, 18]) {
                    const a = sp[i], b = sp[i + 3], nx = -(b[1] - a[1]), ny = b[0] - a[0];
                    K.line([F(a), F([b[0] + nx * 0.5, b[1] + ny * 0.5])], { w: 0.45 });
                }
            }
        },
    };
    HOLO_WHO.pius = {
        seed: 51, top: 7.4, lw: 0.1, own: 'hoPius', tall: 0.95,
        poses: {
            rest: { R: [0.62, 0.3, 1, 1], L: [0.85, -1.1, -1, 0] },
            smite: { R: [0.62, 0.3, 1, 1], L: [1.5, -0.2, -1, 0] },
        },
        build(K, C) {
            const hc = -6.4, pose = this.poses[C.pose] || this.poses.rest;
            const b0 = [-1.9, -2.2], b1 = [1.72, -7.5], bl = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]);
            const bu = [(b1[0] - b0[0]) / bl, (b1[1] - b0[1]) / bl], bn = [-bu[1], bu[0]], ba = Math.atan2(bu[1], bu[0]);
            K.shape(hoTaper([b0, b1], 0.56, 0.56));
            K.shape(hoTaper([hoLerpP(b0, b1, 0.9), hoLerpP(b0, b1, 0.97)], 0.7, 0.7));
            const mz = hoLerpP(b0, b1, 1.0), mo = [];
            for (let i = 0; i < 14; i++) {
                const a = i / 14 * Math.PI * 2, u = Math.cos(a) * 0.1, v = Math.sin(a) * 0.3;
                mo.push([mz[0] + bu[0] * u + bn[0] * v, mz[1] + bu[1] * u + bn[1] * v]);
            }
            K.shape(mo);
            const sg = hoLerpP(b0, b1, 0.6);
            K.shape([[sg[0] + bn[0] * 0.26, sg[1] + bn[1] * 0.26], [sg[0] + bn[0] * 0.5, sg[1] + bn[1] * 0.5], [sg[0] + bn[0] * 0.5 + bu[0] * 0.4, sg[1] + bn[1] * 0.5 + bu[1] * 0.4], [sg[0] + bn[0] * 0.26 + bu[0] * 0.4, sg[1] + bn[1] * 0.26 + bu[1] * 0.4]]);
            K.shape([[-0.62, -0.25], [-0.1, -0.22], [-0.12, 0.02], [-0.75, 0.02]]);
            K.shape([[0.1, -0.22], [0.62, -0.25], [0.75, 0.02], [0.12, 0.02]]);
            K.shape([[-1.2, -5.35], [1.2, -5.35], [1.45, -3.5], [1.75, -1.2], [1.92, -0.12], [0.9, -0.2], [0, -0.14], [-0.9, -0.2], [-1.92, -0.12], [-1.75, -1.2], [-1.45, -3.5]]);
            for (let i = 0; i < 6; i++)
                K.dot([0, -3.7 + i * 0.6], 0.06);
            const sx = -2.05;
            K.tube([[sx, -0.1], [sx, -7.85]], 0.16);
            const hexR = 0.3, dy = hexR * Math.sqrt(3);
            for (const [ox, oy] of [[0, 0], [0, -dy], [0, dy], [-1.5 * hexR, -dy / 2], [1.5 * hexR, -dy / 2]]) {
                const P = [];
                for (let i = 0; i < 6; i++) {
                    const a = i / 6 * Math.PI * 2;
                    P.push([sx + ox + Math.cos(a) * hexR, -8.45 + oy + Math.sin(a) * hexR]);
                }
                K.shape(P, { wob: 0.4 });
            }
            const aR = hoArm([-1.3, -4.45], pose.R, -1, 1.05, 1.0), aL = hoArm([1.3, -4.45], pose.L, 1, 1.05, 1.0);
            K.shape([[-0.5, -5.62], [0.5, -5.62], [1.28, -5.25], [1.62, -4.7], [1.55, -4.15], [0.8, -3.92], [0, -3.85], [-0.8, -3.92], [-1.55, -4.15], [-1.62, -4.7], [-1.28, -5.25]]);
            K.line([[0, -5.55], [0, -3.9]], { w: 0.6 });
            hoDrawArm(K, aR, 0.4, 0.62);
            hoDrawArm(K, aL, 0.4, 0.62);
            K.shape(mmCirclePts(0, hc, 1.0, 1.0, 26, 0, 0.02, 7));
            const zc = [];
            for (let i = 0; i <= 10; i++) {
                const a = Math.PI + 0.72 + i / 10 * (Math.PI - 1.44);
                zc.push([Math.cos(a) * 1.03, hc + Math.sin(a) * 1.03]);
            }
            zc.push([0.5, hc - 0.8], [0, hc - 0.85], [-0.5, hc - 0.8]);
            K.shape(zc);
            K.dot([0, hc - 1.1], 0.09);
            for (const q of [-1, 1])
                for (const k2 of [0, 1])
                    K.line([[q * (0.34 + k2 * 0.2), hc + 0.38], [q * (0.24 + k2 * 0.2), hc + 0.64]], { w: 1.2 });
            hoFace(K, { eyeX: 0.42, eyeY: -0.05, eyeR: 0.28, pupil: 0.07, lid: 0.18, brow: 0.5, browY: -1.1, mouthY: 0.72, mouthW: 0.34, smirk: -0.35, nose: 0.24, noseY: 0.2 }, C, 0, hc);
        },
    };
    HOLO_WHO.titania = {
        seed: 61, top: 6.9, lw: 0.1, own: 'hoTitania', tall: 0.86,
        poses: {
            rest: { R: [0.3, 1.6, 1, 1], L: [0.45, 1.45, 1, 0], carry: 1 },
            think: { R: [0.3, 1.6, 1, 1], L: [-0.55, -0.55, 1, 1], helmet: 1 },
        },
        build(K, C) {
            const hc = -5.9, pose = this.poses[C.pose] || this.poses.rest, t = C.t || 0;
            const helmet = C.helmet === undefined ? (pose.helmet || 0) : C.helmet;
            K.shape(hoTaper([[-0.3, -2.4]].concat(hoSpiral(-1.9, -1.45, 1.0, 0.2, 1.3, -0.25, -1, 30)), 0.48, 0.14));
            for (const q of [-1, 1]) {
                K.tube([[q * 0.38, -1.8], [q * 0.46, -0.35]], 0.28);
                K.shape(hoMitt(q * 0.46, -0.3, q > 0 ? 0.15 : Math.PI - 0.15, 0.5, { side: q }));
            }
            K.shape([[-0.82, -3.15], [0.82, -3.15], [1.35, -1.55], [0.9, -1.45], [0.45, -1.58], [0, -1.45], [-0.45, -1.58], [-0.9, -1.45], [-1.35, -1.55]]);
            K.shape([[-1.2, hc + 1.3], [1.2, hc + 1.3], [1.25, -3.65], [0.98, -3.0], [-0.98, -3.0], [-1.25, -3.65]]);
            K.line([[-1.12, -3.35], [1.12, -3.35]], { w: 0.6 });
            K.line([[0, hc + 1.4], [0, -3.02]], { w: 0.6 });
            const aR = hoArm([-1.18, hc + 1.55], pose.R, -1, 1.05, 1.0), aL = hoArm([1.18, hc + 1.55], pose.L, 1, 1.05, 1.0);
            hoDrawArm(K, aR, 0.44, 0.55);
            K.shape(hoScallop(0, hc + 1.18, 1.3, 0.42, 11, 0.14));
            const cas = [];
            for (let i = 0; i <= 16; i++) {
                const a = Math.PI * 1.02 + i / 16 * Math.PI * 0.96, nb = (i % 2) * 0.12;
                cas.push([Math.cos(a) * (0.8 - nb * 0.5), hc - 0.3 + Math.sin(a) * (1.62 - nb)]);
            }
            K.shape(cas);
            K.shape(mmCirclePts(0, hc, 1.0, 1.0, 26, 0, 0.02, 8));
            hoFace(K, { eyeX: 0.46, eyeY: -0.1, eyeR: 0.27, pupil: 0.075, shades: 1, mouthY: 0.5, mouthW: 0.72, smirk: 0.45 }, C, 0, hc);
            if (!helmet && pose.carry) {
                const cx = aL.hand[0] + 0.55, cy = aL.hand[1] + 0.5;
                K.shape(mmCirclePts(cx, cy, 0.95, 0.95, 22, 0, 0.01, 12));
                K.line([[cx - 0.6, cy - 0.45], [cx - 0.35, cy - 0.7], [cx - 0.05, cy - 0.8]], { w: 0.6 });
                K.shape([[cx - 0.55, cy + 0.72], [cx + 0.55, cy + 0.72], [cx + 0.5, cy + 0.98], [cx - 0.5, cy + 0.98]]);
            }
            hoDrawArm(K, aL, 0.44, 0.55);
            if (helmet) {
                K.line(mmCirclePts(0, hc - 0.35, 1.72, 1.72, 30, 0, 0.01, 13).concat([mmCirclePts(0, hc - 0.35, 1.72, 1.72, 30, 0, 0.01, 13)[0]]), { w: 0.9 });
                K.line([[-1.15, hc - 1.0], [-0.8, hc - 1.4], [-0.35, hc - 1.62]], { w: 0.6 });
            }
        },
    };
    HOLO_WHO.capone = {
        seed: 71, top: 6.3, lw: 0.1, own: 'hoCapone', tall: 0.8,
        poses: {
            rest: { R: [0.5, -1.2, -1, 0], L: [-0.95, 1.05, 1, 0] },
            cackle: { R: [-0.9, 1.05, 1, 0], L: [-0.95, 1.05, 1, 0] },
        },
        build(K, C) {
            const hc = -5.3, pose = this.poses[C.pose] || this.poses.rest, t = C.t || 0;
            K.shape(hoTaper([[-0.4, -1.1], [-1.4, -0.35], [-2.55, -0.14], [-3.35, -0.4], [-3.6, -0.92], [-3.3, -1.2]], 0.24, 0.06));
            for (const q of [-1, 1]) {
                K.shape(mmCirclePts(q * 0.88, hc - 0.72, 0.5, 0.5, 16, 0, 0.02, 20 + q));
                K.line(mmCirclePts(q * 0.88, hc - 0.72, 0.26, 0.26, 12, 0, 0, 22).concat([mmCirclePts(q * 0.88, hc - 0.72, 0.26, 0.26, 12, 0, 0, 22)[0]]), { w: 0.6 });
            }
            for (const q of [-1, 1]) {
                K.tube([[q * 0.6, -1.4], [q * 0.72, -0.35]], 0.5);
                K.shape(hoMitt(q * 0.72, -0.25, q > 0 ? 0.1 : Math.PI - 0.1, 0.78, { side: q }));
            }
            K.shape([[0.8, -4.35], [1.55, -4.0], [1.95, -3.0], [1.9, -2.1], [1.45, -1.35], [0.5, -1.15], [-0.5, -1.15], [-1.45, -1.35], [-1.9, -2.1], [-1.95, -3.0], [-1.55, -4.0], [-0.8, -4.35]]);
            for (const x of [-1.4, -0.85, -0.28, 0.28, 0.85, 1.4]) {
                const top = -4.3 + 0.55 * Math.abs(x) * Math.abs(x) / 1.96 + 0.05, bot = -1.2 - 0.3 * Math.abs(x) * Math.abs(x) / 1.96;
                K.line([[x * 0.98, top], [x * 1.1, (top + bot) / 2], [x * 0.95, bot]], { w: 0.45 });
            }
            K.shape([[-0.55, -4.3], [0.55, -4.3], [0, -3.3]]);
            for (const y of [-2.95, -2.3]) {
                K.dot([0.12, y], 0.1);
                K.line([[-0.1, y - 0.12], [0.34, y + 0.12]], { w: 0.4 });
            }
            const aR = hoArm([-1.55, -3.95], pose.R, -1, 0.95, 0.9), aL = hoArm([1.55, -3.95], pose.L, 1, 0.95, 0.9);
            hoDrawArm(K, aR, 0.42, 0.55);
            hoDrawArm(K, aL, 0.42, 0.55);
            K.shape(mmCirclePts(0, hc, 1.0, 1.0, 26, 0, 0.02, 23));
            K.shape([[0.25, hc + 0.05], [1.1, hc + 0.28], [1.62, hc + 0.52], [1.12, hc + 0.9], [0.35, hc + 0.9]], { poly: false });
            K.dot([1.68, hc + 0.52], 0.17);
            for (const dy of [-0.18, 0.05, 0.28])
                K.line([[1.5, hc + 0.55 + dy * 0.3], [2.35, hc + 0.5 + dy]], { w: 0.5 });
            const hx = -0.05, hy = hc - 0.95, rot = -0.16, cr = Math.cos(rot), sr = Math.sin(rot);
            const Rt = (p) => [hx + p[0] * cr - p[1] * sr, hy + p[0] * sr + p[1] * cr];
            K.shape([[-0.72, 0.05], [-0.65, -0.62], [-0.2, -0.72], [0, -0.58], [0.2, -0.72], [0.65, -0.62], [0.72, 0.05]].map(Rt));
            K.shape([[-1.2, 0.08], [-0.9, -0.1], [0.9, -0.1], [1.2, 0.08], [0.9, 0.22], [-0.9, 0.22]].map(Rt), { poly: false });
            K.line([[-0.7, -0.2], [0.7, -0.2]].map(Rt), { w: 0.6 });
            for (const x of [-0.35, 0.05, 0.42])
                K.line([[x, -0.3], [x, -0.6]].map(Rt), { w: 0.4 });
            for (let i = 0; i < 3; i++) {
                const ph = (t * 0.9 + i * 0.37) % 1, a = [-2.6, -0.6, 2.9][i], r0 = 1.25 + ph * 0.7;
                const x = Math.cos(a) * r0, y = hc - 0.2 + Math.sin(a) * r0 * 0.8 + ph * ph * 0.6;
                K.shape([[x, y - 0.2], [x + 0.11, y + 0.02], [x, y + 0.12], [x - 0.11, y + 0.02]], { wob: 0.3, poly: false });
            }
            hoFace(K, { eyeX: 0.3, eyeY: -0.12, eyeR: 0.27, pupil: 0.06, lid: 0.32, brow: 0.3, browY: -1.08, mouthX: 0.55, mouthY: 0.98, mouthW: 0.5, smirk: 0.5, teeth: 1 }, C, 0.12, hc);
        },
    };
    HOLO_WHO.mate = {
        seed: 81, top: 6.9, lw: 0.1, own: 'hoMate', tall: 0.84,
        poses: {
            rest: { R: [0.15, 1.75, 1, 0], L: [-0.05, -1.95, 1, 0], scratch: 1 },
        },
        build(K, C) {
            const t = C.t || 0, pose = C.poseObj || this.poses[C.pose] || this.poses.rest;
            const hd = C.head === 'tall' ? [0.82, 1.3] : (C.head === 'wide' ? [1.25, 0.85] : [1, 1]), hc = -5.9 - (hd[1] - 1) * 0.6;
            const fl = (i) => 0.1 * Math.sin(t * 5.2 + i);
            K.shape([[0.82, hc - 0.45], [1.55 + fl(1), hc - 0.1], [1.7 + fl(1), hc + 0.25], [1.2, hc - 0.05], [1.55 + fl(2), hc + 0.55], [1.35 + fl(2), hc + 0.72], [0.85, hc - 0.2]]);
            for (const q of [-1, 1]) {
                K.tube([[q * 0.4, -1.4], [q * 0.45, -0.35]], 0.26);
                K.shape(hoMitt(q * 0.45, -0.25, q > 0 ? 0.1 : Math.PI - 0.1, 0.48, { side: q }));
            }
            K.shape([[-0.8, -3.05], [0.8, -3.05], [0.88, -1.2], [0.62, -1.02], [0.42, -1.2], [0.2, -1.02], [0.08, -1.2], [0, -1.85], [-0.08, -1.2], [-0.2, -1.02], [-0.42, -1.2], [-0.62, -1.02], [-0.88, -1.2]]);
            const aR = hoArm([-0.9, hc + 1.45], pose.R, -1, 1.05, 1.0), aL = hoArm([0.9, hc + 1.45], pose.L, 1, 1.05, 1.0);
            if (pose.scratch)
                hoDrawArm(K, aL, 0.28, 0.5);
            K.shape([[-0.85, hc + 1.22], [0.85, hc + 1.22], [0.82, -3.0], [-0.82, -3.0]]);
            for (const y of [hc + 1.62, hc + 2.02, hc + 2.42])
                K.line([[-0.82, y], [0.82, y]], { w: 0.6 });
            for (const q of [-1, 1]) {
                K.shape([[q * 0.7, hc + 1.22], [q * 1.2, hc + 1.4], [q * 1.25, hc + 1.95], [q * 0.8, hc + 2.0]]);
                K.line([[q * 0.8, hc + 1.62], [q * 1.24, hc + 1.62]], { w: 0.6 });
            }
            hoDrawArm(K, aR, 0.28, 0.5);
            if (!pose.scratch)
                hoDrawArm(K, aL, 0.28, 0.5);
            K.shape(mmCirclePts(0, hc, hd[0], hd[1], 26, 0, 0.02, 24));
            const bd = [];
            for (let i = 0; i <= 12; i++) {
                const a = Math.PI + 0.15 + i / 12 * (Math.PI - 0.3);
                bd.push([Math.cos(a) * 1.05 * hd[0], hc + Math.sin(a) * 1.07 * hd[1]]);
            }
            bd.push([0.95, hc - 0.38], [0, hc - 0.5], [-0.95, hc - 0.38]);
            K.shape(bd);
            K.shape(mmCirclePts(0.92, hc - 0.4, 0.2, 0.18, 10, 0, 0.02, 25));
            hoFace(K, { eyeX: 0.4, eyeY: 0.02, eyeR: 0.29, pupil: 0.075, brow: -0.55, browY: -1.1, gaze: [-0.5, -0.35], mouthY: 0.56, mouthW: 0.28, smirk: -0.25, nose: 0.16, noseY: 0.3 }, C, 0, hc);
        },
    };
    function hoCanvas(name, w, h) {
        const S = window.__hoCv || (window.__hoCv = {});
        let c = S[name];
        if (!c) {
            c = S[name] = document.createElement('canvas');
        }
        if (c.width !== w || c.height !== h) {
            c.width = w;
            c.height = h;
        }
        const x = c.getContext('2d');
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.globalCompositeOperation = 'source-over';
        x.globalAlpha = 1;
        x.filter = 'none';
        x.clearRect(0, 0, w, h);
        return c;
    }
    function holoLook(C) {
        const base = HOLO_LOOKS[C.look || HOLO_LOOK_DEFAULT] || HOLO_LOOKS[HOLO_LOOK_DEFAULT];
        return Object.assign({}, base, C.lookOver || {});
    }
    function holoDraw(g, C) {
        const W = HOLO_WHO[C.who] || HOLO_WHO.barbarossa;
        const t = C.t || 0, seed = (C.seed | 0) || W.seed;
        const Cs = Object.assign({}, C, { seed });
        const LK = holoLook(C), day = mmC01(C.day || 0);
        const mir = (C.face || 1) < 0 ? -1 : 1;
        Cs.__mir = mir;
        const K = hoKit();
        W.build(K, Cs);
        const k = C.h / W.top;
        const bob = (C.hover || 0) * k * 0.18 * Math.sin(t * 2.4 + seed);
        const X = (p) => [C.x + mir * k * p[0], C.y + bob + k * p[1]];
        const lw = Math.max(1.4, W.lw * k) * (C.lw || 1);
        const bk = mmBoil(t) + seed * 7, amp = Math.max(0.3, lw * 0.22) * (C.wob === undefined ? 1 : C.wob);
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        const grow = (p, r) => { x0 = Math.min(x0, p[0] - r); y0 = Math.min(y0, p[1] - r); x1 = Math.max(x1, p[0] + r); y1 = Math.max(y1, p[1] + r); };
        for (const q of K.parts)
            for (const p of q.P)
                grow(X(p), (q.w ? q.w * k / 2 : 0) + (q.r ? q.r * k : 0) + lw * 2);
        for (const f of K.face)
            grow(X([f.x, f.y]), k * 1.2);
        const glowR = lw * 2.6 * LK.glow;
        const pad = glowR * 2.5 + lw * 4 + 6 + (LK.prism ? lw * 2 : 0);
        const M = g.getTransform(), s = Math.hypot(M.a, M.b) || 1;
        const cs = [[x0 - pad, y0 - pad], [x1 + pad, y0 - pad], [x0 - pad, y1 + pad], [x1 + pad, y1 + pad]].map(([x, y]) => [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f]);
        const dx0 = Math.floor(Math.min(cs[0][0], cs[1][0], cs[2][0], cs[3][0])), dy0 = Math.floor(Math.min(cs[0][1], cs[1][1], cs[2][1], cs[3][1]));
        const dw = Math.max(2, Math.ceil(Math.max(cs[0][0], cs[1][0], cs[2][0], cs[3][0]) - dx0)), dh = Math.max(2, Math.ceil(Math.max(cs[0][1], cs[1][1], cs[2][1], cs[3][1]) - dy0));
        const Lc = hoCanvas('L', dw, dh), Fc = hoCanvas('F', dw, dh), Ec = hoCanvas('E', dw, dh);
        const lx = Lc.getContext('2d'), fx = Fc.getContext('2d'), ex = Ec.getContext('2d');
        for (const c of [lx, fx, ex]) {
            c.setTransform(M.a, M.b, M.c, M.d, M.e - dx0, M.f - dy0);
            c.lineJoin = 'round';
            c.lineCap = 'round';
        }
        const path = (c, P, closed, poly) => { c.beginPath(); mmTrace(c, P, closed, poly); };
        let si = 0;
        for (const q of K.parts) {
            si++;
            const P = mmWob(q.P.map(X), seed * 31 + si, amp * (q.wob === undefined ? 1 : q.wob), bk);
            const wl = lw * (q.w || 1);
            if (q.kind === 'shape') {
                const poly = q.poly === undefined ? q.P.length <= 6 : q.poly;
                path(fx, P, true, poly);
                fx.fillStyle = '#fff';
                fx.fill();
                path(lx, P, true, poly);
                lx.globalCompositeOperation = 'destination-out';
                lx.fillStyle = '#fff';
                lx.fill();
                lx.globalCompositeOperation = 'source-over';
                lx.strokeStyle = '#fff';
                lx.lineWidth = wl;
                lx.stroke();
            }
            else if (q.kind === 'tube') {
                const tw = q.w * k;
                path(fx, P, false);
                fx.strokeStyle = '#fff';
                fx.lineWidth = tw + wl;
                fx.stroke();
                path(lx, P, false);
                lx.strokeStyle = '#fff';
                lx.lineWidth = tw + wl;
                lx.stroke();
                lx.globalCompositeOperation = 'destination-out';
                lx.lineWidth = Math.max(0.5, tw - wl);
                lx.stroke();
                lx.globalCompositeOperation = 'source-over';
            }
            else if (q.kind === 'line') {
                path(lx, P, false);
                lx.strokeStyle = '#fff';
                lx.lineWidth = wl;
                lx.stroke();
            }
            else if (q.kind === 'dot') {
                const p = P[0];
                lx.beginPath();
                lx.arc(p[0], p[1], q.r * k, 0, Math.PI * 2);
                if (q.hole) {
                    lx.globalCompositeOperation = 'destination-out';
                    lx.fill();
                    lx.globalCompositeOperation = 'source-over';
                    lx.lineWidth = wl * 0.7;
                    lx.stroke();
                }
                else {
                    lx.fillStyle = '#fff';
                    lx.fill();
                }
            }
        }
        const hueKey = LK.hue || W.own || 'hoLight', hue = MM[hueKey] || MM.hoLight;
        const coreDark = LK.prism ? '#ffffff' : mmMix(hue, '#ffffff', 0.62);
        const coreDay = LK.prism ? '#2a2733' : mmShade(hue, LK.dayLine === undefined ? -0.28 : LK.dayLine);
        const core = LK.ink ? MM.ink : mmMix(coreDark, coreDay, day);
        const L2 = (fn, wl) => { lx.globalCompositeOperation = 'source-over'; lx.strokeStyle = '#fff'; lx.lineWidth = wl; lx.beginPath(); fn(lx); lx.stroke(); };
        const clear = (fn) => { lx.globalCompositeOperation = 'destination-out'; lx.fillStyle = '#fff'; lx.beginPath(); fn(lx); lx.fill(); lx.globalCompositeOperation = 'source-over'; };
        const white = mmMix('#ffffff', MM.hoWhite, day);
        for (const f of K.face) {
            const p = X([f.x, f.y]);
            if (f.kind === 'eye') {
                const rx = f.rx * k, ry = f.ry * k, mx = mir, lid = mmC01(f.lid), eo = (c) => c.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI * 2);
                clear(eo);
                ex.beginPath();
                ex.ellipse(p[0], p[1], Math.max(1, rx - lw * 0.3), Math.max(1, ry - lw * 0.3), 0, 0, Math.PI * 2);
                ex.fillStyle = white;
                ex.fill();
                if (lid < 0.8) {
                    ex.beginPath();
                    ex.arc(p[0] + f.look[0] * rx * 0.45 * mx, p[1] + f.look[1] * ry * 0.4 + lid * ry * 0.3, Math.max(1, f.pupil * k * (1.1 - 0.4 * lid)), 0, Math.PI * 2);
                    ex.fillStyle = MM.hoPupil;
                    ex.fill();
                }
                if (lid > 0.02) {
                    const ly = p[1] - ry + 2 * ry * lid;
                    ex.save();
                    ex.beginPath();
                    ex.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI * 2);
                    ex.clip();
                    ex.globalCompositeOperation = 'destination-out';
                    ex.fillStyle = '#000';
                    ex.fillRect(p[0] - rx * 1.2, p[1] - ry * 1.3, rx * 2.4, ly - (p[1] - ry * 1.3));
                    ex.restore();
                    lx.save();
                    lx.beginPath();
                    eo(lx);
                    lx.clip();
                    L2((c) => { c.moveTo(p[0] - rx, ly); c.lineTo(p[0] + rx, ly); }, lw * 0.9);
                    lx.restore();
                }
                L2(eo, lw * 0.75);
                if (f.lash) {
                    const out = f.s * mir;
                    for (let j = 0; j < 3; j++) {
                        const a = -Math.PI / 2 + out * (0.55 + j * 0.42), c0 = [p[0] + Math.cos(a) * rx, p[1] + Math.sin(a) * ry];
                        L2((c) => { c.moveTo(c0[0], c0[1]); c.lineTo(c0[0] + Math.cos(a) * rx * 0.42 * f.lash, c0[1] + Math.sin(a) * ry * 0.42 * f.lash); }, lw * 0.7);
                    }
                }
                if (f.brow) {
                    const bx = p[0], by = p[1] + f.browY * ry * 1.05, bw = rx * 1.05, tilt = -f.brow * f.s * mir;
                    L2((c) => { c.moveTo(bx - bw, by - tilt * ry * 0.35); c.lineTo(bx + bw, by + tilt * ry * 0.35); }, lw * 1.25);
                }
            }
            else if (f.kind === 'mouth') {
                const w = f.w * k, o = f.open;
                if (o < 0.06) {
                    L2((c) => { c.moveTo(p[0] - w * 0.55, p[1] - f.smirk * w * 0.2); c.quadraticCurveTo(p[0], p[1] + w * 0.12, p[0] + w * 0.55, p[1] - w * 0.08 - f.smirk * w * 0.25); }, lw * 0.95);
                }
                else {
                    const hh = w * (0.1 + 0.62 * o);
                    const mo = (c) => {
                        c.moveTo(p[0] - w * 0.55, p[1] - hh * 0.15);
                        c.quadraticCurveTo(p[0], p[1] - hh * 0.35, p[0] + w * 0.55, p[1] - hh * 0.15);
                        c.quadraticCurveTo(p[0] + w * 0.35, p[1] + hh * 1.1, p[0], p[1] + hh * 1.05);
                        c.quadraticCurveTo(p[0] - w * 0.35, p[1] + hh * 1.1, p[0] - w * 0.55, p[1] - hh * 0.15);
                        c.closePath();
                    };
                    clear(mo);
                    ex.beginPath();
                    mo(ex);
                    ex.fillStyle = MM.hoPupil;
                    ex.fill();
                    if (f.teeth) {
                        ex.fillStyle = white;
                        const tw = w * 0.16, th = Math.min(hh * 0.8, w * 0.28);
                        for (const q of [-1, 1])
                            ex.fillRect(p[0] + q * tw * 0.55 - tw / 2, p[1] - hh * 0.28, tw, th);
                    }
                    L2(mo, lw * 0.85);
                }
            }
            else if (f.kind === 'shades') {
                const r = f.r * k;
                for (const q of [-1, 1]) {
                    const cxl = p[0] + q * f.sep * k, o = q * mir, top = p[1] - r * 0.62, inX = cxl - o * r * 0.85, outX = cxl + o * r * 1.05;
                    const lens = (c) => {
                        c.moveTo(inX, top);
                        c.quadraticCurveTo(cxl, top - r * 0.22, outX, top + r * 0.02);
                        c.bezierCurveTo(outX + o * r * 0.12, p[1] + r * 0.62, cxl + o * r * 0.2, p[1] + r * 1.02, cxl - o * r * 0.15, p[1] + r * 0.92);
                        c.bezierCurveTo(inX - o * r * 0.1, p[1] + r * 0.72, inX - o * r * 0.05, top + r * 0.3, inX, top);
                        c.closePath();
                    };
                    ex.beginPath();
                    lens(ex);
                    ex.fillStyle = mmRGBA(hue, 0.18);
                    ex.fill();
                    L2(lens, lw * 0.8);
                }
                L2((c) => { c.moveTo(p[0] - f.sep * k + r * 0.9, p[1] - r * 0.55); c.quadraticCurveTo(p[0], p[1] - r * 0.8, p[0] + f.sep * k - r * 0.9, p[1] - r * 0.55); }, lw * 0.8);
            }
            else if (f.kind === 'nose') {
                const u = f.s * k;
                L2((c) => { c.moveTo(p[0], p[1] - u); c.quadraticCurveTo(p[0] + f.side * mir * u * 0.9, p[1] + u * 0.2, p[0] - f.side * mir * u * 0.1, p[1] + u * 0.55); }, lw * 0.8);
            }
        }
        const tq = mmTwos(t);
        if (LK.scan > 0) {
            const per = Math.max(3, Math.round(lw * s * 0.95)), off = Math.floor(tq * 15 * 0.5) % per;
            fx.save();
            fx.setTransform(1, 0, 0, 1, 0, 0);
            fx.globalCompositeOperation = 'destination-out';
            fx.fillStyle = 'rgba(0,0,0,' + LK.scan + ')';
            for (let y = -off; y < dh; y += per)
                fx.fillRect(0, y, dw, Math.max(1, Math.round(per * 0.5)));
            fx.restore();
        }
        const fi = Math.floor(t * 15 + 1e-6), fl = C.flick === undefined ? 1 : C.flick;
        let A = (C.alpha === undefined ? 1 : C.alpha) * (1 - 0.14 * fl * (0.5 + 0.5 * mmSN1(tq * 4.3, seed + 90)));
        const gl = mmC01(C.glitch || 0);
        const drop = mmH2(fi, seed + 91) < 0.035 * fl || gl > 0.5;
        if (drop)
            A *= mmLerp(0.55, 0.75, gl);
        const tear = drop || mmH2(fi, seed + 92) < 0.03 * fl || gl > 0;
        const tearY = mmH2(fi, seed + 93), tearH = 0.06 + 0.1 * mmH2(fi, seed + 94) + 0.12 * gl;
        const tearDX = (mmH2(fi, seed + 95) < 0.5 ? -1 : 1) * lw * s * (1.2 + 3 * mmH2(fi, seed + 96) + 7 * gl);
        const on = C.on === undefined ? 1 : mmC01(C.on), blip = mmC01(C.blip || 0);
        if (on <= 0 || A <= 0.002)
            return hoReturn(X, k, W, C, mir);
        const Tc = hoCanvas('T', dw, dh), tx = Tc.getContext('2d');
        const tint = (src, col) => { tx.globalCompositeOperation = 'copy'; tx.globalAlpha = 1; tx.filter = 'none'; tx.drawImage(src, 0, 0); tx.globalCompositeOperation = 'source-in'; tx.fillStyle = col; tx.fillRect(0, 0, dw, dh); tx.globalCompositeOperation = 'source-over'; return Tc; };
        const bx = dx0, by = dy0;
        const sxB = blip > 0.6 ? Math.max(0.01, 1 - mmSmooth((blip - 0.6) / 0.35)) : 1, syB = Math.max(0.02, 1 - mmSmooth(blip / 0.6));
        const ccx = bx + dw / 2, ccy = by + dh / 2;
        const lay = (img, op, a, dx, blur) => {
            if (a <= 0.002)
                return;
            g.save();
            g.setTransform(1, 0, 0, 1, 0, 0);
            g.globalCompositeOperation = op;
            g.globalAlpha = mmC01(a);
            if (blur)
                g.filter = 'blur(' + blur.toFixed(1) + 'px)';
            if (on < 1) {
                const yf = by + dh - on * dh;
                g.beginPath();
                g.rect(bx - 100, yf, dw + 200, dh);
                g.clip();
            }
            const W2 = dw * sxB, H2 = dh * syB, X2 = ccx - W2 / 2 + (dx || 0), Y2 = ccy - H2 / 2;
            if (tear && blip === 0) {
                const ty0 = by + dh * tearY, ty1 = ty0 + dh * tearH;
                g.save();
                g.beginPath();
                g.rect(bx - 200, by - 200, dw + 400, ty0 - by + 200);
                g.rect(bx - 200, ty1, dw + 400, by + dh + 200 - ty1);
                g.clip();
                g.drawImage(img, X2, Y2, W2, H2);
                g.restore();
                g.save();
                g.beginPath();
                g.rect(bx - 200, ty0, dw + 400, ty1 - ty0);
                g.clip();
                g.drawImage(img, X2 + tearDX, Y2, W2, H2);
                g.restore();
            }
            else
                g.drawImage(img, X2, Y2, W2, H2);
            g.restore();
        };
        const addOp = day > 0.5 ? 'source-over' : 'lighter';
        const glowA = mmLerp(0.95, 0.4, day), fillA = LK.fill * mmLerp(1, 0.85, day);
        if (C.beam)
            hoBeam(g, C, X, k, hue, day, A * on);
        if (C.solid)
            lay(tint(Fc, C.solidCol || '#050818'), 'source-over', A * on * C.solid);
        if (LK.ink) {
            lay(tint(Fc, hue), day > 0.5 ? 'source-over' : 'lighter', A * LK.fill * 1.4);
            lay(tint(Fc, hue), addOp, A * glowA * 0.5, 0, glowR * s * 1.4);
            lay(tint(Lc, MM.ink), 'source-over', A);
        }
        else {
            lay(tint(Fc, hue), addOp, A * fillA);
            lay(tint(Lc, hue), addOp, A * glowA, 0, glowR * s);
            const pk = LK.prism ? 1 : mmSmooth((1 - on) / 0.85) + (C.split || 0);
            if (pk > 0.01) {
                const d = lw * s * (LK.prism ? 0.55 + 1.6 * (1 - on) : 0.4 + 3.2 * pk);
                lay(tint(Lc, MM.hoRed), addOp, A * mmC01(pk) * mmLerp(1, 0.85, day), -d);
                lay(tint(Lc, MM.hoBlue), addOp, A * mmC01(pk) * mmLerp(1, 0.85, day), d);
            }
            lay(tint(Lc, core), day > 0.5 ? 'source-over' : 'lighter', A);
        }
        lay(Ec, 'source-over', A);
        if (on < 1) {
            const yf = by + dh - on * dh;
            g.save();
            g.setTransform(1, 0, 0, 1, 0, 0);
            g.globalCompositeOperation = addOp;
            g.globalAlpha = A * 0.9;
            g.fillStyle = mmMix(hue, '#ffffff', 0.5);
            g.fillRect(bx + dw * 0.1, yf - lw * s * 0.4, dw * 0.8, lw * s * 0.8);
            g.restore();
        }
        if (blip > 0.3 && blip < 0.97) {
            const k2 = mmC01((blip - 0.3) / 0.25) * (1 - mmSmooth((blip - 0.85) / 0.12));
            g.save();
            g.setTransform(1, 0, 0, 1, 0, 0);
            g.globalCompositeOperation = addOp;
            g.globalAlpha = A * k2;
            const lw2 = Math.max(1.5, lw * s * 0.9), W2 = dw * 0.7 * sxB;
            g.fillStyle = mmMix(hue, '#ffffff', 0.75);
            g.fillRect(ccx - W2 / 2, ccy - lw2 / 2, W2, lw2);
            g.globalAlpha = A * k2 * 0.35;
            g.fillRect(ccx - W2 / 2, ccy - lw2 * 2, W2, lw2 * 4);
            g.restore();
        }
        if (blip > 0.9) {
            g.save();
            g.setTransform(1, 0, 0, 1, 0, 0);
            g.globalCompositeOperation = addOp;
            g.globalAlpha = A * (1 - mmSmooth((blip - 0.9) / 0.1));
            g.beginPath();
            g.arc(ccx, ccy, lw * s * 2.2, 0, Math.PI * 2);
            g.fillStyle = mmMix(hue, '#ffffff', 0.85);
            g.fill();
            g.globalAlpha *= 0.4;
            g.beginPath();
            g.arc(ccx, ccy, lw * s * 5, 0, Math.PI * 2);
            g.fillStyle = hue;
            g.fill();
            g.restore();
        }
        return hoReturn(X, k, W, C, mir);
    }
    function hoReturn(X, k, W, C, mir) {
        return { head: X([0, -(W.top - 1)]), r: k, top: X([0, -W.top]), k, mir };
    }
    function hoBeam(g, C, X, k, hue, day, a) {
        const b = C.beam === true ? { x: C.x, y: C.y + k * 0.6 } : C.beam, foot = X([0, 0]), wTop = k * 2.2, wBot = k * 0.35;
        g.save();
        g.globalCompositeOperation = day > 0.5 ? 'source-over' : 'lighter';
        const gr = g.createLinearGradient(0, b.y, 0, foot[1] - k * 1.2);
        gr.addColorStop(0, mmRGBA(hue, 0.34 * a * mmLerp(1, 0.55, day)));
        gr.addColorStop(1, mmRGBA(hue, 0));
        g.fillStyle = gr;
        g.beginPath();
        g.moveTo(b.x - wBot, b.y);
        g.lineTo(foot[0] - wTop, foot[1] - k * 1.2);
        g.lineTo(foot[0] + wTop, foot[1] - k * 1.2);
        g.lineTo(b.x + wBot, b.y);
        g.closePath();
        g.fill();
        const pr = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, k * 1.6);
        pr.addColorStop(0, mmRGBA(hue, 0.5 * a * mmLerp(1, 0.6, day)));
        pr.addColorStop(1, mmRGBA(hue, 0));
        g.fillStyle = pr;
        g.beginPath();
        g.ellipse(b.x, b.y, k * 1.6, k * 0.45, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
    }
    Object.assign(MM, {
        ttSkin: '#A7B38E',
        ttSkinDk: '#7F8B69',
        ttShell: '#B4875C',
        ttRim: '#C99B6C',
        ttPlast: '#EBD9A6',
        ttInside: '#4E463F',
        ttNail: '#EFE6CF',
        ttGold: '#E9C649',
        ttGlass: '#DDF3F7',
        ttCane: '#7B4F36',
        ttBook: '#6092DB',
        ttPage: '#FFEDED',
        ttEye: '#FFEDED',
    });
    const TT = {
        REL: 1.25,
        Hr: 12.4,
        shY: 6.9, shA: 3.25, shB: 3.75, shC: 2.5, shZ: -0.5,
        plPhi: 0.9, plTop: 8.7, plBot: 3.75, plLines: [4.75, 5.75, 6.75, 7.75],
        rimTop: 10.1, rimPhi: 1.0, lipUp: 1.55, lipFwd: 0.6, lipOut: 1.05,
        scuteV: [5.2, 7.3, 9.2], scuteAz: [1.35, 2.05, 2.7],
        neck: [[0, 8.85, 0.95], [0, 9.7, 2.35], [0, 10.4, 3.05]], neckW: 1.05,
        head: [0, 11.1, 3.5], hAx: 1.22, hAy: 1.3, hAz: 1.6,
        eyeAz: 0.58, eyeV: 0.26, eyeR: 0.42, pupil: 0.095, lid: 0.38,
        shX: 2.7, shYa: 8.35, shZa: 0.95, upperL: 1.85, foreL: 1.75, armW: 0.95, handU: 1.0,
        hipX: 1.5, hipY: 4.1, kneeY: 2.25, ankleY: 0.62, legW: 1.4, footW: 1.05, footH: 0.62,
        ears: false,
    };
    function ttTune(C) { return C.tune ? Object.assign({}, TT, C.tune) : TT; }
    const TT_POSE = {
        cane: { R: [0.75, 2.55, 1.15, { cane: 1, fist: 0.7 }], L: [-1.55, 1.75, 1.55, { book: 'closed', fist: 0.45 }] },
        read: { R: [-1.75, 0.6, 2.0, { fist: 0.3, book: 'open' }], L: [-1.75, 0.6, 2.0, { fist: 0.3 }] },
        riddle: { R: [0.75, 2.55, 1.15, { cane: 1, fist: 0.7 }], L: [-0.6, -1.45, 1.25, { point: 1 }] },
        rest: { R: [0.7, 3.2, 0.6, { fist: 0.2 }], L: [0.7, 3.2, 0.6, { fist: 0.2 }] },
    };
    function tortimerDraw(g, C) {
        const P = ttTune(C), H = C.h, r = H / P.Hr, yaw = C.yaw === undefined ? 0 : C.yaw, t = C.t || 0, seed = C.seed | 0;
        const bk = mmBoil(t) + seed * 17;
        const lw = Math.max(1.4, 0.00955 * H / P.REL) * (C.lw || 1), amp = Math.max(0.3, 0.0022 * H / P.REL) * (C.wob === undefined ? 1 : C.wob);
        const Yb = (v) => -v * r;
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const EYE_OUT = {};
        const pr = (p) => bbPr(p, yaw);
        g.save();
        g.translate(C.x, C.y);
        g.rotate(C.lean || 0);
        g.scale(C.sx || 1, C.sy || 1);
        const a = P.shA * r, b = P.shB * r, c = P.shC * r, zc = P.shZ * r, yc = Yb(P.shY);
        const ring = (v) => Math.sqrt(Math.max(0, 1 - Math.pow((v - P.shY) / P.shB, 2)));
        const on = (az, v, k) => { const s = ring(v) * (k || 1); return [a * s * Math.sin(az), Yb(v), zc + c * s * Math.cos(az)]; };
        const phiS = Math.atan2(cy * P.shA, (P.shC) * sy);
        const vis = (az) => { let q = az; while (q > phiS)
            q -= Math.PI * 2; while (q < phiS - Math.PI * 2)
            q += Math.PI * 2; return q >= phiS - Math.PI; };
        const clampAz = (az) => {
            let q = az;
            while (q > phiS)
                q -= Math.PI * 2;
            while (q < phiS - Math.PI * 2)
                q += Math.PI * 2;
            if (q >= phiS - Math.PI)
                return q;
            return (phiS - Math.PI - q) < (q - (phiS - Math.PI * 2)) ? phiS - Math.PI : phiS;
        };
        const S2 = (p) => { const q = pr(p); return [q[0], q[1]]; };
        const rimV = (az) => mmLerp(P.plTop, P.rimTop, Math.pow(Math.cos(mmClamp(az / P.rimPhi, -1, 1) * Math.PI / 2), 0.55));
        const flange = (clamp, which, half) => {
            const out = [], N = 28;
            for (let i = 0; i <= N; i++) {
                const u = half ? mmLerp(-1, 0, i / N) * half : mmLerp(-1, 1, i / N), az = u * P.rimPhi;
                const p = on(clamp ? clampAz(az) : az, rimV(az));
                if (which === 'in') {
                    out.push(S2(p));
                    continue;
                }
                const up = P.lipUp * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 3.2)), 0.55), side = P.lipOut * Math.sin(Math.PI * Math.abs(u)) * Math.sign(u), fwd = P.lipFwd * (1 - u * u);
                out.push(S2([p[0] + side * r, p[1] - up * r, p[2] + fwd * r]));
            }
            return out;
        };
        const cen = pr([0, yc, zc]);
        const silW = Math.sqrt(a * a * cy * cy + c * c * sy * sy);
        const shellSil = mmCirclePts(cen[0], cen[1], silW, b, 40, 0, 0.012, 201 + seed);
        const surfLine = (pts3, o) => {
            let run = [];
            const flush = () => { if (run.length > 1)
                mmInk(g, run, Object.assign({ closed: false, lw: lw * 0.75, amp: amp * 0.5, bk, poly: false }, o)); run = []; };
            for (const [az, v] of pts3) {
                if (vis(az) && ring(v) > 0.02)
                    run.push(S2(on(az, v)));
                else
                    flush();
            }
            flush();
        };
        const legs = [];
        for (const s of ['R', 'L']) {
            const X = (s === 'R' ? -1 : 1) * P.hipX * r;
            const hip = [X, Yb(P.hipY), 0], F = [X * 1.06, Yb(P.ankleY), 0.15 * r];
            if (C.walk) {
                const W = C.walk, ph = (W.ph || 0) * Math.PI * 2 + (s === 'R' ? Math.PI : 0);
                F[2] += (W.stride === undefined ? 0.9 : W.stride) * r * Math.sin(ph);
                F[1] -= Math.max(0, Math.cos(ph)) * (W.lift === undefined ? 0.45 : W.lift) * r;
            }
            if (C.pin && C.pin[s]) {
                const pn = C.pin[s];
                F[0] = pn[0];
                F[1] = Yb(P.ankleY) + pn[1];
                F[2] = pn[2];
            }
            const k = mmIK(hip, F, (P.hipY - P.kneeY) * r, (P.kneeY - P.ankleY) * r, [0, 0, 1]);
            const p0 = pr(hip), p1 = pr(k.E), p2 = pr(k.H);
            legs.push({ s, X, F, d: p0[2] * 0.4 + p2[2] * 0.6, hip: p0, knee: p1, ank: p2 });
        }
        legs.sort((A, B) => A.d - B.d);
        const drawLeg = (L) => {
            const sd = L.s === 'R' ? 1 : 2;
            mmTube(g, [[L.hip[0], L.hip[1]], [L.knee[0], L.knee[1]], [L.ank[0], L.ank[1]]], P.legW * r, MM.ttSkin, lw, { amp, seed: 11 + sd, bk });
            const fc = pr([L.F[0], -P.footH * 0.5 * r, L.F[2] + 0.3 * r]);
            const fw = P.footW * r * Math.sqrt(cy * cy + 1.25 * 1.25 * sy * sy);
            mmInk(g, mmCirclePts(fc[0], fc[1], fw, P.footH * 0.55 * r, 18, 0, 0.03, 21 + sd), { fill: MM.ttSkin, lw, amp, seed: 22 + sd, bk, poly: false });
            for (let i = 0; i < 2; i++) {
                const u = 0.45 + i * 0.22, x = mmLerp(L.knee[0], L.ank[0], u), y = mmLerp(L.knee[1], L.ank[1], u);
                const w = P.legW * r * 0.32 * Math.max(0.35, Math.abs(cy));
                mmInk(g, [[x - w, y - 0.08 * r], [x, y + 0.12 * r], [x + w, y - 0.08 * r]], { closed: false, lw: lw * 0.6, amp: amp * 0.3, seed: 25 + i + sd * 3, bk, poly: false });
            }
            for (let i = 0; i < 4; i++) {
                const az = (i - 1.5) * 0.42, n3 = [L.F[0] + Math.sin(az) * P.footW * 0.95 * r, -0.12 * r, L.F[2] + 0.3 * r + Math.cos(az) * 1.1 * r];
                const q = pr(n3);
                if (q[2] - fc[2] < 0.25 * r)
                    continue;
                const wv = mmC01((q[2] - fc[2]) / (1.0 * r));
                mmInk(g, mmCirclePts(q[0], q[1] - 0.04 * r, 0.17 * r * (0.5 + 0.5 * wv), 0.15 * r, 10, 0, 0, 31 + i), { fill: MM.ttNail, lw: lw * 0.6, amp: amp * 0.2, seed: 32 + i, bk, poly: false });
            }
        };
        const pose = typeof C.pose === 'object' && C.pose ? C.pose : (TT_POSE[C.pose || 'cane'] || TT_POSE.cane);
        const arms = [];
        for (const s of ['R', 'L']) {
            const outS = s === 'R' ? -1 : 1, tg = pose[s], o = tg[3] || {};
            const Sh = [outS * P.shX * r, Yb(P.shYa), P.shZa * r];
            const Hd = [Sh[0] + outS * tg[0] * r, Sh[1] + tg[1] * r, Sh[2] + tg[2] * r];
            const k = mmIK(Sh, Hd, P.upperL * r, P.foreL * r, [outS * 0.7, 0.3, -0.6]);
            const p0 = pr(Sh), p1 = pr(k.E), p2 = pr(k.H);
            arms.push({ s, o, outS, Sh, E3: k.E, W3: k.H, S: p0, E: p1, W: p2, d: p0[2] * 0.35 + p2[2] * 0.65 });
        }
        const caneOf = (A) => {
            let foot = [A.W3[0] - A.outS * 0.15 * r, -(A.o.caneLift || 0) * r, A.W3[2] + 0.2 * r];
            if (C.pin && C.pin.CANE)
                foot = C.pin.CANE.slice();
            const top = [A.W3[0], A.W3[1] - 0.55 * r, A.W3[2]];
            const crook = [[top[0], top[1], top[2]], [top[0] + A.outS * 0.25 * r, top[1] - 0.5 * r, top[2]], [top[0] + A.outS * 0.75 * r, top[1] - 0.45 * r, top[2]], [top[0] + A.outS * 0.95 * r, top[1] - 0.05 * r, top[2]]];
            return { shaft: [S2(top), S2(foot)], crook: crook.map(S2) };
        };
        const drawBook = (A, kind) => {
            const hc = pr(A.W3), wv = Math.max(0.22, Math.abs(cy));
            g.save();
            g.translate(hc[0], hc[1]);
            if (kind === 'open' && cy < -0.15) {
                const W = 1.35 * r * wv, Hh = 1.75 * r;
                g.translate(0, -0.75 * r);
                for (const sd of [-1, 1])
                    mmInk(g, [[0, -Hh / 2], [sd * W, -Hh / 2 - 0.12 * r], [sd * W, Hh / 2 - 0.12 * r], [0, Hh / 2]], { fill: MM.ttBook, lw: lw * 0.85, amp: amp * 0.3, seed: 64 + sd, bk, poly: true });
            }
            else if (kind === 'open') {
                const W = 1.35 * r * wv, Hh = 1.75 * r;
                g.translate(-A.outS * 0.0, -0.75 * r);
                for (const sd of [-1, 1]) {
                    const pg = [[0, -Hh / 2], [sd * W, -Hh / 2 - 0.12 * r], [sd * W, Hh / 2 - 0.12 * r], [0, Hh / 2]];
                    mmInk(g, pg, { fill: MM.ttPage, lw: lw * 0.85, amp: amp * 0.3, seed: 61 + sd, bk, poly: true });
                    for (let i = 0; i < 5; i++) {
                        const yy = -Hh / 2 + 0.3 * r + i * 0.28 * r;
                        mmInk(g, [[sd * 0.18 * W, yy], [sd * 0.82 * W, yy - 0.08 * r * (sd > 0 ? 1 : 1)]], { closed: false, lw: lw * 0.45, amp: amp * 0.2, seed: 63 + i, bk, poly: true });
                    }
                }
                mmInk(g, [[-W * 1.04, -Hh / 2 - 0.05 * r], [-W * 1.04, Hh / 2 + 0.08 * r], [0, Hh / 2 + 0.12 * r], [W * 1.04, Hh / 2 + 0.08 * r], [W * 1.04, Hh / 2 - 0.02 * r]], { closed: false, lw: lw * 0.85, amp: amp * 0.3, seed: 66, bk, poly: false, ink: MM.ttBook });
            }
            else {
                const W = 1.25 * r * wv, Hh = 1.7 * r;
                g.rotate(-A.outS * 0.12);
                g.translate(-A.outS * 0.15 * r, -0.2 * r);
                mmInk(g, [[-W / 2, -Hh / 2], [W / 2, -Hh / 2], [W / 2, Hh / 2], [-W / 2, Hh / 2]], { fill: MM.ttBook, lw, amp: amp * 0.3, seed: 67, bk, poly: true });
                mmInk(g, [[-W / 2 + 0.2 * r * wv, -Hh / 2 + 0.05 * r], [-W / 2 + 0.2 * r * wv, Hh / 2 - 0.05 * r]], { closed: false, lw: lw * 0.6, amp: amp * 0.2, seed: 68, bk, poly: true });
                mmInk(g, [[-W / 2 + 0.38 * r * wv, -Hh * 0.22], [W / 2 - 0.15 * r * wv, -Hh * 0.22], [W / 2 - 0.15 * r * wv, -Hh * 0.05], [-W / 2 + 0.38 * r * wv, -Hh * 0.05]], { fill: MM.ttPage, lw: lw * 0.5, amp: 0, seed: 69, bk, poly: true });
            }
            g.restore();
        };
        const drawArm = (A) => {
            const sd = A.s === 'R' ? 1 : 2, o = A.o;
            const ang = Math.atan2(A.W[1] - A.E[1], A.W[0] - A.E[0]);
            const hx = A.W[0] + Math.cos(ang) * 0.3 * r, hy = A.W[1] + Math.sin(ang) * 0.3 * r;
            let cane = null;
            if (o.cane) {
                cane = caneOf(A);
                mmTube(g, cane.shaft, 0.3 * r, MM.ttCane, lw * 0.9, { amp: amp * 0.4, seed: 71, bk, cap: 'round' });
            }
            if (o.book === 'closed')
                drawBook(A, 'closed');
            mmTube(g, [[A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]]], P.armW * r, MM.ttSkin, lw, { amp, seed: 41 + sd, bk });
            for (let i = 0; i < 3; i++) {
                const u = 0.25 + i * 0.25, x = mmLerp(A.E[0], A.W[0], u), y = mmLerp(A.E[1], A.W[1], u);
                const nx = -(A.W[1] - A.E[1]), ny = A.W[0] - A.E[0], nl = Math.hypot(nx, ny) || 1, w = P.armW * r * 0.3;
                mmInk(g, [[x + nx / nl * w, y + ny / nl * w], [x + (A.W[0] - A.E[0]) / nl * 0.14 * r, y + (A.W[1] - A.E[1]) / nl * 0.14 * r], [x - nx / nl * w, y - ny / nl * w]], { closed: false, lw: lw * 0.6, amp: amp * 0.3, seed: 45 + i + sd * 4, bk, poly: false });
            }
            if (o.holdUnder)
                o.holdUnder(g, hx, hy, ang, r, A, cy);
            if (o.point) {
                mmMitt(g, hx, hy, ang, P.handU * r, MM.ttSkin, lw * 0.9, { fist: 0.85, flip: A.s === 'R' });
                const fx = hx + Math.cos(ang) * 0.35 * r, fy = hy + Math.sin(ang) * 0.35 * r;
                mmTube(g, [[fx, fy], [fx + Math.cos(ang) * 0.75 * r, fy + Math.sin(ang) * 0.75 * r]], 0.3 * r, MM.ttSkin, lw * 0.9, { amp: amp * 0.3, seed: 49, bk });
            }
            else
                mmMitt(g, hx, hy, ang, P.handU * r, MM.ttSkin, lw * 0.9, { fist: o.fist || 0, spread: 0.8, flip: A.s === 'R' });
            if (o.hold)
                o.hold(g, hx, hy, ang, r, A);
            A.hand = [hx, hy, ang];
            if (cane)
                mmInk(g, cane.crook, { closed: false, lw: lw * 0.9 + 0.3 * r, amp: amp * 0.3, seed: 72, bk, poly: false }), mmInk(g, cane.crook, { closed: false, lw: 0.3 * r, amp: amp * 0.3, seed: 72, bk, poly: false, ink: MM.ttCane });
            if (o.book === 'open')
                drawBook(A, 'open');
        };
        const drawShell = () => {
            const SH = mmInk(g, shellSil, { fill: MM.ttShell, amp, seed: 203 + seed, bk, poly: false });
            g.save();
            g.beginPath();
            mmTrace(g, SH, true);
            g.clip();
            const outsideFront = (az) => { let q = Math.abs(((az % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI); return q > P.plPhi + 0.06; };
            for (const v of P.scuteV) {
                const pts = [];
                for (let i = 0; i <= 72; i++) {
                    const az = -Math.PI + (i / 72) * Math.PI * 2;
                    if (outsideFront(az) || v < P.plBot)
                        pts.push([az, v]);
                    else {
                        surfLine(pts.splice(0));
                    }
                }
                surfLine(pts);
            }
            for (const m of P.scuteAz)
                for (const sd of [-1, 1]) {
                    const pts = [];
                    for (let i = 0; i <= 30; i++) {
                        const v = mmLerp(P.shY - P.shB * 0.97, P.shY + P.shB * 0.97, i / 30);
                        pts.push([sd * m, v]);
                    }
                    surfLine(pts);
                }
            {
                const pts = [];
                for (let i = 0; i <= 30; i++)
                    pts.push([Math.PI, mmLerp(P.shY - P.shB * 0.97, P.shY + P.shB * 0.97, i / 30)]);
                surfLine(pts);
            }
            for (let i = 0; i < 18; i++) {
                const az = -Math.PI + (i / 18) * Math.PI * 2;
                if (!outsideFront(az))
                    continue;
                surfLine([[az, P.shY - P.shB * 0.98], [az, P.shY - P.shB * 0.78]]);
            }
            surfLine(Array.from({ length: 73 }, (_, i) => [-Math.PI + (i / 72) * Math.PI * 2, P.shY - P.shB * 0.78]).filter(q => outsideFront(q[0])));
            if (cy > -0.2) {
                const rows = [];
                for (let i = 0; i <= 16; i++)
                    rows.push(mmLerp(P.plTop, P.plBot, i / 16));
                const eL = rows.map(v => S2(on(clampAz(-P.plPhi * Math.min(1, ring(v) * 1.4)), v))), eR = rows.map(v => S2(on(clampAz(P.plPhi * Math.min(1, ring(v) * 1.4)), v)));
                const wid = eR.reduce((s, p, i) => s + Math.max(0, p[0] - eL[i][0]), 0) / rows.length;
                if (wid > 0.05 * r) {
                    mmInk(g, [...eL, ...eR.slice().reverse()], { fill: MM.ttPlast, lw: lw * 0.9, amp: amp * 0.5, seed: 211, bk, poly: false });
                    for (const v of P.plLines) {
                        const ph = P.plPhi * Math.min(1, ring(v) * 1.4), pts = [];
                        for (let i = 0; i <= 14; i++)
                            pts.push(S2(on(clampAz(mmLerp(-ph, ph, i / 14)), v)));
                        mmInk(g, pts, { closed: false, lw: lw * 0.7, amp: amp * 0.4, seed: 213 + v * 3, bk, poly: false });
                    }
                }
                const N = 24, low = [], arch = [], lip = [];
                for (let i = 0; i <= N; i++) {
                    const az = mmLerp(-P.rimPhi, P.rimPhi, i / N);
                    low.push(S2(on(clampAz(az * Math.min(1, ring(P.plTop) * 1.4) * (P.plPhi / P.rimPhi)), P.plTop)));
                    arch.push(S2(on(clampAz(az), rimV(az))));
                }
                lip.push(...flange(true));
                const mouth = [...low, ...arch.slice().reverse()];
                const aw = arch.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - arch[i - 1][0], p[1] - arch[i - 1][1]) : 0), 0);
                if (aw > 0.4 * r) {
                    mmInk(g, mouth, { fill: MM.ttInside, lw: lw * 0.8, amp: amp * 0.4, seed: 221, bk, poly: false });
                    g.restore();
                    const hf = Math.abs(sy) > 0.75 ? (sy > 0 ? 1 : -1) : 0;
                    mmInk(g, [...flange(!hf, 'in', hf), ...flange(!hf, 'out', hf).reverse()], { fill: MM.ttRim, lw: lw * 0.95, amp: amp * 0.5, seed: 223, bk, poly: false });
                    g.save();
                    g.beginPath();
                    mmTrace(g, SH, true);
                    g.clip();
                }
            }
            g.restore();
            mmInk(g, SH, { lw, amp: 0, bk, poly: false });
        };
        const drawSaddleBack = () => {
            const pts = [];
            for (const q of flange(false, 'out'))
                for (let k = 0; k < 8; k++)
                    pts.push([q[0] + Math.cos(k * Math.PI / 4) * 0.32 * r, q[1] + Math.sin(k * Math.PI / 4) * 0.32 * r]);
            for (let i = 0; i <= 24; i++) {
                const az = -Math.PI + (i / 24) * Math.PI * 2;
                for (const v of [P.shY + P.shB * 0.86, P.shY + P.shB * 0.97])
                    pts.push(S2(on(az, v)));
            }
            pts.sort((A, B) => A[0] - B[0] || A[1] - B[1]);
            const cross = (O, A, B) => (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]);
            const lo = [], hi = [];
            for (const q of pts) {
                while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0)
                    lo.pop();
                lo.push(q);
            }
            for (let i = pts.length - 1; i >= 0; i--) {
                const q = pts[i];
                while (hi.length >= 2 && cross(hi[hi.length - 2], hi[hi.length - 1], q) <= 0)
                    hi.pop();
                hi.push(q);
            }
            const hull = lo.slice(0, -1).concat(hi.slice(0, -1));
            const R = [];
            for (let i = 0; i < hull.length; i++) {
                const A = hull[i], B = hull[(i + 1) % hull.length], n = Math.max(1, Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / (0.35 * r)));
                for (let k = 0; k < n; k++)
                    R.push([mmLerp(A[0], B[0], k / n), mmLerp(A[1], B[1], k / n)]);
            }
            mmInk(g, R, { fill: cy > -0.2 && Math.abs(sy) < 0.75 ? MM.ttRim : MM.ttShell, lw, amp: amp * 0.5, seed: 231, bk, poly: false });
        };
        const nod = C.nod || 0;
        const hc3 = [P.head[0] * r, Yb(P.head[1]) + nod * 0.55 * r, P.head[2] * r + nod * 0.25 * r];
        const drawNeck = () => {
            const pts = P.neck.map(([x, v, z], i) => S2([x * r, Yb(v) + (i === 2 ? nod * 0.4 * r : 0), z * r]));
            mmTube(g, pts, P.neckW * r, MM.ttSkin, lw, { amp, seed: 81, bk });
            if (cy > -0.3)
                for (let i = 0; i < 3; i++) {
                    const u = 0.3 + i * 0.2, x = mmLerp(pts[0][0], pts[2][0], u), y = mmLerp(pts[0][1], pts[2][1], u) + (i === 1 ? 0 : 0), w = P.neckW * r * 0.32 * Math.max(0.3, Math.abs(cy));
                    mmInk(g, [[x - w, y], [x, y + 0.14 * r], [x + w, y]], { closed: false, lw: lw * 0.6, amp: amp * 0.3, seed: 83 + i, bk, poly: false });
                }
        };
        const E = C.eyes || {};
        let blink = 0;
        if (C.blink === undefined) {
            const bi = Math.floor((t + seed * 1.7) / 4.3);
            const bt = bi * 4.3 + mmH2(bi, 29 + seed) * 2.4 - seed * 1.7;
            blink = (t >= bt && t < bt + 0.14) ? 1 : 0;
        }
        else
            blink = C.blink;
        const drawHead = () => {
            const ax = P.hAx * r, ay = P.hAy * r, az_ = P.hAz * r;
            const hcS = pr(hc3);
            const hw = Math.sqrt(ax * ax * cy * cy + az_ * az_ * sy * sy);
            if (P.ears)
                for (const sd of [-1, 1]) {
                    const q = pr([hc3[0] + sd * 0.55 * ax, hc3[1] - 0.92 * ay, hc3[2] - 0.2 * az_]);
                    mmInk(g, mmCirclePts(q[0], q[1], 0.26 * r, 0.24 * r, 12, 0, 0, 91 + sd), { fill: MM.ttSkin, lw, amp: amp * 0.4, seed: 92 + sd, bk, poly: false });
                }
            const HP = mmCirclePts(hcS[0], hcS[1], hw, ay, 30, 0, 0.02, 93 + seed);
            const HW = mmInk(g, HP, { fill: MM.ttSkin, lw, amp, seed: 94 + seed, bk, poly: false });
            g.save();
            g.beginPath();
            mmTrace(g, HW, true);
            g.clip();
            const onH = (az, v, k) => { const s = Math.sqrt(Math.max(0, 1 - v * v)) * (k || 1); return [hc3[0] + ax * s * Math.sin(az), hc3[1] - ay * v * (k || 1), hc3[2] + az_ * s * Math.cos(az)]; };
            const fv = (az) => Math.cos(az + yaw);
            const mouth = C.mouth || 'smile';
            {
                let run = [];
                const out = [];
                for (let i = 0; i <= 28; i++) {
                    const az = mmLerp(-1.25, 1.25, i / 28);
                    const curve = mouth === 'smile' ? 0.08 * Math.cos(az * 1.2) : mouth === 'frown' ? -0.08 * Math.cos(az * 1.2) : 0;
                    const v = -0.38 - curve + 0.12 * Math.pow(Math.abs(az) / 1.25, 2);
                    if (fv(az) > 0.02)
                        run.push(S2(onH(az, v, 1.0)));
                    else if (run.length) {
                        out.push(run);
                        run = [];
                    }
                }
                if (run.length)
                    out.push(run);
                for (const R of out)
                    if (R.length > 1)
                        mmInk(g, R, { closed: false, lw: lw * 0.85, amp: amp * 0.4, seed: 95, bk, poly: false });
                const tk = mmC01(C.talk || 0);
                if (tk > 0.04 && mouth !== 'o') {
                    const up = [], lo = [];
                    for (let i = 0; i <= 16; i++) {
                        const az = mmLerp(-0.85, 0.85, i / 16);
                        if (fv(az) <= 0.05)
                            continue;
                        const v = -0.38 - 0.08 * Math.cos(az * 1.2) * (mouth === 'smile' ? 1 : 0) + 0.12 * Math.pow(Math.abs(az) / 1.25, 2);
                        up.push(S2(onH(az, v, 1.0)));
                        lo.push(S2(onH(az, v - 0.28 * tk * Math.pow(Math.cos(az * 1.6), 0.6), 1.0)));
                    }
                    if (up.length > 2)
                        mmInk(g, up.concat(lo.reverse()), { fill: MM.mouth, lw: lw * 0.7, amp: amp * 0.3, seed: 98, bk, poly: false });
                }
                if (mouth === 'o' && fv(0) > 0.2) {
                    const q = S2(onH(0, -0.45, 1.0));
                    mmInk(g, mmCirclePts(q[0], q[1], (0.22 + 0.12 * mmC01(C.talk || 0)) * r * Math.max(0.4, fv(0)), (0.25 + 0.15 * mmC01(C.talk || 0)) * r, 12, 0, 0, 96), { fill: MM.mouth, lw: lw * 0.6, amp: amp * 0.3, seed: 97, bk, poly: false });
                }
            }
            for (const sd of [-1, 1]) {
                const az = sd * 0.16;
                if (fv(az) < 0.15)
                    continue;
                const q = S2(onH(az, 0.02, 1.0));
                mmDot(g, q[0], q[1], 0.07 * r, MM.ink);
            }
            const lidK = mmC01(Math.max(E.lid === undefined ? P.lid : E.lid, blink));
            const eyeAt = {};
            for (const sd of [-1, 1]) {
                const az = sd * P.eyeAz, fvv = fv(az);
                if (fvv < 0.05)
                    continue;
                const q = S2(onH(az, P.eyeV, 1.0)), rr = P.eyeR * r, rx = rr * Math.max(0.3, Math.pow(fvv, 0.7)), ry = rr;
                const EP = mmCirclePts(q[0], q[1], rx, ry, 16, 0, 0.02, 101 + sd);
                mmInk(g, EP, { fill: MM.ttEye, amp: amp * 0.4, seed: 102 + sd, bk, poly: false });
                const lk = E.look || [0, 0];
                const px = q[0] + lk[0] * rx * 0.45 + sy * rx * 0.3, py = q[1] + lk[1] * ry * 0.4 + ry * 0.18;
                if (lidK < 0.9)
                    mmDot(g, px, py, P.pupil * r, MM.ink);
                if (lidK > 0.02) {
                    const ly = q[1] - ry + 2 * ry * lidK;
                    g.save();
                    g.beginPath();
                    mmTrace(g, EP, true);
                    g.clip();
                    g.fillStyle = MM.ttSkin;
                    g.fillRect(q[0] - rx * 1.5, ly - 3 * ry, rx * 3, 3 * ry);
                    g.beginPath();
                    g.moveTo(q[0] - rx * 1.3, ly);
                    g.quadraticCurveTo(q[0], ly + ry * 0.12, q[0] + rx * 1.3, ly);
                    g.lineWidth = lw * 0.9;
                    g.strokeStyle = MM.ink;
                    g.stroke();
                    g.restore();
                }
                mmInk(g, EP, { lw: lw * 0.9, amp: amp * 0.4, seed: 102 + sd, bk, poly: false });
                const bw = rx * 1.05, by = q[1] - ry * 1.18 + (E.brow || 0) * ry * 0.3 * sd * 0;
                mmInk(g, [[q[0] - bw, by + ry * 0.2], [q[0], by - ry * 0.05], [q[0] + bw, by + ry * 0.2]], { closed: false, lw: lw * 0.85, amp: amp * 0.3, seed: 104 + sd, bk, poly: false });
                eyeAt[sd] = { q, rx, ry, fvv };
                EYE_OUT[sd] = [q[0], q[1], rx];
            }
            g.restore();
            mmInk(g, HW, { lw, amp: 0, bk, poly: false });
            if (C.monocle !== false && eyeAt[-1]) {
                const M = eyeAt[-1], R = P.eyeR * r * 1.42;
                const ring = mmCirclePts(M.q[0], M.q[1] + 0.02 * r, R * Math.max(0.32, Math.pow(M.fvv, 0.7)), R, 22, 0, 0.01, 111);
                g.save();
                g.globalAlpha = 0.35;
                mmInk(g, ring, { fill: MM.ttGlass, amp: 0, seed: 112, bk, poly: false });
                g.restore();
                mmInk(g, ring, { closed: true, lw: lw * 2.1 + 0.12 * r, amp: amp * 0.3, seed: 113, bk, poly: false });
                mmInk(g, ring, { closed: true, lw: 0.12 * r, amp: amp * 0.3, seed: 113, bk, poly: false, ink: MM.ttGold });
                const gl = [[M.q[0] + R * 0.25 * M.fvv, M.q[1] - R * 0.55], [M.q[0] + R * 0.55 * M.fvv, M.q[1] - R * 0.25]];
                mmInk(g, gl, { closed: false, lw: lw * 0.8, amp: 0, seed: 114, bk, poly: true, ink: '#ffffff' });
                const c0 = [M.q[0] - R * 0.2 * M.fvv, M.q[1] + R], c2 = S2(on(clampAz(-0.55), P.plTop - 0.35)), c1 = [mmLerp(c0[0], c2[0], 0.45) - 0.25 * r, mmLerp(c0[1], c2[1], 0.55) + 0.6 * r];
                const ch = [];
                for (let i = 0; i <= 12; i++) {
                    const u = i / 12;
                    ch.push([(1 - u) * (1 - u) * c0[0] + 2 * u * (1 - u) * c1[0] + u * u * c2[0], (1 - u) * (1 - u) * c0[1] + 2 * u * (1 - u) * c1[1] + u * u * c2[1]]);
                }
                g.save();
                g.setLineDash([0.16 * r, 0.12 * r]);
                mmInk(g, ch, { closed: false, lw: lw * 0.9, amp: 0, seed: 115, bk, poly: false, ink: '#9A7A2A' });
                g.restore();
            }
        };
        const facing = cy > 0;
        const backArms = arms.filter(A => A.d < zc + 0.1 * r), frontArms = arms.filter(A => A.d >= zc + 0.1 * r).sort((A, B) => A.d - B.d);
        const tail = () => {
            const t0 = pr([0, Yb(P.shY - P.shB * 0.85), zc - c * 0.55]), t1 = pr([0, Yb(P.shY - P.shB * 1.05), zc - c * 1.05]);
            mmInk(g, [[t0[0] - 0.35 * r, t0[1]], [t1[0], t1[1]], [t0[0] + 0.35 * r, t0[1]]], { fill: MM.ttSkin, lw, amp: amp * 0.4, seed: 121, bk, poly: false });
        };
        if (!facing) {
            drawNeck();
            drawHead();
        }
        if (facing)
            tail();
        for (const A of backArms)
            drawArm(A);
        drawSaddleBack();
        drawLeg(legs[0]);
        drawLeg(legs[1]);
        drawShell();
        if (!facing)
            tail();
        if (facing) {
            drawNeck();
            drawHead();
        }
        for (const A of frontArms)
            drawArm(A);
        g.restore();
        const hS = pr(hc3);
        const cl = Math.cos(C.lean || 0), sl = Math.sin(C.lean || 0), kx = C.sx || 1, ky = C.sy || 1;
        const toS = (p) => p ? [C.x + cl * p[0] * kx - sl * p[1] * ky, C.y + sl * p[0] * kx + cl * p[1] * ky] : null;
        const hands = {};
        for (const A of arms)
            hands[A.s] = toS(A.hand);
        const eyes = {};
        for (const k in EYE_OUT) {
            const e = toS(EYE_OUT[k]);
            eyes[k] = [e[0], e[1], EYE_OUT[k][2]];
        }
        return { r, top: C.y - H, headX: toS(hS)[0], headY: toS(hS)[1], yaw, P, hands, eyes };
    }
    Object.assign(MM, {
        fiRed: '#D85068',
        fiBlue: '#6092DB',
        fiYellow: '#FFF65A',
        fiGrey: '#A0AFB4',
        fiPink: '#F0B6C3',
        fiSky: '#A9C0E9',
        fiWheel: '#3B3F4A',
        fhEye: '#FFFFFF',
    });
    const FI_TAB = {
        head: ['fiRed', 'fiBlue'], neck: ['fiBlue', 'fiRed'],
        torso: ['fiRed', 'fiBlue'], sleeve: ['fiRed', 'fiBlue'], arm: ['fiBlue', 'fiRed'], hand: ['fiBlue', 'fiRed'],
        belt: 'fiYellow', star: 'fiYellow', zip: 'fiYellow',
        skirt: ['fiBlue', 'fiRed'], leg: ['fiGrey', 'fiGrey'], shoe: ['fiBlue', 'fiRed'],
        sole: null, toecap: null, tongue: 'fiYellow',
        hair: ['fiBlue', 'fiRed'], pocket: ['fiRed', 'fiBlue'], ring: ['fiPink', 'fiSky'], lid: ['fiPink', 'fiSky'],
        capF: ['fiRed', 'fiBlue'], capS: ['fiBlue', 'fiRed'], capB: ['fiRed', 'fiBlue'], brim: 'fiBlue', button: 'fiBlue',
        badge: 'fiYellow', badgeIn: ['fiBlue', 'fiRed'], strap: 'fiBlue', locks: ['fiBlue', 'fiRed'], bangs: ['fiBlue', 'fiRed'], back: ['fiBlue', 'fiRed'],
    };
    const FI_GEO = {
        headR: 0.089, headC: 0.089,
        eyeAz: 0.5, eyeV: 0.22, eyeR: 0.3, pupil: 0.3, glint: 0, lashes: 0, eyeTri: 0.78,
        noseTop: -0.3, noseBot: -0.52, noseStep: 0.14, mouthV: -0.66, mouthStep: 0.08,
        neckTop: 0.17, neckBot: 0.215, neckW: 0.024,
        torso: [[0.205, 0.04], [0.215, 0.085], [0.232, 0.112], [0.3, 0.11], [0.35, 0.104], [0.378, 0.102]], torsoD: 0.7,
        zipH: 0.02, zipW: 0.012,
        beltY: 0.372, beltH: 0.009, beltW: 0.103, starR: 0.02, pitch: 0.12,
        skirt: [[0.378, 0.104], [0.42, 0.116], [0.49, 0.13], [0.56, 0.143]], skirtD: 0.74, gathers: 0,
        hipY: 0.5, hipX: 0.045, thighL: 0.196, shinL: 0.194, ankleY: 0.885, legW: 0.046,
        shY: 0.232, shX: 0.1, upperL: 0.165, foreL: 0.155, armW: 0.03, handU: 0.062, handToon: 0.78, handNoodle: 1,
        sleeveL: 0.085, sleeveW0: 0.03, sleeveW1: 0.047, sleeveOut: 0.016, sleeveUp: 0.0,
        shoeL: 0.15, shoeH: 0.115, shoeW: 0.034, splay: 0.22, shoeWk: 1.18, bootUp: 0.03,
        hairA: 1.05, hairB: 1.3, hairC: 0.1, hairD: 1.08, hairCut: -0.58,
        fringe: 0.93, fringeTip: 0.6, fringeN: 4, fringeAz: 1.15,
    };
    const FI_POSE = {
        rest: { R: [0.2, 0.97, 0.05, { spread: 0.4 }], L: [0.2, 0.97, 0.05, { spread: 0.4 }] },
        peace: { R: [0.2, 0.97, 0.05, { spread: 0.4 }], L: [0.42, -0.62, 0.22, { mask: 'peace' }] },
        hips: { R: [0.08, 0.5, -0.1, { fist: 1, elbowOut: 1 }], L: [0.08, 0.5, -0.1, { fist: 1, elbowOut: 1 }] },
        skate: { R: [0.62, 0.55, 0.12, { spread: 0.9 }], L: [0.62, 0.55, -0.05, { spread: 0.9 }] },
        point: { R: [0.72, 0.1, 0.62, { point: 1 }], L: [0.2, 0.97, 0.05, { spread: 0.4 }] },
        shrug: { R: [0.5, 0.3, 0.3, { spread: 1.2 }], L: [0.5, 0.3, 0.3, { spread: 1.2 }] },
    };
    const FI_EXPR = {
        cool: { lid: [0.12, 0.12], mouth: { shape: 'smile', curve: 0.35, w: 0.75 } },
        smirk: { lid: [0.48, 0.36], look: [0.3, 0], mouth: { shape: 'smirk', curve: 0.6, side: 1, w: 1.0 } },
        bored: { lid: [0.62, 0.62], look: [0.5, 0.1], mouth: { shape: 'flat', w: 0.8, side: -0.4 } },
        annoyed: { lid: [0.5, 0.5], tilt: [-0.22, -0.22], mouth: { shape: 'flat', w: 0.9, curve: -0.3 } },
        soft: { lid: [0.24, 0.24], look: [0, 0.2], mouth: { shape: 'smile', curve: 0.6, w: 0.9 } },
        grin: { lid: [0.2, 0.2], low: [0.4, 0.4], mouth: { shape: 'grin', open: 0.4, curve: 1, w: 1.4 } },
        laugh: { eye: 'happy', mouth: { shape: 'laugh', open: 0.8, curve: 1, w: 1.4, tongue: 1 } },
        surprised: { eye: 'wide', pupil: 0.75, mouth: { shape: 'o', open: 0.5 } },
        talk: { lid: [0.36, 0.36], mouth: { shape: 'open', open: 0.45, curve: 0.2, w: 1.0 } },
        sad: { lid: [0.4, 0.4], tilt: [0.3, 0.3], look: [0, 0.5], mouth: { shape: 'smile', curve: -0.6, w: 0.9 } },
    };
    function fiExpr(e) { return typeof e === 'string' ? (FI_EXPR[e] || FN_EXPR[e] || FI_EXPR.cool) : e; }
    function fiannaDraw(g, C) {
        const G = Object.assign({}, FN_GEO, FI_GEO, C.geo || {});
        const pose = typeof C.pose === 'object' && C.pose ? C.pose : (FI_POSE[C.pose] || (C.pose ? fnPose(C.pose) : FI_POSE.rest));
        const dbg = Object.assign({ cap: 0, brim: 0, locks: 0, bangs: 0, back: 0, star: 0, gathers: 0, tongue: 0, brows: 0, button: 0, badge: 0, strap: 0 }, C.dbg || {});
        const blades = C.blades ? 1 : 0, lift = blades * 0.042 * C.h;
        const D = Object.assign({}, C, { geo: G, tab: FI_TAB, dbg, pose, y: C.y - lift * (C.sy || 1),
            expr: fiExpr(C.expr || 'cool'), expr2: C.expr2 ? fiExpr(C.expr2) : undefined, hook: fiHooks(C, blades) });
        const out = finleyDraw(g, D);
        out.top = C.y - C.h * (C.sy || 1) * 1.35;
        return out;
    }
    function fiHooks(C, blades) {
        const fhatOn = C.fhat !== false && C.fhat !== 0;
        const FH = typeof C.fhat === 'object' && C.fhat ? C.fhat : {};
        let worn = null;
        return {
            headBehind(X) {
                fiHairShell(X);
                fiSpikes(X, -1);
                if (fhatOn) {
                    worn = fhWornParts(X, FH);
                    worn.behind();
                }
            },
            face(X) { fiRings(X); },
            headFront(X) {
                fiScalp(X);
                fiEars(X);
                fiSpikes(X, 1);
                if (fhatOn && worn)
                    worn.front();
            },
            body(K) { fiBody(K); },
            shoe(K) { fiBoot(K); if (blades)
                fiBlade(K); },
        };
    }
    function fiHairline(G, az) {
        const a = Math.abs(Math.atan2(Math.sin(az), Math.cos(az)));
        const n = G.fringeN, A = G.fringeAz;
        const tooth = (u) => { const f = u * n - Math.floor(u * n); return 1 - Math.abs(2 * f - 1); };
        if (a <= A) {
            const u = (az + A) / (2 * A);
            return G.fringe - (G.fringe - G.fringeTip) * Math.pow(tooth(u), 0.8);
        }
        if (a < 1.65)
            return mmLerp(G.fringe - 0.1, -0.2, mmSmooth((a - A) / (1.65 - A)));
        const u = (a - 1.65) / (Math.PI - 1.65);
        return mmLerp(-0.2, G.hairCut + 0.05, mmSmooth(Math.min(1, u * 3))) - 0.12 * tooth(u * 0.75);
    }
    function fiHairShell(X) {
        const { g, r, hy, yaw, lw, amp, bk, G, col } = X;
        const pts = [];
        for (let i = 0; i < 48; i++)
            for (let j = 0; j <= 14; j++) {
                const az = (i / 48) * Math.PI * 2, v = -1 + 2 * j / 14, rho = Math.sqrt(Math.max(0, 1 - v * v));
                const y = G.hairC + G.hairB * v;
                if (y < G.hairCut)
                    continue;
                const front = Math.abs(Math.atan2(Math.sin(az), Math.cos(az))) < 1.05;
                if ((front && y < 0.75) || (Math.abs(Math.atan2(Math.sin(az), Math.cos(az))) < 1.4 && y < 0.25))
                    continue;
                const q = X.P2([G.hairA * rho * Math.sin(az), y, G.hairD * rho * Math.cos(az)]);
                pts.push([q[0], q[1]]);
            }
        if (pts.length < 3)
            return;
        const H2 = fnDense(fnHull(pts), r * 0.12);
        const [cL, cR] = mmPair(yaw, col('hair', 'R'), col('hair', 'L'));
        const s = X.P2([0, G.hairC + G.hairB * 0.6, Math.cos(yaw) >= 0 ? G.hairD * 0.8 : -G.hairD * 0.8]);
        const top = X.P2([0, G.hairC + G.hairB, 0]);
        mmSplit(g, H2, [[top[0], top[1] - 4 * r], [top[0], top[1]], [s[0], s[1]], [s[0], s[1] + 4 * r]], cL, cR, { lw, amp, seed: 301, bk });
    }
    function fiScalp(X) {
        const { g, r, hy, yaw, lw, amp, bk, G, col, C } = X;
        if (!X.outline)
            return;
        const NA = 96, NV = 30;
        const P = (az, v) => { const rho = Math.sqrt(Math.max(0, 1 - v * v)); return X.P2([rho * Math.sin(az), v, rho * Math.cos(az)]); };
        const faces = (az) => Math.cos(az + yaw) > 0;
        g.save();
        g.beginPath();
        mmTrace(g, X.outline, true);
        g.clip();
        for (const side of [-1, 1]) {
            const c = col('hair', side < 0 ? 'R' : 'L');
            g.fillStyle = c;
            g.strokeStyle = c;
            g.lineWidth = 1.2;
            g.lineJoin = 'round';
            for (let j = 0; j < NV; j++) {
                const v0 = -1 + 2 * j / NV, v1 = -1 + 2 * (j + 1) / NV, vm = (v0 + v1) / 2;
                let run = null;
                const flush = () => {
                    if (!run || run.length < 2) {
                        run = null;
                        return;
                    }
                    g.beginPath();
                    run.forEach((a, k) => { const p = P(a, v1); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); });
                    for (let k = run.length - 1; k >= 0; k--) {
                        const p = P(run[k], v0);
                        g.lineTo(p[0], p[1]);
                    }
                    g.closePath();
                    g.fill();
                    g.stroke();
                    run = null;
                };
                for (let i = 0; i <= NA / 2; i++) {
                    const az = side * (i / (NA / 2)) * Math.PI;
                    const inside = vm > fiHairline(G, az) && faces(az);
                    if (inside) {
                        (run || (run = [])).push(az);
                    }
                    else
                        flush();
                }
                flush();
            }
        }
        const runs = [];
        let cur = [];
        for (let i = 0; i <= 384; i++) {
            const az = -Math.PI + (i / 384) * Math.PI * 2, v = fiHairline(G, az);
            if (faces(az)) {
                const p = P(az, v);
                cur.push([p[0], p[1]]);
            }
            else if (cur.length) {
                runs.push(cur);
                cur = [];
            }
        }
        if (cur.length)
            runs.push(cur);
        for (const R of runs)
            if (R.length > 1)
                mmInk(g, R, { closed: false, lw: lw * 0.9, amp: amp * 0.5, seed: 311, bk });
        for (const az0 of [0, Math.PI]) {
            if (!faces(az0))
                continue;
            const vb = fiHairline(G, az0), S = [];
            for (let k = 0; k <= 10; k++) {
                const v = mmLerp(vb, 1, k / 10);
                const p = P(az0, v);
                S.push([p[0], p[1]]);
            }
            mmInk(g, S, { closed: false, lw: lw * 0.8, amp: amp * 0.4, seed: 312, bk });
        }
        g.restore();
        const OW = mmWob(X.outline, 72 + (C.seed | 0), amp, bk), runs2 = [];
        let cr2 = [];
        const cx = X.P2([0, 0, 0])[0];
        for (let i = 0; i <= OW.length; i++) {
            const p = OW[i % OW.length], v = mmClamp((hy - p[1]) / r, -1, 1), azL = (p[0] >= cx ? 1 : -1) * Math.PI / 2 - yaw;
            if (v <= fiHairline(G, azL) + 0.02)
                cr2.push(p);
            else if (cr2.length) {
                runs2.push(cr2);
                cr2 = [];
            }
        }
        if (cr2.length)
            runs2.push(cr2);
        for (const R of runs2)
            if (R.length > 1) {
                g.beginPath();
                mmTrace(g, R, false);
                g.lineWidth = lw;
                g.strokeStyle = MM.ink;
                g.lineJoin = 'round';
                g.lineCap = 'round';
                g.stroke();
            }
    }
    const FI_SPIKES = (() => {
        const S = [];
        const side = [[1.42, 0.12, 0.5, 1.75, 0.26], [1.45, -0.25, 0.8, 1.2, 0.34], [1.62, -0.48, 0.88, 0.85, 0.34], [1.9, -0.58, 0.62, 0.55, 0.3]];
        for (const sd of [-1, 1])
            for (const [az, v, len, out, w] of side)
                S.push({ az: sd * az, v, len: len * (sd < 0 ? 1.08 : 0.96), out, w });
        for (const az of [2.3, 2.75, -2.3, -2.75, Math.PI])
            S.push({ az, v: -0.5, len: 0.45, out: 0.3, w: 0.28 });
        return S;
    })();
    function fiSpikes(X, pass) {
        const { g, r, yaw, lw, amp, bk, G, col } = X;
        for (let i = 0; i < FI_SPIKES.length; i++) {
            const s = FI_SPIKES[i], rad = [Math.sin(s.az), 0, Math.cos(s.az)], tan = [Math.cos(s.az), 0, -Math.sin(s.az)];
            const rr = 0.9, root = [rad[0] * rr, s.v, rad[2] * rr];
            const d = [rad[0] * Math.sin(s.out), -Math.cos(s.out), rad[2] * Math.sin(s.out)];
            const tip = [root[0] + d[0] * s.len, root[1] + d[1] * s.len, root[2] + d[2] * s.len];
            const dep = X.P2(root)[2];
            if ((pass < 0) !== (dep < 0.25 * r))
                continue;
            const e1 = mmN3(mmX3(d, [0, 0, 1].map((_, k) => k === 1 ? 0 : rad[k]).map((x, k) => k === 0 ? rad[2] : k === 2 ? -rad[0] : 0))), e2 = mmN3(mmX3(d, e1));
            const B = [];
            for (let k = 0; k < 10; k++) {
                const th = (k / 10) * Math.PI * 2, c = Math.cos(th) * s.w, sn = Math.sin(th) * s.w * 0.45;
                B.push([root[0] + e1[0] * c + e2[0] * sn, root[1] + e1[1] * c + e2[1] * sn, root[2] + e1[2] * c + e2[2] * sn]);
            }
            const Q = fnHull(B.concat([tip]).map(p => { const q = X.P2(p); return [q[0], q[1]]; }));
            mmInk(g, Q, { fill: col('hair', s.az < 0 ? 'R' : 'L'), lw: lw * 0.8, amp: amp * 0.5, seed: 330 + i, bk, poly: true });
        }
    }
    function fiRings(X) {
        const { g, r, hy, yaw, lw, amp, bk, G, col } = X;
        if (!X.faceOn || !X.outline)
            return;
        g.save();
        g.beginPath();
        mmTrace(g, X.outline, true);
        g.clip();
        for (const side of ['R', 'L']) {
            const A = fnEyeAt(G, r, yaw, hy, side, { eye: 'open' });
            if (!A)
                continue;
            const k = 1.42, P = mmCirclePts(A.ex, A.ey - A.ry * 0.05, A.rx * k, A.ry * k, 22, 0, 0.02, 340 + A.k);
            mmInk(g, P, { fill: col('ring', side), lw: lw * 0.85, amp: amp * 0.4, seed: 342 + A.k, bk, poly: false });
        }
        g.restore();
    }
    function fiEars(X) {
        const { g, r, hy, yaw, lw, amp, bk, col } = X;
        for (const sd of [-1, 1]) {
            const az = sd * 1.5, vis = Math.cos(az + yaw);
            if (vis < -0.15)
                continue;
            const c = X.P2([Math.sin(az) * 1.0, 0.05, Math.cos(az) * 1.0]);
            const w = r * 0.13 * Math.max(0.4, Math.abs(Math.sin(az + yaw))), h = r * 0.2;
            const P = mmCirclePts(c[0] + sd * w * 0.25 * Math.sign(Math.sin(az + yaw) * sd || 1), c[1], w, h, 14, 0, 0.02, 350 + sd);
            mmInk(g, P, { fill: col('head', sd < 0 ? 'R' : 'L'), lw: lw * 0.8, amp: amp * 0.4, seed: 352 + sd, bk, poly: false });
            if (vis > 0.05) {
                const cuff = mmCirclePts(c[0], c[1] - h * 0.85, w * 0.75, h * 0.28, 10, 0, 0.02, 354 + sd);
                mmInk(g, cuff, { fill: MM.fiYellow, lw: lw * 0.7, amp: amp * 0.3, seed: 355 + sd, bk, poly: false });
                const st = X.P2([Math.sin(az) * 1.02, -0.38, Math.cos(az) * 1.02]);
                mmInk(g, mmCirclePts(st[0], st[1], r * 0.075, r * 0.09, 10, 0, 0.02, 356 + sd), { fill: MM.fiYellow, lw: lw * 0.6, amp: 0, bk, poly: false });
            }
        }
    }
    function fiBody(K) {
        const { g, H, Y, yaw, lw, amp, bk, G, col, front, prS, ts } = K;
        const nw = G.neckW * H * 1.12, cy = Y(G.neckBot) - 0.012 * H, R0 = [], R1 = [];
        for (let i = 0; i < 24; i++) {
            const ph = (i / 24) * Math.PI * 2;
            R0.push(prS([nw * Math.sin(ph), cy - 0.006 * H, nw * 0.9 * Math.cos(ph)]));
            R1.push(prS([nw * Math.sin(ph), cy + 0.006 * H, nw * 0.9 * Math.cos(ph)]));
        }
        mmInk(g, fnDense(fnHull(R0.concat(R1).map(p => [p[0], p[1]])), H * 0.006), { fill: MM.fiYellow, lw: lw * 0.85, amp: amp * 0.3, seed: 361, bk, poly: false });
        if (front > 0.2) {
            const k = mmSeg(front, 0.2, 0.45), sx = Math.sin(ts) * G.torsoD, T = G.torso;
            g.save();
            g.globalAlpha = k;
            const yb = Y(G.beltY) - G.beltH * H;
            for (const sd of [-1, 1]) {
                const x0 = sd * T[1][1] * 0.62 * H * Math.abs(Math.cos(yaw)) + sx * T[1][1] * H, y0 = Y(T[1][0]);
                mmInk(g, [[x0, y0], [mmLerp(x0, sx * G.beltW * H, 0.55), mmLerp(y0, yb, 0.55)], [sx * G.beltW * H, yb]], { closed: false, lw: lw * 0.75, amp: amp * 0.3, seed: 362 + sd, bk });
            }
            for (let q = 0; q < 3; q++) {
                const y = mmLerp(Y(T[1][0]) + 0.035 * H, yb, 0.2 + q * 0.25), x = sx * mmLerp(T[1][1], G.beltW, 0.2 + q * 0.25) * H;
                mmInk(g, [[x - 0.008 * H * front, y], [x + 0.008 * H * front, y]], { closed: false, lw: lw * 0.6, amp: 0, bk });
            }
            const bq = prS([0, Y(G.beltY), G.beltW * G.torsoD * 1.02 * H]), bx = sx * G.beltW * H, R = 0.026 * H;
            mmInk(g, [[bx, bq[1] - R * 0.9], [bx + R * Math.max(0.4, front), bq[1] + R * 0.55], [bx - R * Math.max(0.4, front), bq[1] + R * 0.55]], { fill: MM.fiYellow, lw: lw * 0.8, amp: amp * 0.3, seed: 365, bk });
            g.restore();
        }
        const sk = G.skirt, f = mmLerp(sk[1][0], sk[sk.length - 1][0], 0.52), a = mmLerp(sk[1][1], sk[sk.length - 1][1], 0.52);
        for (const sd of [-1, 1]) {
            const ph0 = sd * 0.62, n = [Math.sin(ph0), 0, Math.cos(ph0) * G.skirtD], vis = fnPr(n, yaw)[2];
            if (vis < 0.12)
                continue;
            const at = (dph, df) => { const ph = ph0 + dph, aa = mmLerp(a, sk[sk.length - 1][1], df / 0.1); const q = prS([aa * Math.sin(ph) * H, Y(f + df), aa * G.skirtD * Math.cos(ph) * H]); return [q[0], q[1]]; };
            const w = 0.2, P = [at(-w, -0.032), at(w, -0.032), at(w, 0.032), at(-w, 0.032)];
            mmInk(g, P, { fill: col('pocket', sd < 0 ? 'R' : 'L'), lw: lw * 0.8, amp: amp * 0.3, seed: 366 + sd, bk });
            mmInk(g, [at(-w, -0.032), at(0, 0.004), at(w, -0.032)], { closed: false, lw: lw * 0.75, amp: amp * 0.2, seed: 368 + sd, bk });
        }
    }
    function fiBoot(K) {
        const { g, H, lw, at } = K;
        for (const [u, w] of [[0.018, 0.1], [0.02, 0.088], [0.022, 0.076]]) {
            const a = at(u, w, -0.011), b = at(u, w, 0.011);
            if (Math.hypot(a[0] - b[0], a[1] - b[1]) > H * 0.008 && a[2] > -0.5 * H)
                mmInk(g, [[a[0], a[1]], [b[0], b[1]]], { closed: false, lw: lw * 0.6, amp: 0, bk: 0 });
        }
    }
    function fiBlade(K) {
        const { g, H, lw, amp, bk, at, L } = K;
        const fr = [];
        for (const [u, w] of [[-0.035, 0.004], [0.11, 0.004], [0.105, -0.016], [-0.03, -0.016]])
            for (const s of [-0.009, 0.009]) {
                const p = at(u, w, s);
                fr.push([p[0], p[1]]);
            }
        mmInk(g, fnDense(fnHull(fr), H * 0.006), { fill: MM.fiWheel, lw: lw * 0.75, amp: amp * 0.3, seed: 371, bk, poly: false });
        for (let k = 0; k < 4; k++) {
            const u0 = -0.022 + k * 0.038, P = [];
            for (let i = 0; i < 14; i++) {
                const th = (i / 14) * Math.PI * 2;
                for (const s of [-0.006, 0.006]) {
                    const p = at(u0 + Math.cos(th) * 0.017, -0.024 + Math.sin(th) * 0.017, s);
                    P.push([p[0], p[1]]);
                }
            }
            mmInk(g, fnDense(fnHull(P), H * 0.004), { fill: MM.fiYellow, lw: lw * 0.7, amp: amp * 0.2, seed: 372 + k, bk, poly: false });
        }
    }
    const FH_GEO = { cy: 1.0, a: 0.9, b: 1.0, d: 0.86, eyeAz: 0.31, eyeV: 0.42, eyeW: 0.2, eyeH: 0.29, lipW: 0.8, lipT: -0.16, lipM: -0.37, lipB: -0.6, lipOut: 1.1, legH: 0.62 };
    const FH_EXPR = {
        neutral: { lid: 0, look: [0, 0], open: 0, pout: 0.6 },
        grump: { lid: 0.42, look: [0, 0.1], open: 0, pout: 1 },
        talk: { lid: 0.2, look: [0, 0], open: 0.5, pout: 0.5 },
        surprised: { lid: 0, look: [0, 0], open: 0.7, pout: 0, wide: 1 },
        sleepy: { lid: 0.8, look: [0, 0.3], open: 0.1, pout: 0.7 },
        smug: { lid: 0.5, look: [0.4, 0], open: 0, pout: -0.4 },
        sideeye: { lid: 0.35, look: [0.85, 0.05], open: 0, pout: 0.9 },
    };
    function fhExpr(F) {
        const E = Object.assign({}, FH_EXPR.neutral, typeof F.expr === 'string' ? FH_EXPR[F.expr] || {} : F.expr || {});
        if (F.eyes) {
            if (F.eyes.look)
                E.look = F.eyes.look;
            if (F.eyes.lid !== undefined)
                E.lid = F.eyes.lid;
        }
        if (F.mouth) {
            if (F.mouth.open !== undefined)
                E.open = F.mouth.open;
            if (F.mouth.pout !== undefined)
                E.pout = F.mouth.pout;
        }
        if (F.blink)
            E.lid = Math.max(E.lid, F.blink);
        return E;
    }
    function fhPaint(g, F, Pj, Nz, yawEff, lw, amp, bk, R, parts) {
        const Gm = FH_GEO, E = fhExpr(F), want = (k) => !parts || parts.indexOf(k) >= 0;
        const vCut = F.cut === undefined ? -1 : F.cut;
        const surf = (az, v, s) => { s = s || 1; v = Math.max(v, vCut); const rho = Math.sqrt(Math.max(0, 1 - v * v)); return [Gm.a * s * rho * Math.sin(az), Gm.cy + Gm.b * s * v, Gm.d * s * rho * Math.cos(az)]; };
        const norm = (az, v) => { const rho = Math.sqrt(Math.max(0, 1 - v * v)); return [rho * Math.sin(az) / Gm.a, v / Gm.b, rho * Math.cos(az) / Gm.d]; };
        const vis = (az, v) => Nz(norm(az, v));
        const dec = (az, v, s) => {
            let a = az;
            if (vis(a, v) <= 0) {
                let best = a;
                for (let k = 1; k <= 48; k++) {
                    const d = (k / 48) * Math.PI;
                    if (vis(a + d, v) > 0) {
                        best = a + d;
                        break;
                    }
                    if (vis(a - d, v) > 0) {
                        best = a - d;
                        break;
                    }
                }
                a = best;
            }
            const q = Pj(surf(a, v, s));
            return [q[0], q[1]];
        };
        const out = {};
        const pts = [];
        for (let i = 0; i < 36; i++)
            for (let j = 0; j <= 12; j++) {
                const q = Pj(surf((i / 36) * Math.PI * 2, -1 + 2 * j / 12));
                pts.push([q[0], q[1]]);
            }
        const O = fnDense(fnHull(pts), R * 0.12);
        const frontF = vis(0, 0) >= vis(Math.PI, 0);
        const mer = [];
        for (let j = -2; j <= 12; j++) {
            const v = mmClamp(-1 + 2 * j / 10, -1, 1), q = Pj(surf(frontF ? 0 : Math.PI, v, 1));
            mer.push([q[0], q[1]]);
        }
        const e0 = mer[0], e1 = mer[mer.length - 1];
        mer.unshift([e0[0] - (mer[2][0] - e0[0]) * 8, e0[1] - (mer[2][1] - e0[1]) * 8]);
        mer.push([e1[0] + (e1[0] - mer[mer.length - 3][0]) * 8, e1[1] + (e1[1] - mer[mer.length - 3][1]) * 8]);
        mer.sort((p, q) => q[1] - p[1]);
        mer.reverse();
        const sideR = Nz([-1, 0, 0]) * 0 + (Pj([-1, Gm.cy, 0])[0] - Pj([1, Gm.cy, 0])[0] < -1e-6);
        const cL = sideR ? MM.fiRed : MM.fiBlue, cR = sideR ? MM.fiBlue : MM.fiRed;
        out.body = () => {
            mmSplit(g, O, mer, cL, cR, { lw, amp, seed: 401, bk, seamLw: lw * 0.8 });
            g.save();
            g.beginPath();
            mmTrace(g, O, true);
            g.clip();
            for (const sd of [-1, 1]) {
                const az = sd * 0.62, v = 0.07;
                if (vis(az, v) < 0.08)
                    continue;
                const da = (u) => az + sd * u / (Gm.a * 0.99), P = [dec(da(0.16), v + 0.09), dec(da(-0.12), v + 0.01), dec(da(-0.12), v - 0.01), dec(da(0.16), v - 0.09), dec(da(0.06), v)];
                mmInk(g, P, { fill: sd < 0 ? MM.fiBlue : MM.fiRed, lw: lw * 0.75, amp: amp * 0.3, seed: 402 + sd, bk, poly: true });
            }
            for (const sd of [-1, 1]) {
                const az = sd * Gm.eyeAz, v = Gm.eyeV;
                const fv = vis(az, v);
                if (fv < 0.05)
                    continue;
                const c = Pj(surf(az, v)), k = Math.max(0.3, Math.min(1, fv * 1.4)), wide = E.wide ? 1.15 : 1;
                const rx = Gm.eyeW * R * k * wide, ry = Gm.eyeH * R * wide, P = mmCirclePts(c[0], c[1], rx, ry, 18, 0, 0.02, 404 + sd);
                mmInk(g, P, { fill: MM.fhEye, lw: lw * 0.85, amp: amp * 0.3, seed: 405 + sd, bk, poly: false });
                g.save();
                g.beginPath();
                mmTrace(g, P, true);
                g.clip();
                const lk = E.look || [0, 0], ex = c[0] + lk[0] * rx * 0.5 + Math.sin(yawEff) * rx * 0.25, ey = c[1] + lk[1] * ry * 0.45 + ry * 0.12;
                if (E.lid < 0.92)
                    mmDot(g, ex, ey, R * 0.065 * Math.max(0.6, k), MM.ink);
                if (E.lid > 0.02) {
                    const ly = c[1] - ry + 2 * ry * E.lid, tl = sd * 0.12 * (E.pout > 0.8 ? 1 : 0);
                    g.beginPath();
                    g.moveTo(c[0] - rx * 1.5, c[1] - ry * 1.5);
                    g.lineTo(c[0] + rx * 1.5, c[1] - ry * 1.5);
                    g.lineTo(c[0] + rx * 1.5, ly + tl * rx);
                    g.lineTo(c[0] - rx * 1.5, ly - tl * rx);
                    g.closePath();
                    g.fillStyle = sd < 0 ? MM.fiRed : MM.fiBlue;
                    g.fill();
                    g.beginPath();
                    g.moveTo(c[0] - rx * 1.5, ly - tl * rx);
                    g.lineTo(c[0] + rx * 1.5, ly + tl * rx);
                    g.lineWidth = lw * 0.9;
                    g.strokeStyle = MM.ink;
                    g.stroke();
                }
                g.restore();
                mmInk(g, P, { lw: lw * 0.85, amp: amp * 0.3, seed: 405 + sd, bk, poly: false });
            }
            if (vis(0, 0.12) > 0.1) {
                const a = dec(0, 0.2), b = dec(0.14, 0.12), c = dec(0, 0.04);
                mmInk(g, [a, [b[0], b[1] - R * 0.03], [b[0], b[1] + R * 0.03], c], { closed: false, lw: lw * 0.8, amp: amp * 0.2, seed: 408, bk });
            }
            const op = mmC01(E.open || 0), po = E.pout || 0, W = Gm.lipW, n = 14;
            const lipRow = (f) => { const P = []; for (let i = 0; i <= n; i++) {
                const u = -1 + 2 * i / n, env = Math.pow(1 - u * u, 0.55);
                P.push({ az: u * W, v: f(env) - po * 0.12 * u * u + po * 0.03 });
            } return P; };
            const top = lipRow(e => Gm.lipM + (Gm.lipT - Gm.lipM) * e + op * 0.06 * e), mid0 = lipRow(e => Gm.lipM + op * 0.06 * e + 0.015 * e), mid1 = lipRow(e => Gm.lipM - op * 0.2 * e - 0.015 * e), bot = lipRow(e => Gm.lipM + (Gm.lipB - Gm.lipM) * e - op * 0.2 * e);
            const loop = (A, B) => A.map(p => dec(p.az, p.v, Gm.lipOut)).concat(B.slice().reverse().map(p => dec(p.az, p.v, Gm.lipOut)));
            const lipVis = Math.max(vis(0, Gm.lipM), vis(W * 0.7, Gm.lipM), vis(-W * 0.7, Gm.lipM));
            if (lipVis > 0.04) {
                if (op > 0.03)
                    mmInk(g, loop(mid0, mid1), { fill: MM.mouth, lw: lw * 0.8, amp: amp * 0.3, seed: 409, bk, poly: false });
                mmInk(g, loop(top, mid0), { fill: MM.fiBlue, lw: lw * 0.9, amp: amp * 0.3, seed: 410, bk, poly: false });
                mmInk(g, loop(mid1, bot), { fill: MM.fiRed, lw: lw * 0.9, amp: amp * 0.3, seed: 411, bk, poly: false });
            }
            for (const sd of [-1, 1]) {
                const az = sd * (F.cut !== undefined ? 1.05 : 1.22), v = (F.cut !== undefined ? -0.3 : -0.7) + (F.wave && sd === (F.wave > 0 ? 1 : -1) ? 0.3 * Math.abs(F.wave) : 0);
                if (vis(az, v) < -0.05)
                    continue;
                const P = [];
                for (let i = 0; i < 14; i++) {
                    const th = (i / 14) * Math.PI * 2;
                    P.push(dec(az + Math.cos(th) * 0.13, v + Math.sin(th) * 0.27, 1.04));
                }
                mmInk(g, P, { fill: sd < 0 ? MM.fiBlue : MM.fiRed, lw: lw * 0.8, amp: amp * 0.3, seed: 412 + sd, bk, poly: false });
            }
            if (F.opening && vis(0, -0.95) > 0) {
                const P = [];
                for (let i = 0; i < 16; i++) {
                    const th = (i / 16) * Math.PI * 2;
                    P.push(dec(Math.cos(th) * 0.32, -0.955 + Math.sin(th) * 0.04, 1.0));
                }
                const c = Pj(surf(0, -0.955));
                mmSplit(g, P, [[c[0], c[1] - R], [c[0], c[1] + R]], cR, cL, { lw: lw * 0.8, amp: amp * 0.2, seed: 414, bk });
            }
            g.restore();
        };
        out.tuft = () => {
            const c = Pj([0, Gm.cy + Gm.b * 1.0, 0]);
            for (let k = -1; k <= 1; k++) {
                const P = mmCirclePts(c[0] + k * R * 0.12, c[1] - R * (0.08 + 0.05 * (1 - Math.abs(k))), R * 0.1, R * 0.12, 10, 0, 0.03, 420 + k);
                mmInk(g, P, { fill: MM.fiYellow, lw: lw * 0.75, amp: amp * 0.3, seed: 421 + k, bk, poly: false });
            }
        };
        out.vis = vis;
        out.surf = surf;
        return out;
    }
    function fhFoot(g, p, ang, s, lw, amp, bk, seed) {
        const P = [];
        for (let i = 0; i <= 16; i++) {
            const th = Math.PI * 0.5 + (i / 16) * Math.PI;
            P.push([Math.cos(th) * s * 0.55, Math.sin(th) * s * 0.42]);
        }
        P.push([s * 1.25, 0]);
        const c = Math.cos(ang), sn = Math.sin(ang);
        mmInk(g, P.map(q => [p[0] + q[0] * c - q[1] * sn, p[1] + q[0] * sn + q[1] * c]), { fill: MM.fiYellow, lw: lw * 0.8, amp: amp * 0.3, seed, bk, poly: false });
    }
    function fhatDraw(g, F) {
        const yaw = F.yaw || 0, t = F.t || 0, bk = mmBoil(t) + (F.seed | 0) * 17, Gm = FH_GEO;
        const R = F.h / (Gm.cy + Gm.b + Gm.legH + 0.22);
        const lw = Math.max(1.4, R * 0.108) * (F.lw || 1), amp = Math.max(0.3, R * 0.03);
        const hop = (F.hop || 0) * R * 0.6, sq = 1 + (F.squash || 0);
        const W = F.walk || null, ph = W ? W.ph || 0 : 0, st = W ? (W.stride === undefined ? 0.3 : W.stride) : 0;
        const bob = W ? Math.abs(Math.sin(ph * Math.PI * 2)) * R * 0.08 : 0;
        const Pj = (p) => { const q = fnPr([p[0] * R / Math.sqrt(sq), -(p[1] * sq + Gm.legH) * R, p[2] * R], yaw); return [F.x + q[0], F.y + q[1] - hop - bob, q[2]]; };
        const Nz = (n) => fnPr(n, yaw)[2];
        const P = fhPaint(g, Object.assign({ opening: 1 }, F), Pj, Nz, yaw, lw, amp, bk, R);
        const legs = [-1, 1].map(sd => {
            if (F.feet) {
                const f = F.feet[sd < 0 ? 'R' : 'L'] || [0, 0, 0], hip = [sd * 0.36, 0.08, 0], foot = [sd * 0.42 + (f[0] || 0), ((f[1] || 0) - Gm.legH) / sq, f[2] || 0];
                const a = Pj(hip), b = Pj([mmLerp(hip[0], foot[0], 0.5) + sd * 0.05, mmLerp(hip[1], foot[1], 0.5), mmLerp(hip[2], foot[2], 0.5)]), c = Pj(foot);
                return { sd, a, b, c, d: c[2] };
            }
            const sw = W ? Math.sin(ph * Math.PI * 2 + (sd < 0 ? 0 : Math.PI)) * st : 0;
            const hip = [sd * 0.36, 0.08, 0], foot = [sd * 0.42, -Gm.legH + 0.08 * Math.max(0, -sw) * 0 + 0.0, sw * 0.9];
            const lift = W ? Math.max(0, Math.sin(ph * Math.PI * 2 + (sd < 0 ? 0 : Math.PI))) * 0.18 : 0;
            foot[1] += lift;
            const a = Pj(hip), b = Pj([mmLerp(hip[0], foot[0], 0.5) + sd * 0.05, mmLerp(hip[1], foot[1], 0.5), mmLerp(hip[2], foot[2], 0.5)]), c = Pj(foot);
            return { sd, a, b, c, d: c[2] };
        }).sort((p, q) => p.d - q.d);
        const drawLeg = (L) => {
            mmTube(g, [[L.a[0], L.a[1]], [L.b[0], L.b[1]], [L.c[0], L.c[1]]], R * 0.24, L.sd < 0 ? MM.fiRed : MM.fiBlue, lw, { amp, seed: 430 + L.sd, bk });
            const out = fnPr([L.sd, 0, 0.35], yaw), ang = Math.atan2(out[1] * 0.3, out[0]);
            fhFoot(g, [L.c[0] + Math.cos(ang) * R * 0.12, L.c[1] + R * 0.02], ang, R * 0.3, lw, amp, bk, 432 + L.sd);
        };
        drawLeg(legs[0]);
        drawLeg(legs[1]);
        P.body();
        if (F.tuft !== 0)
            P.tuft();
        const top = Pj([0, Gm.cy + Gm.b + 0.25, 0]);
        return { R, top: top[1], headX: Pj([0, Gm.cy, 0])[0], headY: Pj([0, Gm.cy, 0])[1] };
    }
    function fhWornParts(X, FH) {
        const { g, r, yaw, lw, amp, bk } = X, Gm = FH_GEO;
        const roll = FH.roll === undefined ? 0.2 : FH.roll, cr = Math.cos(roll), sr = Math.sin(roll);
        const T = FH.at || [0.14, 0.9, -0.04], s = FH.scale || 1.08;
        const toHead = (p) => [T[0] + (p[0] * cr + p[1] * sr) * s, T[1] + (-p[0] * sr + p[1] * cr) * s, T[2] + p[2] * s];
        const Pj = (p) => X.P2(toHead(p));
        const Nz = (n) => fnPr([n[0] * cr + n[1] * sr, -(-n[0] * sr + n[1] * cr), n[2]], yaw)[2];
        const P = fhPaint(g, Object.assign({ cut: Gm.lipB - 0.04 }, FH), Pj, Nz, yaw, lw, amp, bk, r * s);
        const sw = FH.swing || 0;
        const leg = (dz, len, col, seed) => {
            const C0 = [[0.62, 1.25, -0.3 + dz], [1.2, 1.15, -0.32 + dz], [1.55, 0.35, -0.3 + dz], [1.6 + sw * 0.3, -0.55 * len, -0.22 + dz + sw * 0.2]];
            const S = fnCR(C0.map(p => toHead(p)), 4);
            const Q = S.map(p => X.P2(p)), W = S.map((_, i) => { const u = i / (S.length - 1); return r * s * mmLerp(0.52, 0.24, Math.pow(u, 0.8)); });
            const d = Q[Math.floor(Q.length * 0.6)][2];
            return { Q, W, col, seed, d, end: Q[Q.length - 1], pre: Q[Q.length - 3] };
        };
        const legs = [leg(-0.32, 0.85, MM.fiRed, 440), leg(0, 1, MM.fiBlue, 441)];
        const drawDrape = (L) => {
            const O = fnStrand(L.Q.map(q => [q[0], q[1]]), L.W).map(e => e.p);
            mmInk(g, O, { fill: L.col, lw: lw * 0.9, amp: amp * 0.6, seed: L.seed, bk });
            const ang = Math.atan2(L.end[1] - L.pre[1], L.end[0] - L.pre[0]);
            fhFoot(g, [L.end[0] + Math.cos(ang) * r * s * 0.12, L.end[1] + Math.sin(ang) * r * s * 0.12 + r * s * 0.25], Math.PI * 1.5, r * s * 0.28, lw, amp, bk, L.seed + 10);
        };
        const behind = legs.filter(L => L.d < -0.15 * r), front = legs.filter(L => L.d >= -0.15 * r);
        return {
            behind() { for (const L of behind)
                drawDrape(L); },
            front() { for (const L of front)
                drawDrape(L); P.body(); if (FH.tuft)
                P.tuft(); },
        };
    }
    Object.assign(R, { tortimerDraw, barbarossaDraw, otisDraw, bronconiusDraw, roseDraw, gilDraw, holoDraw, fiannaDraw, fhatDraw, TT_POSE, BB_POSE, FI_POSE, FI_EXPR, BR_POSE, RO_POSE, GI_POSE, HOLO_WHO, HO_BEARD, HO_ARCH_ARMS });
})(window.MushRig);
