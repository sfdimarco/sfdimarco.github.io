(()=>{const M=[[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");
const client_1 = require("react-dom/client");
require("./styles/global.css");
require("./styles/town.css");
const App_jsx_1 = __importDefault(require("./App.jsx"));
(0, client_1.createRoot)(document.getElementById('root')).render(__R.createElement(react_1.StrictMode, null,
    __R.createElement(App_jsx_1.default, null)));

},{"react":1,"react-dom/client":4,"./styles/global.css":5,"./styles/town.css":6,"./App.jsx":7}],
[function(module,exports,require){"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.version = exports.useSyncExternalStore = exports.useInsertionEffect = exports.use = exports.flushSync = exports.default = exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = exports.Suspense = exports.PureComponent = exports.Children = exports.createRef = exports.createElement = exports.createContext = exports.StrictMode = exports.Fragment = exports.Component = void 0;
exports.cloneElement = dn;
exports.createFactory = cn;
exports.createPortal = U;
exports.findDOMNode = mn;
exports.forwardRef = k;
exports.hydrate = G;
exports.isElement = sn;
exports.isValidElement = sn;
exports.isFragment = vn;
exports.isMemo = hn;
exports.lazy = ln;
exports.memo = A;
exports.render = q;
exports.startTransition = M;
exports.unmountComponentAtNode = pn;
exports.unstable_batchedUpdates = bn;
exports.useDeferredValue = D;
exports.useEffectEvent = N;
exports.useTransition = F;
const preact_1 = require("preact");
var preact_2 = require("preact");
Object.defineProperty(exports, "Component", { enumerable: true, get: function () { return preact_2.Component; } });
Object.defineProperty(exports, "Fragment", { enumerable: true, get: function () { return preact_2.Fragment; } });
Object.defineProperty(exports, "StrictMode", { enumerable: true, get: function () { return preact_2.Fragment; } });
Object.defineProperty(exports, "createContext", { enumerable: true, get: function () { return preact_2.createContext; } });
Object.defineProperty(exports, "createElement", { enumerable: true, get: function () { return preact_2.createElement; } });
Object.defineProperty(exports, "createRef", { enumerable: true, get: function () { return preact_2.createRef; } });
const hooks_1 = require("preact/hooks");
__exportStar(require("preact/hooks"), exports);
var S = function (t, e, r) { return null == t ? null : (0, preact_1.toChildArray)((0, preact_1.toChildArray)(t).map(e.bind(r))); }, C = { map: S, forEach: S, count: function (t) { return t ? (0, preact_1.toChildArray)(t).length : 0; }, only: function (t) { var e = (0, preact_1.toChildArray)(t); if (1 != e.length)
        throw "Children.only"; return e[0]; }, toArray: preact_1.toChildArray }, w = Object.assign;
exports.Children = C;
function R(n, t) { for (var e in n)
    if ("__source" != e && n[e] !== t[e])
        return !0; for (var r in t)
    if ("__source" != r && !(r in n))
        return !0; return !1; }
var x = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function O() { function n(n, t) { this.props = n, this.context = t; } return (n.prototype = new preact_1.Component).isPureReactComponent = !0, n.prototype.shouldComponentUpdate = function (n, t) { return R(this.props, n) || R(this.state, t); }, n; }
var I = /* @__PURE__ */ O(), j = Symbol.for("react.forward_ref");
exports.PureComponent = I;
function k(n) { function t(t) { var e = w({}, t); return delete e.ref, n(e, t.ref || null); } return t.$$typeof = j, t.render = n, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (n.displayName || n.name) + ")", t; }
function M(n) { n(); }
function D(n) { return n; }
function F() { return [!1, M]; }
var L = hooks_1.useLayoutEffect;
exports.useInsertionEffect = L;
function N(n) { var t = (0, hooks_1.useRef)(n); return t.current = n, function () { return t.current.apply(void 0, arguments); }; }
function A(n, t) { function r(n) { var e = this.props.ref; return e != n.ref && e && ("function" == typeof e ? e(null) : e.current = null), t ? !t(this.props, n) || e != n.ref : R(this.props, n); } function u(t) { return this.shouldComponentUpdate = r, (0, preact_1.createElement)(n, t); } return u.displayName = "Memo(" + (n.displayName || n.name) + ")", u.prototype.isReactComponent = !0, u.type = n, u; }
function U(n, t) { var e = (0, preact_1.createPortal)(n, t); return e.containerInfo = t, e; }
var V, T, W, P = Symbol.for("react.element"), $ = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, z = /[A-Z0-9]/g, H = typeof document < "u", Z = /* @__PURE__ */ X(function (n, t, e) { var r = preact_1.options.__s || T ? (e || t)() : t(), i = (0, hooks_1.useState)({ t: { __: r, u: t } }), o = i[0].t, f = i[1]; return (0, hooks_1.useLayoutEffect)(function () { o.__ = r, o.u = t, B(o) && f({ t: o }); }, [n, r, t]), (0, hooks_1.useEffect)(function () { return B(o) && f({ t: o }), n(function () { B(o) && f({ t: o }); }); }, [n]), r; });
exports.useSyncExternalStore = Z;
function B(n) { try {
    return !Object.is(n.__, n.u());
}
catch (n) {
    return !0;
} }
var Y = function (n) { return /fil|che|rad/.test(n); };
function q(n, t, e) { return null == t.__k && (t.textContent = ""), (0, preact_1.render)(n, t), "function" == typeof e && e(), n ? n.__c : null; }
function G(n, t, e) { return (0, preact_1.hydrate)(n, t), "function" == typeof e && e(), n ? n.__c : null; }
preact_1.Component.prototype.isReactComponent = !0, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function (n) { Object.defineProperty(preact_1.Component.prototype, n, { configurable: !0, get: function () { return this["UNSAFE_" + n]; }, set: function (t) { Object.defineProperty(this, n, { configurable: !0, writable: !0, value: t }); } }); });
var J = preact_1.options.event;
preact_1.options.event = function (n) { return J && (n = J(n)), n.persist = function () { }, n.isPropagationStopped = function () { return this.cancelBubble; }, n.isDefaultPrevented = function () { return this.defaultPrevented; }, n.nativeEvent = n; };
var K = { configurable: !0, get: function () { return this.class; } }, Q = preact_1.options.vnode;
function X(n) { if (!W) {
    W = !0;
    var t = preact_1.options.__r;
    preact_1.options.__r = function (n) { t && t(n), 32 & n.__u && (T = n), V = n.__c; };
    var e = preact_1.options.diffed;
    preact_1.options.diffed = function (n) { e && e(n), V = null, T == n && (T = null); };
} return n; }
preact_1.options.vnode = function (t) { if ("string" == typeof t.type)
    !function (t) { var e = t.props, r = t.type, u = {}, i = -1 == r.indexOf("-"); for (var o in e) {
        var f = e[o];
        if (!("value" == o && "defaultValue" in e && null == f || H && "children" == o && "noscript" == r || "class" == o || "className" == o)) {
            if ("style" == o && f && f.constructor == Object) {
                var l = void 0;
                for (var a in f)
                    "number" != typeof f[a] || x.test(a) || (l || (l = f = w({}, f)), f[a] += "px");
            }
            else if ("defaultValue" == o && "value" in e && null == e.value)
                o = "value";
            else if ("download" == o && !0 === f)
                f = "";
            else if ("translate" == o && "no" === f)
                f = !1;
            else if ("o" == o[0] && "n" == o[1]) {
                var c = o.toLowerCase();
                "ondoubleclick" == c ? o = "ondblclick" : "onchange" != c || "input" != r && "textarea" != r || Y(e.type) ? "onfocus" == c ? o = "onfocusin" : "onblur" == c && (o = "onfocusout") : c = o = "oninput", "oninput" == c && u[o = c] && (o = "oninputCapture");
            }
            else
                i && "children" != o && $.test(o) ? o = o.replace(z, "-$&").toLowerCase() : null === f && (f = void 0);
            u[o] = f;
        }
    } "select" == r && function (t, e) { var r = null != e.defaultValue ? e.defaultValue : e.multiple && Array.isArray(e.value) ? e.value : null; null != r && (e.value = (0, preact_1.toChildArray)(t.children).forEach(function (n) { n.props.selected = e.multiple ? -1 != r.indexOf(n.props.value) : r == n.props.value; })); }(e, u), e.class && !e.className ? (u.class = e.class, Object.defineProperty(u, "className", K)) : e.className && (u.class = u.className = e.className), t.props = u; }(t);
else if ("function" == typeof t.type && ("ref" in t.props && "prototype" in t.type && t.type.prototype.render && (t.ref = t.props.ref, delete t.props.ref), t.type.defaultProps)) {
    var e = w({}, t.props);
    for (var r in t.type.defaultProps)
        void 0 === e[r] && (e[r] = t.type.defaultProps[r]);
    t.props = e;
} t.ref && !("ref" in t.props) && Object.defineProperty(t.props, "ref", { value: t.ref, configurable: !0, writable: !0 }), t.$$typeof = P, Q && Q(t); };
var nn = /* @__PURE__ */ X(function (n) { if (n.then) {
    if ("fulfilled" == n.status)
        return n.value;
    if ("rejected" == n.status)
        throw n.reason;
    throw n.status || (n.status = "pending", n.then(function (t) { n.status = "fulfilled", n.value = t; }, function (t) { n.status = "rejected", n.reason = t; })), n;
} var t = n.__c, e = V.__n[t]; return e ? (V[t] || (V[t] = !0, e.sub(V)), e.props.value) : n.__; }), tn = { ReactCurrentDispatcher: { current: { readContext: nn, useCallback: hooks_1.useCallback, useContext: hooks_1.useContext, useDebugValue: hooks_1.useDebugValue, useDeferredValue: D, useEffect: hooks_1.useEffect, useId: hooks_1.useId, useImperativeHandle: hooks_1.useImperativeHandle, useInsertionEffect: L, useLayoutEffect: hooks_1.useLayoutEffect, useMemo: hooks_1.useMemo, useReducer: hooks_1.useReducer, useRef: hooks_1.useRef, useState: hooks_1.useState, useSyncExternalStore: Z, useTransition: F } } }, en = Symbol.for("pv");
exports.use = nn;
exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = tn;
function rn(n, t, e) { if (n) {
    var r = n.__c && n.__c.__H;
    r && (r.__.forEach(function (n) { null != n.__P && ("function" == typeof n.__c && n.__c(), n.__c = n.__H = void 0); }), r.__h = n.__c.__h = []), "string" == typeof n.type && (n.__u |= 8), null != (n = w({ constructor: en }, n)).__c && (n.__c.__P == e && (n.__c.__P = t), n.__c.__g |= 4, n.__c = n.ref = null), n.__k = n.__k && n.__k.map(function (n) { return rn(n, t, e); });
} return n; }
function un(n, t, e) { return n && e && (n.__v = null, n.__k = n.__k && n.__k.map(function (n) { return un(n, t, e); }), n.__c && n.__c.__P == t && (n.__e && e.appendChild(n.__e), n.__c.__g |= 4, n.__c.__P = e)), n; }
function on() { function n() { this.__u = 0, this.i = null, this.__b = null; } return function () { var n = preact_1.options.__e; preact_1.options.__e = function (t, e, r, u) { if (t && t.then)
    for (var i, o = e; o = o.__;)
        if ((i = o.__c) && i.__c)
            return r && !r.__c && (e.__c.__H = void 0), i.__c(t, e); n(t, e, r, u); }; var t = preact_1.options.unmount; preact_1.options.unmount = function (n) { var e = n.__c; e && e.__R && e.__R(), t && t(n); }; }(), (n.prototype = new preact_1.Component).__c = function (n, t) { var e = this, r = t.__c; null == this.i && (this.i = []), this.i.push(r); var u = !1, i = function () { !u && e.__P && (u = !0, r.__R = null, f()); }; r.__R = i; var o = r.__P; r.__P = null; var f = function () { if (!--e.__u) {
    if (e.state.__a) {
        var n = e.state.__a;
        e.__v.__k[0] = un(n, n.__c.__P, n.__c.__O);
    }
    var t;
    for (e.setState({ __a: e.__b = null }); t = e.i.pop();)
        t.__n && (t.__P = o, t.forceUpdate());
} }; this.__u++ || 32 & t.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), n.then(i, i); }, n.prototype.componentWillUnmount = function () { this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a); }, n.prototype.render = function (n, t) { if (this.__m || (this.__m = [(0, hooks_1.useId)(), 0]), this.__b) {
    if (this.__v.__k) {
        var r = document.createElement("div"), u = this.__v.__k[0].__c;
        this.__v.__k[0] = rn(this.__b, r, u.__O = u.__P);
    }
    this.__b = null;
} return [(0, preact_1.createElement)(preact_1.Fragment, null, t.__a ? null : n.children), t.__a && (0, preact_1.createElement)(preact_1.Fragment, null, n.fallback)]; }, n; }
var fn = /* @__PURE__ */ on();
exports.Suspense = fn;
function ln(n) { var t, r, u, i = null; function o(o) { if (t || (t = n()).then(function (n) { n && (i = n.default || n), u = !0; }, function (n) { r = n, u = !0; }), r)
    throw r; if (!u)
    throw t; return i ? (0, preact_1.createElement)(i, o) : null; } return o.displayName = "Lazy", o; }
var an = "19.0.0";
exports.version = an;
function cn(n) { return preact_1.createElement.bind(null, n); }
function sn(n) { return !!n && n.$$typeof === P; }
function vn(n) { return sn(n) && n.type == preact_1.Fragment; }
function hn(n) { return !!n && "string" == typeof n.displayName && 0 == n.displayName.indexOf("Memo("); }
function dn(n) { return sn(n) ? preact_1.cloneElement.apply(null, arguments) : n; }
function pn(n) { return !!n.__k && ((0, preact_1.render)(null, n), !0); }
function mn(n) { return n && (n.__v && n.__v.__e || 1 == n.nodeType && n) || null; }
var yn = function (n, t) { var e, r = preact_1.options.debounceRendering, i = preact_1.options.__k; preact_1.options.debounceRendering = function (n) { e = n; }; try {
    var o = n(t);
    return preact_1.options.__k = void 0, e && e(), o;
}
finally {
    preact_1.options.debounceRendering = r, preact_1.options.__k = i;
} };
exports.flushSync = yn;
function bn(n, t) { return n(t); }
var _n = { useState: hooks_1.useState, useId: hooks_1.useId, useReducer: hooks_1.useReducer, useEffect: hooks_1.useEffect, useLayoutEffect: hooks_1.useLayoutEffect, useInsertionEffect: L, useTransition: F, useDeferredValue: D, useSyncExternalStore: Z, useEffectEvent: N, startTransition: M, useRef: hooks_1.useRef, useImperativeHandle: hooks_1.useImperativeHandle, useMemo: hooks_1.useMemo, useCallback: hooks_1.useCallback, useContext: hooks_1.useContext, use: nn, useDebugValue: hooks_1.useDebugValue, version: "19.0.0", Children: C, render: q, hydrate: G, unmountComponentAtNode: pn, createPortal: U, createElement: preact_1.createElement, createContext: preact_1.createContext, createFactory: cn, cloneElement: dn, createRef: preact_1.createRef, Fragment: preact_1.Fragment, isValidElement: sn, isElement: sn, isFragment: vn, isMemo: hn, findDOMNode: mn, Component: preact_1.Component, PureComponent: I, memo: A, forwardRef: k, flushSync: yn, unstable_batchedUpdates: bn, StrictMode: preact_1.Fragment, Suspense: fn, lazy: ln, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: tn };
exports.default = _n;
//# sourceMappingURL=compat.mjs.map

},{"preact":2,"preact/hooks":3}],
[function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.options = exports.isValidElement = void 0;
exports.Component = x;
exports.Fragment = $;
exports.cloneElement = b;
exports.createContext = Q;
exports.createElement = k;
exports.h = k;
exports.createPortal = U;
exports.createRef = M;
exports.hydrate = K;
exports.render = J;
exports.toChildArray = q;
var n, t, r, i, f, u, o, e, l, c, a, s, h = Symbol.for("pv"), p = {}, y = [], v = /^m(i|n|o|s|text|space)$/, w = Array.isArray, d = y.slice, _ = Object.assign;
function g(n) { n && n.parentNode && n.remove(); }
function k(n, t, r) { var i, f, u, o = {}, e = arguments.length; for (u in t)
    "key" == u ? i = t[u] : "ref" == u && "function" != typeof n ? f = t[u] : o[u] = t[u]; return e > 2 && (o.children = e > 3 ? d.call(arguments, 2) : r), m(n, o, i, f, null); }
function b(n, t, r) { var i, f, u, o = _({}, n.props), e = arguments.length; for (u in t)
    "key" == u ? i = t[u] : "ref" == u && "function" != typeof n.type ? f = t[u] : o[u] = t[u]; return e > 2 && (o.children = e > 3 ? d.call(arguments, 2) : r), m(n.type, o, void 0 !== i ? i : n.key, void 0 !== f ? f : n.ref, null); }
function m(r, i, f, u, o) { var e = { type: r, props: i, key: f, ref: u, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o || ++t, __i: -1, __u: 0 }; return !o && n.vnode && n.vnode(e), e; }
function M() { return { current: null }; }
function $(n) { return n.children; }
function x(n, t) { this.props = n, this.context = t, this.__g = 0; }
function S(n, t) { if (null != t) {
    for (var r; t < n.__k.length; t++)
        if ((r = n.__k[t]) && r.__e)
            return r.__e;
    if ("function" != typeof n.type || n.props.__P)
        return null;
} return n.__ && S(n.__, n.__i + 1); }
function C(t) { (8 & t.__g || (t.__g |= 8, i.push(t), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j); }
function j() { try {
    for (var t, r, e, l, c, a, s, p = 1; i.length;)
        if (n.__k && n.__k(), i.length > p && i.sort(o), t = i.shift(), p = i.length, t && 8 & t.__g && (c = t.__P) && (l = (r = t.__v).__e, a = [], s = [], (e = _({ constructor: h }, r)).__v = r.__v + 1, n.vnode && n.vnode(e), N(c, e, r, t.__n, c.namespaceURI, 32 & r.__u ? [l] : null, a, l || S(r), 32 & r.__u, s), e.__v = r.__v, e.__.__k[e.__i] = e, B(a, e, s), r.__ = r.__e = null, e.__e != l))
            for (; (e = e.__) && e.__c && !e.props.__P;)
                e.__e = null, e.__k.some(function (n) { return n && (e.__e = n.__e); });
}
finally {
    (u = i.length) && (f || queueMicrotask)(j);
} }
function L(n, t, r, i, f, u, o, e, l, c, a) { var s, h, v, d, _, g, k, b = i.__k || y; for (w(t) || (t = [t]), l = H(r, t, b, l, g = t.length), s = 0; s < g; s++)
    null != (v = r.__k[s]) && (h = ~v.__i && b[v.__i] || p, v.__i = s, k = N(n, v, h, f, u, o, e, l, c, a), d = v.__e, (h.ref != v.ref || 8 & h.__u) && (h.ref && E(h.ref, null, v, h), v.ref && a.push(v.ref, v.__c || d, v)), _ = _ || d, !(4 & v.__u) || v.__v && l && l == h.__e && "function" == typeof v.type ? "function" == typeof v.type && void 0 !== k ? l = k : d && (l = d.nextSibling) : l = I(v, l, n, !h.__v), h.__ && (h.__ = h.__e = null), v.__u &= -21); return r.__e = _, l; }
function H(n, t, r, i, f) { var u, o, e, l, c, a, s, p, y, v = r.length, d = v, _ = 0, g = 0, k = n.__k = Array(f); for (u = 0; u < f; u++)
    null != (o = t[u]) && "boolean" != typeof o && "function" != typeof o ? ("object" != typeof o || o.constructor === String ? o = k[u] = m(null, o) : w(o) ? o = k[u] = m($, { children: o }) : o.constructor === h && o.__b ? o = k[u] = m(o.type, o.props, o.key, o.ref, o.__v) : k[u] = o, l = u + _, o.__ = n, o.__b = n.__b + 1, e = null, ~(c = o.__i = A(o, r, l, d)) && (d--, (e = r[c]) && (e.__u |= 2)), e && e.__v ? (o.__u |= 16, c == l - 1 ? _-- : c == l + 1 ? _++ : c != l && (c > l ? _-- : _++, g = 1)) : (~c || (f > v ? _-- : f < v && _++), "function" != typeof o.type && (o.__u |= 4))) : k[u] = null; if (g) {
    for (a = [], s = [], u = 0; u < f; u++)
        if ((o = k[u]) && 16 & o.__u) {
            for (_ = 0, p = a.length; _ < p;)
                a[y = _ + p >> 1] < o.__i ? _ = y + 1 : p = y;
            a[_] = o.__i, s[u] = _ + 1;
        }
    for (_ = a.length; u--;)
        s[u] && (s[u] == _ ? _-- : k[u].__u |= 4);
} if (d)
    for (u = 0; u < v; u++)
        !(e = r[u]) || 2 & e.__u || (e.__e == i && (i = S(e)), F(e, e)); return i; }
function I(n, t, r, i) { var f, u, o, e, l; if ("function" == typeof n.type) {
    if (n.props.__P)
        return t;
    if (f = n.__k)
        for (u = 0; u < f.length; u++)
            (o = f[u]) && (o.__ = n, t = I(o, t, r, !1));
    return t;
} for (t && !t.parentNode && (t = S(n)) && !t.parentNode && (t = null), e = n.__e, l = t; l && 8 == l.nodeType;)
    l = l.nextSibling; for (e != l && (!i && r.moveBefore && e.parentNode ? r.moveBefore(e, t) : r.insertBefore(e, t || null)), t = e; (t = t && t.nextSibling) && 8 == t.nodeType && !t.data.startsWith("$s");)
    ; return t; }
function q(n, t) { return t = t || [], null != n && "boolean" != typeof n && (w(n) ? n.some(function (n) { q(n, t); }) : t.push(n)), t; }
function A(n, t, r, i) { var f, u = n.key, o = n.type, e = t[r], l = e && !(2 & e.__u); if (null === e && null == u || l && u == e.key && o == e.type)
    return r; if (i > (l ? 1 : 0)) {
    for (f = r - 1; f >= 0; f--)
        if ((e = t[f]) && !(2 & e.__u) && u == e.key && o == e.type)
            return f;
    for (f = r + 1; f < t.length; f++)
        if ((e = t[f]) && !(2 & e.__u) && u == e.key && o == e.type)
            return f;
} return -1; }
function O(n, t, r) { null == r && (r = ""), "-" == t[0] ? n.setProperty(t, r) : n[t] = r; }
function P(n, t, r, i, f) { var u, o; if ("style" == t)
    if ("string" == typeof r)
        n.style.cssText = r;
    else {
        if ("string" == typeof i && (n.style.cssText = i = ""), i)
            for (t in i)
                r && t in r || O(n.style, t);
        if (r)
            for (t in r)
                i && r[t] === i[t] || O(n.style, t, r[t]);
    }
else if ("o" == t[0] && "n" == t[1])
    "function" != typeof r && (r = null), (n.__e || (n.__e = {}))[t] = r, r && "function" == typeof i || (o = a[t] || (a[t] = T(t)), (n.__a || (n.__a = {}))[t] = c, u = t != (t = t.replace(l, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), r ? n.addEventListener(t, o, u) : n.removeEventListener(t, o, u));
else {
    if ("http://www.w3.org/2000/svg" == f)
        t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if ("width" != t && "height" != t && "href" != t && "list" != t && "form" != t && "tabIndex" != t && "download" != t && "rowSpan" != t && "colSpan" != t && "role" != t && "popover" != t && t in n)
        try {
            return void (n[t] = null == r ? "" : r);
        }
        catch (n) { }
    if ("function" == typeof r)
        return;
    null == r || !1 === r && "-" != t[4] ? n.removeAttribute(t) : n.setAttribute(t, "popover" == t && 1 == r ? "" : r);
} }
function T(t) { return function (r) { var i = this.__e; if (i) {
    if (i = i[t], null == r[e])
        r[e] = c++;
    else if (r[e] < this.__a[t])
        return;
    return i(n.event ? n.event(r) : r);
} }; }
function N(t, r, i, f, u, o, e, l, c, a) { var s, p, v, w, d, k, b, m, M, C, j, H, I, q, A, O, P, T, N = r.type; if (r.constructor !== h)
    return null; 128 & i.__u && (c = 32 & i.__u, s = i.__c.__z) && (r.__u |= c, p = o = [], 8 == s.nodeType ? l = V(s, o) : o.push(s), l = o[0] || l), (s = n.__b) && s(r); n: if ("function" == typeof N) {
    v = e.length;
    try {
        if (m = r.props, M = (s = N.prototype) && s.render, C = (s = N.contextType) && f[s.__c], j = s ? C ? C.props.value : s.__ : f, (w = i.__c) ? (r.__c = w, 2 & w.__g && (w.__g |= 1)) : (M ? r.__c = w = new N(m, j) : (r.__c = w = new x(m, j), w.constructor = N, w.render = G), C && C.sub(w), w.state || (w.state = {}), w.__n = f, w.__g |= 8, w.__h = [], w.__k = []), M && (w.__s || (w.__s = w.state), N.getDerivedStateFromProps && (w.__s == w.state && (w.__s = _({}, w.__s)), _(w.__s, N.getDerivedStateFromProps(m, w.__s)))), d = w.props, k = w.state, w.__v = r, i.__c) {
            if (m !== d && M && !N.getDerivedStateFromProps && w.componentWillReceiveProps && w.componentWillReceiveProps(m, j), r.__v == i.__v && !(8 & w.__g) || !(4 & w.__g) && w.shouldComponentUpdate && !1 === w.shouldComponentUpdate(m, w.__s, j)) {
                r.__v != i.__v && (w.props = m, w.state = w.__s, w.__g &= -9), r.__e = i.__e, r.__k = i.__k, r.__k.some(function (n) { n && (n.__ = r); }), y.push.apply(w.__h, w.__k), w.__k = [], w.__h.length && e.push(w), l = S(i);
                break n;
            }
            w.componentWillUpdate && w.componentWillUpdate(m, w.__s, j), M && w.componentDidUpdate && w.__h.push(function () { w.componentDidUpdate(d, k, b); });
        }
        else
            M && !N.getDerivedStateFromProps && w.componentWillMount && w.componentWillMount(), M && w.componentDidMount && w.__h.push(w.componentDidMount);
        w.context = j, w.props = m, w.__P = t, w.__g &= -5, H = n.__r, I = M ? 1 : 25;
        do {
            w.__g &= -9, H && H(r), s = w.render(w.props, w.state = w.__s, w.context);
        } while (8 & w.__g && --I);
        M && (y.push.apply(w.__h, w.__k), w.__k = []), w.state = w.__s, w.getChildContext && (f = _({}, f, w.getChildContext())), M && i.__c && w.getSnapshotBeforeUpdate && (b = w.getSnapshotBeforeUpdate(d, k)), q = s && s.type === $ && null == s.key ? s.props.children : s, m.__P && (s = l, u = (t = m.__P).namespaceURI, c = o = null, i.props && i.props.__P != t && (i.__k.some(function (n) { n && F(n, n); }), i.__k = null), l = i.__k && S(i, 0)), l = L(t, q, r, i, f, u, o, e, l, c, a), m.__P && (r.__e = null, l = s), r.__u &= -161, p && p.some(g), w.__h.length && e.push(w), 1 & w.__g && (w.__g &= -4);
    }
    catch (t) {
        if (e.length = v, r.__v = null, c || o)
            if (t && t.then) {
                if (r.__u |= 128 | c, o) {
                    for (~(P = o.indexOf(l || void 0)) || (P = o.length); (T = o[P - 1]) && 8 == T.nodeType;)
                        P--;
                    for (; P < o.length; P++)
                        if (T = o[P])
                            if (o[P] = null, A) {
                                if (T == O)
                                    break;
                            }
                            else {
                                if (8 != T.nodeType)
                                    break;
                                T.data.startsWith("$s") && (O = V(A = T));
                            }
                }
                if (!A) {
                    for (; l && 8 == l.nodeType && l.nextSibling;)
                        l = l.nextSibling;
                    A = l;
                }
                (s = V(A = r.__c.__z || (r.__c.__z = A))) ? (r.__e = A, l = s) : r.__e = l, l = l && l.nextSibling;
            }
            else
                o && o.some(g);
        else
            r.__e = i.__e;
        r.__k || (r.__k = i.__k || []), r.__k.some(function (n) { n && (n.__ = r); }), t && t.then || z(r), (s = i.__c) && s.__v != r && ((r.__c = s).__v = r), n.__e(t, r, i);
    }
}
else
    l = r.__e = D(i.__e, r, i, f, u, o, e, c, a, t); return (s = n.diffed) && s(r), l; }
function V(n, t) { if (n && 8 == n.nodeType && n.data.startsWith("$s"))
    for (var r = 1; n = n.nextSibling;) {
        if (8 == n.nodeType)
            if (n.data.startsWith("$s"))
                r++;
            else if (n.data.startsWith("/$s") && !--r)
                return n;
        t && t.push(n);
    } }
function z(n) { n && (n.__c && (n.__c.__g |= 4), n.__k && n.__k.some(z)); }
function B(t, r, i) { for (var f = 0; f < i.length;)
    E(i[f++], i[f++], i[f++]); n.__c && n.__c(r, t), t.some(function (r) { try {
    t = r.__h, r.__h = [], t.some(function (n) { n.call(r); });
}
catch (t) {
    n.__e(t, r.__v);
} }); }
function D(t, r, i, f, u, o, e, l, c, a) { var s, h, y, w, _, k, b, m, M = i.props || p, $ = r.props, x = r.type; if ("svg" == x ? u = "http://www.w3.org/2000/svg" : "math" == x ? u = "http://www.w3.org/1998/Math/MathML" : u || (u = "http://www.w3.org/1999/xhtml"), o)
    for (s = 0; s < o.length; s++)
        if ((_ = o[s]) && (x ? _.localName == x : 3 == _.nodeType)) {
            t = _, o[s] = null;
            break;
        } if (!t) {
    if (m = a.ownerDocument || document, !x)
        return m.createTextNode($);
    t = m.createElementNS(u, x, $.is ? $ : a), l && (n.__m && n.__m(r, o), l = !1), o = null;
} if (x) {
    if (a = "template" == x && t.content || t, o = "textarea" == x && null != $.defaultValue ? null : o && d.call(a.childNodes), !l && o)
        for (M = {}, s = 0; s < t.attributes.length; s++)
            M[(_ = t.attributes[s]).name] = _.value;
    for (s in M)
        _ = M[s], "dangerouslySetInnerHTML" == s ? y = _ : "children" == s || s in $ || "value" == s && "defaultValue" in $ || "checked" == s && "defaultChecked" in $ || P(t, s, null, _, u);
    for (s in $)
        _ = $[s], "children" == s ? w = _ : "dangerouslySetInnerHTML" == s ? h = _ : "value" == s ? k = _ : "checked" == s ? b = _ : l && "function" != typeof _ || M[s] === _ || P(t, s, _, M[s], u);
    h ? (l || y && (h.__html == y.__html || h.__html == t.innerHTML) || (t.innerHTML = h.__html), r.__k = []) : (y && (t.textContent = ""), ("foreignObject" == x || "http://www.w3.org/1998/Math/MathML" == u && v.test(x)) && (u = "http://www.w3.org/1999/xhtml"), L(a, w, r, i, f, u, o, e, o ? o[0] : i.__k && S(i, 0), l, c), o && o.some(g)), l && "textarea" != x || (s = "value", "progress" == x && null == k ? t.removeAttribute(s) : null == k || k === t[s] && ("progress" != x || k) || P(t, s, k, M[s], u), s = "checked", null != b && b != t[s] && P(t, s, b, M[s], u));
}
else
    M === $ || l && t.data == $ || (t.data = $); return t; }
function E(t, r, i, f) { try {
    "function" == typeof t ? r ? r.__x = t(r) || 1 : f && (f = f.__c || f.__e) && (r = f.__x) && (f.__x = null, "function" == typeof r ? r() : t(null)) : t.current = r;
}
catch (t) {
    n.__e(t, i);
} }
function F(t, r, i) { var f, u, o, e; if (n.unmount && n.unmount(t), !(f = t.ref) || f.current && f.current != t.__e || E(f, null, r, t), f = t.__c) {
    if (f.componentWillUnmount)
        try {
            f.componentWillUnmount();
        }
        catch (t) {
            n.__e(t, r);
        }
    f.__P = f.__n = null;
} if (f = t.__k)
    for (e = 0; e < f.length; e++)
        f[e] && F(f[e], r, "function" != typeof t.type || i && !t.props.__P); i || ((f = t.__c) && (f = f.__z) && (u = V(f, o = [])) && (f == t.__e && o.some(g), g(u), g(f)), g(t.__e)), t.__e = t.__c = t.__ = null; }
function G(n, t, r) { return this.constructor(n, r); }
function J(t, r) { var i, f, u, o; n.__ && n.__(t, r), 9 == r.nodeType && (r = r.documentElement), f = (i = t && 32 & t.__u) ? null : r.__k, r.__k = m($, { children: [t] }), u = [], o = [], N(r, r.__k, f || p, p, r.namespaceURI, f ? null : r.firstChild ? d.call(r.childNodes) : null, u, f ? f.__e : r.firstChild, i, o), B(u, r.__k, o), r.__k.props.children = null; }
function K(n, t) { n && "object" == typeof n && (n.__u |= 32), J(n, t); }
function Q(n) { function t(n) { var r, i; return this.getChildContext || (r = new Set, (i = {})[t.__c] = this, this.getChildContext = function () { return i; }, this.shouldComponentUpdate = function (n) { this.props.value != n.value && r.forEach(function (n) { n.__g |= 4, C(n); }); }, this.sub = function (n) { r.add(n); var t = n.componentWillUnmount; n.componentWillUnmount = function () { r.delete(n), t && t.call(n); }; }), n.children; } return t.__c = "__cC" + s++, t.__ = n, t.Provider = (t.Consumer = function (n, t) { return n.children(t); }).contextType = t, t; }
function R(n) { return n.children; }
function U(n, t) { return m(R, { __P: t, children: n }); }
exports.options = n = { __e: function (n, t, r, i) { for (var f, o, e; t = t.__;)
        if ((f = t.__c) && (t = f.__v) && !(1 & f.__g)) {
            f.__g |= 4;
            try {
                if ((e = (o = f.constructor) && o.getDerivedStateFromError) && f.setState(o.getDerivedStateFromError(n)), f.componentDidCatch && (f.componentDidCatch(n, i || {}), e = 1), e && 8 & f.__g)
                    return void (f.__g |= 2);
            }
            catch (t) {
                n = t;
            }
        } throw u = 0, n; } }, t = 0, exports.isValidElement = r = function (n) { return null != n && n.constructor === h; }, x.prototype.setState = function (n, t) { var r = this.__s; r && r != this.state || (r = this.__s = _({}, this.state)), "function" == typeof n && (n = n(_({}, r), this.props)), n && (_(r, n), this.__v && (t && this.__k.push(t), C(this))); }, x.prototype.forceUpdate = function (n) { this.__v && (this.__g |= 4, n && this.__h.push(n), C(this)); }, x.prototype.render = $, i = [], u = 0, o = function (n, t) { return n.__v.__b - t.__v.__b; }, e = Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;
//# sourceMappingURL=preact.mjs.map

},{}],
[function(module,exports,require){"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useCallback = F;
exports.useContext = T;
exports.useDebugValue = q;
exports.useEffect = y;
exports.useErrorBoundary = b;
exports.useId = j;
exports.useImperativeHandle = w;
exports.useLayoutEffect = d;
exports.useMemo = A;
exports.useReducer = p;
exports.useRef = _;
exports.useState = s;
const preact_1 = require("preact");
var t, r, u, o = Object.is, i = 0, f = [], c = [], e = preact_1.options, a = e.__r, v = e.diffed, l = e.__c, h = e.unmount;
function m(n) { var u = t++; e.__h && e.__h(r, u, i || n), i = 0; var o = r.__H || (r.__H = { __: [], __h: [] }); return o.__[u] || (o.__[u] = {}); }
function s(n) { return i = 1, p(D, n); }
function p(n, t, u) { var i, f = m(2); return f.t = n, f.__c || (f.__ = [u ? u(t) : D(void 0, t), function (n) { var t = (f.__N || f.__)[0], r = f.t(t, n); o(t, r) || (f.__N = [r, f.__[1]], f.__c.setState({})); }], f.__c = r, r.__f || (r.__f = !0, r.shouldComponentUpdate = (i = r.shouldComponentUpdate, function (n, t, r) { var u = this.__H; if (!u)
    return !0; var f = !1, c = this.props != n; if (u.__.some(function (n) { n.__N && (f = !0, o(n.__[0], n.__N[0]) || (c = !0)); }), i) {
    var e = i.call(this, n, t, r);
    return f ? e || c : e;
} return !f || c; }))), f.__; }
function y(n, t) { var u = m(3); !e.__s && C(u.__H, t) && (u.__P = !0, u.__ = n, u.u = t, r.__H.__h.push(u)); }
function d(n, t) { var u = m(4); !e.__s && C(u.__H, t) && (u.__P = !1, u.__ = n, u.u = t, r.__h.push(u)); }
function _(n) { return i = 5, A(function () { return { current: n }; }, []); }
function w(n, t, r) { i = 6, d(function () { if ("function" == typeof n) {
    var r = n(t());
    return function () { n(null), "function" == typeof r && r(); };
} if (n)
    return n.current = t(), function () { return n.current = null; }; }, null == r ? r : r.concat(n)); }
function A(n, t) { var r = m(7); return C(r.__H, t) && (r.__ = n(), r.__H = t), r.__; }
function F(n, t) { return i = 8, A(function () { return n; }, t); }
function T(n) { var t = r.context[n.__c], u = m(9); return u.c = n, t ? (null == u.__ && (u.__ = !0, t.sub(r)), t.props.value) : n.__; }
function q(n, t) { e.useDebugValue && e.useDebugValue(t ? t(n) : n); }
function b(n) { var t = m(10), u = s(); return t.__ = n, r.componentDidCatch || (r.componentDidCatch = function (n, r) { t.__ && t.__(n, r), u[1](n); }), [u[0], function () { return u[1](); }]; }
function j() { for (var n = m(11), t = r.__v; !n.__;) {
    var u = t.__c || t, o = u.__m || !t.__ && (u.__m = ["P0", 0]);
    o && (n.__ = o[0] + "-" + o[1]++), t = t.__;
} return n.__; }
function x(n) { for (var t, r = [], u = function () { try {
    z(t);
}
catch (u) {
    n ? e.__e(u, { __: (t = t.__P) && t.__v }) : (t.__c = function () { throw u; }, r.push(t));
} }; t = c.shift();)
    u(); c = r; }
function O() { var n; do {
    for (x(1); n = f.shift();) {
        var t = n.__H;
        if (n.__P && t)
            try {
                t.__h.some(z), t.__h.some(B), t.__h = [];
            }
            catch (r) {
                t.__h = [], e.__e(r, n.__v);
            }
    }
} while (c.length); }
e.__k = x, e.__r = function (n) { a && a(n); var u = n.__c, o = u.__H; o && (r == u ? u.__h = [] : (o.__h.some(z), o.__h.some(B)), o.__h = [], o.__.some(function (n) { n.__N && (n.__ = n.__N), n.u = n.__N = void 0; })), r = u, t = 0; }, e.diffed = function (n) { v && v(n); var t = n.__c; t && t.__H && (t.__H.__h.length && k(f.push(t)), t.__H.__.some(function (n) { n.u && (n.__H = n.u); })), r = null; }, e.__c = function (n, t) { t.some(function (n) { try {
    n.__h.some(z), n.__h = n.__h.filter(function (n) { return !n.__ || B(n); });
}
catch (t) {
    n.__h = [function () { throw t; }];
} }), l && l(n, t); }, e.unmount = function (n) { h && h(n); var t, r, u = n.__c; u && u.__H && (u.__H.__.some(function (u) { try {
    if (u.__P && u.__c) {
        if (void 0 === r) {
            for (r = n.__; r && (!r.__c || !r.__c.__P);)
                r = r.__;
            r = r && r.__c;
        }
        u.__P = r, k(c.push(u));
    }
    else
        z(u);
}
catch (n) {
    t = n;
} }), u.__H = void 0, t && e.__e(t, u.__v)); };
var P = "function" == typeof requestAnimationFrame;
function g(n) { var t = function () { clearTimeout(r), P && cancelAnimationFrame(u), setTimeout(n); }, r = setTimeout(t, 35), u = P && requestAnimationFrame(t); }
function k(n) { 1 != n && u == e.requestAnimationFrame || ((u = e.requestAnimationFrame) || g)(O); }
function z(n) { var t = n.__c; "function" == typeof t && (n.__c = void 0, t()); }
function B(n) { n.__c = n.__(); }
function C(n, t) { return !n || n.length != t.length || t.some(function (t, r) { return !o(t, n[r]); }); }
function D(n, t) { return "function" == typeof t ? t(n) : t; }
//# sourceMappingURL=hooks.mjs.map

},{"preact":2}],
[function(module,exports,require){const { render, hydrate, unmountComponentAtNode } = require('preact/compat');

function createRoot(container) {
	return {
		// eslint-disable-next-line
		render: function (children) {
			render(children, container);
		},
		// eslint-disable-next-line
		unmount: function () {
			unmountComponentAtNode(container);
		}
	};
}

exports.createRoot = createRoot;

exports.hydrateRoot = function (container, children) {
	hydrate(children, container);
	return createRoot(container);
};

},{"preact/compat":1}],
[function(module,exports,require){
},{}],
[function(module,exports,require){
},{}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const Nav_1 = __importDefault(require("./components/Nav"));
const SiteFooter_1 = __importDefault(require("./components/SiteFooter"));
const Home_1 = __importDefault(require("./pages/Home"));
const Episodes_1 = __importDefault(require("./pages/Episodes"));
const Films_1 = __importDefault(require("./pages/Films"));
const Breakdowns_1 = __importDefault(require("./pages/Breakdowns"));
const BreakdownPost_1 = __importDefault(require("./pages/BreakdownPost"));
const About_1 = __importDefault(require("./pages/About"));
const FaultyTolerance_1 = __importDefault(require("./pages/FaultyTolerance"));
const FirstRoad_1 = __importDefault(require("./pages/FirstRoad"));
const Halo_1 = __importDefault(require("./pages/Halo"));
const Shop_1 = __importDefault(require("./pages/Shop"));
const Hire_1 = __importDefault(require("./pages/Hire"));
const NotFound_1 = __importDefault(require("./pages/NotFound"));
function Site() {
    const { pathname } = (0, react_router_dom_1.useLocation)();
    (0, react_1.useEffect)(() => { window.scrollTo(0, 0); }, [pathname]);
    return (__R.createElement(__R.Fragment, null,
        __R.createElement("a", { className: "skip-link", href: "#main", onClick: (event) => {
                event.preventDefault();
                document.getElementById("main")?.focus();
            } }, "Skip to content"),
        __R.createElement(Nav_1.default, null),
        __R.createElement("main", { id: "main", tabIndex: -1 },
            __R.createElement(react_router_dom_1.Routes, null,
                __R.createElement(react_router_dom_1.Route, { path: "/", element: __R.createElement(Home_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/episodes", element: __R.createElement(Episodes_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/films", element: __R.createElement(Films_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/breakdowns", element: __R.createElement(Breakdowns_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/breakdowns/:slug", element: __R.createElement(BreakdownPost_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/first-road", element: __R.createElement(FirstRoad_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/halo", element: __R.createElement(Halo_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/halo/packs", element: __R.createElement(Halo_1.default, { view: "packs" }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/halo/binder", element: __R.createElement(Halo_1.default, { view: "binder" }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/halo/deck", element: __R.createElement(Halo_1.default, { view: "deck" }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/halo/bazaar", element: __R.createElement(Halo_1.default, { view: "bazaar" }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/shop", element: __R.createElement(Shop_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/hire", element: __R.createElement(Hire_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/about", element: __R.createElement(About_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/faulty-tolerance", element: __R.createElement(FaultyTolerance_1.default, null) }),
                __R.createElement(react_router_dom_1.Route, { path: "/faulty-tolerance/how", element: __R.createElement(FaultyTolerance_1.default, { view: "how" }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/faulty-tolerance/workshop", element: __R.createElement(FaultyTolerance_1.default, { view: "workshop" }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/faulty-tolerance/breakdowns", element: __R.createElement(FaultyTolerance_1.default, { view: "breakdowns" }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/faulty-tolerance/breakdowns/:slug", element: __R.createElement(FaultyTolerance_1.default, { view: "article" }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/work", element: __R.createElement(react_router_dom_1.Navigate, { to: "/", replace: true }) }),
                __R.createElement(react_router_dom_1.Route, { path: "/lab", element: __R.createElement(react_router_dom_1.Navigate, { to: "/", replace: true }) }),
                __R.createElement(react_router_dom_1.Route, { path: "*", element: __R.createElement(NotFound_1.default, null) }))),
        !pathname.startsWith("/faulty-tolerance") && pathname !== "/first-road" && __R.createElement(SiteFooter_1.default, null)));
}
function App() {
    return __R.createElement(react_router_dom_1.HashRouter, null,
        __R.createElement(Site, null));
}

},{"react":1,"react-router-dom":8,"./components/Nav":9,"./components/SiteFooter":13,"./pages/Home":16,"./pages/Episodes":42,"./pages/Films":46,"./pages/Breakdowns":49,"./pages/BreakdownPost":52,"./pages/About":54,"./pages/FaultyTolerance":55,"./pages/FirstRoad":36,"./pages/Halo":63,"./pages/Shop":65,"./pages/Hire":66,"./pages/NotFound":67}],
[function(module,exports,require){// stand-in for react-router-dom, preview only: hash routes, same component names
const React=require("react");const {useState,useEffect,createContext,useContext,createElement:h}=React;
const Ctx=createContext("/"),Par=createContext({});
const cur=()=>{const p=(location.hash||"").replace(/^#/,"");return p.startsWith("/")?p:window.PREVIEW_START||"/"};
exports.HashRouter=({children})=>{const [p,set]=useState(cur());useEffect(()=>{const f=()=>set(cur());addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);return h(Ctx.Provider,{value:p},children)};
exports.useLocation=()=>({pathname:useContext(Ctx).split("?")[0]});exports.useParams=()=>useContext(Par);
exports.useNavigate=()=>to=>{location.hash=to};
const LIVE="https://sfdimarco.github.io/#",away=to=>/^\/(halo|faulty-tolerance|first-road)/.test(to);
exports.Link=({to,replace,state,children,...p})=>h("a",{...p,...(away(to)?{href:LIVE+to,target:"_blank",rel:"noreferrer"}:{href:"#"+to})},children);
exports.NavLink=({to,end,className,children,...p})=>{const c=useContext(Ctx),on=end?c===to:c===to||c.startsWith(to+"/");return h("a",{...p,...(away(to)?{href:LIVE+to,target:"_blank",rel:"noreferrer"}:{href:"#"+to}),"aria-current":on?"page":undefined,className:[className,on&&"active"].filter(Boolean).join(" ")},children)};
exports.Route=()=>null;exports.Navigate=({to})=>{useEffect(()=>{location.hash=to});return null};
exports.Routes=({children})=>{const p=useContext(Ctx);for(const r of React.Children.toArray(children)){const k=[];const re=new RegExp("^"+r.props.path.replace(/:(\w+)/g,(_,n)=>(k.push(n),"([^/]+)")).replace("*",".*")+"$"),m=re.exec(p);if(m){const o={};k.forEach((n,i)=>o[n]=m[i+1]);return h(Par.Provider,{value:o},r.props.element)}}return null};

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Nav;
const react_router_dom_1 = require("react-router-dom");
const HaloLettering_1 = __importDefault(require("./HaloLettering"));
const show_1 = require("../content/show");
// Seven short items, so the bar stays at two rows on a phone. Shop is a price tag. Everything else is on Home and in the footer.
function Nav() {
    return (__R.createElement("header", { className: "site-header" },
        __R.createElement("div", { className: "nav-inner wrap" },
            __R.createElement(react_router_dom_1.Link, { className: "site-mark", to: "/", "aria-label": "Mook and Mush home" },
                __R.createElement(HaloLettering_1.default, { text: "Mook & Mush", cap: 21 })),
            __R.createElement("nav", { "aria-label": "Main navigation" },
                __R.createElement(react_router_dom_1.NavLink, { to: "/episodes" }, "Episodes"),
                __R.createElement(react_router_dom_1.NavLink, { to: "/films" }, "Films"),
                __R.createElement("a", { href: show_1.GEOV_URL }, "GeoV Studio"),
                __R.createElement(react_router_dom_1.NavLink, { to: "/halo", className: "halo-nav" },
                    "HALO ",
                    __R.createElement("span", { className: "halo-nav-status" }, "PLAYTEST")),
                __R.createElement(react_router_dom_1.NavLink, { to: "/shop", className: "tag-nav" }, "Shop"),
                __R.createElement(react_router_dom_1.NavLink, { to: "/breakdowns" }, "Breakdowns"),
                __R.createElement(react_router_dom_1.NavLink, { to: "/about" }, "About")))));
}

},{"react":1,"react-router-dom":8,"./HaloLettering":10,"../content/show":12}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = HaloLettering;
const react_1 = require("react");
const haloHand_1 = require("../lib/haloHand");
// The visible Canvas is decorative; the original string stays in HTML.
function HaloLettering({ text, cap = 64, animate = false, color = "#211e24", className = "" }) {
    const ref = (0, react_1.useRef)(null);
    const [ready, setReady] = (0, react_1.useState)(false);
    const width = (0, haloHand_1.c7UWidth)(text, 100) + 24;
    const height = 142;
    (0, react_1.useEffect)(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext("2d");
        if (!ctx || typeof Path2D === "undefined")
            return;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame, last = -Infinity;
        const draw = (time = 0) => {
            const scale = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.ceil(width * scale);
            canvas.height = Math.ceil(height * scale);
            ctx.scale(scale, scale);
            (0, haloHand_1.c7UText)(ctx, text, 12, 116, 100, { col: color, seed: 17, t: time, whim: 0.9 });
            setReady(true);
        };
        const tick = (ms) => {
            if (ms - last >= 1000 / 7.5) {
                draw(ms / 1000);
                last = ms;
            }
            frame = requestAnimationFrame(tick);
        };
        const update = () => {
            cancelAnimationFrame(frame);
            draw(0);
            if (animate && !motion.matches)
                frame = requestAnimationFrame(tick);
        };
        update();
        motion.addEventListener("change", update);
        return () => { cancelAnimationFrame(frame); motion.removeEventListener("change", update); };
    }, [text, width, animate, color]);
    return (__R.createElement("span", { className: `halo-lettering ${className}`, style: { width: width * cap / 100 }, "data-ready": ready },
        __R.createElement("span", { className: "halo-fallback" }, text),
        __R.createElement("canvas", { ref: ref, "aria-hidden": "true", style: { aspectRatio: `${width} / ${height}` } })));
}

},{"react":1,"../lib/haloHand":11}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.c7UText = c7UText;
exports.c7UWidth = c7UWidth;
exports.c7UWrap = c7UWrap;
// ═════════════════════════════════════════════════════════════════════════════════════
// MM_UNCIAL7 · THE HALO HAND: the lettering of Halo Aliquid Nihil (cards, and anything the old pantheon carved).
//   🗣 Mook 2026-10-08: "font could be more whimsical handdrawn for a more ancient look i always thaught of Celtic
//   sandscript as an inspiration and symbolic because the halo is this ancient pantheon in the lore."
//   🎬 Claude's (his to change):
//    · CELTIC UNCIAL, drawn with a BROAD NIB: every stroke is swept by a flat pen held at a low angle, so downstrokes
//      come out thick and cross-strokes thin, like a scribe's. A hairline round pen runs down the middle so no stroke
//      ever vanishes. One case only (uncial has no lower case): the round E, the arched M, the h-shaped H, the curled T.
//      The A is POINTED, not the uncial bowl-A: that one reads as a d ("ARCH" came out "dRCh").
//    · B, D, P and Q KEEP THEIR CAPITAL SHAPES (stem + bowl) on purpose: the uncial ∂-shaped D and the b/d/p/q
//      mirror family are exactly the letters that flip for a dyslexic reader.
//    · WHIMSY: each letter sits a hair off the line and leans a hair (stable per letter, from mmH2), and the ink
//      boils 7.5 times a second like the rest of the show's line (mmBoil). Never random().
//    · o.bar: a heavy headline bar over each word, Sanskrit-style (Devanagari's shirorekha), the letters hanging from it
//      (the "sandscript" reading: Celtic letters, Sanskrit bar). Off unless asked.
//    · Digits are drawn too, but the cards keep their NUMBERS in the plain round hand (colour + glyph + word law).
//   c7UText(g, str, x, y, cap, o) draws str with its baseline at y, cap = the capital height in px; returns its width.
//   c7UWidth(str, cap, o) measures. o = { align: 'left'|'center'|'right', col, t, seed, whim (0..1.5), nib (x), bar }.
//   Every global starts c7U / C7U. Needs mm_core.js (mmH2, mmSN1, mmBoil).
// ═════════════════════════════════════════════════════════════════════════════════════
const C7U_ARC = (cx, cy, rx, ry, a0, a1) => {
    const n = Math.max(3, Math.ceil(Math.abs(a1 - a0) / 12)), P = [];
    for (let i = 0; i <= n; i++) {
        const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
        P.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return P;
};
const C7U_S = (...parts) => { const P = []; for (const q of parts) {
    if (typeof q[0] === 'number')
        P.push(q);
    else
        for (const r of q)
            P.push(r);
} return P; };
// glyphs in em: x right, y up is NEGATIVE (baseline 0, capital top −1). w = the advance. s = strokes (each a point list).
const C7U_G = {
    A: { w: 0.86, s: [[[0.06, 0.0], [0.20, -0.44], [0.33, -0.82], [0.44, -1.0]], [[0.36, -0.96], [0.44, -1.0], [0.56, -0.7], [0.68, -0.3], [0.80, 0.0]], [[0.19, -0.36], [0.44, -0.42], [0.67, -0.35]]] }, // a pointed A: the uncial bowl-A reads as a d
    B: { w: 0.82, s: [[[0.14, -1.0], [0.14, 0.0]], C7U_S([0.14, -1.0], C7U_ARC(0.40, -0.76, 0.25, 0.24, -90, 90), [0.14, -0.52]), C7U_S([0.14, -0.52], C7U_ARC(0.44, -0.27, 0.29, 0.26, -90, 90), [0.14, 0.0])] },
    C: { w: 0.82, s: [C7U_ARC(0.47, -0.5, 0.38, 0.5, -45, -315)] },
    D: { w: 0.88, s: [[[0.14, -1.0], [0.14, 0.0]], C7U_S([0.14, -1.0], [0.34, -1.0], C7U_ARC(0.40, -0.5, 0.38, 0.5, -80, 80), [0.34, 0.0], [0.14, 0.0])] },
    E: { w: 0.78, s: [C7U_ARC(0.46, -0.5, 0.37, 0.5, -55, -305), [[0.12, -0.52], [0.56, -0.52]]] },
    F: { w: 0.70, s: [[[0.16, -1.0], [0.16, 0.06]], [[0.16, -1.0], [0.50, -1.0], [0.66, -0.94]], [[0.16, -0.55], [0.52, -0.55]]] },
    G: { w: 0.90, s: [C7U_ARC(0.47, -0.5, 0.38, 0.5, -45, -350), [[0.86, -0.44], [0.56, -0.44]]] },
    H: { w: 0.80, s: [[[0.14, -1.06], [0.14, 0.0]], [[0.14, -0.5], [0.30, -0.64], [0.50, -0.64], [0.62, -0.5], [0.63, -0.15], [0.66, -0.02], [0.74, 0.0]]] },
    I: { w: 0.34, s: [[[0.16, -1.0], [0.16, 0.0]]] },
    J: { w: 0.50, s: [[[0.36, -1.0], [0.36, -0.1], [0.28, 0.06], [0.08, 0.08]]] },
    K: { w: 0.74, s: [[[0.14, -1.0], [0.14, 0.0]], [[0.62, -0.98], [0.16, -0.48]], [[0.24, -0.56], [0.50, -0.2], [0.68, 0.0]]] },
    L: { w: 0.70, s: [[[0.14, -1.04], [0.14, -0.06], [0.20, 0.0], [0.60, 0.0], [0.66, -0.08]]] },
    M: { w: 1.06, s: [[[0.14, -0.96], [0.14, 0.0]], [[0.14, -0.82], [0.28, -0.98], [0.42, -0.96], [0.52, -0.8], [0.52, 0.0]], [[0.52, -0.82], [0.66, -0.98], [0.80, -0.96], [0.90, -0.8], [0.90, -0.08], [0.96, 0.0]]] },
    N: { w: 0.86, s: [[[0.14, 0.0], [0.14, -1.0]], [[0.14, -1.0], [0.42, -0.5], [0.70, 0.0]], [[0.70, 0.0], [0.70, -1.0]]] },
    O: { w: 0.92, s: [C7U_ARC(0.46, -0.5, 0.38, 0.5, -90, 270)] },
    P: { w: 0.72, s: [[[0.14, -1.0], [0.14, 0.14]], C7U_S([0.14, -1.0], C7U_ARC(0.38, -0.73, 0.27, 0.27, -90, 90), [0.14, -0.46])] },
    Q: { w: 0.94, s: [C7U_ARC(0.46, -0.5, 0.38, 0.5, -90, 270), [[0.52, -0.12], [0.70, 0.05], [0.90, 0.12]]] },
    R: { w: 0.80, s: [[[0.14, -1.0], [0.14, 0.0]], C7U_S([0.14, -1.0], C7U_ARC(0.36, -0.76, 0.25, 0.24, -90, 90), [0.14, -0.52]), [[0.30, -0.52], [0.50, -0.22], [0.62, -0.04], [0.74, 0.0]]] },
    S: { w: 0.74, s: [[[0.64, -0.86], [0.50, -0.99], [0.30, -0.99], [0.16, -0.85], [0.20, -0.65], [0.46, -0.5], [0.64, -0.3], [0.60, -0.08], [0.42, 0.0], [0.20, -0.02], [0.08, -0.14]]] },
    T: { w: 0.82, s: [[[0.06, -0.94], [0.20, -1.0], [0.60, -1.0], [0.76, -0.94]], [[0.42, -1.0], [0.38, -0.5], [0.40, -0.16], [0.50, -0.02], [0.66, 0.0]]] },
    U: { w: 0.84, s: [[[0.14, -1.0], [0.14, -0.3], [0.24, -0.06], [0.42, 0.0], [0.58, -0.08], [0.68, -0.3]], [[0.70, -1.0], [0.70, -0.06], [0.76, 0.0]]] },
    V: { w: 0.80, s: [[[0.06, -1.0], [0.24, -0.5], [0.40, 0.0]], [[0.40, 0.0], [0.58, -0.5], [0.74, -1.0]]] },
    W: { w: 1.02, s: [[[0.04, -1.0], [0.26, 0.0]], [[0.26, 0.0], [0.50, -0.72]], [[0.50, -0.72], [0.74, 0.0]], [[0.74, 0.0], [0.98, -1.0]]] },
    X: { w: 0.78, s: [[[0.08, -1.0], [0.70, 0.0]], [[0.70, -1.0], [0.08, 0.0]]] },
    Y: { w: 0.78, s: [[[0.06, -1.0], [0.38, -0.48]], [[0.72, -1.0], [0.38, -0.48], [0.38, 0.0]]] },
    Z: { w: 0.78, s: [[[0.08, -1.0], [0.66, -1.0]], [[0.66, -1.0], [0.08, 0.0]], [[0.08, 0.0], [0.70, 0.0]]] },
    '0': { w: 0.76, s: [C7U_ARC(0.38, -0.5, 0.28, 0.5, -90, 270)] },
    '1': { w: 0.50, s: [[[0.16, -0.84], [0.32, -1.0], [0.32, 0.0]]] },
    '2': { w: 0.72, s: [[[0.10, -0.8], [0.22, -0.97], [0.42, -1.0], [0.58, -0.86], [0.56, -0.62], [0.08, 0.0]], [[0.08, 0.0], [0.64, 0.0]]] },
    '3': { w: 0.70, s: [[[0.10, -0.88], [0.30, -1.0], [0.52, -0.92], [0.54, -0.66], [0.30, -0.54]], [[0.30, -0.54], [0.56, -0.42], [0.58, -0.14], [0.36, 0.0], [0.08, -0.1]]] },
    '4': { w: 0.74, s: [[[0.50, -1.0], [0.06, -0.32]], [[0.06, -0.32], [0.68, -0.32]], [[0.50, -0.7], [0.50, 0.05]]] },
    '5': { w: 0.70, s: [[[0.60, -1.0], [0.18, -1.0]], [[0.18, -1.0], [0.14, -0.56]], [[0.14, -0.56], [0.40, -0.62], [0.58, -0.42], [0.56, -0.14], [0.36, 0.0], [0.10, -0.08]]] },
    '6': { w: 0.72, s: [[[0.56, -0.94], [0.36, -1.0], [0.16, -0.78], [0.12, -0.4], [0.20, -0.08], [0.38, 0.0], [0.56, -0.12], [0.60, -0.36], [0.44, -0.56], [0.24, -0.54], [0.13, -0.4]]] },
    '7': { w: 0.70, s: [[[0.08, -1.0], [0.64, -1.0]], [[0.64, -1.0], [0.30, 0.0]]] },
    '8': { w: 0.72, s: [C7U_ARC(0.36, -0.75, 0.21, 0.25, -90, 270), C7U_ARC(0.36, -0.25, 0.25, 0.25, -90, 270)] },
    '9': { w: 0.72, s: [[[0.58, -0.6], [0.38, -0.46], [0.16, -0.58], [0.14, -0.84], [0.32, -1.0], [0.52, -0.96], [0.60, -0.7], [0.56, -0.3], [0.40, -0.04], [0.16, 0.0]]] },
    '-': { w: 0.48, s: [[[0.08, -0.45], [0.40, -0.45]]] },
    '—': { w: 0.90, s: [[[0.06, -0.45], [0.84, -0.45]]] },
    "'": { w: 0.26, s: [[[0.14, -1.0], [0.11, -0.74]]] },
    '.': { w: 0.26, s: [[[0.12, -0.06], [0.13, 0.0]]] },
    ',': { w: 0.26, s: [[[0.14, -0.06], [0.08, 0.15]]] },
    '!': { w: 0.32, s: [[[0.15, -1.0], [0.14, -0.3]], [[0.14, -0.06], [0.14, 0.0]]] },
    '?': { w: 0.64, s: [[[0.10, -0.85], [0.30, -1.0], [0.55, -0.85], [0.50, -0.6], [0.30, -0.45], [0.30, -0.28]], [[0.30, -0.06], [0.30, 0.0]]] },
    '&': { w: 0.80, s: [[[0.72, 0.0], [0.20, -0.6], [0.22, -0.9], [0.38, -1.0], [0.52, -0.88], [0.45, -0.68], [0.12, -0.35], [0.14, -0.08], [0.35, 0.0], [0.58, -0.15], [0.72, -0.42]]] },
    '/': { w: 0.58, s: [[[0.50, -1.05], [0.08, 0.1]]] },
    ' ': { w: 0.36, s: [] },
};
const C7U_TRACK = 0.07;
// a stroke smoothed (Catmull-Rom) and resampled every ~0.035 em
function c7USmooth(P) {
    if (P.length < 2)
        return P.slice();
    const out = [P[0]];
    for (let i = 0; i < P.length - 1; i++) {
        const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || P[i + 1];
        const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 0.035));
        for (let j = 1; j <= n; j++) {
            const t = j / n, t2 = t * t, t3 = t2 * t;
            const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
            out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
        }
    }
    return out;
}
const C7U_SM = {}; // smoothed strokes, made once per glyph
function c7UGlyph(ch) {
    const G = C7U_G[ch];
    if (!G)
        return null;
    if (!C7U_SM[ch])
        C7U_SM[ch] = G.s.map(c7USmooth);
    return { w: G.w, s: C7U_SM[ch] };
}
function c7UWidth(str, cap, o) {
    o = o || {};
    const tr = o.track === undefined ? C7U_TRACK : o.track;
    let w = 0;
    for (const c of String(str).toUpperCase()) {
        const G = C7U_G[c];
        w += ((G ? G.w : 0.7) + tr);
    }
    return Math.max(0, w - tr) * cap;
}
function c7UText(g, str, x, y, cap, o) {
    o = o || {};
    str = String(str).toUpperCase();
    const W = c7UWidth(str, cap, o), tr = o.track === undefined ? C7U_TRACK : o.track;
    const whim = o.whim === undefined ? 1 : o.whim, seed = (o.seed | 0) + 7, bk = o.t === undefined ? 0 : mmBoil(o.t);
    const nibW = 0.15 * cap * (o.nib || 1), th = o.angle === undefined ? 0.2 : o.angle, hair = Math.max(0.6, 0.05 * cap * (o.nib || 1));
    const nx = Math.cos(th) * nibW / 2, ny = -Math.sin(th) * nibW / 2, col = o.col || (typeof C7_CARD_INK !== 'undefined' ? C7_CARD_INK : '#1c1a21');
    let cx = x - (o.align === 'center' ? W / 2 : o.align === 'right' ? W : 0);
    const words = [];
    let wd = null; // for the headline bar
    g.save();
    g.fillStyle = col;
    g.strokeStyle = col;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const nib = new Path2D(), line = new Path2D();
    let i = 0;
    for (const ch of str) {
        const G = c7UGlyph(ch);
        if (ch === ' ' || !G) {
            if (wd) {
                words.push(wd);
                wd = null;
            }
            if (!G && ch !== ' ') {
                g.font = (cap * 1.3) + 'px Georgia, serif';
                g.textAlign = 'left';
                g.textBaseline = 'alphabetic';
                g.fillText(ch, cx, y);
            }
            cx += ((G ? G.w : 0.7) + tr) * cap;
            i++;
            continue;
        }
        if (!wd)
            wd = [cx, cx];
        wd[1] = cx + G.w * cap;
        const dy = (mmH2(i + seed, 11) - 0.5) * 0.07 * cap * whim, rot = (mmH2(i + seed, 23) - 0.5) * 0.08 * whim, sc = 1 + (mmH2(i + seed, 37) - 0.5) * 0.06 * whim;
        const ox = cx + G.w * cap / 2, oy = y - 0.5 * cap, cr = Math.cos(rot), sr = Math.sin(rot);
        let k = 0;
        for (const S of G.s) {
            const Q = S.map((p, j) => {
                const px = (p[0] - G.w / 2) * cap * sc, py = (p[1] + 0.5) * cap * sc;
                const wob = 0.011 * cap * whim, wx = mmSN1(j * 0.31 + bk * 5.3, seed * 13 + i * 7 + k) * wob, wy = mmSN1(j * 0.31 + bk * 5.3 + 40, seed * 13 + i * 7 + k) * wob;
                return [ox + px * cr - py * sr + wx, oy + dy + px * sr + py * cr + wy];
            });
            for (let j = 0; j < Q.length - 1; j++) { // the broad nib, swept: one quad a segment, all wound the same way
                const p = Q[j], q = Q[j + 1];
                let A = [[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny], [q[0] - nx, q[1] - ny], [p[0] - nx, p[1] - ny]];
                const ar = (A[1][0] - A[0][0]) * (A[2][1] - A[0][1]) - (A[2][0] - A[0][0]) * (A[1][1] - A[0][1]);
                if (ar < 0)
                    A = A.reverse();
                nib.moveTo(A[0][0], A[0][1]);
                nib.lineTo(A[1][0], A[1][1]);
                nib.lineTo(A[2][0], A[2][1]);
                nib.lineTo(A[3][0], A[3][1]);
                nib.closePath();
            }
            line.moveTo(Q[0][0], Q[0][1]);
            for (let j = 1; j < Q.length; j++)
                line.lineTo(Q[j][0], Q[j][1]);
            k++;
        }
        cx += (G.w + tr) * cap;
        i++;
    }
    if (wd)
        words.push(wd);
    g.fill(nib, 'nonzero');
    g.lineWidth = hair;
    g.stroke(line);
    if (o.bar) {
        g.lineWidth = 0.1 * cap;
        g.lineCap = 'butt'; // the Sanskrit-style headline bar
        for (const [a, b] of words) {
            g.beginPath();
            g.moveTo(a - 0.05 * cap, y - 1.0 * cap);
            g.lineTo(b + 0.05 * cap, y - 1.0 * cap);
            g.stroke();
        }
    }
    g.restore();
    return W;
}
// wrap words into lines no wider than maxW (for the flavor line)
function c7UWrap(str, cap, maxW, o) {
    const words = String(str).split(' '), lines = [];
    let cur = '';
    for (const wd of words) {
        const t = cur ? cur + ' ' + wd : wd;
        if (c7UWidth(t, cap, o) > maxW && cur) {
            lines.push(cur);
            cur = wd;
        }
        else
            cur = t;
    }
    if (cur)
        lines.push(cur);
    return lines;
}
// Minimal deterministic helpers from squareeyes/blocks_v2/mm_core.js.
function mmHash(n) { n = n | 0; n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = n ^ (n >>> 16); return (n >>> 0) / 4294967296; }
function mmH2(a, b) { return mmHash(Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663) ^ 0x5bd1e995); }
function mmLerp(a, b, k) { return a + (b - a) * k; }
function mmVN1(x, seed) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return mmLerp(mmH2(i, seed | 0), mmH2(i + 1, seed | 0), u); }
function mmSN1(x, seed) { return mmVN1(x, seed) * 2 - 1; }
function mmBoil(t) { return Math.floor(t * 7.5 + 1e-6); }

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ABOUT_IN_HIS_WORDS = exports.SHOP_URL = exports.GEO_RUNTIME_URL = exports.GEOV_ARTICLE = exports.GEOV_STUDIO_URL = exports.GEOV_URL = exports.EMAIL = exports.LINKEDIN_URL = exports.GITHUB_URL = exports.CHANNEL_URL = exports.SHOW_DESCRIPTION = exports.SITE_TITLE = exports.SHOW_TITLE = void 0;
exports.SHOW_TITLE = "The MisAdventures of Mook and Mush: or; Eat the Rectangle with Finley and Puff";
// The browser-tab title of the home page. Keep it the same as <title> in index.html.
exports.SITE_TITLE = "Mook and Mush | a cartoon by Sean “Mook” DiMarco";
exports.SHOW_DESCRIPTION = "Mook and Mush is an original cartoon by Sean “Mook” DiMarco, animator and creative technologist. Watch the episodes, try GeoV Studio, playtest HALO, and see how the show gets made.";
exports.CHANNEL_URL = "https://www.youtube.com/@MookandMush";
exports.GITHUB_URL = "https://github.com/sfdimarco";
exports.LINKEDIN_URL = "https://www.linkedin.com/in/sean-dimarco/";
exports.EMAIL = "sfdimarco@gmail.com";
// GeoV has two addresses. GEOV_URL is the page that says what it is (public/geov/);
// GEOV_STUDIO_URL opens the studio itself (its own repo, GeoV-Studio).
exports.GEOV_URL = "https://sfdimarco.github.io/geov/";
exports.GEOV_STUDIO_URL = "https://sfdimarco.github.io/GeoV-Studio/";
exports.GEOV_ARTICLE = "/breakdowns/what-is-geov-studio";
exports.GEO_RUNTIME_URL = "https://sfdimarco.github.io/geo-runtime/"; // its own repo too
exports.SHOP_URL = "https://www.redbubble.com/people/MookSquares/shop";
// Mook's own words for the About page. It shows only when there is something here.
exports.ABOUT_IN_HIS_WORDS = "";

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SiteFooter;
const react_router_dom_1 = require("react-router-dom");
const Shelf_1 = __importDefault(require("./Shelf"));
const show_1 = require("../content/show");
function SiteFooter() {
    return __R.createElement("footer", { className: "site-foot" },
        __R.createElement("div", { className: "wrap" },
            __R.createElement(Shelf_1.default, null)),
        __R.createElement("div", { className: "site-footer wrap" },
            __R.createElement("p", null, "A cartoon by Sean \u201CMook\u201D DiMarco, made with Claude in GeoV Studio."),
            __R.createElement("nav", { "aria-label": "Footer" },
                __R.createElement("div", null,
                    __R.createElement("a", { href: `mailto:${show_1.EMAIL}` }, "Email"),
                    __R.createElement("a", { href: show_1.CHANNEL_URL, target: "_blank", rel: "noreferrer" }, "YouTube"),
                    __R.createElement("a", { href: show_1.GITHUB_URL, target: "_blank", rel: "noreferrer" }, "GitHub"),
                    __R.createElement("a", { href: show_1.LINKEDIN_URL, target: "_blank", rel: "noreferrer" }, "LinkedIn")),
                __R.createElement("div", null,
                    __R.createElement(react_router_dom_1.Link, { to: "/faulty-tolerance" }, "Faulty Tolerance"),
                    __R.createElement(react_router_dom_1.Link, { to: "/first-road" }, "First Road")))));
}

},{"react":1,"react-router-dom":8,"./Shelf":14,"../content/show":12}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Shelf;
const react_router_dom_1 = require("react-router-dom");
const shop_1 = require("../content/shop");
const Print = () => __R.createElement("svg", { viewBox: "0 0 64 64", "aria-hidden": "true" },
    __R.createElement("path", { className: "ink", d: "M9 7l45-1 1 50-47 2z", fill: "#fff" }),
    __R.createElement("path", { className: "ink", d: "M16 14l32-1v36l-32 1z", fill: "#FFF03C" }),
    __R.createElement("path", { className: "ink", d: "M20 19h9v9h-9zM33 17h11v8H33zM19 32h13v12H19zM36 30h9v15h-9z", fill: "#6092DB" }));
const Jar = () => __R.createElement("svg", { viewBox: "0 0 64 64", "aria-hidden": "true" },
    __R.createElement("path", { className: "ink", d: "M20 8h25v6c8 5 7 9 7 17l-2 25q0 3-4 3H18q-4 0-4-3l-2-25c0-8 0-12 8-17z", fill: "#fff" }),
    __R.createElement("path", { className: "ink", d: "M18 45h9v9h-9zM29 46h9v9h-9zM40 45h8v9h-8z", fill: "#EB6D83" }),
    __R.createElement("path", { className: "ink", d: "M23 34h9v9h-9zM35 35h9v9h-9z", fill: "#6092DB" }),
    __R.createElement("path", { className: "ink drop", d: "M27 20h9v9h-9z", fill: "#FFF03C" }));
const Pencil = () => __R.createElement("svg", { viewBox: "0 0 64 64", "aria-hidden": "true" },
    __R.createElement("path", { className: "ink", d: "M8 57l5-15L46 8l10 9-33 35z", fill: "#FFF03C" }),
    __R.createElement("path", { className: "ink", d: "M8 57l5-15 10 10z", fill: "#fff" }),
    __R.createElement("path", { className: "ink", d: "M40 14l10 10 6-7-10-9z", fill: "#EB6D83" }),
    __R.createElement("path", { className: "ink scribble", d: "M30 57c5-6 8 4 13-1s6 2 14-1", fill: "none" }));
// Three things on a shelf at the foot of every page: something to take home, the jar, and a way to hire him.
function Shelf({ className = "" }) {
    return __R.createElement("nav", { className: `shelf ${className}`, "aria-label": "Shop, Patreon and hiring" },
        __R.createElement(react_router_dom_1.Link, { to: "/shop" },
            __R.createElement(Print, null),
            __R.createElement("span", null,
                __R.createElement("b", null, "Shop"),
                "Mook\u2019s paintings, as prints")),
        __R.createElement("a", { href: shop_1.PATREON.url, target: "_blank", rel: "noreferrer" },
            __R.createElement(Jar, null),
            __R.createElement("span", null,
                __R.createElement("b", null, "Patreon"),
                "The tip jar")),
        __R.createElement(react_router_dom_1.Link, { to: "/hire" },
            __R.createElement(Pencil, null),
            __R.createElement("span", null,
                __R.createElement("b", null, "Work with Mook"),
                "Need something animated?")));
}

},{"react":1,"react-router-dom":8,"../content/shop":15}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HIRE = exports.PATREON = exports.REDBUBBLE = exports.MORE_SHOPS = exports.printOf = exports.PATTERNS = exports.PRINTS = void 0;
// Everything for sale, and every place it's sold. This is the only file to change when something new goes up.
const show_js_1 = require("./show.js");
const at = (id) => `https://www.redbubble.com/shop/ap/${id}`; // one design, on everything it can be printed on
const art = (n, id, name) => ({ n, id, name, image: `/images/shop/${n}.jpg`, url: at(id) });
// Mook's paintings. [picture in public/images/shop, Redbubble's number for it, its name there]. Checked against the shop Dec 29, 2026.
exports.PRINTS = [
    art("18", 186927571, "Golden City"), art("23", 186926494, "Golden Squares in Blue Outline"), art("14", 186927717, "Orange Island"),
    art("19", 186927575, "Floating Circles"), art("17", 186927577, "Mosaic Burst"), art("12", 186927722, "Palm Jungle"),
    art("27", 186926371, "Linked Navy Squares"), art("24", 186926453, "Yellow Squares over Cobalt Blue"), art("25", 186926420, "Red and Blue Plaid Patchwork"),
    art("15", 186926341, "Gold Squares on Deep Blue"), art("22", 186926501, "Blue and Green Tiles"), art("13", 186927718, "Orange Square in a Storm"),
    art("16", 186927582, "Green and Gold"), art("26", 186926391, "Lilac Field"), art("21", 186927164, "Bold Primary Waves"),
    art("20", 186927206, "White Abstract"), art("01", 186927710, "Electric Cyan"),
];
// Made with the pattern generator that was built from those paintings. Keep the two lists apart: these aren't painted by hand.
exports.PATTERNS = [
    art("11", 186927919, "Teal Stained Glass"), art("06", 186927968, "Cobalt Blue"), art("04", 186927987, "Mustard and Olive Stripes"),
    art("03", 186928032, "Sage Green"), art("09", 186927920, "Maroon and Blue Plaid"), art("07", 186927971, "Blue and Gold"),
    art("10", 186927914, "Teal Confetti"), art("05", 186927986, "Navy and Rust"), art("02", 186928060, "Rust and Olive"), art("08", 186927922, "Blue Mosaic Waves"),
];
const printOf = (n) => exports.PRINTS.find(p => p.n === n);
exports.printOf = printOf;
// Other places to buy, like another print shop or a texture pack: { name, line, url, image }. The shelf on the Shop page shows
// itself as soon as there's one here. List only what somebody can buy today.
exports.MORE_SHOPS = [];
exports.REDBUBBLE = { name: "MookSquares on Redbubble", url: show_js_1.SHOP_URL };
// PATREON. `now` says only what a visitor finds there today. When paid membership is running again, set `paid` and it takes over.
exports.PATREON = {
    url: "https://www.patreon.com/mookandmush",
    now: "There are two watch lists up there so far, one for Mook and Mush and one for Faulty Tolerance.",
    paid: "",
    button: "Go to Patreon",
};
// HIRE. The page stays a plain hello until `offer` is filled in: { price, length, changes, line }.
exports.HIRE = { offer: null };

},{"react":1,"./show.js":12}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Home;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const JumpTitle_1 = __importDefault(require("../components/JumpTitle"));
const HaloLettering_1 = __importDefault(require("../components/HaloLettering"));
const HaloTable_1 = __importDefault(require("../components/HaloTable"));
const YouTubeEmbed_1 = __importDefault(require("../components/YouTubeEmbed"));
const RubPainting_1 = __importDefault(require("../components/RubPainting"));
const Loop_1 = __importDefault(require("../components/Loop"));
const MushYard_1 = __importDefault(require("../components/MushYard"));
const Actor_1 = __importDefault(require("../components/Actor"));
const FaultyDoorway_1 = __importDefault(require("../components/FaultyDoorway"));
const ContactLinks_1 = __importDefault(require("../components/ContactLinks"));
const FirstRoad_1 = require("./FirstRoad");
const episodes_1 = require("../content/episodes");
const breakdowns_1 = require("../content/breakdowns");
const films_1 = require("../content/films");
const work_1 = require("../content/work");
const show_1 = require("../content/show");
const shop_1 = require("../content/shop");
const usePageTitle_1 = require("../lib/usePageTitle");
const PAPER = "#FFEDED";
// Each section is a wide band, and somebody lives on it. The top edge of a band is the ground for whoever stands above it.
function Home() {
    (0, usePageTitle_1.usePageTitle)();
    const hello = (0, react_1.useRef)(null);
    const [painting, setPainting] = (0, react_1.useState)(0), print = (0, shop_1.printOf)(work_1.PAINTINGS[painting].print);
    const latest = episodes_1.episodes[0];
    const toHello = () => { hello.current.scrollIntoView({ behavior: "smooth", block: "start" }); hello.current.focus({ preventScroll: true }); };
    return __R.createElement("div", { className: "home" },
        __R.createElement("section", { className: "stage-hero" },
            __R.createElement("div", { className: "wrap" },
                __R.createElement("h1", { className: "stage-title" },
                    __R.createElement("span", { className: "title-intro" }, "The MisAdventures of"),
                    __R.createElement(JumpTitle_1.default, { text: "Mook and Mush" })),
                __R.createElement("div", { className: "stage-row" },
                    __R.createElement("div", { className: "stage-words" },
                        __R.createElement("p", { className: "stage-byline" },
                            "A cartoon by ",
                            __R.createElement(react_router_dom_1.Link, { to: "/about" }, "Sean \u201CMook\u201D DiMarco"),
                            ", animator and creative technologist."),
                        __R.createElement("h2", null,
                            __R.createElement("span", null, "New episode"),
                            latest.title),
                        __R.createElement("p", null, latest.description),
                        __R.createElement("div", { className: "actions" },
                            __R.createElement("a", { className: "button button-yellow", href: (0, episodes_1.watchUrl)(latest.videoId), target: "_blank", rel: "noreferrer" }, "Watch on YouTube"),
                            __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/episodes" }, "All episodes"),
                            __R.createElement("button", { type: "button", className: "text-link link-button", onClick: toHello }, "Work with Mook"))),
                    __R.createElement("div", { className: "stage-screen" },
                        __R.createElement(YouTubeEmbed_1.default, { videoId: latest.videoId, title: latest.title, eager: true })))),
            __R.createElement(MushYard_1.default, null)),
        __R.createElement("section", { className: "band band-night", "aria-labelledby": "films-title" },
            __R.createElement("div", { className: "film-stage" },
                __R.createElement(Loop_1.default, { name: work_1.FILM_LEAD.clip, wide: work_1.FILM_LEAD.wide, alt: work_1.FILM_LEAD.alt }),
                __R.createElement("div", { className: "film-stage-words wrap" },
                    __R.createElement("h2", { id: "films-title" },
                        __R.createElement(HaloLettering_1.default, { text: "Films", cap: 84, color: PAPER })),
                    __R.createElement("div", { className: "film-stage-lead" },
                        __R.createElement("h3", null, work_1.FILM_LEAD.title),
                        __R.createElement("p", null, work_1.FILM_LEAD.line),
                        __R.createElement("div", { className: "actions" },
                            __R.createElement(react_router_dom_1.Link, { className: "button button-yellow", to: "/films" }, "Watch it free"),
                            __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/films" }, "All films"))))),
            __R.createElement("div", { className: "wrap film-strip" }, [...films_1.SEASONS, ...films_1.FILMS].filter(film => film.title !== work_1.FILM_LEAD.title).map(film => __R.createElement(react_router_dom_1.Link, { key: film.id, to: "/films" },
                __R.createElement("img", { src: film.image, alt: "", width: "1280", height: "720", loading: "lazy" }),
                __R.createElement("h3", null, film.title)))),
            __R.createElement("p", { className: "wrap whisper" }, "Puff comes closer when you hold still."),
            __R.createElement(Actor_1.default, { who: "puff", label: "Puff. Say hello" })),
        __R.createElement("section", { className: "band band-paint", "aria-labelledby": "paintings-title" },
            __R.createElement(RubPainting_1.default, { paintings: work_1.PAINTINGS, onShow: setPainting }),
            __R.createElement("div", { className: "paint-label" },
                __R.createElement("h2", { id: "paintings-title" },
                    __R.createElement(HaloLettering_1.default, { text: "Paintings", cap: 60 })),
                __R.createElement("p", null, "Painted by hand. Rub this one and the next comes through."),
                print && __R.createElement("a", { className: "text-link", href: print.url, target: "_blank", rel: "noreferrer" },
                    "Take ",
                    print.name,
                    " home"),
                __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/shop" }, print ? "All the prints" : "Prints in the shop"))),
        __R.createElement("section", { className: "band band-yellow", "aria-labelledby": "geov-title" },
            __R.createElement("div", { className: "wrap geov-row" },
                __R.createElement(Actor_1.default, { who: "finley", label: "Finley. Wave to her" }),
                __R.createElement("div", null,
                    __R.createElement("h2", { id: "geov-title" },
                        __R.createElement(HaloLettering_1.default, { text: "GeoV Studio", cap: 72 })),
                    __R.createElement("p", null, "Everyone moving on this page is live: the show\u2019s own characters, drawn in your browser. GeoV Studio is the animation tool Mook built to make them move."),
                    __R.createElement("div", { className: "actions" },
                        __R.createElement("a", { className: "button", href: show_1.GEOV_STUDIO_URL }, "Make a cartoon, free"),
                        __R.createElement("a", { className: "text-link", href: show_1.GEOV_URL }, "See what it does"))))),
        __R.createElement("section", { className: "band", "aria-labelledby": "journal-title" },
            __R.createElement("div", { className: "wrap breakdown-row" },
                __R.createElement("div", null,
                    __R.createElement("h2", { id: "journal-title" },
                        __R.createElement(HaloLettering_1.default, { text: "Breakdowns", cap: 72 })),
                    __R.createElement("p", { className: "band-line" },
                        "How a drawing becomes a shot. ",
                        __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/breakdowns" }, "All breakdowns")),
                    __R.createElement("div", { className: "breakdown-wall" }, work_1.HOME_BREAKDOWNS.map(([slug, picture]) => [breakdowns_1.breakdowns.find(post => post.slug === slug), picture]).filter(([post]) => post).map(([post, picture]) => __R.createElement(react_router_dom_1.Link, { key: post.slug, to: `/breakdowns/${post.slug}` },
                        __R.createElement("img", { src: picture || post.image, alt: "", width: "1280", height: "720", loading: "lazy" }),
                        __R.createElement("h3", null, post.title))))),
                __R.createElement("div", { className: "leo-spot" },
                    __R.createElement(Actor_1.default, { who: "leo", label: "Leo, asleep on one leg with his eyes open. Poke him" }),
                    __R.createElement("p", { className: "whisper" }, "Leo sleeps with his eyes open. Poke him twice.")))),
        __R.createElement("section", { className: "band band-table", "aria-labelledby": "games-title" },
            __R.createElement("div", { className: "wrap table-row" },
                __R.createElement("div", null,
                    __R.createElement("h2", { id: "games-title" },
                        __R.createElement(HaloLettering_1.default, { text: "HALO", cap: 84, color: PAPER })),
                    __R.createElement("p", null,
                        "The card game from the show. ",
                        work_1.HALO_COUNT,
                        " cards, and you can playtest it in your browser. Go on, turn these over."),
                    __R.createElement("div", { className: "actions" },
                        __R.createElement(react_router_dom_1.Link, { className: "button button-yellow", to: "/halo" }, "Play HALO"))),
                __R.createElement(HaloTable_1.default, null)),
            __R.createElement(react_router_dom_1.Link, { className: "wrap road-row", to: "/first-road" },
                __R.createElement("div", { className: "road-art" },
                    __R.createElement(FirstRoad_1.HarborIllustration, null)),
                __R.createElement("div", null,
                    __R.createElement("h3", null,
                        "First Road ",
                        __R.createElement("span", { className: "card-tag" }, "IN DEV")),
                    __R.createElement("p", null, "A playable RPG. Set out with a familiar and get to know the towns that keep the road alive."))),
            __R.createElement(FaultyDoorway_1.default, null)),
        __R.createElement("section", { className: "band band-rose", "aria-labelledby": "hello-title", ref: hello, tabIndex: -1 },
            __R.createElement("div", { className: "wrap hello-words" },
                __R.createElement("h2", { id: "hello-title" },
                    __R.createElement(HaloLettering_1.default, { text: "Work with Mook", cap: 84 })),
                __R.createElement("p", null, "Need something animated? Write to Mook. Questions and notes on the show are welcome too."),
                __R.createElement(ContactLinks_1.default, null)),
            __R.createElement(Actor_1.default, { who: "mook", label: "Mook on his skateboard. Ask for a kickflip" })));
}

},{"react":1,"react-router-dom":8,"../components/JumpTitle":17,"../components/HaloLettering":10,"../components/HaloTable":19,"../components/YouTubeEmbed":25,"../components/RubPainting":27,"../components/Loop":28,"../components/MushYard":29,"../components/Actor":30,"../components/FaultyDoorway":33,"../components/ContactLinks":35,"./FirstRoad":36,"../content/episodes":26,"../content/breakdowns":38,"../content/films":39,"../content/work":40,"../content/show":12,"../content/shop":15,"../lib/usePageTitle":41}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = JumpTitle;
const react_1 = require("react");
const haloHand_1 = require("../lib/haloHand");
const cast_1 = require("../lib/cast");
const INK = "#211e24", RED = "#EB6D83", BLUE = "#6092DB";
const COATS = [[INK, INK], [RED, BLUE], [BLUE, RED]]; // each hop puts on the next coat: split down the middle, like the cast
const PAD = 0.14, TALL = 1.5; // room round a letter, in capital heights
// The show's lettering, one letter at a time. Touch a letter and it hops and changes its coat.
function JumpTitle({ text }) {
    const ref = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        const root = ref.current, letters = [...root.querySelectorAll("canvas")].map((canvas, i) => ({ canvas, i, coat: 0 }));
        if (typeof Path2D === "undefined" || !letters[0].canvas.getContext?.("2d"))
            return;
        const scale = Math.min(window.devicePixelRatio || 1, 2), still = (0, cast_1.calm)();
        let cap = 0, visible = true, timer = 0;
        const paint = (L, t) => {
            const g = L.canvas.getContext("2d"), ch = L.canvas.dataset.letter, w = (0, haloHand_1.c7UWidth)(ch, cap), W = w + 2 * PAD * cap;
            L.canvas.width = Math.ceil(W * scale);
            L.canvas.height = Math.ceil(TALL * cap * scale);
            g.scale(scale, scale);
            const [a, b] = COATS[L.coat];
            let col = a;
            if (a !== b) {
                col = g.createLinearGradient(0, 0, W, 0);
                for (const [at, c] of [[0, a], [0.5, a], [0.5, b], [1, b]])
                    col.addColorStop(at, c);
            }
            (0, haloHand_1.c7UText)(g, ch, PAD * cap, 1.24 * cap, cap, { col, seed: 17 + L.i * 3, t, whim: 0.9 });
        };
        const all = (t) => letters.forEach(L => paint(L, t));
        const size = () => { const next = parseFloat(getComputedStyle(root).fontSize); if (next && next !== cap) {
            cap = next;
            all(0);
            root.dataset.ready = "true";
        } };
        const hop = (e) => {
            const L = letters.find(l => l.canvas === e.target);
            if (!L || L.canvas.classList.contains("hop"))
                return;
            L.coat = (L.coat + 1) % COATS.length;
            paint(L, 0);
            if (!still)
                L.canvas.classList.add("hop");
        };
        const land = (e) => e.target.classList.remove("hop");
        size();
        const ro = new ResizeObserver(size);
        ro.observe(root);
        const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
        io.observe(root);
        if (!still)
            timer = setInterval(() => { if (visible && !document.hidden)
                all(performance.now() / 1000); }, 134); // the ink boils, like the show's
        root.addEventListener("pointerover", hop);
        root.addEventListener("pointerdown", hop);
        root.addEventListener("animationend", land);
        return () => { ro.disconnect(); io.disconnect(); clearInterval(timer); root.removeEventListener("pointerover", hop); root.removeEventListener("pointerdown", hop); root.removeEventListener("animationend", land); };
    }, [text]);
    return __R.createElement("span", { className: "jump-title", ref: ref },
        __R.createElement("span", { className: "jump-fallback" }, text),
        __R.createElement("span", { "aria-hidden": "true" }, text.split(" ").map((word, w) => __R.createElement("span", { className: "jump-word", key: w }, [...word].map((ch, i) => __R.createElement("canvas", { key: i, "data-letter": ch, style: { width: `${(0, haloHand_1.c7UWidth)(ch, 100) / 100 + 2 * PAD}em`, height: `${TALL}em` } }))))));
}

},{"react":1,"../lib/haloHand":11,"../lib/cast":18}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calm = void 0;
exports.loadCast = loadCast;
// The show's own rigs, loaded once, the first time a character comes near the screen. cast.js is the main crew and the
// shared pens; cast2.js is everybody else, and only the pages that need them ask for it.
const waiting = {};
function script(src) {
    if (!waiting[src])
        waiting[src] = new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = src;
            s.async = true;
            s.onload = resolve;
            s.onerror = () => { delete waiting[src]; reject(new Error(src)); };
            document.head.appendChild(s);
        });
    return waiting[src];
}
async function loadCast(everybody) {
    if (!window.MushRig)
        await script("/mush/cast.js");
    if (everybody && !window.MushRig.tortimerDraw)
        await script("/mush/cast2.js");
    return window.MushRig;
}
const calm = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
exports.calm = calm;

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = HaloTable;
const react_1 = require("react");
const HaloCard_1 = __importDefault(require("./HaloCard"));
const haloBinder_1 = require("../lib/haloBinder");
require("../pages/Halo.css");
// Three real HALO cards on the table. Turn one over, turn it back, and it's another card.
const PILES = [["kickflip", "rabbit", "ratking", "snooze"], ["barbarossa", "titania", "capone", "bloom"], ["toadstool", "arch", "pirateship", "doria"]];
function Pile({ ids }) {
    const [turns, setTurns] = (0, react_1.useState)(0);
    const at = Math.floor((turns + 1) / 2) % ids.length, back = turns % 2 === 1; // the card changes while its back is up
    const id = ids[at];
    return __R.createElement("button", { type: "button", className: "halo-pile", onClick: () => setTurns(n => n + 1), "aria-label": back ? "A HALO card, face down. Turn it over" : `${haloBinder_1.BY_ID[id]?.name}, a HALO card. Turn it over` },
        __R.createElement("span", { className: "halo-turn", style: { transform: `rotateY(${turns * 180}deg)` } },
            __R.createElement("span", { className: "halo-side" },
                __R.createElement(HaloCard_1.default, { id: id })),
            __R.createElement("span", { className: "halo-side halo-under" },
                __R.createElement(HaloCard_1.default, { id: id, state: "back" }))));
}
function HaloTable() {
    const ref = (0, react_1.useRef)(null);
    const [near, setNear] = (0, react_1.useState)(false); // the card art (two scripts) loads only when the table is close to the screen
    (0, react_1.useEffect)(() => {
        if (typeof IntersectionObserver === "undefined") {
            setNear(true);
            return;
        }
        const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) {
            setNear(true);
            io.disconnect();
        } }, { rootMargin: "500px" });
        io.observe(ref.current);
        return () => io.disconnect();
    }, []);
    return __R.createElement("div", { className: "halo-table", ref: ref }, near && PILES.map(ids => __R.createElement(Pile, { key: ids[0], ids: ids })));
}

},{"react":1,"./HaloCard":20,"../lib/haloBinder":21,"../pages/Halo.css":24}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SYN = void 0;
exports.CardBack = CardBack;
exports.default = HaloCard;
// A HALO card: face, back (the Poptart) or silhouette, in one of three finishes.
// The face is the illustrated card from .geo/halo/card-art (src/lib/haloArt.js) once it has loaded;
// PlaceholderFace below is the fallback (while loading, or for a card the art library doesn't have, like the basics).
const haloBinder_js_1 = require("../lib/haloBinder.js");
const react_1 = require("react");
const haloArt_js_1 = require("../lib/haloArt.js");
// the illustrated face (or the back), copied from the renderer's cached canvas; draws nothing for a card it doesn't have
function ArtCanvas({ id, finish, back, onDrawn }) {
    const ref = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => (0, haloArt_js_1.whenDrawn)(id, finish, back, (src) => {
        const cv = ref.current;
        if (!cv || !src)
            return;
        cv.width = src.width;
        cv.height = src.height;
        cv.getContext("2d").drawImage(src, 0, 0);
        onDrawn(true);
    }), [id, finish, back, onDrawn]);
    return __R.createElement("canvas", { ref: ref, className: "hc-img", "aria-hidden": "true" });
}
// Mook's digit colours (the Rainbowbrain key). A power disc always prints its digit too.
exports.SYN = ["#00bcd4", "#e53935", "#1565c0", "#f9a825", "#2e7d32", "#ef6c00", "#6a1b9a", "#c2185b", "#f5f5f5", "#212121"];
const ink = (d) => ([3, 8].includes(d) ? "#1b1e29" : "#fff");
const TYPE = { commander: "Commander", unit: "Unit", structure: "Structure", action: "Action", trap: "Trap" };
const GLYPH = { commander: "♛", unit: "⚔", structure: "▣", action: "✦", trap: "◆" };
const pad = (n) => String(n).padStart(3, "0");
function Disc({ label, value }) {
    // two-digit numbers (none yet) would show the first digit's colour
    const d = Number(String(value)[0]);
    return (__R.createElement("span", { className: "hc-disc", style: { background: exports.SYN[d], color: ink(d) }, title: `${label} ${value}` },
        __R.createElement("small", null, label),
        value));
}
function PlaceholderFace({ card }) {
    return (__R.createElement(__R.Fragment, null,
        __R.createElement("div", { className: "hc-top" },
            __R.createElement("span", { className: "hc-name" }, card.name.replace(" (no name yet)", "")),
            card.cost != null && __R.createElement("span", { className: "hc-cost", title: `costs ${card.cost} ECON` }, card.cost)),
        __R.createElement("div", { className: `hc-art hc-art-${card.type}`, "aria-hidden": "true" },
            __R.createElement("span", { className: "hc-glyph" }, GLYPH[card.type])),
        __R.createElement("div", { className: "hc-type" },
            TYPE[card.type],
            card.noName && __R.createElement("em", null, " \u00B7 no name yet")),
        card.A != null && (__R.createElement("div", { className: "hc-power" },
            __R.createElement(Disc, { label: "A", value: card.A }),
            __R.createElement(Disc, { label: "D", value: card.D }))),
        __R.createElement("p", { className: "hc-text" }, card.text),
        __R.createElement("div", { className: "hc-foot" },
            __R.createElement("span", null, card.no ? `${pad(card.no)}/${pad(haloBinder_js_1.SET_SIZE)}` : "BASIC"),
            __R.createElement("span", { className: `hc-rar hc-rar-${card.rarity}` }, card.rarity))));
}
function CardBack() {
    const art = (0, haloArt_js_1.useHaloArt)(), [drawn, setDrawn] = (0, react_1.useState)(false);
    const canvas = art ? __R.createElement(ArtCanvas, { back: true, onDrawn: setDrawn }) : null;
    if (drawn)
        return canvas;
    // the Poptart: crimped crust, pink frosting, sprinkles in the digit colours, HALO ALIQUID NIHIL across the middle
    const sprinkles = Array.from({ length: 26 }, (_, i) => ({
        x: 14 + ((i * 37) % 72), y: 12 + ((i * 53) % 76), r: (i * 47) % 180, c: exports.SYN[i % 10],
    }));
    return (__R.createElement("div", { className: "hc-back", "aria-hidden": "true" },
        __R.createElement("div", { className: "hc-frost" },
            sprinkles.map((s, i) => (__R.createElement("i", { key: i, style: { left: `${s.x}%`, top: `${s.y}%`, transform: `rotate(${s.r}deg)`, background: s.c } }))),
            __R.createElement("b", null,
                "HALO",
                __R.createElement("br", null),
                "ALIQUID",
                __R.createElement("br", null),
                "NIHIL")),
        canvas));
}
function HaloCard({ id, finish = "laminate", state = "face", count, onClick, className = "" }) {
    const card = haloBinder_js_1.BY_ID[id];
    const art = (0, haloArt_js_1.useHaloArt)(), [drawn, setDrawn] = (0, react_1.useState)(false);
    const face = card?.rarity === "basic" ? "basic" : finish;
    const cls = `hc hc-${finish} hc-${card?.type} ${state === "silhouette" ? "hc-sil" : ""} ${onClick ? "hc-click" : ""} ${className}`;
    const label = state === "silhouette" ? `Not found yet: card ${card?.no}` : `${card?.name}, ${finish === "first" ? "First Edition" : finish}`;
    const Tag = onClick ? "button" : "div";
    return (__R.createElement(Tag, { className: cls, onClick: onClick, "aria-label": label, type: onClick ? "button" : undefined },
        state === "back" ? __R.createElement(CardBack, null) : state === "silhouette" ? (__R.createElement("div", { className: "hc-silhouette" },
            __R.createElement("span", null, "?"),
            __R.createElement("small", null,
                pad(card.no),
                "/",
                pad(haloBinder_js_1.SET_SIZE)))) : (__R.createElement(__R.Fragment, null,
            !drawn && (__R.createElement("div", { className: "hc-face" },
                __R.createElement(PlaceholderFace, { card: card }),
                finish === "first" && __R.createElement("span", { className: "hc-gem", title: "First Edition: metal, onyx gem" }),
                finish === "lenticular" && __R.createElement("span", { className: "hc-sheen", "aria-hidden": "true" }))),
            art && __R.createElement(ArtCanvas, { key: `${id}|${face}`, id: id, finish: face, onDrawn: setDrawn }))),
        count > 1 && __R.createElement("span", { className: "hc-count" },
            "\u00D7",
            count)));
}

},{"react":1,"../lib/haloBinder.js":21,"../lib/haloArt.js":23}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bestFinish = exports.breakerFor = exports.nextIsCounter = exports.buyPack = exports.PACK_PRICE = exports.BOUNTY = exports.WIN_POINTS = exports.HOW_ROAD = exports.ROAD_BY = exports.ROADS = exports.STARTER_PACKS = exports.PACK = exports.DECK_SIZE = exports.SET_SIZE = exports.BY_ID = void 0;
exports.makePack = makePack;
exports.claimResults = claimResults;
exports.loadBinder = loadBinder;
exports.saveBinder = saveBinder;
exports.resetBinder = resetBinder;
exports.starterPack = starterPack;
exports.counterPack = counterPack;
exports.openPack = openPack;
exports.deckProblems = deckProblems;
exports.comboStatus = comboStatus;
exports.fillWithBasics = fillWithBasics;
exports.playLink = playLink;
// HALO Poptarts: booster packs, the binder and the Draft Night deck, kept in this browser.
// Storage is wrapped: if localStorage is blocked (private window, cleared data) the page still works, it just forgets on reload.
const haloCards_js_1 = require("../content/haloCards.js");
exports.BY_ID = Object.fromEntries([...haloCards_js_1.HALO_CARDS, ...haloCards_js_1.HALO_BASICS].map((c) => [c.id, c]));
exports.SET_SIZE = haloCards_js_1.HALO_CARDS.length;
exports.DECK_SIZE = 40; // 11-24 (Mook): a whole 40-card deck, played card for card (was 20, doubled at the table)
const KEY = "halo-binder-v1";
// 🆕 pack recipe (Claude's, for Mook's tick): 8 cards = 5 common · 2 uncommon · 1 hit (rare or commander).
// The hit is lenticular; 1 in 10 hits is a First Edition. Finish is looks only: same numbers.
exports.PACK = { common: 5, uncommon: 2, hit: 1, firstEditionOdds: 0.1 };
// canon: Draft Night, three packs each, no trades. 11-24 (Mook: "more cards to start with", arena): a new account opens its road
// starter, then a COUNTER Poptart (a ring-breaker for every other road), then the three Draft Night packs.
exports.STARTER_PACKS = 5;
const pool = (r) => haloCards_js_1.HALO_CARDS.filter((c) => c.rarity === r);
const COMMONS = pool("common"), UNCOMMONS = pool("uncommon"), HITS = [...pool("rare"), ...pool("commander")], COMMANDERS = pool("commander");
const pick = (list, rnd, avoid) => {
    for (let tries = 0; tries < 12; tries++) {
        const c = list[Math.floor(rnd() * list.length)];
        if (!avoid.has(c.id)) {
            avoid.add(c.id);
            return c;
        }
    }
    return list[Math.floor(rnd() * list.length)];
};
// one 8-card pack, hit last. `commanderHit` makes the hit a commander (the first starter pack: everyone can lead a deck).
// 11-23 playtest: the hit never repeats a commander or a fused card you already own (a second commander, or a card that can't go in a deck, was a dud)
function makePack(rnd = Math.random, commanderHit = false, owned = {}) {
    const seen = new Set(Object.keys(owned).filter((id) => exports.BY_ID[id] && (exports.BY_ID[id].type === "commander" || exports.BY_ID[id].fused)));
    const cards = [
        ...Array.from({ length: exports.PACK.common }, () => ({ id: pick(COMMONS, rnd, seen).id, finish: "laminate" })),
        ...Array.from({ length: exports.PACK.uncommon }, () => ({ id: pick(UNCOMMONS, rnd, seen).id, finish: "laminate" })),
    ];
    const pool = (commanderHit ? COMMANDERS : HITS).filter((c) => !seen.has(c.id) || (c.type !== "commander" && !c.fused));
    const hit = pick(pool.length ? pool : HITS, rnd, seen);
    cards.push({ id: hit.id, finish: rnd() < exports.PACK.firstEditionOdds ? "first" : "lenticular", hit: true });
    return cards;
}
// the seven roads, one per ring. `key` matches HALO_STARTERS and each card's `road`; colours are the game table's road tags.
// The copy follows the 11-23 rules: Religion converts, Politics seals peace pacts, the crowd is built.
exports.ROADS = [
    { key: "industry", ring: "Industry", road: "The last planet lit", how: "Knock every rival planet dark.", color: "#ef5350" },
    { key: "economy", ring: "Economy", road: "Buy the win", how: "Bank ECON and pay the price in one go.", color: "#f6c744" },
    { key: "science", ring: "Science", road: "The great machine", how: "A Core in the middle, Parts on the other eight squares. It must still stand on your next turn.", color: "#26c6da" },
    { key: "food", ring: "Food", road: "The harvest", how: "Relight your rings, again and again, with Food lit. The harvest comes in.", color: "#8bc34a" },
    { key: "pop", ring: "Population", road: "The crowd", how: "Burgages grow a Cottar each turn. Fill all nine squares and hold a round.", color: "#ff9800" },
    { key: "religion", ring: "Religion", road: "Convert them", how: "Take their units onto your grid. Hold 2 converts at the start of your turn (3 in a free-for-all).", color: "#c58af9" },
    { key: "politics", ring: "Politics", road: "The peace pact", how: "A sealed rival cannot attack your cards; tearing it costs them 5 ECON. Hold 2 treaties (1 in a 1 on 1).", color: "#90a4ae" },
];
exports.ROAD_BY = Object.fromEntries(exports.ROADS.map((r) => [r.key, r]));
// how the game says a win happened (engine finish(..., { how })) → the road it walked
exports.HOW_ROAD = { table: "industry", econ: "economy", tech: "science", food: "food", pop: "pop", religion: "religion", politics: "politics" };
// v 1 throughout: fields added later (road, roadWins, cheered) default here, so old saved binders keep working
const fresh = () => ({ v: 1, start: 2, owned: {}, finishes: {}, packsLeft: exports.STARTER_PACKS, packsOpened: 0, nights: 1, deck: null, points: 0, beaten: {}, claimed: [], learned: false, road: null, roadWins: {}, cheered: null });
// 🆕 bounties (Claude's, for Mook's tick): beat a cast deck 1 on 1 with your Draft Night deck to earn points,
// spend them at Tortimer's Card Bazaar. Every win pays WIN_POINTS; the first win over a boss also pays its BOUNTY.
exports.WIN_POINTS = 2, exports.BOUNTY = 3, exports.PACK_PRICE = 3;
// read the wins the game wrote (public/halo/play, reportResult) and pay the ones not paid yet: returns [binder, news]
function claimResults(b) {
    let list = [];
    try {
        list = JSON.parse(window.localStorage.getItem("halo-results-v1") || "[]");
    }
    catch {
        return [b, []];
    }
    const claimed = new Set(b.claimed || []), beaten = { ...(b.beaten || {}) }, lostTo = { ...(b.lostTo || {}) }, roadWins = { ...(b.roadWins || {}) }, news = [];
    let points = b.points || 0;
    for (const r of Array.isArray(list) ? list : []) {
        if (!r || claimed.has(r.seed))
            continue;
        claimed.add(r.seed);
        // 11-25 (playtest report: "nothing moved after a loss"): a loss still pays 0, but the board keeps the count
        if (!r.won) {
            lostTo[r.boss] = (lostTo[r.boss] || 0) + 1;
            news.push({ boss: r.boss, won: false, got: 0 });
            continue;
        }
        const first = !beaten[r.boss], got = exports.WIN_POINTS + (first ? exports.BOUNTY : 0), road = exports.HOW_ROAD[r.how] || "industry";
        beaten[r.boss] = (beaten[r.boss] || 0) + 1;
        points += got;
        roadWins[road] = (roadWins[road] || 0) + 1;
        news.push({ boss: r.boss, won: true, got, first, road });
    }
    if (!news.length)
        return [b, []];
    return [{ ...b, points, beaten, lostTo, roadWins, claimed: [...claimed].slice(-200) }, news];
}
const buyPack = (b) => ((b.points || 0) < exports.PACK_PRICE ? b : { ...b, points: b.points - exports.PACK_PRICE, packsLeft: b.packsLeft + 1 });
exports.buyPack = buyPack;
let memory = null; // used when storage is blocked
// 11-24: a binder made before the counter Poptart gets it as a gift: one extra pack, opened next
const giftCounter = (b) => (b.start === 1 && b.road && !b.gotCounter && !b.giftCounter && b.packsOpened >= 1 ? { ...b, giftCounter: true, packsLeft: b.packsLeft + 1 } : b);
function loadBinder() {
    try {
        const raw = window.localStorage.getItem(KEY);
        if (raw) {
            const b = JSON.parse(raw);
            if (b && b.v === 1 && b.owned)
                return giftCounter({ ...fresh(), start: 1, ...b });
        } // start 1 = made before the 11-24 new start
    }
    catch { /* storage blocked or bad data: start fresh */ }
    return memory ? { ...memory } : fresh();
}
function saveBinder(b) {
    memory = b;
    try {
        window.localStorage.setItem(KEY, JSON.stringify(b));
        return true;
    }
    catch {
        return false;
    }
}
// Start over (Mook 11-24): a brand-new account in this browser. The game's win list goes too, or its wins would be
// paid out again to the new binder (its `claimed` list starts empty). The coach on/off setting is kept.
function resetBinder() {
    memory = null;
    try {
        window.localStorage.removeItem(KEY);
        window.localStorage.removeItem("halo-results-v1");
    }
    catch { /* storage blocked: memory is cleared */ }
    return fresh();
}
// a road's starter Poptart: its seven cards, then its commander as the lenticular hit
function starterPack(road, rnd = Math.random) {
    const s = haloCards_js_1.HALO_STARTERS[road];
    return [...s.cards.map((id) => ({ id, finish: "laminate" })), { id: s.cmd, finish: rnd() < exports.PACK.firstEditionOdds ? "first" : "lenticular", hit: true }];
}
// 11-24: the COUNTER Poptart: one ring-breaker for every road but yours (Industry, the knock-out road, has none of its own)
function counterPack(road) {
    return Object.entries(haloCards_js_1.HALO_BREAKERS).filter(([r]) => r !== road).map(([, id]) => ({ id, finish: "laminate" }));
}
// is the next pack the counter Poptart?
const nextIsCounter = (b) => !!b.road && !b.gotCounter && b.packsLeft > 0 && (b.start === 1 ? !!b.giftCounter : b.packsOpened === 1);
exports.nextIsCounter = nextIsCounter;
// the breaker that answers a road (the bounty board names it), or null
const breakerFor = (road) => haloCards_js_1.HALO_BREAKERS[road] || null;
exports.breakerFor = breakerFor;
// open the next pack: returns [newBinder, cards]. The first pack is your road's starter (if you chose one), the second the counter Poptart.
function openPack(b) {
    if (b.packsLeft <= 0)
        return [b, null];
    const starter = b.road && haloCards_js_1.HALO_STARTERS[b.road] && b.packsOpened === 0, counter = !!b.road && !b.gotCounter && (b.start === 1 ? !!b.giftCounter : b.packsOpened === 1);
    const cards = starter ? starterPack(b.road) : counter ? counterPack(b.road) : makePack(Math.random, b.packsOpened === 0, b.owned);
    const owned = { ...b.owned }, finishes = { ...b.finishes };
    for (const c of cards) {
        owned[c.id] = (owned[c.id] || 0) + 1;
        const f = finishes[c.id] || [];
        if (!f.includes(c.finish))
            finishes[c.id] = [...f, c.finish];
    }
    return [{ ...b, owned, finishes, packsLeft: b.packsLeft - 1, packsOpened: b.packsOpened + 1, gotCounter: b.gotCounter || counter }, cards];
}
// 🗣 Mook 11-23: one Draft Night per visitor (three packs, one deck). More packs come only from the Bazaar (bounty points).
const bestFinish = (b, id) => {
    const f = b.finishes[id] || [];
    return f.includes("first") ? "first" : f.includes("lenticular") ? "lenticular" : "laminate";
};
exports.bestFinish = bestFinish;
// ----- Draft Night deck: { cmd, cards: [40 ids] } from owned cards (up to the copies owned) + unlimited basics
function deckProblems(b, deck) {
    const out = [];
    if (!deck || !deck.cmd || !b.owned[deck.cmd])
        out.push("Pick a commander you own.");
    const n = deck ? deck.cards.length : 0;
    if (n !== exports.DECK_SIZE)
        out.push(`${n} of ${exports.DECK_SIZE} cards.`);
    const cnt = {};
    (deck ? deck.cards : []).forEach((id) => (cnt[id] = (cnt[id] || 0) + 1));
    for (const [id, k] of Object.entries(cnt)) {
        const c = exports.BY_ID[id];
        if (!c || !c.deckable)
            out.push(`${id} cannot go in a deck.`);
        else if (c.rarity !== "basic" && k > (b.owned[id] || 0))
            out.push(`You own ${b.owned[id] || 0} ${c.name}, not ${k}.`);
    }
    return out;
}
// 11-23: the mixed-deck combos. For each: which pieces are in the deck, which are missing, and whether Armillaria (the wild) can finish it.
function comboStatus(cards, owned = {}) {
    const inDeck = new Set(cards), wild = inDeck.has("mycelium");
    return haloCards_js_1.HALO_COMBOS.map((co) => {
        const named = co.parts.filter((x) => !x.startsWith("kInd_")), basic = co.parts.find((x) => x.startsWith("kInd_"));
        const have = named.filter((x) => inDeck.has(x)), own = named.filter((x) => owned[x]);
        const ready = have.length === 2 || (have.length === 1 && wild);
        const gap = have.length === 1 && wild ? named.find((x) => !inDeck.has(x)) : null; // the piece Armillaria stands in for
        return { ...co, named, basic, have, own, ready, gap, basicIn: inDeck.has(basic), canBuild: own.length === 2 || (own.length === 1 && !!owned.mycelium) };
    });
}
// fill the empty places with basics. First the basic each READY combo needs (six of it, so it turns up), then the
// grunt / soldier / wall / heavy mix of every planet (4 · 4 · 2 · 1)
function fillWithBasics(cards) {
    const out = cards.slice();
    for (const co of comboStatus(out))
        if (co.ready)
            for (let k = out.filter((x) => x === co.basic).length; k < 6 && out.length < exports.DECK_SIZE; k++)
                out.push(co.basic);
    const mix = ["kInd_grunt", "kInd_soldier", "kInd_grunt", "kInd_soldier", "kInd_wall", "kInd_grunt", "kInd_soldier", "kInd_heavy", "kInd_grunt", "kInd_soldier", "kInd_wall"];
    for (let i = 0; out.length < exports.DECK_SIZE; i++)
        out.push(mix[i % mix.length]);
    return out;
}
// the link the game reads (public/halo/play/index.html, readDraft): #draft=<base64url JSON>
// `road` (your road, from the binder) gives the deck its road perks at the table
function playLink(root, deck, who, boss, road) {
    const json = JSON.stringify({ v: 1, who: who || "Your Draft deck", cmd: deck.cmd, cards: deck.cards, road: road || null });
    const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return `${root}#draft=${b64}${boss ? `&boss=${boss}` : ""}`;
}

},{"react":1,"../content/haloCards.js":22}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HALO_BREAKERS = exports.HALO_STARTERS = exports.HALO_COMBOS = exports.HALO_BOSSES = exports.HALO_BASICS = exports.HALO_CARDS = void 0;
// GENERATED by scripts/halo-cards.cjs from .geo/halo/cards.js on 2026-11-25. Do not edit by hand: run the script.
// 159 cards in the set (numbered in cards.js order) + 4 basics for Draft Night deck building.
exports.HALO_CARDS = [{ "id": "barbarossa", "no": 1, "name": "Barbarossa", "type": "commander", "A": 4, "D": 5, "cost": null, "rarity": "commander", "who": "Mook", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: BROADSIDE: needs a ship on your grid; one enemy ring goes dark, past the grid.", "noName": false },
    { "id": "frigate", "no": 2, "name": "The Beat-Up Frigate", "type": "unit", "A": 3, "D": 4, "cost": 2, "rarity": "common", "who": "Mook", "road": null, "deckable": true, "tags": ["ship"], "fused": false, "text": "Combo: with Toadstool Guard + a Soldier basic (Gallowglass) in a line = The Misadventure.", "noName": false },
    { "id": "kickflip", "no": 3, "name": "KICKFLIP", "type": "unit", "A": 2, "D": 1, "cost": 1, "rarity": "common", "who": "Mook", "road": null, "deckable": true, "tags": ["ship"], "fused": false, "text": "", "noName": false },
    { "id": "crew", "no": 4, "name": "Barbarossa's Crew", "type": "unit", "A": 3, "D": 2, "cost": 2, "rarity": "common", "who": "Mook", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Combo: with Rat Cruisers + a Wall basic (Hesco Bastion) in a line = Libertalia.", "noName": false },
    { "id": "tether", "no": 5, "name": "The Tether", "type": "structure", "A": 0, "D": 5, "cost": 3, "rarity": "uncommon", "who": "Mook", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "pirateship", "no": 6, "name": "Pirate Ship", "type": "unit", "A": 7, "D": 3, "cost": 4, "rarity": "rare", "who": "Mook", "road": null, "deckable": true, "tags": ["ship"], "fused": false, "text": "", "noName": false },
    { "id": "barrage", "no": 7, "name": "Cannon Barrage", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "Mook", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Knock out one enemy front card with D 3 or less.", "noName": false },
    { "id": "bloom", "no": 8, "name": "Queen Bloom", "type": "commander", "A": 2, "D": 6, "cost": null, "rarity": "commander", "who": "Mush", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: CANOPY: your rings cannot go dark until your next turn.", "noName": false },
    { "id": "toadstool", "no": 9, "name": "Toadstool Guard", "type": "unit", "A": 3, "D": 4, "cost": 2, "rarity": "common", "who": "Mush", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Combo: with The Beat-Up Frigate + a Soldier basic (Gallowglass) in a line = The Misadventure.", "noName": false },
    { "id": "fighters", "no": 10, "name": "Mushroom Fighters", "type": "unit", "A": 3, "D": 2, "cost": 1, "rarity": "common", "who": "Mush", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "turrets", "no": 11, "name": "Two-Nosed Turrets", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "common", "who": "Mush", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack. Combo: with Harriet + a Wall basic (Hesco Bastion) in a line = Dilmun.", "noName": false },
    { "id": "slugs", "no": 12, "name": "Silk Slugs", "type": "structure", "A": 0, "D": 2, "cost": 2, "rarity": "common", "who": "Mush", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "pyramid", "no": 13, "name": "Pirámide del Adivino", "type": "structure", "A": 0, "D": 4, "cost": 4, "rarity": "uncommon", "who": "Mush", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "warship", "no": 14, "name": "Bloom's Warship", "type": "unit", "A": 5, "D": 5, "cost": 4, "rarity": "uncommon", "who": "Mush", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "lichen", "no": 15, "name": "Spreading Lichen", "type": "action", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "Mush", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Relight one dark ring, yours or a team-mate's.", "noName": false },
    { "id": "arch", "no": 16, "name": "Joanna Arch", "type": "commander", "A": 3, "D": 4, "cost": null, "rarity": "commander", "who": "Finley", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: AUDIT: one enemy ring per Army of Auditors on your grid (max 3), past the grid.", "noName": false },
    { "id": "protectors", "no": 17, "name": "Pocket Protectors", "type": "unit", "A": 2, "D": 1, "cost": 1, "rarity": "common", "who": "Finley", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "auditors", "no": 18, "name": "Army of Auditors", "type": "unit", "A": 2, "D": 4, "cost": 2, "rarity": "common", "who": "Finley", "road": null, "deckable": true, "tags": ["auditor"], "fused": false, "text": "Combo: with Pius V's Space Frigate + a Wall basic (Hesco Bastion) in a line = Palais des Papes.", "noName": false },
    { "id": "station", "no": 19, "name": "Arch's Battle Station", "type": "unit", "A": 5, "D": 7, "cost": 5, "rarity": "rare", "who": "Finley", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "takeover", "no": 20, "name": "Hostile Takeover", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "Finley", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Put out one enemy's ECONOMY ring, past the grid.", "noName": false },
    { "id": "slipper", "no": 21, "name": "The Sapphire Slipper", "type": "structure", "A": 0, "D": 2, "cost": 2, "rarity": "common", "who": "Finley", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "doria", "no": 22, "name": "Giovanni Andrea Doria", "type": "commander", "A": 3, "D": 5, "cost": null, "rarity": "commander", "who": "Bronconius", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: HOLY LEAGUE: your attackers get +2 A this turn.", "noName": false },
    { "id": "fleet", "no": 23, "name": "Doria's Fleet", "type": "unit", "A": 4, "D": 9, "cost": 5, "rarity": "rare", "who": "Bronconius", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "pius", "no": 24, "name": "Pope Pius V", "type": "unit", "A": 0, "D": 4, "cost": 4, "rarity": "rare", "who": "Bronconius", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Papal Smite: after a turn on the grid, put out any one enemy ring.", "noName": false },
    { "id": "pfrigate", "no": 25, "name": "Pius V's Space Frigate", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "Bronconius", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Combo: with Army of Auditors + a Wall basic (Hesco Bastion) in a line = Palais des Papes.", "noName": false },
    { "id": "firstmate", "no": 26, "name": "Doria's First Mate", "type": "unit", "A": 2, "D": 2, "cost": 1, "rarity": "common", "who": "Bronconius", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "pollen", "no": 27, "name": "The Pollen", "type": "action", "A": null, "D": null, "cost": 5, "rarity": "rare", "who": "Bronconius", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Put out one enemy ring, past the grid.", "noName": false },
    { "id": "tithe", "no": 28, "name": "Tithe", "type": "action", "A": null, "D": null, "cost": 0, "rarity": "uncommon", "who": "Bronconius", "road": null, "deckable": true, "tags": [], "fused": false, "text": "+3 ECON this turn.", "noName": false },
    { "id": "gold", "no": 29, "name": "Smugglers Gold", "type": "action", "A": null, "D": null, "cost": 0, "rarity": "uncommon", "who": "Bronconius", "road": null, "deckable": true, "tags": [], "fused": false, "text": "+2 ECON this turn.", "noName": false },
    { "id": "titania", "no": 30, "name": "Titania", "type": "commander", "A": 4, "D": 3, "cost": null, "rarity": "commander", "who": "Rose", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: MOOD: PINK: your cards cannot be attacked until your next turn.", "noName": false },
    { "id": "geconian", "no": 31, "name": "Geconian Fleet", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "uncommon", "who": "Rose", "road": null, "deckable": true, "tags": ["science"], "fused": false, "text": "Combo: with Pfeilstorch + a Grunt basic (Kern) in a line = Uraniborg.", "noName": false },
    { "id": "speedster", "no": 32, "name": "Fuchsia Speedster", "type": "unit", "A": 5, "D": 2, "cost": 3, "rarity": "uncommon", "who": "Rose", "road": null, "deckable": true, "tags": ["science"], "fused": false, "text": "", "noName": false },
    { "id": "balistrai", "no": 33, "name": "Balistrai Corporation", "type": "structure", "A": 0, "D": 3, "cost": 3, "rarity": "uncommon", "who": "Rose", "road": null, "deckable": true, "tags": ["science"], "fused": false, "text": "Blocks a lane; does not attack. Pays +1 ECON at the start of your turn.", "noName": false },
    { "id": "capone", "no": 34, "name": "Flip Capone", "type": "commander", "A": 3, "D": 4, "cost": null, "rarity": "commander", "who": "Gil", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: PARLAY: one enemy cannot attack you until your next turn.", "noName": false },
    { "id": "cruisers", "no": 35, "name": "Rat Cruisers", "type": "unit", "A": 2, "D": 2, "cost": 1, "rarity": "common", "who": "Gil", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Combo: with Barbarossa's Crew + a Wall basic (Hesco Bastion) in a line = Libertalia.", "noName": false },
    { "id": "ratking", "no": 36, "name": "The Rat King", "type": "unit", "A": 5, "D": 7, "cost": 6, "rarity": "rare", "who": "Gil", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "reinforce", "no": 37, "name": "Gil's reinforcements", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "Gil", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Combo: with Gibus + a Grunt basic (Kern) in a line = Hamelin.", "noName": false },
    { "id": "lucy", "no": 38, "name": "LUCY", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "uncommon", "who": "Rose", "road": null, "deckable": true, "tags": ["grav"], "fused": false, "text": "Blocks a lane; does not attack. LUCY + IKAROS + GW150914 in a line fuse into THE GRAV DRIVE.", "noName": false },
    { "id": "ikaros", "no": 39, "name": "IKAROS", "type": "structure", "A": 0, "D": 1, "cost": 2, "rarity": "uncommon", "who": "Rose", "road": null, "deckable": true, "tags": ["grav"], "fused": false, "text": "Blocks a lane; does not attack. LUCY + IKAROS + GW150914 in a line fuse into THE GRAV DRIVE.", "noName": false },
    { "id": "gw150914", "no": 40, "name": "GW150914", "type": "structure", "A": 0, "D": 2, "cost": 2, "rarity": "uncommon", "who": "Rose", "road": null, "deckable": true, "tags": ["grav"], "fused": false, "text": "Blocks a lane; does not attack. LUCY + IKAROS + GW150914 in a line fuse into THE GRAV DRIVE.", "noName": false },
    { "id": "gravdrive", "no": 41, "name": "THE GRAV DRIVE", "type": "unit", "A": 7, "D": 7, "cost": 0, "rarity": "rare", "who": "Rose", "road": null, "deckable": true, "tags": ["anylane"], "fused": false, "text": "Reach: may attack any lane of any enemy.", "noName": false },
    { "id": "burrow", "no": 42, "name": "BURROW", "type": "trap", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "The Fhat", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Set face down on a square. It flips when it is attacked: what attacked falls in.", "noName": false },
    { "id": "brumation", "no": 43, "name": "Brumation", "type": "trap", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "Tortimer", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Set face down on a square. It flips when one of your rings would go dark: the ring stays lit and the attacker's front cards freeze for a turn.", "noName": false },
    { "id": "pasttrap", "no": 44, "name": "THE HARBOUR BOOM", "type": "trap", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Set face down on a square. It flips when a move goes past your grid (AUDIT, BROADSIDE, The Pollen, Hostile Takeover, PAPAL SMITE): the move is stopped.", "noName": false },
    { "id": "siege", "no": 45, "name": "WARWOLF", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Knock out one enemy front card with D 6 or more.", "noName": false },
    { "id": "part", "no": 46, "name": "The Writer", "type": "structure", "A": 0, "D": 3, "cost": 1, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "core", "no": 47, "name": "Antikythera", "type": "structure", "A": 0, "D": 5, "cost": 4, "rarity": "rare", "who": "the library", "road": null, "deckable": true, "tags": ["core", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "rabbit", "no": 48, "name": "Rabbit", "type": "commander", "A": 2, "D": 4, "cost": null, "rarity": "commander", "who": "The Fhat", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: MULTIPLY: one of your cards becomes one in every empty square of its row (the copies cannot attack this turn).", "noName": false },
    { "id": "jackrabbit", "no": 49, "name": "Jackrabbit", "type": "unit", "A": 2, "D": 1, "cost": 2, "rarity": "uncommon", "who": "The Fhat", "road": null, "deckable": true, "tags": ["runner"], "fused": false, "text": "Runner: may attack any empty enemy lane.", "noName": false },
    { "id": "hatunit", "no": 50, "name": "Gibus", "type": "unit", "A": 2, "D": 3, "cost": 2, "rarity": "common", "who": "The Fhat", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Combo: with Gil's reinforcements + a Grunt basic (Kern) in a line = Hamelin.", "noName": false },
    { "id": "librarycard", "no": 51, "name": "The library card", "type": "commander", "A": 0, "D": 6, "cost": null, "rarity": "commander", "who": "Tortimer", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: no big move.", "noName": false },
    { "id": "shell", "no": 52, "name": "Shell", "type": "unit", "A": 2, "D": 9, "cost": 4, "rarity": "rare", "who": "Tortimer", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "tortunit", "no": 53, "name": "Harriet", "type": "unit", "A": 4, "D": 4, "cost": 3, "rarity": "uncommon", "who": "Tortimer", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Combo: with Two-Nosed Turrets + a Wall basic (Hesco Bastion) in a line = Dilmun.", "noName": false },
    { "id": "spring", "no": 54, "name": "Spring", "type": "action", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "Tortimer", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Up to two of your own dark rings relight.", "noName": false },
    { "id": "tortB", "no": 55, "name": "Tu'i Malila", "type": "unit", "A": 2, "D": 4, "cost": 2, "rarity": "common", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "leocmd", "no": 56, "name": "Leo's commander (face down)", "type": "commander", "A": 3, "D": 4, "cost": null, "rarity": "commander", "who": "Leo", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: no big move.", "noName": false },
    { "id": "absorb", "no": 57, "name": "ABSORB", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "Leo", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Your rings cannot go dark until your next turn.", "noName": false },
    { "id": "snooze", "no": 58, "name": "SNOOZE +5", "type": "action", "A": null, "D": null, "cost": 5, "rarity": "rare", "who": "Leo", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Up to five of your own dark rings relight.", "noName": false },
    { "id": "smash", "no": 59, "name": "SMASH", "type": "action", "A": null, "D": null, "cost": 5, "rarity": "rare", "who": "Leo", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Two rings of one enemy go dark, past the grid.", "noName": false },
    { "id": "leoA", "no": 60, "name": "One Eye Open", "type": "unit", "A": 4, "D": 4, "cost": 3, "rarity": "uncommon", "who": "Leo", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "leoB", "no": 61, "name": "Pfeilstorch", "type": "unit", "A": 3, "D": 4, "cost": 2, "rarity": "common", "who": "Leo", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Combo: with Geconian Fleet + a Grunt basic (Kern) in a line = Uraniborg.", "noName": false },
    { "id": "portroyal", "no": 62, "name": "Port Royal", "type": "structure", "A": 0, "D": 7, "cost": null, "rarity": "rare", "who": "Mook", "road": null, "deckable": false, "tags": [], "fused": true, "text": "Blocks a lane; does not attack. Pays +3 ECON at the start of your turn. Made, not played: Pirate Cruiser + Rum Distillery + The Tether in a line fuse into it.", "noName": false },
    { "id": "archcity", "no": 63, "name": "Arcosanti", "type": "structure", "A": 0, "D": 8, "cost": null, "rarity": "rare", "who": "Finley", "road": null, "deckable": false, "tags": ["auditor"], "fused": true, "text": "Blocks a lane; does not attack. Pays +4 ECON at the start of your turn. Made, not played: Army of Auditors + The Sapphire Slipper + Arch's Battle Station in a line fuse into it.", "noName": false },
    { "id": "lab", "no": 64, "name": "Biosphere 2", "type": "structure", "A": 0, "D": 5, "cost": null, "rarity": "rare", "who": "Rose", "road": null, "deckable": false, "tags": ["science", "lab"], "fused": true, "text": "Blocks a lane; does not attack. You draw one more card a turn. Made, not played: Balistrai Corporation + Geconian Fleet + Fuchsia Speedster in a line fuse into it.", "noName": false },
    { "id": "envoy", "no": 65, "name": "Twelve Years' Truce", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "Finley", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Seal a treaty with one rival: a PEACE PACT, they cannot attack your cards (they can pay to tear it up, or hurt you past the grid).", "noName": false },
    { "id": "sigil", "no": 66, "name": "The Sigil of the Holy Order", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "Bronconius", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Put out one enemy's RELIGION ring, past the grid.", "noName": false },
    { "id": "cruiser", "no": 67, "name": "Pirate Cruiser", "type": "unit", "A": 3, "D": 2, "cost": 3, "rarity": "uncommon", "who": "Mook", "road": null, "deckable": true, "tags": ["ship", "anylane"], "fused": false, "text": "Reach: may attack any lane of any enemy.", "noName": false },
    { "id": "distillery", "no": 68, "name": "Rum Distillery", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "uncommon", "who": "Mook", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack. Pays +1 ECON at the start of your turn.", "noName": false },
    { "id": "marvin", "no": 69, "name": "Marvin's Inquisition", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "Mook", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "mycelium", "no": 70, "name": "Armillaria", "type": "structure", "A": 0, "D": 2, "cost": 1, "rarity": "uncommon", "who": "Mush", "road": null, "deckable": true, "tags": ["wild"], "fused": false, "text": "Blocks a lane; does not attack. Wild: in a combo line it stands in for any ONE missing card.", "noName": false },
    { "id": "misadventure", "no": 71, "name": "The Misadventure", "type": "unit", "A": 6, "D": 6, "cost": null, "rarity": "rare", "who": "Mook & Mush", "road": null, "deckable": false, "tags": ["ship", "anylane"], "fused": true, "text": "Reach: may attack any lane of any enemy. Made, not played: The Beat-Up Frigate + Toadstool Guard + a Soldier basic (Gallowglass) in a line fuse into it.", "noName": false },
    { "id": "libertalia", "no": 72, "name": "Libertalia", "type": "structure", "A": 0, "D": 7, "cost": null, "rarity": "rare", "who": "Mook & Gil", "road": null, "deckable": false, "tags": [], "fused": true, "text": "Blocks a lane; does not attack. Pays +2 ECON at the start of your turn. Made, not played: Barbarossa's Crew + Rat Cruisers + a Wall basic (Hesco Bastion) in a line fuse into it.", "noName": false },
    { "id": "dilmun", "no": 73, "name": "Dilmun", "type": "structure", "A": 0, "D": 7, "cost": null, "rarity": "rare", "who": "Mush & Tortimer", "road": null, "deckable": false, "tags": [], "fused": true, "text": "Blocks a lane; does not attack. Made, not played: Two-Nosed Turrets + Harriet + a Wall basic (Hesco Bastion) in a line fuse into it.", "noName": false },
    { "id": "uraniborg", "no": 74, "name": "Uraniborg", "type": "structure", "A": 0, "D": 5, "cost": null, "rarity": "rare", "who": "Rose & Leo", "road": null, "deckable": false, "tags": ["science", "lab"], "fused": true, "text": "Blocks a lane; does not attack. You draw one more card a turn. Made, not played: Geconian Fleet + Pfeilstorch + a Grunt basic (Kern) in a line fuse into it.", "noName": false },
    { "id": "palais", "no": 75, "name": "Palais des Papes", "type": "structure", "A": 0, "D": 7, "cost": null, "rarity": "rare", "who": "Bronconius & Finley", "road": null, "deckable": false, "tags": [], "fused": true, "text": "Blocks a lane; does not attack. Papal Smite: after a turn on the grid, put out any one enemy ring. Made, not played: Pius V's Space Frigate + Army of Auditors + a Wall basic (Hesco Bastion) in a line fuse into it.", "noName": false },
    { "id": "caracole", "no": 76, "name": "Caracole", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "the Industry road", "road": "industry", "deckable": true, "tags": ["flank"], "fused": false, "text": "FLANK: may attack the lane next to its own.", "noName": false },
    { "id": "hwacha", "no": 77, "name": "Hwacha", "type": "unit", "A": 3, "D": 2, "cost": 3, "rarity": "uncommon", "who": "the Industry road", "road": "industry", "deckable": true, "tags": ["volley"], "fused": false, "text": "VOLLEY: fires from any row, straight across its lane.", "noName": false },
    { "id": "corvus", "no": 78, "name": "Corvus", "type": "unit", "A": 4, "D": 3, "cost": 3, "rarity": "uncommon", "who": "the Industry road", "road": "industry", "deckable": true, "tags": ["pierce", "ship"], "fused": false, "text": "PIERCE: may hit the card BEHIND the front one.", "noName": false },
    { "id": "vittles", "no": 79, "name": "Operation Vittles", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "the Economy road", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "You or a team-mate gains 3 ECON.", "noName": false },
    { "id": "testudo", "no": 80, "name": "Testudo", "type": "action", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "the Food road", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "You or a team-mate: rings cannot go dark until that planet's next turn.", "noName": false },
    { "id": "varangian", "no": 81, "name": "Varangian Guard", "type": "unit", "A": 4, "D": 4, "cost": 3, "rarity": "uncommon", "who": "the Politics road", "road": "politics", "deckable": true, "tags": ["ally"], "fused": false, "text": "ALLY: may be played on a team-mate's empty square, to fight for them.", "noName": false },
    { "id": "carroccio", "no": 82, "name": "Carroccio", "type": "structure", "A": 0, "D": 4, "cost": 2, "rarity": "common", "who": "the Industry road", "road": "industry", "deckable": true, "tags": ["banner"], "fused": false, "text": "Blocks a lane; does not attack. BANNER: your units and your team-mates' units in this lane get +1 A.", "noName": false },
    { "id": "arsenale", "no": 83, "name": "Arsenale", "type": "structure", "A": 0, "D": 3, "cost": 3, "rarity": "uncommon", "who": "the Industry road", "road": "industry", "deckable": true, "tags": ["forge"], "fused": false, "text": "Blocks a lane; does not attack. Start of your turn: an Arsenalotto (A 2 D 2) appears on an empty square next to it.", "noName": false },
    { "id": "arsenalotto", "no": 84, "name": "Arsenalotto", "type": "unit", "A": 2, "D": 2, "cost": 0, "rarity": "token", "who": "the library", "road": null, "deckable": false, "tags": ["token"], "fused": false, "text": "A token: made on the table, never in a deck.", "noName": false },
    { "id": "palaestra", "no": 85, "name": "Palaestra", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "common", "who": "the Science road", "road": "science", "deckable": true, "tags": ["nurture"], "fused": false, "text": "Blocks a lane; does not attack. TRAIN: start of your turn, one unit next to it gets +1 A and +1 D (up to +3).", "noName": false },
    { "id": "fondaco", "no": 86, "name": "Fondaco", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "uncommon", "who": "the Economy road", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack. Pays +1 ECON at the start of your turn. Its income grows by 1 each turn it stands (up to +2).", "noName": false },
    { "id": "kontor", "no": 87, "name": "Kontor", "type": "structure", "A": 0, "D": 3, "cost": 3, "rarity": "uncommon", "who": "the Economy road", "road": "economy", "deckable": true, "tags": ["kontor"], "fused": false, "text": "Blocks a lane; does not attack. While it stands, your units cost 1 less (never below 1).", "noName": false },
    { "id": "replicator", "no": 88, "name": "Clanking Replicator", "type": "structure", "A": 0, "D": 4, "cost": 3, "rarity": "uncommon", "who": "the Science road", "road": "science", "deckable": true, "tags": ["part", "science", "forge"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win. Start of your turn: a Cog (A 0 D 3) appears on an empty square next to it.", "noName": false },
    { "id": "cog", "no": 89, "name": "Cog", "type": "structure", "A": 0, "D": 3, "cost": 0, "rarity": "token", "who": "the library", "road": null, "deckable": false, "tags": ["part", "science", "token"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win. A token: made on the table, never in a deck.", "noName": false },
    { "id": "burgage", "no": 90, "name": "Burgage", "type": "structure", "A": 0, "D": 4, "cost": 2, "rarity": "common", "who": "the Population road", "road": "pop", "deckable": true, "tags": ["forge", "crowd"], "fused": false, "text": "Blocks a lane; does not attack. Start of your turn, Population lit: a Cottar (A 1 D 3) appears on an empty square next to it. Counts in your crowd.", "noName": false },
    { "id": "cottar", "no": 91, "name": "Cottar", "type": "unit", "A": 1, "D": 3, "cost": 0, "rarity": "token", "who": "the library", "road": null, "deckable": false, "tags": ["token", "crowd"], "fused": false, "text": "A token: made on the table, never in a deck.", "noName": false },
    { "id": "damascus", "no": 92, "name": "Road to Damascus", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "the Religion road", "road": "religion", "deckable": true, "tags": [], "fused": false, "text": "CONVERT: an enemy front unit with low D leaves their grid and joins yours.", "noName": false },
    { "id": "reliquary", "no": 93, "name": "Reliquary", "type": "structure", "A": 0, "D": 4, "cost": 2, "rarity": "common", "who": "the Religion road", "road": "religion", "deckable": true, "tags": ["faith"], "fused": false, "text": "Blocks a lane; does not attack. FAITH +1: you can convert bigger units.", "noName": false },
    { "id": "hamelin", "no": 94, "name": "Hamelin", "type": "unit", "A": 5, "D": 4, "cost": null, "rarity": "rare", "who": "The Fhat & Gil", "road": null, "deckable": false, "tags": ["runner"], "fused": true, "text": "Runner: may attack any empty enemy lane. Made, not played: Gibus + Gil's reinforcements + a Grunt basic (Kern) in a line fuse into it.", "noName": false },
    { "id": "runBank", "no": 95, "name": "Run on the Bank", "type": "action", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "A rival loses half their ECON.", "noName": false },
    { "id": "brkSci", "no": 96, "name": "Ned Ludd's Hammer", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Puts out a rival's Science ring, past the grid.", "noName": false },
    { "id": "brkFood", "no": 97, "name": "Locust Swarm", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Puts out a rival's Food ring, past the grid.", "noName": false },
    { "id": "brkPop", "no": 98, "name": "The Pied Piper", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Puts out a rival's Population ring, past the grid.", "noName": false },
    { "id": "brkPol", "no": 99, "name": "Gunpowder Plot", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Puts out a rival's Politics ring, past the grid.", "noName": false },
    { "id": "granary", "no": 100, "name": "Granary", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "uncommon", "who": "the Food road", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack. Pays +1 ECON a turn, +1 per 2 harvests reaped (max 3), while your Food ring is lit.", "noName": false },
    { "id": "guildhall", "no": 101, "name": "Guild Hall", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "uncommon", "who": "the Population road", "road": "pop", "deckable": true, "tags": ["crowd"], "fused": false, "text": "Blocks a lane; does not attack. Pays +1 ECON a turn per 2 crowd on your grid (max 3), while your Population ring is lit. Counts in your crowd.", "noName": false },
    { "id": "patent", "no": 102, "name": "Patent Office", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "uncommon", "who": "the Science road", "road": "science", "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. Pays +1 ECON a turn per 3 machine pieces on your grid (max 3), while your Science ring is lit. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "kInd_brute", "no": 103, "name": "Carronade", "type": "unit", "A": 4, "D": 4, "cost": 3, "rarity": "uncommon", "who": "the Industry road", "road": "industry", "deckable": true, "tags": ["ship"], "fused": false, "text": "", "noName": false },
    { "id": "kInd_runner", "no": 104, "name": "Chasqui", "type": "unit", "A": 2, "D": 2, "cost": 2, "rarity": "uncommon", "who": "the Industry road", "road": "industry", "deckable": true, "tags": ["runner"], "fused": false, "text": "Runner: may attack any empty enemy lane.", "noName": false },
    { "id": "kInd_barrage", "no": 105, "name": "Congreve Rocket", "type": "action", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "the Industry road", "road": "industry", "deckable": true, "tags": [], "fused": false, "text": "Knock out one enemy front card with D 3 or less.", "noName": false },
    { "id": "kEco_market", "no": 106, "name": "Tianguis", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "uncommon", "who": "the Economy road", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack. Pays +1 ECON at the start of your turn.", "noName": false },
    { "id": "kEco_banker", "no": 107, "name": "Hawaladar", "type": "unit", "A": 2, "D": 4, "cost": 2, "rarity": "common", "who": "the Economy road", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "kEco_takeover", "no": 108, "name": "Mississippi Bubble", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "the Economy road", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "Put out one enemy's ECONOMY ring, past the grid.", "noName": false },
    { "id": "kSci_part", "no": 109, "name": "Escapement", "type": "structure", "A": 0, "D": 3, "cost": 1, "rarity": "uncommon", "who": "the Science road", "road": "science", "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "kSci_core", "no": 110, "name": "Strasbourg Clock", "type": "structure", "A": 0, "D": 5, "cost": 4, "rarity": "rare", "who": "the Science road", "road": "science", "deckable": true, "tags": ["core", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "kSci_scientist", "no": 111, "name": "Ulugh Beg", "type": "unit", "A": 3, "D": 2, "cost": 2, "rarity": "uncommon", "who": "the Science road", "road": "science", "deckable": true, "tags": ["science"], "fused": false, "text": "", "noName": false },
    { "id": "kFood_farm", "no": 112, "name": "Chinampa", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "common", "who": "the Food road", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "kFood_harvester", "no": 113, "name": "Gleaner", "type": "unit", "A": 2, "D": 3, "cost": 2, "rarity": "common", "who": "the Food road", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "kFood_seed", "no": 114, "name": "Seed Ball", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "the Food road", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "Your FOOD ring relights (only Food: a harvest card, not a heal).", "noName": false },
    { "id": "kPop_villager", "no": 115, "name": "Crofter", "type": "unit", "A": 1, "D": 2, "cost": 1, "rarity": "common", "who": "the Population road", "road": "pop", "deckable": true, "tags": ["crowd"], "fused": false, "text": "", "noName": false },
    { "id": "kPop_guard", "no": 116, "name": "Hayward", "type": "unit", "A": 2, "D": 3, "cost": 2, "rarity": "common", "who": "the Population road", "road": "pop", "deckable": true, "tags": ["crowd"], "fused": false, "text": "", "noName": false },
    { "id": "kPol_envoy", "no": 117, "name": "Missus Dominicus", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "the Politics road", "road": "politics", "deckable": true, "tags": [], "fused": false, "text": "Seal a treaty with one rival: a PEACE PACT, they cannot attack your cards (they can pay to tear it up, or hurt you past the grid).", "noName": false },
    { "id": "kPol_diplomat", "no": 118, "name": "Dragoman", "type": "unit", "A": 2, "D": 4, "cost": 2, "rarity": "common", "who": "the Politics road", "road": "politics", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "kRel_sigil", "no": 119, "name": "Sator Square", "type": "action", "A": null, "D": null, "cost": 3, "rarity": "uncommon", "who": "the Religion road", "road": "religion", "deckable": true, "tags": [], "fused": false, "text": "Put out one enemy's RELIGION ring, past the grid.", "noName": false },
    { "id": "kRel_preacher", "no": 120, "name": "Boy Bishop", "type": "unit", "A": 0, "D": 4, "cost": 4, "rarity": "rare", "who": "the Religion road", "road": "religion", "deckable": true, "tags": ["faith"], "fused": false, "text": "Papal Smite: after a turn on the grid, put out any one enemy ring. FAITH +1: you can convert bigger units.", "noName": false },
    { "id": "kRel_acolyte", "no": 121, "name": "Thurifer", "type": "unit", "A": 2, "D": 4, "cost": 2, "rarity": "common", "who": "the Religion road", "road": "religion", "deckable": true, "tags": ["faith"], "fused": false, "text": "FAITH +1: you can convert bigger units.", "noName": false },
    { "id": "kRel_revival", "no": 122, "name": "Tent Revival", "type": "action", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "the Religion road", "road": "religion", "deckable": true, "tags": [], "fused": false, "text": "Relight one dark ring, yours or a team-mate's.", "noName": false },
    { "id": "ft_foreman", "no": 123, "name": "Bench Foreman", "type": "commander", "A": 3, "D": 4, "cost": null, "rarity": "commander", "who": "Kip", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: no big move.", "noName": false },
    { "id": "ft_core", "no": 124, "name": "Lantern Core", "type": "structure", "A": 0, "D": 5, "cost": 4, "rarity": "rare", "who": "Kip", "road": "science", "deckable": true, "tags": ["core", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "ft_hinge", "no": 125, "name": "Hinge Section", "type": "structure", "A": 0, "D": 3, "cost": 1, "rarity": "uncommon", "who": "Kip", "road": "science", "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "ft_brace", "no": 126, "name": "Brace Section", "type": "structure", "A": 0, "D": 3, "cost": 1, "rarity": "uncommon", "who": "Kip", "road": "science", "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "ft_weight", "no": 127, "name": "Counterweight Section", "type": "structure", "A": 0, "D": 3, "cost": 1, "rarity": "uncommon", "who": "Kip", "road": "science", "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "ft_drum", "no": 128, "name": "Pinned Drum", "type": "structure", "A": 0, "D": 3, "cost": 1, "rarity": "uncommon", "who": "Kip", "road": "science", "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "ft_runner", "no": 129, "name": "Bench Runner", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "Kip", "road": "science", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "ft_hingeMis", "no": 130, "name": "Hinge Section (misprint)", "type": "structure", "A": 0, "D": 3, "cost": 1, "rarity": "rare", "who": "Kip", "road": "science", "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false },
    { "id": "ft_keeper", "no": 131, "name": "Waykeeper", "type": "commander", "A": 3, "D": 4, "cost": null, "rarity": "commander", "who": "Lo", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: no big move.", "noName": false },
    { "id": "ft_ink", "no": 132, "name": "Inkpot Envoy", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "Lo", "road": "politics", "deckable": true, "tags": [], "fused": false, "text": "Seal a treaty with one rival: a PEACE PACT, they cannot attack your cards (they can pay to tear it up, or hurt you past the grid).", "noName": false },
    { "id": "ft_tally", "no": 133, "name": "Split Tally Envoy", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "Lo", "road": "politics", "deckable": true, "tags": [], "fused": false, "text": "Seal a treaty with one rival: a PEACE PACT, they cannot attack your cards (they can pay to tear it up, or hurt you past the grid).", "noName": false },
    { "id": "ft_walker", "no": 134, "name": "Slate Walker", "type": "unit", "A": 4, "D": 4, "cost": 3, "rarity": "uncommon", "who": "Lo", "road": "politics", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "ft_wall", "no": 135, "name": "Switchback Wall", "type": "structure", "A": 0, "D": 4, "cost": 2, "rarity": "common", "who": "Lo", "road": "politics", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "ft_marker", "no": 136, "name": "Marker Crew", "type": "unit", "A": 2, "D": 4, "cost": 2, "rarity": "common", "who": "Lo", "road": "politics", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "ft_watch", "no": 137, "name": "Road Watch", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "Lo", "road": "politics", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "ft_caller", "no": 138, "name": "Stage Caller", "type": "commander", "A": 3, "D": 4, "cost": null, "rarity": "commander", "who": "Venn", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: no big move.", "noName": false },
    { "id": "ft_chorus", "no": 139, "name": "Balcony Chorus", "type": "unit", "A": 1, "D": 2, "cost": 1, "rarity": "common", "who": "Venn", "road": "pop", "deckable": true, "tags": ["crowd"], "fused": false, "text": "", "noName": false },
    { "id": "ft_foot", "no": 140, "name": "Footlight Crew", "type": "unit", "A": 2, "D": 2, "cost": 1, "rarity": "common", "who": "Venn", "road": "pop", "deckable": true, "tags": ["crowd"], "fused": false, "text": "", "noName": false },
    { "id": "ft_usher", "no": 141, "name": "Quiet Usher", "type": "unit", "A": 2, "D": 3, "cost": 2, "rarity": "common", "who": "Venn", "road": "pop", "deckable": true, "tags": ["crowd"], "fused": false, "text": "", "noName": false },
    { "id": "ft_ladder", "no": 142, "name": "Ladder Hands", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "Venn", "road": "pop", "deckable": true, "tags": ["crowd"], "fused": false, "text": "", "noName": false },
    { "id": "ft_keep", "no": 143, "name": "Storekeeper", "type": "commander", "A": 3, "D": 4, "cost": null, "rarity": "commander", "who": "Sill", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: no big move.", "noName": false },
    { "id": "ft_stall", "no": 144, "name": "Secondhand Stall", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "uncommon", "who": "Sill", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack. Pays +1 ECON at the start of your turn.", "noName": false },
    { "id": "ft_cart", "no": 145, "name": "Yard Cart", "type": "unit", "A": 2, "D": 2, "cost": 1, "rarity": "common", "who": "Sill", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "ft_ledger", "no": 146, "name": "Ledger Hands", "type": "unit", "A": 2, "D": 4, "cost": 2, "rarity": "common", "who": "Sill", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "ft_stock", "no": 147, "name": "Stockroom Wall", "type": "structure", "A": 0, "D": 4, "cost": 2, "rarity": "common", "who": "Sill", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "ft_shift", "no": 148, "name": "End-of-Shift Crew", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "Sill", "road": "economy", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "ft_bed", "no": 149, "name": "Bedkeeper", "type": "commander", "A": 3, "D": 4, "cost": null, "rarity": "commander", "who": "Pell", "road": null, "deckable": false, "tags": [], "fused": false, "text": "Lose them and you are out. Big move, once a game: no big move.", "noName": false },
    { "id": "ft_reed", "no": 150, "name": "Reed Bed", "type": "structure", "A": 0, "D": 3, "cost": 2, "rarity": "common", "who": "Pell", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "ft_silt", "no": 151, "name": "Silt Seed", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "Pell", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "Your FOOD ring relights (only Food: a harvest card, not a heal).", "noName": false },
    { "id": "ft_mud", "no": 152, "name": "Mudbank Crew", "type": "unit", "A": 2, "D": 3, "cost": 2, "rarity": "common", "who": "Pell", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "ft_shade", "no": 153, "name": "Shade Stakes", "type": "structure", "A": 0, "D": 4, "cost": 2, "rarity": "common", "who": "Pell", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack.", "noName": false },
    { "id": "ft_bank", "no": 154, "name": "Bank Walkers", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "common", "who": "Pell", "road": "food", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "canary", "no": 155, "name": "Pit Canary", "type": "action", "A": null, "D": null, "cost": 1, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "Spring one enemy face-down card: it is turned over and lost, and does nothing.", "noName": false },
    { "id": "frost", "no": 156, "name": "Hard Frost", "type": "action", "A": null, "D": null, "cost": 2, "rarity": "uncommon", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "One enemy's dark rings stay dark until your next turn: no card and no growth relights them.", "noName": false },
    { "id": "billman", "no": 157, "name": "Billman", "type": "unit", "A": 4, "D": 2, "cost": 2, "rarity": "common", "who": "the library", "road": null, "deckable": true, "tags": [], "fused": false, "text": "", "noName": false },
    { "id": "beadle", "no": 158, "name": "Beadle", "type": "unit", "A": 2, "D": 4, "cost": 2, "rarity": "common", "who": "the Population road", "road": "pop", "deckable": true, "tags": ["crowd"], "fused": false, "text": "", "noName": false },
    { "id": "flywheel", "no": 159, "name": "Great Flywheel", "type": "structure", "A": 0, "D": 5, "cost": 2, "rarity": "uncommon", "who": "the Science road", "road": "science", "deckable": true, "tags": ["part", "science"], "fused": false, "text": "Blocks a lane; does not attack. The great machine: Core in the middle, Parts on the other eight squares, and you win.", "noName": false }];
exports.HALO_BASICS = [{ "id": "kInd_grunt", "no": null, "name": "Kern", "role": "Grunt", "type": "unit", "A": 2, "D": 2, "cost": 1, "rarity": "basic", "who": "every planet", "deckable": true, "tags": [], "fused": false, "text": "Combo: with Geconian Fleet + Pfeilstorch in a line = Uraniborg. Combo: with Gibus + Gil's reinforcements in a line = Hamelin.", "noName": false },
    { "id": "kInd_soldier", "no": null, "name": "Gallowglass", "role": "Soldier", "type": "unit", "A": 3, "D": 3, "cost": 2, "rarity": "basic", "who": "every planet", "deckable": true, "tags": [], "fused": false, "text": "Combo: with The Beat-Up Frigate + Toadstool Guard in a line = The Misadventure.", "noName": false },
    { "id": "kInd_wall", "no": null, "name": "Hesco Bastion", "role": "Wall", "type": "structure", "A": 0, "D": 4, "cost": 2, "rarity": "basic", "who": "every planet", "deckable": true, "tags": [], "fused": false, "text": "Blocks a lane; does not attack. Combo: with Barbarossa's Crew + Rat Cruisers in a line = Libertalia. Combo: with Two-Nosed Turrets + Harriet in a line = Dilmun. Combo: with Pius V's Space Frigate + Army of Auditors in a line = Palais des Papes.", "noName": false },
    { "id": "kInd_heavy", "no": null, "name": "Great Michael", "role": "Heavy", "type": "unit", "A": 5, "D": 5, "cost": 4, "rarity": "basic", "who": "every planet", "deckable": true, "tags": [], "fused": false, "text": "", "noName": false }];
exports.HALO_BOSSES = [{ "key": "fhat", "who": "The Fhat", "cmd": "rabbit", "tier": 1 }, { "key": "gil", "who": "Gil", "cmd": "capone", "tier": 1 }, { "key": "leo", "who": "Leo", "cmd": "leocmd", "tier": 2 }, { "key": "mook", "who": "Mook", "cmd": "barbarossa", "tier": 2 }, { "key": "mush", "who": "Mush", "cmd": "bloom", "tier": 2 }, { "key": "bronconius", "who": "Bronconius", "cmd": "doria", "tier": 2 }, { "key": "finley", "who": "Finley", "cmd": "arch", "tier": 3 }, { "key": "tortimer", "who": "Tortimer", "cmd": "librarycard", "tier": 3 }, { "key": "rose", "who": "Rose", "cmd": "titania", "tier": 3 }, { "key": "ftPell", "who": "Pell", "cmd": "ft_bed", "tier": 2, "show": "Faulty Tolerance" }, { "key": "ftLo", "who": "Lo", "cmd": "ft_keeper", "tier": 2, "show": "Faulty Tolerance" }, { "key": "ftVenn", "who": "Venn", "cmd": "ft_caller", "tier": 2, "show": "Faulty Tolerance" }, { "key": "ftSill", "who": "Sill", "cmd": "ft_keep", "tier": 3, "show": "Faulty Tolerance" }, { "key": "ftKip", "who": "Kip", "cmd": "ft_foreman", "tier": 3, "show": "Faulty Tolerance" }];
exports.HALO_COMBOS = [{ "makes": "misadventure", "parts": ["frigate", "toadstool", "kInd_soldier"] }, { "makes": "libertalia", "parts": ["crew", "cruisers", "kInd_wall"] }, { "makes": "dilmun", "parts": ["turrets", "tortunit", "kInd_wall"] }, { "makes": "uraniborg", "parts": ["geconian", "leoB", "kInd_grunt"] }, { "makes": "palais", "parts": ["pfrigate", "auditors", "kInd_wall"] }, { "makes": "hamelin", "parts": ["hatunit", "reinforce", "kInd_grunt"] }];
exports.HALO_STARTERS = { "industry": { "label": "Industry", "win": "Knock every rival planet dark.", "cmd": "barbarossa", "cards": ["kInd_brute", "kInd_brute", "caracole", "hwacha", "corvus", "carroccio", "arsenale"] }, "economy": { "label": "Economy", "win": "Bank ECON and buy the win.", "cmd": "rabbit", "cards": ["kEco_market", "kEco_banker", "kEco_banker", "fondaco", "kontor", "vittles", "kEco_takeover"] }, "science": { "label": "Science", "win": "Build the great machine: a Core in the middle, Parts all round.", "cmd": "titania", "cards": ["kSci_core", "replicator", "replicator", "kSci_part", "kSci_part", "kSci_part", "kSci_scientist", "patent", "patent"] }, "food": { "label": "Food", "win": "Grow your rings back, turn after turn: the harvest.", "cmd": "bloom", "cards": ["kFood_farm", "kFood_farm", "kFood_harvester", "kFood_seed", "kFood_seed", "testudo", "palaestra", "granary", "granary"] }, "pop": { "label": "Population", "win": "Build villages that grow your crowd; fill all nine squares and hold.", "cmd": "capone", "cards": ["burgage", "burgage", "burgage", "kPop_villager", "kPop_villager", "kPop_guard", "arsenale", "guildhall", "guildhall"] }, "religion": { "label": "Religion", "win": "Convert their units to your side; hold two and win.", "cmd": "doria", "cards": ["damascus", "damascus", "reliquary", "reliquary", "kRel_acolyte", "kRel_preacher", "kRel_sigil"] }, "politics": { "label": "Politics", "win": "Make peace pacts with your rivals; hold them and win.", "cmd": "arch", "cards": ["kPol_envoy", "kPol_envoy", "kPol_envoy", "kPol_diplomat", "kPol_diplomat", "varangian", "testudo"] } };
exports.HALO_BREAKERS = { "economy": "runBank", "science": "brkSci", "food": "brkFood", "pop": "brkPop", "religion": "kRel_sigil", "politics": "brkPol" };

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadHaloArt = loadHaloArt;
exports.useHaloArt = useHaloArt;
exports.artCard = artCard;
exports.whenDrawn = whenDrawn;
exports.mountCard = mountCard;
// The illustrated HALO card faces: .geo/halo/card-art (halo-cards.js + halo-card-data.js), copied to public/halo/cards/.
// Loaded once, on first use. Until they load (or if they fail) the site shows its plain placeholder face.
const react_1 = require("react");
const base = `${"/"}halo/cards/`;
let loading = null;
const ready = () => typeof window !== "undefined" && !!window.HaloCards && !!window.HALO_CARD_DATA;
function addScript(src) {
    return new Promise((res, rej) => {
        const s = document.createElement("script");
        s.src = src;
        s.async = false;
        s.onload = res;
        s.onerror = rej;
        document.head.appendChild(s);
    });
}
function loadHaloArt() {
    if (ready())
        return Promise.resolve(true);
    if (!loading)
        loading = addScript(base + "halo-card-data.js").then(() => addScript(base + "halo-cards.js")).then(ready).catch(() => false);
    return loading;
}
// true once the renderer is in the page
function useHaloArt() {
    const [ok, setOk] = (0, react_1.useState)(ready);
    (0, react_1.useEffect)(() => { if (!ok)
        loadHaloArt().then((v) => v && setOk(true)); }, [ok]);
    return ok;
}
let byId = null;
function artCard(id) {
    if (!ready())
        return null;
    if (!byId)
        byId = Object.fromEntries(window.HALO_CARD_DATA.cards.map((c) => [c.id, c]));
    return byId[id] || null;
}
// the site's finishes → the renderer's: laminate (packs' commons and uncommons), lenticular (the hit), first (First Edition)
const FINISH = { laminate: "laminate", lenticular: "lenticular", first: "first", basic: "plain" };
// Cards are drawn once to a canvas (cached per card and finish) and copied into the page: no image encoding.
// Drawing takes ~20–120 ms a card, so new ones are drawn a few per animation frame and the page never freezes.
const cache = {}, queue = [];
let pumping = false;
function pump() {
    const t = performance.now();
    while (queue.length && performance.now() - t < 20) {
        const job = queue.shift();
        if (job.dead)
            continue;
        if (!(job.key in cache)) {
            try {
                cache[job.key] = job.make();
            }
            catch {
                cache[job.key] = null;
            }
        }
        job.cb(cache[job.key]);
    }
    if (queue.length)
        requestAnimationFrame(pump);
    else
        pumping = false;
}
// calls cb(canvas or null) when this face is ready; returns a cancel function
function whenDrawn(id, finish, back, cb) {
    if (!ready()) {
        cb(null);
        return () => { };
    }
    const key = back ? "back" : `${id}|${finish}`;
    if (key in cache) {
        cb(cache[key]);
        return () => { };
    }
    const c = back ? null : artCard(id);
    if (!back && !c) {
        cb(null);
        return () => { };
    }
    const job = { key, cb, dead: false,
        make: () => window.HaloCards.render(c, { w: 170, dpr: 1.5, back: !!back, finish: FINISH[finish] || "plain" }) };
    queue.push(job);
    if (!pumping) {
        pumping = true;
        requestAnimationFrame(pump);
    }
    return () => { job.dead = true; };
}
// a live card that tilts toward the cursor; returns the controller (setFinish, play, destroy) or null
function mountCard(el, id, finish, w) {
    const c = artCard(id);
    if (!c || !el)
        return null;
    try {
        return window.HaloCards.mount(el, c, { w, finish: FINISH[finish] || "plain" });
    }
    catch {
        return null;
    }
}

},{"react":1}],
[function(module,exports,require){
},{}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = YouTubeEmbed;
const episodes_1 = require("../content/episodes");
function YouTubeEmbed({ videoId, title }) { const e = episodes_1.episodes.find(x => x.videoId === videoId); return __R.createElement("div", { className: "video-player" },
    __R.createElement("a", { className: "video-poster", href: "https://www.youtube.com/watch?v=" + videoId, target: "_blank", rel: "noreferrer", "aria-label": "Play " + title },
        __R.createElement("img", { src: "/images/show/ep-" + e.id + ".jpg", alt: "" }),
        __R.createElement("span", { className: "play-button", "aria-hidden": "true" },
            __R.createElement("svg", { viewBox: "0 0 32 32" },
                __R.createElement("path", { d: "M12 7 L26 16 L12 25 Z" }))),
        __R.createElement("span", { className: "play-caption" }, "Watch the cartoon"))); }

},{"react":1,"../content/episodes":26}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.watchUrl = exports.episodes = void 0;
// Newest upload first. Verified against YouTube on 2026-12-29.
// Use the YouTube upload title/date; production episode numbers may differ.
exports.episodes = [
    { id: "room-for-everyone", title: "Room for Everyone", videoId: "5THQWJ_XZgc", publishedAt: "2026-12-29", description: "A TV show called HallowMint Madness just put a bounty on a world that isn’t on any chart, and Mook knows which world they mean. Tortimer opens a door that wasn’t there a second ago. Behind it is a hangar, and a ship to build." },
    { id: "the-cloud-sheep", title: "The Cloud Sheep", videoId: "K-tYYCfPAAk", publishedAt: "2026-11-24", description: "The cloud sheep from Strut Day followed somebody home. It has been standing under the lamp outside the Cloister all night, staring up at TV Gurl’s window. Mook, Mush and Finley follow it down Main Street, across the meadow and up the long stair." },
    { id: "get-ready-with-me", title: "Get Ready With Me", videoId: "TXBdDmkvKaw", publishedAt: "2026-11-17", description: "It’s Strut Day, opening night at the Playhouse, Mowersville’s first theatre, and the whole town is getting ready for the fashion show. Finley, Puff and Leo are styling TV Gurl. Rose is helping the boys, badly." },
    { id: "the-bowl", title: "The Bowl", videoId: "ibtiBrn1qFM", publishedAt: "2026-11-13", description: "Overnight, the lake left. The only lake on Dwarf is now a huge dry bowl with a warm, humming hatch at the bottom, and Tortimer says nobody goes down there. Finley drops in anyway, and the whole town follows." },
    { id: "draft-night", title: "Draft Night", videoId: "Ua-E4a9w9eI", publishedAt: "2026-11-10", description: "Draft night at Tortimer’s Card Bazaar: three booster packs each, build a deck from only what you pull, no trades. Mook pulls junk. Dale has never drafted before, says sorry before every move, and plays like a shark." },
    { id: "lights-out", title: "Lights Out", videoId: "IJMqT9mvvkk", publishedAt: "2026-11-06", description: "Tortimer is away for the night, and Mook is in charge of the orphans. Bedtime goes badly, Dale tells a ghost story about the Lantern Man, and then every light in the Cloister goes out." },
    { id: "matchstick-house", title: "The Matchstick House", videoId: "AhLTRJh8SJ4", publishedAt: "2026-11-03", description: "Barbarossa’s community service starts next door: he has to rebuild the matchstick house he flattened. Mook volunteers, which he never does, and draws the plans: walls a metre thick, a hatch, no windows. Meanwhile, Finley sneaks into Barbarossa’s camper." },
    { id: "the-big-one", title: "The Big One", videoId: "7BPL2zKEzFQ", publishedAt: "2026-10-30", description: "Bronconius has read that stork balls are the best fishers on Dwarf, so Smite Force take Leo to the lake. Biggest fish wins; the loser carries the cooler. Under the Cloister, Finley and Fianna open a hatch in the library floor and follow the stairs down." },
    { id: "red-beard", title: "Red Beard", videoId: "MWCHbOlu8hQ", publishedAt: "2026-10-27", description: "The morning after Tournament Day, the Stadium is covered in popcorn and everyone has a broom. Bronconius wants his rematch on Tortimer’s new board, and the loser sweeps the whole bowl alone. Out on the landing field, Finley finds her backpack empty: Puff has gone aboard the Dog Stars’ ship." },
    { id: "square-eyes-remaster", title: "Square Eyes (Remaster)", videoId: "8K5rlgBXEY4", publishedAt: "2026-10-25", description: "TV Gurl turns up on the orphanage steps, and Mush has gone into hiding. She sees the world in 16 × 16 squares, so Mook has to learn how to ask her where he is. The first episode, made again with everything the show has learned since." },
    { id: "tournament-day", title: "Tournament Day", videoId: "qEH2qdtnU_0", publishedAt: "2026-10-23", description: "The whole town packs the Stadium for the first full three-on-three, and the Big TV is the judge. Every time we cut outside, the green dot is a little bigger." },
    { id: "the-jaguar", title: "The Jaguar", videoId: "TckG3eP3CfM", publishedAt: "2026-10-20", description: "The same night as Sign-Ups, the green dot in the sky jumps. Mook, Mush and Finley cross the sleeping town to the Institute and follow Beatle, the night keeper, up the winding stair to the Jaguar." },
    { id: "sign-ups", title: "Sign-Ups", videoId: "9B7YG-2siXw", publishedAt: "2026-10-16", description: "Sign-ups for the tournament close at sundown, at the Stadium. The team needs a name, three players and a captain, and Mook and Finley both want to be captain." },
    { id: "snooze", title: "Snooze", videoId: "fSacRPNsgis", publishedAt: "2026-10-13", description: "A new kid arrives on Tortimer’s bus before dawn: Leo, a giant of Puff’s kind who sleeps on one leg with his eyes wide open. Mook has to give him the full tour of the Cloister, whether Leo is awake for it or not." },
    { id: "pool-battle", title: "The Fhat", videoId: "HM1jWlas3iA", publishedAt: "2026-10-09", description: "The day after Mowing Day, the gang escapes the mowers to the Dogwoods and finds Fianna already in their pool. She won’t play cards, but her hat will. Finley takes on the Fhat, one on one, for the pool." },
    { id: "mowing-day", title: "Mowing Day", videoId: "ox660uLa8II", publishedAt: "2026-10-08", description: "It’s Mowing Day in Mowersville, and the gang’s chore is Mount Clipping. Mook is allergic to cut grass, so they bet a card game against Tortimer to get out of it." },
    { id: "groove-machine", title: "The Groove Machine", videoId: "RHTErtGOQRI", publishedAt: "2026-10-06", description: "A scrimmage at the pool turns into a hologram card battle in space, and then the pirate Barbarossa crash-lands. From the first three chapters of Mook’s book." },
    { id: "square-eyes", title: "Square Eyes", videoId: "EbJyxJTFUdo", publishedAt: "2026-10-03", description: "A TV with legs turns up on the orphanage steps. TV Gurl sees the world in 16 × 16 squares and answers one question every five minutes and seven seconds, which makes hide-and-seek interesting." },
    { id: "downhill", title: "Downhill", videoId: "xen3MACcZbs", publishedAt: "2026-10-02", description: "Mook has been afraid of speed ever since he fell to Dwarf. Mush signs them up for the Mowersville Downhill anyway, so Mook builds the slowest, safest box car in history." },
];
const watchUrl = (videoId) => `https://www.youtube.com/watch?v=${videoId}`;
exports.watchUrl = watchUrl;

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = RubPainting;
const react_1 = require("react");
const cast_1 = require("../lib/cast");
const hash = (a, b, c) => { let n = Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n ^= n >>> 16; return (n >>> 0) / 4294967296; };
const GROW = 0.34; // seconds for one square to turn over
// One big painting. Rub it and the next one comes through in squares, big ones and little ones, the way Mook paints them.
// Tap it and the whole picture turns over from where you touched. Left alone, a patch turns by itself now and then.
function RubPainting({ paintings, onShow }) {
    const canvasRef = (0, react_1.useRef)(null), nextRef = (0, react_1.useRef)(null), at = (0, react_1.useRef)(0);
    const [shown, setShown] = (0, react_1.useState)(0);
    (0, react_1.useEffect)(() => {
        const canvas = canvasRef.current, g = canvas.getContext("2d");
        if (!g)
            return;
        const still = (0, cast_1.calm)(), now = () => performance.now() / 1000, pictures = new Map();
        let W = 0, H = 0, base = null, over = null, cells = [], live = [], left = 0, raf = 0, near = false, visible = false, dead = false, last = null, idle = now(), finishing = false, dirty = true;
        const load = (i) => {
            const p = paintings[i % paintings.length], src = window.innerWidth > 760 ? p.big : p.src;
            if (!pictures.has(src))
                pictures.set(src, new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; }));
            return pictures.get(src);
        };
        const fit = (im) => {
            const c = document.createElement("canvas");
            c.width = W;
            c.height = H;
            const k = Math.max(W / im.width, H / im.height), w = im.width * k, h = im.height * k;
            c.getContext("2d").drawImage(im, (W - w) / 2, (H - h) * 0.45, w, h);
            return c;
        };
        const cut = () => {
            cells = [];
            const big = Math.max(56, Math.round(Math.max(W / 15, H / 9)));
            const split = (x, y, s, d) => {
                if (x >= W || y >= H)
                    return;
                if (d < 2 && hash(x | 0, y | 0, d + at.current * 7) < (d ? 0.62 : 0.86)) {
                    const q = s / 2;
                    split(x, y, q, d + 1);
                    split(x + q, y, q, d + 1);
                    split(x, y + q, q, d + 1);
                    split(x + q, y + q, q, d + 1);
                }
                else
                    cells.push({ x, y, s, t: null });
            };
            for (let y = 0; y < H; y += big)
                for (let x = 0; x < W; x += big)
                    split(x, y, big, 0);
            left = cells.length;
            live = [];
            finishing = false;
        };
        const turn = (c, t) => { if (c.t == null) {
            c.t = t;
            live.push(c);
            left--;
        } };
        const spread = (x, y, r, speed) => { const t = now(); for (const c of cells) {
            const d = Math.hypot(c.x + c.s / 2 - x, c.y + c.s / 2 - y);
            if (d < r)
                turn(c, t + d / speed);
        } kick(); };
        const finish = (x, y) => { if (!over || finishing)
            return; finishing = true; spread(x, y, 1e9, Math.max(W, H) * 1.5); };
        const setUp = async () => {
            const ratio = Math.min(1.5, window.devicePixelRatio || 1), r = canvas.getBoundingClientRect();
            const w = Math.round(r.width * ratio), h = Math.round(r.height * ratio);
            if (!w || !h || (w === W && h === H))
                return;
            W = canvas.width = w;
            H = canvas.height = h;
            over = null;
            const [a, b] = await Promise.all([load(at.current), load(at.current + 1)]);
            if (dead || w !== W || h !== H)
                return;
            base = fit(a);
            over = fit(b);
            cut();
            dirty = true;
            canvas.dataset.ready = "true";
            kick();
        };
        const advance = async () => {
            const i = at.current = (at.current + 1) % paintings.length;
            setShown(i);
            onShow?.(i);
            base = over;
            over = null;
            cells = [];
            live = [];
            const im = await load(i + 1);
            if (dead)
                return;
            over = fit(im);
            cut();
            idle = now();
        };
        const frame = () => {
            raf = 0;
            if (dead || !visible || !base)
                return;
            const t = now();
            if (!still && over && !live.length && !finishing && t - idle > 4.5) {
                idle = t;
                const r = Math.min(W, H) * (0.1 + 0.08 * Math.random());
                spread(W * (0.35 + 0.6 * Math.random()), H * (0.15 + 0.7 * Math.random()), r, r * 2);
            }
            if (live.length || dirty) {
                const keep = [], bg = base.getContext("2d");
                for (const c of live)
                    if (t - c.t >= GROW)
                        bg.drawImage(over, c.x, c.y, c.s, c.s, c.x, c.y, c.s, c.s);
                    else
                        keep.push(c);
                live = keep;
                g.drawImage(base, 0, 0);
                dirty = false;
                g.lineWidth = Math.max(1.5, W / 700);
                g.strokeStyle = "#211e24";
                for (const c of live) {
                    if (t < c.t)
                        continue;
                    const k = (t - c.t) / GROW, e = 1 + 1.9 * Math.pow(k - 1, 3) + 0.9 * Math.pow(k - 1, 2), s = Math.max(1, c.s * e), o = (c.s - s) / 2;
                    const sx = Math.max(0, c.x + o), sy = Math.max(0, c.y + o), sw = Math.min(W - sx, s), sh = Math.min(H - sy, s);
                    if (sw > 0 && sh > 0)
                        g.drawImage(over, sx, sy, sw, sh, sx, sy, sw, sh);
                    g.strokeRect(c.x + o, c.y + o, s, s);
                }
                if (!live.length && !left && over)
                    advance();
            }
            raf = requestAnimationFrame(frame);
        };
        const kick = () => { if (!raf && visible && !dead)
            raf = requestAnimationFrame(frame); };
        const place = (e) => { const r = canvas.getBoundingClientRect(), k = W / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k, k]; };
        const rub = (e) => {
            if (!over || still)
                return;
            const [x, y, k] = place(e), n = last ? Math.min(12, Math.ceil(Math.hypot(x - last[0], y - last[1]) / (30 * k))) : 1;
            for (let i = 1; i <= n; i++)
                spread(last ? last[0] + (x - last[0]) * i / n : x, last ? last[1] + (y - last[1]) * i / n : y, 58 * k, 420 * k);
            last = [x, y];
            idle = now();
            if (left < cells.length * 0.35)
                finish(x, y);
        };
        const leave = () => { last = null; };
        const tap = (e) => {
            if (!over)
                return;
            if (still) {
                base = over;
                dirty = true;
                advance().then(() => { dirty = true; kick(); });
                return;
            }
            const [x, y] = e.currentTarget === canvas ? place(e) : [W / 2, H / 2];
            finish(x, y);
        };
        const ro = new ResizeObserver(() => { if (near)
            setUp(); });
        ro.observe(canvas);
        const soon = new IntersectionObserver(([en]) => { if (en.isIntersecting && !near) {
            near = true;
            setUp();
            soon.disconnect();
        } }, { rootMargin: "600px" });
        soon.observe(canvas);
        const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; idle = now() - 3; kick(); }, { threshold: 0.15 });
        io.observe(canvas);
        const next = nextRef.current;
        canvas.addEventListener("pointermove", rub);
        canvas.addEventListener("pointerleave", leave);
        canvas.addEventListener("click", tap);
        next.addEventListener("click", tap);
        return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); soon.disconnect(); io.disconnect(); canvas.removeEventListener("pointermove", rub); canvas.removeEventListener("pointerleave", leave); canvas.removeEventListener("click", tap); next.removeEventListener("click", tap); };
    }, [paintings]);
    return __R.createElement("div", { className: "rub" },
        __R.createElement("canvas", { ref: canvasRef, role: "img", "aria-label": `Painting: ${paintings[shown].alt}`, style: { backgroundImage: `url(${paintings[0].src})` } }),
        __R.createElement("button", { type: "button", className: "button rub-next", ref: nextRef }, "Next painting"));
}

},{"react":1,"../lib/cast":18}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Loop;
const react_1 = require("react");
const calm = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
// A short silent clip that loops while it is on screen. Files: public/clips/<name>.mp4 and .jpg (its first picture).
// It loads when it comes near, has its own pause button, and waits for a press when the visitor asks for less motion.
// `wide` names a bigger copy for big screens.
function Loop({ name, wide, alt }) {
    const ref = (0, react_1.useRef)(null);
    const held = (0, react_1.useRef)(false); // the visitor pressed pause
    const [playing, setPlaying] = (0, react_1.useState)(false);
    const [src] = (0, react_1.useState)(() => `/clips/${wide && window.innerWidth > 1000 ? wide : name}.mp4`);
    const poster = `/clips/${name}.jpg`;
    (0, react_1.useEffect)(() => {
        held.current = calm();
        if (!("IntersectionObserver" in window))
            return;
        const watch = new IntersectionObserver(([entry]) => {
            const video = ref.current;
            if (!video)
                return;
            if (entry.isIntersecting && !held.current)
                video.play()?.catch(() => { });
            else
                video.pause();
        }, { threshold: 0.35 });
        watch.observe(ref.current);
        return () => watch.disconnect();
    }, [name]);
    const toggle = () => {
        held.current = !ref.current.paused;
        if (held.current)
            ref.current.pause();
        else
            ref.current.play()?.catch(() => { });
    };
    return __R.createElement("div", { className: "loop" },
        __R.createElement("video", { ref: ref, src: src, poster: poster, muted: true, loop: true, playsInline: true, preload: "none", "aria-label": alt, onPlay: () => setPlaying(true), onPause: () => setPlaying(false) }),
        __R.createElement("button", { onClick: toggle, "aria-label": playing ? "Pause the clip" : "Play the clip" },
            __R.createElement("svg", { viewBox: "0 0 32 32", "aria-hidden": "true" },
                __R.createElement("path", { d: playing ? "M9 7h5v18H9z M18 7h5v18h-5z" : "M12 7 L26 16 L12 25 Z" }))));
}

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = MushYard;
const react_1 = require("react");
const cast_1 = require("../lib/cast");
// Mush, live. Every pixel is the show's own mushDraw, and every move is the show's own
// mmoMushBounce / mmoMushHop / mmoMushIdle (public/mush/cast.js). This file is only the
// state machine that decides which move to make next.
//
//   IDLE ──pointer far──▶ NOTICE ──▶ CHASE (bounce-walk) ──arrived──▶ IDLE
//     │                                   └──pointer right above──▶ HOP ──▶ HAPPY
//     ├──click him──▶ SPLAT (the pancake) ──▶ IDLE
//     └──no pointer for a while──▶ SLEEPY ──pointer moves──▶ NOTICE
//
// Plans are only changed with his feet on the ground, so nothing ever skates.
const NOTES = ["C5:0.14 E5:0.14 G5:0.22", "G5:0.12 E5:0.12 C6:0.26", "E5:0.1 F5:0.1 G5:0.1 A5:0.24", "D5:0.16 B4:0.16 G5:0.3"];
// The bottom edge of the yard is the ground: whatever comes under it on the page is what he walks on.
function MushYard() {
    const wrapRef = (0, react_1.useRef)(null);
    const canvasRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        const wrap = wrapRef.current, canvas = canvasRef.current;
        if (!wrap || !canvas)
            return;
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        let R = null, raf = 0, visible = true, dead = false;
        let W = 0, H = 0, dpr = 1;
        const now = () => performance.now() / 1000;
        // ── state ──
        const S = { mode: "idle", t0: now(), x: 0, dir: 1, yaw: 0, plan: null, notes: null, lastMove: now() };
        const P = { x: null, y: null, inside: false };
        const size = () => {
            const r = wrap.getBoundingClientRect();
            W = Math.max(280, r.width);
            H = r.height;
            dpr = Math.min(2, window.devicePixelRatio || 1);
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(H * dpr);
            canvas.style.width = W + "px";
            canvas.style.height = H + "px";
            if (!S.x)
                S.x = W * 0.3;
            S.x = Math.min(S.x, W - 40);
        };
        const mh = () => Math.min(190, Math.max(110, H * 0.6)); // Mush's height in px
        const ground = () => H - 2;
        const toLocal = (e) => {
            const r = canvas.getBoundingClientRect();
            return { x: e.clientX - r.left, y: e.clientY - r.top, inside: e.clientY >= r.top && e.clientY <= r.bottom };
        };
        const onMove = (e) => {
            const p = toLocal(e);
            P.x = p.x;
            P.y = p.y;
            P.inside = p.inside;
            S.lastMove = now();
            if (S.mode === "sleepy")
                go("notice");
        };
        const hitMush = (p) => Math.abs(p.x - S.x) < mh() * 0.42 && p.y > ground() - mh() * 1.05 && p.y < ground() + 6;
        const onDown = (e) => {
            const p = toLocal(e);
            if (!p.inside)
                return;
            P.x = p.x;
            P.y = p.y;
            P.inside = true;
            S.lastMove = now();
            if (hitMush(p) && S.mode !== "splat" && !airborne())
                go("splat");
            else if (e.pointerType !== "mouse")
                go("notice"); // a tap is a place to go
        };
        const go = (mode, extra) => { S.mode = mode; S.t0 = now(); Object.assign(S, extra || {}); };
        let last = null; // the last motion sample
        const airborne = () => !!(last && last.air);
        const rateFor = (d) => Math.min(2.3, 1.45 + d / 700);
        const clampX = (x) => Math.max(mh() * 0.5, Math.min(W - mh() * 0.5, x));
        const startChase = (t) => {
            const dx = clampX(P.x) - S.x, dir = Math.sign(dx) || 1, h = mh();
            const len = 0.46, rate = rateFor(Math.abs(dx));
            const n = Math.max(1, Math.round(Math.abs(dx) / (len * h)));
            go("chase", { dir, plan: { t0: t, x0: S.x, dir, h, len, rate, n } });
        };
        const frame = () => {
            raf = 0;
            if (dead || !visible)
                return;
            const t = now(), age = t - S.t0, h = mh(), gy = ground();
            const g = canvas.getContext("2d");
            g.setTransform(dpr, 0, 0, dpr, 0, 0);
            g.clearRect(0, 0, W, H);
            const target = P.x == null ? S.x : clampX(P.x);
            const lookDir = Math.sign(target - S.x) || S.dir;
            const C = { h, t, seed: 2, x: S.x, y: gy };
            let lift = 0;
            if (reduce) {
                Object.assign(C, R.mmoMushIdle(0, {}), { yaw: 0 });
            }
            else if (S.mode === "idle" || S.mode === "sleepy") {
                const m = R.mmoMushIdle(t, {});
                last = { air: false };
                Object.assign(C, m);
                S.yaw += ((lookDir * 0.55) - S.yaw) * 0.08;
                C.yaw = S.yaw;
                const sleepy = S.mode === "sleepy";
                const lookY = P.y == null ? 0 : Math.max(-1, Math.min(1, (P.y - (gy - h)) / 200));
                C.eyes = { look: [sleepy ? 0 : lookDir * 0.8, sleepy ? 0.4 : lookY], lid: sleepy ? 0.82 : 0 };
                if (sleepy) {
                    C.lean = -0.06;
                    C.ant = { droop: 0.55 };
                }
                if (!sleepy && t - S.lastMove > 9)
                    go("sleepy");
                if (!sleepy && P.x != null && Math.abs(target - S.x) > h * 0.55)
                    go("notice");
                if (!sleepy && P.inside && P.y < gy - h * 1.1 && Math.abs(P.x - S.x) < h * 0.9 && age > 0.6)
                    go("hop", { dir: lookDir, hopDist: Math.max(-h, Math.min(h, P.x - S.x)) * 0.8 });
            }
            else if (S.mode === "notice") {
                const k = Math.min(1, age / 0.32);
                Object.assign(C, R.mmoMushIdle(t, {}));
                S.yaw += ((lookDir * 0.9) - S.yaw) * 0.25;
                C.yaw = S.yaw;
                C.squash = 0.18 * Math.sin(Math.PI * k); // a little 'hup'
                C.eyes = { wide: 1, look: [lookDir, -0.2] };
                C.ant = { up: 1, droop: -0.3 * (1 - k) };
                last = { air: false };
                if (age > 0.34) {
                    if (Math.abs(target - S.x) > h * 0.45)
                        startChase(t);
                    else
                        go("idle");
                }
            }
            else if (S.mode === "chase") {
                const p = S.plan;
                const m = R.mmoMushBounce(t, { t0: p.t0, x0: p.x0, dir: p.dir, h: p.h, len: p.len, rate: p.rate, n: p.n });
                last = m;
                S.x = m.x;
                lift = m.y;
                S.yaw = m.yaw;
                S.dir = p.dir;
                Object.assign(C, m, { x: S.x, y: gy - lift, eyes: { look: [p.dir, 0], wide: 0.4 } });
                // re-plan only on the ground: the target moved behind him, or he has arrived
                if (!m.air) {
                    const left = target - S.x;
                    if (m.done || Math.sign(left) !== p.dir) {
                        if (Math.abs(left) > h * 0.45)
                            startChase(t);
                        else
                            go("idle", { lastMove: Math.min(S.lastMove, t) });
                    }
                }
            }
            else if (S.mode === "hop") {
                const m = R.mmoMushHop(age, { h, dir: S.dir, dist: Math.abs(S.hopDist), height: 0.55 });
                last = m;
                lift = m.y;
                const x = S.x + Math.sign(S.hopDist || 1) * Math.abs(m.x);
                Object.assign(C, m, { x, y: gy - lift, yaw: S.yaw, eyes: { wide: 1, look: [0, -1] } });
                if (age > 1.25) {
                    S.x = x;
                    go("happy", { notes: NOTES[(Math.random() * NOTES.length) | 0] });
                }
            }
            else if (S.mode === "happy") {
                Object.assign(C, R.mmoMushIdle(t, {}), { yaw: S.yaw * 0.5, eyes: { happy: 1 }, mouth: { shape: "grin" } });
                last = { air: false };
                if (age > 1.8)
                    go("idle", { lastMove: t });
            }
            else if (S.mode === "splat") {
                last = { air: false };
                const flat = age < 0.12 ? age / 0.12 : age < 1.1 ? 1 : Math.max(0, 1 - (age - 1.1) / 0.18);
                Object.assign(C, { yaw: 0, flat, eyes: { lid: age < 0.8 ? 1 : 0, look: [0, 0] } });
                if (age > 1.3) {
                    const sq = 0.9 * Math.exp(-(age - 1.3) * 6) * Math.cos((age - 1.3) * 16); // springs back up
                    C.flat = 0;
                    C.squash = -sq * 0.8;
                    C.eyes = { wide: 1 };
                    C.ant = { up: 1, wobble: 0.6 };
                }
                if (age > 2.0)
                    go("happy", { notes: NOTES[0] });
            }
            // contact shadow, shrinking as he lifts
            const k = 1 / (1 + Math.max(0, lift / h) * 2.2);
            g.save();
            g.fillStyle = "rgba(33,30,36,0.16)";
            g.beginPath();
            g.ellipse(C.x, gy - 1, h * 0.34 * (0.6 + 0.4 * k), h * 0.06 * (0.6 + 0.4 * k), 0, 0, Math.PI * 2);
            g.fill();
            g.restore();
            wrap.dataset.mode = S.mode;
            wrap.dataset.x = Math.round(C.x);
            try {
                R.mushDraw(g, C);
            }
            catch (err) {
                console.warn("[mush]", err);
                return;
            }
            if (S.mode === "happy" && S.notes)
                R.mushNotes(g, C.x, gy - h * 1.15, S.notes, S.t0 + 0.05, t, { size: 22 });
            if (!reduce)
                raf = requestAnimationFrame(frame);
        };
        const kick = () => { if (!raf && R && visible && !dead)
            raf = requestAnimationFrame(frame); };
        size();
        const ro = new ResizeObserver(() => { size(); kick(); });
        ro.observe(wrap);
        const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); });
        io.observe(wrap);
        window.addEventListener("pointermove", onMove, { passive: true });
        canvas.addEventListener("pointerdown", onDown);
        (0, cast_1.loadCast)().then(rig => { if (dead)
            return; R = rig; wrap.dataset.ready = "true"; kick(); }).catch(() => { wrap.dataset.ready = "failed"; });
        return () => {
            dead = true;
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            window.removeEventListener("pointermove", onMove);
            canvas.removeEventListener("pointerdown", onDown);
        };
    }, []);
    return __R.createElement("div", { className: "mush-yard", ref: wrapRef },
        __R.createElement("canvas", { ref: canvasRef, role: "img", "aria-label": "Mush, animated live: he hops after your pointer, and squashes flat if you click him." }));
}

},{"react":1,"../lib/cast":18}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Actor;
const react_1 = require("react");
const cast_1 = require("../lib/cast");
const HOME = __importStar(require("../lib/actors"));
const TOWN = __importStar(require("../lib/actors2"));
// One live character on a see-through stage. Who they are and how they behave is in src/lib/actors.js (Home) and
// actors2.js (everywhere else); this file only gives them a canvas, a clock and the pointer. `data` is handed to them, and
// `onSay` hears back when something happens. It draws while it is on screen, at most 30 times a second, and holds
// still when the visitor asks for less motion. The whole stage is one button, so a tap, a click or Enter all reach them.
function Actor({ who, label, className = "", data, onSay }) {
    const wrapRef = (0, react_1.useRef)(null);
    const canvasRef = (0, react_1.useRef)(null);
    const pokeRef = (0, react_1.useRef)(null);
    const props = (0, react_1.useRef)({});
    props.current = { data, onSay };
    (0, react_1.useEffect)(() => {
        const wrap = wrapRef.current, canvas = canvasRef.current;
        let raf = 0, visible = false, dead = false, last = 0, brain = null, early = null;
        const reduce = (0, cast_1.calm)(), now = () => performance.now() / 1000;
        const s = { W: 0, H: 0, t: now(), dt: 0, reduce, wrap, get data() { return props.current.data; }, emit: (v) => props.current.onSay?.(v), P: { x: null, y: null, vx: 0, v: 0, t: -9, down: false, dragged: 0 } };
        let dpr = 1;
        const size = () => {
            s.W = wrap.clientWidth;
            s.H = wrap.clientHeight;
            dpr = Math.min(2, window.devicePixelRatio || 1);
            canvas.width = Math.round(s.W * dpr);
            canvas.height = Math.round(s.H * dpr);
        };
        const place = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
        const onMove = (e) => {
            if (!visible)
                return;
            const p = place(e), t = now(), dt = Math.max(0.008, t - s.P.t), P = s.P;
            if (P.x != null && dt < 0.3) {
                P.vx = P.vx * 0.5 + (p.x - P.x) / dt * 0.5;
                P.v = Math.hypot(p.x - P.x, p.y - P.y) / dt;
            }
            else {
                P.vx = 0;
                P.v = 0;
            }
            if (P.down)
                P.dragged = Math.max(P.dragged, Math.abs(p.x - P.x0));
            P.x = p.x;
            P.y = p.y;
            P.t = t;
        };
        const onDown = (e) => { const p = place(e); Object.assign(s.P, { x: p.x, y: p.y, x0: p.x, vx: 0, v: 0, t: now(), down: true, dragged: 0 }); };
        const onUp = () => { s.P.down = false; };
        const draw = () => {
            const g = canvas.getContext("2d");
            g.setTransform(dpr, 0, 0, dpr, 0, 0);
            g.clearRect(0, 0, s.W, s.H);
            try {
                brain.frame(g, s);
            }
            catch (err) {
                console.warn("[actor]", who, err);
                dead = true;
            }
        };
        const tick = (ms) => {
            raf = 0;
            if (dead || !visible || !brain)
                return;
            if (ms - last >= 31) {
                s.t = now();
                s.dt = Math.min(0.1, last ? (ms - last) / 1000 : 0.033);
                last = ms;
                if (s.t - s.P.t > 0.09) {
                    s.P.v = 0;
                    s.P.vx = 0;
                }
                draw();
            }
            if (!reduce)
                raf = requestAnimationFrame(tick);
        };
        const kick = () => { if (!raf && brain && visible && !dead) {
            last = 0;
            raf = requestAnimationFrame(tick);
        } };
        pokeRef.current = (e) => {
            if (!brain) {
                early = e.nativeEvent ? { detail: e.detail, clientX: e.clientX, clientY: e.clientY } : null;
                return;
            } // tapped before they'd arrived: they hear it when they do
            const p = e.detail === 0 ? null : place(e); // Enter or Space has no place
            if (p) {
                s.P.x = p.x;
                s.P.y = p.y;
            }
            s.t = now();
            brain.poke(s, p);
            kick();
        };
        size();
        const ro = new ResizeObserver(() => { size(); kick(); });
        ro.observe(wrap);
        const io = new IntersectionObserver(([en]) => {
            visible = en.isIntersecting;
            if (visible && !brain && !dead)
                (0, cast_1.loadCast)(who in TOWN).then(R => { if (dead)
                    return; brain = (TOWN[who] || HOME[who])(R); wrap.dataset.ready = "true"; kick(); if (early) {
                    const e = early;
                    early = null;
                    setTimeout(() => { if (!dead)
                        pokeRef.current(e); }, 250);
                } }).catch(() => { });
            kick();
        }, { rootMargin: "80px" });
        io.observe(wrap);
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
        wrap.addEventListener("pointerdown", onDown);
        return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp); wrap.removeEventListener("pointerdown", onDown); };
    }, [who]);
    return __R.createElement("button", { type: "button", className: `actor actor-${who} ${className}`, ref: wrapRef, "aria-label": label, onClick: (e) => pokeRef.current?.(e) },
        __R.createElement("canvas", { ref: canvasRef, "aria-hidden": "true" }));
}

},{"react":1,"../lib/cast":18,"../lib/actors":31,"../lib/actors2":32}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.puff = puff;
exports.finley = finley;
exports.leo = leo;
exports.mook = mook;
// Who lives on the home page, and what each of them is like. Every drawing is the show's own rig and every step, hop and
// kickflip is the show's own motion (public/mush/cast.js). This file only decides what they do next.
// Each actor: (R) => ({ frame(g, s), poke(s, p) }). s = the stage: { W, H, t, dt, reduce, P: the pointer }.
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ease = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const mix = (a, b, k) => a + (b - a) * k;
// PUFF is shy. He sneaks up while you hold still, freezes when you move, and bolts if you come close.
function puff(R) {
    const S = { x: null, mode: "idle", t0: 0, dir: -1, walked: 0, yaw: -0.4, plan: null };
    const go = (mode, t, more) => Object.assign(S, { mode, t0: t }, more);
    const bolt = (s, dir, h) => {
        const room = dir > 0 ? s.W - h * 0.6 - S.x : S.x - h * 0.6;
        if (room < h * 0.5)
            return go("shy", s.t);
        const len = 0.85, n = Math.max(1, Math.min(Math.round(Math.min(room, s.W * 0.4) / (len * h)), Math.floor(room / (len * h)) || 1));
        go("bolt", s.t, { dir, plan: { t0: s.t, x0: S.x, dir, h, rate: 2.3, len: Math.min(len, room / h), hopH: 0.2, n } });
    };
    const size = (s) => s.H * 0.7;
    return {
        poke(s, p) {
            const h = size(s);
            if (S.mode === "jump")
                return;
            if (!p || Math.abs(p.x - S.x) < h * 0.6)
                go("jump", s.t, { dir: S.x > s.W / 2 ? -1 : 1 });
            else
                go("sneak", s.t, { dir: Math.sign(p.x - S.x) });
        },
        frame(g, s) {
            const { t, P } = s, h = size(s), y = s.H - 3, C = { h, t, seed: 4, y }, age = t - S.t0;
            if (S.x == null)
                S.x = s.W * 0.72;
            S.x = clamp(S.x, h * 0.5, Math.max(h * 0.5, s.W - h * 0.5));
            const d = P.x == null ? 0 : P.x - S.x, side = Math.sign(d) || 1;
            const around = P.x != null && P.y > -h * 2 && P.y < s.H + h * 2.5;
            const close = around && Math.abs(d) < h * 1.1 && P.y < s.H + h * 0.4, moving = P.v > 90;
            const look = around ? [clamp(d / 260, -0.45, 0.45), clamp((P.y - (y - h * 0.6)) / 260, -0.55, 0.5)] : undefined;
            let yaw = around ? side * 0.45 : -0.4;
            if (s.reduce) {
                Object.assign(C, R.mmoPuffIdle(0, {}));
            }
            else if (S.mode === "idle") {
                Object.assign(C, R.mmoPuffIdle(t, {}));
                if (look)
                    C.look = look;
                if (close && moving)
                    bolt(s, -side, h);
                else if (around && !moving && t - P.t > 0.8 && age > 1 && Math.abs(d) > h * 0.8 && P.x > 0 && P.x < s.W)
                    go("sneak", t, { dir: side });
            }
            else if (S.mode === "sneak") {
                const step = h * 0.62 * s.dt;
                S.walked += step;
                S.x += S.dir * step;
                yaw = S.dir * 1.15;
                const w = R.mmoPuffWalk(S.walked, { h });
                Object.assign(C, { pose: w.pose, feet: w.feet, lift: w.lift, sy: w.sy, sx: w.sx, lean: S.dir * w.lean, bowWilt: w.bowWilt, tilt: w.tilt, look: [S.dir * 0.4, -0.1] });
                if (moving && age > 0.3)
                    go("caught", t, { pose: C });
                else if (Math.abs(d) < h * 0.7 || Math.sign(d) !== S.dir)
                    go("idle", t);
            }
            else if (S.mode === "caught") { // one leg still up: he was never moving
                const q = S.pose;
                yaw = S.dir * 0.7;
                Object.assign(C, { pose: q.pose, feet: q.feet, lift: q.lift, lean: q.lean, look: [age < 0.5 ? 0 : -S.dir * 0.4, -0.6], mouth: "o" });
                if (close && moving && age > 0.15)
                    bolt(s, -side, h);
                else if (age > 1.1 && !moving)
                    go(Math.abs(d) > h ? "sneak" : "idle", t, { dir: side });
            }
            else if (S.mode === "bolt") {
                const m = R.mmoPuffHop(t, S.plan);
                S.x = m.x;
                yaw = S.dir * 1.1;
                Object.assign(C, { pose: m.pose, ph: m.ph, hopH: m.hopH, lean: m.lean });
                if (m.n >= S.plan.n) {
                    S.x = clamp(S.x, h * 0.5, s.W - h * 0.5);
                    go(S.x < h * 0.9 || S.x > s.W - h * 0.9 ? "shy" : "idle", t);
                }
            }
            else if (S.mode === "shy") { // nowhere left to run
                Object.assign(C, { pose: "droop", droop: ease(age / 0.25) * (1 - ease((age - 1.6) / 0.3)), lid: 0.35 });
                if (age > 2)
                    go("idle", t);
            }
            else if (S.mode === "jump") {
                const k = age / 0.75;
                Object.assign(C, { pose: "hop", ph: clamp(k, 0, 0.999), hopH: 0.24 });
                yaw = S.yaw = S.dir * 0.6 + S.dir * Math.PI * 2 * ease((k - 0.26) / 0.48);
                if (k >= 1) {
                    S.yaw = S.dir * 0.6;
                    bolt(s, S.dir, h);
                }
            }
            if (S.mode !== "jump")
                S.yaw += (yaw - S.yaw) * 0.3;
            C.x = S.x;
            C.yaw = S.yaw;
            s.wrap.dataset.mode = S.mode;
            s.wrap.dataset.x = Math.round(S.x);
            R.puffDraw(g, C);
        },
    };
}
// FINLEY is easy-going. Her hair and her skirt catch the wind when you sweep past, and she waves back.
function finley(R) {
    const S = { hx: 0, hv: 0, yaw: -0.3, wave: -9, look: [0, 0], gust: 0 };
    return {
        poke(s) { S.wave = s.t; },
        frame(g, s) {
            const { t, P, dt } = s, h = s.H * 0.9, x = s.W / 2, y = s.H - 6;
            const near = P.x != null && P.y > -60 && P.y < s.H + 60 && P.x > -140 && P.x < s.W + 140;
            const wind = near ? clamp(P.vx / 1500, -1, 1) : 0;
            S.gust = Math.max(Math.abs(wind), S.gust - dt * 0.9);
            S.hv += ((wind * 1.1 - S.hx) * 60 - S.hv * 6) * dt;
            S.hx = clamp(S.hx + S.hv * dt, -0.9, 0.9);
            const d = P.x == null ? -0.4 : clamp((P.x - x) / 420, -1, 1);
            S.yaw += (d * 0.75 - S.yaw) * 0.07;
            const I = R.mmoFinleyIdle(s.reduce ? 0 : t, {}), a = t - S.wave, k = ease(a / 0.25) * (1 - ease((a - 1.7) / 0.35));
            const wave = { R: [0.62 + 0.16 * Math.sin(a * 13), -0.66, 0.22, { spread: 1.4 }], L: R.FN_POSE.rest.L };
            const side = Math.cos(S.yaw);
            R.finleyDraw(g, { ...I, x, y, h, t: s.reduce ? 0 : t, seed: 1, yaw: S.yaw, pose: k > 0.001 ? R.fnPoseMix("rest", wave, k) : "rest",
                eyes: { look: P.x == null ? I.eyes.look : [clamp(d * 1.2, -0.8, 0.8), clamp((P.y - s.H * 0.25) / 400, -0.5, 0.6)], lid: S.gust > 0.5 ? 0.35 : 0, wide: k * 0.6 },
                mouth: { shape: S.gust > 0.6 ? "o" : "smile", open: 0.4 }, headTurn: I.headTurn + d * 0.2,
                hair: { lag: [I.hair.lag[0] + S.hx * side, I.hair.lag[1] - 0.12 * Math.abs(S.hx), 0], spin: I.hair.spin + S.hx * 0.35, lift: Math.abs(S.hx) * 0.4 },
                skirt: { lag: [S.hx * 0.05 * side, 0] } });
            s.wrap.dataset.mode = k > 0.5 ? "wave" : S.gust > 0.3 ? "wind" : "idle";
        },
    };
}
// LEO sleeps on one leg with his eyes open, the way storks do. One poke and he wobbles. Two and he's up.
function leo(R) {
    const S = { mode: "sleep", t0: -99, a: 0, v: 0, pokes: [], arms: R.LEO_ARMS.limp };
    const toArms = (name, k) => {
        const T = R.LEO_ARMS[name], f = (s) => [0, 1, 2].map(i => mix(S.arms[s][i], T[s][i], k)).concat(T[s][3]);
        S.arms = { R: f("R"), L: f("L") };
        return S.arms;
    };
    return {
        poke(s, p) {
            const dir = p && p.x < s.W / 2 ? 1 : -1;
            S.pokes = S.pokes.filter(q => s.t - q < 4).concat(s.t);
            S.v += dir * 1.5;
            if (S.mode === "sleep" && S.pokes.length > 1) {
                S.mode = "up";
                S.t0 = s.t;
                S.v = dir * 0.9;
            }
            else if (S.mode === "up" && s.t - S.t0 > 0.8)
                S.t0 = s.t - 0.8;
        },
        frame(g, s) {
            const { P, dt } = s, t = s.reduce ? 1 : s.t, h = s.H * 0.92, x = s.W / 2, y = s.H - 8, age = s.t - S.t0;
            S.v += (-S.a * 26 - S.v * 2.4) * dt;
            S.a = clamp(S.a + S.v * dt, -0.24, 0.24);
            const C = { x: 0, y: 0, h, t, seed: 6, yaw: 0, apron: undefined };
            const d = P.x == null ? 0 : clamp((P.x - x) / 400, -1, 1), look = [d * 0.12, P.y == null ? -0.06 : clamp((P.y - s.H * 0.35) / 2600, -0.12, 0.12)];
            if (S.mode === "sleep" || s.reduce) {
                const b = 0.5 - 0.5 * Math.cos(t * 2 * Math.PI / 4.2);
                Object.assign(C, { pose: "sleep", arms: toArms("limp", 0.12), breath: b, mouth: { shape: "o", open: 0.25 + 0.6 * b } });
            }
            else {
                const up = Math.exp(-age * 6) * Math.cos(age * 20);
                Object.assign(C, { pose: "stand", sy: 1 + 0.07 * up * (age < 1 ? 1 : 0), yaw: d * 0.45, look });
                if (age < 0.8) {
                    C.arms = toArms("shrug", 0.45);
                    C.mouth = { shape: "o", open: 0.9 };
                }
                else if (age < 3.4) {
                    C.arms = toArms("wave", 0.3);
                    C.arms = { R: C.arms.R, L: [C.arms.L[0] + 0.16 * Math.sin(age * 9), C.arms.L[1], C.arms.L[2], C.arms.L[3]] };
                    C.mouth = { shape: "grin", open: 0.5 };
                }
                else if (age < 5.6) {
                    C.arms = toArms("rest", 0.2);
                    C.mouth = "smile";
                }
                else if (age < 7) {
                    C.arms = toArms("yawn", 0.18);
                    C.mouth = { shape: "open", open: 0.9 * Math.sin(Math.PI * clamp((age - 5.6) / 1.4, 0, 1)) };
                    C.lid = 0.4;
                }
                else {
                    S.mode = "sleep";
                    S.pokes = [];
                    C.pose = "sleep";
                    C.arms = toArms("limp", 0.1);
                    C.mouth = "o";
                }
            }
            g.save();
            g.translate(x, y);
            g.rotate(S.a);
            R.leoDraw(g, C);
            g.restore();
            s.wrap.dataset.mode = S.mode;
        },
    };
}
// MOOK skates past the bottom of the page. Tap and he does a kickflip.
function mook(R) {
    let run = null, asked = false, shown = "ride";
    const PUSH = 0.78, FLIP = 1.36, GAP = 1.75;
    const start = (s, dir, h) => { run = { t0: s.t, x0: dir > 0 ? -h * 0.5 : s.W + h * 0.5, dir, h, script: Array.from({ length: 14 }, (_, i) => ["push", 0.5 + i * GAP]) }; };
    const flip = (s) => {
        const tau = s.t - run.t0;
        if (run.script.some(([m, a]) => m === "flip" && tau < a + FLIP))
            return;
        const busy = run.script.find(([m, a]) => m === "push" && tau >= a - 0.05 && tau < a + PUSH), at = busy ? busy[1] + PUSH : tau + 0.02;
        run.script = run.script.filter(([, a]) => a < at).concat([["flip", at]], Array.from({ length: 10 }, (_, i) => ["push", at + FLIP + 0.25 + i * GAP]));
    };
    return {
        poke() { asked = true; },
        frame(g, s) {
            const h = Math.min(s.H * 0.56, 230), y = s.H - 12;
            if (s.reduce) {
                R.mmoSkateDraw(g, R.mmoMookSkate(0.6, { h, x0: s.W * 0.6, y, vb: 0 }));
                return;
            }
            if (!run || run.h !== h) {
                const first = !run;
                start(s, run ? run.dir : 1, h);
                if (first)
                    run.x0 = s.W * 0.12;
            }
            if (asked) {
                asked = false;
                flip(s);
            }
            const m = R.mmoMookSkate(s.t, { ...run, y, toon: true });
            if (run.dir > 0 ? m.x > s.W + h * 0.6 : m.x < -h * 0.6) {
                start(s, -run.dir, h);
                return;
            }
            R.mmoSkateDraw(g, m);
            shown = m.move;
            s.wrap.dataset.mode = shown;
            s.wrap.dataset.x = Math.round(m.x);
        },
    };
}

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tortimer = tortimer;
exports.barbarossa = barbarossa;
exports.tvgurl = tvgurl;
exports.smite = smite;
exports.hologram = hologram;
exports.marks = marks;
exports.fhat = fhat;
exports.turntable = turntable;
exports.looks = looks;
exports.otis = otis;
// The rest of the town: who lives on every page that isn't Home. Same rules as actors.js, plus two more things an actor can
// use: s.data (whatever the page hands it) and s.emit(value) (tells the page what just happened, so words can follow).
// The drawings are the show's own rigs (public/mush/cast2.js).
const haloHand_1 = require("./haloHand");
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ease = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const mix = (a, b, k) => a + (b - a) * k;
const armMix = (A, B, k) => { const f = (s) => [0, 1, 2].map(i => mix(A[s][i], B[s][i], k)).concat(k < 0.5 ? A[s][3] : B[s][3]); return { R: f("R"), L: f("L") }; };
const gaze = (s, x, y, far = 320) => s.P.x == null ? null : [clamp((s.P.x - x) / far, -0.8, 0.8), clamp((s.P.y - y) / far, -0.5, 0.6)];
// is the pen loaded with ink, or with a colour?
const inky = (c) => { const m = /^#(..)(..)(..)/.exec(c); return !!m && parseInt(m[1], 16) + parseInt(m[2], 16) + parseInt(m[3], 16) < 130; };
const rnd = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
// TORTIMER keeps the shop. Left alone he nods off over the counter. Ask him and he wakes, lifts one finger, and picks a painting.
function tortimer(R) {
    const S = { mode: "read", t0: -99, stir: null, yaw: 0.25, k: 0 };
    return {
        poke(s) { S.mode = "pick"; S.t0 = s.t; S.stir = s.t; s.emit("pick"); },
        frame(g, s) {
            const { t, P } = s, h = Math.min(s.H * 1.3, s.W * 1.15), x = s.W * 0.46, y = s.H + h * 0.3, age = t - S.t0;
            if (S.stir == null)
                S.stir = t;
            if (P.v > 40 && P.y > -80 && P.y < s.H + 200)
                S.stir = t;
            const quiet = t - S.stir, doze = s.reduce ? 0 : ease((quiet - 7) / 2.2), look = gaze(s, x, s.H * 0.3) || [0.2, 0.2];
            if (S.mode === "pick" && age > 3)
                S.mode = "read";
            S.k += ((S.mode === "pick" ? 1 : 0) - S.k) * (s.reduce ? 1 : 0.22);
            S.yaw += ((S.mode === "pick" ? 0.35 : doze > 0.5 ? 0.12 : clamp(look[0], -0.5, 0.6)) - S.yaw) * 0.08;
            const snore = Math.sin(t * 1.5);
            R.tortimerDraw(g, { x, y, h, t: s.reduce ? 0 : t, seed: 5, yaw: S.yaw, pose: armMix(R.TT_POSE.cane, R.TT_POSE.riddle, S.k),
                eyes: { look: S.mode === "pick" ? [0.7, 0.1] : look, lid: mix(mix(0.38, 1, doze), 0.1, S.k) }, blink: doze > 0.9 ? 1 : 0,
                nod: doze * (0.16 + 0.05 * snore), mouth: S.mode === "pick" ? (age < 0.5 ? "o" : "smile") : doze > 0.6 ? "o" : "line",
                sy: 1 + 0.006 * Math.sin(t * 1.9) });
            if (doze > 0.95)
                for (let i = 0; i < 3; i++) {
                    const u = (t * 0.35 + i / 3) % 1;
                    g.globalAlpha = Math.sin(u * Math.PI);
                    (0, haloHand_1.c7UText)(g, "Z", x + h * 0.16 + u * 26, s.H * 0.16 + 20 - u * 40, 11 + u * 9, { seed: i, t });
                }
            g.globalAlpha = 1;
            s.wrap.dataset.mode = S.mode === "pick" ? "pick" : doze > 0.9 ? "doze" : "awake";
        },
    };
}
// BARBAROSSA guards the jar. Come near it and he steps in the way. Tap and a square drops in, and that he likes.
function barbarossa(R) {
    const S = { x: null, ph: 0, block: 0, t0: -99, mode: "stand", squares: [], n: 0, seen: 0, shut: 0 };
    const KEY = ["#56D2DF", "#EB6D83", "#6092DB", "#FFF03C", "#69C27E", "#F2994E", "#CF7B98", "#9970C4"];
    const STOP = { L: [1.7, 0.7, 2.6, { front: 1, spread: 1.2 }], R: [0.95, 4.05, 0.5, { fist: 0.25 }] };
    return {
        poke(s) { S.t0 = s.t; S.mode = "glad"; S.squares.push({ t: s.t, c: KEY[(S.n + 1) % 8], dx: rnd(S.n) - 0.5, a: rnd(S.n + 9) - 0.5 }); S.n++; if (S.squares.length > 34)
            S.squares.splice(0, 1); s.emit(S.n); },
        frame(g, s) {
            const { t, P, dt } = s, h = s.H * 0.93, y = s.H - 6, jx = Math.min(s.W * 0.7, s.W / 2 + h * 0.42), jw = h * 0.2, jh = h * 0.36, home = Math.max(h * 0.24, jx - h * 0.44);
            if (S.x == null)
                S.x = home;
            const age = t - S.t0;
            if (S.mode === "glad" && age > 2.1)
                S.mode = "stand";
            const near = P.x != null && t - P.t < 2.2 && Math.hypot(P.x - jx, P.y - (y - jh * 0.6)) < h * 0.42 && S.mode !== "glad";
            if (near)
                S.seen += dt;
            else
                S.seen = 0;
            const want = near && S.seen < 2.4 ? jx - h * 0.12 : home, d = want - S.x, step = s.reduce ? 0 : clamp(d, -h * 0.9 * dt, h * 0.9 * dt);
            S.x += step;
            S.ph += Math.abs(step) / (h * 0.22);
            const moving = Math.abs(d) > 2 && !s.reduce;
            S.block += ((near && S.seen < 2.4 && !moving ? 1 : 0) - S.block) * 0.25;
            const jar = () => {
                const ink = "#211e24", L = jx - jw / 2, T = y - jh;
                g.lineJoin = g.lineCap = "round";
                g.lineWidth = Math.max(2.4, h * 0.012);
                g.strokeStyle = ink;
                g.fillStyle = "rgba(255,255,255,.72)";
                const body = new Path2D();
                body.moveTo(L + jw * 0.16, T);
                body.lineTo(L + jw * 0.16, T + jh * 0.08);
                body.bezierCurveTo(L - jw * 0.1, T + jh * 0.2, L - jw * 0.02, T + jh * 0.3, L, T + jh * 0.5);
                body.lineTo(L + jw * 0.03, y - 5);
                body.quadraticCurveTo(L + jw * 0.05, y, L + jw * 0.14, y);
                body.lineTo(L + jw * 0.86, y);
                body.quadraticCurveTo(L + jw * 0.96, y, L + jw * 0.97, y - 5);
                body.lineTo(L + jw, T + jh * 0.5);
                body.bezierCurveTo(L + jw * 1.02, T + jh * 0.3, L + jw * 1.1, T + jh * 0.2, L + jw * 0.84, T + jh * 0.08);
                body.lineTo(L + jw * 0.84, T);
                body.closePath();
                g.fill(body);
                const q = jw * 0.19;
                S.squares.forEach((c, i) => {
                    const k = clamp((t - c.t) / 0.5, 0, 1), row = Math.floor(i / 4), sx = jx + ((i % 4) - 1.5) * q * 1.12 + c.dx * q * 0.3, sy = y - q * 0.7 - row * q * 0.86, fy = mix(T - jh * 0.9, sy, k * k), b = k >= 1 ? Math.abs(Math.sin((t - c.t - 0.5) * 14)) * Math.exp(-(t - c.t - 0.5) * 9) * q * 0.7 : 0;
                    g.save();
                    g.translate(sx, fy - b);
                    g.rotate(c.a * 0.5 + (1 - k) * 3);
                    g.fillStyle = c.c;
                    g.lineWidth = Math.max(1.5, h * 0.006);
                    g.fillRect(-q / 2, -q / 2, q, q);
                    g.strokeRect(-q / 2, -q / 2, q, q);
                    g.restore();
                });
                g.lineWidth = Math.max(2.4, h * 0.012);
                g.stroke(body);
                g.strokeStyle = "#fff";
                g.lineWidth = Math.max(2, h * 0.009);
                g.beginPath();
                g.moveTo(L + jw * 0.86, T + jh * 0.34);
                g.lineTo(L + jw * 0.87, T + jh * 0.66);
                g.stroke();
                g.save();
                g.translate(jx, T + jh * 0.24);
                g.rotate(-0.05);
                g.fillStyle = "#FFF03C";
                g.strokeStyle = ink;
                g.lineWidth = Math.max(1.8, h * 0.007);
                g.fillRect(-jw * 0.4, -jh * 0.09, jw * 0.8, jh * 0.18);
                g.strokeRect(-jw * 0.4, -jh * 0.09, jw * 0.8, jh * 0.18);
                (0, haloHand_1.c7UText)(g, "TIPS", 0, jh * 0.05, jh * 0.1, { align: "center", seed: 3, t: s.reduce ? 0 : t });
                g.restore();
            };
            const laugh = S.mode === "glad" ? Math.exp(-age * 1.4) : 0, front = S.x > jx - h * 0.3;
            if (front)
                jar();
            const look = near ? gaze(s, S.x, y - h * 0.85, 200) : S.mode === "glad" ? [0.6, 0.5] : gaze(s, S.x, y - h * 0.85) || [0.5, 0.4];
            const pose = S.mode === "glad" ? (age < 1.1 ? R.BB_POSE.belly : R.BB_POSE.peace) : S.block > 0.02 ? armMix(R.BB_POSE.rest, STOP, S.block) : near ? R.BB_POSE.rest : R.BB_POSE.mug;
            R.barbarossaDraw(g, { x: S.x, y, h, t: s.reduce ? 0 : t, seed: 9, yaw: moving ? Math.sign(d) * 0.75 : S.mode === "glad" ? 0.15 : 0.3 - 0.3 * S.block, pose,
                eyes: { look }, mouth: { shape: S.mode === "glad" ? "grin" : near ? (S.seen < 0.5 ? "o" : "line") : "smile" }, blink: 0,
                sy: 1 + laugh * 0.035 * Math.sin(age * 22), lean: moving ? Math.sin(S.ph * Math.PI * 2) * 0.05 : 0, walk: moving ? { ph: S.ph } : undefined });
            if (!front)
                jar();
            s.wrap.dataset.mode = S.mode === "glad" ? "glad" : near ? "guard" : "stand";
        },
    };
}
// TV GURL has every episode on. Tap and she flips the channel. s.data is a list of pictures; she says which one is on.
function tvgurl(R) {
    const S = { x: null, ch: -1, t0: -99, ph: 0, pics: [] };
    const flip = (s) => { if (!s.data?.length)
        return; S.ch = (S.ch + 1) % s.data.length; S.t0 = s.t; if (!S.pics[S.ch]) {
        const im = new Image();
        im.src = s.data[S.ch];
        S.pics[S.ch] = im;
    } s.emit(S.ch); };
    return {
        poke: flip,
        frame(g, s) {
            const { t, P, dt } = s, h = Math.min(s.H * 0.86, s.W * 0.98), y = s.H - 5, edge = h * 0.62, far = h * 0.8;
            if (S.x == null)
                S.x = clamp(s.W * 0.46, edge, Math.max(edge, s.W - far));
            const here = P.x != null && P.y > -30 && P.y < s.H + 30, d = here && t - S.t0 > 1.5 ? P.x - S.x : 0;
            const go = Math.abs(d) > h * 0.5 && !s.reduce ? Math.sign(d) * h * 0.55 * dt : 0;
            S.x = clamp(S.x + go, edge, Math.max(edge, s.W - far));
            S.ph += Math.abs(go) / (h * 0.34);
            const age = t - S.t0, snow = age < 0.34, jolt = age < 0.5 ? Math.exp(-age * 9) * Math.sin(age * 34) : 0, im = S.pics[S.ch];
            const picture = (q, x0, y0, w, hh) => {
                if (snow || (S.ch >= 0 && !im?.complete)) {
                    for (let i = 0; i < 90; i++) {
                        q.fillStyle = ["#fff", "#211e24", "#9FAFB4", "#F4ADBA"][Math.floor(rnd(i + Math.floor(t * 24) * 91) * 4)];
                        q.fillRect(x0 + (i % 10) * w / 10, y0 + Math.floor(i / 10) * hh / 9, w / 10 + 1, hh / 9 + 1);
                    }
                    return;
                }
                const k = Math.max(w / im.naturalWidth, hh / im.naturalHeight), W = im.naturalWidth * k, H = im.naturalHeight * k;
                q.drawImage(im, x0 + (w - W) / 2, y0 + (hh - H) / 2, W, H);
                q.fillStyle = "rgba(255,255,255,.13)";
                q.fillRect(x0, y0 + ((t * 0.3) % 1.2 - 0.1) * hh, w, hh * 0.07);
            };
            const ok = snow || (im && (!im.complete || im.naturalWidth));
            R.tvDraw(g, { x: S.x, y, h, t: s.reduce ? 0 : t, seed: 2, flip: go > 0 ? -1 : 1, walk: go ? { ph: S.ph, amt: 1 } : null, lean: jolt * 0.05, sy: 1 + jolt * 0.06,
                screen: S.ch >= 0 && ok ? picture : { mode: "face", expr: "smile", look: gaze(s, S.x, y - h * 0.5) || [0, 0] }, buttons: (i) => age < 0.4 && i === S.ch % 4 });
            s.wrap.dataset.mode = go ? "walk" : snow ? "snow" : "on";
        },
    };
}
// SMITE FORCE have the good seats. They're watching. Make a fuss behind them and they turn round.
function smite(R) {
    const row = [["bronconiusDraw", 1.12, 0.06], ["roseDraw", 1, 0], ["gilDraw", 0.86, 0.12]], S = { look: [0, 0, 0], until: [-9, -9, -9], shh: -9, last: -9 };
    const shush = (s, i) => { S.until[i] = s.t + 1.8; S.shh = s.t; S.who = i; };
    return {
        poke(s, p) { const i = p && S.x0 ? clamp(Math.round((p.x - S.x0) / S.gap), 0, 2) : 1; shush(s, i); setTimeout(() => { S.until = S.until.map(() => performance.now() / 1000 + 1.5); }, 420); },
        frame(g, s) {
            const { t, P } = s, wide = s.W > 760, H = Math.min(s.H, wide ? 300 : 200), top = s.H - H, gap = Math.min(H * 0.92, s.W / 3.2), x0 = s.W * (wide ? 0.7 : 0.5) - gap, seat = H * 0.36;
            S.x0 = x0;
            S.gap = gap;
            if (P.v > 1500 && P.y > -20 && P.y < s.H + 20 && t - S.last > 3.2) {
                S.last = t;
                shush(s, clamp(Math.round((P.x - x0) / gap), 0, 2));
            }
            row.forEach(([rig, k, up], i) => {
                const on = t < S.until[i];
                S.look[i] += ((on ? 1 : 0) - S.look[i]) * (s.reduce ? 1 : 0.24);
                const x = x0 + i * gap, h = gap * 1.42 * k, yaw = Math.PI * (1 - S.look[i]) * (i === 2 ? -1 : 1) + 0.1 * S.look[i], laugh = Math.sin(t * 1.1 + i * 2) > 0.93 ? Math.sin(t * 20) * 0.012 : 0;
                const y = s.H - seat * 0.55 + h * (0.52 - up), C = { x, y, h, t: s.reduce ? 0 : t, seed: 6 + i, yaw, sy: 1 + laugh, lean: 0.02 * Math.sin(t * 0.7 + i) };
                if (i === 0)
                    Object.assign(C, { brows: 1, mouth: "line", look: [0, 0.1] });
                if (i === 1)
                    Object.assign(C, { mouth: "line", lick: on ? ease(Math.sin(clamp((S.until[1] - t) / 1.4, 0, 1) * Math.PI)) : 0 });
                if (i === 2)
                    Object.assign(C, { pose: "clutch", worry: 1 });
                R[rig](g, C);
            });
            // the seats, over their backs
            g.lineJoin = "round";
            g.strokeStyle = "#000";
            g.lineWidth = Math.max(2.4, H * 0.016);
            for (let i = -Math.ceil(x0 / gap) - 1; x0 + i * gap < s.W + gap; i++) {
                const x = x0 + i * gap, w = gap * 0.9;
                g.fillStyle = i >= 0 && i < 3 ? "#8f2f45" : "#6d2436";
                const q = new Path2D();
                q.moveTo(x - w / 2, s.H + 8);
                q.lineTo(x - w / 2, s.H - seat * 0.72);
                q.quadraticCurveTo(x - w / 2, s.H - seat, x - w * 0.34, s.H - seat);
                q.lineTo(x + w * 0.34, s.H - seat);
                q.quadraticCurveTo(x + w / 2, s.H - seat, x + w / 2, s.H - seat * 0.72);
                q.lineTo(x + w / 2, s.H + 8);
                q.closePath();
                g.fill(q);
                g.stroke(q);
            }
            const a = t - S.shh;
            if (a < 1.7) {
                const x = x0 + S.who * gap;
                g.globalAlpha = 1 - ease((a - 1.3) / 0.4);
                (0, haloHand_1.c7UText)(g, "SHHH", clamp(x + gap * 0.5, 70, s.W - 70), top + H * 0.24 - 6 * Math.sin(Math.min(1, a * 4) * Math.PI), H * 0.15, { align: "center", col: "#FFEDED", t, seed: 5 });
                g.globalAlpha = 1;
            }
            s.wrap.dataset.mode = S.look.some(k => k > 0.5) ? "shh" : "watching";
        },
    };
}
// THE HOLOGRAMS from the game. s.data is a list of commanders; a tap folds one up and calls the next.
function hologram(R) {
    const S = { i: 0, t0: null, swap: null };
    return {
        poke(s) { if (S.swap == null)
            S.swap = s.t; },
        frame(g, s) {
            const { t, P } = s, n = s.data?.length || 1, h = Math.min(s.H * 0.68, s.W * 0.72), x = s.W / 2, y = s.H * 0.86;
            if (S.t0 == null)
                S.t0 = t;
            if (S.swap != null && t - S.swap > 0.35) {
                S.swap = null;
                S.i = (S.i + 1) % n;
                S.t0 = t;
                s.emit(S.i);
            }
            const on = s.reduce ? 1 : clamp((t - S.t0) / 0.9, 0, 1), blip = S.swap != null ? clamp((t - S.swap) / 0.35, 0, 1) : 0, d = P.x == null ? 0 : clamp((P.x - x) / 300, -0.8, 0.8);
            g.save();
            g.translate(x, y + 6);
            g.scale(1, 0.24);
            for (const [r, a] of [[0.44, 0.9], [0.36, 0.45], [0.26, 0.7]]) {
                g.beginPath();
                g.arc(0, 0, h * r * (1 + 0.012 * Math.sin(t * 3 + r * 9)), 0, 7);
                g.strokeStyle = `rgba(102,240,255,${a})`;
                g.lineWidth = 3;
                g.stroke();
            }
            g.restore();
            const beam = g.createLinearGradient(0, y, 0, y - h);
            beam.addColorStop(0, "rgba(16,166,184,.42)");
            beam.addColorStop(1, "rgba(16,166,184,0)");
            g.fillStyle = beam;
            g.beginPath();
            g.moveTo(x - h * 0.26, y + 5);
            g.lineTo(x + h * 0.26, y + 5);
            g.lineTo(x + h * 0.52, y - h);
            g.lineTo(x - h * 0.52, y - h);
            g.fill();
            if (blip < 1)
                R.holoDraw(g, { x, y, h, who: s.data?.[S.i] || "barbarossa", t: s.reduce ? 1 : t, yaw: d, gaze: [d, P.y == null ? 0 : clamp((P.y - s.H * 0.3) / 400, -0.5, 0.5)], hover: s.reduce ? 0 : 0.7, on, blip, glitch: P.v > 1800 ? 0.7 : 0, lw: 0.9 });
            s.wrap.dataset.mode = S.swap != null ? "out" : on < 1 ? "in" : "on";
            s.wrap.dataset.who = s.data?.[S.i];
        },
    };
}
// DRAW THEM: a character is a few hundred marks. Slide along and watch them go down, one at a time, in the order the pen makes them.
function marks(R) {
    const who = [["Fianna", (g, C) => R.fiannaDraw(g, { ...C, pose: "hips", expr: "smirk", fhat: true, yaw: 0.3 }), 0.74], ["Barbarossa", (g, C) => R.barbarossaDraw(g, { ...C, pose: "peace", yaw: 0.25, eyes: {}, mouth: { shape: "grin" } }), 0.94], ["Tortimer", (g, C) => R.tortimerDraw(g, { ...C, pose: "read", yaw: 0.35, eyes: { look: [-0.2, 0.5] }, mouth: "line" }), 0.92], ["Otis", (g, C) => R.otisDraw(g, { ...C, yaw: 0.6, wag: 0 }), 0.72]];
    const S = { i: 0, k: 0, total: [], t0: null, own: 0 };
    return {
        poke(s) { if (s.P.dragged > 8)
            return; S.i = (S.i + 1) % who.length; S.t0 = s.t; S.own = 0; },
        frame(g, s) {
            const { t, P } = s, [name, draw, size] = who[S.i], h = s.H * size, C = { x: s.W / 2, y: s.H - 26, h, t: 1.05, seed: 4 };
            if (S.t0 == null)
                S.t0 = t;
            const count = (limit) => {
                let n = 0;
                const cls = Object.getPrototypeOf(g), last = [];
                for (const op of ["fill", "stroke"])
                    g[op] = function (...a) { n++; if (n <= limit) {
                        cls[op].apply(g, a);
                        if (n === limit && limit < (S.total[S.i] || 0)) {
                            last.push(1);
                            g.save();
                            g.strokeStyle = "#EB6D83";
                            g.lineWidth = Math.max(3, g.lineWidth * 0.5);
                            g.globalAlpha = 0.9;
                            a[0] instanceof Path2D ? cls.stroke.call(g, a[0]) : cls.stroke.call(g);
                            g.restore();
                        }
                    } };
                try {
                    draw(g, C);
                }
                finally {
                    delete g.fill;
                    delete g.stroke;
                }
                return n;
            };
            if (!S.total[S.i])
                S.total[S.i] = count(0);
            const N = S.total[S.i], over = P.x != null && P.x > 0 && P.x < s.W && P.y > 0 && P.y < s.H;
            if (over && P.v > 0)
                S.own = t;
            const age = t - S.t0;
            if (s.reduce)
                S.k = 1;
            else if (t - S.own < 4 && over)
                S.k += (clamp((P.x - s.W * 0.08) / (s.W * 0.84), 0, 1) - S.k) * 0.35;
            else
                S.k = clamp(age / 7 > 1.6 ? (S.t0 = t, 0) : age / 7, 0, 1);
            const n = Math.round(S.k * N);
            count(n);
            g.fillStyle = "#211e24";
            g.fillRect(s.W * 0.08, s.H - 10, s.W * 0.84, 2.5);
            g.fillStyle = "#EB6D83";
            g.beginPath();
            g.arc(s.W * (0.08 + 0.84 * S.k), s.H - 9, 8, 0, 7);
            g.fill();
            g.lineWidth = 2.5;
            g.strokeStyle = "#211e24";
            g.stroke();
            if (S.said !== `${S.i}:${n}`) {
                S.said = `${S.i}:${n}`;
                s.emit({ name, n, total: N });
            }
            s.wrap.dataset.mode = name;
        },
    };
}
// THE FHAT reads along. It walks as far as you've read, grumbling, and hops when you bother it. s.data.at is 0 to 1.
function fhat(R) {
    const S = { at: 0, ph: 0, dir: 1, hop: -9, still: 0 };
    return {
        poke(s) { S.hop = s.t; },
        frame(g, s) {
            const to = s.data?.at || 0, d = to - S.at, a = s.t - S.hop, k = a < 0.6 ? Math.sin(Math.PI * a / 0.6) : 0;
            S.at = to;
            const go = Math.abs(d) > 0.0004;
            if (go) {
                S.dir = Math.sign(d);
                S.ph += Math.min(0.08, Math.abs(d) * 26);
                S.still = s.t;
            }
            const walking = s.t - S.still < 0.2 && !s.reduce;
            R.fhatDraw(g, { x: s.W / 2, y: s.H - 5, h: s.H * 0.72, t: s.reduce ? 0 : s.t, seed: 3, yaw: walking ? S.dir * 0.85 : 0.2, walk: walking ? { ph: S.ph, stride: 0.4 } : null, hop: k * 1.1, squash: a > 0.55 && a < 0.75 ? -0.14 : 0, eyes: { look: gaze(s, s.W / 2, s.H / 2) || [0, 0] } });
            s.wrap.dataset.mode = walking ? "walk" : k ? "hop" : "stand";
        },
    };
}
// THE TURNTABLE: an animator's turnaround sheet you can spin. Drag to turn them, tap for the next one along.
function turntable(R) {
    const eyes = (s, x, y) => ({ look: gaze(s, x, y) || [0, 0] });
    const CAST = [
        ["Mook", 0.8, (g, C) => R.mookDraw(g, { ...C, ...R.mmoMookIdle(C.t, { h: C.h }), pose: "rest" })], ["Mush", 0.52, (g, C) => R.mushDraw(g, C)],
        ["Finley", 0.86, (g, C) => R.finleyDraw(g, { ...C, pose: "rest", colours: "aug" })], ["Puff", 0.5, (g, C) => R.puffDraw(g, C)],
        ["Fianna and the Fhat", 0.72, (g, C) => R.fiannaDraw(g, { ...C, pose: "hips", expr: "cool", fhat: true })], ["Tortimer", 0.92, (g, C) => R.tortimerDraw(g, { ...C, pose: "cane", eyes: {}, mouth: "smile" })],
        ["Leo", 0.88, (g, C) => R.leoDraw(g, { ...C, pose: "stand", arms: R.LEO_ARMS.rest, mouth: "smile" })], ["Barbarossa", 0.95, (g, C) => R.barbarossaDraw(g, { ...C, pose: "mug", eyes: {}, mouth: { shape: "smile" } })], ["Otis", 0.62, (g, C) => R.otisDraw(g, { ...C, wag: 1 })],
        ["Bronconius", 0.86, (g, C) => R.bronconiusDraw(g, { ...C })], ["Rose", 0.8, (g, C) => R.roseDraw(g, { ...C, mouth: "smile" })], ["Gil", 0.62, (g, C) => R.gilDraw(g, { ...C })],
    ];
    const S = { i: 0, yaw: -0.35, v: 0, t0: -9, held: false, spun: 0 };
    return {
        poke(s) { if (s.P.dragged > 8)
            return; S.i = (S.i + 1) % CAST.length; S.t0 = s.t; s.emit(CAST[S.i][0]); },
        frame(g, s) {
            const { t, P, dt } = s, [, size, draw] = CAST[S.i], x = s.W / 2, y = s.H * 0.875, h = Math.min(s.H * 0.8, s.W * 1.05) * size, age = t - S.t0;
            if (P.down) {
                const v = clamp(P.vx / (s.W * 0.28), -14, 14);
                S.v = P.v ? v : S.v * 0.5;
                S.held = true;
                S.spun = t;
            }
            else {
                S.v *= Math.exp(-dt * 0.9);
                if (!s.reduce && t - S.spun > 3)
                    S.v += (0.45 - S.v) * dt;
            }
            S.yaw += S.v * dt;
            const yaw = Math.atan2(Math.sin(S.yaw), Math.cos(S.yaw));
            const rx = Math.min(s.W * 0.42, s.H * 0.5), ry = rx * 0.2;
            g.lineWidth = 3;
            g.strokeStyle = "#211e24";
            g.fillStyle = "#6092DB";
            g.beginPath();
            g.ellipse(x, y + 12, rx, ry, 0, 0, 7);
            g.fill();
            g.stroke();
            g.fillStyle = "#FFF03C";
            g.beginPath();
            g.ellipse(x, y, rx, ry, 0, 0, 7);
            g.fill();
            g.stroke();
            for (let i = 0; i < 8; i++) {
                const a = -S.yaw + i * Math.PI / 4 + Math.PI / 2, c = Math.cos(a), n = Math.sin(a), q = i ? 0.86 : 0.74;
                g.lineWidth = i ? 2.5 : 5;
                g.beginPath();
                g.moveTo(x + c * rx * q, y + n * ry * q);
                g.lineTo(x + c * rx * 0.97, y + n * ry * 0.97);
                g.stroke();
            }
            const pop = age < 0.5 ? Math.exp(-age * 8) * Math.cos(age * 26) : 0, dizzy = clamp(Math.abs(S.v) / 9, 0, 1);
            draw(g, { x, y: y + 2, h, t: s.reduce ? 0 : t, seed: 4, yaw, eyes: Math.cos(yaw) > 0.2 ? { ...eyes(s, x, y - h * 0.8), lid: dizzy * 0.5 } : {}, sy: 1 - 0.16 * pop, sx: 1 + 0.1 * pop });
            s.wrap.dataset.mode = CAST[S.i][0];
            s.wrap.dataset.yaw = yaw.toFixed(2);
        },
    };
}
// FIVE WAYS TO DRAW HIM: one walk, five looks. A tap redraws Mook in the next one.
function looks(R) {
    const LOOKS = [
        ["Marker", "#FFEDED"], ["Blueprint", "#23488f"], ["Neon", "#120f1f"], ["Cut paper", "#d9a066"], ["Little squares", "#F6E7C8"],
    ];
    const S = { i: 0, t0: -9, d: 0, tiny: null }, GLOW = ["#ff5d8f", "#4fd8ff", "#fff03c", "#7dffb2"];
    return {
        poke(s) { S.i = (S.i + 1) % LOOKS.length; S.t0 = s.t; s.emit(LOOKS[S.i][0]); },
        frame(g, s) {
            const { t, dt } = s, [name, bg] = LOOKS[S.i], h = Math.min(s.H * 0.8, s.W * 0.95), x = s.W / 2, y = s.H - s.H * 0.09, u = clamp((t - S.t0) / 0.45, 0, 1), was = LOOKS[(S.i + LOOKS.length - 1) % LOOKS.length][1];
            S.d += s.reduce ? 0 : h * 0.42 * dt;
            g.fillStyle = S.t0 < 0 || u >= 1 ? bg : was;
            g.fillRect(0, 0, s.W, s.H);
            if (u < 1) {
                g.fillStyle = bg;
                g.beginPath();
                g.arc(x, y - h * 0.4, ease(u) * Math.hypot(s.W, s.H), 0, 7);
                g.fill();
            }
            if (name === "Blueprint") {
                g.strokeStyle = "rgba(255,255,255,.17)";
                g.lineWidth = 1;
                g.beginPath();
                for (let q = 20; q < s.W; q += 28) {
                    g.moveTo(q, 0);
                    g.lineTo(q, s.H);
                }
                for (let q = 12; q < s.H; q += 28) {
                    g.moveTo(0, q);
                    g.lineTo(s.W, q);
                }
                g.stroke();
            }
            const w = R.mmoMookWalk(S.d, { h }), C = { ...w, x, y, h, t: s.reduce ? 0 : t, seed: 1, yaw: 0.72, hose: 1.6, noodle: 0.6 };
            const cls = Object.getPrototypeOf(g), patch = (o) => { let n = 0; for (const op of ["fill", "stroke"])
                g[op] = function (...a) { n++; g.save(); if (o[op](n) !== false)
                    cls[op].apply(g, a); g.restore(); }; try {
                R.mookDraw(g, C);
            }
            finally {
                delete g.fill;
                delete g.stroke;
            } };
            const cut = () => { g.shadowColor = "rgba(60,30,10,.5)"; g.shadowBlur = 5; g.shadowOffsetX = 5; g.shadowOffsetY = 7; };
            if (name === "Marker")
                R.mookDraw(g, C);
            else if (name === "Blueprint")
                patch({ fill: () => { g.fillStyle = "#23488f"; }, stroke: () => { if (!inky(g.strokeStyle))
                        g.strokeStyle = "#23488f";
                    else {
                        if (g.lineWidth < h * 0.02)
                            g.lineWidth *= 0.62;
                        g.strokeStyle = "#eaf4ff";
                    } } });
            else if (name === "Neon")
                patch({ fill: () => { g.fillStyle = "#120f1f"; }, stroke: (n) => { if (!inky(g.strokeStyle)) {
                        g.strokeStyle = "#120f1f";
                        return;
                    } g.strokeStyle = GLOW[Math.floor(n / 7) % 4]; g.shadowColor = g.strokeStyle; g.shadowBlur = 16; if (g.lineWidth < h * 0.02)
                        g.lineWidth *= 0.7; } });
            else if (name === "Cut paper")
                patch({ fill: cut, stroke: () => inky(g.strokeStyle) ? false : cut() });
            else {
                const q = Math.max(6, Math.round(h / 44)), W = Math.ceil(s.W / q), H = Math.ceil(s.H / q);
                if (!S.tiny)
                    S.tiny = document.createElement("canvas");
                if (S.tiny.width !== W || S.tiny.height !== H) {
                    S.tiny.width = W;
                    S.tiny.height = H;
                }
                const k = S.tiny.getContext("2d", { willReadFrequently: true });
                k.setTransform(1, 0, 0, 1, 0, 0);
                k.clearRect(0, 0, W, H);
                k.scale(1 / q, 1 / q);
                R.mookDraw(k, { ...C, lw: 1.5, wob: 0 });
                const px = k.getImageData(0, 0, W, H).data;
                for (let j = 0; j < H; j++)
                    for (let i = 0; i < W; i++) {
                        const o = (j * W + i) * 4;
                        if (px[o + 3] < 110)
                            continue;
                        const r = rnd(i * 7.3 + j * 31.7);
                        g.fillStyle = `rgb(${px[o]},${px[o + 1]},${px[o + 2]})`;
                        g.fillRect(i * q + r * 1.6, j * q + (1 - r) * 1.6, q - 1.8, q - 1.8);
                    }
            }
            s.wrap.dataset.mode = name;
        },
    };
}
// OTIS is out looking for the page you wanted. He comes when you call.
function otis(R) {
    const S = { x: null, dir: 1, ph: 0, to: null, zoom: -9, wait: 0 };
    return {
        poke(s, p) { S.to = p ? p.x : s.W * rnd(s.t); S.zoom = s.t; },
        frame(g, s) {
            const { t, dt } = s, h = Math.min(s.H * 0.72, s.W * 0.5), y = s.H - 6, edge = h * 0.7;
            if (S.x == null) {
                S.x = s.W * 0.3;
                S.wait = t + 1.2;
            }
            if (S.to == null && t > S.wait)
                S.to = edge + rnd(Math.floor(t * 3)) * (s.W - edge * 2);
            const fast = t - S.zoom < 2.5, d = S.to == null ? 0 : clamp(S.to, edge, s.W - edge) - S.x, go = s.reduce ? 0 : clamp(d, -h * dt * (fast ? 2.6 : 0.6), h * dt * (fast ? 2.6 : 0.6));
            if (S.to != null && Math.abs(d) < 3) {
                S.to = null;
                S.wait = t + 1.6 + rnd(t) * 2;
            }
            if (go) {
                S.dir = Math.sign(go);
                S.ph += Math.abs(go) / (h * 0.42);
            }
            S.x += go;
            const hop = go ? Math.abs(Math.sin(S.ph * Math.PI)) : 0;
            R.otisDraw(g, { x: S.x, y: y - hop * h * 0.09, h, t: s.reduce ? 0 : t, seed: 2, yaw: go ? S.dir * 1.05 : 0.35 * S.dir, wag: fast ? 2.4 : 1, lean: go ? Math.cos(S.ph * Math.PI * 2) * 0.05 : 0, screen: { expr: fast ? "happy" : go ? "smile" : "wide" }, zoom: fast ? 1 : 0 });
            s.wrap.dataset.mode = go ? (fast ? "zoom" : "trot") : "sniff";
        },
    };
}

},{"react":1,"./haloHand":11}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = FaultyDoorway;
const react_router_dom_1 = require("react-router-dom");
require("../styles/faultyTolerance.css");
function FaultyDoorway() {
    return __R.createElement("section", { className: "ft-doorway wrap", "aria-labelledby": "ft-door-title" },
        __R.createElement("img", { src: "/images/faulty-tolerance/one-good-look.jpg", alt: "Lo, blue and round, beside the smaller yellow Kip in One Good Look", loading: "lazy", width: "1280", height: "720" }),
        __R.createElement("div", null,
            __R.createElement("p", { className: "ft-door-kicker" }, "Meanwhile, on the aqueduct\u2026"),
            __R.createElement("h3", { id: "ft-door-title" }, "Faulty Tolerance"),
            __R.createElement("p", null, "Two robot engineers. Small repairs. Occasionally, a much bigger question."),
            __R.createElement(react_router_dom_1.Link, { className: "ft-button", to: "/faulty-tolerance" },
                "Meet Kip & Lo ",
                __R.createElement("span", { "aria-hidden": "true" }, "\u2197"))));
}

},{"react":1,"react-router-dom":8,"../styles/faultyTolerance.css":34}],
[function(module,exports,require){
},{}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ContactLinks;
const show_1 = require("../content/show");
// The address is also plain text: a mailto link does nothing in a browser with no mail app set up.
function ContactLinks() {
    return __R.createElement("div", { className: "contact-links" },
        __R.createElement("div", { className: "actions" },
            __R.createElement("a", { className: "button button-yellow", href: `mailto:${show_1.EMAIL}` }, "Email Mook"),
            __R.createElement("span", { className: "contact-address" }, show_1.EMAIL)),
        __R.createElement("div", { className: "actions contact-places" },
            __R.createElement("a", { className: "text-link", href: show_1.LINKEDIN_URL, target: "_blank", rel: "noreferrer" }, "LinkedIn"),
            __R.createElement("a", { className: "text-link", href: show_1.GITHUB_URL, target: "_blank", rel: "noreferrer" }, "GitHub"),
            __R.createElement("a", { className: "text-link", href: show_1.CHANNEL_URL, target: "_blank", rel: "noreferrer" }, "YouTube")));
}

},{"react":1,"../content/show":12}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HarborIllustration = HarborIllustration;
exports.default = FirstRoad;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const Shelf_1 = __importDefault(require("../components/Shelf"));
require("./FirstRoad.css");
const playRoot = `${"/"}first-road/play/`;
function HarborIllustration() {
    return (__R.createElement("svg", { className: "first-road-art", viewBox: "0 0 620 448", "aria-hidden": "true", focusable: "false" },
        __R.createElement("defs", null,
            __R.createElement("pattern", { id: "fr-water-lines", width: "38", height: "21", patternUnits: "userSpaceOnUse", patternTransform: "rotate(-9)" },
                __R.createElement("path", { d: "M4 11h16m9 0h5", stroke: "#c6d5c0", opacity: ".23", fill: "none" })),
            __R.createElement("pattern", { id: "fr-paper-grid", width: "38", height: "38", patternUnits: "userSpaceOnUse" },
                __R.createElement("path", { d: "M38 0H0V38", fill: "none", stroke: "#556659", opacity: ".12" }))),
        __R.createElement("rect", { width: "620", height: "448", fill: "#e5ddbe" }),
        __R.createElement("rect", { width: "620", height: "448", fill: "url(#fr-paper-grid)" }),
        __R.createElement("circle", { className: "fr-sun", cx: "435", cy: "114", r: "53", fill: "#e9ab69", stroke: "#273531", strokeWidth: "2" }),
        __R.createElement("path", { d: "M0 189 96 136l86 32 112-66 125 86 89-54 112 37v104H0z", fill: "#b5b697", stroke: "#273531", strokeWidth: "2" }),
        __R.createElement("path", { d: "M0 218 102 195l93 36 130-56 91 44 102-35 102 11v88H0z", fill: "#899981", stroke: "#273531", strokeWidth: "2" }),
        __R.createElement("path", { d: "M0 273c103-36 159 23 218-4s158-71 237-28 106 44 165 17v190H0z", fill: "#426c6a", stroke: "#253a35", strokeWidth: "2" }),
        __R.createElement("path", { d: "M0 273c103-36 159 23 218-4s158-71 237-28 106 44 165 17v190H0z", fill: "url(#fr-water-lines)" }),
        __R.createElement("path", { d: "M0 244 139 219l51 38-73 32L0 287m620-63-116 17-47 52 42 35 121 6", fill: "#c2b58c", stroke: "#273531", strokeWidth: "2" }),
        __R.createElement("path", { d: "m0 272 117-1 18 11m-73-43v33m46-42v38m512-18-114 18-31 36m66-48-30 59m78-66-12 77", fill: "none", stroke: "#5a6558", strokeWidth: "2" }),
        __R.createElement("path", { d: "M75 231v-41m-25-2 25-24 25 24zm13 12c0-12 24-12 24 0l4 10H58z", fill: "#c67752", stroke: "#273531", strokeWidth: "3", strokeLinejoin: "round" }),
        __R.createElement("path", { d: "M493 237v-47l31-34 33 22v47l-31 17z", fill: "#a7624d", stroke: "#273531", strokeWidth: "3" }),
        __R.createElement("path", { d: "m484 193 39-45 43 27-8 7-35-24-34 45z", fill: "#d8a276", stroke: "#273531", strokeWidth: "3" }),
        __R.createElement("path", { d: "M523 239v-31l14-5v30", fill: "#273531" }),
        __R.createElement("path", { d: "M99 332c36 15 104 35 150 29m146-8c59-29 77-38 132-32", fill: "none", stroke: "#f5df99", strokeWidth: "3", strokeLinecap: "round", strokeDasharray: "2 10" }),
        __R.createElement("g", { className: "fr-boat" },
            __R.createElement("g", { className: "fr-rock" },
                __R.createElement("path", { d: "m249 344 44 55 99-13 33-56z", fill: "#363c36", stroke: "#273531", strokeWidth: "4", strokeLinejoin: "round" }),
                __R.createElement("path", { d: "m257 343 38 43 95-14 34-42-102 21z", fill: "#b5674d", stroke: "#273531", strokeWidth: "3", strokeLinejoin: "round" }),
                __R.createElement("path", { d: "M329 352V218m0 0-53 119 53-14zm2 1 55 104-55 8z", fill: "#f5e7b7", stroke: "#273531", strokeWidth: "3", strokeLinejoin: "round" }),
                __R.createElement("path", { d: "m331 215 36 11-36 15z", fill: "#bd6449", stroke: "#273531", strokeWidth: "2" })))));
}
// Tap the water and the paper boat goes there. Tap the sun and the day ends.
function SailingHarbor() {
    const ref = (0, react_1.useRef)(null), [boat, setBoat] = (0, react_1.useState)({ x: 0, y: 0, k: 1, way: 1, s: 0 }), [night, setNight] = (0, react_1.useState)(false);
    const sail = (e) => {
        const box = ref.current.querySelector("svg").getBoundingClientRect();
        let x = 95 + ((boat.x + 337 - 95 + 215) % 430), y = 356; // Enter: on to the next mooring
        if (e.detail) {
            x = (e.clientX - box.left) / box.width * 620;
            y = (e.clientY - box.top) / box.height * 448;
            if (Math.hypot(x - 435, y - 114) < 70) {
                setNight(n => !n);
                return;
            }
        }
        y = Math.max(300, Math.min(430, y));
        x = Math.max(80, Math.min(540, x));
        const next = { x: x - 337, y: y - 372, k: 0.52 + (y - 300) / 130 * 0.62 };
        setBoat({ ...next, way: Math.abs(next.x - boat.x) < 4 ? boat.way : Math.sign(next.x - boat.x), s: Math.max(0.9, Math.hypot(next.x - boat.x, next.y - boat.y) / 130) });
    };
    return __R.createElement("button", { type: "button", ref: ref, className: `fr-harbor${night ? " fr-night" : ""}`, onClick: sail, "aria-label": "Paper Harbor. Send the boat somewhere", style: { "--x": `${boat.x}px`, "--y": `${boat.y}px`, "--k": boat.k, "--way": boat.way, "--s": `${boat.s}s` } },
        __R.createElement(HarborIllustration, null));
}
function FirstRoad() {
    (0, react_1.useEffect)(() => {
        const previousTitle = document.title;
        document.title = "First Road · In Dev";
        return () => { document.title = previousTitle; };
    }, []);
    return (__R.createElement("article", { className: "first-road" },
        __R.createElement("div", { className: "wrap" },
            __R.createElement("section", { className: "first-road-hero", "aria-labelledby": "first-road-title" },
                __R.createElement("div", { className: "first-road-intro" },
                    __R.createElement("p", { className: "first-road-kicker" },
                        __R.createElement("span", { className: "first-road-badge" }, "IN DEV"),
                        " A playable RPG by Sean DiMarco"),
                    __R.createElement("h1", { id: "first-road-title" }, "First Road"),
                    __R.createElement("p", { className: "first-road-deck" }, "Set out with a familiar and get to know the towns that keep the road alive."),
                    __R.createElement("p", { className: "first-road-summary" }, "Explore Brindlewick, take on a job with your familiar, or stay awhile and play something the neighbors made."),
                    __R.createElement("div", { className: "first-road-actions" },
                        __R.createElement("a", { className: "first-road-button", href: `${playRoot}adventure.html` }, "Play First Road"),
                        __R.createElement("a", { className: "first-road-secondary", href: `${playRoot}paper-harbor.html` }, "Try Paper Harbor")),
                    __R.createElement("p", { className: "first-road-note" }, "The 3D adventure needs WebGL 2 and saves in this browser. Paper Harbor runs without WebGL and doesn\u2019t touch your save.")),
                __R.createElement("figure", { className: "first-road-plate" },
                    __R.createElement(SailingHarbor, null),
                    __R.createElement("figcaption", null, "Paper Harbor \u2022 Tap the water to send the boat out"))),
            __R.createElement("section", { className: "first-road-fieldnotes", "aria-labelledby": "first-road-fieldnotes-title" },
                __R.createElement("h2", { id: "first-road-fieldnotes-title" }, "Upper Steps demo"),
                __R.createElement("p", null,
                    __R.createElement("a", { className: "first-road-secondary", href: playRoot }, "Play the earlier demo")),
                __R.createElement("div", { className: "first-road-guides" },
                    __R.createElement("div", null,
                        __R.createElement("h3", null, "Brindlewick\u2019s paper theatre"),
                        __R.createElement("p", null, "June puts the town onstage. Guide a paper captain home through three tiny route puzzles.")),
                    __R.createElement("div", null,
                        __R.createElement("h3", null, "The waterworks"),
                        __R.createElement("p", null, "Work alongside your familiar and follow a missing shift note from the orchard to the Rain Engine Junction.")),
                    __R.createElement("div", null,
                        __R.createElement("h3", null, "The Upper Steps"),
                        __R.createElement("p", null, "Move a windbreak at the station\u2019s little boat trough so both toy boats make it to the dock."))),
                __R.createElement("p", null,
                    __R.createElement(react_router_dom_1.Link, { className: "first-road-secondary", to: "/" }, "Back to Mook and Mush"))),
            __R.createElement(Shelf_1.default, null))));
}

},{"react":1,"react-router-dom":8,"../components/Shelf":14,"./FirstRoad.css":37}],
[function(module,exports,require){
},{}],
[function(module,exports,require){const __R=require("react");
"use strict";
// The breakdowns: how the show is actually made, for animators and creative technologists.
// Every fact here comes from the production record (the show bible, the episode reports and
// the measurements made at the time). Newest first. A body block is a paragraph (a string),
// { h } a sub-heading, { list } a bulleted list, { img, alt } a picture, { clip, alt } a silent loop,
// { pair: [{ src, label }, …] } two pictures side by side, { script, see } a line of script,
// { facts } the numbers, or { credits } who did what. `clip` on the post itself leads with a loop.
// ✅ RELEASE STEP: when an episode goes up on YouTube, add it to episodes.js AND add its
// breakdown here, at the top, with episodeId set. See docs/release-checklist.md.
Object.defineProperty(exports, "__esModule", { value: true });
exports.breakdowns = void 0;
exports.breakdowns = [
    {
        slug: "room-for-everyone", title: "Room for Everyone: a ship with Mook’s face on it", publishedAt: "2026-12-29", category: "Episode breakdown", episodeId: "room-for-everyone",
        summary: "How a ship went from Mook’s paintings to the sky, and what happened to the thumbs.",
        image: "/images/breakdowns/ship-ready.jpg", imageAlt: "First flight, over the roofs of Mowersville", clip: "room-for-everyone",
        body: [
            { h: "A ship split like his face" },
            "Mook’s ship comes from three of his 2021 paintings. The first model had a blue hull. Then he had a better idea: “Mook’s ship should be split like his face, that’s even better.”",
            { pair: [{ src: "/images/breakdowns/ship-first.jpg", label: "First: a blue hull" }, { src: "/images/breakdowns/ship-locked.jpg", label: "Locked: split down the middle" }] },
            { pair: [{ src: "/images/breakdowns/mook-front.jpg", label: "Mook’s own drawing of Mook" }, { src: "/images/breakdowns/ship-front.jpg", label: "The ship, from the front" }] },
            "In the episode, he draws the nose of it himself before he builds it.",
            { img: "/images/breakdowns/ship-sketch.jpg", alt: "The sketch, in the episode" },
            { img: "/images/breakdowns/ship-ready.jpg", alt: "The finished ship in the hangar" },
            { h: "The thumbs" },
            "The TV show inside the episode, HallowMint Madness, was the first scene finished. Mook watched it and had one note: the thumbs were on the wrong side. The fix went into the hands themselves, so every shot with those characters came out right.",
            { pair: [{ src: "/images/breakdowns/thumbs-1.jpg", label: "Before: thumb outside" }, { src: "/images/breakdowns/thumbs-2.jpg", label: "After: thumb inside" }] },
            { h: "Three tries at the look" },
            "This episode was started in the splat-drawn world from the December 4 update, then tried in Unreal Engine. The finished one is GeoV’s ink line. The sound was locked in November, and it stayed the same through all three.",
            { h: "As made" },
            { facts: [["15:25", "minutes"], ["19", "scenes"], ["157", "lines of dialogue"], ["12", "drawings a second"]] },
            { img: "/images/show/sheet-room-for-everyone.jpg", alt: "Forty frames from across the episode" },
            { credits: [["Mook", "The characters, the ship, the world, and the notes."], ["Claude", "The animation, made in GeoV Studio."]] },
        ]
    },
    {
        slug: "nothing-comes-after-nine", title: "Nothing Comes After Nine: paintings that became gods", publishedAt: "2026-12-29", category: "Film breakdown", film: "Nothing Comes After Nine",
        summary: "Mook’s paintings on one side. What they turned into on the other.",
        image: "/images/breakdowns/nine-title.jpg", imageAlt: "A 1 and a 0, side by side: together they make ten", clip: "nine-ten",
        body: [
            { h: "From the wall to the film" },
            "The cast and the places started as Mook’s paintings and drawings. Shapes, colours and brush marks carried over. Everything was drawn again for the film.",
            { pair: [{ src: "/images/breakdowns/nine-frog-a.jpg", label: "Mook’s frog" }, { src: "/images/breakdowns/nine-frog-b.jpg", label: "Two, who never agrees with itself" }] },
            { pair: [{ src: "/images/breakdowns/nine-spirals-a.jpg", label: "Mook’s spiral sky" }, { src: "/images/breakdowns/nine-spirals-b.jpg", label: "The sky when they make ten" }] },
            { pair: [{ src: "/images/breakdowns/nine-nested-a.jpg", label: "Mook’s walker made of squares" }, { src: "/images/breakdowns/nine-nested-b.jpg", label: "One, made of what he remembers" }] },
            { pair: [{ src: "/images/breakdowns/nine-window-a.jpg", label: "Mook’s kneeling figure" }, { src: "/images/breakdowns/nine-window-b.jpg", label: "One, about to let the light go" }] },
            { pair: [{ src: "/images/breakdowns/nine-edge-a.jpg", label: "Mook’s cliff" }, { src: "/images/breakdowns/nine-edge-b.jpg", label: "The edge of everything" }] },
            { pair: [{ src: "/images/breakdowns/nine-valley-a.jpg", label: "Mook’s moon valley" }, { src: "/images/breakdowns/nine-valley-b.jpg", label: "The long road" }] },
            { h: "Paint that stops" },
            "Every picture is painted by code, in thousands of strokes. While the count runs, the brush marks in the sky keep swimming. When it stops, they stop too, and bare canvas eats in from the edges.",
            { img: "/images/breakdowns/nine-bare.jpg", alt: "The count has stopped: the canvas comes back" },
            { h: "Feet going backwards" },
            "In three shots, One walked forward while his feet stepped back. The walk was fixed. Here he is on the road again, with the dog.",
            { clip: "nine-walk", alt: "After the fix" },
            { h: "As made" },
            { facts: [["9:52", "minutes"], ["80", "shots"], ["12", "drawings a second"], ["0", "voices"]] },
            { credits: [["Mook", "The paintings and drawings, the ten numbers and their colours, Mush and Bloom, and the world."], ["Claude", "The story and its words, the animation, the music and the sounds."]] },
        ]
    },
    {
        slug: "long-division", title: "Long Division: from one line of script to a shot", publishedAt: "2026-12-29", category: "Film breakdown", film: "Long Division",
        summary: "Two shots from episode one, next to the words they were made from.",
        image: "/images/breakdowns/division-red.jpg", imageAlt: "The thief jumps, and her coat fills like a sail", clip: "long-division-fall",
        body: [
            { h: "The script" },
            "Nobody speaks in this season, so the script says what we see. One row, one shot. The fall at the top of this page started as this:",
            { script: "Shot 19. Eight seconds.", see: "They jump. The coat fills like a sail. Canyon walls go by, windows, a woman watering a plant, Quarter’s hat falling beside them." },
            { h: "A shot with one word in it" },
            { script: "Shot 27. Eight seconds.", see: "She is about to say it. She sees the note. She reads it. The smile goes back in where it came from.", who: "Spare:", say: "No." },
            { clip: "long-division-no", alt: "The same shot, finished. The whole scene is in her face." },
            { h: "The giant was already painted" },
            "The city counts its days by a giant’s footsteps. The giant is Mook’s, from a painting in a frame.",
            { pair: [{ src: "/images/breakdowns/division-giant-a.jpg", label: "Mook’s painting" }, { src: "/images/breakdowns/division-giant-b.jpg", label: "Over the city, in the rain" }] },
            { h: "Two colours each" },
            "Everybody is split down the middle, the way Mook draws people. In this city the split means something: the left half is who you are, the right half is who came before you.",
            { img: "/images/breakdowns/division-table.jpg", alt: "Sunday dinner, episode two. Follow the colours along the table." },
            { h: "Hands that looked like horns" },
            "The open hand had its outside fingers longest, so it read as a pair of horns. The middle fingers became the long ones, and the shots that used that hand were painted again.",
            { pair: [{ src: "/images/breakdowns/division-hand-1.jpg", label: "Before" }, { src: "/images/breakdowns/division-hand-2.jpg", label: "After" }] },
            { h: "As made" },
            { facts: [["10", "episodes"], ["41", "minutes"], ["327", "shots"], ["0", "voices"]] },
            { credits: [["Mook", "The idea of a gritty sci-fi noir season, the paintings it grew from, the split figures, the giant, and the number colours."], ["Claude", "The story, the new characters, the animation, the music and the sounds."]] },
        ]
    },
    {
        slug: "kindling", title: "Kindling: the same film, drawn twice", publishedAt: "2026-12-29", category: "Film breakdown", film: "Kindling",
        summary: "The first version was finished. Then Mook sent more of his art, and all 68 shots were drawn again.",
        image: "/images/breakdowns/kindling-campfire-2.jpg", imageAlt: "A fire made of painted squares", clip: "kindling-fire",
        body: [
            { h: "First version, second version" },
            "Same story, same timing, same music. What changed is how much of Mook’s own hand is in it: trees with leaves of his squares, his curled brush strokes in the sky, a wobblier line.",
            { tall: true, pair: [{ src: "/images/breakdowns/kindling-campfire-1.jpg", label: "First" }, { src: "/images/breakdowns/kindling-campfire-2.jpg", label: "Second" }] },
            { tall: true, pair: [{ src: "/images/breakdowns/kindling-book-1.jpg", label: "First" }, { src: "/images/breakdowns/kindling-book-2.jpg", label: "Second" }] },
            { tall: true, pair: [{ src: "/images/breakdowns/kindling-face-1.jpg", label: "First" }, { src: "/images/breakdowns/kindling-face-2.jpg", label: "Second: closer, and a hand to his mouth" }] },
            { h: "Out of the notebook" },
            "Two pages of Mook’s notebook became a whole set.",
            { pair: [{ src: "/images/breakdowns/kindling-notebook-a.jpg", label: "Little frames" }, { src: "/images/breakdowns/kindling-notebook-b.jpg", label: "A city" }] },
            { img: "/images/breakdowns/kindling-notebook-c.jpg", alt: "The same lines, in the film" },
            { h: "The ground is a painting" },
            "Mook and Mush fall through real paintings. Even the squares Mook talks in are cut from watercolours.",
            { pair: [{ src: "/images/breakdowns/kindling-circles-a.jpg", label: "The painting" }, { src: "/images/breakdowns/kindling-circles-b.jpg", label: "The floor they stand on" }] },
            { pair: [{ src: "/images/breakdowns/kindling-island-a.jpg", label: "The painting" }, { src: "/images/breakdowns/kindling-island-b.jpg", label: "The island he lands on" }] },
            { h: "A fall that flickered" },
            "Falling past that many small squares made the picture flash. The paintings now go by more slowly, and the walls are blurred. The film still has fast pictures, so its page says so.",
            { h: "As made" },
            { facts: [["4:24", "minutes"], ["68", "shots"], ["2", "versions"], ["0", "voices"]] },
            { credits: [["Mook", "The paintings, the notebook, and Mook and Mush."], ["Claude", "The story, the animation, the music and the sounds, made in GeoV Studio."]] },
        ]
    },
    {
        slug: "production-update-the-build-out", title: "Production update: building the whole world again, one pass at a time", publishedAt: "2026-12-04", category: "Production update",
        summary: "In early December, every set, character, outfit and card from the first seventeen episodes started being rebuilt in a new way. This is where it stood.",
        image: "/images/show/build-out/cloister-hero.jpg", imageAlt: "The Cloister, rebuilt: the front at golden hour",
        body: [
            "Update, December 29: Episode 18 is out, made in GeoV Studio. This post is from December 4 and shows the rebuilt world as it stood then.",
            "The next episode is late, on purpose. In early December the show found a new way to be made, and the first thing built that way looked good enough that Mook made the call: before Episode 18, build everything the first seventeen episodes imagined this way. Every set and prop, the whole cast, every outfit from Get Ready With Me, every HALO card. His words: “all these little amazing details and attention are very much worth the effort.”",
            { h: "The handle" },
            "Until now a scene in the show was its geometry: faces and shapes, drawn flat. The new way keeps the show’s own small data file, the .geo, but treats it as a handle. The handle is drawn out by small node trees into millions of soft points, called splats, and lit in Blender’s Cycles renderer with real light: sun, sky, lamps, bounce. Every part of a set is told what it is made of (wood with grain, brass, glass, brick, a knit blanket, a tufted rug) and that decides how it is drawn.",
            { img: "/images/show/build-out/cast-lineup.jpg", alt: "The cast line-up, drawn the new way" },
            { h: "The Cloister, in ten passes" },
            "The first full set is the Cloister, from the outside. It was built in ten passes. Each pass rendered the set from fifteen cameras, looked at every frame, ran a four-part critique (composition, lived-in detail, does-this-make-sense, light and colour), and then built the fixes. The early passes were about shape and light. The late ones were about life: a blanket heap and pillows on the roof, puddles and moss, a hammock, laundry and a windsock all leaning in the same breeze, a cable running through the hedge, mown stripes in the lawn, a lamp pool on the stepping stones by the east door. Mook on pass ten: “Every thing looks amazing!”",
            { img: "/images/show/build-out/cloister-front.jpg", alt: "The Cloister: the front steps and the forecourt" },
            { img: "/images/show/build-out/cloister-groove.jpg", alt: "The Groove, crashed into the lawn: the hubcap off, a furrow behind it, a pillow pressed against the window" },
            { img: "/images/show/build-out/cloister-roof.jpg", alt: "The roof: the dome, the blanket heap and the open hatch" },
            { img: "/images/show/build-out/cloister-hangar.jpg", alt: "The hangar" },
            { img: "/images/show/build-out/cloister-back.jpg", alt: "The back of the Cloister" },
            { h: "Mook’s room, and a telescope that works" },
            "Mook’s bedroom was the first room drawn this way, and it holds the first working prop: a brass telescope with three real glass lenses (an objective, an erector so the picture is the right way up, and an eyepiece), about 12 times, focused by the spacing of the lenses. Cycles bends real light through the glass, so looking through the eyepiece shows the painting on his wall, magnified. Mook: it “made me so happy.”",
            { img: "/images/show/build-out/bedroom.jpg", alt: "Mook’s bedroom" },
            { img: "/images/show/build-out/telescope.jpg", alt: "The brass telescope" },
            { img: "/images/show/build-out/eyepiece.jpg", alt: "Through the eyepiece: the bedroom painting, magnified down to its splats" },
            { h: "What comes next" },
            "The rest of the world, set by set, from a list of 296 sets and props across the first seventeen episodes. The cast, including a new Mush. Every outfit from Get Ready With Me. Every HALO card. One thing at a time, judged by eye before it moves on. Episode 18 is written and its audio is locked; it will be made in this world once it is built.",
        ]
    },
    {
        slug: "get-ready-with-me", title: "Get Ready With Me: the first episode made in the new engine", publishedAt: "2026-11-17", category: "Episode breakdown", episodeId: "get-ready-with-me",
        summary: "A fashion show at the Playhouse, and the first full test ride of the show’s own runtime, with rebuilt characters, new face kits and outfits that stay on model.",
        image: "/images/show/ep-get-ready-with-me.jpg", imageAlt: "Get Ready With Me: Finley",
        body: [
            "Mook’s idea: Finley and Puff give TV Gurl a makeover, and the whole town enters a fashion show. His tone note: a girl power episode, “girly but like Kathleen Hanna kinda girly.” His production call: “we start ep 16 using gstack and new updated character designs and workflow and everything, give it a real test ride in a new episode.”",
            { h: "A new engine" },
            "Episodes 3 to 15 were animated and exported in GeoV Studio. This one runs on the geo runtime, with the cast rebuilt in it. The audio law did not change: voices, then the dialogue timeline, then the score, then the lock, then picture.",
            { h: "Faces and outfits" },
            "A new face kit: 16 keys and a face sheet for each of 24 characters. The episode doubles as a test of dressing one character many ways while keeping them on model. Puff gets a new studded bow.",
            { h: "Feet in the ground" },
            "Mook: “TV Gurl’s feet are in the ground.” Her rig was right. The fault was in compositing: each figure was drawn as one flat cel, so a foot away from the lens landed a few pixels low and the floor won. The fix went into the comp, for every character.",
            { h: "What TV Gurl sees" },
            "Her point-of-view frames are drawn the way her eyes read them, at 16 by 16.",
            { h: "Still being worked on" },
            "Finley’s sleeves and skirt don’t follow her arms and hips, which Mook said reads like “a weird fashion choice.” Cloth that follows through starts in the next episode, with a fabric check in every pass.",
            { h: "As made" },
            "8 minutes 46 seconds, 14 scenes, 84 lines of dialogue and 12,632 frames at 24 a second, finished at 1080p. Mook: “this episode is our best yet, humor is coming through and the clipping issues are much better.” And on Puff walking the runway uninvited: “my favorite bit yet.”",
            { img: "/images/show/sheet-get-ready-with-me.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "the-bowl", title: "The Bowl: a drained lake, skating with weight, and three masters", publishedAt: "2026-11-13", category: "Episode breakdown", episodeId: "the-bowl",
        summary: "The lake becomes a skate bowl, the skating is rebuilt from real reference, and the episode is mastered three times: the cut, the clean-up, the look.",
        image: "/images/show/ep-the-bowl.jpg", imageAlt: "The Bowl: Mook",
        body: [
            "Mook scrapped the episode first planned for this slot. His read: the episodes doing well have “a lot of action, good set pieces, and good examples of the world building.” His brief for the new one: “the fun should be nailing down the show production quality so that mistakes like lip movement or clipping or characters phasing through objects are resolved.” So overnight the lake leaves. The only lake on Dwarf is a huge dry bowl with a warm, humming hatch at the bottom, Tortimer says nobody goes down there, and Finley drops in anyway.",
            { h: "The bowl" },
            "The drained lake is one height function: quarter-pipe walls from 2.6 metres at the shallow end to 7 at the deep end, a port with 24 bolts, and a refill where the water climbs the real contour.",
            { h: "Skating, twice" },
            "Mook on the first pass: “the blur looks terrible … I really hate lazy weightless sliding.” Version two was built from eight skate videos he sent. Lines are timed by gravity, and the body reads the physics: lean, tuck, a landing that absorbs, a push from a planted foot.",
            { h: "Fix the set, not the camera" },
            "Mook’s rule from this episode: “fix the houses and the steps, not the camera.” The town’s houses became closed boxes. The Cloister’s stairs took five notes. The cause was the lawn being painted before the steps, so from a low lens the steps looked pasted on. The lawn is now cut into strips and sorted with the stairs. Mook: “so much cleaner, great job, looks good! Even the sit works well!”",
            { h: "Three masters" },
            "Version 1 was the cut. Version 2 was the clean-up, with a new cold open: the moons, the ripple, then a whirlpool 24 metres across. Mook: “Now that’s a hook! Great work!” Version 3 was the look: texture on every set face, light from the sun each face points at, and moonlight at night.",
            { h: "Still being worked on" },
            "Bronconius stands where the script has him on one knee; his rig has no kneel yet.",
            { h: "As made" },
            "11 minutes 38 seconds and 125 lines of dialogue, assembled in GeoV Studio and exported there in 35 parts with 0 errors. Sync measured 0.0 milliseconds at every checkpoint. Mook: “alright, good episode. I think this was some fun progress and a good episode.”",
            { img: "/images/show/sheet-the-bowl.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "draft-night", title: "Draft Night: a polite card shark, a chase across town, and every frame checked", publishedAt: "2026-11-10", category: "Episode breakdown", episodeId: "draft-night",
        summary: "A booster draft at the Card Bazaar, a hat on the run with overdue library cards, and a scene written in after the first cut.",
        image: "/images/show/ep-draft-night.jpg", imageAlt: "Draft Night: Mush, glaring",
        body: [
            "Draft night at Tortimer’s Card Bazaar: three packs each, build from what you pull, no trades. Mook pulls junk. Dale says sorry before every move and plays like a shark. Meanwhile Tortimer hands Fianna an overdue slip for the grav drive cards the Fhat borrowed, and the Fhat runs. Finley, on her BMX, and Fianna chase it across the town built for Red Beard.",
            { h: "The one idea: luck" },
            "What you pull, what you do with it, and who turns out to be good at this.",
            { h: "A scene added late" },
            "The revision wrote in THE CASE, a short scene between Mush and Tortimer at the glass case of first editions: “Nobody made them. They were found.” It runs with no music. Twelve new lines were recorded for the pass, and Dale’s count of sorries now ends on “Eleven.”",
            { h: "A seat for Dale" },
            "Dale’s rig had no seated pose, so sitting he read taller than Mook. He got a stool and hands that hold it.",
            { h: "Every frame" },
            "All 18,455 frames were checked: 0 black frames, 0 dropouts. One part had to be exported again after a fresh browser page tripped a guard mid-shot; that fix is now in the kit. The slowest shot to paint was the kickflip, at about seven seconds a frame.",
            { h: "Mook on the scored draft" },
            "“Pacing better, everything overall is improved: spacing, setting, consistency. Great work, GREAT GREAT work, cooking along great!!!” He also noticed the story’s focus drifts in this one, and liked the drift.",
            { h: "As made" },
            "10 minutes 15 seconds, 183 shots, 78 lines of dialogue and 17 music cues, assembled in GeoV Studio and exported there in 31 parts. Sync measured 0.0 milliseconds at nine checkpoints.",
            { img: "/images/show/sheet-draft-night.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "lights-out", title: "Lights Out: an episode in the dark, and three seconds of nothing on purpose", publishedAt: "2026-11-06", category: "Episode breakdown", episodeId: "lights-out",
        summary: "A blackout at the Cloister, a night flight, and the checks that tell a planned black frame from a mistake.",
        image: "/images/show/ep-lights-out.jpg", imageAlt: "Lights Out: Mook in the dark",
        body: [
            "Tortimer is away and Mook is in charge. Dale tells the orphans about the Lantern Man, and then every light in the Cloister goes out. Across town, Barbarossa keeps his word and gives Finley her first flying lesson in the Groove Machine, at night. She’s good at it. Then the big sail catches the town’s power line.",
            { h: "The one idea: dark" },
            "Most of the episode has to read with the lights off, so the show’s light kit got a night ink value of its own.",
            { h: "Silence is a sound" },
            "The first measure of the mix found 129 half-seconds of pure digital silence between the crickets. A night room tone now sits under everything except one place: a planned three-second black, a beat of nothing.",
            { h: "The black-frame check" },
            "The Big One taught the pipeline that a cut can drop a single black frame. Here every frame of every part was checked as it landed, then every frame of the master. One dark run in the whole film: 90 frames, exactly the planned beat.",
            { h: "The revision" },
            "Six lines were added after Mook’s first watch, including Mook on the roof: “…You’re looking at the past.” The climb through the hatch went from five seconds to eight. Mook on the reels: “motion looks good, I like the camera work.”",
            { h: "As made" },
            "10 minutes 4 seconds, 192 shots, 91 lines of dialogue and 16 music cues, assembled in GeoV Studio and exported there in 30 parts with 0 errors: 5 hours 12 minutes of painting, the slowest part being the wave of dark crossing the town. Sync measured 0.0 milliseconds at nine checkpoints.",
            { img: "/images/show/sheet-lights-out.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "matchstick-house", title: "The Matchstick House: a bunker, a runaway camper, and walls that move for the camera", publishedAt: "2026-11-03", category: "Episode breakdown", episodeId: "matchstick-house",
        summary: "The first episode Claude pitched and wrote on its own, a house Mook designs like a bunker, and a set whose walls come off so the camera can get in.",
        image: "/images/show/ep-matchstick-house.jpg", imageAlt: "The Matchstick House: Mook, mouth open",
        body: [
            "Mook’s ask was short: “write ep 12 and record the audio … I’m going to let you come up with this one.” So Barbarossa’s community service is to rebuild the matchstick house he flattened in The Groove Machine, and Mook draws the plans: walls a metre thick, a hatch, no windows. Nobody asks why. The green dot is still parked in the sky. Across the lot, Finley sneaks into Barbarossa’s camper, bribes Otis, and gets the Groove Machine rolling.",
            { h: "The one idea: structure" },
            "What a house says about the person who drew it.",
            { h: "Notes that changed the set" },
            "Mook’s notes on the first reels were about space: an angle where Finley sat behind her chair and the mugs hung below their shelf, doors that didn’t work, and “it’s unclear how she got in.” The fixes were built into the set, not the shot. The camper’s interior became a wild set: the front and right walls pull away and the lens sits just outside the corner. The mugs stand on a real shelf. Finley now pats the pod, follows Otis through a swinging door and ducks through the beads. For the exit Mook picked the gag: “I like the window.”",
            { h: "Props with depth" },
            "Mook: the astrolabe “is too 2D, needs to be a more accurate tool.” It is now a real instrument in three dimensions, held by its ring, and Mush’s cap sits on his helmet in 3D.",
            { h: "Still being worked on" },
            "Mook on episodes 12 to 14 together: “80% of each is great, but there are still places in about 20% of shots broken or that need more attention to staging, and spatial consistency.” These three are the versions made in October. A second pass on them is planned.",
            { h: "As made" },
            "9 minutes 34 seconds, 151 shots, 77 lines of dialogue and 14 music cues from Mook’s Lyria songs, assembled in GeoV Studio and exported there in 29 parts with 0 errors. Sync measured 0.0 milliseconds at eight checkpoints. Mook, approving the boards for all three: “the world that was in my head as a little kid is finally becoming a reality.”",
            { img: "/images/show/sheet-matchstick-house.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "the-big-one", title: "The Big One: depth, a lake, and a library with no bottom", publishedAt: "2026-10-30", category: "Episode breakdown", episodeId: "the-big-one",
        summary: "Bronconius goes fishing, the sisters go down the stacks, and compositing comes into the pipeline: every shot is now a stack of layers.",
        image: "/images/show/ep-the-big-one.jpg", imageAlt: "The Big One: Mush in the lure hat",
        body: [
            "Mook asked for this one directly: “I want an episode about Bronconius. There should be a lake, and him, his crew and Leo go fishing.” For the B plot: “Finley, Fianna and spaceships, maybe touch on the infinite library and some of the lore of Halo cards.” So Bronconius, Rose, Gil and Leo go fishing at the first lake on Dwarf, and Leo sleeps through the whole trip. Meanwhile Finley and Fianna, with the Fhat, go down the library under the Cloister, which has no bottom, to find out how a ship’s grav drive works. Mook and Mush make a cameo.",
            { h: "The one idea: depth" },
            "Everything in this episode goes down. A lake with something very big in it. A library that gets older the deeper it goes. Even the lenses: the cold open is a real zoom, from 250 mm to 25 mm in one slow move. And because Mook felt Red Beard’s switch between plots was rushed, every switch here is one built thing, a matched picture or a sound, one per part.",
            { h: "New in the world" },
            { list: [
                    "The lake: 100 by 66 metres, 620 metres out past the Cloister, still enough to mirror both suns.",
                    "The stacks: a six-sided room of drawers round a spiral well, older the deeper you go. Mook: “the library is great.”",
                    "The big one: a 16-metre koi with a garden growing on its back. Mook: “looking good, that works for me.”",
                    "The tackle: three rods, a lure hat, a worm, a tackle box, a bucket and a cooler. Every hold was turn-checked, so each hand lands within two centimetres. Leo holds his rod upside down, and Mook kept it: “I like the character choice.”",
                    "Three new Halo cards in the stacks, each named after something real in space.",
                ] },
            { h: "The comp" },
            "This is the episode where compositing came into the pipeline. Every shot is now a stack of layers: the plate and the characters, then the grade, depth of field, light wrap, rim light, contact and cast shadows, smears and holdouts. Each set-up gets a comp line on its board, and the switches between plots and the doors are built as comps too. Mook: “make sure to save this step, it really ties the look together.” The waterline, where a character meets the lake, got its own pass. Mook: “looks better, good work.”",
            { h: "Sound first, picture to it" },
            "Mook made six new songs with Lyria, and the cast was recorded in Google Vids. Where the audio lock had open space, Mook’s note was: “write something like a gag or something to fill the space, something visual. Enough audio, let’s get animating.” So twelve picture gags were written in, with no new lines. Then the rigs moved to the locked sound: the leaf lands on its plop, the long drawer hits the far wall on the thump, and Puff hits the water on the splash.",
            { h: "Cameras that move with the film" },
            "Staging sets each set-up at one moment, and here that held the tracking cameras still too, so racers shot straight out of frame. The fix was to write every tracking camera as a function of the film’s clock: the lens walks at the cast’s pace and follows the bends of the path. Mook on the result: the lens work and the attention to depth of field were “really awesome.”",
            { h: "Still being worked on" },
            "The walk through the tall grass is one of Mook’s favourite shots, and it is also a trick: the gang slides, and the framing sells it. He would like them to have the state information to really walk through it. Bronconius’s walk, short legs and all, makes Mook laugh, and in a couple of moments it slides too. One more check also joined the pipeline: an independent agent, one that hasn’t seen the work, reads the finished film frame by frame. On this episode it found seven single black frames on cuts that the contact sheet had passed. They were fixed, and that check is now the last step.",
            { h: "As made" },
            "10 minutes 38 seconds, 168 shots and 87 lines of dialogue, assembled in GeoV Studio and exported there. Sync measured 0.0 milliseconds at nine checkpoints. Mook: “Great work FANTASTIC!!! I feel like we’re aligned, I enjoyed that episode, it was charming and the pacing was a big improvement.”",
            { img: "/images/show/sheet-the-big-one.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "square-eyes-remaster", title: "Square Eyes, remastered: her limits, measured first", publishedAt: "2026-10-25", category: "Episode breakdown", episodeId: "square-eyes-remaster",
        summary: "The first episode, made again. TV Gurl’s answers came from the real eyes before the script was written, and her honest limits became the story.",
        image: "/images/show/ep-square-eyes-remaster.jpg", imageAlt: "Square Eyes, remastered: TV Gurl",
        body: [
            "Square Eyes was the first episode made, back when the show still had no rules for its world. TV Gurl, a TV with legs, sees the world in 16 × 16 squares, and in the first version she answered one question every five minutes and seven seconds, because that was the real wait on the pipeline’s eyes at the time. Mook’s brief for the remake: same premise, and “this should be a rebuild. You didn’t know Mook then; now you know him better.”",
            { h: "Her limits are the story" },
            "The wait is gone now: the eyes answer in seconds. So the new spine is what TV Gurl honestly can’t do, and every one of those limits was measured before a line was written. The film’s own frames were staged first, the eyes were asked about each one, with a control for every question, and the dialogue was written from the answers. A rule was fixed before the first question: anything between 0.35 and 0.65 is UNSURE.",
            { list: [
                    "“Where is Mush?” gets NONE. Where-questions are the wrong kind of question for her.",
                    "“Does that look like Mush?” gets NO, again and again. To her, nothing round looks like him. To Mook’s pattern brain, everything does.",
                    "“What time is it?” gets MIDDAY, all day long, because she can’t read morning or afternoon. Her first different answer is NIGHT, which she can.",
                    "Mook learns to ask her way: yes or no about a named spot. “Blue, then red, top centre?” YES, at 0.83. Her first sure answer is the climax.",
                ] },
            "Eight of the twelve answers went the way the pitch guessed. The likeness answers didn’t: the pitch expected her to say yes to the lamp and the gumball machine and send Mook the wrong way. She said no every time, so the script was rewritten to play her honest no against his yes.",
            { h: "New in the world" },
            { list: [
                    "Mush talks now, seven lines, and spends the whole day hiding in Mook’s hood.",
                    "The hall of pictures at the Cloister, where a new picture goes up every year.",
                    "Twelve new scenes, including the park, Main Street, the old pool, the bench, dusk on the steps and lamps-on.",
                    "An end card where TV Gurl’s 16 × 16 picture paints itself in.",
                ] },
            { h: "Everything the show learned since" },
            "The remake ran on the whole current pipeline. The script went through five drafts in screenplay format. The voices, the score and the sound effects were mixed and locked before a single frame was drawn, and a pitch check on every voice caught one cast in the wrong range. All 194 set-ups were staged on top-down maps with a lens chosen for each, from the show’s lens kit. The tricky contacts were turn-checked as their own sheets: Mush in the hood, the lamppost climb, the balloon lift, the bench. Every shot went through the compositing pass, then the whole film was assembled and exported in GeoV Studio.",
            { h: "Asking again at the end" },
            "When the film was finished, the same questions went to the eyes again, this time on the final frames. Nine of eleven held, the climax among them. Two early ones in the second scene changed, on a borderline frame and a pose that moved. The rule from the start: a changed answer is a flag for a person to judge, and the film stays as it was made.",
            { h: "Still being worked on" },
            "Clipping and layer placement are the known rough spots: a few shots where a character reads as standing on the wrong thing, or a back is turned to the camera. Mook on why the remake works: the first Square Eyes was made before the rules that keep the world consistent. His verdict: “FANTASTIC, what an improvement, it’s so much better than the original, the progress is staggering.”",
            { h: "As made" },
            "16 minutes 18 seconds, 29 scenes (12 of them new), 194 set-ups and 134 lines of dialogue, against 11 minutes and 23 scenes the first time. Exported in GeoV Studio in 49 parts, every frame accounted for, with sync measured at 0.0 milliseconds at nine checkpoints.",
            { img: "/images/show/sheet-square-eyes-remaster.jpg", alt: "One frame from every shot of the remake" },
        ]
    },
    {
        slug: "red-beard", title: "Red Beard: two plots, a whole planet, and a lens for every shot", publishedAt: "2026-10-27", category: "Episode breakdown", episodeId: "red-beard",
        summary: "A rematch in the Stadium cut against a stowaway in orbit, Mowersville laid out by wave function collapse on a real sphere, and the first shots chosen by lens.",
        image: "/images/show/ep-red-beard.jpg", imageAlt: "Red Beard: Barbarossa in the Stadium",
        body: [
            "The morning after Tournament Day, the Stadium is covered in popcorn and everyone has a broom. Bronconius wants his rematch, right now, on Tortimer’s new board: one game, three rings each, and the loser sweeps the whole bowl alone. Every move sends the fleets into battle across the galaxy. And out on the landing field, Finley finds her backpack empty: Puff has gone aboard the Dog Stars’ ship.",
            { h: "Why two plots" },
            "Mook’s notes on Tournament Day asked for better pacing line to line, more action (“I really love that shot from Downhill where he falls from the sky”), and card games that are more cinematic, so “it cuts to the world happening.” From the pitches, he picked two to run side by side: “use A as A plot and C as B plot, that will make for a more punchy and tighter episode.” A is the rematch on a new premium board at the centre of the Stadium. B is Finley going after Puff, through launch and orbit, with one way home: down.",
            { h: "New in the world" },
            { list: [
                    "The premium Halo board at the centre of the Stadium, and a quick game: one on one, three rings each.",
                    "The Dog Stars’ ship, outside and in the hold, the drop pods, and orbit.",
                    "Barbarossa’s camp, in the crater from his crash in The Groove Machine.",
                    "Dwarf as a whole planet.",
                ] },
            { h: "A whole planet" },
            "Mook’s idea was to lay the town out with wave function collapse, the Townscaper-style method where each lot is solved against its neighbours until the whole map agrees. It lays out 2,124 lots: 303 lived in, and the rest empty or wild. Mook compared the candidate towns and picked one: “seed 2 looks the best to me.” The town is solved once, ahead of time, and baked, so a frame only has to draw it.",
            "Then he asked for more: “can we put it on a sphere so it’s an actual planet?” Now the town sits on a ball with a radius of two kilometres, and the camera bends the world onto it, so the horizon is the planet’s real curve. Past the town’s edge grows the wild he described: cherry, maple and big round mushroom trees, wildflowers and tall grass, 22,445 trees in groves. Mook: “IT LOOKS GREAT! … another x10 in visual quality.”",
            "Bending the world brought its own puzzles. Suns and clouds placed far away sank with the curve until they were drawn with an unbent lens, and a camera low in the Stadium’s bowl needed a horizon of its own. Each one was found by looking from that camera.",
            { h: "Staged, then lensed" },
            "About 200 set-ups were staged on top-down maps before a single shot, with the cameras picked first. Mook: “FANTASTIC WORK.” Then, while the episode was finishing, the show got a lens kit, modelled on the lenses Stanley Kubrick shot with. Until then the show had been shot on one wide lens, around 15 mm. Now every shot names a lens: wide puts a small person in a big world, and long presses the world in on them. Six shots were re-shot on long lenses, from an 85 on the pod’s parachute to a 250 on a frigate rising. Mook on the kit: “THIS IS SO GOOOOD YES THIS IS IT.”",
            { h: "Light on the paper" },
            "The finished episode also puts light on the paper itself. A low lamp, 25 degrees high from the upper left, rakes across every frame so the paper reads as cold-press paper, and the lower right sits a little deeper and cooler, so its shadows stay coloured. It came out of a study of light and space, turned into the show’s own principles.",
            { h: "Production" },
            "Staging sets each set-up at one moment, so production added the motion: 76 shots got keyframe tracks through the staged poses, so a move runs straight through the cuts. A motion measure on the review strips, how much of the frame changes, found the shots that barely moved, and the ones whose script asks for an action got it: the brooms stop one by one, then point at the sky.",
            "Mook made new Lyria songs for the board, the space battles, shore leave and the fall. Every line was placed by a rhythm cue: a comeback lands 0.1 seconds after the line before it, a normal reply 0.3, and a beat 1.1 to 1.7.",
            { h: "Still being worked on" },
            "The lamp belongs to the paper, so on a camera move the world slides across paper that stays still. Mook spotted it in a few shots, and the paper is still being tuned. His other takeaways: some actions are hard to read, like Finley’s jump on the ship and her moments with Puff, and the switch from A to B “made it feel rushed not punchier.” That note shaped the next episode, where every switch between the plots is built as a matched picture or a sound. Pacing is still being dialled in too; for now the focus is dialogue that’s balanced.",
            { h: "As made" },
            "8 minutes 45 seconds, 197 shots and 81 lines of dialogue, assembled in GeoV Studio and exported there in ten parts. Sync measured 0.0 milliseconds at eight checkpoints. Mook: “overall another huge improvement, I think we call this one here.”",
            { img: "/images/show/sheet-red-beard.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "tournament-day", title: "Tournament Day: 826 in the stands, and a game you can follow", publishedAt: "2026-10-23", category: "Episode breakdown", episodeId: "tournament-day",
        summary: "The first full three-on-three, a Stadium with the whole town in it, and the first episode engineered from Mook’s notes before a single shot.",
        image: "/images/show/ep-tournament-day.jpg", imageAlt: "Tournament Day: Mook at the board, with the crowd behind him",
        body: [
            "Tournament Day. The whole town packs the Stadium for the first full three-on-three, the orphans are in the crowd, and the Big TV is the judge. The Poptarts are playing for the cup. And every time the film cuts outside, the green dot is a little bigger.",
            { h: "New in the world" },
            { list: [
                    "The orphans of the Cloister, eight of them. Dale, a beaver-chicken, comes straight from one of Mook’s 2020 drawings. Twig and Millie come from his 2025 painting and his tea-monster drawing. Claude designed the other five from Mook’s formula: a real animal with one thing mixed in, or a feeling made into a creature. Shelby is a snail with a little house, Nova a jellyfish lantern, Kingpin a king penguin who is also a bowling pin, Jitter a hummingbird on a pogo spring, and Lofty an elephant balloon. Mook: “Great work! Yes I love it, keep them all!”",
                    "The Big TV, the tournament’s judge. On Dwarf, TVs and computers are people, each with her or his own quirks, and TV Gurl is one of many.",
                    "The townsfolk: who lives on Dwarf, a map of the town, and a crowd of 826 on the Stadium’s nine tiers.",
                    "The game’s first full board: three planets in a triangle for each team, a blank seventh, fleets flying between them, and a ring counter with six plates, so you can watch every player’s rings.",
                ] },
            { h: "One clock, one checklist" },
            "Two things on screen keep the story easy to follow. The green dot is the clock: every time the film cuts outside, it has grown. And Mook’s sketchbook page sits in the corner from the title on, with four boxes: ROUND ONE, THE FINAL, THE CUP and THE DOT. Each one gets its mark on a beat.",
            { h: "Engineered before a single shot" },
            "Mook’s main note on The Jaguar was about the workflow: take the feedback and find permanent fixes, so the next episode starts clean. So this was the first episode where every physical moment was solved before any animation. An interactions sheet listed every sit, hand, carry, hop, grip and prop, plus the cup, the stairs, the climb and the door. Every scene got a top-down staging map with the cameras picked first. Hands now reach for points in the world, so a hand-off or a toast lands where it should.",
            "Mook on the walks: “the Finley walk, Puff flip look fantastic, Mook climbing the wall, his walk, all a lot better.”",
            { h: "A crowd" },
            "826 townsfolk fill the bowl, and they act on the beats: they cheer, they groan, they watch. 382 synthesised sound effects carry them, from a murmur bed to the roar. Painting the full Stadium and the game’s hologram together runs at about 1.2 to 1.4 frames a second per export lane. Mook: “the crowd shots are jaw dropping and such a proof that our system works.”",
            { h: "Voices" },
            "Mook cast the new voices by ear in Google Vids: Umi for Dale, Cale for Kingpin, and Persuader for the Big TV, an announcer with a mid-Atlantic accent. Every clip’s label was checked, and every role’s pitch was measured against earlier episodes before the audio lock, so each character keeps their voice from episode to episode.",
            { h: "Still being worked on" },
            "Two seated kids with short arms can only reach so far, so when the deck changes hands it jumps about ten centimetres. Bronconius’s noodle arm is a flat cut-out that reads best from the side, so some of his shots are side-on. Mook’s notes on this episode, from the tables and the tunnel door to Dale’s beak needing a mouth, went straight into the next one.",
            { h: "As made" },
            "9 minutes 45 seconds, 147 shots and 97 lines of dialogue, assembled in GeoV Studio and exported there in eleven parts with the sound mixed first. The whole score is reused from earlier episodes. Sync measured 0.0 milliseconds at eight checkpoints. Mook called that week a real milestone: “dream come true for me as a little kid, it’s like literally getting to turn the little daydreams from the margins of my childhood notebooks to life as a full cartoon.”",
            { img: "/images/show/sheet-tournament-day.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "the-jaguar", title: "The Jaguar: a titan telescope, a sound with a shape, and Mook’s eyes", publishedAt: "2026-10-20", category: "Episode breakdown", episodeId: "the-jaguar",
        summary: "The Institute and its night keeper, the first look through Mook’s eyes, and a sound made from five numbers that also draw it.",
        image: "/images/show/ep-the-jaguar.jpg", imageAlt: "The Jaguar: the dot’s tone pouring out in coloured curls, through Mook’s eyes",
        body: [
            "Episode eight happens the same night as Sign-Ups. The green dot in the sky jumps. Mook, Mush and Finley cross the sleeping town to the Institute, get the keys off Mayor McCool, and follow Beatle, the night keeper, up the winding stair to the Jaguar. Mook wants one good look at that dot before the tournament starts tomorrow.",
            { h: "New in the world" },
            { list: [
                    "Beatle, from one of Mook’s 2020 drawings, built as drawn: six arms, a cane, headphones with a curly cord, and a dripping beard. He is old and slow, and always listening to something only he can hear. Mook: “I like Beatle.”",
                    "The Institute: nine battered tiers of black stone, 300 metres across at the base and 170 metres high, with the observatory’s drum and dome on top. A grand stair climbs it (Mush hops every step), two stone basilisks guard it, and a quad of exactly 1,350 pillars stands in front of it.",
                    "Inside: a lobby of brass lamps, empty desks and polka-dot armchairs, and a winding stair up a round shaft to an iron door.",
                    "The Jaguar: a titan telescope of cut obsidian and basalt columns, with a quartz eagle to ride. It wakes in stages, each on its own sound: the binoculars slide, the wings beat, the legs run, the maw opens and the brass lenses ratchet out. To aim it, the whole room turns on a brass rail while the sky stays still.",
                ] },
            { h: "Through Mook’s eyes" },
            "When Mook locks on to the dot, the film shows what he sees. The look comes from two of Mook’s paintings, built as an end layer over the finished frame. The room stays, but painted: broken colour dabbed inside its outlines, with the ink kept. The dot’s tone pours out as curls with hooks and orbs with pale rings.",
            "Mook on that shot: “this stopped me dead … that more painterly look … give the shot so much energy and feeling.” He also wants to explore that texture beyond Mook’s point of view, to add texture to the rest of the world.",
            { h: "A sound with a shape" },
            "Mook asked for a system: “make sounds that have a shape in geo.” So the dot’s voice is synthesised from five numbers: a pitch of 98 Hz, a waver of 0.55 Hz, a depth of 0.45 semitones, a bend and a length. The same five numbers draw it. The waver swings the curls, the pitch sets how far they reach, the bend bends every curl along the same curve, and the colours are the digits of those numbers in Mook’s own number colours. What you hear is what you see.",
            { h: "Texture last" },
            "Grain and noise became the very last layer of every frame, drawn after everything else: in Mook’s words, “an end layer.” A soft mottle and a fine grain change twelve times a second, like a hand-drawn boil, and the drawing underneath stays exactly as it was. Mook: “I like the film grain filter.”",
            { h: "The second pass" },
            "The first cut had scratch voices, and Mook’s notes on it were clear: the voices had to sound like the show, and characters were sliding and passing through props. The second pass re-voiced every line with the series cast in Google Vids, with Jett as the new voice of Beatle. Then it fixed the picture at the root:",
            { list: [
                    "Layering: every character is painted on its own layer, and only the parts of the stone that are really nearer the lens are cut out of it, pixel by pixel. It is exact by construction, and it made the export about 40% slower.",
                    "Sliding: a walker who stops keeps facing the way they walked, every turn is smoothed, and the climb up the eagle became real pulls, hand over hand. A probe measured everyone’s feet through every shot.",
                    "Props: Beatle steps out of the turning columns, Bronconius walks round the desk, and the keys start in Mook’s hand.",
                ] },
            "Mook’s detailed notes on the finished cut became a permanent step for every episode after it: engineer every interaction before a shot exists. One more check came out of this episode. Two voices were later measured lower than in Sign-Ups, so now every role’s pitch is compared with earlier episodes before the audio lock.",
            { h: "As made" },
            "9 minutes 53 seconds, 141 shots and 77 lines of dialogue, assembled in GeoV Studio and exported there in eleven parts with the sound mixed first. The whole score is reused from earlier episodes. Sync measured 0.0 milliseconds at eight checkpoints. Mook: “Fantastic fantastic work … the growth is clear to me.”",
            { img: "/images/show/sheet-the-jaguar.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "sign-ups", title: "Sign-Ups: a stadium, a corn cob, and one list of everything solid", publishedAt: "2026-10-16", category: "Episode breakdown", episodeId: "sign-ups",
        summary: "The Stadium, Mayor McCool and the Dog Stars of Sirius join the world, and every step, bench and desk goes into one list that the drawing, the placement and the audit all read.",
        image: "/images/show/ep-sign-ups.jpg", imageAlt: "Sign-Ups: Mayor McCool and Tortimer at the sign-up desk",
        body: [
            "Episode seven goes to the Stadium. Sign-ups for the tournament close at sundown. The team needs a name, three players and a captain. Mook and Finley both want to be captain, so they settle it with a one-on-one card game. Meanwhile Mayor McCool works the sign-up desk, the Dog Stars of Sirius roll in, and Puff makes a very small new friend.",
            { h: "New in the world" },
            { list: [
                    "Mayor McCool. In Mook’s book, Mayor is his first name, not his title. Mook first described him as tall, with a banana body and a huge forehead. When he saw the first pass, his note was: “McCool should be a corn cob now that I see him.” Now he is a 1.95-metre corn cob in a cowboy hat, with a ring of keys and a name tag that says MAYOR. Mook: “McCool looks awesome.”",
                    "The Stadium: a bowl of stone tiers with a tunnel, a sign-up desk, lamps, and a landing field for visiting ships. Tortimer runs the tournament because, in Mook’s words, “he owns the stadium, card shop and orphanage.” Up on Stadium Hill there is a Snack Shack and a map of Mowersville.",
                    "The Dog Stars of Sirius, the visiting team. They grew from one line in Mook’s book about ships coming in from the Sirius System. Sirius is really two stars: a bright one, and a tiny, very dense one that astronomers call the Pup. So the team is Pip, the Pup, a tiny whispering captain as heavy as a piano; Ali, the bright one, who glows and trips; and Murzim, the herald, who repeats everything Pip whispers, out loud. Claude designed them, and Mook approved: “awesome, looks great.”",
                    "The card faces, in Mook’s 2020 card layout and lettered in the Halo hand. Mook on the cards: “OH the cards looks so good!!!” And on the lettering: “YES YES THE FONT IS SO GOOOD!!”",
                ] },
            { h: "A rule for the whole show" },
            "While the captain’s game was being written, Mook set a rule for every game on Dwarf. A draw has to come through peaceful win conditions, “like an amiable draw or stalemates in chess.” A violent draw, like everyone getting blown up, means both players lose.",
            { h: "One list of everything solid" },
            "Mook’s notes on Snooze were about clipping: characters and props passing through each other. So this episode starts with one list of every solid thing in a set, every step, bench, desk and wall. The drawing reads it, the placement reads it and the audit reads it, so all three agree on where the world is.",
            { list: [
                    "Every rig reports where its legs, body and head really are, so seated kids sit on real seats, and the audit checks the real figure.",
                    "A figure behind the desk is masked where the desk is in front of it, so boots, hands and shadows stay hidden.",
                    "The audit learned new checks: the rule of thirds, the 180-degree line from cut to cut, who covers whom, and contact (inside a solid, floating, sunk, or sitting on nothing).",
                ] },
            "The list also showed where the next fix was. The painter sorted each solid by its centre, so a very wide one, like the desk or a whole tier of seats, could cover a character standing in front of it. Each case was caught on a review strip and fixed by hand. The lasting fix became the first job of the next episode: every character on its own layer, cut against the world pixel by pixel.",
            { h: "Sound" },
            "Mook made five new songs with Lyria from Claude’s prompts: SKY TRAFFIC, McCOOL, WHO’S CAPTAIN, THE DOG STARS and SUNDOWN. Four new voices joined the cast: McCool, Pip in a whisper, bright Ali, and Murzim the announcer. 180 sound effects sit under the voices, and one planned silence lands on the game’s biggest moment.",
            { h: "As made" },
            "11 minutes, 181 shots and 83 lines of dialogue, assembled in GeoV Studio and exported there in thirteen parts with the sound mixed first. Sync against the audio lock measured 0.0 milliseconds at eight checkpoints. Mook’s verdict: “great work … you really earned it on this one.”",
            { img: "/images/show/sheet-sign-ups.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "snooze", title: "Snooze: a giant, a tour, and shots that check themselves", publishedAt: "2026-10-13", category: "Episode breakdown", episodeId: "snooze",
        summary: "Leo joins the cast, the inside of the Cloister gets built, and every shot is described once so the same words draw it and test it.",
        image: "/images/show/ep-snooze.jpg", imageAlt: "Snooze: Mook, Leo and TV Gurl at the card table",
        body: [
            "Episode six starts before dawn. Tortimer’s bus drops one new kid at the Cloister: Leo, the tallest thing on the lawn, fast asleep with his eyes wide open. Tortimer gives Mook a job: by dinner, Leo should feel at home. Mook takes it literally, makes a checklist and gives the tour of his life.",
            { h: "New in the world" },
            { list: [
                    "Leo, from Mook’s 2020 drawings. In Mook’s words he is “a stork ball, just a giant version of Puff”, the same species, with arms, and he talks. He sleeps standing on one leg, eyes open, and snores through a little round “o”.",
                    "The inside of the Cloister: the dinner hall, the domed hall, the library one floor under it, and the dorm. Until now the show had only seen the front steps, the hall and Mook’s room.",
                    "Tortimer’s bus, an old round space bus that brings every kid to the Cloister.",
                    "Leo’s three cards: ABSORB, a soft cloud that soaks up hits; SNOOZE +5, a moon that lights five rings back up, one per snore; SMASH, a giant fist of light.",
                ] },
            "Mook gave notes on the design as it went: the apron hangs from his shoulders, the yellow boots stay, the little moustache goes on.",
            { h: "One goal on screen" },
            "Mook’s note on Mowing Day was to make the plot easier to follow. So this episode puts its goal in the corner of the frame: Mook’s checklist, drawn in his sketchbook. THE HALL, THE LIBRARY, YOUR BED, DINNER, FEELS AT HOME. A pencil tick lands at every stop, and the last box waits for the last scene. A tour has a list built in, so here the list is the story.",
            { h: "Shots that check themselves" },
            "Every shot is written once, as a short description: who stands where, where the camera is, who speaks. The same description draws the picture and feeds an audit, which runs before any test frame. It asks whether the speaker’s face points at the lens, whether they are in frame, whether anyone stands in the way or in front of them, and whether anyone is too close to the camera.",
            "The audit caught a lot. It also showed the limit of a numbers check: a shot can pass every test and still miss its point. TV Gurl and Mush’s pancake tower ended up outside the breakfast shot. In the “same bird, two sizes” shot, Leo came out smaller than Finley. A “giant” fist of light was drawn one hand wide. Each one was spotted on a review strip and redrawn. Since then every shot also carries a must-see line (the prop, the gag, who has to be bigger) and the audit checks it.",
            { h: "Reviewing on strips, rendering once" },
            "Mook reviewed the episode as strips: four frames from every shot, one part of the episode at a time. The only full render was the final export from GeoV Studio. It ran in thirteen parts of about a minute each, with the sound mixed before any frame was painted, so a sound problem shows up in seconds instead of at the end.",
            { h: "Sound" },
            "Leo got a new voice: big, slow and gentle. Five new songs were made with Lyria for this episode: BEFORE DAWN, LEO, THE TOUR, THE LIBRARY and FIRST DAY. Sound effects have their own track under the voices.",
            { h: "As made" },
            "11 minutes, 185 shots and 99 lines of dialogue, assembled and exported in GeoV Studio. Sync against the audio lock measured 0.0 milliseconds at eight checkpoints, and music sits under every quiet second except three planned dead stops.",
            { img: "/images/show/sheet-snooze.jpg", alt: "Forty frames from across the episode" },
        ]
    },
    {
        slug: "what-is-geov-studio", title: "What’s GeoV Studio?", publishedAt: "2026-10-10", category: "Tools",
        summary: "The browser animation studio most of the show is made in. It started as a tool for kids at summer camp.",
        image: "/images/show/geov-studio.jpg", imageAlt: "GeoV Studio with a new movie open: the studio buttons and clip library, the preview, and the timeline",
        links: [{ href: "/GeoV-Studio/", label: "Open GeoV Studio" }],
        body: [
            "GeoV Studio is a video editor and animation studio that runs in a web browser. There is nothing to install and no server behind it. Mook built it for the kids in his summer film program, who make their movies on iPads and Chromebooks. Today it is also the studio where most of Mook and Mush is made.",
            { h: "Everything is a clip" },
            "The idea at the centre of GeoV is simple: everything is a clip. A video is a clip. A sound is a clip. A drawing you made frame by frame is a clip. A piece of code that draws pictures is a clip too. They all sit on one timeline, where sideways means when and stacked means at the same time.",
            { list: [
                    "Flipbook: frame-by-frame drawing with onion skin and Apple Pencil pressure.",
                    "Vector: shapes and motion with keyframes and easing curves.",
                    "Stop motion: a live camera with a ghost of the last frame.",
                    "Code clips: little programs that draw the picture, with every number turned into a slider.",
                    "3D stage and rig: characters and cards in a real perspective space, with a camera you can move.",
                    "Sound deck: record, play notes, and bounce the result to an audio clip.",
                ] },
            "A strip of six chips sits in the same place in every studio, so you can jump from any tool to any other without going back to the start.",
            { h: "How the show uses it" },
            "Every shot in an episode is a code clip. The characters are drawn by code from Mook’s own designs, so a shot is a short program that says where everyone stands, where the camera is, and what each character does at each moment. The voices, the music and the sound effects go in as audio clips under the picture.",
            "The finished episode is a GeoV project. Mook can open it, scrub it, change a shot and see the change. The final film is exported by GeoV’s own exporter, the same one the kids use.",
            { img: "/images/show/mush-bounce-study.jpg", alt: "A motion study for Mush: frames from Mook’s 2021 animatic above the bounce-walk and the big hop as GeoV draws them" },
            "The Mush on the home page is a small piece of that. It is the show’s own drawing code and the show’s own motion code, running live in your browser.",
            { h: "Why build a studio?" },
            "Making the show inside the tool keeps making the tool better. When an episode needs something new, like a walk that never slides or a mouth that moves with a recorded voice, it gets built into GeoV. The next episode, and the next kid, gets it for free.",
        ]
    },
    {
        slug: "how-an-episode-gets-made", title: "From pitch to YouTube: how an episode gets made", publishedAt: "2026-10-10", category: "Process",
        summary: "One producer, an AI production team, and a pipeline that gets a little better with every episode.",
        image: "/images/show/sheet-pool-battle.jpg", imageAlt: "Frames from Mowing Day, Part 2: The Pool Battle",
        body: [
            "Mook and Mush is made by a very small crew. Sean “Mook” DiMarco is the producer. He created the world, drew the characters, wrote the book the show comes from, and gives the notes. Claude, an AI model made by Anthropic, works as the production team: writing, staging, animating, sound and editing, with a set of custom tools and skills built along the way.",
            "Since episode four, Mook’s direction has been: it’s your show. Claude pitches, writes and directs. Mook picks the pitch, approves each stage and watches every cut. Here is the order an episode is made in.",
            { h: "1 · The pitch and the script" },
            "Each episode adds one new character or place to the world and digs into one idea. Claude writes a few pitches; Mook picks one. Then comes the script, with every line written for the voice that will read it.",
            { h: "2 · Engineer it before it is animated" },
            "Before any shot exists, every physical moment in the script gets flagged: sitting, climbing, carrying, opening a door, going up stairs. Each one gets a real, built prop, like a chair with a seat height and a back. Each character and prop is checked turning all the way round. Then every scene gets a top-down staging map, and the cameras are picked on the map before the staging is locked.",
            "This step exists because of Mook’s notes. Problems he kept spotting, like a foot that slid or a character sitting on nothing, became permanent steps in the pipeline instead of fixes for one episode.",
            { h: "3 · Lock the sound first" },
            "The voices are cast and recorded in Google Vids. Each character keeps the same voice from episode to episode. The music is made with Lyria: Claude writes the prompts and Mook makes the songs. Voices, music and sound effects are mixed into an audio lock before any animation starts. There’s more on why in “Sound first, then picture”.",
            { h: "4 · Animate to the sound" },
            "Every shot is a code clip in GeoV. Mouths move on the recorded syllables. Gestures land on the words. Walks are planned so every foot is planted on the ground. Before export, an audit checks every shot: no breaks across the 180-degree line, nobody covering the speaker, no feet through the floor.",
            { h: "5 · Assemble and export in GeoV" },
            "The whole episode is built as one GeoV Studio project: every shot, every line of dialogue and every music cue as a clip. GeoV’s own exporter renders and mixes it.",
            { h: "6 · Measure, then notes" },
            "The finished file is measured: its length to the frame, its loudness, whether every quiet second still has music under it, and whether the sound is in sync. Then Mook watches it and gives notes.",
            "Anything Claude invented that isn’t in Mook’s drawings or writing is listed for him as keep or cut. The characters are his designs. The show bible records every decision, and the open questions stay open on purpose, as ideas for later episodes.",
        ]
    },
    {
        slug: "sound-first-then-picture", title: "Sound first, then picture", publishedAt: "2026-10-10", category: "Process",
        summary: "The one rule that changed the show the most: record the voices and the music before anything moves.",
        image: "/images/show/sheet-groove-machine.jpg", imageAlt: "Frames from The Groove Machine",
        body: [
            "The Groove Machine was the episode where the workflow settled. After it, Mook made it a rule: lock the voice-over and the score first, because the animation is better when there is sound to work from.",
            { h: "The order" },
            { list: [
                    "Voices: each role cast by ear in Google Vids, every line recorded and cut on its word times.",
                    "Score: songs made with Lyria from prompts Claude writes, then placed on the picture’s big moments.",
                    "Sound effects: their own track, under the voices.",
                    "The audio lock: one mix of all three, checked so every quiet second still has music under it.",
                    "Animation, made to the lock: mouths on the real syllables, gestures on the words.",
                    "Assembly and export inside GeoV Studio, then measurement of the finished film.",
                ] },
            { h: "Why it works" },
            "Animators have always worked to a recorded track. Timing a gesture to a real word is easier than guessing how long a word will be. In a code-built shot, the syllable times become data. A mouth opens on the actual vowel, and a hand lands on the actual beat.",
            "The order also made the show cheaper and calmer to make. The picture is built once, to a timeline that won’t change under it.",
            { h: "Measure what you hear" },
            "A file can look finished and still sound wrong. One early cut of The Groove Machine went out with the music missing: the file was written in the wrong format and read as near silence, and nobody had measured it. Since then, every episode’s finished file is measured, not just watched. Loudness, the music under every quiet second, and sync against the audio lock all get checked before Mook sees it.",
        ]
    },
    {
        slug: "drawn-by-mook-built-in-geov", title: "Drawn by Mook, built in GeoV", publishedAt: "2026-10-10", category: "Visual development",
        summary: "How the 2020 drawings became characters that can turn, walk and act, without losing what made them his.",
        image: "/images/show/cast-lineup-2020.jpg", imageAlt: "Mook’s 2020 colour lineup of the cast",
        body: [
            "The cast of Mook and Mush comes from Mook’s own drawings: a 2020 colour lineup, character cards, turnarounds, and a 2021 animatic. Every rig in the show is built from those drawings, and they stay the reference.",
            { h: "A sphere with a line down the middle" },
            "Mook designed his characters to turn. In his words, the head is a sphere with a line down the middle, to make it easy to spin. The seam between the red half and the blue half shows which way the character is facing. As Mook turns away from the camera, the colours swap sides. The rigs are built on that rule, so a turn is just the seam moving round the sphere.",
            { img: "/images/show/mook-turnaround-2020.jpg", alt: "Mook’s 2020 turnaround of his character, with the palette" },
            { h: "The 2020 palette" },
            "The show uses flat fills, no shading and a black outline around everything. Mook’s 2020 palette card has five colours. The first films used a stronger red and a teal; from The Groove Machine on, the cast was recoloured to the 2020 palette and the 2020 details came back. Mush got his long robe, and Mook got his grey legs and black eye rims.",
            { img: "/images/show/recolour-2020.jpg", alt: "The films’ colours, the 2020 palette on the same rigs, and the 2020 drawing" },
            { h: "Turnarounds are instruments" },
            "A quick sketch is for feel. A turnaround is for measuring. The rigs are measured against Mook’s turnarounds, and a new character is judged on a plate beside his drawing, at the same height, before it goes into an episode.",
            { h: "Inventions get flagged" },
            "When a shot needs something the drawings don’t show, like a prop, a detail or a whole new character, it gets built, then listed for Mook as keep or cut. New characters, like Tortimer the tortoise, start from his description and go through his approval before they appear.",
            { img: "/images/show/cast-lineup-ep3.jpg", alt: "The cast as built in GeoV for The Groove Machine" },
        ]
    },
    {
        slug: "giving-the-pipeline-eyes", title: "Giving the pipeline eyes", publishedAt: "2026-10-10", category: "Tools",
        summary: "A fast vision model that looks at frames as a 16 × 16 grid of colour, and what it can and can’t see.",
        image: "/images/show/sheet-square-eyes.jpg", imageAlt: "Frames from Square Eyes",
        body: [
            "Animation made by code has a blind spot: the code knows where everything is, but not how the picture reads. So the pipeline got a pair of eyes. A frame is turned into a quadtree, the quadtree is flattened into a 16 × 16 grid of colours, and a fast vision model answers questions about the grid. Is the character on the left? Is this scene warmer than that one? Are these two pictures the same shot?",
            "Mook calls it visual intuition: a quick, wordless read of a picture, like the first glance a person gives a frame.",
            { h: "Where it came from" },
            "Square Eyes was written to test it. TV Gurl sees the world in a 16 × 16 grid because the eyes do. She answers one question every five minutes and seven seconds because, at the time, that was the real wait between answers. That wait was later fixed by switching services. A whole-film glance now takes seconds and costs about a cent.",
            { h: "What it’s good at" },
            { list: [
                    "Placement: where something is, asked as yes or no about a named spot.",
                    "Together or apart, and whether two pictures are alike.",
                    "Warm against cold, and night against day.",
                    "Saying what isn’t there: no false faces in a fence.",
                ] },
            "In Downhill it measured the colour script across the whole film and changed the grade. Two moments that didn’t land, the grey of the Wall and the warmth after letting go, were swept, fixed and checked again.",
            { h: "What it can’t see" },
            "Sixteen squares across is coarse. It can’t see small things: the gumballs flying off-screen in Downhill’s slow-motion shot were caught by looking at the frames, not by the eyes. It can’t tell morning from noon, even with a mist. Short events fall between its samples. And atmosphere is still judged by people: Square Eyes kept its morning mist because Mook liked it, while the eyes only checked that nothing else had moved.",
            "So the eyes check, and people judge. Every question gets a control, like a mirrored or scrambled picture, so a confident answer can be trusted.",
        ]
    },
    {
        slug: "feet-on-the-ground", title: "Feet on the ground: the walk system", publishedAt: "2026-10-10", category: "Tools",
        summary: "Why the characters used to skate, and the peg-bar idea that fixed it.",
        image: "/images/show/sheet-mowing-day.jpg", imageAlt: "Frames from Mowing Day",
        body: [
            "After the first episodes, Mook’s note was that the walks were still skating. Weight and contact with the ground had to be physical. For Mowing Day, the walk was rebuilt from the ground up.",
            { h: "The peg bar, in the world" },
            { list: [
                    "Every footfall is a fixed point on the ground. A planted foot stays put until it lifts.",
                    "The swinging foot travels from where it lifted to where it will land.",
                    "The hips drop when the legs are spread, because legs are only so long. That is where the weight shows.",
                    "Nothing slides, from any camera angle.",
                ] },
            { h: "Real reference" },
            "The numbers come from real kids walking: about 130 to 140 steps a minute, a step a little under half their height, a foot on the ground about 60% of the time. Cartoon walks run slower than life. A long, fast step on short legs raises the step rate instead of stretching the legs.",
            "Mush and TV Gurl don’t walk. Their legs are too short to step, so they hop. They sit still while their feet are down and only move in the air. Each hop’s height comes from real flight time, so nothing floats.",
            { h: "Checked, not eyeballed" },
            "A route is planned with one steady pace, rounded corners and smooth starts and stops. An audit then checks every body against every other body and the furniture, and reports any overlap deeper than three centimetres. Later episodes added stairs, chairs and draw-order checks, so characters step on treads, sit on real seats and stop disappearing behind the wrong thing.",
        ]
    },
    {
        slug: "pool-battle", title: "The Pool Battle: teaching a card game on screen", publishedAt: "2026-10-10", category: "Episode breakdown", episodeId: "pool-battle",
        summary: "Fianna, the Fhat, the Dogwoods, and a one-on-one game built so you can follow every move.",
        image: "/images/show/ep-pool-battle.jpg", imageAlt: "The Fhat",
        body: [
            "Mook’s note on Mowing Day was that the card game was hard to follow. So the next episode was built around fixing that. The day after Mowing Day, the gang escapes the mowers to the Dogwoods and finds Fianna already in their pool. She won’t play cards; her hat will. It’s Finley against the Fhat, one on one, for the pool.",
            { h: "Making the game readable" },
            { list: [
                    "One on one, so there are only two sides to track.",
                    "A whole part of the episode teaches the rules: one picture per rule, with the words on screen.",
                    "A ring counter stays on screen for the whole game.",
                    "Each player has four slots on the table, and the fighters float over their slots in light.",
                ] },
            "Holograms are split into what sits on the table and what floats in the air, so the light never paints over the people around it.",
            { h: "New in the world" },
            "Fianna is split red and blue like Finley. Mook decided that Finley and her sister Fianna are the only others of Mook’s kind. The Dogwoods street goes from lived-in to wild, house by house, built so any shot can ask how wild the street is at that spot.",
            { h: "As made" },
            "11 minutes, 150 shots and 105 lines of dialogue, assembled and exported in GeoV Studio. It is the first episode with its own sound-effects track: plops, card snaps, the gate bang, crickets. Sync against the audio lock measured 0.0 milliseconds at eight checkpoints.",
            { img: "/images/show/sheet-pool-battle.jpg", alt: "Frames from across the episode" },
        ]
    },
    {
        slug: "mowing-day", title: "Mowing Day: the first episode in the captain’s chair", publishedAt: "2026-10-10", category: "Episode breakdown", episodeId: "mowing-day",
        summary: "Tortimer arrives, Mount Clipping looms, and the production team takes over the directing.",
        image: "/images/show/ep-mowing-day.jpg", imageAlt: "Mowing Day",
        body: [
            "Mowing Day was the first episode Claude wrote and directed on its own pitch. Mook’s brief for the season: build out Dwarf and Mowersville, keep it grounded, establish the card game’s rules and the main characters’ friendships, and introduce Tortimer.",
            "The story: it’s Mowing Day, the gang’s chore is Mount Clipping, Mook is allergic to cut grass, and they bet a card game against Tortimer to get out of it.",
            { h: "Tortimer" },
            "Mook described Tortimer as a two-legged Galápagos saddleback tortoise, drawn in the same style as the rest of the show. Claude designed him from that sentence, and Mook approved the design. He runs the card shop, and the shop counter was lowered 15 centimetres so his shell clears it.",
            { h: "The walk system" },
            "This episode is where the characters stopped skating. Every footfall is pinned to the ground, steps are capped by leg length, and Mush hops instead of walking. The full story is in “Feet on the ground”.",
            { h: "As made" },
            "11 minutes, 180 shots and 87 lines of dialogue, with the sound locked first and the film assembled and exported in GeoV Studio. Mook’s verdict: the story was more cohesive and the pacing worked. His notes, that the layering still clipped and the game was hard to follow, became the fix list for the next episode.",
            { img: "/images/show/sheet-mowing-day.jpg", alt: "Frames from across the episode" },
        ]
    },
    {
        slug: "the-groove-machine", title: "The Groove Machine: from the book to the screen", publishedAt: "2026-10-10", category: "Episode breakdown", episodeId: "groove-machine",
        summary: "The first three chapters of Mook’s book, two worlds with their own camera rules, and the episode that set the workflow.",
        image: "/images/show/ep-groove-machine.jpg", imageAlt: "The Groove Machine",
        body: [
            "The Groove Machine adapts chapters one to three of Mook’s book. It is 14 scenes and the longest episode so far, with more than a hundred of his lines kept word for word. Mook’s direction for the visual gags was to push them like Bugs Bunny, as pictures, not narration, with squash and stretch and noodle arms and legs.",
            { h: "Camera rules" },
            { list: [
                    "Mook looks away; Finley looks at you. The one time they look at each other is saved for late in the story.",
                    "Mook stays on the left and Finley on the right, all episode.",
                    "The camera sits where the looker’s eyes are: Barbarossa is seen from kid height, the kids from his.",
                    "Two worlds: the paper world is warm, and the hologram is cyan light in dark space. The camera pushes in through the board to go in and pulls out to come back.",
                ] },
            { h: "Colour script" },
            "The light goes down scene by scene: late afternoon, rose sunset, dusk, violet dusk, night. There are no gold skies, because in this story yellow belongs to the Pollen. The pool is lit warm, so the hologram’s cyan is the only cold thing in the frame.",
            { h: "The workflow it set" },
            "This is the episode where the sound-first rule came from, and where assembly moved fully into GeoV Studio: 222 shots and 122 voice clips in one project, with the score as clips under them, exported by GeoV itself. The songs are Mook’s, made with Lyria. Mook called it another huge jump.",
            { img: "/images/show/sheet-groove-machine.jpg", alt: "Frames from across the episode" },
        ]
    },
    {
        slug: "square-eyes", title: "Square Eyes: a cartoon about how a computer sees", publishedAt: "2026-10-10", category: "Episode breakdown", episodeId: "square-eyes",
        summary: "TV Gurl sees in 16 × 16 squares and answers one question every five minutes and seven seconds. Both limits were real.",
        image: "/images/show/ep-square-eyes.jpg", imageAlt: "Square Eyes",
        body: [
            "Square Eyes was written to test a new tool: the pipeline’s eyes, a fast vision model that reads a picture as a 16 × 16 grid of colour. Instead of hiding the tool’s limits, the episode made them into a character. TV Gurl sees in squares, answers only yes-or-no and where-is-it questions, and answers one question every 5:07, which was the measured wait between the eyes’ answers at the time.",
            "So the picture on TV Gurl’s screen is what the eyes actually see. Her hide-and-seek calls were checked against the real eyes before the film was finished. Asked “Is Mush blue?”, the real eyes answered unsure, twice, and that is exactly what TV Gurl says.",
            { h: "Three passes" },
            "The first cut’s day didn’t pass: the eyes read every daytime scene as midday, and so did a human eye. A second pass re-lit the day from morning to night and was checked with the eyes. A third added a morning mist. The eyes couldn’t read the mist as morning, but Mook liked it, so it stayed.",
            { h: "What it changed" },
            "Mook said the characters felt more consistent, the story was easier to follow, and the models felt more like his drawings. It was also the first episode voiced in Google Vids.",
            { img: "/images/show/sheet-square-eyes.jpg", alt: "Frames from across the episode" },
        ]
    },
    {
        slug: "downhill", title: "Downhill: the pilot", publishedAt: "2026-10-10", category: "Episode breakdown", episodeId: "downhill",
        summary: "A box car, a very big hill, and a production built around one rule: one course, every view.",
        image: "/images/show/ep-downhill.jpg", imageAlt: "Downhill",
        body: [
            "Downhill was the pilot. Mook’s brief was to drive the pipeline as fast as it would go, aim for 11 minutes, and put most of the attention on the visuals. Mook falls to the planet Dwarf through a rectangle and has been afraid of speed ever since. Mush signs them up for the Mowersville Downhill anyway, and Mook builds the slowest, safest box car in history.",
            { h: "One course, every view" },
            "A race is hard to keep consistent across 186 shots. So the course was built once, as a single source of truth, and every view reads from it: the chase camera on the road, the side view, the map from above, TV Gurl’s squares. A tag-based clock re-timed every shot when the real voices came in.",
            { h: "Voices and music" },
            "The voices were recorded in Google Vids, and the music is six cues made with Lyria: the cold open, the night before, the chase, letting go, the float and the end credits. Each cue was placed by its own loudness curve onto the picture. The chase’s first break lands on the gumball slow motion, and the let-go swell lands on the flood.",
            { h: "The eyes on board" },
            "TV Gurl rides at the front of the car, and every call she makes is a real answer from the pipeline’s eyes. Across the film they gave about 36,000 answers for about 40 cents, and they changed the grade. More in “Giving the pipeline eyes”.",
            "Downhill also gave the show its first pieces of world: Mount Clipping, the Big Hill, the Wall and the Announcer, all listed for Mook as keep or cut. Mount Clipping became his favourite.",
            { img: "/images/show/sheet-downhill.jpg", alt: "Frames from across the episode" },
        ]
    },
];

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FILMS = exports.SEASONS = void 0;
// The films page (/#/films). Unlike the episodes, these play from files on this site, in public/films/.
// Pictures are 16:9, in public/images/films/.
// Set `flashing: true` when a film has fast flashing pictures; the page then says so.
const mp4 = (name) => [{ src: window.FILM(name), type: "video/mp4" }];
exports.SEASONS = [
    {
        id: "carry-the-one",
        title: "Carry the One",
        up: [1], // the episodes that are in public/films/; add a number with each file, and change the next two lines
        length: "Episode 1 of 10, 6 minutes",
        description: "Ten worlds are beads on a giant abacus, and the red One has gone missing. Mook, two dogs and a lantern called Carry fly out to put it back.",
        note: "More episodes are on their way.",
        image: "/images/films/carry-the-one.jpg",
        episodes: [
            [1, "Carry the One", "6:29", "The One has gone missing, so they go and find it."],
            [2, "Borrow", "6:09", "A sea one inch deep, and a captain who stopped painting."],
            [3, "Remainder", "5:20", "Carry splits into hundreds, and one little piece likes it there."],
            [4, "Root", "5:03", "The forest eats names. This time it’s Mook who forgets."],
            [5, "Times", "4:34", "A thousand copies of Carry, and every one says yes."],
            [6, "Equals", "4:41", "Two moons at war, and a wall down the middle of a face."],
            [7, "Odds", "4:28", "A funfair full of every choice he didn’t make."],
            [9, "Nine", "3:58", "The Eraser takes everything. Carry stands in the way."],
            [10, "Ten", "6:59", "After nine there’s no next number, so you carry the one."],
        ],
    },
    {
        id: "long-division",
        title: "Long Division",
        length: "Ten episodes, 41 minutes",
        description: "In the city of Tally, people pay with days they’ve lived. Then somebody steals one from the most dangerous family in town, and she’s eight years old.",
        image: "/images/films/long-division.jpg",
        episodes: [
            [1, "Zero", "4:17", "The thief is under Pike’s own bed."],
            [2, "Two", "3:52", "Sunday dinner, seen from under the table."],
            [3, "Three", "3:56", "Never tell a singer a secret."],
            [4, "Four", "3:48", "A day off at the docks. Then they come for the child."],
            [5, "Five", "3:51", "A forger paints a day that never happened."],
            [6, "Six", "3:35", "Mudge gets in the ring."],
            [7, "Seven", "4:13", "The whole city falls asleep, except one."],
            [8, "Eight", "4:21", "The surgeon says what he did."],
            [9, "Nine", "3:48", "Mama Nine, alone with the child."],
            [10, "One", "5:21", "The one that was missing."],
        ],
    },
].map(({ up, ...season }) => ({
    ...season,
    episodes: season.episodes.filter(([number]) => !up || up.includes(number)).map(([number, title, length, line]) => {
        const name = `${season.id}-${String(number).padStart(2, "0")}`;
        return { number, title, length, line, image: `/images/films/${name}.jpg`, files: mp4(name) };
    }),
}));
exports.FILMS = [
    {
        id: "nothing-comes-after-nine", title: "Nothing Comes After Nine", length: "9:52", flashing: true,
        description: "A painted myth about ten number gods, and the one who carries the light.",
        image: "/images/films/nothing-comes-after-nine.jpg", files: mp4("nothing-comes-after-nine"),
    },
    {
        id: "kindling", title: "Kindling", length: "4:24", flashing: true,
        description: "Mook talks in squares. Everybody else talks in circles. Mush catches every piece.",
        image: "/images/films/kindling.jpg", files: mp4("kindling"),
    },
    {
        id: "book-of-scooter", title: "The Book of Scooter", length: "5:42", flashing: true,
        description: "A pop-up book that opens by itself, with words and paintings by Sean DiMarco.",
        image: "/images/films/book-of-scooter.jpg", files: mp4("book-of-scooter"),
    },
];

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HOME_BREAKDOWNS = exports.HALO_COUNT = exports.PAINTINGS = exports.FILM_LEAD = void 0;
// What the sections of Home lead with. Pictures are 16:9 unless a comment says otherwise.
const haloCards_js_1 = require("./haloCards.js");
// The film at the top of the Films section. `clip` is a silent loop in public/clips/. The row under it comes from films.js.
exports.FILM_LEAD = {
    title: "Long Division", length: "Ten episodes, 41 minutes",
    line: "In the city of Tally, people pay with days they’ve lived. Then somebody steals one.",
    clip: "long-division-fall", wide: "long-division-fall-wide", alt: "A child jumps from the edge of a city at night with a dog in her arms, and her coat fills like a sail",
};
// Paintings, in public/images/paintings/: 4:5, and a bigger copy for big screens. The next one comes through when you rub the one on top.
// `print` is its number in shop.js, when that painting is for sale.
exports.PAINTINGS = [
    { src: "/images/paintings/blueyel.jpg", big: "/images/paintings/blueyel-big.jpg", alt: "Yellow squares outlined in blue" },
    { src: "/images/paintings/goldcity.jpg", big: "/images/paintings/goldcity-big.jpg", alt: "A city of small squares under a gold sky", print: "18" },
    { src: "/images/paintings/circles.jpg", big: "/images/paintings/circles-big.jpg", alt: "Red, white and blue circles on teal", print: "19" },
    { src: "/images/paintings/palms.jpg", big: "/images/paintings/palms-big.jpg", alt: "Palm trees scattered with small squares", print: "12" },
    { src: "/images/paintings/island.jpg", big: "/images/paintings/island-big.jpg", alt: "An orange island in blue dots", print: "14" },
    { src: "/images/paintings/burst.jpg", big: "/images/paintings/burst-big.jpg", alt: "A burst of tiny squares in every colour", print: "17" },
];
exports.HALO_COUNT = haloCards_js_1.HALO_CARDS.length;
// The breakdowns on Home, in this order: [slug, a 16:9 picture if the post's own is already on the page].
exports.HOME_BREAKDOWNS = [["room-for-everyone"], ["nothing-comes-after-nine", "/clips/nine-ten.jpg"], ["long-division"], ["kindling", "/images/breakdowns/kindling-book-2.jpg"]];

},{"react":1,"./haloCards.js":22}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usePageTitle = usePageTitle;
const react_1 = require("react");
const show_1 = require("../content/show");
function usePageTitle(page, description = show_1.SHOW_DESCRIPTION) {
    (0, react_1.useEffect)(() => {
        document.title = page ? `${page} | Mook and Mush` : show_1.SITE_TITLE;
        document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }, [page, description]);
}

},{"react":1,"../content/show":12}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Episodes;
const react_1 = require("react");
const Actor_1 = __importDefault(require("../components/Actor"));
const PageTitle_1 = __importDefault(require("../components/PageTitle"));
const TownHead_1 = __importDefault(require("../components/TownHead"));
const YouTubeEmbed_1 = __importDefault(require("../components/YouTubeEmbed"));
const episodes_1 = require("../content/episodes");
const show_1 = require("../content/show");
const formatDate_1 = require("../lib/formatDate");
const usePageTitle_1 = require("../lib/usePageTitle");
const PICTURES = episodes_1.episodes.map(episode => `https://i.ytimg.com/vi/${episode.videoId}/mqdefault.jpg`);
function Episodes() {
    (0, usePageTitle_1.usePageTitle)("Episodes");
    const [on, setOn] = (0, react_1.useState)(null), rows = (0, react_1.useRef)([]);
    const goTo = () => { const row = rows.current[on]; row.scrollIntoView({ block: "start" }); row.focus({ preventScroll: true }); };
    return __R.createElement(__R.Fragment, null,
        __R.createElement(TownHead_1.default, { className: "town-episodes", title: __R.createElement(PageTitle_1.default, { text: "Episodes", act: "tune", most: 132 }), stage: __R.createElement(Actor_1.default, { who: "tvgurl", data: PICTURES, onSay: setOn, label: "TV Gurl. Change the channel" }) },
            __R.createElement("p", { className: "town-lead" }, "The cartoons, newest first. Watch here or on YouTube."),
            __R.createElement("p", { className: "now-on", "aria-live": "polite" }, on === null ? "Tap TV Gurl to flip the channel." : __R.createElement(__R.Fragment, null,
                __R.createElement("b", null,
                    "Channel ",
                    episodes_1.episodes.length - on,
                    ": ",
                    episodes_1.episodes[on].title),
                " ",
                __R.createElement("button", { type: "button", className: "text-link link-button", onClick: goTo }, "Watch this one")))),
        __R.createElement("div", { className: "wrap page" },
            __R.createElement("div", { className: "episode-list" }, episodes_1.episodes.map((episode, i) => __R.createElement("article", { className: "episode-row", key: episode.id, ref: el => { rows.current[i] = el; }, tabIndex: -1 },
                __R.createElement(YouTubeEmbed_1.default, { videoId: episode.videoId, title: episode.title, eager: i === 0 }),
                __R.createElement("div", { className: "episode-copy" },
                    __R.createElement("time", { dateTime: episode.publishedAt }, (0, formatDate_1.formatDate)(episode.publishedAt)),
                    __R.createElement("h2", null, episode.title),
                    __R.createElement("p", null, episode.description),
                    __R.createElement("a", { className: "text-link", href: (0, episodes_1.watchUrl)(episode.videoId), target: "_blank", rel: "noreferrer" },
                        "Watch on YouTube",
                        __R.createElement("span", { className: "sr-only" },
                            ": ",
                            episode.title)))))),
            __R.createElement("a", { className: "button", href: show_1.CHANNEL_URL, target: "_blank", rel: "noreferrer" }, "Follow the channel")));
}

},{"react":1,"../components/Actor":30,"../components/PageTitle":43,"../components/TownHead":44,"../components/YouTubeEmbed":25,"../content/episodes":26,"../content/show":12,"../lib/formatDate":45,"../lib/usePageTitle":41}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = PageTitle;
const react_1 = require("react");
const haloHand_1 = require("../lib/haloHand");
const cast_1 = require("../lib/cast");
const INK = "#211e24", RED = "#EB6D83", BLUE = "#6092DB", KEY = [RED, BLUE, "#e0b400", "#3fa45a", "#e07b2c", "#c96f97", "#8a5fc0"];
const PAD = 0.14, TALL = 1.5;
const half = (a, b) => (g, W) => { const c = g.createLinearGradient(0, 0, W, 0); for (const [at, q] of [[0, a], [0.5, a], [0.5, b], [1, b]])
    c.addColorStop(at, q); return c; };
const bars = (g, W, i) => { const c = g.createLinearGradient(0, 0, W, 0); for (let k = 0; k < 7; k++) {
    c.addColorStop(k / 7, KEY[(k + i) % 7]);
    c.addColorStop((k + 1) / 7, KEY[(k + i) % 7]);
} return c; };
const plain = (col) => () => col;
// What a touched letter turns into, by page.
const COATS = {
    tag: [half(RED, BLUE), half(BLUE, RED)], tune: [bars], pop: [plain(RED), plain(BLUE)], ink: [plain(BLUE)], spin: [half(BLUE, RED), half(RED, BLUE)],
    beam: [plain("#7fe9f5"), half(RED, "#7fe9f5")], look: [plain(BLUE), bars, half(RED, BLUE), plain(RED)], fall: [half(RED, BLUE), half(BLUE, RED)],
};
// A page's name in Mook's hand, and every page's letters have their own habit (`act`, see src/styles/town.css):
// tag: they hang like price tags · tune: they lose the channel · pop: they fold up like a pop-up book · ink: they show the lines
// they're built on · spin: they turn round · look: each is drawn another way · fall: they drop off and climb back ·
// beam: they flicker like a hologram.
function PageTitle({ text, act, most = 104, color = INK }) {
    const ref = (0, react_1.useRef)(null);
    const drawn = text.replace(/[“”]/g, "''");
    const wide = (s) => [...s].reduce((w, ch) => w + (ch === " " ? 0.36 : (0, haloHand_1.c7UWidth)(ch, 1) + 2 * PAD - 0.22), 0) + 0.3;
    const em = wide(drawn), word = Math.max(...drawn.split(" ").map(wide));
    (0, react_1.useEffect)(() => {
        const root = ref.current, letters = [...root.querySelectorAll("canvas")].map((canvas, i) => ({ canvas, i, coat: 0 }));
        if (typeof Path2D === "undefined" || !letters[0]?.canvas.getContext?.("2d"))
            return;
        const scale = Math.min(window.devicePixelRatio || 1, 2), still = (0, cast_1.calm)(), coats = [plain(color), ...COATS[act]];
        let cap = 0, visible = true;
        const paint = (L, t) => {
            const g = L.canvas.getContext("2d"), ch = L.canvas.dataset.letter, w = (0, haloHand_1.c7UWidth)(ch, cap), W = w + 2 * PAD * cap, built = act === "ink" && L.coat;
            L.canvas.width = Math.ceil(W * scale);
            L.canvas.height = Math.ceil(TALL * cap * scale);
            g.scale(scale, scale);
            if (built) {
                g.strokeStyle = "rgba(96,146,219,.75)";
                g.lineWidth = 1.5;
                for (const y of [0.24, 0.74, 1.24]) {
                    g.beginPath();
                    g.moveTo(0, y * cap);
                    g.lineTo(W, y * cap);
                    g.stroke();
                }
                g.setLineDash([4, 4]);
                g.beginPath();
                g.ellipse(W / 2, 0.74 * cap, w * 0.42, cap * 0.5, 0, 0, 7);
                g.stroke();
                g.setLineDash([]);
            }
            (0, haloHand_1.c7UText)(g, ch, PAD * cap, 1.24 * cap, cap, { col: coats[L.coat](g, W, L.i), seed: 17 + L.i * 3, t, whim: 0.9, nib: built ? 0.34 : 1 });
        };
        const all = (t) => letters.forEach(L => paint(L, t));
        const size = () => { const next = parseFloat(getComputedStyle(root).fontSize); if (next && next !== cap) {
            cap = next;
            all(0);
            root.dataset.ready = "true";
        } };
        const touch = (e) => {
            const L = letters.find(l => l.canvas === e.target);
            if (!L || L.canvas.classList.contains("touched"))
                return;
            L.coat = (L.coat + 1) % coats.length;
            paint(L, 0);
            if (still)
                return;
            L.canvas.classList.add("touched");
        };
        const land = (e) => { if (e.animationName.startsWith("pt-"))
            e.target.classList.remove("touched"); };
        size();
        const ro = new ResizeObserver(size);
        ro.observe(root);
        const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
        io.observe(root);
        const timer = still ? 0 : setInterval(() => { if (visible && !document.hidden)
            all(performance.now() / 1000); }, 134);
        root.addEventListener("pointerover", touch);
        root.addEventListener("pointerdown", touch);
        root.addEventListener("animationend", land);
        return () => { ro.disconnect(); io.disconnect(); clearInterval(timer); root.removeEventListener("pointerover", touch); root.removeEventListener("pointerdown", touch); root.removeEventListener("animationend", land); };
    }, [text, act, color]);
    let n = 0;
    return __R.createElement("span", { className: `page-title page-title-${act}`, ref: ref, style: { "--em": em, "--word": word, "--most": `${most}px` } },
        __R.createElement("span", { className: "jump-fallback" }, text),
        __R.createElement("span", { "aria-hidden": "true" }, drawn.split(" ").map((bit, w) => __R.createElement("span", { className: "pt-word", key: w }, [...bit].map((ch, i) => __R.createElement("canvas", { key: i, "data-letter": ch, style: { width: `${(0, haloHand_1.c7UWidth)(ch, 100) / 100 + 2 * PAD}em`, height: `${TALL}em`, "--n": n++ } }))))));
}

},{"react":1,"../lib/haloHand":11,"../lib/cast":18}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = TownHead;
// The top of a page: its name in Mook's hand, a line or two, and somebody from the show standing on the edge.
function TownHead({ className = "", title, children, stage }) {
    return __R.createElement("header", { className: `town ${className}` },
        __R.createElement("div", { className: "wrap town-row" },
            __R.createElement("div", { className: "town-words" },
                __R.createElement("h1", null, title),
                children),
            stage && __R.createElement("div", { className: "town-stage" }, stage)));
}

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatDate = formatDate;
function formatDate(value) {
    if (!value)
        return "";
    return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${value.slice(0, 10)}T12:00:00Z`));
}

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Films;
const react_1 = require("react");
const FilmPlayer_1 = __importDefault(require("../components/FilmPlayer"));
const FilmsHead_1 = __importDefault(require("../components/FilmsHead"));
const films_1 = require("../content/films");
const usePageTitle_1 = require("../lib/usePageTitle");
function Season({ season, eager }) {
    const top = (0, react_1.useRef)(null);
    // `cue` goes up each time an episode is asked for, so picking the same one again restarts it
    const [now, setNow] = (0, react_1.useState)({ at: 0, cue: 0 });
    const episode = season.episodes[now.at];
    const show = (at) => setNow(({ cue }) => ({ at, cue: cue + 1 }));
    const pick = (at) => { show(at); top.current.scrollIntoView({ block: "start" }); };
    return __R.createElement("section", { className: "season", id: season.id, "aria-labelledby": `${season.id}-title` },
        __R.createElement("div", { className: "season-stage", ref: top },
            __R.createElement(FilmPlayer_1.default, { title: `${season.title}, episode ${episode.number}: ${episode.title}`, image: now.cue ? episode.image : season.image, files: episode.files, cue: now.cue, eager: eager, onEnded: () => { if (now.at < season.episodes.length - 1)
                    show(now.at + 1); } }),
            __R.createElement("p", { className: "season-now", "aria-live": "polite" },
                __R.createElement("b", null,
                    episode.number,
                    ". ",
                    episode.title),
                " ",
                episode.line)),
        __R.createElement("div", { className: "season-copy" },
            __R.createElement("p", { className: "film-length" }, season.length),
            __R.createElement("h2", { id: `${season.id}-title` }, season.title),
            __R.createElement("p", null, season.description),
            season.note && __R.createElement("p", { className: "season-note" }, season.note)),
        __R.createElement("ol", { className: "season-episodes" }, season.episodes.map((item, i) => __R.createElement("li", { key: item.title },
            __R.createElement("button", { onClick: () => pick(i), "aria-pressed": i === now.at, "aria-label": `Play episode ${item.number}, ${item.title}` },
                __R.createElement("img", { src: item.image, alt: "", width: "640", height: "360", loading: "lazy" }),
                __R.createElement("span", { className: "season-name" },
                    __R.createElement("b", null,
                        item.number,
                        ". ",
                        item.title),
                    __R.createElement("span", null, item.length)))))));
}
function Films() {
    (0, usePageTitle_1.usePageTitle)("Films");
    return __R.createElement(__R.Fragment, null,
        __R.createElement(FilmsHead_1.default, null),
        __R.createElement("div", { className: "wrap page" },
            films_1.SEASONS.map((season, i) => __R.createElement(Season, { season: season, eager: !i, key: season.id })),
            __R.createElement("div", { className: "film-list" }, films_1.FILMS.map(film => __R.createElement("article", { className: "film", id: `film-${film.id}`, key: film.id },
                __R.createElement(FilmPlayer_1.default, { title: film.title, image: film.image, files: film.files }),
                __R.createElement("div", { className: "film-copy" },
                    __R.createElement("p", { className: "film-length" },
                        film.length,
                        film.flashing && __R.createElement("span", { className: "card-tag" }, "FLASHING PICTURES")),
                    __R.createElement("h2", null, film.title),
                    __R.createElement("p", null, film.description)))))));
}

},{"react":1,"../components/FilmPlayer":47,"../components/FilmsHead":48,"../content/films":39,"../lib/usePageTitle":41}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = FilmPlayer;
const react_1 = require("react");
const pauseOthers = (event) => {
    for (const video of document.querySelectorAll("video"))
        if (video !== event.currentTarget)
            video.pause();
};
// Plays a film from a file on this site. Looks like YouTubeEmbed until it is pressed; nothing but the picture loads before that.
// `cue` starts it from outside: raise the number and it loads `files` and plays.
function FilmPlayer({ title, image, files, cue = 0, onEnded, eager = false }) {
    const ref = (0, react_1.useRef)(null);
    const [started, setStarted] = (0, react_1.useState)(false);
    const [failed, setFailed] = (0, react_1.useState)(false);
    const play = () => {
        setStarted(true);
        ref.current.play()?.catch(() => { }); // refused by the browser: the controls are showing, so it can be pressed again
    };
    (0, react_1.useEffect)(() => {
        if (!cue)
            return;
        setFailed(false);
        ref.current.load();
        play();
    }, [cue, files]);
    return (__R.createElement("div", { className: "video-player film-player" },
        __R.createElement("video", { ref: ref, poster: started ? image : undefined, controls: started, playsInline: true, preload: "none", "aria-label": title, tabIndex: started ? 0 : -1, onPlay: pauseOthers, onEnded: onEnded }, files.map((file, i) => __R.createElement("source", { key: file.src, src: file.src, type: file.type, onError: i === files.length - 1 ? () => setFailed(true) : undefined }))),
        !started && __R.createElement("button", { className: "video-poster", onClick: play, "aria-label": `Play ${title}` },
            __R.createElement("img", { src: image, alt: "", loading: eager ? "eager" : "lazy" }),
            __R.createElement("span", { className: "play-button", "aria-hidden": "true" },
                __R.createElement("svg", { viewBox: "0 0 32 32" },
                    __R.createElement("path", { d: "M12 7 L26 16 L12 25 Z" })))),
        failed && __R.createElement("p", { className: "film-failed", role: "alert" },
            "This film didn\u2019t load. ",
            __R.createElement("a", { href: files[files.length - 1].src }, "Open it by itself"))));
}

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = FilmsHead;
const Actor_1 = __importDefault(require("./Actor"));
const PageTitle_1 = __importDefault(require("./PageTitle"));
const TownHead_1 = __importDefault(require("./TownHead"));
// The top of the Films page: Smite Force already have the good seats.
function FilmsHead() {
    return __R.createElement(TownHead_1.default, { className: "town-films", title: __R.createElement(PageTitle_1.default, { text: "Films", act: "pop", most: 150, color: "#FFEDED" }), stage: __R.createElement(Actor_1.default, { who: "smite", label: "Bronconius, Rose and Gil, watching the films. Make a noise" }) },
        __R.createElement("p", { className: "town-lead" }, "Music, no voices. Turn the sound on."));
}

},{"react":1,"./Actor":30,"./PageTitle":43,"./TownHead":44}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Breakdowns;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const Actor_1 = __importDefault(require("../components/Actor"));
const PageTitle_1 = __importDefault(require("../components/PageTitle"));
const TownHead_1 = __importDefault(require("../components/TownHead"));
const PostList_1 = __importDefault(require("../components/PostList"));
const ArticleBlocks_1 = require("../components/ArticleBlocks");
const breakdowns_1 = require("../content/breakdowns");
const usePageTitle_1 = require("../lib/usePageTitle");
function Breakdowns() {
    (0, usePageTitle_1.usePageTitle)("Breakdowns");
    const [query, setQuery] = (0, react_1.useState)(""), [pen, setPen] = (0, react_1.useState)(null);
    const location = (0, react_router_dom_1.useLocation)();
    const search = query.trim().toLocaleLowerCase();
    const posts = breakdowns_1.breakdowns.filter(post => [post.title, post.summary, post.category, ...post.body.map(ArticleBlocks_1.wordsIn)].join(" ").toLocaleLowerCase().includes(search));
    return __R.createElement(__R.Fragment, null,
        __R.createElement(TownHead_1.default, { className: "town-breakdowns", title: __R.createElement(PageTitle_1.default, { text: "Breakdowns", act: "ink", most: 112 }), stage: __R.createElement(Actor_1.default, { who: "marks", onSay: setPen, label: "A character being drawn, one mark at a time. Slide along to draw, tap for somebody else" }) },
            __R.createElement("p", { className: "town-lead" }, "How a drawing becomes a shot: the paintings, the mistakes, and the fixes."),
            __R.createElement("p", { className: "now-on" }, pen ? __R.createElement(__R.Fragment, null,
                __R.createElement("b", null,
                    pen.name,
                    ": mark ",
                    pen.n,
                    " of ",
                    pen.total),
                " Slide along to draw. Tap for somebody else.") : "\u00a0")),
        __R.createElement("div", { className: "wrap page" },
            location.state?.notFound && __R.createElement("p", { className: "notice", role: "status" }, "That breakdown wasn\u2019t found. Browse the articles below."),
            __R.createElement("div", { className: "search-row" },
                __R.createElement("label", { htmlFor: "post-search" }, "Find a breakdown"),
                __R.createElement("input", { id: "post-search", type: "search", value: query, onChange: event => setQuery(event.target.value), placeholder: "Search episodes, art, or process" })),
            __R.createElement("p", { className: "sr-only", role: "status" },
                posts.length,
                " ",
                posts.length === 1 ? "article" : "articles",
                " found"),
            posts.length ? __R.createElement(PostList_1.default, { posts: posts, headingLevel: 2 }) : __R.createElement("p", { className: "empty-state" },
                "No breakdowns match \u201C",
                query,
                "\u201D. Try another word or clear your search.")));
}

},{"react":1,"react-router-dom":8,"../components/Actor":30,"../components/PageTitle":43,"../components/TownHead":44,"../components/PostList":50,"../components/ArticleBlocks":51,"../content/breakdowns":38,"../lib/usePageTitle":41}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = PostList;
const react_router_dom_1 = require("react-router-dom");
const formatDate_1 = require("../lib/formatDate");
function PostList({ posts, headingLevel = 3 }) {
    const Heading = `h${headingLevel}`;
    return __R.createElement("div", { className: "post-list" }, posts.map(post => (__R.createElement("article", { className: "post-teaser", key: post.slug },
        __R.createElement(react_router_dom_1.Link, { className: "post-image", to: `/breakdowns/${post.slug}`, tabIndex: -1, "aria-hidden": "true" },
            __R.createElement("img", { src: post.image, alt: "", loading: "lazy" })),
        __R.createElement("div", { className: "post-teaser-copy" },
            __R.createElement("p", { className: "post-meta" },
                post.category,
                " ",
                __R.createElement("span", { "aria-hidden": "true" }, "/"),
                " ",
                __R.createElement("time", { dateTime: post.publishedAt }, (0, formatDate_1.formatDate)(post.publishedAt))),
            __R.createElement(Heading, null,
                __R.createElement(react_router_dom_1.Link, { to: `/breakdowns/${post.slug}` }, post.title)),
            __R.createElement("p", null, post.summary),
            __R.createElement(react_router_dom_1.Link, { className: "text-link", to: `/breakdowns/${post.slug}` },
                "Read the breakdown",
                __R.createElement("span", { className: "sr-only" },
                    ": ",
                    post.title)))))));
}

},{"react":1,"react-router-dom":8,"../lib/formatDate":45}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.wordsIn = void 0;
exports.default = ArticleBlocks;
const Loop_1 = __importDefault(require("./Loop"));
const Picture = ({ src, label, alt }) => __R.createElement("div", { className: "pair-side" },
    __R.createElement("img", { src: src, alt: alt || label, loading: "lazy" }),
    __R.createElement("b", null, label));
// The blocks a breakdown's `body` can hold. README.md, “Add a breakdown”, lists them.
function Block({ block }) {
    if (typeof block === "string")
        return __R.createElement("p", null, block);
    if (block.h)
        return __R.createElement("h2", null, block.h);
    if (block.list)
        return __R.createElement("ul", null, block.list.map((item, i) => __R.createElement("li", { key: i }, item)));
    if (block.img)
        return __R.createElement("figure", null,
            __R.createElement("img", { src: block.img, alt: block.alt, loading: "lazy" }),
            __R.createElement("figcaption", null, block.alt));
    if (block.clip)
        return __R.createElement("figure", { className: "wide" },
            __R.createElement(Loop_1.default, { name: block.clip, alt: block.alt }),
            __R.createElement("figcaption", null, block.alt));
    if (block.pair)
        return __R.createElement("figure", { className: `wide pair${block.tall ? " pair-stack" : ""}` },
            __R.createElement("div", null, block.pair.map(side => __R.createElement(Picture, { key: side.src, ...side }))),
            block.note && __R.createElement("figcaption", null, block.note));
    if (block.script)
        return __R.createElement("div", { className: "script-line" },
            __R.createElement("b", null, block.script),
            __R.createElement("p", null, block.see),
            block.say && __R.createElement("p", null,
                __R.createElement("b", null, block.who),
                " \u201C",
                block.say,
                "\u201D"));
    if (block.facts)
        return __R.createElement("dl", { className: "wide facts" }, block.facts.map(([number, name]) => __R.createElement("div", { key: name },
            __R.createElement("dd", null, number),
            __R.createElement("dt", null, name))));
    if (block.credits)
        return __R.createElement("dl", { className: "credits" }, block.credits.map(([who, what]) => __R.createElement("div", { key: who },
            __R.createElement("dt", null, who),
            __R.createElement("dd", null, what))));
    return null;
}
function ArticleBlocks({ body }) {
    return body.map((block, i) => __R.createElement(Block, { key: i, block: block }));
}
// Every word of a breakdown, for the search box.
const wordsIn = (block) => typeof block === "string" ? block
    : [block.h, ...(block.list || []), block.alt, block.note, block.script, block.see, block.say, ...(block.pair || []).map(side => side.label), ...(block.facts || []).flat(), ...(block.credits || []).flat()].filter(Boolean).join(" ");
exports.wordsIn = wordsIn;

},{"react":1,"./Loop":28}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = BreakdownPost;
const react_router_dom_1 = require("react-router-dom");
const FhatReads_1 = __importDefault(require("../components/FhatReads"));
const Loop_1 = __importDefault(require("../components/Loop"));
const ArticleBlocks_1 = __importDefault(require("../components/ArticleBlocks"));
const breakdowns_1 = require("../content/breakdowns");
const episodes_1 = require("../content/episodes");
const formatDate_1 = require("../lib/formatDate");
const usePageTitle_1 = require("../lib/usePageTitle");
function BreakdownPost() {
    const { slug } = (0, react_router_dom_1.useParams)();
    const post = breakdowns_1.breakdowns.find(item => item.slug === slug);
    (0, usePageTitle_1.usePageTitle)(post?.title || "Breakdowns", post?.summary);
    if (!post)
        return __R.createElement(react_router_dom_1.Navigate, { to: "/breakdowns", replace: true, state: { notFound: true } });
    const episode = episodes_1.episodes.find(item => item.id === post.episodeId);
    return __R.createElement("article", { className: "wrap page article-page" },
        __R.createElement(react_router_dom_1.Link, { className: "text-link back-link", to: "/breakdowns" }, "All breakdowns"),
        __R.createElement("header", { className: "article-heading" },
            __R.createElement("p", { className: "post-meta" },
                post.category,
                " ",
                __R.createElement("span", { "aria-hidden": "true" }, "/"),
                " ",
                __R.createElement("time", { dateTime: post.publishedAt }, (0, formatDate_1.formatDate)(post.publishedAt))),
            __R.createElement("h1", null, post.title),
            __R.createElement("p", { className: "article-summary" }, post.summary)),
        post.clip ? __R.createElement("figure", { className: "article-art" },
            __R.createElement(Loop_1.default, { name: post.clip, alt: post.imageAlt }),
            __R.createElement("figcaption", null, post.imageAlt)) : __R.createElement("figure", { className: "article-art" },
            __R.createElement("img", { src: post.image, alt: post.imageAlt }),
            __R.createElement("figcaption", null, post.imageAlt)),
        __R.createElement("div", { className: "article-body" },
            __R.createElement(ArticleBlocks_1.default, { body: post.body }),
            post.links && __R.createElement("div", { className: "actions" }, post.links.map(l => __R.createElement("a", { key: l.href, className: "button", href: l.href }, l.label)))),
        episode && __R.createElement("aside", { className: "related-episode" },
            __R.createElement("p", null, "Watch the cartoon"),
            __R.createElement("h2", null, episode.title),
            __R.createElement("a", { className: "button button-yellow", href: (0, episodes_1.watchUrl)(episode.videoId), target: "_blank", rel: "noreferrer" }, "Watch on YouTube"),
            __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/episodes" }, "Browse episodes")),
        post.film && __R.createElement("aside", { className: "related-episode" },
            __R.createElement("p", null, "Watch the film"),
            __R.createElement("h2", null, post.film),
            __R.createElement(react_router_dom_1.Link, { className: "button button-yellow", to: "/films" }, "Go to Films")),
        __R.createElement(FhatReads_1.default, { key: slug }));
}

},{"react":1,"react-router-dom":8,"../components/FhatReads":53,"../components/Loop":28,"../components/ArticleBlocks":51,"../content/breakdowns":38,"../content/episodes":26,"../lib/formatDate":45,"../lib/usePageTitle":41}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = FhatReads;
const react_1 = require("react");
const Actor_1 = __importDefault(require("./Actor"));
// The Fhat walks along the bottom of the window as you read, and gets to the end when you do.
function FhatReads() {
    const rail = (0, react_1.useRef)(null), spot = (0, react_1.useRef)({ at: 0 });
    (0, react_1.useEffect)(() => {
        let raf = 0;
        const measure = () => {
            raf = 0;
            const el = rail.current?.parentElement;
            if (!el)
                return;
            const r = el.getBoundingClientRect(), room = r.height - window.innerHeight * 0.8;
            spot.current.at = Math.max(0, Math.min(1, room > 0 ? (window.innerHeight * 0.1 - r.top) / room : 1));
            rail.current.style.setProperty("--at", spot.current.at);
        };
        const ask = () => { if (!raf)
            raf = requestAnimationFrame(measure); };
        measure();
        window.addEventListener("scroll", ask, { passive: true });
        window.addEventListener("resize", ask);
        return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
    }, []);
    return __R.createElement("div", { className: "fhat-rail", ref: rail },
        __R.createElement(Actor_1.default, { who: "fhat", data: spot.current, label: "The Fhat, reading along with you. Bother it" }));
}

},{"react":1,"./Actor":30}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = About;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const Actor_1 = __importDefault(require("../components/Actor"));
const PageTitle_1 = __importDefault(require("../components/PageTitle"));
const ContactLinks_1 = __importDefault(require("../components/ContactLinks"));
const episodes_1 = require("../content/episodes");
const show_1 = require("../content/show");
const usePageTitle_1 = require("../lib/usePageTitle");
// the remaster is episode one again, so it is not counted twice
const episodeCount = episodes_1.episodes.filter(episode => !episode.id.endsWith("-remaster")).length;
function About() {
    (0, usePageTitle_1.usePageTitle)("About");
    const [who, setWho] = (0, react_1.useState)("Mook");
    return __R.createElement("div", { className: "wrap page about-page" },
        __R.createElement("header", { className: "page-heading" },
            __R.createElement("h1", null,
                __R.createElement(PageTitle_1.default, { text: "Sean \u201CMook\u201D DiMarco", act: "spin", most: 92 })),
            __R.createElement("p", null, "Animator & creative technologist"),
            __R.createElement(ContactLinks_1.default, null)),
        __R.createElement("section", { className: "about-layout", "aria-label": "About Mook" },
            __R.createElement("div", { className: "about-copy" },
                __R.createElement("p", null,
                    "I\u2019m Sean \u201CMook\u201D DiMarco, an animator and creative technologist making ",
                    __R.createElement("em", null, show_1.SHOW_TITLE),
                    "."),
                __R.createElement("p", null, "I think of myself as the producer, and Claude as an agentic production team and partner. Together we make the show in GeoV Studio, the animation tool I built, and the workflow gets a little better with every episode."),
                show_1.ABOUT_IN_HIS_WORDS && __R.createElement("p", null, show_1.ABOUT_IN_HIS_WORDS),
                __R.createElement("div", { className: "actions" },
                    __R.createElement("a", { className: "button", href: episodes_1.episodes[0] ? (0, episodes_1.watchUrl)(episodes_1.episodes[0].videoId) : show_1.CHANNEL_URL, target: "_blank", rel: "noreferrer" }, "Watch the latest episode"),
                    __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/breakdowns/how-an-episode-gets-made" }, "How an episode gets made"))),
            __R.createElement("figure", { className: "about-art" },
                __R.createElement("img", { src: "/images/show/title-2020.jpg", alt: "Sean\u2019s 2020 drawing of Mook and Mush above the neighbourhoods of Mowersville", width: "1400", height: "1082" }),
                __R.createElement("figcaption", null, "The world began in drawings. Original title art, 2020."))),
        __R.createElement("section", { className: "about-show", "aria-labelledby": "makes-title" },
            __R.createElement("h2", { id: "makes-title" }, "What Mook makes"),
            __R.createElement("ul", { className: "make-list" },
                __R.createElement("li", null,
                    __R.createElement("a", { href: show_1.GEOV_URL }, "GeoV Studio"),
                    __R.createElement("span", null, "An animation studio that runs in your browser.")),
                __R.createElement("li", null,
                    __R.createElement(react_router_dom_1.Link, { to: "/episodes" }, "Mook and Mush"),
                    __R.createElement("span", null,
                        "The cartoon. ",
                        episodeCount,
                        " episodes on YouTube.")),
                __R.createElement("li", null,
                    __R.createElement(react_router_dom_1.Link, { to: "/films" }, "Films"),
                    __R.createElement("span", null, "Long Division, Carry the One and the short films, free to watch.")),
                __R.createElement("li", null,
                    __R.createElement(react_router_dom_1.Link, { to: "/halo" }, "HALO"),
                    __R.createElement("span", null, "The card game from the show, in playtest.")),
                __R.createElement("li", null,
                    __R.createElement("a", { href: show_1.GEO_RUNTIME_URL }, "geo-runtime"),
                    __R.createElement("span", null, "A small animation engine in Rust and WebAssembly.")))),
        __R.createElement("section", { className: "about-show about-town", "aria-labelledby": "town-title" },
            __R.createElement("div", { className: "turn-spot" },
                __R.createElement(Actor_1.default, { who: "turntable", onSay: setWho, label: "A turntable with somebody from the show on it. Drag to spin them, tap for the next one" }),
                __R.createElement("p", { className: "stage-note", "aria-live": "polite" },
                    __R.createElement("b", null, who),
                    " Drag to spin, tap for the next one.")),
            __R.createElement("div", null,
                __R.createElement("h2", { id: "town-title" }, "Welcome to Mowersville"),
                __R.createElement("p", null, "On the small planet Dwarf, Mook and his friends are finding their place in the world. A mysterious deck of cards turns ordinary neighbourhood disputes into holographic space battles\u2014and points toward a much bigger adventure."),
                __R.createElement("p", null, "The show grows out of original drawings, writing, and a custom animation pipeline. This site is its ongoing notebook: finished cartoons, episode explanations, and a look at the creative and technical decisions behind them."))));
}

},{"react":1,"react-router-dom":8,"../components/Actor":30,"../components/PageTitle":43,"../components/ContactLinks":35,"../content/episodes":26,"../content/show":12,"../lib/usePageTitle":41}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = FaultyTolerance;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const faultyTolerance_1 = require("../content/faultyTolerance");
const show_1 = require("../content/show");
const LooseTitle_1 = __importDefault(require("../components/LooseTitle"));
const Shelf_1 = __importDefault(require("../components/Shelf"));
const TrayWorkshop_1 = __importDefault(require("../components/TrayWorkshop"));
require("../styles/faultyTolerance.css");
function FilmPlayer({ film }) {
    const [playing, setPlaying] = (0, react_1.useState)(false);
    return __R.createElement("div", { className: "ft-player" }, playing ? __R.createElement("iframe", { title: `${film.title} | Faulty Tolerance`, src: `https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0`, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", referrerPolicy: "strict-origin-when-cross-origin", allowFullScreen: true }) : __R.createElement("button", { type: "button", onClick: () => setPlaying(true), "aria-label": `Play ${film.title}` },
        __R.createElement("img", { src: `/images/faulty-tolerance/${film.image}`, width: "1280", height: "720", alt: "" }),
        __R.createElement("span", { className: "ft-play" },
            __R.createElement("span", { "aria-hidden": "true" }, "\u25B6"),
            " Watch ",
            film.title)));
}
function Landing() {
    return __R.createElement(__R.Fragment, null,
        __R.createElement("section", { className: "ft-hero ft-width" },
            __R.createElement("div", { className: "ft-hero-copy" },
                __R.createElement("p", { className: "ft-intro-line" }, "Life is a work in progress."),
                __R.createElement(LooseTitle_1.default, { lines: ["Faulty", "Tolerance"] },
                    __R.createElement("span", { className: "ft-title-dot" }, ".")),
                __R.createElement("p", { className: "ft-deck" },
                    "Two robot engineers.",
                    __R.createElement("br", null),
                    "A world worth looking after."),
                __R.createElement("p", null, "Kip and Lo live on a vast terraced aqueduct, where a small repair can become a big adventure. Curious minds. Practical problems. A little room for error."),
                __R.createElement("div", { className: "ft-actions" },
                    __R.createElement("a", { className: "ft-button", href: "https://www.youtube.com/watch?v=AX10yoThyrM" },
                        "Watch One Good Look ",
                        __R.createElement("span", { "aria-hidden": "true" }, "\u25B6")),
                    __R.createElement(react_router_dom_1.Link, { className: "ft-text-link", to: `${faultyTolerance_1.FT_ROOT}/workshop` }, "Play with Kip & Lo"))),
            __R.createElement("figure", { className: "ft-hero-film" },
                __R.createElement(FilmPlayer, { film: faultyTolerance_1.films[0] }),
                __R.createElement("figcaption", null, "One Good Look \u00B7 A film from Faulty Tolerance"))),
        __R.createElement("section", { className: "ft-world ft-width", "aria-labelledby": "ft-world-title" },
            __R.createElement("div", null,
                __R.createElement("span", { className: "ft-tag" }, "Welcome to the aqueduct"),
                __R.createElement("h2", { id: "ft-world-title" },
                    "Built to work.",
                    __R.createElement("br", null),
                    "Learning to live.")),
            __R.createElement("div", null,
                __R.createElement("p", null, "Water moves through a world of terraces, growing spaces, and places to gather. It supports cooling and growing; it isn't the power supply. Irrigation and closed coolant circuits do different jobs."),
                __R.createElement("p", null, "Keeping this place going takes more than the right tool. It takes asking, listening, and occasionally admitting that the other robot had a point."))),
        __R.createElement("section", { className: "ft-duo ft-width", "aria-label": "Meet the characters" },
            __R.createElement("article", { className: "ft-kip" },
                __R.createElement("span", { className: "ft-character-signal", "aria-hidden": "true" }, "\u25C6"),
                __R.createElement("div", null,
                    __R.createElement("h2", null, "Kip"),
                    __R.createElement("p", { className: "ft-character-note" }, "Structure first."),
                    __R.createElement("p", null, "Yellow, smaller, sharper. Kip looks for the sound plan, the useful limit, the thing that will actually hold."))),
            __R.createElement("article", { className: "ft-lo" },
                __R.createElement("span", { className: "ft-character-signal", "aria-hidden": "true" }, "\u25CF"),
                __R.createElement("div", null,
                    __R.createElement("h2", null, "Lo"),
                    __R.createElement("p", { className: "ft-character-note" }, "People first."),
                    __R.createElement("p", null, "Blue, taller, rounder. Lo looks for who needs a hand, and what a practical solution might mean to them."))),
            __R.createElement("p", { className: "ft-duo-footnote" }, "Four legs and two arms each. Plenty of ways to help. Still only one cup.")),
        __R.createElement("section", { className: "ft-watch ft-width", "aria-labelledby": "ft-watch-title" },
            __R.createElement("div", { className: "ft-section-heading" },
                __R.createElement("div", null,
                    __R.createElement("span", { className: "ft-tag" }, "The screening room"),
                    __R.createElement("h2", { id: "ft-watch-title" }, "Come spend a little time.")),
                __R.createElement("a", { className: "ft-text-link", href: faultyTolerance_1.FT_CHANNEL }, "Visit the YouTube channel")),
            __R.createElement("div", { className: "ft-film-grid" }, faultyTolerance_1.films.map(film => __R.createElement("article", { key: film.id },
                __R.createElement("a", { className: "ft-film-image", href: `https://www.youtube.com/watch?v=${film.id}` },
                    __R.createElement("img", { src: `/images/faulty-tolerance/${film.image}`, alt: `${film.title} — watch on YouTube`, loading: "lazy", width: "480", height: "270" }),
                    __R.createElement("span", { "aria-hidden": "true" }, "\u25B6")),
                __R.createElement("h3", null,
                    __R.createElement("a", { href: `https://www.youtube.com/watch?v=${film.id}` }, film.title)),
                __R.createElement("p", null, film.note)))),
            __R.createElement("div", { className: "ft-shorts" },
                __R.createElement("h3", null, "Just a minute?"),
                __R.createElement("p", null, "A little robot comedy goes a long way."),
                faultyTolerance_1.shorts.map(short => __R.createElement("a", { key: short.id, href: `https://www.youtube.com/shorts/${short.id}` },
                    short.title,
                    " ",
                    __R.createElement("span", null, "Short \u2197"))))),
        __R.createElement("div", { className: "ft-width" },
            __R.createElement(TrayWorkshop_1.default, null)),
        __R.createElement("section", { className: "ft-bench ft-width" },
            __R.createElement("div", null,
                __R.createElement("span", { className: "ft-tag" }, "Behind the small miracles"),
                __R.createElement("h2", null, "Open the workshop."),
                __R.createElement("p", null, "How do you make a handoff feel solid, a pause feel alive, or a tiny robot feel small in a very big world?")),
            __R.createElement("div", { className: "ft-bench-links" },
                __R.createElement(react_router_dom_1.Link, { to: `${faultyTolerance_1.FT_ROOT}/how` },
                    __R.createElement("strong", null, "How it's made"),
                    __R.createElement("span", null, "From the first story beat to picture and sound.")),
                __R.createElement(react_router_dom_1.Link, { to: `${faultyTolerance_1.FT_ROOT}/breakdowns` },
                    __R.createElement("strong", null, "Breakdowns"),
                    __R.createElement("span", null, "Hands, cameras, comedy, and everything between the lines.")))));
}
const steps = [
    ["Find the human question", "Mook produces and directs the creative intent: what the scene means, what feels right for the characters, and what is worth keeping. AI collaborators help develop and revise the screenplay around that direction.", "A practical problem with something personal inside it."],
    ["Give the words real time", "We record the voices in Google Vids and lock the mix with Foley, music, and ambience before animating. The actual takes set the timing for pauses, reactions, and lip sync.", "A beat you can play, not just a page you can read."],
    ["Build it natively in GeoV", "G-Stack brings GeoV Studio and Geo Runtime together. We render editable .geo sets headlessly through Node. We can change a reach or a camera angle without rebuilding the aqueduct for a new shot.", "Geometry, staging, and cameras that can be changed deliberately."],
    ["Check what the picture actually shows", "Staging checks ask concrete questions: is the hand supporting the tray, is the landing usable, does the framing show the contact? Checks stay tied to their source scene and frames. A planned action still has to survive an inspected render.", "Visible contact. Clear geography. Readable intentions."],
    ["Let the world keep breathing", "Stone texture, sky, working lights and low mist give the shared set depth. We edit the native frames to the locked sound, leaving space for a look or a physical joke to land.", "A place that stays alive between lines."],
    ["Watch it together. Revise.", "Human review closes the loop. Mook makes the creative calls; collaborators revise against the notes. Planned, inspected, and approved are different states. A successful export is not the same thing as a finished episode.", "The film earns its finish through review."],
];
function How() {
    return __R.createElement("div", { className: "ft-width ft-inner-page" },
        __R.createElement("header", { className: "ft-page-heading" },
            __R.createElement("span", { className: "ft-tag" }, "Inside the workshop"),
            __R.createElement("h1", null,
                "How a small repair",
                __R.createElement("br", null),
                "becomes a cartoon."),
            __R.createElement("p", null, "A human-directed collaboration, built natively in GeoV. Story, timing, geometry, cameras, and sound all have a job to do.")),
        __R.createElement("div", { className: "ft-process" }, steps.map(([title, body, result], i) => __R.createElement("article", { key: title },
            __R.createElement("span", { className: "ft-step-number", "aria-label": `Step ${i + 1}` }, i + 1),
            __R.createElement("div", null,
                __R.createElement("h2", null, title),
                __R.createElement("p", null, body),
                __R.createElement("p", { className: "ft-process-result" }, result))))),
        __R.createElement("aside", { className: "ft-status-note" },
            __R.createElement("h2", null, "On the workbench"),
            __R.createElement("p", null,
                "The recent Water Between chapters share an aqueduct and an audio-first workflow. ",
                __R.createElement(react_router_dom_1.Link, { className: "ft-text-link", to: `${faultyTolerance_1.FT_ROOT}/breakdowns/sound-first-one-world` }, "Read the November 19 production update"),
                " for what changed, what was scheduled, and what was still on the bench.")),
        __R.createElement("div", { className: "ft-actions" },
            __R.createElement(react_router_dom_1.Link, { className: "ft-button", to: `${faultyTolerance_1.FT_ROOT}/breakdowns` }, "Explore the breakdowns"),
            __R.createElement("a", { className: "ft-text-link", href: show_1.GEOV_URL }, "Explore GeoV Studio")));
}
function Breakdowns() {
    return __R.createElement("div", { className: "ft-width ft-inner-page" },
        __R.createElement("header", { className: "ft-page-heading" },
            __R.createElement("span", { className: "ft-tag" }, "Faulty Tolerance breakdowns"),
            __R.createElement("h1", null,
                "The care behind",
                __R.createElement("br", null),
                "the comedy."),
            __R.createElement("p", null, "Short craft notes on how the show is built, with public films to watch alongside them. No upcoming-story spoilers.")),
        __R.createElement("div", { className: "ft-note-grid" }, faultyTolerance_1.craftNotes.map(note => __R.createElement("article", { key: note.slug },
            __R.createElement("span", { className: "ft-tag" }, note.category),
            __R.createElement("h2", null,
                __R.createElement(react_router_dom_1.Link, { to: `${faultyTolerance_1.FT_ROOT}/breakdowns/${note.slug}` }, note.title)),
            __R.createElement("p", null, note.deck),
            __R.createElement(react_router_dom_1.Link, { className: "ft-text-link", to: `${faultyTolerance_1.FT_ROOT}/breakdowns/${note.slug}` },
                "Read the note",
                __R.createElement("span", { className: "sr-only" },
                    ": ",
                    note.title),
                " ",
                __R.createElement("span", { "aria-hidden": "true" }, "\u2197"))))),
        __R.createElement("div", { className: "ft-status-note" },
            __R.createElement("h2", null, "What these notes are"),
            __R.createElement("p", null, "Production principles and viewing exercises, not shot-by-shot audits or claims that every film already meets every goal. The public films are the audience-facing reference; unreleased scene checks stay private.")),
        __R.createElement(TrayWorkshop_1.default, { initial: "camera" }));
}
function BreakdownArticle() {
    const { slug } = (0, react_router_dom_1.useParams)();
    const note = faultyTolerance_1.craftNotes.find(item => item.slug === slug);
    if (!note)
        return __R.createElement("div", { className: "ft-width ft-inner-page" },
            __R.createElement("h1", null, "That note isn't on the bench."),
            __R.createElement(react_router_dom_1.Link, { to: `${faultyTolerance_1.FT_ROOT}/breakdowns` }, "Back to breakdowns"));
    const film = faultyTolerance_1.films[note.film];
    return __R.createElement("article", { className: "ft-width ft-inner-page ft-article" },
        __R.createElement(react_router_dom_1.Link, { className: "ft-text-link", to: `${faultyTolerance_1.FT_ROOT}/breakdowns` }, "\u2190 All breakdowns"),
        __R.createElement("header", { className: "ft-page-heading" },
            __R.createElement("span", { className: "ft-tag" }, note.category),
            __R.createElement("h1", null, note.title),
            __R.createElement("p", null, note.deck)),
        __R.createElement("div", { className: "ft-article-body" },
            note.paragraphs.map(p => __R.createElement("p", { key: p }, p)),
            __R.createElement("blockquote", null, note.question),
            __R.createElement("section", { className: "ft-viewing" },
                __R.createElement("h2", null, "Try a second look."),
                __R.createElement("p", null, note.watch),
                __R.createElement("a", { className: "ft-button", href: `https://www.youtube.com/watch?v=${film.id}` },
                    "Watch ",
                    film.title,
                    " ",
                    __R.createElement("span", { "aria-hidden": "true" }, "\u25B6"))),
            __R.createElement("p", { className: "ft-small" }, "This is a craft note and viewing exercise. It doesn't reveal an unreleased scene or certify a production check.")),
        __R.createElement(TrayWorkshop_1.default, { key: slug, initial: slug === "give-the-camera-a-place" ? "camera" : ["the-world-between-lines", "two-ways-to-help"].includes(slug) ? "timing" : "handoff" }));
}
function FaultyTolerance({ view = "home" }) {
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const { slug } = (0, react_router_dom_1.useParams)();
    (0, react_1.useEffect)(() => {
        const label = view === "article" ? faultyTolerance_1.craftNotes.find(n => n.slug === slug)?.title || "Breakdowns" : { home: "Kip & Lo", workshop: "The tiny rehearsal room", how: "How it's made", breakdowns: "Breakdowns" }[view];
        document.title = `${label} | Faulty Tolerance`;
        document.querySelector('meta[name="description"]')?.setAttribute("content", "Meet Kip and Lo, two curious robot engineers on a vast terraced aqueduct. Watch Faulty Tolerance and explore how the cartoons are made.");
    }, [view, slug, pathname]);
    return __R.createElement("div", { className: "ft-site" },
        __R.createElement("div", { className: "ft-subnav" },
            __R.createElement("div", { className: "ft-width" },
                __R.createElement(react_router_dom_1.Link, { className: "ft-wordmark", to: faultyTolerance_1.FT_ROOT },
                    __R.createElement("span", { className: "ft-logo-mark", "aria-hidden": "true" }, "\u25C6 \u25CF"),
                    " Faulty Tolerance"),
                __R.createElement("nav", { "aria-label": "Faulty Tolerance navigation" },
                    __R.createElement(react_router_dom_1.NavLink, { to: faultyTolerance_1.FT_ROOT, end: true }, "The show"),
                    __R.createElement(react_router_dom_1.NavLink, { to: `${faultyTolerance_1.FT_ROOT}/workshop` }, "Play"),
                    __R.createElement(react_router_dom_1.NavLink, { to: `${faultyTolerance_1.FT_ROOT}/how` }, "How"),
                    __R.createElement(react_router_dom_1.NavLink, { to: `${faultyTolerance_1.FT_ROOT}/breakdowns` }, "Breakdowns")))),
        view === "home" ? __R.createElement(Landing, null) : view === "how" ? __R.createElement(How, null) : view === "workshop" ? __R.createElement("div", { className: "ft-width ft-inner-page" },
            __R.createElement("header", { className: "ft-page-heading" },
                __R.createElement("span", { className: "ft-tag" }, "You have the controls"),
                __R.createElement("h1", null,
                    "A little room",
                    __R.createElement("br", null),
                    "to play."),
                __R.createElement("p", null, "Real native character geometry. New little web antics. Nothing to break, except perhaps Kip\u2019s record for overthinking a cup.")),
            __R.createElement(TrayWorkshop_1.default, null)) : view === "article" ? __R.createElement(BreakdownArticle, null) : __R.createElement(Breakdowns, null),
        __R.createElement("div", { className: "ft-width" },
            __R.createElement(Shelf_1.default, null)),
        __R.createElement("footer", { className: "ft-footer ft-width" },
            __R.createElement("div", null,
                __R.createElement("strong", null, "Still curious? Good."),
                __R.createElement("p", null, "Faulty Tolerance \u00B7 Produced and directed by Sean \u201CMook\u201D DiMarco, with AI collaborators. Made in GeoV.")),
            __R.createElement("a", { href: faultyTolerance_1.FT_CHANNEL }, "Watch on YouTube \u2197"),
            __R.createElement(react_router_dom_1.Link, { to: "/" }, "Back to Mook & Mush")));
}

},{"react":1,"react-router-dom":8,"../content/faultyTolerance":56,"../content/show":12,"../components/LooseTitle":57,"../components/Shelf":14,"../components/TrayWorkshop":58,"../styles/faultyTolerance.css":34}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.craftNotes = exports.shorts = exports.films = exports.FT_CHANNEL = exports.FT_ROOT = void 0;
exports.FT_ROOT = "/faulty-tolerance";
exports.FT_CHANNEL = "https://www.youtube.com/channel/UCOp_nac6IMCymmbiuKt--jg";
exports.films = [
    { id: "AX10yoThyrM", title: "One Good Look", image: "one-good-look.jpg", note: "Start here. Meet the world through Kip and Lo's eyes." },
    { id: "yu3lSPA3j6Y", title: "The Missing Beat", image: "missing-beat.jpg", note: "The pilot. Go back to the beginning." },
    { id: "ZnoPZGpP_8A", title: "A Room for Two", image: "room-for-two.jpg", note: "Spend a little more time with the pair." },
];
exports.shorts = [
    { id: "agNdizH_Mqc", title: "Courtesy Carry" },
    { id: "bsklAZ-swFg", title: "The Last Drop" },
];
exports.craftNotes = [
    {
        slug: "show-the-rule-before-it-breaks", title: "Show the rule before it breaks", category: "Story and staging",
        deck: "A planter, a flag, and one repeated camera angle show how the aqueduct works without asking the viewer to guess.", film: 0,
        paragraphs: [
            "The aqueduct crew can know a rule by heart while the viewer has never heard it. Before a scene asks us to worry, we should know what the crew is trying to do, what tells them it is safe to act, and what happens if that sign is missed. We are testing a simple order: show the rule, show what breaks it, then make the correction visible.",
            "In a recent G-Stack staging test, a flag carries a signal from one work position to another. From a high, all-knowing angle, the flag is easy to see. From the receiver’s eye level, the same lowered flag disappears behind a planter. We hold that receiver angle and use it again after the flag moves. The viewer can compare before and after without having to learn a new layout in the middle of the action.",
            "Seeing the flag and being ready to take the weight aren’t the same thing. The first attempt needs a visible consequence for moving early. On the retry, the count stops long enough for the viewer to notice that the weight is still being held. A clear reply ends that wait. The sound gives the pause its length; the picture makes clear who is waiting and what moves only after the reply.",
            "We also want a test and its larger consequence to look like two different events. A few drops at one joint tell you about that joint, not the whole aqueduct. The next view establishes where the first small flow is actually going. That bit of geography is exposition too. It teaches the viewer what changed rather than simply assuring them that the job worked.",
            "The build keeps the planter, flag, and cameras in an editable GeoV scene. We checked the view with the same camera and real foreground geometry, then rendered the shots in G-Stack against the locked dialogue and effects. The scene remains in private picture review. The exercise below uses a separate public film.",
        ],
        watch: "In One Good Look, pause before a character makes a move and name what they’re trying to do. Resume and look for the shot that tells you whether their move worked.",
        question: "Could a first-time viewer tell you what the crew is waiting for before they hear the reply?",
    },
    {
        slug: "sound-first-one-world", title: "Sound first, one world: a Kip & Lo production update", category: "Production diary",
        deck: "Since the first G-Stack breakdown, we've carried one aqueduct across several chapters and started locking the sound before we animate.", film: 0,
        paragraphs: [
            "The first G-Stack breakdown was about getting back to one editable aqueduct. The work since then has been about making that decision count on screen. Instead of starting each chapter with new scenery, we carry forward the spaces, props, and mechanisms that belong there. That buys us time for the things a viewer feels: a hand taking weight, a change in light as the camera looks down the basin, a pause before somebody commits.",
            "Sound now leads the cut. We record the dialogue with Google Vids, then give it room in a mix with original music, Foley, and the sound of the place itself. We lock that mix before animating. The real takes tell us when mouths open, when a reply needs a beat, and where a sound needs an answer in the picture. In Chapter 17 we could make a small but useful edit on that basis: a brief close-up lands on a latch sound and returns to the wide. Seventeen picture frames changed. The sound and captions stayed exactly as they were.",
            "Picture still comes from Sean DiMarco's G-Stack: the combined GeoV Studio and Geo Runtime pipeline. We render the editable .geo scenes through Node, without a browser. Cameras, character poses and props stay adjustable in the same space. A good wide makes the route clear before we cut in. If a reach is too long or a hand is not carrying the load, we change the action instead of hiding the mistake with a cut.",
            "The process got clearer because some early cuts looked finished before they were. Sean flagged rushed framing, empty areas of the set, clipping, and mouths that did not match the lines. The fix was to restore the order of work, not add a coat of polish at the end: lock sound, stage the action, check the rendered movement and edit, then watch the whole cut before calling it ready. Sean sets the creative direction and decides what locks. The AI production work includes working out the shots, staging the action, rendering and editing, and revising against his notes.",
            "The look work is part of that same process. We give the stone joints, texture and the marks of use, and give the sky and practical lights a job in the shot. The newer mist sits low over the basin and falls into the depth of the set rather than covering the whole image. We can keep the foreground action clear and still feel the distance to the far arches.",
            "Here is where the work stood on November 19, 2026. Chapters 15 and 16 were locked and scheduled for YouTube as a two-part preview, not as the next two releases in sequence. Chapter 17 had a polished cut in review. Chapter 18 was in dialogue and audio preparation, not yet animated. A render, a producer-approved cut, and a public release are three different things.",
        ],
        watch: "One Good Look is a separate public film. Watch it once with the sound on, then again muted. Notice which moments still read and which ones the sound helps you anticipate.",
        question: "What does the sound tell you to look for just before a cut?",
    },
    {
        slug: "one-aqueduct-many-shots", title: "One aqueduct, many shots: how we used G-Stack", category: "Production tools",
        deck: "We kept one editable world, gave each shot a job, and rendered only the changes that earned a place in the cut.", film: 0,
        paragraphs: [
            "The useful breakthrough was getting back to the .geo source. We knew where the characters could stand, what the stone was made of, and what each camera could see. G-Stack is our combined GeoV Studio and Geo Runtime pipeline. For this pass, we ran the native renderer through Node, without a browser. Each job took an editable scene set and a frame plan, then returned a sequence of images and a receipt with timings and warnings. That made it practical to work on several shots without rebuilding the place for each one.",
            "The aqueduct is a shared set built with wave function collapse, a rule-based way to assemble neighboring pieces that fit. Aging it was a separate pass: staggered joints, mineral seepage, old iron fittings, and small pools of light. We could judge the new look with the exact same camera before and after. The walls and water changed in appearance. The surfaces the characters stand on and the space their feet need stayed put.",
            "One fix made the value of that separation obvious. A far wall showed stripes because an old stand-in and the finished masonry occupied the same place. We restored the existing visibility rule for that angle, then checked the repair through the whole move. Keeping the same pose and camera made it clear what fixed the image.",
            "The same method helped the acting. First check what can hold weight: the planted feet, the hand on the rail, the contact that actually moves the object. If it fails, stage a better action or make a clearer cut. Then ask the editing question: what does the audience need to see before the effort, and how long should they wait for the result? A beat of hesitation can do as much work as a new pose.",
            "Here are the production counts. The two-minute test cut had 23 shot slots and 2,784 displayed frames at 24 fps. The shared look pass needed 219 distinct native scene-and-camera renders; repeated pictures were reused in the edit. A later three-beat motion revision left 2,580 picture exposures and the sound unchanged. Those are counts of what we rendered and what we kept, rather than a billing or speed benchmark.",
            "The next things to test are readable outlines where bodies meet stone, more shape in the light and air, and water that tells you what a mechanism is doing. The aim is to spend less time remaking the aqueduct and more time making a scene worth watching.",
        ],
        watch: "One Good Look is a separate, public viewing exercise. Before a move or handoff, watch where the shot puts your attention and what it lets you anticipate.",
        question: "What does the cut let you expect before a character moves?",
    },
    {
        slug: "a-hand-under-the-tray", title: "A hand under the tray", category: "Physical comedy", deck: "Before a handoff can be funny, it has to look possible.", film: 0,
        paragraphs: [
            "A tray is a tiny continuity test. Where is its weight? Which hand supports it now? What happens when that hand lets go? If the picture cannot answer those questions, a careful gesture can look like an object floating through the scene.",
            "The staging pass makes the support readable: establish the surface, show the bracing hand, bring the receiving hand into contact, then release. The camera needs room for the whole exchange. A close-up is useful only if it preserves the important relationship between hand, tray, and landing place.",
            "That clarity gives a joke somewhere to live. Hold the perfectly sensible precaution a beat longer than expected. Let the other robot react. The comedy comes from how much care they bring to a very small problem."
        ], watch: "Watch One Good Look again with your attention on hands and objects. Notice how much of a character's intention you can read before a line is spoken.", question: "Could you follow the action with the dialogue muted?"
    },
    {
        slug: "give-the-camera-a-place", title: "Give the camera a place", category: "Cinematography", deck: "A vast aqueduct. A small landing. Enough room to understand both.", film: 2,
        paragraphs: [
            "Scale is only half the job of an establishing shot. A useful wide also tells us where someone can stand, where an object could land, and how one place connects to the next. Without that geography, the next cut asks the audience to solve a puzzle it never meant to set.",
            "In GeoV, geometry, character state, and cameras remain editable. A staging revision can move a camera or adjust a reach without giving up the scene's underlying structure. Repeating the same scene state makes it possible to compare those choices directly.",
            "The practical question is simple: can a viewer point to the destination before the movement begins? Establish it, move closer for the decision, and keep enough of the environment in frame to make the effort feel real."
        ], watch: "Use A Room for Two as a viewing exercise: watch the wide shots first, then notice what information the closer shots keep or leave out.", question: "Do you know where the next movement can end?"
    },
    {
        slug: "the-world-between-lines", title: "The world between lines", category: "Sound & music", deck: "A pause in conversation should not switch off the world.", film: 1,
        paragraphs: [
            "Dialogue gives a scene its measured timing. It does not have to fill every second. The little spaces around a line let us register a look, a mechanical adjustment, or the surprising amount of thought being devoted to a cup.",
            "Continuous ambience keeps the location present through those pauses and across cuts. Water, room tone, and the texture of a working place sit underneath the action; Foley gives particular contact and movement their own sound. Music has a different job again: shaping a passage without covering the words.",
            "The mix needs a listening pass as well as a picture review. Check whether a quiet reply remains clear, whether a transition suddenly loses its ambience, and whether the music leaves the physical joke enough space to land."
        ], watch: "Listen to The Missing Beat once without watching. Then replay it with the picture and compare what the sound alone led you to imagine.", question: "When nobody speaks, does the place still feel occupied?"
    },
    {
        slug: "two-ways-to-help", title: "Two ways to help", category: "Story & rhythm", deck: "Kip checks the structure. Lo checks on the person using it.", film: 0,
        paragraphs: [
            "Kip and Lo both want to help. Their first questions are different. Kip reaches for structure, limits, and a dependable plan; Lo notices the people around the problem. Neither perspective has to become the punchline for the other one to matter.",
            "A main practical problem gives an episode direction. A smaller social problem can interrupt it, complicate it, or quietly explain why it matters. When those threads meet, a repair can change more than the mechanism in front of them.",
            "Robot comedy works best when the bodies participate. A precise adjustment, a careful pause, or an unnecessarily thorough check can reveal character. Read the line, measure the pause, stage the movement, and review the result together. A funny sentence is only the beginning of a funny shot."
        ], watch: "Return to One Good Look and follow one character at a time. Watch for the reaction as well as the action.", question: "Did the small problem change how you understood the bigger one?"
    },
];

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = LooseTitle;
const react_1 = require("react");
// Faulty by name. Touch a letter and its bolt gives: it swings from one corner until somebody taps it straight.
function LooseTitle({ lines, children }) {
    const [loose, setLoose] = (0, react_1.useState)({ "0-5": true });
    const text = lines.join(" ");
    return __R.createElement("h1", { className: "ft-loose" },
        __R.createElement("span", { className: "sr-only" }, text),
        __R.createElement("span", { "aria-hidden": "true" }, lines.map((line, l) => __R.createElement("span", { className: "ft-loose-line", key: line },
            [...line].map((ch, i) => { const k = `${l}-${i}`; return __R.createElement("span", { key: k, className: loose[k] ? "off" : "", onClick: () => setLoose(s => ({ ...s, [k]: !s[k] })) }, ch); }),
            l === lines.length - 1 && children))));
}

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = TrayWorkshop;
const react_1 = require("react");
const NativeRehearsal_1 = __importDefault(require("./NativeRehearsal"));
const ftWorkshopState_1 = require("../lib/ftWorkshopState");
require("../styles/ftPlayroom.css");
const experiments = [['handoff', 'Help with the cup'], ['camera', 'Borrow the camera'], ['timing', 'Find the funny beat']];
const shots = [['wide', 'The whole situation'], ['close', 'The useful close-up'], ['lost', 'A very bad idea']];
const cameraNotes = {
    wide: ['A place for the action', 'Both robots, their feet, the tray, and the landing belong to the same space. This is your establishing shot.'],
    close: ['Close enough to understand', 'The hands and cup carry the action. You lose the feet and some geography, but keep the contact that makes the handoff readable.'],
    lost: ['Lovely faces. Missing explanation', 'The cup and supporting hands have fallen out of frame. Nothing in the scene moved. The camera alone made the action harder to follow.'],
};
const beats = { prepare: ['Preparation', 'Kip holds the tray. Lo has not offered a hand yet.'], offer: ['The offer', 'Lo brings a receiving hand underneath the tray.'], pause: ['The pause', 'Both hands are in place. Kip takes a moment to be absolutely, excessively sure.'], release: ['The release', 'Lo supports the tray before Kip lets go.'], reaction: ['The reaction', 'Lo celebrates with the spare hand. Kip checks that it really was the spare hand.'] };
const opening = 'One cup. Two robots. An entirely reasonable amount of preparation.';
function TrayWorkshop({ initial = 'handoff' }) {
    const uid = (0, react_1.useId)();
    const [mode, setMode] = (0, react_1.useState)(initial), [braced, setBraced] = (0, react_1.useState)(false), [offered, setOffered] = (0, react_1.useState)(false), [released, setReleased] = (0, react_1.useState)(false);
    const [message, setMessage] = (0, react_1.useState)(opening), [inspections, setInspections] = (0, react_1.useState)(0), [wave, setWave] = (0, react_1.useState)(false);
    const [camera, setCamera] = (0, react_1.useState)('wide'), [guides, setGuides] = (0, react_1.useState)(false), [pause, setPause] = (0, react_1.useState)(.6), [time, setTime] = (0, react_1.useState)(0), [playing, setPlaying] = (0, react_1.useState)(false);
    const [reduced, setReduced] = (0, react_1.useState)(() => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
    const timeRef = (0, react_1.useRef)(0);
    timeRef.current = time;
    const duration = 4.8 + pause;
    (0, react_1.useEffect)(() => {
        const query = matchMedia('(prefers-reduced-motion: reduce)');
        const change = () => { setReduced(query.matches); if (query.matches)
            setPlaying(false); };
        query.addEventListener('change', change);
        const hidden = () => { if (document.hidden)
            setPlaying(false); };
        document.addEventListener('visibilitychange', hidden);
        return () => { query.removeEventListener('change', change); document.removeEventListener('visibilitychange', hidden); };
    }, []);
    (0, react_1.useEffect)(() => {
        if (!playing || reduced)
            return;
        let handle, start, last = -1;
        const from = timeRef.current;
        function tick(now) {
            start ?? (start = now);
            const value = Math.min(duration, from + (now - start) / 1000), frame = Math.floor(value * 30);
            if (frame !== last) {
                last = frame;
                setTime(value);
            }
            if (value >= duration) {
                setPlaying(false);
                setTime(duration);
            }
            else
                handle = requestAnimationFrame(tick);
        }
        handle = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(handle);
    }, [playing, reduced, duration]);
    function chooseMode(next) { setPlaying(false); setMode(next); setCamera('wide'); setGuides(false); }
    function release() {
        if (!braced) {
            setMessage('Kip: First, brace the landing. Gravity has declined to negotiate.');
            return;
        }
        if (!offered) {
            setMessage('Lo: Happy to help. Ideally before you let go. Offer the receiving hand.');
            return;
        }
        setReleased(true);
        setMessage('Cup delivered. Lo has the tray. Kip would like that entered into the record.');
    }
    function inspect() {
        const n = inspections + 1;
        setInspections(n);
        setMessage(n === 1 ? 'Kip: Round. Upright. Suspiciously cup-shaped.' : n === 2 ? 'Lo: Do you need help inspecting it, or help stopping?' : 'Inspection complete: definitely a cup. You are now a Cup Inspector, Third Class.');
    }
    function reset() {
        setPlaying(false);
        setTime(0);
        setPause(.6);
        setCamera('wide');
        setGuides(false);
        setBraced(false);
        setOffered(false);
        setReleased(false);
        setInspections(0);
        setWave(false);
        setMessage(opening);
    }
    function togglePlay() { if (playing) {
        setPlaying(false);
        return;
    } if (time >= duration)
        setTime(0); setPlaying(true); }
    const sample = mode === 'timing' ? (0, ftWorkshopState_1.rehearsal)(time, pause) : mode === 'camera' ? (0, ftWorkshopState_1.handoff)({ braced: true, offered: true }) : (0, ftWorkshopState_1.handoff)({ braced, offered, released, inspect: inspections, wave });
    const beat = beats[sample.beat];
    const stageDescription = mode === 'camera' ? `${cameraNotes[camera][0]}. ${cameraNotes[camera][1]}` : mode === 'timing' ? `${beat[0]}: ${beat[1]}` : released ? 'Lo supports the tray. Kip has released it.' : `Kip holds the tray. ${offered ? 'Lo has offered the receiving hand.' : 'Lo is waiting to help.'} ${braced ? 'The landing is braced.' : 'The landing needs a brace.'}${wave ? ' Lo is waving with the spare hand.' : ''}`;
    const stageTimes = [0, 1.5, 1.6 + pause / 2, 2.35 + pause, duration];
    return __R.createElement("section", { className: "ft-playroom", "aria-labelledby": `${uid}-title` },
        __R.createElement("header", { className: "ft-playroom-heading" },
            __R.createElement("div", null,
                __R.createElement("span", { className: "ft-tag" }, "The tiny rehearsal room"),
                __R.createElement("h2", { id: `${uid}-title` },
                    "Two robots.",
                    __R.createElement("br", null),
                    "One very important cup.")),
            __R.createElement("p", null, "Help the handoff, try a questionable camera angle, or give a joke just a little too much time. Same little scene. Three ways to play.")),
        __R.createElement("div", { className: "ft-experiments", role: "group", "aria-label": "Choose an experiment" }, experiments.map(([id, label]) => __R.createElement("button", { key: id, type: "button", "aria-pressed": mode === id, onClick: () => chooseMode(id) }, label))),
        __R.createElement("div", { className: "ft-playroom-body" },
            __R.createElement("div", { className: "ft-stage-column" },
                __R.createElement(NativeRehearsal_1.default, { state: sample, camera: (0, ftWorkshopState_1.shot)(camera), clock: mode === 'timing' ? time : 0, guides: guides, description: stageDescription }),
                __R.createElement("div", { className: "ft-stage-credit" },
                    __R.createElement("span", { className: "ft-live-dot", "aria-hidden": "true" }),
                    "Actual native GeoV character geometry & rig. New website rehearsal; not an episode excerpt. Silent by design.")),
            __R.createElement("div", { className: "ft-playroom-controls" },
                mode === 'handoff' && __R.createElement(__R.Fragment, null,
                    __R.createElement("span", { className: "ft-tag" }, "A tiny cooperation puzzle"),
                    __R.createElement("h3", null, "Mind the handoff."),
                    __R.createElement("p", null, "Brace the landing. Offer a hand. Then let go. The cup has very few ambitions."),
                    __R.createElement("div", { className: "ft-stack-controls" },
                        __R.createElement("button", { type: "button", "aria-pressed": braced, disabled: released, onClick: () => { setBraced(!braced); setMessage(braced ? 'Brace removed. Kip has reopened the risk assessment.' : 'Landing braced. One less thing to worry about.'); } }, braced ? '✓ Landing braced' : 'Brace the landing'),
                        __R.createElement("button", { type: "button", "aria-pressed": offered, disabled: released, onClick: () => { setOffered(!offered); setMessage(offered ? 'Receiving hand withdrawn. The cup remains your responsibility.' : 'Lo offers a hand. Cooperation: now visible.'); } }, offered ? '✓ Hand offered' : 'Offer a hand'),
                        __R.createElement("button", { className: "ft-release", type: "button", disabled: released, onClick: release }, released ? '✓ Cup delivered' : 'Release the tray')),
                    __R.createElement("p", { className: "ft-play-status", role: "status" }, message),
                    __R.createElement("div", { className: "ft-side-quests" },
                        __R.createElement("button", { type: "button", onClick: () => { setWave(!wave); setMessage(wave ? 'Lo lowers the spare hand. The cup appreciates the clarification.' : 'Lo: Hello! Kip: Please confirm that is the spare hand.'); } }, wave ? 'Lower the spare hand' : 'Say hello to Lo'),
                        __R.createElement("button", { type: "button", onClick: inspect }, "Inspect the cup")),
                    inspections >= 3 && __R.createElement("p", { className: "ft-inspector-badge" },
                        "\u2726 Cup Inspector, Third Class",
                        __R.createElement("br", null),
                        __R.createElement("small", null, "No authority over bowls."))),
                mode === 'camera' && __R.createElement(__R.Fragment, null,
                    __R.createElement("span", { className: "ft-tag" }, "Same pose. Different information."),
                    __R.createElement("h3", null, "Where would you put us?"),
                    __R.createElement("p", null, "The robots stay still. Only your camera changes."),
                    __R.createElement("div", { className: "ft-stack-controls", role: "group", "aria-label": "Choose camera framing" }, shots.map(([id, label]) => __R.createElement("button", { key: id, type: "button", "aria-pressed": camera === id, onClick: () => setCamera(id) }, label))),
                    __R.createElement("label", { className: "ft-guide-check" },
                        __R.createElement("input", { type: "checkbox", checked: guides, onChange: e => setGuides(e.target.checked) }),
                        " Show framing guides"),
                    __R.createElement("div", { className: "ft-play-status", role: "status" },
                        __R.createElement("strong", null, cameraNotes[camera][0]),
                        __R.createElement("p", null, cameraNotes[camera][1]))),
                mode === 'timing' && __R.createElement(__R.Fragment, null,
                    __R.createElement("span", { className: "ft-tag" }, "You are the editor"),
                    __R.createElement("h3", null, "The pause is part of the joke."),
                    __R.createElement("p", null, "Try no hesitation, a small beat, then an extremely thorough inspection."),
                    __R.createElement("label", { className: "ft-slider-label", htmlFor: `${uid}-pause` },
                        "Comic pause ",
                        __R.createElement("output", null,
                            pause.toFixed(1),
                            " seconds")),
                    __R.createElement("input", { className: "ft-range", id: `${uid}-pause`, type: "range", min: "0", max: "1.8", step: ".1", value: pause, onChange: e => { setPlaying(false); setTime(0); setPause(Number(e.target.value)); } }),
                    __R.createElement("div", { className: "ft-timing-actions" },
                        __R.createElement("button", { className: "ft-release", type: "button", disabled: reduced, onClick: togglePlay }, playing ? 'Pause rehearsal' : time >= duration ? 'Replay the take' : 'Play the take'),
                        __R.createElement("span", null, "Sound off \u00B7 always")),
                    reduced && __R.createElement("p", { className: "ft-small" }, "Reduced motion is on. Use the storyboard buttons or scrub below; nothing plays automatically."),
                    __R.createElement("label", { className: "ft-slider-label", htmlFor: `${uid}-time` },
                        "Scrub the take ",
                        __R.createElement("output", null,
                            time.toFixed(1),
                            " / ",
                            duration.toFixed(1),
                            "s")),
                    __R.createElement("input", { className: "ft-range", id: `${uid}-time`, type: "range", min: "0", max: duration, step: ".033333", value: time, onChange: e => { setPlaying(false); setTime(Number(e.target.value)); } }),
                    __R.createElement("div", { className: "ft-storyboard", role: "group", "aria-label": "Jump to a story beat" }, ['Prepare', 'Offer', 'Pause', 'Release', 'React'].map((label, i) => __R.createElement("button", { key: label, type: "button", "aria-pressed": sample.beat === Object.keys(beats)[i], onClick: () => { setPlaying(false); setTime(stageTimes[i]); } }, label))),
                    __R.createElement("div", { className: "ft-play-status", role: "status" },
                        __R.createElement("strong", null, beat[0]),
                        __R.createElement("p", null, beat[1]))),
                __R.createElement("button", { className: "ft-reset", type: "button", onClick: reset }, "Reset this experiment"))),
        __R.createElement("details", { className: "ft-maintenance-note" },
            __R.createElement("summary", null, "Maintenance notice: entirely optional"),
            __R.createElement("p", null, "All cups must remain upright. All spare hands must be accounted for. Celebrations may begin after support has been established."),
            __R.createElement("p", null, "Small discovery: inspect the cup three times. Kip respects a thorough process.")));
}

},{"react":1,"./NativeRehearsal":59,"../lib/ftWorkshopState":61,"../styles/ftPlayroom.css":62}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = NativeRehearsal;
const react_1 = require("react");
function NativeRehearsal({ state, camera, clock = 0, guides = false, description }) {
    const canvas = (0, react_1.useRef)(null), renderer = (0, react_1.useRef)(null), latest = (0, react_1.useRef)({ state, camera, clock });
    const [ready, setReady] = (0, react_1.useState)(false), [error, setError] = (0, react_1.useState)(false);
    latest.current = { state, camera, clock };
    (0, react_1.useEffect)(() => {
        let cancelled = false, loading = false;
        const element = canvas.current;
        const contextLost = () => { if (!cancelled)
            setError(true); };
        element.addEventListener('webglcontextlost', contextLost);
        async function load() {
            if (loading)
                return;
            loading = true;
            try {
                const { createNativeStage } = await Promise.resolve().then(() => __importStar(require('../lib/ftNativeRig')));
                if (cancelled)
                    return;
                const stage = await createNativeStage(element);
                if (cancelled) {
                    stage.dispose();
                    return;
                }
                renderer.current = stage;
                stage.render(latest.current.state, latest.current.camera, latest.current.clock);
                setReady(true);
            }
            catch {
                if (!cancelled)
                    setError(true);
            }
        }
        const observer = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) {
            load();
            observer.disconnect();
        } }, { rootMargin: '200px' });
        observer.observe(element);
        return () => { cancelled = true; observer.disconnect(); element.removeEventListener('webglcontextlost', contextLost); renderer.current?.dispose(); renderer.current = null; };
    }, []);
    (0, react_1.useEffect)(() => {
        if (!renderer.current)
            return;
        try {
            renderer.current.render(state, camera, clock);
        }
        catch {
            setError(true);
        }
    }, [state, camera, clock]);
    return __R.createElement("figure", { className: "ft-native-stage", "data-native-ready": ready && !error },
        __R.createElement("canvas", { ref: canvas, width: "1280", height: "720", role: "img", "aria-label": description, hidden: error, "aria-hidden": error || undefined }),
        !ready && !error && __R.createElement("p", { className: "ft-stage-loading", role: "status" }, "Kip is checking the equipment\u2026"),
        error && __R.createElement("div", { className: "ft-stage-fallback" },
            __R.createElement("img", { src: "/images/faulty-tolerance/one-good-look.jpg", alt: "Kip and Lo in the public One Good Look film" }),
            __R.createElement("p", { role: "status" }, "This device couldn't open the 3D stage. The controls and written breakdown still work. Try a browser with WebGL2 enabled.")),
        guides && ready && !error && __R.createElement("svg", { className: "ft-frame-guides", viewBox: "0 0 1280 720", "aria-hidden": "true" },
            __R.createElement("path", { d: "M426.67 0V720M853.33 0V720M0 240H1280M0 480H1280" }),
            __R.createElement("path", { d: "M625 360H655M640 345V375" })),
        __R.createElement("figcaption", null, description));
}

},{"react":1,"../lib/ftNativeRig":60}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNativeStage = createNativeStage;
// Native GeoV mesh programs, actor rig, arm solver and GPU shaders extracted
// from The Missing Beat production source. This adapter supplies new website
// poses only. No episode timeline, dialogue, audio, or production logs are included.
let meshPromise;
async function loadMeshes() {
    if (!meshPromise)
        meshPromise = (async () => {
            const response = await fetch('/faulty-tolerance/geo-runtime.wasm');
            if (!response.ok)
                throw Error('Native geometry could not be loaded');
            const filmModule = await WebAssembly.compile(await response.arrayBuffer());
            const FILM_PROGS = { "ball": "R0VPMAAAAAABAAAAAAABAAAAAAAAABQQDBIQDBQQAAAAAIA/AAAAAGUBAACABwAAQAAAAKAAAADQAAAA6AAAAAAA/wCyo5oAsqOaAAAAAAAAAAAAAACAPwAAAD8AAAAAAACAPxSuRz/2KFw/mpmZPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==", "tube": "R0VPMAAAAAABAAAAAAABAAAAAAAAABQQDBIQDBQQAAAAAIA/AAAAAGUBAACABwAAQAAAAKAAAADQAAAA6AAAAAAA/wayo5oAsqOaAAAAAAAAAAAAAACAPwAAAD8AAAAAAACAPxSuRz/2KFw/mpmZPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==", "slab": "R0VPMAAAAAABAAAAAAABAAAAAAAAABQQDBIQDBQQAAAAAIA/AAAAAGUBAACABwAAQAAAAKAAAADQAAAA6AAAAAAA/wOyo5oAsqOaAAAAAAAAAAAAAACAPwAAAD8zM7M+AACAPxSuRz/2KFw/mpmZPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==", "cone": "R0VPMAAAAAABAAAAAAABAAAAAAAAABQQDBIQDBQQAAAAAIA/AAAAAGUBAACABwAAQAAAAKAAAADQAAAA6AAAAAAA/wKyo5oAsqOaAAAAAAAAAAAAAACAPwAAAD/XozA/AACAPxSuRz/2KFw/mpmZPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==", "facet": "R0VPMAAAAAABAAAAAAABAAAAAAAAAAQIDBIQDBQQAAAAAIA/AAAAAC0AAADAAAAAQAAAAKAAAADQAAAA6AAAAAAA/wOyo5oAsqOaAAAAAAAAAAAAAACAPwAAAD8zM7M+AACAPxSuRz/2KFw/mpmZPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==", "wedge": "R0VPMAAAAAABAAAAAAABAAAAAAAAAAQIDBIQDBQQAAAAAIA/AAAAAC0AAADAAAAAQAAAAKAAAADQAAAA6AAAAAAA/wKyo5oAsqOaAAAAAAAAAAAAAACAPwAAAD/XozA/AACAPxSuRz/2KFw/mpmZPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==", "box": "R0VPMAAAAAABAAAAAAABAAAAAAAAAAQgDBIQDBQQAAAAAIA/AAAAAKUAAAAAAwAAQAAAAKAAAADQAAAA6AAAAAAA/wOyo5oAsqOaAAAAAAAAAAAAAACAPwAAAD9vEoM6AACAPxSuRz/2KFw/mpmZPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAADbD8k/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==" };
            if (WebAssembly.Module.imports(filmModule).length)
                throw Error('Unexpected imports');
            const FILM_NATIVE = {};
            for (const name of Object.keys(FILM_PROGS)) {
                const X = new WebAssembly.Instance(filmModule, {}).exports, b = Uint8Array.from(atob(FILM_PROGS[name]), c => c.charCodeAt(0));
                new Uint8Array(X.memory.buffer).set(b, X.geo_ptr());
                if (X.geo_load(b.length) !== 0)
                    throw Error('Native Geo rejected');
                const pages = X.mem_pages();
                X.clear_overflow();
                X.geo_build(0);
                if (X.overflow_count() || X.mem_pages() !== pages)
                    throw Error('Overflow');
                FILM_NATIVE[name] = { m: Float32Array.from(new Float32Array(X.memory.buffer, X.mesh_ptr(), X.mesh_len())), ix: Uint32Array.from(new Uint32Array(X.memory.buffer, X.idx_ptr(), X.idx_len())) };
            }
            // Native four-sided near-square slab supplies CLOSED cap fans, unlike tube.
            // Fixed host-space normalization rotates/scales its diamond section and flattens
            // the outer 1/32-height cap bands into an axis-aligned closed unit box.
            // Actors retain their original slab meshes; this new primitive is for props only.
            {
                const m = FILM_NATIVE.box.m;
                for (let j = 0; j < m.length; j += 8) {
                    const x = m[j], z = m[j + 2], nx = m[j + 5], nz = m[j + 7];
                    m[j] = x + z;
                    m[j + 1] = Math.max(0, Math.min(1, (m[j + 1] - 1 / 32) / (30 / 32)));
                    m[j + 2] = z - x;
                    m[j + 5] = (nx + nz) / Math.SQRT2;
                    m[j + 7] = (nz - nx) / Math.SQRT2;
                }
            }
            return FILM_NATIVE;
        })().catch(error => { meshPromise = null; throw error; });
    return meshPromise;
}
async function createNativeStage(canvas) {
    const FILM_NATIVE = await loadMeshes();
    const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], TAU = Math.PI * 2;
    const smooth = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const norm = a => { const n = Math.hypot(...a) || 1; return a.map(v => v / n); };
    const ry = a => [[Math.cos(a), 0, -Math.sin(a)], [0, 1, 0], [Math.sin(a), 0, Math.cos(a)]];
    const rz = a => [[Math.cos(a), Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
    let FILM_INSTANCES = {};
    function primitive(shape, p, s, color, basis = I) {
        if (!FILM_INSTANCES[shape])
            FILM_INSTANCES[shape] = [];
        FILM_INSTANCES[shape].push({ p, s, color, basis });
    }
    function ball(p, s, c) { primitive('ball', p, s, c); }
    function rod(a, b, r, c) { const v = b.map((q, i) => q - a[i]), len = Math.hypot(...v); if (len < .00001)
        return; const y = v.map(q => q / len), x = norm(cross(Math.abs(y[2]) < .9 ? [0, 0, 1] : [1, 0, 0], y)), z = cross(x, y); primitive('tube', a.map((q, i) => (q + b[i]) / 2), [r * 2, len, r * 2], c, [x, y, z]); }
    const F_ACTORS = { kip: { shell: [236, 186, 53], shade: [146, 105, 43], body: 1.15, head: 1.94, scale: 1, facet: true }, lo: { shell: [62, 134, 188], shade: [39, 77, 104], body: 1.44, head: 2.40, scale: 1, facet: false }, sill: { shell: [172, 101, 63], shade: [93, 62, 47], body: 1.30, head: 2.16, scale: 1.02, facet: true }, venn: { shell: [140, 107, 174], shade: [76, 59, 101], body: 1.40, head: 2.37, scale: .92, facet: false }, neighbor: { shell: [180, 146, 65], shade: [107, 84, 43], body: 1.15, head: 1.94, scale: .76, facet: false }, gardener: { shell: [117, 148, 108], shade: [59, 88, 65], body: 1.22, head: 2.06, scale: .89, facet: false }, owner: { shell: [139, 81, 67], shade: [64, 64, 69], body: 1.27, head: 2.12, scale: 1.08, facet: true } };
    const F_DARK = [24, 39, 48], F_METAL = [118, 143, 150], F_CREAM = [240, 223, 163, true];
    const F_add = (a, b) => a.map((v, i) => v + b[i]), F_sub = (a, b) => a.map((v, i) => v - b[i]), F_mul = (a, s) => a.map(v => v * s), F_mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), F_len = a => Math.hypot(...a), F_dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), F_rot = (p, b) => [0, 1, 2].map(k => p.reduce((s, v, i) => s + v * b[i][k], 0)), F_clamp = x => Math.min(1, Math.max(0, x)), F_ease = x => { x = F_clamp(x); return x * x * x * (10 + x * (-15 + 6 * x)); };
    const F_cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], F_norm = a => F_mul(a, 1 / (F_len(a) || 1));
    const F_LEGS = [-.25, .27].flatMap(z => [-1, 1].map(side => ({ a: [side * .22, .94, z * .55], b: [side * .44, .54, z], c: [side * .47, .16, z + .03], side })));
    function F_pose(id, p, yaw = 0) { return { id, p: p.slice(), yaw, seat: 0, look: 0, pitch: 0, hands: {}, walk: null }; }
    function F_knee(a, c, s) { const l1 = F_len(F_sub(s.b, s.a)), l2 = F_len(F_sub(s.c, s.b)), ac = F_sub(c, a), dist = F_len(ac), axis = F_norm(ac), d = Math.min(l1 + l2 - .00001, Math.max(Math.abs(l1 - l2) + .00001, dist)), along = (l1 * l1 - l2 * l2 + d * d) / (2 * d), height = Math.sqrt(Math.max(0, l1 * l1 - along * along)); let bend = F_sub(F_sub(s.b, s.a), F_mul(axis, F_dot(F_sub(s.b, s.a), axis))); bend = F_norm(bend); return F_add(F_add(a, F_mul(axis, along)), F_mul(bend, height)); }
    function KL_armSolve(sp, side, target) {
        const a = [side * .47, sp.facet ? 1.43 : 1.74, .11], c = [side * .56, sp.facet ? .86 : 1.1, .35], b = [side * .67, (a[1] + c[1]) * .5, .21];
        const l1 = F_len(F_sub(b, a)), l2 = F_len(F_sub(c, b)), v = F_sub(target, a), d = F_len(v), limit = Math.max(Math.abs(l1 - l2) + 1e-5, Math.min(l1 + l2 - 1e-5, d));
        const hand = F_add(a, F_mul(F_norm(v), limit)), elbow = F_knee(a, hand, { a, b, c });
        return { hand, elbow, shoulder: a, l1, l2, miss: F_len(F_sub(hand, target)) };
    }
    const filmSpeaking = () => false, filmMouth = () => null;
    function F_drawActor(q, t) {
        const sp = F_ACTORS[q.id], sc = sp.scale, root = q.p, basis = ry(q.yaw), body = sp.body, head = sp.head, headYaw = q.look + (filmSpeaking(q.id, t) ? .02 * Math.sin(t * 2.3) : 0), headBasis = [[1, 0, 0], [0, Math.cos(q.pitch), Math.sin(q.pitch)], [0, -Math.sin(q.pitch), Math.cos(q.pitch)]].map(v => F_rot(v, ry(headYaw))), pivot = [0, head - .28, 0];
        let isHead = false;
        const worldRoot = F_add(root, [0, .05 - .01 * sc, 0]);
        const world = p => F_add(worldRoot, F_mul(F_rot(p, basis), sc));
        const local = (shape, p, sz, c, bs = I) => { if (isHead) {
            p = F_add(pivot, F_rot(F_sub(p, pivot), headBasis));
            bs = bs.map(v => F_rot(v, headBasis));
        } primitive(shape, world(p), F_mul(sz, sc), c, bs.map(v => F_rot(v, basis))); };
        const lr = (a, b, r, c) => { const y = F_norm(F_sub(b, a)), x = F_norm(F_cross(Math.abs(y[2]) < .9 ? [0, 0, 1] : [1, 0, 0], y)), z = F_cross(x, y); local('tube', F_mix(a, b, .5), [r * 2, F_len(F_sub(a, b)), r * 2], c, [x, y, z]); }, lb = (p, sz, c) => local('ball', p, sz, c);
        const legdata = [];
        for (let i = 0; i < 4; i++) {
            const s = F_LEGS[i], a = s.a.slice();
            let c = s.c.slice();
            if (q.walk)
                c = F_mul(F_rot(F_sub(q.walk.feet[i], root), ry(-q.yaw)), 1 / sc);
            else
                c[1] -= root[1] / sc;
            const b = q.walk?.knees?.[i] || F_knee(a, c, s);
            legdata.push({ a, b, c });
            lr(a, b, .065, F_DARK);
            lr(b, c, .047, F_METAL);
            lb(b, [.15, .15, .15], sp.shade);
            local(sp.facet ? 'slab' : 'ball', F_add(c, [0, -.05, .045]), [.30, .20, .39], sp.shell);
        }
        local('tube', [0, .94, 0], [.40, .23, .40], F_DARK);
        if (sp.facet) {
            local('wedge', [0, body, 0], [1.04, .91, .72], sp.shell, rz(-.12));
            local('slab', [0, body - .13, .25], [.70, .28, .22], sp.shade, rz(-.12));
        }
        else {
            lb([0, body, 0], [q.id === 'venn' ? .79 : 1.01, 1.15, .74], sp.shell);
            local('tube', [0, body - .36, 0], [.83, .13, .65], sp.shade);
            lb([-.08, body + .08, .30], [.67, .65, .18], sp.shell);
        }
        local('slab', [.08, body - .1, .385], [.32, .23, .035], F_DARK);
        for (let i = 0; i < 3; i++)
            local('slab', [i * .075, body - .1, .41], [.032, .13, .02], [174, 198, 130]);
        for (let i = 0; i < 4; i++)
            local('slab', [-.22 + i * .145, body + .05, -.38], [.065, .52, .18], sp.shade);
        local('slab', [0, body + .02, -.49], [.47, .13, .06], F_DARK);
        lr([0, body + .35, 0], [0, head - .30, 0], .09, F_METAL);
        isHead = true;
        if (sp.facet) {
            local('facet', [0, head, .02], [1.04, .61, .64], sp.shell, rz(-.09));
            local('cone', [-.36, head + .29, -.09], [.23, .34, .25], sp.shell, rz(.22));
            local('slab', [.06, head - .01, .30], [.86, .31, .14], F_DARK, rz(-.09));
        }
        else {
            lb([0, head, 0], [1.08, .92, .75], sp.shell);
            lb([0, head - .015, .30], [.89, .45, .20], F_DARK);
            for (const side of [-1, 1])
                lb([side * .43, head - .04, 0], [.23, .29, .30], sp.shade);
        }
        const blink = 1 - .9 * Math.exp(-Math.pow(((t + q.id.length * .27) % 4.7 - 2.1) / .08, 2));
        for (const side of [-1, 1]) {
            lb([side * .21 + .025 * q.look, head + .01 - .04 * q.pitch, .385], [.13, .18 * blink, .055], F_CREAM);
            lb([side * .21 + .025 * q.look, head + .005 - .04 * q.pitch, .417], [.046, .11 * blink, .023], [32, 68, 74]);
        }
        const mouth = filmMouth(q.id, t) || { key: 'X', shape: [.25, .018, 0, 0] }, [mw, mh, edge, tongue] = mouth.shape, my = head - (sp.facet ? .215 : .24), mz = sp.facet ? .399 : .409;
        local('slab', [0, my, mz - .089], [sp.facet ? .38 : .42, .21, .17], sp.shell);
        local(sp.facet ? 'slab' : 'ball', [0, my, mz], [mw * (sp.facet ? 1 : 1.12), mh, .018], [10, 21, 28]);
        if (edge > .04 && mh > .024)
            local('slab', [0, my + mh * .23, mz + .012], [mw * .76, .012 + edge * .008, .008], [201, 209, 180]);
        if (tongue > .05 && mh > .03)
            local('slab', [0, my - mh * .22, mz + .014], [mw * .49, .012 + tongue * .018, .009], [127, 151, 140]);
        lr([-.30, head + .25, -.09], [-.36, head + .60, -.10], .018, F_METAL);
        lb([-.36, head + .60, -.10], [.078, .078, .078], [199, 232, 159, true]);
        isHead = false;
        for (const side of [-1, 1]) {
            const shoulder = [side * .47, sp.facet ? 1.43 : 1.74, .11];
            let hand = q.hands[String(side)] ? F_mul(F_rot(F_sub(q.hands[String(side)], worldRoot), ry(-q.yaw)), 1 / sc) : [side * .56, sp.facet ? .86 : 1.1, .35];
            const solved = KL_armSolve(sp, side, hand);
            hand = solved.hand;
            const elbow = solved.elbow;
            lr(shoulder, elbow, .048, F_METAL);
            lr(elbow, hand, .045, F_METAL);
            lb(shoulder, [.21, .21, .21], sp.shade);
            lb(elbow, [.14, .14, .14], sp.shade);
            local('slab', hand, [.18, .15, .18], sp.shell, q.handYaw?.[String(side)] === undefined ? I : ry(q.handYaw[String(side)] - q.yaw));
        }
        // Distinct proposed occupational silhouettes; no human clothing/anatomy.
        if (q.id === 'sill') {
            local('slab', [.32, body + .1, .34], [.12, .43, .09], [220, 208, 164]);
            local('slab', [-.37, body + .32, .0], [.23, .18, .60], F_CREAM);
        }
        if (q.id === 'venn') {
            local('tube', [.34, head - .06, -.1], [.3, .30, .3], sp.shade, rz(Math.PI / 2));
            local('ball', [.48, head - .06, -.1], [.15, .22, .22], [184, 210, 206]);
        }
        if (q.id === 'gardener')
            local('slab', [.0, body - .28, .43], [.54, .3, .13], [177, 168, 111]);
        if (q.id === 'owner')
            for (const side of [-1, 1])
                local('slab', [side * .49, body + .24, -.05], [.22, .34, .52], [88, 90, 94]);
    }
    let filmCanvas = canvas, filmGL, filmProgram, filmBuffers = {};
    function setup() {
        filmCanvas.width = 1280;
        filmCanvas.height = 720;
        filmGL = filmCanvas.getContext('webgl2', { alpha: false, antialias: true, preserveDrawingBuffer: true });
        if (!filmGL)
            throw Error('Native instanced WebGL2 unavailable');
        const gl = filmGL;
        const vs = `#version 300 es
 precision highp float;
 layout(location=0) in vec3 aPosition;layout(location=1) in vec3 aNormal;
 layout(location=2) in vec3 iPosition;layout(location=3) in vec3 iScale;
 layout(location=4) in vec3 iBasis0;layout(location=5) in vec3 iBasis1;layout(location=6) in vec3 iBasis2;layout(location=7) in vec4 iColor;
 uniform vec3 uCenter;uniform vec4 uCamera;uniform float uSpan;uniform float uDistance;
 out vec3 vNormal;out vec3 vWorld;out vec4 vColor;
 void main(){mat3 basis=mat3(iBasis0,iBasis1,iBasis2);vec3 world=iPosition+basis*((aPosition-vec3(0,.5,0))*iScale);vec3 q=world-uCenter;
 float x=q.x*uCamera.x+q.z*uCamera.y;float z=-q.x*uCamera.y+q.z*uCamera.x;
 float y=q.y*uCamera.z-z*uCamera.w;float depth=q.y*uCamera.w+z*uCamera.z;
 float w=uDistance-depth;float near=.08,far=160.;
 gl_Position=vec4(x*uDistance/(uSpan*.888888889),y*uDistance/(uSpan*.5),((far+near)/(far-near))*w-2.*far*near/(far-near),w);
 vNormal=normalize(basis*(aNormal/iScale));vWorld=world;vColor=iColor;}`;
        const fs = `#version 300 es
precision highp float;
 in vec3 vNormal;in vec3 vWorld;in vec4 vColor;uniform float uDusk;uniform vec3 uCenter;uniform vec4 uCamera;uniform float uDistance;out vec4 outColor;
 void main(){vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));float lam=abs(dot(n,normalize(vec3(-.35,.65,.7))));float rim=pow(1.-min(1.,abs(n.z)),3.)*.18;float light=.32+.72*lam+rim;
 vec3 tint=mix(vec3(1.),vec3(.73,.83,1.),uDusk*.32);vec3 col=vColor.a>.5?vColor.rgb:vColor.rgb*light*tint;vec3 eye=uCenter+uDistance*vec3(-uCamera.y*uCamera.z,uCamera.w,uCamera.x*uCamera.z);float fog=1.-exp(-max(0.,length(vWorld-eye)-14.)*.007);col=mix(col,vec3(.16,.24,.265),fog);outColor=vec4(col,1.);}`;
        function shader(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
            throw Error(gl.getShaderInfoLog(s)); return s; }
        filmProgram = gl.createProgram();
        gl.attachShader(filmProgram, shader(gl.VERTEX_SHADER, vs));
        gl.attachShader(filmProgram, shader(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(filmProgram);
        if (!gl.getProgramParameter(filmProgram, gl.LINK_STATUS))
            throw Error(gl.getProgramInfoLog(filmProgram));
        gl.useProgram(filmProgram);
        for (const shape of Object.keys(FILM_NATIVE)) {
            const mesh = FILM_NATIVE[shape], va = gl.createVertexArray();
            gl.bindVertexArray(va);
            const vb = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, vb);
            gl.bufferData(gl.ARRAY_BUFFER, mesh.m, gl.STATIC_DRAW);
            gl.enableVertexAttribArray(0);
            gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
            gl.enableVertexAttribArray(1);
            gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 20);
            const ib = gl.createBuffer();
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.ix, gl.STATIC_DRAW);
            const inst = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, inst);
            for (let i = 2; i <= 7; i++) {
                gl.enableVertexAttribArray(i);
                gl.vertexAttribPointer(i, i === 7 ? 4 : 3, gl.FLOAT, false, 76, (i - 2) * 12);
                gl.vertexAttribDivisor(i, 1);
            }
            filmBuffers[shape] = { va, vb, ib, inst, count: mesh.ix.length };
        }
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LESS);
        gl.disable(gl.CULL_FACE);
    }
    setup();
    function render(state, cam, clock = 0) {
        FILM_INSTANCES = {};
        // A small website rehearsal platform, built with the same native primitives.
        primitive('box', [0, -.06, 0], [5, .12, 3], [86, 108, 112]);
        for (const x of [-1.8, 1.8])
            rod([x, 0, -.8], [x, 1.1, -.8], .035, [142, 165, 165]);
        rod([-1.8, 1.1, -.8], [1.8, 1.1, -.8], .035, [142, 165, 165]);
        primitive('box', [0, .72, -.6], [1.0, .1, .5], [146, 163, 159]);
        for (const x of [-.4, .4])
            rod([x, 0, -.6], [x, .7, -.6], .04, [113, 143, 151]);
        if (state.braced) {
            rod([-.4, .05, -.6], [.4, .67, -.6], .04, [180, 137, 76]);
            rod([.4, .05, -.6], [-.4, .67, -.6], .04, [180, 137, 76]);
        }
        F_drawActor(state.kip, clock);
        F_drawActor(state.lo, clock);
        primitive('box', state.tray, [.80, .06, .46], [216, 215, 182]);
        primitive('tube', state.cup, [.24, .4, .24], [236, 186, 53]);
        primitive('tube', [state.cup[0], state.cup[1] + .201, state.cup[2]], [.17, .004, .17], [49, 61, 59]);
        rod([.10, 1.61, .35], [.20, 1.61, .35], .026, [236, 186, 53]);
        rod([.20, 1.61, .35], [.20, 1.48, .35], .026, [236, 186, 53]);
        rod([.20, 1.48, .35], [.10, 1.48, .35], .026, [236, 186, 53]);
        const gl = filmGL;
        gl.viewport(0, 0, 1280, 720);
        const dusk = 0;
        gl.clearColor(.16, .24, .265, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.useProgram(filmProgram);
        gl.uniform3fv(gl.getUniformLocation(filmProgram, 'uCenter'), cam.center);
        gl.uniform4f(gl.getUniformLocation(filmProgram, 'uCamera'), Math.cos(cam.yaw), Math.sin(cam.yaw), Math.cos(cam.pitch), Math.sin(cam.pitch));
        gl.uniform1f(gl.getUniformLocation(filmProgram, 'uSpan'), cam.span);
        gl.uniform1f(gl.getUniformLocation(filmProgram, 'uDistance'), cam.distance);
        gl.uniform1f(gl.getUniformLocation(filmProgram, 'uDusk'), dusk);
        let count = 0;
        for (const shape of Object.keys(FILM_INSTANCES)) {
            const rows = FILM_INSTANCES[shape], b = filmBuffers[shape];
            if (!b)
                throw Error('Missing native primitive ' + shape);
            const values = new Float32Array(rows.length * 19);
            let j = 0;
            for (const r of rows) {
                values.set(r.p, j);
                values.set(r.s, j + 3);
                values.set(r.basis[0], j + 6);
                values.set(r.basis[1], j + 9);
                values.set(r.basis[2], j + 12);
                values.set([r.color[0] / 255, r.color[1] / 255, r.color[2] / 255, r.color[3] ? 1 : 0], j + 15);
                j += 19;
            }
            gl.bindVertexArray(b.va);
            gl.bindBuffer(gl.ARRAY_BUFFER, b.inst);
            gl.bufferData(gl.ARRAY_BUFFER, values, gl.DYNAMIC_DRAW);
            gl.drawElementsInstanced(gl.TRIANGLES, b.count, gl.UNSIGNED_INT, 0, rows.length);
            count += rows.length;
        }
        if (gl.getError() !== gl.NO_ERROR)
            throw Error('Native stage draw failed');
        return count;
    }
    function dispose() {
        for (const b of Object.values(filmBuffers)) {
            filmGL.deleteBuffer(b.vb);
            filmGL.deleteBuffer(b.ib);
            filmGL.deleteBuffer(b.inst);
            filmGL.deleteVertexArray(b.va);
        }
        filmGL.deleteProgram(filmProgram);
        filmGL.getExtension('WEBGL_lose_context')?.loseContext();
    }
    return { render, dispose };
}

},{"react":1}],
[function(module,exports,require){const __R=require("react");
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONTACTS = exports.safeNumber = void 0;
exports.handoff = handoff;
exports.rehearsal = rehearsal;
exports.shot = shot;
const safeNumber = (value, min, max, fallback) => Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
exports.safeNumber = safeNumber;
const mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const pose = (id, x) => ({ id, p: [x, 0, 0], yaw: 0, look: 0, pitch: 0, hands: {}, walk: null });
exports.CONTACTS = { kip: [-.30, 1.215, .35], lo: [.30, 1.215, .35] };
function handoff({ braced = false, offered = false, released = false, inspect = 0, wave = 0 } = {}) {
    const kip = pose('kip', -.85), lo = pose('lo', .85);
    const delivered = !!(braced && offered && released);
    if (!delivered)
        kip.hands['1'] = exports.CONTACTS.kip.slice();
    if (offered)
        lo.hands['-1'] = exports.CONTACTS.lo.slice();
    kip.look = .13;
    lo.look = -.16;
    if (inspect) {
        kip.pitch = .36;
        kip.look = .2;
        lo.pitch = .12;
    }
    if (wave)
        lo.hands['1'] = [1.48, 2.05, .35];
    if (delivered) {
        kip.look = .34;
        lo.look = -.32;
    }
    return { kip, lo, braced: !!braced, delivered, cup: [0, 1.55, .35], tray: [0, 1.32, .35], beat: delivered ? 'reaction' : 'prepare' };
}
function rehearsal(time, pause = .6) {
    pause = (0, exports.safeNumber)(pause, 0, 1.8, .6);
    const t = (0, exports.safeNumber)(time, 0, 4.8 + pause, 0), releaseAt = 1.6 + pause;
    const state = handoff({ braced: true, offered: t >= 1.6, released: t >= releaseAt + .7 });
    state.beat = t < .8 ? 'prepare' : t < 1.6 ? 'offer' : t < releaseAt ? 'pause' : t < releaseAt + .9 ? 'release' : 'reaction';
    if (t >= .8 && t < 1.6)
        state.lo.hands['-1'] = mix([.29, 1.14, .35], exports.CONTACTS.lo, ease((t - .8) / .8));
    if (t >= releaseAt + .7) {
        // The receiving contact is already fixed before the sender withdraws.
        state.kip.hands['1'] = mix(exports.CONTACTS.kip, [-.29, .9, .35], ease((t - releaseAt - .7) / .6));
    }
    if (state.beat === 'pause') {
        state.kip.pitch = .3;
        state.lo.look = -.35;
    }
    if (state.beat === 'reaction') {
        const u = ease((t - releaseAt - .9) / .6);
        state.lo.hands['1'] = mix([1.41, 1.14, .35], [1.48, 2.05, .35], u);
        state.kip.look = .34 * u;
    }
    return state;
}
function shot(name) {
    const shots = {
        wide: { center: [0, 1.32, .05], span: 4.0, yaw: -.12, pitch: .12, distance: 8 },
        close: { center: [0, 1.46, .25], span: 1.65, yaw: 0, pitch: .12, distance: 8 },
        lost: { center: [0, 2.43, .1], span: 1.15, yaw: 0, pitch: .08, distance: 8 },
    };
    return structuredClone(shots[name] || shots.wide);
}

},{"react":1}],
[function(module,exports,require){
},{}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Halo;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const HaloCard_jsx_1 = __importStar(require("../components/HaloCard.jsx"));
const Actor_1 = __importDefault(require("../components/Actor"));
const PageTitle_1 = __importDefault(require("../components/PageTitle"));
const HaloMush_jsx_1 = require("../components/HaloMush.jsx");
const haloCards_js_1 = require("../content/haloCards.js");
const haloBinder_js_1 = require("../lib/haloBinder.js");
const haloArt_js_1 = require("../lib/haloArt.js");
const show_1 = require("../content/show");
require("./Halo.css");
// The game itself is one self-contained file: public/halo/play/index.html.
// It is built from the rules engine in .geo/halo (node build-playtest.js → HALO-PLAYTEST.html) and copied here.
const playRoot = `${"/"}halo/play/`;
// the seven ways to win (ROADS, in haloBinder.js): each hangs on one of a planet's seven rings.
function SevenPlanets() {
    const cx = 310, cy = 224, R = 158;
    return (__R.createElement("svg", { className: "halo-art", viewBox: "0 0 620 448", "aria-hidden": "true", focusable: "false" },
        __R.createElement("rect", { width: "620", height: "448", fill: "#14161f" }),
        __R.createElement("circle", { cx: cx, cy: cy, r: R, fill: "none", stroke: "#3a3f52", strokeDasharray: "3 9" }),
        __R.createElement("circle", { cx: cx, cy: cy, r: "34", fill: "#f6c744" }),
        __R.createElement("circle", { cx: cx, cy: cy, r: "48", fill: "none", stroke: "#f6c744", opacity: ".25", strokeWidth: "6" }),
        haloBinder_js_1.ROADS.map((r, i) => {
            const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
            return (__R.createElement("g", { key: r.ring },
                __R.createElement("ellipse", { cx: x, cy: y, rx: "34", ry: "11", fill: "none", stroke: r.color, strokeWidth: "4", transform: `rotate(-18 ${x} ${y})` }),
                __R.createElement("circle", { cx: x, cy: y, r: "19", fill: "#2a2f40", stroke: "#e8e6dc", strokeWidth: "2" })));
        })));
}
// one planet wearing its seven rings, each named
function OnePlanet() {
    return (__R.createElement("svg", { className: "halo-learn-art", viewBox: "0 0 360 250", role: "img", "aria-label": "A planet with its seven rings" },
        __R.createElement("rect", { width: "360", height: "250", fill: "#14161f" }),
        haloBinder_js_1.ROADS.map((r, i) => (__R.createElement("ellipse", { key: r.ring, cx: "120", cy: "125", rx: 58 + i * 9, ry: 14 + i * 3.2, fill: "none", stroke: r.color, strokeWidth: "4", transform: "rotate(-16 120 125)", opacity: i === 2 ? 0.25 : 1, strokeDasharray: i === 2 ? "4 5" : undefined }))),
        __R.createElement("circle", { cx: "120", cy: "125", r: "40", fill: "#2a2f40", stroke: "#e8e6dc", strokeWidth: "2" }),
        haloBinder_js_1.ROADS.map((r, i) => (__R.createElement("g", { key: r.ring },
            __R.createElement("rect", { x: "236", y: 30 + i * 28, width: "14", height: "7", rx: "3.5", fill: r.color, opacity: i === 2 ? 0.25 : 1 }),
            __R.createElement("text", { x: "258", y: 37 + i * 28, fill: i === 2 ? "#7d7a6e" : "#ece9dd", fontSize: "14" },
                r.ring,
                i === 2 ? " (dark)" : ""))))));
}
// your 3 × 3 grid: three lanes, the front card of each lane fights
function TheGrid() {
    const sq = (c, r) => ({ x: 40 + c * 62, y: 30 + r * 62 });
    const filled = { "0,0": "A 3 · D 4", "1,0": "D 4", "1,1": "A 2 · D 2", "2,2": "A 5 · D 5" };
    return (__R.createElement("svg", { className: "halo-learn-art", viewBox: "0 0 360 250", role: "img", "aria-label": "Your grid: three lanes, the front card of each lane fights" },
        __R.createElement("rect", { width: "360", height: "250", fill: "#14161f" }),
        [0, 1, 2].map((r) => [0, 1, 2].map((c) => {
            const p = sq(c, r), f = filled[`${c},${r}`];
            return (__R.createElement("g", { key: `${c}${r}` },
                __R.createElement("rect", { x: p.x, y: p.y, width: "54", height: "54", rx: "4", fill: f ? "#33384d" : "#1f2333", stroke: f ? (r === 0 || (c === 2 && r === 2) ? "#f6c744" : "#6a7090") : "#3a3f52", strokeWidth: "2" }),
                f && __R.createElement("text", { x: p.x + 27, y: p.y + 32, fill: "#ece9dd", fontSize: "10", textAnchor: "middle" }, f)));
        })),
        ["lane 1", "lane 2", "lane 3"].map((l, i) => __R.createElement("text", { key: l, x: 67 + i * 62, y: "22", fill: "#b9b6a8", fontSize: "11", textAnchor: "middle" }, l)),
        __R.createElement("text", { x: "235", y: "58", fill: "#f6c744", fontSize: "12" }, "\u2190 front row:"),
        __R.createElement("text", { x: "235", y: "74", fill: "#ece9dd", fontSize: "12" }, "these fight"),
        __R.createElement("text", { x: "235", y: "92", fill: "#ece9dd", fontSize: "12" }, "and block"),
        __R.createElement("text", { x: "235", y: "178", fill: "#ece9dd", fontSize: "12" }, "lane 3's front"),
        __R.createElement("text", { x: "235", y: "194", fill: "#ece9dd", fontSize: "12" }, "card is at the"),
        __R.createElement("text", { x: "235", y: "210", fill: "#ece9dd", fontSize: "12" }, "back: it still fights"),
        __R.createElement("text", { x: "40", y: "236", fill: "#b9b6a8", fontSize: "11" }, "An empty lane lets a rival through to your rings.")));
}
const TURN = [
    { n: 1, t: "Draw and earn", d: "Each lit ring gives you one card and one ECON, and never less than 2 ECON. ECON you don't spend stays." },
    { n: 2, t: "Play", d: "Pay a card's ECON and put it on an empty square of your 3 × 3 grid. It can fight this turn." },
    { n: 3, t: "Attack", d: "The front card of each lane hits once: your A against their D. Higher stays, a tie loses both. Hit an empty lane and you put out one of their rings." },
    { n: 4, t: "Grow", d: "The growth (DEV) on your grid adds up. Enough of it and one dark ring lights again." },
];
function SubNav({ binder }) {
    const found = Object.keys(binder.owned).length;
    return (__R.createElement("nav", { className: "halo-sub", "aria-label": "HALO" },
        __R.createElement(react_router_dom_1.NavLink, { end: true, to: "/halo" }, "Learn"),
        __R.createElement(react_router_dom_1.NavLink, { to: "/halo/packs" },
            "Poptarts",
            binder.packsLeft > 0 && __R.createElement("span", { className: "halo-pip" }, binder.packsLeft)),
        __R.createElement(react_router_dom_1.NavLink, { to: "/halo/binder" },
            "Binder ",
            __R.createElement("small", null,
                found,
                "/",
                haloBinder_js_1.SET_SIZE)),
        __R.createElement(react_router_dom_1.NavLink, { to: "/halo/deck" }, "Draft Night"),
        __R.createElement(react_router_dom_1.NavLink, { to: "/halo/bazaar" },
            "Bazaar ",
            __R.createElement("small", null,
                binder.points || 0,
                " pts")),
        __R.createElement("a", { className: "halo-sub-play", href: playRoot }, "Play \u25B8")));
}
const COMMANDERS = ["barbarossa", "bloom", "arch", "doria", "titania", "capone"].map((id) => haloCards_js_1.HALO_CARDS.find((c) => c.id === id)).filter(Boolean);
const COMMANDER_IDS = COMMANDERS.map((c) => c.id);
// The commanders the way the show's players see them: holograms, standing on the table.
function Commanders() {
    const [at, setAt] = (0, react_1.useState)(0), card = COMMANDERS[at];
    return (__R.createElement("section", { className: "halo-commanders", "aria-labelledby": "halo-commanders-title" },
        __R.createElement(Actor_1.default, { who: "hologram", data: COMMANDER_IDS, onSay: setAt, label: "A commander, in hologram. Call the next one" }),
        __R.createElement("div", { "aria-live": "polite" },
            __R.createElement("h2", { id: "halo-commanders-title" }, card.name),
            __R.createElement("p", { className: "halo-commander-who" },
                card.who,
                " plays this commander. Attack ",
                card.A,
                ", defense ",
                card.D,
                "."),
            __R.createElement("p", null, card.text.replace(/^.*?(?=Big move)/, "").replace("once a game: ", "once a game. ")),
            __R.createElement("p", { className: "halo-note" }, "Tap the table to call the next one."))));
}
function Learn({ binder, setBinder }) {
    return (__R.createElement(__R.Fragment, null,
        __R.createElement("section", { className: "halo-hero", "aria-labelledby": "halo-title" },
            __R.createElement("div", { className: "halo-intro" },
                __R.createElement("p", { className: "halo-kicker" },
                    __R.createElement("span", { className: "halo-badge" }, "PLAYTEST"),
                    " The card game from Mook & Mush"),
                __R.createElement("h1", { id: "halo-title" },
                    __R.createElement(PageTitle_1.default, { text: "HALO", act: "beam", most: 150, color: "#ece9dd" })),
                __R.createElement("p", { className: "halo-deck" }, "Seven planets round a sun. Seven rings on each. Seven ways to win."),
                __R.createElement("p", { className: "halo-summary" }, "Learn it with Mush below, pick your road, open your Poptarts, build a deck from what you pull, then hunt the cast one by one."),
                __R.createElement("div", { className: "halo-actions" },
                    binder.learned || binder.packsOpened
                        ? __R.createElement(react_router_dom_1.Link, { className: "halo-button", to: binder.packsLeft ? "/halo/packs" : "/halo/deck" }, binder.packsLeft ? (binder.road || binder.packsOpened ? "Your Poptarts" : "Pick your road") : "Your Draft Night deck")
                        : __R.createElement("a", { className: "halo-button", href: "#mush", onClick: (e) => { e.preventDefault(); document.getElementById("mush")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); } }, "Learn with Mush"),
                    __R.createElement("a", { href: playRoot }, "or play a show deck now")),
                __R.createElement("p", { className: "halo-note" },
                    "Runs in this browser, nothing to install. Balanced by bots so far, not by people: ",
                    __R.createElement("a", { href: `mailto:${show_1.EMAIL}?subject=HALO%20playtest` }, "tell me what feels off"),
                    "."),
                __R.createElement(HaloMush_jsx_1.HaloPath, { binder: binder })),
            __R.createElement("figure", { className: "halo-plate" },
                __R.createElement(SevenPlanets, null),
                __R.createElement("figcaption", null, "Seven planets, each wearing its seven rings"))),
        __R.createElement(HaloMush_jsx_1.MushTalk, { binder: binder, setBinder: setBinder, art: { planets: __R.createElement(SevenPlanets, null), planet: __R.createElement(OnePlanet, null), grid: __R.createElement(TheGrid, null), roads: __R.createElement(RoadsMini, null) } }),
        __R.createElement(Commanders, null),
        __R.createElement("section", { className: "halo-learn", "aria-labelledby": "halo-learn-title" },
            __R.createElement("h2", { id: "halo-learn-title" }, "The rules, on one page"),
            __R.createElement("div", { className: "halo-learn-grid" },
                __R.createElement("figure", null,
                    __R.createElement(OnePlanet, null),
                    __R.createElement("figcaption", null,
                        __R.createElement("b", null, "1 \u00B7 Your planet has seven rings."),
                        " Every lit ring feeds you each turn. When a ring is put out, it stops. Lose them all, or lose your commander, and you are out.")),
                __R.createElement("figure", null,
                    __R.createElement(TheGrid, null),
                    __R.createElement("figcaption", null,
                        __R.createElement("b", null, "2 \u00B7 Your cards go on a 3 \u00D7 3 grid."),
                        " Three lanes. The front card of each lane is the one that fights and the one that blocks."))),
            __R.createElement("h3", { className: "halo-h3" }, "3 \u00B7 A turn"),
            __R.createElement("ol", { className: "halo-turn" }, TURN.map((s) => __R.createElement("li", { key: s.n },
                __R.createElement("span", { className: "halo-step" }, s.n),
                __R.createElement("div", null,
                    __R.createElement("b", null, s.t),
                    __R.createElement("p", null, s.d))))),
            __R.createElement("p", { className: "halo-roads-lede" }, "Your commander stands at your shoulder: safe there, but you can put them on the grid to fight. Once a game they can use their big move.")),
        __R.createElement("section", { className: "halo-roads", "aria-labelledby": "halo-roads-title" },
            __R.createElement("h2", { id: "halo-roads-title" }, "4 \u00B7 Seven ways to win"),
            __R.createElement("p", { className: "halo-roads-lede" }, "Every road hangs on one ring. Put out a rival\u2019s ring and you cut their road."),
            __R.createElement("ul", { className: "halo-road-list" }, haloBinder_js_1.ROADS.map((r) => (__R.createElement("li", { key: r.ring },
                __R.createElement("span", { className: "halo-ring", style: { background: r.color }, "aria-hidden": "true" }),
                __R.createElement("div", null,
                    __R.createElement("h3", null, r.road),
                    __R.createElement("p", null,
                        __R.createElement("strong", null,
                            r.ring,
                            " ring."),
                        " ",
                        r.how)))))),
            __R.createElement("h3", { className: "halo-h3" }, "5 \u00B7 Alone, or on a team"),
            __R.createElement("div", { className: "halo-modes" },
                __R.createElement("div", null,
                    __R.createElement("b", null, "1 on 1"),
                    __R.createElement("p", null, "Just you and one rival: one treaty is enough for Politics, two converts for Religion. Cut the ring their road hangs on.")),
                __R.createElement("div", null,
                    __R.createElement("b", null, "3 on 3"),
                    __R.createElement("p", null, "Your team wins when any of you wins, so team-mates' roads count too. Support cards (ALLY, +ECON, shields, BANNER) work on a team-mate's planet: back the one closest to winning. They come from Poptarts, and the show decks hold few or none, so build them into your Draft Night deck."))))));
}
// the seven roads, small (Mush's last-but-one step)
function RoadsMini() {
    return (__R.createElement("ul", { className: "halo-road-list halo-road-mini" }, haloBinder_js_1.ROADS.map((r) => __R.createElement("li", { key: r.ring },
        __R.createElement("span", { className: "halo-ring", style: { background: r.color }, "aria-hidden": "true" }),
        __R.createElement("div", null,
            __R.createElement("h3", null, r.road),
            __R.createElement("p", null,
                __R.createElement("strong", null,
                    r.ring,
                    "."),
                " ",
                r.how))))));
}
// ----- before the first Poptart: which road calls you? Pick one, and the first pack is its starter.
function RoadPick({ setRoad }) {
    const [sel, setSel] = (0, react_1.useState)(null), r = sel && haloBinder_js_1.ROAD_BY[sel], st = sel && haloCards_js_1.HALO_STARTERS[sel];
    return (__R.createElement("div", { className: "halo-roadpick" },
        __R.createElement("div", { className: "halo-roadpick-head" },
            __R.createElement(HaloMush_jsx_1.MushFace, { size: 72, talking: true }),
            __R.createElement("div", { className: "halo-mush-bubble" },
                __R.createElement("p", null, "Which road calls you?"),
                __R.createElement("p", { className: "halo-mush-act" }, "Your first Poptart is its starter. You can still play the other six."))),
        __R.createElement("ul", { className: "halo-roadpick-list", role: "list" }, haloBinder_js_1.ROADS.map((x) => {
            const s = haloCards_js_1.HALO_STARTERS[x.key];
            return (__R.createElement("li", { key: x.key },
                __R.createElement("button", { className: `halo-roadpick-item ${sel === x.key ? "on" : ""}`, style: { "--ring": x.color }, "aria-pressed": sel === x.key, onClick: () => setSel(x.key) },
                    __R.createElement(HaloCard_jsx_1.default, { id: s.cmd, finish: "lenticular" }),
                    __R.createElement("span", { className: "halo-roadpick-words" },
                        __R.createElement("span", { className: "halo-roadpick-name" },
                            __R.createElement("i", { className: "halo-ring", style: { background: x.color }, "aria-hidden": "true" }),
                            s.label),
                        __R.createElement("span", { className: "halo-roadpick-win" }, s.win),
                        __R.createElement("small", null, haloBinder_js_1.BY_ID[s.cmd].name)))));
        })),
        __R.createElement("div", { className: "halo-roadpick-go", "aria-live": "polite" }, r ? (__R.createElement(__R.Fragment, null,
            __R.createElement("p", null,
                __R.createElement("b", { style: { color: r.color } },
                    st.label,
                    "."),
                " ",
                r.how,
                " ",
                __R.createElement("span", { className: "halo-dim" },
                    "Starter: ",
                    haloBinder_js_1.BY_ID[st.cmd].name,
                    " + ",
                    st.cards.map((id) => haloBinder_js_1.BY_ID[id].name).filter((v, i, a) => a.indexOf(v) === i).join(", "),
                    ".")),
            __R.createElement("button", { className: "halo-button", onClick: () => setRoad(sel) },
                "Walk the ",
                st.label,
                " road \u25B8"))) : __R.createElement("p", { className: "halo-dim" }, "Tap a road to see its starter."))));
}
// ----- the pack opening: sealed → torn → cards come out face down → flip one at a time, the hit last
function Packs({ binder, setBinder }) {
    const [phase, setPhase] = (0, react_1.useState)("sealed"); // sealed · torn · done
    const [cards, setCards] = (0, react_1.useState)([]);
    const [shown, setShown] = (0, react_1.useState)(0);
    const [focus, setFocus] = (0, react_1.useState)(null);
    const [burst, setBurst] = (0, react_1.useState)(null); // "flip them all" ripples from this card
    const tear = () => {
        const [b, pulled] = (0, haloBinder_js_1.openPack)(binder);
        if (!pulled)
            return;
        setBinder(b);
        setCards(pulled);
        setShown(0);
        setBurst(null);
        setPhase("torn");
    };
    const flipNext = () => setShown((s) => Math.min(cards.length, s + 1));
    (0, react_1.useEffect)(() => { if (phase === "torn" && shown === cards.length && cards.length)
        setPhase("done"); }, [shown, cards.length, phase]);
    const next = () => { setPhase("sealed"); setCards([]); setShown(0); };
    const opened = binder.packsOpened, hit = cards[cards.length - 1];
    const starterRoad = opened === 0 && binder.road ? haloBinder_js_1.ROAD_BY[binder.road] : null;
    const counterNext = (0, haloBinder_js_1.nextIsCounter)(binder), wasCounter = cards.length > 0 && !cards.some((c) => c.hit); // 11-24: the counter Poptart
    return (__R.createElement("section", { className: "halo-packs", "aria-labelledby": "halo-packs-title" },
        __R.createElement("header", { className: "halo-page-head" },
            __R.createElement("h1", { id: "halo-packs-title" }, "Poptarts"),
            __R.createElement("p", null,
                "Eight cards a pack: five common, two uncommon, and one hit (a rare or a commander) that comes last, in a lenticular finish. Now and then the hit is a ",
                __R.createElement("b", null, "First Edition"),
                ": metal, with an onyx gem.")),
        phase === "sealed" && binder.packsLeft > 0 && opened === 0 && !binder.road && __R.createElement(RoadPick, { setRoad: (k) => setBinder({ ...binder, road: k }) }),
        phase === "sealed" && binder.packsLeft > 0 && (opened > 0 || binder.road) && (__R.createElement("div", { className: "halo-pack-stage" },
            __R.createElement("button", { className: "halo-wrapper", onClick: tear, "aria-label": `Tear open pack ${opened + 1}` },
                __R.createElement("span", { className: "halo-wrapper-crimp", "aria-hidden": "true" }),
                __R.createElement(HaloCard_jsx_1.CardBack, null),
                __R.createElement("span", { className: "halo-wrapper-label" }, starterRoad ? `${starterRoad.ring.toUpperCase()} STARTER · ${haloCards_js_1.HALO_STARTERS[binder.road].cards.length + 1} CARDS` : counterNext ? `COUNTER POPTART · ${Object.keys(haloCards_js_1.HALO_BREAKERS).filter((r) => r !== binder.road).length} CARDS` : "STARTER POPTART · 8 CARDS"),
                __R.createElement("span", { className: "halo-wrapper-tear" }, "TEAR HERE \u2702"),
                starterRoad && __R.createElement("span", { className: "halo-wrapper-ring", style: { background: starterRoad.color }, "aria-hidden": "true" })),
            counterNext && __R.createElement("p", { className: "halo-dim" }, "A gift for every new player: one card that stops each of the other roads. Before a bounty, check which one that boss's road needs."),
            __R.createElement("p", { className: "halo-pack-left" },
                binder.packsLeft,
                " ",
                binder.packsLeft === 1 ? "pack" : "packs",
                " to open \u00B7 tap the pack to tear it"),
            starterRoad && __R.createElement("p", { className: "halo-dim" },
                "Your ",
                starterRoad.ring,
                " starter: ",
                haloBinder_js_1.BY_ID[haloCards_js_1.HALO_STARTERS[binder.road].cmd].name,
                " and ",
                haloCards_js_1.HALO_STARTERS[binder.road].cards.length,
                " ",
                starterRoad.ring,
                " cards. ",
                __R.createElement("button", { className: "halo-link", onClick: () => setBinder({ ...binder, road: null }) }, "Pick another road")))),
        phase !== "sealed" && (__R.createElement("div", { className: "halo-pack-stage" },
            __R.createElement("div", { className: "halo-torn", "aria-hidden": "true" },
                __R.createElement("span", { className: "halo-torn-strip" })),
            __R.createElement("div", { className: "halo-spread", role: "list" }, cards.map((c, i) => {
                const up = i < shown;
                return (__R.createElement("div", { role: "listitem", key: i, className: `halo-slot ${up ? "up" : ""} ${c.hit ? "is-hit" : ""}`, style: { "--i": i, "--fd": burst != null && i >= burst ? `${(i - burst) * 0.11}s` : "0s" } },
                    __R.createElement("div", { className: "halo-flip" }, up
                        ? __R.createElement("div", { className: "halo-flip-face" },
                            __R.createElement(HaloCard_jsx_1.default, { id: c.id, finish: c.finish, onClick: () => setFocus(c) }))
                        : __R.createElement("div", { className: "halo-flip-back" },
                            __R.createElement(HaloCard_jsx_1.default, { id: c.id, state: "back", onClick: i === shown ? flipNext : undefined }))),
                    up && c.hit && __R.createElement("span", { className: `halo-hit-tag ${c.finish}` }, c.finish === "first" ? "FIRST EDITION" : "HIT · LENTICULAR"),
                    up && !c.hit && binder.owned[c.id] === 1 && __R.createElement("span", { className: "halo-new-tag" }, "NEW")));
            })),
            __R.createElement("div", { className: "halo-pack-actions" },
                phase === "torn" && __R.createElement(__R.Fragment, null,
                    __R.createElement("button", { className: "halo-button", onClick: flipNext }, shown === cards.length - 1 ? (wasCounter ? "Flip the last card" : "Flip the hit") : "Flip the next card"),
                    __R.createElement("button", { className: "halo-link", onClick: () => { setBurst(shown); setShown(cards.length); } }, "Flip them all")),
                phase === "done" && (__R.createElement(__R.Fragment, null,
                    wasCounter
                        ? __R.createElement("p", { className: "halo-pack-say" }, "Your counters: one card to stop each road. The bounty board says which one each boss needs.")
                        : __R.createElement("p", { className: "halo-pack-say" },
                            "You pulled ",
                            __R.createElement("b", null, haloBinder_js_1.BY_ID[hit.id].name),
                            hit.finish === "first" ? ", a First Edition!" : "."),
                    binder.packsLeft > 0
                        ? __R.createElement("button", { className: "halo-button", onClick: next },
                            "Next pack (",
                            binder.packsLeft,
                            " left)")
                        : __R.createElement(react_router_dom_1.Link, { className: "halo-button", to: "/halo/deck" }, "Build your Draft Night deck"),
                    __R.createElement(react_router_dom_1.Link, { to: "/halo/binder" }, "See the binder")))))),
        phase === "sealed" && binder.packsLeft === 0 && (__R.createElement("div", { className: "halo-done" },
            __R.createElement("span", { className: "halo-done-badge" }, "DRAFT NIGHT \u2713"),
            __R.createElement("h2", null, "You've had your Draft Night."),
            __R.createElement("p", null,
                "Three packs each, no trades: that's the rule at Tortimer's. You opened ",
                opened,
                " ",
                opened === 1 ? "pack" : "packs",
                " and found ",
                Object.keys(binder.owned).length,
                " of ",
                haloBinder_js_1.SET_SIZE,
                " cards."),
            __R.createElement("p", null, "Want more Poptarts? Win them. Take your deck against the cast on the bounty board: every win pays points, and points buy packs at the Bazaar."),
            __R.createElement(HaloMush_jsx_1.HaloPath, { binder: binder }),
            __R.createElement("div", { className: "halo-actions" },
                __R.createElement(react_router_dom_1.Link, { className: "halo-button", to: "/halo/deck" }, "Your Draft Night deck"),
                __R.createElement(react_router_dom_1.Link, { className: "halo-button", to: "/halo/bazaar" }, "Hunt a bounty \u25B8")))),
        focus && __R.createElement(CardModal, { card: focus, onClose: () => setFocus(null) })));
}
function CardModal({ card, onClose }) {
    (0, react_1.useEffect)(() => {
        const k = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", k);
        return () => window.removeEventListener("keydown", k);
    }, [onClose]);
    const c = haloBinder_js_1.BY_ID[card.id];
    // the live illustrated card: tilts toward the cursor, PLAY = it lifts and stands up as a hologram
    const art = (0, haloArt_js_1.useHaloArt)(), live = (0, react_1.useRef)(null), ctl = (0, react_1.useRef)(null), [isLive, setLive] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        if (!art)
            return undefined;
        const w = Math.min(260, Math.round(window.innerWidth * 0.66));
        ctl.current = (0, haloArt_js_1.mountCard)(live.current, card.id, card.finish, w);
        setLive(!!ctl.current);
        return () => { ctl.current?.destroy(); ctl.current = null; };
    }, [art, card.id, card.finish]);
    return (__R.createElement("div", { className: "halo-modal", role: "dialog", "aria-modal": "true", "aria-label": c.name, onClick: onClose },
        __R.createElement("div", { className: "halo-modal-card", onClick: (e) => e.stopPropagation() },
            __R.createElement("div", { className: "halo-live" },
                __R.createElement("div", { ref: live }),
                !isLive && __R.createElement(HaloCard_jsx_1.default, { id: card.id, finish: card.finish, className: "hc-big" }),
                isLive && __R.createElement("button", { className: "halo-link", onClick: () => ctl.current?.play() }, "Play it \u25B8")),
            __R.createElement("div", { className: "halo-modal-words" },
                __R.createElement("h2", null, c.name),
                __R.createElement("p", null, c.text || "A plain card: it fights with its A and blocks with its D."),
                __R.createElement("p", { className: "halo-dim" },
                    "From the deck of ",
                    c.who,
                    ". ",
                    c.fused ? "It is made on the table, not played: it cannot go in a deck." : c.type === "commander" ? "A commander: it leads a deck." : ""),
                __R.createElement("button", { className: "halo-button", onClick: onClose }, "Close")))));
}
function Binder({ binder }) {
    const [show, setShow] = (0, react_1.useState)("all");
    const [focus, setFocus] = (0, react_1.useState)(null);
    const found = Object.keys(binder.owned).length;
    const list = haloCards_js_1.HALO_CARDS.filter((c) => show === "all" || (show === "have" ? binder.owned[c.id] : !binder.owned[c.id]));
    return (__R.createElement("section", { "aria-labelledby": "halo-binder-title" },
        __R.createElement("header", { className: "halo-page-head" },
            __R.createElement("h1", { id: "halo-binder-title" }, "The binder"),
            __R.createElement("p", null,
                __R.createElement("b", null,
                    found,
                    " of ",
                    haloBinder_js_1.SET_SIZE),
                " found. Grey cards are still out there. Your binder lives in this browser."),
            __R.createElement("div", { className: "halo-meter", "aria-hidden": "true" },
                __R.createElement("span", { style: { width: `${(found / haloBinder_js_1.SET_SIZE) * 100}%` } }))),
        __R.createElement("div", { className: "halo-filter", role: "group", "aria-label": "Show" }, [["all", "All"], ["have", "Found"], ["missing", "Still out there"]].map(([k, l]) => (__R.createElement("button", { key: k, className: show === k ? "on" : "", "aria-pressed": show === k, onClick: () => setShow(k) }, l)))),
        found === 0 && __R.createElement("p", { className: "halo-empty" },
            "Nothing yet. ",
            __R.createElement(react_router_dom_1.Link, { to: "/halo/packs" }, "Open your starter Poptarts"),
            "."),
        __R.createElement("div", { className: "halo-binder" }, list.map((c) => binder.owned[c.id]
            ? __R.createElement(HaloCard_jsx_1.default, { key: c.id, id: c.id, finish: (0, haloBinder_js_1.bestFinish)(binder, c.id), count: binder.owned[c.id], onClick: () => setFocus({ id: c.id, finish: (0, haloBinder_js_1.bestFinish)(binder, c.id) }) })
            : __R.createElement(HaloCard_jsx_1.default, { key: c.id, id: c.id, state: "silhouette" }))),
        focus && __R.createElement(CardModal, { card: focus, onClose: () => setFocus(null) })));
}
function DraftNight({ binder, setBinder }) {
    const deck = binder.deck || { cmd: null, cards: [] };
    const setDeck = (d) => setBinder({ ...binder, deck: d });
    // your road's commander first
    const roadCmd = binder.road && haloCards_js_1.HALO_STARTERS[binder.road]?.cmd;
    const commanders = haloCards_js_1.HALO_CARDS.filter((c) => c.type === "commander" && binder.owned[c.id]).sort((a, b) => (b.id === roadCmd) - (a.id === roadCmd));
    const used = (0, react_1.useMemo)(() => deck.cards.reduce((m, id) => ((m[id] = (m[id] || 0) + 1), m), {}), [deck.cards]);
    const [roadShow, setRoadShow] = (0, react_1.useState)("all");
    const myRoad = binder.road && haloBinder_js_1.ROAD_BY[binder.road];
    const allMine = haloCards_js_1.HALO_CARDS.filter((c) => c.deckable && binder.owned[c.id]);
    const want = roadShow === "mine" ? binder.road : roadShow;
    const mine = allMine.filter((c) => want === "all" || c.road === want);
    const link = (boss) => (0, haloBinder_js_1.playLink)(playRoot, deck, "Your Draft deck", boss, binder.road);
    const problems = (0, haloBinder_js_1.deckProblems)(binder, deck);
    const full = deck.cards.length >= haloBinder_js_1.DECK_SIZE;
    const add = (id) => { if (!full && (haloBinder_js_1.BY_ID[id].rarity === "basic" || (used[id] || 0) < binder.owned[id]))
        setDeck({ ...deck, cards: [...deck.cards, id] }); };
    const remove = (i) => setDeck({ ...deck, cards: deck.cards.filter((_, k) => k !== i) });
    const sorted = deck.cards.map((id, i) => ({ id, i })).sort((a, b) => (haloBinder_js_1.BY_ID[a.id].no || 99) - (haloBinder_js_1.BY_ID[b.id].no || 99));
    // 11-24 playtest ("hover showed nothing, so the tester built blind"): the card under the pointer, or the one just tapped, is read out
    const [readId, setReadId] = (0, react_1.useState)(null);
    const reads = (id) => ({ onMouseOver: () => setReadId(id), onFocus: () => setReadId(id), onClickCapture: () => setReadId(id), style: { display: "contents" } });
    const rc = readId && haloBinder_js_1.BY_ID[readId], rr = rc && rc.road && haloBinder_js_1.ROAD_BY[rc.road];
    const readBox = (__R.createElement("div", { className: "halo-read", "aria-live": "polite" }, rc ? (__R.createElement(__R.Fragment, null,
        __R.createElement("p", { className: "halo-read-name" },
            __R.createElement("b", null, rc.name.replace(" (no name yet)", "")),
            " ",
            __R.createElement("span", { className: "halo-dim" },
                rc.role ? `the ${rc.role} basic · ` : "",
                rc.type,
                rc.cost != null ? ` · costs ${rc.cost} ECON` : "",
                rc.A != null ? ` · A ${rc.A} · D ${rc.D}` : "")),
        __R.createElement("p", null, rc.text || "A plain card: it fights with its A and blocks with its D."),
        rr && __R.createElement("p", { className: "halo-dim" },
            __R.createElement("i", { className: "halo-ring", style: { background: rr.color }, "aria-hidden": "true" }),
            rr.ring,
            " road"))) : __R.createElement("p", { className: "halo-dim" }, "Point at a card, or tap it, to read it here.")));
    if (!binder.packsOpened) {
        return __R.createElement("section", { className: "halo-empty" },
            __R.createElement("h1", { className: "halo-page-head" }, "Draft Night"),
            __R.createElement("p", null,
                "Open your starter Poptarts first: your deck is built from what you pull. ",
                __R.createElement(react_router_dom_1.Link, { to: "/halo/packs" }, "Open them"),
                "."));
    }
    return (__R.createElement("section", { "aria-labelledby": "halo-deck-title" },
        __R.createElement("header", { className: "halo-page-head" },
            __R.createElement("h1", { id: "halo-deck-title" }, "Draft Night"),
            __R.createElement("p", null, "Three packs each, no trades. Pick a commander you pulled, then forty cards: any you own, and as many basics as you like. Your forty play exactly as you built them. Nothing is added and nothing is filled in. Traps and Sieges are cards like any other: put in the ones you own.")),
        __R.createElement("div", { className: "halo-myroad", style: myRoad ? { "--ring": myRoad.color } : undefined }, myRoad ? (__R.createElement("p", null,
            __R.createElement("i", { className: "halo-ring", style: { background: myRoad.color }, "aria-hidden": "true" }),
            "Your road: ",
            __R.createElement("b", null, myRoad.ring),
            " ",
            __R.createElement("span", { className: "halo-dim" },
                "\u00B7 ",
                haloCards_js_1.HALO_STARTERS[binder.road].win,
                " The table gives your deck its road perks."))) : (__R.createElement("p", null,
            __R.createElement("i", { className: "halo-ring", style: { background: "#3a3f52" }, "aria-hidden": "true" }),
            "No road yet. ",
            __R.createElement("span", { className: "halo-dim" }, "Pick one: the table gives your deck its perks."),
            haloBinder_js_1.ROADS.map((r) => __R.createElement("button", { key: r.key, className: "halo-chip", onClick: () => setBinder({ ...binder, road: r.key }) },
                __R.createElement("i", { style: { background: r.color } }),
                r.ring))))),
        __R.createElement("div", { className: "halo-builder" },
            __R.createElement("div", { className: "halo-builder-pool" },
                __R.createElement("h2", null, "1 \u00B7 Your commander"),
                __R.createElement("div", { className: "halo-row" },
                    commanders.map((c) => (__R.createElement("span", { key: c.id, ...reads(c.id) },
                        __R.createElement(HaloCard_jsx_1.default, { id: c.id, finish: (0, haloBinder_js_1.bestFinish)(binder, c.id), className: deck.cmd === c.id ? "hc-picked" : "", onClick: () => setDeck({ ...deck, cmd: c.id }) })))),
                    !commanders.length && __R.createElement("p", null, "No commander pulled yet.")),
                __R.createElement("h2", null,
                    "2 \u00B7 Your cards ",
                    __R.createElement("small", null, "tap to add")),
                __R.createElement("div", { className: "halo-filter halo-roadfilter", role: "group", "aria-label": "Show cards from" }, [["all", "All", null], ...(myRoad ? [["mine", "My road", myRoad.color]] : []), ...haloBinder_js_1.ROADS.map((r) => [r.key, r.ring, r.color])].map(([k, l, c]) => {
                    const n = k === "all" ? allMine.length : allMine.filter((x) => x.road === (k === "mine" ? binder.road : k)).length;
                    return __R.createElement("button", { key: k, className: roadShow === k ? "on" : "", "aria-pressed": roadShow === k, onClick: () => setRoadShow(k) },
                        c && __R.createElement("i", { style: { background: c }, "aria-hidden": "true" }),
                        l,
                        " ",
                        __R.createElement("small", null, n));
                })),
                __R.createElement("div", { className: "halo-row" },
                    mine.map((c) => {
                        const left = binder.owned[c.id] - (used[c.id] || 0), r = c.road && haloBinder_js_1.ROAD_BY[c.road];
                        return (__R.createElement("span", { key: c.id, className: "halo-rcard", ...reads(c.id), style: undefined },
                            __R.createElement(HaloCard_jsx_1.default, { id: c.id, finish: (0, haloBinder_js_1.bestFinish)(binder, c.id), count: left, className: left <= 0 || full ? "hc-spent" : "", onClick: () => add(c.id) }),
                            r && __R.createElement("span", { className: `halo-rtag ${c.road === binder.road ? "is-mine" : ""}`, style: { "--ring": r.color }, title: `${r.ring} road` }, r.ring)));
                    }),
                    !mine.length && __R.createElement("p", { className: "halo-dim" }, "None of yours on this road yet. The Bazaar sells more Poptarts.")),
                __R.createElement("h2", null,
                    "3 \u00B7 Basics ",
                    __R.createElement("small", null, "every planet has them, as many as you like")),
                __R.createElement("div", { className: "halo-row" }, haloCards_js_1.HALO_BASICS.map((c) => __R.createElement("span", { key: c.id, ...reads(c.id) },
                    __R.createElement(HaloCard_jsx_1.default, { id: c.id, className: full ? "hc-spent" : "", onClick: () => add(c.id) })))),
                __R.createElement(Combos, { deck: deck, binder: binder })),
            __R.createElement("aside", { className: "halo-deck-list", "aria-label": "Your deck" },
                readBox,
                __R.createElement("h2", null,
                    "Your deck ",
                    __R.createElement("span", { className: deck.cards.length === haloBinder_js_1.DECK_SIZE ? "ok" : "" },
                        deck.cards.length,
                        "/",
                        haloBinder_js_1.DECK_SIZE)),
                __R.createElement("p", { className: "halo-dim" },
                    "Commander: ",
                    __R.createElement("b", null, deck.cmd ? haloBinder_js_1.BY_ID[deck.cmd].name : "none yet")),
                __R.createElement("ul", null, sorted.map(({ id, i }) => (__R.createElement("li", { key: i, onMouseOver: () => setReadId(id) },
                    __R.createElement("button", { onClick: () => remove(i), "aria-label": `Take ${haloBinder_js_1.BY_ID[id].name} out` },
                        __R.createElement("span", null,
                            haloBinder_js_1.BY_ID[id].name.replace(" (no name yet)", ""),
                            haloBinder_js_1.BY_ID[id].role ? ` (${haloBinder_js_1.BY_ID[id].role})` : ""),
                        __R.createElement("small", null, haloBinder_js_1.BY_ID[id].A != null ? `A ${haloBinder_js_1.BY_ID[id].A} · D ${haloBinder_js_1.BY_ID[id].D}` : haloBinder_js_1.BY_ID[id].type),
                        __R.createElement("b", { "aria-hidden": "true" }, "\u00D7")))))),
                __R.createElement("div", { className: "halo-deck-actions" },
                    __R.createElement("button", { className: "halo-link", disabled: !deck.cards.length, onClick: () => setDeck({ ...deck, cards: [] }) }, "Clear")),
                problems.length ? __R.createElement("p", { className: "halo-dim" }, problems[0]) : null,
                __R.createElement("a", { className: `halo-button ${problems.length ? "is-off" : ""}`, "aria-disabled": problems.length > 0, href: problems.length ? undefined : link() }, "Play this deck \u25B8"),
                !problems.length && __R.createElement("p", { className: "halo-dim", style: { marginTop: ".6rem" } },
                    "Or ",
                    __R.createElement(react_router_dom_1.Link, { to: "/halo/bazaar" }, "hunt a bounty"),
                    ": beat the cast for points to spend on packs."))),
        __R.createElement("div", { className: "halo-read-bar" }, readBox),
        __R.createElement("div", { className: "halo-deck-bar", "aria-hidden": "true" },
            __R.createElement("span", { className: deck.cards.length === haloBinder_js_1.DECK_SIZE ? "ok" : "" },
                deck.cards.length,
                "/",
                haloBinder_js_1.DECK_SIZE),
            __R.createElement("span", null, deck.cmd ? haloBinder_js_1.BY_ID[deck.cmd].name : "pick a commander"),
            problems.length ? null : __R.createElement("a", { className: "halo-button", tabIndex: -1, href: link() }, "Play \u25B8"))));
}
// 11-23: the mixed-deck combos. Two cards from two decks + one free basic, three in a line on the table = one big card.
const bn = (id) => (haloBinder_js_1.BY_ID[id].rarity === "basic" ? `${haloBinder_js_1.BY_ID[id].name} (the ${haloBinder_js_1.BY_ID[id].role || "basic"} basic)` : haloBinder_js_1.BY_ID[id].name);
function Combos({ deck, binder }) {
    const list = (0, haloBinder_js_1.comboStatus)(deck.cards, binder.owned).sort((a, b) => b.ready - a.ready || b.canBuild - a.canBuild || b.own.length - a.own.length);
    return (__R.createElement(__R.Fragment, null,
        __R.createElement("h2", null,
            "4 \u00B7 Combos ",
            __R.createElement("small", null, "three in a line on the table fuse into one card")),
        __R.createElement("p", { className: "halo-dim halo-combo-lede" },
            __R.createElement(HaloMush_jsx_1.MushFace, { size: 40 }),
            " Two cards from two decks and one basic. Lay them in one lane. Armillaria fills any one gap."),
        __R.createElement("ul", { className: "halo-combos" }, list.map((co) => (__R.createElement("li", { key: co.makes, className: co.ready ? "is-ready" : co.canBuild ? "is-near" : "" },
            __R.createElement(HaloCard_jsx_1.default, { id: co.makes, finish: co.ready ? "lenticular" : "laminate", className: co.own.length ? "" : "hc-spent" }),
            __R.createElement("div", null,
                __R.createElement("h3", null, haloBinder_js_1.BY_ID[co.makes].name),
                __R.createElement("p", null, co.parts.map((x, k) => {
                    const on = x.startsWith("kInd_") ? co.basicIn : co.have.includes(x), owned = x.startsWith("kInd_") || binder.owned[x];
                    return __R.createElement("span", { key: x },
                        k ? " + " : "",
                        __R.createElement("span", { className: on ? "halo-part on" : owned ? "halo-part own" : "halo-part" }, bn(x)));
                })),
                __R.createElement("p", { className: "halo-dim" }, co.ready ? (co.gap ? `Armillaria stands in for ${haloBinder_js_1.BY_ID[co.gap].name}. ` : "") + (co.basicIn ? "In your deck. Lay them in one lane." : `Add a ${bn(co.basic)} or press Fill.`) : co.canBuild ? "You own the pieces: add them to your deck." : co.own.length ? `You own ${co.own.length} of 2. ${binder.owned.mycelium ? "Armillaria can stand in." : "Still out there."}` : "Still out there."))))))));
}
// which road each of the cast walks (the bots' goals, .geo/halo/bots.js ROAD) and how to beat them
const BOSS_ROAD = {
    leo: ["industry", "Big swings, then he naps: Snooze lights his rings again. Keep all three lanes blocked and hit him twice in a row. His front cards have D 4, and a tie loses both cards: bring Great Michaels (the Heavy basic, A 5), or have two cards attack together. He also saves ECON, and at 50 he buys the win.", "runBank"], // third: a card to bring that his road tag does not name (he banks, though his road is Industry)
    fhat: ["industry", "His rabbits run at empty lanes. Fill all three. That face-down card is a Burrow: don't swing into it."],
    gil: ["pop", "The rats fill his grid. Knock out his front row before all nine squares are his: a full grid still has to hold a round."],
    mook: ["industry", "Ships and broadsides. Broadside needs a ship on his grid, so sink the ships first."],
    mush: ["food", "His rings grow back. Put out his Food ring and the harvest stops."],
    bronconius: ["religion", "He converts your front units. Keep a high-D card up front, and put out his Religion ring."],
    finley: ["politics", "She'll offer treaties. Tear them up (5 ECON) or hit her past the grid."],
    tortimer: ["food", "He sleeps, then wakes with his rings lit. Hit hard and early, and cut his Food ring."],
    rose: ["science", "The great machine. Break a Part before the ninth square fills, or cut her Science ring."],
    // 11-24: the five players from Faulty Tolerance (his other show). The tips are Claude's, from the sims.
    ftPell: ["food", "Wet Beds grows slowly and fights with many hands. Trade evenly and cut the Food ring when his harvest count climbs."],
    ftLo: ["politics", "Waymarks walls up and sends envoys. Tear the treaty up (5 ECON) and do not let the game run long: Lo banks."],
    ftVenn: ["pop", "House Lights is all cheap units: nine on the grid and the house is full. Knock one out every turn."],
    ftSill: ["economy", "Secondhand Row saves up behind its Stalls and buys the win. Break the Stalls or drain the bank."],
    ftKip: ["science", "Bench Light builds the great machine round the Lantern Core. Break a Section before the ninth square fills."],
};
// ----- the bounty board and Tortimer's Card Bazaar: beat the cast to earn points, spend them on Poptarts
function Bazaar({ binder, setBinder, news }) {
    const deck = binder.deck || { cmd: null, cards: [] };
    const ready = (0, haloBinder_js_1.deckProblems)(binder, deck).length === 0;
    const points = binder.points || 0;
    const whoOf = (k) => haloCards_js_1.HALO_BOSSES.find((b) => b.key === k)?.who || k;
    return (__R.createElement("section", { "aria-labelledby": "halo-bazaar-title" },
        __R.createElement("header", { className: "halo-page-head halo-bazaar-head" },
            __R.createElement(Actor_1.default, { who: "tortimer", label: "Tortimer, behind his counter" }),
            __R.createElement("h1", { id: "halo-bazaar-title" }, "Tortimer's Card Bazaar"),
            __R.createElement("p", null,
                "Like the bounty hunters on Halomint Madness: take your Draft Night deck against the cast, one on one. Every win pays ",
                haloBinder_js_1.WIN_POINTS,
                " points. Your first win over each of them pays a ",
                haloBinder_js_1.BOUNTY,
                "-point bounty too. Spend points here on more Poptarts.")),
        news.length > 0 && (__R.createElement("ul", { className: "halo-news", "aria-live": "polite" }, news.map((n, i) => __R.createElement("li", { key: i, className: n.won ? "won" : "" }, n.won ? `You beat ${whoOf(n.boss)}${n.road && haloBinder_js_1.ROAD_BY[n.road] ? ` by ${haloBinder_js_1.ROAD_BY[n.road].ring}` : ""}: +${n.got} points${n.first ? " (bounty!)" : ""}` : `${whoOf(n.boss)} beat you. No points this time.`)))),
        __R.createElement("div", { className: "halo-shop" },
            __R.createElement("div", { className: "halo-purse" },
                __R.createElement("small", null, "Your points"),
                __R.createElement("b", null, points)),
            __R.createElement("div", { className: "halo-shop-item" },
                __R.createElement("div", { className: "hc halo-shop-pack" },
                    __R.createElement(HaloCard_jsx_1.CardBack, null)),
                __R.createElement("div", null,
                    __R.createElement("h2", null, "A Poptart"),
                    __R.createElement("p", { className: "halo-dim" },
                        "8 cards, same as a starter. ",
                        haloBinder_js_1.PACK_PRICE,
                        " points."),
                    __R.createElement("button", { className: `halo-button ${points < haloBinder_js_1.PACK_PRICE ? "is-off" : ""}`, "aria-disabled": points < haloBinder_js_1.PACK_PRICE, onClick: () => points >= haloBinder_js_1.PACK_PRICE && setBinder((0, haloBinder_js_1.buyPack)(binder)) },
                        "Buy for ",
                        haloBinder_js_1.PACK_PRICE,
                        " points"),
                    binder.packsLeft > 0 && __R.createElement("p", null,
                        __R.createElement(react_router_dom_1.Link, { to: "/halo/packs" },
                            "Open your ",
                            binder.packsLeft,
                            " ",
                            binder.packsLeft === 1 ? "pack" : "packs",
                            " \u25B8"))))),
        __R.createElement(HaloMush_jsx_1.HaloPath, { binder: binder }),
        __R.createElement("h2", { className: "halo-h3" }, "Bounty board"),
        __R.createElement("p", { className: "halo-dim halo-combo-lede" },
            __R.createElement(HaloMush_jsx_1.MushFace, { size: 40 }),
            " Easy ones first. Start with The Fhat. Fill all three lanes."),
        !ready && __R.createElement("p", { className: "halo-empty" },
            "First build a 40-card deck on ",
            __R.createElement(react_router_dom_1.Link, { to: "/halo/deck" }, "Draft Night"),
            ", then come back to hunt."),
        __R.createElement("div", { className: "halo-bounties" }, haloCards_js_1.HALO_BOSSES.map((b) => {
            const wins = (binder.beaten || {})[b.key] || 0, next = haloCards_js_1.HALO_BOSSES.find((x) => !(binder.beaten || {})[x.key])?.key === b.key;
            const [rk, tip, alsoBring] = BOSS_ROAD[b.key] || [null, ""], r = rk && haloBinder_js_1.ROAD_BY[rk];
            return (__R.createElement("div", { key: b.key, className: `halo-bounty ${wins ? "is-beaten" : ""} ${next ? "is-next" : ""}` },
                __R.createElement(HaloCard_jsx_1.default, { id: b.cmd, finish: wins ? "laminate" : "lenticular" }),
                __R.createElement("div", { className: "halo-bounty-words" },
                    __R.createElement("h3", null, b.who),
                    __R.createElement("span", { className: `halo-tier t${b.tier}` },
                        ["", "Easy", "Medium", "Hard"][b.tier],
                        next ? " · start here" : ""),
                    r && __R.createElement("p", { className: "halo-bounty-road" },
                        __R.createElement("i", { className: "halo-ring", style: { background: r.color }, "aria-hidden": "true" }),
                        __R.createElement("b", null, r.ring),
                        rk === binder.road && __R.createElement("span", { className: "halo-same" }, " \u00B7 your road")),
                    tip && __R.createElement("p", { className: "halo-bounty-tip" }, tip),
                    alsoBring && haloBinder_js_1.BY_ID[alsoBring] && __R.createElement("p", { className: "halo-bounty-bring" },
                        "Bring ",
                        __R.createElement("b", null, haloBinder_js_1.BY_ID[alsoBring].name),
                        " in your deck: ",
                        haloBinder_js_1.BY_ID[alsoBring].text ? haloBinder_js_1.BY_ID[alsoBring].text.replace(/\.$/, "") : "it answers his plan",
                        ".",
                        " ",
                        (binder.owned || {})[alsoBring] ? __R.createElement("span", { className: "halo-same" },
                            "You have ",
                            binder.owned[alsoBring],
                            ".") : __R.createElement("span", { className: "halo-dim" }, "Not in your binder yet.")),
                    rk && (0, haloBinder_js_1.breakerFor)(rk) && __R.createElement("p", { className: "halo-bounty-bring" },
                        "Bring ",
                        __R.createElement("b", null, haloBinder_js_1.BY_ID[(0, haloBinder_js_1.breakerFor)(rk)].name),
                        " in your deck: ",
                        rk === "economy" ? `it halves ${b.who}'s ECON.` : `it puts out ${b.who}'s ${r.ring} ring.`,
                        " ",
                        (binder.owned || {})[(0, haloBinder_js_1.breakerFor)(rk)] ? __R.createElement("span", { className: "halo-same" }, "You have it.") : __R.createElement("span", { className: "halo-dim" }, "Not in your binder yet.")),
                    __R.createElement("p", { className: "halo-dim" },
                        wins ? `Beaten ${wins}×. A win pays ${haloBinder_js_1.WIN_POINTS}.` : `Bounty: ${haloBinder_js_1.WIN_POINTS + haloBinder_js_1.BOUNTY} points`,
                        (binder.lostTo || {})[b.key] ? ` · ${b.who} has beaten you ${binder.lostTo[b.key]}×` : ""),
                    ready
                        ? __R.createElement("a", { className: "halo-button", href: (0, haloBinder_js_1.playLink)(playRoot, deck, "Your Draft deck", b.key, binder.road) }, "Hunt \u25B8")
                        : __R.createElement("span", { className: "halo-dim" }, "Needs a deck"))));
        }))));
}
// Start over: a brand-new account in this browser, asked twice (it can't be undone)
function StartOver({ onReset }) {
    const [asking, setAsking] = (0, react_1.useState)(false);
    if (!asking)
        return __R.createElement("p", { className: "halo-startover" },
            __R.createElement("button", { type: "button", className: "halo-startover-link", onClick: () => setAsking(true) }, "Start over with a new account"));
    return (__R.createElement("div", { className: "halo-startover halo-startover-ask", role: "alert" },
        __R.createElement("p", null, "This deletes your binder, deck, points and wins in this browser. It can\u2019t be undone."),
        __R.createElement("button", { type: "button", className: "halo-button", onClick: () => { setAsking(false); onReset(); } }, "Yes, start over"),
        __R.createElement("button", { type: "button", className: "halo-startover-link", onClick: () => setAsking(false) }, "Keep my account")));
}
function Halo({ view = "learn" }) {
    const navigate = (0, react_router_dom_1.useNavigate)();
    // wins written by the game are paid out when the page loads (pure here; saved in the effect below)
    const [init] = (0, react_1.useState)(() => (0, haloBinder_js_1.claimResults)((0, haloBinder_js_1.loadBinder)()));
    const [binder, setB] = (0, react_1.useState)(init[0]);
    const news = init[1];
    (0, react_1.useEffect)(() => { (0, haloArt_js_1.loadHaloArt)(); }, []);
    const setBinder = (b) => { setB(b); (0, haloBinder_js_1.saveBinder)(b); };
    (0, react_1.useEffect)(() => { if (init[1].length)
        (0, haloBinder_js_1.saveBinder)(init[0]); }, [init]);
    // celebrate a path step the moment it comes true (an old binder learns what's already done quietly, the first time)
    const [cheer, setCheer] = (0, react_1.useState)(null);
    const closeCheer = (0, react_1.useCallback)(() => setCheer(null), []);
    (0, react_1.useEffect)(() => {
        const steps = (0, HaloMush_jsx_1.pathSteps)(binder), done = steps.filter((s) => s.done).map((s) => s.key);
        if (!Array.isArray(binder.cheered)) {
            setBinder({ ...binder, cheered: done });
            return;
        }
        const fresh = done.filter((k) => !binder.cheered.includes(k));
        if (!fresh.length)
            return;
        const k = steps.findIndex((s) => s.key === fresh[fresh.length - 1]);
        setCheer({ step: steps[k], next: steps.find((s) => !s.done) || null });
        setBinder({ ...binder, cheered: [...binder.cheered, ...fresh] });
    }, [binder]); // eslint-disable-line react-hooks/exhaustive-deps
    (0, react_1.useEffect)(() => {
        const previousTitle = document.title;
        document.title = { learn: "HALO · Playtest", packs: "HALO · Poptarts", binder: "HALO · Binder", deck: "HALO · Draft Night", bazaar: "HALO · Card Bazaar" }[view];
        return () => { document.title = previousTitle; };
    }, [view]);
    return (__R.createElement("article", { className: "halo" },
        __R.createElement("div", { className: "wrap" },
            __R.createElement(SubNav, { binder: binder }),
            view === "learn" && __R.createElement(Learn, { binder: binder, setBinder: setBinder }),
            view === "packs" && __R.createElement(Packs, { binder: binder, setBinder: setBinder }),
            view === "binder" && __R.createElement(Binder, { binder: binder }),
            view === "deck" && __R.createElement(DraftNight, { binder: binder, setBinder: setBinder }),
            view === "bazaar" && __R.createElement(Bazaar, { binder: binder, setBinder: setBinder, news: news }),
            cheer && __R.createElement(HaloMush_jsx_1.HaloCheer, { step: cheer.step, next: cheer.next, onClose: closeCheer }),
            __R.createElement("p", { className: "halo-starter-note" },
                "One Draft Night per visitor: ",
                haloBinder_js_1.STARTER_PACKS,
                " starter packs \u00B7 finishes are looks only: a First Edition plays the same as a laminate."),
            __R.createElement(StartOver, { onReset: () => { setB((0, haloBinder_js_1.resetBinder)()); setCheer(null); navigate("/halo"); } }))));
}

},{"react":1,"react-router-dom":8,"../components/HaloCard.jsx":20,"../components/Actor":30,"../components/PageTitle":43,"../components/HaloMush.jsx":64,"../content/haloCards.js":22,"../lib/haloBinder.js":21,"../lib/haloArt.js":23,"../content/show":12,"./Halo.css":24}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.MushFace = MushFace;
exports.MushTalk = MushTalk;
exports.pathSteps = pathSteps;
exports.HaloPath = HaloPath;
exports.HaloCheer = HaloCheer;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const HaloCard_jsx_1 = __importStar(require("./HaloCard.jsx"));
const haloCards_js_1 = require("../content/haloCards.js");
const haloBinder_js_1 = require("../lib/haloBinder.js");
// 11-23 🆕 (Claude's, for Mook's tick): Mush shows a new player how to play, and the path from "never played" to "beat the cast".
// Mush is mostly quiet in the show (SHOW-BIBLE 02-CHARACTERS), so his lines are short.
// Mush, drawn from Mook's 2020 card "MUSH (v.9)" (SHOW-BIBLE/art/cast/2020-card-mush.jpg) and the show's
// mushDraw rig: a pale moon-puffball face with soft spots inside a white helmet ring, a red box antenna with a
// blue ball, one big pale-blue eye and one small pink one, a "c" nose and a small smile low on the right;
// a long onesie split down a stitched seam, blue on our left (three yellow buttons) and red on our right,
// a yellow triangle at the collar, mittens and shoes in the swapped colours. Colours sampled from the card.
const INK = "#1c1a21";
const MU = {
    blue: "#6092db", red: "#eb6d83", yellow: "#fbfa3f", ring: "#faf9f9", face: "#eaebdb",
    spot: "#d0d2b9", spotEdge: "#a3a6b7", eyeBig: "#edf3ff", eyeSmall: "#f8e8ec", eyeRim: "#f0b3c0",
};
// a hand-drawn blob: a closed curve through n points round an ellipse, each pushed in or out a little
// (a fixed seed, so it is the same wobble every render)
function blob(cx, cy, rx, ry, seed, j = 0.05, n = 9) {
    const P = [];
    for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + seed, k = 1 + j * Math.sin(seed * 12.9898 + i * 78.233) * Math.cos(i * 2.1 + seed);
        P.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    // Catmull-Rom through the points, as cubic Beziers
    let d = `M${P[0][0].toFixed(2)} ${P[0][1].toFixed(2)}`;
    for (let i = 0; i < n; i++) {
        const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += ` C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
    }
    return d + " Z";
}
// his shape, in a 120 x 120 box (measured off the card): helmet centre (59.4, 35.5), the hem at 114.6
const SEAM = "L58.3 102 L59.1 88 L58.4 74 L58.8 60 Z";
const MUSH = {
    helmet: blob(59.4, 35.5, 26.7, 26.3, 0.4, 0.025, 11),
    face: blob(60, 38.4, 21.9, 21.7, 1.3, 0.03, 11),
    spots: [[52.4, 23.6, 4.6, 3.4], [62.6, 21.4, 4.4, 4], [72.6, 26.6, 3.2, 3.6], [73, 39.6, 6.4, 5.4], [53.6, 45, 4.2, 3.2],
        [66.6, 45.2, 3.2, 2.8], [46.8, 51, 3.6, 3.2], [57, 55.6, 4.8, 2.4], [42.6, 43.8, 2.4, 3]].map(([x, y, rx, ry], i) => blob(x, y, rx, ry, 2 + i, 0.16, 7)),
    eyeBig: blob(47, 34.2, 8.6, 8.5, 0.9, 0.02, 10),
    eyeSmall: blob(67.8, 32.3, 5.1, 5, 2.2, 0.03, 9),
    ball: blob(33, 6.6, 3.5, 3.4, 3.1, 0.05, 8),
    mittR: blob(31.2, 82.2, 3.3, 4.4, 1.7, 0.06, 8), // red mitten, blue sleeve
    mittB: blob(87.4, 81.6, 3.2, 4.2, 2.6, 0.06, 8), // blue mitten, red sleeve
    shoeR: blob(38.6, 115.4, 6.4, 3, 0.5, 0.05, 9),
    shoeB: blob(80.2, 115.6, 6.4, 3, 1.1, 0.05, 9),
    blue: `M58.7 50 L40 50.5 C33.2 58 30.2 68 29.6 80 C29 92 29.4 103.6 31.8 109.6 C33.6 113.8 41 114.8 58.7 114.6 ${SEAM}`,
    red: `M58.7 50 L78 50 C85.2 57.4 88.4 67.4 89.1 80 C89.6 92.6 88.6 104 86.4 110 C84.6 113.8 77.6 114.8 58.7 114.6 ${SEAM}`,
};
function MushFace({ size = 96, talking = false }) {
    const line = { fill: "none", stroke: INK, strokeLinecap: "round", strokeLinejoin: "round" };
    return (__R.createElement("svg", { className: `halo-mush-face ${talking ? "is-talking" : ""}`, width: size, height: size, viewBox: "0 0 120 120", "aria-hidden": "true", focusable: "false" },
        __R.createElement("ellipse", { cx: "59", cy: "116.6", rx: "31", ry: "3.2", fill: "#0c0d13", opacity: ".45" }),
        __R.createElement("path", { d: MUSH.shoeR, fill: MU.red, stroke: INK, strokeWidth: "2.6" }),
        __R.createElement("path", { d: MUSH.shoeB, fill: MU.blue, stroke: INK, strokeWidth: "2.6" }),
        __R.createElement("path", { d: MUSH.blue, fill: MU.blue, stroke: INK, strokeWidth: "3", strokeLinejoin: "round" }),
        __R.createElement("path", { d: MUSH.red, fill: MU.red, stroke: INK, strokeWidth: "3", strokeLinejoin: "round" }),
        __R.createElement("path", { d: "M38.6 60.5 C36.2 67.5 34.8 73.5 34.3 79.4", ...line, strokeWidth: "2.4" }),
        __R.createElement("path", { d: "M80.4 60 C82.9 66.8 84.4 72.6 85 78.8", ...line, strokeWidth: "2.4" }),
        __R.createElement("path", { d: MUSH.mittR, fill: MU.red, stroke: INK, strokeWidth: "2.4" }),
        __R.createElement("path", { d: MUSH.mittB, fill: MU.blue, stroke: INK, strokeWidth: "2.4" }),
        __R.createElement("path", { d: "M56 76.6 L61.4 78.2 M55.8 89 L61.6 90.2 M55.6 101.2 L61.2 102.6", ...line, strokeWidth: "2" }),
        __R.createElement("path", { d: blob(47.6, 70.8, 3.3, 3.1, 0.2, 0.06, 7), fill: MU.yellow, stroke: INK, strokeWidth: "2" }),
        __R.createElement("path", { d: blob(48.3, 82.4, 2.4, 2.3, 0.8, 0.06, 7), fill: MU.yellow, stroke: INK, strokeWidth: "2" }),
        __R.createElement("path", { d: blob(48.6, 94.6, 2.2, 2.1, 1.4, 0.06, 7), fill: MU.yellow, stroke: INK, strokeWidth: "2" }),
        __R.createElement("path", { d: "M58.8 62.6 L62.2 68 L55.6 68.2 Z", fill: MU.yellow, stroke: INK, strokeWidth: "2", strokeLinejoin: "round" }),
        __R.createElement("path", { d: "M39 12.4 L35.2 8.6", ...line, strokeWidth: "2.4" }),
        __R.createElement("path", { d: MUSH.ball, fill: MU.blue, stroke: INK, strokeWidth: "2.4" }),
        __R.createElement("path", { d: MUSH.helmet, fill: MU.ring, stroke: INK, strokeWidth: "3" }),
        __R.createElement("path", { d: "M35.8 11.6 L42.6 8.6 L45.2 15.2 L38.4 18.2 Z", fill: MU.red, stroke: INK, strokeWidth: "2.4", strokeLinejoin: "round" }),
        __R.createElement("path", { d: MUSH.face, fill: MU.face, stroke: INK, strokeWidth: "2.4" }),
        MUSH.spots.map((d, i) => __R.createElement("path", { key: i, d: d, fill: MU.spot, stroke: MU.spotEdge, strokeWidth: ".8" })),
        __R.createElement("g", { className: "halo-mush-eye" },
            __R.createElement("path", { d: MUSH.eyeBig, fill: MU.eyeBig, stroke: INK, strokeWidth: "2.6" }),
            __R.createElement("circle", { cx: "46", cy: "34.8", r: "1.25", fill: INK })),
        __R.createElement("g", { className: "halo-mush-eye" },
            __R.createElement("path", { d: MUSH.eyeSmall, fill: MU.eyeSmall, stroke: MU.eyeRim, strokeWidth: "2.4" }),
            __R.createElement("path", { d: MUSH.eyeSmall, fill: "none", stroke: INK, strokeWidth: "1.4" }),
            __R.createElement("circle", { cx: "66.8", cy: "32.6", r: "1.25", fill: INK })),
        __R.createElement("path", { d: "M58.6 34.4 C56.2 35.4 56 39.8 58.8 40.8", ...line, strokeWidth: "2.2" }),
        __R.createElement("path", { className: "halo-mush-mouth", d: "M63.4 50.4 Q66.8 54.6 70.4 50 Q66.8 52.4 63.4 50.4 Z", fill: "#5a2a36", stroke: INK, strokeWidth: "1.8", strokeLinejoin: "round" })));
}
// the attack, drawn: A 5 against D 3 wins; an empty lane lets you through to a ring
function AttackArt() {
    return (__R.createElement("svg", { className: "halo-learn-art", viewBox: "0 0 360 200", role: "img", "aria-label": "Your front card's A against their front card's D. An empty lane lets you hit a ring." },
        __R.createElement("rect", { width: "360", height: "200", fill: "#14161f" }),
        [0, 1].map((k) => {
            const x = 40 + k * 170;
            return (__R.createElement("g", { key: k },
                __R.createElement("rect", { x: x, y: "40", width: "58", height: "58", rx: "4", fill: "#33384d", stroke: "#f6c744", strokeWidth: "2" }),
                __R.createElement("text", { x: x + 29, y: "74", fill: "#ece9dd", fontSize: "13", textAnchor: "middle" }, "A 5"),
                __R.createElement("path", { d: `M${x + 64} 69 L${x + 100} 69`, stroke: "#f6c744", strokeWidth: "3", markerEnd: "url(#halo-arrow)" }),
                k === 0
                    ? __R.createElement(__R.Fragment, null,
                        __R.createElement("rect", { x: x + 106, y: "40", width: "58", height: "58", rx: "4", fill: "#33384d", stroke: "#6a7090", strokeWidth: "2" }),
                        __R.createElement("text", { x: x + 135, y: "74", fill: "#ece9dd", fontSize: "13", textAnchor: "middle" }, "D 3"),
                        __R.createElement("text", { x: x + 82, y: "128", fill: "#ece9dd", fontSize: "12", textAnchor: "middle" }, "5 beats 3: theirs goes"))
                    : __R.createElement(__R.Fragment, null,
                        __R.createElement("rect", { x: x + 106, y: "40", width: "58", height: "58", rx: "4", fill: "#1f2333", stroke: "#3a3f52", strokeDasharray: "4 4" }),
                        __R.createElement("ellipse", { cx: x + 135, cy: "150", rx: "26", ry: "7", fill: "none", stroke: "#e53935", strokeWidth: "4" }),
                        __R.createElement("text", { x: x + 82, y: "128", fill: "#ece9dd", fontSize: "12", textAnchor: "middle" }, "empty lane: a ring goes out"))));
        }),
        __R.createElement("defs", null,
            __R.createElement("marker", { id: "halo-arrow", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto" },
                __R.createElement("path", { d: "M0 0 L10 5 L0 10 Z", fill: "#f6c744" })))));
}
// cards side by side, each with a short caption under it
const CardRow = ({ items }) => (__R.createElement("ul", { className: "halo-mush-cards" }, items.map(([id, cap]) => __R.createElement("li", { key: id },
    __R.createElement(HaloCard_jsx_1.default, { id: id }),
    __R.createElement("span", { className: "halo-mush-cap" }, cap)))));
// 1 on 1 against 3 on 3: alone you walk your own road; on a team every team-mate's road counts, so back the closest
function TeamArt() {
    const planet = (x, y, c, gold, label, bar) => (__R.createElement("g", { key: `${x}-${y}` },
        __R.createElement("ellipse", { cx: x, cy: y, rx: "22", ry: "7", fill: "none", stroke: c, strokeWidth: "3", transform: `rotate(-16 ${x} ${y})` }),
        __R.createElement("circle", { cx: x, cy: y, r: "13", fill: "#2a2f40", stroke: gold ? "#f6c744" : "#e8e6dc", strokeWidth: gold ? 3 : 1.5 }),
        label && __R.createElement("text", { x: x + 34, y: y + 4, fill: "#ece9dd", fontSize: "10.5" }, label),
        bar != null && __R.createElement(__R.Fragment, null,
            __R.createElement("rect", { x: x + 34, y: y + 9, width: "40", height: "4", rx: "2", fill: "#3a3f52" }),
            __R.createElement("rect", { x: x + 34, y: y + 9, width: 40 * bar, height: "4", rx: "2", fill: "#f6c744" }))));
    return (__R.createElement("svg", { className: "halo-learn-art", viewBox: "0 0 360 210", role: "img", "aria-label": "Left: 1 on 1, your road against one rival. Right: 3 on 3, three planets a side; help the team-mate closest to winning." },
        __R.createElement("rect", { width: "360", height: "210", fill: "#14161f" }),
        __R.createElement("text", { x: "72", y: "26", fill: "#f6c744", fontSize: "14", textAnchor: "middle", fontFamily: "Georgia,serif" }, "1 on 1"),
        __R.createElement("circle", { cx: "42", cy: "82", r: "13", fill: "#2a2f40", stroke: "#f6c744", strokeWidth: "3" }),
        __R.createElement("ellipse", { cx: "42", cy: "82", rx: "22", ry: "7", fill: "none", stroke: "#c58af9", strokeWidth: "3", transform: "rotate(-16 42 82)" }),
        __R.createElement("circle", { cx: "104", cy: "82", r: "13", fill: "#2a2f40", stroke: "#e8e6dc", strokeWidth: "1.5" }),
        __R.createElement("ellipse", { cx: "104", cy: "82", rx: "22", ry: "7", fill: "none", stroke: "#ef5350", strokeWidth: "3", transform: "rotate(-16 104 82)" }),
        __R.createElement("text", { x: "73", y: "86", fill: "#b9b6a8", fontSize: "10", textAnchor: "middle" }, "vs"),
        __R.createElement("text", { x: "42", y: "112", fill: "#ece9dd", fontSize: "10.5", textAnchor: "middle" }, "you"),
        __R.createElement("text", { x: "104", y: "112", fill: "#ece9dd", fontSize: "10.5", textAnchor: "middle" }, "rival"),
        __R.createElement("text", { x: "72", y: "150", fill: "#ece9dd", fontSize: "10.5", textAnchor: "middle" }, "Religion: 2 converts"),
        __R.createElement("text", { x: "72", y: "167", fill: "#ece9dd", fontSize: "10.5", textAnchor: "middle" }, "Politics: 1 treaty"),
        __R.createElement("text", { x: "72", y: "190", fill: "#b9b6a8", fontSize: "10", textAnchor: "middle" }, "your road, alone"),
        __R.createElement("line", { x1: "146", y1: "14", x2: "146", y2: "196", stroke: "#3a3f52" }),
        __R.createElement("text", { x: "254", y: "26", fill: "#f6c744", fontSize: "14", textAnchor: "middle", fontFamily: "Georgia,serif" }, "3 on 3"),
        planet(176, 62, "#c58af9", false, "you", 0.3),
        planet(176, 114, "#26c6da", true, "mate", 0.85),
        planet(176, 166, "#8bc34a", false, "mate", 0.5),
        [62, 114, 166].map((y, k) => planet(336, y, ["#ef5350", "#90a4ae", "#ff9800"][k], false, null)),
        __R.createElement("path", { d: "M163 74 C150 86 150 96 160 104", fill: "none", stroke: "#f6c744", strokeWidth: "2.5", markerEnd: "url(#halo-arrow-t)" }),
        __R.createElement("text", { x: "256", y: "111", fill: "#f6c744", fontSize: "10.5" }, "back the"),
        __R.createElement("text", { x: "256", y: "124", fill: "#f6c744", fontSize: "10.5" }, "closest"),
        __R.createElement("text", { x: "336", y: "198", fill: "#b9b6a8", fontSize: "10", textAnchor: "middle" }, "their team"),
        __R.createElement("defs", null,
            __R.createElement("marker", { id: "halo-arrow-t", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto" },
                __R.createElement("path", { d: "M0 0 L10 5 L0 10 Z", fill: "#f6c744" })))));
}
const Combo = () => (__R.createElement("div", { className: "halo-mush-combo" },
    __R.createElement(HaloCard_jsx_1.default, { id: "frigate" }),
    __R.createElement("b", { "aria-hidden": "true" }, "+"),
    __R.createElement(HaloCard_jsx_1.default, { id: "toadstool" }),
    __R.createElement("b", { "aria-hidden": "true" }, "+"),
    __R.createElement(HaloCard_jsx_1.default, { id: "kInd_soldier" }),
    __R.createElement("b", { "aria-hidden": "true" }, "="),
    __R.createElement(HaloCard_jsx_1.default, { id: "misadventure", finish: "lenticular" })));
// the seven road commanders: the hits of the seven starter Poptarts
const Commanders = () => (__R.createElement("div", { className: "halo-mush-combo halo-mush-cmds" }, Object.values(haloCards_js_1.HALO_STARTERS).map((s) => __R.createElement(HaloCard_jsx_1.default, { key: s.cmd, id: s.cmd, finish: "lenticular" }))));
// each step: what Mush says (one or two short lines), and what you look at
const STEPS = (art) => [
    { say: ["Mush.", "You're new. I'll show you. Quick."], act: "He shadow-boxes. Badly.", show: art.planets },
    { say: ["That's your planet. Seven rings.", "Every lit ring: one card, one ECON a turn."], act: "Lose them all, or lose your commander, and you're out.", show: art.planet },
    { say: ["Nine squares. Three lanes.", "The front card fights. The front card blocks."], show: art.grid },
    { say: ["Your A hits their D. Higher stays. A tie, both go.", "Empty lane? Walk in. Put out a ring."], show: __R.createElement(AttackArt, null) },
    { say: ["Some cards reach.", "Next lane. From the back. The one behind."], act: "Everything else hits straight ahead.",
        show: __R.createElement(CardRow, { items: [["caracole", "FLANK: the lane next door"], ["hwacha", "VOLLEY: fires from any row"], ["corvus", "PIERCE: the card behind"]] }) },
    { say: ["Three on three, you're not alone.", "Help them."], act: "Support cards come from Poptarts: put them in your deck. They work on a team-mate's planet as well as yours.",
        show: __R.createElement(CardRow, { items: [["varangian", "ALLY: fights on a mate's square"], ["vittles", "+3 ECON to a mate"], ["testudo", "Shields a mate's rings"], ["carroccio", "BANNER: +1 A, whole team's lane"]] }) },
    { say: ["Seven roads. Seven different games.", "Each hangs on a ring. Put it out, the road's cut."], show: art.roads, wide: true },
    { say: ["One on one: one treaty wins. Two converts win.", "Three on three, your team-mates' roads count too."], act: "Back the one closest to winning. Their win is yours.", show: __R.createElement(TeamArt, null) },
    { say: ["Three in a line fuse into one.", "No third piece? Armillaria. My fungus."], act: "Every combo card names its other two pieces. Mix two decks and look for them.", show: __R.createElement(Combo, null) },
    { say: ["Pick your road.", "Your first Poptart is its starter."], act: "The other six are still yours to play.", show: __R.createElement(Commanders, null), last: true },
];
function MushTalk({ art, binder, setBinder }) {
    const steps = STEPS(art), [i, setI] = (0, react_1.useState)(0), s = steps[i];
    const finish = () => { if (!binder.learned)
        setBinder({ ...binder, learned: true }); };
    const end = binder.packsOpened ? ["/halo/deck", "To Draft Night"] : binder.road ? ["/halo/packs", "Open your starter Poptart"] : ["/halo/packs", "Pick your road ▸"];
    return (__R.createElement("section", { className: "halo-mush", id: "mush", "aria-labelledby": "halo-mush-title" },
        __R.createElement("h2", { id: "halo-mush-title" }, "Mush shows you how to play"),
        __R.createElement("div", { className: `halo-mush-stage ${s.wide ? "is-wide" : ""}` },
            __R.createElement("div", { className: "halo-mush-talk" },
                __R.createElement(MushFace, { talking: true }),
                __R.createElement("div", { className: "halo-mush-bubble", "aria-live": "polite" },
                    s.say.map((l, k) => __R.createElement("p", { key: k }, l)),
                    s.act && __R.createElement("p", { className: "halo-mush-act" }, s.act))),
            s.show && __R.createElement("div", { className: "halo-mush-show" }, s.show)),
        __R.createElement("div", { className: "halo-mush-nav" },
            __R.createElement("span", { className: "halo-mush-dots", "aria-label": `Step ${i + 1} of ${steps.length}` }, steps.map((_, k) => __R.createElement("i", { key: k, className: k === i ? "on" : k < i ? "seen" : "" }))),
            i > 0 && __R.createElement("button", { className: "halo-link", onClick: () => setI(i - 1) }, "Back"),
            !s.last && __R.createElement("button", { className: "halo-button", onClick: () => setI(i + 1) }, "Next"),
            s.last && __R.createElement(react_router_dom_1.Link, { className: "halo-button", to: end[0], onClick: finish }, end[1]),
            !s.last && __R.createElement("button", { className: "halo-link", onClick: () => setI(steps.length - 1) }, "Skip"))));
}
// ----- the progression: from new player to the whole cast beaten. One list, read by the path strip and the cheer.
function pathSteps(binder) {
    const beatenMap = binder.beaten || {}, beaten = Object.keys(beatenMap).length, cast = haloCards_js_1.HALO_BOSSES.length;
    const deckOK = !!binder.deck && (0, haloBinder_js_1.deckProblems)(binder, binder.deck).length === 0;
    const first = haloCards_js_1.HALO_BOSSES.find((b) => !beatenMap[b.key]);
    const road = binder.road && haloBinder_js_1.ROAD_BY[binder.road];
    // with a deck ready, the bounty steps go STRAIGHT to the fight (11-24: "the first bounty button doesn't work to fight Leo")
    const hunt = deckOK && first ? { href: (0, haloBinder_js_1.playLink)(`${"/"}halo/play/`, binder.deck, "Your Draft deck", first.key, binder.road), go: `Fight ${first.who} ▸` } : {};
    return [
        { key: "learn", t: "Learn with Mush", done: !!binder.learned, to: "/halo", reward: "Ten short steps. He keeps it quick." },
        { key: "road", t: road ? `Road: ${road.ring}` : "Choose your road", done: !!road, to: "/halo/packs", reward: "Your first Poptart becomes that road's starter: its commander and seven cards.", color: road?.color },
        { key: "packs", t: "Open 3 Poptarts", done: binder.packsOpened >= 3 || (binder.packsOpened > 0 && binder.packsLeft === 0), to: "/halo/packs", reward: "Twenty-four cards for your binder." },
        { key: "deck", t: "Build a deck", done: deckOK, to: "/halo/deck", reward: "A 40-card deck the table will play, road perks and all." },
        { key: "bounty", t: `First bounty${first && !beaten ? `: ${first.who}` : ""}`, done: beaten > 0, to: "/halo/bazaar", reward: `+${haloBinder_js_1.WIN_POINTS + haloBinder_js_1.BOUNTY} points. ${haloBinder_js_1.PACK_PRICE} buy a Poptart.`, ...hunt },
        { key: "roadwin", t: road ? `Win once by ${road.ring}` : "Win once by your road", done: !!(road && (binder.roadWins || {})[binder.road]), to: "/halo/bazaar", reward: road ? `${road.how.split(".")[0]}.` : "Pick a road first.", color: road?.color, ...hunt },
        { key: "cast", t: `Beat the cast ${beaten}/${cast}`, done: beaten >= cast, to: "/halo/bazaar", reward: `+${haloBinder_js_1.WIN_POINTS + haloBinder_js_1.BOUNTY} points for every new face.`, ...hunt },
    ];
}
// a number in Mook's digit colours (numbers only)
const Num = ({ n }) => {
    const d = Number(String(n).slice(-1));
    return __R.createElement("span", { className: "halo-path-n", "aria-hidden": "true", style: { background: HaloCard_jsx_1.SYN[d], color: [3, 8].includes(d) ? "#1b1e29" : "#fff" } }, n);
};
function HaloPath({ binder, compact = false }) {
    const steps = pathSteps(binder), next = steps.findIndex((s) => !s.done), n = steps[next];
    const doneCount = steps.filter((s) => s.done).length;
    return (__R.createElement("div", { className: `halo-progress ${compact ? "is-compact" : ""}` },
        __R.createElement("ol", { className: "halo-path", "aria-label": "Your road through HALO" }, steps.map((s, k) => (__R.createElement("li", { key: s.key, className: s.done ? "done" : k === next ? "next" : "", style: s.color ? { "--ring": s.color } : undefined },
            __R.createElement(react_router_dom_1.Link, { to: s.to },
                s.done ? __R.createElement("span", { className: "halo-path-n is-done", "aria-hidden": "true" }, "\u2713") : __R.createElement(Num, { n: k + 1 }),
                s.t,
                k === next && __R.createElement("span", { className: "sr-only" }, " (next)"),
                s.done && __R.createElement("span", { className: "sr-only" }, " (done)")))))),
        !compact && (__R.createElement("div", { className: "halo-next" },
            __R.createElement("div", { className: "halo-next-meter", role: "img", "aria-label": `${doneCount} of ${steps.length} steps done` },
                __R.createElement("span", { style: { width: `${(doneCount / steps.length) * 100}%` } })),
            n ? (__R.createElement("p", null,
                __R.createElement("span", { className: "halo-next-k" }, "Next"),
                __R.createElement("b", null, n.t),
                __R.createElement("span", { className: "halo-next-r" }, n.reward))) : (__R.createElement("p", null,
                __R.createElement("span", { className: "halo-next-k" }, "All done"),
                __R.createElement("b", null, "The whole cast is beaten."),
                __R.createElement("span", { className: "halo-next-r" }, "Mush nods. Once."))),
            __R.createElement("span", { className: "halo-next-pts" },
                __R.createElement("b", null, binder.points || 0),
                " pts"),
            n && (n.href ? __R.createElement("a", { className: "halo-button", href: n.href }, n.go) : __R.createElement(react_router_dom_1.Link, { className: "halo-button", to: n.to }, "Go \u25B8"))))));
}
// a step just came true: a gold card rises, and points to the next step
function HaloCheer({ step, next, onClose }) {
    (0, react_1.useEffect)(() => { const t = setTimeout(onClose, 7000); return () => clearTimeout(t); }, [step, onClose]);
    return (__R.createElement("div", { className: "halo-cheer", role: "status", "aria-live": "polite" },
        __R.createElement(MushFace, { size: 56 }),
        __R.createElement("div", null,
            __R.createElement("p", { className: "halo-cheer-k" }, "\u2713 Done"),
            __R.createElement("p", { className: "halo-cheer-t" }, step.t),
            __R.createElement("p", { className: "halo-cheer-n" }, next ? __R.createElement(__R.Fragment, null,
                "Next: ",
                __R.createElement(react_router_dom_1.Link, { to: next.to, onClick: onClose },
                    next.t,
                    " \u25B8")) : "That's all of it. Good.")),
        __R.createElement("button", { className: "halo-cheer-x", onClick: onClose, "aria-label": "Close" }, "\u00D7")));
}

},{"react":1,"react-router-dom":8,"./HaloCard.jsx":20,"../content/haloCards.js":22,"../lib/haloBinder.js":21}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Shop;
const react_1 = require("react");
const Actor_1 = __importDefault(require("../components/Actor"));
const HaloLettering_1 = __importDefault(require("../components/HaloLettering"));
const PageTitle_1 = __importDefault(require("../components/PageTitle"));
const shop_1 = require("../content/shop");
const usePageTitle_1 = require("../lib/usePageTitle");
function Wall({ pieces, className = "", children }) {
    return __R.createElement("ul", { className: `wall ${className}` },
        pieces.map(p => __R.createElement("li", { key: p.id },
            __R.createElement("a", { href: p.url, target: "_blank", rel: "noreferrer" },
                __R.createElement("span", { className: "frame" },
                    __R.createElement("img", { src: p.image, alt: "", width: "480", height: "600", loading: "lazy" })),
                __R.createElement("b", null, p.name)))),
        children);
}
// Tortimer keeps the counter, Barbarossa keeps the jar. What's for sale is in src/content/shop.js.
function Shop() {
    (0, usePageTitle_1.usePageTitle)("Shop", "Prints and more from Sean “Mook” DiMarco’s watercolor squares, on Redbubble.");
    const [pick, setPick] = (0, react_1.useState)(0);
    const chosen = shop_1.PRINTS[pick];
    return __R.createElement("div", { className: "shop" },
        __R.createElement("header", { className: "town shop-front" },
            __R.createElement("div", { className: "wrap shop-row" },
                __R.createElement("div", { className: "town-words" },
                    __R.createElement("h1", null,
                        __R.createElement(PageTitle_1.default, { text: "The Shop", act: "tag" })),
                    __R.createElement("p", null, "Mook\u2019s paintings, on prints, pillows, phone cases and more. Redbubble makes each one when you order it."),
                    __R.createElement("div", { className: "actions" },
                        __R.createElement("a", { className: "button", href: shop_1.REDBUBBLE.url, target: "_blank", rel: "noreferrer" }, "See the whole shop")),
                    __R.createElement("p", { className: "whisper" }, "Can\u2019t choose? Ask Tortimer.")),
                __R.createElement("div", { className: "counter-stage" },
                    __R.createElement(Actor_1.default, { who: "tortimer", label: "Tortimer, who keeps the shop. Ask him to pick a painting", onSay: () => setPick(i => (i + 1) % shop_1.PRINTS.length) })),
                __R.createElement("div", { className: "easel", key: chosen.id },
                    __R.createElement("a", { className: "frame", href: chosen.url, target: "_blank", rel: "noreferrer", "aria-label": `${chosen.name}, on Redbubble` },
                        __R.createElement("img", { src: chosen.image, alt: "", width: "480", height: "600" })),
                    __R.createElement("p", { "aria-live": "polite" },
                        __R.createElement("b", null, chosen.name),
                        __R.createElement("a", { className: "text-link", href: chosen.url, target: "_blank", rel: "noreferrer" }, "Take it home")))),
            __R.createElement("div", { className: "counter", "aria-hidden": "true" })),
        __R.createElement("section", { className: "wrap shop-wall", "aria-labelledby": "wall-title" },
            __R.createElement("h2", { id: "wall-title" },
                __R.createElement(HaloLettering_1.default, { text: "Paintings", cap: 60 })),
            __R.createElement("p", { className: "band-line" }, "Tap one to see everything it comes on."),
            __R.createElement(Wall, { pieces: shop_1.PRINTS },
                __R.createElement("li", { className: "wall-more" },
                    __R.createElement("a", { href: shop_1.REDBUBBLE.url, target: "_blank", rel: "noreferrer" },
                        __R.createElement(HaloLettering_1.default, { text: "See them all", cap: 44 }),
                        __R.createElement("span", null,
                            shop_1.PRINTS.length + shop_1.PATTERNS.length,
                            " designs on Redbubble"))))),
        __R.createElement("section", { className: "wrap shop-wall", "aria-labelledby": "patterns-title" },
            __R.createElement("h2", { id: "patterns-title" },
                __R.createElement(HaloLettering_1.default, { text: "Patterns", cap: 60 })),
            __R.createElement("p", { className: "band-line" }, "These come from a pattern generator built out of those paintings."),
            __R.createElement(Wall, { pieces: shop_1.PATTERNS, className: "wall-small" })),
        shop_1.MORE_SHOPS.length > 0 && __R.createElement("section", { className: "wrap shop-wall", "aria-labelledby": "more-title" },
            __R.createElement("h2", { id: "more-title" },
                __R.createElement(HaloLettering_1.default, { text: "More places", cap: 60 })),
            __R.createElement("ul", { className: "wall" }, shop_1.MORE_SHOPS.map(p => __R.createElement("li", { key: p.url },
                __R.createElement("a", { href: p.url, target: "_blank", rel: "noreferrer" },
                    p.image && __R.createElement("span", { className: "frame" },
                        __R.createElement("img", { src: p.image, alt: "", loading: "lazy" })),
                    __R.createElement("b", null, p.name),
                    p.line))))),
        __R.createElement("section", { className: "band band-jar", "aria-labelledby": "jar-title" },
            __R.createElement("div", { className: "wrap jar-row" },
                __R.createElement(Actor_1.default, { who: "barbarossa", label: "Barbarossa, guarding the tip jar. Drop a square in" }),
                __R.createElement("div", null,
                    __R.createElement("h2", { id: "jar-title" },
                        __R.createElement(HaloLettering_1.default, { text: "The tip jar", cap: 72 })),
                    __R.createElement("p", null, "Barbarossa is minding this one. The real one is on Patreon."),
                    __R.createElement("p", null, shop_1.PATREON.paid || shop_1.PATREON.now),
                    __R.createElement("div", { className: "actions" },
                        __R.createElement("a", { className: "button button-yellow", href: shop_1.PATREON.url, target: "_blank", rel: "noreferrer" }, shop_1.PATREON.button))))));
}

},{"react":1,"../components/Actor":30,"../components/HaloLettering":10,"../components/PageTitle":43,"../content/shop":15,"../lib/usePageTitle":41}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Hire;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const Actor_1 = __importDefault(require("../components/Actor"));
const ContactLinks_1 = __importDefault(require("../components/ContactLinks"));
const PageTitle_1 = __importDefault(require("../components/PageTitle"));
const TownHead_1 = __importDefault(require("../components/TownHead"));
const episodes_1 = require("../content/episodes");
const shop_1 = require("../content/shop");
const usePageTitle_1 = require("../lib/usePageTitle");
const WORK = [
    { to: "/episodes", image: "/images/show/ep-room-for-everyone.jpg", title: "Mook and Mush", line: `The cartoon. ${episodes_1.episodes.length} uploads and counting.` },
    { to: "/films", image: "/images/films/long-division.jpg", title: "Long Division", line: "A ten-episode season." },
    { to: "/films", image: "/images/films/nothing-comes-after-nine.jpg", title: "Nothing Comes After Nine", line: "One story, and every number has its own way of being drawn." },
];
function Hire() {
    (0, usePageTitle_1.usePageTitle)("Work with Mook", "Sean “Mook” DiMarco is an animator and creative technologist. Need something animated? Write to him.");
    const [look, setLook] = (0, react_1.useState)("Marker"), { offer } = shop_1.HIRE;
    return __R.createElement("div", { className: "hire" },
        __R.createElement(TownHead_1.default, { className: "town-hire", title: __R.createElement(PageTitle_1.default, { text: "Work with Mook", act: "look" }), stage: __R.createElement(__R.Fragment, null,
                __R.createElement(Actor_1.default, { who: "looks", label: "Mook, walking. Draw him another way", onSay: setLook }),
                __R.createElement("p", { className: "stage-note", "aria-live": "polite" },
                    __R.createElement("b", null, look),
                    " Tap him for another look.")) },
            __R.createElement("p", { className: "town-lead" }, "Mook is an animator and creative technologist. Need something animated? Write to him."),
            __R.createElement(ContactLinks_1.default, null)),
        offer && __R.createElement("section", { className: "wrap offer", "aria-labelledby": "offer-title" },
            __R.createElement("h2", { id: "offer-title" }, offer.title),
            __R.createElement("ul", null, offer.points.map(([a, b]) => __R.createElement("li", { key: a },
                __R.createElement("b", null, a),
                b))),
            __R.createElement("p", null, offer.note)),
        __R.createElement("section", { className: "wrap hire-work", "aria-labelledby": "work-title" },
            __R.createElement("h2", { id: "work-title" }, "What he\u2019s made"),
            __R.createElement("p", { className: "band-line" }, "He produces, Claude is the production team, and all of it is made in GeoV Studio, the animation tool he built."),
            __R.createElement("div", { className: "hire-grid" }, WORK.map(item => __R.createElement(react_router_dom_1.Link, { key: item.title, to: item.to },
                __R.createElement("img", { src: item.image, alt: "", width: "1280", height: "720", loading: "lazy" }),
                __R.createElement("h3", null, item.title),
                __R.createElement("p", null, item.line)))),
            __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/breakdowns" }, "See how it gets made")));
}

},{"react":1,"react-router-dom":8,"../components/Actor":30,"../components/ContactLinks":35,"../components/PageTitle":43,"../components/TownHead":44,"../content/episodes":26,"../content/shop":15,"../lib/usePageTitle":41}],
[function(module,exports,require){const __R=require("react");
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = NotFound;
const react_router_dom_1 = require("react-router-dom");
const Actor_1 = __importDefault(require("../components/Actor"));
const PageTitle_1 = __importDefault(require("../components/PageTitle"));
const usePageTitle_1 = require("../lib/usePageTitle");
function NotFound() {
    (0, usePageTitle_1.usePageTitle)("Page not found");
    return __R.createElement("div", { className: "lost" },
        __R.createElement("div", { className: "wrap" },
            __R.createElement("h1", null,
                __R.createElement(PageTitle_1.default, { text: "Lost", act: "fall", most: 170 })),
            __R.createElement("p", null, "There\u2019s no page here. Otis is looking for it."),
            __R.createElement("div", { className: "actions" },
                __R.createElement(react_router_dom_1.Link, { className: "button", to: "/" }, "Go home"),
                __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/episodes" }, "Episodes"),
                __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/films" }, "Films"),
                __R.createElement(react_router_dom_1.Link, { className: "text-link", to: "/shop" }, "Shop"))),
        __R.createElement(Actor_1.default, { who: "otis", label: "Otis, sniffing around for the page. Call him" }));
}

},{"react":1,"react-router-dom":8,"../components/Actor":30,"../components/PageTitle":43,"../lib/usePageTitle":41}]],C={};const run=i=>{if(C[i])return C[i].exports;const m=C[i]={exports:{}};M[i][0](m,m.exports,r=>run(M[i][1][r]));return m.exports};run(0)})();