
function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const $7196f8f461296504$var$t = globalThis, $7196f8f461296504$export$b4d10f6001c083c2 = $7196f8f461296504$var$t.ShadowRoot && (void 0 === $7196f8f461296504$var$t.ShadyCSS || $7196f8f461296504$var$t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, $7196f8f461296504$var$s = Symbol(), $7196f8f461296504$var$o = new WeakMap;
class $7196f8f461296504$export$505d1e8739bad805 {
    constructor(t, e, o){
        if (this._$cssResult$ = !0, o !== $7196f8f461296504$var$s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
        this.cssText = t, this.t = e;
    }
    get styleSheet() {
        let t = this.o;
        const s = this.t;
        if ($7196f8f461296504$export$b4d10f6001c083c2 && void 0 === t) {
            const e = void 0 !== s && 1 === s.length;
            e && (t = $7196f8f461296504$var$o.get(s)), void 0 === t && ((this.o = t = new CSSStyleSheet).replaceSync(this.cssText), e && $7196f8f461296504$var$o.set(s, t));
        }
        return t;
    }
    toString() {
        return this.cssText;
    }
}
const $7196f8f461296504$export$8d80f9cac07cdb3 = (t)=>new $7196f8f461296504$export$505d1e8739bad805("string" == typeof t ? t : t + "", void 0, $7196f8f461296504$var$s), $7196f8f461296504$export$dbf350e5966cf602 = (t, ...e)=>{
    const o = 1 === t.length ? t[0] : e.reduce((e, s, o)=>e + ((t)=>{
            if (!0 === t._$cssResult$) return t.cssText;
            if ("number" == typeof t) return t;
            throw Error("Value passed to 'css' function must be a 'css' function result: " + t + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
        })(s) + t[o + 1], t[0]);
    return new $7196f8f461296504$export$505d1e8739bad805(o, t, $7196f8f461296504$var$s);
}, $7196f8f461296504$export$2ca4a66ec4cecb90 = (s, o)=>{
    if ($7196f8f461296504$export$b4d10f6001c083c2) s.adoptedStyleSheets = o.map((t)=>t instanceof CSSStyleSheet ? t : t.styleSheet);
    else for (const e of o){
        const o = document.createElement("style"), n = $7196f8f461296504$var$t.litNonce;
        void 0 !== n && o.setAttribute("nonce", n), o.textContent = e.cssText, s.appendChild(o);
    }
}, $7196f8f461296504$export$ee69dfd951e24778 = $7196f8f461296504$export$b4d10f6001c083c2 ? (t)=>t : (t)=>t instanceof CSSStyleSheet ? ((t)=>{
        let e = "";
        for (const s of t.cssRules)e += s.cssText;
        return $7196f8f461296504$export$8d80f9cac07cdb3(e);
    })(t) : t;


/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const { is: $0bc3f516c3a5af9a$var$i, defineProperty: $0bc3f516c3a5af9a$var$e, getOwnPropertyDescriptor: $0bc3f516c3a5af9a$var$h, getOwnPropertyNames: $0bc3f516c3a5af9a$var$r, getOwnPropertySymbols: $0bc3f516c3a5af9a$var$o, getPrototypeOf: $0bc3f516c3a5af9a$var$n } = Object, $0bc3f516c3a5af9a$var$a = globalThis, $0bc3f516c3a5af9a$var$c = $0bc3f516c3a5af9a$var$a.trustedTypes, $0bc3f516c3a5af9a$var$l = $0bc3f516c3a5af9a$var$c ? $0bc3f516c3a5af9a$var$c.emptyScript : "", $0bc3f516c3a5af9a$var$p = $0bc3f516c3a5af9a$var$a.reactiveElementPolyfillSupport, $0bc3f516c3a5af9a$var$d = (t, s)=>t, $0bc3f516c3a5af9a$export$7312b35fbf521afb = {
    toAttribute (t, s) {
        switch(s){
            case Boolean:
                t = t ? $0bc3f516c3a5af9a$var$l : null;
                break;
            case Object:
            case Array:
                t = null == t ? t : JSON.stringify(t);
        }
        return t;
    },
    fromAttribute (t, s) {
        let i = t;
        switch(s){
            case Boolean:
                i = null !== t;
                break;
            case Number:
                i = null === t ? null : Number(t);
                break;
            case Object:
            case Array:
                try {
                    i = JSON.parse(t);
                } catch (t) {
                    i = null;
                }
        }
        return i;
    }
}, $0bc3f516c3a5af9a$export$53a6892c50694894 = (t, s)=>!$0bc3f516c3a5af9a$var$i(t, s), $0bc3f516c3a5af9a$var$b = {
    attribute: !0,
    type: String,
    converter: $0bc3f516c3a5af9a$export$7312b35fbf521afb,
    reflect: !1,
    useDefault: !1,
    hasChanged: $0bc3f516c3a5af9a$export$53a6892c50694894
};
Symbol.metadata ??= Symbol("metadata"), $0bc3f516c3a5af9a$var$a.litPropertyMetadata ??= new WeakMap;
class $0bc3f516c3a5af9a$export$c7c07a37856565d extends HTMLElement {
    static addInitializer(t) {
        this._$Ei(), (this.l ??= []).push(t);
    }
    static get observedAttributes() {
        return this.finalize(), this._$Eh && [
            ...this._$Eh.keys()
        ];
    }
    static createProperty(t, s = $0bc3f516c3a5af9a$var$b) {
        if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
            const i = Symbol(), h = this.getPropertyDescriptor(t, i, s);
            void 0 !== h && $0bc3f516c3a5af9a$var$e(this.prototype, t, h);
        }
    }
    static getPropertyDescriptor(t, s, i) {
        const { get: e, set: r } = $0bc3f516c3a5af9a$var$h(this.prototype, t) ?? {
            get () {
                return this[s];
            },
            set (t) {
                this[s] = t;
            }
        };
        return {
            get: e,
            set (s) {
                const h = e?.call(this);
                r?.call(this, s), this.requestUpdate(t, h, i);
            },
            configurable: !0,
            enumerable: !0
        };
    }
    static getPropertyOptions(t) {
        return this.elementProperties.get(t) ?? $0bc3f516c3a5af9a$var$b;
    }
    static _$Ei() {
        if (this.hasOwnProperty($0bc3f516c3a5af9a$var$d("elementProperties"))) return;
        const t = $0bc3f516c3a5af9a$var$n(this);
        t.finalize(), void 0 !== t.l && (this.l = [
            ...t.l
        ]), this.elementProperties = new Map(t.elementProperties);
    }
    static finalize() {
        if (this.hasOwnProperty($0bc3f516c3a5af9a$var$d("finalized"))) return;
        if (this.finalized = !0, this._$Ei(), this.hasOwnProperty($0bc3f516c3a5af9a$var$d("properties"))) {
            const t = this.properties, s = [
                ...$0bc3f516c3a5af9a$var$r(t),
                ...$0bc3f516c3a5af9a$var$o(t)
            ];
            for (const i of s)this.createProperty(i, t[i]);
        }
        const t = this[Symbol.metadata];
        if (null !== t) {
            const s = litPropertyMetadata.get(t);
            if (void 0 !== s) for (const [t, i] of s)this.elementProperties.set(t, i);
        }
        this._$Eh = new Map;
        for (const [t, s] of this.elementProperties){
            const i = this._$Eu(t, s);
            void 0 !== i && this._$Eh.set(i, t);
        }
        this.elementStyles = this.finalizeStyles(this.styles);
    }
    static finalizeStyles(s) {
        const i = [];
        if (Array.isArray(s)) {
            const e = new Set(s.flat(1 / 0).reverse());
            for (const s of e)i.unshift((0, $7196f8f461296504$export$ee69dfd951e24778)(s));
        } else void 0 !== s && i.push((0, $7196f8f461296504$export$ee69dfd951e24778)(s));
        return i;
    }
    static _$Eu(t, s) {
        const i = s.attribute;
        return !1 === i ? void 0 : "string" == typeof i ? i : "string" == typeof t ? t.toLowerCase() : void 0;
    }
    constructor(){
        super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
    }
    _$Ev() {
        this._$ES = new Promise((t)=>this.enableUpdating = t), this._$AL = new Map, this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t)=>t(this));
    }
    addController(t) {
        (this._$EO ??= new Set).add(t), void 0 !== this.renderRoot && this.isConnected && t.hostConnected?.();
    }
    removeController(t) {
        this._$EO?.delete(t);
    }
    _$E_() {
        const t = new Map, s = this.constructor.elementProperties;
        for (const i of s.keys())this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
        t.size > 0 && (this._$Ep = t);
    }
    createRenderRoot() {
        const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
        return (0, $7196f8f461296504$export$2ca4a66ec4cecb90)(t, this.constructor.elementStyles), t;
    }
    connectedCallback() {
        this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t)=>t.hostConnected?.());
    }
    enableUpdating(t) {}
    disconnectedCallback() {
        this._$EO?.forEach((t)=>t.hostDisconnected?.());
    }
    attributeChangedCallback(t, s, i) {
        this._$AK(t, i);
    }
    _$ET(t, s) {
        const i = this.constructor.elementProperties.get(t), e = this.constructor._$Eu(t, i);
        if (void 0 !== e && !0 === i.reflect) {
            const h = (void 0 !== i.converter?.toAttribute ? i.converter : $0bc3f516c3a5af9a$export$7312b35fbf521afb).toAttribute(s, i.type);
            this._$Em = t, null == h ? this.removeAttribute(e) : this.setAttribute(e, h), this._$Em = null;
        }
    }
    _$AK(t, s) {
        const i = this.constructor, e = i._$Eh.get(t);
        if (void 0 !== e && this._$Em !== e) {
            const t = i.getPropertyOptions(e), h = "function" == typeof t.converter ? {
                fromAttribute: t.converter
            } : void 0 !== t.converter?.fromAttribute ? t.converter : $0bc3f516c3a5af9a$export$7312b35fbf521afb;
            this._$Em = e;
            const r = h.fromAttribute(s, t.type);
            this[e] = r ?? this._$Ej?.get(e) ?? r, this._$Em = null;
        }
    }
    requestUpdate(t, s, i) {
        if (void 0 !== t) {
            const e = this.constructor, h = this[t];
            if (i ??= e.getPropertyOptions(t), !((i.hasChanged ?? $0bc3f516c3a5af9a$export$53a6892c50694894)(h, s) || i.useDefault && i.reflect && h === this._$Ej?.get(t) && !this.hasAttribute(e._$Eu(t, i)))) return;
            this.C(t, s, i);
        }
        !1 === this.isUpdatePending && (this._$ES = this._$EP());
    }
    C(t, s, { useDefault: i, reflect: e, wrapped: h }, r) {
        i && !(this._$Ej ??= new Map).has(t) && (this._$Ej.set(t, r ?? s ?? this[t]), !0 !== h || void 0 !== r) || (this._$AL.has(t) || (this.hasUpdated || i || (s = void 0), this._$AL.set(t, s)), !0 === e && this._$Em !== t && (this._$Eq ??= new Set).add(t));
    }
    async _$EP() {
        this.isUpdatePending = !0;
        try {
            await this._$ES;
        } catch (t) {
            Promise.reject(t);
        }
        const t = this.scheduleUpdate();
        return null != t && await t, !this.isUpdatePending;
    }
    scheduleUpdate() {
        return this.performUpdate();
    }
    performUpdate() {
        if (!this.isUpdatePending) return;
        if (!this.hasUpdated) {
            if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
                for (const [t, s] of this._$Ep)this[t] = s;
                this._$Ep = void 0;
            }
            const t = this.constructor.elementProperties;
            if (t.size > 0) for (const [s, i] of t){
                const { wrapped: t } = i, e = this[s];
                !0 !== t || this._$AL.has(s) || void 0 === e || this.C(s, void 0, i, e);
            }
        }
        let t = !1;
        const s = this._$AL;
        try {
            t = this.shouldUpdate(s), t ? (this.willUpdate(s), this._$EO?.forEach((t)=>t.hostUpdate?.()), this.update(s)) : this._$EM();
        } catch (s) {
            throw t = !1, this._$EM(), s;
        }
        t && this._$AE(s);
    }
    willUpdate(t) {}
    _$AE(t) {
        this._$EO?.forEach((t)=>t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
    }
    _$EM() {
        this._$AL = new Map, this.isUpdatePending = !1;
    }
    get updateComplete() {
        return this.getUpdateComplete();
    }
    getUpdateComplete() {
        return this._$ES;
    }
    shouldUpdate(t) {
        return !0;
    }
    update(t) {
        this._$Eq &&= this._$Eq.forEach((t)=>this._$ET(t, this[t])), this._$EM();
    }
    updated(t) {}
    firstUpdated(t) {}
}
$0bc3f516c3a5af9a$export$c7c07a37856565d.elementStyles = [], $0bc3f516c3a5af9a$export$c7c07a37856565d.shadowRootOptions = {
    mode: "open"
}, $0bc3f516c3a5af9a$export$c7c07a37856565d[$0bc3f516c3a5af9a$var$d("elementProperties")] = new Map, $0bc3f516c3a5af9a$export$c7c07a37856565d[$0bc3f516c3a5af9a$var$d("finalized")] = new Map, $0bc3f516c3a5af9a$var$p?.({
    ReactiveElement: $0bc3f516c3a5af9a$export$c7c07a37856565d
}), ($0bc3f516c3a5af9a$var$a.reactiveElementVersions ??= []).push("2.1.1");


/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const $31da526ed6c1a4b9$var$t = globalThis, $31da526ed6c1a4b9$var$i = $31da526ed6c1a4b9$var$t.trustedTypes, $31da526ed6c1a4b9$var$s = $31da526ed6c1a4b9$var$i ? $31da526ed6c1a4b9$var$i.createPolicy("lit-html", {
    createHTML: (t)=>t
}) : void 0, $31da526ed6c1a4b9$var$e = "$lit$", $31da526ed6c1a4b9$var$h = `lit$${Math.random().toFixed(9).slice(2)}$`, $31da526ed6c1a4b9$var$o = "?" + $31da526ed6c1a4b9$var$h, $31da526ed6c1a4b9$var$n = `<${$31da526ed6c1a4b9$var$o}>`, $31da526ed6c1a4b9$var$r = document, $31da526ed6c1a4b9$var$l = ()=>$31da526ed6c1a4b9$var$r.createComment(""), $31da526ed6c1a4b9$var$c = (t)=>null === t || "object" != typeof t && "function" != typeof t, $31da526ed6c1a4b9$var$a = Array.isArray, $31da526ed6c1a4b9$var$u = (t)=>$31da526ed6c1a4b9$var$a(t) || "function" == typeof t?.[Symbol.iterator], $31da526ed6c1a4b9$var$d = "[ \t\n\f\r]", $31da526ed6c1a4b9$var$f = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, $31da526ed6c1a4b9$var$v = /-->/g, $31da526ed6c1a4b9$var$_ = />/g, $31da526ed6c1a4b9$var$m = RegExp(`>|${$31da526ed6c1a4b9$var$d}(?:([^\\s"'>=/]+)(${$31da526ed6c1a4b9$var$d}*=${$31da526ed6c1a4b9$var$d}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), $31da526ed6c1a4b9$var$p = /'/g, $31da526ed6c1a4b9$var$g = /"/g, $31da526ed6c1a4b9$var$$ = /^(?:script|style|textarea|title)$/i, $31da526ed6c1a4b9$var$y = (t)=>(i, ...s)=>({
            _$litType$: t,
            strings: i,
            values: s
        }), $31da526ed6c1a4b9$export$c0bb0b647f701bb5 = $31da526ed6c1a4b9$var$y(1), $31da526ed6c1a4b9$export$7ed1367e7fa1ad68 = $31da526ed6c1a4b9$var$y(2), $31da526ed6c1a4b9$export$47d5b44d225be5b4 = $31da526ed6c1a4b9$var$y(3), $31da526ed6c1a4b9$export$9c068ae9cc5db4e8 = Symbol.for("lit-noChange"), $31da526ed6c1a4b9$export$45b790e32b2810ee = Symbol.for("lit-nothing"), $31da526ed6c1a4b9$var$A = new WeakMap, $31da526ed6c1a4b9$var$C = $31da526ed6c1a4b9$var$r.createTreeWalker($31da526ed6c1a4b9$var$r, 129);
function $31da526ed6c1a4b9$var$P(t, i) {
    if (!$31da526ed6c1a4b9$var$a(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== $31da526ed6c1a4b9$var$s ? $31da526ed6c1a4b9$var$s.createHTML(i) : i;
}
const $31da526ed6c1a4b9$var$V = (t, i)=>{
    const s = t.length - 1, o = [];
    let r, l = 2 === i ? "<svg>" : 3 === i ? "<math>" : "", c = $31da526ed6c1a4b9$var$f;
    for(let i = 0; i < s; i++){
        const s = t[i];
        let a, u, d = -1, y = 0;
        for(; y < s.length && (c.lastIndex = y, u = c.exec(s), null !== u);)y = c.lastIndex, c === $31da526ed6c1a4b9$var$f ? "!--" === u[1] ? c = $31da526ed6c1a4b9$var$v : void 0 !== u[1] ? c = $31da526ed6c1a4b9$var$_ : void 0 !== u[2] ? ($31da526ed6c1a4b9$var$$.test(u[2]) && (r = RegExp("</" + u[2], "g")), c = $31da526ed6c1a4b9$var$m) : void 0 !== u[3] && (c = $31da526ed6c1a4b9$var$m) : c === $31da526ed6c1a4b9$var$m ? ">" === u[0] ? (c = r ?? $31da526ed6c1a4b9$var$f, d = -1) : void 0 === u[1] ? d = -2 : (d = c.lastIndex - u[2].length, a = u[1], c = void 0 === u[3] ? $31da526ed6c1a4b9$var$m : '"' === u[3] ? $31da526ed6c1a4b9$var$g : $31da526ed6c1a4b9$var$p) : c === $31da526ed6c1a4b9$var$g || c === $31da526ed6c1a4b9$var$p ? c = $31da526ed6c1a4b9$var$m : c === $31da526ed6c1a4b9$var$v || c === $31da526ed6c1a4b9$var$_ ? c = $31da526ed6c1a4b9$var$f : (c = $31da526ed6c1a4b9$var$m, r = void 0);
        const x = c === $31da526ed6c1a4b9$var$m && t[i + 1].startsWith("/>") ? " " : "";
        l += c === $31da526ed6c1a4b9$var$f ? s + $31da526ed6c1a4b9$var$n : d >= 0 ? (o.push(a), s.slice(0, d) + $31da526ed6c1a4b9$var$e + s.slice(d) + $31da526ed6c1a4b9$var$h + x) : s + $31da526ed6c1a4b9$var$h + (-2 === d ? i : x);
    }
    return [
        $31da526ed6c1a4b9$var$P(t, l + (t[s] || "<?>") + (2 === i ? "</svg>" : 3 === i ? "</math>" : "")),
        o
    ];
};
class $31da526ed6c1a4b9$var$N {
    constructor({ strings: t, _$litType$: s }, n){
        let r;
        this.parts = [];
        let c = 0, a = 0;
        const u = t.length - 1, d = this.parts, [f, v] = $31da526ed6c1a4b9$var$V(t, s);
        if (this.el = $31da526ed6c1a4b9$var$N.createElement(f, n), $31da526ed6c1a4b9$var$C.currentNode = this.el.content, 2 === s || 3 === s) {
            const t = this.el.content.firstChild;
            t.replaceWith(...t.childNodes);
        }
        for(; null !== (r = $31da526ed6c1a4b9$var$C.nextNode()) && d.length < u;){
            if (1 === r.nodeType) {
                if (r.hasAttributes()) for (const t of r.getAttributeNames())if (t.endsWith($31da526ed6c1a4b9$var$e)) {
                    const i = v[a++], s = r.getAttribute(t).split($31da526ed6c1a4b9$var$h), e = /([.?@])?(.*)/.exec(i);
                    d.push({
                        type: 1,
                        index: c,
                        name: e[2],
                        strings: s,
                        ctor: "." === e[1] ? $31da526ed6c1a4b9$var$H : "?" === e[1] ? $31da526ed6c1a4b9$var$I : "@" === e[1] ? $31da526ed6c1a4b9$var$L : $31da526ed6c1a4b9$var$k
                    }), r.removeAttribute(t);
                } else t.startsWith($31da526ed6c1a4b9$var$h) && (d.push({
                    type: 6,
                    index: c
                }), r.removeAttribute(t));
                if ($31da526ed6c1a4b9$var$$.test(r.tagName)) {
                    const t = r.textContent.split($31da526ed6c1a4b9$var$h), s = t.length - 1;
                    if (s > 0) {
                        r.textContent = $31da526ed6c1a4b9$var$i ? $31da526ed6c1a4b9$var$i.emptyScript : "";
                        for(let i = 0; i < s; i++)r.append(t[i], $31da526ed6c1a4b9$var$l()), $31da526ed6c1a4b9$var$C.nextNode(), d.push({
                            type: 2,
                            index: ++c
                        });
                        r.append(t[s], $31da526ed6c1a4b9$var$l());
                    }
                }
            } else if (8 === r.nodeType) {
                if (r.data === $31da526ed6c1a4b9$var$o) d.push({
                    type: 2,
                    index: c
                });
                else {
                    let t = -1;
                    for(; -1 !== (t = r.data.indexOf($31da526ed6c1a4b9$var$h, t + 1));)d.push({
                        type: 7,
                        index: c
                    }), t += $31da526ed6c1a4b9$var$h.length - 1;
                }
            }
            c++;
        }
    }
    static createElement(t, i) {
        const s = $31da526ed6c1a4b9$var$r.createElement("template");
        return s.innerHTML = t, s;
    }
}
function $31da526ed6c1a4b9$var$S(t, i, s = t, e) {
    if (i === $31da526ed6c1a4b9$export$9c068ae9cc5db4e8) return i;
    let h = void 0 !== e ? s._$Co?.[e] : s._$Cl;
    const o = $31da526ed6c1a4b9$var$c(i) ? void 0 : i._$litDirective$;
    return h?.constructor !== o && (h?._$AO?.(!1), void 0 === o ? h = void 0 : (h = new o(t), h._$AT(t, s, e)), void 0 !== e ? (s._$Co ??= [])[e] = h : s._$Cl = h), void 0 !== h && (i = $31da526ed6c1a4b9$var$S(t, h._$AS(t, i.values), h, e)), i;
}
class $31da526ed6c1a4b9$var$M {
    constructor(t, i){
        this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
    }
    get parentNode() {
        return this._$AM.parentNode;
    }
    get _$AU() {
        return this._$AM._$AU;
    }
    u(t) {
        const { el: { content: i }, parts: s } = this._$AD, e = (t?.creationScope ?? $31da526ed6c1a4b9$var$r).importNode(i, !0);
        $31da526ed6c1a4b9$var$C.currentNode = e;
        let h = $31da526ed6c1a4b9$var$C.nextNode(), o = 0, n = 0, l = s[0];
        for(; void 0 !== l;){
            if (o === l.index) {
                let i;
                2 === l.type ? i = new $31da526ed6c1a4b9$var$R(h, h.nextSibling, this, t) : 1 === l.type ? i = new l.ctor(h, l.name, l.strings, this, t) : 6 === l.type && (i = new $31da526ed6c1a4b9$var$z(h, this, t)), this._$AV.push(i), l = s[++n];
            }
            o !== l?.index && (h = $31da526ed6c1a4b9$var$C.nextNode(), o++);
        }
        return $31da526ed6c1a4b9$var$C.currentNode = $31da526ed6c1a4b9$var$r, e;
    }
    p(t) {
        let i = 0;
        for (const s of this._$AV)void 0 !== s && (void 0 !== s.strings ? (s._$AI(t, s, i), i += s.strings.length - 2) : s._$AI(t[i])), i++;
    }
}
class $31da526ed6c1a4b9$var$R {
    get _$AU() {
        return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t, i, s, e){
        this.type = 2, this._$AH = $31da526ed6c1a4b9$export$45b790e32b2810ee, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = s, this.options = e, this._$Cv = e?.isConnected ?? !0;
    }
    get parentNode() {
        let t = this._$AA.parentNode;
        const i = this._$AM;
        return void 0 !== i && 11 === t?.nodeType && (t = i.parentNode), t;
    }
    get startNode() {
        return this._$AA;
    }
    get endNode() {
        return this._$AB;
    }
    _$AI(t, i = this) {
        t = $31da526ed6c1a4b9$var$S(this, t, i), $31da526ed6c1a4b9$var$c(t) ? t === $31da526ed6c1a4b9$export$45b790e32b2810ee || null == t || "" === t ? (this._$AH !== $31da526ed6c1a4b9$export$45b790e32b2810ee && this._$AR(), this._$AH = $31da526ed6c1a4b9$export$45b790e32b2810ee) : t !== this._$AH && t !== $31da526ed6c1a4b9$export$9c068ae9cc5db4e8 && this._(t) : void 0 !== t._$litType$ ? this.$(t) : void 0 !== t.nodeType ? this.T(t) : $31da526ed6c1a4b9$var$u(t) ? this.k(t) : this._(t);
    }
    O(t) {
        return this._$AA.parentNode.insertBefore(t, this._$AB);
    }
    T(t) {
        this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
    }
    _(t) {
        this._$AH !== $31da526ed6c1a4b9$export$45b790e32b2810ee && $31da526ed6c1a4b9$var$c(this._$AH) ? this._$AA.nextSibling.data = t : this.T($31da526ed6c1a4b9$var$r.createTextNode(t)), this._$AH = t;
    }
    $(t) {
        const { values: i, _$litType$: s } = t, e = "number" == typeof s ? this._$AC(t) : (void 0 === s.el && (s.el = $31da526ed6c1a4b9$var$N.createElement($31da526ed6c1a4b9$var$P(s.h, s.h[0]), this.options)), s);
        if (this._$AH?._$AD === e) this._$AH.p(i);
        else {
            const t = new $31da526ed6c1a4b9$var$M(e, this), s = t.u(this.options);
            t.p(i), this.T(s), this._$AH = t;
        }
    }
    _$AC(t) {
        let i = $31da526ed6c1a4b9$var$A.get(t.strings);
        return void 0 === i && $31da526ed6c1a4b9$var$A.set(t.strings, i = new $31da526ed6c1a4b9$var$N(t)), i;
    }
    k(t) {
        $31da526ed6c1a4b9$var$a(this._$AH) || (this._$AH = [], this._$AR());
        const i = this._$AH;
        let s, e = 0;
        for (const h of t)e === i.length ? i.push(s = new $31da526ed6c1a4b9$var$R(this.O($31da526ed6c1a4b9$var$l()), this.O($31da526ed6c1a4b9$var$l()), this, this.options)) : s = i[e], s._$AI(h), e++;
        e < i.length && (this._$AR(s && s._$AB.nextSibling, e), i.length = e);
    }
    _$AR(t = this._$AA.nextSibling, i) {
        for(this._$AP?.(!1, !0, i); t !== this._$AB;){
            const i = t.nextSibling;
            t.remove(), t = i;
        }
    }
    setConnected(t) {
        void 0 === this._$AM && (this._$Cv = t, this._$AP?.(t));
    }
}
class $31da526ed6c1a4b9$var$k {
    get tagName() {
        return this.element.tagName;
    }
    get _$AU() {
        return this._$AM._$AU;
    }
    constructor(t, i, s, e, h){
        this.type = 1, this._$AH = $31da526ed6c1a4b9$export$45b790e32b2810ee, this._$AN = void 0, this.element = t, this.name = i, this._$AM = e, this.options = h, s.length > 2 || "" !== s[0] || "" !== s[1] ? (this._$AH = Array(s.length - 1).fill(new String), this.strings = s) : this._$AH = $31da526ed6c1a4b9$export$45b790e32b2810ee;
    }
    _$AI(t, i = this, s, e) {
        const h = this.strings;
        let o = !1;
        if (void 0 === h) t = $31da526ed6c1a4b9$var$S(this, t, i, 0), o = !$31da526ed6c1a4b9$var$c(t) || t !== this._$AH && t !== $31da526ed6c1a4b9$export$9c068ae9cc5db4e8, o && (this._$AH = t);
        else {
            const e = t;
            let n, r;
            for(t = h[0], n = 0; n < h.length - 1; n++)r = $31da526ed6c1a4b9$var$S(this, e[s + n], i, n), r === $31da526ed6c1a4b9$export$9c068ae9cc5db4e8 && (r = this._$AH[n]), o ||= !$31da526ed6c1a4b9$var$c(r) || r !== this._$AH[n], r === $31da526ed6c1a4b9$export$45b790e32b2810ee ? t = $31da526ed6c1a4b9$export$45b790e32b2810ee : t !== $31da526ed6c1a4b9$export$45b790e32b2810ee && (t += (r ?? "") + h[n + 1]), this._$AH[n] = r;
        }
        o && !e && this.j(t);
    }
    j(t) {
        t === $31da526ed6c1a4b9$export$45b790e32b2810ee ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
    }
}
class $31da526ed6c1a4b9$var$H extends $31da526ed6c1a4b9$var$k {
    constructor(){
        super(...arguments), this.type = 3;
    }
    j(t) {
        this.element[this.name] = t === $31da526ed6c1a4b9$export$45b790e32b2810ee ? void 0 : t;
    }
}
class $31da526ed6c1a4b9$var$I extends $31da526ed6c1a4b9$var$k {
    constructor(){
        super(...arguments), this.type = 4;
    }
    j(t) {
        this.element.toggleAttribute(this.name, !!t && t !== $31da526ed6c1a4b9$export$45b790e32b2810ee);
    }
}
class $31da526ed6c1a4b9$var$L extends $31da526ed6c1a4b9$var$k {
    constructor(t, i, s, e, h){
        super(t, i, s, e, h), this.type = 5;
    }
    _$AI(t, i = this) {
        if ((t = $31da526ed6c1a4b9$var$S(this, t, i, 0) ?? $31da526ed6c1a4b9$export$45b790e32b2810ee) === $31da526ed6c1a4b9$export$9c068ae9cc5db4e8) return;
        const s = this._$AH, e = t === $31da526ed6c1a4b9$export$45b790e32b2810ee && s !== $31da526ed6c1a4b9$export$45b790e32b2810ee || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, h = t !== $31da526ed6c1a4b9$export$45b790e32b2810ee && (s === $31da526ed6c1a4b9$export$45b790e32b2810ee || e);
        e && this.element.removeEventListener(this.name, this, s), h && this.element.addEventListener(this.name, this, t), this._$AH = t;
    }
    handleEvent(t) {
        "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
    }
}
class $31da526ed6c1a4b9$var$z {
    constructor(t, i, s){
        this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
    }
    get _$AU() {
        return this._$AM._$AU;
    }
    _$AI(t) {
        $31da526ed6c1a4b9$var$S(this, t);
    }
}
const $31da526ed6c1a4b9$export$8613d1ca9052b22e = {
    M: $31da526ed6c1a4b9$var$e,
    P: $31da526ed6c1a4b9$var$h,
    A: $31da526ed6c1a4b9$var$o,
    C: 1,
    L: $31da526ed6c1a4b9$var$V,
    R: $31da526ed6c1a4b9$var$M,
    D: $31da526ed6c1a4b9$var$u,
    V: $31da526ed6c1a4b9$var$S,
    I: $31da526ed6c1a4b9$var$R,
    H: $31da526ed6c1a4b9$var$k,
    N: $31da526ed6c1a4b9$var$I,
    U: $31da526ed6c1a4b9$var$L,
    B: $31da526ed6c1a4b9$var$H,
    F: $31da526ed6c1a4b9$var$z
}, $31da526ed6c1a4b9$var$j = $31da526ed6c1a4b9$var$t.litHtmlPolyfillSupport;
$31da526ed6c1a4b9$var$j?.($31da526ed6c1a4b9$var$N, $31da526ed6c1a4b9$var$R), ($31da526ed6c1a4b9$var$t.litHtmlVersions ??= []).push("3.3.1");
const $31da526ed6c1a4b9$export$b3890eb0ae9dca99 = (t, i, s)=>{
    const e = s?.renderBefore ?? i;
    let h = e._$litPart$;
    if (void 0 === h) {
        const t = s?.renderBefore ?? null;
        e._$litPart$ = h = new $31da526ed6c1a4b9$var$R(i.insertBefore($31da526ed6c1a4b9$var$l(), t), t, void 0, s ?? {});
    }
    return h._$AI(t), h;
};




/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const $e89bd179aac61174$var$s = globalThis;
class $e89bd179aac61174$export$3f2f9f5909897157 extends (0, $0bc3f516c3a5af9a$export$c7c07a37856565d) {
    constructor(){
        super(...arguments), this.renderOptions = {
            host: this
        }, this._$Do = void 0;
    }
    createRenderRoot() {
        const t = super.createRenderRoot();
        return this.renderOptions.renderBefore ??= t.firstChild, t;
    }
    update(t) {
        const r = this.render();
        this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = (0, $31da526ed6c1a4b9$export$b3890eb0ae9dca99)(r, this.renderRoot, this.renderOptions);
    }
    connectedCallback() {
        super.connectedCallback(), this._$Do?.setConnected(!0);
    }
    disconnectedCallback() {
        super.disconnectedCallback(), this._$Do?.setConnected(!1);
    }
    render() {
        return 0, $31da526ed6c1a4b9$export$9c068ae9cc5db4e8;
    }
}
$e89bd179aac61174$export$3f2f9f5909897157._$litElement$ = !0, $e89bd179aac61174$export$3f2f9f5909897157["finalized"] = !0, $e89bd179aac61174$var$s.litElementHydrateSupport?.({
    LitElement: $e89bd179aac61174$export$3f2f9f5909897157
});
const $e89bd179aac61174$var$o = $e89bd179aac61174$var$s.litElementPolyfillSupport;
$e89bd179aac61174$var$o?.({
    LitElement: $e89bd179aac61174$export$3f2f9f5909897157
});
const $e89bd179aac61174$export$f5c524615a7708d6 = {
    _$AK: (t, e, r)=>{
        t._$AK(e, r);
    },
    _$AL: (t)=>t._$AL
};
($e89bd179aac61174$var$s.litElementVersions ??= []).push("4.2.1");


/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const $3d8085f5a1b3f460$export$6acf61af03e62db = !1;





/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const $2d84707df8ef1d74$export$9ba3b3f20a85bfa = {
    ATTRIBUTE: 1,
    CHILD: 2,
    PROPERTY: 3,
    BOOLEAN_ATTRIBUTE: 4,
    EVENT: 5,
    ELEMENT: 6
}, $2d84707df8ef1d74$export$99b43ad1ed32e735 = (t)=>(...e)=>({
            _$litDirective$: t,
            values: e
        });
class $2d84707df8ef1d74$export$befdefbdce210f91 {
    constructor(t){}
    get _$AU() {
        return this._$AM._$AU;
    }
    _$AT(t, e, i) {
        this._$Ct = t, this._$AM = e, this._$Ci = i;
    }
    _$AS(t, e) {
        return this.update(t, e);
    }
    update(t, e) {
        return this.render(...e);
    }
}


/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const $b167b6509deb4460$export$56cc687933817664 = (0, $2d84707df8ef1d74$export$99b43ad1ed32e735)(class extends (0, $2d84707df8ef1d74$export$befdefbdce210f91) {
    constructor(t){
        if (super(t), t.type !== (0, $2d84707df8ef1d74$export$9ba3b3f20a85bfa).ATTRIBUTE || "class" !== t.name || t.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
    }
    render(t) {
        return " " + Object.keys(t).filter((s)=>t[s]).join(" ") + " ";
    }
    update(s, [i]) {
        if (void 0 === this.st) {
            this.st = new Set, void 0 !== s.strings && (this.nt = new Set(s.strings.join(" ").split(/\s/).filter((t)=>"" !== t)));
            for(const t in i)i[t] && !this.nt?.has(t) && this.st.add(t);
            return this.render(i);
        }
        const r = s.element.classList;
        for (const t of this.st)t in i || (r.remove(t), this.st.delete(t));
        for(const t in i){
            const s = !!i[t];
            s === this.st.has(t) || this.nt?.has(t) || (s ? (r.add(t), this.st.add(t)) : (r.remove(t), this.st.delete(t)));
        }
        return 0, $31da526ed6c1a4b9$export$9c068ae9cc5db4e8;
    }
});






const $84db147239ed44e7$var$OUTLINES = (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
    <!-- Outlines -->
    <path fill="none" stroke="var(--secondary-text-color, #9ca3af)" stroke-width="8" d="m 1962,3484 c 6,19 6,16 7,-7 1,-36 16,-64 42,-78 12,-6 94,-13 189,-16 160,-5 169,-4 181,15 12,19 14,18 55,-13 58,-44 218,-95 298,-95 28,0 36,-4 36,-18 0,-30 110,-154 157,-176 36,-17 42,-25 46,-60 6,-44 33,-86 64,-100 11,-5 27,-31 37,-59 18,-50 84,-132 114,-142 14,-4 17,-19 18,-72 1,-74 25,-156 55,-189 17,-18 18,-25 8,-53 -17,-47 -4,-147 26,-204 14,-28 25,-66 25,-88 0,-65 65,-175 120,-204 39,-20 77,-19 130,7 34,16 66,21 129,22 l 85,1 19,34 c 29,49 37,215 12,262 -13,26 -17,54 -16,116 3,93 -11,155 -43,198 -17,22 -24,49 -28,100 -7,93 -37,168 -96,241 -43,53 -49,67 -55,123 -12,115 -59,182 -148,210 -32,10 -38,18 -48,58 -17,68 -45,115 -90,156 -42,38 -109,62 -146,53 -19,-5 -25,1 -43,43 -27,65 -91,134 -155,166 -58,29 -84,31 -133,10 l -34,-14 -42,45 c -73,79 -152,107 -228,79 -25,-9 -53,-19 -63,-22 -12,-4 -35,11 -72,46 -30,29 -72,59 -92,68 -55,23 -138,20 -201,-7 -50,-22 -112,-78 -112,-102"/>
    <path fill="none" stroke="var(--secondary-text-color, #9ca3af)" stroke-width="8" d="m 1961,3822 c -5,5 -12,14 -20,24 -56,75 -189,122 -272,95 -44,-15 -72,-33 -125,-83 l -52,-49 -51,21 c -29,11 -66,20 -84,20 -50,0 -129,-42 -173,-93 -38,-43 -41,-44 -64,-31 -88,48 -247,-44 -296,-173 -16,-41 -19,-43 -58,-43 -58,-1 -116,-30 -159,-81 -31,-36 -51,-81 -72,-165 -2,-5 -23,-16 -46,-23 -83,-25 -129,-94 -145,-220 -6,-43 -17,-67 -54,-117 -57,-75 -89,-154 -97,-243 -4,-44 -14,-78 -29,-101 -33,-51 -48,-121 -41,-198 6,-56 3,-74 -15,-110 -18,-38 -20,-55 -15,-127 3,-46 12,-98 20,-116 23,-55 38,-62 115,-55 60,6 74,4 126,-20 69,-31 110,-27 159,16 44,38 91,133 92,185 0,22 11,60 25,85 27,52 40,183 21,218 -9,17 -8,23 5,30 25,14 64,136 64,201 0,56 2,60 38,87 51,39 68,61 89,114 10,25 34,61 54,80 32,31 59,88 59,128 0,6 10,12 21,12 27,0 146,119 165,166 11,27 20,34 42,34 15,0 71,11 125,25 96,24 170,57 197,90 12,14 15,14 32,-5 19,-20 27,-21 166,-15 222,9 229,11 250,85"/>
    <path fill="none" stroke="var(--secondary-text-color, #9ca3af)" stroke-width="8" d="M 1959,437 C 1946,436 1925,438 1905,442 c -28,5 -102,11 -165,13 -92,2 -123,6 -155,22 -49,25 -130,43 -194,43 -41,0 -50,4 -69,30 -40,53 -122,112 -153,108 -22,-2 -36,6 -63,35 -19,21 -47,40 -65,43 -21,5 -31,12 -30,23 6,66 -48,155 -110,181 -19,8 -31,20 -31,31 0,11 -26,49 -57,84 -32,36 -73,83 -92,105 -24,29 -43,42 -71,46 -36,6 -38,8 -43,54 -8,64 -41,141 -76,174 -27,26 -28,31 -23,96 4,54 1,75 -12,94 -9,14 -16,34 -16,45 0,11 -12,33 -26,50 -53,64 -210,79 -320,32 -61,-26 -97,-61 -119,-115 -20,-48 -15,-86 28,-181 22,-50 31,-90 34,-140 2,-38 13,-101 24,-139 18,-60 29,-78 78,-125 49,-47 59,-63 64,-100 7,-52 53,-144 109,-219 40,-54 116,-102 163,-102 16,0 26,-16 48,-73 36,-94 46,-106 109,-128 48,-16 54,-21 67,-61 19,-60 55,-104 95,-118 40,-13 114,1 162,31 l 31,19 7,-32 c 10,-51 63,-124 103,-143 31,-15 44,-16 87,-6 27,6 64,23 82,36 l 32,25 21,-33 C 1430,32 1524,12 1605,96 l 41,42 18,-33 c 32,-59 70,-87 123,-92 65,-6 106,21 138,90 14,28 25,62 25,75"/>
    <path fill="none" stroke="var(--secondary-text-color, #9ca3af)" stroke-width="8" d="m 1954,195 c 2,3 4,5 6,5 6,0 10,-10 10,-22 1,-33 33,-99 63,-127 34,-31 103,-39 146,-16 18,9 46,38 63,65 l 30,48 31,-35 c 80,-91 165,-77 254,40 l 21,27 53,-27 c 36,-19 68,-28 101,-28 41,0 52,5 83,35 20,20 46,61 58,92 22,52 24,55 42,41 32,-23 123,-45 155,-38 44,10 87,58 106,120 16,50 20,54 55,60 21,4 49,15 62,26 21,16 60,94 81,162 3,9 15,17 28,17 99,1 239,167 270,318 12,54 18,64 55,91 67,48 113,163 113,281 0,42 9,77 35,137 63,145 40,230 -79,288 -59,29 -181,42 -241,26 -66,-17 -114,-57 -115,-94 0,-10 -8,-32 -17,-50 -12,-22 -16,-53 -15,-100 2,-65 0,-71 -33,-109 -39,-46 -65,-114 -65,-170 0,-32 -3,-38 -20,-38 -41,0 -87,-28 -110,-66 -13,-22 -47,-62 -77,-91 -36,-35 -53,-60 -53,-77 0,-17 -7,-27 -22,-31 -56,-17 -133,-124 -126,-174 4,-26 1,-30 -25,-35 -16,-3 -46,-23 -65,-43 -24,-26 -42,-37 -58,-35 -34,5 -76,-21 -132,-83 -47,-51 -54,-55 -96,-55 -70,0 -146,-19 -203,-51 -30,-17 -55,-25 -58,-19 -3,6 -27,10 -53,10 -63,0 -223,-20 -242,-30"/>
`;
// The teeth of each quadrant.
const $84db147239ed44e7$var$TEETH4 = {
    upper_right: (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`
      <path class="zone" d="m 3816,2201 c 10,-49 -10,-185 -31,-217 -16,-25 -19,-26 -90,-19 -63,6 -79,4 -114,-14 -53,-27 -120,-28 -154,-1 -37,30 -87,122 -90,167 l -2,38 75,5 c 63,4 84,10 126,37 47,30 53,32 119,27 64,-5 72,-3 100,20 27,23 31,23 42,9 7,-9 16,-32 19,-52"/>
      <path class="zone" d="m 3767,2512 c 13,-33 18,-72 17,-131 -1,-84 -1,-84 -38,-118 -37,-34 -38,-34 -106,-27 -66,6 -70,5 -113,-26 -37,-26 -58,-33 -110,-37 -61,-5 -67,-4 -90,21 -30,32 -50,100 -50,171 0,59 14,85 45,85 10,0 57,16 104,35 55,23 100,35 132,35 59,0 114,15 144,39 29,24 41,15 65,-47"/>
      <path class="zone" d="m 3664,2829 c 33,-60 59,-163 52,-204 -11,-56 -42,-75 -152,-89 -59,-8 -116,-22 -141,-34 -22,-12 -60,-26 -83,-31 -38,-8 -45,-7 -65,14 -30,29 -55,113 -55,182 v 53 h 45 c 40,0 47,4 77,41 l 33,40 57,-6 c 86,-10 106,8 145,135 5,19 50,-33 87,-101"/>
      <path class="zone" d="m 3460,3210 c 74,-38 105,-110 98,-234 -5,-89 -33,-160 -67,-171 -11,-3 -37,-1 -58,4 -53,15 -50,16 -99,-34 -47,-49 -65,-53 -122,-29 -49,20 -90,60 -113,109 -25,55 -24,62 16,80 19,9 39,23 46,31 7,9 31,14 66,14 59,0 101,18 123,53 18,30 40,115 40,160 0,44 12,47 70,17"/>
      <path class="zone" d="m 3239,3470 c 113,-57 166,-229 117,-377 -25,-74 -52,-95 -134,-102 -48,-5 -76,-13 -96,-29 -51,-39 -97,-24 -127,41 -26,59 -24,68 25,119 59,62 87,138 93,253 2,50 6,96 8,103 6,19 71,14 114,-8"/>
      <path class="zone" d="m 2956,3694 c 68,-45 96,-77 127,-144 28,-62 29,-69 23,-153 -9,-121 -38,-207 -85,-257 -53,-56 -79,-54 -143,12 -27,28 -61,68 -74,88 -24,36 -25,39 -14,126 11,81 7,262 -6,306 -7,23 40,47 92,48 28,0 53,-8 80,-26"/>
      <path class="zone" d="m 2672,3794 c 23,-16 55,-46 72,-67 l 31,-39 v -183 c 0,-134 -3,-187 -13,-197 -17,-17 -182,21 -268,61 -96,45 -97,48 -84,248 7,92 13,168 13,169 89,40 106,44 155,41 38,-3 64,-12 94,-33"/>
      <path class="zone" d="m 2262,3918 c 21,-6 63,-34 93,-62 l 55,-51 -14,-193 c -8,-116 -19,-198 -26,-207 -10,-12 -38,-14 -164,-9 -167,6 -203,15 -217,53 -6,14 -13,93 -16,176 -5,132 -4,155 12,188 42,89 170,137 277,105"/>`,
    upper_left: (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`
      <path class="zone" d="m 177,2244 c 35,-24 44,-25 104,-20 57,6 69,4 92,-14 43,-34 93,-50 157,-50 h 60 v -32 c -1,-46 -58,-148 -99,-175 -42,-29 -78,-29 -142,-2 -40,18 -62,21 -115,16 -77,-6 -100,8 -114,68 -18,77 -8,235 14,235 3,0 22,-12 43,-26"/>
      <path class="zone" d="m 235,2556 c 27,-19 55,-26 120,-31 62,-5 101,-15 145,-36 33,-15 76,-31 96,-35 45,-8 58,-38 51,-117 -7,-83 -43,-149 -86,-160 -48,-12 -125,8 -177,45 -43,31 -45,31 -95,20 -45,-11 -57,-10 -88,5 -20,10 -41,29 -48,43 -16,32 -17,166 -1,211 11,33 37,79 44,79 2,0 19,-11 39,-24"/>
      <path class="zone" d="m 360,2893 c 5,-22 23,-55 39,-72 29,-31 31,-32 93,-25 l 63,6 33,-41 c 28,-35 38,-41 71,-41 33,0 40,-4 45,-26 12,-48 -26,-186 -59,-214 -20,-17 -71,-8 -143,25 -35,16 -82,28 -122,31 -85,7 -144,28 -160,59 -21,39 -8,143 27,213 31,62 96,150 100,135"/>
      <path class="zone" d="m 570,3050 c 25,-49 64,-70 131,-70 40,0 58,-5 81,-25 16,-14 38,-25 49,-25 16,0 19,-4 13,-22 -30,-99 -103,-167 -181,-170 -31,-1 -41,5 -69,38 -33,39 -34,39 -106,39 h -73 l -25,50 c -34,69 -36,208 -2,272 23,44 59,74 107,90 l 30,10 12,-74 c 7,-41 22,-91 33,-113"/>
      <path class="zone" d="m 800,3436 c 0,-134 34,-239 101,-311 38,-41 41,-49 36,-82 -8,-46 -36,-85 -70,-97 -20,-7 -34,-4 -71,21 -25,17 -43,33 -40,36 -29,-9 -45,-8 -81,6 -56,21 -81,69 -94,173 -7,61 -5,81 12,135 25,77 45,109 89,142 35,27 99,46 130,38 13,-3 17,-15 17,-56"/>
      <path class="zone" d="m 1104,3717 29,-13 v -221 c 0,-186 -2,-225 -16,-246 -31,-48 -115,-126 -143,-133 -24,-6 -33,-1 -69,38 -55,61 -76,128 -82,259 -5,99 -4,109 21,161 30,63 88,121 150,149 48,22 70,23 110,6"/>
      <path class="zone" d="m 1447,3812 c 61,-20 59,-12 69,-230 8,-163 7,-165 -78,-208 -67,-34 -245,-76 -268,-64 -25,14 -35,134 -23,276 8,99 13,116 37,149 49,64 139,110 191,98 11,-3 43,-12 72,-21"/>
      <path class="zone" d="m 1815,3919 c 25,-7 58,-29 89,-60 l 48,-48 -4,-173 c -2,-110 -8,-181 -16,-195 -18,-32 -67,-41 -230,-45 -111,-2 -145,0 -151,11 -9,13 -16,94 -27,291 l -7,115 47,43 c 26,24 61,50 79,57 39,17 118,19 172,4"/>`,
    lower_left: (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`
      <path class="zone" d="m 1795,439 c 60,-6 120,-15 133,-20 l 25,-10 -6,-107 C 1937,128 1904,51 1831,29 1757,7 1679,73 1649,184 c -16,59 -8,244 11,256 19,12 6,12 135,-1"/>
      <path class="zone" d="m 1476,495 c 43,-8 93,-25 113,-38 l 35,-24 2,-144 c 2,-129 0,-146 -18,-171 -23,-34 -67,-58 -103,-58 -64,0 -139,76 -162,163 -13,53 -18,268 -6,280 10,11 55,8 139,-8"/>
      <path class="zone" d="m 1237,611 c 77,-56 83,-70 76,-179 -3,-53 -1,-128 5,-166 13,-80 9,-89 -53,-117 -91,-42 -161,-10 -205,93 -20,47 -22,63 -16,144 8,115 27,180 65,222 38,41 74,42 128,3"/>
      <path class="zone" d="m 1053,715 c 18,-9 40,-27 51,-41 18,-25 18,-26 -2,-47 -36,-39 -62,-112 -71,-207 -6,-50 -16,-99 -23,-107 -21,-26 -90,-53 -135,-53 -33,0 -48,6 -71,30 -42,42 -66,119 -58,185 9,78 43,180 72,214 23,27 29,29 72,24 26,-3 63,0 82,5 48,14 48,14 83,-3"/>
      <path class="zone" d="m 761,934 c 28,-10 60,-13 87,-10 53,7 80,-9 122,-72 57,-86 34,-127 -70,-124 -30,0 -63,-1 -73,-4 -32,-10 -83,-134 -102,-248 -6,-38 -7,-38 -42,-33 -47,8 -61,22 -95,92 -23,49 -28,73 -28,134 0,111 18,197 48,233 42,50 81,58 153,32"/>
      <path class="zone" d="m 555,1201 c 114,-8 133,-16 171,-69 15,-20 49,-59 75,-87 80,-86 70,-132 -23,-99 -54,19 -128,18 -156,-2 -38,-26 -62,-88 -74,-194 L 536,650 h -29 c -62,0 -137,68 -200,181 -48,86 -60,141 -43,205 33,123 97,193 166,178 14,-3 70,-9 125,-13"/>
      <path class="zone" d="m 280,1454 c 33,-14 45,-14 70,-4 20,8 49,10 87,5 48,-6 63,-13 89,-41 34,-35 62,-105 66,-164 3,-35 3,-35 -37,-34 -22,1 -72,5 -111,9 l -71,8 -40,-36 c -37,-33 -56,-67 -83,-140 -9,-27 -10,-27 -39,-13 -64,34 -109,133 -118,261 -5,73 -3,83 17,109 25,31 72,55 107,56 13,0 41,-7 63,-16"/>
      <path class="zone" d="m 337,1759 c 72,-13 123,-47 123,-83 0,-12 6,-30 14,-41 20,-31 28,-73 20,-122 l -7,-45 -54,7 c -35,4 -65,2 -84,-5 -23,-10 -36,-10 -60,0 -66,28 -170,3 -198,-48 -7,-13 -15,-4 -36,43 -15,33 -29,76 -32,96 -14,98 63,176 197,199 25,4 47,8 49,9 2,0 33,-4 68,-10"/>`,
    lower_right: (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`
      <path class="zone" d="m 2256,446 c 17,-13 19,-27 19,-133 0,-116 -1,-119 -35,-182 -45,-82 -90,-110 -150,-92 -78,23 -110,95 -117,267 l -6,122 41,7 c 48,8 166,22 203,24 14,0 34,-5 45,-13"/>
      <path class="zone" d="m 2581,498 c 17,-31 6,-242 -14,-290 C 2517,90 2431,42 2353,90 c -62,37 -68,58 -64,209 2,104 6,140 18,153 20,23 88,48 154,58 93,13 107,12 120,-12"/>
      <path class="zone" d="m 2803,623 c 39,-42 56,-92 67,-200 13,-122 -2,-183 -59,-243 -32,-34 -44,-40 -80,-40 -43,0 -107,27 -130,53 -9,12 -10,33 -1,98 7,47 8,118 5,168 l -7,87 57,52 c 68,62 105,69 148,25"/>
      <path class="zone" d="m 3014,724 c 58,-1 73,-5 87,-23 26,-32 57,-121 70,-199 10,-60 9,-73 -11,-124 -36,-96 -93,-126 -181,-96 -76,25 -85,39 -92,130 -7,96 -28,169 -64,216 -24,31 -24,34 -8,58 21,33 73,56 105,47 14,-4 56,-8 94,-9"/>
      <path class="zone" d="m 3277,940 c 40,-24 58,-58 72,-141 18,-107 14,-171 -15,-245 -29,-71 -68,-107 -113,-102 -22,3 -26,11 -38,73 -15,73 -53,167 -80,197 -12,13 -30,17 -77,16 -90,-2 -106,5 -106,51 0,26 9,51 29,78 44,60 66,73 120,67 28,-4 61,0 86,10 55,20 84,19 122,-4"/>
      <path class="zone" d="m 3570,1201 c 40,-29 81,-120 87,-192 5,-60 2,-70 -36,-145 -65,-130 -143,-204 -215,-204 -27,0 -29,5 -41,124 -7,79 -40,153 -76,171 -37,19 -107,19 -154,0 -20,-9 -45,-13 -56,-10 -37,12 -20,56 50,126 25,25 57,61 70,79 32,43 75,60 158,61 37,1 82,5 98,9 40,11 85,4 115,-19"/>
      <path class="zone" d="m 3750,1758 c 63,-19 117,-64 135,-113 20,-52 16,-82 -22,-167 l -26,-59 -32,31 c -44,43 -100,55 -160,34 -36,-12 -53,-13 -80,-4 -19,6 -54,8 -83,4 -46,-6 -50,-5 -55,17 -12,42 -7,105 8,125 8,10 15,27 15,37 1,92 152,140 300,95"/>
      <path class="zone" d="m 3756,1464 c 57,-27 73,-59 69,-136 -7,-123 -52,-234 -108,-268 -40,-25 -47,-25 -47,-2 0,32 -50,120 -87,153 -36,31 -38,31 -107,24 -39,-4 -89,-8 -111,-9 l -40,-1 2,44 c 3,53 48,148 83,173 34,24 112,34 158,19 31,-10 43,-10 72,3 45,20 74,20 116,0"/>`
};
const $84db147239ed44e7$var$ToothSVG4 = (sectorClassData)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
<svg class="tooth-svg" viewBox="0 0 392 395" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(0,395) scale(0.1,-0.1)" fill="none" stroke="var(--divider-color, #d1d5db)" stroke-width="4">
    <g id="zone-ur" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.upper_right)}">
      ${$84db147239ed44e7$var$TEETH4.upper_right}
    </g>
    <g id="zone-ul" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.upper_left)}">
      ${$84db147239ed44e7$var$TEETH4.upper_left}
    </g>
    <g id="zone-ll" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.lower_left)}">
      ${$84db147239ed44e7$var$TEETH4.lower_left}
    </g>
    <g id="zone-lr" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.lower_right)}">
      ${$84db147239ed44e7$var$TEETH4.lower_right}
    </g>
    ${$84db147239ed44e7$var$OUTLINES}
  </g>
</svg>
`;
const $84db147239ed44e7$var$ToothSVG6 = (sectorClassData)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
<svg class="tooth-svg" viewBox="0 0 392 395" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(0,395) scale(0.1,-0.1)" fill="none" stroke="var(--divider-color, #d1d5db)" stroke-width="4">
    <g id="zone-ur" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.upper_right)}">
      <path class="zone" d="m 3816,2201 c 10,-49 -10,-185 -31,-217 -16,-25 -19,-26 -90,-19 -63,6 -79,4 -114,-14 -53,-27 -120,-28 -154,-1 -37,30 -87,122 -90,167 l -2,38 75,5 c 63,4 84,10 126,37 47,30 53,32 119,27 64,-5 72,-3 100,20 27,23 31,23 42,9 7,-9 16,-32 19,-52"/>
      <path class="zone" d="m 3767,2512 c 13,-33 18,-72 17,-131 -1,-84 -1,-84 -38,-118 -37,-34 -38,-34 -106,-27 -66,6 -70,5 -113,-26 -37,-26 -58,-33 -110,-37 -61,-5 -67,-4 -90,21 -30,32 -50,100 -50,171 0,59 14,85 45,85 10,0 57,16 104,35 55,23 100,35 132,35 59,0 114,15 144,39 29,24 41,15 65,-47"/>
      <path class="zone" d="m 3664,2829 c 33,-60 59,-163 52,-204 -11,-56 -42,-75 -152,-89 -59,-8 -116,-22 -141,-34 -22,-12 -60,-26 -83,-31 -38,-8 -45,-7 -65,14 -30,29 -55,113 -55,182 v 53 h 45 c 40,0 47,4 77,41 l 33,40 57,-6 c 86,-10 106,8 145,135 5,19 50,-33 87,-101"/>
      <path class="zone" d="m 3460,3210 c 74,-38 105,-110 98,-234 -5,-89 -33,-160 -67,-171 -11,-3 -37,-1 -58,4 -53,15 -50,16 -99,-34 -47,-49 -65,-53 -122,-29 -49,20 -90,60 -113,109 -25,55 -24,62 16,80 19,9 39,23 46,31 7,9 31,14 66,14 59,0 101,18 123,53 18,30 40,115 40,160 0,44 12,47 70,17"/>
      <path class="zone" d="m 3239,3470 c 113,-57 166,-229 117,-377 -25,-74 -52,-95 -134,-102 -48,-5 -76,-13 -96,-29 -51,-39 -97,-24 -127,41 -26,59 -24,68 25,119 59,62 87,138 93,253 2,50 6,96 8,103 6,19 71,14 114,-8"/>
    </g>
    <g id="zone-uf" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.upper_front)}">
      <path class="zone" d="m 2956,3694 c 68,-45 96,-77 127,-144 28,-62 29,-69 23,-153 -9,-121 -38,-207 -85,-257 -53,-56 -79,-54 -143,12 -27,28 -61,68 -74,88 -24,36 -25,39 -14,126 11,81 7,262 -6,306 -7,23 40,47 92,48 28,0 53,-8 80,-26"/>
      <path class="zone" d="m 2672,3794 c 23,-16 55,-46 72,-67 l 31,-39 v -183 c 0,-134 -3,-187 -13,-197 -17,-17 -182,21 -268,61 -96,45 -97,48 -84,248 7,92 13,168 13,169 89,40 106,44 155,41 38,-3 64,-12 94,-33"/>
      <path class="zone" d="m 2262,3918 c 21,-6 63,-34 93,-62 l 55,-51 -14,-193 c -8,-116 -19,-198 -26,-207 -10,-12 -38,-14 -164,-9 -167,6 -203,15 -217,53 -6,14 -13,93 -16,176 -5,132 -4,155 12,188 42,89 170,137 277,105"/>
      <path class="zone" d="m 1104,3717 29,-13 v -221 c 0,-186 -2,-225 -16,-246 -31,-48 -115,-126 -143,-133 -24,-6 -33,-1 -69,38 -55,61 -76,128 -82,259 -5,99 -4,109 21,161 30,63 88,121 150,149 48,22 70,23 110,6"/>
      <path class="zone" d="m 1447,3812 c 61,-20 59,-12 69,-230 8,-163 7,-165 -78,-208 -67,-34 -245,-76 -268,-64 -25,14 -35,134 -23,276 8,99 13,116 37,149 49,64 139,110 191,98 11,-3 43,-12 72,-21"/>
      <path class="zone" d="m 1815,3919 c 25,-7 58,-29 89,-60 l 48,-48 -4,-173 c -2,-110 -8,-181 -16,-195 -18,-32 -67,-41 -230,-45 -111,-2 -145,0 -151,11 -9,13 -16,94 -27,291 l -7,115 47,43 c 26,24 61,50 79,57 39,17 118,19 172,4"/>
    </g>
    <g id="zone-ul" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.upper_left)}">
      <path class="zone" d="m 177,2244 c 35,-24 44,-25 104,-20 57,6 69,4 92,-14 43,-34 93,-50 157,-50 h 60 v -32 c -1,-46 -58,-148 -99,-175 -42,-29 -78,-29 -142,-2 -40,18 -62,21 -115,16 -77,-6 -100,8 -114,68 -18,77 -8,235 14,235 3,0 22,-12 43,-26"/>
      <path class="zone" d="m 235,2556 c 27,-19 55,-26 120,-31 62,-5 101,-15 145,-36 33,-15 76,-31 96,-35 45,-8 58,-38 51,-117 -7,-83 -43,-149 -86,-160 -48,-12 -125,8 -177,45 -43,31 -45,31 -95,20 -45,-11 -57,-10 -88,5 -20,10 -41,29 -48,43 -16,32 -17,166 -1,211 11,33 37,79 44,79 2,0 19,-11 39,-24"/>
      <path class="zone" d="m 360,2893 c 5,-22 23,-55 39,-72 29,-31 31,-32 93,-25 l 63,6 33,-41 c 28,-35 38,-41 71,-41 33,0 40,-4 45,-26 12,-48 -26,-186 -59,-214 -20,-17 -71,-8 -143,25 -35,16 -82,28 -122,31 -85,7 -144,28 -160,59 -21,39 -8,143 27,213 31,62 96,150 100,135"/>
      <path class="zone" d="m 570,3050 c 25,-49 64,-70 131,-70 40,0 58,-5 81,-25 16,-14 38,-25 49,-25 16,0 19,-4 13,-22 -30,-99 -103,-167 -181,-170 -31,-1 -41,5 -69,38 -33,39 -34,39 -106,39 h -73 l -25,50 c -34,69 -36,208 -2,272 23,44 59,74 107,90 l 30,10 12,-74 c 7,-41 22,-91 33,-113"/>
      <path class="zone" d="m 800,3436 c 0,-134 34,-239 101,-311 38,-41 41,-49 36,-82 -8,-46 -36,-85 -70,-97 -20,-7 -34,-4 -71,21 -25,17 -43,33 -40,36 -29,-9 -45,-8 -81,6 -56,21 -81,69 -94,173 -7,61 -5,81 12,135 25,77 45,109 89,142 35,27 99,46 130,38 13,-3 17,-15 17,-56"/>
    </g>
    <g id="zone-ll" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.lower_left)}">
      <path class="zone" d="m 1053,715 c 18,-9 40,-27 51,-41 18,-25 18,-26 -2,-47 -36,-39 -62,-112 -71,-207 -6,-50 -16,-99 -23,-107 -21,-26 -90,-53 -135,-53 -33,0 -48,6 -71,30 -42,42 -66,119 -58,185 9,78 43,180 72,214 23,27 29,29 72,24 26,-3 63,0 82,5 48,14 48,14 83,-3"/>
      <path class="zone" d="m 761,934 c 28,-10 60,-13 87,-10 53,7 80,-9 122,-72 57,-86 34,-127 -70,-124 -30,0 -63,-1 -73,-4 -32,-10 -83,-134 -102,-248 -6,-38 -7,-38 -42,-33 -47,8 -61,22 -95,92 -23,49 -28,73 -28,134 0,111 18,197 48,233 42,50 81,58 153,32"/>
      <path class="zone" d="m 555,1201 c 114,-8 133,-16 171,-69 15,-20 49,-59 75,-87 80,-86 70,-132 -23,-99 -54,19 -128,18 -156,-2 -38,-26 -62,-88 -74,-194 L 536,650 h -29 c -62,0 -137,68 -200,181 -48,86 -60,141 -43,205 33,123 97,193 166,178 14,-3 70,-9 125,-13"/>
      <path class="zone" d="m 280,1454 c 33,-14 45,-14 70,-4 20,8 49,10 87,5 48,-6 63,-13 89,-41 34,-35 62,-105 66,-164 3,-35 3,-35 -37,-34 -22,1 -72,5 -111,9 l -71,8 -40,-36 c -37,-33 -56,-67 -83,-140 -9,-27 -10,-27 -39,-13 -64,34 -109,133 -118,261 -5,73 -3,83 17,109 25,31 72,55 107,56 13,0 41,-7 63,-16"/>
      <path class="zone" d="m 337,1759 c 72,-13 123,-47 123,-83 0,-12 6,-30 14,-41 20,-31 28,-73 20,-122 l -7,-45 -54,7 c -35,4 -65,2 -84,-5 -23,-10 -36,-10 -60,0 -66,28 -170,3 -198,-48 -7,-13 -15,-4 -36,43 -15,33 -29,76 -32,96 -14,98 63,176 197,199 25,4 47,8 49,9 2,0 33,-4 68,-10"/>
    </g>
    <g id="zone-lf" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.lower_front)}">
      <path class="zone" d="m 1795,439 c 60,-6 120,-15 133,-20 l 25,-10 -6,-107 C 1937,128 1904,51 1831,29 1757,7 1679,73 1649,184 c -16,59 -8,244 11,256 19,12 6,12 135,-1"/>
      <path class="zone" d="m 1476,495 c 43,-8 93,-25 113,-38 l 35,-24 2,-144 c 2,-129 0,-146 -18,-171 -23,-34 -67,-58 -103,-58 -64,0 -139,76 -162,163 -13,53 -18,268 -6,280 10,11 55,8 139,-8"/>
      <path class="zone" d="m 1237,611 c 77,-56 83,-70 76,-179 -3,-53 -1,-128 5,-166 13,-80 9,-89 -53,-117 -91,-42 -161,-10 -205,93 -20,47 -22,63 -16,144 8,115 27,180 65,222 38,41 74,42 128,3"/>
      <path class="zone" d="m 2256,446 c 17,-13 19,-27 19,-133 0,-116 -1,-119 -35,-182 -45,-82 -90,-110 -150,-92 -78,23 -110,95 -117,267 l -6,122 41,7 c 48,8 166,22 203,24 14,0 34,-5 45,-13"/>
      <path class="zone" d="m 2581,498 c 17,-31 6,-242 -14,-290 C 2517,90 2431,42 2353,90 c -62,37 -68,58 -64,209 2,104 6,140 18,153 20,23 88,48 154,58 93,13 107,12 120,-12"/>
      <path class="zone" d="m 2803,623 c 39,-42 56,-92 67,-200 13,-122 -2,-183 -59,-243 -32,-34 -44,-40 -80,-40 -43,0 -107,27 -130,53 -9,12 -10,33 -1,98 7,47 8,118 5,168 l -7,87 57,52 c 68,62 105,69 148,25"/>
    </g>
    <g id="zone-lr" class="${(0, $b167b6509deb4460$export$56cc687933817664)(sectorClassData.lower_right)}">
      <path class="zone" d="m 3014,724 c 58,-1 73,-5 87,-23 26,-32 57,-121 70,-199 10,-60 9,-73 -11,-124 -36,-96 -93,-126 -181,-96 -76,25 -85,39 -92,130 -7,96 -28,169 -64,216 -24,31 -24,34 -8,58 21,33 73,56 105,47 14,-4 56,-8 94,-9"/>
      <path class="zone" d="m 3277,940 c 40,-24 58,-58 72,-141 18,-107 14,-171 -15,-245 -29,-71 -68,-107 -113,-102 -22,3 -26,11 -38,73 -15,73 -53,167 -80,197 -12,13 -30,17 -77,16 -90,-2 -106,5 -106,51 0,26 9,51 29,78 44,60 66,73 120,67 28,-4 61,0 86,10 55,20 84,19 122,-4"/>
      <path class="zone" d="m 3570,1201 c 40,-29 81,-120 87,-192 5,-60 2,-70 -36,-145 -65,-130 -143,-204 -215,-204 -27,0 -29,5 -41,124 -7,79 -40,153 -76,171 -37,19 -107,19 -154,0 -20,-9 -45,-13 -56,-10 -37,12 -20,56 50,126 25,25 57,61 70,79 32,43 75,60 158,61 37,1 82,5 98,9 40,11 85,4 115,-19"/>
      <path class="zone" d="m 3750,1758 c 63,-19 117,-64 135,-113 20,-52 16,-82 -22,-167 l -26,-59 -32,31 c -44,43 -100,55 -160,34 -36,-12 -53,-13 -80,-4 -19,6 -54,8 -83,4 -46,-6 -50,-5 -55,17 -12,42 -7,105 8,125 8,10 15,27 15,37 1,92 152,140 300,95"/>
      <path class="zone" d="m 3756,1464 c 57,-27 73,-59 69,-136 -7,-123 -52,-234 -108,-268 -40,-25 -47,-25 -47,-2 0,32 -50,120 -87,153 -36,31 -38,31 -107,24 -39,-4 -89,-8 -111,-9 l -40,-1 2,44 c 3,53 48,148 83,173 34,24 112,34 158,19 31,-10 43,-10 72,3 45,20 74,20 116,0"/>
    </g>
    ${$84db147239ed44e7$var$OUTLINES}
  </g>
</svg>
`;
const $84db147239ed44e7$export$d760b013da4dfa06 = (sectorClassData, numSectors = 4)=>{
    if (numSectors === 6) return $84db147239ed44e7$var$ToothSVG6(sectorClassData);
    return $84db147239ed44e7$var$ToothSVG4(sectorClassData);
};
// The line between the outer and the inner side of the teeth, in the
// coordinates of the teeth.
const $84db147239ed44e7$var$MIDLINE = 'M326,2036L339,2125L363,2252L405,2448L430,2557L450,2627L474,2698L500,2769L529,2839L562,2908L598,2974L639,3039L683,3103L732,3164L786,3222L844,3278L907,3331L975,3381L1048,3426L1127,3468L1211,3506L1345,3554L1440,3581L1540,3603L1643,3620L1747,3633L1907,3641L2016,3641L2124,3636L2229,3626L2332,3610L2434,3590L2532,3565L2670,3520L2799,3464L2879,3422L2953,3376L2989,3352L3055,3300L3116,3245L3173,3188L3199,3159L3247,3098L3290,3035L3329,2970L3365,2904L3397,2835L3438,2730L3473,2623L3493,2553L3519,2444L3553,2289L3577,2166L3591,2080L3616,1895L3630,1748L3632,1700L3629,1608L3621,1518L3607,1430L3587,1345L3574,1304L3540,1226L3521,1188L3477,1115L3406,1010L3357,942L3305,875L3224,781L3118,666L3066,613L2981,542L2921,500L2859,462L2794,428L2726,398L2620,361L2546,340L2432,314L2356,300L2238,282L2159,274L2040,265L1878,263L1798,265L1679,275L1523,297L1371,330L1297,351L1225,375L1157,403L1090,435L1026,471L965,510L906,555L879,579L825,630L772,684L693,772L612,866L559,932L510,1000L417,1141L376,1216L344,1294L331,1335L311,1421L303,1465L293,1555L288,1647L288,1694L290,1743L300,1842Z';
const $84db147239ed44e7$var$SECONDS_AT = {
    upper_left: [
        118,
        128
    ],
    upper_right: [
        274,
        128
    ],
    lower_left: [
        118,
        282
    ],
    lower_right: [
        274,
        282
    ]
};
const $84db147239ed44e7$export$10395582dfff5f86 = ({ split: split, levels: levels, seconds: seconds }, label)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
<svg class="tooth-svg" viewBox="0 0 392 395" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="teeth-in"><path d="${$84db147239ed44e7$var$MIDLINE}"/></clipPath>
    <clipPath id="teeth-out"><path clip-rule="evenodd" d="M-100,-100H4100V4100H-100Z${$84db147239ed44e7$var$MIDLINE}"/></clipPath>
  </defs>
  <g transform="translate(0,395) scale(0.1,-0.1)" fill="none" stroke="var(--divider-color, #d1d5db)" stroke-width="4">
    ${Object.entries($84db147239ed44e7$var$TEETH4).map(([quadrant, teeth])=>split ? [
            'out',
            'in'
        ].map((side)=>(0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<g class="rated ${levels[`${quadrant}_${side}`]}" clip-path="url(#teeth-${side})">${teeth}</g>`) : (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<g class="rated ${levels[quadrant]}">${teeth}</g>`)}
    ${split ? (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<path class="midline" d="${$84db147239ed44e7$var$MIDLINE}"/>` : ''}
  </g>
  ${seconds ? Object.entries($84db147239ed44e7$var$SECONDS_AT).map(([quadrant, [x, y]])=>(0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<text class="zone-seconds" x="${x}" y="${y}"
      text-anchor="middle">${Math.floor(seconds[quadrant])} s</text>`) : ''}
</svg>
`;


// The zones a brush rated itself, for the recap of its last session.
//
// oclean_ble is the only integration that reports them. Most of its models
// rate eight zones, the outer and the inner side of each quadrant, as
// `zone_levels` on the Cleaned Zones sensor (v1.9.0). The Oclean One measures
// the quadrants only, as `quadrant_seconds` on the Coverage sensor (v1.11.0).
// The raw per-zone numbers beside them are left alone: seconds on one model,
// pressure or shares on another, and nothing says which.
const $ebbf7f96b933e998$export$61e1f9651c95e7b2 = [
    'upper_left',
    'upper_right',
    'lower_left',
    'lower_right'
];
const $ebbf7f96b933e998$var$RATINGS = [
    'covered',
    'too_short',
    'not_brushed'
];
// From how many seconds the Oclean One counts a quadrant as brushed.
const $ebbf7f96b933e998$var$QUADRANT_SECONDS = 20;
function $ebbf7f96b933e998$export$20174bddd661abf9(hass, ids, duration) {
    const attrs = (id)=>(id ? hass.states[id]?.attributes : null) || {};
    const done = (split, levels, seconds = null)=>({
            split: split,
            levels: levels,
            seconds: seconds,
            gaps: Object.values(levels).some((v)=>v !== 'covered')
        });
    const rated = attrs(ids?.zone_levels).zone_levels;
    if (rated) {
        const names = $ebbf7f96b933e998$export$61e1f9651c95e7b2.flatMap((q)=>[
                `${q}_out`,
                `${q}_in`
            ]);
        return names.every((n)=>$ebbf7f96b933e998$var$RATINGS.includes(rated[n])) ? done(true, Object.fromEntries(names.map((n)=>[
                n,
                rated[n]
            ]))) : null;
    }
    const seconds = attrs(ids?.quadrant_seconds).quadrant_seconds;
    if (!seconds || !$ebbf7f96b933e998$export$61e1f9651c95e7b2.every((q)=>Number.isFinite(seconds[q]))) return null;
    // The four add up to the session they were measured in. The integration
    // keeps them when a later session comes without any.
    const sum = $ebbf7f96b933e998$export$61e1f9651c95e7b2.reduce((n, q)=>n + seconds[q], 0);
    if (Math.abs(sum - duration) > 2) return null;
    return done(false, Object.fromEntries($ebbf7f96b933e998$export$61e1f9651c95e7b2.map((q)=>[
            q,
            seconds[q] >= $ebbf7f96b933e998$var$QUADRANT_SECONDS ? 'covered' : seconds[q] > 0 ? 'too_short' : 'not_brushed'
        ])), seconds);
}
function $ebbf7f96b933e998$export$23c85ab233c6c437(zones, side = null) {
    return $ebbf7f96b933e998$export$61e1f9651c95e7b2.filter((q)=>zones.levels[side ? `${q}_${side}` : q] === 'covered').length;
}
const $ebbf7f96b933e998$export$f2a6c6f3a51204b4 = 360000;
// A brush the integration reached this recently has nothing new to hand over
// that would be worth announcing.
const $ebbf7f96b933e998$var$POLLED_MS = 600000;
function $ebbf7f96b933e998$export$d78684fbabdfe72(hass, ids, now) {
    const signal = ids?.signal ? hass.states[ids.signal] : null;
    if (!signal || !Number.isFinite(parseFloat(signal.state))) return false;
    // When the value changed: every poll writes the sensor again, and its
    // attributes alone may differ then.
    const heard = Date.parse(signal.last_changed);
    const polled = Date.parse(hass.states[ids.last_sync]?.state);
    // Unknown after a restart of Home Assistant, until the brush is read again.
    return now - heard < $ebbf7f96b933e998$export$f2a6c6f3a51204b4 && !(heard - polled <= $ebbf7f96b933e998$var$POLLED_MS);
}


// The badge at the top right of the header icon: the link to the handle.
// Every state has a shape of its own, so none rests on the color alone.
const $3cb0a15594fd43d6$export$913ceed56b852519 = {
    // mdiBluetooth
    on: 'M14.88,16.29L13,18.17V14.41M13,5.83L14.88,7.71L13,9.58M17.71,7.71L12,2H11V9.58L6.41,5L5,6.41L10.59,12L5,17.58L6.41,19L11,14.41V22H12L17.71,16.29L13.41,12L17.71,7.71Z',
    // mdiSync: stored sessions are being read from the handle
    reading: 'M12,18A6,6 0 0,1 6,12C6,11 6.25,10.03 6.7,9.2L5.24,7.74C4.46,8.97 4,10.43 4,12A8,8 0 0,0 12,20V23L16,19L12,15M12,4V1L8,5L12,9V6A6,6 0 0,1 18,12C18,13 17.75,13.97 17.3,14.8L18.76,16.26C19.54,15.03 20,13.57 20,12A8,8 0 0,0 12,4Z',
    // mdiAccessPoint: heard from, but nothing holds a connection
    near: 'M4.93,4.93C3.12,6.74 2,9.24 2,12C2,14.76 3.12,17.26 4.93,19.07L6.34,17.66C4.89,16.22 4,14.22 4,12C4,9.79 4.89,7.78 6.34,6.34L4.93,4.93M19.07,4.93L17.66,6.34C19.11,7.78 20,9.79 20,12C20,14.22 19.11,16.22 17.66,17.66L19.07,19.07C20.88,17.26 22,14.76 22,12C22,9.24 20.88,6.74 19.07,4.93M7.76,7.76C6.67,8.85 6,10.35 6,12C6,13.65 6.67,15.15 7.76,16.24L9.17,14.83C8.45,14.11 8,13.11 8,12C8,10.89 8.45,9.89 9.17,9.17L7.76,7.76M16.24,7.76L14.83,9.17C15.55,9.89 16,10.89 16,12C16,13.11 15.55,14.11 14.83,14.83L16.24,16.24C17.33,15.15 18,13.65 18,12C18,10.35 17.33,8.85 16.24,7.76M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z',
    // mdiBluetoothOff
    off: 'M13,5.83L14.88,7.71L13.28,9.31L14.69,10.72L17.71,7.7L12,2H11V7.03L13,9.03M5.41,4L4,5.41L10.59,12L5,17.59L6.41,19L11,14.41V22H12L16.29,17.71L18.59,20L20,18.59M13,18.17V14.41L14.88,16.29'
};
const $3cb0a15594fd43d6$export$462493a4db11e0d7 = {
    // mdiNetworkOutline, mdiNetworkOffOutline: the ESP bridge
    bridge: 'M15,20A1,1 0 0,0 14,19H13V17H17A2,2 0 0,0 19,15V5A2,2 0 0,0 17,3H7A2,2 0 0,0 5,5V15A2,2 0 0,0 7,17H11V19H10A1,1 0 0,0 9,20H2V22H9A1,1 0 0,0 10,23H14A1,1 0 0,0 15,22H22V20H15M7,15V5H17V15H7Z',
    bridge_off: 'M1.04,5.27L5,9.23V15A2,2 0 0,0 7,17H11V19H10A1,1 0 0,0 9,20H2V22H9A1,1 0 0,0 10,23H14A1,1 0 0,0 15,22H17.77L19.77,24L21.04,22.72L2.32,4L1.04,5.27M7,11.23L10.77,15H7V11.23M15,20A1,1 0 0,0 14,19H13V17.23L15.77,20H15M22,20V21.14L20.86,20H22M7,6.14L5.14,4.28C5.43,3.53 6.16,3 7,3H17A2,2 0 0,1 19,5V15C19,15.85 18.47,16.57 17.72,16.86L15.86,15H17V5H7V6.14Z',
    // mdiRouterWireless, mdiRouterWirelessOff: the MQTT gateway, e.g. a phone app
    gateway: 'M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z',
    gateway_off: 'M11.8 5.9L11 5.1C12.4 3.7 14.2 3 16 3S19.6 3.7 21 5.1L20.2 5.9C19 4.8 17.5 4.2 16 4.2S13 4.8 11.8 5.9M21 15C21 13.9 20.1 13 19 13H17V9H15V11.8L21 17.8V15M18.5 7.5L19.3 6.7C18.4 5.8 17.2 5.3 16 5.3S13.6 5.8 12.7 6.7L13.5 7.5C14.2 6.8 15.1 6.5 16 6.5C16.9 6.5 17.8 6.8 18.5 7.5M22.1 21.5L20.8 22.8L19.1 21H5C3.9 21 3 20.1 3 19V15C3 13.9 3.9 13 5 13H11.1L1.1 3L2.4 1.7L22.1 21.5M8 16H6V18H8V16M11.5 16H9.5V18H11.5V16M15 16.9L14.1 16H13V18H15V16.9Z',
    // mdiPowerPlug: the charging station. No crossed-out shape, an idle one is not a fault.
    charger: 'M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z'
};
const $3cb0a15594fd43d6$export$1e083828221390e5 = {
    // OralB modes
    "daily_clean": "mdi:repeat-once",
    "deep_clean": "mdi:water",
    // oralb_live spells two modes differently from the built-in oralb
    // integration: gentle_white has no counterpart there at all, and
    // tongue_clean is its name for tongue_cleaning.
    "gentle_white": "mdi:shimmer",
    "gum_care": "mdi:tooth-outline",
    "intense": "mdi:shape-circle-plus",
    "massage": "mdi:spa",
    "off": "mdi:power",
    "sensitive": "mdi:feather",
    "settings": "mdi:cog-outline",
    "smart_adapt": "mdi:auto-fix",
    "super_sensitive": "mdi:feather",
    "tongue_clean": "mdi:gate-and",
    "tongue_cleaning": "mdi:gate-and",
    "turbo": "mdi:car-turbocharger",
    "whiten": "mdi:shimmer",
    "whitening": "mdi:shimmer",
    // Sonicare modes
    "clean": "mdi:toothbrush-electric",
    "white_plus": "mdi:shimmer",
    "gum_health": "mdi:tooth-outline",
    "deep_clean_plus": "mdi:water",
    "tongue_care": "mdi:emoticon-tongue-outline",
    // Sonicare for Kids HX6600
    "gentle": "mdi:feather",
    "extra_gentle": "mdi:feather",
    "default": "mdi:brush-variant"
};
// --- Oral-B display face (FF0A), latched at the end of a session ------------
// oralb_live mirrors the handle's own display as `sensor.*_smiley`: `off`,
// `standard` and `special_2`..`special_11`. Raw paths rather than `mdi:` names
// so @mdi/js stays out of the bundle, matching LINK_ICONS above.
//
// The glyphs are standard MDI emoticons, not copies of what the handle draws.
// They name the tier a value falls into; the handle's own drawing for the same
// value differs between generations, so tracing one would be wrong on the
// other. Values still undecoded render a question mark plus their raw name,
// which is what turns every installed card into a reporter for issue #20 — a
// face would have to pick a mouth, and every mouth is a verdict we cannot back
// yet.
// MDI has no face with star eyes (mdi:star-face is a star-SHAPED face), so
// special_10 is drawn here: the standard outline ring and happy mouth with the
// eyes replaced by two 5-point stars, cut fat enough to read at 34 px.
const $3cb0a15594fd43d6$var$SMILEY_STAR_EYES = 'M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20ZM12,18C14.33,18 16.3,16.54 17.11,14.5H6.89C7.69,16.54 9.67,18 12,18ZM8.50,6.00L9.50,7.92L11.64,8.28L10.12,9.83L10.44,11.97L8.50,11.00L6.56,11.97L6.88,9.83L5.36,8.28L7.50,7.92ZM15.50,6.00L16.50,7.92L18.64,8.28L17.12,9.83L17.44,11.97L15.50,11.00L13.56,11.97L13.88,9.83L12.36,8.28L14.50,7.92Z';
// mdi:medal — special_11 is "time AND pressure fulfilled", a standard met, not
// a rank won, so deliberately not a podium or trophy.
const $3cb0a15594fd43d6$var$SMILEY_MEDAL = 'M20,2H4V4L9.81,8.36C6.14,9.57 4.14,13.53 5.35,17.2C6.56,20.87 10.5,22.87 14.19,21.66C17.86,20.45 19.86,16.5 18.65,12.82C17.95,10.71 16.3,9.05 14.19,8.36L20,4V2M14.94,19.5L12,17.78L9.06,19.5L9.84,16.17L7.25,13.93L10.66,13.64L12,10.5L13.34,13.64L16.75,13.93L14.16,16.17L14.94,19.5Z';
// mdi:emoticon-happy-outline
const $3cb0a15594fd43d6$var$SMILEY_HAPPY = 'M20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M10,9.5C10,10.3 9.3,11 8.5,11C7.7,11 7,10.3 7,9.5C7,8.7 7.7,8 8.5,8C9.3,8 10,8.7 10,9.5M17,9.5C17,10.3 16.3,11 15.5,11C14.7,11 14,10.3 14,9.5C14,8.7 14.7,8 15.5,8C16.3,8 17,8.7 17,9.5M12,17.23C10.25,17.23 8.71,16.5 7.81,15.42L9.23,14C9.68,14.72 10.75,15.23 12,15.23C13.25,15.23 14.32,14.72 14.77,14L16.19,15.42C15.29,16.5 13.75,17.23 12,17.23Z';
// mdi:emoticon-neutral-outline
const $3cb0a15594fd43d6$var$SMILEY_NEUTRAL = 'M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M8.5,11A1.5,1.5 0 0,1 7,9.5A1.5,1.5 0 0,1 8.5,8A1.5,1.5 0 0,1 10,9.5A1.5,1.5 0 0,1 8.5,11M17,9.5A1.5,1.5 0 0,1 15.5,11A1.5,1.5 0 0,1 14,9.5A1.5,1.5 0 0,1 15.5,8A1.5,1.5 0 0,1 17,9.5M16,14V16H8V14H16Z';
// mdi:emoticon-sad-outline
const $3cb0a15594fd43d6$var$SMILEY_SAD = 'M20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M15.5,8C16.3,8 17,8.7 17,9.5C17,10.3 16.3,11 15.5,11C14.7,11 14,10.3 14,9.5C14,8.7 14.7,8 15.5,8M10,9.5C10,10.3 9.3,11 8.5,11C7.7,11 7,10.3 7,9.5C7,8.7 7.7,8 8.5,8C9.3,8 10,8.7 10,9.5M12,14C13.75,14 15.29,14.72 16.19,15.81L14.77,17.23C14.32,16.5 13.25,16 12,16C10.75,16 9.68,16.5 9.23,17.23L7.81,15.81C8.71,14.72 10.25,14 12,14Z';
// mdi:help-circle-outline — the undecoded marker
const $3cb0a15594fd43d6$var$SMILEY_UNKNOWN = 'M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z';
const $3cb0a15594fd43d6$export$51416f8ac832a017 = {
    perfect: {
        path: $3cb0a15594fd43d6$var$SMILEY_MEDAL,
        color: 'green'
    },
    excellent: {
        path: $3cb0a15594fd43d6$var$SMILEY_STAR_EYES,
        color: 'green'
    },
    good: {
        path: $3cb0a15594fd43d6$var$SMILEY_HAPPY,
        color: 'green'
    },
    fair: {
        path: $3cb0a15594fd43d6$var$SMILEY_NEUTRAL,
        color: 'amber'
    },
    poor: {
        path: $3cb0a15594fd43d6$var$SMILEY_SAD,
        color: 'red'
    }
};
const $3cb0a15594fd43d6$export$8dd0e14f6e3f7b38 = {
    // `standard` is the bottom of the scale, not the everyday face it was
    // taken for. Measured 2026-08 on both handles: the value appears in the
    // second a session ends, holds the ~30 s the display stays lit and then
    // sleeps to `off`, exactly as every other result face does - and between
    // sessions the reading is `off`, never this. Three sessions under 30 s
    // produced it on an iO6 and an iO8 alike, each with a frowning handle
    // display. A capture from an earlier night shows it as the first rung
    // rather than a value beside the scale: within one session the face went
    // 0, 1, 2, 4, 5, 6 and never back.
    standard: 'poor',
    // 2–6 decoded 2026-08 from advertisement captures photographed against
    // the handle display, on an iO6 and an iO8 alike (issue #20). The value
    // only ever climbs within a session - six recorded sessions, not one step
    // back - so what is decoded is the order, and the tiers below follow it.
    //
    // Deliberately no seconds: the captures put the same value at 70 s and at
    // 81 s and two different values at 70 s on the two handles, so the handle
    // is weighing more than the clock. How far somebody got is what the value
    // reports; how long that took is not the same question.
    special_2: 'fair',
    special_3: 'fair',
    special_4: 'good',
    special_5: 'good',
    special_6: 'excellent',
    special_10: 'excellent',
    special_11: 'perfect'
};
// Where a mode's session ends on a face other than the one the scale above
// gives it. Only what was seen on a handle's display (issue #29): an iO 10
// ended Tongue Clean runs of 22 to 29 s on special_6 with an ordinary smile,
// round eyes, not the star eyes special_6 means after a Daily Clean on an
// iO 6 or iO 8; a 30 s run ended on special_9 with star eyes. Display rules
// for those observations, not a decoding: special_9 stays unknown in every
// other mode, and no seconds are used, the handle decides.
const $3cb0a15594fd43d6$var$MODE_SENTIMENT = {
    tongue_clean: {
        special_6: 'good',
        special_9: 'excellent'
    },
    tongue_cleaning: {
        special_6: 'good',
        special_9: 'excellent'
    }
};
const $3cb0a15594fd43d6$export$d36f2381693bb845 = (state, mode = null)=>{
    if (!state || state === 'off') return null;
    const sentiment = $3cb0a15594fd43d6$var$MODE_SENTIMENT[mode]?.[state] || $3cb0a15594fd43d6$export$8dd0e14f6e3f7b38[state];
    return $3cb0a15594fd43d6$export$51416f8ac832a017[sentiment] || {
        path: $3cb0a15594fd43d6$var$SMILEY_UNKNOWN,
        color: 'muted',
        code: state
    };
};
const $3cb0a15594fd43d6$export$53de1e1611bbda27 = {
    open: "M7,2C4,2 2,5 2,8C2,10.11 3,13 4,14C5,15 6,22 8,22C12.54,22 10,15 12,15C14,15 11.46,22 16,22C18,22 19,15 20,14C21,13 22,10.11 22,8C22,5 20,2 17,2C14,2 14,3 12,3C10,3 10,2 7,2M7,4C9,4 10,5 12,5C14,5 15,4 17,4C18.67,4 20,6 20,8C20,9.75 19.14,12.11 18.19,13.06C17.33,13.92 16.06,19.94 15.5,19.94C15.29,19.94 15,18.88 15,17.59C15,15.55 14.43,13 12,13C9.57,13 9,15.55 9,17.59C9,18.88 8.71,19.94 8.5,19.94C7.94,19.94 6.67,13.92 5.81,13.06C4.86,12.11 4,9.75 4,8C4,6 5.33,4 7,4Z",
    week: "M5 3H6V1H8V3H16V1H18V3H19C20.11 3 21 3.89 21 5V19C21 20.1 20.11 21 19 21H5C3.9 21 3 20.11 3 19V5C3 3.89 3.9 3 5 3M5 19H19V9H5V19M5 7H19V5H5V7M17 11V13H7V11H17",
    today: "M19 3H18V1H16V3H8V1H6V3H5C3.9 3 3 3.89 3 5V19C3 20.11 3.9 21 5 21H19C20.11 21 21 20.11 21 19V5C21 3.89 20.11 3 19 3M19 19H5V9H19V19M19 7H5V5H19M7 11H12V16H7"
};


var $76eee68ef692a3c3$exports = {};
$76eee68ef692a3c3$exports = JSON.parse('{"card_description":"Live brushing, session recap and weekly history for electric toothbrushes","suggestion_compact":"Compact","config_view":"View","view_card":"Full card","view_tile":"Tile","view_week":"Week","tile_expand":"Show the full card","tile_collapse":"Back to the tile","tile_battery_low":"Battery almost empty","tile_head_worn":"Replace the brush head","tile_last_seen":"Last connected {time}","conn_via_charger":"Live data via the charging station","conn_charger_paired":"Charging station paired","conn_bt_active":"Live data over Bluetooth","conn_bt_reading":"Reading stored sessions over Bluetooth","conn_bt_connected":"Bluetooth connected","conn_bt_charger_active":"Live data over Bluetooth to the charging station","conn_bt_charger_connected":"Bluetooth connected to the charging station","conn_bt_near":"In reach, not connected","conn_bt_disconnected":"No Bluetooth connection","conn_bridge_online":"ESP bridge online","conn_bridge_active":"ESP bridge carrying live data","conn_bridge_offline":"ESP bridge offline","conn_gateway_online":"MQTT gateway online","conn_gateway_active":"MQTT gateway carrying live data","conn_gateway_offline":"MQTT gateway offline","conn_device_info":"Device information","chip_battery":"Battery","chip_pressure":"Pressure","chip_intensity":"Intensity","chip_mode":"Mode","chip_score":"Score","chip_head":"Head","chip_head_days":"Head \xb7 days","chip_head_time":"Head \xb7 time","chip_battery_time":"Runtime","chip_head_type":"Head Type","session":"Session","complete":"Complete","done_title":"Brushing complete!","recap_source_live":"Watched this session end","recap_source_history":"Reconstructed from recorded history","recap_source_device":"Read from the brush\'s own record","recap_source_counted":"Counted by Home Assistant as you brushed","recap_source_reading":"Taken from the values left after the session","done_zones":"All zones finished","aborted_title":"Brushing stopped early","aborted_zones":"{x} of {y} zones finished","smiley_unknown_hint":"Unknown display face \u2014 please report it in issue #20","verdict_computed":"Worked out from the session, not shown by the brush","pressure_low":"Low","pressure_normal":"Normal","pressure_medium":"Medium","pressure_high":"High","pressure_button_pressed":"Button pressed","pressure_power_button_pressed":"Power button pressed","intensity_low":"Low","intensity_medium":"Medium","intensity_high":"High","status_idle":"Idle","status_running":"Running","status_charging":"Charging","charging_full":"Fully charged","status_selection_menu":"Selection Menu","status_initializing":"Connecting\u2026","status_syncing":"Syncing\u2026","sync_progress":"{done} of {total} sessions","status_unavailable":"Unavailable","status_unknown":"Unknown","status_off":"Off","status_standby":"Standby","status_run":"Running","status_charge":"Charging","status_shutdown":"Shutdown","status_post_brushing_statistics":"Summary","status_post_brushing_summary":"Summary","status_session_summary":"Summary","status_setup":"Setup","status_sleeping":"Sleeping","status_transport":"Transport","status_flight_menu":"Flight menu","status_charge_forbidden":"Charging blocked","status_final_test":"Final test","status_pcb_test":"PCB test","status_calibration_test":"Calibration test","status_validate":"Validating","status_background":"Background","zone_upper_right":"Upper right","zone_upper_front":"Upper front","zone_upper_left":"Upper left","zone_lower_left":"Lower left","zone_lower_front":"Lower front","zone_lower_right":"Lower right","mode_daily_clean":"Daily Clean","mode_deep_clean":"Deep Clean","mode_gum_care":"Gum Care","mode_intense":"Intense","mode_massage":"Massage","mode_off":"Off","mode_sensitive":"Sensitive","mode_settings":"Settings","mode_super_sensitive":"Super Sensitive","mode_tongue_clean":"Tongue Clean","mode_tongue_cleaning":"Tongue Clean","mode_turbo":"Turbo","mode_whiten":"Whiten","mode_whitening":"Whitening","mode_gentle_white":"Gentle White","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Smart Adapt","mode_unknown":"Unknown","mode_clean":"Clean","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"Gum Health","mode_deep_clean_plus":"Deep Clean+","mode_tongue_care":"Tongue Care","mode_mode_1":"Mode 1","mode_mode_2":"Mode 2","mode_mode_3":"Mode 3","config_device":"Device","config_title":"Title (Optional)","config_subtitle":"Show device name as subtitle","config_hold_duration":"Keep finished session for","config_show_verdict":"Show session verdict","config_device_recap":"Use the device\'s own record","config_history_recap":"Rebuild missed sessions from history","hold_until_next_session":"Until the next session","completed_just_now":"just now","completed_ago_minutes":"{n} min ago","config_accent_color":"Accent color","config_accent_color_ring":"Leave empty to follow the brush\'s own ring color:","config_accent_style":"Show accent color","accent_style_header":"Whole header","accent_style_icon":"Ring around the icon","config_chips_position":"Position of the chips","chips_position_top":"Above the teeth","chips_position_bottom":"At the bottom","config_tooth_color":"Tooth color","config_tooth_colors":"Tooth colors","color_tooth":"Teeth","color_active":"Active","color_done":"Done","config_active_color":"Active zone color","config_done_color":"Completed zone color","config_num_sectors":"Number of zones","config_sector_order":"Zone order","config_layout":"Layout","config_layout_hint":"Place each reading as a chip (max 4) or a corner marker. Each reading can be used once.","config_layout_chips":"Chips (max. 4)","config_layout_chip":"Chip","config_layout_corners":"Corner markers","config_head_display":"Head value","head_display_remaining":"% remaining","head_display_used":"% used","head_display_sessions":"Sessions left","config_progress_size":"Progress bar size","progress_size_slim":"Slim (default)","progress_size_bold":"Bold","progress_size_xl":"Extra large","config_scale":"Scale (graphic, status & progress)","layout_none":"\u2014 None \u2014","pos_top_left":"Top left","pos_top_right":"Top right","pos_bottom_left":"Bottom left","pos_bottom_right":"Bottom right","config_show_header":"Show header","config_tooth_style":"Style","tooth_style_teeth":"Teeth ring (default)","tooth_style_none":"Hidden \u2014 large timer + progress bar","group_device":"Device","group_header":"Header","group_teeth":"Visualization","group_recap":"Session summary","config_show_recap":"Show session summary","group_sectors":"Zones","group_value_display":"Value display","config_value_display_hint":"These settings only take effect while the reading is actually shown, i.e. placed as a chip or corner marker.","config_sector_mode_device":"Zones reported by device","config_sector_mode_time":"Zones calculated from routine time","config_sector_revisit_hint":"Note: some modes revisit specific zones (e.g. Sonicare White+ polishes the front teeth again). Reordering zones here can be confusing in those modes if the brush\'s start-zone preference isn\'t adjusted accordingly.","config_select_device":"Please enter the device id","device_not_found":"Toothbrush device not found \u2014 please pick your device in the card editor.","config_reset_all":"Reset all options","config_reset_all_confirm":"Reset all options to their defaults? The device selection is kept.","daily_today":"Today","day_yesterday":"Yesterday","day_prev":"Previous day","day_next":"Next day","day_back":"Back to today","daily_count":"{n} of {goal} brushed","day_all_open":"Show all sessions of this day","day_all_count":"{n} sessions","day_all_count_one":"{n} session","daily_not_yet":"Not brushed yet today","daily_last":"last brushed {when}","daily_yesterday":"yesterday {time}","daily_done":"Complete","daily_stopped":"Stopped early","daily_open":"Show this session","daily_back":"Back to today","config_idle_view":"When not brushing, show","config_idle_view_teeth":"Teeth","config_idle_view_today":"Today\'s sessions","week_title":"Last 7 days","week_count":"Brushed {n}\xd7","week_pressure_high":"brushed too hard","week_pressure_firm":"brushed a little firmly","week_pressure_ok":"pressure fine","week_pressure_unknown":"no pressure data","week_seen_only":"May be incomplete \u2013 only recorded while in range","week_avg":"\u2300 {t}","week_empty":"No brushing data yet","week_empty_range":"No data for these days","week_legend_full":"complete","legend_title":"Legend","legend_status":"Status","legend_open":"Show legend","legend_close":"Close legend","legend_stopped":"stopped early \u2013 filled as far as it ran","legend_touchup":"touched up within 5 minutes, counted with the session","legend_tap":"Tap a session for its details.","config_show_legend":"Legend behind an \u24D8 in the day and week views","week_legend_stopped":"stopped early","week_legend_ok":"pressure ok","week_legend_high":"too hard","week_legend_firm":"a little firm","week_legend_unknown":"no reading","config_idle_view_week":"Last 7 days","config_daily_sessions":"Sessions per day","config_midday_from":"Midday from","config_midday_until":"Midday until","config_summary_duration":"Show the finished session for","config_merge_touch_ups":"Count a touch-up within 5 minutes as part of the session","summary_like_handle":"20 s (like the handle)","week_morning":"morning","week_midday":"midday","week_evening":"evening","week_place_open":"still to come","week_place_live":"brushing right now","week_place_missed":"not brushed","week_place_unknown":"no data","week_goal":"{n} of {goal} brushed","week_complete":"{n} complete","week_streak":"{n} days","week_streak_more":"{n}+ days","week_streak_title":"Brushed twice a day, {n} days in a row","week_legend_missed":"not brushed","week_no_older":"no data that far back","week_prev":"Previous 7 days","week_next":"Next 7 days","week_back":"Back to the last 7 days","daily_verdict_full":"complete","daily_verdict_stopped":"stopped early","daily_verdict_high":"brushed too hard","daily_pressure_ok":"pressure ok","group_charging":"Charging display","config_show_charging":"Show the battery while the brush charges","config_charging_until":"Show it up to a battery level of","heads_title":"{name}\'s brush heads","heads_new":"New brush head: does it belong to {name}?","heads_off_title":"Brush heads are not recorded","heads_off":"Switch on \u201CRecord the brush head of each session\u201D in the options of the Philips Sonicare integration. If the option is missing, update the integration.","heads_none":"No brush head belongs to {name} yet.","heads_open":"Not assigned yet","heads_add":"Add to {name}","heads_not":"Not {name}\'s","heads_remove":"Remove","heads_on_handle":"on the handle","heads_off_handle":"Not on the handle right now","heads_all":"Show all {n}","heads_fewer":"Show fewer","heads_worn":"{n}% used","heads_fetching":"Fetching brush heads: {done} of {total} sessions","heads_waiting":"Brush head still to fetch for {n} sessions. Please wake the toothbrush.","heads_saved":"Saved.","heads_undo":"Undo","heads_failed":"That did not work. Please try again.","heads_close":"Close","head_unsure":"Whose session?","head_unassigned":"brush head not assigned yet","head_pending":"brush head not fetched yet","head_unread":"brush head not recognised","legend_unsure":"brush head not recognised or not assigned yet; does not count","config_person":"Person (optional)","config_person_hint":"Shows only this person\'s sessions, told apart by brush head. One card per person.","config_person_hint_order":"Shows only this person\'s sessions. One card per person.","order_title":"Shared brush","order_note":"Applies to every card of this brush. Whose session it was is an estimate.","order_first":"brushes first","order_next":"brushes next","order_up":"Up","order_down":"Down","order_add":"Add person","order_one":"Only one session \u2013 whose was it?","order_some":"Only {n} sessions \u2013 whose were they?","order_open":"Unclear","order_save":"Save for all cards","order_unsaved":"Not saved yet.","order_two":"Add a second person.","order_half":"Choose as many people as there were sessions, or Unclear.","order_edit":"An estimate. Can be changed in the card editor.","order_admin":"Only an administrator can change this.","order_unsupported":"Needs Home Assistant 2025.12 or later.","order_setup":"Set who brushes when in the card editor, under Shared brush.","order_not_in":"{name} is not among the people of this brush. Add them in the card editor, under Shared brush.","order_unset":"nothing set up yet","order_more":"more sessions than people","order_fewer":"not everybody brushed","order_vague":"times known to the hour only","order_tentative":"provisional","order_legend":"unclear, does not count","order_legend_tentative":"provisional","order_by_time":"By time","order_by_order":"By order","order_by_time_hint":"If everybody brushes at a time of their own. A session outside these times stays unclear (?).","order_by_order_hint":"If you always brush one after the other, in the same order.","order_when_fewer":"When not everybody brushed","order_from":"from","order_until":"until","order_overlap":"{name} and {other} overlap.","order_time_bad":"{name}: enter a start and an end, for the morning between 3:00 and 14:00, for the evening between 14:00 and 3:00.","order_time_none":"Enter at least one time for {name}.","order_outside":"outside the times set","order_off":"not with this brush","order_preview":"Tried on the last sessions","week_streak_title_once":"Brushed once a day, {n} days in a row","week_streak_title_thrice":"Brushed three times a day, {n} days in a row","order_unsaved_hint":"Not saved yet. The save button of this dialog does not include it, use \u201CSave for all cards\u201D.","give_title":"Change person","give_auto":"Automatic","give_by_hand":"by hand","give_estimated":"estimated","gaps_title":"Brushed, with gaps","gaps_sides":"Outer {x} of 4 \xb7 Inner {y} of 4","zone_outer":"{zone} outer","zone_inner":"{zone} inner","zones_short":"Too short","zones_missed":"Not brushed","awaiting_title":"Toothbrush is awake","awaiting_text":"The next update brings the session","head_title":"Brush head","head_days_left":"Days left: {n}","head_since":"in use since {date}","head_new":"New brush head","head_reset_ask":"New brush head fitted?","head_reset_note":"The brush then counts from {n} days again. This cannot be undone.","head_reset_note_wear":"The wear then starts at zero. The date can be changed on the brush head device.","head_reset_none":"This brush cannot tell when its head is changed. Enter since when it is in use, and the card shows when a new one is due.","head_enter_date":"Enter date","head_just_changed":"Just changed","head_reset_yes":"Yes, reset","head_reset_cancel":"Cancel","head_reset_busy":"Resetting\u2026","head_reset_done":"Reset.","head_reset_failed":"The brush did not answer. Switch it on briefly and try again.","head_reset_retry":"Try again"}');


var $238d401f28c1db46$exports = {};
$238d401f28c1db46$exports = JSON.parse('{"card_description":"Putzen live, R\xfcckblick auf die Sitzung und Wochenverlauf f\xfcr elektrische Zahnb\xfcrsten","suggestion_compact":"Kompakt","config_view":"Ansicht","view_card":"Volle Card","view_tile":"Kachel","view_week":"Woche","tile_expand":"Volle Card zeigen","tile_collapse":"Zur\xfcck zur Kachel","tile_battery_low":"Akku fast leer","tile_head_worn":"B\xfcrstenkopf wechseln","tile_last_seen":"Zuletzt verbunden {time}","conn_via_charger":"Live-Daten \xfcber die Ladestation","conn_charger_paired":"Ladestation gekoppelt","conn_bt_active":"Live-Daten \xfcber Bluetooth","conn_bt_reading":"Gespeicherte Sitzungen werden \xfcber Bluetooth gelesen","conn_bt_connected":"Bluetooth verbunden","conn_bt_charger_active":"Live-Daten per Bluetooth an die Ladestation","conn_bt_charger_connected":"Per Bluetooth mit der Ladestation verbunden","conn_bt_near":"In Reichweite, nicht verbunden","conn_bt_disconnected":"Keine Bluetooth-Verbindung","conn_bridge_online":"ESP-Bridge online","conn_bridge_active":"ESP-Bridge \xfcbertr\xe4gt Daten","conn_bridge_offline":"ESP-Bridge offline","conn_gateway_online":"MQTT-Gateway online","conn_gateway_active":"MQTT-Gateway \xfcbertr\xe4gt Live-Daten","conn_gateway_offline":"MQTT-Gateway offline","conn_device_info":"Ger\xe4teinformationen","chip_battery":"Akku","chip_pressure":"Druck","chip_intensity":"Intensit\xe4t","chip_mode":"Modus","chip_score":"Score","chip_head":"Kopf","chip_head_days":"Kopf \xb7 Tage","chip_head_time":"Kopf \xb7 Zeit","chip_battery_time":"Laufzeit","chip_head_type":"Kopftyp","session":"Sitzung","complete":"Fertig","done_title":"Fertig geputzt!","recap_source_live":"Ende dieser Sitzung mitverfolgt","recap_source_history":"Aus dem Verlauf rekonstruiert","recap_source_device":"Aus dem Speicher der B\xfcrste gelesen","recap_source_counted":"Von Home Assistant beim Putzen mitgez\xe4hlt","recap_source_reading":"Aus den nach der Sitzung stehengebliebenen Werten","done_zones":"Alle Bereiche fertig","aborted_title":"Putzen vorzeitig abgebrochen","aborted_zones":"{x} von {y} Bereichen fertig","smiley_unknown_hint":"Unbekanntes Display-Gesicht \u2014 bitte in Issue #20 melden","verdict_computed":"Aus der Sitzung errechnet, nicht von der B\xfcrste angezeigt","pressure_low":"Niedrig","pressure_normal":"Normal","pressure_medium":"Mittel","pressure_high":"Hoch","pressure_button_pressed":"Taste gedr\xfcckt","pressure_power_button_pressed":"Power-Taste gedr\xfcckt","intensity_low":"Niedrig","intensity_medium":"Mittel","intensity_high":"Hoch","status_idle":"Bereit","status_running":"Putzen","status_charging":"Laden","charging_full":"Voll geladen","status_selection_menu":"Auswahl","status_initializing":"Verbinde\u2026","status_syncing":"Abgleich\u2026","sync_progress":"{done} von {total} Sitzungen","status_unavailable":"Nicht verf\xfcgbar","status_unknown":"Unbekannt","status_off":"Aus","status_standby":"Bereit","status_run":"Putzen","status_charge":"Laden","status_shutdown":"Ausschalten","status_post_brushing_statistics":"Zusammenfassung","status_post_brushing_summary":"Zusammenfassung","status_session_summary":"Zusammenfassung","status_setup":"Einrichtung","status_sleeping":"Schlafmodus","status_transport":"Transportmodus","status_flight_menu":"Flugmodus-Men\xfc","status_charge_forbidden":"Laden gesperrt","status_final_test":"Endtest","status_pcb_test":"PCB-Test","status_calibration_test":"Kalibrierungstest","status_validate":"Pr\xfcfung","status_background":"Hintergrund","zone_upper_right":"Oben rechts","zone_upper_front":"Oben vorne","zone_upper_left":"Oben links","zone_lower_left":"Unten links","zone_lower_front":"Unten vorne","zone_lower_right":"Unten rechts","mode_daily_clean":"T\xe4gliche Reinigung","mode_deep_clean":"Tiefenreinigung","mode_gum_care":"Zahnfleischschutz","mode_intense":"Intensive Reinigung","mode_massage":"Massage","mode_off":"Aus","mode_sensitive":"Sensitiv","mode_settings":"Einstellungen","mode_super_sensitive":"Super Sensitiv","mode_tongue_clean":"Zungenreinigung","mode_tongue_cleaning":"Zungenreinigung","mode_turbo":"Turbo","mode_whiten":"Aufhellen","mode_whitening":"Aufhellen","mode_gentle_white":"Gentle White","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Smart Adapt","mode_unknown":"Unbekannt","mode_clean":"Reinigung","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"Zahnfleischschutz","mode_deep_clean_plus":"Tiefenreinigung+","mode_tongue_care":"Zungenpflege","mode_mode_1":"Modus 1","mode_mode_2":"Modus 2","mode_mode_3":"Modus 3","config_device":"Ger\xe4t","config_title":"Titel (Optional)","config_subtitle":"Ger\xe4tename als Untertitel anzeigen","config_hold_duration":"Abgeschlossene Sitzung anzeigen f\xfcr","config_show_verdict":"Sitzungsbewertung anzeigen","config_device_recap":"Aufzeichnung des Ger\xe4ts verwenden","config_history_recap":"Verpasste Sitzungen aus dem Verlauf rekonstruieren","hold_until_next_session":"Bis zur n\xe4chsten Sitzung","completed_just_now":"gerade eben","completed_ago_minutes":"vor {n} min","config_accent_color":"Akzentfarbe","config_accent_color_ring":"Leer lassen, um der Ringfarbe der B\xfcrste zu folgen:","config_accent_style":"Akzentfarbe zeigen","accent_style_header":"Ganze Kopfzeile","accent_style_icon":"Ring um das Symbol","config_chips_position":"Position der Chips","chips_position_top":"\xdcber den Z\xe4hnen","chips_position_bottom":"Unten","config_tooth_color":"Zahnfarbe","config_tooth_colors":"Zahn-Farben","color_tooth":"Z\xe4hne","color_active":"Aktiv","color_done":"Fertig","config_active_color":"Farbe aktiver Bereich","config_done_color":"Farbe fertiger Bereich","config_num_sectors":"Anzahl Bereiche","config_sector_order":"Reihenfolge der Bereiche","config_layout":"Layout","config_layout_hint":"Jeden Wert als Chip (max. 4) oder als Eck-Markierung platzieren. Jeder Wert nur einmal.","config_layout_chips":"Chips (max. 4)","config_layout_chip":"Chip","config_layout_corners":"Eck-Markierungen","config_head_display":"Kopf-Anzeige","head_display_remaining":"% verbleibend","head_display_used":"% verbraucht","head_display_sessions":"Verbleibende Sessions","config_progress_size":"Fortschrittsbalken-Gr\xf6\xdfe","progress_size_slim":"Schmal (Standard)","progress_size_bold":"Kr\xe4ftig","progress_size_xl":"Extra gro\xdf","config_scale":"Skalierung (Grafik, Status & Fortschritt)","layout_none":"\u2014 Keine \u2014","pos_top_left":"Oben links","pos_top_right":"Oben rechts","pos_bottom_left":"Unten links","pos_bottom_right":"Unten rechts","config_show_header":"Header anzeigen","config_tooth_style":"Stil","tooth_style_teeth":"Zahnkranz (Standard)","tooth_style_none":"Ausgeblendet \u2014 gro\xdfer Timer + Fortschrittsbalken","group_device":"Ger\xe4t","group_header":"Header","group_teeth":"Visualisierung","group_recap":"Sitzungs-Zusammenfassung","config_show_recap":"Sitzungs-Zusammenfassung anzeigen","group_sectors":"Bereiche","group_value_display":"Werte-Darstellung","config_value_display_hint":"Diese Einstellungen wirken nur, wenn der jeweilige Wert auch angezeigt wird, also als Chip oder Eck-Markierung platziert ist.","config_sector_mode_device":"Bereiche vom Ger\xe4t gemeldet","config_sector_mode_time":"Bereiche aus Putzzeit berechnet","config_sector_revisit_hint":"Hinweis: Manche Modi kehren zu bestimmten Bereichen zur\xfcck (z.B. poliert Sonicare White+ die Frontz\xe4hne erneut). Eine abweichende Reihenfolge kann in diesen Modi verwirrend wirken, wenn der Startbereich der B\xfcrste nicht entsprechend angepasst ist.","config_select_device":"Bitte Ger\xe4te-ID eingeben","device_not_found":"Zahnb\xfcrsten-Ger\xe4t nicht gefunden \u2014 bitte im Card-Editor ein Ger\xe4t ausw\xe4hlen.","config_reset_all":"Alle Optionen zur\xfccksetzen","config_reset_all_confirm":"Alle Optionen auf Standard zur\xfccksetzen? Die Ger\xe4teauswahl bleibt erhalten.","daily_today":"Heute","day_yesterday":"Gestern","day_prev":"Vorheriger Tag","day_next":"N\xe4chster Tag","day_back":"Zur\xfcck zu heute","daily_count":"{n} von {goal} geputzt","day_all_open":"Alle Sitzungen dieses Tages anzeigen","day_all_count":"{n} Sitzungen","day_all_count_one":"{n} Sitzung","daily_not_yet":"Heute noch nicht geputzt","daily_last":"zuletzt {when}","daily_yesterday":"gestern {time}","daily_done":"Abgeschlossen","daily_stopped":"Vorzeitig beendet","daily_open":"Diese Sitzung anzeigen","daily_back":"Zur\xfcck zu heute","config_idle_view":"Wenn nicht geputzt wird, zeigen","config_idle_view_teeth":"Gebiss","config_idle_view_today":"Heutige Sitzungen","week_title":"Letzte 7 Tage","week_count":"{n}\xd7 geputzt","week_pressure_high":"zu fest geputzt","week_pressure_firm":"etwas fest geputzt","week_pressure_ok":"Druck in Ordnung","week_pressure_unknown":"keine Druckdaten","week_seen_only":"Evtl. unvollst\xe4ndig \u2013 nur in Funkreichweite erfasst","week_avg":"\u2300 {t}","week_empty":"Noch keine Putzdaten","week_empty_range":"Keine Daten f\xfcr diesen Zeitraum","week_legend_full":"vollst\xe4ndig","legend_title":"Legende","legend_status":"Status","legend_open":"Legende anzeigen","legend_close":"Legende schlie\xdfen","legend_stopped":"abgebrochen \u2013 gef\xfcllt, so weit geputzt","legend_touchup":"innerhalb von 5 Minuten nachgeputzt, z\xe4hlt zur Sitzung","legend_tap":"Eine Sitzung antippen f\xfcr Details.","config_show_legend":"Legende hinter einem \u24D8 in Tages- und Wochenansicht","week_legend_stopped":"zu fr\xfch beendet","week_legend_ok":"Druck ok","week_legend_high":"zu fest","week_legend_firm":"etwas fest","week_legend_unknown":"kein Wert","config_idle_view_week":"Letzte 7 Tage","config_daily_sessions":"Sitzungen pro Tag","config_midday_from":"Mittags ab","config_midday_until":"Mittags bis","config_summary_duration":"Abgeschlossene Sitzung zeigen f\xfcr","config_merge_touch_ups":"Nachputzen innerhalb von 5 Minuten zur Sitzung z\xe4hlen","summary_like_handle":"20 s (wie am Griff)","week_morning":"morgens","week_midday":"mittags","week_evening":"abends","week_place_open":"noch offen","week_place_live":"wird gerade geputzt","week_place_missed":"nicht geputzt","week_place_unknown":"keine Daten","week_goal":"{n} von {goal} geputzt","week_complete":"{n} vollst\xe4ndig","week_streak":"{n} Tage","week_streak_more":"{n}+ Tage","week_streak_title":"Zweimal am Tag geputzt, {n} Tage in Folge","week_legend_missed":"nicht geputzt","week_no_older":"keine Daten so weit zur\xfcck","week_prev":"7 Tage zur\xfcck","week_next":"7 Tage vor","week_back":"Zur\xfcck zu den letzten 7 Tagen","daily_verdict_full":"vollst\xe4ndig","daily_verdict_stopped":"zu fr\xfch beendet","daily_verdict_high":"zu fest gedr\xfcckt","daily_pressure_ok":"Druck ok","group_charging":"Ladeanzeige","config_show_charging":"Batterie anzeigen, w\xe4hrend die B\xfcrste l\xe4dt","config_charging_until":"Anzeigen bis zu einem Ladestand von","heads_title":"B\xfcrstenk\xf6pfe von {name}","heads_new":"Neuer B\xfcrstenkopf: Geh\xf6rt er {name}?","heads_off_title":"B\xfcrstenk\xf6pfe werden nicht gespeichert","heads_off":"Schalte in den Optionen der Philips-Sonicare-Integration \u201EB\xfcrstenkopf je Sitzung speichern\u201C ein. Fehlt die Option, aktualisiere die Integration.","heads_none":"{name} hat noch keinen B\xfcrstenkopf.","heads_open":"Noch nicht zugeordnet","heads_add":"Zu {name} hinzuf\xfcgen","heads_not":"Nicht von {name}","heads_remove":"Entfernen","heads_on_handle":"aufgesteckt","heads_off_handle":"Steckt gerade nicht auf der Zahnb\xfcrste","heads_all":"Alle {n} anzeigen","heads_fewer":"Weniger anzeigen","heads_worn":"{n} % verbraucht","heads_fetching":"B\xfcrstenk\xf6pfe werden abgerufen: {done} von {total} Sitzungen","heads_waiting":"Bei {n} Sitzungen fehlt noch der B\xfcrstenkopf. Bitte die Zahnb\xfcrste aufwecken.","heads_saved":"Gespeichert.","heads_undo":"R\xfcckg\xe4ngig","heads_failed":"Das hat nicht geklappt. Bitte versuche es noch einmal.","heads_close":"Schlie\xdfen","head_unsure":"Wessen Sitzung?","head_unassigned":"B\xfcrstenkopf noch nicht zugeordnet","head_pending":"B\xfcrstenkopf noch nicht abgerufen","head_unread":"B\xfcrstenkopf nicht erkannt","legend_unsure":"B\xfcrstenkopf nicht erkannt oder noch nicht zugeordnet, z\xe4hlt nicht mit","config_person":"Person (optional)","config_person_hint":"Zeigt nur die Sitzungen dieser Person, unterschieden am B\xfcrstenkopf. Eine Karte je Person.","config_person_hint_order":"Zeigt nur die Sitzungen dieser Person. Eine Karte je Person.","order_title":"Gemeinsame B\xfcrste","order_note":"Gilt f\xfcr alle Karten dieser B\xfcrste. Die Zuordnung ist eine Sch\xe4tzung.","order_first":"putzt zuerst","order_next":"putzt danach","order_up":"Nach oben","order_down":"Nach unten","order_add":"Person hinzuf\xfcgen","order_one":"Nur einmal geputzt \u2013 wer war es?","order_some":"Nur {n}-mal geputzt \u2013 wer war es?","order_open":"Unklar","order_save":"F\xfcr alle Karten speichern","order_unsaved":"Noch nicht gespeichert.","order_two":"F\xfcge eine zweite Person hinzu.","order_half":"W\xe4hle so viele Personen, wie geputzt haben, oder \u201EUnklar\u201C.","order_edit":"Eine Sch\xe4tzung. \xc4nderbar im Karten-Editor.","order_admin":"Das kann nur ein Administrator \xe4ndern.","order_unsupported":"Ben\xf6tigt Home Assistant 2025.12 oder neuer.","order_setup":"Lege im Karten-Editor unter \u201EGemeinsame B\xfcrste\u201C fest, wer wann putzt.","order_not_in":"{name} ist dieser B\xfcrste nicht zugeordnet. Im Karten-Editor unter \u201EGemeinsame B\xfcrste\u201C hinzuf\xfcgen.","order_unset":"noch nichts festgelegt","order_more":"mehr Sitzungen als Personen","order_fewer":"nicht alle haben geputzt","order_vague":"Uhrzeit nur auf die Stunde bekannt","order_tentative":"vorl\xe4ufig","order_legend":"unklar, z\xe4hlt nicht mit","order_legend_tentative":"vorl\xe4ufig","order_by_time":"Nach Uhrzeit","order_by_order":"Nach Reihenfolge","order_by_time_hint":"Wenn jeder zu seiner eigenen Zeit putzt. Au\xdferhalb dieser Zeiten bleibt eine Sitzung unklar (?).","order_by_order_hint":"Wenn ihr immer in derselben Reihenfolge nacheinander putzt.","order_when_fewer":"Wenn nicht alle geputzt haben","order_from":"von","order_until":"bis","order_overlap":"{name} und {other} \xfcberschneiden sich.","order_time_bad":"{name}: Beginn und Ende angeben, morgens zwischen 3:00 und 14:00, abends zwischen 14:00 und 3:00.","order_time_none":"Gib f\xfcr {name} mindestens eine Zeit an.","order_outside":"au\xdferhalb der festgelegten Zeiten","order_off":"nicht mit dieser B\xfcrste","order_preview":"Vorschau mit den letzten Sitzungen","week_streak_title_once":"Einmal am Tag geputzt, {n} Tage in Folge","week_streak_title_thrice":"Dreimal am Tag geputzt, {n} Tage in Folge","order_unsaved_hint":"Noch nicht gespeichert. Der Speichern-Knopf des Dialogs reicht daf\xfcr nicht, nimm \u201EF\xfcr alle Karten speichern\u201C.","give_title":"Person \xe4ndern","give_auto":"Automatisch","give_by_hand":"von Hand","give_estimated":"gesch\xe4tzt","gaps_title":"Geputzt, mit L\xfccken","gaps_sides":"Au\xdfen {x} von 4 \xb7 Innen {y} von 4","zone_outer":"{zone} au\xdfen","zone_inner":"{zone} innen","zones_short":"Zu kurz","zones_missed":"Nicht geputzt","awaiting_title":"Zahnb\xfcrste ist wach","awaiting_text":"Die n\xe4chste Abfrage holt die Sitzung","head_title":"B\xfcrstenkopf","head_days_left":"Verbleibende Tage: {n}","head_since":"seit {date}","head_new":"Neuer Kopf","head_reset_ask":"Neuen B\xfcrstenkopf aufgesetzt?","head_reset_note":"Die B\xfcrste z\xe4hlt dann wieder von {n} Tagen. Das l\xe4sst sich nicht r\xfcckg\xe4ngig machen.","head_reset_note_wear":"Der Verschlei\xdf beginnt dann bei null. Das Datum l\xe4sst sich am Ger\xe4t \u201EB\xfcrstenkopf\u201C \xe4ndern.","head_reset_none":"Diese B\xfcrste erkennt ihren Kopf nicht selbst. Trag ein, seit wann er benutzt wird, dann zeigt die Karte, wann ein neuer f\xe4llig ist.","head_enter_date":"Datum eintragen","head_just_changed":"Gerade gewechselt","head_reset_yes":"Ja, zur\xfccksetzen","head_reset_cancel":"Abbrechen","head_reset_busy":"Wird zur\xfcckgesetzt\u2026","head_reset_done":"Zur\xfcckgesetzt.","head_reset_failed":"Die B\xfcrste hat nicht geantwortet. Kurz einschalten und noch einmal versuchen.","head_reset_retry":"Noch einmal"}');


var $450b7740649a7c34$exports = {};
$450b7740649a7c34$exports = JSON.parse('{"card_description":"Live poetsen, terugblik op de sessie en weekoverzicht voor elektrische tandenborstels","suggestion_compact":"Compact","config_view":"Weergave","view_card":"Volledige kaart","view_tile":"Tegel","view_week":"Week","tile_expand":"Volledige kaart tonen","tile_collapse":"Terug naar de tegel","tile_battery_low":"Batterij bijna leeg","tile_head_worn":"Vervang de opzetborstel","tile_last_seen":"Laatst verbonden {time}","conn_via_charger":"Live-gegevens via het oplaadstation","conn_charger_paired":"Oplaadstation gekoppeld","conn_bt_active":"Live-gegevens via Bluetooth","conn_bt_reading":"Opgeslagen sessies worden via Bluetooth gelezen","conn_bt_connected":"Bluetooth verbonden","conn_bt_charger_active":"Live data via Bluetooth naar het laadstation","conn_bt_charger_connected":"Via Bluetooth verbonden met het laadstation","conn_bt_near":"Binnen bereik, niet verbonden","conn_bt_disconnected":"Geen Bluetooth-verbinding","conn_bridge_online":"ESP-bridge online","conn_bridge_active":"ESP-bridge draagt live gegevens over","conn_bridge_offline":"ESP-bridge offline","conn_gateway_online":"MQTT-gateway online","conn_gateway_active":"MQTT-gateway draagt live-gegevens","conn_gateway_offline":"MQTT-gateway offline","conn_device_info":"Apparaatinformatie","chip_battery":"Batterij","chip_pressure":"Druk","chip_intensity":"Intensiteit","chip_mode":"Modus","chip_score":"Score","chip_head":"Kop","chip_head_days":"Kop \xb7 dagen","chip_head_time":"Kop \xb7 tijd","chip_battery_time":"Looptijd","chip_head_type":"Koptype","session":"Sessie","complete":"Afgerond","done_title":"Klaar met poetsen!","recap_source_live":"Het einde van deze sessie is meegekeken","recap_source_history":"Gereconstrueerd uit de geschiedenis","recap_source_device":"Uit het geheugen van de borstel gelezen","recap_source_counted":"Door Home Assistant meegeteld tijdens het poetsen","recap_source_reading":"Afgeleid uit de waarden die na de sessie bleven staan","done_zones":"Alle zones afgerond","aborted_title":"Poetsen voortijdig gestopt","aborted_zones":"{x} van {y} zones afgerond","smiley_unknown_hint":"Onbekend displaygezicht \u2014 meld het in issue #20","verdict_computed":"Berekend uit de sessie, niet getoond door de borstel","pressure_low":"Laag","pressure_normal":"Normaal","pressure_medium":"Midden","pressure_high":"Hoog","pressure_button_pressed":"Knop ingedrukt","pressure_power_button_pressed":"Aan/uit-knop ingedrukt","intensity_low":"Laag","intensity_medium":"Midden","intensity_high":"Hoog","status_idle":"Rustend","status_running":"Draait","status_charging":"Opladen","charging_full":"Volledig opgeladen","status_selection_menu":"Selectie Menu","status_initializing":"Verbinden\u2026","status_syncing":"Synchroniseren\u2026","sync_progress":"{done} van {total} sessies","status_unavailable":"Niet beschikbaar","status_unknown":"Onbekend","status_off":"Uit","status_standby":"Standby","status_run":"Draait","status_charge":"Laden","status_shutdown":"Afsluiten","status_post_brushing_statistics":"Samenvatting","status_post_brushing_summary":"Samenvatting","status_session_summary":"Samenvatting","status_setup":"Instellen","status_sleeping":"Slaapstand","status_transport":"Transport","status_flight_menu":"Vliegtuigmenu","status_charge_forbidden":"Opladen geblokkeerd","status_final_test":"Eindtest","status_pcb_test":"PCB-test","status_calibration_test":"Kalibratietest","status_validate":"Controle","status_background":"Achtergrond","zone_upper_right":"Boven rechts","zone_upper_front":"Boven voor","zone_upper_left":"Boven links","zone_lower_left":"Onder links","zone_lower_front":"Onder voor","zone_lower_right":"Onder rechts","mode_daily_clean":"Dagelijkse reiniging","mode_deep_clean":"Diepe reiniging","mode_gum_care":"Tandvleesverzorging","mode_intense":"Intens","mode_massage":"Massage","mode_off":"Uit","mode_sensitive":"Gevoelige tanden","mode_settings":"Instellingen","mode_super_sensitive":"Supergevoelig","mode_tongue_clean":"Tongreiniging","mode_tongue_cleaning":"Tongreiniging","mode_turbo":"Turbo","mode_whiten":"Bleken","mode_whitening":"Bleken","mode_gentle_white":"Gentle White","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Smart Adapt","mode_unknown":"Onbekend","mode_clean":"Reinigen","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"Tandvleesgezondheid","mode_deep_clean_plus":"Diepe reiniging+","mode_tongue_care":"Tongreiniging","mode_mode_1":"Modus 1","mode_mode_2":"Modus 2","mode_mode_3":"Modus 3","config_device":"Apparaat","config_title":"Titel (optioneel)","config_subtitle":"Toon apparaatnaam als onderschrift","config_hold_duration":"Voltooide sessie tonen gedurende","config_show_verdict":"Sessiebeoordeling tonen","config_device_recap":"Eigen registratie van het apparaat gebruiken","config_history_recap":"Gemiste sessies uit de geschiedenis herstellen","hold_until_next_session":"Tot de volgende sessie","completed_just_now":"zojuist","completed_ago_minutes":"{n} min geleden","config_accent_color":"Accentkleur","config_accent_color_ring":"Laat leeg om de ringkleur van de borstel te volgen:","config_accent_style":"Accentkleur tonen","accent_style_header":"Hele koptekst","accent_style_icon":"Ring om het pictogram","config_chips_position":"Positie van de chips","chips_position_top":"Boven de tanden","chips_position_bottom":"Onderaan","config_tooth_color":"Tandkleur","config_tooth_colors":"Tandkleuren","color_tooth":"Tanden","color_active":"Actief","color_done":"Klaar","config_active_color":"Kleur actieve zone","config_done_color":"Kleur voltooide zone","config_num_sectors":"Aantal zones","config_sector_order":"Zonevolgorde","config_layout":"Lay-out","config_layout_hint":"Plaats elke waarde als chip (max. 4) of als hoek-markering. Elke waarde \xe9\xe9n keer.","config_layout_chips":"Chips (max. 4)","config_layout_chip":"Chip","config_layout_corners":"Hoek-markeringen","config_head_display":"Kop-waarde","head_display_remaining":"% resterend","head_display_used":"% gebruikt","head_display_sessions":"Resterende sessies","config_progress_size":"Voortgangsbalk-grootte","progress_size_slim":"Smal (standaard)","progress_size_bold":"Dik","progress_size_xl":"Extra groot","config_scale":"Schaal (weergave, status & voortgang)","layout_none":"\u2014 Geen \u2014","pos_top_left":"Linksboven","pos_top_right":"Rechtsboven","pos_bottom_left":"Linksonder","pos_bottom_right":"Rechtsonder","config_show_header":"Koptekst tonen","config_tooth_style":"Stijl","tooth_style_teeth":"Tandenring (standaard)","tooth_style_none":"Verborgen \u2014 grote timer + voortgangsbalk","group_device":"Apparaat","group_header":"Koptekst","group_teeth":"Visualisatie","group_recap":"Sessieoverzicht","config_show_recap":"Sessieoverzicht tonen","group_sectors":"Zones","group_value_display":"Waardeweergave","config_value_display_hint":"Deze instellingen gelden alleen wanneer de waarde ook wordt weergegeven, dus geplaatst als chip of hoek-markering.","config_sector_mode_device":"Zones gerapporteerd door apparaat","config_sector_mode_time":"Zones berekend op basis van routine tijd","config_sector_revisit_hint":"Let op: sommige modi bezoeken bepaalde zones opnieuw (bijv. Sonicare White+ poetst de voortanden nogmaals). Een afwijkende volgorde kan in die modi verwarrend zijn als de startzone-voorkeur van de borstel niet wordt aangepast.","config_select_device":"Vul het apparaat-id in","device_not_found":"Tandenborstel-apparaat niet gevonden \u2014 kies je apparaat in de kaart-editor.","config_reset_all":"Alle opties resetten","config_reset_all_confirm":"Alle opties terugzetten naar standaard? De apparaatkeuze blijft behouden.","daily_today":"Vandaag","day_yesterday":"Gisteren","day_prev":"Vorige dag","day_next":"Volgende dag","day_back":"Terug naar vandaag","daily_count":"{n} van {goal} gepoetst","day_all_open":"Alle sessies van deze dag tonen","day_all_count":"{n} sessies","day_all_count_one":"{n} sessie","daily_not_yet":"Vandaag nog niet gepoetst","daily_last":"laatst {when}","daily_yesterday":"gisteren {time}","daily_done":"Voltooid","daily_stopped":"Vroegtijdig gestopt","daily_open":"Deze sessie tonen","daily_back":"Terug naar vandaag","config_idle_view":"Tonen als er niet gepoetst wordt","config_idle_view_teeth":"Gebit","config_idle_view_today":"Sessies van vandaag","week_title":"Afgelopen 7 dagen","week_count":"{n}\xd7 gepoetst","week_pressure_high":"te hard gepoetst","week_pressure_firm":"iets te hard gepoetst","week_pressure_ok":"druk in orde","week_pressure_unknown":"geen drukgegevens","week_seen_only":"Mogelijk onvolledig \u2013 alleen binnen bereik vastgelegd","week_avg":"\u2300 {t}","week_empty":"Nog geen poetsgegevens","week_empty_range":"Geen gegevens voor deze dagen","week_legend_full":"volledig","legend_title":"Legenda","legend_status":"Status","legend_open":"Legenda tonen","legend_close":"Legenda sluiten","legend_stopped":"vroeg gestopt \u2013 gevuld zover gepoetst","legend_touchup":"binnen 5 minuten nagepoetst, telt mee met de sessie","legend_tap":"Tik op een sessie voor details.","config_show_legend":"Legenda achter een \u24D8 in dag- en weekweergave","week_legend_stopped":"te vroeg gestopt","week_legend_ok":"druk ok","week_legend_high":"te hard","week_legend_firm":"iets te hard","week_legend_unknown":"geen waarde","config_idle_view_week":"Afgelopen 7 dagen","config_daily_sessions":"Sessies per dag","config_midday_from":"Middag vanaf","config_midday_until":"Middag tot","config_summary_duration":"Afgeronde sessie tonen gedurende","config_merge_touch_ups":"Napoetsen binnen 5 minuten bij de sessie optellen","summary_like_handle":"20 s (zoals het handvat)","week_morning":"ochtend","week_midday":"middag","week_evening":"avond","week_place_open":"nog open","week_place_live":"wordt nu gepoetst","week_place_missed":"niet gepoetst","week_place_unknown":"geen gegevens","week_goal":"{n} van {goal} gepoetst","week_complete":"{n} volledig","week_streak":"{n} dagen","week_streak_more":"{n}+ dagen","week_streak_title":"Twee keer per dag gepoetst, {n} dagen op rij","week_legend_missed":"niet gepoetst","week_no_older":"geen gegevens zo ver terug","week_prev":"Vorige 7 dagen","week_next":"Volgende 7 dagen","week_back":"Terug naar de laatste 7 dagen","daily_verdict_full":"volledig","daily_verdict_stopped":"te vroeg gestopt","daily_verdict_high":"te hard gepoetst","daily_pressure_ok":"druk ok","group_charging":"Laadweergave","config_show_charging":"Batterij tonen terwijl de borstel oplaadt","config_charging_until":"Tonen tot een batterijniveau van","heads_title":"Opzetborstels van {name}","heads_new":"Nieuwe opzetborstel: is die van {name}?","heads_off_title":"Opzetborstels worden niet opgeslagen","heads_off":"Zet in de opties van de Philips Sonicare-integratie \u201CRecord the brush head of each session\u201D aan. Ontbreekt de optie, werk de integratie dan bij.","heads_none":"{name} heeft nog geen opzetborstel.","heads_open":"Nog niet toegewezen","heads_add":"Toevoegen aan {name}","heads_not":"Niet van {name}","heads_remove":"Verwijderen","heads_on_handle":"op het handvat","heads_off_handle":"Zit nu niet op de tandenborstel","heads_all":"Alle {n} tonen","heads_fewer":"Minder tonen","heads_worn":"{n}% versleten","heads_fetching":"Opzetborstels ophalen: {done} van {total} sessies","heads_waiting":"Bij {n} sessies ontbreekt de opzetborstel nog. Maak de tandenborstel wakker.","heads_saved":"Opgeslagen.","heads_undo":"Ongedaan maken","heads_failed":"Dat is niet gelukt. Probeer het opnieuw.","heads_close":"Sluiten","head_unsure":"Wiens sessie?","head_unassigned":"opzetborstel nog niet toegewezen","head_pending":"opzetborstel nog niet opgehaald","head_unread":"opzetborstel niet herkend","legend_unsure":"opzetborstel niet herkend of nog niet toegewezen; telt niet mee","config_person":"Persoon (optioneel)","config_person_hint":"Toont alleen de sessies van deze persoon, onderscheiden op opzetborstel. E\xe9n kaart per persoon.","config_person_hint_order":"Toont alleen de sessies van deze persoon. E\xe9n kaart per persoon.","order_title":"Gedeelde borstel","order_note":"Geldt voor alle kaarten van deze borstel. De toewijzing is een schatting.","order_first":"poetst eerst","order_next":"poetst daarna","order_up":"Omhoog","order_down":"Omlaag","order_add":"Persoon toevoegen","order_one":"Maar \xe9\xe9n keer gepoetst \u2013 wie was het?","order_some":"Maar {n} keer gepoetst \u2013 wie waren het?","order_open":"Onduidelijk","order_save":"Opslaan voor alle kaarten","order_unsaved":"Nog niet opgeslagen.","order_two":"Voeg een tweede persoon toe.","order_half":"Kies evenveel personen als er sessies waren, of \u2018Onduidelijk\u2019.","order_edit":"Een schatting. Te wijzigen in de kaarteditor.","order_admin":"Alleen een beheerder kan dit wijzigen.","order_unsupported":"Vereist Home Assistant 2025.12 of nieuwer.","order_setup":"Stel in de kaarteditor onder \u2018Gedeelde borstel\u2019 in wie wanneer poetst.","order_not_in":"{name} hoort nog niet bij deze borstel. Voeg toe in de kaarteditor onder \u2018Gedeelde borstel\u2019.","order_unset":"nog niets ingesteld","order_more":"meer sessies dan personen","order_fewer":"niet iedereen heeft gepoetst","order_vague":"tijd alleen op het uur bekend","order_tentative":"voorlopig","order_legend":"onduidelijk, telt niet mee","order_legend_tentative":"voorlopig","order_by_time":"Op tijd","order_by_order":"Op volgorde","order_by_time_hint":"Als iedereen op een eigen tijd poetst. Een sessie buiten deze tijden blijft onduidelijk (?).","order_by_order_hint":"Als jullie altijd na elkaar in dezelfde volgorde poetsen.","order_when_fewer":"Als niet iedereen heeft gepoetst","order_from":"van","order_until":"tot","order_overlap":"{name} en {other} overlappen.","order_time_bad":"{name}: vul begin en einde in, \'s ochtends tussen 3:00 en 14:00, \'s avonds tussen 14:00 en 3:00.","order_time_none":"Vul minstens \xe9\xe9n tijd in voor {name}.","order_outside":"buiten de ingestelde tijden","order_off":"niet met deze borstel","order_preview":"Voorbeeld met de laatste sessies","week_streak_title_once":"E\xe9n keer per dag gepoetst, {n} dagen op rij","week_streak_title_thrice":"Drie keer per dag gepoetst, {n} dagen op rij","order_unsaved_hint":"Nog niet opgeslagen. De opslaanknop van dit venster is niet genoeg, gebruik \u2018Opslaan voor alle kaarten\u2019.","give_title":"Persoon wijzigen","give_auto":"Automatisch","give_by_hand":"handmatig","give_estimated":"geschat","gaps_title":"Gepoetst, met gaten","gaps_sides":"Buiten {x} van 4 \xb7 Binnen {y} van 4","zone_outer":"{zone} buiten","zone_inner":"{zone} binnen","zones_short":"Te kort","zones_missed":"Niet gepoetst","awaiting_title":"Tandenborstel is wakker","awaiting_text":"De volgende update haalt de sessie op","head_title":"Opzetborstel","head_days_left":"Resterende dagen: {n}","head_since":"sinds {date}","head_new":"Nieuwe opzetborstel","head_reset_ask":"Nieuwe opzetborstel geplaatst?","head_reset_note":"De borstel telt dan weer vanaf {n} dagen. Dit kan niet ongedaan worden gemaakt.","head_reset_note_wear":"De slijtage begint dan bij nul. De datum is te wijzigen op het apparaat van de opzetborstel.","head_reset_none":"Deze tandenborstel merkt niet wanneer de opzetborstel wordt vervangen. Vul in sinds wanneer hij in gebruik is, dan toont de kaart wanneer een nieuwe nodig is.","head_enter_date":"Datum invullen","head_just_changed":"Net vervangen","head_reset_yes":"Ja, resetten","head_reset_cancel":"Annuleren","head_reset_busy":"Wordt gereset\u2026","head_reset_done":"Gereset.","head_reset_failed":"De borstel reageerde niet. Zet hem even aan en probeer het opnieuw.","head_reset_retry":"Opnieuw proberen"}');


var $23fa3c3f63e48c30$exports = {};
$23fa3c3f63e48c30$exports = JSON.parse('{"card_description":"\u0427\u0438\u0441\u0442\u043A\u0430 \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438, \u0438\u0442\u043E\u0433\u0438 \u0441\u0435\u0430\u043D\u0441\u0430 \u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u0437\u0430 \u043D\u0435\u0434\u0435\u043B\u044E \u0434\u043B\u044F \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0437\u0443\u0431\u043D\u044B\u0445 \u0449\u0451\u0442\u043E\u043A","suggestion_compact":"\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430\u044F","config_view":"\u0412\u0438\u0434","view_card":"\u041F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430","view_tile":"\u041F\u043B\u0438\u0442\u043A\u0430","view_week":"\u041D\u0435\u0434\u0435\u043B\u044F","tile_expand":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u043E\u043B\u043D\u0443\u044E \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443","tile_collapse":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043F\u043B\u0438\u0442\u043A\u0435","tile_battery_low":"\u0411\u0430\u0442\u0430\u0440\u0435\u044F \u043F\u043E\u0447\u0442\u0438 \u0440\u0430\u0437\u0440\u044F\u0436\u0435\u043D\u0430","tile_head_worn":"\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u0435 \u043D\u0430\u0441\u0430\u0434\u043A\u0443","tile_last_seen":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 {time}","conn_via_charger":"\u0414\u0430\u043D\u043D\u044B\u0435 \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0447\u0435\u0440\u0435\u0437 \u0437\u0430\u0440\u044F\u0434\u043D\u0443\u044E \u0441\u0442\u0430\u043D\u0446\u0438\u044E","conn_charger_paired":"\u0417\u0430\u0440\u044F\u0434\u043D\u0430\u044F \u0441\u0442\u0430\u043D\u0446\u0438\u044F \u0441\u043E\u043F\u0440\u044F\u0436\u0435\u043D\u0430","conn_bt_active":"\u0414\u0430\u043D\u043D\u044B\u0435 \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043F\u043E Bluetooth","conn_bt_reading":"\u0427\u0442\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u0441\u0435\u0430\u043D\u0441\u043E\u0432 \u043F\u043E Bluetooth","conn_bt_connected":"Bluetooth \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D","conn_bt_charger_active":"\u0414\u0430\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u044E\u0442\u0441\u044F \u043F\u043E Bluetooth \u043D\u0430 \u0437\u0430\u0440\u044F\u0434\u043D\u0443\u044E \u0441\u0442\u0430\u043D\u0446\u0438\u044E","conn_bt_charger_connected":"Bluetooth \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D \u043A \u0437\u0430\u0440\u044F\u0434\u043D\u043E\u0439 \u0441\u0442\u0430\u043D\u0446\u0438\u0438","conn_bt_near":"\u0412 \u0437\u043E\u043D\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F, \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430","conn_bt_disconnected":"\u041D\u0435\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043F\u043E Bluetooth","conn_bridge_online":"ESP-\u043C\u043E\u0441\u0442 \u0432 \u0441\u0435\u0442\u0438","conn_bridge_active":"ESP-\u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u0434\u0430\u043D\u043D\u044B\u0435","conn_bridge_offline":"ESP-\u043C\u043E\u0441\u0442 \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438","conn_gateway_online":"MQTT-\u0448\u043B\u044E\u0437 \u0432 \u0441\u0435\u0442\u0438","conn_gateway_active":"MQTT-\u0448\u043B\u044E\u0437 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438","conn_gateway_offline":"MQTT-\u0448\u043B\u044E\u0437 \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438","conn_device_info":"\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E\u0431 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435","chip_battery":"\u0411\u0430\u0442\u0430\u0440\u0435\u044F","chip_pressure":"\u041D\u0430\u0436\u0438\u043C","chip_intensity":"\u0418\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C","chip_mode":"\u0420\u0435\u0436\u0438\u043C","chip_score":"\u041E\u0446\u0435\u043D\u043A\u0430","chip_head":"\u041D\u0430\u0441\u0430\u0434\u043A\u0430","chip_head_days":"\u041D\u0430\u0441\u0430\u0434\u043A\u0430 \xb7 \u0434\u043D\u0438","chip_head_time":"\u041D\u0430\u0441\u0430\u0434\u043A\u0430 \xb7 \u0432\u0440\u0435\u043C\u044F","chip_battery_time":"\u0425\u0432\u0430\u0442\u0438\u0442 \u043D\u0430","chip_head_type":"\u0422\u0438\u043F \u043D\u0430\u0441\u0430\u0434\u043A\u0438","session":"\u0421\u0435\u0430\u043D\u0441","complete":"\u0413\u043E\u0442\u043E\u0432\u043E","done_title":"\u0427\u0438\u0441\u0442\u043A\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430!","recap_source_live":"\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u0435 \u0441\u0435\u0430\u043D\u0441\u0430 \u043E\u0442\u0441\u043B\u0435\u0436\u0435\u043D\u043E","recap_source_history":"\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0438\u0437 \u0438\u0441\u0442\u043E\u0440\u0438\u0438","recap_source_device":"\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E \u0438\u0437 \u043F\u0430\u043C\u044F\u0442\u0438 \u0449\u0451\u0442\u043A\u0438","recap_source_counted":"\u041F\u043E\u0434\u0441\u0447\u0438\u0442\u0430\u043D\u043E Home Assistant \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0447\u0438\u0441\u0442\u043A\u0438","recap_source_reading":"\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043E \u043F\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F\u043C, \u043E\u0441\u0442\u0430\u0432\u0448\u0438\u043C\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0447\u0438\u0441\u0442\u043A\u0438","done_zones":"\u0412\u0441\u0435 \u0437\u043E\u043D\u044B \u0433\u043E\u0442\u043E\u0432\u044B","aborted_title":"\u0427\u0438\u0441\u0442\u043A\u0430 \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430 \u0440\u0430\u043D\u044C\u0448\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u0438","aborted_zones":"\u0413\u043E\u0442\u043E\u0432\u043E \u0437\u043E\u043D: {x} \u0438\u0437 {y}","smiley_unknown_hint":"\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043D\u0430 \u0434\u0438\u0441\u043F\u043B\u0435\u0435 \u2014 \u0441\u043E\u043E\u0431\u0449\u0438\u0442\u0435 \u0432 issue #20","verdict_computed":"\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u043E \u043F\u043E \u0441\u0435\u0430\u043D\u0441\u0443, \u0430 \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0449\u0451\u0442\u043A\u043E\u0439","pressure_low":"\u0421\u043B\u0430\u0431\u044B\u0439","pressure_normal":"\u041D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u044B\u0439","pressure_medium":"\u0421\u0440\u0435\u0434\u043D\u0438\u0439","pressure_high":"\u0421\u0438\u043B\u044C\u043D\u044B\u0439","pressure_button_pressed":"\u041D\u0430\u0436\u0430\u0442\u0430 \u043A\u043D\u043E\u043F\u043A\u0430","pressure_power_button_pressed":"\u041D\u0430\u0436\u0430\u0442\u0430 \u043A\u043D\u043E\u043F\u043A\u0430 \u043F\u0438\u0442\u0430\u043D\u0438\u044F","intensity_low":"\u041D\u0438\u0437\u043A\u0430\u044F","intensity_medium":"\u0421\u0440\u0435\u0434\u043D\u044F\u044F","intensity_high":"\u0412\u044B\u0441\u043E\u043A\u0430\u044F","status_idle":"\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435","status_running":"\u0427\u0438\u0441\u0442\u043A\u0430","status_charging":"\u0417\u0430\u0440\u044F\u0434\u043A\u0430","charging_full":"\u041F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u0430","status_selection_menu":"\u041C\u0435\u043D\u044E \u0432\u044B\u0431\u043E\u0440\u0430","status_initializing":"\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026","status_syncing":"\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F\u2026","sync_progress":"{done} \u0438\u0437 {total} \u0441\u0435\u0430\u043D\u0441\u043E\u0432","status_unavailable":"\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E","status_unknown":"\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E","status_off":"\u0412\u044B\u043A\u043B.","status_standby":"\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435","status_run":"\u0427\u0438\u0441\u0442\u043A\u0430","status_charge":"\u0417\u0430\u0440\u044F\u0434\u043A\u0430","status_shutdown":"\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435","status_post_brushing_statistics":"\u0418\u0442\u043E\u0433\u0438 \u0447\u0438\u0441\u0442\u043A\u0438","status_post_brushing_summary":"\u0418\u0442\u043E\u0433\u0438 \u0447\u0438\u0441\u0442\u043A\u0438","status_session_summary":"\u0418\u0442\u043E\u0433\u0438 \u0447\u0438\u0441\u0442\u043A\u0438","status_setup":"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430","status_sleeping":"\u0421\u043F\u044F\u0449\u0438\u0439 \u0440\u0435\u0436\u0438\u043C","status_transport":"\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C","status_flight_menu":"\u041C\u0435\u043D\u044E \u043F\u043E\u043B\u0451\u0442\u0430","status_charge_forbidden":"\u0417\u0430\u0440\u044F\u0434\u043A\u0430 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u0430","status_final_test":"\u0424\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0442\u0435\u0441\u0442","status_pcb_test":"\u0422\u0435\u0441\u0442 \u043F\u043B\u0430\u0442\u044B","status_calibration_test":"\u0422\u0435\u0441\u0442 \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0438","status_validate":"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430","status_background":"\u0424\u043E\u043D\u043E\u0432\u044B\u0439 \u0440\u0435\u0436\u0438\u043C","zone_upper_right":"\u0421\u0432\u0435\u0440\u0445\u0443 \u0441\u043F\u0440\u0430\u0432\u0430","zone_upper_front":"\u0421\u0432\u0435\u0440\u0445\u0443 \u0441\u043F\u0435\u0440\u0435\u0434\u0438","zone_upper_left":"\u0421\u0432\u0435\u0440\u0445\u0443 \u0441\u043B\u0435\u0432\u0430","zone_lower_left":"\u0421\u043D\u0438\u0437\u0443 \u0441\u043B\u0435\u0432\u0430","zone_lower_front":"\u0421\u043D\u0438\u0437\u0443 \u0441\u043F\u0435\u0440\u0435\u0434\u0438","zone_lower_right":"\u0421\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0430","mode_daily_clean":"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0430\u044F \u0447\u0438\u0441\u0442\u043A\u0430","mode_deep_clean":"\u0413\u043B\u0443\u0431\u043E\u043A\u0430\u044F \u0447\u0438\u0441\u0442\u043A\u0430","mode_gum_care":"\u0423\u0445\u043E\u0434 \u0437\u0430 \u0434\u0451\u0441\u043D\u0430\u043C\u0438","mode_intense":"\u0418\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u044B\u0439","mode_massage":"\u041C\u0430\u0441\u0441\u0430\u0436","mode_off":"\u0412\u044B\u043A\u043B.","mode_sensitive":"\u0411\u0435\u0440\u0435\u0436\u043D\u044B\u0439","mode_settings":"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","mode_super_sensitive":"\u042D\u043A\u0441\u0442\u0440\u0430 \u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0439","mode_tongue_clean":"\u0427\u0438\u0441\u0442\u043A\u0430 \u044F\u0437\u044B\u043A\u0430","mode_tongue_cleaning":"\u0427\u0438\u0441\u0442\u043A\u0430 \u044F\u0437\u044B\u043A\u0430","mode_turbo":"\u0422\u0443\u0440\u0431\u043E","mode_whiten":"\u041E\u0442\u0431\u0435\u043B\u0438\u0432\u0430\u043D\u0438\u0435","mode_whitening":"\u041E\u0442\u0431\u0435\u043B\u0438\u0432\u0430\u043D\u0438\u0435","mode_gentle_white":"Gentle White","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Smart Adapt","mode_unknown":"\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439","mode_clean":"\u0427\u0438\u0441\u0442\u043A\u0430","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435 \u0434\u0451\u0441\u0435\u043D","mode_deep_clean_plus":"\u0413\u043B\u0443\u0431\u043E\u043A\u0430\u044F \u0447\u0438\u0441\u0442\u043A\u0430+","mode_tongue_care":"\u0423\u0445\u043E\u0434 \u0437\u0430 \u044F\u0437\u044B\u043A\u043E\u043C","mode_mode_1":"\u0420\u0435\u0436\u0438\u043C 1","mode_mode_2":"\u0420\u0435\u0436\u0438\u043C 2","mode_mode_3":"\u0420\u0435\u0436\u0438\u043C 3","config_device":"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","config_title":"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A (\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)","config_subtitle":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0438\u043C\u044F \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u043A\u0430\u043A \u043F\u043E\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A","config_hold_duration":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0439 \u0441\u0435\u0430\u043D\u0441","config_show_verdict":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043E\u0446\u0435\u043D\u043A\u0443 \u0441\u0435\u0430\u043D\u0441\u0430","config_device_recap":"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C \u0441\u0430\u043C\u043E\u0433\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430","config_history_recap":"\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0442\u044C \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u0438\u0437 \u0438\u0441\u0442\u043E\u0440\u0438\u0438","hold_until_next_session":"\u0414\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0441\u0435\u0430\u043D\u0441\u0430","completed_just_now":"\u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E","completed_ago_minutes":"{n} \u043C\u0438\u043D \u043D\u0430\u0437\u0430\u0434","config_accent_color":"\u0410\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442","config_accent_color_ring":"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u0443\u0441\u0442\u044B\u043C, \u0447\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0446\u0432\u0435\u0442 \u043A\u043E\u043B\u044C\u0446\u0430 \u0449\u0451\u0442\u043A\u0438:","config_accent_style":"\u0413\u0434\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442","accent_style_header":"\u0412\u0435\u0441\u044C \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A","accent_style_icon":"\u041A\u043E\u043B\u044C\u0446\u043E \u0432\u043E\u043A\u0440\u0443\u0433 \u0437\u043D\u0430\u0447\u043A\u0430","config_chips_position":"\u0420\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0447\u0438\u043F\u043E\u0432","chips_position_top":"\u041D\u0430\u0434 \u0437\u0443\u0431\u0430\u043C\u0438","chips_position_bottom":"\u0412\u043D\u0438\u0437\u0443","config_tooth_color":"\u0426\u0432\u0435\u0442 \u0437\u0443\u0431\u043E\u0432","config_tooth_colors":"\u0426\u0432\u0435\u0442\u0430 \u0437\u0443\u0431\u043E\u0432","color_tooth":"\u0417\u0443\u0431\u044B","color_active":"\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439","color_done":"\u0413\u043E\u0442\u043E\u0432\u044B\u0439","config_active_color":"\u0426\u0432\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0437\u043E\u043D\u044B","config_done_color":"\u0426\u0432\u0435\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u043E\u0439 \u0437\u043E\u043D\u044B","config_num_sectors":"\u0427\u0438\u0441\u043B\u043E \u0437\u043E\u043D","config_sector_order":"\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0437\u043E\u043D","config_layout":"\u041C\u0430\u043A\u0435\u0442","config_layout_hint":"\u0420\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u0435 \u043A\u0430\u0436\u0434\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043A\u0430\u043A \u0447\u0438\u043F (\u043C\u0430\u043A\u0441. 4) \u0438\u043B\u0438 \u043A\u0430\u043A \u0443\u0433\u043B\u043E\u0432\u043E\u0439 \u043C\u0430\u0440\u043A\u0435\u0440. \u041A\u0430\u0436\u0434\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u043D\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437.","config_layout_chips":"\u0427\u0438\u043F\u044B (\u043C\u0430\u043A\u0441. 4)","config_layout_chip":"\u0427\u0438\u043F","config_layout_corners":"\u0423\u0433\u043B\u043E\u0432\u044B\u0435 \u043C\u0430\u0440\u043A\u0435\u0440\u044B","config_head_display":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C \u043D\u0430\u0441\u0430\u0434\u043A\u0438","head_display_remaining":"% \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C","head_display_used":"% \u0438\u0437\u0440\u0430\u0441\u0445\u043E\u0434\u043E\u0432\u0430\u043D\u043E","head_display_sessions":"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0441\u0435\u0430\u043D\u0441\u043E\u0432","config_progress_size":"\u0420\u0430\u0437\u043C\u0435\u0440 \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440\u0430 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430","progress_size_slim":"\u0422\u043E\u043D\u043A\u0438\u0439 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E)","progress_size_bold":"\u0422\u043E\u043B\u0441\u0442\u044B\u0439","progress_size_xl":"\u041E\u0447\u0435\u043D\u044C \u0431\u043E\u043B\u044C\u0448\u043E\u0439","config_scale":"\u041C\u0430\u0441\u0448\u0442\u0430\u0431 (\u0433\u0440\u0430\u0444\u0438\u043A\u0430, \u0441\u0442\u0430\u0442\u0443\u0441 \u0438 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441)","layout_none":"\u2014 \u041D\u0435\u0442 \u2014","pos_top_left":"\u0421\u0432\u0435\u0440\u0445\u0443 \u0441\u043B\u0435\u0432\u0430","pos_top_right":"\u0421\u0432\u0435\u0440\u0445\u0443 \u0441\u043F\u0440\u0430\u0432\u0430","pos_bottom_left":"\u0421\u043D\u0438\u0437\u0443 \u0441\u043B\u0435\u0432\u0430","pos_bottom_right":"\u0421\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0430","config_show_header":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0448\u0430\u043F\u043A\u0443","config_tooth_style":"\u0421\u0442\u0438\u043B\u044C","tooth_style_teeth":"\u0417\u0443\u0431\u043D\u043E\u0439 \u0440\u044F\u0434 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E)","tooth_style_none":"\u0421\u043A\u0440\u044B\u0442\u043E \u2014 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0442\u0430\u0439\u043C\u0435\u0440 + \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430","group_device":"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","group_header":"\u0428\u0430\u043F\u043A\u0430","group_teeth":"\u0412\u0438\u0437\u0443\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F","group_recap":"\u0418\u0442\u043E\u0433\u0438 \u0441\u0435\u0430\u043D\u0441\u0430","config_show_recap":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0438\u0442\u043E\u0433\u0438 \u0441\u0435\u0430\u043D\u0441\u0430","group_sectors":"\u0417\u043E\u043D\u044B","group_value_display":"\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439","config_value_display_hint":"\u042D\u0442\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442, \u0442\u043E\u043B\u044C\u043A\u043E \u0435\u0441\u043B\u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u2014 \u0442\u043E \u0435\u0441\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u043E \u043A\u0430\u043A \u0447\u0438\u043F \u0438\u043B\u0438 \u0443\u0433\u043B\u043E\u0432\u043E\u0439 \u043C\u0430\u0440\u043A\u0435\u0440.","config_sector_mode_device":"\u0417\u043E\u043D\u044B \u0441\u043E\u043E\u0431\u0449\u0430\u0435\u0442 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","config_sector_mode_time":"\u0417\u043E\u043D\u044B \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0447\u0438\u0441\u0442\u043A\u0438","config_sector_revisit_hint":"\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435: \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0440\u0435\u0436\u0438\u043C\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0437\u043E\u043D\u044B (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, Sonicare White+ \u0435\u0449\u0451 \u0440\u0430\u0437 \u043F\u043E\u043B\u0438\u0440\u0443\u0435\u0442 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u0437\u0443\u0431\u044B). \u0418\u0437\u043C\u0435\u043D\u0451\u043D\u043D\u044B\u0439 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0437\u043E\u043D \u043C\u043E\u0436\u0435\u0442 \u0441\u0431\u0438\u0432\u0430\u0442\u044C \u0441 \u0442\u043E\u043B\u043A\u0443 \u0432 \u0442\u0430\u043A\u0438\u0445 \u0440\u0435\u0436\u0438\u043C\u0430\u0445, \u0435\u0441\u043B\u0438 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u0430\u044F \u0437\u043E\u043D\u0430 \u0449\u0451\u0442\u043A\u0438 \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0430 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u043E.","config_select_device":"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430","device_not_found":"\u0417\u0443\u0431\u043D\u0430\u044F \u0449\u0451\u0442\u043A\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438.","config_reset_all":"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0441\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","config_reset_all_confirm":"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0441\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043A \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F\u043C \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E? \u0412\u044B\u0431\u043E\u0440 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F.","daily_today":"\u0421\u0435\u0433\u043E\u0434\u043D\u044F","day_yesterday":"\u0412\u0447\u0435\u0440\u0430","day_prev":"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0434\u0435\u043D\u044C","day_next":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0434\u0435\u043D\u044C","day_back":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0433\u043E\u0434\u043D\u044F","daily_count":"\u043F\u043E\u0447\u0438\u0449\u0435\u043D\u043E {n} \u0438\u0437 {goal}","day_all_open":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u044D\u0442\u043E\u0433\u043E \u0434\u043D\u044F","day_all_count":"\u0421\u0435\u0430\u043D\u0441\u043E\u0432: {n}","day_all_count_one":"\u0421\u0435\u0430\u043D\u0441\u043E\u0432: {n}","daily_not_yet":"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0435\u0449\u0451 \u043D\u0435 \u0447\u0438\u0441\u0442\u0438\u043B\u0438","daily_last":"\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0440\u0430\u0437 {when}","daily_yesterday":"\u0432\u0447\u0435\u0440\u0430 {time}","daily_done":"\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E","daily_stopped":"\u041F\u0440\u0435\u0440\u0432\u0430\u043D\u043E","daily_open":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u044D\u0442\u043E\u0442 \u0441\u0435\u0430\u043D\u0441","daily_back":"\u041D\u0430\u0437\u0430\u0434 \u043A \u0441\u0435\u0433\u043E\u0434\u043D\u044F","config_idle_view":"\u041A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0447\u0438\u0441\u0442\u044F\u0442, \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C","config_idle_view_teeth":"\u0417\u0443\u0431\u044B","config_idle_view_today":"\u0421\u0435\u0430\u043D\u0441\u044B \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F","week_title":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 7 \u0434\u043D\u0435\u0439","week_count":"\u0427\u0438\u0441\u0442\u043A\u0430: {n}\xd7","week_pressure_high":"\u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u043D\u0430\u0436\u0438\u043C","week_pressure_firm":"\u0447\u0438\u0441\u0442\u043A\u0430 \u0441 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043D\u0430\u0436\u0438\u043C\u043E\u043C","week_pressure_ok":"\u043D\u0430\u0436\u0438\u043C \u0432 \u043D\u043E\u0440\u043C\u0435","week_pressure_unknown":"\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043D\u0430\u0436\u0438\u043C\u0435","week_seen_only":"\u041C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043D\u0435\u043F\u043E\u043B\u043D\u044B\u043C \u2014 \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0437\u043E\u043D\u0435 \u0441\u0432\u044F\u0437\u0438","week_avg":"\u2300 {t}","week_empty":"\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u0447\u0438\u0441\u0442\u043A\u0435","week_empty_range":"\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0437\u0430 \u044D\u0442\u0438 \u0434\u043D\u0438","week_legend_full":"\u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E","legend_title":"\u041B\u0435\u0433\u0435\u043D\u0434\u0430","legend_status":"\u0421\u0442\u0430\u0442\u0443\u0441","legend_open":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043B\u0435\u0433\u0435\u043D\u0434\u0443","legend_close":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043B\u0435\u0433\u0435\u043D\u0434\u0443","legend_stopped":"\u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E \u2013 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u043D\u0430\u0441\u0442\u043E\u043B\u044C\u043A\u043E, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0447\u0438\u0441\u0442\u0438\u043B\u0438","legend_touchup":"\u0434\u043E\u0447\u0438\u0441\u0442\u043A\u0430 \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 5 \u043C\u0438\u043D\u0443\u0442, \u0437\u0430\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0441\u0435\u0430\u043D\u0441","legend_tap":"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0435\u0430\u043D\u0441, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438.","config_show_legend":"\u041B\u0435\u0433\u0435\u043D\u0434\u0430 \u0437\u0430 \u0437\u043D\u0430\u0447\u043A\u043E\u043C \u24D8 \u0432 \u0434\u043D\u0435\u0432\u043D\u043E\u043C \u0438 \u043D\u0435\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u0432\u0438\u0434\u0435","week_legend_stopped":"\u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E","week_legend_ok":"\u043D\u0430\u0436\u0438\u043C \u0432 \u043D\u043E\u0440\u043C\u0435","week_legend_high":"\u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0441\u0438\u043B\u044C\u043D\u043E","week_legend_firm":"\u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043D\u0430\u0436\u0438\u043C","week_legend_unknown":"\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445","config_idle_view_week":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 7 \u0434\u043D\u0435\u0439","config_daily_sessions":"\u0421\u0435\u0430\u043D\u0441\u043E\u0432 \u0432 \u0434\u0435\u043D\u044C","config_midday_from":"\u0414\u043D\u0451\u043C \u0441","config_midday_until":"\u0414\u043D\u0451\u043C \u0434\u043E","config_summary_duration":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u0443\u044E \u0441\u0435\u0441\u0441\u0438\u044E","config_merge_touch_ups":"\u0421\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u043E\u0447\u0438\u0441\u0442\u043A\u0443 \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 5 \u043C\u0438\u043D\u0443\u0442 \u0447\u0430\u0441\u0442\u044C\u044E \u0441\u0435\u0430\u043D\u0441\u0430","summary_like_handle":"20 \u0441 (\u043A\u0430\u043A \u043D\u0430 \u0440\u0443\u0447\u043A\u0435)","week_morning":"\u0443\u0442\u0440\u043E\u043C","week_midday":"\u0434\u043D\u0451\u043C","week_evening":"\u0432\u0435\u0447\u0435\u0440\u043E\u043C","week_place_open":"\u0435\u0449\u0451 \u0432\u043F\u0435\u0440\u0435\u0434\u0438","week_place_live":"\u0438\u0434\u0451\u0442 \u0447\u0438\u0441\u0442\u043A\u0430","week_place_missed":"\u043D\u0435 \u0447\u0438\u0441\u0442\u0438\u043B\u0438","week_place_unknown":"\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445","week_goal":"\u043F\u043E\u0447\u0438\u0449\u0435\u043D\u043E {n} \u0438\u0437 {goal}","week_complete":"\u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E: {n}","week_streak":"{n} \u0434\u043D.","week_streak_more":"{n}+ \u0434\u043D.","week_streak_title":"\u0414\u0432\u0430\u0436\u0434\u044B \u0432 \u0434\u0435\u043D\u044C, {n} \u0434\u043D. \u043F\u043E\u0434\u0440\u044F\u0434","week_legend_missed":"\u043D\u0435 \u0447\u0438\u0441\u0442\u0438\u043B\u0438","week_no_older":"\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0437\u0430 \u044D\u0442\u043E\u0442 \u043F\u0435\u0440\u0438\u043E\u0434","week_prev":"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 7 \u0434\u043D\u0435\u0439","week_next":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 7 \u0434\u043D\u0435\u0439","week_back":"\u041D\u0430\u0437\u0430\u0434 \u043A \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u043C 7 \u0434\u043D\u044F\u043C","daily_verdict_full":"\u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E","daily_verdict_stopped":"\u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E \u0440\u0430\u043D\u044C\u0448\u0435","daily_verdict_high":"\u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435","daily_pressure_ok":"\u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0432 \u043D\u043E\u0440\u043C\u0435","group_charging":"\u0418\u043D\u0434\u0438\u043A\u0430\u0446\u0438\u044F \u0437\u0430\u0440\u044F\u0434\u043A\u0438","config_show_charging":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0431\u0430\u0442\u0430\u0440\u0435\u044E, \u043F\u043E\u043A\u0430 \u0449\u0451\u0442\u043A\u0430 \u0437\u0430\u0440\u044F\u0436\u0430\u0435\u0442\u0441\u044F","config_charging_until":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0434\u043E \u0443\u0440\u043E\u0432\u043D\u044F \u0437\u0430\u0440\u044F\u0434\u0430","heads_title":"\u041D\u0430\u0441\u0430\u0434\u043A\u0438: {name}","heads_new":"\u041D\u043E\u0432\u0430\u044F \u043D\u0430\u0441\u0430\u0434\u043A\u0430: \u043E\u043D\u0430 \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u0438\u0442 {name}?","heads_off_title":"\u041D\u0430\u0441\u0430\u0434\u043A\u0438 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F","heads_off":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \xabRecord the brush head of each session\xbb \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u0438 Philips Sonicare. \u0415\u0441\u043B\u0438 \u0442\u0430\u043A\u043E\u0439 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043D\u0435\u0442, \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044E.","heads_none":"\u0423 {name} \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043D\u0430\u0441\u0430\u0434\u043A\u0438.","heads_open":"\u0415\u0449\u0451 \u043D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u044B","heads_add":"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C: {name}","heads_not":"\u041D\u0435 {name}","heads_remove":"\u0423\u0431\u0440\u0430\u0442\u044C","heads_on_handle":"\u043D\u0430 \u0440\u0443\u0447\u043A\u0435","heads_off_handle":"\u0421\u0435\u0439\u0447\u0430\u0441 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430 \u043D\u0430 \u0449\u0451\u0442\u043A\u0443","heads_all":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0435 ({n})","heads_fewer":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u0435\u043D\u044C\u0448\u0435","heads_worn":"\u0438\u0437\u043D\u043E\u0441 {n} %","heads_fetching":"\u041F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043D\u0430\u0441\u0430\u0434\u043A\u0430\u0445, \u0447\u0438\u0441\u0442\u043A\u0438: {done} \u0438\u0437 {total}","heads_waiting":"\u0427\u0438\u0441\u0442\u043E\u043A, \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043D\u0430\u0441\u0430\u0434\u043A\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0430: {n}. \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0449\u0451\u0442\u043A\u0443.","heads_saved":"\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E.","heads_undo":"\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C","heads_failed":"\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.","heads_close":"\u0417\u0430\u043A\u0440\u044B\u0442\u044C","head_unsure":"\u0427\u044C\u044F \u044D\u0442\u043E \u0447\u0438\u0441\u0442\u043A\u0430?","head_unassigned":"\u043D\u0430\u0441\u0430\u0434\u043A\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0430","head_pending":"\u043D\u0430\u0441\u0430\u0434\u043A\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0437\u0430\u043F\u0440\u043E\u0448\u0435\u043D\u0430","head_unread":"\u043D\u0430\u0441\u0430\u0434\u043A\u0430 \u043D\u0435 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u0430","legend_unsure":"\u043D\u0430\u0441\u0430\u0434\u043A\u0430 \u043D\u0435 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u0430 \u0438\u043B\u0438 \u0435\u0449\u0451 \u043D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0430; \u043D\u0435 \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F","config_person":"\u0427\u0435\u043B\u043E\u0432\u0435\u043A (\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)","config_person_hint":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0438\u0441\u0442\u043A\u0438 \u044D\u0442\u043E\u0433\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430, \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u044F \u0438\u0445 \u043F\u043E \u043D\u0430\u0441\u0430\u0434\u043A\u0435. \u041E\u0434\u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043D\u0430 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430.","config_person_hint_order":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0438\u0441\u0442\u043A\u0438 \u044D\u0442\u043E\u0433\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430. \u041E\u0434\u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043D\u0430 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430.","order_title":"\u041E\u0431\u0449\u0430\u044F \u0449\u0451\u0442\u043A\u0430","order_note":"\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u044D\u0442\u043E\u0439 \u0449\u0451\u0442\u043A\u0438. \u0420\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u2014 \u044D\u0442\u043E \u043E\u0446\u0435\u043D\u043A\u0430.","order_first":"\u0447\u0438\u0441\u0442\u0438\u0442 \u043F\u0435\u0440\u0432\u044B\u043C \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443","order_next":"\u0447\u0438\u0441\u0442\u0438\u0442 \u0441\u043B\u0435\u0434\u043E\u043C","order_up":"\u0412\u0432\u0435\u0440\u0445","order_down":"\u0412\u043D\u0438\u0437","order_add":"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430","order_one":"\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u0434\u043D\u0430 \u0447\u0438\u0441\u0442\u043A\u0430 \u2013 \u0447\u044C\u044F \u043E\u043D\u0430?","order_some":"\u0427\u0438\u0441\u0442\u043E\u043A \u0442\u043E\u043B\u044C\u043A\u043E {n} \u2013 \u0447\u044C\u0438 \u043E\u043D\u0438?","order_open":"\u041D\u0435\u044F\u0441\u043D\u043E","order_save":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A","order_unsaved":"\u0415\u0449\u0451 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E.","order_two":"\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430.","order_half":"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u043E\u043B\u044C\u043A\u043E \u043B\u044E\u0434\u0435\u0439, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0431\u044B\u043B\u043E \u0447\u0438\u0441\u0442\u043E\u043A, \u0438\u043B\u0438 \xab\u041D\u0435\u044F\u0441\u043D\u043E\xbb.","order_edit":"\u042D\u0442\u043E \u043E\u0446\u0435\u043D\u043A\u0430. \u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438.","order_admin":"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u044D\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440.","order_unsupported":"\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F Home Assistant 2025.12 \u0438\u043B\u0438 \u043D\u043E\u0432\u0435\u0435.","order_setup":"\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xab\u041E\u0431\u0449\u0430\u044F \u0449\u0451\u0442\u043A\u0430\xbb, \u043A\u0442\u043E \u043A\u043E\u0433\u0434\u0430 \u0447\u0438\u0441\u0442\u0438\u0442 \u0437\u0443\u0431\u044B.","order_not_in":"{name}: \u043D\u0435\u0442 \u0441\u0440\u0435\u0434\u0438 \u043B\u044E\u0434\u0435\u0439 \u044D\u0442\u043E\u0439 \u0449\u0451\u0442\u043A\u0438. \u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xab\u041E\u0431\u0449\u0430\u044F \u0449\u0451\u0442\u043A\u0430\xbb.","order_unset":"\u043F\u043E\u043A\u0430 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u043E","order_more":"\u0447\u0438\u0441\u0442\u043E\u043A \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u043B\u044E\u0434\u0435\u0439","order_fewer":"\u043F\u043E\u0447\u0438\u0441\u0442\u0438\u043B\u0438 \u043D\u0435 \u0432\u0441\u0435","order_vague":"\u0432\u0440\u0435\u043C\u044F \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0441 \u0442\u043E\u0447\u043D\u043E\u0441\u0442\u044C\u044E \u0434\u043E \u0447\u0430\u0441\u0430","order_tentative":"\u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E","order_legend":"\u043D\u0435\u044F\u0441\u043D\u043E, \u043D\u0435 \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F","order_legend_tentative":"\u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E","order_by_time":"\u041F\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438","order_by_order":"\u041F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443","order_by_time_hint":"\u0415\u0441\u043B\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0447\u0438\u0441\u0442\u0438\u0442 \u0437\u0443\u0431\u044B \u0432 \u0441\u0432\u043E\u0451 \u0432\u0440\u0435\u043C\u044F. \u0421\u0435\u0430\u043D\u0441 \u0432\u043D\u0435 \u044D\u0442\u043E\u0433\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0435\u044F\u0441\u043D\u044B\u043C (?).","order_by_order_hint":"\u0415\u0441\u043B\u0438 \u0432\u044B \u0432\u0441\u0435\u0433\u0434\u0430 \u0447\u0438\u0441\u0442\u0438\u0442\u0435 \u0437\u0443\u0431\u044B \u0434\u0440\u0443\u0433 \u0437\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u0432 \u043E\u0434\u043D\u043E\u043C \u0438 \u0442\u043E\u043C \u0436\u0435 \u043F\u043E\u0440\u044F\u0434\u043A\u0435.","order_when_fewer":"\u0415\u0441\u043B\u0438 \u043F\u043E\u0447\u0438\u0441\u0442\u0438\u043B\u0438 \u043D\u0435 \u0432\u0441\u0435","order_from":"\u0441","order_until":"\u0434\u043E","order_overlap":"{name} \u0438 {other}: \u0432\u0440\u0435\u043C\u044F \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442\u0441\u044F.","order_time_bad":"{name}: \u0443\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0430\u0447\u0430\u043B\u043E \u0438 \u043A\u043E\u043D\u0435\u0446, \u0443\u0442\u0440\u043E\u043C \u043C\u0435\u0436\u0434\u0443 3:00 \u0438 14:00, \u0432\u0435\u0447\u0435\u0440\u043E\u043C \u043C\u0435\u0436\u0434\u0443 14:00 \u0438 3:00.","order_time_none":"\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u0432\u0440\u0435\u043C\u044F \u0434\u043B\u044F {name}.","order_outside":"\u0432\u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u043D\u043E\u0433\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438","order_off":"\u043D\u0435 \u044D\u0442\u043E\u0439 \u0449\u0451\u0442\u043A\u043E\u0439","order_preview":"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0441\u0435\u0430\u043D\u0441\u0430\u0445","week_streak_title_once":"\u0420\u0430\u0437 \u0432 \u0434\u0435\u043D\u044C, {n} \u0434\u043D. \u043F\u043E\u0434\u0440\u044F\u0434","week_streak_title_thrice":"\u0422\u0440\u0438\u0436\u0434\u044B \u0432 \u0434\u0435\u043D\u044C, {n} \u0434\u043D. \u043F\u043E\u0434\u0440\u044F\u0434","order_unsaved_hint":"\u0415\u0449\u0451 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E. \u041A\u043D\u043E\u043F\u043A\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u044D\u0442\u043E\u0433\u043E \u043E\u043A\u043D\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E, \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xab\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A\xbb.","give_title":"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430","give_auto":"\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438","give_by_hand":"\u0432\u0440\u0443\u0447\u043D\u0443\u044E","give_estimated":"\u043F\u0440\u0435\u0434\u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E","gaps_title":"\u041F\u043E\u0447\u0438\u0449\u0435\u043D\u043E, \u0441 \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u043C\u0438","gaps_sides":"\u0421\u043D\u0430\u0440\u0443\u0436\u0438 {x} \u0438\u0437 4 \xb7 \u0412\u043D\u0443\u0442\u0440\u0438 {y} \u0438\u0437 4","zone_outer":"{zone} \u0441\u043D\u0430\u0440\u0443\u0436\u0438","zone_inner":"{zone} \u0432\u043D\u0443\u0442\u0440\u0438","zones_short":"\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u043E","zones_missed":"\u041D\u0435 \u043F\u043E\u0447\u0438\u0449\u0435\u043D\u043E","awaiting_title":"\u0429\u0451\u0442\u043A\u0430 \u0430\u043A\u0442\u0438\u0432\u043D\u0430","awaiting_text":"\u0421\u0435\u0430\u043D\u0441 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438","head_title":"\u041D\u0430\u0441\u0430\u0434\u043A\u0430","head_days_left":"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0434\u043D\u0435\u0439: {n}","head_since":"\u0441 {date}","head_new":"\u041D\u043E\u0432\u0430\u044F \u043D\u0430\u0441\u0430\u0434\u043A\u0430","head_reset_ask":"\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0438 \u043D\u043E\u0432\u0443\u044E \u043D\u0430\u0441\u0430\u0434\u043A\u0443?","head_reset_note":"\u0429\u0451\u0442\u043A\u0430 \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u0447\u043D\u0451\u0442 \u043E\u0442\u0441\u0447\u0451\u0442 \u0441 {n} \u0434\u043D\u0435\u0439. \u042D\u0442\u043E \u043D\u0435\u043B\u044C\u0437\u044F \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C.","head_reset_note_wear":"\u0418\u0437\u043D\u043E\u0441 \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u0441 \u043D\u0443\u043B\u044F. \u0414\u0430\u0442\u0443 \u043C\u043E\u0436\u043D\u043E \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u043D\u0430\u0441\u0430\u0434\u043A\u0438.","head_reset_none":"\u042D\u0442\u0430 \u0449\u0451\u0442\u043A\u0430 \u043D\u0435 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0451\u0442 \u0437\u0430\u043C\u0435\u043D\u0443 \u043D\u0430\u0441\u0430\u0434\u043A\u0438. \u0423\u043A\u0430\u0436\u0438\u0442\u0435, \u0441 \u043A\u0430\u043A\u043E\u0433\u043E \u0434\u043D\u044F \u043E\u043D\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F, \u0438 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u043E\u043A\u0430\u0436\u0435\u0442, \u043A\u043E\u0433\u0434\u0430 \u043D\u0443\u0436\u043D\u0430 \u043D\u043E\u0432\u0430\u044F.","head_enter_date":"\u0423\u043A\u0430\u0437\u0430\u0442\u044C \u0434\u0430\u0442\u0443","head_just_changed":"\u0422\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430","head_reset_yes":"\u0414\u0430, \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C","head_reset_cancel":"\u041E\u0442\u043C\u0435\u043D\u0430","head_reset_busy":"\u0421\u0431\u0440\u043E\u0441\u2026","head_reset_done":"\u0421\u0431\u0440\u043E\u0448\u0435\u043D\u043E.","head_reset_failed":"\u0429\u0451\u0442\u043A\u0430 \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B\u0430. \u041D\u0435\u043D\u0430\u0434\u043E\u043B\u0433\u043E \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0435\u0451 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.","head_reset_retry":"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"}');


var $eab4c30116570dd8$exports = {};
$eab4c30116570dd8$exports = JSON.parse('{"card_description":"B\xf8rstning live, opsummering af sessionen og ugeoversigt for elektriske tandb\xf8rster","suggestion_compact":"Kompakt","config_view":"Visning","view_card":"Fuldt kort","view_tile":"Flise","view_week":"Uge","tile_expand":"Vis det fulde kort","tile_collapse":"Tilbage til flisen","tile_battery_low":"Batteriet er n\xe6sten tomt","tile_head_worn":"Skift b\xf8rstehovedet","tile_last_seen":"Sidst forbundet {time}","conn_via_charger":"Livedata via ladestationen","conn_charger_paired":"Ladestation parret","conn_bt_active":"Livedata via Bluetooth","conn_bt_reading":"Gemte sessioner l\xe6ses via Bluetooth","conn_bt_connected":"Bluetooth forbundet","conn_bt_charger_active":"Live data via Bluetooth til ladestationen","conn_bt_charger_connected":"Bluetooth forbundet til ladestationen","conn_bt_near":"Inden for r\xe6kkevidde, ikke forbundet","conn_bt_disconnected":"Ingen Bluetooth-forbindelse","conn_bridge_online":"ESP-bro online","conn_bridge_active":"ESP-bro overf\xf8rer livedata","conn_bridge_offline":"ESP-bro offline","conn_gateway_online":"MQTT-gateway online","conn_gateway_active":"MQTT-gateway overf\xf8rer live-data","conn_gateway_offline":"MQTT-gateway offline","conn_device_info":"Enhedsoplysninger","chip_battery":"Batteri","chip_pressure":"Tryk","chip_intensity":"Intensitet","chip_mode":"Tilstand","chip_score":"Score","chip_head":"B\xf8rstehoved","chip_head_days":"Hoved \xb7 dage","chip_head_time":"Hoved \xb7 tid","chip_battery_time":"Driftstid","chip_head_type":"B\xf8rstehovedtype","session":"Session","complete":"F\xe6rdig","done_title":"B\xf8rstning fuldf\xf8rt!","recap_source_live":"Slutningen af denne session blev observeret","recap_source_history":"Rekonstrueret ud fra historikken","recap_source_device":"L\xe6st fra b\xf8rstens egen hukommelse","recap_source_counted":"Talt med af Home Assistant, mens du b\xf8rstede","recap_source_reading":"Udledt af de v\xe6rdier, der stod tilbage efter sessionen","done_zones":"Alle zoner f\xe6rdige","aborted_title":"B\xf8rstning stoppet for tidligt","aborted_zones":"{x} af {y} zoner f\xe6rdige","smiley_unknown_hint":"Ukendt displayansigt \u2014 rapport\xe9r det venligst i issue #20","verdict_computed":"Beregnet ud fra sessionen, ikke vist af b\xf8rsten","pressure_low":"Lavt","pressure_normal":"Normalt","pressure_medium":"Middel","pressure_high":"H\xf8jt","pressure_button_pressed":"Knap trykket","pressure_power_button_pressed":"T\xe6nd/sluk-knap trykket","intensity_low":"Lav","intensity_medium":"Middel","intensity_high":"H\xf8j","status_idle":"Klar","status_running":"B\xf8rster","status_charging":"Oplader","charging_full":"Fuldt opladet","status_selection_menu":"Menu","status_initializing":"Forbinder\u2026","status_syncing":"Synkroniserer\u2026","sync_progress":"{done} af {total} sessioner","status_unavailable":"Ikke tilg\xe6ngelig","status_unknown":"Ukendt","status_off":"Slukket","status_standby":"Standby","status_run":"B\xf8rster","status_charge":"Oplader","status_shutdown":"Slukker","status_post_brushing_statistics":"Opsummering","status_post_brushing_summary":"Opsummering","status_session_summary":"Opsummering","status_setup":"Ops\xe6tning","status_sleeping":"Dvale","status_transport":"Transport","status_flight_menu":"Flymenu","status_charge_forbidden":"Opladning blokeret","status_final_test":"Sluttest","status_pcb_test":"PCB-test","status_calibration_test":"Kalibreringstest","status_validate":"Kontrol","status_background":"Baggrund","zone_upper_right":"\xd8verst til h\xf8jre","zone_upper_front":"\xd8verst foran","zone_upper_left":"\xd8verst til venstre","zone_lower_left":"Nederst til venstre","zone_lower_front":"Nederst foran","zone_lower_right":"Nederst til h\xf8jre","mode_daily_clean":"Daglig reng\xf8ring","mode_deep_clean":"Dyb reng\xf8ring","mode_gum_care":"Tandk\xf8dspleje","mode_intense":"Intensiv","mode_massage":"Massage","mode_off":"Fra","mode_sensitive":"Sensitiv","mode_settings":"Indstillinger","mode_super_sensitive":"Ekstra sensitiv","mode_tongue_clean":"Tungerensning","mode_tongue_cleaning":"Tungerensning","mode_turbo":"Turbo","mode_whiten":"Blegning","mode_whitening":"Blegning","mode_gentle_white":"Gentle White","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Smart Adapt","mode_unknown":"Ukendt","mode_clean":"Reng\xf8ring","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"Tandk\xf8dssundhed","mode_deep_clean_plus":"Dyb reng\xf8ring+","mode_tongue_care":"Tungepleje","mode_mode_1":"Tilstand 1","mode_mode_2":"Tilstand 2","mode_mode_3":"Tilstand 3","config_device":"Enhed","config_title":"Titel (valgfri)","config_subtitle":"Vis enhedsnavn som undertitel","config_hold_duration":"Vis afsluttet session i","config_show_verdict":"Vis sessionsvurdering","config_device_recap":"Brug enhedens egen registrering","config_history_recap":"Genskab mistede sessioner fra historikken","hold_until_next_session":"Indtil n\xe6ste session","completed_just_now":"lige nu","completed_ago_minutes":"for {n} min. siden","config_accent_color":"Accentfarve","config_accent_color_ring":"Lad st\xe5 tomt for at f\xf8lge b\xf8rstens ringfarve:","config_accent_style":"Vis accentfarve","accent_style_header":"Hele overskriften","accent_style_icon":"Ring om ikonet","config_chips_position":"Placering af chips","chips_position_top":"Over t\xe6nderne","chips_position_bottom":"Nederst","config_tooth_color":"Tandfarve","config_tooth_colors":"Tandfarver","color_tooth":"T\xe6nder","color_active":"Aktiv","color_done":"F\xe6rdig","config_active_color":"Farve for aktiv zone","config_done_color":"Farve for f\xe6rdig zone","config_num_sectors":"Antal zoner","config_sector_order":"Zoner\xe6kkef\xf8lge","config_layout":"Layout","config_layout_hint":"Placer hver v\xe6rdi som en chip (maks. 4) eller som en hj\xf8rnemark\xf8r. Hver v\xe6rdi kan kun bruges \xe9n gang.","config_layout_chips":"Chips (maks. 4)","config_layout_chip":"Chip","config_layout_corners":"Hj\xf8rnemark\xf8rer","config_head_display":"V\xe6rdi for b\xf8rstehoved","head_display_remaining":"% tilbage","head_display_used":"% brugt","head_display_sessions":"Sessioner tilbage","config_progress_size":"St\xf8rrelse p\xe5 statusbj\xe6lke","progress_size_slim":"Smal (standard)","progress_size_bold":"Kraftig","progress_size_xl":"Ekstra stor","config_scale":"Skalering (grafik, status og forl\xf8b)","layout_none":"\u2014 Ingen \u2014","pos_top_left":"\xd8verst til venstre","pos_top_right":"\xd8verst til h\xf8jre","pos_bottom_left":"Nederst til venstre","pos_bottom_right":"Nederst til h\xf8jre","config_show_header":"Vis overskrift","config_tooth_style":"Stil","tooth_style_teeth":"Tandprofil (standard)","tooth_style_none":"Skjult \u2014 stor timer + statusbj\xe6lke","group_device":"Enhed","group_header":"Overskrift","group_teeth":"Visualisering","group_recap":"Sessionsopsummering","config_show_recap":"Vis sessionsopsummering","group_sectors":"Zoner","group_value_display":"V\xe6rdivisning","config_value_display_hint":"Disse indstillinger har kun effekt, n\xe5r v\xe6rdien faktisk vises, dvs. er placeret som chip eller hj\xf8rnemark\xf8r.","config_sector_mode_device":"Zoner rapporteret af enheden","config_sector_mode_time":"Zoner beregnet ud fra b\xf8rstetid","config_sector_revisit_hint":"Bem\xe6rk: Nogle tilstande vender tilbage til bestemte zoner (fx b\xf8rster Sonicare White+ fort\xe6nderne igen). En \xe6ndret r\xe6kkef\xf8lge kan virke forvirrende i disse tilstande, hvis b\xf8rstens startzone ikke er tilpasset.","config_select_device":"Indtast enheds-id","device_not_found":"Tandb\xf8rsten blev ikke fundet \u2014 v\xe6lg din enhed i kort-editoren.","config_reset_all":"Nulstil alle indstillinger","config_reset_all_confirm":"Nulstil alle indstillinger til standard? Enhedsvalget bevares.","daily_today":"I dag","day_yesterday":"I g\xe5r","day_prev":"Forrige dag","day_next":"N\xe6ste dag","day_back":"Tilbage til i dag","daily_count":"{n} af {goal} b\xf8rstet","day_all_open":"Vis alle sessioner denne dag","day_all_count":"{n} sessioner","day_all_count_one":"{n} session","daily_not_yet":"Ikke b\xf8rstet endnu i dag","daily_last":"sidst {when}","daily_yesterday":"i g\xe5r {time}","daily_done":"Fuldf\xf8rt","daily_stopped":"Stoppet f\xf8r tid","daily_open":"Vis denne session","daily_back":"Tilbage til i dag","config_idle_view":"N\xe5r der ikke b\xf8rstes, vis","config_idle_view_teeth":"T\xe6nder","config_idle_view_today":"Dagens sessioner","week_title":"Seneste 7 dage","week_count":"B\xf8rstet {n}\xd7","week_pressure_high":"b\xf8rstet for h\xe5rdt","week_pressure_firm":"b\xf8rstet lidt h\xe5rdt","week_pressure_ok":"tryk i orden","week_pressure_unknown":"ingen trykdata","week_seen_only":"Kan v\xe6re ufuldst\xe6ndig \u2013 kun registreret inden for r\xe6kkevidde","week_avg":"\u2300 {t}","week_empty":"Ingen b\xf8rstedata endnu","week_empty_range":"Ingen data for disse dage","week_legend_full":"fuldf\xf8rt","legend_title":"Forklaring","legend_status":"Status","legend_open":"Vis forklaring","legend_close":"Luk forklaring","legend_stopped":"stoppet tidligt \u2013 udfyldt s\xe5 langt den n\xe5ede","legend_touchup":"eftertandb\xf8rstet inden for 5 minutter, t\xe6ller med i sessionen","legend_tap":"Tryk p\xe5 en session for detaljer.","config_show_legend":"Forklaring bag et \u24D8 i dags- og ugevisningen","week_legend_stopped":"stoppet for tidligt","week_legend_ok":"tryk ok","week_legend_high":"for h\xe5rdt","week_legend_firm":"lidt h\xe5rdt","week_legend_unknown":"ingen v\xe6rdi","config_idle_view_week":"Seneste 7 dage","config_daily_sessions":"Sessioner pr. dag","config_midday_from":"Middag fra","config_midday_until":"Middag til","config_summary_duration":"Vis den afsluttede session i","config_merge_touch_ups":"Medregn efterb\xf8rstning inden for 5 minutter i sessionen","summary_like_handle":"20 s (som p\xe5 h\xe5ndtaget)","week_morning":"morgen","week_midday":"middag","week_evening":"aften","week_place_open":"endnu ikke","week_place_live":"b\xf8rstes lige nu","week_place_missed":"ikke b\xf8rstet","week_place_unknown":"ingen data","week_goal":"{n} af {goal} b\xf8rstet","week_complete":"{n} fuldf\xf8rt","week_streak":"{n} dage","week_streak_more":"{n}+ dage","week_streak_title":"B\xf8rstet to gange om dagen, {n} dage i tr\xe6k","week_legend_missed":"ikke b\xf8rstet","week_no_older":"ingen data s\xe5 langt tilbage","week_prev":"Forrige 7 dage","week_next":"N\xe6ste 7 dage","week_back":"Tilbage til de sidste 7 dage","daily_verdict_full":"fuldf\xf8rt","daily_verdict_stopped":"stoppet for tidligt","daily_verdict_high":"b\xf8rstet for h\xe5rdt","daily_pressure_ok":"tryk ok","group_charging":"Opladningsvisning","config_show_charging":"Vis batteriet, mens b\xf8rsten oplader","config_charging_until":"Vis op til et batteriniveau p\xe5","heads_title":"{name}s b\xf8rstehoveder","heads_new":"Nyt b\xf8rstehoved: tilh\xf8rer det {name}?","heads_off_title":"B\xf8rstehoveder gemmes ikke","heads_off":"Sl\xe5 \u201CRecord the brush head of each session\u201D til i indstillingerne for Philips Sonicare-integrationen. Mangler indstillingen, s\xe5 opdater integrationen.","heads_none":"{name} har endnu intet b\xf8rstehoved.","heads_open":"Endnu ikke tildelt","heads_add":"F\xf8j til {name}","heads_not":"Ikke {name}s","heads_remove":"Fjern","heads_on_handle":"p\xe5 h\xe5ndtaget","heads_off_handle":"Sidder ikke p\xe5 tandb\xf8rsten lige nu","heads_all":"Vis alle {n}","heads_fewer":"Vis f\xe6rre","heads_worn":"{n} % brugt","heads_fetching":"Henter b\xf8rstehoveder: {done} af {total} sessioner","heads_waiting":"B\xf8rstehovedet mangler endnu for {n} sessioner. V\xe6k tandb\xf8rsten.","heads_saved":"Gemt.","heads_undo":"Fortryd","heads_failed":"Det lykkedes ikke. Pr\xf8v igen.","heads_close":"Luk","head_unsure":"Hvis session?","head_unassigned":"b\xf8rstehoved endnu ikke tildelt","head_pending":"b\xf8rstehoved endnu ikke hentet","head_unread":"b\xf8rstehoved ikke genkendt","legend_unsure":"b\xf8rstehoved ikke genkendt eller endnu ikke tildelt; t\xe6ller ikke med","config_person":"Person (valgfrit)","config_person_hint":"Viser kun denne persons sessioner, adskilt efter b\xf8rstehoved. \xc9t kort pr. person.","config_person_hint_order":"Viser kun denne persons sessioner. \xc9t kort pr. person.","order_title":"Delt b\xf8rste","order_note":"G\xe6lder for alle kort til denne b\xf8rste. Fordelingen er et sk\xf8n.","order_first":"b\xf8rster f\xf8rst","order_next":"b\xf8rster bagefter","order_up":"Op","order_down":"Ned","order_add":"Tilf\xf8j person","order_one":"Kun b\xf8rstet \xe9n gang \u2013 hvem var det?","order_some":"Kun b\xf8rstet {n} gange \u2013 hvem var det?","order_open":"Uklart","order_save":"Gem for alle kort","order_unsaved":"Ikke gemt endnu.","order_two":"Tilf\xf8j en person mere.","order_half":"V\xe6lg lige s\xe5 mange personer, som der var sessioner, eller \u201EUklart\u201C.","order_edit":"Et sk\xf8n. Kan \xe6ndres i korteditoren.","order_admin":"Kun en administrator kan \xe6ndre dette.","order_unsupported":"Kr\xe6ver Home Assistant 2025.12 eller nyere.","order_setup":"Angiv i korteditoren under \u201EDelt b\xf8rste\u201C, hvem der b\xf8rster hvorn\xe5r.","order_not_in":"{name} er ikke tilknyttet denne b\xf8rste. Tilf\xf8j personen i korteditoren under \u201EDelt b\xf8rste\u201C.","order_unset":"intet angivet endnu","order_more":"flere sessioner end personer","order_fewer":"ikke alle har b\xf8rstet","order_vague":"tidspunkt kun kendt p\xe5 timen","order_tentative":"forel\xf8big","order_legend":"uklart, t\xe6ller ikke med","order_legend_tentative":"forel\xf8big","order_by_time":"Efter klokkesl\xe6t","order_by_order":"Efter r\xe6kkef\xf8lge","order_by_time_hint":"Hvis alle b\xf8rster p\xe5 deres eget tidspunkt. En session uden for tiderne forbliver uklar (?).","order_by_order_hint":"Hvis I altid b\xf8rster efter hinanden i samme r\xe6kkef\xf8lge.","order_when_fewer":"N\xe5r ikke alle har b\xf8rstet","order_from":"fra","order_until":"til","order_overlap":"{name} og {other} overlapper.","order_time_bad":"{name}: angiv start og slut, om morgenen mellem 3:00 og 14:00, om aftenen mellem 14:00 og 3:00.","order_time_none":"Angiv mindst \xe9t tidsrum for {name}.","order_outside":"uden for de angivne tider","order_off":"ikke med denne b\xf8rste","order_preview":"Afpr\xf8vet p\xe5 de seneste sessioner","week_streak_title_once":"B\xf8rstet \xe9n gang om dagen, {n} dage i tr\xe6k","week_streak_title_thrice":"B\xf8rstet tre gange om dagen, {n} dage i tr\xe6k","order_unsaved_hint":"Ikke gemt endnu. Dialogens egen gem-knap er ikke nok, brug \u201EGem for alle kort\u201C.","give_title":"Skift person","give_auto":"Automatisk","give_by_hand":"manuelt","give_estimated":"ansl\xe5et","gaps_title":"B\xf8rstet, med huller","gaps_sides":"Yderside {x} af 4 \xb7 Inderside {y} af 4","zone_outer":"{zone} yderside","zone_inner":"{zone} inderside","zones_short":"For kort","zones_missed":"Ikke b\xf8rstet","awaiting_title":"Tandb\xf8rsten er v\xe5gen","awaiting_text":"N\xe6ste opdatering henter sessionen","head_title":"B\xf8rstehoved","head_days_left":"Dage tilbage: {n}","head_since":"siden {date}","head_new":"Nyt b\xf8rstehoved","head_reset_ask":"Nyt b\xf8rstehoved sat p\xe5?","head_reset_note":"Tandb\xf8rsten t\xe6ller s\xe5 fra {n} dage igen. Det kan ikke fortrydes.","head_reset_note_wear":"Sliddet starter s\xe5 fra nul. Datoen kan \xe6ndres p\xe5 b\xf8rstehovedets enhed.","head_reset_none":"Denne tandb\xf8rste registrerer ikke selv, n\xe5r hovedet skiftes. Angiv, hvorn\xe5r det blev taget i brug, s\xe5 viser kortet, hvorn\xe5r et nyt er n\xf8dvendigt.","head_enter_date":"Angiv dato","head_just_changed":"Lige skiftet","head_reset_yes":"Ja, nulstil","head_reset_cancel":"Annuller","head_reset_busy":"Nulstiller\u2026","head_reset_done":"Nulstillet.","head_reset_failed":"Tandb\xf8rsten svarede ikke. T\xe6nd den kort, og pr\xf8v igen.","head_reset_retry":"Pr\xf8v igen"}');


var $a5b51f5cad334ccc$exports = {};
$a5b51f5cad334ccc$exports = JSON.parse('{"card_description":"\u0160\u010Detkanje v \u017Eivo, povzetek seje in tedenski pregled za elektri\u010Dne zobne \u0161\u010Detke","suggestion_compact":"Kompaktno","config_view":"Pogled","view_card":"Polna kartica","view_tile":"Plo\u0161\u010Dica","view_week":"Teden","tile_expand":"Prika\u017Ei polno kartico","tile_collapse":"Nazaj na plo\u0161\u010Dico","tile_battery_low":"Baterija je skoraj prazna","tile_head_worn":"Zamenjajte glavo","tile_last_seen":"Zadnja povezava {time}","conn_via_charger":"Podatki v \u017Eivo prek polnilne postaje","conn_charger_paired":"Polnilna postaja povezana","conn_bt_active":"Podatki v \u017Eivo prek Bluetootha","conn_bt_reading":"Branje shranjenih sej prek Bluetootha","conn_bt_connected":"Bluetooth povezan","conn_bt_charger_active":"Podatki v \u017Eivo prek Bluetootha do polnilne postaje","conn_bt_charger_connected":"Bluetooth povezan s polnilno postajo","conn_bt_near":"V dosegu, ni povezana","conn_bt_disconnected":"Ni povezave Bluetooth","conn_bridge_online":"Most ESP povezan","conn_bridge_active":"Most ESP prena\u0161a podatke v \u017Eivo","conn_bridge_offline":"Most ESP ni povezan","conn_gateway_online":"Prehod MQTT povezan","conn_gateway_active":"Prehod MQTT prena\u0161a podatke v \u017Eivo","conn_gateway_offline":"Prehod MQTT ni povezan","conn_device_info":"Informacije o napravi","chip_battery":"Baterija","chip_pressure":"Pritisk","chip_intensity":"Intenzivnost","chip_mode":"Na\u010Din","chip_score":"Ocena","chip_head":"Glava","chip_head_days":"Glava \xb7 dnevi","chip_head_time":"Glava \xb7 \u010Das","chip_battery_time":"Avtonomija","chip_head_type":"Vrsta glave","session":"Seja","complete":"Kon\u010Dano","done_title":"\u0160\u010Detkanje kon\u010Dano!","recap_source_live":"Konec te seje je bil opazovan","recap_source_history":"Rekonstruirano iz zgodovine","recap_source_device":"Prebrano iz spomina \u0161\u010Detke","recap_source_counted":"Home Assistant je sejo pre\u0161tel med \u0161\u010Detkanjem","recap_source_reading":"Povzeto po vrednostih, ki so ostale po seji","done_zones":"Vsa obmo\u010Dja kon\u010Dana","aborted_title":"\u0160\u010Detkanje pred\u010Dasno prekinjeno","aborted_zones":"Kon\u010Dana obmo\u010Dja: {x} od {y}","smiley_unknown_hint":"Neznan obraz na zaslonu \u2014 prosimo, sporo\u010Dite v issue #20","verdict_computed":"Izra\u010Dunano iz seje, \u0161\u010Detka tega ne prikazuje","pressure_low":"Nizek","pressure_normal":"Normalen","pressure_medium":"Srednji","pressure_high":"Visok","pressure_button_pressed":"Pritisnjen gumb","pressure_power_button_pressed":"Pritisnjen gumb za vklop","intensity_low":"Nizka","intensity_medium":"Srednja","intensity_high":"Visoka","status_idle":"V mirovanju","status_running":"\u0160\u010Detkanje","status_charging":"Polnjenje","charging_full":"Popolnoma napolnjeno","status_selection_menu":"Meni za izbiro","status_initializing":"Povezovanje\u2026","status_syncing":"Usklajevanje\u2026","sync_progress":"{done} od {total} sej","status_unavailable":"Ni na voljo","status_unknown":"Neznano","status_off":"Izklopljeno","status_standby":"V pripravljenosti","status_run":"\u0160\u010Detkanje","status_charge":"Polnjenje","status_shutdown":"Izklop","status_post_brushing_statistics":"Povzetek","status_post_brushing_summary":"Povzetek","status_session_summary":"Povzetek","status_setup":"Nastavitev","status_sleeping":"Spanje","status_transport":"Transport","status_flight_menu":"Letalski meni","status_charge_forbidden":"Polnjenje blokirano","status_final_test":"Kon\u010Dni test","status_pcb_test":"Test vezja","status_calibration_test":"Kalibracijski test","status_validate":"Preverjanje","status_background":"Ozadje","zone_upper_right":"Zgoraj desno","zone_upper_front":"Zgoraj spredaj","zone_upper_left":"Zgoraj levo","zone_lower_left":"Spodaj levo","zone_lower_front":"Spodaj spredaj","zone_lower_right":"Spodaj desno","mode_daily_clean":"Dnevno \u010Di\u0161\u010Denje","mode_deep_clean":"Globinsko \u010Di\u0161\u010Denje","mode_gum_care":"Nega dlesni","mode_intense":"Intenzivno","mode_massage":"Masa\u017Ea","mode_off":"Izklop","mode_sensitive":"Ob\u010Dutljivo","mode_settings":"Nastavitve","mode_super_sensitive":"Zelo ob\u010Dutljivo","mode_tongue_clean":"\u010Ci\u0161\u010Denje jezika","mode_tongue_cleaning":"\u010Ci\u0161\u010Denje jezika","mode_turbo":"Turbo","mode_whiten":"Beljenje","mode_whitening":"Beljenje","mode_gentle_white":"Gentle White","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Smart Adapt","mode_unknown":"Neznano","mode_clean":"\u010Ci\u0161\u010Denje","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"Zdravje dlesni","mode_deep_clean_plus":"Globinsko \u010Di\u0161\u010Denje+","mode_tongue_care":"Nega jezika","mode_mode_1":"Na\u010Din 1","mode_mode_2":"Na\u010Din 2","mode_mode_3":"Na\u010Din 3","config_device":"Naprava","config_title":"Naslov (neobvezno)","config_subtitle":"Prika\u017Ei ime naprave kot podnaslov","config_hold_duration":"Prika\u017Ei kon\u010Dano sejo za","config_show_verdict":"Prika\u017Ei oceno seje","config_device_recap":"Uporabi napravino lastno evidenco","config_history_recap":"Obnovi zamujene seje iz zgodovine","hold_until_next_session":"Do naslednje seje","completed_just_now":"pravkar","completed_ago_minutes":"pred {n} min","config_accent_color":"Barva poudarka","config_accent_color_ring":"Pustite prazno, da sledi barvi obro\u010Dka \u0161\u010Detke:","config_accent_style":"Prikaz poudarne barve","accent_style_header":"Celotna glava","accent_style_icon":"Obro\u010D okoli ikone","config_chips_position":"Polo\u017Eaj \u010Dipov","chips_position_top":"Nad zobmi","chips_position_bottom":"Spodaj","config_tooth_color":"Barva zob","config_tooth_colors":"Barve zob","color_tooth":"Zobje","color_active":"Aktiven","color_done":"Kon\u010Dan","config_active_color":"Barva aktivnega obmo\u010Dja","config_done_color":"Barva kon\u010Danega obmo\u010Dja","config_num_sectors":"\u0160tevilo obmo\u010Dij","config_sector_order":"Vrstni red obmo\u010Dij","config_layout":"Postavitev","config_layout_hint":"Vsako vrednost postavite kot \u010Dip (najve\u010D 4) ali kot kotno oznako. Vsako vrednost lahko uporabite enkrat.","config_layout_chips":"\u010Cipi (najve\u010D 4)","config_layout_chip":"\u010Cip","config_layout_corners":"Kotne oznake","config_head_display":"Vrednost glave","head_display_remaining":"% preostalo","head_display_used":"% porabljeno","head_display_sessions":"Preostale seje","config_progress_size":"Velikost vrstice napredka","progress_size_slim":"Ozka (privzeto)","progress_size_bold":"Krepka","progress_size_xl":"Zelo velika","config_scale":"Merilo (grafika, stanje in napredek)","layout_none":"\u2014 Brez \u2014","pos_top_left":"Zgoraj levo","pos_top_right":"Zgoraj desno","pos_bottom_left":"Spodaj levo","pos_bottom_right":"Spodaj desno","config_show_header":"Prika\u017Ei naslovno vrstico","config_tooth_style":"Slog","tooth_style_teeth":"Zobni lok (privzeto)","tooth_style_none":"Skrito \u2014 velik \u010Dasovnik + vrstica napredka","group_device":"Naprava","group_header":"Naslovna vrstica","group_teeth":"Vizualizacija","group_recap":"Povzetek seje","config_show_recap":"Prika\u017Ei povzetek seje","group_sectors":"Obmo\u010Dja","group_value_display":"Prikaz vrednosti","config_value_display_hint":"Te nastavitve u\u010Dinkujejo le, kadar je vrednost dejansko prikazana, torej postavljena kot \u010Dip ali kotna oznaka.","config_sector_mode_device":"Obmo\u010Dja sporo\u010Da naprava","config_sector_mode_time":"Obmo\u010Dja izra\u010Dunana iz \u010Dasa \u0161\u010Detkanja","config_sector_revisit_hint":"Opomba: nekateri na\u010Dini se vra\u010Dajo v dolo\u010Dena obmo\u010Dja (npr. Sonicare White+ ponovno polira sprednje zobe). Spremenjen vrstni red je lahko v teh na\u010Dinih zavajajo\u010D, \u010De za\u010Detno obmo\u010Dje \u0161\u010Detke ni ustrezno prilagojeno.","config_select_device":"Vnesite ID naprave","device_not_found":"Zobna \u0161\u010Detka ni bila najdena \u2014 izberite napravo v urejevalniku kartice.","config_reset_all":"Ponastavi vse mo\u017Enosti","config_reset_all_confirm":"Ponastavim vse mo\u017Enosti na privzete vrednosti? Izbira naprave se ohrani.","daily_today":"Danes","day_yesterday":"V\u010Deraj","day_prev":"Prej\u0161nji dan","day_next":"Naslednji dan","day_back":"Nazaj na danes","daily_count":"o\u010Di\u0161\u010Deno {n} od {goal}","day_all_open":"Prika\u017Ei vse seje tega dne","day_all_count":"Seje: {n}","day_all_count_one":"Seje: {n}","daily_not_yet":"Danes \u0161e niste \u0161\u010Detkali","daily_last":"nazadnje {when}","daily_yesterday":"v\u010Deraj {time}","daily_done":"Kon\u010Dano","daily_stopped":"Pred\u010Dasno ustavljeno","daily_open":"Prika\u017Ei to sejo","daily_back":"Nazaj na danes","config_idle_view":"Ko se ne \u0161\u010Detka, prika\u017Ei","config_idle_view_teeth":"Zobje","config_idle_view_today":"Dana\u0161nje seje","week_title":"Zadnjih 7 dni","week_count":"\u0160\u010Detkano {n}\xd7","week_pressure_high":"premo\u010Dno \u0161\u010Detkanje","week_pressure_firm":"\u0161\u010Detkano nekoliko mo\u010Dno","week_pressure_ok":"pritisk v redu","week_pressure_unknown":"ni podatkov o pritisku","week_seen_only":"Morda nepopolno \u2013 zabele\u017Eeno le v dosegu","week_avg":"\u2300 {t}","week_empty":"\u0160e ni podatkov o \u0161\u010Detkanju","week_empty_range":"Ni podatkov za te dni","week_legend_full":"dokon\u010Dano","legend_title":"Legenda","legend_status":"Stanje","legend_open":"Poka\u017Ei legendo","legend_close":"Zapri legendo","legend_stopped":"prekinjeno \u2013 zapolnjeno, kolikor je bilo o\u010Di\u0161\u010Deno","legend_touchup":"do\u010Di\u0161\u010Deno v 5 minutah, \u0161teje k seji","legend_tap":"Tapnite sejo za podrobnosti.","config_show_legend":"Legenda za \u24D8 v dnevnem in tedenskem pogledu","week_legend_stopped":"prekinjeno","week_legend_ok":"pritisk v redu","week_legend_high":"premo\u010Dno","week_legend_firm":"nekoliko mo\u010Dno","week_legend_unknown":"ni podatka","config_idle_view_week":"Zadnjih 7 dni","config_daily_sessions":"Seje na dan","config_midday_from":"Opoldne od","config_midday_until":"Opoldne do","config_summary_duration":"Prika\u017Ei kon\u010Dano sejo","config_merge_touch_ups":"Do\u0161\u010Detkanje v 5 minutah \u0161tej k seji","summary_like_handle":"20 s (kot na ro\u010Daju)","week_morning":"zjutraj","week_midday":"opoldne","week_evening":"zve\u010Der","week_place_open":"\u0161e odprto","week_place_live":"\u0161\u010Detkanje poteka","week_place_missed":"ni \u0161\u010Detkano","week_place_unknown":"ni podatkov","week_goal":"o\u010Di\u0161\u010Deno {n} od {goal}","week_complete":"dokon\u010Dano: {n}","week_streak":"{n} dni","week_streak_more":"{n}+ dni","week_streak_title":"Dvakrat na dan, {n} dni zapored","week_legend_missed":"ni \u0161\u010Detkano","week_no_older":"ni podatkov tako dale\u010D nazaj","week_prev":"Prej\u0161njih 7 dni","week_next":"Naslednjih 7 dni","week_back":"Nazaj na zadnjih 7 dni","daily_verdict_full":"v celoti","daily_verdict_stopped":"prekinjeno prezgodaj","daily_verdict_high":"premo\u010Dan pritisk","daily_pressure_ok":"pritisk v redu","group_charging":"Prikaz polnjenja","config_show_charging":"Prika\u017Ei baterijo, ko se \u0161\u010Detka polni","config_charging_until":"Prika\u017Ei do ravni baterije","heads_title":"Glave \u0161\u010Detke: {name}","heads_new":"Nova glava \u0161\u010Detke: ali pripada osebi {name}?","heads_off_title":"Glave \u0161\u010Detke se ne shranjujejo","heads_off":"V mo\u017Enostih integracije Philips Sonicare vklopite \xbbRecord the brush head of each session\xab. \u010Ce mo\u017Enosti ni, posodobite integracijo.","heads_none":"{name} \u0161e nima glave \u0161\u010Detke.","heads_open":"\u0160e ni dodeljeno","heads_add":"Dodaj osebi {name}","heads_not":"Ne pripada osebi {name}","heads_remove":"Odstrani","heads_on_handle":"na ro\u010Daju","heads_off_handle":"Trenutno ni na zobni \u0161\u010Detki","heads_all":"Prika\u017Ei vse ({n})","heads_fewer":"Prika\u017Ei manj","heads_worn":"{n} % porabljeno","heads_fetching":"Branje glav \u0161\u010Detke, \u0161\u010Detkanja: {done} od {total}","heads_waiting":"\u0160\u010Detkanja, pri katerih glava \u0161e manjka: {n}. Prebudite zobno \u0161\u010Detko.","heads_saved":"Shranjeno.","heads_undo":"Razveljavi","heads_failed":"Ni uspelo. Poskusite znova.","heads_close":"Zapri","head_unsure":"\u010Cigavo \u0161\u010Detkanje?","head_unassigned":"glava \u0161\u010Detke \u0161e ni dodeljena","head_pending":"glava \u0161\u010Detke \u0161e ni prebrana","head_unread":"glava \u0161\u010Detke ni prepoznana","legend_unsure":"glava \u0161\u010Detke ni prepoznana ali \u0161e ni dodeljena; ne \u0161teje","config_person":"Oseba (izbirno)","config_person_hint":"Prika\u017Ee samo \u0161\u010Detkanja te osebe, lo\u010Dena po glavi \u0161\u010Detke. Ena kartica na osebo.","config_person_hint_order":"Prika\u017Ee samo \u0161\u010Detkanja te osebe. Ena kartica na osebo.","order_title":"Skupna \u0161\u010Detka","order_note":"Velja za vse kartice te \u0161\u010Detke. Razporeditev je ocena.","order_first":"si \u0161\u010Detka prvi po vrsti","order_next":"si \u0161\u010Detka za tem","order_up":"Gor","order_down":"Dol","order_add":"Dodaj osebo","order_one":"Samo eno \u0161\u010Detkanje \u2013 \u010Digavo je bilo?","order_some":"Samo toliko \u0161\u010Detkanj: {n} \u2013 \u010Digava so bila?","order_open":"Nejasno","order_save":"Shrani za vse kartice","order_unsaved":"\u0160e ni shranjeno.","order_two":"Dodaj drugo osebo.","order_half":"Izberi toliko oseb, kolikor je bilo \u0161\u010Detkanj, ali \xbbNejasno\xab.","order_edit":"Ocena. Spremeniti jo je mogo\u010De v urejevalniku kartice.","order_admin":"To lahko spremeni samo skrbnik.","order_unsupported":"Zahteva Home Assistant 2025.12 ali novej\u0161i.","order_setup":"V urejevalniku kartice pod \xbbSkupna \u0161\u010Detka\xab dolo\u010Di, kdo si zobe \u0161\u010Detka kdaj.","order_not_in":"{name} ni med osebami te \u0161\u010Detke. Osebo dodaj v urejevalniku kartice pod \xbbSkupna \u0161\u010Detka\xab.","order_unset":"\u0161e ni\u010D ni nastavljeno","order_more":"ve\u010D \u0161\u010Detkanj kot oseb","order_fewer":"niso si vsi \u0161\u010Detkali zob","order_vague":"\u010Das je znan le na uro natan\u010Dno","order_tentative":"za\u010Dasno","order_legend":"nejasno, ne \u0161teje","order_legend_tentative":"za\u010Dasno","order_by_time":"Po uri","order_by_order":"Po vrstnem redu","order_by_time_hint":"\u010Ce si vsak \u0161\u010Detka zobe ob svojem \u010Dasu. Seja zunaj teh ur ostane nejasna (?).","order_by_order_hint":"\u010Ce si zobe vedno \u0161\u010Detkate drug za drugim v istem vrstnem redu.","order_when_fewer":"Kadar si niso vsi \u0161\u010Detkali zob","order_from":"od","order_until":"do","order_overlap":"{name} in {other} se prekrivata.","order_time_bad":"{name}: vnesi za\u010Detek in konec, zjutraj med 3:00 in 14:00, zve\u010Der med 14:00 in 3:00.","order_time_none":"Za osebo {name} vnesi vsaj en \u010Das.","order_outside":"zunaj nastavljenih ur","order_off":"ne s to \u0161\u010Detko","order_preview":"Predogled z zadnjimi sejami","week_streak_title_once":"Enkrat na dan, {n} dni zapored","week_streak_title_thrice":"Trikrat na dan, {n} dni zapored","order_unsaved_hint":"\u0160e ni shranjeno. Gumb za shranjevanje tega okna ne zado\u0161\u010Da, uporabi \xbbShrani za vse kartice\xab.","give_title":"Spremeni osebo","give_auto":"Samodejno","give_by_hand":"ro\u010Dno","give_estimated":"ocena","gaps_title":"\u0160\u010Detkano, z vrzelmi","gaps_sides":"Zunaj {x} od 4 \xb7 Znotraj {y} od 4","zone_outer":"{zone} zunaj","zone_inner":"{zone} znotraj","zones_short":"Prekratko","zones_missed":"Ne\u0161\u010Detkano","awaiting_title":"\u0160\u010Detka je budna","awaiting_text":"Naslednja posodobitev prinese sejo","head_title":"Glava \u0161\u010Detke","head_days_left":"Preostali dnevi: {n}","head_since":"od {date}","head_new":"Nova glava","head_reset_ask":"Ste namestili novo glavo?","head_reset_note":"\u0160\u010Detka bo znova \u0161tela od {n} dni. Tega ni mogo\u010De razveljaviti.","head_reset_note_wear":"Obraba se nato za\u010Dne z ni\u010Dle. Datum lahko spremenite pri napravi glave \u0161\u010Detke.","head_reset_none":"Ta \u0161\u010Detka ne zazna, kdaj zamenjate glavo. Vnesite, od kdaj je v uporabi, in kartica bo pokazala, kdaj je potrebna nova.","head_enter_date":"Vnos datuma","head_just_changed":"Pravkar zamenjana","head_reset_yes":"Da, ponastavi","head_reset_cancel":"Prekli\u010Di","head_reset_busy":"Ponastavljanje\u2026","head_reset_done":"Ponastavljeno.","head_reset_failed":"\u0160\u010Detka se ni odzvala. Za trenutek jo vklopite in poskusite znova.","head_reset_retry":"Poskusi znova"}');


var $bcaf38c2dcdf5b88$exports = {};
$bcaf38c2dcdf5b88$exports = JSON.parse('{"card_description":"Cepillado en directo, resumen de la sesi\xf3n e historial semanal para cepillos de dientes el\xe9ctricos","suggestion_compact":"Compacta","config_view":"Vista","view_card":"Tarjeta completa","view_tile":"Mosaico","view_week":"Semana","tile_expand":"Mostrar la tarjeta completa","tile_collapse":"Volver al mosaico","tile_battery_low":"Bater\xeda casi agotada","tile_head_worn":"Cambia el cabezal","tile_last_seen":"\xdaltima conexi\xf3n {time}","conn_via_charger":"Datos en tiempo real a trav\xe9s de la base de carga","conn_charger_paired":"Base de carga emparejada","conn_bt_active":"Datos en tiempo real a trav\xe9s de Bluetooth","conn_bt_reading":"Leyendo sesiones guardadas por Bluetooth","conn_bt_connected":"Bluetooth conectado","conn_bt_charger_active":"Datos en tiempo real a trav\xe9s de Bluetooth a la base de carga","conn_bt_charger_connected":"Bluetooth conectado a la base de carga","conn_bt_near":"Al alcance, sin conexi\xf3n","conn_bt_disconnected":"Sin conexi\xf3n Bluetooth","conn_bridge_online":"Puente ESP en l\xednea","conn_bridge_active":"Puente ESP transmitiendo datos en tiempo real","conn_bridge_offline":"Puente ESP fuera de l\xednea","conn_gateway_online":"Gateway MQTT en l\xednea","conn_gateway_active":"Gateway MQTT transmitiendo datos en directo","conn_gateway_offline":"Gateway MQTT sin conexi\xf3n","conn_device_info":"Informaci\xf3n del dispositivo","chip_battery":"Bater\xeda","chip_pressure":"Presi\xf3n","chip_intensity":"Intensidad","chip_mode":"Modo","chip_score":"Puntuaci\xf3n","chip_head":"Cabezal","chip_head_days":"Cabezal \xb7 d\xedas","chip_head_time":"Cabezal \xb7 tiempo","chip_battery_time":"Autonom\xeda","chip_head_type":"Tipo de cabezal","session":"Sesi\xf3n","complete":"Completado","done_title":"\xa1Cepillado completado!","recap_source_live":"Visto al finalizar esta sesi\xf3n","recap_source_history":"Reconstruido a partir del historial registrado","recap_source_device":"Le\xeddo desde el propio registro del cepillo","recap_source_counted":"Contabilizado por Home Assistant mientras te cepillabas","recap_source_reading":"Tomado de los valores restantes tras la sesi\xf3n","done_zones":"Todas las zonas finalizadas","aborted_title":"Cepillado detenido antes de tiempo","aborted_zones":"{x} de {y} zonas finalizadas","smiley_unknown_hint":"Cara de pantalla desconocida \u2014 por favor, rep\xf3rtalo en el issue #20","verdict_computed":"Calculado a partir de la sesi\xf3n, no mostrado por el cepillo","pressure_low":"Baja","pressure_normal":"Normal","pressure_medium":"Media","pressure_high":"Alta","pressure_button_pressed":"Bot\xf3n pulsado","pressure_power_button_pressed":"Bot\xf3n de encendido pulsado","intensity_low":"Baja","intensity_medium":"Media","intensity_high":"Alta","status_idle":"Inactivo","status_running":"En funcionamiento","status_charging":"Cargando","charging_full":"Carga completa","status_selection_menu":"Men\xfa de selecci\xf3n","status_initializing":"Conectando\u2026","status_syncing":"Sincronizando\u2026","sync_progress":"{done} de {total} sesiones","status_unavailable":"No disponible","status_unknown":"Desconocido","status_off":"Apagado","status_standby":"En espera","status_run":"En funcionamiento","status_charge":"Cargando","status_shutdown":"Apagado","status_post_brushing_statistics":"Resumen","status_post_brushing_summary":"Resumen","status_session_summary":"Resumen","status_setup":"Configuraci\xf3n","status_sleeping":"Modo reposo","status_transport":"Transporte","status_flight_menu":"Men\xfa de vuelo","status_charge_forbidden":"Carga bloqueada","status_final_test":"Prueba final","status_pcb_test":"Prueba de PCB","status_calibration_test":"Prueba de calibraci\xf3n","status_validate":"Verificaci\xf3n","status_background":"Segundo plano","zone_upper_right":"Superior derecha","zone_upper_front":"Superior frontal","zone_upper_left":"Superior izquierda","zone_lower_left":"Inferior izquierda","zone_lower_front":"Inferior frontal","zone_lower_right":"Inferior derecha","mode_daily_clean":"Limpieza diaria","mode_deep_clean":"Limpieza profunda","mode_gum_care":"Cuidado de las enc\xedas","mode_intense":"Intensiva","mode_massage":"Masaje","mode_off":"Apagado","mode_sensitive":"Sensible","mode_settings":"Ajustes","mode_super_sensitive":"Extrasensible","mode_tongue_clean":"Limpieza de lengua","mode_tongue_cleaning":"Limpieza de lengua","mode_turbo":"Turbo","mode_whiten":"Blanqueamiento","mode_whitening":"Blanqueamiento","mode_gentle_white":"Blanco suave","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Adaptaci\xf3n inteligente","mode_unknown":"Desconocido","mode_clean":"Limpieza","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"Salud de enc\xedas","mode_deep_clean_plus":"Limpieza profunda+","mode_tongue_care":"Cuidado de lengua","mode_mode_1":"Modo 1","mode_mode_2":"Modo 2","mode_mode_3":"Modo 3","config_device":"Dispositivo","config_title":"T\xedtulo (Opcional)","config_subtitle":"Mostrar el nombre del dispositivo como subt\xedtulo","config_hold_duration":"Mantener la sesi\xf3n finalizada durante","config_show_verdict":"Mostrar el resultado de la sesi\xf3n","config_device_recap":"Usar el propio registro del dispositivo","config_history_recap":"Reconstruir sesiones perdidas desde el historial","hold_until_next_session":"Hasta la siguiente sesi\xf3n","completed_just_now":"ahora mismo","completed_ago_minutes":"hace {n} min","config_accent_color":"Color de acento","config_accent_color_ring":"Dejar vac\xedo para seguir el propio color del anillo del cepillo:","config_accent_style":"Mostrar color de acento","accent_style_header":"Toda la cabecera","accent_style_icon":"Anillo alrededor del icono","config_chips_position":"Posici\xf3n de los chips","chips_position_top":"Sobre los dientes","chips_position_bottom":"Abajo","config_tooth_color":"Color del diente","config_tooth_colors":"Colores de los dientes","color_tooth":"Dientes","color_active":"Activo","color_done":"Hecho","config_active_color":"Color de la zona activa","config_done_color":"Color de la zona completada","config_num_sectors":"N\xfamero de zonas","config_sector_order":"Orden de las zonas","config_layout":"Dise\xf1o","config_layout_hint":"Coloca cada lectura como una tarjeta/chip (m\xe1x. 4) o como un marcador de esquina. Cada lectura se puede usar una sola vez.","config_layout_chips":"Tarjetas/Chips (m\xe1x. 4)","config_layout_chip":"Tarjeta/Chip","config_layout_corners":"Marcadores de esquina","config_head_display":"Valor del cabezal","head_display_remaining":"% restante","head_display_used":"% usado","head_display_sessions":"Sesiones restantes","config_progress_size":"Tama\xf1o de la barra de progreso","progress_size_slim":"Delgada (por defecto)","progress_size_bold":"Gruesa","progress_size_xl":"Extra grande","config_scale":"Escala (gr\xe1fico, estado y progreso)","layout_none":"\u2014 Ninguno \u2014","pos_top_left":"Superior izquierda","pos_top_right":"Superior derecha","pos_bottom_left":"Inferior izquierda","pos_bottom_right":"Inferior derecha","config_show_header":"Mostrar encabezado","config_tooth_style":"Estilo","tooth_style_teeth":"Anillo de dientes (por defecto)","tooth_style_none":"Oculto \u2014 temporizador grande + barra de progreso","group_device":"Dispositivo","group_header":"Encabezado","group_teeth":"Visualizaci\xf3n","group_recap":"Resumen de la sesi\xf3n","config_show_recap":"Mostrar resumen de la sesi\xf3n","group_sectors":"Zonas","group_value_display":"Visualizaci\xf3n de valores","config_value_display_hint":"Estos ajustes solo surten efecto mientras se muestra la lectura, es decir, cuando se coloca como tarjeta/chip o marcador de esquina.","config_sector_mode_device":"Zonas informadas por el dispositivo","config_sector_mode_time":"Zonas calculadas a partir del tiempo de la rutina","config_sector_revisit_hint":"Nota: algunos modos vuelven a pasar por zonas espec\xedficas (por ejemplo, el modo White+ de Sonicare vuelve a pulir los dientes frontales). Reordenar las zonas aqu\xed puede ser confuso en esos modos si la preferencia de la zona de inicio del cepillo no se ajusta en consecuencia.","config_select_device":"Por favor, introduce el ID del dispositivo","device_not_found":"Dispositivo de cepillo de dientes no encontrado \u2014 por favor, elige tu dispositivo en el editor de tarjetas.","config_reset_all":"Restablecer todas las opciones","config_reset_all_confirm":"\xbfRestablecer todas las opciones a sus valores predeterminados? Se mantendr\xe1 la selecci\xf3n del dispositivo.","daily_today":"Hoy","day_yesterday":"Ayer","day_prev":"D\xeda anterior","day_next":"D\xeda siguiente","day_back":"Volver a hoy","daily_count":"{n} de {goal} cepilladas","day_all_open":"Mostrar todas las sesiones de este d\xeda","day_all_count":"{n} sesiones","day_all_count_one":"{n} sesi\xf3n","daily_not_yet":"Hoy todav\xeda sin cepillar","daily_last":"\xfaltima vez {when}","daily_yesterday":"ayer {time}","daily_done":"Completado","daily_stopped":"Terminado antes","daily_open":"Mostrar esta sesi\xf3n","daily_back":"Volver a hoy","config_idle_view":"Cuando no se cepilla, mostrar","config_idle_view_teeth":"Dientes","config_idle_view_today":"Sesiones de hoy","week_title":"\xdaltimos 7 d\xedas","week_count":"Cepillado {n}\xd7","week_pressure_high":"cepillado demasiado fuerte","week_pressure_firm":"cepillado algo fuerte","week_pressure_ok":"presi\xf3n correcta","week_pressure_unknown":"sin datos de presi\xf3n","week_seen_only":"Puede estar incompleto: solo se registra dentro del alcance","week_avg":"\u2300 {t}","week_empty":"A\xfan no hay datos de cepillado","week_empty_range":"No hay datos para estos d\xedas","week_legend_full":"completa","legend_title":"Leyenda","legend_status":"Estado","legend_open":"Mostrar leyenda","legend_close":"Cerrar leyenda","legend_stopped":"interrumpido \u2013 relleno hasta donde lleg\xf3","legend_touchup":"repaso en menos de 5 minutos, cuenta con la sesi\xf3n","legend_tap":"Toca una sesi\xf3n para ver los detalles.","config_show_legend":"Leyenda tras un \u24D8 en las vistas de d\xeda y semana","week_legend_stopped":"detenida antes","week_legend_ok":"presi\xf3n ok","week_legend_high":"demasiado fuerte","week_legend_firm":"algo fuerte","week_legend_unknown":"sin dato","config_idle_view_week":"\xdaltimos 7 d\xedas","config_daily_sessions":"Sesiones al d\xeda","config_midday_from":"Mediod\xeda desde","config_midday_until":"Mediod\xeda hasta","config_summary_duration":"Mostrar la sesi\xf3n terminada durante","config_merge_touch_ups":"Contar un repaso en los 5 minutos siguientes como parte de la sesi\xf3n","summary_like_handle":"20 s (como el mango)","week_morning":"ma\xf1ana","week_midday":"mediod\xeda","week_evening":"noche","week_place_open":"pendiente","week_place_live":"cepillando ahora","week_place_missed":"sin cepillar","week_place_unknown":"sin datos","week_goal":"{n} de {goal} cepilladas","week_complete":"{n} completas","week_streak":"{n} d\xedas","week_streak_more":"{n}+ d\xedas","week_streak_title":"Cepillado dos veces al d\xeda, {n} d\xedas seguidos","week_legend_missed":"sin cepillar","week_no_older":"no hay datos tan antiguos","week_prev":"7 d\xedas antes","week_next":"7 d\xedas despu\xe9s","week_back":"Volver a los \xfaltimos 7 d\xedas","daily_verdict_full":"completa","daily_verdict_stopped":"terminada antes","daily_verdict_high":"demasiada presi\xf3n","daily_pressure_ok":"presi\xf3n ok","group_charging":"Indicador de carga","config_show_charging":"Mostrar la bater\xeda mientras el cepillo se carga","config_charging_until":"Mostrar hasta un nivel de bater\xeda de","heads_title":"Cabezales de {name}","heads_new":"Cabezal nuevo: \xbfes de {name}?","heads_off_title":"No se guardan los cabezales","heads_off":"Activa \xabGuardar el cabezal de cada sesi\xf3n\xbb en las opciones de la integraci\xf3n Philips Sonicare. Si no aparece, actualiza la integraci\xf3n.","heads_none":"{name} a\xfan no tiene ning\xfan cabezal.","heads_open":"Sin asignar","heads_add":"A\xf1adir a {name}","heads_not":"No es de {name}","heads_remove":"Quitar","heads_on_handle":"en el mango","heads_off_handle":"Ahora no est\xe1 puesto en el cepillo","heads_all":"Mostrar los {n}","heads_fewer":"Mostrar menos","heads_worn":"{n} % gastado","heads_fetching":"Consultando cabezales: {done} de {total} sesiones","heads_waiting":"Falta consultar el cabezal de {n} sesiones. Activa el cepillo.","heads_saved":"Guardado.","heads_undo":"Deshacer","heads_failed":"No ha funcionado. Int\xe9ntalo de nuevo.","heads_close":"Cerrar","head_unsure":"\xbfDe qui\xe9n es la sesi\xf3n?","head_unassigned":"cabezal sin asignar","head_pending":"cabezal a\xfan sin consultar","head_unread":"cabezal no reconocido","legend_unsure":"cabezal no reconocido o sin asignar; no cuenta","config_person":"Persona (opcional)","config_person_hint":"Muestra solo las sesiones de esta persona, distinguidas por el cabezal. Una tarjeta por persona.","config_person_hint_order":"Muestra solo las sesiones de esta persona. Una tarjeta por persona.","order_title":"Cepillo compartido","order_note":"Se aplica a todas las tarjetas de este cepillo. La asignaci\xf3n es una estimaci\xf3n.","order_first":"se cepilla primero","order_next":"se cepilla despu\xe9s","order_up":"Subir","order_down":"Bajar","order_add":"A\xf1adir persona","order_one":"Solo una sesi\xf3n: \xbfde qui\xe9n fue?","order_some":"Solo {n} sesiones: \xbfde qui\xe9n fueron?","order_open":"No est\xe1 claro","order_save":"Guardar para todas las tarjetas","order_unsaved":"A\xfan sin guardar.","order_two":"A\xf1ade una segunda persona.","order_half":"Elige tantas personas como sesiones hubo, o \xabNo est\xe1 claro\xbb.","order_edit":"Es una estimaci\xf3n. Se cambia en el editor de la tarjeta.","order_admin":"Solo un administrador puede cambiarlo.","order_unsupported":"Requiere Home Assistant 2025.12 o posterior.","order_setup":"Indica qui\xe9n se cepilla y cu\xe1ndo en el editor de la tarjeta, en \xabCepillo compartido\xbb.","order_not_in":"{name} no est\xe1 entre las personas de este cepillo. A\xf1ade a esa persona en el editor de la tarjeta, en \xabCepillo compartido\xbb.","order_unset":"nada definido todav\xeda","order_more":"m\xe1s sesiones que personas","order_fewer":"no se han cepillado todos","order_vague":"solo se conoce la hora, no los minutos","order_tentative":"provisional","order_legend":"no est\xe1 claro, no cuenta","order_legend_tentative":"provisional","order_by_time":"Por hora","order_by_order":"Por orden","order_by_time_hint":"Si cada persona se cepilla a su propia hora. Una sesi\xf3n fuera de esas horas queda sin aclarar (?).","order_by_order_hint":"Si os cepill\xe1is siempre uno tras otro en el mismo orden.","order_when_fewer":"Cuando no se han cepillado todos","order_from":"desde","order_until":"hasta","order_overlap":"{name} y {other} se solapan.","order_time_bad":"{name}: indica inicio y fin, por la ma\xf1ana entre las 3:00 y las 14:00, por la noche entre las 14:00 y las 3:00.","order_time_none":"Indica al menos una hora para {name}.","order_outside":"fuera de las horas definidas","order_off":"no con este cepillo","order_preview":"Prueba con las \xfaltimas sesiones","week_streak_title_once":"Cepillado una vez al d\xeda, {n} d\xedas seguidos","week_streak_title_thrice":"Cepillado tres veces al d\xeda, {n} d\xedas seguidos","order_unsaved_hint":"A\xfan sin guardar. El bot\xf3n de guardar de este di\xe1logo no lo incluye, usa \xabGuardar para todas las tarjetas\xbb.","give_title":"Cambiar persona","give_auto":"Autom\xe1tico","give_by_hand":"a mano","give_estimated":"estimado","gaps_title":"Cepillado, con huecos","gaps_sides":"Exterior {x} de 4 \xb7 Interior {y} de 4","zone_outer":"{zone} exterior","zone_inner":"{zone} interior","zones_short":"Demasiado corto","zones_missed":"Sin cepillar","awaiting_title":"El cepillo est\xe1 activo","awaiting_text":"La pr\xf3xima actualizaci\xf3n traer\xe1 la sesi\xf3n","head_title":"Cabezal","head_days_left":"D\xedas restantes: {n}","head_since":"desde el {date}","head_new":"Cabezal nuevo","head_reset_ask":"\xbfHas puesto un cabezal nuevo?","head_reset_note":"El cepillo volver\xe1 a contar desde {n} d\xedas. No se puede deshacer.","head_reset_note_wear":"El desgaste empieza entonces de cero. La fecha se puede cambiar en el dispositivo del cabezal.","head_reset_none":"Este cepillo no detecta cu\xe1ndo se cambia su cabezal. Indica desde cu\xe1ndo se usa y la tarjeta mostrar\xe1 cu\xe1ndo toca uno nuevo.","head_enter_date":"Introducir fecha","head_just_changed":"Reci\xe9n cambiado","head_reset_yes":"S\xed, restablecer","head_reset_cancel":"Cancelar","head_reset_busy":"Restableciendo\u2026","head_reset_done":"Restablecido.","head_reset_failed":"El cepillo no ha respondido. Enci\xe9ndelo un momento e int\xe9ntalo de nuevo.","head_reset_retry":"Reintentar"}');


var $b5d808ee416d503e$exports = {};
$b5d808ee416d503e$exports = JSON.parse('{"card_description":"\u7535\u52A8\u7259\u5237\u7684\u5B9E\u65F6\u5237\u7259\u3001\u5237\u7259\u5C0F\u7ED3\u548C\u6BCF\u5468\u8BB0\u5F55","suggestion_compact":"\u7D27\u51D1","config_view":"\u89C6\u56FE","view_card":"\u5B8C\u6574\u5361\u7247","view_tile":"\u78C1\u8D34","view_week":"\u4E00\u5468","tile_expand":"\u663E\u793A\u5B8C\u6574\u5361\u7247","tile_collapse":"\u8FD4\u56DE\u78C1\u8D34","tile_battery_low":"\u7535\u91CF\u5373\u5C06\u8017\u5C3D","tile_head_worn":"\u8BF7\u66F4\u6362\u5237\u5934","tile_last_seen":"\u4E0A\u6B21\u8FDE\u63A5\uFF1A{time}","conn_via_charger":"\u901A\u8FC7\u5145\u7535\u5EA7\u83B7\u53D6\u5B9E\u65F6\u6570\u636E","conn_charger_paired":"\u5145\u7535\u5EA7\u5DF2\u914D\u5BF9","conn_bt_active":"\u901A\u8FC7\u84DD\u7259\u83B7\u53D6\u5B9E\u65F6\u6570\u636E","conn_bt_reading":"\u6B63\u5728\u901A\u8FC7\u84DD\u7259\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u5237\u7259\u8BB0\u5F55","conn_bt_connected":"\u84DD\u7259\u5DF2\u8FDE\u63A5","conn_bt_charger_active":"\u901A\u8FC7\u84DD\u7259\u8FDE\u63A5\u5145\u7535\u5EA7\u83B7\u53D6\u5B9E\u65F6\u6570\u636E","conn_bt_charger_connected":"\u5DF2\u901A\u8FC7\u84DD\u7259\u8FDE\u63A5\u5145\u7535\u5EA7","conn_bt_near":"\u5728\u8303\u56F4\u5185\uFF0C\u672A\u8FDE\u63A5","conn_bt_disconnected":"\u84DD\u7259\u672A\u8FDE\u63A5","conn_bridge_online":"ESP \u7F51\u6865\u5728\u7EBF","conn_bridge_active":"ESP \u7F51\u6865\u6B63\u5728\u4F20\u8F93\u5B9E\u65F6\u6570\u636E","conn_bridge_offline":"ESP \u7F51\u6865\u79BB\u7EBF","conn_gateway_online":"MQTT \u7F51\u5173\u5728\u7EBF","conn_gateway_active":"MQTT \u7F51\u5173\u6B63\u5728\u4F20\u8F93\u5B9E\u65F6\u6570\u636E","conn_gateway_offline":"MQTT \u7F51\u5173\u79BB\u7EBF","conn_device_info":"\u8BBE\u5907\u4FE1\u606F","chip_battery":"\u7535\u91CF","chip_pressure":"\u538B\u529B","chip_intensity":"\u5F3A\u5EA6","chip_mode":"\u6A21\u5F0F","chip_score":"\u8BC4\u5206","chip_head":"\u5237\u5934","chip_head_days":"\u5237\u5934\u5269\u4F59\u5929\u6570","chip_head_time":"\u5237\u5934\u5269\u4F59\u65F6\u95F4","chip_battery_time":"\u7EED\u822A","chip_head_type":"\u5237\u5934\u7C7B\u578B","session":"\u672C\u6B21\u5237\u7259","complete":"\u5DF2\u5B8C\u6210","done_title":"\u5237\u7259\u5B8C\u6210","recap_source_live":"\u5DF2\u8BB0\u5F55\u672C\u6B21\u5237\u7259\u8FC7\u7A0B","recap_source_history":"\u6839\u636E\u5386\u53F2\u8BB0\u5F55\u8FD8\u539F","recap_source_device":"\u8BFB\u53D6\u81EA\u7259\u5237\u8BB0\u5F55","recap_source_counted":"\u7531 Home Assistant \u5B9E\u65F6\u7EDF\u8BA1","recap_source_reading":"\u6839\u636E\u5237\u7259\u7ED3\u675F\u540E\u7684\u6570\u503C\u751F\u6210","done_zones":"\u6240\u6709\u7259\u533A\u5747\u5DF2\u5B8C\u6210","aborted_title":"\u5237\u7259\u63D0\u524D\u7ED3\u675F","aborted_zones":"\u5DF2\u5B8C\u6210 {x}/{y} \u4E2A\u7259\u533A","smiley_unknown_hint":"\u672A\u77E5\u72B6\u6001\u56FE\u6807\uFF0C\u8BF7\u5728\u95EE\u9898 #20 \u4E2D\u53CD\u9988","verdict_computed":"\u6839\u636E\u5237\u7259\u8FC7\u7A0B\u8BA1\u7B97\uFF0C\u5E76\u975E\u7259\u5237\u663E\u793A\u7ED3\u679C","pressure_low":"\u504F\u4F4E","pressure_normal":"\u6B63\u5E38","pressure_medium":"\u4E2D\u7B49","pressure_high":"\u8FC7\u9AD8","pressure_button_pressed":"\u6309\u94AE\u5DF2\u6309\u4E0B","pressure_power_button_pressed":"\u7535\u6E90\u6309\u94AE\u5DF2\u6309\u4E0B","intensity_low":"\u4F4E","intensity_medium":"\u4E2D","intensity_high":"\u9AD8","status_idle":"\u5F85\u673A","status_running":"\u5237\u7259\u4E2D","status_charging":"\u5145\u7535\u4E2D","charging_full":"\u5DF2\u5145\u6EE1","status_selection_menu":"\u6A21\u5F0F\u9009\u62E9","status_initializing":"\u8FDE\u63A5\u4E2D\u2026","status_syncing":"\u540C\u6B65\u4E2D\u2026","sync_progress":"{done} / {total} \u6B21","status_unavailable":"\u4E0D\u53EF\u7528","status_unknown":"\u672A\u77E5","status_off":"\u5DF2\u5173\u95ED","status_standby":"\u5F85\u673A","status_run":"\u5237\u7259\u4E2D","status_charge":"\u5145\u7535\u4E2D","status_shutdown":"\u5DF2\u5173\u673A","status_post_brushing_statistics":"\u5237\u7259\u603B\u7ED3","status_post_brushing_summary":"\u5237\u7259\u603B\u7ED3","status_session_summary":"\u5237\u7259\u603B\u7ED3","status_setup":"\u8BBE\u7F6E\u4E2D","status_sleeping":"\u4F11\u7720\u4E2D","status_transport":"\u8FD0\u8F93\u6A21\u5F0F","status_flight_menu":"\u98DE\u884C\u6A21\u5F0F","status_charge_forbidden":"\u7981\u6B62\u5145\u7535","status_final_test":"\u6700\u7EC8\u6D4B\u8BD5","status_pcb_test":"\u7535\u8DEF\u677F\u6D4B\u8BD5","status_calibration_test":"\u6821\u51C6\u6D4B\u8BD5","status_validate":"\u6821\u9A8C\u4E2D","status_background":"\u540E\u53F0","zone_upper_right":"\u53F3\u4E0A\u7259\u533A","zone_upper_front":"\u4E0A\u524D\u7259\u533A","zone_upper_left":"\u5DE6\u4E0A\u7259\u533A","zone_lower_left":"\u5DE6\u4E0B\u7259\u533A","zone_lower_front":"\u4E0B\u524D\u7259\u533A","zone_lower_right":"\u53F3\u4E0B\u7259\u533A","mode_daily_clean":"\u65E5\u5E38\u6E05\u6D01","mode_deep_clean":"\u6DF1\u5EA6\u6E05\u6D01","mode_gum_care":"\u7259\u9F88\u6309\u6469","mode_intense":"\u6DF1\u5EA6\u6E05\u6D01","mode_massage":"\u6309\u6469","mode_off":"\u5173\u95ED","mode_sensitive":"\u654F\u611F\u67D4\u62A4","mode_settings":"\u8BBE\u7F6E","mode_super_sensitive":"\u8D85\u67D4\u5475\u62A4","mode_tongue_clean":"\u820C\u82D4\u6E05\u6D01","mode_tongue_cleaning":"\u820C\u82D4\u6E05\u6D01","mode_turbo":"\u5F3A\u52B2","mode_whiten":"\u7F8E\u767D\u629B\u5149","mode_whitening":"\u7F8E\u767D","mode_gentle_white":"\u6E29\u548C\u7F8E\u767D","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"\u667A\u80FD\u9002\u5E94","mode_unknown":"\u672A\u77E5","mode_clean":"\u6E05\u6D01","mode_white_plus":"\u7F8E\u767D+","mode_white":"\u7F8E\u767D","mode_gum_health":"\u7259\u9F88\u5065\u5EB7","mode_deep_clean_plus":"\u6DF1\u5EA6\u6E05\u6D01+","mode_tongue_care":"\u820C\u82D4\u62A4\u7406","mode_mode_1":"\u6A21\u5F0F 1","mode_mode_2":"\u6A21\u5F0F 2","mode_mode_3":"\u6A21\u5F0F 3","config_device":"\u8BBE\u5907","config_title":"\u6807\u9898\uFF08\u53EF\u9009\uFF09","config_subtitle":"\u663E\u793A\u8BBE\u5907\u540D\u79F0\u526F\u6807\u9898","config_hold_duration":"\u5237\u7259\u603B\u7ED3\u4FDD\u7559\u65F6\u95F4","config_show_verdict":"\u663E\u793A\u5237\u7259\u8BC4\u4EF7","config_device_recap":"\u4F7F\u7528\u7259\u5237\u81EA\u8EAB\u8BB0\u5F55","config_history_recap":"\u4ECE\u5386\u53F2\u8BB0\u5F55\u8FD8\u539F\u9057\u6F0F\u7684\u5237\u7259\u8FC7\u7A0B","hold_until_next_session":"\u4FDD\u7559\u81F3\u4E0B\u6B21\u5237\u7259","completed_just_now":"\u521A\u521A","completed_ago_minutes":"{n} \u5206\u949F\u524D","config_accent_color":"\u5F3A\u8C03\u8272","config_accent_color_ring":"\u7559\u7A7A\u65F6\u8DDF\u968F\u7259\u5237\u706F\u73AF\u989C\u8272\uFF1A","config_accent_style":"\u5F3A\u8C03\u8272\u663E\u793A\u4F4D\u7F6E","accent_style_header":"\u6574\u4E2A\u6807\u9898\u680F","accent_style_icon":"\u56FE\u6807\u5916\u5708","config_chips_position":"\u4FE1\u606F\u9879\u4F4D\u7F6E","chips_position_top":"\u7259\u9F7F\u4E0A\u65B9","chips_position_bottom":"\u5E95\u90E8","config_tooth_color":"\u7259\u9F7F\u989C\u8272","config_tooth_colors":"\u7259\u9F7F\u914D\u8272","color_tooth":"\u672A\u5B8C\u6210","color_active":"\u8FDB\u884C\u4E2D","color_done":"\u5DF2\u5B8C\u6210","config_active_color":"\u5F53\u524D\u7259\u533A\u989C\u8272","config_done_color":"\u5DF2\u5B8C\u6210\u7259\u533A\u989C\u8272","config_num_sectors":"\u7259\u533A\u6570\u91CF","config_sector_order":"\u7259\u533A\u987A\u5E8F","config_layout":"\u5E03\u5C40","config_layout_hint":"\u53EF\u5C06\u8BFB\u6570\u653E\u5728\u4FE1\u606F\u9879\uFF08\u6700\u591A 4 \u9879\uFF09\u6216\u56DB\u89D2\u6807\u8BB0\u4E2D\uFF0C\u6BCF\u9879\u53EA\u80FD\u4F7F\u7528\u4E00\u6B21\u3002","config_layout_chips":"\u4FE1\u606F\u9879\uFF08\u6700\u591A 4 \u9879\uFF09","config_layout_chip":"\u4FE1\u606F\u9879","config_layout_corners":"\u56DB\u89D2\u6807\u8BB0","config_head_display":"\u5237\u5934\u6570\u503C","head_display_remaining":"\u5269\u4F59\u767E\u5206\u6BD4","head_display_used":"\u5DF2\u7528\u767E\u5206\u6BD4","head_display_sessions":"\u5269\u4F59\u6B21\u6570","config_progress_size":"\u8FDB\u5EA6\u6761\u5927\u5C0F","progress_size_slim":"\u7EC6\uFF08\u9ED8\u8BA4\uFF09","progress_size_bold":"\u7C97","progress_size_xl":"\u7279\u5927","config_scale":"\u56FE\u5F62\u3001\u72B6\u6001\u4E0E\u8FDB\u5EA6\u7F29\u653E","layout_none":"\u2014 \u4E0D\u663E\u793A \u2014","pos_top_left":"\u5DE6\u4E0A","pos_top_right":"\u53F3\u4E0A","pos_bottom_left":"\u5DE6\u4E0B","pos_bottom_right":"\u53F3\u4E0B","config_show_header":"\u663E\u793A\u6807\u9898","config_tooth_style":"\u6837\u5F0F","tooth_style_teeth":"\u7259\u9F7F\u73AF\uFF08\u9ED8\u8BA4\uFF09","tooth_style_none":"\u9690\u85CF\u7259\u9F7F\u73AF\uFF0C\u653E\u5927\u8BA1\u65F6\u4E0E\u8FDB\u5EA6\u6761","group_device":"\u8BBE\u5907","group_header":"\u6807\u9898","group_teeth":"\u5237\u7259\u56FE\u5F62","group_recap":"\u5237\u7259\u603B\u7ED3","config_show_recap":"\u663E\u793A\u5237\u7259\u603B\u7ED3","group_sectors":"\u7259\u533A","group_value_display":"\u6570\u503C\u663E\u793A","config_value_display_hint":"\u4EC5\u5F53\u8BFB\u6570\u88AB\u653E\u5165\u4FE1\u606F\u9879\u6216\u56DB\u89D2\u6807\u8BB0\u65F6\uFF0C\u8FD9\u4E9B\u8BBE\u7F6E\u624D\u4F1A\u751F\u6548\u3002","config_sector_mode_device":"\u4F7F\u7528\u8BBE\u5907\u4E0A\u62A5\u7684\u7259\u533A","config_sector_mode_time":"\u6309\u5237\u7259\u65F6\u957F\u8BA1\u7B97\u7259\u533A","config_sector_revisit_hint":"\u90E8\u5206\u6A21\u5F0F\u4F1A\u518D\u6B21\u6E05\u6D01\u7279\u5B9A\u7259\u533A\u3002\u82E5\u672A\u540C\u6B65\u8C03\u6574\u7259\u5237\u7684\u8D77\u59CB\u7259\u533A\u8BBE\u7F6E\uFF0C\u91CD\u65B0\u6392\u5E8F\u53EF\u80FD\u5BFC\u81F4\u663E\u793A\u4E0E\u5B9E\u9645\u8FC7\u7A0B\u4E0D\u4E00\u81F4\u3002","config_select_device":"\u8BF7\u8F93\u5165\u8BBE\u5907 ID","device_not_found":"\u672A\u627E\u5230\u7259\u5237\u8BBE\u5907\uFF0C\u8BF7\u5728\u5361\u7247\u7F16\u8F91\u5668\u4E2D\u91CD\u65B0\u9009\u62E9\u3002","config_reset_all":"\u91CD\u7F6E\u5168\u90E8\u9009\u9879","config_reset_all_confirm":"\u786E\u5B9A\u5C06\u5168\u90E8\u9009\u9879\u6062\u590D\u9ED8\u8BA4\u503C\u5417\uFF1F\u8BBE\u5907\u9009\u62E9\u4F1A\u4FDD\u7559\u3002","daily_today":"\u4ECA\u5929","day_yesterday":"\u6628\u5929","day_prev":"\u524D\u4E00\u5929","day_next":"\u540E\u4E00\u5929","day_back":"\u8FD4\u56DE\u4ECA\u5929","daily_count":"\u5DF2\u5237 {n}/{goal}","day_all_open":"\u663E\u793A\u5F53\u5929\u7684\u6240\u6709\u5237\u7259\u8BB0\u5F55","day_all_count":"{n} \u6B21","day_all_count_one":"{n} \u6B21","daily_not_yet":"\u4ECA\u5929\u8FD8\u6CA1\u6709\u5237\u7259","daily_last":"\u4E0A\u6B21 {when}","daily_yesterday":"\u6628\u5929 {time}","daily_done":"\u5DF2\u5B8C\u6210","daily_stopped":"\u63D0\u524D\u7ED3\u675F","daily_open":"\u663E\u793A\u6B64\u6B21\u5237\u7259","daily_back":"\u8FD4\u56DE\u4ECA\u5929","config_idle_view":"\u672A\u5237\u7259\u65F6\u663E\u793A","config_idle_view_teeth":"\u7259\u9F7F","config_idle_view_today":"\u4ECA\u5929\u7684\u5237\u7259\u8BB0\u5F55","week_title":"\u6700\u8FD1 7 \u5929","week_count":"\u5237\u7259 {n} \u6B21","week_pressure_high":"\u7528\u529B\u8FC7\u5927","week_pressure_firm":"\u5237\u5F97\u7A0D\u7528\u529B","week_pressure_ok":"\u529B\u5EA6\u6B63\u5E38","week_pressure_unknown":"\u65E0\u538B\u529B\u6570\u636E","week_seen_only":"\u53EF\u80FD\u4E0D\u5B8C\u6574\u2014\u2014\u4EC5\u5728\u4FE1\u53F7\u8303\u56F4\u5185\u8BB0\u5F55","week_avg":"\u2300 {t}","week_empty":"\u6682\u65E0\u5237\u7259\u6570\u636E","week_empty_range":"\u8FD9\u6BB5\u65F6\u95F4\u6CA1\u6709\u6570\u636E","week_legend_full":"\u5B8C\u6210","legend_title":"\u56FE\u4F8B","legend_status":"\u72B6\u6001","legend_open":"\u663E\u793A\u56FE\u4F8B","legend_close":"\u5173\u95ED\u56FE\u4F8B","legend_stopped":"\u63D0\u524D\u505C\u6B62 \u2013 \u6309\u5237\u7259\u8FDB\u5EA6\u586B\u5145","legend_touchup":"5 \u5206\u949F\u5185\u8865\u5237\uFF0C\u8BA1\u5165\u672C\u6B21\u5237\u7259","legend_tap":"\u70B9\u6309\u67D0\u6B21\u5237\u7259\u67E5\u770B\u8BE6\u60C5\u3002","config_show_legend":"\u5728\u65E5\u89C6\u56FE\u548C\u5468\u89C6\u56FE\u4E2D\u901A\u8FC7 \u24D8 \u663E\u793A\u56FE\u4F8B","week_legend_stopped":"\u63D0\u524D\u7ED3\u675F","week_legend_ok":"\u529B\u5EA6\u6B63\u5E38","week_legend_high":"\u7528\u529B\u8FC7\u5927","week_legend_firm":"\u7A0D\u7528\u529B","week_legend_unknown":"\u65E0\u6570\u636E","config_idle_view_week":"\u6700\u8FD1 7 \u5929","config_daily_sessions":"\u6BCF\u5929\u5237\u7259\u6B21\u6570","config_midday_from":"\u4E2D\u5348\u5F00\u59CB\u65F6\u95F4","config_midday_until":"\u4E2D\u5348\u7ED3\u675F\u65F6\u95F4","config_summary_duration":"\u5B8C\u6210\u540E\u7684\u663E\u793A\u65F6\u957F","config_merge_touch_ups":"\u5C06 5 \u5206\u949F\u5185\u7684\u8865\u5237\u8BA1\u5165\u672C\u6B21\u5237\u7259","summary_like_handle":"20 \u79D2\uFF08\u4E0E\u7259\u5237\u4E00\u81F4\uFF09","week_morning":"\u65E9\u4E0A","week_midday":"\u4E2D\u5348","week_evening":"\u665A\u4E0A","week_place_open":"\u5C1A\u672A\u5230","week_place_live":"\u6B63\u5728\u5237\u7259","week_place_missed":"\u672A\u5237\u7259","week_place_unknown":"\u65E0\u6570\u636E","week_goal":"\u5DF2\u5237 {n}/{goal}","week_complete":"\u5B8C\u6210 {n} \u6B21","week_streak":"{n} \u5929","week_streak_more":"{n}+ \u5929","week_streak_title":"\u6BCF\u5929\u4E24\u6B21\uFF0C\u8FDE\u7EED {n} \u5929","week_legend_missed":"\u672A\u5237\u7259","week_no_older":"\u6CA1\u6709\u8FD9\u4E48\u65E9\u7684\u6570\u636E","week_prev":"\u524D 7 \u5929","week_next":"\u540E 7 \u5929","week_back":"\u8FD4\u56DE\u6700\u8FD1 7 \u5929","daily_verdict_full":"\u5B8C\u6210","daily_verdict_stopped":"\u63D0\u524D\u7ED3\u675F","daily_verdict_high":"\u7528\u529B\u8FC7\u5927","daily_pressure_ok":"\u538B\u529B\u6B63\u5E38","group_charging":"\u5145\u7535\u663E\u793A","config_show_charging":"\u7259\u5237\u5145\u7535\u65F6\u663E\u793A\u7535\u6C60","config_charging_until":"\u663E\u793A\u81F3\u7535\u91CF","heads_title":"{name}\u7684\u5237\u5934","heads_new":"\u65B0\u5237\u5934\uFF1A\u662F{name}\u7684\u5417\uFF1F","heads_off_title":"\u672A\u8BB0\u5F55\u5237\u5934","heads_off":"\u8BF7\u5728 Philips Sonicare \u96C6\u6210\u7684\u9009\u9879\u4E2D\u5F00\u542F\u201CRecord the brush head of each session\u201D\u3002\u5982\u679C\u6CA1\u6709\u8BE5\u9009\u9879\uFF0C\u8BF7\u66F4\u65B0\u96C6\u6210\u3002","heads_none":"{name}\u8FD8\u6CA1\u6709\u5237\u5934\u3002","heads_open":"\u5C1A\u672A\u5206\u914D","heads_add":"\u6DFB\u52A0\u7ED9{name}","heads_not":"\u4E0D\u662F{name}\u7684","heads_remove":"\u79FB\u9664","heads_on_handle":"\u5728\u624B\u67C4\u4E0A","heads_off_handle":"\u5F53\u524D\u672A\u5B89\u88C5\u5728\u7259\u5237\u4E0A","heads_all":"\u663E\u793A\u5168\u90E8 {n} \u4E2A","heads_fewer":"\u6536\u8D77","heads_worn":"\u5DF2\u7528 {n}%","heads_fetching":"\u6B63\u5728\u83B7\u53D6\u5237\u5934\uFF1A{done}/{total} \u6B21\u5237\u7259","heads_waiting":"\u8FD8\u6709 {n} \u6B21\u5237\u7259\u7684\u5237\u5934\u5F85\u83B7\u53D6\u3002\u8BF7\u5524\u9192\u7259\u5237\u3002","heads_saved":"\u5DF2\u4FDD\u5B58\u3002","heads_undo":"\u64A4\u9500","heads_failed":"\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","heads_close":"\u5173\u95ED","head_unsure":"\u662F\u8C01\u5237\u7684\uFF1F","head_unassigned":"\u5237\u5934\u5C1A\u672A\u5206\u914D","head_pending":"\u5C1A\u672A\u83B7\u53D6\u5237\u5934","head_unread":"\u672A\u8BC6\u522B\u5237\u5934","legend_unsure":"\u5237\u5934\u672A\u8BC6\u522B\u6216\u5C1A\u672A\u5206\u914D\uFF0C\u4E0D\u8BA1\u5165\u7EDF\u8BA1","config_person":"\u4EBA\u5458\uFF08\u53EF\u9009\uFF09","config_person_hint":"\u4EC5\u663E\u793A\u6B64\u4EBA\u7684\u5237\u7259\u8BB0\u5F55\uFF0C\u6309\u5237\u5934\u533A\u5206\u3002\u6BCF\u4EBA\u4E00\u5F20\u5361\u7247\u3002","config_person_hint_order":"\u4EC5\u663E\u793A\u6B64\u4EBA\u7684\u5237\u7259\u8BB0\u5F55\u3002\u6BCF\u4EBA\u4E00\u5F20\u5361\u7247\u3002","order_title":"\u5171\u7528\u7259\u5237","order_note":"\u9002\u7528\u4E8E\u6B64\u7259\u5237\u7684\u6240\u6709\u5361\u7247\u3002\u5F52\u5C5E\u53EA\u662F\u4F30\u8BA1\u3002","order_first":"\u5148\u5237","order_next":"\u968F\u540E\u5237","order_up":"\u4E0A\u79FB","order_down":"\u4E0B\u79FB","order_add":"\u6DFB\u52A0\u4EBA\u5458","order_one":"\u53EA\u5237\u4E86\u4E00\u6B21\u2014\u2014\u662F\u8C01\uFF1F","order_some":"\u53EA\u5237\u4E86 {n} \u6B21\u2014\u2014\u662F\u8C01\uFF1F","order_open":"\u4E0D\u786E\u5B9A","order_save":"\u4E3A\u6240\u6709\u5361\u7247\u4FDD\u5B58","order_unsaved":"\u5C1A\u672A\u4FDD\u5B58\u3002","order_two":"\u8BF7\u6DFB\u52A0\u7B2C\u4E8C\u4E2A\u4EBA\u3002","order_half":"\u8BF7\u9009\u62E9\u4E0E\u5237\u7259\u6B21\u6570\u76F8\u540C\u7684\u4EBA\u6570\uFF0C\u6216\u9009\u62E9\u201C\u4E0D\u786E\u5B9A\u201D\u3002","order_edit":"\u4EC5\u4E3A\u4F30\u8BA1\uFF0C\u53EF\u5728\u5361\u7247\u7F16\u8F91\u5668\u4E2D\u66F4\u6539\u3002","order_admin":"\u53EA\u6709\u7BA1\u7406\u5458\u53EF\u4EE5\u66F4\u6539\u3002","order_unsupported":"\u9700\u8981 Home Assistant 2025.12 \u6216\u66F4\u9AD8\u7248\u672C\u3002","order_setup":"\u8BF7\u5728\u5361\u7247\u7F16\u8F91\u5668\u7684\u201C\u5171\u7528\u7259\u5237\u201D\u4E2D\u8BBE\u7F6E\u8C01\u5728\u4F55\u65F6\u5237\u7259\u3002","order_not_in":"{name} \u4E0D\u5728\u6B64\u7259\u5237\u7684\u4F7F\u7528\u8005\u4E2D\u3002\u8BF7\u5728\u5361\u7247\u7F16\u8F91\u5668\u7684\u201C\u5171\u7528\u7259\u5237\u201D\u4E2D\u6DFB\u52A0\u3002","order_unset":"\u5C1A\u672A\u8BBE\u7F6E","order_more":"\u5237\u7259\u6B21\u6570\u591A\u4E8E\u4EBA\u6570","order_fewer":"\u5E76\u975E\u6240\u6709\u4EBA\u90FD\u5237\u4E86\u7259","order_vague":"\u65F6\u95F4\u4EC5\u7CBE\u786E\u5230\u5C0F\u65F6","order_tentative":"\u6682\u5B9A","order_legend":"\u4E0D\u786E\u5B9A\uFF0C\u4E0D\u8BA1\u5165","order_legend_tentative":"\u6682\u5B9A","order_by_time":"\u6309\u65F6\u95F4","order_by_order":"\u6309\u987A\u5E8F","order_by_time_hint":"\u9002\u7528\u4E8E\u6BCF\u4E2A\u4EBA\u5728\u5404\u81EA\u65F6\u95F4\u5237\u7259\u3002\u8FD9\u4E9B\u65F6\u95F4\u4E4B\u5916\u7684\u8BB0\u5F55\u4FDD\u6301\u4E0D\u660E\u786E\uFF08?\uFF09\u3002","order_by_order_hint":"\u9002\u7528\u4E8E\u4F60\u4EEC\u603B\u662F\u6309\u76F8\u540C\u987A\u5E8F\u63A5\u8FDE\u5237\u7259\u3002","order_when_fewer":"\u5E76\u975E\u6240\u6709\u4EBA\u90FD\u5237\u7259\u65F6","order_from":"\u4ECE","order_until":"\u5230","order_overlap":"{name} \u548C {other} \u7684\u65F6\u95F4\u91CD\u53E0\u3002","order_time_bad":"{name}\uFF1A\u8BF7\u8F93\u5165\u5F00\u59CB\u548C\u7ED3\u675F\u65F6\u95F4\uFF0C\u65E9\u4E0A\u5728 3:00 \u5230 14:00 \u4E4B\u95F4\uFF0C\u665A\u4E0A\u5728 14:00 \u5230 3:00 \u4E4B\u95F4\u3002","order_time_none":"\u8BF7\u4E3A {name} \u81F3\u5C11\u8F93\u5165\u4E00\u4E2A\u65F6\u95F4\u3002","order_outside":"\u5728\u8BBE\u5B9A\u65F6\u95F4\u4E4B\u5916","order_off":"\u4E0D\u4F7F\u7528\u6B64\u7259\u5237","order_preview":"\u7528\u6700\u8FD1\u7684\u8BB0\u5F55\u9884\u89C8","week_streak_title_once":"\u6BCF\u5929\u4E00\u6B21\uFF0C\u8FDE\u7EED {n} \u5929","week_streak_title_thrice":"\u6BCF\u5929\u4E09\u6B21\uFF0C\u8FDE\u7EED {n} \u5929","order_unsaved_hint":"\u5C1A\u672A\u4FDD\u5B58\u3002\u6B64\u5BF9\u8BDD\u6846\u7684\u4FDD\u5B58\u6309\u94AE\u4E0D\u5305\u542B\u8FD9\u9879\u8BBE\u7F6E\uFF0C\u8BF7\u4F7F\u7528\u201C\u4E3A\u6240\u6709\u5361\u7247\u4FDD\u5B58\u201D\u3002","give_title":"\u66F4\u6539\u4F7F\u7528\u8005","give_auto":"\u81EA\u52A8","give_by_hand":"\u624B\u52A8","give_estimated":"\u4F30\u8BA1","gaps_title":"\u5DF2\u5237\u7259\uFF0C\u4F46\u6709\u9057\u6F0F","gaps_sides":"\u5916\u4FA7 {x}/4 \xb7 \u5185\u4FA7 {y}/4","zone_outer":"{zone}\u5916\u4FA7","zone_inner":"{zone}\u5185\u4FA7","zones_short":"\u65F6\u95F4\u8FC7\u77ED","zones_missed":"\u672A\u5237\u5230","awaiting_title":"\u7259\u5237\u5DF2\u5524\u9192","awaiting_text":"\u4E0B\u6B21\u66F4\u65B0\u65F6\u83B7\u53D6\u5237\u7259\u8BB0\u5F55","head_title":"\u5237\u5934","head_days_left":"\u5269\u4F59\u5929\u6570\uFF1A{n}","head_since":"\u81EA {date} \u8D77","head_new":"\u65B0\u5237\u5934","head_reset_ask":"\u5DF2\u6362\u4E0A\u65B0\u5237\u5934\uFF1F","head_reset_note":"\u7259\u5237\u5C06\u91CD\u65B0\u4ECE {n} \u5929\u5F00\u59CB\u8BA1\u7B97\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002","head_reset_note_wear":"\u78E8\u635F\u5C06\u4ECE\u96F6\u5F00\u59CB\u8BA1\u7B97\u3002\u65E5\u671F\u53EF\u5728\u5237\u5934\u8BBE\u5907\u4E2D\u4FEE\u6539\u3002","head_reset_none":"\u8FD9\u6B3E\u7259\u5237\u65E0\u6CD5\u8BC6\u522B\u5237\u5934\u66F4\u6362\u3002\u8F93\u5165\u5237\u5934\u5F00\u59CB\u4F7F\u7528\u7684\u65E5\u671F\uFF0C\u5361\u7247\u5C31\u4F1A\u663E\u793A\u4F55\u65F6\u9700\u8981\u66F4\u6362\u3002","head_enter_date":"\u8F93\u5165\u65E5\u671F","head_just_changed":"\u521A\u521A\u66F4\u6362","head_reset_yes":"\u662F\uFF0C\u91CD\u7F6E","head_reset_cancel":"\u53D6\u6D88","head_reset_busy":"\u6B63\u5728\u91CD\u7F6E\u2026","head_reset_done":"\u5DF2\u91CD\u7F6E\u3002","head_reset_failed":"\u7259\u5237\u6CA1\u6709\u54CD\u5E94\u3002\u8BF7\u77ED\u6682\u5F00\u542F\u7259\u5237\u540E\u91CD\u8BD5\u3002","head_reset_retry":"\u91CD\u8BD5"}');


var $2a5dd3ce63a7090d$exports = {};
$2a5dd3ce63a7090d$exports = JSON.parse('{"card_description":"\u96FB\u52D5\u6B6F\u30D6\u30E9\u30B7\u306E\u30D6\u30E9\u30C3\u30B7\u30F3\u30B0\u3092\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u8868\u793A\u3001\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u307E\u3068\u3081\u3068\u9031\u9593\u5C65\u6B74","suggestion_compact":"\u30B3\u30F3\u30D1\u30AF\u30C8","config_view":"\u8868\u793A","view_card":"\u30D5\u30EB\u30AB\u30FC\u30C9","view_tile":"\u30BF\u30A4\u30EB","view_week":"\u9031\u9593","tile_expand":"\u30D5\u30EB\u30AB\u30FC\u30C9\u3092\u8868\u793A","tile_collapse":"\u30BF\u30A4\u30EB\u306B\u623B\u308B","tile_battery_low":"\u30D0\u30C3\u30C6\u30EA\u30FC\u6B8B\u91CF\u308F\u305A\u304B","tile_head_worn":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u3092\u4EA4\u63DB\u3057\u3066\u304F\u3060\u3055\u3044","tile_last_seen":"\u6700\u7D42\u63A5\u7D9A\uFF1A{time}","conn_via_charger":"\u5145\u96FB\u30B9\u30BF\u30F3\u30C9\u7D4C\u7531\u306E\u30E9\u30A4\u30D6\u30C7\u30FC\u30BF","conn_charger_paired":"\u5145\u96FB\u30B9\u30BF\u30F3\u30C9\u3068\u30DA\u30A2\u30EA\u30F3\u30B0\u6E08\u307F","conn_bt_active":"Bluetooth \u7D4C\u7531\u306E\u30E9\u30A4\u30D6\u30C7\u30FC\u30BF","conn_bt_reading":"\u4FDD\u5B58\u3055\u308C\u305F\u30BB\u30C3\u30B7\u30E7\u30F3\u3092 Bluetooth \u3067\u8AAD\u307F\u8FBC\u307F\u4E2D","conn_bt_connected":"Bluetooth \u63A5\u7D9A\u6E08\u307F","conn_bt_charger_active":"\u5145\u96FB\u30B9\u30BF\u30F3\u30C9\u3078\u306E Bluetooth \u7D4C\u7531\u306E\u30E9\u30A4\u30D6\u30C7\u30FC\u30BF","conn_bt_charger_connected":"\u5145\u96FB\u30B9\u30BF\u30F3\u30C9\u306B Bluetooth \u3067\u63A5\u7D9A\u6E08\u307F","conn_bt_near":"\u901A\u4FE1\u570F\u5185\u3001\u672A\u63A5\u7D9A","conn_bt_disconnected":"Bluetooth \u63A5\u7D9A\u306A\u3057","conn_bridge_online":"ESP \u30D6\u30EA\u30C3\u30B8\u306F\u30AA\u30F3\u30E9\u30A4\u30F3","conn_bridge_active":"ESP \u30D6\u30EA\u30C3\u30B8\u304C\u30E9\u30A4\u30D6\u30C7\u30FC\u30BF\u3092\u4E2D\u7D99\u4E2D","conn_bridge_offline":"ESP \u30D6\u30EA\u30C3\u30B8\u306F\u30AA\u30D5\u30E9\u30A4\u30F3","conn_gateway_online":"MQTT \u30B2\u30FC\u30C8\u30A6\u30A7\u30A4 \u30AA\u30F3\u30E9\u30A4\u30F3","conn_gateway_active":"MQTT \u30B2\u30FC\u30C8\u30A6\u30A7\u30A4\u304C\u30E9\u30A4\u30D6\u30C7\u30FC\u30BF\u3092\u8EE2\u9001\u4E2D","conn_gateway_offline":"MQTT \u30B2\u30FC\u30C8\u30A6\u30A7\u30A4 \u30AA\u30D5\u30E9\u30A4\u30F3","conn_device_info":"\u30C7\u30D0\u30A4\u30B9\u60C5\u5831","chip_battery":"\u30D0\u30C3\u30C6\u30EA\u30FC","chip_pressure":"\u5727\u529B","chip_intensity":"\u5F37\u3055","chip_mode":"\u30E2\u30FC\u30C9","chip_score":"\u30B9\u30B3\u30A2","chip_head":"\u30D8\u30C3\u30C9","chip_head_days":"\u30D8\u30C3\u30C9 \xb7 \u65E5\u6570","chip_head_time":"\u30D8\u30C3\u30C9 \xb7 \u6642\u9593","chip_battery_time":"\u6B8B\u308A\u6642\u9593","chip_head_type":"\u30D8\u30C3\u30C9\u306E\u7A2E\u985E","session":"\u30BB\u30C3\u30B7\u30E7\u30F3","complete":"\u5B8C\u4E86","done_title":"\u6B6F\u307F\u304C\u304D\u5B8C\u4E86\uFF01","recap_source_live":"\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u7D42\u308F\u308A\u3092\u305D\u306E\u5834\u3067\u78BA\u8A8D","recap_source_history":"\u8A18\u9332\u3055\u308C\u305F\u5C65\u6B74\u304B\u3089\u518D\u69CB\u6210","recap_source_device":"\u30D6\u30E9\u30B7\u672C\u4F53\u306E\u8A18\u9332\u304B\u3089\u8AAD\u307F\u53D6\u308A","recap_source_counted":"\u6B6F\u307F\u304C\u304D\u4E2D\u306B Home Assistant \u304C\u6570\u3048\u305F\u5024","recap_source_reading":"\u30BB\u30C3\u30B7\u30E7\u30F3\u5F8C\u306B\u6B8B\u3063\u305F\u5024\u304B\u3089\u53D6\u5F97","done_zones":"\u3059\u3079\u3066\u306E\u533A\u57DF\u304C\u5B8C\u4E86","aborted_title":"\u6B6F\u307F\u304C\u304D\u304C\u9014\u4E2D\u3067\u6B62\u307E\u308A\u307E\u3057\u305F","aborted_zones":"{y} \u533A\u57DF\u306E\u3046\u3061 {x} \u533A\u57DF\u304C\u5B8C\u4E86","smiley_unknown_hint":"\u4E0D\u660E\u306A\u8868\u793A\u306E\u9854\u3067\u3059\u3002issue #20 \u3067\u5831\u544A\u3057\u3066\u304F\u3060\u3055\u3044","verdict_computed":"\u30BB\u30C3\u30B7\u30E7\u30F3\u304B\u3089\u7B97\u51FA\uFF08\u30D6\u30E9\u30B7\u306E\u8868\u793A\u3067\u306F\u3042\u308A\u307E\u305B\u3093\uFF09","pressure_low":"\u5F31","pressure_normal":"\u9069\u6B63","pressure_medium":"\u4E2D","pressure_high":"\u5F37","pressure_button_pressed":"\u30DC\u30BF\u30F3\u304C\u62BC\u3055\u308C\u307E\u3057\u305F","pressure_power_button_pressed":"\u96FB\u6E90\u30DC\u30BF\u30F3\u304C\u62BC\u3055\u308C\u307E\u3057\u305F","intensity_low":"\u5F31","intensity_medium":"\u4E2D","intensity_high":"\u5F37","status_idle":"\u5F85\u6A5F\u4E2D","status_running":"\u52D5\u4F5C\u4E2D","status_charging":"\u5145\u96FB\u4E2D","charging_full":"\u5145\u96FB\u5B8C\u4E86","status_selection_menu":"\u9078\u629E\u30E1\u30CB\u30E5\u30FC","status_initializing":"\u63A5\u7D9A\u4E2D\u2026","status_syncing":"\u540C\u671F\u4E2D\u2026","sync_progress":"{done} / {total} \u56DE","status_unavailable":"\u5229\u7528\u4E0D\u53EF","status_unknown":"\u4E0D\u660E","status_off":"\u30AA\u30D5","status_standby":"\u30B9\u30BF\u30F3\u30D0\u30A4","status_run":"\u52D5\u4F5C\u4E2D","status_charge":"\u5145\u96FB\u4E2D","status_shutdown":"\u30B7\u30E3\u30C3\u30C8\u30C0\u30A6\u30F3","status_post_brushing_statistics":"\u307E\u3068\u3081","status_post_brushing_summary":"\u307E\u3068\u3081","status_session_summary":"\u307E\u3068\u3081","status_setup":"\u30BB\u30C3\u30C8\u30A2\u30C3\u30D7","status_sleeping":"\u30B9\u30EA\u30FC\u30D7\u4E2D","status_transport":"\u8F38\u9001\u30E2\u30FC\u30C9","status_flight_menu":"\u30D5\u30E9\u30A4\u30C8\u30E1\u30CB\u30E5\u30FC","status_charge_forbidden":"\u5145\u96FB\u3067\u304D\u307E\u305B\u3093","status_final_test":"\u6700\u7D42\u30C6\u30B9\u30C8","status_pcb_test":"PCB \u30C6\u30B9\u30C8","status_calibration_test":"\u30AD\u30E3\u30EA\u30D6\u30EC\u30FC\u30B7\u30E7\u30F3\u30C6\u30B9\u30C8","status_validate":"\u691C\u8A3C\u4E2D","status_background":"\u30D0\u30C3\u30AF\u30B0\u30E9\u30A6\u30F3\u30C9","zone_upper_right":"\u53F3\u4E0A","zone_upper_front":"\u4E0A\u306E\u524D\u6B6F","zone_upper_left":"\u5DE6\u4E0A","zone_lower_left":"\u5DE6\u4E0B","zone_lower_front":"\u4E0B\u306E\u524D\u6B6F","zone_lower_right":"\u53F3\u4E0B","mode_daily_clean":"\u901A\u5E38\u30AF\u30EA\u30FC\u30F3\u30E2\u30FC\u30C9","mode_deep_clean":"\u30C7\u30A3\u30FC\u30D7\u30AF\u30EA\u30FC\u30F3","mode_gum_care":"\u6B6F\u3050\u304D\u30B1\u30A2","mode_intense":"\u30A4\u30F3\u30C6\u30F3\u30B9","mode_massage":"\u30DE\u30C3\u30B5\u30FC\u30B8","mode_off":"\u30AA\u30D5","mode_sensitive":"\u3084\u308F\u3089\u304B\u30AF\u30EA\u30FC\u30F3","mode_settings":"\u8A2D\u5B9A","mode_super_sensitive":"\u30B9\u30FC\u30D1\u30FC\u30BB\u30F3\u30B7\u30C6\u30A3\u30D6","mode_tongue_clean":"\u820C\u30AF\u30EA\u30FC\u30CB\u30F3\u30B0","mode_tongue_cleaning":"\u820C\u30AF\u30EA\u30FC\u30CB\u30F3\u30B0","mode_turbo":"\u30BF\u30FC\u30DC","mode_whiten":"\u30DB\u30EF\u30A4\u30C8\u30CB\u30F3\u30B0","mode_whitening":"\u30DB\u30EF\u30A4\u30C8\u30CB\u30F3\u30B0","mode_gentle_white":"\u30B8\u30A7\u30F3\u30C8\u30EB\u30DB\u30EF\u30A4\u30C8","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"\u30B9\u30DE\u30FC\u30C8\u30A2\u30C0\u30D7\u30C8","mode_unknown":"\u4E0D\u660E","mode_clean":"\u30AF\u30EA\u30FC\u30F3","mode_white_plus":"\u30DB\u30EF\u30A4\u30C8+","mode_white":"\u30DB\u30EF\u30A4\u30C8","mode_gum_health":"\u30AC\u30E0\u30D8\u30EB\u30B9","mode_deep_clean_plus":"\u30C7\u30A3\u30FC\u30D7\u30AF\u30EA\u30FC\u30F3+","mode_tongue_care":"\u30BF\u30F3\u30B0\u30B1\u30A2","mode_mode_1":"\u30E2\u30FC\u30C9 1","mode_mode_2":"\u30E2\u30FC\u30C9 2","mode_mode_3":"\u30E2\u30FC\u30C9 3","config_device":"\u30C7\u30D0\u30A4\u30B9","config_title":"\u30BF\u30A4\u30C8\u30EB\uFF08\u4EFB\u610F\uFF09","config_subtitle":"\u30C7\u30D0\u30A4\u30B9\u540D\u3092\u30B5\u30D6\u30BF\u30A4\u30C8\u30EB\u306B\u8868\u793A","config_hold_duration":"\u7D42\u308F\u3063\u305F\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u8868\u793A\u3057\u7D9A\u3051\u308B\u6642\u9593","config_show_verdict":"\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u8A55\u4FA1\u3092\u8868\u793A","config_device_recap":"\u30C7\u30D0\u30A4\u30B9\u672C\u4F53\u306E\u8A18\u9332\u3092\u4F7F\u3046","config_history_recap":"\u898B\u9003\u3057\u305F\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u5C65\u6B74\u304B\u3089\u518D\u69CB\u6210","hold_until_next_session":"\u6B21\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u307E\u3067","completed_just_now":"\u305F\u3063\u305F\u4ECA","completed_ago_minutes":"{n} \u5206\u524D","config_accent_color":"\u30A2\u30AF\u30BB\u30F3\u30C8\u30AB\u30E9\u30FC","config_accent_color_ring":"\u7A7A\u6B04\u306B\u3059\u308B\u3068\u3001\u30D6\u30E9\u30B7\u672C\u4F53\u306E\u30EA\u30F3\u30B0\u306E\u8272\u306B\u5408\u308F\u305B\u307E\u3059\uFF1A","config_accent_style":"\u30A2\u30AF\u30BB\u30F3\u30C8\u30AB\u30E9\u30FC\u306E\u8868\u793A","accent_style_header":"\u30D8\u30C3\u30C0\u30FC\u5168\u4F53","accent_style_icon":"\u30A2\u30A4\u30B3\u30F3\u306E\u5468\u308A\u306E\u30EA\u30F3\u30B0","config_chips_position":"\u30C1\u30C3\u30D7\u306E\u4F4D\u7F6E","chips_position_top":"\u6B6F\u306E\u4E0A","chips_position_bottom":"\u4E0B\u90E8","config_tooth_color":"\u6B6F\u306E\u8272","config_tooth_colors":"\u6B6F\u306E\u8272\u306E\u8A2D\u5B9A","color_tooth":"\u6B6F","color_active":"\u9032\u884C\u4E2D","color_done":"\u5B8C\u4E86","config_active_color":"\u9032\u884C\u4E2D\u306E\u533A\u57DF\u306E\u8272","config_done_color":"\u5B8C\u4E86\u3057\u305F\u533A\u57DF\u306E\u8272","config_num_sectors":"\u533A\u57DF\u306E\u6570","config_sector_order":"\u533A\u57DF\u306E\u9806\u756A","config_layout":"\u30EC\u30A4\u30A2\u30A6\u30C8","config_layout_hint":"\u5404\u5024\u3092\u30C1\u30C3\u30D7\uFF08\u6700\u5927 4 \u3064\uFF09\u304B\u89D2\u306E\u30DE\u30FC\u30AB\u30FC\u3068\u3057\u3066\u914D\u7F6E\u3057\u307E\u3059\u3002\u5404\u5024\u306F 1 \u56DE\u3060\u3051\u4F7F\u3048\u307E\u3059\u3002","config_layout_chips":"\u30C1\u30C3\u30D7\uFF08\u6700\u5927 4 \u3064\uFF09","config_layout_chip":"\u30C1\u30C3\u30D7","config_layout_corners":"\u89D2\u306E\u30DE\u30FC\u30AB\u30FC","config_head_display":"\u30D8\u30C3\u30C9\u306E\u5024","head_display_remaining":"\u6B8B\u308A\uFF08%\uFF09","head_display_used":"\u4F7F\u7528\u6E08\u307F\uFF08%\uFF09","head_display_sessions":"\u6B8B\u308A\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u6570","config_progress_size":"\u9032\u6357\u30D0\u30FC\u306E\u592A\u3055","progress_size_slim":"\u7D30\u3044\uFF08\u65E2\u5B9A\uFF09","progress_size_bold":"\u592A\u3044","progress_size_xl":"\u7279\u5927","config_scale":"\u62E1\u5927\u7387\uFF08\u56F3\u30FB\u72B6\u614B\u30FB\u9032\u6357\uFF09","layout_none":"\u2014 \u306A\u3057 \u2014","pos_top_left":"\u5DE6\u4E0A","pos_top_right":"\u53F3\u4E0A","pos_bottom_left":"\u5DE6\u4E0B","pos_bottom_right":"\u53F3\u4E0B","config_show_header":"\u30D8\u30C3\u30C0\u30FC\u3092\u8868\u793A","config_tooth_style":"\u30B9\u30BF\u30A4\u30EB","tooth_style_teeth":"\u6B6F\u306E\u30EA\u30F3\u30B0\uFF08\u65E2\u5B9A\uFF09","tooth_style_none":"\u975E\u8868\u793A\uFF08\u5927\u304D\u306A\u30BF\u30A4\u30DE\u30FC\u3068\u9032\u6357\u30D0\u30FC\uFF09","group_device":"\u30C7\u30D0\u30A4\u30B9","group_header":"\u30D8\u30C3\u30C0\u30FC","group_teeth":"\u56F3\u306E\u8868\u793A","group_recap":"\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u307E\u3068\u3081","config_show_recap":"\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u307E\u3068\u3081\u3092\u8868\u793A","group_sectors":"\u533A\u57DF","group_value_display":"\u5024\u306E\u8868\u793A","config_value_display_hint":"\u3053\u308C\u3089\u306E\u8A2D\u5B9A\u306F\u3001\u5024\u304C\u5B9F\u969B\u306B\u8868\u793A\u3055\u308C\u3066\u3044\u308B\u3068\u304D\uFF08\u30C1\u30C3\u30D7\u304B\u89D2\u306E\u30DE\u30FC\u30AB\u30FC\u3068\u3057\u3066\u914D\u7F6E\u3057\u305F\u3068\u304D\uFF09\u3060\u3051\u52B9\u304D\u307E\u3059\u3002","config_sector_mode_device":"\u30C7\u30D0\u30A4\u30B9\u304C\u5831\u544A\u3059\u308B\u533A\u57DF","config_sector_mode_time":"\u6B6F\u307F\u304C\u304D\u306E\u6642\u9593\u304B\u3089\u8A08\u7B97\u3057\u305F\u533A\u57DF","config_sector_revisit_hint":"\u6CE8\u610F\uFF1A\u4E00\u90E8\u306E\u30E2\u30FC\u30C9\u306F\u7279\u5B9A\u306E\u533A\u57DF\u306B\u3082\u3046\u4E00\u5EA6\u623B\u308A\u307E\u3059\uFF08\u4F8B\uFF1ASonicare \u306E White+ \u306F\u524D\u6B6F\u3092\u3082\u3046\u4E00\u5EA6\u307F\u304C\u304D\u307E\u3059\uFF09\u3002\u30D6\u30E9\u30B7\u5074\u306E\u958B\u59CB\u533A\u57DF\u306E\u8A2D\u5B9A\u3092\u5408\u308F\u305B\u305A\u306B\u3053\u3053\u3067\u533A\u57DF\u3092\u4E26\u3079\u66FF\u3048\u308B\u3068\u3001\u305D\u306E\u30E2\u30FC\u30C9\u3067\u306F\u5206\u304B\u308A\u306B\u304F\u304F\u306A\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002","config_select_device":"\u30C7\u30D0\u30A4\u30B9 ID \u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044","device_not_found":"\u6B6F\u30D6\u30E9\u30B7\u306E\u30C7\u30D0\u30A4\u30B9\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u30AB\u30FC\u30C9\u306E\u30A8\u30C7\u30A3\u30BF\u30FC\u3067\u30C7\u30D0\u30A4\u30B9\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002","config_reset_all":"\u3059\u3079\u3066\u306E\u30AA\u30D7\u30B7\u30E7\u30F3\u3092\u30EA\u30BB\u30C3\u30C8","config_reset_all_confirm":"\u3059\u3079\u3066\u306E\u30AA\u30D7\u30B7\u30E7\u30F3\u3092\u65E2\u5B9A\u306B\u623B\u3057\u307E\u3059\u304B\uFF1F\u30C7\u30D0\u30A4\u30B9\u306E\u9078\u629E\u306F\u305D\u306E\u307E\u307E\u6B8B\u308A\u307E\u3059\u3002","daily_today":"\u4ECA\u65E5","day_yesterday":"\u6628\u65E5","day_prev":"\u524D\u306E\u65E5","day_next":"\u6B21\u306E\u65E5","day_back":"\u4ECA\u65E5\u306B\u623B\u308B","daily_count":"{goal}\u56DE\u4E2D{n}\u56DE\u307F\u304C\u3044\u305F","day_all_open":"\u3053\u306E\u65E5\u306E\u3059\u3079\u3066\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u8868\u793A","day_all_count":"{n} \u56DE","day_all_count_one":"{n} \u56DE","daily_not_yet":"\u4ECA\u65E5\u306F\u307E\u3060\u78E8\u3044\u3066\u3044\u307E\u305B\u3093","daily_last":"\u524D\u56DE {when}","daily_yesterday":"\u6628\u65E5 {time}","daily_done":"\u5B8C\u4E86","daily_stopped":"\u9014\u4E2D\u3067\u7D42\u4E86","daily_open":"\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u8868\u793A","daily_back":"\u4ECA\u65E5\u306B\u623B\u308B","config_idle_view":"\u78E8\u3044\u3066\u3044\u306A\u3044\u3068\u304D\u306E\u8868\u793A","config_idle_view_teeth":"\u6B6F","config_idle_view_today":"\u4ECA\u65E5\u306E\u30BB\u30C3\u30B7\u30E7\u30F3","week_title":"\u904E\u53BB7\u65E5\u9593","week_count":"{n}\u56DE \u78E8\u304D\u307E\u3057\u305F","week_pressure_high":"\u5F37\u304F\u78E8\u304D\u3059\u304E","week_pressure_firm":"\u3084\u3084\u5F37\u3081","week_pressure_ok":"\u5727\u529B\u306F\u9069\u6B63","week_pressure_unknown":"\u5727\u529B\u30C7\u30FC\u30BF\u306A\u3057","week_seen_only":"\u4E0D\u5B8C\u5168\u306A\u5834\u5408\u304C\u3042\u308A\u307E\u3059(\u901A\u4FE1\u7BC4\u56F2\u5185\u306E\u307F\u8A18\u9332)","week_avg":"\u2300 {t}","week_empty":"\u307E\u3060\u6B6F\u307F\u304C\u304D\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093","week_empty_range":"\u3053\u306E\u671F\u9593\u306E\u30C7\u30FC\u30BF\u306A\u3057","week_legend_full":"\u5B8C\u4E86","legend_title":"\u51E1\u4F8B","legend_status":"\u72B6\u614B","legend_open":"\u51E1\u4F8B\u3092\u8868\u793A","legend_close":"\u51E1\u4F8B\u3092\u9589\u3058\u308B","legend_stopped":"\u9014\u4E2D\u3067\u7D42\u4E86 \u2013 \u78E8\u3044\u305F\u5206\u3060\u3051\u5857\u308A\u3064\u3076\u3057","legend_touchup":"5\u5206\u4EE5\u5185\u306E\u78E8\u304D\u76F4\u3057\u3002\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u542B\u3081\u307E\u3059","legend_tap":"\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u8A73\u7D30\u3092\u8868\u793A\u3057\u307E\u3059\u3002","config_show_legend":"\u65E5\u30FB\u9031\u8868\u793A\u3067 \u24D8 \u306E\u5F8C\u308D\u306B\u51E1\u4F8B\u3092\u8868\u793A","week_legend_stopped":"\u9014\u4E2D\u3067\u7D42\u4E86","week_legend_ok":"\u5727\u529BOK","week_legend_high":"\u5F37\u3059\u304E","week_legend_firm":"\u3084\u3084\u5F37\u3081","week_legend_unknown":"\u30C7\u30FC\u30BF\u306A\u3057","config_idle_view_week":"\u904E\u53BB7\u65E5\u9593","config_daily_sessions":"1\u65E5\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u6570","config_midday_from":"\u663C\u306E\u958B\u59CB","config_midday_until":"\u663C\u306E\u7D42\u4E86","config_summary_duration":"\u7D42\u4E86\u3057\u305F\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u8868\u793A\u6642\u9593","config_merge_touch_ups":"5\u5206\u4EE5\u5185\u306E\u78E8\u304D\u76F4\u3057\u3092\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u542B\u3081\u308B","summary_like_handle":"20\u79D2\uFF08\u672C\u4F53\u3068\u540C\u3058\uFF09","week_morning":"\u671D","week_midday":"\u663C","week_evening":"\u591C","week_place_open":"\u307E\u3060","week_place_live":"\u305F\u3060\u3044\u307E\u6B6F\u307F\u304C\u304D\u4E2D","week_place_missed":"\u78E8\u3044\u3066\u3044\u306A\u3044","week_place_unknown":"\u30C7\u30FC\u30BF\u306A\u3057","week_goal":"{goal}\u56DE\u4E2D{n}\u56DE\u307F\u304C\u3044\u305F","week_complete":"\u5B8C\u4E86 {n}\u56DE","week_streak":"{n}\u65E5","week_streak_more":"{n}\u65E5\u4EE5\u4E0A","week_streak_title":"1\u65E52\u56DE\u3001{n}\u65E5\u9023\u7D9A","week_legend_missed":"\u78E8\u3044\u3066\u3044\u306A\u3044","week_no_older":"\u3053\u306E\u6642\u671F\u306E\u30C7\u30FC\u30BF\u306A\u3057","week_prev":"\u524D\u306E7\u65E5\u9593","week_next":"\u6B21\u306E7\u65E5\u9593","week_back":"\u76F4\u8FD17\u65E5\u9593\u306B\u623B\u308B","daily_verdict_full":"\u5B8C\u4E86","daily_verdict_stopped":"\u9014\u4E2D\u3067\u7D42\u4E86","daily_verdict_high":"\u5F37\u304F\u78E8\u304D\u3059\u304E","daily_pressure_ok":"\u5727\u529B OK","group_charging":"\u5145\u96FB\u8868\u793A","config_show_charging":"\u5145\u96FB\u4E2D\u306B\u30D0\u30C3\u30C6\u30EA\u30FC\u3092\u8868\u793A","config_charging_until":"\u8868\u793A\u3059\u308B\u30D0\u30C3\u30C6\u30EA\u30FC\u6B8B\u91CF\u306E\u4E0A\u9650","heads_title":"{name}\u306E\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9","heads_new":"\u65B0\u3057\u3044\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\uFF1A{name}\u306E\u3082\u306E\u3067\u3059\u304B\uFF1F","heads_off_title":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u304C\u8A18\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093","heads_off":"Philips Sonicare \u7D71\u5408\u306E\u30AA\u30D7\u30B7\u30E7\u30F3\u3067\u300CRecord the brush head of each session\u300D\u3092\u30AA\u30F3\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u30AA\u30D7\u30B7\u30E7\u30F3\u304C\u306A\u3044\u5834\u5408\u306F\u7D71\u5408\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002","heads_none":"{name}\u306E\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002","heads_open":"\u672A\u5272\u308A\u5F53\u3066","heads_add":"{name}\u306B\u8FFD\u52A0","heads_not":"{name}\u306E\u3082\u306E\u3067\u306F\u306A\u3044","heads_remove":"\u524A\u9664","heads_on_handle":"\u88C5\u7740\u4E2D","heads_off_handle":"\u73FE\u5728\u306F\u672C\u4F53\u306B\u88C5\u7740\u3055\u308C\u3066\u3044\u307E\u305B\u3093","heads_all":"\u3059\u3079\u3066\u8868\u793A\uFF08{n}\uFF09","heads_fewer":"\u8868\u793A\u3092\u6E1B\u3089\u3059","heads_worn":"\u4F7F\u7528\u6E08\u307F {n}%","heads_fetching":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u3092\u53D6\u5F97\u4E2D\uFF1A\u6B6F\u78E8\u304D{done}/{total}\u56DE","heads_waiting":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u672A\u53D6\u5F97\u306E\u6B6F\u78E8\u304D\uFF1A{n}\u56DE\u3002\u6B6F\u30D6\u30E9\u30B7\u3092\u8D77\u52D5\u3057\u3066\u304F\u3060\u3055\u3044\u3002","heads_saved":"\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002","heads_undo":"\u5143\u306B\u623B\u3059","heads_failed":"\u3046\u307E\u304F\u3044\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002","heads_close":"\u9589\u3058\u308B","head_unsure":"\u8AB0\u306E\u6B6F\u78E8\u304D\uFF1F","head_unassigned":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u672A\u5272\u308A\u5F53\u3066","head_pending":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u672A\u53D6\u5F97","head_unread":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u3092\u8A8D\u8B58\u3067\u304D\u305A","legend_unsure":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u3092\u8A8D\u8B58\u3067\u304D\u306A\u3044\u304B\u672A\u5272\u308A\u5F53\u3066\uFF08\u96C6\u8A08\u306B\u542B\u3081\u307E\u305B\u3093\uFF09","config_person":"\u4EBA\u7269\uFF08\u4EFB\u610F\uFF09","config_person_hint":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u3067\u898B\u5206\u3051\u3066\u3001\u3053\u306E\u4EBA\u306E\u6B6F\u78E8\u304D\u3060\u3051\u3092\u8868\u793A\u3057\u307E\u3059\u30021\u4EBA\u306B\u3064\u304D1\u679A\u306E\u30AB\u30FC\u30C9\u3002","config_person_hint_order":"\u3053\u306E\u4EBA\u306E\u6B6F\u78E8\u304D\u3060\u3051\u3092\u8868\u793A\u3057\u307E\u3059\u30021\u4EBA\u306B\u3064\u304D1\u679A\u306E\u30AB\u30FC\u30C9\u3002","order_title":"\u5171\u7528\u30D6\u30E9\u30B7","order_note":"\u3053\u306E\u30D6\u30E9\u30B7\u306E\u3059\u3079\u3066\u306E\u30AB\u30FC\u30C9\u306B\u9069\u7528\u3055\u308C\u307E\u3059\u3002\u5272\u308A\u5F53\u3066\u306F\u63A8\u5B9A\u3067\u3059\u3002","order_first":"\u6700\u521D\u306B\u78E8\u304F","order_next":"\u6B21\u306B\u78E8\u304F","order_up":"\u4E0A\u3078","order_down":"\u4E0B\u3078","order_add":"\u4EBA\u7269\u3092\u8FFD\u52A0","order_one":"1\u56DE\u3060\u3051\u306E\u3068\u304D\u3001\u8AB0\u306E\u6B6F\u78E8\u304D\u3067\u3059\u304B\uFF1F","order_some":"{n}\u56DE\u3060\u3051\u306E\u3068\u304D\u3001\u8AB0\u306E\u6B6F\u78E8\u304D\u3067\u3059\u304B\uFF1F","order_open":"\u4E0D\u660E","order_save":"\u3059\u3079\u3066\u306E\u30AB\u30FC\u30C9\u306B\u4FDD\u5B58","order_unsaved":"\u307E\u3060\u4FDD\u5B58\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002","order_two":"2\u4EBA\u76EE\u3092\u8FFD\u52A0\u3057\u3066\u304F\u3060\u3055\u3044\u3002","order_half":"\u6B6F\u78E8\u304D\u306E\u56DE\u6570\u3068\u540C\u3058\u4EBA\u6570\u3092\u9078\u3076\u304B\u3001\u300C\u4E0D\u660E\u300D\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002","order_edit":"\u63A8\u5B9A\u3067\u3059\u3002\u30AB\u30FC\u30C9\u30A8\u30C7\u30A3\u30BF\u30FC\u3067\u5909\u66F4\u3067\u304D\u307E\u3059\u3002","order_admin":"\u5909\u66F4\u3067\u304D\u308B\u306E\u306F\u7BA1\u7406\u8005\u3060\u3051\u3067\u3059\u3002","order_unsupported":"Home Assistant 2025.12\u4EE5\u964D\u304C\u5FC5\u8981\u3067\u3059\u3002","order_setup":"\u30AB\u30FC\u30C9\u30A8\u30C7\u30A3\u30BF\u30FC\u306E\u300C\u5171\u7528\u30D6\u30E9\u30B7\u300D\u3067\u3001\u8AB0\u304C\u3044\u3064\u78E8\u304F\u304B\u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002","order_not_in":"{name}\u306F\u3053\u306E\u30D6\u30E9\u30B7\u306E\u4F7F\u7528\u8005\u306B\u542B\u307E\u308C\u3066\u3044\u307E\u305B\u3093\u3002\u30AB\u30FC\u30C9\u30A8\u30C7\u30A3\u30BF\u30FC\u306E\u300C\u5171\u7528\u30D6\u30E9\u30B7\u300D\u3067\u8FFD\u52A0\u3057\u3066\u304F\u3060\u3055\u3044\u3002","order_unset":"\u307E\u3060\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093","order_more":"\u4EBA\u6570\u3088\u308A\u591A\u3044\u6B6F\u78E8\u304D","order_fewer":"\u5168\u54E1\u306F\u78E8\u3044\u3066\u3044\u307E\u305B\u3093","order_vague":"\u6642\u523B\u306F1\u6642\u9593\u5358\u4F4D\u3067\u306E\u307F\u5224\u660E","order_tentative":"\u66AB\u5B9A","order_legend":"\u4E0D\u660E\uFF08\u96C6\u8A08\u5916\uFF09","order_legend_tentative":"\u66AB\u5B9A","order_by_time":"\u6642\u523B\u3067","order_by_order":"\u9806\u756A\u3067","order_by_time_hint":"\u305D\u308C\u305E\u308C\u6C7A\u307E\u3063\u305F\u6642\u9593\u306B\u78E8\u304F\u5834\u5408\u3002\u8A2D\u5B9A\u6642\u9593\u5916\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u4E0D\u660E\uFF08?\uFF09\u306E\u307E\u307E\u3067\u3059\u3002","order_by_order_hint":"\u3044\u3064\u3082\u540C\u3058\u9806\u756A\u3067\u7D9A\u3051\u3066\u78E8\u304F\u5834\u5408\u3002","order_when_fewer":"\u5168\u54E1\u304C\u78E8\u3044\u3066\u3044\u306A\u3044\u3068\u304D","order_from":"\u958B\u59CB","order_until":"\u7D42\u4E86","order_overlap":"{name}\u3068{other}\u306E\u6642\u9593\u304C\u91CD\u306A\u3063\u3066\u3044\u307E\u3059\u3002","order_time_bad":"{name}\uFF1A\u958B\u59CB\u3068\u7D42\u4E86\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u671D\u306F3:00\uFF5E14:00\u3001\u591C\u306F14:00\uFF5E3:00\u3067\u3059\u3002","order_time_none":"{name}\u306E\u6642\u9593\u3092\u5C11\u306A\u304F\u3068\u30821\u3064\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002","order_outside":"\u8A2D\u5B9A\u6642\u9593\u5916","order_off":"\u3053\u306E\u30D6\u30E9\u30B7\u306F\u4F7F\u308F\u306A\u3044","order_preview":"\u6700\u8FD1\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3067\u306E\u30D7\u30EC\u30D3\u30E5\u30FC","week_streak_title_once":"1\u65E51\u56DE\u3001{n}\u65E5\u9023\u7D9A","week_streak_title_thrice":"1\u65E53\u56DE\u3001{n}\u65E5\u9023\u7D9A","order_unsaved_hint":"\u307E\u3060\u4FDD\u5B58\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002\u3053\u306E\u30C0\u30A4\u30A2\u30ED\u30B0\u306E\u4FDD\u5B58\u30DC\u30BF\u30F3\u3067\u306F\u4FDD\u5B58\u3055\u308C\u306A\u3044\u306E\u3067\u3001\u300C\u3059\u3079\u3066\u306E\u30AB\u30FC\u30C9\u306B\u4FDD\u5B58\u300D\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002","give_title":"\u4F7F\u7528\u8005\u3092\u5909\u66F4","give_auto":"\u81EA\u52D5","give_by_hand":"\u624B\u52D5","give_estimated":"\u63A8\u5B9A","gaps_title":"\u307F\u304C\u304D\u6B8B\u3057\u3042\u308A","gaps_sides":"\u5916\u5074 {x}/4 \xb7 \u5185\u5074 {y}/4","zone_outer":"{zone}\u306E\u5916\u5074","zone_inner":"{zone}\u306E\u5185\u5074","zones_short":"\u6642\u9593\u4E0D\u8DB3","zones_missed":"\u307F\u304C\u3044\u3066\u3044\u306A\u3044","awaiting_title":"\u6B6F\u30D6\u30E9\u30B7\u304C\u8D77\u52D5\u3057\u3066\u3044\u307E\u3059","awaiting_text":"\u6B21\u306E\u66F4\u65B0\u3067\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u53D6\u5F97\u3057\u307E\u3059","head_title":"\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9","head_days_left":"\u6B8B\u308A\u65E5\u6570\uFF1A{n}","head_since":"{date}\u304B\u3089\u4F7F\u7528","head_new":"\u65B0\u3057\u3044\u30D8\u30C3\u30C9","head_reset_ask":"\u65B0\u3057\u3044\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u306B\u4EA4\u63DB\u3057\u307E\u3057\u305F\u304B\uFF1F","head_reset_note":"\u6B6F\u30D6\u30E9\u30B7\u306F\u518D\u3073{n}\u65E5\u304B\u3089\u6570\u3048\u59CB\u3081\u307E\u3059\u3002\u5143\u306B\u623B\u3059\u3053\u3068\u306F\u3067\u304D\u307E\u305B\u3093\u3002","head_reset_note_wear":"\u6D88\u8017\u306F\u30BC\u30ED\u304B\u3089\u6570\u3048\u76F4\u3057\u307E\u3059\u3002\u65E5\u4ED8\u306F\u30D6\u30E9\u30B7\u30D8\u30C3\u30C9\u306E\u30C7\u30D0\u30A4\u30B9\u3067\u5909\u66F4\u3067\u304D\u307E\u3059\u3002","head_reset_none":"\u3053\u306E\u30D6\u30E9\u30B7\u306F\u30D8\u30C3\u30C9\u306E\u4EA4\u63DB\u3092\u691C\u77E5\u3067\u304D\u307E\u305B\u3093\u3002\u4F7F\u3044\u59CB\u3081\u305F\u65E5\u3092\u5165\u529B\u3059\u308B\u3068\u3001\u4EA4\u63DB\u6642\u671F\u304C\u30AB\u30FC\u30C9\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002","head_enter_date":"\u65E5\u4ED8\u3092\u5165\u529B","head_just_changed":"\u4EA4\u63DB\u3057\u305F\u3070\u304B\u308A","head_reset_yes":"\u306F\u3044\u3001\u30EA\u30BB\u30C3\u30C8","head_reset_cancel":"\u30AD\u30E3\u30F3\u30BB\u30EB","head_reset_busy":"\u30EA\u30BB\u30C3\u30C8\u4E2D\u2026","head_reset_done":"\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\u3002","head_reset_failed":"\u6B6F\u30D6\u30E9\u30B7\u304B\u3089\u5FDC\u7B54\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u5C11\u3057\u306E\u9593\u30AA\u30F3\u306B\u3057\u3066\u3001\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002","head_reset_retry":"\u518D\u8A66\u884C"}');


var $9b6985e9e04fd49b$exports = {};
$9b6985e9e04fd49b$exports = JSON.parse('{"card_description":"\u041C\u0438\u0435\u043D\u0435 \u043D\u0430 \u0436\u0438\u0432\u043E, \u043E\u0431\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u0441\u0435\u0441\u0438\u044F\u0442\u0430 \u0438 \u0441\u0435\u0434\u043C\u0438\u0447\u043D\u0430 \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u0437\u0430 \u0435\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438 \u0447\u0435\u0442\u043A\u0438 \u0437\u0430 \u0437\u044A\u0431\u0438","suggestion_compact":"\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430","config_view":"\u0418\u0437\u0433\u043B\u0435\u0434","view_card":"\u041F\u044A\u043B\u043D\u0430 \u043A\u0430\u0440\u0442\u0430","view_tile":"\u041F\u043B\u043E\u0447\u043A\u0430","view_week":"\u0421\u0435\u0434\u043C\u0438\u0446\u0430","tile_expand":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u043F\u044A\u043B\u043D\u0430\u0442\u0430 \u043A\u0430\u0440\u0442\u0430","tile_collapse":"\u041E\u0431\u0440\u0430\u0442\u043D\u043E \u043A\u044A\u043C \u043F\u043B\u043E\u0447\u043A\u0430\u0442\u0430","tile_battery_low":"\u0411\u0430\u0442\u0435\u0440\u0438\u044F\u0442\u0430 \u0435 \u043F\u043E\u0447\u0442\u0438 \u0438\u0437\u0442\u043E\u0449\u0435\u043D\u0430","tile_head_worn":"\u0421\u043C\u0435\u043D\u0435\u0442\u0435 \u0433\u043B\u0430\u0432\u0430\u0442\u0430","tile_last_seen":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0430 \u0432\u0440\u044A\u0437\u043A\u0430 {time}","conn_via_charger":"\u0414\u0430\u043D\u043D\u0438 \u043D\u0430 \u0436\u0438\u0432\u043E \u043F\u0440\u0435\u0437 \u0437\u0430\u0440\u044F\u0434\u043D\u0430\u0442\u0430 \u0441\u0442\u0430\u043D\u0446\u0438\u044F","conn_charger_paired":"\u0417\u0430\u0440\u044F\u0434\u043D\u0430\u0442\u0430 \u0441\u0442\u0430\u043D\u0446\u0438\u044F \u0435 \u0441\u0434\u0432\u043E\u0435\u043D\u0430","conn_bt_active":"\u0414\u0430\u043D\u043D\u0438 \u043D\u0430 \u0436\u0438\u0432\u043E \u043F\u043E Bluetooth","conn_bt_reading":"\u0427\u0435\u0442\u0435\u043D\u0435 \u043D\u0430 \u0437\u0430\u043F\u0430\u0437\u0435\u043D\u0438\u0442\u0435 \u0441\u0435\u0441\u0438\u0438 \u043F\u043E Bluetooth","conn_bt_connected":"Bluetooth \u0435 \u0441\u0432\u044A\u0440\u0437\u0430\u043D","conn_bt_charger_active":"\u0414\u0430\u043D\u043D\u0438 \u043D\u0430 \u0436\u0438\u0432\u043E \u043F\u043E Bluetooth \u043A\u044A\u043C \u0437\u0430\u0440\u044F\u0434\u043D\u0430\u0442\u0430 \u0441\u0442\u0430\u043D\u0446\u0438\u044F","conn_bt_charger_connected":"Bluetooth \u0435 \u0441\u0432\u044A\u0440\u0437\u0430\u043D \u0441\u044A\u0441 \u0437\u0430\u0440\u044F\u0434\u043D\u0430\u0442\u0430 \u0441\u0442\u0430\u043D\u0446\u0438\u044F","conn_bt_near":"\u0412 \u043E\u0431\u0445\u0432\u0430\u0442, \u0431\u0435\u0437 \u0432\u0440\u044A\u0437\u043A\u0430","conn_bt_disconnected":"\u041D\u044F\u043C\u0430 Bluetooth \u0432\u0440\u044A\u0437\u043A\u0430","conn_bridge_online":"ESP \u043C\u043E\u0441\u0442\u044A\u0442 \u0435 \u043E\u043D\u043B\u0430\u0439\u043D","conn_bridge_active":"ESP \u043C\u043E\u0441\u0442\u044A\u0442 \u043F\u0440\u0435\u0434\u0430\u0432\u0430 \u0434\u0430\u043D\u043D\u0438 \u043D\u0430 \u0436\u0438\u0432\u043E","conn_bridge_offline":"ESP \u043C\u043E\u0441\u0442\u044A\u0442 \u0435 \u043E\u0444\u043B\u0430\u0439\u043D","conn_gateway_online":"MQTT \u0448\u043B\u044E\u0437\u044A\u0442 \u0435 \u043E\u043D\u043B\u0430\u0439\u043D","conn_gateway_active":"MQTT \u0448\u043B\u044E\u0437\u044A\u0442 \u043F\u0440\u0435\u0434\u0430\u0432\u0430 \u0434\u0430\u043D\u043D\u0438 \u043D\u0430 \u0436\u0438\u0432\u043E","conn_gateway_offline":"MQTT \u0448\u043B\u044E\u0437\u044A\u0442 \u0435 \u043E\u0444\u043B\u0430\u0439\u043D","conn_device_info":"\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0437\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u0442\u043E","chip_battery":"\u0411\u0430\u0442\u0435\u0440\u0438\u044F","chip_pressure":"\u041D\u0430\u0442\u0438\u0441\u043A","chip_intensity":"\u0418\u043D\u0442\u0435\u043D\u0437\u0438\u0442\u0435\u0442","chip_mode":"\u0420\u0435\u0436\u0438\u043C","chip_score":"\u041E\u0446\u0435\u043D\u043A\u0430","chip_head":"\u0413\u043B\u0430\u0432\u0430","chip_head_days":"\u0413\u043B\u0430\u0432\u0430 \xb7 \u0434\u043D\u0438","chip_head_time":"\u0413\u043B\u0430\u0432\u0430 \xb7 \u0432\u0440\u0435\u043C\u0435","chip_battery_time":"\u0421\u0442\u0438\u0433\u0430 \u0437\u0430","chip_head_type":"\u0422\u0438\u043F \u0433\u043B\u0430\u0432\u0430","session":"\u0421\u0435\u0441\u0438\u044F","complete":"\u0413\u043E\u0442\u043E\u0432\u043E","done_title":"\u041C\u0438\u0435\u043D\u0435\u0442\u043E \u0437\u0430\u0432\u044A\u0440\u0448\u0438!","recap_source_live":"\u041A\u0440\u0430\u044F\u0442 \u043D\u0430 \u0441\u0435\u0441\u0438\u044F\u0442\u0430 \u0435 \u043F\u0440\u043E\u0441\u043B\u0435\u0434\u0435\u043D \u043D\u0430 \u0436\u0438\u0432\u043E","recap_source_history":"\u0412\u044A\u0437\u0441\u0442\u0430\u043D\u043E\u0432\u0435\u043D\u043E \u043E\u0442 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u0430\u0442\u0430 \u0438\u0441\u0442\u043E\u0440\u0438\u044F","recap_source_device":"\u041F\u0440\u043E\u0447\u0435\u0442\u0435\u043D\u043E \u043E\u0442 \u043F\u0430\u043C\u0435\u0442\u0442\u0430 \u043D\u0430 \u0447\u0435\u0442\u043A\u0430\u0442\u0430","recap_source_counted":"\u041E\u0442\u0431\u0440\u043E\u0435\u043D\u043E \u043E\u0442 Home Assistant \u043F\u043E \u0432\u0440\u0435\u043C\u0435 \u043D\u0430 \u043C\u0438\u0435\u043D\u0435\u0442\u043E","recap_source_reading":"\u041F\u043E \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442\u0438\u0442\u0435, \u043E\u0441\u0442\u0430\u043D\u0430\u043B\u0438 \u0441\u043B\u0435\u0434 \u0441\u0435\u0441\u0438\u044F\u0442\u0430","done_zones":"\u0412\u0441\u0438\u0447\u043A\u0438 \u0437\u043E\u043D\u0438 \u0441\u0430 \u0433\u043E\u0442\u043E\u0432\u0438","aborted_title":"\u041C\u0438\u0435\u043D\u0435\u0442\u043E \u0435 \u043F\u0440\u0435\u043A\u044A\u0441\u043D\u0430\u0442\u043E \u043F\u043E-\u0440\u0430\u043D\u043E","aborted_zones":"{x} \u043E\u0442 {y} \u0437\u043E\u043D\u0438 \u0433\u043E\u0442\u043E\u0432\u0438","smiley_unknown_hint":"\u041D\u0435\u043F\u043E\u0437\u043D\u0430\u0442\u043E \u0438\u0437\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043D\u0430 \u0434\u0438\u0441\u043F\u043B\u0435\u044F \u2014 \u043C\u043E\u043B\u044F, \u0441\u044A\u043E\u0431\u0449\u0435\u0442\u0435 \u0432 issue #20","verdict_computed":"\u0418\u0437\u0447\u0438\u0441\u043B\u0435\u043D\u043E \u043E\u0442 \u0441\u0435\u0441\u0438\u044F\u0442\u0430, \u043D\u0435 \u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u043E\u0442 \u0447\u0435\u0442\u043A\u0430\u0442\u0430","pressure_low":"\u0421\u043B\u0430\u0431","pressure_normal":"\u041D\u043E\u0440\u043C\u0430\u043B\u0435\u043D","pressure_medium":"\u0421\u0440\u0435\u0434\u0435\u043D","pressure_high":"\u0421\u0438\u043B\u0435\u043D","pressure_button_pressed":"\u041D\u0430\u0442\u0438\u0441\u043D\u0430\u0442 \u0431\u0443\u0442\u043E\u043D","pressure_power_button_pressed":"\u041D\u0430\u0442\u0438\u0441\u043D\u0430\u0442 \u0431\u0443\u0442\u043E\u043D \u0437\u0430 \u0432\u043A\u043B\u044E\u0447\u0432\u0430\u043D\u0435","intensity_low":"\u041D\u0438\u0441\u044A\u043A","intensity_medium":"\u0421\u0440\u0435\u0434\u0435\u043D","intensity_high":"\u0412\u0438\u0441\u043E\u043A","status_idle":"\u0412 \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442","status_running":"\u041C\u0438\u0435\u043D\u0435","status_charging":"\u0417\u0430\u0440\u0435\u0436\u0434\u0430 \u0441\u0435","charging_full":"\u041D\u0430\u043F\u044A\u043B\u043D\u043E \u0437\u0430\u0440\u0435\u0434\u0435\u043D\u0430","status_selection_menu":"\u041C\u0435\u043D\u044E \u0437\u0430 \u0438\u0437\u0431\u043E\u0440","status_initializing":"\u0421\u0432\u044A\u0440\u0437\u0432\u0430\u043D\u0435\u2026","status_syncing":"\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0430\u043D\u0435\u2026","sync_progress":"{done} \u043E\u0442 {total} \u0441\u0435\u0441\u0438\u0438","status_unavailable":"\u041D\u0435\u0434\u043E\u0441\u0442\u044A\u043F\u043D\u0430","status_unknown":"\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E","status_off":"\u0418\u0437\u043A\u043B\u044E\u0447\u0435\u043D\u0430","status_standby":"\u0412 \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442","status_run":"\u041C\u0438\u0435\u043D\u0435","status_charge":"\u0417\u0430\u0440\u0435\u0436\u0434\u0430 \u0441\u0435","status_shutdown":"\u0418\u0437\u043A\u043B\u044E\u0447\u0432\u0430\u043D\u0435","status_post_brushing_statistics":"\u041E\u0431\u043E\u0431\u0449\u0435\u043D\u0438\u0435","status_post_brushing_summary":"\u041E\u0431\u043E\u0431\u0449\u0435\u043D\u0438\u0435","status_session_summary":"\u041E\u0431\u043E\u0431\u0449\u0435\u043D\u0438\u0435","status_setup":"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430","status_sleeping":"\u0421\u043F\u0438","status_transport":"\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0435\u043D \u0440\u0435\u0436\u0438\u043C","status_flight_menu":"\u041C\u0435\u043D\u044E \u0437\u0430 \u0441\u0430\u043C\u043E\u043B\u0435\u0442\u0435\u043D \u0440\u0435\u0436\u0438\u043C","status_charge_forbidden":"\u0417\u0430\u0440\u0435\u0436\u0434\u0430\u043D\u0435\u0442\u043E \u0435 \u0431\u043B\u043E\u043A\u0438\u0440\u0430\u043D\u043E","status_final_test":"\u0424\u0438\u043D\u0430\u043B\u0435\u043D \u0442\u0435\u0441\u0442","status_pcb_test":"\u0422\u0435\u0441\u0442 \u043D\u0430 \u043F\u043B\u0430\u0442\u043A\u0430\u0442\u0430","status_calibration_test":"\u0422\u0435\u0441\u0442 \u043D\u0430 \u043A\u0430\u043B\u0438\u0431\u0440\u0438\u0440\u0430\u043D\u0435\u0442\u043E","status_validate":"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430","status_background":"\u0424\u043E\u043D\u043E\u0432 \u0440\u0435\u0436\u0438\u043C","zone_upper_right":"\u0413\u043E\u0440\u0435 \u0432\u0434\u044F\u0441\u043D\u043E","zone_upper_front":"\u0413\u043E\u0440\u0435 \u043E\u0442\u043F\u0440\u0435\u0434","zone_upper_left":"\u0413\u043E\u0440\u0435 \u0432\u043B\u044F\u0432\u043E","zone_lower_left":"\u0414\u043E\u043B\u0443 \u0432\u043B\u044F\u0432\u043E","zone_lower_front":"\u0414\u043E\u043B\u0443 \u043E\u0442\u043F\u0440\u0435\u0434","zone_lower_right":"\u0414\u043E\u043B\u0443 \u0432\u0434\u044F\u0441\u043D\u043E","mode_daily_clean":"Daily Clean","mode_deep_clean":"Deep Clean","mode_gum_care":"Gum Care","mode_intense":"Intense","mode_massage":"Massage","mode_off":"\u0418\u0437\u043A\u043B\u044E\u0447\u0435\u043D","mode_sensitive":"Sensitive","mode_settings":"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","mode_super_sensitive":"Super Sensitive","mode_tongue_clean":"Tongue Clean","mode_tongue_cleaning":"Tongue Clean","mode_turbo":"Turbo","mode_whiten":"Whiten","mode_whitening":"Whitening","mode_gentle_white":"Gentle White","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Smart Adapt","mode_unknown":"\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D","mode_clean":"Clean","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"Gum Health","mode_deep_clean_plus":"Deep Clean+","mode_tongue_care":"Tongue Care","mode_mode_1":"\u0420\u0435\u0436\u0438\u043C 1","mode_mode_2":"\u0420\u0435\u0436\u0438\u043C 2","mode_mode_3":"\u0420\u0435\u0436\u0438\u043C 3","config_device":"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","config_title":"\u0417\u0430\u0433\u043B\u0430\u0432\u0438\u0435 (\u043F\u043E \u0438\u0437\u0431\u043E\u0440)","config_subtitle":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0438\u043C\u0435\u0442\u043E \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u0442\u043E \u043A\u0430\u0442\u043E \u043F\u043E\u0434\u0437\u0430\u0433\u043B\u0430\u0432\u0438\u0435","config_hold_duration":"\u0417\u0430\u0434\u044A\u0440\u0436\u0430\u043D\u0435 \u043D\u0430 \u0437\u0430\u0432\u044A\u0440\u0448\u0435\u043D\u0430\u0442\u0430 \u0441\u0435\u0441\u0438\u044F","config_show_verdict":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u043E\u0446\u0435\u043D\u043A\u0430 \u043D\u0430 \u0441\u0435\u0441\u0438\u044F\u0442\u0430","config_device_recap":"\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0437\u0430\u043F\u0438\u0441\u0430 \u043E\u0442 \u0441\u0430\u043C\u043E\u0442\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","config_history_recap":"\u0412\u044A\u0437\u0441\u0442\u0430\u043D\u043E\u0432\u044F\u0432\u0430\u043D\u0435 \u043D\u0430 \u043F\u0440\u043E\u043F\u0443\u0441\u043D\u0430\u0442\u0438 \u0441\u0435\u0441\u0438\u0438 \u043E\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u044F\u0442\u0430","hold_until_next_session":"\u0414\u043E \u0441\u043B\u0435\u0434\u0432\u0430\u0449\u0430\u0442\u0430 \u0441\u0435\u0441\u0438\u044F","completed_just_now":"\u0442\u043E\u043A\u0443-\u0449\u043E","completed_ago_minutes":"\u043F\u0440\u0435\u0434\u0438 {n} \u043C\u0438\u043D","config_accent_color":"\u0410\u043A\u0446\u0435\u043D\u0442\u0435\u043D \u0446\u0432\u044F\u0442","config_accent_color_ring":"\u041E\u0441\u0442\u0430\u0432\u0435\u0442\u0435 \u043F\u0440\u0430\u0437\u043D\u043E, \u0437\u0430 \u0434\u0430 \u0441\u043B\u0435\u0434\u0432\u0430 \u0446\u0432\u0435\u0442\u0430 \u043D\u0430 \u043F\u0440\u044A\u0441\u0442\u0435\u043D\u0430 \u043D\u0430 \u0447\u0435\u0442\u043A\u0430\u0442\u0430:","config_accent_style":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u0438\u044F \u0446\u0432\u044F\u0442","accent_style_header":"\u0426\u044F\u043B\u0430\u0442\u0430 \u0437\u0430\u0433\u043B\u0430\u0432\u043D\u0430 \u0447\u0430\u0441\u0442","accent_style_icon":"\u041F\u0440\u044A\u0441\u0442\u0435\u043D \u043E\u043A\u043E\u043B\u043E \u0438\u043A\u043E\u043D\u0430\u0442\u0430","config_chips_position":"\u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043D\u0430 \u0447\u0438\u043F\u043E\u0432\u0435\u0442\u0435","chips_position_top":"\u041D\u0430\u0434 \u0437\u044A\u0431\u0438\u0442\u0435","chips_position_bottom":"\u0414\u043E\u043B\u0443","config_tooth_color":"\u0426\u0432\u044F\u0442 \u043D\u0430 \u0437\u044A\u0431\u0438\u0442\u0435","config_tooth_colors":"\u0426\u0432\u0435\u0442\u043E\u0432\u0435 \u043D\u0430 \u0437\u044A\u0431\u0438\u0442\u0435","color_tooth":"\u0417\u044A\u0431\u0438","color_active":"\u0410\u043A\u0442\u0438\u0432\u0435\u043D","color_done":"\u0413\u043E\u0442\u043E\u0432","config_active_color":"\u0426\u0432\u044F\u0442 \u043D\u0430 \u0430\u043A\u0442\u0438\u0432\u043D\u0430\u0442\u0430 \u0437\u043E\u043D\u0430","config_done_color":"\u0426\u0432\u044F\u0442 \u043D\u0430 \u0437\u0430\u0432\u044A\u0440\u0448\u0435\u043D\u0430\u0442\u0430 \u0437\u043E\u043D\u0430","config_num_sectors":"\u0411\u0440\u043E\u0439 \u0437\u043E\u043D\u0438","config_sector_order":"\u0420\u0435\u0434 \u043D\u0430 \u0437\u043E\u043D\u0438\u0442\u0435","config_layout":"\u041F\u043E\u0434\u0440\u0435\u0434\u0431\u0430","config_layout_hint":"\u041F\u043E\u0441\u0442\u0430\u0432\u0435\u0442\u0435 \u0432\u0441\u044F\u043A\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043A\u0430\u0442\u043E \u0447\u0438\u043F (\u0434\u043E 4) \u0438\u043B\u0438 \u043A\u0430\u0442\u043E \u044A\u0433\u043B\u043E\u0432 \u043C\u0430\u0440\u043A\u0435\u0440. \u0412\u0441\u044F\u043A\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u043C\u043E\u0436\u0435 \u0434\u0430 \u0441\u0435 \u0438\u0437\u043F\u043E\u043B\u0437\u0432\u0430 \u0432\u0435\u0434\u043D\u044A\u0436.","config_layout_chips":"\u0427\u0438\u043F\u043E\u0432\u0435 (\u0434\u043E 4)","config_layout_chip":"\u0427\u0438\u043F","config_layout_corners":"\u042A\u0433\u043B\u043E\u0432\u0438 \u043C\u0430\u0440\u043A\u0435\u0440\u0438","config_head_display":"\u0421\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u0437\u0430 \u0433\u043B\u0430\u0432\u0430\u0442\u0430","head_display_remaining":"% \u043E\u0441\u0442\u0430\u0432\u0430\u0449\u0438","head_display_used":"% \u0438\u0437\u043D\u043E\u0441\u0432\u0430\u043D\u0435","head_display_sessions":"\u041E\u0441\u0442\u0430\u0432\u0430\u0449\u0438 \u0441\u0435\u0441\u0438\u0438","config_progress_size":"\u0420\u0430\u0437\u043C\u0435\u0440 \u043D\u0430 \u043B\u0435\u043D\u0442\u0430\u0442\u0430 \u0437\u0430 \u043D\u0430\u043F\u0440\u0435\u0434\u044A\u043A","progress_size_slim":"\u0422\u044A\u043D\u043A\u0430 (\u043F\u043E \u043F\u043E\u0434\u0440\u0430\u0437\u0431\u0438\u0440\u0430\u043D\u0435)","progress_size_bold":"\u0414\u0435\u0431\u0435\u043B\u0430","progress_size_xl":"\u041C\u043D\u043E\u0433\u043E \u0433\u043E\u043B\u044F\u043C\u0430","config_scale":"\u041C\u0430\u0449\u0430\u0431 (\u0433\u0440\u0430\u0444\u0438\u043A\u0430, \u0441\u0442\u0430\u0442\u0443\u0441 \u0438 \u043D\u0430\u043F\u0440\u0435\u0434\u044A\u043A)","layout_none":"\u2014 \u041D\u044F\u043C\u0430 \u2014","pos_top_left":"\u0413\u043E\u0440\u0435 \u0432\u043B\u044F\u0432\u043E","pos_top_right":"\u0413\u043E\u0440\u0435 \u0432\u0434\u044F\u0441\u043D\u043E","pos_bottom_left":"\u0414\u043E\u043B\u0443 \u0432\u043B\u044F\u0432\u043E","pos_bottom_right":"\u0414\u043E\u043B\u0443 \u0432\u0434\u044F\u0441\u043D\u043E","config_show_header":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0437\u0430\u0433\u043B\u0430\u0432\u043D\u0430\u0442\u0430 \u0447\u0430\u0441\u0442","config_tooth_style":"\u0421\u0442\u0438\u043B","tooth_style_teeth":"\u0417\u044A\u0431\u043D\u0430 \u0434\u044A\u0433\u0430 (\u043F\u043E \u043F\u043E\u0434\u0440\u0430\u0437\u0431\u0438\u0440\u0430\u043D\u0435)","tooth_style_none":"\u0421\u043A\u0440\u0438\u0442\u0430 \u2014 \u0433\u043E\u043B\u044F\u043C \u0442\u0430\u0439\u043C\u0435\u0440 + \u043B\u0435\u043D\u0442\u0430 \u0437\u0430 \u043D\u0430\u043F\u0440\u0435\u0434\u044A\u043A","group_device":"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","group_header":"\u0417\u0430\u0433\u043B\u0430\u0432\u043D\u0430 \u0447\u0430\u0441\u0442","group_teeth":"\u0412\u0438\u0437\u0443\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F","group_recap":"\u041E\u0431\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u0441\u0435\u0441\u0438\u044F\u0442\u0430","config_show_recap":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u043E\u0431\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u0441\u0435\u0441\u0438\u044F\u0442\u0430","group_sectors":"\u0417\u043E\u043D\u0438","group_value_display":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442\u0438\u0442\u0435","config_value_display_hint":"\u0422\u0435\u0437\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0432\u0430\u0436\u0430\u0442 \u0441\u0430\u043C\u043E \u043A\u043E\u0433\u0430\u0442\u043E \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442\u0442\u0430 \u0441\u0435 \u043F\u043E\u043A\u0430\u0437\u0432\u0430, \u0442.\u0435. \u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u0435\u043D\u0430 \u043A\u0430\u0442\u043E \u0447\u0438\u043F \u0438\u043B\u0438 \u044A\u0433\u043B\u043E\u0432 \u043C\u0430\u0440\u043A\u0435\u0440.","config_sector_mode_device":"\u0417\u043E\u043D\u0438\u0442\u0435 \u0441\u0435 \u043E\u0442\u0447\u0438\u0442\u0430\u0442 \u043E\u0442 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u0442\u043E","config_sector_mode_time":"\u0417\u043E\u043D\u0438\u0442\u0435 \u0441\u0435 \u0438\u0437\u0447\u0438\u0441\u043B\u044F\u0432\u0430\u0442 \u043F\u043E \u0432\u0440\u0435\u043C\u0435\u0442\u043E \u043D\u0430 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0430\u0442\u0430","config_sector_revisit_hint":"\u0417\u0430\u0431\u0435\u043B\u0435\u0436\u043A\u0430: \u043D\u044F\u043A\u043E\u0438 \u0440\u0435\u0436\u0438\u043C\u0438 \u043C\u0438\u043D\u0430\u0432\u0430\u0442 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u043F\u0440\u0435\u0437 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438 \u0437\u043E\u043D\u0438 (\u043D\u0430\u043F\u0440. Sonicare White+ \u043F\u043E\u043B\u0438\u0440\u0430 \u043F\u0440\u0435\u0434\u043D\u0438\u0442\u0435 \u0437\u044A\u0431\u0438 \u043E\u0449\u0435 \u0432\u0435\u0434\u043D\u044A\u0436). \u041F\u0440\u043E\u043C\u0435\u043D\u0435\u043D\u0438\u044F\u0442 \u0440\u0435\u0434 \u043D\u0430 \u0437\u043E\u043D\u0438\u0442\u0435 \u043C\u043E\u0436\u0435 \u0434\u0430 \u0435 \u043E\u0431\u044A\u0440\u043A\u0432\u0430\u0449 \u0432 \u0442\u0435\u0437\u0438 \u0440\u0435\u0436\u0438\u043C\u0438, \u0430\u043A\u043E \u043D\u0430\u0447\u0430\u043B\u043D\u0430\u0442\u0430 \u0437\u043E\u043D\u0430 \u043D\u0430 \u0447\u0435\u0442\u043A\u0430\u0442\u0430 \u043D\u0435 \u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0430 \u043F\u043E \u0441\u044A\u0449\u0438\u044F \u043D\u0430\u0447\u0438\u043D.","config_select_device":"\u041C\u043E\u043B\u044F, \u0432\u044A\u0432\u0435\u0434\u0435\u0442\u0435 ID \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u0442\u043E","device_not_found":"\u0427\u0435\u0442\u043A\u0430\u0442\u0430 \u0437\u0430 \u0437\u044A\u0431\u0438 \u043D\u0435 \u0435 \u043D\u0430\u043C\u0435\u0440\u0435\u043D\u0430 \u2014 \u0438\u0437\u0431\u0435\u0440\u0435\u0442\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u0442\u043E \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0430 \u043D\u0430 \u043A\u0430\u0440\u0442\u0430\u0442\u0430.","config_reset_all":"\u041D\u0443\u043B\u0438\u0440\u0430\u043D\u0435 \u043D\u0430 \u0432\u0441\u0438\u0447\u043A\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","config_reset_all_confirm":"\u0414\u0430 \u0441\u0435 \u0432\u044A\u0440\u043D\u0430\u0442 \u043B\u0438 \u0432\u0441\u0438\u0447\u043A\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043E \u043F\u043E\u0434\u0440\u0430\u0437\u0431\u0438\u0440\u0430\u043D\u0435? \u0418\u0437\u0431\u0440\u0430\u043D\u043E\u0442\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0441\u0435 \u0437\u0430\u043F\u0430\u0437\u0432\u0430.","daily_today":"\u0414\u043D\u0435\u0441","day_yesterday":"\u0412\u0447\u0435\u0440\u0430","day_prev":"\u041F\u0440\u0435\u0434\u0438\u0448\u0435\u043D \u0434\u0435\u043D","day_next":"\u0421\u043B\u0435\u0434\u0432\u0430\u0449 \u0434\u0435\u043D","day_back":"\u041E\u0431\u0440\u0430\u0442\u043D\u043E \u043A\u044A\u043C \u0434\u043D\u0435\u0441","daily_count":"{n} \u043E\u0442 {goal} \u043C\u0438\u0435\u043D\u0438\u044F","day_all_open":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0432\u0441\u0438\u0447\u043A\u0438 \u0441\u0435\u0441\u0438\u0438 \u0437\u0430 \u0442\u043E\u0437\u0438 \u0434\u0435\u043D","day_all_count":"{n} \u0441\u0435\u0441\u0438\u0438","day_all_count_one":"{n} \u0441\u0435\u0441\u0438\u044F","daily_not_yet":"\u0414\u043D\u0435\u0441 \u043E\u0449\u0435 \u043D\u044F\u043C\u0430 \u043C\u0438\u0435\u043D\u0435","daily_last":"\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u043E \u043C\u0438\u0435\u043D\u0435 {when}","daily_yesterday":"\u0432\u0447\u0435\u0440\u0430 {time}","daily_done":"\u0417\u0430\u0432\u044A\u0440\u0448\u0435\u043D\u043E","daily_stopped":"\u041F\u0440\u0435\u043A\u044A\u0441\u043D\u0430\u0442\u043E","daily_open":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0442\u0430\u0437\u0438 \u0441\u0435\u0441\u0438\u044F","daily_back":"\u041E\u0431\u0440\u0430\u0442\u043D\u043E \u043A\u044A\u043C \u0434\u043D\u0435\u0441","config_idle_view":"\u041A\u043E\u0433\u0430\u0442\u043E \u043D\u0435 \u0441\u0435 \u043C\u0438\u044F\u0442 \u0437\u044A\u0431\u0438, \u0441\u0435 \u043F\u043E\u043A\u0430\u0437\u0432\u0430","config_idle_view_teeth":"\u0417\u044A\u0431\u0438","config_idle_view_today":"\u0421\u0435\u0441\u0438\u0438\u0442\u0435 \u0437\u0430 \u0434\u043D\u0435\u0441","week_title":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0442\u0435 7 \u0434\u043D\u0438","week_count":"\u041C\u0438\u0435\u043D\u0438\u044F: {n}","week_pressure_high":"\u0442\u0432\u044A\u0440\u0434\u0435 \u0441\u0438\u043B\u0435\u043D \u043D\u0430\u0442\u0438\u0441\u043A","week_pressure_firm":"\u043B\u0435\u043A\u043E \u0441\u0438\u043B\u0435\u043D \u043D\u0430\u0442\u0438\u0441\u043A","week_pressure_ok":"\u043D\u0430\u0442\u0438\u0441\u043A\u044A\u0442 \u0435 \u0434\u043E\u0431\u044A\u0440","week_pressure_unknown":"\u043D\u044F\u043C\u0430 \u0434\u0430\u043D\u043D\u0438 \u0437\u0430 \u043D\u0430\u0442\u0438\u0441\u043A\u0430","week_seen_only":"\u041C\u043E\u0436\u0435 \u0434\u0430 \u0435 \u043D\u0435\u043F\u044A\u043B\u043D\u043E \u2013 \u0437\u0430\u043F\u0438\u0441\u0432\u0430 \u0441\u0435 \u0441\u0430\u043C\u043E \u0432 \u043E\u0431\u0445\u0432\u0430\u0442","week_avg":"\u2300 {t}","week_empty":"\u041E\u0449\u0435 \u043D\u044F\u043C\u0430 \u0434\u0430\u043D\u043D\u0438 \u0437\u0430 \u043C\u0438\u0435\u043D\u0435","week_empty_range":"\u041D\u044F\u043C\u0430 \u0434\u0430\u043D\u043D\u0438 \u0437\u0430 \u0442\u0435\u0437\u0438 \u0434\u043D\u0438","week_legend_full":"\u043F\u044A\u043B\u043D\u043E \u043C\u0438\u0435\u043D\u0435","legend_title":"\u041B\u0435\u0433\u0435\u043D\u0434\u0430","legend_status":"\u0421\u0442\u0430\u0442\u0443\u0441","legend_open":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0442\u0430","legend_close":"\u0417\u0430\u0442\u0432\u0430\u0440\u044F\u043D\u0435 \u043D\u0430 \u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0442\u0430","legend_stopped":"\u043F\u0440\u0435\u043A\u044A\u0441\u043D\u0430\u0442\u043E \u2013 \u0437\u0430\u043F\u044A\u043B\u043D\u0435\u043D\u043E, \u0434\u043E\u043A\u044A\u0434\u0435\u0442\u043E \u0435 \u0441\u0442\u0438\u0433\u043D\u0430\u043B\u043E","legend_touchup":"\u0434\u043E\u043C\u0438\u0432\u0430\u043D\u0435 \u0434\u043E 5 \u043C\u0438\u043D\u0443\u0442\u0438, \u0431\u0440\u043E\u0438 \u0441\u0435 \u043A\u044A\u043C \u0441\u0435\u0441\u0438\u044F\u0442\u0430","legend_tap":"\u0414\u043E\u043A\u043E\u0441\u043D\u0435\u0442\u0435 \u0441\u0435\u0441\u0438\u044F \u0437\u0430 \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438.","config_show_legend":"\u041B\u0435\u0433\u0435\u043D\u0434\u0430 \u0437\u0430\u0434 \u24D8 \u0432 \u0434\u043D\u0435\u0432\u043D\u0438\u044F \u0438 \u0441\u0435\u0434\u043C\u0438\u0447\u043D\u0438\u044F \u0438\u0437\u0433\u043B\u0435\u0434","week_legend_stopped":"\u043F\u0440\u0435\u043A\u044A\u0441\u043D\u0430\u0442\u043E","week_legend_ok":"\u0434\u043E\u0431\u044A\u0440 \u043D\u0430\u0442\u0438\u0441\u043A","week_legend_high":"\u0442\u0432\u044A\u0440\u0434\u0435 \u0441\u0438\u043B\u0435\u043D","week_legend_firm":"\u043B\u0435\u043A\u043E \u0441\u0438\u043B\u0435\u043D","week_legend_unknown":"\u043D\u044F\u043C\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442","config_idle_view_week":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0442\u0435 7 \u0434\u043D\u0438","config_daily_sessions":"\u0421\u0435\u0441\u0438\u0438 \u043D\u0430 \u0434\u0435\u043D","config_midday_from":"\u041E\u0431\u0435\u0434 \u043E\u0442","config_midday_until":"\u041E\u0431\u0435\u0434 \u0434\u043E","config_summary_duration":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0437\u0430\u0432\u044A\u0440\u0448\u0435\u043D\u0430\u0442\u0430 \u0441\u0435\u0441\u0438\u044F","config_merge_touch_ups":"\u0414\u043E\u043C\u0438\u0432\u0430\u043D\u0435 \u0434\u043E 5 \u043C\u0438\u043D\u0443\u0442\u0438 \u0441\u0435 \u0431\u0440\u043E\u0438 \u043A\u044A\u043C \u0441\u0435\u0441\u0438\u044F\u0442\u0430","summary_like_handle":"20 \u0441 (\u043A\u0430\u0442\u043E \u0434\u0440\u044A\u0436\u043A\u0430\u0442\u0430)","week_morning":"\u0441\u0443\u0442\u0440\u0438\u043D","week_midday":"\u043E\u0431\u0435\u0434","week_evening":"\u0432\u0435\u0447\u0435\u0440","week_place_open":"\u043F\u0440\u0435\u0434\u0441\u0442\u043E\u0438","week_place_live":"\u043C\u0438\u0435 \u0441\u0435 \u0432 \u043C\u043E\u043C\u0435\u043D\u0442\u0430","week_place_missed":"\u0431\u0435\u0437 \u043C\u0438\u0435\u043D\u0435","week_place_unknown":"\u043D\u044F\u043C\u0430 \u0434\u0430\u043D\u043D\u0438","week_goal":"{n} \u043E\u0442 {goal} \u043C\u0438\u0435\u043D\u0438\u044F","week_complete":"{n} \u043F\u044A\u043B\u043D\u0438","week_streak":"{n} \u0434\u043D\u0438","week_streak_more":"{n}+ \u0434\u043D\u0438","week_streak_title":"\u041C\u0438\u0435\u043D\u0435 \u0434\u0432\u0430 \u043F\u044A\u0442\u0438 \u043D\u0430 \u0434\u0435\u043D, {n} \u043F\u043E\u0440\u0435\u0434\u043D\u0438 \u0434\u043D\u0438","week_legend_missed":"\u0431\u0435\u0437 \u043C\u0438\u0435\u043D\u0435","week_no_older":"\u043D\u044F\u043C\u0430 \u0442\u043E\u043B\u043A\u043E\u0432\u0430 \u0441\u0442\u0430\u0440\u0438 \u0434\u0430\u043D\u043D\u0438","week_prev":"\u041F\u0440\u0435\u0434\u0438\u0448\u043D\u0438\u0442\u0435 7 \u0434\u043D\u0438","week_next":"\u0421\u043B\u0435\u0434\u0432\u0430\u0449\u0438\u0442\u0435 7 \u0434\u043D\u0438","week_back":"\u041E\u0431\u0440\u0430\u0442\u043D\u043E \u043A\u044A\u043C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0442\u0435 7 \u0434\u043D\u0438","daily_verdict_full":"\u043F\u044A\u043B\u043D\u043E \u043C\u0438\u0435\u043D\u0435","daily_verdict_stopped":"\u043F\u0440\u0435\u043A\u044A\u0441\u043D\u0430\u0442\u043E","daily_verdict_high":"\u0442\u0432\u044A\u0440\u0434\u0435 \u0441\u0438\u043B\u0435\u043D \u043D\u0430\u0442\u0438\u0441\u043A","daily_pressure_ok":"\u0434\u043E\u0431\u044A\u0440 \u043D\u0430\u0442\u0438\u0441\u043A","group_charging":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0437\u0430\u0440\u0435\u0436\u0434\u0430\u043D\u0435\u0442\u043E","config_show_charging":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0431\u0430\u0442\u0435\u0440\u0438\u044F\u0442\u0430, \u0434\u043E\u043A\u0430\u0442\u043E \u0447\u0435\u0442\u043A\u0430\u0442\u0430 \u0441\u0435 \u0437\u0430\u0440\u0435\u0436\u0434\u0430","config_charging_until":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430\u043D\u0435 \u0434\u043E \u043D\u0438\u0432\u043E \u043D\u0430 \u0431\u0430\u0442\u0435\u0440\u0438\u044F\u0442\u0430","heads_title":"\u0413\u043B\u0430\u0432\u0438 \u0437\u0430 \u0447\u0435\u0442\u043A\u0430: {name}","heads_new":"\u041D\u043E\u0432\u0430 \u0433\u043B\u0430\u0432\u0430 \u0437\u0430 \u0447\u0435\u0442\u043A\u0430: \u043D\u0430 {name} \u043B\u0438 \u0435?","heads_off_title":"\u0413\u043B\u0430\u0432\u0438\u0442\u0435 \u0437\u0430 \u0447\u0435\u0442\u043A\u0430 \u043D\u0435 \u0441\u0435 \u0437\u0430\u043F\u0438\u0441\u0432\u0430\u0442","heads_off":"\u0412\u043A\u043B\u044E\u0447\u0435\u0442\u0435 \u201E\u0417\u0430\u043F\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0433\u043B\u0430\u0432\u0430\u0442\u0430 \u0437\u0430 \u0447\u0435\u0442\u043A\u0430 \u043F\u0440\u0438 \u0432\u0441\u044F\u043A\u043E \u043C\u0438\u0435\u043D\u0435\u201C \u0432 \u043E\u043F\u0446\u0438\u0438\u0442\u0435 \u043D\u0430 \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044F\u0442\u0430 Philips Sonicare. \u0410\u043A\u043E \u043E\u043F\u0446\u0438\u044F\u0442\u0430 \u043B\u0438\u043F\u0441\u0432\u0430, \u043E\u0431\u043D\u043E\u0432\u0435\u0442\u0435 \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044F\u0442\u0430.","heads_none":"{name} \u043E\u0449\u0435 \u043D\u044F\u043C\u0430 \u0433\u043B\u0430\u0432\u0430 \u0437\u0430 \u0447\u0435\u0442\u043A\u0430.","heads_open":"\u041E\u0449\u0435 \u043D\u0435 \u0441\u0430 \u0437\u0430\u0434\u0430\u0434\u0435\u043D\u0438","heads_add":"\u0414\u043E\u0431\u0430\u0432\u0438 \u043A\u044A\u043C {name}","heads_not":"\u041D\u0435 \u0435 \u043D\u0430 {name}","heads_remove":"\u041F\u0440\u0435\u043C\u0430\u0445\u043D\u0438","heads_on_handle":"\u043D\u0430 \u0434\u0440\u044A\u0436\u043A\u0430\u0442\u0430","heads_off_handle":"\u0412 \u043C\u043E\u043C\u0435\u043D\u0442\u0430 \u043D\u0435 \u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u0435\u043D\u0430 \u043D\u0430 \u0447\u0435\u0442\u043A\u0430\u0442\u0430","heads_all":"\u041F\u043E\u043A\u0430\u0436\u0438 \u0432\u0441\u0438\u0447\u043A\u0438 ({n})","heads_fewer":"\u041F\u043E\u043A\u0430\u0436\u0438 \u043F\u043E-\u043C\u0430\u043B\u043A\u043E","heads_worn":"{n} % \u0438\u0437\u043D\u043E\u0441\u0435\u043D\u0430","heads_fetching":"\u0418\u0437\u0432\u043B\u0438\u0447\u0430\u043D\u0435 \u043D\u0430 \u0433\u043B\u0430\u0432\u0438\u0442\u0435: {done} \u043E\u0442 {total} \u043C\u0438\u0435\u043D\u0438\u044F","heads_waiting":"\u041F\u0440\u0438 {n} \u043C\u0438\u0435\u043D\u0438\u044F \u0433\u043B\u0430\u0432\u0430\u0442\u0430 \u043E\u0449\u0435 \u043B\u0438\u043F\u0441\u0432\u0430. \u0421\u044A\u0431\u0443\u0434\u0435\u0442\u0435 \u0447\u0435\u0442\u043A\u0430\u0442\u0430.","heads_saved":"\u0417\u0430\u043F\u0430\u0437\u0435\u043D\u043E.","heads_undo":"\u041E\u0442\u043C\u0435\u043D\u0438","heads_failed":"\u041D\u0435 \u0441\u0435 \u043F\u043E\u043B\u0443\u0447\u0438. \u041E\u043F\u0438\u0442\u0430\u0439\u0442\u0435 \u043E\u0442\u043D\u043E\u0432\u043E.","heads_close":"\u0417\u0430\u0442\u0432\u043E\u0440\u0438","head_unsure":"\u0427\u0438\u0435 \u0435 \u043C\u0438\u0435\u043D\u0435\u0442\u043E?","head_unassigned":"\u0433\u043B\u0430\u0432\u0430\u0442\u0430 \u043E\u0449\u0435 \u043D\u0435 \u0435 \u0437\u0430\u0434\u0430\u0434\u0435\u043D\u0430","head_pending":"\u0433\u043B\u0430\u0432\u0430\u0442\u0430 \u043E\u0449\u0435 \u043D\u0435 \u0435 \u0438\u0437\u0432\u043B\u0435\u0447\u0435\u043D\u0430","head_unread":"\u0433\u043B\u0430\u0432\u0430\u0442\u0430 \u043D\u0435 \u0435 \u0440\u0430\u0437\u043F\u043E\u0437\u043D\u0430\u0442\u0430","legend_unsure":"\u0433\u043B\u0430\u0432\u0430\u0442\u0430 \u043D\u0435 \u0435 \u0440\u0430\u0437\u043F\u043E\u0437\u043D\u0430\u0442\u0430 \u0438\u043B\u0438 \u043E\u0449\u0435 \u043D\u0435 \u0435 \u0437\u0430\u0434\u0430\u0434\u0435\u043D\u0430; \u043D\u0435 \u0441\u0435 \u0431\u0440\u043E\u0438","config_person":"\u0427\u043E\u0432\u0435\u043A (\u043F\u043E \u0438\u0437\u0431\u043E\u0440)","config_person_hint":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430 \u0441\u0430\u043C\u043E \u043C\u0438\u0435\u043D\u0438\u044F\u0442\u0430 \u043D\u0430 \u0442\u043E\u0437\u0438 \u0447\u043E\u0432\u0435\u043A, \u0440\u0430\u0437\u043B\u0438\u0447\u0435\u043D\u0438 \u043F\u043E \u0433\u043B\u0430\u0432\u0430\u0442\u0430 \u043D\u0430 \u0447\u0435\u0442\u043A\u0430\u0442\u0430. \u041F\u043E \u0435\u0434\u043D\u0430 \u043A\u0430\u0440\u0442\u0430 \u043D\u0430 \u0447\u043E\u0432\u0435\u043A.","config_person_hint_order":"\u041F\u043E\u043A\u0430\u0437\u0432\u0430 \u0441\u0430\u043C\u043E \u043C\u0438\u0435\u043D\u0438\u044F\u0442\u0430 \u043D\u0430 \u0442\u043E\u0437\u0438 \u0447\u043E\u0432\u0435\u043A. \u0415\u0434\u043D\u0430 \u043A\u0430\u0440\u0442\u0430 \u043D\u0430 \u0447\u043E\u0432\u0435\u043A.","order_title":"\u041E\u0431\u0449\u0430 \u0447\u0435\u0442\u043A\u0430","order_note":"\u0412\u0430\u0436\u0438 \u0437\u0430 \u0432\u0441\u0438\u0447\u043A\u0438 \u043A\u0430\u0440\u0442\u0438 \u043D\u0430 \u0442\u0430\u0437\u0438 \u0447\u0435\u0442\u043A\u0430. \u0420\u0430\u0437\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u043D\u0435\u0442\u043E \u0435 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u043D\u043E.","order_first":"\u043C\u0438\u0435 \u043F\u044A\u0440\u0432\u0438 \u043F\u043E \u0440\u0435\u0434","order_next":"\u043C\u0438\u0435 \u0441\u043B\u0435\u0434 \u0442\u043E\u0432\u0430","order_up":"\u041D\u0430\u0433\u043E\u0440\u0435","order_down":"\u041D\u0430\u0434\u043E\u043B\u0443","order_add":"\u0414\u043E\u0431\u0430\u0432\u044F\u043D\u0435 \u043D\u0430 \u0447\u043E\u0432\u0435\u043A","order_one":"\u0421\u0430\u043C\u043E \u0435\u0434\u043D\u043E \u043C\u0438\u0435\u043D\u0435 \u2013 \u0447\u0438\u0435 \u0435?","order_some":"\u0421\u0430\u043C\u043E {n} \u043C\u0438\u0435\u043D\u0438\u044F \u2013 \u0447\u0438\u0438 \u0441\u0430?","order_open":"\u041D\u0435\u044F\u0441\u043D\u043E","order_save":"\u0417\u0430\u043F\u0430\u0437\u0432\u0430\u043D\u0435 \u0437\u0430 \u0432\u0441\u0438\u0447\u043A\u0438 \u043A\u0430\u0440\u0442\u0438","order_unsaved":"\u041E\u0449\u0435 \u043D\u0435 \u0435 \u0437\u0430\u043F\u0430\u0437\u0435\u043D\u043E.","order_two":"\u0414\u043E\u0431\u0430\u0432\u0435\u0442\u0435 \u0432\u0442\u043E\u0440\u0438 \u0447\u043E\u0432\u0435\u043A.","order_half":"\u0418\u0437\u0431\u0435\u0440\u0435\u0442\u0435 \u0442\u043E\u043B\u043A\u043E\u0432\u0430 \u0434\u0443\u0448\u0438, \u043A\u043E\u043B\u043A\u043E\u0442\u043E \u0441\u0430 \u043C\u0438\u0435\u043D\u0438\u044F\u0442\u0430, \u0438\u043B\u0438 \u201E\u041D\u0435\u044F\u0441\u043D\u043E\u201C.","order_edit":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u043D\u043E. \u041F\u0440\u043E\u043C\u0435\u043D\u044F \u0441\u0435 \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0430 \u043D\u0430 \u043A\u0430\u0440\u0442\u0430\u0442\u0430.","order_admin":"\u0421\u0430\u043C\u043E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u043C\u043E\u0436\u0435 \u0434\u0430 \u043F\u0440\u043E\u043C\u0435\u043D\u0438 \u0442\u043E\u0432\u0430.","order_unsupported":"\u0418\u0437\u0438\u0441\u043A\u0432\u0430 Home Assistant 2025.12 \u0438\u043B\u0438 \u043F\u043E-\u043D\u043E\u0432\u0430 \u0432\u0435\u0440\u0441\u0438\u044F.","order_setup":"\u0417\u0430\u0434\u0430\u0439\u0442\u0435 \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0430 \u043D\u0430 \u043A\u0430\u0440\u0442\u0430\u0442\u0430, \u0432 \u201E\u041E\u0431\u0449\u0430 \u0447\u0435\u0442\u043A\u0430\u201C, \u043A\u043E\u0439 \u043A\u043E\u0433\u0430 \u0441\u0438 \u043C\u0438\u0435 \u0437\u044A\u0431\u0438\u0442\u0435.","order_not_in":"{name} \u043D\u0435 \u0435 \u0441\u0440\u0435\u0434 \u0445\u043E\u0440\u0430\u0442\u0430 \u0437\u0430 \u0442\u0430\u0437\u0438 \u0447\u0435\u0442\u043A\u0430. \u0414\u043E\u0431\u0430\u0432\u0435\u0442\u0435 \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0430 \u043D\u0430 \u043A\u0430\u0440\u0442\u0430\u0442\u0430, \u0432 \u201E\u041E\u0431\u0449\u0430 \u0447\u0435\u0442\u043A\u0430\u201C.","order_unset":"\u043E\u0449\u0435 \u043D\u0438\u0449\u043E \u043D\u0435 \u0435 \u0437\u0430\u0434\u0430\u0434\u0435\u043D\u043E","order_more":"\u043F\u043E\u0432\u0435\u0447\u0435 \u043C\u0438\u0435\u043D\u0438\u044F, \u043E\u0442\u043A\u043E\u043B\u043A\u043E\u0442\u043E \u0445\u043E\u0440\u0430","order_fewer":"\u043D\u0435 \u0432\u0441\u0438\u0447\u043A\u0438 \u0441\u0430 \u0441\u0438 \u0438\u0437\u043C\u0438\u043B\u0438 \u0437\u044A\u0431\u0438\u0442\u0435","order_vague":"\u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D \u0435 \u0441\u0430\u043C\u043E \u0447\u0430\u0441\u044A\u0442, \u043D\u0435 \u0438 \u043C\u0438\u043D\u0443\u0442\u0438\u0442\u0435","order_tentative":"\u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u043D\u043E","order_legend":"\u043D\u0435\u044F\u0441\u043D\u043E, \u043D\u0435 \u0441\u0435 \u0431\u0440\u043E\u0438","order_legend_tentative":"\u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u043D\u043E","order_by_time":"\u041F\u043E \u0447\u0430\u0441","order_by_order":"\u041F\u043E \u0440\u0435\u0434","order_by_time_hint":"\u0410\u043A\u043E \u0432\u0441\u0435\u043A\u0438 \u043C\u0438\u0435 \u0437\u044A\u0431\u0438\u0442\u0435 \u0441\u0438 \u0432 \u0441\u0432\u043E\u0435 \u0432\u0440\u0435\u043C\u0435. \u0421\u0435\u0441\u0438\u044F \u0438\u0437\u0432\u044A\u043D \u0442\u0435\u0437\u0438 \u0447\u0430\u0441\u043E\u0432\u0435 \u043E\u0441\u0442\u0430\u0432\u0430 \u043D\u0435\u044F\u0441\u043D\u0430 (?).","order_by_order_hint":"\u0410\u043A\u043E \u0432\u0438\u043D\u0430\u0433\u0438 \u043C\u0438\u0435\u0442\u0435 \u0437\u044A\u0431\u0438\u0442\u0435 \u0441\u0438 \u0435\u0434\u0438\u043D \u0441\u043B\u0435\u0434 \u0434\u0440\u0443\u0433 \u0432 \u0435\u0434\u0438\u043D \u0438 \u0441\u044A\u0449 \u0440\u0435\u0434.","order_when_fewer":"\u041A\u043E\u0433\u0430\u0442\u043E \u043D\u0435 \u0432\u0441\u0438\u0447\u043A\u0438 \u0441\u0430 \u0441\u0438 \u0438\u0437\u043C\u0438\u043B\u0438 \u0437\u044A\u0431\u0438\u0442\u0435","order_from":"\u043E\u0442","order_until":"\u0434\u043E","order_overlap":"{name} \u0438 {other} \u0441\u0435 \u043F\u0440\u0438\u043F\u043E\u043A\u0440\u0438\u0432\u0430\u0442.","order_time_bad":"{name}: \u0432\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043D\u0430\u0447\u0430\u043B\u043E \u0438 \u043A\u0440\u0430\u0439, \u0441\u0443\u0442\u0440\u0438\u043D \u043C\u0435\u0436\u0434\u0443 3:00 \u0438 14:00, \u0432\u0435\u0447\u0435\u0440 \u043C\u0435\u0436\u0434\u0443 14:00 \u0438 3:00.","order_time_none":"\u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043F\u043E\u043D\u0435 \u0435\u0434\u0438\u043D \u0447\u0430\u0441 \u0437\u0430 {name}.","order_outside":"\u0438\u0437\u0432\u044A\u043D \u0437\u0430\u0434\u0430\u0434\u0435\u043D\u0438\u0442\u0435 \u0447\u0430\u0441\u043E\u0432\u0435","order_off":"\u043D\u0435 \u0441 \u0442\u0430\u0437\u0438 \u0447\u0435\u0442\u043A\u0430","order_preview":"\u041F\u0440\u0435\u0433\u043B\u0435\u0434 \u0441 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0442\u0435 \u0441\u0435\u0441\u0438\u0438","week_streak_title_once":"\u041C\u0438\u0435\u043D\u0435 \u0432\u0435\u0434\u043D\u044A\u0436 \u043D\u0430 \u0434\u0435\u043D, {n} \u043F\u043E\u0440\u0435\u0434\u043D\u0438 \u0434\u043D\u0438","week_streak_title_thrice":"\u041C\u0438\u0435\u043D\u0435 \u0442\u0440\u0438 \u043F\u044A\u0442\u0438 \u043D\u0430 \u0434\u0435\u043D, {n} \u043F\u043E\u0440\u0435\u0434\u043D\u0438 \u0434\u043D\u0438","order_unsaved_hint":"\u041E\u0449\u0435 \u043D\u0435 \u0435 \u0437\u0430\u043F\u0430\u0437\u0435\u043D\u043E. \u0411\u0443\u0442\u043E\u043D\u044A\u0442 \u0437\u0430 \u0437\u0430\u043F\u0430\u0437\u0432\u0430\u043D\u0435 \u043D\u0430 \u0442\u043E\u0437\u0438 \u0434\u0438\u0430\u043B\u043E\u0433 \u043D\u0435 \u0435 \u0434\u043E\u0441\u0442\u0430\u0442\u044A\u0447\u0435\u043D, \u0438\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439\u0442\u0435 \u201E\u0417\u0430\u043F\u0430\u0437\u0432\u0430\u043D\u0435 \u0437\u0430 \u0432\u0441\u0438\u0447\u043A\u0438 \u043A\u0430\u0440\u0442\u0438\u201C.","give_title":"\u041F\u0440\u043E\u043C\u044F\u043D\u0430 \u043D\u0430 \u0447\u043E\u0432\u0435\u043A\u0430","give_auto":"\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u043E","give_by_hand":"\u0440\u044A\u0447\u043D\u043E","give_estimated":"\u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u043D\u043E","gaps_title":"\u0418\u0437\u043C\u0438\u0442\u043E, \u0441 \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0438","gaps_sides":"\u0412\u044A\u043D\u0448\u043D\u043E {x} \u043E\u0442 4 \xb7 \u0412\u044A\u0442\u0440\u0435\u0448\u043D\u043E {y} \u043E\u0442 4","zone_outer":"{zone} \u043E\u0442\u0432\u044A\u043D","zone_inner":"{zone} \u043E\u0442\u0432\u044A\u0442\u0440\u0435","zones_short":"\u0422\u0432\u044A\u0440\u0434\u0435 \u043A\u0440\u0430\u0442\u043A\u043E","zones_missed":"\u041D\u0435\u0438\u0437\u043C\u0438\u0442\u043E","awaiting_title":"\u0427\u0435\u0442\u043A\u0430\u0442\u0430 \u0435 \u0430\u043A\u0442\u0438\u0432\u043D\u0430","awaiting_text":"\u0421\u043B\u0435\u0434\u0432\u0430\u0449\u043E\u0442\u043E \u043E\u0431\u043D\u043E\u0432\u044F\u0432\u0430\u043D\u0435 \u0449\u0435 \u0434\u043E\u043D\u0435\u0441\u0435 \u0441\u0435\u0441\u0438\u044F\u0442\u0430","head_title":"\u0413\u043B\u0430\u0432\u0430 \u043D\u0430 \u0447\u0435\u0442\u043A\u0430\u0442\u0430","head_days_left":"\u041E\u0441\u0442\u0430\u0432\u0430\u0449\u0438 \u0434\u043D\u0438: {n}","head_since":"\u043E\u0442 {date}","head_new":"\u041D\u043E\u0432\u0430 \u0433\u043B\u0430\u0432\u0430","head_reset_ask":"\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0445\u0442\u0435 \u043B\u0438 \u043D\u043E\u0432\u0430 \u0433\u043B\u0430\u0432\u0430?","head_reset_note":"\u0427\u0435\u0442\u043A\u0430\u0442\u0430 \u0449\u0435 \u0431\u0440\u043E\u0438 \u043E\u0442\u043D\u043E\u0432\u043E \u043E\u0442 {n} \u0434\u043D\u0438. \u0422\u043E\u0432\u0430 \u043D\u0435 \u043C\u043E\u0436\u0435 \u0434\u0430 \u0441\u0435 \u043E\u0442\u043C\u0435\u043D\u0438.","head_reset_note_wear":"\u0418\u0437\u043D\u043E\u0441\u0432\u0430\u043D\u0435\u0442\u043E \u0437\u0430\u043F\u043E\u0447\u0432\u0430 \u043E\u0442 \u043D\u0443\u043B\u0430. \u0414\u0430\u0442\u0430\u0442\u0430 \u043C\u043E\u0436\u0435 \u0434\u0430 \u0441\u0435 \u043F\u0440\u043E\u043C\u0435\u043D\u0438 \u0432 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u0442\u043E \u043D\u0430 \u0433\u043B\u0430\u0432\u0430\u0442\u0430.","head_reset_none":"\u0422\u0430\u0437\u0438 \u0447\u0435\u0442\u043A\u0430 \u043D\u0435 \u0440\u0430\u0437\u043F\u043E\u0437\u043D\u0430\u0432\u0430 \u043A\u043E\u0433\u0430 \u0441\u0435 \u0441\u043C\u0435\u043D\u044F \u0433\u043B\u0430\u0432\u0430\u0442\u0430 \u045D. \u0412\u044A\u0432\u0435\u0434\u0435\u0442\u0435 \u043E\u0442\u043A\u043E\u0433\u0430 \u0441\u0435 \u0438\u0437\u043F\u043E\u043B\u0437\u0432\u0430 \u0438 \u043A\u0430\u0440\u0442\u0430\u0442\u0430 \u0449\u0435 \u043F\u043E\u043A\u0430\u0436\u0435 \u043A\u043E\u0433\u0430 \u0435 \u043D\u0443\u0436\u043D\u0430 \u043D\u043E\u0432\u0430.","head_enter_date":"\u0412\u044A\u0432\u0435\u0436\u0434\u0430\u043D\u0435 \u043D\u0430 \u0434\u0430\u0442\u0430","head_just_changed":"\u0422\u043E\u043A\u0443-\u0449\u043E \u0441\u043C\u0435\u043D\u0435\u043D\u0430","head_reset_yes":"\u0414\u0430, \u043D\u0443\u043B\u0438\u0440\u0430\u0439","head_reset_cancel":"\u041E\u0442\u043A\u0430\u0437","head_reset_busy":"\u041D\u0443\u043B\u0438\u0440\u0430\u043D\u0435\u2026","head_reset_done":"\u041D\u0443\u043B\u0438\u0440\u0430\u043D\u043E.","head_reset_failed":"\u0427\u0435\u0442\u043A\u0430\u0442\u0430 \u043D\u0435 \u043E\u0442\u0433\u043E\u0432\u043E\u0440\u0438. \u0412\u043A\u043B\u044E\u0447\u0435\u0442\u0435 \u044F \u0437\u0430 \u043A\u0440\u0430\u0442\u043A\u043E \u0438 \u043E\u043F\u0438\u0442\u0430\u0439\u0442\u0435 \u043E\u0442\u043D\u043E\u0432\u043E.","head_reset_retry":"\u041E\u043F\u0438\u0442\u0430\u0439 \u043E\u0442\u043D\u043E\u0432\u043E"}');


var $df8c60459ea53fda$exports = {};
$df8c60459ea53fda$exports = JSON.parse('{"card_description":"\u0396\u03C9\u03BD\u03C4\u03B1\u03BD\u03CC \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1, \u03C3\u03CD\u03BD\u03BF\u03C8\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2 \u03BA\u03B1\u03B9 \u03B5\u03B2\u03B4\u03BF\u03BC\u03B1\u03B4\u03B9\u03B1\u03AF\u03BF \u03B9\u03C3\u03C4\u03BF\u03C1\u03B9\u03BA\u03CC \u03B3\u03B9\u03B1 \u03B7\u03BB\u03B5\u03BA\u03C4\u03C1\u03B9\u03BA\u03AD\u03C2 \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B5\u03C2","suggestion_compact":"\u03A3\u03C5\u03BC\u03C0\u03B1\u03B3\u03AE\u03C2","config_view":"\u03A0\u03C1\u03BF\u03B2\u03BF\u03BB\u03AE","view_card":"\u03A0\u03BB\u03AE\u03C1\u03B7\u03C2 \u03BA\u03AC\u03C1\u03C4\u03B1","view_tile":"\u03A0\u03BB\u03B1\u03BA\u03AF\u03B4\u03B9\u03BF","view_week":"\u0395\u03B2\u03B4\u03BF\u03BC\u03AC\u03B4\u03B1","tile_expand":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03C0\u03BB\u03AE\u03C1\u03BF\u03C5\u03C2 \u03BA\u03AC\u03C1\u03C4\u03B1\u03C2","tile_collapse":"\u03A0\u03AF\u03C3\u03C9 \u03C3\u03C4\u03BF \u03C0\u03BB\u03B1\u03BA\u03AF\u03B4\u03B9\u03BF","tile_battery_low":"\u0397 \u03BC\u03C0\u03B1\u03C4\u03B1\u03C1\u03AF\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 \u03C3\u03C7\u03B5\u03B4\u03CC\u03BD \u03AC\u03B4\u03B5\u03B9\u03B1","tile_head_worn":"\u0391\u03BB\u03BB\u03AC\u03BE\u03C4\u03B5 \u03C4\u03B7\u03BD \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE","tile_last_seen":"\u03A4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03B1 \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03B7 {time}","conn_via_charger":"\u0396\u03C9\u03BD\u03C4\u03B1\u03BD\u03AC \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1 \u03BC\u03AD\u03C3\u03C9 \u03C4\u03B7\u03C2 \u03B2\u03AC\u03C3\u03B7\u03C2 \u03C6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7\u03C2","conn_charger_paired":"\u0397 \u03B2\u03AC\u03C3\u03B7 \u03C6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7\u03C2 \u03C3\u03C5\u03BD\u03B4\u03AD\u03B8\u03B7\u03BA\u03B5","conn_bt_active":"\u0396\u03C9\u03BD\u03C4\u03B1\u03BD\u03AC \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1 \u03BC\u03AD\u03C3\u03C9 Bluetooth","conn_bt_reading":"\u0391\u03BD\u03AC\u03B3\u03BD\u03C9\u03C3\u03B7 \u03B1\u03C0\u03BF\u03B8\u03B7\u03BA\u03B5\u03C5\u03BC\u03AD\u03BD\u03C9\u03BD \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03B9\u03CE\u03BD \u03BC\u03AD\u03C3\u03C9 Bluetooth","conn_bt_connected":"Bluetooth \u03C3\u03C5\u03BD\u03B4\u03B5\u03B4\u03B5\u03BC\u03AD\u03BD\u03BF","conn_bt_charger_active":"\u0396\u03C9\u03BD\u03C4\u03B1\u03BD\u03AC \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1 \u03BC\u03AD\u03C3\u03C9 Bluetooth \u03C0\u03C1\u03BF\u03C2 \u03C4\u03B7 \u03B2\u03AC\u03C3\u03B7 \u03C6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7\u03C2","conn_bt_charger_connected":"Bluetooth \u03C3\u03C5\u03BD\u03B4\u03B5\u03B4\u03B5\u03BC\u03AD\u03BD\u03BF \u03C3\u03C4\u03B7 \u03B2\u03AC\u03C3\u03B7 \u03C6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7\u03C2","conn_bt_near":"\u0395\u03BD\u03C4\u03CC\u03C2 \u03B5\u03BC\u03B2\u03AD\u03BB\u03B5\u03B9\u03B1\u03C2, \u03C7\u03C9\u03C1\u03AF\u03C2 \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03B7","conn_bt_disconnected":"\u03A7\u03C9\u03C1\u03AF\u03C2 \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03B7 Bluetooth","conn_bridge_online":"\u0393\u03AD\u03C6\u03C5\u03C1\u03B1 ESP \u03C3\u03B5 \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03B7","conn_bridge_active":"\u0397 \u03B3\u03AD\u03C6\u03C5\u03C1\u03B1 ESP \u03BC\u03B5\u03C4\u03B1\u03C6\u03AD\u03C1\u03B5\u03B9 \u03B6\u03C9\u03BD\u03C4\u03B1\u03BD\u03AC \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1","conn_bridge_offline":"\u0393\u03AD\u03C6\u03C5\u03C1\u03B1 ESP \u03B5\u03BA\u03C4\u03CC\u03C2 \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03B7\u03C2","conn_gateway_online":"\u03A0\u03CD\u03BB\u03B7 MQTT \u03C3\u03B5 \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03B7","conn_gateway_active":"\u0397 \u03C0\u03CD\u03BB\u03B7 MQTT \u03BC\u03B5\u03C4\u03B1\u03C6\u03AD\u03C1\u03B5\u03B9 \u03B6\u03C9\u03BD\u03C4\u03B1\u03BD\u03AC \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1","conn_gateway_offline":"\u03A0\u03CD\u03BB\u03B7 MQTT \u03B5\u03BA\u03C4\u03CC\u03C2 \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03B7\u03C2","conn_device_info":"\u03A0\u03BB\u03B7\u03C1\u03BF\u03C6\u03BF\u03C1\u03AF\u03B5\u03C2 \u03C3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE\u03C2","chip_battery":"\u039C\u03C0\u03B1\u03C4\u03B1\u03C1\u03AF\u03B1","chip_pressure":"\u03A0\u03AF\u03B5\u03C3\u03B7","chip_intensity":"\u0388\u03BD\u03C4\u03B1\u03C3\u03B7","chip_mode":"\u039B\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1","chip_score":"\u0392\u03B1\u03B8\u03BC\u03BF\u03BB\u03BF\u03B3\u03AF\u03B1","chip_head":"\u039A\u03B5\u03C6\u03B1\u03BB\u03AE","chip_head_days":"\u039A\u03B5\u03C6\u03B1\u03BB\u03AE \xb7 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","chip_head_time":"\u039A\u03B5\u03C6\u03B1\u03BB\u03AE \xb7 \u03C7\u03C1\u03CC\u03BD\u03BF\u03C2","chip_battery_time":"\u0394\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1","chip_head_type":"\u03A4\u03CD\u03C0\u03BF\u03C2 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE\u03C2","session":"\u03A3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1","complete":"\u039F\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03CE\u03B8\u03B7\u03BA\u03B5","done_title":"\u03A4\u03BF \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 \u03BF\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03CE\u03B8\u03B7\u03BA\u03B5!","recap_source_live":"\u03A0\u03B1\u03C1\u03B1\u03BA\u03BF\u03BB\u03BF\u03CD\u03B8\u03B7\u03C3\u03B7 \u03AD\u03C9\u03C2 \u03C4\u03BF \u03C4\u03AD\u03BB\u03BF\u03C2 \u03C4\u03B7\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2","recap_source_history":"\u0391\u03BD\u03B1\u03BA\u03B1\u03C4\u03B1\u03C3\u03BA\u03B5\u03C5\u03AE \u03B1\u03C0\u03CC \u03C4\u03BF \u03BA\u03B1\u03C4\u03B1\u03B3\u03B5\u03B3\u03C1\u03B1\u03BC\u03BC\u03AD\u03BD\u03BF \u03B9\u03C3\u03C4\u03BF\u03C1\u03B9\u03BA\u03CC","recap_source_device":"\u0391\u03BD\u03AC\u03B3\u03BD\u03C9\u03C3\u03B7 \u03B1\u03C0\u03CC \u03C4\u03BF \u03B1\u03C1\u03C7\u03B5\u03AF\u03BF \u03C4\u03B7\u03C2 \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1\u03C2","recap_source_counted":"\u039A\u03B1\u03C4\u03B1\u03BC\u03AD\u03C4\u03C1\u03B7\u03C3\u03B7 \u03B1\u03C0\u03CC \u03C4\u03BF Home Assistant \u03BA\u03B1\u03C4\u03AC \u03C4\u03BF \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1","recap_source_reading":"\u039B\u03AE\u03C8\u03B7 \u03B1\u03C0\u03CC \u03C4\u03B9\u03C2 \u03C4\u03B9\u03BC\u03AD\u03C2 \u03BC\u03B5\u03C4\u03AC \u03C4\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1","done_zones":"\u039F\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03CE\u03B8\u03B7\u03BA\u03B1\u03BD \u03CC\u03BB\u03B5\u03C2 \u03BF\u03B9 \u03B6\u03CE\u03BD\u03B5\u03C2","aborted_title":"\u03A4\u03BF \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 \u03C3\u03C4\u03B1\u03BC\u03AC\u03C4\u03B7\u03C3\u03B5 \u03BD\u03C9\u03C1\u03AF\u03C2","aborted_zones":"\u039F\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03CE\u03B8\u03B7\u03BA\u03B1\u03BD {x} \u03B1\u03C0\u03CC {y} \u03B6\u03CE\u03BD\u03B5\u03C2","smiley_unknown_hint":"\u0386\u03B3\u03BD\u03C9\u03C3\u03C4\u03BF \u03B5\u03B9\u03BA\u03BF\u03BD\u03AF\u03B4\u03B9\u03BF \u03BF\u03B8\u03CC\u03BD\u03B7\u03C2 \u2014 \u03C0\u03B1\u03C1\u03B1\u03BA\u03B1\u03BB\u03BF\u03CD\u03BC\u03B5 \u03B1\u03BD\u03B1\u03C6\u03AD\u03C1\u03B5\u03C4\u03AD \u03C4\u03BF \u03C3\u03C4\u03BF issue #20","verdict_computed":"\u03A5\u03C0\u03BF\u03BB\u03BF\u03B3\u03AF\u03C3\u03C4\u03B7\u03BA\u03B5 \u03B1\u03C0\u03CC \u03C4\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1, \u03B4\u03B5\u03BD \u03B5\u03BC\u03C6\u03B1\u03BD\u03AF\u03C3\u03C4\u03B7\u03BA\u03B5 \u03B1\u03C0\u03CC \u03C4\u03B7\u03BD \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1","pressure_low":"\u03A7\u03B1\u03BC\u03B7\u03BB\u03AE","pressure_normal":"\u039A\u03B1\u03BD\u03BF\u03BD\u03B9\u03BA\u03AE","pressure_medium":"\u039C\u03AD\u03C4\u03C1\u03B9\u03B1","pressure_high":"\u03A5\u03C8\u03B7\u03BB\u03AE","pressure_button_pressed":"\u03A0\u03B1\u03C4\u03AE\u03B8\u03B7\u03BA\u03B5 \u03BA\u03BF\u03C5\u03BC\u03C0\u03AF","pressure_power_button_pressed":"\u03A0\u03B1\u03C4\u03AE\u03B8\u03B7\u03BA\u03B5 \u03C4\u03BF \u03BA\u03BF\u03C5\u03BC\u03C0\u03AF \u03BB\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1\u03C2","intensity_low":"\u03A7\u03B1\u03BC\u03B7\u03BB\u03AE","intensity_medium":"\u039C\u03AD\u03C4\u03C1\u03B9\u03B1","intensity_high":"\u03A5\u03C8\u03B7\u03BB\u03AE","status_idle":"\u0391\u03B4\u03C1\u03AC\u03BD\u03B5\u03B9\u03B1","status_running":"\u03A3\u03B5 \u03BB\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1","status_charging":"\u03A6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7","charging_full":"\u03A0\u03BB\u03AE\u03C1\u03C9\u03C2 \u03C6\u03BF\u03C1\u03C4\u03B9\u03C3\u03BC\u03AD\u03BD\u03B7","status_selection_menu":"\u039C\u03B5\u03BD\u03BF\u03CD \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE\u03C2","status_initializing":"\u03A3\u03CD\u03BD\u03B4\u03B5\u03C3\u03B7\u2026","status_syncing":"\u03A3\u03C5\u03B3\u03C7\u03C1\u03BF\u03BD\u03B9\u03C3\u03BC\u03CC\u03C2\u2026","sync_progress":"{done} \u03B1\u03C0\u03CC {total} \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2","status_unavailable":"\u039C\u03B7 \u03B4\u03B9\u03B1\u03B8\u03AD\u03C3\u03B9\u03BC\u03BF","status_unknown":"\u0386\u03B3\u03BD\u03C9\u03C3\u03C4\u03BF","status_off":"\u0391\u03BD\u03B5\u03BD\u03B5\u03C1\u03B3\u03CC","status_standby":"\u0391\u03BD\u03B1\u03BC\u03BF\u03BD\u03AE","status_run":"\u03A3\u03B5 \u03BB\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1","status_charge":"\u03A6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7","status_shutdown":"\u03A4\u03B5\u03C1\u03BC\u03B1\u03C4\u03B9\u03C3\u03BC\u03CC\u03C2","status_post_brushing_statistics":"\u03A3\u03CD\u03BD\u03BF\u03C8\u03B7","status_post_brushing_summary":"\u03A3\u03CD\u03BD\u03BF\u03C8\u03B7","status_session_summary":"\u03A3\u03CD\u03BD\u03BF\u03C8\u03B7","status_setup":"\u03A1\u03CD\u03B8\u03BC\u03B9\u03C3\u03B7","status_sleeping":"\u038E\u03C0\u03BD\u03BF\u03C2","status_transport":"\u039C\u03B5\u03C4\u03B1\u03C6\u03BF\u03C1\u03AC","status_flight_menu":"\u039C\u03B5\u03BD\u03BF\u03CD \u03C0\u03C4\u03AE\u03C3\u03B7\u03C2","status_charge_forbidden":"\u0397 \u03C6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7 \u03B1\u03C0\u03BF\u03BA\u03BB\u03B5\u03AF\u03C3\u03C4\u03B7\u03BA\u03B5","status_final_test":"\u03A4\u03B5\u03BB\u03B9\u03BA\u03AE \u03B4\u03BF\u03BA\u03B9\u03BC\u03AE","status_pcb_test":"\u0394\u03BF\u03BA\u03B9\u03BC\u03AE \u03C0\u03BB\u03B1\u03BA\u03AD\u03C4\u03B1\u03C2","status_calibration_test":"\u0394\u03BF\u03BA\u03B9\u03BC\u03AE \u03B2\u03B1\u03B8\u03BC\u03BF\u03BD\u03CC\u03BC\u03B7\u03C3\u03B7\u03C2","status_validate":"\u0395\u03C0\u03B9\u03BA\u03CD\u03C1\u03C9\u03C3\u03B7","status_background":"\u03A0\u03B1\u03C1\u03B1\u03C3\u03BA\u03AE\u03BD\u03B9\u03BF","zone_upper_right":"\u0386\u03BD\u03C9 \u03B4\u03B5\u03BE\u03B9\u03AC","zone_upper_front":"\u0386\u03BD\u03C9 \u03BC\u03C0\u03C1\u03BF\u03C3\u03C4\u03AC","zone_upper_left":"\u0386\u03BD\u03C9 \u03B1\u03C1\u03B9\u03C3\u03C4\u03B5\u03C1\u03AC","zone_lower_left":"\u039A\u03AC\u03C4\u03C9 \u03B1\u03C1\u03B9\u03C3\u03C4\u03B5\u03C1\u03AC","zone_lower_front":"\u039A\u03AC\u03C4\u03C9 \u03BC\u03C0\u03C1\u03BF\u03C3\u03C4\u03AC","zone_lower_right":"\u039A\u03AC\u03C4\u03C9 \u03B4\u03B5\u03BE\u03B9\u03AC","mode_daily_clean":"\u039A\u03B1\u03B8\u03B7\u03BC\u03B5\u03C1\u03B9\u03BD\u03CC\u03C2 \u03BA\u03B1\u03B8\u03B1\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2","mode_deep_clean":"\u0392\u03B1\u03B8\u03CD\u03C2 \u03BA\u03B1\u03B8\u03B1\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2","mode_gum_care":"\u03A6\u03C1\u03BF\u03BD\u03C4\u03AF\u03B4\u03B1 \u03C4\u03C9\u03BD \u03BF\u03CD\u03BB\u03C9\u03BD","mode_intense":"\u0392\u03B1\u03B8\u03CD\u03C2 \u03BA\u03B1\u03B8\u03B1\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2","mode_massage":"\u039C\u03B1\u03C3\u03AC\u03B6","mode_off":"\u0391\u03BD\u03B5\u03BD\u03B5\u03C1\u03B3\u03CC","mode_sensitive":"\u0395\u03C5\u03B1\u03AF\u03C3\u03B8\u03B7\u03C4\u03B1 \u03B4\u03CC\u03BD\u03C4\u03B9\u03B1","mode_settings":"\u03A1\u03C5\u03B8\u03BC\u03AF\u03C3\u03B5\u03B9\u03C2","mode_super_sensitive":"\u03A0\u03BF\u03BB\u03CD \u03B5\u03C5\u03B1\u03AF\u03C3\u03B8\u03B7\u03C4\u03B1 \u03B4\u03CC\u03BD\u03C4\u03B9\u03B1","mode_tongue_clean":"\u039A\u03B1\u03B8\u03B1\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2 \u03B3\u03BB\u03CE\u03C3\u03C3\u03B1\u03C2","mode_tongue_cleaning":"\u039A\u03B1\u03B8\u03B1\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2 \u03B3\u03BB\u03CE\u03C3\u03C3\u03B1\u03C2","mode_turbo":"Turbo","mode_whiten":"\u039B\u03B5\u03CD\u03BA\u03B1\u03BD\u03C3\u03B7","mode_whitening":"\u039B\u03B5\u03CD\u03BA\u03B1\u03BD\u03C3\u03B7","mode_gentle_white":"\u0391\u03C0\u03B1\u03BB\u03AE \u03BB\u03B5\u03CD\u03BA\u03B1\u03BD\u03C3\u03B7","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"\u0388\u03BE\u03C5\u03C0\u03BD\u03B7 \u03C0\u03C1\u03BF\u03C3\u03B1\u03C1\u03BC\u03BF\u03B3\u03AE","mode_unknown":"\u0386\u03B3\u03BD\u03C9\u03C3\u03C4\u03B7","mode_clean":"\u039A\u03B1\u03B8\u03B1\u03C1\u03B9\u03C3\u03BC\u03CC\u03C2","mode_white_plus":"White+","mode_white":"\u039B\u03B5\u03CD\u03BA\u03B1\u03BD\u03C3\u03B7","mode_gum_health":"\u03A5\u03B3\u03B5\u03AF\u03B1 \u03BF\u03CD\u03BB\u03C9\u03BD","mode_deep_clean_plus":"Deep Clean+","mode_tongue_care":"\u03A6\u03C1\u03BF\u03BD\u03C4\u03AF\u03B4\u03B1 \u03B3\u03BB\u03CE\u03C3\u03C3\u03B1\u03C2","mode_mode_1":"\u039B\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1 1","mode_mode_2":"\u039B\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1 2","mode_mode_3":"\u039B\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1 3","config_device":"\u03A3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE","config_title":"\u03A4\u03AF\u03C4\u03BB\u03BF\u03C2 (\u03A0\u03C1\u03BF\u03B1\u03B9\u03C1\u03B5\u03C4\u03B9\u03BA\u03CC)","config_subtitle":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03BF\u03BD\u03CC\u03BC\u03B1\u03C4\u03BF\u03C2 \u03C3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE\u03C2 \u03C9\u03C2 \u03C5\u03C0\u03CC\u03C4\u03B9\u03C4\u03BB\u03BF\u03C5","config_hold_duration":"\u0394\u03B9\u03B1\u03C4\u03AE\u03C1\u03B7\u03C3\u03B7 \u03BF\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03C9\u03BC\u03AD\u03BD\u03B7\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2 \u03B3\u03B9\u03B1","config_show_verdict":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03B1\u03BE\u03B9\u03BF\u03BB\u03CC\u03B3\u03B7\u03C3\u03B7\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2","config_device_recap":"\u03A7\u03C1\u03AE\u03C3\u03B7 \u03C4\u03BF\u03C5 \u03B1\u03C1\u03C7\u03B5\u03AF\u03BF\u03C5 \u03C4\u03B7\u03C2 \u03AF\u03B4\u03B9\u03B1\u03C2 \u03C4\u03B7\u03C2 \u03C3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE\u03C2","config_history_recap":"\u0391\u03BD\u03B1\u03BA\u03B1\u03C4\u03B1\u03C3\u03BA\u03B5\u03C5\u03AE \u03C7\u03B1\u03BC\u03AD\u03BD\u03C9\u03BD \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03B9\u03CE\u03BD \u03B1\u03C0\u03CC \u03C4\u03BF \u03B9\u03C3\u03C4\u03BF\u03C1\u03B9\u03BA\u03CC","hold_until_next_session":"\u039C\u03AD\u03C7\u03C1\u03B9 \u03C4\u03B7\u03BD \u03B5\u03C0\u03CC\u03BC\u03B5\u03BD\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1","completed_just_now":"\u03BC\u03CC\u03BB\u03B9\u03C2 \u03C4\u03CE\u03C1\u03B1","completed_ago_minutes":"\u03C0\u03C1\u03B9\u03BD \u03B1\u03C0\u03CC {n} \u03BB\u03B5\u03C0\u03C4\u03AC","config_accent_color":"\u03A7\u03C1\u03CE\u03BC\u03B1 \u03AD\u03BC\u03C6\u03B1\u03C3\u03B7\u03C2","config_accent_color_ring":"\u0391\u03C6\u03AE\u03C3\u03C4\u03B5 \u03BA\u03B5\u03BD\u03CC \u03B3\u03B9\u03B1 \u03C7\u03C1\u03AE\u03C3\u03B7 \u03C4\u03BF\u03C5 \u03C7\u03C1\u03CE\u03BC\u03B1\u03C4\u03BF\u03C2 \u03B4\u03B1\u03BA\u03C4\u03C5\u03BB\u03AF\u03BF\u03C5 \u03C4\u03B7\u03C2 \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1\u03C2:","config_accent_style":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03C7\u03C1\u03CE\u03BC\u03B1\u03C4\u03BF\u03C2 \u03AD\u03BC\u03C6\u03B1\u03C3\u03B7\u03C2","accent_style_header":"\u039F\u03BB\u03CC\u03BA\u03BB\u03B7\u03C1\u03B7 \u03B7 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AF\u03B4\u03B1","accent_style_icon":"\u0394\u03B1\u03BA\u03C4\u03CD\u03BB\u03B9\u03BF\u03C2 \u03B3\u03CD\u03C1\u03C9 \u03B1\u03C0\u03CC \u03C4\u03BF \u03B5\u03B9\u03BA\u03BF\u03BD\u03AF\u03B4\u03B9\u03BF","config_chips_position":"\u0398\u03AD\u03C3\u03B7 \u03C4\u03C9\u03BD \u03B5\u03C4\u03B9\u03BA\u03B5\u03C4\u03CE\u03BD","chips_position_top":"\u03A0\u03AC\u03BD\u03C9 \u03B1\u03C0\u03CC \u03C4\u03B1 \u03B4\u03CC\u03BD\u03C4\u03B9\u03B1","chips_position_bottom":"\u039A\u03AC\u03C4\u03C9","config_tooth_color":"\u03A7\u03C1\u03CE\u03BC\u03B1 \u03B4\u03BF\u03BD\u03C4\u03B9\u03BF\u03CD","config_tooth_colors":"\u03A7\u03C1\u03CE\u03BC\u03B1\u03C4\u03B1 \u03B4\u03BF\u03BD\u03C4\u03B9\u03CE\u03BD","color_tooth":"\u0394\u03CC\u03BD\u03C4\u03B9\u03B1","color_active":"\u0395\u03BD\u03B5\u03C1\u03B3\u03CC","color_done":"\u039F\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03C9\u03BC\u03AD\u03BD\u03BF","config_active_color":"\u03A7\u03C1\u03CE\u03BC\u03B1 \u03B5\u03BD\u03B5\u03C1\u03B3\u03AE\u03C2 \u03B6\u03CE\u03BD\u03B7\u03C2","config_done_color":"\u03A7\u03C1\u03CE\u03BC\u03B1 \u03BF\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03C9\u03BC\u03AD\u03BD\u03B7\u03C2 \u03B6\u03CE\u03BD\u03B7\u03C2","config_num_sectors":"\u0391\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 \u03B6\u03C9\u03BD\u03CE\u03BD","config_sector_order":"\u03A3\u03B5\u03B9\u03C1\u03AC \u03B6\u03C9\u03BD\u03CE\u03BD","config_layout":"\u0394\u03B9\u03AC\u03C4\u03B1\u03BE\u03B7","config_layout_hint":"\u03A4\u03BF\u03C0\u03BF\u03B8\u03B5\u03C4\u03AE\u03C3\u03C4\u03B5 \u03BA\u03AC\u03B8\u03B5 \u03AD\u03BD\u03B4\u03B5\u03B9\u03BE\u03B7 \u03C9\u03C2 \u03B5\u03C4\u03B9\u03BA\u03AD\u03C4\u03B1 (\u03AD\u03C9\u03C2 4) \u03AE \u03C9\u03C2 \u03B3\u03C9\u03BD\u03B9\u03B1\u03BA\u03CC \u03B4\u03B5\u03AF\u03BA\u03C4\u03B7. \u039A\u03AC\u03B8\u03B5 \u03AD\u03BD\u03B4\u03B5\u03B9\u03BE\u03B7 \u03BC\u03C0\u03BF\u03C1\u03B5\u03AF \u03BD\u03B1 \u03C7\u03C1\u03B7\u03C3\u03B9\u03BC\u03BF\u03C0\u03BF\u03B9\u03B7\u03B8\u03B5\u03AF \u03BC\u03AF\u03B1 \u03C6\u03BF\u03C1\u03AC.","config_layout_chips":"\u0395\u03C4\u03B9\u03BA\u03AD\u03C4\u03B5\u03C2 (\u03AD\u03C9\u03C2 4)","config_layout_chip":"\u0395\u03C4\u03B9\u03BA\u03AD\u03C4\u03B1","config_layout_corners":"\u0393\u03C9\u03BD\u03B9\u03B1\u03BA\u03BF\u03AF \u03B4\u03B5\u03AF\u03BA\u03C4\u03B5\u03C2","config_head_display":"\u03A4\u03B9\u03BC\u03AE \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE\u03C2","head_display_remaining":"% \u03C5\u03C0\u03BF\u03BB\u03B5\u03B9\u03C0\u03CC\u03BC\u03B5\u03BD\u03BF","head_display_used":"% \u03C7\u03C1\u03B7\u03C3\u03B9\u03BC\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03BF","head_display_sessions":"\u03A5\u03C0\u03BF\u03BB\u03B5\u03B9\u03C0\u03CC\u03BC\u03B5\u03BD\u03B5\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2","config_progress_size":"\u039C\u03AD\u03B3\u03B5\u03B8\u03BF\u03C2 \u03B3\u03C1\u03B1\u03BC\u03BC\u03AE\u03C2 \u03C0\u03C1\u03BF\u03CC\u03B4\u03BF\u03C5","progress_size_slim":"\u039B\u03B5\u03C0\u03C4\u03AE (\u03C0\u03C1\u03BF\u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE)","progress_size_bold":"\u0388\u03BD\u03C4\u03BF\u03BD\u03B7","progress_size_xl":"\u03A0\u03BF\u03BB\u03CD \u03BC\u03B5\u03B3\u03AC\u03BB\u03B7","config_scale":"\u039A\u03BB\u03AF\u03BC\u03B1\u03BA\u03B1 (\u03B3\u03C1\u03B1\u03C6\u03B9\u03BA\u03CC, \u03BA\u03B1\u03C4\u03AC\u03C3\u03C4\u03B1\u03C3\u03B7 & \u03C0\u03C1\u03CC\u03BF\u03B4\u03BF\u03C2)","layout_none":"\u2014 \u039A\u03B1\u03BD\u03AD\u03BD\u03B1 \u2014","pos_top_left":"\u03A0\u03AC\u03BD\u03C9 \u03B1\u03C1\u03B9\u03C3\u03C4\u03B5\u03C1\u03AC","pos_top_right":"\u03A0\u03AC\u03BD\u03C9 \u03B4\u03B5\u03BE\u03B9\u03AC","pos_bottom_left":"\u039A\u03AC\u03C4\u03C9 \u03B1\u03C1\u03B9\u03C3\u03C4\u03B5\u03C1\u03AC","pos_bottom_right":"\u039A\u03AC\u03C4\u03C9 \u03B4\u03B5\u03BE\u03B9\u03AC","config_show_header":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AF\u03B4\u03B1\u03C2","config_tooth_style":"\u03A3\u03C4\u03C5\u03BB","tooth_style_teeth":"\u0394\u03B1\u03BA\u03C4\u03CD\u03BB\u03B9\u03BF\u03C2 \u03B4\u03BF\u03BD\u03C4\u03B9\u03CE\u03BD (\u03C0\u03C1\u03BF\u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE)","tooth_style_none":"\u039A\u03C1\u03C5\u03C6\u03CC \u2014 \u03BC\u03B5\u03B3\u03AC\u03BB\u03BF \u03C7\u03C1\u03BF\u03BD\u03CC\u03BC\u03B5\u03C4\u03C1\u03BF + \u03B3\u03C1\u03B1\u03BC\u03BC\u03AE \u03C0\u03C1\u03BF\u03CC\u03B4\u03BF\u03C5","group_device":"\u03A3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE","group_header":"\u039A\u03B5\u03C6\u03B1\u03BB\u03AF\u03B4\u03B1","group_teeth":"\u0391\u03C0\u03B5\u03B9\u03BA\u03CC\u03BD\u03B9\u03C3\u03B7","group_recap":"\u03A3\u03CD\u03BD\u03BF\u03C8\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2","config_show_recap":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03C3\u03CD\u03BD\u03BF\u03C8\u03B7\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2","group_sectors":"\u0396\u03CE\u03BD\u03B5\u03C2","group_value_display":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03C4\u03B9\u03BC\u03CE\u03BD","config_value_display_hint":"\u0391\u03C5\u03C4\u03AD\u03C2 \u03BF\u03B9 \u03C1\u03C5\u03B8\u03BC\u03AF\u03C3\u03B5\u03B9\u03C2 \u03B9\u03C3\u03C7\u03CD\u03BF\u03C5\u03BD \u03BC\u03CC\u03BD\u03BF \u03CC\u03C4\u03B1\u03BD \u03B7 \u03AD\u03BD\u03B4\u03B5\u03B9\u03BE\u03B7 \u03B5\u03BC\u03C6\u03B1\u03BD\u03AF\u03B6\u03B5\u03C4\u03B1\u03B9, \u03B4\u03B7\u03BB\u03B1\u03B4\u03AE \u03C9\u03C2 \u03B5\u03C4\u03B9\u03BA\u03AD\u03C4\u03B1 \u03AE \u03B3\u03C9\u03BD\u03B9\u03B1\u03BA\u03CC\u03C2 \u03B4\u03B5\u03AF\u03BA\u03C4\u03B7\u03C2.","config_sector_mode_device":"\u0396\u03CE\u03BD\u03B5\u03C2 \u03CC\u03C0\u03C9\u03C2 \u03B1\u03BD\u03B1\u03C6\u03AD\u03C1\u03BF\u03BD\u03C4\u03B1\u03B9 \u03B1\u03C0\u03CC \u03C4\u03B7 \u03C3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE","config_sector_mode_time":"\u0396\u03CE\u03BD\u03B5\u03C2 \u03C5\u03C0\u03BF\u03BB\u03BF\u03B3\u03B9\u03C3\u03BC\u03AD\u03BD\u03B5\u03C2 \u03B1\u03C0\u03CC \u03C4\u03BF\u03BD \u03C7\u03C1\u03CC\u03BD\u03BF \u03C1\u03BF\u03C5\u03C4\u03AF\u03BD\u03B1\u03C2","config_sector_revisit_hint":"\u03A3\u03B7\u03BC\u03B5\u03AF\u03C9\u03C3\u03B7: \u03BF\u03C1\u03B9\u03C3\u03BC\u03AD\u03BD\u03B5\u03C2 \u03BB\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B5\u03C2 \u03B5\u03C0\u03B9\u03C3\u03C4\u03C1\u03AD\u03C6\u03BF\u03C5\u03BD \u03C3\u03B5 \u03C3\u03C5\u03B3\u03BA\u03B5\u03BA\u03C1\u03B9\u03BC\u03AD\u03BD\u03B5\u03C2 \u03B6\u03CE\u03BD\u03B5\u03C2 (\u03C0.\u03C7. \u03B7 Sonicare White+ \u03B3\u03C5\u03B1\u03BB\u03AF\u03B6\u03B5\u03B9 \u03BE\u03B1\u03BD\u03AC \u03C4\u03B1 \u03BC\u03C0\u03C1\u03BF\u03C3\u03C4\u03B9\u03BD\u03AC \u03B4\u03CC\u03BD\u03C4\u03B9\u03B1). \u0397 \u03B1\u03BB\u03BB\u03B1\u03B3\u03AE \u03C3\u03B5\u03B9\u03C1\u03AC\u03C2 \u03C4\u03C9\u03BD \u03B6\u03C9\u03BD\u03CE\u03BD \u03B5\u03B4\u03CE \u03BC\u03C0\u03BF\u03C1\u03B5\u03AF \u03BD\u03B1 \u03C0\u03C1\u03BF\u03BA\u03B1\u03BB\u03AD\u03C3\u03B5\u03B9 \u03C3\u03CD\u03B3\u03C7\u03C5\u03C3\u03B7 \u03C3\u03B5 \u03B1\u03C5\u03C4\u03AD\u03C2 \u03C4\u03B9\u03C2 \u03BB\u03B5\u03B9\u03C4\u03BF\u03C5\u03C1\u03B3\u03AF\u03B5\u03C2 \u03B1\u03BD \u03B4\u03B5\u03BD \u03C0\u03C1\u03BF\u03C3\u03B1\u03C1\u03BC\u03BF\u03C3\u03C4\u03B5\u03AF \u03B1\u03BD\u03AC\u03BB\u03BF\u03B3\u03B1 \u03B7 \u03B1\u03C1\u03C7\u03B9\u03BA\u03AE \u03B6\u03CE\u03BD\u03B7.","config_select_device":"\u03A0\u03B1\u03C1\u03B1\u03BA\u03B1\u03BB\u03BF\u03CD\u03BC\u03B5 \u03B5\u03B9\u03C3\u03B1\u03B3\u03AC\u03B3\u03B5\u03C4\u03B5 \u03C4\u03BF \u03B1\u03BD\u03B1\u03B3\u03BD\u03C9\u03C1\u03B9\u03C3\u03C4\u03B9\u03BA\u03CC \u03C3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE\u03C2","device_not_found":"\u0397 \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1 \u03B4\u03B5\u03BD \u03B2\u03C1\u03AD\u03B8\u03B7\u03BA\u03B5 \u2014 \u03B5\u03C0\u03B9\u03BB\u03AD\u03BE\u03C4\u03B5 \u03C4\u03B7 \u03C3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE \u03C3\u03B1\u03C2 \u03C3\u03C4\u03BF\u03BD \u03B5\u03C0\u03B5\u03BE\u03B5\u03C1\u03B3\u03B1\u03C3\u03C4\u03AE \u03BA\u03AC\u03C1\u03C4\u03B1\u03C2.","config_reset_all":"\u0395\u03C0\u03B1\u03BD\u03B1\u03C6\u03BF\u03C1\u03AC \u03CC\u03BB\u03C9\u03BD \u03C4\u03C9\u03BD \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03CE\u03BD","config_reset_all_confirm":"\u0395\u03C0\u03B1\u03BD\u03B1\u03C6\u03BF\u03C1\u03AC \u03CC\u03BB\u03C9\u03BD \u03C4\u03C9\u03BD \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03CE\u03BD \u03C3\u03C4\u03B9\u03C2 \u03C0\u03C1\u03BF\u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AD\u03C2; \u0397 \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE \u03C3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE\u03C2 \u03B4\u03B9\u03B1\u03C4\u03B7\u03C1\u03B5\u03AF\u03C4\u03B1\u03B9.","daily_today":"\u03A3\u03AE\u03BC\u03B5\u03C1\u03B1","day_yesterday":"\u03A7\u03B8\u03B5\u03C2","day_prev":"\u03A0\u03C1\u03BF\u03B7\u03B3\u03BF\u03CD\u03BC\u03B5\u03BD\u03B7 \u03B7\u03BC\u03AD\u03C1\u03B1","day_next":"\u0395\u03C0\u03CC\u03BC\u03B5\u03BD\u03B7 \u03B7\u03BC\u03AD\u03C1\u03B1","day_back":"\u0395\u03C0\u03B9\u03C3\u03C4\u03C1\u03BF\u03C6\u03AE \u03C3\u03C4\u03BF \u03C3\u03AE\u03BC\u03B5\u03C1\u03B1","daily_count":"{n} \u03B1\u03C0\u03CC {goal} \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03B1","day_all_open":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03CC\u03BB\u03C9\u03BD \u03C4\u03C9\u03BD \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03B9\u03CE\u03BD \u03C4\u03B7\u03C2 \u03B7\u03BC\u03AD\u03C1\u03B1\u03C2","day_all_count":"{n} \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2","day_all_count_one":"{n} \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1","daily_not_yet":"\u0394\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03B3\u03AF\u03BD\u03B5\u03B9 \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 \u03C3\u03AE\u03BC\u03B5\u03C1\u03B1","daily_last":"\u03C4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03BF \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 {when}","daily_yesterday":"\u03C7\u03B8\u03B5\u03C2 {time}","daily_done":"\u039F\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03CE\u03B8\u03B7\u03BA\u03B5","daily_stopped":"\u03A3\u03C4\u03B1\u03BC\u03AC\u03C4\u03B7\u03C3\u03B5 \u03BD\u03C9\u03C1\u03AF\u03C2","daily_open":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03B1\u03C5\u03C4\u03AE\u03C2 \u03C4\u03B7\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2","daily_back":"\u0395\u03C0\u03B9\u03C3\u03C4\u03C1\u03BF\u03C6\u03AE \u03C3\u03C4\u03BF \u03C3\u03AE\u03BC\u03B5\u03C1\u03B1","config_idle_view":"\u038C\u03C4\u03B1\u03BD \u03B4\u03B5\u03BD \u03B3\u03AF\u03BD\u03B5\u03C4\u03B1\u03B9 \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1, \u03B5\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7","config_idle_view_teeth":"\u0394\u03CC\u03BD\u03C4\u03B9\u03B1","config_idle_view_today":"\u03A3\u03B7\u03BC\u03B5\u03C1\u03B9\u03BD\u03AD\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2","week_title":"\u03A4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03B5\u03C2 7 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","week_count":"\u0392\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 {n}\xd7","week_pressure_high":"\u03C0\u03BF\u03BB\u03CD \u03B4\u03C5\u03BD\u03B1\u03C4\u03AE \u03C0\u03AF\u03B5\u03C3\u03B7","week_pressure_firm":"\u03B5\u03BB\u03B1\u03C6\u03C1\u03CE\u03C2 \u03B4\u03C5\u03BD\u03B1\u03C4\u03AE \u03C0\u03AF\u03B5\u03C3\u03B7","week_pressure_ok":"\u03BA\u03B1\u03BB\u03AE \u03C0\u03AF\u03B5\u03C3\u03B7","week_pressure_unknown":"\u03C7\u03C9\u03C1\u03AF\u03C2 \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1 \u03C0\u03AF\u03B5\u03C3\u03B7\u03C2","week_seen_only":"\u0395\u03BD\u03B4\u03AD\u03C7\u03B5\u03C4\u03B1\u03B9 \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 \u03B5\u03BB\u03BB\u03B9\u03C0\u03AD\u03C2 \u2013 \u03BA\u03B1\u03C4\u03B1\u03B3\u03C1\u03AC\u03C6\u03B5\u03C4\u03B1\u03B9 \u03BC\u03CC\u03BD\u03BF \u03B5\u03BD\u03C4\u03CC\u03C2 \u03B5\u03BC\u03B2\u03AD\u03BB\u03B5\u03B9\u03B1\u03C2","week_avg":"\u2300 {t}","week_empty":"\u0394\u03B5\u03BD \u03C5\u03C0\u03AC\u03C1\u03C7\u03BF\u03C5\u03BD \u03B1\u03BA\u03CC\u03BC\u03B1 \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1 \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2","week_empty_range":"\u0394\u03B5\u03BD \u03C5\u03C0\u03AC\u03C1\u03C7\u03BF\u03C5\u03BD \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1 \u03B3\u03B9\u03B1 \u03B1\u03C5\u03C4\u03AD\u03C2 \u03C4\u03B9\u03C2 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","week_legend_full":"\u03BF\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03C9\u03BC\u03AD\u03BD\u03BF","legend_title":"\u03A5\u03C0\u03CC\u03BC\u03BD\u03B7\u03BC\u03B1","legend_status":"\u039A\u03B1\u03C4\u03AC\u03C3\u03C4\u03B1\u03C3\u03B7","legend_open":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03C5\u03C0\u03BF\u03BC\u03BD\u03AE\u03BC\u03B1\u03C4\u03BF\u03C2","legend_close":"\u039A\u03BB\u03B5\u03AF\u03C3\u03B9\u03BC\u03BF \u03C5\u03C0\u03BF\u03BC\u03BD\u03AE\u03BC\u03B1\u03C4\u03BF\u03C2","legend_stopped":"\u03C3\u03C4\u03B1\u03BC\u03AC\u03C4\u03B7\u03C3\u03B5 \u03BD\u03C9\u03C1\u03AF\u03C2 \u2013 \u03C3\u03C5\u03BC\u03C0\u03BB\u03B7\u03C1\u03CE\u03B8\u03B7\u03BA\u03B5 \u03CC\u03C3\u03BF \u03B4\u03B9\u03AE\u03C1\u03BA\u03B5\u03C3\u03B5","legend_touchup":"\u03C3\u03C5\u03BC\u03C0\u03BB\u03B7\u03C1\u03C9\u03BC\u03B1\u03C4\u03B9\u03BA\u03CC \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 \u03B5\u03BD\u03C4\u03CC\u03C2 5 \u03BB\u03B5\u03C0\u03C4\u03CE\u03BD, \u03C0\u03C1\u03BF\u03C3\u03BC\u03B5\u03C4\u03C1\u03AE\u03B8\u03B7\u03BA\u03B5 \u03C3\u03C4\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1","legend_tap":"\u03A0\u03B1\u03C4\u03AE\u03C3\u03C4\u03B5 \u03BC\u03B9\u03B1 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1 \u03B3\u03B9\u03B1 \u03BB\u03B5\u03C0\u03C4\u03BF\u03BC\u03AD\u03C1\u03B5\u03B9\u03B5\u03C2.","config_show_legend":"\u03A5\u03C0\u03CC\u03BC\u03BD\u03B7\u03BC\u03B1 \u03C0\u03AF\u03C3\u03C9 \u03B1\u03C0\u03CC \u03C4\u03BF \u24D8 \u03C3\u03C4\u03B9\u03C2 \u03C0\u03C1\u03BF\u03B2\u03BF\u03BB\u03AD\u03C2 \u03B7\u03BC\u03AD\u03C1\u03B1\u03C2 \u03BA\u03B1\u03B9 \u03B5\u03B2\u03B4\u03BF\u03BC\u03AC\u03B4\u03B1\u03C2","week_legend_stopped":"\u03C3\u03C4\u03B1\u03BC\u03AC\u03C4\u03B7\u03C3\u03B5 \u03BD\u03C9\u03C1\u03AF\u03C2","week_legend_ok":"\u03C0\u03AF\u03B5\u03C3\u03B7 \u03B5\u03BD\u03C4\u03AC\u03BE\u03B5\u03B9","week_legend_high":"\u03C0\u03BF\u03BB\u03CD \u03B4\u03C5\u03BD\u03B1\u03C4\u03AC","week_legend_firm":"\u03B5\u03BB\u03B1\u03C6\u03C1\u03CE\u03C2 \u03B4\u03C5\u03BD\u03B1\u03C4\u03AC","week_legend_unknown":"\u03C7\u03C9\u03C1\u03AF\u03C2 \u03AD\u03BD\u03B4\u03B5\u03B9\u03BE\u03B7","config_idle_view_week":"\u03A4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03B5\u03C2 7 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","config_daily_sessions":"\u03A3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2 \u03B1\u03BD\u03AC \u03B7\u03BC\u03AD\u03C1\u03B1","config_midday_from":"\u039C\u03B5\u03C3\u03B7\u03BC\u03AD\u03C1\u03B9 \u03B1\u03C0\u03CC","config_midday_until":"\u039C\u03B5\u03C3\u03B7\u03BC\u03AD\u03C1\u03B9 \u03AD\u03C9\u03C2","config_summary_duration":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03BF\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03C9\u03BC\u03AD\u03BD\u03B7\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2 \u03B3\u03B9\u03B1","config_merge_touch_ups":"\u03A0\u03C1\u03BF\u03C3\u03BC\u03AD\u03C4\u03C1\u03B7\u03C3\u03B7 \u03C3\u03C5\u03BC\u03C0\u03BB\u03B7\u03C1\u03C9\u03BC\u03B1\u03C4\u03B9\u03BA\u03BF\u03CD \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2 \u03B5\u03BD\u03C4\u03CC\u03C2 5 \u03BB\u03B5\u03C0\u03C4\u03CE\u03BD \u03C3\u03C4\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1","summary_like_handle":"20 \u03B4\u03B5\u03C5\u03C4. (\u03CC\u03C0\u03C9\u03C2 \u03C3\u03C4\u03B7 \u03BB\u03B1\u03B2\u03AE)","week_morning":"\u03C0\u03C1\u03C9\u03AF","week_midday":"\u03BC\u03B5\u03C3\u03B7\u03BC\u03AD\u03C1\u03B9","week_evening":"\u03B2\u03C1\u03AC\u03B4\u03C5","week_place_open":"\u03B1\u03C0\u03BF\u03BC\u03AD\u03BD\u03B5\u03B9","week_place_live":"\u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 \u03C4\u03CE\u03C1\u03B1","week_place_missed":"\u03B4\u03B5\u03BD \u03AD\u03B3\u03B9\u03BD\u03B5","week_place_unknown":"\u03C7\u03C9\u03C1\u03AF\u03C2 \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1","week_goal":"{n} \u03B1\u03C0\u03CC {goal} \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03B1","week_complete":"{n} \u03BF\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03C9\u03BC\u03AD\u03BD\u03B1","week_streak":"{n} \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","week_streak_more":"{n}+ \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","week_streak_title":"\u0392\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 \u03B4\u03CD\u03BF \u03C6\u03BF\u03C1\u03AD\u03C2 \u03C4\u03B7\u03BD \u03B7\u03BC\u03AD\u03C1\u03B1, {n} \u03C3\u03C5\u03BD\u03B5\u03C7\u03CC\u03BC\u03B5\u03BD\u03B5\u03C2 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","week_legend_missed":"\u03B4\u03B5\u03BD \u03AD\u03B3\u03B9\u03BD\u03B5","week_no_older":"\u03B4\u03B5\u03BD \u03C5\u03C0\u03AC\u03C1\u03C7\u03BF\u03C5\u03BD \u03C0\u03B1\u03BB\u03B1\u03B9\u03CC\u03C4\u03B5\u03C1\u03B1 \u03B4\u03B5\u03B4\u03BF\u03BC\u03AD\u03BD\u03B1","week_prev":"\u03A0\u03C1\u03BF\u03B7\u03B3\u03BF\u03CD\u03BC\u03B5\u03BD\u03B5\u03C2 7 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","week_next":"\u0395\u03C0\u03CC\u03BC\u03B5\u03BD\u03B5\u03C2 7 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","week_back":"\u0395\u03C0\u03B9\u03C3\u03C4\u03C1\u03BF\u03C6\u03AE \u03C3\u03C4\u03B9\u03C2 \u03C4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03B5\u03C2 7 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","daily_verdict_full":"\u03BF\u03BB\u03BF\u03BA\u03BB\u03B7\u03C1\u03C9\u03BC\u03AD\u03BD\u03BF","daily_verdict_stopped":"\u03C3\u03C4\u03B1\u03BC\u03AC\u03C4\u03B7\u03C3\u03B5 \u03BD\u03C9\u03C1\u03AF\u03C2","daily_verdict_high":"\u03C0\u03BF\u03BB\u03CD \u03B4\u03C5\u03BD\u03B1\u03C4\u03AE \u03C0\u03AF\u03B5\u03C3\u03B7","daily_pressure_ok":"\u03C0\u03AF\u03B5\u03C3\u03B7 \u03B5\u03BD\u03C4\u03AC\u03BE\u03B5\u03B9","group_charging":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03C6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7\u03C2","config_show_charging":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03BC\u03C0\u03B1\u03C4\u03B1\u03C1\u03AF\u03B1\u03C2 \u03BA\u03B1\u03C4\u03AC \u03C4\u03B7 \u03C6\u03CC\u03C1\u03C4\u03B9\u03C3\u03B7 \u03C4\u03B7\u03C2 \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1\u03C2","config_charging_until":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03AD\u03C9\u03C2 \u03B5\u03C0\u03AF\u03C0\u03B5\u03B4\u03BF \u03BC\u03C0\u03B1\u03C4\u03B1\u03C1\u03AF\u03B1\u03C2","heads_title":"\u039A\u03B5\u03C6\u03B1\u03BB\u03AD\u03C2 \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2: {name}","heads_new":"\u039D\u03AD\u03B1 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2: \u03B1\u03BD\u03AE\u03BA\u03B5\u03B9 \u03C3\u03C4\u03BF \u03AC\u03C4\u03BF\u03BC\u03BF {name};","heads_off_title":"\u039F\u03B9 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AD\u03C2 \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2 \u03B4\u03B5\u03BD \u03BA\u03B1\u03C4\u03B1\u03B3\u03C1\u03AC\u03C6\u03BF\u03BD\u03C4\u03B1\u03B9","heads_off":"\u0395\u03BD\u03B5\u03C1\u03B3\u03BF\u03C0\u03BF\u03B9\u03AE\u03C3\u03C4\u03B5 \u03C4\u03BF \xab\u039A\u03B1\u03C4\u03B1\u03B3\u03C1\u03B1\u03C6\u03AE \u03C4\u03B7\u03C2 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE\u03C2 \u03BA\u03AC\u03B8\u03B5 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1\u03C2\xbb \u03C3\u03C4\u03B9\u03C2 \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AD\u03C2 \u03C4\u03B7\u03C2 \u03B5\u03BD\u03C3\u03C9\u03BC\u03AC\u03C4\u03C9\u03C3\u03B7\u03C2 Philips Sonicare. \u0391\u03BD \u03B7 \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE \u03BB\u03B5\u03AF\u03C0\u03B5\u03B9, \u03B5\u03BD\u03B7\u03BC\u03B5\u03C1\u03CE\u03C3\u03C4\u03B5 \u03C4\u03B7\u03BD \u03B5\u03BD\u03C3\u03C9\u03BC\u03AC\u03C4\u03C9\u03C3\u03B7.","heads_none":"\u0394\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03B1\u03BD\u03C4\u03B9\u03C3\u03C4\u03BF\u03B9\u03C7\u03B9\u03C3\u03C4\u03B5\u03AF \u03B1\u03BA\u03CC\u03BC\u03B1 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2 \u03C3\u03C4\u03BF \u03AC\u03C4\u03BF\u03BC\u03BF {name}.","heads_open":"\u0394\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03B1\u03BD\u03C4\u03B9\u03C3\u03C4\u03BF\u03B9\u03C7\u03B9\u03C3\u03C4\u03B5\u03AF \u03B1\u03BA\u03CC\u03BC\u03B1","heads_add":"\u03A0\u03C1\u03BF\u03C3\u03B8\u03AE\u03BA\u03B7 \u03C3\u03C4\u03BF \u03AC\u03C4\u03BF\u03BC\u03BF {name}","heads_not":"\u0394\u03B5\u03BD \u03B1\u03BD\u03AE\u03BA\u03B5\u03B9 \u03C3\u03C4\u03BF \u03AC\u03C4\u03BF\u03BC\u03BF {name}","heads_remove":"\u0391\u03C6\u03B1\u03AF\u03C1\u03B5\u03C3\u03B7","heads_on_handle":"\u03C3\u03C4\u03B7 \u03BB\u03B1\u03B2\u03AE","heads_off_handle":"\u0394\u03B5\u03BD \u03B5\u03AF\u03BD\u03B1\u03B9 \u03C4\u03BF\u03C0\u03BF\u03B8\u03B5\u03C4\u03B7\u03BC\u03AD\u03BD\u03B7 \u03C3\u03C4\u03B7 \u03BB\u03B1\u03B2\u03AE \u03B1\u03C5\u03C4\u03AE \u03C4\u03B7 \u03C3\u03C4\u03B9\u03B3\u03BC\u03AE","heads_all":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03CC\u03BB\u03C9\u03BD ({n})","heads_fewer":"\u0395\u03BC\u03C6\u03AC\u03BD\u03B9\u03C3\u03B7 \u03BB\u03B9\u03B3\u03CC\u03C4\u03B5\u03C1\u03C9\u03BD","heads_worn":"{n}% \u03C7\u03C1\u03B7\u03C3\u03B9\u03BC\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03BF","heads_fetching":"\u039B\u03AE\u03C8\u03B7 \u03BA\u03B5\u03C6\u03B1\u03BB\u03CE\u03BD \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2: {done} \u03B1\u03C0\u03CC {total} \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2","heads_waiting":"\u0395\u03BA\u03BA\u03C1\u03B5\u03BC\u03B5\u03AF \u03B7 \u03BB\u03AE\u03C8\u03B7 \u03C4\u03B7\u03C2 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE\u03C2 \u03B3\u03B9\u03B1 {n} \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2. \u0395\u03BD\u03B5\u03C1\u03B3\u03BF\u03C0\u03BF\u03B9\u03AE\u03C3\u03C4\u03B5 \u03C4\u03B7\u03BD \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1.","heads_saved":"\u0391\u03C0\u03BF\u03B8\u03B7\u03BA\u03B5\u03CD\u03C4\u03B7\u03BA\u03B5.","heads_undo":"\u0391\u03BD\u03B1\u03AF\u03C1\u03B5\u03C3\u03B7","heads_failed":"\u039A\u03AC\u03C4\u03B9 \u03C0\u03AE\u03B3\u03B5 \u03C3\u03C4\u03C1\u03B1\u03B2\u03AC. \u0394\u03BF\u03BA\u03B9\u03BC\u03AC\u03C3\u03C4\u03B5 \u03BE\u03B1\u03BD\u03AC.","heads_close":"\u039A\u03BB\u03B5\u03AF\u03C3\u03B9\u03BC\u03BF","head_unsure":"\u03A0\u03BF\u03B9\u03B1\u03BD\u03BF\u03CD \u03B5\u03AF\u03BD\u03B1\u03B9 \u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1;","head_unassigned":"\u03B7 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE \u03B4\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03B1\u03BD\u03C4\u03B9\u03C3\u03C4\u03BF\u03B9\u03C7\u03B9\u03C3\u03C4\u03B5\u03AF \u03B1\u03BA\u03CC\u03BC\u03B1","head_pending":"\u03B7 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE \u03B4\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03BB\u03B7\u03C6\u03B8\u03B5\u03AF \u03B1\u03BA\u03CC\u03BC\u03B1","head_unread":"\u03B7 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE \u03B4\u03B5\u03BD \u03B1\u03BD\u03B1\u03B3\u03BD\u03C9\u03C1\u03AF\u03C3\u03C4\u03B7\u03BA\u03B5","legend_unsure":"\u03B7 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE \u03B4\u03B5\u03BD \u03B1\u03BD\u03B1\u03B3\u03BD\u03C9\u03C1\u03AF\u03C3\u03C4\u03B7\u03BA\u03B5 \u03AE \u03B4\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03B1\u03BD\u03C4\u03B9\u03C3\u03C4\u03BF\u03B9\u03C7\u03B9\u03C3\u03C4\u03B5\u03AF \u03B1\u03BA\u03CC\u03BC\u03B1\xb7 \u03B4\u03B5\u03BD \u03C0\u03C1\u03BF\u03C3\u03BC\u03B5\u03C4\u03C1\u03AC\u03C4\u03B1\u03B9","config_person":"\u0386\u03C4\u03BF\u03BC\u03BF (\u03A0\u03C1\u03BF\u03B1\u03B9\u03C1\u03B5\u03C4\u03B9\u03BA\u03CC)","config_person_hint":"\u0395\u03BC\u03C6\u03B1\u03BD\u03AF\u03B6\u03B5\u03B9 \u03BC\u03CC\u03BD\u03BF \u03C4\u03B9\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2 \u03B1\u03C5\u03C4\u03BF\u03CD \u03C4\u03BF\u03C5 \u03B1\u03C4\u03CC\u03BC\u03BF\u03C5, \u03BC\u03B5 \u03B2\u03AC\u03C3\u03B7 \u03C4\u03B7\u03BD \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2. \u039C\u03AF\u03B1 \u03BA\u03AC\u03C1\u03C4\u03B1 \u03B1\u03BD\u03AC \u03AC\u03C4\u03BF\u03BC\u03BF.","config_person_hint_order":"\u0395\u03BC\u03C6\u03B1\u03BD\u03AF\u03B6\u03B5\u03B9 \u03BC\u03CC\u03BD\u03BF \u03C4\u03B9\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2 \u03B1\u03C5\u03C4\u03BF\u03CD \u03C4\u03BF\u03C5 \u03B1\u03C4\u03CC\u03BC\u03BF\u03C5. \u039C\u03AF\u03B1 \u03BA\u03AC\u03C1\u03C4\u03B1 \u03B1\u03BD\u03AC \u03AC\u03C4\u03BF\u03BC\u03BF.","order_title":"\u039A\u03BF\u03B9\u03BD\u03AE \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1","order_note":"\u0399\u03C3\u03C7\u03CD\u03B5\u03B9 \u03B3\u03B9\u03B1 \u03CC\u03BB\u03B5\u03C2 \u03C4\u03B9\u03C2 \u03BA\u03AC\u03C1\u03C4\u03B5\u03C2 \u03B1\u03C5\u03C4\u03AE\u03C2 \u03C4\u03B7\u03C2 \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1\u03C2. \u0397 \u03B1\u03BD\u03C4\u03B9\u03C3\u03C4\u03BF\u03AF\u03C7\u03B9\u03C3\u03B7 \u03B5\u03AF\u03BD\u03B1\u03B9 \u03B5\u03BA\u03C4\u03AF\u03BC\u03B7\u03C3\u03B7.","order_first":"\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03B6\u03B5\u03B9 \u03C0\u03C1\u03CE\u03C4\u03B1","order_next":"\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03B6\u03B5\u03B9 \u03BC\u03B5\u03C4\u03AC","order_up":"\u03A0\u03AC\u03BD\u03C9","order_down":"\u039A\u03AC\u03C4\u03C9","order_add":"\u03A0\u03C1\u03BF\u03C3\u03B8\u03AE\u03BA\u03B7 \u03B1\u03C4\u03CC\u03BC\u03BF\u03C5","order_one":"\u039C\u03CC\u03BD\u03BF \u03BC\u03AF\u03B1 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1 \u2013 \u03C0\u03BF\u03B9\u03B1\u03BD\u03BF\u03CD \u03AE\u03C4\u03B1\u03BD;","order_some":"\u039C\u03CC\u03BD\u03BF {n} \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2 \u2013 \u03C0\u03BF\u03B9\u03B1\u03BD\u03CE\u03BD \u03AE\u03C4\u03B1\u03BD;","order_open":"\u0391\u03C3\u03B1\u03C6\u03AD\u03C2","order_save":"\u0391\u03C0\u03BF\u03B8\u03AE\u03BA\u03B5\u03C5\u03C3\u03B7 \u03B3\u03B9\u03B1 \u03CC\u03BB\u03B5\u03C2 \u03C4\u03B9\u03C2 \u03BA\u03AC\u03C1\u03C4\u03B5\u03C2","order_unsaved":"\u0394\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03B1\u03C0\u03BF\u03B8\u03B7\u03BA\u03B5\u03C5\u03C4\u03B5\u03AF \u03B1\u03BA\u03CC\u03BC\u03B1.","order_two":"\u03A0\u03C1\u03BF\u03C3\u03B8\u03AD\u03C3\u03C4\u03B5 \u03AD\u03BD\u03B1 \u03B4\u03B5\u03CD\u03C4\u03B5\u03C1\u03BF \u03AC\u03C4\u03BF\u03BC\u03BF.","order_half":"\u0395\u03C0\u03B9\u03BB\u03AD\u03BE\u03C4\u03B5 \u03C4\u03CC\u03C3\u03B1 \u03AC\u03C4\u03BF\u03BC\u03B1 \u03CC\u03C3\u03B5\u03C2 \u03AE\u03C4\u03B1\u03BD \u03BF\u03B9 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2, \u03AE \xab\u0391\u03C3\u03B1\u03C6\u03AD\u03C2\xbb.","order_edit":"\u0395\u03BA\u03C4\u03AF\u03BC\u03B7\u03C3\u03B7. \u0391\u03BB\u03BB\u03AC\u03B6\u03B5\u03B9 \u03C3\u03C4\u03BF\u03BD \u03B5\u03C0\u03B5\u03BE\u03B5\u03C1\u03B3\u03B1\u03C3\u03C4\u03AE \u03BA\u03AC\u03C1\u03C4\u03B1\u03C2.","order_admin":"\u039C\u03CC\u03BD\u03BF \u03AD\u03BD\u03B1\u03C2 \u03B4\u03B9\u03B1\u03C7\u03B5\u03B9\u03C1\u03B9\u03C3\u03C4\u03AE\u03C2 \u03BC\u03C0\u03BF\u03C1\u03B5\u03AF \u03BD\u03B1 \u03C4\u03BF \u03B1\u03BB\u03BB\u03AC\u03BE\u03B5\u03B9.","order_unsupported":"\u0391\u03C0\u03B1\u03B9\u03C4\u03B5\u03AF\u03C4\u03B1\u03B9 Home Assistant 2025.12 \u03AE \u03BD\u03B5\u03CC\u03C4\u03B5\u03C1\u03BF.","order_setup":"\u039F\u03C1\u03AF\u03C3\u03C4\u03B5 \u03C0\u03BF\u03B9\u03BF\u03C2 \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03B6\u03B5\u03B9 \u03BA\u03B1\u03B9 \u03C0\u03CC\u03C4\u03B5 \u03C3\u03C4\u03BF\u03BD \u03B5\u03C0\u03B5\u03BE\u03B5\u03C1\u03B3\u03B1\u03C3\u03C4\u03AE \u03BA\u03AC\u03C1\u03C4\u03B1\u03C2, \u03C3\u03C4\u03B7\u03BD \u03B5\u03BD\u03CC\u03C4\u03B7\u03C4\u03B1 \xab\u039A\u03BF\u03B9\u03BD\u03AE \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1\xbb.","order_not_in":"\u03A4\u03BF \u03AC\u03C4\u03BF\u03BC\u03BF {name} \u03B4\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03C0\u03C1\u03BF\u03C3\u03C4\u03B5\u03B8\u03B5\u03AF \u03C3\u03B5 \u03B1\u03C5\u03C4\u03AE \u03C4\u03B7\u03BD \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1. \u03A0\u03C1\u03BF\u03C3\u03B8\u03AD\u03C3\u03C4\u03B5 \u03C4\u03BF \u03C3\u03C4\u03BF\u03BD \u03B5\u03C0\u03B5\u03BE\u03B5\u03C1\u03B3\u03B1\u03C3\u03C4\u03AE \u03BA\u03AC\u03C1\u03C4\u03B1\u03C2, \u03C3\u03C4\u03B7\u03BD \u03B5\u03BD\u03CC\u03C4\u03B7\u03C4\u03B1 \xab\u039A\u03BF\u03B9\u03BD\u03AE \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1\xbb.","order_unset":"\u03B4\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03BF\u03C1\u03B9\u03C3\u03C4\u03B5\u03AF \u03BA\u03AC\u03C4\u03B9 \u03B1\u03BA\u03CC\u03BC\u03B7","order_more":"\u03C0\u03B5\u03C1\u03B9\u03C3\u03C3\u03CC\u03C4\u03B5\u03C1\u03B5\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2 \u03B1\u03C0\u03CC \u03AC\u03C4\u03BF\u03BC\u03B1","order_fewer":"\u03B4\u03B5\u03BD \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03B1\u03BD \u03CC\u03BB\u03BF\u03B9","order_vague":"\u03B3\u03BD\u03C9\u03C3\u03C4\u03AE \u03BC\u03CC\u03BD\u03BF \u03B7 \u03CE\u03C1\u03B1, \u03CC\u03C7\u03B9 \u03C4\u03B1 \u03BB\u03B5\u03C0\u03C4\u03AC","order_tentative":"\u03C0\u03C1\u03BF\u03C3\u03C9\u03C1\u03B9\u03BD\u03CC","order_legend":"\u03B1\u03C3\u03B1\u03C6\u03AD\u03C2, \u03B4\u03B5\u03BD \u03C0\u03C1\u03BF\u03C3\u03BC\u03B5\u03C4\u03C1\u03AC\u03C4\u03B1\u03B9","order_legend_tentative":"\u03C0\u03C1\u03BF\u03C3\u03C9\u03C1\u03B9\u03BD\u03CC","order_by_time":"\u039C\u03B5 \u03B2\u03AC\u03C3\u03B7 \u03C4\u03B7\u03BD \u03CE\u03C1\u03B1","order_by_order":"\u039C\u03B5 \u03B2\u03AC\u03C3\u03B7 \u03C4\u03B7 \u03C3\u03B5\u03B9\u03C1\u03AC","order_by_time_hint":"\u0391\u03BD \u03BF \u03BA\u03B1\u03B8\u03AD\u03BD\u03B1\u03C2 \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03B6\u03B5\u03B9 \u03C3\u03C4\u03B7 \u03B4\u03B9\u03BA\u03AE \u03C4\u03BF\u03C5 \u03CE\u03C1\u03B1. \u039C\u03B9\u03B1 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1 \u03B5\u03BA\u03C4\u03CC\u03C2 \u03B1\u03C5\u03C4\u03CE\u03BD \u03C4\u03C9\u03BD \u03C9\u03C1\u03CE\u03BD \u03BC\u03AD\u03BD\u03B5\u03B9 \u03B1\u03C3\u03B1\u03C6\u03AE\u03C2 (?).","order_by_order_hint":"\u0391\u03BD \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03B6\u03B5\u03C4\u03B5 \u03C0\u03AC\u03BD\u03C4\u03B1 \u03BF \u03AD\u03BD\u03B1\u03C2 \u03BC\u03B5\u03C4\u03AC \u03C4\u03BF\u03BD \u03AC\u03BB\u03BB\u03BF \u03BC\u03B5 \u03C4\u03B7\u03BD \u03AF\u03B4\u03B9\u03B1 \u03C3\u03B5\u03B9\u03C1\u03AC.","order_when_fewer":"\u038C\u03C4\u03B1\u03BD \u03B4\u03B5\u03BD \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03B1\u03BD \u03CC\u03BB\u03BF\u03B9","order_from":"\u03B1\u03C0\u03CC","order_until":"\u03AD\u03C9\u03C2","order_overlap":"\u039F\u03B9 \u03CE\u03C1\u03B5\u03C2 \u03B3\u03B9\u03B1 {name} \u03BA\u03B1\u03B9 {other} \u03B5\u03C0\u03B9\u03BA\u03B1\u03BB\u03CD\u03C0\u03C4\u03BF\u03BD\u03C4\u03B1\u03B9.","order_time_bad":"{name}: \u03C3\u03C5\u03BC\u03C0\u03BB\u03B7\u03C1\u03CE\u03C3\u03C4\u03B5 \u03B1\u03C1\u03C7\u03AE \u03BA\u03B1\u03B9 \u03C4\u03AD\u03BB\u03BF\u03C2, \u03C4\u03BF \u03C0\u03C1\u03C9\u03AF \u03BC\u03B5\u03C4\u03B1\u03BE\u03CD 3:00 \u03BA\u03B1\u03B9 14:00, \u03C4\u03BF \u03B2\u03C1\u03AC\u03B4\u03C5 \u03BC\u03B5\u03C4\u03B1\u03BE\u03CD 14:00 \u03BA\u03B1\u03B9 3:00.","order_time_none":"\u03A3\u03C5\u03BC\u03C0\u03BB\u03B7\u03C1\u03CE\u03C3\u03C4\u03B5 \u03C4\u03BF\u03C5\u03BB\u03AC\u03C7\u03B9\u03C3\u03C4\u03BF\u03BD \u03BC\u03AF\u03B1 \u03CE\u03C1\u03B1 \u03B3\u03B9\u03B1 {name}.","order_outside":"\u03B5\u03BA\u03C4\u03CC\u03C2 \u03C4\u03C9\u03BD \u03BF\u03C1\u03B9\u03C3\u03BC\u03AD\u03BD\u03C9\u03BD \u03C9\u03C1\u03CE\u03BD","order_off":"\u03CC\u03C7\u03B9 \u03BC\u03B5 \u03B1\u03C5\u03C4\u03AE \u03C4\u03B7\u03BD \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1","order_preview":"\u0394\u03BF\u03BA\u03B9\u03BC\u03AE \u03C3\u03C4\u03B9\u03C2 \u03C4\u03B5\u03BB\u03B5\u03C5\u03C4\u03B1\u03AF\u03B5\u03C2 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B5\u03C2","week_streak_title_once":"\u0392\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 \u03BC\u03AF\u03B1 \u03C6\u03BF\u03C1\u03AC \u03C4\u03B7\u03BD \u03B7\u03BC\u03AD\u03C1\u03B1, {n} \u03C3\u03C5\u03BD\u03B5\u03C7\u03CC\u03BC\u03B5\u03BD\u03B5\u03C2 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","week_streak_title_thrice":"\u0392\u03BF\u03CD\u03C1\u03C4\u03C3\u03B9\u03C3\u03BC\u03B1 \u03C4\u03C1\u03B5\u03B9\u03C2 \u03C6\u03BF\u03C1\u03AD\u03C2 \u03C4\u03B7\u03BD \u03B7\u03BC\u03AD\u03C1\u03B1, {n} \u03C3\u03C5\u03BD\u03B5\u03C7\u03CC\u03BC\u03B5\u03BD\u03B5\u03C2 \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2","order_unsaved_hint":"\u0394\u03B5\u03BD \u03AD\u03C7\u03B5\u03B9 \u03B1\u03C0\u03BF\u03B8\u03B7\u03BA\u03B5\u03C5\u03C4\u03B5\u03AF \u03B1\u03BA\u03CC\u03BC\u03B7. \u03A4\u03BF \u03BA\u03BF\u03C5\u03BC\u03C0\u03AF \u03B1\u03C0\u03BF\u03B8\u03AE\u03BA\u03B5\u03C5\u03C3\u03B7\u03C2 \u03C4\u03BF\u03C5 \u03C0\u03B1\u03C1\u03B1\u03B8\u03CD\u03C1\u03BF\u03C5 \u03B4\u03B5\u03BD \u03B1\u03C1\u03BA\u03B5\u03AF, \u03C7\u03C1\u03B7\u03C3\u03B9\u03BC\u03BF\u03C0\u03BF\u03B9\u03AE\u03C3\u03C4\u03B5 \u03C4\u03BF \xab\u0391\u03C0\u03BF\u03B8\u03AE\u03BA\u03B5\u03C5\u03C3\u03B7 \u03B3\u03B9\u03B1 \u03CC\u03BB\u03B5\u03C2 \u03C4\u03B9\u03C2 \u03BA\u03AC\u03C1\u03C4\u03B5\u03C2\xbb.","give_title":"\u0391\u03BB\u03BB\u03B1\u03B3\u03AE \u03B1\u03C4\u03CC\u03BC\u03BF\u03C5","give_auto":"\u0391\u03C5\u03C4\u03CC\u03BC\u03B1\u03C4\u03B1","give_by_hand":"\u03C7\u03B5\u03B9\u03C1\u03BF\u03BA\u03AF\u03BD\u03B7\u03C4\u03B1","give_estimated":"\u03B5\u03BA\u03C4\u03AF\u03BC\u03B7\u03C3\u03B7","gaps_title":"\u0392\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03C4\u03B7\u03BA\u03B5, \u03BC\u03B5 \u03BA\u03B5\u03BD\u03AC","gaps_sides":"\u0388\u03BE\u03C9 {x} \u03B1\u03C0\u03CC 4 \xb7 \u039C\u03AD\u03C3\u03B1 {y} \u03B1\u03C0\u03CC 4","zone_outer":"{zone} \u03AD\u03BE\u03C9","zone_inner":"{zone} \u03BC\u03AD\u03C3\u03B1","zones_short":"\u03A0\u03BF\u03BB\u03CD \u03C3\u03CD\u03BD\u03C4\u03BF\u03BC\u03B1","zones_missed":"\u0394\u03B5\u03BD \u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03AF\u03C3\u03C4\u03B7\u03BA\u03B5","awaiting_title":"\u0397 \u03BF\u03B4\u03BF\u03BD\u03C4\u03CC\u03B2\u03BF\u03C5\u03C1\u03C4\u03C3\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 \u03B5\u03BD\u03B5\u03C1\u03B3\u03AE","awaiting_text":"\u0397 \u03B5\u03C0\u03CC\u03BC\u03B5\u03BD\u03B7 \u03B5\u03BD\u03B7\u03BC\u03AD\u03C1\u03C9\u03C3\u03B7 \u03B8\u03B1 \u03C6\u03AD\u03C1\u03B5\u03B9 \u03C4\u03B7 \u03C3\u03C5\u03BD\u03B5\u03B4\u03C1\u03AF\u03B1","head_title":"\u039A\u03B5\u03C6\u03B1\u03BB\u03AE","head_days_left":"\u0397\u03BC\u03AD\u03C1\u03B5\u03C2 \u03C0\u03BF\u03C5 \u03B1\u03C0\u03BF\u03BC\u03AD\u03BD\u03BF\u03C5\u03BD: {n}","head_since":"\u03B1\u03C0\u03CC {date}","head_new":"\u039D\u03AD\u03B1 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE","head_reset_ask":"\u03A4\u03BF\u03C0\u03BF\u03B8\u03B5\u03C4\u03AE\u03C3\u03B1\u03C4\u03B5 \u03BD\u03AD\u03B1 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE;","head_reset_note":"\u0397 \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B1 \u03B8\u03B1 \u03BC\u03B5\u03C4\u03C1\u03AC \u03BE\u03B1\u03BD\u03AC \u03B1\u03C0\u03CC {n} \u03B7\u03BC\u03AD\u03C1\u03B5\u03C2. \u0394\u03B5\u03BD \u03BC\u03C0\u03BF\u03C1\u03B5\u03AF \u03BD\u03B1 \u03B1\u03BD\u03B1\u03B9\u03C1\u03B5\u03B8\u03B5\u03AF.","head_reset_note_wear":"\u0397 \u03C6\u03B8\u03BF\u03C1\u03AC \u03BE\u03B5\u03BA\u03B9\u03BD\u03AC \u03C4\u03CC\u03C4\u03B5 \u03B1\u03C0\u03CC \u03C4\u03BF \u03BC\u03B7\u03B4\u03AD\u03BD. \u0397 \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1 \u03B1\u03BB\u03BB\u03AC\u03B6\u03B5\u03B9 \u03C3\u03C4\u03B7 \u03C3\u03C5\u03C3\u03BA\u03B5\u03C5\u03AE \u03C4\u03B7\u03C2 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE\u03C2.","head_reset_none":"\u0391\u03C5\u03C4\u03AE \u03B7 \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B1 \u03B4\u03B5\u03BD \u03B1\u03BD\u03B1\u03B3\u03BD\u03C9\u03C1\u03AF\u03B6\u03B5\u03B9 \u03C0\u03CC\u03C4\u03B5 \u03B1\u03BB\u03BB\u03AC\u03B6\u03B5\u03B9 \u03B7 \u03BA\u03B5\u03C6\u03B1\u03BB\u03AE \u03C4\u03B7\u03C2. \u039A\u03B1\u03C4\u03B1\u03C7\u03C9\u03C1\u03AF\u03C3\u03C4\u03B5 \u03B1\u03C0\u03CC \u03C0\u03CC\u03C4\u03B5 \u03C7\u03C1\u03B7\u03C3\u03B9\u03BC\u03BF\u03C0\u03BF\u03B9\u03B5\u03AF\u03C4\u03B1\u03B9 \u03BA\u03B1\u03B9 \u03B7 \u03BA\u03AC\u03C1\u03C4\u03B1 \u03B8\u03B1 \u03B4\u03B5\u03AF\u03C7\u03BD\u03B5\u03B9 \u03C0\u03CC\u03C4\u03B5 \u03C7\u03C1\u03B5\u03B9\u03AC\u03B6\u03B5\u03C4\u03B1\u03B9 \u03BD\u03AD\u03B1.","head_enter_date":"\u039A\u03B1\u03C4\u03B1\u03C7\u03CE\u03C1\u03B9\u03C3\u03B7 \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1\u03C2","head_just_changed":"\u039C\u03CC\u03BB\u03B9\u03C2 \u03AC\u03BB\u03BB\u03B1\u03BE\u03B5","head_reset_yes":"\u039D\u03B1\u03B9, \u03BC\u03B7\u03B4\u03B5\u03BD\u03B9\u03C3\u03BC\u03CC\u03C2","head_reset_cancel":"\u0386\u03BA\u03C5\u03C1\u03BF","head_reset_busy":"\u039C\u03B7\u03B4\u03B5\u03BD\u03B9\u03C3\u03BC\u03CC\u03C2\u2026","head_reset_done":"\u039C\u03B7\u03B4\u03B5\u03BD\u03AF\u03C3\u03C4\u03B7\u03BA\u03B5.","head_reset_failed":"\u0397 \u03B2\u03BF\u03CD\u03C1\u03C4\u03C3\u03B1 \u03B4\u03B5\u03BD \u03B1\u03C0\u03AC\u03BD\u03C4\u03B7\u03C3\u03B5. \u0395\u03BD\u03B5\u03C1\u03B3\u03BF\u03C0\u03BF\u03B9\u03AE\u03C3\u03C4\u03B5 \u03C4\u03B7\u03BD \u03B3\u03B9\u03B1 \u03BB\u03AF\u03B3\u03BF \u03BA\u03B1\u03B9 \u03B4\u03BF\u03BA\u03B9\u03BC\u03AC\u03C3\u03C4\u03B5 \u03BE\u03B1\u03BD\u03AC.","head_reset_retry":"\u0394\u03BF\u03BA\u03B9\u03BC\u03AE \u03BE\u03B1\u03BD\u03AC"}');


var $2e5be7b032d71675$exports = {};
$2e5be7b032d71675$exports = JSON.parse('{"card_description":"Spazzolamento in diretta, riepilogo della sessione e cronologia settimanale per spazzolini elettrici","suggestion_compact":"Compatta","config_view":"Vista","view_card":"Scheda completa","view_tile":"Riquadro","view_week":"Settimana","tile_expand":"Mostra la scheda completa","tile_collapse":"Torna al riquadro","tile_battery_low":"Batteria quasi scarica","tile_head_worn":"Sostituisci la testina","tile_last_seen":"Ultima connessione {time}","conn_via_charger":"Dati in tempo reale tramite la base di ricarica","conn_charger_paired":"Base di ricarica associata","conn_bt_active":"Dati in tempo reale via Bluetooth","conn_bt_reading":"Lettura delle sessioni salvate via Bluetooth","conn_bt_connected":"Bluetooth connesso","conn_bt_charger_active":"Dati in tempo reale via Bluetooth verso la base di ricarica","conn_bt_charger_connected":"Bluetooth connesso alla base di ricarica","conn_bt_near":"Nel raggio d\'azione, non connesso","conn_bt_disconnected":"Nessuna connessione Bluetooth","conn_bridge_online":"Bridge ESP online","conn_bridge_active":"Il bridge ESP trasmette dati in tempo reale","conn_bridge_offline":"Bridge ESP offline","conn_gateway_online":"Gateway MQTT online","conn_gateway_active":"Il gateway MQTT trasmette dati in tempo reale","conn_gateway_offline":"Gateway MQTT offline","conn_device_info":"Informazioni sul dispositivo","chip_battery":"Batteria","chip_pressure":"Pressione","chip_intensity":"Intensit\xe0","chip_mode":"Modalit\xe0","chip_score":"Punteggio","chip_head":"Testina","chip_head_days":"Testina \xb7 giorni","chip_head_time":"Testina \xb7 tempo","chip_battery_time":"Autonomia","chip_head_type":"Tipo di testina","session":"Sessione","complete":"Completato","done_title":"Spazzolamento completato!","recap_source_live":"Sessione seguita fino alla fine","recap_source_history":"Ricostruita dalla cronologia registrata","recap_source_device":"Letta dalla memoria dello spazzolino","recap_source_counted":"Conteggiata da Home Assistant durante lo spazzolamento","recap_source_reading":"Ricavata dai valori rimasti dopo la sessione","done_zones":"Tutte le zone completate","aborted_title":"Spazzolamento interrotto in anticipo","aborted_zones":"{x} zone su {y} completate","smiley_unknown_hint":"Faccina del display sconosciuta: segnalala nella issue #20","verdict_computed":"Calcolato dalla sessione, non mostrato dallo spazzolino","pressure_low":"Bassa","pressure_normal":"Normale","pressure_medium":"Media","pressure_high":"Alta","pressure_button_pressed":"Pulsante premuto","pressure_power_button_pressed":"Pulsante di accensione premuto","intensity_low":"Bassa","intensity_medium":"Media","intensity_high":"Alta","status_idle":"Inattivo","status_running":"In funzione","status_charging":"In carica","charging_full":"Completamente carico","status_selection_menu":"Menu di selezione","status_initializing":"Connessione\u2026","status_syncing":"Sincronizzazione\u2026","sync_progress":"{done} sessioni su {total}","status_unavailable":"Non disponibile","status_unknown":"Sconosciuto","status_off":"Spento","status_standby":"Standby","status_run":"In funzione","status_charge":"In carica","status_shutdown":"Spegnimento","status_post_brushing_statistics":"Riepilogo","status_post_brushing_summary":"Riepilogo","status_session_summary":"Riepilogo","status_setup":"Configurazione","status_sleeping":"In sospensione","status_transport":"Trasporto","status_flight_menu":"Menu di volo","status_charge_forbidden":"Ricarica bloccata","status_final_test":"Test finale","status_pcb_test":"Test della scheda","status_calibration_test":"Test di calibrazione","status_validate":"Verifica","status_background":"In background","zone_upper_right":"In alto a destra","zone_upper_front":"In alto davanti","zone_upper_left":"In alto a sinistra","zone_lower_left":"In basso a sinistra","zone_lower_front":"In basso davanti","zone_lower_right":"In basso a destra","mode_daily_clean":"Pulizia Quotidiana","mode_deep_clean":"Pulizia Profonda","mode_gum_care":"Protezione Gengive","mode_intense":"Pulizia Profonda","mode_massage":"Massaggio","mode_off":"Spento","mode_sensitive":"Denti sensibili","mode_settings":"Impostazioni","mode_super_sensitive":"Super Delicata","mode_tongue_clean":"Nettalingua","mode_tongue_cleaning":"Nettalingua","mode_turbo":"Turbo","mode_whiten":"Sbiancante","mode_whitening":"Sbiancante","mode_gentle_white":"Gentle White","mode_gentle":"Gentle","mode_extra_gentle":"Extra Gentle","mode_smart_adapt":"Smart Adapt","mode_unknown":"Sconosciuta","mode_clean":"Pulizia","mode_white_plus":"White+","mode_white":"White","mode_gum_health":"Salute delle gengive","mode_deep_clean_plus":"Deep Clean+","mode_tongue_care":"Cura della lingua","mode_mode_1":"Modalit\xe0 1","mode_mode_2":"Modalit\xe0 2","mode_mode_3":"Modalit\xe0 3","config_device":"Dispositivo","config_title":"Titolo (facoltativo)","config_subtitle":"Mostra il nome del dispositivo come sottotitolo","config_hold_duration":"Mantieni la sessione terminata per","config_show_verdict":"Mostra la valutazione della sessione","config_device_recap":"Usa i dati salvati dal dispositivo","config_history_recap":"Ricostruisci le sessioni perse dalla cronologia","hold_until_next_session":"Fino alla sessione successiva","completed_just_now":"proprio ora","completed_ago_minutes":"{n} min fa","config_accent_color":"Colore di accento","config_accent_color_ring":"Lascia vuoto per usare il colore dell\'anello dello spazzolino:","config_accent_style":"Mostra colore di accento","accent_style_header":"Tutta l\'intestazione","accent_style_icon":"Anello attorno all\'icona","config_chips_position":"Posizione dei chip","chips_position_top":"Sopra i denti","chips_position_bottom":"In basso","config_tooth_color":"Colore dei denti","config_tooth_colors":"Colori dei denti","color_tooth":"Denti","color_active":"Attivo","color_done":"Completato","config_active_color":"Colore della zona attiva","config_done_color":"Colore della zona completata","config_num_sectors":"Numero di zone","config_sector_order":"Ordine delle zone","config_layout":"Disposizione","config_layout_hint":"Posiziona ogni valore come chip (max 4) o come indicatore d\'angolo. Ogni valore pu\xf2 essere usato una sola volta.","config_layout_chips":"Chip (max 4)","config_layout_chip":"Chip","config_layout_corners":"Indicatori d\'angolo","config_head_display":"Valore della testina","head_display_remaining":"% rimanente","head_display_used":"% usata","head_display_sessions":"Sessioni rimanenti","config_progress_size":"Dimensione della barra di avanzamento","progress_size_slim":"Sottile (predefinita)","progress_size_bold":"Spessa","progress_size_xl":"Extra grande","config_scale":"Scala (grafica, stato e avanzamento)","layout_none":"\u2014 Nessuno \u2014","pos_top_left":"In alto a sinistra","pos_top_right":"In alto a destra","pos_bottom_left":"In basso a sinistra","pos_bottom_right":"In basso a destra","config_show_header":"Mostra l\'intestazione","config_tooth_style":"Stile","tooth_style_teeth":"Anello di denti (predefinito)","tooth_style_none":"Nascosto \u2014 timer grande + barra di avanzamento","group_device":"Dispositivo","group_header":"Intestazione","group_teeth":"Visualizzazione","group_recap":"Riepilogo della sessione","config_show_recap":"Mostra il riepilogo della sessione","group_sectors":"Zone","group_value_display":"Visualizzazione dei valori","config_value_display_hint":"Queste impostazioni hanno effetto solo quando il valore \xe8 visibile, cio\xe8 posizionato come chip o indicatore d\'angolo.","config_sector_mode_device":"Zone indicate dal dispositivo","config_sector_mode_time":"Zone calcolate dalla durata del programma","config_sector_revisit_hint":"Nota: alcune modalit\xe0 ripassano determinate zone (ad es. Sonicare White+ lucida di nuovo i denti anteriori). In queste modalit\xe0, riordinare le zone qui pu\xf2 creare confusione se la zona iniziale dello spazzolino non viene impostata di conseguenza.","config_select_device":"Inserisci l\'ID del dispositivo","device_not_found":"Spazzolino non trovato: seleziona il dispositivo nell\'editor della scheda.","config_reset_all":"Ripristina tutte le opzioni","config_reset_all_confirm":"Ripristinare i valori predefiniti di tutte le opzioni? Il dispositivo selezionato viene mantenuto.","daily_today":"Oggi","day_yesterday":"Ieri","day_prev":"Giorno precedente","day_next":"Giorno successivo","day_back":"Torna a oggi","daily_count":"{n} spazzolamenti su {goal}","day_all_open":"Mostra tutte le sessioni di questo giorno","day_all_count":"{n} sessioni","day_all_count_one":"{n} sessione","daily_not_yet":"Oggi non hai ancora lavato i denti","daily_last":"ultimo spazzolamento {when}","daily_yesterday":"ieri {time}","daily_done":"Completato","daily_stopped":"Interrotto in anticipo","daily_open":"Mostra questa sessione","daily_back":"Torna a oggi","config_idle_view":"A spazzolino inattivo, mostra","config_idle_view_teeth":"Denti","config_idle_view_today":"Sessioni di oggi","week_title":"Ultimi 7 giorni","week_count":"Spazzolamenti: {n}","week_pressure_high":"pressione eccessiva","week_pressure_firm":"pressione un po\' forte","week_pressure_ok":"pressione corretta","week_pressure_unknown":"nessun dato sulla pressione","week_seen_only":"Potrebbe essere incompleto: registrato solo quando nel raggio di portata","week_avg":"\u2300 {t}","week_empty":"Ancora nessun dato di spazzolamento","week_empty_range":"Nessun dato per questi giorni","week_legend_full":"completo","legend_title":"Legenda","legend_status":"Stato","legend_open":"Mostra la legenda","legend_close":"Chiudi la legenda","legend_stopped":"interrotto in anticipo: riempito in base alla durata","legend_touchup":"ritocco entro 5 minuti, conteggiato con la sessione","legend_tap":"Tocca una sessione per i dettagli.","config_show_legend":"Legenda dietro una \u24D8 nelle viste giornaliera e settimanale","week_legend_stopped":"interrotto in anticipo","week_legend_ok":"pressione ok","week_legend_high":"troppo forte","week_legend_firm":"un po\' forte","week_legend_unknown":"nessun valore","config_idle_view_week":"Ultimi 7 giorni","config_daily_sessions":"Sessioni al giorno","config_midday_from":"Met\xe0 giornata dalle","config_midday_until":"Met\xe0 giornata fino alle","config_summary_duration":"Mostra la sessione terminata per","config_merge_touch_ups":"Conteggia un ritocco entro 5 minuti come parte della sessione","summary_like_handle":"20 s (come sul manico)","week_morning":"mattina","week_midday":"met\xe0 giornata","week_evening":"sera","week_place_open":"ancora da fare","week_place_live":"spazzolamento in corso","week_place_missed":"non eseguito","week_place_unknown":"nessun dato","week_goal":"{n} spazzolamenti su {goal}","week_complete":"{n} completi","week_streak":"{n} giorni","week_streak_more":"{n}+ giorni","week_streak_title":"Denti lavati due volte al giorno per {n} giorni di fila","week_legend_missed":"non eseguito","week_no_older":"nessun dato precedente","week_prev":"7 giorni precedenti","week_next":"7 giorni successivi","week_back":"Torna agli ultimi 7 giorni","daily_verdict_full":"completo","daily_verdict_stopped":"interrotto in anticipo","daily_verdict_high":"pressione eccessiva","daily_pressure_ok":"pressione ok","group_charging":"Visualizzazione della ricarica","config_show_charging":"Mostra la batteria mentre lo spazzolino \xe8 in carica","config_charging_until":"Mostra fino a un livello di batteria del","heads_title":"Testine di {name}","heads_new":"Nuova testina: \xe8 di {name}?","heads_off_title":"Le testine non vengono registrate","heads_off":"Attiva \xabRegistra la testina di ogni sessione\xbb nelle opzioni dell\'integrazione Philips Sonicare. Se l\'opzione manca, aggiorna l\'integrazione.","heads_none":"Nessuna testina \xe8 ancora assegnata a {name}.","heads_open":"Non ancora assegnata","heads_add":"Aggiungi a {name}","heads_not":"Non \xe8 di {name}","heads_remove":"Rimuovi","heads_on_handle":"sul manico","heads_off_handle":"Al momento non \xe8 montata sul manico","heads_all":"Mostra tutte ({n})","heads_fewer":"Mostra meno","heads_worn":"{n}% usata","heads_fetching":"Recupero delle testine: {done} sessioni su {total}","heads_waiting":"Testina ancora da recuperare per {n} sessioni. Riattiva lo spazzolino.","heads_saved":"Salvato.","heads_undo":"Annulla","heads_failed":"Qualcosa non ha funzionato. Riprova.","heads_close":"Chiudi","head_unsure":"Di chi \xe8 la sessione?","head_unassigned":"testina non ancora assegnata","head_pending":"testina non ancora recuperata","head_unread":"testina non riconosciuta","legend_unsure":"testina non riconosciuta o non ancora assegnata; non viene conteggiata","config_person":"Persona (facoltativo)","config_person_hint":"Mostra solo le sessioni di questa persona, distinte in base alla testina. Una scheda per persona.","config_person_hint_order":"Mostra solo le sessioni di questa persona. Una scheda per persona.","order_title":"Spazzolino condiviso","order_note":"Vale per tutte le schede di questo spazzolino. L\'assegnazione \xe8 una stima.","order_first":"inizia","order_next":"poi","order_up":"Su","order_down":"Gi\xf9","order_add":"Aggiungi persona","order_one":"Solo una sessione: di chi era?","order_some":"Solo {n} sessioni: di chi erano?","order_open":"Non chiaro","order_save":"Salva per tutte le schede","order_unsaved":"Non ancora salvato.","order_two":"Aggiungi una seconda persona.","order_half":"Scegli tante persone quante sono state le sessioni, oppure \xabNon chiaro\xbb.","order_edit":"\xc8 una stima. Si pu\xf2 modificare nell\'editor della scheda.","order_admin":"Solo un amministratore pu\xf2 modificarlo.","order_unsupported":"Richiede Home Assistant 2025.12 o successivo.","order_setup":"Indica chi si lava i denti e quando nell\'editor della scheda, in \xabSpazzolino condiviso\xbb.","order_not_in":"{name} non \xe8 tra le persone di questo spazzolino. Aggiungi la persona nell\'editor della scheda, in \xabSpazzolino condiviso\xbb.","order_unset":"ancora nulla di impostato","order_more":"pi\xf9 sessioni che persone","order_fewer":"non tutti si sono lavati i denti","order_vague":"nota solo l\'ora, non i minuti","order_tentative":"provvisorio","order_legend":"non chiaro, non viene conteggiato","order_legend_tentative":"provvisorio","order_by_time":"Per orario","order_by_order":"Per ordine","order_by_time_hint":"Se ognuno si lava i denti al proprio orario. Una sessione fuori da questi orari resta non chiara (?).","order_by_order_hint":"Se vi lavate i denti sempre uno dopo l\'altro nello stesso ordine.","order_when_fewer":"Quando non tutti si sono lavati i denti","order_from":"dalle","order_until":"alle","order_overlap":"Gli orari di {name} e {other} si sovrappongono.","order_time_bad":"{name}: indica inizio e fine, la mattina tra le 3:00 e le 14:00, la sera tra le 14:00 e le 3:00.","order_time_none":"Indica almeno un orario per {name}.","order_outside":"fuori dagli orari impostati","order_off":"non con questo spazzolino","order_preview":"Prova sulle ultime sessioni","week_streak_title_once":"Denti lavati una volta al giorno per {n} giorni di fila","week_streak_title_thrice":"Denti lavati tre volte al giorno per {n} giorni di fila","order_unsaved_hint":"Non ancora salvato. Il pulsante di salvataggio della finestra non basta, usa \xabSalva per tutte le schede\xbb.","give_title":"Cambia persona","give_auto":"Automatico","give_by_hand":"a mano","give_estimated":"stimato","gaps_title":"Spazzolato, con lacune","gaps_sides":"Esterno {x} su 4 \xb7 Interno {y} su 4","zone_outer":"{zone} esterno","zone_inner":"{zone} interno","zones_short":"Troppo breve","zones_missed":"Non spazzolato","awaiting_title":"Lo spazzolino \xe8 attivo","awaiting_text":"Il prossimo aggiornamento porter\xe0 la sessione","head_title":"Testina","head_days_left":"Giorni rimanenti: {n}","head_since":"dal {date}","head_new":"Nuova testina","head_reset_ask":"Hai montato una nuova testina?","head_reset_note":"Lo spazzolino riparte da {n} giorni. Non si pu\xf2 annullare.","head_reset_note_wear":"L\'usura riparte quindi da zero. La data si pu\xf2 modificare nel dispositivo della testina.","head_reset_none":"Questo spazzolino non rileva quando la testina viene sostituita. Indica da quando \xe8 in uso e la scheda mostrer\xe0 quando ne serve una nuova.","head_enter_date":"Inserisci data","head_just_changed":"Appena sostituita","head_reset_yes":"S\xec, azzera","head_reset_cancel":"Annulla","head_reset_busy":"Azzeramento\u2026","head_reset_done":"Azzerato.","head_reset_failed":"Lo spazzolino non ha risposto. Accendilo un momento e riprova.","head_reset_retry":"Riprova"}');


const $d8078e452c66bdbe$var$LOCALES = {
    en: (/*@__PURE__*/$parcel$interopDefault($76eee68ef692a3c3$exports)),
    de: (/*@__PURE__*/$parcel$interopDefault($238d401f28c1db46$exports)),
    nl: (/*@__PURE__*/$parcel$interopDefault($450b7740649a7c34$exports)),
    ru: (/*@__PURE__*/$parcel$interopDefault($23fa3c3f63e48c30$exports)),
    da: (/*@__PURE__*/$parcel$interopDefault($eab4c30116570dd8$exports)),
    sl: (/*@__PURE__*/$parcel$interopDefault($a5b51f5cad334ccc$exports)),
    es: (/*@__PURE__*/$parcel$interopDefault($bcaf38c2dcdf5b88$exports)),
    zh: (/*@__PURE__*/$parcel$interopDefault($b5d808ee416d503e$exports)),
    ja: (/*@__PURE__*/$parcel$interopDefault($2a5dd3ce63a7090d$exports)),
    bg: (/*@__PURE__*/$parcel$interopDefault($9b6985e9e04fd49b$exports)),
    el: (/*@__PURE__*/$parcel$interopDefault($df8c60459ea53fda$exports)),
    it: (/*@__PURE__*/$parcel$interopDefault($2e5be7b032d71675$exports))
};
// Home Assistant reports Simplified Chinese as `zh-Hans`.
const $d8078e452c66bdbe$var$ALIASES = {
    'zh-Hans': 'zh'
};
function $d8078e452c66bdbe$var$localeFor(hass) {
    const lang = hass?.language || 'en';
    return $d8078e452c66bdbe$var$LOCALES[lang] || $d8078e452c66bdbe$var$LOCALES[$d8078e452c66bdbe$var$ALIASES[lang]] || $d8078e452c66bdbe$var$LOCALES.en;
}
function $d8078e452c66bdbe$export$22dd5c8a9b99170d(hass) {
    return $d8078e452c66bdbe$var$localeFor(hass) === $d8078e452c66bdbe$var$LOCALES.en;
}
function $d8078e452c66bdbe$export$625550452a3fa3ec(hass, key) {
    const locale = $d8078e452c66bdbe$var$localeFor(hass);
    return locale[key] || $d8078e452c66bdbe$var$LOCALES.en[key] || key;
}


// When the charging screen takes the place of the teeth or the day views.
/** The level, in percent, up to which it shows when nothing is configured. */ const $8fe00a792f4b12e4$export$a3b171aefc927ffa = 80;
function $8fe00a792f4b12e4$export$58eae6c602bc5c6b(config) {
    const value = config?.charging_until;
    if (value === undefined || value === null || value === '') return $8fe00a792f4b12e4$export$a3b171aefc927ffa;
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : $8fe00a792f4b12e4$export$a3b171aefc927ffa;
}


// The views next to the full card (view), and for the one-row tile which of the many things the card knows is
// said in its single line. Pure rules, so they can be tested without a card.
/** Below this the battery is worth the line. */ const $630245dc668f4c49$export$f160568e52030c96 = 15;
const $630245dc668f4c49$export$44a496aa6a7b3d23 = 95;
const $630245dc668f4c49$export$72012fdb1abc07d9 = 172800000;
const $630245dc668f4c49$export$907cba49d0ea92df = (config)=>config?.view === 'tile';
const $630245dc668f4c49$export$c3f9e5a872ef8e7b = (config)=>config?.view === 'week';
const $630245dc668f4c49$export$c21ba66af1d28e58 = (config)=>config?.view === 'today';
const $630245dc668f4c49$export$7efb8927938c14b0 = (config)=>$630245dc668f4c49$export$c3f9e5a872ef8e7b(config) || $630245dc668f4c49$export$c21ba66af1d28e58(config);
function $630245dc668f4c49$export$380609c8beb458fd({ charging: charging, battery: battery, headWear: headWear, headDays: headDays, seenAt: seenAt, now: now }) {
    if (charging) return 'charging';
    if (Number.isFinite(battery) && battery <= $630245dc668f4c49$export$f160568e52030c96) return 'battery';
    if (headWear !== null && headWear !== undefined ? headWear >= $630245dc668f4c49$export$44a496aa6a7b3d23 : headDays !== null && headDays !== undefined && headDays <= 0) return 'head';
    if (Number.isFinite(seenAt) && now - seenAt > $630245dc668f4c49$export$72012fdb1abc07d9) return 'silent';
    return null;
}
// Dialogs open over the page, not in the card: a click in one is not a click
// next to the tile.
const $630245dc668f4c49$var$inDialog = (node)=>/dialog/.test(node.localName || '') || node.getAttribute?.('role') === 'dialog';
const $630245dc668f4c49$export$8f2718da23b49248 = (card, ev)=>{
    const path = ev.composedPath();
    return !path.includes(card) && !path.some($630245dc668f4c49$var$inDialog);
};


// How Home Assistant wants dates and times written.
//
// The clock is a profile setting, not a property of the language: somebody
// can read a German dashboard and still want half past eight written as
// 8:30 PM. `toLocaleString(language)` cannot see that setting, so a card
// that formats by language alone answers the question nobody asked - and
// gets it wrong for whoever changed it.
//
// These follow what the frontend does with `hass.locale`, so a timestamp
// the card writes matches the ones sitting beside it on the dashboard.
/**
 * Whether times should be written on a twelve-hour clock.
 *
 * The profile stores four values: the two explicit choices arrive as '12'
 * and '24', while 'language' and 'system' defer - to the chosen language or
 * to the browser's own. A locale without the setting is read as 'language',
 * which is what every hass looked like before the profile had the option.
 *
 * Deferring is answered by asking Intl which clock that locale resolves to,
 * rather than by formatting a late hour and reading the answer back out of
 * the string: the tests run with a mocked Date, and a rule that depends on
 * one would quietly answer about the wrong moment.
 */ function $c32e617c3becedab$export$98b044737b007ca6(locale) {
    const format = locale?.time_format ?? 'language';
    if (format === '12') return true;
    if (format === '24') return false;
    const language = format === 'system' ? undefined : locale?.language;
    try {
        const cycle = new Intl.DateTimeFormat(language, {
            hour: 'numeric'
        }).resolvedOptions().hourCycle;
        return cycle === 'h11' || cycle === 'h12';
    } catch  {
        return false;
    }
}
/** The language tag to format in, or undefined to leave it to the browser. */ function $c32e617c3becedab$var$tag(hass) {
    return hass?.locale?.language || hass?.language || undefined;
}
function $c32e617c3becedab$export$8b492ed8828f789c(hass, timestampMs) {
    const ampm = $c32e617c3becedab$export$98b044737b007ca6(hass?.locale);
    try {
        return new Date(timestampMs).toLocaleString($c32e617c3becedab$var$tag(hass), {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: ampm ? 'numeric' : '2-digit',
            minute: '2-digit',
            hourCycle: ampm ? 'h12' : 'h23'
        });
    } catch  {
        return new Date(timestampMs).toLocaleString();
    }
}
function $c32e617c3becedab$export$88b8a145aada0103(hass, timestampMs) {
    const ampm = $c32e617c3becedab$export$98b044737b007ca6(hass?.locale);
    try {
        return new Date(timestampMs).toLocaleTimeString($c32e617c3becedab$var$tag(hass), {
            hour: ampm ? 'numeric' : '2-digit',
            minute: '2-digit',
            hourCycle: ampm ? 'h12' : 'h23'
        });
    } catch  {
        return new Date(timestampMs).toLocaleTimeString();
    }
}
function $c32e617c3becedab$export$407180b957f39d7e(hass, timestampMs) {
    try {
        return new Date(timestampMs).toLocaleDateString($c32e617c3becedab$var$tag(hass), {
            weekday: 'short'
        });
    } catch  {
        return new Date(timestampMs).toLocaleDateString(undefined, {
            weekday: 'short'
        });
    }
}
function $c32e617c3becedab$export$6fc082e5cc44c8b5(hass, timestampMs, now = Date.now()) {
    const date = new Date(timestampMs);
    if (now - timestampMs < 25920000000) return $c32e617c3becedab$export$c4e890008b690b8d(hass, timestampMs);
    const style = {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    };
    try {
        return date.toLocaleDateString($c32e617c3becedab$var$tag(hass), style);
    } catch  {
        return date.toLocaleDateString(undefined, style);
    }
}
function $c32e617c3becedab$export$c4e890008b690b8d(hass, timestampMs) {
    try {
        return new Date(timestampMs).toLocaleDateString($c32e617c3becedab$var$tag(hass), {
            day: 'numeric',
            month: 'short'
        });
    } catch  {
        return new Date(timestampMs).toLocaleDateString(undefined, {
            day: 'numeric',
            month: 'short'
        });
    }
}
// The profile's number format, as the frontend resolves it: the explicit
// choices stand for a locale that writes numbers that way, 'none' is a plain
// decimal point, 'system' leaves it to the browser, and 'language' (or a
// missing setting) follows the chosen language.
const $c32e617c3becedab$var$NUMBER_FORMAT_LOCALES = {
    comma_decimal: [
        'en-US',
        'en'
    ],
    decimal_comma: [
        'de',
        'es',
        'it'
    ],
    space_comma: [
        'fr',
        'sv',
        'cs'
    ],
    quote_decimal: [
        'de-CH'
    ],
    none: [
        'en-US'
    ]
};
function $c32e617c3becedab$var$numberTag(hass) {
    const format = hass?.locale?.number_format ?? 'language';
    if (format === 'system') return undefined;
    return $c32e617c3becedab$var$NUMBER_FORMAT_LOCALES[format] ?? $c32e617c3becedab$var$tag(hass);
}
function $c32e617c3becedab$export$845857f28dc08744(hass, value, digits) {
    const options = {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
        useGrouping: hass?.locale?.number_format !== 'none'
    };
    try {
        return new Intl.NumberFormat($c32e617c3becedab$var$numberTag(hass), options).format(value);
    } catch  {
        return value.toFixed(digits);
    }
}
function $c32e617c3becedab$export$a8859a12c9f593b4(hass, at, now = Date.now()) {
    const days = Math.max(1, Math.floor((now - at) / 86400000));
    try {
        return new Intl.RelativeTimeFormat($c32e617c3becedab$var$tag(hass)).format(-days, 'day');
    } catch  {
        return new Intl.RelativeTimeFormat('en').format(-days, 'day');
    }
}


// The sessions of a day, as the idle card shows them.
//
// Everything here works on plain data - recorder rows in, a list of sessions
// out - so that the recap and the daily view read history the same way and
// can be tested without a card around them.
// The completion latch, as a plain state transition.
//
// Neither integration keeps reporting a session once it is over: Oral-B
// freezes its last advertised values and then wipes them, Sonicare powers
// itself off. So a finished session has to be held by the card rather than
// read back from the handle, and issues #4, #5, #11 and #18 all landed here.
//
// This used to live inside render(), mutating nine fields as a side effect of
// drawing. Pulled out, it is a function of the previous state and what the
// device currently reports - which is what it always was, only now it can be
// tested by feeding it states instead of by replaying a session through a
// whole card.
//
// It stays pure on purpose. The two things it cannot do itself - forgetting a
// dismissal and asking the recorder - are reported back as flags for the
// caller to act on.
const $b973a26f761c9c78$export$918b2e620e4fca36 = 120; // 2 minutes target
const $b973a26f761c9c78$export$2a3bc4b7d268e4d6 = 10;
const $b973a26f761c9c78$export$b33b06990e544847 = 0.9;
// Readings that are not a face at all: the display asleep, and Home
// Assistant's own placeholders for a reading it does not have. Latched, the
// last two would put a "please report this face" badge on screen for what is
// plumbing, not data.
//
// `standard` is deliberately NOT here. It reads like a resting value and was
// taken for one, but it is the bottom rung of the scale - the frown a handle
// shows after a session barely begun, climbing from there with the brushing
// time. Measured on two handles: it appears in the second a session ends,
// holds the ~30 s the display stays lit and then sleeps to `off`, exactly as
// every other result face does.
//
// Known cost of reading it: a face sensor refreshed only over a connection
// can come to rest on it, and a resting frown latched onto a later session
// would condemn one nobody has finished. That exposure is not particular to
// this value - a resting `special_5` would praise the same session - so it is
// carried here rather than paid for with a rule for one face.
const $b973a26f761c9c78$var$NON_VERDICT_FACES = new Set([
    'off',
    'unknown',
    'unavailable'
]);
function $b973a26f761c9c78$export$efabde77493fd6f1(face) {
    return !!face && !$b973a26f761c9c78$var$NON_VERDICT_FACES.has(face);
}
function $b973a26f761c9c78$export$45f28d9c2b1af70() {
    return {
        peakDuration: 0,
        completed: false,
        completedDuration: 0,
        completedAt: 0,
        completedIsFull: false,
        wasActiveSession: false,
        sessionRoutineLength: 0,
        // The pacing of the routine this session is running, one entry per
        // step. Latched for the same reason as its length: a recap is read
        // after the fact, and by then the handle may be set to another mode
        // whose steps are neither as many nor as long.
        sessionStepSeconds: null,
        holdDismissed: false,
        stashedRecap: null,
        face: null,
        completedFace: null,
        completedScore: null,
        completedFromStash: false,
        // Seconds of the recapped session brushed too hard, where the record
        // says so. Only ever arrives with a recap rebuilt from such a record,
        // so it is null wherever one is established by another route - not
        // knowing is its own answer, and a different one from none.
        completedPressure: null,
        // The routine the recapped session was running, where the recap knows
        // it. The live reading is no substitute: by the time a recap is on
        // screen the handle may have been switched to another routine, or
        // report none at all.
        completedTarget: 0,
        completedStepSeconds: null,
        // Which route established the recap on screen: the latch watching a
        // session end (null), a rebuild from history, or the handle's own
        // record. Part of the latch state rather than the card's own, so it
        // is dropped and restored with the recap it describes.
        completedSource: null,
        // The session the handle had most recently filed when this one
        // started - the mark against which a record arriving later is judged
        // to belong to the session just watched. Handles number their
        // sessions in order, so a higher number is a later session and needs
        // no clock to say so. Null where the session was not seen starting.
        baselineSessionId: null
    };
}
function $b973a26f761c9c78$export$912b1850c5c72a40(prev, { active: active, duration: duration, routineLength: routineLength, now: now, holdCompleted: holdCompleted, hasRoutineEntity: hasRoutineEntity = false, hasDurationEntity: hasDurationEntity = false, durationLastChanged: durationLastChanged = null, displayFace: displayFace = null, displayScore: displayScore = null, faceWindow: faceWindow = false, stepSeconds: stepSeconds = null }) {
    const state = {
        ...prev
    };
    let sessionStarted = false;
    let needsRecap = false;
    if (active) {
        if (!prev.wasActiveSession) {
            // A new session began. Stash whatever recap is on screen: a real
            // session replaces it, a seconds-long button fumble puts it back.
            sessionStarted = true;
            state.stashedRecap = prev.completed ? {
                duration: prev.completedDuration,
                at: prev.completedAt,
                full: prev.completedIsFull,
                face: prev.completedFace,
                score: prev.completedScore,
                pressure: prev.completedPressure,
                target: prev.completedTarget,
                steps: prev.completedStepSeconds,
                source: prev.completedSource
            } : null;
            state.peakDuration = 0;
            state.completed = false;
            state.completedAt = 0;
            state.holdDismissed = false;
            state.sessionRoutineLength = 0;
            state.sessionStepSeconds = null;
            state.face = null;
            state.completedFromStash = false;
        }
        state.peakDuration = Math.max(state.peakDuration, duration);
        if (routineLength > 0) // Snapshot the routine governing THIS session: by the time it ends
        // the routine_length sensor may already read unavailable.
        state.sessionRoutineLength = routineLength;
        if (Array.isArray(stepSeconds) && stepSeconds.length) // Same snapshot, for how the routine paces itself. Kept beside
        // the length rather than derived from it, because the number of
        // steps is the mode's business and not the clock's.
        state.sessionStepSeconds = stepSeconds;
    } else if (prev.wasActiveSession) {
        // The session just ended. Full and aborted runs both get a recap,
        // worded differently; a fumble below the floor restores the stash.
        const endTarget = (state.sessionRoutineLength || $b973a26f761c9c78$export$918b2e620e4fca36) * $b973a26f761c9c78$export$b33b06990e544847;
        if (holdCompleted && state.peakDuration >= $b973a26f761c9c78$export$2a3bc4b7d268e4d6) {
            state.completed = true;
            state.completedIsFull = state.peakDuration >= endTarget;
            state.completedDuration = state.peakDuration;
            state.completedAt = now;
            state.completedFromStash = false;
            // This session was watched, not read: whatever the last recap
            // knew about the routine and the pressure was the last one's.
            // Watching says nothing about pressure, so it is unknown until a
            // record says otherwise - not zero, which would read as none.
            state.completedSource = null;
            state.completedPressure = null;
            state.completedTarget = state.sessionRoutineLength;
            state.completedStepSeconds = state.sessionStepSeconds;
        } else if (holdCompleted && state.stashedRecap) {
            state.completed = true;
            state.completedIsFull = state.stashedRecap.full;
            state.completedDuration = state.stashedRecap.duration;
            state.completedAt = state.stashedRecap.at;
            state.face = state.stashedRecap.face;
            // The restored session's own score, not the sensor's: the fumble
            // that was just discarded has already overwritten the sensor.
            state.completedScore = state.stashedRecap.score ?? null;
            state.completedPressure = state.stashedRecap.pressure ?? null;
            state.completedTarget = state.stashedRecap.target ?? 0;
            state.completedStepSeconds = state.stashedRecap.steps ?? null;
            state.completedSource = state.stashedRecap.source ?? null;
            state.completedFromStash = true;
        } else {
            state.completed = false;
            state.completedIsFull = false;
            state.completedDuration = 0;
            state.completedAt = 0;
            state.face = null;
            state.completedPressure = null;
            state.completedTarget = 0;
            state.completedStepSeconds = null;
            state.completedSource = null;
            state.completedFromStash = false;
        }
        state.peakDuration = 0;
        state.stashedRecap = null;
    } else if (holdCompleted && !state.holdDismissed && (!hasRoutineEntity || routineLength > 0) && duration >= $b973a26f761c9c78$export$2a3bc4b7d268e4d6) {
        // Issue #5: derive the recap from the current state alone. The frozen
        // post-session values still describe the last session even if the card
        // never saw it end - dashboard closed while brushing, or reloaded
        // afterwards. Skipped while an existing routine_length sensor is
        // unreadable, so an aborted long routine cannot slip past the shorter
        // default target.
        //
        // Issue #11: a reading that differs from the adopted duration is a
        // newer session, or a late tail sample of one - the timer keeps ticking
        // for a few seconds after the end - so its timestamp and value are
        // adopted, downwards too.
        if (!state.completed || duration !== state.completedDuration) {
            state.completedAt = Date.parse(durationLastChanged) || now;
            state.completedDuration = duration;
            // Not watched: worked out from readings the handle left standing
            // after the session, which is a different thing to have seen it
            // happen and has to say so - this branch runs when the card was
            // closed while somebody brushed, or reloaded afterwards.
            //
            // Set only where the session is established here. This branch
            // runs on every render once a recap is up, and a session the
            // card did watch end would otherwise be relabelled a moment
            // later by the reading that outlived it.
            state.completedSource = 'reading';
            state.completedPressure = null;
            state.completedTarget = 0;
        }
        state.completed = true;
        state.completedFromStash = false;
        // Not cleared here: the mark belongs to the session that just ended,
        // and this is the moment a record of it is about to be waited for.
        // It is set when a session starts and dropped with the recap.
        // The routine the recap knows goes before the live one, which may
        // have been switched since.
        state.completedIsFull = duration >= (state.completedTarget || routineLength || $b973a26f761c9c78$export$918b2e620e4fca36) * $b973a26f761c9c78$export$b33b06990e544847;
    } else if (holdCompleted && !state.holdDismissed && !state.completed && hasDurationEntity) // Issue #11: Oral-B wipes the reported values seconds after powering
    // off, and an aborted run can leave a frozen below-target one, so the
    // current state often proves nothing. The last session is rebuilt from
    // recorder history instead.
    //
    // Issue #18: deliberately no routine_length gate. The query resolves
    // the target from history and declines the recap itself if neither
    // source can name one, so an integration whose sensors go unavailable
    // on disconnect still gets its session back.
    needsRecap = true;
    // The result face is not shown while the motor runs: the brush switches to
    // a summary state first, and that state is not `active`. So the latch keeps
    // adopting a face for as long as the caller holds the window open, and
    // completedFace fills in a beat after the recap appears rather than at the
    // transition. `off` is the display asleep, never a verdict — and `unknown`
    // and `unavailable` are Home Assistant placeholders, not values the handle
    // showed: latched, they would put a "please report this face" badge on
    // screen for what is plumbing, not data.
    //
    // `standard` is adopted like any other face. It is the bottom of the
    // scale, not the everyday face an earlier reading of this file assumed -
    // see the note beside NON_VERDICT_FACES, including what that costs.
    if (faceWindow && $b973a26f761c9c78$export$efabde77493fd6f1(displayFace)) state.face = displayFace;
    state.completedFace = state.completed ? state.face : null;
    // The score arrives with the switch-off itself rather than after a summary
    // state, so it needs no window of its own - but it can still land a render
    // late. Adopting it for as long as the recap is held covers that, and
    // cannot stray into the next session: starting one clears the recap first.
    // Xiaomi is the only integration that reports one, and only at the end of
    // a session; between sessions the sensor keeps the last value, which is
    // exactly what makes it safe to read here. Except for a recap restored
    // from the stash: the discarded fumble has already written its own score
    // to the sensor, so the restored session keeps the score it was stashed
    // with instead.
    if (state.completed && !active && !state.completedFromStash && displayScore !== null && displayScore !== '') state.completedScore = displayScore;
    else if (!state.completed) state.completedScore = null;
    state.wasActiveSession = active;
    return {
        state: state,
        sessionStarted: sessionStarted,
        needsRecap: needsRecap
    };
}


const $f6f75536ca790a95$var$rowTime = (row)=>row.lu !== undefined ? row.lu * 1000 : Date.parse(row.last_updated) || 0;
const $f6f75536ca790a95$var$rowValue = (row)=>parseFloat(row.s !== undefined ? row.s : row.state);
const $f6f75536ca790a95$export$d9cdc2de04772d23 = 900;
// How close to the end of a run the integration writes how long it was.
const $f6f75536ca790a95$var$RESULT_MS = 5000;
function $f6f75536ca790a95$export$3213e93ad6eb8de0(rows, minDuration, { windowStart: windowStart = null, gapS: gapS = 0, durationAt: durationAt = null } = {}) {
    const runs = [];
    let since = null;
    let known = false;
    let before = null;
    for (const row of rows || []){
        const state = row.s !== undefined ? row.s : row.state;
        const ts = $f6f75536ca790a95$var$rowTime(row);
        if (state === 'on') // Still on from a run whose end was missed: this is the next one.
        {
            if (since === null || ts - since > $f6f75536ca790a95$export$d9cdc2de04772d23 * 1000) {
                since = ts;
                // Already on as the window opens: when it began is not known.
                known = windowStart === null || ts > windowStart;
            }
        } else if (state === 'off') {
            const seconds = (ts - since) / 1000;
            // Straight after unavailable it is Home Assistant starting, not the
            // motor stopping: when that was is not known.
            if (since !== null && known && before !== 'unavailable' && seconds <= $f6f75536ca790a95$export$d9cdc2de04772d23) {
                const figure = durationAt ? durationAt(ts) : NaN;
                const told = figure > 0 && figure <= $f6f75536ca790a95$export$d9cdc2de04772d23 ? figure : null;
                const last = runs[runs.length - 1];
                // The integration measures the gap from the start it worked
                // out, which is before the switch came on by what its figure
                // holds beyond both runs.
                const lead = last && told ? Math.max(0, told - seconds - last.duration) : 0;
                if (last && (since - last.endedAt) / 1000 - lead <= gapS) {
                    last.duration = told >= last.duration ? told : last.duration + seconds;
                    last.endedAt = ts;
                } else runs.push({
                    duration: told ?? seconds,
                    endedAt: ts
                });
            }
            since = null;
        }
        // Unavailable says nothing about the motor: it ends no run.
        before = state;
    }
    return runs.map((run)=>({
            ...run,
            duration: Math.round(run.duration)
        })).filter((s)=>s.duration >= minDuration);
}
function $f6f75536ca790a95$export$1ed2eff76928a769(rows, endedAt) {
    const row = (rows || []).filter((r)=>Math.abs($f6f75536ca790a95$var$rowTime(r) - endedAt) <= $f6f75536ca790a95$var$RESULT_MS).at(-1);
    return row ? $f6f75536ca790a95$var$rowValue(row) : NaN;
}
function $f6f75536ca790a95$export$4ec8d42e9cb276c4(row) {
    const ms = row ? $f6f75536ca790a95$var$rowTime(row) : 0;
    return ms > 0 ? ms : null;
}
/**
 * Every session in a run of duration readings, oldest first.
 *
 * rows: chronological history states; WS compressed keys are s/lu (state /
 * last_updated epoch seconds), REST-style objects use state/last_updated.
 * A session is a "mountain": a rise out of zero, or a fall while still
 * positive (two sessions without an observed wipe in between), starts a new
 * one; its peak is the duration, and the moment of the peak is when it ended.
 * Mountains below minDuration are button fumbles and are left out.
 *
 * windowStart (ms), when the rows are a recorder window from that moment:
 * rows up to it are the state the window opened with, not a session.
 */ // How soon a late reading is overtaken again by the one it fell behind.
const $f6f75536ca790a95$var$ECHO_MS = 5000;
/** Whether readings[i], below `prev`, is back at `prev` within ECHO_MS. */ function $f6f75536ca790a95$var$isEcho(readings, i, prev) {
    for(let j = i + 1; j < readings.length && readings[j].ts - readings[i].ts <= $f6f75536ca790a95$var$ECHO_MS; j++){
        if (readings[j].v >= prev) return true;
    }
    return false;
}
// How far a run counted on between two readings can be taken back by the next;
// a larger fall is always read as a run started again.
const $f6f75536ca790a95$var$CORRECTION_S = 5;
// Leeway between a reading's timestamp and the counter value it carries.
const $f6f75536ca790a95$var$READING_SLACK_MS = 2000;
/**
 * Whether a fall from the reading at prevTs to v at ts is too quick for a new
 * run: one standing at v seconds must have started v seconds before ts, so
 * after the last reading of the old one.
 */ function $f6f75536ca790a95$var$tooSoonForNewRun(v, ts, prevTs) {
    return ts - prevTs + $f6f75536ca790a95$var$READING_SLACK_MS < v * 1000;
}
/** Whether readings[i], a 0, is back at exactly `prev` within ECHO_MS. */ function $f6f75536ca790a95$var$isRestored(readings, i, prev) {
    for(let j = i + 1; j < readings.length && readings[j].ts - readings[i].ts <= $f6f75536ca790a95$var$ECHO_MS; j++){
        if (readings[j].v === prev) return true;
        if (readings[j].v > 0) return false;
    }
    return false;
}
function $f6f75536ca790a95$export$fc142cbe2d77da88(rows, minDuration, windowStart = null) {
    const sessions = [];
    let peak = 0;
    let peakTs = 0;
    // The run's highest reading, a correction left aside: whether it was
    // long enough to count is not undone by the handle taking 2 s back.
    let top = 0;
    let prev = 0;
    let prevTs = 0;
    const readings = (rows || []).map((row)=>({
            v: $f6f75536ca790a95$var$rowValue(row),
            ts: $f6f75536ca790a95$var$rowTime(row)
        })).filter((r)=>Number.isFinite(r.v));
    for (const [i, { v: v, ts: ts }] of readings.entries()){
        // The recorder opens a window with the state in force at its start,
        // stamped with the start: a reading left standing from the last
        // session, not a new one. It only sets where the run begins, and the
        // same value written again later is no new peak.
        if (windowStart !== null && ts <= windowStart) {
            peak = v;
            peakTs = ts;
            prev = v;
            prevTs = ts;
            continue;
        }
        // The counter only counts up within a run, but a reading can arrive
        // late: an Oral-B handle's older advertisements show up after newer
        // ones (64, 42, 62, 63, 64 within a second). A fall that the counter
        // makes good within seconds is such an echo, not a run. Any other
        // fall is a run started again - a touch-up at 1 after a 1:00 run, or
        // a run first seen at 0:17 after one of 0:33.
        if (v > 0 && prev > 0 && v < prev && $f6f75536ca790a95$var$isEcho(readings, i, prev)) continue;
        // A small fall that comes too soon for a run started again is a
        // correction of the same run: an integration that counts on between
        // the handle's readings (Oral-B Live, 18, 20, 21, 22, then the
        // handle's 20 within a second). The handle's value stands. Only small
        // ones: a larger fall stays a run of its own, as before, so that a
        // touch-up is never folded into the session before it.
        if (v > 0 && prev > 0 && v < prev && prev - v <= $f6f75536ca790a95$var$CORRECTION_S && $f6f75536ca790a95$var$tooSoonForNewRun(v, ts, prevTs)) {
            peak = v;
            peakTs = ts;
            prev = v;
            prevTs = ts;
            continue;
        }
        // A 0 that the same reading overtakes again within seconds is no wipe
        // either: written over by a value held from before (a Sonicare handle
        // whose clock was set after a session read 120, 0, 120 within 4 ms).
        // A run started again climbs from the bottom; it cannot stand at the
        // last one's peak that soon.
        if (v <= 0 && prev > 0 && $f6f75536ca790a95$var$isRestored(readings, i, prev)) continue;
        if (v > 0 && (prev <= 0 || v < prev)) {
            if (top >= minDuration) sessions.push({
                duration: peak,
                endedAt: peakTs
            });
            peak = v;
            peakTs = ts;
            top = v;
        } else if (v > peak) {
            // The moment the peak was first reached is when it ended: the
            // same reading again - restored after a restart, or written once
            // more on reconnect - must not move the session to that hour.
            peak = v;
            peakTs = ts;
            top = Math.max(top, v);
        }
        // When the counter first stood at this value: the same reading
        // written again (restored after a restart, back from unavailable)
        // says nothing about when the run reached it.
        if (v !== prev) prevTs = ts;
        prev = v;
    }
    if (top >= minDuration) sessions.push({
        duration: peak,
        endedAt: peakTs
    });
    return sessions;
}
function $f6f75536ca790a95$export$e9ab3dca2a3f3da0(rows, endedAt, minutes) {
    let seconds = 0;
    for (const row of rows || []){
        if ($f6f75536ca790a95$var$rowTime(row) > endedAt) break;
        const v = $f6f75536ca790a95$var$rowValue(row);
        // Skips unavailable/unknown, which is the whole point here.
        if (Number.isFinite(v) && v > 0) seconds = Math.round(v * (minutes ? 60 : 1));
    }
    return seconds;
}
function $f6f75536ca790a95$export$842ef0444a780171(duration, target, zones) {
    const routine = target > 0 ? target : (0, $b973a26f761c9c78$export$918b2e620e4fca36);
    const count = zones > 0 ? zones : 4;
    const full = duration >= routine * (0, $b973a26f761c9c78$export$b33b06990e544847);
    const zonesDone = full ? count : Math.min(count, Math.floor(duration / (routine / count)));
    return {
        full: full,
        zonesDone: zonesDone,
        target: routine,
        zones: count
    };
}
/**
 * Add a session to a list, or let it stand in for the one it duplicates.
 *
 * The same session can arrive twice - rebuilt from history, and watched or
 * read from the handle's record - with end times up to `slackMs` apart. The
 * newcomer replaces the entry it matches when its source ranks at least as
 * high; the list stays sorted by end time.
 */ const $f6f75536ca790a95$var$SOURCE_RANK = {
    history: 0,
    reading: 1,
    live: 2,
    device: 3
};
// What one account of a session may know and the other not: the winner
// keeps its own, and takes these from the other where it has none.
// `uid` and `person`: the integration's own name for it, and who it was given to by hand.
const $f6f75536ca790a95$var$CARRIED = [
    'pressureSeconds',
    'pressure',
    'startedAt',
    'uid',
    'person'
];
function $f6f75536ca790a95$export$49261f0ecac7d7f7(a, b) {
    const x = Number(a) || 0;
    const y = Number(b) || 0;
    return Math.abs(x - y) <= Math.max(10, 0.25 * Math.max(x, y));
}
/**
 * Whether two accounts close in time can be one run: as long, or the
 * shorter lying mostly inside the longer (readings that stopped part-way
 * through). A touch-up after a session is neither - it starts once the
 * session is over.
 */ function $f6f75536ca790a95$var$oneRun(a, b) {
    if ($f6f75536ca790a95$export$49261f0ecac7d7f7(a.duration, b.duration)) return true;
    const span = (s)=>[
            s.endedAt - (Number(s.duration) || 0) * 1000,
            s.endedAt
        ];
    const [a0, a1] = span(a);
    const [b0, b1] = span(b);
    const overlap = Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
    const shorter = Math.min(a1 - a0, b1 - b0);
    return shorter > 0 && overlap >= shorter / 2;
}
const $f6f75536ca790a95$var$ACCOUNTS = Symbol('accounts');
const $f6f75536ca790a95$var$accountsOf = (s)=>s[$f6f75536ca790a95$var$ACCOUNTS] || new Set([
        s.source || 'history'
    ]);
function $f6f75536ca790a95$export$76ebaa4aecf96e56(list, session, slackMs, { recorderRuns: recorderRuns = false, nextPersonS: nextPersonS = Infinity } = {}) {
    const nextPerson = (a, b)=>{
        const later = (a.endedAt > b.endedAt ? a : b).duration;
        return later >= nextPersonS && a.source !== 'reading' && b.source !== 'reading' && Math.abs(a.endedAt - b.endedAt) >= later * 1000;
    };
    const rank = (s)=>$f6f75536ca790a95$var$SOURCE_RANK[s.source] ?? 0;
    const combine = (winner, other)=>{
        const out = {
            ...winner
        };
        for (const key of $f6f75536ca790a95$var$CARRIED)if ((out[key] === undefined || out[key] === null) && other[key] !== undefined && other[key] !== null) out[key] = other[key];
        // The brush head: null says that none was read, which is an answer.
        if (out.head === undefined && other.head !== undefined) out.head = other.head;
        // Remembered out of sight (not enumerable, so the session itself
        // compares as before): which accounts already went into it.
        Object.defineProperty(out, $f6f75536ca790a95$var$ACCOUNTS, {
            value: new Set([
                ...$f6f75536ca790a95$var$accountsOf(winner),
                ...$f6f75536ca790a95$var$accountsOf(other)
            ])
        });
        return out;
    };
    // The nearest entry within the slack is the same session seen twice; the
    // first one in it could be a neighbour, and two runs a minute apart would
    // then swap one for the other and show the second twice.
    let match = -1;
    let gap = Infinity;
    (list || []).forEach((existing, i)=>{
        const d = Math.abs(existing.endedAt - session.endedAt);
        // The recorder's rebuild names every run once: two of its runs are
        // two runs, however alike - 1:00 and a 1:00 touch-up 80 s later. Not
        // so the session on the badge: rebuilt from history, it is one of
        // those runs.
        const twice = recorderRuns && session.source === 'history' && $f6f75536ca790a95$var$accountsOf(existing).has('history');
        if (d <= slackMs && d < gap && !twice && $f6f75536ca790a95$var$oneRun(existing, session) && !nextPerson(existing, session)) {
            match = i;
            gap = d;
        }
    });
    const out = (list || []).map((existing, i)=>i !== match ? existing : rank(session) >= rank(existing) ? combine(session, existing) : combine(existing, session));
    if (match < 0) out.push(session);
    return out.sort((a, b)=>a.endedAt - b.endedAt);
}
function $f6f75536ca790a95$export$63fa379ae8a9ba2(ms) {
    const d = new Date(ms);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
}
function $f6f75536ca790a95$export$992728922317ffc8(dayStart) {
    const d = new Date(dayStart);
    d.setDate(d.getDate() + 1);
    return d.getTime();
}
function $f6f75536ca790a95$export$429214786a3bb828(list, dayStart) {
    const end = $f6f75536ca790a95$export$992728922317ffc8(dayStart);
    return (list || []).filter((s)=>s.endedAt >= dayStart && s.endedAt < end);
}


// Whose session it was, by the brush head on the handle.
//
// Several people can share a handle, each with a head of their own. The
// integration files the head's serial with every session and keeps, once for
// all cards, which Home Assistant person a head belongs to. A card with a
// `person` shows that person's sessions - and those nobody can be named for,
// marked as such, because one of them may be theirs.
//
// Plain data in and out, as in week-history.js.
/** Integrations that file the brush head with each session. */ const $6ea00b1fb53290c9$var$HEAD_INTEGRATIONS = new Set([
    'philips_sonicare_ble'
]);
// Their handles that read no brush head: every Sonicare for Kids. The older
// HX63xx, and the HX6600, which can also go by its Bluetooth name.
const $6ea00b1fb53290c9$var$HEADLESS_MODEL = /^(HX63|HX660|SONICARE4KIDS)/i;
function $6ea00b1fb53290c9$export$b509da924d51a9a9(device) {
    return $6ea00b1fb53290c9$var$HEADLESS_MODEL.test(device?.model || '');
}
function $6ea00b1fb53290c9$export$cf797a453fd76e73(entityIds) {
    return $6ea00b1fb53290c9$var$HEAD_INTEGRATIONS.has(entityIds?.integration) && !entityIds.headless;
}
function $6ea00b1fb53290c9$export$6129d69324e135f5(response) {
    return {
        // false: switched off in the integration's options, or a version
        // that does not know the option yet.
        enabled: response?.fetches_brushheads === true,
        list: (Array.isArray(response?.brushheads) ? response.brushheads : []).filter((h)=>typeof h?.serial === 'string').map((h)=>({
                serial: h.serial,
                person: h.person ?? null,
                not: Array.isArray(h.not_persons) ? h.not_persons : [],
                sessions: Number(h.sessions) || 0,
                lastUsed: Date.parse(h.last_used) || 0,
                // Its kind, and how used up it is in percent; null unknown.
                type: h.type ?? null,
                wear: Number.isFinite(h.wear) ? h.wear : null
            }))
    };
}
function $6ea00b1fb53290c9$export$bd2dd1e3b0b9fdc3(stateObj) {
    const a = stateObj?.attributes;
    if (typeof a?.brushhead_serial !== 'string' || !a.brushhead_serial) return null;
    return {
        serial: a.brushhead_serial,
        person: a.person ?? null,
        not: Array.isArray(a.not_persons) ? a.not_persons : [],
        sessions: 0,
        lastUsed: 0,
        type: null,
        wear: null
    };
}
function $6ea00b1fb53290c9$export$7b201b155c6deb14(list, current) {
    const out = (list || []).map((h)=>h.serial === current?.serial ? {
            ...h,
            person: current.person,
            not: current.not,
            type: current.type ?? h.type,
            wear: current.wear ?? h.wear
        } : h);
    if (current && !out.some((h)=>h.serial === current.serial)) out.unshift(current);
    return out;
}
function $6ea00b1fb53290c9$export$308e9650c1b10efb(serial, heads, person) {
    if (!serial) return 'open';
    const head = (heads || []).find((h)=>h.serial === serial);
    if (!head) return 'open';
    if (head.person) return head.person === person ? 'mine' : 'other';
    return head.not.includes(person) ? 'other' : 'open';
}
function $6ea00b1fb53290c9$export$f98b44006a51e914(heads, person, current) {
    const mine = (heads || []).filter((h)=>$6ea00b1fb53290c9$export$308e9650c1b10efb(h.serial, heads, person) === 'mine');
    return mine.find((h)=>h.serial === current?.serial) || mine.sort((a, b)=>b.lastUsed - a.lastUsed)[0] || null;
}
// A head nobody was named for asks for it this long after its last session.
const $6ea00b1fb53290c9$var$ASK_MS = 2592000000;
function $6ea00b1fb53290c9$export$f24c284bba2b0aff(head, current, now = Date.now()) {
    return head.serial === current?.serial || now - head.lastUsed < $6ea00b1fb53290c9$var$ASK_MS;
}
// A list of this many stands as it is, a longer one shows the first few.
const $6ea00b1fb53290c9$var$LIST_WHOLE = 4;
const $6ea00b1fb53290c9$var$LIST_FIRST = 3;
function $6ea00b1fb53290c9$export$53db6871d614e8e2(heads, current, all = false) {
    const on = (h)=>h.serial === current?.serial ? 1 : 0;
    const sorted = [
        ...heads
    ].sort((a, b)=>on(b) - on(a) || b.lastUsed - a.lastUsed);
    return all || sorted.length <= $6ea00b1fb53290c9$var$LIST_WHOLE ? sorted : sorted.slice(0, $6ea00b1fb53290c9$var$LIST_FIRST);
}
function $6ea00b1fb53290c9$export$1626dc31484437b(a, b) {
    if (!!a?.unsure !== !!b?.unsure) return false;
    return a?.head === undefined || b?.head === undefined || a.head === b.head;
}
function $6ea00b1fb53290c9$export$20e949be0ced0533(serial) {
    const parts = String(serial).split(':');
    return parts.length > 4 ? `${parts.slice(0, 4).join(':')}\u{2026}` : serial;
}
function $6ea00b1fb53290c9$export$b781b3b996e1d041(session) {
    // Told apart by order instead (brush-order.js), which says it itself.
    if (session.why) return session.why;
    // Not asked for yet, which the next connection does, is not "none read".
    if (session.head === undefined) return 'head_pending';
    return session.head ? 'head_unassigned' : 'head_unread';
}
// From how many heads on their fetching is worth a line: after each session
// there is one, and that is over before anybody reads it.
const $6ea00b1fb53290c9$var$PENDING_MIN = 5;
function $6ea00b1fb53290c9$export$639050636755014f(attributes, connected) {
    const total = Number(attributes?.brushheads_total) || 0;
    if (total) return total < $6ea00b1fb53290c9$var$PENDING_MIN ? null : {
        total: total,
        done: Math.min(total, Number(attributes.brushheads_done) || 0)
    };
    const waiting = Number(attributes?.brushheads_waiting) || 0;
    // Connected, they are about to come or wait for the brushing to end.
    return connected || waiting < $6ea00b1fb53290c9$var$PENDING_MIN ? null : {
        waiting: waiting
    };
}
function $6ea00b1fb53290c9$export$938cf6c1f77847e8(attributes) {
    const waiting = Number(attributes?.brushheads_waiting) || 0;
    // Every so often while hundreds are coming in, not with each few.
    return attributes?.brushheads_total ? `~${Math.ceil(waiting / 50)}` : `${attributes?.sessions_with_brushhead ?? ''}-${waiting}`;
}


// A brush head counted from a reset (oclean_ble): the handle knows how many
// days ago its counter was last set back, not what is left of the head.
//
// Plain data in and out, as in week-history.js.
/** Oclean recommends a new brush head every three months. */ const $7d445fa2ac3800d6$export$8d9610870aef9f5f = 90;
const $7d445fa2ac3800d6$var$DAY_MS = 86400000;
const $7d445fa2ac3800d6$var$reading = (st)=>st && st.state !== 'unknown' && st.state !== 'unavailable' ? parseFloat(st.state) : NaN;
function $7d445fa2ac3800d6$export$913a7c0bc774cf6d(states, entityIds, now = Date.now()) {
    const st = states?.[entityIds?.head_age];
    const age = $7d445fa2ac3800d6$var$reading(st);
    if (!Number.isFinite(age) || age < 0) return null;
    const pressed = Date.parse(states[entityIds.head_reset]?.state);
    const readAt = Date.parse(st.last_updated || st.last_changed);
    if (pressed > readAt && $7d445fa2ac3800d6$var$reading(states[entityIds.head_sessions]) === 0) return Math.max(0, Math.floor((now - pressed) / $7d445fa2ac3800d6$var$DAY_MS));
    // The integration keeps the last age while the handle is out of reach.
    const polled = Date.parse(states[entityIds.last_sync]?.state) || readAt;
    return age + (polled < now ? Math.floor((now - polled) / $7d445fa2ac3800d6$var$DAY_MS) : 0);
}
const $7d445fa2ac3800d6$export$6034eecb7c47545d = (age)=>age === null ? null : Math.max(0, $7d445fa2ac3800d6$export$8d9610870aef9f5f - age);


// Whose session it was, by the time of day or by the order people brush in.
//
// For a shared handle that cannot tell its brush heads apart: who brushes
// when, or who first and who next, is said once per handle, for all its
// cards, and kept in Home Assistant's own store (`frontend/set_system_data`,
// from 2025.12; any user reads it, an administrator writes it). What comes
// out is an estimate - a swapped order goes unnoticed - so whatever the rule
// does not settle is left open rather than guessed. A session given to somebody
// by hand (`person`, where the integration keeps that) is theirs, whatever the
// rule says.

// Sessions over several days, and how hard each one was brushed.
//
// Two sources give the same list: an integration that keeps the sessions
// itself and answers for them (philips_sonicare_ble's get_sessions), or the
// recorder, from which the sessions are rebuilt the way the daily view does.
// Like daily-history.js, plain data in and out, so it can be tested alone.



const $11175987bff6b595$export$7c9d06150a5393ff = {
    philips_sonicare_ble: 'get_sessions',
    // Same request and answer; it holds the runs it read back from the handle.
    quip_ble: 'get_sessions',
    // From v1.8.0: the sessions it read in the last 30 days, at most 100.
    oclean_ble: 'get_sessions',
    // From v0.7.51b2: summaries of the sessions it saw or read back from the
    // handle, kept 30 days from the update on. Merged with the recorder like
    // the others, so a session it does not hold yet still counts.
    oralb_live: 'get_sessions'
};
const $11175987bff6b595$export$dd2039de074d62bb = {
    // Filed under the hour of the session's stamp.
    oclean_ble: {
        duration: (slug)=>`oclean_ble:${slug}_brush_duration`
    }
};
function $11175987bff6b595$export$ae480f248116039e(mac) {
    if (typeof mac !== 'string' || !/^[0-9a-f]{2}([:_-][0-9a-f]{2}){5}$/i.test(mac.trim())) return null;
    return mac.trim().replace(/[:-]/g, '_').toLowerCase();
}
const $11175987bff6b595$var$HOUR_MS = 3600000;
const $11175987bff6b595$var$statTime = (v)=>typeof v === 'number' ? v : Date.parse(v);
function $11175987bff6b595$export$9aa6347767c4ed18(response, statisticId, { exact: exact = null, stampedAt: stampedAt = 'start' } = {}) {
    const rows = response?.[statisticId];
    if (!Array.isArray(rows)) return null;
    const out = [];
    let count = 0;
    let oldest = Infinity;
    for (const row of rows){
        const hour = $11175987bff6b595$var$statTime(row?.start);
        const duration = Math.round(Number(row?.state ?? row?.mean));
        if (!Number.isFinite(hour) || !(duration > 0)) continue;
        count += 1;
        oldest = Math.min(oldest, hour);
        if (duration < (0, $b973a26f761c9c78$export$2a3bc4b7d268e4d6)) continue;
        const isRecord = !!exact && Number.isFinite(exact.stamp) && Math.floor(exact.stamp / $11175987bff6b595$var$HOUR_MS) * $11175987bff6b595$var$HOUR_MS === hour && (0, $f6f75536ca790a95$export$49261f0ecac7d7f7)(exact.duration, duration);
        const startedAt = !isRecord ? hour : stampedAt === 'end' ? exact.stamp - duration * 1000 : exact.stamp;
        out.push({
            duration: duration,
            startedAt: startedAt,
            endedAt: startedAt + duration * 1000,
            target: (0, $b973a26f761c9c78$export$918b2e620e4fca36),
            source: 'device',
            pressureSeconds: null,
            hourOnly: !isRecord
        });
    }
    out.sort((a, b)=>a.endedAt - b.endedAt);
    Object.defineProperty(out, 'answered', {
        value: {
            count: count,
            oldest: oldest
        }
    });
    return out;
}
function $11175987bff6b595$export$c37adf53694b3cd1(raw) {
    if (raw === undefined || raw === null || raw === '' || raw === 'unavailable' || raw === 'unknown' || raw === 'N/A') return null;
    if (raw === 'on' || raw === 'too_high' || raw === 'high' || raw === 'hard') return 'high';
    if (raw === 'off' || raw === 'ok' || raw === 'optimal' || raw === 'normal' || raw === 'none' || raw === 'light' || raw === 'medium') return 'normal';
    return raw;
}
function $11175987bff6b595$export$c6e8a932fea1e40f(response) {
    if (!response || response.status !== 'ok' || !Array.isArray(response.sessions)) return null;
    const out = [];
    // What the handle answered before the short runs were dropped: how far
    // back the data reaches is a question about its memory, not about what
    // counts as a session.
    let count = 0;
    let oldest = Infinity;
    for (const s of response.sessions){
        const startedAt = Date.parse(s?.started_at);
        const duration = Number(s?.duration);
        if (!Number.isFinite(startedAt) || !(duration > 0)) continue;
        count += 1;
        oldest = Math.min(oldest, startedAt);
        // A handle switched on and off again is not a session: the recap and
        // the recorder path drop it too, so a place does not count as brushed
        // because somebody tried a mode.
        if (duration < (0, $b973a26f761c9c78$export$2a3bc4b7d268e4d6)) continue;
        const seconds = s.pressure_seconds;
        out.push({
            duration: duration,
            startedAt: startedAt,
            endedAt: startedAt + duration * 1000,
            target: Number(s.routine_length) > 0 ? Number(s.routine_length) : (0, $b973a26f761c9c78$export$918b2e620e4fca36),
            source: 'device',
            // Unknown stays unknown: a missing value is not "never too hard".
            pressureSeconds: typeof seconds === 'number' && Number.isFinite(seconds) ? seconds : null,
            // The handle's own score, where it gives one (oclean_ble).
            ...typeof s.score === 'number' && s.score > 0 ? {
                score: s.score
            } : {},
            // Without the key the head was not asked for; null: none read.
            ...s.brushhead_serial !== undefined ? {
                head: s.brushhead_serial
            } : {},
            // A session that can be given to a person by hand (assign_session)
            // has a name of its own. Only there `person` says so, and not
            // where a Sonicare says that it only follows from the brush head.
            ...typeof s.session_uid === 'string' && s.session_uid ? {
                uid: s.session_uid,
                ...s.person_source !== 'brushhead' && typeof s.person === 'string' && s.person.startsWith('person.') ? {
                    person: s.person
                } : {}
            } : {}
        });
    }
    out.sort((a, b)=>a.endedAt - b.endedAt);
    Object.defineProperty(out, 'answered', {
        value: {
            count: count,
            oldest: oldest
        }
    });
    Object.defineProperty(out, 'heads', {
        value: (0, $6ea00b1fb53290c9$export$6129d69324e135f5)(response)
    });
    return out;
}
const $11175987bff6b595$var$rowTime = (row)=>row.lu !== undefined ? row.lu * 1000 : Date.parse(row.last_updated) || 0;
const $11175987bff6b595$var$rowState = (row)=>row.s !== undefined ? row.s : row.state;
function $11175987bff6b595$export$b99c212bc78e4457(rows, startMs, endMs) {
    let current = null;
    let known = false;
    let since = startMs;
    let high = 0;
    for (const row of rows || []){
        const ts = $11175987bff6b595$var$rowTime(row);
        if (ts > endMs) break;
        const p = $11175987bff6b595$export$c37adf53694b3cd1($11175987bff6b595$var$rowState(row));
        if (ts <= startMs) {
            current = p;
            continue;
        }
        if (current === 'high') high += ts - since;
        if (current !== null) known = true;
        current = p;
        since = ts;
    }
    if (current === 'high') high += endMs - since;
    if (current !== null) known = true;
    return known ? Math.round(high / 100) / 10 : null;
}
const $11175987bff6b595$export$9190c09f52746007 = 0.1;
const $11175987bff6b595$export$e04aca272a66ca84 = 0.4;
function $11175987bff6b595$export$cd60ecc717eb3f76(session, share = $11175987bff6b595$export$9190c09f52746007, hard = $11175987bff6b595$export$e04aca272a66ca84) {
    if (!session) return null;
    if (session.pressureSeconds !== undefined && session.pressureSeconds !== null) {
        if (!(session.duration > 0)) return null;
        const pressed = session.pressureSeconds / session.duration;
        if (pressed > Math.max(share, hard)) return 'high';
        return pressed > share ? 'firm' : 'normal';
    }
    return session.pressure ?? null;
}
function $11175987bff6b595$export$98aebd9b3198b821(now, count = 7) {
    const days = [];
    const d = new Date((0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(now));
    for(let i = 0; i < count; i++){
        days.unshift(d.getTime());
        d.setDate(d.getDate() - 1);
    }
    return days;
}
const $11175987bff6b595$export$ee298ba1f800d2b2 = 3;
const $11175987bff6b595$export$ae79cbb022ecd450 = 14;
const $11175987bff6b595$export$12ff5c3bfd2b65e1 = 11;
const $11175987bff6b595$export$a21e845e6cd2e21e = 17;
const $11175987bff6b595$export$4503f757c36cd940 = [
    {
        part: 'morning',
        from: $11175987bff6b595$export$ee298ba1f800d2b2
    },
    {
        part: 'evening',
        from: $11175987bff6b595$export$ae79cbb022ecd450
    }
];
function $11175987bff6b595$export$1a5b5c57be68b274(config) {
    if (Number(config?.daily_sessions) !== 3) return $11175987bff6b595$export$4503f757c36cd940;
    const from = Number(config.midday_from ?? $11175987bff6b595$export$12ff5c3bfd2b65e1);
    const until = Number(config.midday_until ?? $11175987bff6b595$export$a21e845e6cd2e21e);
    const fits = Number.isInteger(from) && Number.isInteger(until) && $11175987bff6b595$export$ee298ba1f800d2b2 < from && from < until && until < 24;
    return [
        {
            part: 'morning',
            from: $11175987bff6b595$export$ee298ba1f800d2b2
        },
        {
            part: 'midday',
            from: fits ? from : $11175987bff6b595$export$12ff5c3bfd2b65e1
        },
        {
            part: 'evening',
            from: fits ? until : $11175987bff6b595$export$a21e845e6cd2e21e
        }
    ];
}
/** Local time `hour` o'clock on the day starting at `dayStart`. */ function $11175987bff6b595$var$atHour(dayStart, hour) {
    const d = new Date(dayStart);
    d.setHours(hour, 0, 0, 0);
    return d.getTime();
}
function $11175987bff6b595$export$73bff514fa2e162d(session) {
    if (Number.isFinite(session?.startedAt)) return session.startedAt;
    return session.endedAt - (Number(session.duration) || 0) * 1000;
}
function $11175987bff6b595$export$237466b926e29c8d(ms, parts = $11175987bff6b595$export$4503f757c36cd940) {
    const d = new Date(ms);
    const hour = d.getHours();
    if (hour < $11175987bff6b595$export$ee298ba1f800d2b2) {
        const prev = new Date((0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(ms));
        prev.setDate(prev.getDate() - 1);
        return {
            day: prev.getTime(),
            part: parts.at(-1).part
        };
    }
    return {
        day: (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(ms),
        part: parts.findLast(({ from: from })=>from <= hour).part
    };
}
function $11175987bff6b595$export$5e063faf1968683e(day, part, parts = $11175987bff6b595$export$4503f757c36cd940) {
    const i = parts.findIndex((p)=>p.part === part);
    const start = $11175987bff6b595$var$atHour(day, parts[i].from);
    if (i < parts.length - 1) return {
        start: start,
        end: $11175987bff6b595$var$atHour(day, parts[i + 1].from)
    };
    const next = new Date(day);
    next.setDate(next.getDate() + 1);
    return {
        start: start,
        end: $11175987bff6b595$var$atHour(next.getTime(), $11175987bff6b595$export$ee298ba1f800d2b2)
    };
}
const $11175987bff6b595$export$27e1d549d3649b60 = 300000;
function $11175987bff6b595$export$46754dec6e6331db(sessions, gapMs = $11175987bff6b595$export$27e1d549d3649b60, shorterThan = Infinity, dayparts = $11175987bff6b595$export$4503f757c36cd940) {
    const out = [];
    for (const s of [
        ...sessions || []
    ].sort((a, b)=>a.endedAt - b.endedAt)){
        const prev = out[out.length - 1];
        const start = $11175987bff6b595$export$73bff514fa2e162d(s);
        if (prev && start - prev.endedAt <= gapMs && s.duration < shorterThan && (0, $6ea00b1fb53290c9$export$1626dc31484437b)(prev, s) && (!s.person || s.person === prev.person)) {
            const a = $11175987bff6b595$export$237466b926e29c8d($11175987bff6b595$export$73bff514fa2e162d(prev), dayparts);
            const b = $11175987bff6b595$export$237466b926e29c8d(start, dayparts);
            if (a.day === b.day && a.part === b.part) {
                const part = (x)=>({
                        duration: x.duration,
                        endedAt: x.endedAt,
                        ...x.uid ? {
                            uid: x.uid
                        } : {}
                    });
                const parts = [
                    ...prev.parts || [
                        part(prev)
                    ],
                    part(s)
                ];
                const known = (x)=>x !== undefined && x !== null && Number.isFinite(Number(x));
                out[out.length - 1] = {
                    ...prev,
                    startedAt: $11175987bff6b595$export$73bff514fa2e162d(prev),
                    endedAt: s.endedAt,
                    duration: prev.duration + s.duration,
                    pressureSeconds: known(prev.pressureSeconds) && known(s.pressureSeconds) ? Number(prev.pressureSeconds) + Number(s.pressureSeconds) : null,
                    // A reading without seconds: too hard in one part is too
                    // hard for the session.
                    pressure: prev.pressure === 'high' || s.pressure === 'high' ? 'high' : prev.pressure ?? s.pressure ?? null,
                    parts: parts,
                    ...prev.head === undefined && s.head !== undefined ? {
                        head: s.head
                    } : {}
                };
                continue;
            }
        }
        out.push(s);
    }
    return out;
}
function $11175987bff6b595$export$dc1a9377613dc0d3(session) {
    const uids = (session?.parts || [
        session
    ]).map((p)=>p?.uid);
    return uids.every(Boolean) ? uids : [];
}
function $11175987bff6b595$export$a3a17fc6c5fdfef1(session) {
    const parts = session?.parts;
    if (!(parts?.length > 1)) return null;
    const main = Math.max(...parts.map((p)=>Number(p.duration) || 0));
    return {
        main: main,
        rest: Math.max(0, (Number(session.duration) || 0) - main)
    };
}
function $11175987bff6b595$export$358d7f28df906d5e(sessions, days, now, coverage = -Infinity, prefer = null, slackMs = 120000, complete = null, off = [], parts = $11175987bff6b595$export$4503f757c36cd940) {
    const byPlace = new Map();
    for (const s of sessions || []){
        const { day: day, part: part } = $11175987bff6b595$export$237466b926e29c8d($11175987bff6b595$export$73bff514fa2e162d(s), parts);
        const key = `${day}|${part}`;
        if (!byPlace.has(key)) byPlace.set(key, []);
        byPlace.get(key).push(s);
    }
    const place = (day, part)=>{
        const all = byPlace.get(`${day}|${part}`) || [];
        const own = all.filter((s)=>!s.unsure);
        const list = own.length ? own : all;
        const bounds = $11175987bff6b595$export$5e063faf1968683e(day, part, parts);
        if (list.length) {
            // The nearest within the slack: two runs a minute apart are both
            // in reach, and the first of them need not be the one meant.
            let preferred = null;
            if (prefer !== null) {
                let gap = Infinity;
                for (const s of list){
                    const d = Math.abs(s.endedAt - prefer);
                    if (d <= slackMs && d < gap) {
                        preferred = s;
                        gap = d;
                    }
                }
            }
            const longest = list.reduce((a, b)=>b.duration > a.duration ? b : a);
            if (preferred && complete && !complete(preferred) && list.some((s)=>s !== preferred && complete(s))) preferred = null;
            const shown = preferred || longest;
            // Somebody else's unclear session does not make a part of the
            // day due that this person does not use the brush in.
            return {
                state: own.length ? 'done' : 'unsure',
                session: shown,
                count: all.length,
                due: own.length > 0 || !off.includes(part),
                ...bounds
            };
        }
        if (off.includes(part)) return {
            state: 'off',
            session: null,
            count: 0,
            due: false,
            ...bounds
        };
        if (now < bounds.end) return {
            state: 'open',
            session: null,
            count: 0,
            due: true,
            ...bounds
        };
        if (bounds.start < coverage) return {
            state: 'unknown',
            session: null,
            count: 0,
            due: true,
            ...bounds
        };
        return {
            state: 'missed',
            session: null,
            count: 0,
            due: true,
            ...bounds
        };
    };
    return days.map((day)=>{
        const out = {
            day: day,
            extra: 0
        };
        for (const { part: part } of parts){
            out[part] = place(day, part);
            out.extra += Math.max(0, out[part].count - 1);
        }
        return out;
    });
}
function $11175987bff6b595$export$1db311f9126bfd7b(now, page = 0) {
    const end = new Date((0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(now));
    end.setDate(end.getDate() + 7 * page);
    return $11175987bff6b595$export$98aebd9b3198b821(end.getTime());
}
function $11175987bff6b595$export$5102a2d59b7e69f(sessions, now, coverage = -Infinity, from = -Infinity, maxDays = 60, off = [], parts = $11175987bff6b595$export$4503f757c36cd940) {
    let day = $11175987bff6b595$export$237466b926e29c8d(now).day;
    let days = 0;
    for(let i = 0; i < maxDays; i++){
        if (day < from) return {
            days: days,
            capped: true
        };
        const [d] = $11175987bff6b595$export$358d7f28df906d5e(sessions, [
            day
        ], now, coverage, null, undefined, null, off, parts);
        const states = parts.map(({ part: part })=>d[part]).filter((p)=>p.due).map((p)=>p.state);
        if (states.includes('unknown')) return {
            days: days,
            capped: true
        };
        if (states.length && states.every((s)=>s === 'done')) days++;
        else if (states.includes('unsure') && !states.includes('missed')) ;
        else if (i > 0 || states.includes('missed')) return {
            days: days,
            capped: false
        };
        const prev = new Date(day);
        prev.setDate(prev.getDate() - 1);
        day = (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(prev.getTime());
    }
    return {
        days: days,
        capped: true
    };
}


const $3abb46ecdedeb9c5$export$47a4df4f5d6231f4 = 60;
const $3abb46ecdedeb9c5$export$a3b48c06cd9dbbc5 = 4;
function $3abb46ecdedeb9c5$export$cbd92e8d6ac89a84(entityIds) {
    return !!entityIds?.integration && !!(entityIds.duration || entityIds.brushing_switch) && !(0, $6ea00b1fb53290c9$export$cf797a453fd76e73)(entityIds);
}
const $3abb46ecdedeb9c5$export$6e513bf9403b4ea7 = (deviceId)=>`toothbrush-card-order-${deviceId}`;
const $3abb46ecdedeb9c5$export$fcd1e3dcce9c5364 = [
    'morning',
    'evening'
];
function $3abb46ecdedeb9c5$export$e095b4393c7c0d64(part, time) {
    const m = /^(\d{1,2}):(\d{2})/.exec(time || '');
    if (!m || m[1] > 23 || m[2] > 59) return null;
    const minute = m[1] * 60 + Number(m[2]);
    return part === 'evening' && minute <= (0, $11175987bff6b595$export$ee298ba1f800d2b2) * 60 ? minute + 1440 : minute;
}
const $3abb46ecdedeb9c5$export$388e5ce185415c0d = {
    morning: [
        (0, $11175987bff6b595$export$ee298ba1f800d2b2) * 60,
        (0, $11175987bff6b595$export$ae79cbb022ecd450) * 60
    ],
    evening: [
        (0, $11175987bff6b595$export$ae79cbb022ecd450) * 60,
        1440 + (0, $11175987bff6b595$export$ee298ba1f800d2b2) * 60
    ]
};
function $3abb46ecdedeb9c5$export$b4f4373a7fbefac5(part, time) {
    const from = $3abb46ecdedeb9c5$export$e095b4393c7c0d64(part, time?.[0]);
    const until = $3abb46ecdedeb9c5$export$e095b4393c7c0d64(part, time?.[1]);
    const [first, last] = $3abb46ecdedeb9c5$export$388e5ce185415c0d[part];
    return from !== null && until !== null && from < until && from >= first && until <= last ? [
        from,
        until
    ] : null;
}
function $3abb46ecdedeb9c5$export$6f077eb9463e34d4({ order: order, times: times }) {
    for (const part of $3abb46ecdedeb9c5$export$fcd1e3dcce9c5364){
        const taken = [];
        for (const p of order){
            const said = times?.[p]?.[part];
            if (!said?.[0] && !said?.[1]) continue;
            const w = $3abb46ecdedeb9c5$export$b4f4373a7fbefac5(part, said);
            if (!w) return {
                key: 'order_time_bad',
                part: part,
                who: [
                    p
                ]
            };
            const other = taken.find((o)=>w[0] < o.w[1] && o.w[0] < w[1]);
            if (other) return {
                key: 'order_overlap',
                part: part,
                who: [
                    other.p,
                    p
                ]
            };
            taken.push({
                p: p,
                w: w
            });
        }
    }
    const none = order.find((p)=>!$3abb46ecdedeb9c5$export$fcd1e3dcce9c5364.some((part)=>$3abb46ecdedeb9c5$export$b4f4373a7fbefac5(part, times?.[p]?.[part])));
    return none ? {
        key: 'order_time_none',
        part: null,
        who: [
            none
        ]
    } : null;
}
function $3abb46ecdedeb9c5$export$73ca838652de6400(value) {
    const order = [
        ...new Set((Array.isArray(value?.order) ? value.order : []).filter((p)=>typeof p === 'string' && p.startsWith('person.')))
    ].slice(0, $3abb46ecdedeb9c5$export$a3b48c06cd9dbbc5);
    if (order.length < 2) return null;
    const fewer = {};
    for(let n = 1; n < order.length; n++){
        const said = Array.isArray(value.fewer?.[n]) ? value.fewer[n] : [];
        const who = order.filter((p)=>said.includes(p));
        if (who.length === n) fewer[n] = who;
    }
    const times = {};
    for (const p of order)for (const part of $3abb46ecdedeb9c5$export$fcd1e3dcce9c5364){
        const said = value.times?.[p]?.[part];
        if ($3abb46ecdedeb9c5$export$b4f4373a7fbefac5(part, said)) (times[p] ||= {})[part] = [
            said[0].slice(0, 5),
            said[1].slice(0, 5)
        ];
    }
    return {
        mode: value.mode === 'time' ? 'time' : 'order',
        order: order,
        fewer: fewer,
        times: times
    };
}
function $3abb46ecdedeb9c5$export$756d83dcdc31cdae(rule, person, parts = (0, $11175987bff6b595$export$4503f757c36cd940)) {
    if (rule?.mode !== 'time' || !rule.times[person]) return [];
    const windows = $3abb46ecdedeb9c5$export$fcd1e3dcce9c5364.map((part)=>$3abb46ecdedeb9c5$export$b4f4373a7fbefac5(part, rule.times[person][part])).filter(Boolean);
    const starts = (i)=>i < parts.length ? parts[i].from * 60 : 1440 + (0, $11175987bff6b595$export$ee298ba1f800d2b2) * 60;
    return parts.filter((_, i)=>!windows.some(([from, until])=>from < starts(i + 1) && until > starts(i))).map(({ part: part })=>part);
}
/** A run again as the sessions it was folded from. */ const $3abb46ecdedeb9c5$var$unfold = (run, sessions)=>!run.parts ? [
        run
    ] : sessions.filter((s)=>run.parts.some((p)=>p.endedAt === s.endedAt && p.duration === s.duration));
function $3abb46ecdedeb9c5$export$3340095ed25aa42a(sessions, rule, now, merge = true, parts = (0, $11175987bff6b595$export$4503f757c36cd940)) {
    return rule?.mode === 'time' ? $3abb46ecdedeb9c5$export$c12c811c1f1eff82(sessions, rule, merge, parts) : $3abb46ecdedeb9c5$export$2638c218487d3e92(sessions, rule, now, merge, parts);
}
/** Whose time it was at that moment, or null. */ function $3abb46ecdedeb9c5$var$personAt(rule, ms) {
    const { part: part } = (0, $11175987bff6b595$export$237466b926e29c8d)(ms);
    const d = new Date(ms);
    let minute = d.getHours() * 60 + d.getMinutes();
    if (part === 'evening' && minute < (0, $11175987bff6b595$export$ee298ba1f800d2b2) * 60) minute += 1440;
    return rule.order.find((p)=>{
        const w = $3abb46ecdedeb9c5$export$b4f4373a7fbefac5(part, rule.times?.[p]?.[part]);
        return w && minute >= w[0] && minute < w[1];
    }) ?? null;
}
function $3abb46ecdedeb9c5$export$c12c811c1f1eff82(sessions, rule, merge = true, parts = (0, $11175987bff6b595$export$4503f757c36cd940)) {
    const mine = new Map();
    for (const run of (0, $11175987bff6b595$export$46754dec6e6331db)(sessions, undefined, $3abb46ecdedeb9c5$export$47a4df4f5d6231f4, parts)){
        const start = (0, $11175987bff6b595$export$73bff514fa2e162d)(run);
        // Known to the hour only: whose the whole hour is.
        const who = run.person || $3abb46ecdedeb9c5$var$personAt(rule, start);
        const sure = !!run.person || !run.hourOnly || $3abb46ecdedeb9c5$var$personAt(rule, start + 3540000) === who;
        const about = who && sure ? {
            who: who
        } : {
            who: null,
            why: sure ? 'order_outside' : 'order_vague'
        };
        if (!mine.has(about.who)) mine.set(about.who, []);
        for (const s of $3abb46ecdedeb9c5$var$unfold(run, sessions))mine.get(about.who).push({
            ...s,
            ...about
        });
    }
    const out = [];
    for (const [who, list] of mine)// One person pausing for long is still one session; of two runs
    // nobody can be named for, the second may be somebody else.
    out.push(...merge ? (0, $11175987bff6b595$export$46754dec6e6331db)(list, undefined, who ? undefined : $3abb46ecdedeb9c5$export$47a4df4f5d6231f4, parts) : list);
    return out.sort((a, b)=>a.endedAt - b.endedAt);
}
function $3abb46ecdedeb9c5$export$2638c218487d3e92(sessions, rule, now, merge = true, parts = (0, $11175987bff6b595$export$4503f757c36cd940)) {
    const places = new Map();
    for (const run of (0, $11175987bff6b595$export$46754dec6e6331db)(sessions, undefined, $3abb46ecdedeb9c5$export$47a4df4f5d6231f4, parts)){
        const { day: day, part: part } = (0, $11175987bff6b595$export$237466b926e29c8d)((0, $11175987bff6b595$export$73bff514fa2e162d)(run), parts);
        const key = `${day}|${part}`;
        if (!places.has(key)) places.set(key, {
            day: day,
            part: part,
            runs: []
        });
        places.get(key).runs.push(run);
    }
    const out = [];
    for (const { day: day, part: part, runs: runs } of places.values()){
        runs.sort((a, b)=>(0, $11175987bff6b595$export$73bff514fa2e162d)(a) - (0, $11175987bff6b595$export$73bff514fa2e162d)(b));
        const n = runs.length;
        const people = rule?.order.length ?? 0;
        // Known to the hour only, sessions have no order, and of two in one
        // hour a single one was kept.
        const vague = runs.some((s)=>s.hourOnly);
        const given = new Set(runs.map((run)=>run.person).filter(Boolean));
        const left = !rule || vague ? [] : (n >= people ? rule.order : rule.fewer[n] ?? []).filter((p)=>!given.has(p));
        const who = left.length === runs.filter((run)=>!run.person).length ? left.values() : null;
        const open = n < people && now < (0, $11175987bff6b595$export$5e063faf1968683e)(day, part, parts).end;
        const why = !rule ? 'order_unset' : n > people ? 'order_more' : vague ? 'order_vague' : 'order_fewer';
        runs.forEach((run)=>{
            const about = run.person ? {
                who: run.person
            } : who ? {
                who: who.next().value,
                ...open ? {
                    tentative: true
                } : {}
            } : {
                who: null,
                why: why
            };
            for (const s of merge ? [
                run
            ] : $3abb46ecdedeb9c5$var$unfold(run, sessions))out.push({
                ...s,
                ...about
            });
        });
    }
    return out.sort((a, b)=>a.endedAt - b.endedAt);
}
function $3abb46ecdedeb9c5$export$f002a7125f8e0407(hass, deviceId, onRule) {
    let ended = false;
    let unsubscribe = null;
    const answer = (rule, supported)=>{
        if (!ended) onRule(rule, supported);
    };
    const subscribe = hass?.connection?.subscribeMessage;
    if (typeof subscribe !== 'function') {
        answer(null, false);
        return ()=>{};
    }
    Promise.resolve(subscribe.call(hass.connection, (msg)=>answer($3abb46ecdedeb9c5$export$73ca838652de6400(msg?.value), true), {
        type: 'frontend/subscribe_system_data',
        key: $3abb46ecdedeb9c5$export$6e513bf9403b4ea7(deviceId)
    })).then((off)=>{
        if (ended) off?.();
        else unsubscribe = off;
    }).catch((e)=>{
        console.debug('toothbrush-card: the brushing order cannot be read', e);
        answer(null, false);
    });
    return ()=>{
        ended = true;
        unsubscribe?.();
        unsubscribe = null;
    };
}
function $3abb46ecdedeb9c5$export$84a3f3f0ad150afa(hass, deviceId, rule) {
    return hass.callWS({
        type: 'frontend/set_system_data',
        key: $3abb46ecdedeb9c5$export$6e513bf9403b4ea7(deviceId),
        value: rule
    });
}
// The sessions the cards on this page hold, by handle: the card editor tries
// a rule out on those the card beside it has loaded, rather than ask again.
const $3abb46ecdedeb9c5$var$held = new Map();
const $3abb46ecdedeb9c5$var$readers = new Set();
function $3abb46ecdedeb9c5$export$739cc4148ed1c8a4(deviceId, sessions, from = -Infinity) {
    if (!deviceId || !sessions) return;
    const had = $3abb46ecdedeb9c5$var$held.get(deviceId);
    const newest = sessions.at(-1)?.endedAt ?? 0;
    if (had && from > had.from && newest <= had.newest) return;
    $3abb46ecdedeb9c5$var$held.set(deviceId, {
        sessions: sessions,
        from: from,
        newest: newest
    });
    for (const read of $3abb46ecdedeb9c5$var$readers)read(deviceId);
}
const $3abb46ecdedeb9c5$export$c6bd895bbaa1f6fb = (deviceId)=>$3abb46ecdedeb9c5$var$held.get(deviceId)?.sessions || [];
function $3abb46ecdedeb9c5$export$e47f94a91a7d06e(read) {
    $3abb46ecdedeb9c5$var$readers.add(read);
    return ()=>$3abb46ecdedeb9c5$var$readers.delete(read);
}




// Which zone the card highlights, and which ones it shows as done.
//
// The second state machine that used to live inside render(). Three different
// devices want three different answers here, and the branch that runs decides
// what the four remembered values are even for:
//
//   * A handle whose integration decodes every sector itself. The reported
//     value is taken as-is and nothing has to be remembered.
//   * A handle that revisits sectors on purpose - Sonicare's White+ and Gum
//     Health walk the six zones and then return to two of them. The zone is
//     taken as-is here too, but a zone already finished has to stay finished
//     when the reading jumps backwards.
//   * Everything else, where the pre-2026.8 oralb_ble mapping had no entries
//     for sectors 5 and 6 and wrapped back to 4 instead. While brushing a
//     sector only moves forward, so a value that does not exceed the highest
//     one seen is read as the next one.
//
// Which of the three applies is passed in as two flags rather than decided
// here: this module knows nothing about integrations, only about behaviour.
/** The state a card starts with. */ function $19924b6af6e06bb0$export$e4cc5c0ab851a015() {
    return {
        highestSector: -1,
        lastRawIndex: -1,
        correctedIndex: -1,
        wasActive: false,
        visitedSectors: null
    };
}
function $19924b6af6e06bb0$export$3f32d9c2202e56e3(state) {
    return {
        ...state,
        highestSector: -1,
        lastRawIndex: -1,
        correctedIndex: -1
    };
}
function $19924b6af6e06bb0$export$ed42d00b6a9a8b37(sector) {
    const match = String(sector).match(/(\d+)/);
    if (!match) return -1;
    const index = parseInt(match[1]) - 1;
    return index >= 0 ? index : -1;
}
function $19924b6af6e06bb0$export$2c0026facbbde936(options) {
    return Array.isArray(options) && options.includes('sector_5');
}
function $19924b6af6e06bb0$export$9494d08c8f9e7fd0(prev, { rawIndex: rawIndex, active: active, maxIndex: maxIndex }) {
    let state = prev;
    // A session beginning starts from scratch rather than from the old peak.
    if (!prev.wasActive && active) state = $19924b6af6e06bb0$export$3f32d9c2202e56e3(state);
    state = {
        ...state,
        wasActive: active
    };
    if (!active || rawIndex === -1) return {
        state: $19924b6af6e06bb0$export$3f32d9c2202e56e3(state),
        index: rawIndex
    };
    // The same raw value again is the handle repeating itself, not progress -
    // without this the card would walk through the zones on its own.
    if (rawIndex === state.lastRawIndex) return {
        state: state,
        index: state.correctedIndex
    };
    state = {
        ...state,
        lastRawIndex: rawIndex
    };
    if (rawIndex > state.highestSector) state = {
        ...state,
        highestSector: rawIndex,
        correctedIndex: rawIndex
    };
    else {
        // The reading stalled or went backwards: that is the wrap, so move on.
        const corrected = Math.min(state.highestSector + 1, maxIndex);
        state = {
            ...state,
            highestSector: corrected,
            correctedIndex: corrected
        };
    }
    return {
        state: state,
        index: state.correctedIndex
    };
}
function $19924b6af6e06bb0$export$d4ffc2e2aaef11ec(prev, { rawIndex: rawIndex, active: active }) {
    if (!active) return {
        state: {
            ...prev,
            visitedSectors: null
        },
        count: 0
    };
    const visited = new Set(prev.visitedSectors || []);
    if (rawIndex >= 0) visited.add(rawIndex);
    return {
        state: {
            ...prev,
            visitedSectors: visited
        },
        count: visited.size
    };
}
function $19924b6af6e06bb0$export$fbe194d49df99db9(prev, { sector: sector, active: active, zoneCount: zoneCount, duration: duration, routineLength: routineLength, allowsRevisits: allowsRevisits = false, sectorsAreUpstreamDecoded: sectorsAreUpstreamDecoded = false }) {
    const maxIndex = zoneCount - 1;
    const rawIndex = $19924b6af6e06bb0$export$ed42d00b6a9a8b37(sector);
    if (sector === 'success') return {
        state: prev,
        index: -1,
        doneCount: null
    };
    const clamped = rawIndex >= 0 ? Math.min(rawIndex, maxIndex) : -1;
    if (allowsRevisits) {
        // Time and observation combined, taking whichever is further along, so
        // that a revisit cannot un-finish a zone: after the initial sweep the
        // raw sector jumps back, but every zone has genuinely been brushed.
        const timeBasedDone = Math.min(zoneCount, Math.floor(zoneCount * duration / routineLength));
        const visited = $19924b6af6e06bb0$export$d4ffc2e2aaef11ec(prev, {
            rawIndex: rawIndex,
            active: active
        });
        return {
            state: visited.state,
            index: clamped,
            doneCount: Math.max(timeBasedDone, visited.count)
        };
    }
    if (sectorsAreUpstreamDecoded) // Clear the workaround's latch so that falling back to it - the entity
    // going briefly unavailable - starts cleanly rather than mid-session.
    return {
        state: $19924b6af6e06bb0$export$3f32d9c2202e56e3({
            ...prev,
            wasActive: false
        }),
        index: clamped,
        doneCount: null
    };
    const corrected = $19924b6af6e06bb0$export$9494d08c8f9e7fd0(prev, {
        rawIndex: rawIndex,
        active: active,
        maxIndex: maxIndex
    });
    return {
        state: corrected.state,
        index: corrected.index,
        doneCount: null
    };
}


var $8f9412b09dbdb6ad$exports = {};
$8f9412b09dbdb6ad$exports = "ha-card {\n  font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);\n  -webkit-font-smoothing: antialiased;\n  --tb-primary: var(--primary-color, #009ac7);\n  --tb-good: var(--success-color, #43a047);\n  --tb-warn: var(--warning-color, #ffa600);\n  --tb-bad: var(--error-color, #db4437);\n  --tb-fill: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);\n  --tb-track: color-mix(in srgb, var(--disabled-color, #bdbdbd) 55%, transparent);\n  --tb-radius: var(--ha-card-features-border-radius, var(--ha-border-radius-lg, 12px));\n  overflow: visible;\n  container-type: inline-size;\n}\n\n.device-not-found {\n  color: var(--secondary-text-color);\n  padding: 16px 18px;\n  font-size: 13px;\n}\n\n.card-header {\n  box-sizing: border-box;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 4px 0 12px;\n  display: flex;\n}\n\n.card-header.tinted {\n  border-start-start-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));\n  border-start-end-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));\n  padding-bottom: 12px;\n  position: relative;\n  overflow: hidden;\n}\n\n.card-header.tinted:before {\n  content: \"\";\n  background: var(--accent-color);\n  opacity: .12;\n  pointer-events: none;\n  position: absolute;\n  inset: 0;\n}\n\n.card-header.tinted > * {\n  position: relative;\n}\n\n.header-accent {\n  border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 9999px));\n  width: 36px;\n  height: 36px;\n  color: var(--state-inactive-color, #9e9e9e);\n  --mdc-icon-size: 24px;\n  flex: none;\n  justify-content: center;\n  align-items: center;\n  transition: color .18s ease-in-out;\n  display: flex;\n  position: relative;\n}\n\n.header-accent:before {\n  content: \"\";\n  border-radius: inherit;\n  opacity: .2;\n  background: currentColor;\n  position: absolute;\n  inset: 0;\n}\n\n.header-accent > * {\n  position: relative;\n}\n\n.header-accent.active {\n  color: var(--tb-primary);\n}\n\n.header-accent.ringed {\n  box-shadow: 0 0 0 2px var(--accent-color);\n}\n\n.header-title:focus-visible {\n  box-shadow: 0 0 0 2px var(--tb-primary);\n}\n\n.header-accent.hard {\n  color: var(--tb-bad);\n}\n\n.link-badge {\n  --tb-behind: var(--ha-card-background, var(--card-background-color, #fff));\n  --tb-link: var(--tb-primary);\n  border-radius: var(--ha-border-radius-md, 8px);\n  background: color-mix(in srgb, var(--tb-link) 18%, var(--tb-behind));\n  width: 16px;\n  height: 16px;\n  color: var(--tb-link);\n  box-shadow: 0 0 0 1.5px var(--tb-behind);\n  top: -3px;\n  justify-content: center;\n  align-items: center;\n  transition: background-color .28s ease-in-out, color .28s ease-in-out;\n  display: flex;\n  position: absolute;\n  inset-inline-end: -6px;\n}\n\n.link-badge.path {\n  top: auto;\n  bottom: -3px;\n}\n\n.link-badge.off {\n  --tb-link: var(--state-inactive-color, #9e9e9e);\n}\n\n.card-header.tinted .link-badge {\n  --tb-behind: color-mix(in srgb, var(--accent-color) 12%, var(--ha-card-background, var(--card-background-color, #fff)));\n}\n\n.link-badge svg {\n  fill: currentColor;\n  width: 12px;\n  height: 12px;\n}\n\n.link-badge.linking:after {\n  content: \"\";\n  border-radius: inherit;\n  border: 1px solid var(--tb-primary);\n  animation: 1.6s ease-out infinite link-badge-ring;\n  position: absolute;\n  inset: 0;\n}\n\n@keyframes link-badge-ring {\n  from {\n    opacity: .7;\n    transform: scale(1);\n  }\n\n  to {\n    opacity: 0;\n    transform: scale(1.8);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .link-badge.linking:after {\n    opacity: .45;\n    animation: none;\n    transform: scale(1.3);\n  }\n}\n\n.header-text {\n  min-width: 0;\n}\n\n.header-state {\n  font-size: var(--ha-font-size-s, 12px);\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  line-height: 16px;\n  display: block;\n  overflow: hidden;\n}\n\n.header-state:first-letter {\n  text-transform: uppercase;\n}\n\n.header-title {\n  cursor: pointer;\n  border-radius: var(--tb-radius);\n  outline: none;\n  flex: 1;\n  align-items: center;\n  gap: 14px;\n  min-width: 0;\n  display: flex;\n}\n\n.header-title h2 {\n  font-size: var(--ha-font-size-m, 14px);\n  font-weight: var(--ha-font-weight-medium, 500);\n  letter-spacing: .1px;\n  color: var(--primary-text-color);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  margin: 0;\n  line-height: 20px;\n  overflow: hidden;\n}\n\n.header-icons {\n  flex: none;\n  align-items: center;\n  gap: 0;\n  display: flex;\n}\n\n.header-icons [role=\"button\"], .heads-btn {\n  border-radius: var(--ha-border-radius-md, 8px);\n}\n\n.header-icons svg:not(.conn-icon) {\n  width: 20px;\n  height: 20px;\n  padding: 8px;\n}\n\n.conn-icon {\n  fill: currentColor;\n  width: 20px;\n  height: 20px;\n  padding: 8px 6px;\n  transition: color .18s ease-in-out, opacity .18s ease-in-out;\n}\n\n.conn-icon.active {\n  color: var(--tb-primary);\n}\n\n.more-info-btn {\n  cursor: pointer;\n  color: var(--secondary-text-color);\n}\n\n.more-info-btn:hover {\n  color: var(--primary-text-color);\n}\n\n.init-wrap {\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  padding: 24px 0 32px;\n  display: flex;\n  overflow: hidden;\n}\n\n.init-rings {\n  flex-shrink: 0;\n  justify-content: center;\n  align-items: center;\n  width: 180px;\n  height: 180px;\n  display: flex;\n  position: relative;\n}\n\n.init-ring {\n  border: 2px solid var(--tb-primary);\n  opacity: 0;\n  border-radius: 50%;\n  animation: 3s ease-out infinite initPulse;\n  position: absolute;\n}\n\n.init-ring-1 {\n  width: 70px;\n  height: 70px;\n  animation-delay: 0s;\n}\n\n.init-ring-2 {\n  width: 70px;\n  height: 70px;\n  animation-delay: 1s;\n}\n\n.init-ring-3 {\n  width: 70px;\n  height: 70px;\n  animation-delay: 2s;\n}\n\n@keyframes initPulse {\n  0% {\n    opacity: .6;\n    width: 70px;\n    height: 70px;\n  }\n\n  100% {\n    opacity: 0;\n    width: 190px;\n    height: 190px;\n  }\n}\n\n.init-bt {\n  z-index: 1;\n  width: 52px;\n  height: 52px;\n  animation: 2s ease-in-out infinite initBtPulse;\n  position: relative;\n}\n\n.init-bt svg {\n  width: 52px;\n  height: 52px;\n}\n\n@keyframes initBtPulse {\n  0%, 100% {\n    opacity: .5;\n    transform: scale(.95);\n  }\n\n  50% {\n    opacity: 1;\n    transform: scale(1.05);\n  }\n}\n\n.init-label {\n  font-size: var(--ha-font-size-m, 14px);\n  font-weight: var(--ha-font-weight-medium, 500);\n  color: var(--primary-text-color);\n  margin-top: 6px;\n}\n\n.init-sync svg {\n  animation: 2s linear infinite sync-turn;\n}\n\n@keyframes sync-turn {\n  to {\n    transform: rotate(-360deg);\n  }\n}\n\n.sync-count {\n  font-size: var(--ha-font-size-s, 12px);\n  color: var(--secondary-text-color);\n  font-variant-numeric: tabular-nums;\n  margin-top: 4px;\n}\n\n.sync-bar {\n  background: var(--tb-track);\n  border-radius: 2px;\n  width: 140px;\n  height: 4px;\n  margin-top: 8px;\n  overflow: hidden;\n}\n\n.sync-bar-fill {\n  background: var(--tb-primary);\n  height: 100%;\n  transition: width .6s;\n}\n\n.chips-row {\n  gap: 8px;\n  padding: 12px 12px 0;\n  display: flex;\n}\n\n.chips-row.at-bottom {\n  padding: 0 12px 12px;\n}\n\n.chips-row > * {\n  flex: auto;\n  min-width: 0;\n}\n\n.chip {\n  background: var(--tb-fill);\n  border-radius: var(--tb-radius);\n  cursor: pointer;\n  grid-template-rows: auto auto;\n  grid-template-columns: auto minmax(0, 1fr);\n  align-content: center;\n  align-items: center;\n  column-gap: 6px;\n  padding: 8px;\n  transition: background .18s ease-in-out;\n  display: grid;\n}\n\n.chip:has( > .p-high), .chip:has( > .chip-icon.red) {\n  background: color-mix(in srgb, var(--tb-bad) 20%, transparent);\n}\n\n[data-resting] .chip .chip-icon.blue, [data-resting] .chip [class*=\"chip-icon int-\"] {\n  color: var(--secondary-text-color);\n}\n\n[data-resting] :is(.chip, .card-corner) .pressure-bars:is(.p-normal, .p-low) .pb {\n  background: var(--tb-track);\n}\n\n.chip:focus-visible, .header-icons [role=\"button\"]:focus-visible, .heads-btn:focus-visible, .heads-act:focus-visible, .head-date:focus-visible, .charging-wrap:focus-visible, .done-body[role=\"button\"]:focus-visible, .card-corner:focus-visible, .mode-option:focus-visible, .center-info:focus-visible {\n  outline: 2px solid var(--tb-primary);\n  outline-offset: 1px;\n}\n\n.chip-icon {\n  grid-row: 1 / 3;\n  justify-content: center;\n  align-items: center;\n  display: flex;\n}\n\n.chip-icon ha-icon {\n  --mdc-icon-size: 24px;\n}\n\n.chip-icon .brushhead-svg {\n  width: 19px;\n  height: 24px;\n}\n\n.chip-icon.green {\n  color: var(--tb-good);\n}\n\n.chip-icon.blue {\n  color: var(--tb-primary);\n}\n\n.chip-icon.amber {\n  color: var(--tb-warn);\n}\n\n.chip-icon.red {\n  color: var(--tb-bad);\n}\n\n.chip-icon.muted {\n  color: var(--disabled-text-color, #bdbdbd);\n}\n\n.chip-icon.int-low {\n  color: var(--cyan-color, #00bcd4);\n}\n\n.chip-icon.int-med {\n  color: var(--purple-color, #926bc7);\n}\n\n.chip-icon.int-high {\n  color: var(--pink-color, #e91e63);\n}\n\n.chip-icon.gold {\n  color: var(--amber-color, #ffc107);\n}\n\n.chip.mode-chip-wrap, .chip.named {\n  flex-shrink: 1000;\n  min-width: 92px;\n}\n\n.mode-chip-wrap .chip-value, .chip.named .chip-value {\n  white-space: normal;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  overflow-wrap: anywhere;\n  hyphens: auto;\n  -webkit-box-orient: vertical;\n  line-height: 1.25;\n  display: -webkit-box;\n}\n\n.chip-label, .chip-value {\n  padding-right: 1px;\n}\n\n.chip-label {\n  font-size: var(--ha-font-size-s, 12px);\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n  line-height: 16px;\n  overflow: hidden;\n}\n\n.chip-value {\n  font-size: var(--ha-font-size-m, 14px);\n  font-weight: var(--ha-font-weight-medium, 500);\n  letter-spacing: .1px;\n  color: var(--primary-text-color);\n  font-variant-numeric: tabular-nums;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  line-height: 20px;\n  overflow: hidden;\n}\n\n.chip-value.muted {\n  color: var(--disabled-text-color, #bdbdbd);\n}\n\n.chip-value:not(.prose):first-letter, .status-main:first-letter {\n  text-transform: uppercase;\n}\n\n.title-case .chip-value:not(.prose), .title-case .status-main, .title-case .zone-label {\n  text-transform: capitalize;\n}\n\n.chip-value.wrap {\n  white-space: normal;\n  font-size: var(--ha-font-size-s, 12px);\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  line-height: 1.2;\n  display: -webkit-box;\n}\n\n.pressure-bars {\n  box-sizing: border-box;\n  grid-row: 1 / 3;\n  justify-content: center;\n  align-items: flex-end;\n  gap: 2px;\n  height: 24px;\n  padding-bottom: 3px;\n  display: flex;\n}\n\n.pb {\n  background: var(--tb-track);\n  border-radius: 2px;\n  width: 4px;\n  transition: background .3s;\n}\n\n.pb:first-child {\n  height: 5px;\n}\n\n.pb:nth-child(2) {\n  height: 9px;\n}\n\n.pb:nth-child(3) {\n  height: 13px;\n}\n\n.pb:nth-child(4) {\n  height: 18px;\n}\n\n.p-low .pb:first-child {\n  background: var(--tb-warn);\n}\n\n.p-normal .pb:first-child, .p-normal .pb:nth-child(2) {\n  background: var(--tb-good);\n}\n\n.p-high .pb {\n  background: var(--tb-bad);\n}\n\n.intensity-dial {\n  width: 24px;\n  height: 24px;\n  display: block;\n}\n\n.id-track {\n  fill: none;\n  stroke: var(--tb-track);\n  stroke-width: 2.8px;\n  stroke-linecap: round;\n}\n\n.id-arc {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 2.8px;\n  stroke-linecap: round;\n  opacity: .55;\n  transition: stroke-dasharray .3s;\n}\n\n.id-needle {\n  stroke: currentColor;\n  stroke-width: 1.8px;\n  stroke-linecap: round;\n}\n\n.id-hub {\n  fill: currentColor;\n}\n\n.mode-chip-wrap {\n  position: relative;\n}\n\n.chip.selectable {\n  cursor: pointer;\n}\n\n.mode-caret {\n  opacity: .6;\n}\n\n.dropdown-backdrop {\n  z-index: 9;\n  position: fixed;\n  inset: 0;\n}\n\n.mode-dropdown {\n  z-index: 10;\n  background: linear-gradient(var(--card-background-color, #fff) 0 0), var(--primary-background-color, #fafafa);\n  backdrop-filter: blur(24px);\n  border: 1px solid var(--divider-color, #0000001f);\n  border-radius: var(--ha-border-radius-lg, 12px);\n  min-width: 180px;\n  max-height: 264px;\n  box-shadow: var(--ha-box-shadow-l, 0 16px 32px -6px #0003);\n  padding: 4px;\n  animation: .15s ease-out dropdown-in;\n  position: absolute;\n  top: calc(100% + 4px);\n  right: 0;\n  overflow-y: auto;\n}\n\n.mode-dropdown.up {\n  top: auto;\n  bottom: calc(100% + 4px);\n}\n\n.mode-dropdown.start {\n  left: 0;\n  right: auto;\n}\n\n@keyframes dropdown-in {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n.mode-option {\n  box-sizing: border-box;\n  border-radius: var(--ha-border-radius-md, 8px);\n  cursor: pointer;\n  min-height: 40px;\n  font-size: var(--ha-font-size-m, 14px);\n  color: var(--primary-text-color);\n  align-items: center;\n  gap: 12px;\n  padding: 4px 12px;\n  transition: background .15s;\n  display: flex;\n}\n\n.mode-option:hover {\n  background: var(--tb-fill);\n}\n\n.mode-option.active {\n  background: color-mix(in srgb, var(--tb-primary) 12%, transparent);\n  font-weight: var(--ha-font-weight-medium, 500);\n}\n\n.mode-option ha-icon {\n  --mdc-icon-size: 20px;\n  color: var(--secondary-text-color);\n}\n\n.mode-option.active ha-icon {\n  color: var(--tb-primary);\n}\n\n.visual-area {\n  flex-direction: column;\n  align-items: center;\n  padding: 12px;\n  display: flex;\n  position: relative;\n}\n\n.stage {\n  justify-content: center;\n  width: 100%;\n  display: flex;\n  position: relative;\n}\n\n.stage.standalone {\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n  align-items: center;\n  display: grid;\n}\n\n.stage.standalone .card-corner {\n  max-width: 100%;\n  margin: 0 auto;\n  position: static;\n}\n\n.stage.standalone .card-corner + .card-corner {\n  margin-top: 8px;\n}\n\n.tooth-wrap {\n  width: calc(224px * var(--tb-scale, 1));\n  height: calc(224px * var(--tb-scale, 1));\n  justify-content: center;\n  align-items: center;\n  display: flex;\n  position: relative;\n}\n\n.tooth-svg {\n  width: 100%;\n  height: 100%;\n}\n\n.zone {\n  fill: var(--tb-tooth-color, var(--tb-track));\n  transition: fill .3s;\n}\n\n.brushing .zone {\n  fill: var(--tb-active-color, var(--tb-primary));\n  animation: 1s ease-in-out infinite alternate brush-zone;\n}\n\n@keyframes brush-zone {\n  from {\n    opacity: var(--tb-pulse-from, .25);\n  }\n\n  to {\n    opacity: var(--tb-pulse-to, .6);\n  }\n}\n\n.done .zone {\n  fill: var(--tb-done-color, var(--tb-primary)) !important;\n}\n\n.tooth-wrap.complete .done .zone {\n  fill: var(--tb-done-color, var(--tb-good)) !important;\n}\n\n.tooth-wrap.hard .brushing .zone {\n  fill: var(--tb-bad);\n  animation-name: brush-zone-hard;\n}\n\n@keyframes brush-zone-hard {\n  from {\n    opacity: .5;\n  }\n\n  to {\n    opacity: 1;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .brushing .zone {\n    opacity: var(--tb-pulse-to, .45);\n    animation: none;\n  }\n}\n\n.covered {\n  --tb-rating: var(--tb-done-color, var(--tb-good));\n}\n\n.too_short {\n  --tb-rating: var(--tb-warn);\n}\n\n.not_brushed {\n  --tb-rating: var(--tb-tooth-color, var(--tb-track));\n}\n\n.rated .zone {\n  fill: var(--tb-rating);\n}\n\n.midline {\n  stroke: var(--ha-card-background, var(--card-background-color, #fff));\n  stroke-width: 20px;\n}\n\n.zone-seconds {\n  fill: var(--primary-text-color);\n  font-size: 22px;\n}\n\n.zone-strip {\n  background: var(--tb-rating);\n  flex: 1;\n}\n\n.zone-track .progress-seg {\n  flex-direction: column;\n  display: flex;\n}\n\n.progress-wrap {\n  --tb-zone-bar: 8px;\n}\n\n.progress-wrap.bar-bold {\n  --tb-zone-bar: 12px;\n}\n\n.progress-wrap.bar-xl {\n  --tb-zone-bar: 16px;\n}\n\n.progress-track.zone-track {\n  height: calc(var(--tb-zone-bar) * var(--tb-scale, 1));\n}\n\n.zone-list {\n  color: var(--primary-text-color);\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 10px;\n  font-size: 13px;\n  line-height: 18px;\n  display: flex;\n}\n\n.zone-list > div {\n  align-items: baseline;\n  gap: 8px;\n  display: flex;\n}\n\n.zone-list b {\n  font-weight: var(--ha-font-weight-medium, 500);\n}\n\n.zone-dot {\n  background: var(--tb-rating);\n  border-radius: 50%;\n  flex: none;\n  width: 10px;\n  height: 10px;\n}\n\n.center-info {\n  text-align: center;\n  cursor: pointer;\n  border-radius: var(--ha-border-radius-md, 8px);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n\n.zone-label {\n  font-size: calc(var(--ha-font-size-m, 14px) * var(--tb-scale, 1));\n  font-weight: var(--ha-font-weight-medium, 500);\n  letter-spacing: .1px;\n  color: var(--primary-text-color);\n  line-height: 1.3;\n  display: block;\n}\n\n.zone-label.complete {\n  color: var(--tb-good);\n}\n\n.zone-label.hard {\n  color: var(--tb-bad);\n}\n\n.zone-label:first-letter {\n  text-transform: uppercase;\n}\n\n.tooth-wrap .zone-label {\n  width: calc(118px * var(--tb-scale, 1));\n  text-wrap: balance;\n  position: absolute;\n  bottom: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n}\n\n.timer-target {\n  font-size: calc(var(--ha-font-size-m, 14px) * var(--tb-scale, 1));\n  letter-spacing: .1px;\n  font-variant-numeric: tabular-nums;\n  color: var(--secondary-text-color);\n  line-height: 1.3;\n  display: block;\n}\n\n.timer-target.hard {\n  color: var(--tb-bad);\n  font-weight: var(--ha-font-weight-medium, 500);\n}\n\n.timer-target.hard:first-letter {\n  text-transform: uppercase;\n}\n\n.tooth-wrap .timer-target {\n  white-space: nowrap;\n  position: absolute;\n  top: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n}\n\n.timer-display {\n  font-size: calc(var(--ha-font-size-5xl, 40px) * var(--tb-scale, 1));\n  font-weight: var(--ha-font-weight-normal, 400);\n  color: var(--primary-text-color);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.1;\n}\n\n.center-info.standalone {\n  position: static;\n  transform: none;\n}\n\n.center-info.standalone .timer-display {\n  font-size: calc(56px * var(--tb-scale, 1));\n}\n\n.status-row {\n  grid-template-columns: auto 1fr auto;\n  align-items: center;\n  width: 100%;\n  margin-top: 12px;\n  display: grid;\n}\n\n.status-row .card-corner {\n  position: static;\n}\n\n.status-main {\n  text-align: center;\n  font-size: calc(var(--ha-font-size-m, 14px) * var(--tb-scale, 1));\n  font-weight: var(--ha-font-weight-medium, 500);\n  letter-spacing: .1px;\n  color: var(--primary-text-color);\n  line-height: 1.43;\n}\n\n.progress-wrap {\n  box-sizing: border-box;\n  opacity: 0;\n  width: 100%;\n  height: 0;\n  transition: opacity .4s, height .4s;\n  overflow: hidden;\n}\n\n.progress-wrap.visible {\n  opacity: 1;\n  height: auto;\n  margin-top: 12px;\n}\n\n.progress-track {\n  height: calc(var(--tb-bar-height, 4px) * var(--tb-scale, 1));\n  gap: 4px;\n  display: flex;\n}\n\n.progress-wrap.bar-bold {\n  --tb-bar-height: 8px;\n}\n\n.progress-wrap.bar-xl {\n  --tb-bar-height: 12px;\n}\n\n.progress-seg {\n  background: var(--tb-track);\n  border-radius: calc(var(--tb-bar-height, 4px) * var(--tb-scale, 1) / 2);\n  flex: 1;\n  overflow: hidden;\n}\n\n.progress-fill {\n  border-radius: calc(var(--tb-bar-height, 4px) * var(--tb-scale, 1) / 2);\n  background: var(--tb-done-color, var(--tb-primary));\n  height: 100%;\n  transition: width .5s;\n}\n\n.progress-wrap.complete .progress-fill {\n  background: var(--tb-done-color, var(--tb-good));\n}\n\n.done-badge {\n  box-sizing: border-box;\n  border-radius: var(--tb-radius);\n  min-height: 56px;\n  color: var(--tb-tone);\n  --tb-tone: var(--tb-good);\n  margin: 0 12px 12px;\n  padding: 8px 4px 8px 12px;\n  display: none;\n  position: relative;\n  overflow: hidden;\n}\n\n.done-badge:before {\n  content: \"\";\n  background: var(--tb-tone);\n  opacity: .12;\n  pointer-events: none;\n  position: absolute;\n  inset: 0;\n}\n\n.done-dismiss {\n  z-index: 1;\n  cursor: pointer;\n  width: 40px;\n  height: 40px;\n  color: var(--secondary-text-color);\n  background: none;\n  border: none;\n  border-radius: 50%;\n  padding: 0;\n  font-size: 20px;\n  line-height: 1;\n  position: absolute;\n  top: 50%;\n  right: 4px;\n  transform: translateY(-50%);\n}\n\n.done-dismiss:hover {\n  color: var(--primary-text-color);\n}\n\n.done-badge.show {\n  animation: .4s cubic-bezier(.34, 1.56, .64, 1) pop-in;\n  display: block;\n}\n\n@keyframes pop-in {\n  from {\n    opacity: 0;\n    transform: scaleY(.7);\n  }\n\n  to {\n    opacity: 1;\n    transform: scaleY(1);\n  }\n}\n\n.done-badge p {\n  font-size: var(--ha-font-size-m, 14px);\n  font-weight: var(--ha-font-weight-medium, 500);\n  letter-spacing: .1px;\n  color: var(--primary-text-color);\n  margin: 0;\n  line-height: 20px;\n}\n\n.done-badge span {\n  font-size: var(--ha-font-size-s, 12px);\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  line-height: 16px;\n}\n\n.done-badge p > span:first-child {\n  font-size: inherit;\n  letter-spacing: inherit;\n  color: inherit;\n}\n\n.done-age {\n  font-size: var(--ha-font-size-s, 12px);\n  font-weight: var(--ha-font-weight-normal, 400);\n  color: var(--secondary-text-color);\n  display: inline-block;\n}\n\n.done-reading {\n  vertical-align: -2px;\n  width: 13px;\n  height: 13px;\n  color: var(--tb-primary);\n  animation: 2s linear infinite sync-turn;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .done-reading {\n    animation: none;\n  }\n}\n\n.done-badge.aborted {\n  --tb-tone: var(--tb-warn);\n}\n\n.done-badge.severe {\n  --tb-tone: var(--tb-bad);\n}\n\n.done-body {\n  justify-content: flex-start;\n  align-items: center;\n  gap: 12px;\n  min-height: 40px;\n  padding-right: 44px;\n  display: flex;\n  position: relative;\n}\n\n.done-face {\n  flex-direction: column;\n  flex: none;\n  align-items: center;\n  gap: 1px;\n  display: flex;\n}\n\n.done-smiley {\n  width: 32px;\n  height: 32px;\n}\n\n.done-text {\n  text-align: left;\n  text-wrap: pretty;\n}\n\n.done-face-code {\n  letter-spacing: -.02em;\n  color: var(--disabled-text-color, #bdbdbd);\n  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;\n  font-size: 8.5px;\n  line-height: 1;\n}\n\n.done-smiley.green {\n  color: var(--tb-good);\n}\n\n.done-smiley.amber {\n  color: var(--tb-warn);\n}\n\n.done-smiley.red {\n  color: var(--tb-bad);\n}\n\n.done-smiley.muted {\n  color: var(--disabled-text-color, #bdbdbd);\n}\n\n.done-score {\n  --mdc-icon-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n\n.done-face-value {\n  font-size: 12px;\n  font-weight: var(--ha-font-weight-medium, 500);\n  line-height: 1;\n}\n\n.done-score.red, .done-face-value.red {\n  color: var(--tb-bad);\n}\n\n.done-score.amber, .done-face-value.amber {\n  color: var(--tb-warn);\n}\n\n.done-score.gold, .done-face-value.gold {\n  color: var(--amber-color, #ffc107);\n}\n\n.card-corner {\n  width: calc(76px * var(--tb-scale, 1));\n  cursor: pointer;\n  z-index: 1;\n  flex-direction: column;\n  align-items: center;\n  display: flex;\n  position: absolute;\n}\n\n.card-corner.tl {\n  top: 0;\n  left: -4px;\n}\n\n.card-corner.tr {\n  top: 0;\n  right: -4px;\n}\n\n.card-corner.bl {\n  bottom: 0;\n  left: -4px;\n}\n\n.card-corner.br {\n  bottom: 0;\n  right: -4px;\n}\n\n.corner-ico .intensity-dial {\n  width: 100%;\n  height: 100%;\n}\n\n.corner-ico .pressure-bars {\n  width: 100%;\n  height: 100%;\n  transform: scale(var(--tb-scale, 1));\n  transform-origin: center;\n}\n\n.corner-ico {\n  --mdc-icon-size: calc(22px * var(--tb-scale, 1));\n  width: calc(22px * var(--tb-scale, 1));\n  height: calc(22px * var(--tb-scale, 1));\n}\n\n.corner-lbl {\n  font-size: calc(var(--ha-font-size-xs, 10px) * var(--tb-scale, 1));\n  letter-spacing: .1px;\n  color: var(--secondary-text-color);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 100%;\n  margin-top: 2px;\n  line-height: 1.4;\n  overflow: hidden;\n}\n\n.corner-val {\n  font-size: calc(var(--ha-font-size-s, 12px) * var(--tb-scale, 1));\n  font-weight: var(--ha-font-weight-medium, 500);\n  color: var(--primary-text-color);\n  font-variant-numeric: tabular-nums;\n  text-align: center;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  overflow-wrap: anywhere;\n  hyphens: auto;\n  -webkit-box-orient: vertical;\n  max-width: 100%;\n  line-height: 1.25;\n  display: -webkit-box;\n  overflow: hidden;\n}\n\n.corner-val.wrap {\n  white-space: normal;\n  font-size: calc(10px * var(--tb-scale, 1));\n  text-align: center;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  line-height: 1.15;\n  display: -webkit-box;\n}\n\n.corner-ico.green {\n  color: var(--tb-good);\n}\n\n.corner-ico.blue {\n  color: var(--tb-primary);\n}\n\n.corner-ico.amber {\n  color: var(--tb-warn);\n}\n\n.corner-ico.red {\n  color: var(--tb-bad);\n}\n\n.corner-ico.muted, .corner-val.muted {\n  color: var(--disabled-text-color, #bdbdbd);\n}\n\n.corner-ico.int-low {\n  color: var(--cyan-color, #00bcd4);\n}\n\n.corner-ico.int-med {\n  color: var(--purple-color, #926bc7);\n}\n\n.corner-ico.int-high {\n  color: var(--pink-color, #e91e63);\n}\n\n.corner-ico.gold {\n  color: var(--amber-color, #ffc107);\n}\n\n.brushhead-svg {\n  width: calc(17px * var(--tb-scale, 1));\n  height: calc(22px * var(--tb-scale, 1));\n}\n\n.brushhead-pct {\n  font-size: 9px;\n  font-weight: var(--ha-font-weight-medium, 500);\n  color: var(--secondary-text-color);\n}\n\n@container (width >= 351px) and (width <= 560px) {\n  .chips-row.four-chips .chip {\n    grid-template-rows: auto auto auto;\n    grid-template-columns: 1fr;\n    justify-items: center;\n    row-gap: 2px;\n    padding: 8px 4px;\n  }\n\n  .chips-row.four-chips .chip-icon, .chips-row.four-chips .pressure-bars {\n    grid-row: auto;\n  }\n\n  .chips-row.four-chips .chip-label, .chips-row.four-chips .chip-value {\n    text-align: center;\n    max-width: 100%;\n  }\n}\n\n@container (width <= 350px) {\n  .chips-row.four-chips > .chip {\n    flex: 1 1 0;\n    min-width: 0;\n  }\n\n  .chip {\n    grid-template-columns: 1fr;\n    justify-items: center;\n    row-gap: 0;\n    padding: 8px 4px;\n    position: relative;\n  }\n\n  .chip-icon, .pressure-bars {\n    grid-row: auto;\n  }\n\n  .chip-label {\n    display: none;\n  }\n\n  .chip-value, .chip-value.wrap {\n    max-width: 100%;\n    font-size: var(--ha-font-size-s, 12px);\n    text-align: center;\n    line-height: 16px;\n  }\n\n  .tooth-wrap {\n    width: calc(180px * var(--tb-scale, 1));\n    height: calc(180px * var(--tb-scale, 1));\n  }\n\n  .timer-display {\n    font-size: calc(26px * var(--tb-scale, 1));\n  }\n\n  .card-corner {\n    width: calc(62px * var(--tb-scale, 1));\n  }\n\n  .card-corner.tl, .card-corner.bl {\n    left: -8px;\n  }\n\n  .card-corner.tr, .card-corner.br {\n    right: -8px;\n  }\n}\n\n@container (width <= 270px) {\n  .tooth-wrap {\n    width: calc(152px * var(--tb-scale, 1));\n    height: calc(152px * var(--tb-scale, 1));\n  }\n\n  .tooth-wrap .timer-display {\n    font-size: calc(22px * var(--tb-scale, 1));\n  }\n\n  .tooth-wrap .zone-label {\n    width: calc(88px * var(--tb-scale, 1));\n    font-size: calc(var(--ha-font-size-s, 12px) * var(--tb-scale, 1));\n  }\n\n  .tooth-wrap .timer-target {\n    font-size: calc(var(--ha-font-size-s, 12px) * var(--tb-scale, 1));\n  }\n\n  .card-corner {\n    width: calc(52px * var(--tb-scale, 1));\n  }\n\n  .chips-row {\n    gap: 6px;\n  }\n\n  .chip.mode-chip-wrap, .chip.named {\n    min-width: 64px;\n  }\n\n  .done-body {\n    gap: 8px;\n  }\n\n  .done-smiley {\n    width: 24px;\n    height: 24px;\n  }\n}\n\n.daily-panel {\n  width: 100%;\n  min-height: calc(210px * var(--tb-scale, 1));\n  box-sizing: border-box;\n  grid-template-rows: auto 1fr;\n  align-items: center;\n  display: grid;\n}\n\n.daily-head {\n  text-align: center;\n}\n\n.daily-sum {\n  font-size: calc(18px * var(--tb-scale, 1));\n  font-variant-numeric: tabular-nums;\n  color: var(--primary-text-color);\n  margin-top: 2px;\n}\n\n.daily-rings {\n  justify-content: center;\n  align-items: center;\n  gap: calc(18px * var(--tb-scale, 1));\n  flex-wrap: wrap;\n  margin-top: 12px;\n  display: flex;\n}\n\n.daily-rings:has( > :nth-child(3)):not(.many) {\n  gap: 8px;\n}\n\n.daily-rings:has( > :nth-child(3)):not(.many) .daily-ring {\n  width: min(calc(104px * var(--tb-scale, 1)), calc(33cqi - 28px));\n  height: min(calc(104px * var(--tb-scale, 1)), calc(33cqi - 28px));\n}\n\n.daily-rings:has( > :nth-child(4)):not(.many) .daily-ring {\n  width: min(calc(104px * var(--tb-scale, 1)), calc(25cqi - 26px));\n  height: min(calc(104px * var(--tb-scale, 1)), calc(25cqi - 26px));\n}\n\n.daily-rings:has( > :nth-child(3)):not(:has( > :nth-child(5))):not(.many) {\n  flex-wrap: nowrap;\n  align-items: start;\n}\n\n.daily-rings:has( > :nth-child(3)):not(:has( > :nth-child(5))):not(.many) .daily-slot {\n  min-width: 0;\n}\n\n.daily-rings:has( > :nth-child(3)):not(:has( > :nth-child(5))):not(.many) .daily-when {\n  text-align: center;\n}\n\n.daily-slot {\n  font: inherit;\n  color: inherit;\n  background: none;\n  border: 0;\n  border-radius: 14px;\n  justify-items: center;\n  gap: 2px;\n  padding: 4px 6px;\n  display: grid;\n}\n\nbutton.daily-slot {\n  cursor: pointer;\n}\n\nbutton.daily-slot:active {\n  background: var(--tb-fill);\n}\n\nbutton.daily-slot:focus-visible {\n  outline: 2px solid var(--tb-primary);\n}\n\n.daily-ring {\n  width: min(calc(104px * var(--tb-scale, 1)), calc(50cqi - 44px));\n  height: min(calc(104px * var(--tb-scale, 1)), calc(50cqi - 44px));\n  color: var(--tb-good);\n}\n\n.daily-ring.stopped {\n  color: var(--tb-bad);\n}\n\n.daily-ring.stopped .daily-track {\n  stroke: color-mix(in srgb, var(--tb-bad) 20%, transparent);\n}\n\n.daily-track {\n  fill: none;\n  stroke: var(--tb-tooth-color, var(--tb-track));\n  stroke-width: 9px;\n}\n\n.daily-track.dashed {\n  stroke: var(--disabled-text-color, #bdbdbd);\n  stroke-width: 5px;\n  stroke-linecap: round;\n  stroke-dasharray: .01 11.51;\n}\n\n.daily-arc {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 9px;\n  stroke-linecap: round;\n}\n\n.daily-high {\n  fill: none;\n  stroke: var(--tb-warn);\n  stroke-width: 1.15px;\n}\n\n.daily-high:not(.firm) {\n  stroke-width: 3.5px;\n}\n\n.daily-ring-text {\n  text-anchor: middle;\n  fill: var(--primary-text-color);\n  font-variant-numeric: tabular-nums;\n  font-size: 24px;\n}\n\n.daily-ring.empty .daily-ring-text {\n  fill: var(--secondary-text-color);\n}\n\n.daily-ring-touchup {\n  text-anchor: middle;\n  fill: var(--secondary-text-color);\n  font-variant-numeric: tabular-nums;\n  font-size: 15px;\n}\n\n.timer-touchup {\n  font-size: calc(12px * var(--tb-scale, 1));\n  color: var(--secondary-text-color);\n  font-variant-numeric: tabular-nums;\n  margin-top: 2px;\n}\n\n.daily-part {\n  width: calc(13px * var(--tb-scale, 1));\n  height: calc(13px * var(--tb-scale, 1));\n  vertical-align: -2px;\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 2px;\n  margin-right: 4px;\n}\n\n.daily-extra {\n  font-size: .9em;\n}\n\n.daily-slot.missed .daily-track {\n  stroke: var(--tb-tooth-color, var(--tb-track));\n  stroke-width: 9px;\n  stroke-dasharray: none;\n}\n\n.daily-slot.missed .daily-when {\n  color: var(--primary-text-color);\n}\n\n.daily-slot.unknown .daily-track {\n  stroke-width: 2.5px;\n}\n\n.daily-slot.unknown .daily-ring {\n  opacity: .5;\n}\n\n.daily-when {\n  font-size: calc(var(--ha-font-size-s, 12px) * var(--tb-scale, 1));\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.35;\n}\n\n.week-panel {\n  width: 100%;\n  min-height: calc(210px * var(--tb-scale, 1));\n  box-sizing: border-box;\n  align-content: center;\n  display: grid;\n}\n\n.week-nav {\n  text-align: left;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  display: grid;\n}\n\n.view-head-lead {\n  grid-area: 1 / 1 / 3;\n  margin-right: 4px;\n}\n\n.view-head-text {\n  grid-area: 1 / 2;\n  justify-items: start;\n  min-width: 0;\n  display: grid;\n}\n\n.view-head-actions {\n  margin: calc(-8px * var(--tb-scale, 1)) -8px calc(-8px * var(--tb-scale, 1)) 0;\n  grid-area: 1 / 3;\n  align-items: center;\n  gap: 2px;\n  display: flex;\n}\n\n.week-nav > .daily-sum {\n  grid-area: 2 / 2 / auto / -1;\n}\n\n.view-title {\n  font-size: calc(var(--ha-font-size-m, 14px) * var(--tb-scale, 1));\n  font-weight: var(--ha-font-weight-medium, 500);\n  letter-spacing: .1px;\n  color: var(--primary-text-color);\n  line-height: 1.43;\n}\n\n.week-arrow, .week-title {\n  font: inherit;\n  color: var(--primary-text-color);\n  cursor: pointer;\n  background: none;\n  border: 0;\n  border-radius: 8px;\n}\n\n.week-arrow {\n  width: calc(36px * var(--tb-scale, 1));\n  height: calc(36px * var(--tb-scale, 1));\n  color: var(--secondary-text-color);\n  border-radius: 50%;\n  flex: none;\n  place-items: center;\n  padding: 0;\n  line-height: 1;\n  display: grid;\n}\n\n.week-arrow svg {\n  width: calc(22px * var(--tb-scale, 1));\n  height: calc(22px * var(--tb-scale, 1));\n  fill: currentColor;\n}\n\n.week-arrow:not(:disabled):hover {\n  background: var(--tb-fill);\n  color: var(--primary-text-color);\n}\n\n.week-arrow:disabled {\n  opacity: .35;\n  cursor: default;\n}\n\n.week-title {\n  text-align: left;\n  margin: -10px 0;\n  padding: 10px 0;\n}\n\n.week-title:disabled {\n  cursor: default;\n  color: inherit;\n}\n\n.week-title.paged .view-title {\n  color: var(--tb-primary);\n}\n\n.week-nav .daily-sum {\n  font-size: calc(var(--ha-font-size-s, 12px) * var(--tb-scale, 1));\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  margin-top: 0;\n  line-height: 1.35;\n}\n\n.week-avg {\n  color: inherit;\n  white-space: nowrap;\n}\n\n.week-grid {\n  grid-template-columns: calc(20px * var(--tb-scale, 1)) repeat(7, minmax(0, 1fr));\n  align-items: center;\n  row-gap: 4px;\n  margin-top: 10px;\n  display: grid;\n}\n\n.week-row-icon {\n  padding-bottom: calc(8px * var(--tb-scale, 1));\n  justify-content: center;\n  display: flex;\n}\n\n.week-row-icon svg {\n  width: calc(14px * var(--tb-scale, 1));\n  height: calc(14px * var(--tb-scale, 1));\n  fill: none;\n  stroke: var(--secondary-text-color);\n  stroke-width: 2px;\n}\n\n.week-place {\n  height: calc(28px * var(--tb-scale, 1));\n  font: inherit;\n  color: inherit;\n  background: none;\n  border: 0;\n  border-radius: 8px;\n  justify-content: center;\n  align-items: center;\n  gap: 1px;\n  padding: 0;\n  display: flex;\n}\n\nbutton.week-place {\n  cursor: pointer;\n}\n\nbutton.week-place:active {\n  background: var(--tb-fill);\n}\n\nbutton.week-place:focus-visible {\n  outline: 2px solid var(--tb-primary);\n}\n\n.week-pill {\n  min-width: calc(20px * var(--tb-scale, 1));\n  max-width: calc(30px * var(--tb-scale, 1));\n  height: calc(14px * var(--tb-scale, 1));\n  box-sizing: border-box;\n  background: var(--tb-track);\n  border-radius: 7px;\n  flex: auto;\n  display: block;\n  position: relative;\n  overflow: hidden;\n}\n\n.week-fill {\n  background: var(--tb-good);\n  opacity: .25;\n  height: 100%;\n  display: block;\n}\n\n.week-fill.stopped {\n  background: var(--tb-bad);\n  opacity: .35;\n}\n\n.week-pill.stopped {\n  background-color: color-mix(in srgb, var(--tb-bad) 20%, transparent);\n}\n\n.week-place.done .week-pill:not(.stopped) {\n  background: color-mix(in srgb, var(--tb-good) 20%, transparent);\n}\n\n.week-place.done .week-fill.full {\n  opacity: 0;\n}\n\n.week-place.missed .week-pill, .week-key-pill.missed {\n  background: var(--tb-track);\n}\n\n.week-place.open .week-pill {\n  border: 1.5px dashed var(--secondary-text-color);\n  opacity: .7;\n  background: none;\n}\n\n.week-place.unknown .week-pill, .week-key-pill.unknown {\n  border: 1.5px dotted var(--secondary-text-color);\n  opacity: .5;\n  background: none;\n}\n\n.week-extra {\n  text-align: center;\n  min-height: calc(12px * var(--tb-scale, 1));\n  font-size: calc(10px * var(--tb-scale, 1));\n  color: var(--secondary-text-color);\n}\n\n.week-key {\n  font-size: calc(11px * var(--tb-scale, 1));\n  color: var(--secondary-text-color);\n  justify-items: center;\n  gap: 2px;\n  margin-top: 6px;\n  display: grid;\n}\n\n.week-key-row {\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 2px 12px;\n  display: flex;\n}\n\n.week-key-row > span {\n  align-items: center;\n  gap: 4px;\n  display: inline-flex;\n}\n\n.week-key-pill {\n  box-sizing: border-box;\n  width: calc(18px * var(--tb-scale, 1));\n  height: calc(10px * var(--tb-scale, 1));\n  background: color-mix(in srgb, var(--tb-good) 45%, transparent);\n  border-radius: 5px;\n  display: inline-block;\n}\n\n.week-key-pill.stopped {\n  background: linear-gradient(90deg, color-mix(in srgb, var(--tb-bad) 60%, transparent) 55%, color-mix(in srgb, var(--tb-bad) 20%, transparent) 55%);\n}\n\n.week-label {\n  text-align: center;\n  font-size: calc(12px * var(--tb-scale, 1));\n  color: var(--secondary-text-color);\n}\n\n.week-label.today {\n  color: var(--primary-text-color);\n  font-weight: var(--ha-font-weight-medium, 500);\n}\n\n.week-note {\n  min-height: calc(16px * var(--tb-scale, 1));\n  text-align: center;\n  font-size: calc(var(--ha-font-size-s, 12px) * var(--tb-scale, 1));\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  margin-top: 2px;\n  line-height: 1.35;\n}\n\n.done-countdown {\n  height: 3px;\n  position: absolute;\n  bottom: -8px;\n  left: -12px;\n  right: -4px;\n  overflow: hidden;\n}\n\n.done-countdown > span {\n  background: var(--tb-tone);\n  opacity: .6;\n  transform-origin: 0;\n  width: 100%;\n  height: 100%;\n  animation-name: done-countdown;\n  animation-timing-function: linear;\n  animation-fill-mode: forwards;\n  display: block;\n}\n\n@keyframes done-countdown {\n  from {\n    transform: scaleX(1);\n  }\n\n  to {\n    transform: scaleX(0);\n  }\n}\n\n.done-body.tap {\n  cursor: pointer;\n}\n\n.daily-chevron {\n  fill: none;\n  width: 16px;\n  height: 16px;\n  stroke: var(--secondary-text-color);\n  stroke-width: 2.4px;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  flex: none;\n}\n\n.done-body .daily-chevron {\n  position: absolute;\n  top: 50%;\n  right: 12px;\n  transform: translateY(-50%);\n}\n\n.done-badge span.done-high {\n  color: var(--primary-text-color);\n  font-weight: var(--ha-font-weight-medium, 500);\n  white-space: nowrap;\n}\n\n.done-badge.quiet {\n  --tb-tone: var(--disabled-color, #bdbdbd);\n}\n\n.done-badge.quiet:before {\n  opacity: .2;\n}\n\n.done-open {\n  cursor: pointer;\n  background: none;\n  border: 0;\n  border-radius: 50%;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  display: grid;\n  position: absolute;\n  top: 50%;\n  right: 0;\n  transform: translateY(-50%);\n}\n\n.done-open:hover .daily-nav, .done-open:focus-visible .daily-nav, .done-body.tap:hover .daily-nav {\n  fill: var(--primary-text-color, #fff);\n}\n\n.done-open:focus-visible {\n  outline: 2px solid var(--tb-primary);\n  outline-offset: -2px;\n}\n\n.done-open .daily-chevron, .done-open .daily-nav {\n  position: static;\n  transform: none;\n}\n\n.done-body > .done-give {\n  right: 36px;\n}\n\n.done-body:has( > .done-give) {\n  padding-right: 76px;\n}\n\n.done-give.lit .daily-nav, .done-give.lit:hover .daily-nav {\n  fill: var(--tb-primary);\n}\n\n.done-give.lit:before {\n  content: \"\";\n  background: var(--tb-primary);\n  opacity: .16;\n  border-radius: 50%;\n  position: absolute;\n  inset: 4px;\n}\n\n.give-place {\n  position: relative;\n}\n\n.give-list {\n  z-index: 6;\n  box-sizing: border-box;\n  border: 1px solid var(--divider-color);\n  border-radius: var(--tb-radius);\n  background: var(--card-background-color, #fff);\n  min-width: 220px;\n  max-width: calc(100% - 32px);\n  position: absolute;\n  bottom: calc(100% - 4px);\n  right: 16px;\n  overflow: hidden;\n  box-shadow: 0 2px 6px #0003, 0 6px 20px #0000003d;\n}\n\n.give-row {\n  width: 100%;\n  min-height: 44px;\n  font: inherit;\n  font-size: var(--ha-font-size-m, 14px);\n  text-align: left;\n  color: var(--primary-text-color);\n  cursor: pointer;\n  background: none;\n  border: 0;\n  align-items: center;\n  gap: 12px;\n  padding: 6px 14px;\n  display: flex;\n}\n\n.give-row + .give-row {\n  border-top: 1px solid var(--divider-color);\n}\n\n.give-row:hover {\n  background: var(--tb-fill);\n}\n\n.give-row:focus-visible {\n  outline: 2px solid var(--tb-primary);\n  outline-offset: -2px;\n}\n\n.give-row[disabled] {\n  opacity: .5;\n  cursor: default;\n}\n\n.give-row svg {\n  width: 20px;\n  height: 20px;\n  fill: var(--secondary-text-color);\n  flex: none;\n}\n\n.give-row.on svg {\n  fill: var(--tb-primary);\n}\n\n.give-name {\n  overflow-wrap: anywhere;\n  flex: 1;\n  min-width: 0;\n}\n\n.give-note {\n  font-size: var(--ha-font-size-s, 12px);\n  color: var(--secondary-text-color);\n}\n\n.give-error {\n  font-size: var(--ha-font-size-s, 12px);\n  color: var(--error-color, #db4437);\n  padding: 8px 14px;\n}\n\n.done-body.give-done {\n  justify-content: space-between;\n  padding-right: 8px;\n}\n\n.give-done .heads-act {\n  color: var(--primary-text-color);\n  flex: none;\n}\n\n.done-dismiss + .done-body.tap {\n  padding-right: 84px;\n}\n\n.done-dismiss + .done-body.tap > .daily-nav {\n  right: 50px;\n}\n\n.daily-nav {\n  width: 20px;\n  height: 20px;\n  fill: var(--secondary-text-color);\n  flex: none;\n}\n\n.done-body .daily-nav {\n  position: absolute;\n  top: 50%;\n  right: 10px;\n  transform: translateY(-50%);\n}\n\n.week-place.picked, .daily-slot.picked {\n  background: var(--tb-fill);\n}\n\n.week-panel .week-place.picked {\n  border-radius: var(--ha-border-radius-lg, 12px);\n}\n\n.daily-slot.picked {\n  background: var(--tb-fill);\n  border-radius: 14px;\n}\n\nbutton.week-label, button.week-extra {\n  font: inherit;\n  cursor: pointer;\n  background: none;\n  border: 0;\n  padding: 0;\n}\n\nbutton.week-label {\n  font-size: calc(12px * var(--tb-scale, 1));\n  color: var(--secondary-text-color);\n}\n\nbutton.week-label.today {\n  color: var(--primary-text-color);\n}\n\nbutton.week-label:hover, button.week-extra:hover, .daily-extra:hover {\n  color: var(--primary-text-color);\n  text-decoration: underline;\n}\n\nbutton.week-extra {\n  font-size: calc(10px * var(--tb-scale, 1));\n  color: var(--secondary-text-color);\n}\n\n.daily-extra {\n  cursor: pointer;\n}\n\n.day-all-back {\n  place-items: center;\n  display: grid;\n}\n\n.key-ring {\n  width: calc(14px * var(--tb-scale, 1));\n  height: calc(14px * var(--tb-scale, 1));\n  color: var(--tb-good);\n  flex: none;\n}\n\n.key-ring.stopped {\n  color: var(--tb-bad);\n}\n\n.key-ring.empty .key-ring-track {\n  stroke-dasharray: 2.4 2.6;\n}\n\n.key-ring.empty.missed .key-ring-track {\n  stroke-dasharray: none;\n}\n\n.key-ring.empty.unknown {\n  opacity: .6;\n}\n\n.key-ring.empty.unknown .key-ring-track {\n  stroke: var(--secondary-text-color);\n  stroke-width: 2px;\n  stroke-dasharray: .8 2.6;\n}\n\n.key-ring-track, .key-ring-arc {\n  fill: none;\n  stroke-width: 3.2px;\n}\n\n.key-ring-track {\n  stroke: var(--tb-tooth-color, var(--tb-track));\n}\n\n.key-ring.stopped .key-ring-track {\n  stroke: color-mix(in srgb, var(--tb-bad) 20%, transparent);\n}\n\n.key-ring-arc {\n  stroke: currentColor;\n  stroke-linecap: round;\n}\n\n.key-ring-frame {\n  fill: none;\n  stroke: var(--tb-warn);\n  stroke-width: 1.2px;\n}\n\n.key-ring-frame.high {\n  stroke-width: 2.4px;\n}\n\n.day-all-back:hover .daily-nav {\n  fill: var(--primary-text-color, #fff);\n}\n\n.daily-rings.many {\n  gap: calc(8px * var(--tb-scale, 1));\n}\n\n.daily-rings.many .daily-ring {\n  width: calc(64px * var(--tb-scale, 1));\n  height: calc(64px * var(--tb-scale, 1));\n}\n\n.legend-btn {\n  color: var(--secondary-text-color);\n  place-items: center;\n  display: grid;\n}\n\n.legend-btn svg {\n  width: calc(18px * var(--tb-scale, 1));\n  height: calc(18px * var(--tb-scale, 1));\n  fill: currentColor;\n}\n\n.legend-btn.open, .legend-btn:hover {\n  color: var(--tb-primary);\n}\n\n.legend-backdrop {\n  z-index: 2;\n  position: absolute;\n  inset: 0;\n}\n\n.visual-area:has(.legend-sheet) {\n  visibility: hidden;\n}\n\n.visual-area:has(.legend-sheet) .legend-backdrop, .visual-area:has(.legend-sheet) .legend-sheet {\n  visibility: visible;\n}\n\n.visual-area:has(.legend-sheet) .legend-sheet {\n  background: none;\n}\n\n.legend-sheet {\n  z-index: 3;\n  scrollbar-width: thin;\n  box-sizing: border-box;\n  background: var(--ha-card-background, var(--card-background-color, #fff));\n  font-size: calc(12px * var(--tb-scale, 1));\n  color: var(--primary-text-color);\n  text-align: left;\n  outline: none;\n  padding: 10px 18px;\n  position: absolute;\n  inset: 0;\n  overflow-y: auto;\n}\n\n.legend-head {\n  font-size: calc(var(--ha-font-size-m, 14px) * var(--tb-scale, 1));\n  font-weight: var(--ha-font-weight-medium, 500);\n  letter-spacing: .1px;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 2px;\n  display: flex;\n}\n\n.legend-close {\n  color: var(--secondary-text-color);\n  font-size: calc(22px * var(--tb-scale, 1));\n  cursor: pointer;\n  background: none;\n  border: 0;\n  border-radius: 50%;\n  width: 40px;\n  height: 40px;\n  margin-right: -12px;\n  line-height: 1;\n}\n\n.legend-sheet ul {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px 12px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  display: grid;\n}\n\n.legend-sheet li {\n  grid-template-columns: calc(30px * var(--tb-scale, 1)) 1fr;\n  align-items: center;\n  gap: 8px;\n  line-height: 1.25;\n  display: grid;\n}\n\n.legend-signs {\n  align-items: center;\n  gap: 5px;\n  display: inline-flex;\n}\n\n.legend-touchup {\n  font-size: calc(10px * var(--tb-scale, 1));\n  text-align: center;\n  color: var(--secondary-text-color);\n  line-height: 1.1;\n}\n\n.legend-head + .legend-sub {\n  margin-top: 2px;\n}\n\n.legend-sub {\n  font-size: calc(var(--ha-font-size-s, 12px) * var(--tb-scale, 1));\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  margin: 14px 0 6px;\n}\n\n.legend-tip {\n  color: var(--secondary-text-color);\n  margin-top: 9px;\n}\n\n.charging-wrap {\n  min-height: calc(210px * var(--tb-scale, 1));\n  box-sizing: border-box;\n  cursor: pointer;\n  --charge-color: var(--tb-good);\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  display: flex;\n}\n\n.charging-battery {\n  width: calc(200px * var(--tb-scale, 1));\n  height: calc(100px * var(--tb-scale, 1));\n  position: relative;\n}\n\n.charging-body {\n  inset: 0 calc(16px * var(--tb-scale, 1)) 0 0;\n  border-radius: calc(20px * var(--tb-scale, 1));\n  background: var(--tb-tooth-color, var(--tb-track));\n  position: absolute;\n  overflow: hidden;\n}\n\n.charging-cap {\n  top: 50%;\n  right: calc(2px * var(--tb-scale, 1));\n  width: calc(10px * var(--tb-scale, 1));\n  border-radius: 0 calc(6px * var(--tb-scale, 1)) calc(6px * var(--tb-scale, 1)) 0;\n  background: var(--tb-tooth-color, var(--tb-track));\n  height: 36%;\n  position: absolute;\n  transform: translateY(-50%);\n}\n\n.charging-liquid {\n  background: var(--charge-color);\n  transition: width 1s;\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: -3.5px;\n}\n\n.charging-wrap.full .charging-liquid {\n  left: 0;\n}\n\n.charging-wave {\n  width: 14px;\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  right: -10.5px;\n  overflow: hidden;\n}\n\n.charging-wave-inner {\n  width: 14px;\n  height: 200%;\n  animation: 2s linear infinite chargingWave;\n}\n\n@keyframes chargingWave {\n  0% {\n    transform: translateY(0);\n  }\n\n  100% {\n    transform: translateY(-50%);\n  }\n}\n\n.charging-bubbles {\n  pointer-events: none;\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n}\n\n.charging-bubble {\n  opacity: 0;\n  background: #ffffffb3;\n  border-radius: 50%;\n  animation: linear infinite both chargingBubble;\n  position: absolute;\n}\n\n@keyframes chargingBubble {\n  0% {\n    opacity: .8;\n    transform: translateX(0)scale(1);\n  }\n\n  100% {\n    opacity: 0;\n    transform: translateX(60px)translateY(-10px)scale(.3);\n  }\n}\n\n.charging-bolt {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n\n.charging-bolt svg {\n  width: calc(36px * var(--tb-scale, 1));\n  height: calc(36px * var(--tb-scale, 1));\n  fill: var(--text-primary-color, #fff);\n  filter: drop-shadow(0 1px 2px #00000059);\n  animation: 2s ease-in-out infinite chargingBolt;\n  display: block;\n}\n\n.charging-wrap.full .charging-bolt svg {\n  animation: none;\n}\n\n@keyframes chargingBolt {\n  0%, 100% {\n    opacity: .8;\n    transform: scale(1);\n  }\n\n  50% {\n    opacity: 1;\n    transform: scale(1.08);\n  }\n}\n\n.charging-pct {\n  font-size: calc(var(--ha-font-size-4xl, 32px) * var(--tb-scale, 1));\n  font-weight: var(--ha-font-weight-normal, 400);\n  font-variant-numeric: tabular-nums;\n  color: var(--primary-text-color);\n  margin-top: 12px;\n  line-height: 1.2;\n}\n\n.charging-sub {\n  font-size: var(--ha-font-size-s, 12px);\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  align-items: center;\n  gap: 6px;\n  display: flex;\n}\n\n.charging-dots {\n  gap: 3px;\n  display: inline-flex;\n}\n\n.charging-dot {\n  background: var(--charge-color);\n  border-radius: 50%;\n  width: 5px;\n  height: 5px;\n  animation: 1.4s infinite chargingDot;\n}\n\n.charging-dot:nth-child(2) {\n  animation-delay: .2s;\n}\n\n.charging-dot:nth-child(3) {\n  animation-delay: .4s;\n}\n\n@keyframes chargingDot {\n  0%, 80%, 100% {\n    opacity: .4;\n    transform: scale(.7);\n  }\n\n  40% {\n    opacity: 1;\n    transform: scale(1.1);\n  }\n}\n\n@container (width <= 350px) {\n  .charging-wrap {\n    min-height: 180px;\n  }\n\n  .charging-battery {\n    width: 170px;\n    height: 85px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .charging-wave-inner, .charging-bolt svg, .charging-dot {\n    animation: none;\n  }\n\n  .charging-bubble {\n    display: none;\n  }\n\n  .charging-liquid {\n    transition: none;\n  }\n}\n\n.week-panel {\n  flex-direction: column;\n  display: flex;\n}\n\n.week-panel > .week-grid {\n  flex: auto;\n  grid-template-rows: auto;\n  grid-auto-rows: 1fr;\n  row-gap: 0;\n  margin-top: 12px;\n}\n\n.week-panel button.week-label {\n  border-radius: var(--ha-border-radius-lg, 12px) var(--ha-border-radius-lg, 12px) 0 0;\n  border-bottom: 0;\n  flex-direction: column;\n  align-items: center;\n  margin: 0 1px;\n  padding: 6px 0 2px;\n  display: flex;\n}\n\n.week-wd {\n  font-size: calc(var(--ha-font-size-s, 12px) * var(--tb-scale, 1));\n  letter-spacing: .4px;\n  color: var(--secondary-text-color);\n  line-height: 1.35;\n}\n\n.week-dn {\n  font-size: calc(var(--ha-font-size-m, 14px) * var(--tb-scale, 1));\n  color: var(--primary-text-color);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.43;\n  position: relative;\n}\n\n.week-label.today .week-wd {\n  color: var(--tb-primary);\n  font-weight: var(--ha-font-weight-medium, 500);\n}\n\n.week-dn .week-extra {\n  font-size: calc(9px * var(--tb-scale, 1));\n  min-height: 0;\n  color: var(--secondary-text-color);\n  margin-left: 1px;\n  position: absolute;\n  top: -.2em;\n  left: 100%;\n}\n\n@container (width <= 320px) {\n  .week-panel button.week-label {\n    padding-bottom: 6px;\n  }\n\n  .week-dn .week-extra {\n    letter-spacing: 0;\n    margin: -2px 0 0;\n    line-height: 1;\n    top: 100%;\n    left: 50%;\n    transform: translateX(-50%);\n  }\n}\n\n.week-panel .week-place {\n  height: auto;\n  min-height: calc(40px * var(--tb-scale, 1));\n  justify-content: center;\n  align-self: stretch;\n  gap: calc(4px * var(--tb-scale, 1));\n  border-top: 0;\n  border-bottom: 0;\n  border-radius: 0;\n  flex-direction: column;\n  margin: 0 1px;\n  padding: 0 3px;\n}\n\n.week-panel .week-place.evening {\n  border-radius: 0 0 var(--ha-border-radius-lg, 12px) var(--ha-border-radius-lg, 12px);\n}\n\n.week-panel button.week-label.today, .week-panel .week-place.today-col {\n  background: color-mix(in srgb, var(--tb-primary) 12%, transparent);\n}\n\n.week-panel .week-place.today-col.picked {\n  isolation: isolate;\n  border-radius: 0;\n  position: relative;\n}\n\n.week-panel .week-place.today-col.evening.picked {\n  border-radius: 0 0 var(--ha-border-radius-lg, 12px) var(--ha-border-radius-lg, 12px);\n}\n\n.week-panel .week-place.today-col.picked:before {\n  content: \"\";\n  z-index: -1;\n  border-radius: var(--ha-border-radius-lg, 12px);\n  background: var(--tb-fill);\n  position: absolute;\n  inset: 0;\n}\n\n.week-panel .week-pill {\n  width: 100%;\n  min-width: calc(22px * var(--tb-scale, 1));\n  max-width: calc(44px * var(--tb-scale, 1));\n  height: calc(22px * var(--tb-scale, 1));\n  border-radius: calc(11px * var(--tb-scale, 1));\n  flex: none;\n}\n\n.week-sign {\n  width: calc(16px * var(--tb-scale, 1));\n  height: calc(16px * var(--tb-scale, 1));\n  fill: var(--tb-good);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}\n\n.week-sign.minus {\n  width: calc(8px * var(--tb-scale, 1));\n  background: var(--tb-bad);\n  border-radius: 2px;\n  height: 2.5px;\n}\n\n.week-mark {\n  height: calc(4px * var(--tb-scale, 1));\n  width: calc(4px * var(--tb-scale, 1));\n  border-radius: 2px;\n  flex: none;\n  display: block;\n}\n\n.week-mark.firm {\n  background: var(--tb-warn);\n}\n\n.week-mark.high {\n  width: calc(26px * var(--tb-scale, 1));\n  background: var(--tb-warn);\n}\n\n.week-key-stack {\n  flex-direction: column;\n  flex: none;\n  align-items: center;\n  gap: 3px;\n  display: inline-flex;\n}\n\n.week-key-stack .week-key-pill {\n  flex: none;\n}\n\n.week-key-stack .week-mark.high {\n  width: calc(14px * var(--tb-scale, 1));\n  height: 3px;\n}\n\n.week-key-stack .week-mark.firm {\n  width: 4px;\n  height: 4px;\n}\n\n.week-streak {\n  white-space: nowrap;\n}\n\n.week-streak svg {\n  color: var(--tb-warn);\n  fill: currentColor;\n  vertical-align: -.12em;\n  width: 1em;\n  height: 1em;\n  margin-right: 3px;\n}\n\n.heads-btn {\n  color: inherit;\n  cursor: pointer;\n  background: none;\n  border: 0;\n  padding: 0;\n  display: inline-flex;\n  position: relative;\n}\n\n.heads-btn .conn-icon {\n  pointer-events: none;\n}\n\n.heads-btn .conn-icon.away {\n  color: var(--secondary-text-color);\n  opacity: .6;\n}\n\n.heads-badge {\n  min-width: 12px;\n  height: 12px;\n  font-size: 11px;\n  line-height: 12px;\n  font-weight: var(--ha-font-weight-medium, 500);\n  text-align: center;\n  background: var(--tb-primary);\n  color: var(--text-primary-color, #fff);\n  border-radius: 6px;\n  position: absolute;\n  bottom: 4px;\n  right: 1px;\n}\n\n.heads-hint, .heads-panel {\n  box-sizing: border-box;\n  border-radius: var(--tb-radius);\n  font: inherit;\n  font-size: var(--ha-font-size-m, 14px);\n  color: var(--primary-text-color);\n  background: var(--tb-fill);\n  margin: 12px 12px 0;\n}\n\n.heads-hint {\n  text-align: left;\n  cursor: pointer;\n  border: 0;\n  width: calc(100% - 24px);\n  padding: 8px 12px;\n  display: block;\n}\n\n.heads-panel {\n  gap: 8px;\n  padding: 12px;\n  display: grid;\n}\n\n.heads-head {\n  font-weight: var(--ha-font-weight-medium, 500);\n  justify-content: space-between;\n  align-items: center;\n  margin: -10px -8px -10px 0;\n  display: flex;\n}\n\n.heads-row {\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 6px 10px;\n  display: flex;\n}\n\n.heads-about {\n  flex: 1;\n  min-width: 0;\n  display: grid;\n}\n\n.heads-mark {\n  width: 20px;\n  height: 20px;\n  color: var(--secondary-text-color);\n  opacity: .6;\n  flex: none;\n  align-self: flex-start;\n}\n\n.heads-mark.on {\n  color: var(--tb-primary);\n  opacity: 1;\n}\n\n.heads-name {\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 2px 8px;\n  display: flex;\n}\n\n.heads-on {\n  font-size: var(--ha-font-size-xs, 10px);\n  line-height: 16px;\n  font-weight: var(--ha-font-weight-medium, 500);\n  background: var(--tb-primary);\n  color: var(--text-primary-color, #fff);\n  border-radius: 9px;\n  padding: 1px 8px;\n}\n\n.heads-row:not(.new) {\n  flex-wrap: nowrap;\n}\n\n.heads-row > .heads-act {\n  flex: none;\n}\n\n.heads-serial {\n  font-family: var(--code-font-family, monospace);\n}\n\n.heads-sub, .heads-note {\n  font-size: var(--ha-font-size-s, 12px);\n  color: var(--secondary-text-color);\n  line-height: 16px;\n}\n\n.heads-note.error {\n  color: var(--error-color, #dc2626);\n}\n\n.heads-acts {\n  box-sizing: border-box;\n  flex-wrap: wrap;\n  gap: 6px;\n  width: 100%;\n  padding-left: 30px;\n  display: flex;\n}\n\n.heads-act {\n  border: 1px solid var(--divider-color, #7f7f7f66);\n  min-height: 32px;\n  color: inherit;\n  font: inherit;\n  font-size: var(--ha-font-size-s, 12px);\n  cursor: pointer;\n  background: none;\n  border-radius: 16px;\n  padding: 0 12px;\n}\n\n.heads-act:disabled {\n  opacity: .6;\n  cursor: default;\n}\n\n.head-date {\n  color: inherit;\n  font: inherit;\n  text-underline-offset: 2px;\n  cursor: pointer;\n  background: none;\n  border: 0;\n  padding: 0;\n  text-decoration: underline;\n}\n\n.reset-acts {\n  flex-wrap: wrap;\n  gap: 6px;\n  display: flex;\n}\n\n.heads-act.heads-all {\n  justify-self: start;\n}\n\n.heads-act.primary {\n  background: var(--tb-primary);\n  color: var(--text-primary-color, #fff);\n  border-color: #0000;\n}\n\n.chip.head-away > *, .card-corner.head-away > * {\n  opacity: .6;\n}\n\nbutton.week-place.unsure .week-pill {\n  border: 1.5px dashed var(--secondary-text-color);\n  box-sizing: border-box;\n  background: none;\n  justify-content: center;\n  align-items: center;\n  display: flex;\n}\n\n.week-unsure, .head-unsure-sign {\n  font-weight: var(--ha-font-weight-medium, 500);\n  font-size: calc(11px * var(--tb-scale, 1));\n  color: var(--secondary-text-color);\n  line-height: 1;\n}\n\n.daily-ring.unsure {\n  color: var(--secondary-text-color);\n}\n\n.week-place.done .week-pill.tentative, .week-key-pill.tentative {\n  border: 1.5px dashed var(--tb-good);\n  background: none;\n}\n\n.week-place.done .week-pill.tentative.stopped {\n  border-color: var(--tb-bad);\n}\n\n.week-pill.tentative .week-fill.stopped {\n  opacity: .2;\n}\n\n.daily-ring.tentative .daily-arc {\n  opacity: .55;\n}\n\n.week-panel .week-place.off .week-pill, .tile-pills .week-place.off .week-pill {\n  background: linear-gradient(var(--secondary-text-color), var(--secondary-text-color)) center / 8px 1.5px no-repeat;\n  opacity: .6;\n}\n\n.daily-slot.off .daily-ring {\n  opacity: .4;\n}\n\n.order-when {\n  display: block;\n}\n\n.heads-hint.order-hint {\n  cursor: default;\n}\n\n.order-row {\n  align-items: center;\n  gap: 10px;\n  display: flex;\n}\n\n.order-no {\n  width: 20px;\n  height: 20px;\n  font-size: var(--ha-font-size-s, 12px);\n  line-height: 20px;\n  font-weight: var(--ha-font-weight-medium, 500);\n  text-align: center;\n  background: var(--tb-primary);\n  color: var(--text-primary-color, #fff);\n  border-radius: 50%;\n  flex: none;\n}\n\n.heads-hint.heads-progress {\n  cursor: default;\n  width: auto;\n}\n\n.heads-progress .sync-bar {\n  width: 100%;\n  margin-top: 6px;\n}\n\n.tile-card {\n  box-sizing: border-box;\n  height: 100%;\n  min-height: 56px;\n  position: relative;\n}\n\n.tile-card.tinted:after {\n  content: \"\";\n  border-radius: inherit;\n  background: var(--accent-color);\n  opacity: .12;\n  pointer-events: none;\n  position: absolute;\n  inset: 0;\n}\n\n.tile {\n  box-sizing: border-box;\n  border-radius: inherit;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  align-items: center;\n  gap: 10px;\n  height: 100%;\n  min-height: 54px;\n  padding: 0 10px;\n  display: flex;\n  position: relative;\n}\n\n.tile:focus-visible, .tile-close:focus-visible {\n  outline: 2px solid var(--tb-primary);\n  outline-offset: -2px;\n}\n\n.tile .header-accent.good {\n  color: var(--tb-good);\n}\n\n.tile .header-accent.warn {\n  color: var(--tb-warn);\n}\n\n.tile-face {\n  fill: currentColor;\n  width: 24px;\n  height: 24px;\n}\n\n.tile-text {\n  flex: auto;\n  min-width: 0;\n  margin-inline-start: 4px;\n}\n\n.tile-name, .tile-line {\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  overflow: hidden;\n}\n\n.tile-name {\n  font-size: var(--ha-font-size-m, 14px);\n  font-weight: var(--ha-font-weight-medium, 500);\n  color: var(--primary-text-color);\n  line-height: 18px;\n}\n\n.tile-line {\n  font-size: var(--ha-font-size-s, 12px);\n  letter-spacing: .2px;\n  color: var(--secondary-text-color);\n  line-height: 16px;\n}\n\n.tile-line.warn {\n  color: color-mix(in srgb, var(--tb-warn) 55%, var(--primary-text-color));\n  font-weight: var(--ha-font-weight-medium, 500);\n}\n\n.tile.hard .tile-line.warn, .tile.hard.active .tile-time {\n  color: color-mix(in srgb, var(--tb-bad) 85%, var(--primary-text-color));\n}\n\n.tile-time {\n  font-variant-numeric: tabular-nums;\n  color: var(--primary-text-color);\n  flex: none;\n  font-size: 22px;\n  line-height: 32px;\n}\n\n.tile-battery {\n  color: var(--secondary-text-color);\n  --mdc-icon-size: 16px;\n  flex: none;\n  align-items: center;\n  gap: 2px;\n  font-size: 12px;\n  display: flex;\n}\n\n.tile.good .tile-battery ha-icon {\n  color: var(--tb-good);\n}\n\n.tile.warn .tile-battery {\n  color: color-mix(in srgb, var(--tb-warn) 55%, var(--primary-text-color));\n}\n\n.tile-pills {\n  --tb-scale: 1;\n  flex: none;\n  gap: 4px;\n  display: flex;\n}\n\n.tile-pills .week-place {\n  height: 14px;\n}\n\n.tile-pills .week-pill {\n  flex: none;\n  width: 28px;\n}\n\n.tile-pills .week-sign {\n  width: 12px;\n  height: 12px;\n}\n\n.tile-pills .week-sign.minus {\n  width: 7px;\n  height: 2px;\n}\n\n.tile-chevron {\n  color: var(--secondary-text-color);\n  --mdc-icon-size: 20px;\n  flex: none;\n  margin-inline-end: -2px;\n}\n\n.tile.with-bar {\n  align-items: flex-start;\n  gap: 14px;\n  padding-top: 6px;\n}\n\n.tile.with-bar .tile-text {\n  margin-inline-start: 0;\n}\n\n.tile.with-bar .header-accent {\n  --mdc-icon-size: 22px;\n  width: 32px;\n  height: 32px;\n}\n\n.tile.with-bar .tile-text {\n  line-height: 16px;\n}\n\n.tile.with-bar .tile-name {\n  line-height: 17px;\n}\n\n.tile.with-bar .tile-line {\n  line-height: 15px;\n}\n\n.tile.with-bar .tile-chevron {\n  align-items: center;\n  height: 32px;\n  margin-inline-start: -4px;\n  display: flex;\n}\n\n.tile-bar {\n  inset-inline: 10px;\n  gap: 3px;\n  display: flex;\n  position: absolute;\n  bottom: 6px;\n}\n\n.tile-bar i {\n  background: var(--tb-track);\n  border-radius: 2px;\n  flex: 1 1 0;\n  height: 4px;\n  overflow: hidden;\n}\n\n.tile-bar b {\n  background: var(--tb-primary);\n  border-radius: 2px;\n  height: 100%;\n  transition: width 1s linear;\n  display: block;\n}\n\n.tile.good .tile-bar b {\n  background: var(--tb-good);\n}\n\n.tile.warn .tile-bar b {\n  background: var(--tb-warn);\n}\n\n.tile.hard .tile-bar b {\n  background: var(--tb-bad);\n}\n\n.tile-close {\n  width: 36px;\n  height: 36px;\n  color: var(--secondary-text-color);\n  cursor: pointer;\n  background: none;\n  border: 0;\n  border-radius: 50%;\n  flex: none;\n  place-items: center;\n  margin-inline-start: -8px;\n  padding: 0;\n  display: grid;\n}\n\n.tile-close svg {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 2px;\n  width: 24px;\n  height: 24px;\n}\n\n@container (width <= 300px) {\n  .tile-wide, .tile .tile-chevron, .tile.with-bar .tile-chevron, .tile-pills {\n    display: none;\n  }\n\n  .tile.with-bar {\n    gap: 10px;\n  }\n}\n\n.week-card .week-panel {\n  min-height: 0;\n}\n\n.week-card .week-panel .week-place {\n  min-height: calc(36px * var(--tb-scale, 1));\n}\n\n.week-card .visual-area:has(.legend-sheet) {\n  box-sizing: border-box;\n  min-height: calc(252px * var(--tb-scale, 1));\n}\n\n.week-place.live .week-pill, .week-key-pill.live {\n  background: color-mix(in srgb, var(--tb-primary) 25%, transparent);\n  position: relative;\n  overflow: hidden;\n}\n\n.week-brush {\n  width: calc(22px * var(--tb-scale, 1));\n  height: calc(22px * var(--tb-scale, 1));\n  margin: calc(-11px * var(--tb-scale, 1)) 0 0 calc(-11px * var(--tb-scale, 1));\n  fill: var(--tb-primary);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n}\n\n.week-key-pill .week-brush {\n  width: 14px;\n  height: 14px;\n  margin: -7px 0 0 -7px;\n}\n\n.week-place.live .week-brush {\n  animation: .5s ease-in-out infinite alternate week-brush;\n}\n\n@keyframes week-brush {\n  from {\n    transform: translateX(-25%);\n  }\n\n  to {\n    transform: translateX(25%);\n  }\n}\n\n@container (width <= 300px) {\n  .week-card .week-panel > .week-grid {\n    grid-template-columns: 14px repeat(7, minmax(0, 1fr));\n  }\n\n  .week-card .week-panel .week-place {\n    margin: 0;\n    padding: 0 1px;\n  }\n\n  .week-card .week-panel button.week-label {\n    margin: 0;\n  }\n\n  .week-card .week-panel .week-pill {\n    min-width: 0;\n    height: 18px;\n  }\n\n  .week-card .week-panel .week-sign {\n    width: 12px;\n    height: 12px;\n  }\n\n  .week-card .week-panel .week-sign.minus {\n    width: 7px;\n    height: 2px;\n  }\n\n  .week-card .week-panel .week-mark.high {\n    width: 14px;\n  }\n\n  .week-card .week-panel .week-brush {\n    width: 16px;\n    height: 16px;\n    margin: -8px 0 0 -8px;\n  }\n\n  .week-card .week-place.live .week-brush {\n    animation-name: week-brush-small;\n  }\n}\n\n@keyframes week-brush-small {\n  from {\n    transform: translateX(-12%);\n  }\n\n  to {\n    transform: translateX(12%);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .week-place.live .week-brush {\n    animation: none;\n  }\n}\n\n.today-card .daily-panel {\n  min-height: 0;\n}\n\n.today-card .visual-area:has(.legend-sheet) {\n  box-sizing: border-box;\n  min-height: calc(290px * var(--tb-scale, 1));\n}\n\n.daily-ring.live {\n  color: var(--tb-primary);\n}\n\n.daily-ring.live .daily-track {\n  stroke: color-mix(in srgb, var(--tb-primary) 25%, transparent);\n}\n\n.daily-ring.live .daily-arc {\n  transition: stroke-dashoffset 1s linear;\n}\n\n.key-ring.live {\n  color: var(--tb-primary);\n}\n\n.key-ring.live .key-ring-track {\n  stroke: color-mix(in srgb, var(--tb-primary) 25%, transparent);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .daily-ring.live .daily-arc {\n    transition: none;\n  }\n}\n\n@container (width <= 300px) {\n  .today-card .daily-rings:not(.many) {\n    grid-auto-columns: minmax(0, 1fr);\n    grid-auto-flow: column;\n    align-items: start;\n    gap: 4px;\n    display: grid;\n  }\n\n  .today-card .daily-rings:not(.many) .daily-slot {\n    min-width: 0;\n    padding: 4px 0;\n  }\n\n  .today-card .daily-rings:not(.many) .daily-slot .daily-ring {\n    aspect-ratio: 1;\n    width: min(100%, 80px);\n    height: auto;\n  }\n\n  .today-card .daily-rings:not(.many) .daily-when {\n    letter-spacing: 0;\n    text-align: center;\n  }\n}\n\n.awaiting .done-face .done-reading {\n  width: 24px;\n  height: 24px;\n}\n\n.awaiting .done-countdown span {\n  background: var(--tb-primary);\n  width: 35%;\n  animation: 1.8s ease-in-out infinite awaiting-run;\n}\n\n@keyframes awaiting-run {\n  from {\n    transform: translateX(-100%);\n  }\n\n  to {\n    transform: translateX(290%);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .awaiting .done-countdown span {\n    width: 100%;\n    animation: none;\n  }\n}\n";


// AUTO-GENERATED by scripts/gen_build_info.mjs at build time. Do not edit or commit.
const $de15c9db4b7b9358$export$17b81730949de002 = "2027-01-02T12:02Z";


// Morning and evening, in the week's rows and under today's rings.
// The legend's ⓘ (mdi information-outline).
const $930552a63f9e9686$var$INFO_PATH = 'M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z';
const $930552a63f9e9686$var$CHEVRON_LEFT_PATH = 'M15.41 16.58 10.83 12l4.58-4.59L14 6l-6 6 6 6z';
const $930552a63f9e9686$var$CHEVRON_RIGHT_PATH = 'M8.59 16.58 13.17 12 8.59 7.41 10 6l6 6-6 6z';
const $930552a63f9e9686$var$CHECK_PATH = 'M21 7 9 19l-5.5-5.5 1.41-1.41L9 16.17 19.59 5.59z';
// A toothbrush seen from the side, for the place being brushed right now.
const $930552a63f9e9686$var$BRUSH_PATH = 'M2.8 11h18.4a1.8 1.8 0 0 1 0 3.6H2.8a1.8 1.8 0 0 1 0-3.6zM13 5.5h1.7v5H13zM15.6 5.5h1.7v5h-1.7zM18.2 5.5h1.7v5h-1.7zM20.8 5.5h1.7v5h-1.7z';
const $930552a63f9e9686$var$FIRE_PATH = 'M17.66 11.2c-.23-.3-.51-.56-.77-.82-.67-.6-1.43-1.03-2.07-1.66C13.33 7.26 13 4.85 13.95 3c-.95.23-1.78.75-2.49 1.32-2.59 2.08-3.61 5.75-2.39 8.9.04.1.08.2.08.33 0 .22-.15.42-.35.5-.23.1-.47.04-.66-.12a.6.6 0 0 1-.14-.17c-1.13-1.43-1.31-3.48-.55-5.12C5.78 10 4.87 12.3 5 14.47c.06.5.12 1 .29 1.5.14.6.41 1.2.71 1.73 1.08 1.73 2.95 2.97 4.96 3.22 2.14.27 4.43-.12 6.07-1.6 1.83-1.66 2.47-4.32 1.53-6.6l-.13-.26c-.21-.46-.77-1.26-.77-1.26m-3.16 6.3c-.28.24-.74.5-1.1.6-1.12.4-2.24-.16-2.9-.82 1.19-.28 1.9-1.16 2.11-2.05.17-.8-.15-1.46-.28-2.23-.12-.74-.1-1.37.17-2.06.19.38.39.76.63 1.06.77 1 1.98 1.44 2.24 2.8.04.14.06.28.06.43.03.82-.33 1.72-.93 2.27z';
// A brush head: bristles on a neck.
const $930552a63f9e9686$var$PEOPLE_PATH = 'M16 17v2H2v-2s0-4 7-4 7 4 7 4m-3.5-9.5A3.5 3.5 0 1 0 9 11a3.5 3.5 0 0 0 3.5-3.5m3.44 5.5A5.32 5.32 0 0 1 18 17v2h4v-2s0-3.63-6.06-4M15 4a3.39 3.39 0 0 0-1.93.59 5 5 0 0 1 0 5.82A3.39 3.39 0 0 0 15 11a3.5 3.5 0 0 0 0-7z';
const $930552a63f9e9686$var$PERSON_PATH = 'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4z';
// A magic wand: back to what the card works out by itself.
const $930552a63f9e9686$var$AUTO_PATH = 'M7.5 5.6 5 7l1.4-2.5L5 2l2.5 1.4L10 2 8.6 4.5 10 7 7.5 5.6m12 9.8L22 14l-1.4 2.5L22 19l-2.5-1.4L17 19l1.4-2.5L17 14l2.5 1.4M22 2l-1.4 2.5L22 7l-2.5-1.4L17 7l1.4-2.5L17 2l2.5 1.4L22 2m-8.66 10.78 2.44-2.44-2.12-2.12-2.44 2.44 2.12 2.12m1.03-5.49 2.34 2.34c.39.37.39 1.02 0 1.41L5.04 22.71c-.39.39-1.04.39-1.41 0l-2.34-2.34c-.39-.37-.39-1.02 0-1.41L12.96 7.29c.39-.39 1.04-.39 1.41 0z';
const $930552a63f9e9686$var$HEAD_PATH = 'M8 2h8a1 1 0 0 1 1 1v6a3 3 0 0 1-3 3v8a2 2 0 0 1-4 0v-8a3 3 0 0 1-3-3V3a1 1 0 0 1 1-1zm1 2v2h1.4V4zm2.3 0v2h1.4V4zM13.6 4v2H15V4z';
const $930552a63f9e9686$var$SUN_PATH = 'M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z';
const $930552a63f9e9686$var$MOON_PATH = 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z';
// Knife and fork: the sun already stands for the morning.
const $930552a63f9e9686$var$MIDDAY_PATH = 'M8 4v16M5 4v4a3 3 0 0 0 6 0V4M17 20V4c-2 1.5-3 4-3 8h3';
const $930552a63f9e9686$var$PART_ICONS = {
    morning: $930552a63f9e9686$var$SUN_PATH,
    midday: $930552a63f9e9686$var$MIDDAY_PATH,
    evening: $930552a63f9e9686$var$MOON_PATH
};
const $930552a63f9e9686$export$d5e7ce6d07daf10f = "0.53.0";
const $930552a63f9e9686$export$1a6ef95039f86f17 = {
    oralb: {
        translationKey: 'toothbrush_state',
        broadcast: true
    },
    // Oral-B Live (custom integration) mirrors the built-in oralb translation
    // keys on purpose, so every reading below maps through the shared branch
    // in findDeviceEntities and no separate handling is needed. It does hold a
    // connection, though, and reports the handle as unavailable when it drops.
    oralb_live: {
        translationKey: 'toothbrush_state'
    },
    philips_sonicare_ble: {
        translationKey: 'handle_state'
    },
    xiaomi_ble: {
        idSuffix: '_toothbrush',
        broadcast: true,
        switchGap: 0
    },
    laifen_ble: {
        translationKey: 'status',
        idSuffix: '_status'
    },
    // quip_ble (quip Rev Smart): the handle advertises only around a session
    // and the integration connects briefly afterwards to read the runs it
    // stored, so its entities keep their values between sessions like a
    // broadcasting handle's - and nothing moves while somebody brushes.
    quip_ble: {
        translationKey: 'last_session',
        broadcast: true,
        live: false
    },
    // oclean_ble (Oclean X, X Pro, Air 1 ...): the handle stores its sessions
    // and the integration polls it every few minutes, connecting only for
    // that, so nothing moves while somebody brushes either. The record is a
    // timestamp of its own (Last Session) with the readings beside it, and
    // the sessions it read stay as long-term statistics - see
    // SESSION_STATISTICS in week-history.js.
    // Whether its record is stamped as the session starts or as it ends is
    // not settled: read as the start, like every other record, until it is
    // (an integration stamped at the end would add `stampedAt: 'end'`).
    oclean_ble: {
        translationKey: 'last_brush_time',
        broadcast: true,
        live: false
    },
    // gum (GUM Playbrush): on while the motor runs, and no elapsed time. Its
    // record is a timestamp of the end, with the duration beside it. It adds
    // up runs at most a minute apart, as a dropped connection leaves them.
    gum: {
        translationKey: 'brushing',
        stampedAt: 'end',
        switchGap: 60
    }
};
// How long a broadcasting handle may stay quiet before the card stops claiming
// it is there.
//
// A resting handle does not advertise at all, so this only has to cover the
// tail after a session: a capture from two iO handles on 2026-08-13 showed one
// going silent the moment its session ended and the other carrying on for 96 s.
// Two minutes clears that with room to spare, and being generous costs nothing
// - the icon simply goes dark a little later.
//
// The consequence is deliberate: for a handle that only broadcasts, this icon
// is dark almost all day and lights up around a session. That is the truth of
// it. There is no connection to a brush sitting in its holder, and the old
// behaviour - permanently "connected" because the last advertised values were
// still readable - was the alternative.
const $930552a63f9e9686$var$BROADCAST_SILENCE_SECONDS = 120;
// How long a finished session's teeth stay before a day view takes over
// (summary_duration): as long as an Oral-B handle shows its face.
const $930552a63f9e9686$var$SUMMARY_SECONDS = 20;
const $930552a63f9e9686$export$ca79bccd8b43d665 = new Set([
    'idle',
    'session_summary',
    'post_brushing_summary',
    'post_brushing_statistics'
]);
function $930552a63f9e9686$export$c7389aaeaea1415e({ integration: integration, connectionState: connectionState, status: status, lastUpdated: lastUpdated, now: now }) {
    if (connectionState !== undefined && connectionState !== null) return connectionState === 'on';
    if ($930552a63f9e9686$export$1a6ef95039f86f17[integration]?.broadcast === true) {
        const at = Date.parse(lastUpdated);
        return Number.isFinite(at) && (now - at) / 1000 < $930552a63f9e9686$var$BROADCAST_SILENCE_SECONDS;
    }
    return status !== 'unavailable' && status !== 'unknown';
}
function $930552a63f9e9686$export$e5d1dae7d21bae4e({ integration: integration, liveConnection: liveConnection }) {
    return $930552a63f9e9686$export$1a6ef95039f86f17[integration]?.broadcast !== true && liveConnection !== false;
}
function $930552a63f9e9686$export$f8997d7b344b36dd(entity) {
    const m = $930552a63f9e9686$export$1a6ef95039f86f17[entity.platform];
    if (!m) return false;
    return m.translationKey && entity.translation_key === m.translationKey || m.idSuffix && entity.entity_id.endsWith(m.idSuffix) || false;
}
function $930552a63f9e9686$export$44b7fcda47dadad(device) {
    if (device?.config_entry_id) return [
        device.config_entry_id
    ];
    return device?.config_entries || [];
}
function $930552a63f9e9686$export$56882c1950387ae(device) {
    return device?.via_device_id ?? device?.parent_device_id ?? null;
}
/**
 * How long a recorded session was brushed too hard, or null.
 *
 * Not every record carries it, and a missing reading is not a reading of
 * none - so an absent, empty or unreadable value stays null rather than
 * turning into zero, which would praise a session nobody measured.
 */ /**
 * A duration reading in seconds, whatever unit Home Assistant shows it in.
 * Most integrations publish seconds, but a sensor may suggest another
 * display unit (oclean_ble suggests minutes), and Home Assistant then
 * converts the state itself. NaN for no reading.
 */ const $930552a63f9e9686$var$DURATION_UNIT_SECONDS = {
    s: 1,
    min: 60,
    h: 3600,
    ms: 0.001
};
function $930552a63f9e9686$export$1791f02d01a6ae8(stateObj) {
    const n = parseFloat(stateObj?.state);
    if (!Number.isFinite(n)) return NaN;
    const factor = $930552a63f9e9686$var$DURATION_UNIT_SECONDS[stateObj?.attributes?.unit_of_measurement] ?? 1;
    return Math.round(n * factor);
}
function $930552a63f9e9686$export$3da35783471e0780(stamp, duration, integration) {
    const at = Date.parse(stamp);
    if (!Number.isFinite(at)) return NaN;
    return $930552a63f9e9686$export$1a6ef95039f86f17[integration]?.stampedAt === 'end' ? at : at + duration * 1000;
}
function $930552a63f9e9686$var$pressureSeconds(attrs) {
    const raw = attrs?.pressure_seconds;
    if (raw === null || raw === undefined || raw === '') return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
}
// The intensity gauge sweeps 240° of a circle of radius 8.5 around (12, 13):
// from the lower left, clockwise over the top, to the lower right. Declared
// once because the track and the filled arc trace the same line, and
// `pathLength="100"` lets the fill be set as a percentage.
const $930552a63f9e9686$var$INTENSITY_ARC = 'M4.64 17.25 A8.5 8.5 0 1 1 19.36 17.25';
const $930552a63f9e9686$export$5055f2a665f9cd1e = [
    'lower_left',
    'lower_right',
    'upper_left',
    'upper_right'
];
const $930552a63f9e9686$export$d18f9bb4634fc18d = [
    'lower_left',
    'lower_front',
    'lower_right',
    'upper_right',
    'upper_front',
    'upper_left'
];
const $930552a63f9e9686$export$bde3a8f4155c4c5 = [
    {
        name: 'Blue',
        color: '#0085FF'
    },
    {
        name: 'Light Blue',
        color: '#AEF0FF'
    },
    {
        name: 'Turquoise',
        color: '#4CEAC8'
    },
    {
        name: 'Light Green',
        color: '#CBF68F'
    },
    {
        name: 'Yellow',
        color: '#FFDC00'
    },
    {
        name: 'Orange',
        color: '#FF782C'
    },
    {
        name: 'Pink',
        color: '#F825BB'
    },
    {
        name: 'Purple',
        color: '#7036CF'
    },
    {
        name: 'Light Purple',
        color: '#D9C1FF'
    },
    {
        name: 'White',
        color: '#FFFFFF'
    }
];
const $930552a63f9e9686$export$90cb18bb95996ff0 = '#FFFFFF';
// The `#RRGGBB` an integration reports for the handle's own light ring.
const $930552a63f9e9686$var$RING_COLOR_PATTERN = /^#[0-9a-f]{6}$/i;
// What an Oral-B handle stores for its ring is not a screen colour but the
// drive level of three LEDs behind a diffuser, and the three are not equally
// bright per unit of drive. The handle's own "white" is the calibration: the
// drive that makes the ring look white says how much each channel is worth.
//
// Measured on two iO handles by stepping through the colour menu and reading
// the value back for each name (21 August 2026):
//
//   white   44CF63     yellow  80FF00     blue   0F5BCC
//   pink    B2091A     orange  FC7000     turquoise 00FF3D
//
// Scaling each channel by 255/white and clamping turns white into white by
// construction - and then puts yellow at hue 60 and orange at hue 32, exactly
// where their names say. Five colours the factors were not derived from land
// on their own names, which is what makes this a measurement rather than a
// fit.
const $930552a63f9e9686$var$RING_LED_WHITE = [
    0x44,
    0xCF,
    0x63
];
// Only Oral-B handles are known to report drive levels. Another integration
// that one day reports a real screen colour must not have it stretched.
const $930552a63f9e9686$var$RING_LED_PLATFORM = /^oralb/;
/** A drive-level triple as the colour the ring shows. */ function $930552a63f9e9686$var$correctRingDrive(value) {
    const channels = [
        1,
        3,
        5
    ].map((i)=>parseInt(value.slice(i, i + 2), 16));
    return '#' + channels.map((channel, i)=>Math.min(255, Math.round(channel * 255 / $930552a63f9e9686$var$RING_LED_WHITE[i]))).map((channel)=>channel.toString(16).padStart(2, '0').toUpperCase()).join('');
}
function $930552a63f9e9686$export$3377c1afbe28d21(hass, entityIds) {
    const ringEntityId = entityIds?.ring_color;
    const ring = ringEntityId ? hass?.states?.[ringEntityId]?.state : null;
    if (typeof ring !== 'string') return null;
    const value = ring.trim();
    if (!$930552a63f9e9686$var$RING_COLOR_PATTERN.test(value)) return null;
    const platform = hass?.entities?.[ringEntityId]?.platform || '';
    return $930552a63f9e9686$var$RING_LED_PLATFORM.test(platform) ? $930552a63f9e9686$var$correctRingDrive(value) : value;
}
function $930552a63f9e9686$export$c8ce324ef1c101d6(config, hass, entityIds) {
    const configured = (config?.accent_color || '').trim();
    if (configured) return configured;
    return $930552a63f9e9686$export$3377c1afbe28d21(hass, entityIds) || $930552a63f9e9686$export$90cb18bb95996ff0;
}
// The tallest the mode list gets (max-height in the CSS) plus its gap.
const $930552a63f9e9686$var$MODE_DROPDOWN_HEIGHT = 268;
// Its width (min-width in the CSS) and the card's padding beside it.
const $930552a63f9e9686$var$MODE_DROPDOWN_WIDTH = 192;
/** Trigger clicks on Enter/Space for non-button role="button" elements, matching HA tile cards. */ function $930552a63f9e9686$var$pressKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target.closest('[role="button"]');
    if (!target || target !== e.target) return;
    e.preventDefault();
    target.click();
}
const $930552a63f9e9686$export$23b2f208c76e2ad = {
    green: 'var(--success-color, #43a047)',
    amber: 'var(--warning-color, #ffa600)',
    red: 'var(--error-color, #db4437)'
};
const $930552a63f9e9686$export$334d820851c0d6af = [
    'battery',
    'pressure',
    'intensity',
    'mode',
    'score',
    'brush_head',
    'head_time',
    'head_type',
    'battery_time'
];
const $930552a63f9e9686$export$b6dc3c540a3cf071 = [
    'top_left',
    'top_right',
    'bottom_left',
    'bottom_right'
];
function $930552a63f9e9686$export$367d6925611d406e(layout, ids) {
    if (!ids) return layout;
    const hasPressure = !!(ids.pressure_state || ids.pressure);
    const hasIntensity = !!ids.intensity;
    // Devices with neither contact feedback nor a mode reading (e.g. Xiaomi)
    // would render a lone battery chip under the classic default; give them a
    // battery/score/brush-head row instead. Only the untouched default is
    // rewritten — an explicit layout is respected as-is.
    if (layout.defaulted && !hasPressure && !hasIntensity && !ids.mode && !ids.mode_select && ids.score) return {
        chips: [
            'battery',
            'score',
            'brush_head'
        ],
        corners: {}
    };
    // An Oclean has a mode, but no contact feedback: its score takes that chip.
    if (layout.defaulted && ids.integration === 'oclean_ble' && ids.score) return {
        ...layout,
        chips: layout.chips.map((p)=>p === 'pressure' ? 'score' : p)
    };
    // Only the neutral default 'pressure' is rewritten, and only for handles
    // that have intensity but no pressure — an explicit choice is left intact so
    // a device exposing both can carry either (or both).
    const swap = (p)=>{
        if (p === 'pressure' && !hasPressure && hasIntensity) return 'intensity';
        return p;
    };
    const seen = new Set();
    const keep = (p)=>{
        const q = swap(p);
        if (seen.has(q)) return null;
        seen.add(q);
        return q;
    };
    const chips = layout.chips.map(keep).filter(Boolean);
    const corners = {};
    for (const [k, v] of Object.entries(layout.corners)){
        const q = keep(v);
        if (q) corners[k] = q;
    }
    return {
        chips: chips,
        corners: corners
    };
}
function $930552a63f9e9686$export$d859d72b10c9a984(config) {
    const raw = config?.layout;
    if (!raw || typeof raw !== 'object') // `defaulted` lets resolveLayoutForDevice swap in a device-appropriate
    // default without ever touching an explicitly configured layout.
    return {
        chips: [
            'battery',
            'pressure',
            'mode'
        ],
        corners: {
            top_right: 'brush_head'
        },
        defaulted: true
    };
    const seen = new Set();
    const take = (p)=>{
        if (!$930552a63f9e9686$export$334d820851c0d6af.includes(p) || seen.has(p)) return false;
        seen.add(p);
        return true;
    };
    const chips = [];
    if (Array.isArray(raw.chips)) for (const p of raw.chips){
        if (chips.length >= 4) break;
        if (take(p)) chips.push(p);
    }
    const corners = {};
    for (const pos of $930552a63f9e9686$export$b6dc3c540a3cf071){
        const p = raw.corners?.[pos];
        if (p && take(p)) corners[pos] = p;
    }
    return {
        chips: chips,
        corners: corners
    };
}
/**
 * Map a device's entities to the card's logical readings. Pure (no card
 * instance needed) so the editor can share it to decide which readings a
 * device actually provides.
 */ const $930552a63f9e9686$var$TIME_UNIT_MINUTES = {
    s: 1 / 60,
    min: 1,
    h: 60,
    d: 1440
};
function $930552a63f9e9686$export$10752884481f4ee3(st) {
    if (!st || st.state === 'unknown' || st.state === 'unavailable') return null;
    const value = parseFloat(st.state);
    if (!Number.isFinite(value) || value < 0) return null;
    const unit = st.attributes?.unit_of_measurement ?? 's';
    const factor = $930552a63f9e9686$var$TIME_UNIT_MINUTES[unit];
    return factor === undefined ? null : value * factor;
}
function $930552a63f9e9686$export$74f91af05edc8ac1(st) {
    return st?.attributes?.assumed_state === true;
}
function $930552a63f9e9686$export$1bff3f72e486e1b(minutes, hass) {
    if (minutes < 59.5) return `${Math.round(minutes)} min`;
    const hours = minutes / 60;
    return `${hours < 9.95 ? (0, $c32e617c3becedab$export$845857f28dc08744)(hass, hours, 1) : Math.round(hours)} h`;
}
function $930552a63f9e9686$export$23f5d0f4bf90bc55(hass, deviceId) {
    const entityKeys = {
        sector: null,
        duration: null,
        mode: null,
        pressure: null,
        pressure_state: null,
        intensity: null,
        battery: null,
        battery_time: null,
        status: null,
        base_entity: null,
        number_of_sectors: null,
        model_number: null,
        routine_length: null,
        routine_length_number: null,
        integration: null,
        brushhead_wear: null,
        brushhead_type: null,
        refill_days: null,
        refill_brushing_time: null,
        head_age: null,
        head_sessions: null,
        head_reset: null,
        head_changed: null,
        brushhead_sessions: null,
        activity: null,
        mode_select: null,
        esp_bridge_alive: null,
        gateway_online: null,
        ble_connected: null,
        score: null,
        pacer_30s: null,
        smiley: null,
        last_session: null,
        last_session_duration: null,
        ring_color: null,
        session_history: null,
        last_sync: null,
        charging: null,
        mac_address: null,
        brushing_switch: null,
        brushed_today: null,
        zone_levels: null,
        quadrant_seconds: null,
        signal: null
    };
    const allEntities = hass.entities;
    let unclassed = false;
    for(const entityId in allEntities){
        const entity = allEntities[entityId];
        if (entity.device_id !== deviceId) continue;
        if (!entityKeys.integration && entity.platform) entityKeys.integration = entity.platform;
        const state = hass.states[entityId];
        const deviceClass = state?.attributes?.device_class;
        // An entity not yet in its state - just after a restart - carries no
        // device class, and the battery is found by nothing else. Noted, so
        // the search is run again once the states are in.
        if (!deviceClass && (!state || state.state === 'unavailable')) unclassed = true;
        // xiaomi_ble: the library names entities itself (no translation_key),
        // so readings are matched by entity_id suffix. The broadcast carries
        // no live duration or sectors — those are synthesized from time.
        if (entity.platform === 'xiaomi_ble') {
            if (entity.entity_id.endsWith('_toothbrush')) entityKeys.status = entity.entity_id;
            else if (entity.entity_id.endsWith('_score')) entityKeys.score = entity.entity_id;
            else if (entity.entity_id.endsWith('_consumable')) {
                // Xiaomi reports the percentage LEFT on the head; the card
                // tracks wear, so the reading is inverted where it's used.
                // The sensor comes from MiBeacon object 0x1013, defined as
                // "Remaining amount of consumables" with a "Remaining
                // percentage, range 0~100" — so it is what is left, not what
                // has been used. xiaomi_ble's own parser only calls it
                // "Consumable (in percent)" and leaves the direction open,
                // which is why the definition is cited here rather than the
                // integration.
                entityKeys.brushhead_wear = entity.entity_id;
                entityKeys.brushhead_remaining = true;
            }
        }
        // gum: handled entirely here (note the continue). Its `last_session` is
        // a duration where the shared branch expects a timestamp, its `pressure`
        // a percentage without a scale, and two entities are of class battery.
        // `roll` stays unmapped: it is how the handle is turned, not where in
        // the mouth it is (the lower right reads as neutral).
        if (entity.platform === 'gum') {
            entityKeys.integration = 'gum';
            const role = {
                brushing: 'status',
                last_brushed: 'last_session',
                last_session: 'last_session_duration',
                pressure_level: 'pressure_state',
                battery: 'battery',
                charging: 'charging',
                connected: 'ble_connected',
                today_time: 'brushed_today'
            }[entity.translation_key];
            if (role) entityKeys[role] = entityId;
            continue;
        }
        // laifen_ble: handled entirely here (note the continue) because two of
        // its translation_keys collide with mappings below — its `mode` exists
        // as both sensor and select, and its `brushing_time` is the configured
        // session length in minutes, not the elapsed time the shared branch
        // expects. Releases up to 3.0.2 ship no translation_keys, so every
        // role also matches by entity_id suffix (always English there).
        if (entity.platform === 'laifen_ble') {
            const tk = entity.translation_key;
            const domain = entityId.split('.')[0];
            const match = (dom, key, suffix)=>domain === dom && (tk === key || !tk && entityId.endsWith(suffix));
            if (match('sensor', 'status', '_status')) entityKeys.status = entityId;
            else if (match('sensor', 'timer', '_timer')) // Synthetic elapsed seconds; keeps counting across short
            // pauses and only resets after ~60s of idle.
            entityKeys.duration = entityId;
            else if (match('sensor', 'brushing_duration', '_brushing_duration')) {
                // Configured session length in seconds (models with an
                // adjustable duration). Preferred over brushing_time.
                entityKeys.routine_length = entityId;
                entityKeys.routine_length_minutes = false;
            } else if (match('number', 'brushing_duration', '_brushing_duration_adjustment')) // The adjustable session length, in minutes. Fallback for the
            // Wave (V1) before laifen_ble 3.0.5: 3.0.3 drops the Brushing
            // Time sensor there, and the Brushing Duration sensor above is
            // registered on every device but stays unavailable until the
            // handle reports the key (Wave Pro always, Wave from 3.0.5 on).
            // Kept beside the sensor instead of replacing it, so the
            // mapping stays a pure registry lookup and the value side takes
            // whichever of the two actually reads. Before 3.0.5 the Wave
            // value is only tracked after a write, so it reads "unknown"
            // until it has been set once — then the default applies.
            entityKeys.routine_length_number = entityId;
            else if (match('sensor', 'brushing_time', '_brushing_time') && entityKeys.routine_length === null) {
                // Session length in minutes; fixed-duration models report 0,
                // which the renderer treats as "unknown" (2-minute default).
                entityKeys.routine_length = entityId;
                entityKeys.routine_length_minutes = true;
            } else if (match('select', 'mode', '_mode')) entityKeys.mode_select = entityId;
            else if (match('sensor', 'mode', '_mode')) entityKeys.mode = entityId;
            else if (match('sensor', 'active_strength', '_strength')) // The vibration strength the handle is currently running at.
            // A level, not a category: 1-10 in the ordinary modes and
            // 11-20 in the high-frequency one, so the value says which
            // scale it is on without the mode having to be read.
            //
            // The read-only sensor rather than the `vibration_strength`
            // number beside it: the chip reports what the handle is doing,
            // and the number is the control for changing it.
            entityKeys.intensity = entityId;
            else if (match('binary_sensor', 'over_pressure_active', '_pressing_too_hard')) entityKeys.pressure = entityId;
            else if (match('binary_sensor', 'connection', '_connection')) entityKeys.ble_connected = entityId;
            else if (match('switch', 'reminder_30s', '_30s_reminder')) // The handle's own 30-second pacer — used to align the
            // card's time-based sectors with the device's buzz rhythm.
            entityKeys.pacer_30s = entityId;
            else if (entityKeys.battery === null && deviceClass === 'battery') entityKeys.battery = entityId;
            continue;
        }
        // quip_ble: handled entirely here (note the continue). The Rev Smart
        // reports a session only after it ends, so the device offers a record
        // of its last session and nothing live: no state, sector, pressure or
        // timer. Its zone and pressure-or-idle times are duration sensors too,
        // which the generic fallback below would take for the live timer, and
        // its zones are orientation buckets from an accelerometer, not places
        // in the mouth, so they are left unmapped. So is its intensity: a
        // setting from 1 to 4, which the gauge would grade on Laifen's 1-10.
        if (entity.platform === 'quip_ble') {
            // Named here rather than left to whichever entity of the device
            // came first: another integration can hang an entity on the same
            // device, and the handle has to be read as the one with no live
            // state whatever else is attached to it.
            entityKeys.integration = 'quip_ble';
            const tk = entity.translation_key;
            if (tk === 'last_session') {
                // The main entity, and the record: its state is when the
                // session began.
                entityKeys.status = entityId;
                entityKeys.last_session = entityId;
            } else if (tk === 'last_session_duration') {
                // Stands until the next session is read. Mapped as the
                // duration for the week and the editor; the recap does not
                // read it (see `live: false`).
                entityKeys.last_session_duration = entityId;
                entityKeys.duration = entityId;
            } else if (tk === 'session_history') entityKeys.session_history = entityId;
            else if (tk === 'last_sync') // When the integration last read the handle: the one moment
            // it was demonstrably there. Its value, not its last_updated -
            // a Home Assistant restart rewrites every state and would
            // light the icon for a handle asleep in its holder.
            entityKeys.last_sync = entityId;
            else if (entityKeys.battery === null && deviceClass === 'battery') entityKeys.battery = entityId;
            continue;
        }
        // oclean_ble: handled entirely here (note the continue), for the same
        // reasons as quip. The handle reports a session only after it ends -
        // the integration reads it on its next poll - so the record is the
        // main entity and nothing is live. Its eight zone sensors are raw
        // per-zone values whose meaning differs by model, its pressure is an
        // average of raw readings (not too-hard time), and its duration-like
        // ratios are no timers: all of it stays unmapped. Its rating of the
        // zones is read for the recap only, see zones.js.
        if (entity.platform === 'oclean_ble') {
            entityKeys.integration = 'oclean_ble';
            const tk = entity.translation_key;
            if (tk === 'last_brush_time') {
                // The main entity, and the record: its state is when the
                // session was stamped.
                entityKeys.status = entityId;
                entityKeys.last_session = entityId;
            } else if (tk === 'last_brush_duration') {
                // Seconds brushed, though Home Assistant shows it in minutes
                // by default - read through durationSeconds().
                entityKeys.last_session_duration = entityId;
                entityKeys.duration = entityId;
            } else if (tk === 'last_brush_score') entityKeys.score = entityId;
            else if (tk === 'last_scheme') // The programme of the last session. `brush_mode` is a bare
            // number, and the select writes to the handle.
            entityKeys.mode = entityId;
            else if (tk === 'brush_head_days') entityKeys.head_age = entityId;
            else if (tk === 'brush_head_usage') entityKeys.head_sessions = entityId;
            else if (entityId.startsWith('button.')) // The buttons come without a translation_key (1.11.0). Home
            // Assistant numbers the id of a second brush, and a renamed
            // one still has the icon.
            {
                if (tk === 'reset_brush_head' || /_reset_brush_head(_\d+)?$/.test(entityId) || hass.states[entityId]?.attributes?.icon === 'mdi:toothbrush-paste') entityKeys.head_reset = entityId;
            } else if (tk === 'last_poll') // When the integration last reached the handle, as a value:
            // a restart rewrites every state but not this.
            entityKeys.last_sync = entityId;
            else if (tk === 'charging' && entityId.startsWith('binary_sensor.')) entityKeys.charging = entityId;
            else if (tk === 'cleaned_zones') entityKeys.zone_levels = entityId;
            else if (tk === 'last_brush_coverage') entityKeys.quadrant_seconds = entityId;
            else if (tk === 'rssi') entityKeys.signal = entityId;
            else if (tk === 'mac_address') // Names the long-term statistics the integration writes.
            entityKeys.mac_address = entityId;
            else if (entityKeys.battery === null && deviceClass === 'battery') entityKeys.battery = entityId;
            continue;
        }
        // Shared translation_keys (OralB + Sonicare >= 0.8)
        if (entity.translation_key === 'sector') entityKeys.sector = entity.entity_id;
        else if (entity.translation_key === 'number_of_sectors') entityKeys.number_of_sectors = entity.entity_id;
        else if (entity.translation_key === 'mode') entityKeys.mode = entity.entity_id;
        else if (entity.translation_key === 'pressure') entityKeys.pressure = entity.entity_id;
        else if (entity.translation_key === 'toothbrush_state') entityKeys.status = entity.entity_id;
        else if (entity.translation_key === 'smiley') // oralb_live only: the handle's own display face, shown in the
        // done badge rather than as a chip — it is a session result, and
        // between sessions the sensor reads `off`.
        entityKeys.smiley = entity.entity_id;
        else if (entity.translation_key === 'refill_days' || entity.translation_key === 'refill_brushing_time') // Oral-B counts a brush head down rather than up: days left and
        // brushing hours left, both absolute remainders with no lifetime
        // total behind them, so neither can honestly become a wear
        // percentage. They also sit on the toothbrush itself rather than
        // on a brush-head device of their own, which is why they are
        // matched here and not in the related-device pass below.
        entityKeys[entity.translation_key === 'refill_days' ? 'refill_days' : 'refill_brushing_time'] = entity.entity_id;
        else if (entity.translation_key === 'battery_time_remaining') // oralb_live: the brushing time left on the current charge, as
        // the handle estimates it. Placeable on its own, never added to
        // the battery chip: at phone widths "78% · 42 min" is cut off.
        entityKeys.battery_time = entity.entity_id;
        else if (entity.translation_key === 'last_session') // The handle's own record of the session it last finished, read
        // back from the device rather than watched happening. It is the
        // one source that still knows what a session was after the fact,
        // which is exactly when a card that was closed needs to be told.
        entityKeys.last_session = entity.entity_id;
        else if (entity.translation_key === 'last_session_duration') entityKeys.last_session_duration = entity.entity_id;
        else if (entity.translation_key === 'session_history') // The sessions the integration keeps itself. Its state moves when
        // one is added - also one read back from the handle later, which
        // the card never saw happen - so a change means: load again.
        entityKeys.session_history = entity.entity_id;
        else if (entity.translation_key === 'ring_color') // The colour the handle's own light ring is set to, which the card
        // can adopt as its accent. Only the selected device's is read: a
        // charging station publishes the colour of its own ring under a
        // key of its own, and that one belongs to a different device.
        entityKeys.ring_color = entity.entity_id;
        // Sonicare translation_keys
        if (entity.translation_key === 'handle_state') entityKeys.status = entity.entity_id;
        else if (entity.translation_key === 'brushing_mode') entityKeys.mode = entity.entity_id;
        else if (entity.translation_key === 'pressure_state') // Categorical pressure state (ok / optimal / too_high). Kept
        // separate so it can take precedence over the raw grams
        // 'pressure' sensor and the 'intensity' fallback regardless of
        // entity iteration order.
        //
        // The `pressure_alert` binary sensor beside it is deliberately not
        // mapped: philips_sonicare_ble gates both on the same IMU service,
        // so it never exists without this one, and this one always wins
        // where the value is read. It was mapped when the card first
        // learned Sonicare — one day after the integration gained
        // pressure_state — and only ever competed with the raw grams
        // sensor for the same slot, which is a number in a chip that shows
        // a word.
        entityKeys.pressure_state = entity.entity_id;
        else if (entity.translation_key === 'intensity') entityKeys.intensity = entity.entity_id;
        else if (entity.translation_key === 'model_number') entityKeys.model_number = entity.entity_id;
        else if (entity.translation_key === 'activity') entityKeys.activity = entity.entity_id;
        else if (entity.translation_key === 'brushing_time') entityKeys.duration = entity.entity_id;
        else if (entity.translation_key === 'brushing_mode_select') entityKeys.mode_select = entity.entity_id;
        else if (entity.translation_key === 'esp_bridge_alive') entityKeys.esp_bridge_alive = entity.entity_id;
        else if (entity.translation_key === 'mqtt_gateway_online') entityKeys.gateway_online = entity.entity_id;
        else if (entity.translation_key === 'routine_length') entityKeys.routine_length = entity.entity_id;
        if (deviceClass) {
            if (entityKeys.battery === null && deviceClass === 'battery') entityKeys.battery = entity.entity_id;
            else if (entityKeys.duration === null && deviceClass === 'duration') entityKeys.duration = entity.entity_id;
        }
        if (entityKeys.status === null && entityKeys.base_entity === null) {
            if (!entity.entity_id.includes('_') || entity.entity_id.endsWith(deviceId)) entityKeys.base_entity = entity.entity_id;
        }
    }
    if (entityKeys.status !== null) {
        entityKeys.base_entity = entityKeys.status;
        if ($930552a63f9e9686$export$1a6ef95039f86f17[entityKeys.integration]?.switchGap !== undefined) entityKeys.brushing_switch = entityKeys.status;
        entityKeys.status = null;
    }
    // Search related devices (child + same config entry) for additional entities
    if (hass.devices) {
        const mainDevice = hass.devices[deviceId];
        const configEntries = $930552a63f9e9686$export$44b7fcda47dadad(mainDevice);
        const relatedDevices = Object.values(hass.devices).filter((d)=>d.id !== deviceId && ($930552a63f9e9686$export$56882c1950387ae(d) === deviceId || $930552a63f9e9686$export$44b7fcda47dadad(d).some((ce)=>configEntries.includes(ce))));
        for (const related of relatedDevices)for(const entityId in allEntities){
            const entity = allEntities[entityId];
            if (entity.device_id !== related.id) continue;
            if (entity.translation_key === 'brushhead_wear') entityKeys.brushhead_wear = entity.entity_id;
            else if (entity.translation_key === 'brushhead_person') // Whose the head on the handle is, where that is kept.
            entityKeys.brushhead_person = entity.entity_id;
            else if (entity.translation_key === 'brushhead_type') entityKeys.brushhead_type = entity.entity_id;
            else if (entity.translation_key === 'brushhead_new') // A Sonicare for Kids cannot read its head: the
            // integration counts from the change told by hand.
            entityKeys.head_reset = entity.entity_id;
            else if (entity.translation_key === 'brushhead_changed') entityKeys.head_changed = entity.entity_id;
            else if (entity.translation_key === 'brushhead_sessions_left') entityKeys.brushhead_sessions = entity.entity_id;
            else if (entity.translation_key === 'esp_bridge_alive') entityKeys.esp_bridge_alive = entity.entity_id;
            else if (entity.translation_key === 'ble_connected') entityKeys.ble_connected = entity.entity_id;
            else if (entity.translation_key === 'mqtt_gateway_online') entityKeys.gateway_online = entity.entity_id;
        }
    }
    // Only worth another search while the battery is the one still missing.
    if (unclassed && entityKeys.battery === null) Object.defineProperty(entityKeys, 'incomplete', {
        value: true
    });
    // Not an entity, so not among them: this handle reads no brush head.
    if ((0, $6ea00b1fb53290c9$export$b509da924d51a9a9)(hass.devices?.[deviceId])) Object.defineProperty(entityKeys, 'headless', {
        value: true
    });
    return entityKeys;
}
class $930552a63f9e9686$export$e2f41388bb2b94a0 extends (0, $e89bd179aac61174$export$3f2f9f5909897157) {
    set hass(hass) {
        this._hass = hass;
        // retry entity discovery until base_entity is found
        if ((!this._entityIds || !this._entityIds.base_entity || this._entityIds.incomplete) && this.config?.device_id) this._entityIds = this._findAndMapEntitiesInConfig(hass, this.config.device_id);
        this.requestUpdate();
    }
    get hass() {
        return this._hass;
    }
    /**
     * hass to write texts with: config.language stands in for the profile
     * language (#17), in the dates as well. An explicit clock or number
     * format in the profile stays.
     */ get _textHass() {
        const hass = this._hass;
        const language = this.config?.language;
        if (!hass || !language) return hass;
        return Object.assign(Object.create(hass), {
            language: language,
            locale: {
                ...hass.locale,
                language: language
            }
        });
    }
    constructor(){
        super();
        this._applySectorState((0, $19924b6af6e06bb0$export$e4cc5c0ab851a015)());
        this._historyRecapState = null;
        this._historyRecapRetryAt = 0;
        this._resetDailyHistory();
        // Completion latch (issue #4): persist the finished-session view. The
        // rules live in session-state.js; the card only holds the values.
        this._applySessionState((0, $b973a26f761c9c78$export$45f28d9c2b1af70)());
    }
    /** The latch state, gathered from the fields the card renders from. */ _sessionState() {
        return {
            peakDuration: this._peakDuration,
            completed: this._completed,
            completedDuration: this._completedDuration,
            completedAt: this._completedAt,
            completedIsFull: this._completedIsFull,
            wasActiveSession: this._wasActiveSession,
            sessionRoutineLength: this._sessionRoutineLength,
            sessionStepSeconds: this._sessionStepSeconds,
            holdDismissed: this._holdDismissed,
            stashedRecap: this._stashedRecap,
            face: this._face,
            completedFace: this._completedFace,
            completedScore: this._completedScore,
            completedSource: this._completedSource,
            completedPressure: this._completedPressure,
            completedTarget: this._completedTarget,
            completedStepSeconds: this._completedStepSeconds,
            completedFromStash: this._completedFromStash,
            baselineSessionId: this._baselineSessionId
        };
    }
    /**
     * Write a latch state back onto those fields.
     *
     * They stay individual properties rather than one object because the
     * template and the dismiss handling read them by name, and because lit
     * change detection is per property.
     */ _applySessionState(state) {
        this._peakDuration = state.peakDuration;
        this._completed = state.completed;
        this._completedDuration = state.completedDuration;
        this._completedAt = state.completedAt;
        this._completedIsFull = state.completedIsFull;
        this._wasActiveSession = state.wasActiveSession;
        this._sessionRoutineLength = state.sessionRoutineLength;
        this._sessionStepSeconds = state.sessionStepSeconds;
        this._holdDismissed = state.holdDismissed;
        this._stashedRecap = state.stashedRecap;
        this._face = state.face;
        this._completedFace = state.completedFace;
        this._completedScore = state.completedScore;
        this._completedSource = state.completedSource;
        this._completedPressure = state.completedPressure;
        this._completedTarget = state.completedTarget;
        this._completedStepSeconds = state.completedStepSeconds;
        this._completedFromStash = state.completedFromStash;
        this._baselineSessionId = state.baselineSessionId;
    }
    // --- Dismiss persistence (issue #4/#5/#11) ---
    // localStorage only stores the dismissed marker (× on the badge) per
    // device — it suppresses re-deriving the same session until a new one
    // starts. The recap itself is re-derived on load from frozen sensor
    // values or recorder history, so it works on any browser or device.
    _holdStorageKey(deviceId) {
        const person = this.config?.person;
        return `toothbrush-card-hold-${deviceId}${person ? `-${person}` : ''}`;
    }
    _loadDismissed(deviceId) {
        try {
            const raw = localStorage.getItem(this._holdStorageKey(deviceId));
            return !!(raw && JSON.parse(raw)?.dismissed);
        } catch (e) {
            return false;
        }
    }
    // When the session that was put away ended - 0 where that is not known.
    // A handle with no live state never starts a session the card could see,
    // which is what otherwise lifts a dismissal; there a newer record does.
    _loadDismissedAt(deviceId) {
        try {
            const raw = localStorage.getItem(this._holdStorageKey(deviceId));
            return Number(raw && JSON.parse(raw)?.at) || 0;
        } catch (e) {
            return 0;
        }
    }
    _dismissHold() {
        const dismissedAt = this._completedAt || 0;
        this._dismissedAt = dismissedAt;
        this._completed = false;
        this._completedAt = 0;
        this._completedDuration = 0;
        this._completedIsFull = false;
        this._holdDismissed = true;
        // The zones belong to the session, not to the card, so they go with
        // it: on a handle that reports revisits the visited set is what holds
        // a zone finished, and kept it would mark the ring for a session no
        // longer on screen.
        this._applySectorState((0, $19924b6af6e06bb0$export$e4cc5c0ab851a015)());
        this._storeDismissed(this.config?.device_id, dismissedAt);
        this.requestUpdate();
    }
    _storeDismissed(deviceId, at) {
        if (!deviceId) return;
        try {
            localStorage.setItem(this._holdStorageKey(deviceId), JSON.stringify({
                dismissed: true,
                at: at
            }));
        } catch (e) {}
    }
    _clearDismissed(deviceId) {
        try {
            localStorage.removeItem(this._holdStorageKey(deviceId));
        } catch (e) {}
    }
    // --- History recap (issue #11) ---
    // When the post-session values are already wiped, the last session is
    // rebuilt from recorder history: one WebSocket query for the duration
    // entity, then a scan for the last "mountain" (rise to a peak, then
    // wiped back to 0). Only the peak and its timestamp are needed — the
    // completed view renders all zones as done. Opt out with
    // `history_recap: false`.
    //
    // The routine length rides along in the same query (issue #18). It decides
    // whether the session counts as complete, and the current state is the
    // wrong source for it twice over: it describes the routine set *now*, not
    // the one that governed the past session, and an integration that connects
    // actively (oralb_live) reports it as unavailable once the brush is back on
    // the charger — precisely when this rebuild has to run.
    // How far back an unbounded recap may reach. Mirrors the history
    // rebuild's own lookback, so both sources age out together.
    static MAX_RECAP_AGE_MS = 2592000000;
    // How far apart two accounts of a session may be dated and still be the
    // same session. Only the record needs the room: it dates a session from
    // the handle's counter, to within a minute, while history dates it from
    // the reading itself.
    //
    // Must stay above the minute the record is given further down when it
    // offers itself against a session already on the badge. A rebuilt
    // session that displaces a record is offered that record again on the
    // very next render, and only that minute turns it away; were this the
    // smaller of the two, every rebuild would be taken back one render after
    // it arrived - and never asked for again, the query having already run.
    static RECORD_CLOCK_SLACK_MS = 120000;
    // How long a session opened by hand from the daily view stays open before
    // the card goes back by itself - a wall panel has nobody to close it.
    static DAILY_OPEN_MS = 30000;
    /**
     * A record's session number, or null where there is none.
     *
     * Integrations that number their sessions report a count; those that do
     * not report the field as `null` - and `Number(null)` is 0, a perfectly
     * finite number that would compare equal to another record's absent one
     * and read as "the same session" for every session ever recorded.
     */ static _sessionNumber(raw) {
        if (raw === null || raw === undefined || raw === '') return null;
        const n = Number(raw);
        return Number.isFinite(n) ? n : null;
    }
    /**
     * The recap of a handle with no live state, which the latch never sees a
     * session of: the newest record is the recap, read on every render (an
     * unchanged one is let through at once). The hold window decides when it
     * goes, as for any other recap - an old record is adopted and simply not
     * shown. A dismissal stands until a later record arrives, because no
     * session start will ever lift it.
     */ _recapFromRecordOnly(hass, config, entityIds, routineFromEntity) {
        if (this._holdDismissed) {
            const stateObj = entityIds.last_session ? hass.states[entityIds.last_session] : null;
            const attrs = stateObj?.attributes || {};
            const duration = Number(attrs.duration_seconds ?? (entityIds.last_session_duration ? $930552a63f9e9686$export$1791f02d01a6ae8(hass.states[entityIds.last_session_duration]) : NaN));
            const endedAt = $930552a63f9e9686$export$3da35783471e0780(stateObj?.state, duration, entityIds.integration);
            if (!Number.isFinite(endedAt) || endedAt <= (this._dismissedAt || 0)) return;
            this._holdDismissed = false;
            this._dismissedAt = 0;
            this._clearDismissed(config.device_id);
        }
        this._recapFromLastSession(hass, config, entityIds, routineFromEntity);
    }
    _recapFromLastSession(hass, config, entityIds, routineFromEntity, notBefore = 0) {
        // The handle's own record of its last session, if the integration
        // offers one. Preferred over rebuilding the session from recorder
        // history for three reasons: it is what the device concluded rather
        // than what a series of readings implies, it needs no recorder and
        // no round trip, and it is right even where history is blind — a
        // session brushed while Home Assistant was down leaves no rows to
        // reconstruct, but the handle still remembers it.
        //
        // Returns whether a recap was built, so the caller knows whether the
        // history query is still needed.
        const stateObj = entityIds.last_session ? hass.states[entityIds.last_session] : null;
        if (!stateObj || stateObj.state === 'unknown' || stateObj.state === 'unavailable') return false;
        const attrs = stateObj.attributes || {};
        if (!Number.isFinite(Date.parse(stateObj.state))) return false;
        // The duration lives on the record, but the integrations that expose
        // one also expose it as a reading of its own — either will do.
        const duration = Number(attrs.duration_seconds ?? (entityIds.last_session_duration ? $930552a63f9e9686$export$1791f02d01a6ae8(hass.states[entityIds.last_session_duration]) : NaN));
        if (!Number.isFinite(duration) || duration < (0, $b973a26f761c9c78$export$2a3bc4b7d268e4d6)) return false;
        // The state is when the session BEGAN for most handles that file a
        // record - they stamp it as the session starts, and the end is
        // arithmetic on top of it. One stamped at the end is marked
        // `stampedAt: 'end'`. A recap is about an ending: it says how long
        // ago somebody finished brushing, and it has to be told apart from
        // the session before it. So the end is worked out here, once, and
        // everything below deals in it.
        const endedAt = $930552a63f9e9686$export$3da35783471e0780(stateObj.state, duration, entityIds.integration);
        // Playbrush writes how long a run was for every run, when it ended
        // only from 20 s on: a figure newer than the end is of a shorter run.
        if (entityIds.integration === 'gum' && Date.parse(hass.states[entityIds.last_session_duration]?.last_changed) > endedAt + 5000) return false;
        const fromStore = !attrs.source || attrs.source === 'retained_session';
        // The verdict the handle showed when this session ended, as the
        // record filed it. The live face sensor is no substitute: the display
        // goes back to sleep about a minute later, so a dashboard opened
        // afterwards - or a Home Assistant that restarted in between - never
        // sees one. The record outlives both.
        //
        // Whether the field is there at all separates two different silences.
        // An integration that does not file faces says nothing about the
        // session's verdict, and whatever the card watched the display show
        // still stands. One that files the field and leaves it empty is
        // saying it captured no verdict for this session - which is a
        // reading, and the reason the field is never filled with a stand-in.
        const recordFace = (0, $b973a26f761c9c78$export$efabde77493fd6f1)(attrs.display_face) ? attrs.display_face : null;
        const recordFilesFace = attrs.display_face !== undefined;
        // Somebody else's session does not take the place of this person's.
        if (this._completed && this._ownerAt(endedAt, duration, true) === 'other' && this._ownerAt(this._completedAt, this._completedDuration) !== 'other') return false;
        // Already on the badge, unchanged. The branch that offers a record
        // now runs on every render for as long as a better one could still
        // arrive, and adopting this one again would request a render from
        // inside a render - and go round for as long as the handle takes.
        // It passed every check below when it was first adopted.
        if (this._completedSource === 'device' && this._completedAt === endedAt && this._completedDuration === duration && this._completedFromStore === fromStore) {
            // Except for the face, which arrives after the record it belongs
            // to. A handle is switched off before it shows its verdict, so
            // the integration files the session first and fills the face in
            // over the seconds that follow - by which point everything above
            // matches and this recap would otherwise be left as it was.
            let changed = false;
            if (recordFace) this._noteFaceMode(recordFace, attrs.mode, endedAt);
            if (recordFace && this._face !== recordFace) {
                this._face = recordFace;
                this._completedFace = recordFace;
                changed = true;
            }
            // The same goes for how hard it was brushed: some handles hand
            // that over on a later connection than the session itself, and
            // the record gains it with nothing else about it changing. Only
            // a reading replaces what is held - a record that lost the value
            // again has not measured a gentler session.
            const recordPressure = $930552a63f9e9686$var$pressureSeconds(attrs);
            if (recordPressure !== null && this._completedPressure !== recordPressure) {
                this._completedPressure = recordPressure;
                changed = true;
            }
            if (changed) this.requestUpdate();
            return true;
        }
        // Replacing a recap that is already on screen, rather than building
        // the first one: only a record of that same session or a later one
        // will do. A handle that files its record late still holds the
        // previous session's until it does, and that one is not this one.
        //
        // Sessions are numbered in order, so where both the mark taken at the
        // start of this session and the record's own number are known, the
        // question is settled by comparing them - a later number is a later
        // session, and no clock is involved. The times are the fallback, and
        // a poor one: the record's is reconstructed from the handle's own
        // counter while the mark is taken whenever the card got round to
        // rendering, so the two drift apart for reasons that have nothing to
        // do with which session is which.
        if (notBefore) {
            // How far before the mark a record may be dated and still be
            // this session. The mark is meant to be the moment a session was
            // seen to end - which it is where the card watched one, and
            // where the recorder placed one, both accurate to seconds.
            //
            // Not where the recap was worked out from the readings left
            // standing: there the mark is the last time the duration reading
            // changed, and on a handle that has been away that is when it
            // came back - minutes or hours after the session it describes.
            // The handle's own record of that very session then reads as an
            // older one and is thrown away, which is how a correct record
            // went unused after a reload. So the allowance there is the
            // window the recap is shown for at all: anything older is not
            // this session by any reading, and anything newer cannot be
            // ruled out.
            //
            // The numbers are unaffected either way - they never involve a
            // clock, and they settle it wherever both sides have one.
            const holdWindow = this._recapWindowHours(config) * 3600000;
            const slack = this._completedSource === 'reading' ? holdWindow || this.constructor.MAX_RECAP_AGE_MS : 60000;
            const recordId = this.constructor._sessionNumber(attrs.session_id);
            const mark = this._baselineSessionId;
            if (mark !== null && mark !== undefined && recordId !== null) {
                // Same number as the mark: the handle is still holding the
                // session it had before this one, and that is not this one.
                if (recordId === mark) return false;
                // Lower: the numbering went backwards, which it cannot do by
                // counting - a handle reset, or a device that numbers its
                // sessions some other way entirely. Either way the mark says
                // nothing about this record, so it is dropped and the times
                // decide, as they did before there was a mark at all.
                if (recordId < mark) {
                    this._baselineSessionId = null;
                    if (endedAt < notBefore - slack) return false;
                }
            } else if (endedAt < notBefore - slack) return false;
            // A watched session and a record of another length are two
            // sessions, however close in time: a touch-up begun seconds
            // after a session ends inside any slack, and a record that
            // carries no number (one the integration filed from what it
            // watched) is settled by nothing else.
            // Playbrush stamps its record as it says the motor stopped: one
            // of that moment is this session, and knows the start better.
            if (!(entityIds.brushing_switch && Math.abs(endedAt - notBefore) <= 10000) && this._completed && this._completedSource === null && this._completedDuration > 0 && !(0, $f6f75536ca790a95$export$49261f0ecac7d7f7)(this._completedDuration, duration)) return false;
        }
        // With no hold window there is nothing to expire a recap, and a
        // record outlives restarts - so an ancient one would sit there as
        // the current session forever. The same bound the history rebuild
        // uses for its lookback applies here.
        const holdHours = this._recapWindowHours(config);
        if (holdHours <= 0 && Date.now() - endedAt > this.constructor.MAX_RECAP_AGE_MS) return false;
        // The integration says so when the handle has finished a session it
        // has not written down yet: some only file the record as they switch
        // off, a minute or more after the motor stops. Until the newer one
        // arrives, this record describes the session before the one somebody
        // just brushed, and showing it as the recap would be worse than
        // showing nothing - the reading is right, the claim is not.
        if (attrs.superseded) return false;
        // The integration says how it arrived at the time. "collection" means
        // only that the session was already over when the record was read -
        // it could be days old, and the badge would announce it as just now.
        // A recap is a when as much as a what, so without a trustworthy when
        // there is nothing honest to show.
        if (attrs.time_source === 'collection') return false;
        // Same precedence as the history rebuild: an explicit setting wins,
        // then what the record itself says it was aiming for, then the
        // current reading. A device that reports a routine but cannot name
        // one right now gets no recap rather than a wrong verdict.
        const target = Number(config.routine_length) || Number(attrs.target_duration_seconds) || routineFromEntity || (entityIds.routine_length || entityIds.routine_length_number ? 0 : (0, $b973a26f761c9c78$export$918b2e620e4fca36));
        if (!target) return false;
        // Whether the recap on screen is another account of this same
        // session or of a different one, decided before the fields below
        // overwrite it. Two accounts of one session are dated apart: the
        // record works its ending out from the handle's counter, while a
        // watched one is stamped whenever the card got round to noticing -
        // so the slack the rest of the file already uses for that question
        // settles this one too.
        const sameSessionAsBadge = this._completed && this._completedAt > 0 && Math.abs(this._completedAt - endedAt) <= this.constructor.RECORD_CLOCK_SLACK_MS;
        this._completed = true;
        this._completedIsFull = duration >= target * 0.9;
        this._completedDuration = duration;
        this._completedAt = endedAt;
        this._completedSource = 'device';
        // Read from the handle, or added up by the integration as it watched?
        // Both arrive as this one reading, and the badge must not credit the
        // handle with a session Home Assistant counted itself. Only one value
        // means "read": the others name how the readings reached the
        // integration, which is a different question, and a record from
        // before the field existed is from an integration that only read.
        this._completedFromStore = fromStore;
        // The record's verdict, where it has one. Latched rather than only
        // shown, so it stays put once the handle's display goes back to
        // sleep and the live face reads as nothing again.
        //
        // With no verdict on the record, a face the card watched the display
        // show is kept - but only for the session it was watching. A record
        // of a different session arrives with its own verdict or with none,
        // and neither is the one still on screen, so that face goes with the
        // recap it belonged to. Nothing is put in its place.
        if (recordFace) {
            this._face = recordFace;
            this._noteFaceMode(recordFace, attrs.mode, endedAt);
        } else if (recordFilesFace && !sameSessionAsBadge) this._face = null;
        this._completedFace = this._face;
        this._completedTarget = target;
        // Not every record carries it, and a missing reading is not a
        // reading of none: a session brushed far too hard and one where the
        // handle simply never measured would then look identical, and the
        // second would be praised for it. Absent stays absent, and the
        // verdict below declines rather than guesses.
        this._completedPressure = $930552a63f9e9686$var$pressureSeconds(attrs);
        // The record knows how the routine it describes was paced, which the
        // handle no longer does once somebody switches mode. Only from the
        // record: a session rebuilt from readings has no claim on it.
        const steps = Array.isArray(attrs.step_times_seconds) ? attrs.step_times_seconds.map(Number) : null;
        this._completedStepSeconds = steps && steps.length && steps.every((value)=>Number.isFinite(value) && value > 0) ? steps : null;
        this.requestUpdate();
        return true;
    }
    /** The duration rows a recap can come from, and the routine in force at a moment (0 = unknown). */ async _recapHistory(hass, config, entityIds, leastHours = 0) {
        const holdHours = this._recapWindowHours(config);
        // Sessions older than the hold window would be hidden anyway; with
        // hold_duration: 0 ("until next session") there is no time limit, so
        // look back generously — the recorder returns only what it still
        // retains (purge default: 10 days).
        const windowHours = holdHours > 0 ? Math.max(holdHours, leastHours) : 720;
        const end = new Date();
        const start = new Date(end.getTime() - windowHours * 3600000);
        const resp = await hass.callWS({
            type: 'history/history_during_period',
            start_time: start.toISOString(),
            end_time: end.toISOString(),
            entity_ids: [
                ...this._sessionEntities(entityIds),
                entityIds.routine_length,
                entityIds.routine_length_number
            ].filter(Boolean),
            minimal_response: true,
            no_attributes: true,
            significant_changes_only: false
        });
        const rowsOf = (id)=>id && resp?.[id] || [];
        return {
            start: start,
            rows: rowsOf(entityIds.duration),
            sessions: entityIds.duration ? null : this._sessionsFromRows(hass, entityIds, resp, start.getTime()),
            routineAtEnd: (at)=>this._routineAtFromHistory(rowsOf(entityIds.routine_length), at, entityIds.routine_length_minutes) || this._routineAtFromHistory(rowsOf(entityIds.routine_length_number), at, true)
        };
    }
    async _maybeLoadRecapFromHistory(hass, config, entityIds, routineFromEntity) {
        if (this._historyRecapState) return;
        if (Date.now() < this._historyRecapRetryAt) return;
        this._historyRecapState = 'pending';
        // The query may outlive this configuration: captured so a device
        // switch in the editor neither blocks the new device's own query nor
        // shows it this device's session.
        const forDevice = config.device_id;
        let rows = [];
        let sessions = null;
        let routineAtEnd = ()=>0;
        try {
            ({ rows: rows, sessions: sessions, routineAtEnd: routineAtEnd } = await this._recapHistory(hass, config, entityIds));
        } catch (e) {
            // Recorder still starting, or a transient socket error — retry on
            // a later render instead of giving up for the page's lifetime:
            // for oralb_live this query is the only way back to a recap. The
            // cooldown keeps a recorder that is down from being hammered.
            console.warn('toothbrush-card: history recap query failed', e);
            if (this.config?.device_id === forDevice) {
                this._historyRecapState = null;
                this._historyRecapRetryAt = Date.now() + 30000;
            }
            return;
        }
        // The world may have moved on while the query ran — including to
        // another device, whose state this stale result must not touch.
        if (this.config?.device_id !== forDevice) return;
        this._historyRecapState = 'done';
        // Somebody brushing right now, and a recap somebody has already
        // dismissed, are both answers of their own - neither is a question a
        // query that set off some time ago gets to reopen on arrival.
        if (this._wasActiveSession || this._holdDismissed) return;
        const session = sessions ? sessions.at(-1) : this._lastSessionFromHistory(rows, (0, $b973a26f761c9c78$export$2a3bc4b7d268e4d6));
        if (!session) return;
        // A record is already on the badge. It describes the same session
        // better than a series of readings does - it knows the routine that
        // was running, how hard it was brushed and which session it was - so
        // it is only displaced by a session that is genuinely later, not by
        // one that merely looks it.
        //
        // What "genuinely later" has to survive is the record's own clock: it
        // times a session by the handle's counter rather than by watching one
        // end, and lands within a minute of the truth. History has no such
        // slack - the peak and the wipe that follows it arrive together, so
        // its timestamp is the ending. Twice the record's worst case is
        // therefore the mark, and it still sits below the closest two real
        // sessions can end to one another, since a session takes minutes to
        // brush.
        const displacesTheRecord = this._completedSource === 'device' && session.endedAt > this._completedAt + this.constructor.RECORD_CLOCK_SLACK_MS;
        if (this._completed && !displacesTheRecord) return;
        // An explicit config value wins outright — it exists because the
        // entity's reading is not to be trusted. Then history, then the
        // current entity reading; without any of them the plain default
        // applies — but not for a device that does report a routine, since
        // measuring an aborted long routine against the short default would
        // announce it as complete.
        const target = Number(config.routine_length) || routineAtEnd(session.endedAt) || routineFromEntity || (entityIds.routine_length || entityIds.routine_length_number ? 0 : (0, $b973a26f761c9c78$export$918b2e620e4fca36));
        if (!target) return;
        this._completed = true;
        this._completedIsFull = session.duration >= target * 0.9;
        this._completedDuration = session.duration;
        this._completedAt = session.endedAt;
        this._completedSource = 'history';
        this._completedTarget = target;
        // Recorder rows are durations only; a rebuilt session knows nothing
        // about pressure and must not inherit the last one's.
        this._completedPressure = null;
        // Nor its verdict. This branch only ever runs for a session later
        // than the one on the badge, and the face there was that session's -
        // read from its record or watched on the display. Recorder history
        // has no face of its own to put in its place, and none is the honest
        // answer: the session it rebuilt was one nobody was there to see.
        this._face = null;
        this._completedFace = null;
        this.requestUpdate();
    }
    /**
     * The routine a recap worked out from a standing reading was brushed
     * with. The reading says how long, not for how long it was meant to be,
     * and the mode may have been switched since - so the recorder is asked
     * what was in force when that session ended. Until it answers, and where
     * it cannot, the recap is measured against the routine set now.
     */ async _maybeLookUpRoutine(hass, config, entityIds) {
        if (!this._completed || this._completedSource !== 'reading' || this._completedTarget || Number(config.routine_length) || !(entityIds.routine_length || entityIds.routine_length_number)) return;
        const key = `${config.device_id}|${this._completedAt}|${this._completedDuration}`;
        if (this._routineLookup?.key !== key) this._routineLookup = {
            key: key,
            tries: 0,
            retryAt: 0
        };
        const lookup = this._routineLookup;
        if (lookup.pending || lookup.tries >= 3 || Date.now() < lookup.retryAt) return;
        lookup.pending = true;
        lookup.tries++;
        // The recorder writes with a delay, so a session just ended may not
        // be there yet, and it may still be starting.
        lookup.retryAt = Date.now() + 30000;
        let target = 0;
        try {
            // A day at least: after a restart the reading looks newer than the session.
            const { start: start, rows: rows, routineAtEnd: routineAtEnd } = await this._recapHistory(hass, config, entityIds, 24);
            // The session by its own rows, not by when the reading was last
            // written: a restart writes it again, hours after the brushing.
            const session = (0, $f6f75536ca790a95$export$fc142cbe2d77da88)(rows, (0, $b973a26f761c9c78$export$2a3bc4b7d268e4d6), start.getTime()).at(-1);
            if (session?.duration === this._completedDuration) target = routineAtEnd(session.endedAt);
        } catch (e) {
            console.debug('toothbrush-card: routine of the last session not answered', e);
        }
        lookup.pending = false;
        // Another device, session or a record took the recap over meanwhile.
        if (!target || this._routineLookup !== lookup || !this._completed || this._completedSource !== 'reading' || this._completedTarget || key !== `${this.config?.device_id}|${this._completedAt}|${this._completedDuration}`) return;
        this._completedTarget = target;
        this._completedIsFull = this._completedDuration >= target * (0, $b973a26f761c9c78$export$b33b06990e544847);
        this.requestUpdate();
    }
    _resetDailyHistory() {
        // The sessions behind the idle view. `day` is the local midnight the
        // list was loaded for, so a page left open overnight loads again.
        this._daily = {
            state: null,
            retryAt: 0,
            day: 0,
            mark: '',
            source: null,
            sessions: null,
            from: 0,
            coverage: 0
        };
        // The week view's page: 0 = the last seven days, -1 the seven before.
        this._weekPage = 0;
        this._weekReach = 0;
        this._weekPagedAt = 0;
        // The today view's page: 0 = today, -1 yesterday.
        this._dayPage = 0;
        this._dayPagedAt = 0;
        // A session picked in the week or the day ({at, t}): the banner
        // below shows it until it goes back by itself.
        this._pick = null;
        // A session opened from the daily view ({session, until}), and the
        // latched recap the viewer put away (its end time). Neither is kept
        // anywhere but in this card: another screen decides for itself.
        this._dailyOpen = null;
        this._dailyClosedFor = 0;
    }
    /**
     * The mode a record's face was shown in. Kept beside the face rather than
     * in the latch: it only means something for that face of that session,
     * which _latchedRec checks, so a face the card watched later - or a
     * session rebuilt from history - never inherits it.
     */ _noteFaceMode(face, mode, at) {
        this._faceMode = {
            face: face,
            mode: mode ?? null,
            at: at
        };
    }
    /** The latched session in the shape the render reads it in. */ _latchedRec() {
        const fm = this._faceMode;
        const mode = fm && fm.face === this._completedFace && fm.at === this._completedAt ? fm.mode : null;
        return {
            completed: this._completed,
            at: this._completedAt,
            duration: this._completedDuration,
            target: this._completedTarget,
            isFull: this._completedIsFull,
            stepSeconds: this._completedStepSeconds,
            fromStore: this._completedFromStore,
            source: this._completedSource,
            face: this._completedFace,
            mode: mode,
            score: this._completedScore,
            pressure: this._completedPressure
        };
    }
    /**
     * A session from the daily list in the same shape. The latched one keeps
     * everything it knows (face, pressure, steps); an older one has only its
     * duration and routine, so its verdict comes from the shared rule.
     */ _recFor(session, zones) {
        const latched = this._completed && this._isNearest(session, this._completedAt);
        if (session.parts?.length > 1) // A session with its touch-ups: judged as a whole, by the shared
        // rule - a handle's face or score judged only its last part.
        return {
            completed: true,
            at: latched ? this._completedAt : session.endedAt,
            duration: session.duration,
            target: session.target,
            isFull: (0, $f6f75536ca790a95$export$842ef0444a780171)(session.duration, session.target, zones).full,
            stepSeconds: null,
            fromStore: false,
            source: latched ? this._completedSource : session.source || 'history',
            face: null,
            score: null,
            pressure: session.pressureSeconds ?? null,
            parts: session.parts
        };
        if (latched) return this._latchedRec();
        return {
            completed: true,
            at: session.endedAt,
            duration: session.duration,
            target: session.target,
            isFull: (0, $f6f75536ca790a95$export$842ef0444a780171)(session.duration, session.target, zones).full,
            stepSeconds: null,
            fromStore: false,
            source: session.source || 'history',
            face: null,
            // The handle's own score for this session, where its list has one.
            score: session.score ?? null,
            // The handle's seconds too hard, where the session carries them:
            // the recap then judges it as the week view's dot does.
            pressure: session.pressureSeconds ?? null
        };
    }
    /**
     * Yesterday's and today's sessions: the loaded history, with the latched
     * session folded in - it may be newer than the query, or a better account
     * of the same session. null while there is nothing to show (not loaded,
     * or no recorder data), which keeps the teeth on screen.
     */ _dailySessionList() {
        return this._sessionLists()?.shown ?? null;
    }
    /**
     * The person this card is for (`person`), or null for everybody's: told
     * apart by the brush head where the integration files it with each
     * session, else by the order people brush in.
     */ _person() {
        const person = this.config?.person;
        return typeof person === 'string' && person.startsWith('person.') && ((0, $6ea00b1fb53290c9$export$cf797a453fd76e73)(this._entityIds) || (0, $3abb46ecdedeb9c5$export$cbd92e8d6ac89a84)(this._entityIds)) ? person : null;
    }
    /** That person, where it is the brush head that tells. */ _headPerson() {
        return (0, $6ea00b1fb53290c9$export$cf797a453fd76e73)(this._entityIds) ? this._person() : null;
    }
    /**
     * Follow the order people brush in, stored once for all cards of the
     * handle. `_rule`: undefined until it answered, null for none.
     */ _watchRule(hass, config, entityIds) {
        if (!(0, $3abb46ecdedeb9c5$export$cbd92e8d6ac89a84)(entityIds) || this.isConnected === false || this._ruleFor === config.device_id) return;
        this._unwatchRule();
        this._ruleFor = config.device_id;
        this._endRule = (0, $3abb46ecdedeb9c5$export$f002a7125f8e0407)(hass, config.device_id, (rule, supported)=>{
            this._rule = rule;
            this._ruleSupported = supported;
            // The lists may have been joined before the order was known.
            this._joinAccounts();
            this.requestUpdate();
        });
    }
    _unwatchRule() {
        this._endRule?.();
        this._endRule = null;
        this._ruleFor = null;
        this._rule = undefined;
        this._ruleSupported = true;
    }
    /** What is still to set up, on a card for one person told apart by order. */ _orderHint(hass, person) {
        if (this._headPerson() || this._rule === undefined) return '';
        const key = !this._ruleSupported ? 'order_unsupported' : !this._rule ? 'order_setup' : !this._rule.order.includes(person) ? 'order_not_in' : null;
        return key ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-hint order-hint">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, key).replace('{name}', this._personName(hass, person))}</div>` : '';
    }
    /** The people in the header: opens the order the sessions went by. */ _orderButton(hass) {
        if (!this._rule) return '';
        const label = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'order_title');
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="heads-btn order-btn" title="${label}"
                aria-label="${label}" aria-expanded="${!!this._headsOpen}" @click=${()=>this._toggleHeads()}>
            <svg class="conn-icon active" viewBox="0 0 24 24" fill="currentColor"><path d="${$930552a63f9e9686$var$PEOPLE_PATH}"/></svg></button>`;
    }
    /** The order as set, to look up why a session is whose; changed in the card editor. */ _orderPanel(hass) {
        if (!this._headsOpen || !this._rule) return '';
        const { mode: mode, order: order, fewer: fewer, times: times } = this._rule;
        const text = (key)=>(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, key);
        const byTime = mode === 'time';
        const clock = (time)=>{
            const [h, m] = time.split(':');
            return (0, $c32e617c3becedab$export$88b8a145aada0103)(hass, new Date(2026, 0, 1, h, m).getTime());
        };
        const when = (p, part)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="order-when heads-sub">${text(`week_${part}`)} ${times[p]?.[part] ? times[p][part].map(clock).join(" \u2013 ") : text('order_off')}</span>`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-panel order-panel" role="group" aria-label="${text('order_title')}">
            <div class="heads-head"><span>${text('order_title')} · ${text(byTime ? 'order_by_time' : 'order_by_order')}</span>
                <button class="legend-close" aria-label="${text('heads_close')}" @click=${()=>this._toggleHeads(false)}>×</button></div>
            ${order.map((p, i)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="order-row">${byTime ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="order-no">${i + 1}</span>`}
                <span>${this._personName(hass, p)} ${byTime ? (0, $3abb46ecdedeb9c5$export$fcd1e3dcce9c5364).map((part)=>when(p, part)) : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="heads-sub">${text(i ? 'order_next' : 'order_first')}</span>`}</span></div>`)}
            ${byTime ? '' : order.slice(1).map((_, i)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div><div class="heads-sub">${text(i ? 'order_some' : 'order_one').replace('{n}', i + 1)}</div>${fewer[i + 1]?.map((p)=>this._personName(hass, p)).join(', ') || text('order_open')}</div>`)}
            <div class="heads-note">${text('order_edit')}</div>
        </div>`;
    }
    /** The head on the handle, as the integration last read it. */ _currentHead() {
        const id = this._entityIds?.brushhead_person;
        const head = id ? (0, $6ea00b1fb53290c9$export$bd2dd1e3b0b9fdc3)(this._hass?.states?.[id]) : null;
        if (!head) return null;
        // What it says of itself, read live.
        const read = (key)=>this._hass.states[this._entityIds[key]]?.state;
        const type = read('brushhead_type');
        const wear = parseFloat(read('brushhead_wear'));
        return {
            ...head,
            type: type && type !== 'unknown' && type !== 'unavailable' ? type : null,
            wear: Number.isFinite(wear) ? wear : null
        };
    }
    _heads() {
        return (0, $6ea00b1fb53290c9$export$7b201b155c6deb14)(this._daily?.heads?.list, this._currentHead());
    }
    /**
     * The head a session was brushed with, where the integration has not
     * fetched the session's own yet: the one the card saw on the handle as
     * it ended, or the one on it now if that was moments ago. undefined
     * where nothing is known.
     */ _headSeenAt(at) {
        const slack = this.constructor.RECORD_CLOCK_SLACK_MS;
        let near = null;
        for (const seen of this._headsSeen || []){
            const d = Math.abs(seen.at - at);
            if (d <= slack && (!near || d < Math.abs(near.at - at))) near = seen;
        }
        if (near) return near.serial;
        // A later session was watched since: the head on the handle is its.
        if ((this._headsSeen || []).some((seen)=>seen.at > at)) return undefined;
        return Date.now() - at < this.constructor.HEAD_FETCH_MS ? this._currentHead()?.serial : undefined;
    }
    // How long after a session the head on the handle still stands for it.
    static HEAD_FETCH_MS = 300000;
    /** Remember which head is on while the handle runs, session by session. */ _noteHead(inUse) {
        const seen = this._headsSeen || (this._headsSeen = []);
        if (inUse) {
            if (!this._handleRan) seen.push({
                at: 0,
                serial: undefined
            });
            if (seen.length > 5) seen.shift();
            const last = seen[seen.length - 1];
            last.at = Date.now();
            last.serial = this._currentHead()?.serial;
        }
        this._handleRan = inUse;
    }
    /**
     * Whose the session of this length that ended at `at` was: 'mine',
     * 'other' or 'open' (nobody known).
     */ _ownerAt(at, duration, added = false) {
        const person = this._person();
        if (!person) return 'mine';
        const slack = this.constructor.RECORD_CLOCK_SLACK_MS;
        if (!this._headPerson()) return this._ownerByOrder(person, at, duration, slack, added);
        let near = null;
        for (const s of this._daily?.sessions || []){
            const d = Math.abs(s.endedAt - at);
            // The length tells two sessions a minute apart from one another.
            if (d <= slack && (0, $f6f75536ca790a95$export$49261f0ecac7d7f7)(s.duration, duration) && (!near || d < Math.abs(near.endedAt - at))) near = s;
        }
        return (0, $6ea00b1fb53290c9$export$308e9650c1b10efb)(near?.head !== undefined ? near.head : this._headSeenAt(at), this._heads(), person);
    }
    /**
     * The same by order. `added`: a session just reported, which the list may
     * not hold yet - without it the order would be counted one short.
     */ _ownerByOrder(person, at, duration, slack, added) {
        if (!this._rule || !Number.isFinite(at)) return 'open';
        let list = this._mergedSessions();
        if (!list) return 'open';
        if (added) list = (0, $f6f75536ca790a95$export$76ebaa4aecf96e56)(list, {
            duration: duration,
            endedAt: at,
            source: 'device'
        }, slack, this._apart());
        let near = null;
        let gap = slack;
        for (const s of (0, $3abb46ecdedeb9c5$export$3340095ed25aa42a)(list, this._rule, Date.now(), false, this._parts())){
            const d = Math.abs(s.endedAt - at);
            if (d <= gap && (0, $f6f75536ca790a95$export$49261f0ecac7d7f7)(s.duration, duration)) {
                near = s;
                gap = d;
            }
        }
        return !near?.who ? 'open' : near.who === person ? 'mine' : 'other';
    }
    /**
     * The sessions to show, and those left out as somebody else's. On a card
     * for one person, a session nobody can be named for is shown too, marked
     * `unsure`.
     */ _sessionLists() {
        const merged = this._mergedSessions();
        if (!merged) return null;
        // Where several people brush one after the other, a full run soon
        // after another is the next person, on everybody's card as well.
        const parts = this._parts();
        const fold = (list)=>!this._mergesTouchUps() ? list : this._rule?.mode === 'time' ? (0, $3abb46ecdedeb9c5$export$3340095ed25aa42a)(list, this._rule, Date.now(), true, parts).map(({ who: who, why: why, ...s })=>s) : (0, $11175987bff6b595$export$46754dec6e6331db)(list, undefined, this._rule ? (0, $3abb46ecdedeb9c5$export$47a4df4f5d6231f4) : undefined, parts);
        const person = this._person();
        if (person && !this._headPerson()) {
            if (this._rule === undefined) return null;
            const all = (0, $3abb46ecdedeb9c5$export$3340095ed25aa42a)(merged, this._rule, Date.now(), this._mergesTouchUps(), parts);
            return {
                shown: all.filter((s)=>!s.who || s.who === person).map((s)=>s.who ? s : {
                        ...s,
                        unsure: true
                    }),
                others: all.filter((s)=>s.who && s.who !== person)
            };
        }
        // Which head it was matters to touch-ups on every card.
        if (!person) return {
            shown: fold(merged),
            others: []
        };
        const heads = this._heads();
        const shown = [];
        const others = [];
        for (const s of merged){
            const head = s.head !== undefined ? s.head : this._headSeenAt(s.endedAt);
            const owner = (0, $6ea00b1fb53290c9$export$308e9650c1b10efb)(head, heads, person);
            if (owner === 'other') others.push(s);
            else shown.push({
                ...s,
                head: head,
                ...owner === 'open' ? {
                    unsure: true
                } : {}
            });
        }
        return {
            shown: fold(shown),
            others: others
        };
    }
    /** The parts of the day this card counts by. */ _parts() {
        return (0, $11175987bff6b595$export$1a5b5c57be68b274)(this.config);
    }
    /** How many sessions a day count towards. */ _dailyGoal() {
        return Math.max(1, Number(this.config?.daily_sessions) || 2);
    }
    /** The parts of the day the person of this card does not use the brush in. */ _partsOff() {
        const person = this._person();
        return person && !this._headPerson() ? (0, $3abb46ecdedeb9c5$export$756d83dcdc31cdae)(this._rule, person, this._parts()) : [];
    }
    _mergedSessions() {
        const base = this._daily?.sessions;
        if (!base) return null;
        // Touch-ups are folded in last, on what is shown only: the loaded
        // list and the latched session stay as they were, so a record of
        // either still finds its own run.
        if (!this._completed || !(this._completedAt > 0)) return base;
        this._settleReadingTime(base);
        return (0, $f6f75536ca790a95$export$76ebaa4aecf96e56)(base, {
            duration: this._completedDuration,
            endedAt: this._completedAt,
            target: this._completedTarget || (0, $b973a26f761c9c78$export$918b2e620e4fca36),
            source: this._completedSource || 'live',
            pressureSeconds: this._completedPressure ?? null
        }, this.constructor.RECORD_CLOCK_SLACK_MS, this._apart());
    }
    /** How sessions close in time are told apart where people take turns. */ _apart() {
        return this._rule ? {
            nextPersonS: (0, $3abb46ecdedeb9c5$export$47a4df4f5d6231f4)
        } : {};
    }
    /** The integration's list and the recorder's runs as one. */ _joinAccounts(daily = this._daily) {
        if (!daily?.accounts) return;
        const { fromService: fromService, fromRecorder: fromRecorder } = daily.accounts;
        daily.sessions = (fromRecorder || []).reduce((list, s)=>(0, $f6f75536ca790a95$export$76ebaa4aecf96e56)(list, s, this.constructor.RECORD_CLOCK_SLACK_MS, {
                recorderRuns: true,
                ...this._apart()
            }), fromService);
    }
    /**
     * A session taken from a reading left standing is dated by when that
     * reading last changed - after a restart, the restart. That only says it
     * ended no later. Where the newest listed session ended before it and ran
     * just as long, it is that session: the latch takes its time, so it is
     * not shown twice, and the banner gives the right age.
     */ _settleReadingTime(base) {
        if (this._completedSource !== 'reading' || !base?.length) return;
        const at = this._completedAt;
        const slack = this.constructor.RECORD_CLOCK_SLACK_MS;
        const before = base.filter((s)=>s.endedAt <= at + slack);
        const newest = before[before.length - 1];
        if (!newest || before.length !== base.length) return;
        if (Math.abs(newest.duration - this._completedDuration) > 1) return;
        if (Math.abs(newest.endedAt - at) <= slack) return;
        this._completedAt = newest.endedAt;
    }
    /** Whether a run soon after another counts as part of it (merge_touch_ups). */ _mergesTouchUps(config = this.config) {
        return config?.merge_touch_ups !== false;
    }
    /**
     * The latched session as the day views list it: with its touch-ups, if
     * it ended one. null where it stands alone, or without a list.
     */ _latchedWithTouchUps(sessions, zones) {
        if (!sessions || !this._completed || !(this._completedAt > 0)) return null;
        const own = sessions.find((s)=>s.parts?.length > 1 && this._isNearest(s, this._completedAt));
        return own ? this._recFor(own, zones) : null;
    }
    /** A duration with its touch-ups: "2:05 + 0:15" (the longest part and the rest). */ _durationText(s) {
        const split = (0, $11175987bff6b595$export$a3a17fc6c5fdfef1)(s);
        if (!split) return this._formatTime(s?.duration || 0);
        return `${this._formatTime(split.main)} + ${this._formatTime(split.rest)}`;
    }
    /** A small chevron: up = "opens", down = "closes" (the daily view's hints). */ /**
     * Pick a session in the week or the day: the banner below changes to
     * it and its place is marked; the arrow in the banner opens it. A
     * second tap on the same one picks the newest again.
     */ _pickSession(session) {
        this._giveDone = null;
        this._pick = this._isPicked(session) ? null : {
            at: session.endedAt,
            t: Date.now()
        };
        this.requestUpdate();
    }
    /** Every session of one day, from a tap on its weekday or its "+N". */ _showDayAll(day) {
        this._legendOpen = false;
        this._dayAll = {
            day: day,
            t: Date.now()
        };
        this._pick = null;
        this.requestUpdate();
    }
    _closeDayAll() {
        this._legendOpen = false;
        this._dayAll = null;
        this._pick = null;
        // The history reaches back only as far as the view below still pages.
        this._weekReach = Math.min(0, this._weekPage || 0, this._weeksBack(-(this._dayPage || 0)));
        this.requestUpdate();
    }
    /** The week pages of history that reach a day `daysBack` days ago. */ _weeksBack(daysBack) {
        return -Math.ceil(Math.max(0, daysBack - 6) / 7) || 0;
    }
    /** How many days before today `day` (a local midnight) is. */ _daysBack(day) {
        return Math.round(((0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(Date.now()) - day) / 86400000);
    }
    /**
     * Page the day opened from the week a day at a time, as far as the week
     * pages and never past today. Paging keeps it open, and the page below
     * with it: it goes back to where it was opened from by itself.
     */ _pageDayAll(delta) {
        this._legendOpen = false;
        if (!this._dayAll) return;
        const back = Math.max(0, Math.min(this.constructor.DAY_MAX_PAGES, this._daysBack(this._dayAll.day) - delta));
        const now = Date.now();
        this._dayAll = {
            day: this._shiftDay((0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(now), -back),
            t: now
        };
        this._pick = null;
        this._weekReach = Math.min(this._weekReach || 0, this._weeksBack(back));
        if (this._weekPage) this._weekPagedAt = now;
        if (this._dayPage) this._dayPagedAt = now;
        this.requestUpdate();
    }
    /**
     * One day with all its sessions, in the order brushed: the week shows one
     * per part of the day and counts the rest as "+N". A day belongs to
     * its sessions as in the week - an evening past midnight to the day
     * before. Smaller rings where there are many.
     */ _renderDayAll(hass, sessions, zones, readsPressure = false) {
        const day = this._dayAll.day;
        const list = (sessions || []).filter((s)=>(0, $11175987bff6b595$export$237466b926e29c8d)((0, $11175987bff6b595$export$73bff514fa2e162d)(s)).day === day).sort((a, b)=>(0, $11175987bff6b595$export$73bff514fa2e162d)(a) - (0, $11175987bff6b595$export$73bff514fa2e162d)(b));
        const own = list.filter((s)=>!s.unsure);
        const total = own.reduce((sum, s)=>sum + s.duration, 0);
        const back = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, this._idleView() === 'week' ? 'week_back' : 'daily_back');
        const daysBack = this._daysBack(day);
        const coverage = this._daily?.coverage || -Infinity;
        const atLimit = daysBack >= this.constructor.DAY_MAX_PAGES || coverage > day;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="daily-panel day-all">
            <div class="daily-head">${this._viewHead((0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="week-arrow day-all-back" title="${back}" aria-label="${back}"
                    @click=${()=>this._closeDayAll()}>${this._navIcon(this._idleView() === 'week' ? (0, $3cb0a15594fd43d6$export$53de1e1611bbda27).week : (0, $3cb0a15594fd43d6$export$53de1e1611bbda27).today)}</button>`, (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-title"><span class="view-title">${(0, $c32e617c3becedab$export$407180b957f39d7e)(hass, day)}, ${(0, $c32e617c3becedab$export$c4e890008b690b8d)(hass, day)}</span></span>`, own.length ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, own.length === 1 ? 'day_all_count_one' : 'day_all_count').replace('{n}', own.length)} · ${this._formatTime(total)}` : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_all_count').replace('{n}', 0), (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="week-arrow day-all-prev" ?disabled=${atLimit} aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_prev')}"
                        @click=${()=>this._pageDayAll(-1)}>${this._pageIcon($930552a63f9e9686$var$CHEVRON_LEFT_PATH)}</button>
                    <button class="week-arrow day-all-next" ?disabled=${daysBack <= 0} aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_next')}"
                        @click=${()=>this._pageDayAll(1)}>${this._pageIcon($930552a63f9e9686$var$CHEVRON_RIGHT_PATH)}</button>
                    ${this._legendButton(hass)}`)}
            </div>
            <div class="daily-rings ${list.length > 3 ? 'many' : ''}">${list.length ? list.map((s)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button
                    class="${this._isPicked(s) ? 'daily-slot picked' : 'daily-slot'}"
                    @click=${()=>this._pickSession(s)}>${this._dayRing(hass, s, zones)}<span
                    class="daily-when">${(0, $c32e617c3becedab$export$88b8a145aada0103)(hass, (0, $11175987bff6b595$export$73bff514fa2e162d)(s))}</span></button>`) : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="daily-when">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_empty_range')}</div>`}</div>
            ${this._legendPanel(hass, readsPressure || list.some((s)=>(0, $11175987bff6b595$export$cd60ecc717eb3f76)(s, this._pressureShare()) !== null))}
        </div>`;
    }
    /** Whether the legend can be opened at all (show_legend). */ _showsLegend(config = this.config) {
        return config?.show_legend !== false;
    }
    /**
     * The ⓘ at the right of a day or week heading: opens the legend. Where
     * the legend is off, an empty place as wide, so the heading stays
     * centred between it and the room on the left.
     */ _legendButton(hass) {
        if (!this._showsLegend()) return '';
        const open = !!this._legendOpen;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="week-arrow legend-btn ${open ? 'open' : ''}"
                aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, open ? 'legend_close' : 'legend_open')}" aria-expanded="${open}"
                title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'legend_title')}" @click=${(e)=>{
            e.stopPropagation();
            this._toggleLegend();
        }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${$930552a63f9e9686$var$INFO_PATH}"/></svg></button>`;
    }
    /** A paging arrow, drawn like the legend's icon beside it. */ _pageIcon(path) {
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
    }
    /**
     * The heading of the week, the today view and the day: title and the
     * line under it on the left, the arrows and the legend's ⓘ on the right,
     * as a Home Assistant card heading has it.
     */ _viewHead(lead, title, sub, buttons) {
        // The line under the title runs under the buttons too: it is the
        // longer of the two and breaks first on a narrow card.
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="week-nav">
            ${lead ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="view-head-lead">${lead}</span>` : ''}
            <div class="view-head-text">${title}</div>
            <span class="view-head-actions">${buttons}</span>
            <div class="daily-sum">${sub}</div>
        </div>`;
    }
    /** "3 of 4 brushed", and how many of them were complete when not all were. */ _countText(hass, key, sessions, goal, zones) {
        const n = sessions.length;
        const full = sessions.filter((s)=>(0, $f6f75536ca790a95$export$842ef0444a780171)(s.duration, s.target, zones).full).length;
        return `${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, key).replace('{n}', n).replace('{goal}', goal)}${full < n ? ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_complete').replace('{n}', full)}` : ''}`;
    }
    _toggleLegend(open = !this._legendOpen) {
        this._legendOpen = open;
        clearTimeout(this._legendTimer);
        // Not left open on a wall display nobody is looking at.
        if (open) this._legendTimer = setTimeout(()=>this._toggleLegend(false), 30000);
        this.requestUpdate();
        if (open) this.updateComplete.then(()=>this.renderRoot?.querySelector('.legend-sheet')?.focus());
    }
    /**
     * The legend, over the view it explains: what its pills (`week`) or its
     * rings mean - only the signs that view shows - in full sentences where
     * a word is not enough. Laid over the view so nothing below moves; a tap beside it,
     * its ×, Escape or paging closes it. `marks`: the pressure frames too.
     */ _legendPanel(hass, marks, week = false, empties = []) {
        if (!this._legendOpen || !this._showsLegend()) return '';
        const c = 2 * Math.PI * 7;
        const ring = (cls, frac = 1, frame = '')=>(0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<svg class="key-ring ${cls}" viewBox="0 0 24 24" aria-hidden="true">
            ${frame ? (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<circle cx="12" cy="12" r="10.6" class="key-ring-frame ${frame}"/>` : ''}
            <circle cx="12" cy="12" r="7" class="key-ring-track"/>
            <circle cx="12" cy="12" r="7" class="key-ring-arc" stroke-dasharray="${c}"
                stroke-dashoffset="${c * (1 - frac)}" transform="rotate(-90 12 12)"/></svg>`;
        const pill = (cls)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-key-pill ${cls}"></span>`;
        const markPill = (kind)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-key-stack"><span class="week-key-pill full"></span><span class="week-mark ${kind}"></span></span>`;
        // A place without a session, drawn as the day views draw it.
        const empty = (cls)=>(0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<svg class="key-ring empty ${cls}" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="7" class="key-ring-track"/></svg>`;
        const row = (signs, text)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<li><span class="legend-signs">${signs}</span><span>${text}</span></li>`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="legend-backdrop" @click=${()=>this._toggleLegend(false)}></div>
            <div class="legend-sheet" role="dialog" aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'legend_title')}" tabindex="-1"
                @keydown=${(e)=>{
            if (e.key === 'Escape') {
                e.stopPropagation();
                this._toggleLegend(false);
            }
        }}>
                <div class="legend-head"><span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'legend_title')}</span>
                    <button class="legend-close" aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'legend_close')}"
                        @click=${()=>this._toggleLegend(false)}>×</button></div>
                <div class="legend-sub">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'legend_status')}</div>
                <ul>
                    ${row(week ? pill('full') : ring('full'), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_legend_full'))}
                    ${row(week ? pill('stopped') : ring('stopped', 0.55), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'legend_stopped'))}
                    ${week ? row(pill('missed'), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_legend_missed')) : ''}
                    ${week && (0, $630245dc668f4c49$export$c3f9e5a872ef8e7b)(this.config) ? row((0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-key-pill live"><svg class="week-brush" viewBox="0 0 24 24"
                        aria-hidden="true"><path d="${$930552a63f9e9686$var$BRUSH_PATH}"/></svg></span>`, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_place_live')) : ''}
                    ${!week && (0, $630245dc668f4c49$export$c21ba66af1d28e58)(this.config) ? row(ring('live', 0.35), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_place_live')) : ''}
                    ${week ? row(pill('unknown'), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_no_older')) : ''}
                    ${this._person() ? row((0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="head-unsure-sign">?</span>`, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, this._headPerson() ? 'legend_unsure' : 'order_legend')) : ''}
                    ${week && this._person() && !this._headPerson() && this._rule?.mode !== 'time' ? row(pill('tentative'), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'order_legend_tentative')) : ''}
                    ${empties.map((state)=>row(empty(state), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, `week_place_${state}`)))}
                    ${!week && this._mergesTouchUps() ? row((0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="legend-touchup">2:00<br>+ 0:30</span>`, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'legend_touchup')) : ''}
                </ul>
                ${marks ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="legend-sub">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_pressure')}</div>
                <ul>
                    ${row(week ? markPill('firm') : ring('full', 1, 'firm'), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_legend_firm'))}
                    ${row(week ? markPill('high') : ring('full', 1, 'high'), (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_legend_high'))}
                </ul>` : ''}
                <div class="legend-tip">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'legend_tap')}</div>
            </div>`;
    }
    _isPicked(session) {
        return !!this._pick && !!session && this._isNearest(session, this._pick.at);
    }
    /**
     * Whether `session` is the one meant by a moment `at`: within the slack,
     * and the nearest of the day's sessions to it - two runs a minute apart
     * are both within the slack, and only one of them was picked or latched.
     */ _isNearest(session, at) {
        const slack = this.constructor.RECORD_CLOCK_SLACK_MS;
        if (Math.abs(session.endedAt - at) > slack) return false;
        let best = null;
        let gap = Infinity;
        // Somebody else's too: a session next to theirs is not theirs.
        const lists = this._sessionLists();
        for (const s of lists ? [
            ...lists.shown,
            ...lists.others
        ] : []){
            const d = Math.abs(s.endedAt - at);
            if (d <= slack && d < gap) {
                best = s;
                gap = d;
            }
        }
        return !best || best.endedAt === session.endedAt;
    }
    /** The arrow that opens a session: the one way into its detail. */ _openButton(hass, session) {
        // The week or today card while brushing: the teeth are not free to show it.
        if (this._liveSince) return '';
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="done-open" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_open')}"
                aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_open')}"
                @click=${(e)=>{
            e.stopPropagation();
            this._openDailySession(session);
        }}>${this._navIcon((0, $3cb0a15594fd43d6$export$53de1e1611bbda27).open)}</button>`;
    }
    // --- Giving a session to somebody by hand ---
    /** Whether this session can be: the integration keeps it, and there are people to choose from. */ _canGive(session) {
        return !!this._person() && !this._headPerson() && !!this._rule && !this._liveSince && !!this._hass?.services?.[this._entityIds?.integration]?.assign_session && (0, $11175987bff6b595$export$dc1a9377613dc0d3)(session).length > 0;
    }
    /** The person in the banner: whose session it was, to put right. Lit where nobody knows. */ _giveButton(hass, session) {
        if (!this._canGive(session)) return '';
        const label = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'give_title');
        const open = this._givingTo(session);
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="done-open done-give ${session.unsure || open ? 'lit' : ''}" title="${label}" aria-label="${label}"
                aria-expanded="${open}" @click=${(ev)=>{
            ev.stopPropagation();
            this._toggleGive(session, ev);
        }}><svg class="daily-nav"
                viewBox="0 0 24 24" aria-hidden="true"><path d="${$930552a63f9e9686$var$PERSON_PATH}"/></svg></button>`;
    }
    /** Whether the list is open for this very session: the banner may have moved on to another. */ _givingTo(session) {
        return !!this._give && (0, $11175987bff6b595$export$dc1a9377613dc0d3)(session).join() === this._give.uids.join();
    }
    _toggleGive(session, ev) {
        if (this._givingTo(session)) {
            this._closeGive(ev);
            return;
        }
        this._closeGive();
        // The names as of now: whatever the banner says later, this session is meant.
        this._give = {
            uids: (0, $11175987bff6b595$export$dc1a9377613dc0d3)(session),
            t: Date.now(),
            error: false,
            saving: false
        };
        this._giveDone = null;
        this._giveAway = (e)=>{
            const path = e.composedPath();
            const inList = path.includes(this) && path.some((n)=>n.classList?.contains('give-list') || n.classList?.contains('done-give'));
            if (e.type === 'keydown' ? e.key === 'Escape' : !inList) this._closeGive(e.type === 'keydown' ? {
                detail: 0
            } : undefined);
        };
        // Before anything in the card handles the click and keeps it to itself.
        window.addEventListener('click', this._giveAway, true);
        window.addEventListener('keydown', this._giveAway);
        this.requestUpdate();
        if (ev?.detail === 0) this._focusAfter('.give-list button');
    }
    _closeGive(ev) {
        if (!this._give) return;
        this._give = null;
        window.removeEventListener('click', this._giveAway, true);
        window.removeEventListener('keydown', this._giveAway);
        this._giveAway = null;
        this.requestUpdate();
        if (ev?.detail === 0) this._focusAfter('.done-give');
    }
    _focusAfter(selector) {
        this.updateComplete?.then(()=>this.renderRoot?.querySelector(selector)?.focus({
                preventScroll: true
            }));
    }
    /** The people to choose from, over the view above the banner. */ _giveList(hass, session) {
        if (!this._give || !this._givingTo(session) || !this._canGive(session)) return '';
        const { saving: saving, error: error } = this._give;
        const people = [
            ...new Set([
                ...this._rule.order,
                this._person(),
                ...session.person ? [
                    session.person
                ] : []
            ])
        ];
        const now = session.unsure ? null : session.who;
        const how = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, this._rule.mode === 'time' ? 'order_by_time' : 'order_by_order');
        const row = (person, path, name, note)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="give-row ${person && person === now ? 'on' : ''}"
                aria-pressed="${person ? person === now : !session.person}" ?disabled=${saving} @click=${(ev)=>this._giveSession(person, session, ev)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>
            <span class="give-name">${name}${note ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` <span class="give-note">${note}</span>` : ''}</span>
            ${person && person === now ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="give-check" viewBox="0 0 24 24" aria-hidden="true"><path d="${$930552a63f9e9686$var$CHECK_PATH}"/></svg>` : ''}</button>`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="give-list" role="group" aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'give_title')}">
            ${people.map((p)=>row(p, $930552a63f9e9686$var$PERSON_PATH, this._personName(hass, p), p === now ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, session.person ? 'give_by_hand' : 'give_estimated') : ''))}
            ${row(null, $930552a63f9e9686$var$AUTO_PATH, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'give_auto'), how.charAt(0).toLocaleLowerCase(hass.language) + how.slice(1))}
            ${error ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="give-error" role="alert">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_failed')}</div>` : ''}
        </div>`;
    }
    /** Give the session to `person`; null leaves it to the rule again. */ async _giveSession(person, session, ev) {
        const give = this._give;
        if (!give || give.saving) return;
        const before = session.person ?? null;
        if (person === before) {
            this._closeGive(ev);
            return;
        }
        give.saving = true;
        give.error = false;
        this.requestUpdate();
        const saved = await this._sendPerson(give.uids, person);
        give.saving = false;
        give.error = !saved;
        if (saved) {
            // Off this card now: the one place left to take it back from here.
            const gone = person && person !== this._person();
            this._giveDone = gone ? {
                uids: give.uids,
                before: before,
                person: person,
                t: Date.now()
            } : null;
            if (gone) this._pick = null;
            if (this._give === give) this._closeGive(gone ? undefined : ev);
        }
        this.requestUpdate();
    }
    async _undoGive() {
        const done = this._giveDone;
        if (!done || done.saving) return;
        done.saving = true;
        if (await this._sendPerson(done.uids, done.before)) this._giveDone = null;
        else Object.assign(done, {
            saving: false,
            error: true,
            t: Date.now()
        });
        this.requestUpdate();
    }
    async _sendPerson(uids, person) {
        const ids = this._entityIds;
        const daily = this._daily;
        let saved = true;
        try {
            for (const uid of uids){
                await this._hass.callWS({
                    type: 'call_service',
                    domain: ids.integration,
                    service: 'assign_session',
                    service_data: {
                        entity_id: ids.session_history || ids.duration,
                        session_uid: uid,
                        ...person ? {
                            person: person
                        } : {}
                    }
                });
                // Shown at once; the integration's own answer follows.
                for (const list of [
                    daily?.sessions,
                    daily?.accounts?.fromService
                ])for (const s of list || []){
                    if (s.uid !== uid) continue;
                    if (person) s.person = person;
                    else delete s.person;
                }
            }
        } catch (e) {
            console.warn('toothbrush-card: assign_session failed', e);
            saved = false;
        }
        if (daily) daily.mark = '';
        return saved;
    }
    /** The picture of where a banner button leads. */ _navIcon(path, title = '') {
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="daily-nav" viewBox="0 0 24 24" aria-hidden="true">${title ? (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<title>${title}</title>` : ''}<path d="${path}"/></svg>`;
    }
    _chevron(up) {
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="daily-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="${up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'}"/></svg>`;
    }
    /** Open a session from the daily view; closes by itself after a while. */ _openDailySession(session) {
        this._dailyOpen = {
            session: session,
            until: Date.now() + this.constructor.DAILY_OPEN_MS
        };
        this.requestUpdate();
    }
    /** Back to the daily view: close an opened session, or put the recap away. */ _closeDailySession() {
        if (this._dailyOpen) this._dailyOpen = null;
        else if (this._completed) this._dailyClosedFor = this._completedAt;
        this.requestUpdate();
    }
    async _maybeLoadDailyHistory(hass, config, entityIds, routineFromEntity) {
        const daily = this._daily;
        const today = (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(Date.now());
        // A session the integration added later - read back from the handle
        // after it was out of reach - shows here, not as a live session.
        // And every session the card watched end: the list it merges in
        // holds only the newest, so an earlier one watched on the same page
        // would drop out of the day unless the list is loaded again.
        // Paging back in the week reaches further: the list is loaded from
        // the oldest page visited, and kept that wide while the card lives.
        // The streak reaches further back than the week shows.
        const streakReach = this._idleView(config) === 'week' && this._streakMin(config) > 0 ? -this.constructor.STREAK_PAGES : 0;
        const reach = Math.min(0, this._weekReach || 0, streakReach);
        // The history's count and how many of it have no start: sessions
        // dated afterwards (a clock basis given later) change the second
        // without the first.
        const historyState = entityIds.session_history ? hass.states[entityIds.session_history] : null;
        // An integration whose sessions come from long-term statistics has no
        // history count to watch: its record says a session was added, also
        // where the recap does not take it up (turned off, too short, too old).
        const recordState = (0, $11175987bff6b595$export$dd2039de074d62bb)[entityIds.integration] && entityIds.last_session ? hass.states[entityIds.last_session]?.state ?? '' : '';
        // updated_at: a session corrected in place (start, duration) leaves
        // the count as it was; where the integration stamps the change, the
        // week follows it too.
        const mark = `${historyState?.state ?? ''}/${historyState?.attributes?.undated ?? ''}` + `/${historyState?.attributes?.updated_at ?? ''}` + `/${(0, $6ea00b1fb53290c9$export$938cf6c1f77847e8)(historyState?.attributes)}` + `/${historyState?.attributes?.brushheads_updated ?? ''}` + `|${this._completedAt || 0}|${reach}|${recordState}`;
        if (daily.state === 'pending') return;
        if (daily.state === 'done' && daily.day === today && daily.mark === mark) return;
        if (Date.now() < daily.retryAt) return;
        const [sessionEntity] = this._sessionEntities(entityIds);
        if (!sessionEntity) return;
        daily.state = 'pending';
        const forDevice = config.device_id;
        const week = this._idleView(config) === 'week';
        // The week: the seven days of the page reached. Today: the same
        // days the day paging reaches (it widens the reach a week at a time),
        // and one more - for the last session of the day before in the line
        // shown before anybody has brushed. Only yesterday and today would
        // stop paging back at the day before yesterday.
        const start = new Date((0, $11175987bff6b595$export$1db311f9126bfd7b)(today, reach)[0]);
        if (!week) start.setDate(start.getDate() - 1);
        const end = new Date((0, $f6f75536ca790a95$export$992728922317ffc8)(today));
        // The integration filters by start, the card files by end: an hour
        // earlier keeps a session that ran over the first midnight.
        const fromService = await this._sessionsFromService(hass, entityIds, new Date(start.getTime() - 3600000), end);
        if (this._daily !== daily || this.config?.device_id !== forDevice) return;
        const noLiveState = $930552a63f9e9686$export$1a6ef95039f86f17[entityIds.integration]?.live === false;
        // A handle with no live state has nothing in the recorder to fall
        // back on, so a list its integration offers but did not hand over
        // this time is asked for again rather than left at the teeth.
        const service = (0, $11175987bff6b595$export$7c9d06150a5393ff)[entityIds.integration];
        const hasService = !!service && !!hass.services?.[entityIds.integration]?.[service];
        // The same for long-term statistics that did not answer (a dropped
        // connection, an address not known yet).
        if (noLiveState && !fromService && (hasService || (0, $11175987bff6b595$export$dd2039de074d62bb)[entityIds.integration])) {
            daily.state = null;
            daily.retryAt = Date.now() + 30000;
            return;
        }
        // The recorder too, also beside the integration's list: right after
        // an update that list may not reach back far yet, and sessions it
        // could not date are not in it. What both have counts once.
        const pressureEntity = entityIds.pressure_state || entityIds.pressure;
        // Except for a handle with no live state (`live: false`): its duration
        // reading is the last session's, standing until the next one, with no
        // zero in between to split two sessions at. Its own list is all there
        // is; without one the teeth stay.
        let resp = null;
        try {
            resp = noLiveState ? null : await hass.callWS({
                type: 'history/history_during_period',
                start_time: start.toISOString(),
                end_time: new Date().toISOString(),
                entity_ids: [
                    ...this._sessionEntities(entityIds),
                    entityIds.routine_length,
                    entityIds.routine_length_number,
                    pressureEntity
                ].filter(Boolean),
                minimal_response: true,
                no_attributes: true,
                significant_changes_only: false
            });
        } catch (e) {
            console.warn('toothbrush-card: daily history query failed', e);
            if (!fromService) {
                if (this._daily === daily) {
                    daily.state = null;
                    daily.retryAt = Date.now() + 30000;
                }
                return;
            }
        }
        // A device switch or a config change while the query ran replaced
        // the state object; this result belongs to neither.
        if (this._daily !== daily || this.config?.device_id !== forDevice) return;
        const rows = resp?.[sessionEntity];
        const routineRows = entityIds.routine_length ? resp?.[entityIds.routine_length] || [] : [];
        const routineNumberRows = entityIds.routine_length_number ? resp?.[entityIds.routine_length_number] || [] : [];
        // The line names the reason a session was judged too hard, so the
        // day needs the pressure as much as the week does.
        const pressureRows = pressureEntity ? resp?.[pressureEntity] || [] : null;
        // Same order as the recap: configured, then what history says was in
        // force at the time, then today's reading, then the default.
        // Nor the run still going, which reads as one that has just ended.
        const running = (s)=>this._liveSince > 0 && s.endedAt > this._liveSince + 5000;
        const fromRecorder = Array.isArray(rows) && rows.length ? this._sessionsFromRows(hass, entityIds, resp, start.getTime()).filter((s)=>!running(s)).map((s)=>({
                ...s,
                source: 'history',
                target: Number(config.routine_length) || (0, $f6f75536ca790a95$export$e9ab3dca2a3f3da0)(routineRows, s.endedAt, entityIds.routine_length_minutes) || (0, $f6f75536ca790a95$export$e9ab3dca2a3f3da0)(routineNumberRows, s.endedAt, true) || Math.round(routineFromEntity) || (0, $b973a26f761c9c78$export$918b2e620e4fca36),
                ...pressureRows ? {
                    pressureSeconds: (0, $11175987bff6b595$export$b99c212bc78e4457)(pressureRows, s.endedAt - s.duration * 1000, s.endedAt)
                } : {}
            })) : null;
        daily.day = today;
        daily.mark = mark;
        daily.state = 'done';
        // How far back the data answers. The recorder's first row is stamped
        // at the window's start while it keeps that far back, and at its
        // oldest kept row when it does not (purge_keep_days, 10 by default).
        // The integration's list reaches as far as its oldest session.
        const covered = [];
        if (Array.isArray(rows) && rows.length) {
            const first = (0, $f6f75536ca790a95$export$4ec8d42e9cb276c4)(rows[0]);
            covered.push(first !== null && first > start.getTime() + 1000 ? first : start.getTime());
        }
        const answered = fromService?.answered ?? (fromService?.length ? {
            count: fromService.length,
            oldest: Math.min(...fromService.map((s)=>(0, $11175987bff6b595$export$73bff514fa2e162d)(s)))
        } : null);
        if (answered && answered.count) {
            // The handle answers for the window it was asked about. Where it
            // holds more sessions than it returned, it has older ones too and
            // covers the whole window; otherwise its first session is where
            // its memory begins. Counted before the runs under ten seconds
            // were dropped: the handle's total includes them.
            const total = Number(entityIds.session_history ? hass.states[entityIds.session_history]?.state : NaN);
            covered.push(Number.isFinite(total) && total > answered.count ? start.getTime() : answered.oldest);
        }
        daily.from = start.getTime();
        // Neither says anything: no place can be called missed.
        daily.coverage = covered.length ? Math.min(...covered) : Date.now();
        daily.heads = fromService?.heads ?? null;
        if (fromService) {
            daily.source = 'service';
            daily.accounts = {
                fromService: fromService,
                fromRecorder: fromRecorder
            };
            this._joinAccounts(daily);
        } else {
            daily.source = 'recorder';
            daily.accounts = null;
            // No rows at all: the duration entity is not recorded (excluded
            // from the recorder, or brand new). That is "no data", not "no
            // sessions" - the card keeps its teeth rather than claiming
            // nobody brushed.
            daily.sessions = fromRecorder;
        }
        if ((0, $3abb46ecdedeb9c5$export$cbd92e8d6ac89a84)(entityIds)) (0, $3abb46ecdedeb9c5$export$739cc4148ed1c8a4)(forDevice, daily.sessions, start.getTime());
        this.requestUpdate();
    }
    /**
     * The sessions an integration keeps itself, where it answers for them -
     * complete even for the days the brush was out of reach, which the
     * recorder never saw. null when it does not, or not for this brush, and
     * the recorder has to do. Asked through the socket rather than as a
     * service call so that an integration too old for the question raises
     * no error on screen.
     */ async _sessionsFromService(hass, entityIds, start, end) {
        const domain = entityIds.integration;
        const service = (0, $11175987bff6b595$export$7c9d06150a5393ff)[domain];
        if (!service || !hass.services?.[domain]?.[service]) return this._sessionsFromStatistics(hass, entityIds, start, end);
        try {
            const result = await hass.callWS({
                type: 'call_service',
                domain: domain,
                service: service,
                service_data: {
                    entity_id: entityIds.session_history || entityIds.duration,
                    start: start.toISOString(),
                    end: end.toISOString()
                },
                return_response: true
            });
            return (0, $11175987bff6b595$export$c6e8a932fea1e40f)(result?.response);
        } catch (e) {
            console.debug('toothbrush-card: get_sessions not answered, using history', e);
            return null;
        }
    }
    /**
     * The sessions an integration filed as long-term statistics
     * (SESSION_STATISTICS), for one with no session service. null when it
     * files none, the handle's address is unknown, or the query fails.
     */ async _sessionsFromStatistics(hass, entityIds, start, end) {
        const domain = entityIds.integration;
        const spec = (0, $11175987bff6b595$export$dd2039de074d62bb)[domain];
        if (!spec) return null;
        const device = hass.devices?.[this.config?.device_id];
        const mac = (device?.identifiers || []).find((i)=>i?.[0] === domain)?.[1] ?? (entityIds.mac_address ? hass.states[entityIds.mac_address]?.state : null);
        const slug = (0, $11175987bff6b595$export$ae480f248116039e)(mac);
        if (!slug) return null;
        const statisticId = spec.duration(slug);
        const record = entityIds.last_session ? hass.states[entityIds.last_session] : null;
        const exact = record ? {
            stamp: Date.parse(record.state),
            duration: entityIds.last_session_duration ? $930552a63f9e9686$export$1791f02d01a6ae8(hass.states[entityIds.last_session_duration]) : NaN
        } : null;
        try {
            const result = await hass.callWS({
                type: 'recorder/statistics_during_period',
                start_time: start.toISOString(),
                end_time: end.toISOString(),
                statistic_ids: [
                    statisticId
                ],
                period: 'hour',
                types: [
                    'state',
                    'mean'
                ]
            });
            // No rows yet is an answer too: nothing brushed in this time.
            return (0, $11175987bff6b595$export$9aa6347767c4ed18)({
                [statisticId]: [],
                ...result
            }, statisticId, {
                exact: exact,
                stampedAt: spec.stampedAt
            });
        } catch (e) {
            console.debug('toothbrush-card: statistics not answered', e);
            return null;
        }
    }
    /**
     * Seconds the brush had been running when its switch came on. Playbrush is
     * found a few seconds into the brushing; the integration works out when it
     * began and counts from there in the time of the day, which the card reads
     * against what stood there before. That also holds the part before a
     * dropped connection. 0 where the card did not see what stood there.
     */ _switchLead(hass, entityIds, active) {
        const today = hass.states[entityIds.brushed_today];
        const before = this._todayBefore;
        if (!active || !today || before?.id !== entityIds.brushed_today) return 0;
        const on = Date.parse(hass.states[entityIds.brushing_switch]?.last_changed);
        const since = Math.max(0, Date.parse(today.last_updated) - on) / 1000;
        // It starts over at midnight, but says so only with the next run.
        const base = (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(before.at) === (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(on) ? before.seconds : 0;
        const lead = $930552a63f9e9686$export$1791f02d01a6ae8(today) - base - since;
        // More than this is a brushing the card slept through.
        const lastRun = hass.states[entityIds.last_session_duration];
        const max = this.constructor.SWITCH_LEAD_MAX_S;
        const dropped = on - Date.parse(lastRun?.last_changed) <= ($930552a63f9e9686$export$1a6ef95039f86f17[entityIds.integration].switchGap + max) * 1000;
        return lead > 0 && lead <= max + (dropped ? $930552a63f9e9686$export$1791f02d01a6ae8(lastRun) || 0 : 0) ? lead : 0;
    }
    // As far back as the integration dates a start.
    static SWITCH_LEAD_MAX_S = 46;
    /** The time of the day as it stood before the next brushing. */ _noteTodayBefore(hass, entityIds) {
        const today = hass.states[entityIds.brushed_today];
        if (!today) return;
        const known = this._todayBefore?.id === entityIds.brushed_today;
        // A run within this time still belongs to the one before, as the
        // integration counts it. And a figure just written can be the next
        // run's already, a moment ahead of its switch.
        const quiet = known ? $930552a63f9e9686$export$1a6ef95039f86f17[entityIds.integration].switchGap * 1000 : 2000;
        if (Date.now() - Date.parse(today.last_updated) > quiet) this._todayBefore = {
            id: entityIds.brushed_today,
            seconds: $930552a63f9e9686$export$1791f02d01a6ae8(today),
            at: Date.parse(today.last_updated)
        };
    }
    /** The entities whose history holds the sessions. */ _sessionEntities(entityIds) {
        return entityIds.duration ? [
            entityIds.duration
        ] : entityIds.brushing_switch ? [
            entityIds.brushing_switch,
            entityIds.last_session_duration
        ].filter(Boolean) : [];
    }
    /** The sessions in an answer for those entities. */ _sessionsFromRows(hass, entityIds, resp, windowStart) {
        if (entityIds.duration) return (0, $f6f75536ca790a95$export$fc142cbe2d77da88)(resp?.[entityIds.duration], (0, $b973a26f761c9c78$export$2a3bc4b7d268e4d6), windowStart);
        // History keeps the value in the unit the entity is shown in.
        const own = entityIds.last_session_duration;
        const unit = own ? $930552a63f9e9686$export$1791f02d01a6ae8({
            ...hass.states[own],
            state: '1'
        }) : NaN;
        return (0, $f6f75536ca790a95$export$3213e93ad6eb8de0)(resp?.[entityIds.brushing_switch], (0, $b973a26f761c9c78$export$2a3bc4b7d268e4d6), {
            windowStart: windowStart,
            gapS: $930552a63f9e9686$export$1a6ef95039f86f17[entityIds.integration].switchGap,
            durationAt: own ? (at)=>(0, $f6f75536ca790a95$export$1ed2eff76928a769)(resp?.[own], at) * (unit || 1) : null
        });
    }
    _lastSessionFromHistory(rows, minDuration) {
        // The newest session ("mountain") that reached minDuration - shorter
        // blips are skipped, so a button fumble after a real session doesn't
        // hide the recap. The parsing lives in daily-history.js, shared with
        // the daily view.
        const sessions = (0, $f6f75536ca790a95$export$fc142cbe2d77da88)(rows, minDuration);
        return sessions.length ? sessions[sessions.length - 1] : null;
    }
    _routineAtFromHistory(rows, endedAt, minutes) {
        // The routine length in force when that session ended; 0 = unknown.
        return (0, $f6f75536ca790a95$export$e9ab3dca2a3f3da0)(rows, endedAt, minutes);
    }
    connectedCallback() {
        super.connectedCallback();
        if (!this._interval) this._interval = setInterval(()=>this.requestUpdate(), 1000);
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._unwatchRule();
        clearTimeout(this._legendTimer);
        this._legendOpen = false;
        this._closeTile();
        this._closeGive();
        if (this._interval) {
            clearInterval(this._interval);
            this._interval = null;
        }
    }
    setConfig(config) {
        if (!config.device_id) throw new Error('Please enter the device id');
        // Another person's card holds another session, like another device's.
        const deviceChanged = this.config?.device_id !== config.device_id || this.config?.person !== config.person;
        const idleViewChanged = !this.config || this._idleView(this.config) !== this._idleView(config);
        this.config = config;
        if (deviceChanged || !(0, $630245dc668f4c49$export$907cba49d0ea92df)(config)) this._closeTile();
        if (deviceChanged || idleViewChanged) this._resetDailyHistory();
        if (deviceChanged) {
            this._unwatchRule();
            this._closeGive();
            this._giveDone = null;
            // Remap entities and drop the previous device's session state so a
            // held recap from device A never renders for device B; then adopt
            // device B's own persisted hold, if any.
            this._entityIds = null;
            this._historyRecapState = null;
            this._historyRecapRetryAt = 0;
            this._headsSeen = [];
            this._handleRan = false;
            this._beforeSession = null;
            this._headsOpen = false;
            this._reset = null;
            this._resetting = null;
            this._headUndo = null;
            this._applySessionState({
                ...(0, $b973a26f761c9c78$export$45f28d9c2b1af70)(),
                holdDismissed: this._loadDismissed(config.device_id)
            });
            this._dismissedAt = this._loadDismissedAt(config.device_id);
        }
        if (this._hass && !this._entityIds) this._entityIds = this._findAndMapEntitiesInConfig(this._hass, config.device_id);
    }
    getCardSize() {
        return this._tileShown() ? 1 : (0, $630245dc668f4c49$export$c3f9e5a872ef8e7b)(this.config) ? 2 + this._parts().length : (0, $630245dc668f4c49$export$7efb8927938c14b0)(this.config) ? 4 : 5;
    }
    getGridOptions() {
        if (!(0, $630245dc668f4c49$export$907cba49d0ea92df)(this.config)) return {
            columns: 12,
            min_columns: 6
        };
        return {
            columns: this._tileOpen ? 12 : 6,
            min_columns: 6,
            rows: 'auto'
        };
    }
    // ---- The tile (view: tile) ----
    /** The tile is on screen, not the full card it opens into. */ _tileShown(config = this.config) {
        return (0, $630245dc668f4c49$export$907cba49d0ea92df)(config) && !this._tileOpen;
    }
    /** Open the tile into the full card, in its place. */ _openTile(ev) {
        // A height fixed in the dashboard leaves the full card no room: it
        // would run over the cards below.
        if (typeof this.config?.grid_options?.rows === 'number') {
            this._showMoreInfo();
            return;
        }
        this._tileOpen = true;
        this._outside = (click)=>{
            if ((0, $630245dc668f4c49$export$8f2718da23b49248)(this, click)) this._closeTile();
        };
        window.addEventListener('click', this._outside);
        this._tileResized(ev, '.tile-close');
    }
    /** Back to the tile, with everything opened in the full card put away. */ _closeTile(ev) {
        if (!this._tileOpen) return;
        this._tileOpen = false;
        window.removeEventListener('click', this._outside);
        this._outside = null;
        this._dailyOpen = null;
        this._dayAll = null;
        this._pick = null;
        this._closeGive();
        this._giveDone = null;
        this._legendOpen = false;
        this._headsOpen = false;
        this._reset = null;
        this._weekPage = 0;
        this._dayPage = 0;
        this._tileResized(ev, '.tile');
    }
    _tileResized(ev, focus) {
        this.requestUpdate();
        // Only a sections view asks for the new width, and only when told.
        // Others would build their columns anew and move the card.
        if (this.layout === 'grid' && this.isConnected) this.dispatchEvent(new CustomEvent('card-updated', {
            bubbles: true,
            composed: true
        }));
        // From the keyboard the focus goes along: what had it is gone.
        if (ev?.detail === 0) this.updateComplete.then(()=>this.renderRoot?.querySelector(focus)?.focus({
                preventScroll: true
            }));
    }
    _tileCloseButton(hass) {
        return this._tileOpen ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="tile-close" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'tile_collapse')}"
            aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'tile_collapse')}" @click=${(ev)=>this._closeTile(ev)}>${this._chevron(true)}</button>` : '';
    }
    /** When the handle was last heard from, or NaN while it is connected. */ _seenAt(hass, entityIds, connected) {
        if (connected) return NaN;
        const at = (value)=>Date.parse(value ?? '');
        const own = [
            at(hass.states[entityIds.last_sync]?.state),
            at(hass.states[entityIds.ble_connected]?.last_changed)
        ].filter(Number.isFinite);
        return own.length ? Math.max(...own) : at(hass.states[entityIds.base_entity]?.last_updated);
    }
    /** Today's places as small pills, as in the week view: up to four of them. */ _tilePills(hass, today, goal, done, zones) {
        const pill = (state, session = null, part = '')=>{
            const v = session && (0, $f6f75536ca790a95$export$842ef0444a780171)(session.duration, session.target, zones);
            const label = [
                part && (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, part),
                v ? this._durationText(session) : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, state === 'off' ? 'order_off' : `week_place_${state}`)
            ].filter(Boolean).join(': ') + (session?.tentative ? ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'order_tentative')}` : '');
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-place ${state}" role="img" title="${label}" aria-label="${label}"><span
                class="week-pill ${v && !v.full ? 'stopped' : ''} ${session?.tentative ? 'tentative' : ''}">${state === 'unsure' ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-unsure">?</span>` : !v ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-fill ${v.full ? 'full' : 'stopped'}"
                        style="width: ${(Math.min(1, session.duration / v.target) * 100).toFixed(1)}%"></span>${v.full ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="week-sign" viewBox="0 0 24 24" aria-hidden="true"><path d="${$930552a63f9e9686$var$CHECK_PATH}"/></svg>` : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-sign minus"></span>`}`}</span></span>`;
        };
        if (today) return this._parts().map(({ part: part })=>pill(today[part].state, today[part].state === 'done' ? today[part].session : null, `week_${part}`));
        return goal > 4 ? [] : Array.from({
            length: goal
        }, (_, i)=>done[i] ? pill('done', done[i]) : pill('open'));
    }
    /** The one-row tile. `value` is the time on the right, `segments` the bar under it. */ _renderTile(hass, { name: name, tone: tone = '', line: line, warn: warn = false, link: link = null, face: face = null, score: score = null, value: value = '', segments: segments = null, battery: battery = null, pills: pills = [] }) {
        const open = (ev)=>this._openTile(ev);
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<ha-card class="tile-card ${this._accentStyle() === 'header' ? 'tinted' : ''}" style="${this._cardStyle()}">
            <div class="tile ${segments ? 'with-bar' : ''} ${tone}" role="button" tabindex="0" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'tile_expand')}"
                 @click=${open} @keydown=${$930552a63f9e9686$var$pressKey}>
                <div class="header-accent ${tone} ${this._accentStyle() === 'icon' ? 'ringed' : ''}">${face ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="tile-face" viewBox="0 0 24 24" aria-hidden="true"><path d="${face.path}"/></svg>` : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<ha-icon icon="${score ? score.icon : 'mdi:toothbrush-electric'}"></ha-icon>`}${this._linkBadges(link)}</div>
                <div class="tile-text">
                    <div class="tile-name">${name}</div>
                    <div class="tile-line ${warn ? 'warn' : ''}">${line}</div>
                </div>
                ${value ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="tile-time">${value}</div>` : ''}
                ${battery ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="tile-battery"><ha-icon icon="${battery.icon}"></ha-icon>${battery.text}</div>` : ''}
                ${pills.length ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="tile-pills">${pills}</div>` : ''}
                <ha-icon class="tile-chevron" icon="mdi:chevron-down"></ha-icon>
                ${segments ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="tile-bar">${segments.map((s)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<i style="flex-grow: ${s.seconds}"><b
                    style="width: ${s.pct}%"></b></i>`)}</div>` : ''}
            </div>
        </ha-card>`;
    }
    /**
     * Inline style for the <ha-card>, exposing the accent color plus the
     * optional tooth/active/done color overrides (issue #6). Colors left
     * unset fall back to the CSS defaults; an accent left unset follows the
     * handle's own ring colour where the device reports one.
     */ _cardStyle() {
        const c = this.config || {};
        const accent = $930552a63f9e9686$export$c8ce324ef1c101d6(c, this._hass, this._entityIds);
        let style = `--accent-color: ${accent}`;
        if (c.tooth_color) style += `; --tb-tooth-color: ${c.tooth_color}`;
        // A color of the user's own pulses at full strength, not at the pale
        // range that suits the theme's primary color.
        if (c.active_color) style += `; --tb-active-color: ${c.active_color}; --tb-pulse-from: 0.6; --tb-pulse-to: 1`;
        if (c.done_color) style += `; --tb-done-color: ${c.done_color}`;
        // Visual-area scale (issue #8): ring, timer, status, corner markers
        // and progress bar. Header and chips keep their size.
        const scale = Number(c.scale);
        if (Number.isFinite(scale) && scale > 0 && scale !== 1) style += `; --tb-scale: ${Math.min(2, Math.max(0.8, scale))}`;
        return style;
    }
    /** Where the accent color shows: 'header', 'icon', or '' without one. */ _accentStyle() {
        if ($930552a63f9e9686$export$c8ce324ef1c101d6(this.config, this._hass, this._entityIds) === $930552a63f9e9686$export$90cb18bb95996ff0) return '';
        return this.config?.accent_style === 'icon' ? 'icon' : 'header';
    }
    /**
     * Render a tile-style header with a tinted circular icon, title, and state line.
     * The icon switches to primary while brushing and error on high pressure. An
     * accent or handle light-ring color tints the header, or rings the icon with
     * `accent_style: icon`.
     */ _headerTile({ title: title, sub: sub, brand: brand = '' }, state, tone = '', link = null) {
        const open = ()=>this._showMoreInfo();
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="header-title" role="button" tabindex="0" @click=${open} @keydown=${$930552a63f9e9686$var$pressKey}>
            <div class="header-accent ${tone} ${this._accentStyle() === 'icon' ? 'ringed' : ''}"><ha-icon icon="mdi:toothbrush-electric"></ha-icon>${this._linkBadges(link)}</div>
            <div class="header-text">
                <h2 title="${[
            title,
            sub
        ].filter(Boolean).join(' ')}"><span>${title}</span>${sub ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${title === brand ? ' ' : " \xb7 "}<span class="header-sub">${sub}</span>` : ''}</h2>
                ${state ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="header-state">${state}</span>` : ''}
            </div>
        </div>`;
    }
    /** The two badges on the toothbrush icon, in the header as on the tile. */ _linkBadges(link) {
        const badge = (cls, text, path)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <span class="link-badge ${cls}" role="img" title="${text}" aria-label="${text}"><svg
                    viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></span>`;
        return link ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${badge(`${link.kind}${link.linking ? ' linking' : ''}`, link.text, (0, $3cb0a15594fd43d6$export$913ceed56b852519)[link.linking ? 'on' : link.kind])}${link.path ? badge(`path ${link.path.on ? 'on' : 'off'}`, link.path.text, (0, $3cb0a15594fd43d6$export$462493a4db11e0d7)[link.path.icon]) : ''}` : '';
    }
    /**
     * How the card hears from the handle, for the two badges on the header
     * icon: `kind` and `text` for the handle itself, and `path` for the bridge,
     * gateway or charging station it is reached through, if there is one.
     * None of it is a warning: a sleeping handle and a bridge that is switched
     * off are normal for most of the day.
     */ _link(hass, entityIds, { bluetooth: bluetooth, charger: charger = '', connected: connected, near: near = false, reading: reading, live: live }) {
        // philips_sonicare_ble only creates these where the handle is reached
        // through one.
        const via = (id, name)=>{
            const on = hass.states[id]?.state === 'on';
            return {
                icon: on ? name : `${name}_off`,
                on: on,
                text: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, `conn_${name}_${!on ? 'offline' : live ? 'active' : 'online'}`)
            };
        };
        return {
            kind: !connected ? 'off' : near ? 'near' : reading ? 'reading' : 'on',
            text: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, bluetooth),
            path: entityIds.esp_bridge_alive ? via(entityIds.esp_bridge_alive, 'bridge') : entityIds.gateway_online ? via(entityIds.gateway_online, 'gateway') : charger ? {
                icon: 'charger',
                on: true,
                text: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, charger)
            } : null
        };
    }
    /** Format the idle header summary (e.g. "Today · 1 of 2 brushed"). */ _todayText(hass, sessions) {
        const { done: done, goal: goal } = this._todayCount(sessions);
        return `${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_today')} \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_count').replace('{n}', done).replace('{goal}', goal)}`;
    }
    /** What counts today: how many of how many, the places or the sessions themselves. */ _todayCount(sessions) {
        const goal = this._dailyGoal();
        const parts = this._parts();
        const now = Date.now();
        // Match the day view's counting rule: a goal of 2 or 3 counts the parts
        // of the day; any other goal counts completed sessions directly.
        const own = sessions.filter((s)=>!s.unsure);
        const [today = null] = goal === parts.length ? (0, $11175987bff6b595$export$358d7f28df906d5e)(own, [
            (0, $11175987bff6b595$export$237466b926e29c8d)(now).day
        ], now, -Infinity, null, this.constructor.RECORD_CLOCK_SLACK_MS, null, this._partsOff(), parts) : [];
        const list = today ? [] : (0, $f6f75536ca790a95$export$429214786a3bb828)(own, (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(now));
        const places = today && parts.map(({ part: part })=>today[part]);
        const done = places ? places.filter((p)=>p.state === 'done').length : list.length;
        // A part of the day the person does not use the brush in is not due.
        return {
            done: done,
            goal: places ? places.filter((p)=>p.due).length : goal,
            today: today,
            list: list
        };
    }
    _showMoreInfo(entityId = null) {
        const targetEntityId = entityId || this._entityIds?.base_entity;
        if (!this._hass || !targetEntityId) return;
        this.dispatchEvent(new CustomEvent('hass-more-info', {
            bubbles: true,
            composed: true,
            detail: {
                entityId: targetEntityId
            }
        }));
    }
    _showDeviceInfo() {
        if (!this.config?.device_id) return;
        history.pushState(null, '', `/config/devices/device/${this.config.device_id}`);
        window.dispatchEvent(new CustomEvent('location-changed', {
            bubbles: true,
            composed: true
        }));
    }
    // --- Sector resolution ---
    // The rules live in sector-state.js. These stay as methods because the
    // template and the tests reach for them by name, and because the state is
    // still held as individual properties.
    _sectorState() {
        return {
            highestSector: this._highestSector,
            lastRawIndex: this._lastRawIndex,
            correctedIndex: this._correctedIndex,
            wasActive: this._wasActive,
            visitedSectors: this._visitedSectors
        };
    }
    _applySectorState(state) {
        this._highestSector = state.highestSector;
        this._lastRawIndex = state.lastRawIndex;
        this._correctedIndex = state.correctedIndex;
        this._wasActive = state.wasActive;
        this._visitedSectors = state.visitedSectors;
    }
    _resetSectorCorrection() {
        this._applySectorState((0, $19924b6af6e06bb0$export$3f32d9c2202e56e3)(this._sectorState()));
    }
    /** Looks the enum options up; deciding what they mean is sector-state's. */ _sectorEntityDecodesAllSectors(hass, sectorEntityId) {
        if (!sectorEntityId) return false;
        return (0, $19924b6af6e06bb0$export$2c0026facbbde936)(hass.states[sectorEntityId]?.attributes?.options);
    }
    _correctSectorIndex(rawIndex, active, maxIndex) {
        const result = (0, $19924b6af6e06bb0$export$9494d08c8f9e7fd0)(this._sectorState(), {
            rawIndex: rawIndex,
            active: active,
            maxIndex: maxIndex
        });
        this._applySectorState(result.state);
        return result.index;
    }
    _trackVisitedSector(rawIndex, active) {
        const result = (0, $19924b6af6e06bb0$export$d4ffc2e2aaef11ec)(this._sectorState(), {
            rawIndex: rawIndex,
            active: active
        });
        this._applySectorState(result.state);
        return result.count;
    }
    _parseRawSectorIndex(sector) {
        return (0, $19924b6af6e06bb0$export$ed42d00b6a9a8b37)(sector);
    }
    _getSectorData(sector, activeIndex, sectorOrder, doneCount = null) {
        const sectorClassMaps = {};
        sectorOrder.forEach((s)=>{
            sectorClassMaps[s] = {
                done: false,
                brushing: false
            };
        });
        if (sector === 'success') {
            sectorOrder.forEach((s)=>{
                sectorClassMaps[s].done = true;
            });
            return sectorClassMaps;
        }
        if (activeIndex === -1 || activeIndex >= sectorOrder.length) {
            // No zone is being brushed - idle, or a finished session being
            // held. A count can still be known there: a recap that stopped
            // early carries how far it got, and the ring is where that shows
            // as something other than a number in a sentence.
            if (doneCount) sectorOrder.forEach((name, index)=>{
                if (index < doneCount) sectorClassMaps[name].done = true;
            });
            return sectorClassMaps;
        }
        // Time-based doneCount (Sonicare-Pfad) erlaubt Revisits ohne Done-Reset;
        // Fallback ist index-basiertes Progress-Marking (Oral-B).
        const effectiveDone = doneCount !== null ? Math.max(doneCount, activeIndex) : activeIndex;
        sectorOrder.forEach((sectorName, index)=>{
            if (index === activeIndex) sectorClassMaps[sectorName].brushing = true;
            else if (index < effectiveDone) sectorClassMaps[sectorName].done = true;
        });
        return sectorClassMaps;
    }
    _getSectorLabel(sector, activeIndex, sectorOrder) {
        if (sector === 'success') return (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this._textHass, 'complete');
        if (activeIndex >= 0 && activeIndex < sectorOrder.length) return (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this._textHass, 'zone_' + sectorOrder[activeIndex]);
        return '';
    }
    _getBatteryChipColor(level) {
        const l = parseInt(level, 10);
        if (l <= 15) return 'red';
        if (l <= 30) return 'amber';
        return 'green';
    }
    _getPressureClass(pressure) {
        const p = String(pressure).toLowerCase();
        if (p === 'high') return 'p-high';
        if (p === 'low') return 'p-low';
        if (p === 'normal' || p === 'medium') return 'p-normal';
        return '';
    }
    _getPressureColor(pressure) {
        const p = String(pressure).toLowerCase();
        if (p === 'high') return 'red';
        if (p === 'low') return 'amber';
        if (p === 'normal' || p === 'medium') return 'green';
        return '';
    }
    /**
     * Reduce an intensity reading to low / medium / high for icon and colour.
     *
     * Named levels pass through. A numeric one is graded within the scale it
     * sits on: Laifen reports 1-10 in the ordinary modes and 11-20 in the
     * high-frequency one, so the value itself says which applies and the mode
     * never has to be read. Returns null for anything unreadable, which the
     * callers render as neutral rather than guessing.
     */ _intensityLevel(intensity) {
        const v = String(intensity).toLowerCase();
        if (v === 'low' || v === 'medium' || v === 'high') return v;
        const n = Number(v);
        if (!Number.isFinite(n) || n <= 0) return null;
        const highFrequency = n > 10;
        const min = highFrequency ? 11 : 1;
        const max = highFrequency ? 20 : 10;
        const position = (n - min) / (max - min);
        return position >= 0.67 ? 'high' : position >= 0.34 ? 'medium' : 'low';
    }
    /**
     * Where a reading sits on its scale, 0…1, for the gauge arc and needle.
     *
     * Continuous rather than stepped: a Laifen handle reports 1-10, and the
     * three speedometer icons MDI offers could express almost none of that.
     * The scale is chosen by the value itself - 1-10 in the ordinary modes,
     * 11-20 in the high-frequency one - so the mode never has to be read, and
     * 11 sits at the bottom of its own scale rather than at the top of the
     * other. Returns 0 for anything unreadable.
     *
     * The floor of 0.08 keeps the weakest setting visible: a running handle at
     * strength 1 should read as "on and low", not as "no reading".
     */ _intensityFraction(intensity) {
        const level = this._intensityLevel(intensity);
        if (!level) return 0;
        const n = Number(String(intensity).toLowerCase());
        if (!Number.isFinite(n)) return ({
            low: 0.12,
            medium: 0.5,
            high: 1
        })[level];
        const highFrequency = n > 10;
        const min = highFrequency ? 11 : 1;
        const max = highFrequency ? 20 : 10;
        return 0.08 + 0.92 * ((n - min) / (max - min));
    }
    /**
     * The needle tip for a fraction, on a 240° arc of radius `radius`
     * around (12, 13) — from 210° at the lower left, clockwise to -30°.
     */ _intensityNeedle(fraction, radius) {
        const radians = (210 - 240 * fraction) * Math.PI / 180;
        return {
            x: 12 + radius * Math.cos(radians),
            y: 13 - radius * Math.sin(radians)
        };
    }
    /**
     * The pressure staircase, shared by the chip and the corner marker.
     *
     * How many bars light up comes from the class, not from here, so the
     * markup is the same wherever it is placed.
     */ _pressureBars(pressureClass) {
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="pressure-bars ${pressureClass}">
                <div class="pb"></div><div class="pb"></div><div class="pb"></div><div class="pb"></div>
            </div>`;
    }
    /**
     * The gauge itself, shared by the chip and the corner marker.
     *
     * Carries no colour of its own: the caller's wrapper sets it, and every
     * stroke picks it up through currentColor.
     */ _intensityDial(intensity) {
        const fraction = this._intensityFraction(intensity);
        const needle = this._intensityNeedle(fraction, 5.2);
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <svg class="intensity-dial" viewBox="0 0 24 24">
                <path class="id-track" d="${$930552a63f9e9686$var$INTENSITY_ARC}" pathLength="100"/>
                <path class="id-arc" d="${$930552a63f9e9686$var$INTENSITY_ARC}" pathLength="100"
                      stroke-dasharray="${Math.round(fraction * 100)} 100"/>
                <line class="id-needle" x1="12" y1="13"
                      x2="${needle.x.toFixed(2)}" y2="${needle.y.toFixed(2)}"/>
                <circle class="id-hub" cx="12" cy="13" r="1.5"/>
            </svg>`;
    }
    _getIntensityColor(intensity) {
        // Own, non-alarming level scale — intensity is a chosen setting, so a
        // high level must never read as a warning (unlike pressure's red).
        const level = this._intensityLevel(intensity);
        if (level === 'high') return 'int-high';
        if (level === 'medium') return 'int-med';
        if (level === 'low') return 'int-low';
        return 'muted';
    }
    _normalizeLayout(config) {
        return $930552a63f9e9686$export$d859d72b10c9a984(config);
    }
    /**
     * How long each pacing step of the running routine lasts, in seconds,
     * where the integration says so (`sector_times_seconds`).
     *
     * A step is one buzz of the handle, not one zone, and the two are not
     * the same number: the Sonicare modes that revisit sectors take eight
     * (White+) or ten (Gum Health) steps over six zones. Dividing the
     * routine by the zone count therefore draws the boundaries where
     * nothing happens - by the end of a Gum Health routine, a third of a
     * step out.
     *
     * Two names, because the integrations mean subtly different things by
     * their lists. `step_times_seconds` is one entry per buzz and is what
     * this wants; `sector_times_seconds` is oralb_live's, one entry per
     * zone, which is the same thing there and only there - its own sector
     * reading says `supports_revisits: false`, so a zone cannot come round
     * twice. Should a handle ever revisit and publish only per-zone times,
     * the per-step list is the one that would have to arrive; hence the
     * order.
     *
     * Read from whichever entity carries it: Sonicare puts it on the mode,
     * where the pacing belongs - it changes when somebody switches routine,
     * not while brushing, and it is there before a session starts. oralb_live
     * puts its own list on the sector count and the routine length, because
     * there the division is a setting of the handle rather than of the mode.
     * Only
     * a list of positive numbers counts; an integration that has the field
     * but no value for it (oralb_live before the pacer has been read) says
     * `null`, and the bar falls back to equal segments.
     */ _routineStepSeconds(hass, entityIds) {
        for (const attribute of [
            'step_times_seconds',
            'sector_times_seconds'
        ])for (const key of [
            'mode',
            'sector',
            'number_of_sectors',
            'routine_length'
        ]){
            const entityId = entityIds[key];
            const raw = entityId ? hass.states[entityId]?.attributes?.[attribute] : null;
            if (!Array.isArray(raw) || !raw.length) continue;
            const seconds = raw.map(Number);
            if (seconds.every((value)=>Number.isFinite(value) && value > 0)) return seconds;
        }
        return null;
    }
    _isActive(status) {
        // Case-insensitive: laifen_ble reports capitalized states.
        const s = String(status).toLowerCase();
        return s === 'running' || s === 'run';
    }
    /**
     * Searching for all needed entities.
     */ _findAndMapEntitiesInConfig(hass, deviceId) {
        return $930552a63f9e9686$export$23f5d0f4bf90bc55(hass, deviceId);
    }
    render() {
        const config = this.config;
        const hass = this._textHass;
        if (!hass || !config || !this._entityIds) {
            if (hass && config?.device_id) this._entityIds = this._findAndMapEntitiesInConfig(hass, config.device_id);
            else throw new Error('Please enter the device id');
        }
        const entityIds = this._entityIds;
        const device = hass.devices[config.device_id];
        if (!device) // The config points at a device this instance doesn't have
        // (deleted, or a dashboard copied from another install). A
        // render-time throw would just die unseen in the update promise
        // and leave a dead card — show a hint instead.
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<ha-card><div class="device-not-found">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'device_not_found')}</div></ha-card>`;
        // The name the user gave the device wins: it tells two brushes of
        // the same model apart, which the model number cannot.
        const deviceName = device.name_by_user || device.name;
        const manufacturer = device.manufacturer || '';
        const modelNumber = entityIds.model_number ? hass.states[entityIds.model_number]?.state || '' : '';
        this._watchRule(hass, config, entityIds);
        const person = this._person();
        const headPerson = this._headPerson();
        const headerTitle = config.title || person && this._personName(hass, person) || manufacturer || deviceName;
        const rawSub = config.show_subtitle !== false ? deviceName || modelNumber : '';
        const headerSub = rawSub && headerTitle && rawSub.startsWith(headerTitle) ? rawSub.slice(headerTitle.length).trim() : rawSub;
        const headerName = {
            title: headerTitle,
            sub: headerSub,
            brand: manufacturer
        };
        // One line has no room for the brand beside the name.
        const tileName = config.title || person && this._personName(hass, person) || deviceName || manufacturer;
        // Read sensor states
        const numSectorsFromEntity = entityIds.number_of_sectors ? parseInt(hass.states[entityIds.number_of_sectors]?.state) || null : null;
        let numSectors = config.num_sectors || numSectorsFromEntity || 4;
        const statusEntityId = entityIds.base_entity;
        // A handle with no live state (`live: false`) has no state to read:
        // its main entity holds a time. It is idle unless the entity itself is gone.
        const noLiveState = $930552a63f9e9686$export$1a6ef95039f86f17[entityIds.integration]?.live === false;
        // Lowercased: laifen_ble capitalizes its states (Running/Idle/Unknown).
        const rawStatus = noLiveState ? hass.states[statusEntityId]?.state === 'unavailable' ? 'unavailable' : 'idle' : (statusEntityId ? hass.states[statusEntityId]?.state || 'unknown' : 'unknown').toLowerCase();
        // Binary main state entities (xiaomi_ble) report plain on/off.
        const ownStatus = rawStatus === 'on' ? 'running' : rawStatus === 'off' ? 'idle' : rawStatus;
        // Brushed right now with somebody else's head: this card stays idle.
        // The head on the handle is read as it connects, a moment into the
        // session, so until then the one before may still stand.
        const inUse = this._isActive(ownStatus);
        const currentHead = headPerson ? this._currentHead() : null;
        const foreignLive = inUse && !!currentHead && (0, $6ea00b1fb53290c9$export$308e9650c1b10efb)(currentHead.serial, this._heads(), person) === 'other';
        if (headPerson) this._noteHead(inUse);
        const status = foreignLive ? 'idle' : ownStatus;
        // The built-in oralb integration reports its states with spaces
        // ("post brushing statistics"), oralb_live underscored — the slug is
        // the one spelling locale keys and status sets are written in.
        const statusSlug = status.replace(/ /g, '_');
        // How the running routine paces itself, where the integration says
        // so. Read here rather than at the bar, because the latch needs it
        // too - it belongs to the session, and the session ends first.
        const liveStepSeconds = this._routineStepSeconds(hass, entityIds);
        const active = this._isActive(status);
        if (!active) this._noteTodayBefore(hass, entityIds);
        // Without a duration entity (Xiaomi broadcasts no live timer) the
        // session time is how long the state entity has been on — the card's
        // 1s refresh keeps it ticking.
        // The reading of somebody else's session, running or left standing.
        const foreignReading = foreignLive || !!person && !inUse && !!entityIds.duration && this._ownerAt(Date.parse(hass.states[entityIds.duration]?.last_changed), parseInt(hass.states[entityIds.duration]?.state, 10)) === 'other';
        const duration = foreignReading ? 0 : entityIds.duration ? parseInt(hass.states[entityIds.duration]?.state) || 0 : active && statusEntityId && hass.states[statusEntityId]?.last_changed ? Math.max(0, Math.floor((Date.now() - new Date(hass.states[statusEntityId].last_changed).getTime()) / 1000 + this._switchLead(hass, entityIds, active))) : 0;
        // Pressure and intensity are distinct readings (a handle reports one or
        // the other): pressure is contact feedback with an ok/too-high reading,
        // intensity is a user-set power level. Each has its own chip, colours
        // and icon and is placed independently in the layout.
        const pressureEntity = entityIds.pressure_state || entityIds.pressure;
        const rawPressure = pressureEntity ? hass.states[pressureEntity]?.state || 'N/A' : 'N/A';
        const pressure = rawPressure === 'unavailable' || rawPressure === 'unknown' ? "\u2013" : entityIds.integration === 'gum' && !active ? "\u2013" : [
            'on',
            'too_high',
            'hard'
        ].includes(rawPressure) ? 'high' : entityIds.integration === 'gum' && [
            'none',
            'light',
            'medium'
        ].includes(rawPressure) ? 'normal' : rawPressure === 'off' || rawPressure === 'ok' || rawPressure === 'optimal' ? 'normal' : rawPressure;
        const intensityEntity = entityIds.intensity;
        const rawIntensity = intensityEntity ? hass.states[intensityEntity]?.state || 'N/A' : 'N/A';
        const intensity = rawIntensity === 'unavailable' || rawIntensity === 'unknown' || rawIntensity === 'N/A' ? "\u2013" : rawIntensity;
        const rawBattery = entityIds.battery ? hass.states[entityIds.battery]?.state : null;
        const batteryUnavailable = !rawBattery || rawBattery === 'unavailable' || rawBattery === 'unknown';
        const batteryLevel = batteryUnavailable ? 0 : rawBattery;
        const modeSelectState = entityIds.mode_select ? hass.states[entityIds.mode_select] : null;
        const mode = modeSelectState?.state && modeSelectState.state !== 'unavailable' ? modeSelectState.state : entityIds.mode ? hass.states[entityIds.mode]?.state || 'N/A' : 'N/A';
        // Routine length: config override first, then the entity (some report
        // minutes, possibly fractional); devices without a sector entity fall
        // back to the 2-minute default so the time-based sector path can run.
        // oclean_ble has no entity for it: the programme length of the last
        // session rides on its duration sensor, in seconds.
        const routineFromSensor = entityIds.routine_length ? (parseFloat(hass.states[entityIds.routine_length]?.state) || 0) * (entityIds.routine_length_minutes ? 60 : 1) : Number(hass.states[entityIds.duration]?.attributes?.scheduled_duration_s) || 0;
        // A settable routine (Laifen number entity, minutes) stands in when no
        // sensor reports one — on the Wave before laifen_ble 3.0.5 the sensor
        // exists but never leaves "unavailable", so the number is all there is.
        const routineFromEntity = routineFromSensor || (entityIds.routine_length_number ? (parseFloat(hass.states[entityIds.routine_length_number]?.state) || 0) * 60 : 0);
        const routineLength = Number(config.routine_length) || Math.round(routineFromEntity) || (entityIds.sector ? 0 : (0, $b973a26f761c9c78$export$918b2e620e4fca36));
        // With the handle's 30-second pacer enabled, the brush itself buzzes
        // every 30s — advance the time-based sectors in the same rhythm so
        // card and handle switch zones together. Only counts with an
        // anatomical zone mapping (4/6) are eligible: 4 is the default
        // already, so just the 6×30s case (3-minute routine) changes here.
        // An explicit sector configuration always wins.
        if (entityIds.pacer_30s && !config.num_sectors && !numSectorsFromEntity && hass.states[entityIds.pacer_30s]?.state === 'on' && Math.round(routineLength / 30) === 6) numSectors = 6;
        // One person's card shows their head, also while another is on the
        // handle; the sensors only ever speak of that one.
        const myHead = headPerson ? (0, $6ea00b1fb53290c9$export$f98b44006a51e914)(this._heads(), person, currentHead) : null;
        // Where no heads are recorded there is nothing to tell them apart by.
        const headOnHandle = !headPerson || this._headsOff() || !!myHead && myHead.serial === currentHead?.serial;
        // A brand-new head legitimately reports 0.0 wear (issue #12), so only
        // a non-numeric state (unavailable/unknown) hides the reading.
        const brushheadWearRaw = entityIds.brushhead_wear ? parseFloat(hass.states[entityIds.brushhead_wear]?.state) : NaN;
        let brushheadWear = Number.isFinite(brushheadWearRaw) ? brushheadWearRaw : null;
        // xiaomi_ble reports percentage left; the card tracks wear.
        if (brushheadWear !== null && entityIds.brushhead_remaining) brushheadWear = 100 - brushheadWear;
        if (!headOnHandle) brushheadWear = myHead?.wear ?? null;
        // Oral-B's brush-head counters. Absolute remainders, so there is no
        // fill level to draw and no percentage to derive: FF2D carries no
        // lifetime total and no head type. Read straight and shown straight.
        //
        // `refill_state: off` means the handle is not counting at all. A
        // number that never moves is worse than no chip, so it is dropped.
        const refillCounter = (entityId)=>{
            if (!entityId) return null;
            const st = hass.states[entityId];
            if (!st || st.state === 'unknown' || st.state === 'unavailable') return null;
            if (st.attributes?.refill_state === 'off') return null;
            const value = parseFloat(st.state);
            return Number.isFinite(value) ? value : null;
        };
        // An Oclean counts up from the last reset: what is left of the three
        // months its maker recommends stands in the same place.
        const headAgeDays = entityIds.head_age ? (0, $7d445fa2ac3800d6$export$913a7c0bc774cf6d)(hass.states, entityIds) : null;
        const refillDays = entityIds.head_age ? (0, $7d445fa2ac3800d6$export$6034eecb7c47545d)(headAgeDays) : refillCounter(entityIds.refill_days);
        const refillHours = refillCounter(entityIds.refill_brushing_time);
        const batteryMinutes = $930552a63f9e9686$export$10752884481f4ee3(entityIds.battery_time ? hass.states[entityIds.battery_time] : null);
        // Completion latch (issues #4, #5): keep showing the finished session
        // after it ends. Neither integration keeps reporting a completed
        // session — Oral-B freezes its last advertised values once the brush
        // stops broadcasting (sleepy device, entities stay available) and
        // Sonicare powers itself off at the end — so the done state would
        // otherwise vanish moments after brushing or never appear. We track
        // the peak duration while active and, on the active->inactive
        // transition, latch "completed" if a full routine was reached. The
        // hold survives 'unavailable'/'unknown' and is released only when the
        // next session starts. Opt out with `hold_completed: false`.
        // The 0.9 tolerance covers Sonicare powering off a beat before the
        // last duration sample lands exactly on the routine length.
        const holdCompleted = config.hold_completed !== false;
        //
        // Begun on this card and then found to be somebody else's: back to
        // what it held before.
        if (foreignLive && this._wasActiveSession && this._beforeSession) {
            this._applySessionState(this._beforeSession);
            if (this._holdDismissed) this._storeDismissed(config.device_id, this._dismissedAt || 0);
        }
        if (!this._wasActiveSession) this._beforeSession = this._sessionState();
        // A handle with no live state never shows the latch a session: its
        // duration reading is the last session's, standing until the next
        // one, and it changes whenever the integration writes it again - a
        // restart, or a record read hours after the session. A recap worked
        // out from that reading would be dated by the write and announce an
        // old session as just now. So the latch is not given it, and the
        // recap comes from the handle's record alone (below).
        const latch = (0, $b973a26f761c9c78$export$912b1850c5c72a40)(this._sessionState(), {
            active: active,
            duration: noLiveState ? 0 : duration,
            routineLength: routineLength,
            now: Date.now(),
            holdCompleted: holdCompleted,
            hasRoutineEntity: !!entityIds.routine_length,
            hasDurationEntity: !noLiveState && !foreignReading && this._sessionEntities(entityIds).length > 0,
            durationLastChanged: entityIds.duration ? hass.states[entityIds.duration]?.last_changed : null,
            // The handle shows its verdict in a summary state, which is not
            // `active` — so the window stays open past the end of the session.
            displayFace: entityIds.smiley ? hass.states[entityIds.smiley]?.state : null,
            faceWindow: active || $930552a63f9e9686$export$ca79bccd8b43d665.has(statusSlug),
            // Snapshotted with the session, so a recap keeps the pacing of
            // the routine that ran rather than of whatever is set later.
            stepSeconds: liveStepSeconds,
            // Xiaomi reports a score only when the handle switches off, so it
            // describes the session that just ended rather than the one in
            // progress - which is what makes it belong on the badge.
            displayScore: entityIds.score ? hass.states[entityIds.score]?.state ?? null : null
        });
        this._applySessionState(latch.state);
        if (latch.sessionStarted) {
            // Both belong to the card rather than to the latch: the visited
            // sectors are the other state machine's, and forgetting a
            // dismissal touches localStorage.
            this._visitedSectors = null;
            this._clearDismissed(config.device_id);
            // The session the handle had filed before this one began. Read
            // now because right now it is unambiguous: whatever record is on
            // offer at the start of a session belongs to an earlier one. A
            // record that later reports a higher number is this session's,
            // and says so without either side consulting a clock.
            this._baselineSessionId = this.constructor._sessionNumber(entityIds.last_session ? hass.states[entityIds.last_session]?.attributes?.session_id : null);
        }
        if (noLiveState) {
            if (holdCompleted && config.device_recap !== false) this._recapFromRecordOnly(hass, config, entityIds, Math.round(routineFromEntity));
        } else if (latch.needsRecap) {
            // Deliberately the raw entity reading, not `routineLength`: its
            // defaults must not paper over a routine sensor that is currently
            // unreadable — the rebuild declines in that case (a Sonicare's
            // aborted 3-minute routine measured against the 2-minute default
            // would read as complete).
            const target = Math.round(routineFromEntity);
            // Two separate settings, because they are two separate things -
            // one reads what the handle concluded, the other reconstructs a
            // session from readings Home Assistant happened to store, and
            // turning the reconstruction off never meant refusing the
            // handle's own account of itself.
            if (config.device_recap !== false) this._recapFromLastSession(hass, config, entityIds, target);
            // Both, rather than the recorder only if the record declined.
            // Neither source is reliably the later one: a handle that files
            // its record late still holds the session before this one, while
            // a session brushed out of range left no rows to find. Asking
            // only one of them means missing whichever session the other
            // was holding. The record is read first because it is already
            // in hand - the badge appears at once - and the query below
            // settles which of the two sessions is the more recent when it
            // returns.
            // Not for a handle with no live state: its duration reading never
            // returns to zero, so the recorder cannot tell its sessions apart.
            if (config.history_recap !== false && !noLiveState) this._maybeLoadRecapFromHistory(hass, config, entityIds, target);
        } else if (this._completed && config.device_recap !== false && entityIds.last_session) // Asked on every render a recap is up, whatever the badge holds:
        // a second session as long as the first, brushed while the card
        // was not watching, moves no reading - only the record changes.
        // One already on the badge is let through at once.
        //
        // It can also improve on what the badge holds. Twice over, because
        // a record arrives in two stages on a handle whose integration
        // counts the session as it watches: its own account first, and the
        // handle's - which knows
        // the session number and how hard it was brushed - whenever the
        // handle gets round to filing it, which can be the next time
        // anything connects. Stopping at the first would leave the badge
        // crediting a source it never read. And once more for how hard it
        // was brushed, which some handles hand over on a later connection
        // still; the record then changes in that value alone.
        //
        // A session the card watched end, on a handle that files a record
        // of it a moment later. The record is the better account of the
        // same session - it knows the routine that was running and how
        // much of it was brushed too hard - so it takes over once it
        // arrives.
        this._recapFromLastSession(hass, config, entityIds, Math.round(routineFromEntity), this._completedAt);
        if (!noLiveState && config.history_recap !== false) this._maybeLookUpRoutine(hass, config, entityIds);
        // The daily view takes the place of the teeth while nobody brushes -
        // the default; idle_view: teeth keeps the teeth. It needs the teeth to
        // replace, so not with tooth_style: none.
        const dailyEnabled = this._idleView(config) !== 'teeth';
        // The week card shows it while brushing too, and may be opened then.
        const historyCard = (0, $630245dc668f4c49$export$7efb8927938c14b0)(config);
        this._liveSince = active ? Date.now() - duration * 1000 : 0;
        if ((dailyEnabled || person) && (!active || historyCard)) this._maybeLoadDailyHistory(hass, config, entityIds, routineFromEntity);
        // Brushing always wins: whatever was opened or put away belongs to
        // the sessions before this one.
        if (active) {
            this._closeGive();
            this._giveDone = null;
            this._dailyOpen = null;
            this._dailyClosedFor = 0;
            this._summaryFor = 0;
            // Not on the week and today cards: they stay, with whatever is being read on them.
            if (!historyCard) {
                this._weekPage = 0;
                this._dayPage = 0;
                this._weekReach = 0;
                this._pick = null;
            }
        }
        if (this._pick && Date.now() - this._pick.t > this.constructor.WEEK_PAGE_MS) this._pick = null;
        if (this._dayAll && Date.now() - Math.max(this._dayAll.t, this._pick?.t || 0) > this.constructor.WEEK_PAGE_MS) this._dayAll = null;
        if (this._give && !this._give.saving && Date.now() - this._give.t > this.constructor.WEEK_PAGE_MS) this._closeGive();
        if (this._giveDone && Date.now() - this._giveDone.t > this.constructor.WEEK_PAGE_MS) this._giveDone = null;
        // A page of older days goes back by itself: a wall panel has nobody
        // to page it back.
        if (this._weekPage && Date.now() - this._weekPagedAt > this.constructor.WEEK_PAGE_MS) {
            this._weekPage = 0;
            this._weekReach = 0;
        }
        if (this._dayPage && Date.now() - this._dayPagedAt > this.constructor.WEEK_PAGE_MS) {
            this._dayPage = 0;
            this._weekReach = 0;
        }
        // How long the finished session's teeth stay. With the teeth view
        // that is hold_duration in hours (absent = half an hour, 0 = until the
        // next session). The day views keep the session in their line until
        // it is dismissed, so the teeth only stand for summary_duration
        // seconds before the day takes over. Either way the recap is merely
        // hidden after expiry - the line still describes it, and a later
        // setting change can show it again.
        const holdMs = dailyEnabled ? this._summaryMs(config) : (config.hold_duration !== undefined ? Number(config.hold_duration) || 0 : 0.5) * 3600000;
        // 0 with the teeth view: no limit at all.
        const holdUnlimited = !dailyEnabled && holdMs <= 0;
        const holdExpired = !holdUnlimited && this._completedAt > 0 && Date.now() - (dailyEnabled ? this._summaryAnchor() : this._completedAt) > holdMs;
        const latchedOther = !!person && this._completed && this._ownerAt(this._completedAt, this._completedDuration) === 'other';
        const latchedRecap = holdCompleted && this._completed && !active && !holdExpired && !latchedOther;
        const dailySessions = dailyEnabled ? this._dailySessionList() : null;
        // The legend's pressure frames, where the brush reads pressure.
        this._legendMarks = !!(entityIds.pressure_state || entityIds.pressure);
        // A session opened from the daily view: shown with its teeth until it
        // is closed again, or for a while if somebody opened it by hand.
        const opened = !active && this._dailyOpen && (!this._dailyOpen.until || Date.now() < this._dailyOpen.until) ? this._dailyOpen : null;
        if (this._dailyOpen && !opened) this._dailyOpen = null;
        // The recap still in its hold time stays, unless it was put away.
        // Matched with the same slack as a record of the session, which can
        // shift its ending once more after it was put away.
        const recapPutAway = latchedRecap && this._dailyClosedFor > 0 && Math.abs(this._dailyClosedFor - this._completedAt) <= this.constructor.RECORD_CLOCK_SLACK_MS;
        const dailyView = historyCard ? !opened : dailyEnabled && !active && !opened && dailySessions !== null && (!latchedRecap || recapPutAway);
        // On its charger, with the link up, the brush is shown charging in
        // place of the teeth or the day view: the battery is what changes
        // then. Not while a recap is still held, and not on a link that is
        // down - a handle keeps reporting "charge" from its last connect.
        // oralb_live has no link sensor, but marks a state it only retained.
        // And only up to charging_until: see chargingUntil.
        const chargingNow = [
            'charging',
            'charge'
        ].includes(String(statusSlug).toLowerCase());
        const linkUp = entityIds.ble_connected ? hass.states[entityIds.ble_connected]?.state === 'on' : hass.states[entityIds.base_entity]?.attributes?.assumed_state !== true;
        if (!chargingNow) this._chargingDismissed = false;
        const showCharging = !historyCard && config.show_charging !== false && chargingNow && linkUp && !active && !opened && !batteryUnavailable && !this._chargingDismissed && Number(batteryLevel) <= (0, $8fe00a792f4b12e4$export$58eae6c602bc5c6b)(config) && (!latchedRecap || recapPutAway);
        // In the day views a brush at rest says nothing the view does not:
        // "ready", "off", "charging" go. What is out of the ordinary -
        // unavailable, connecting, transport mode - still shows.
        // A Sonicare reports "background" for a while after a session.
        const restingStatus = showCharging || dailyView && [
            'idle',
            'standby',
            'off',
            'sleeping',
            'sleep',
            'charging',
            'charge',
            'shutdown',
            'background'
        ].includes(String(statusSlug).toLowerCase());
        // The session on screen: the latched one, or the one opened from a
        // ring. Everything below reads it from here.
        // With the teeth view there is no day to fall back on: where the
        // handle's last session was somebody else's, this person's own last
        // one stands, for as long as it would have.
        const ownLast = person && (latchedOther || !this._completed && config.history_recap !== false) && !this._holdDismissed && !dailyEnabled && holdCompleted && !active ? (this._dailySessionList() || []).filter((s)=>!s.unsure).pop() : null;
        const ownRecap = ownLast && (holdUnlimited || Date.now() - ownLast.endedAt <= holdMs) ? ownLast : null;
        const borrowed = opened?.session || ownRecap;
        const rec = borrowed ? this._recFor(borrowed, numSectors) : this._latchedWithTouchUps(dailySessions, numSectors) || this._latchedRec();
        const showRecap = !dailyView && (borrowed ? true : latchedRecap);
        const showCompleted = showRecap && rec.isFull;
        const showAborted = showRecap && !rec.isFull;
        // Mode selector
        const canSelectMode = entityIds.mode_select && modeSelectState?.state !== 'unavailable' && !active;
        const modeOptions = canSelectMode ? modeSelectState?.attributes?.options || [] : [];
        if (active && this._showModeDropdown) this._showModeDropdown = false;
        // Sonicare: show initializing screen while connecting
        const activity = entityIds.activity ? hass.states[entityIds.activity]?.state : null;
        if (!historyCard && (activity === 'initializing' || activity === 'syncing')) {
            // The link is up while the integration reads the handle; show
            // what the connection sensor says instead of a fixed "off".
            // Syncing: the handle's stored sessions are being fetched - the
            // same screen, with how far that has got.
            const syncing = activity === 'syncing';
            const syncAttrs = syncing && entityIds.session_history ? hass.states[entityIds.session_history]?.attributes || {} : {};
            const syncDone = Number(syncAttrs.sync_done);
            const syncTotal = Number(syncAttrs.sync_total);
            const syncKnown = syncing && syncTotal > 0 && Number.isFinite(syncDone);
            const syncShare = syncKnown ? Math.min(1, syncDone / syncTotal) : 0;
            const initBtConnected = entityIds.ble_connected ? hass.states[entityIds.ble_connected]?.state === 'on' : false;
            const initLink = this._link(hass, entityIds, {
                bluetooth: !initBtConnected ? 'conn_bt_disconnected' : syncing ? 'conn_bt_reading' : 'conn_bt_connected',
                connected: initBtConnected,
                reading: syncing,
                live: false
            });
            if (this._tileShown()) {
                // The day's ticks stay: they do not depend on the link.
                const count = dailySessions && this._todayCount(dailySessions);
                return this._renderTile(hass, {
                    name: tileName,
                    link: {
                        ...initLink,
                        linking: !syncing
                    },
                    line: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, syncing ? 'status_syncing' : 'status_initializing'),
                    pills: count ? this._tilePills(hass, count.today, count.goal, count.list, numSectors) : []
                });
            }
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <ha-card style="${this._cardStyle()}">
                    ${config.show_header === false && !this._tileOpen ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="card-header ${this._accentStyle() === 'header' ? 'tinted' : ''}">
                        ${this._headerTile(headerName, '', '', initLink)}
                        <div class="header-icons" @keydown=${$930552a63f9e9686$var$pressKey}>
                            <svg class="more-info-btn" viewBox="0 0 24 24" fill="currentColor" stroke="none" role="button" tabindex="0"
                                 @click="${()=>this._showDeviceInfo()}">
                                <title>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'conn_device_info')}</title>
                                <circle cx="12" cy="5" r="1.5"/>
                                <circle cx="12" cy="12" r="1.5"/>
                                <circle cx="12" cy="19" r="1.5"/>
                            </svg>
                            ${this._tileCloseButton(hass)}
                        </div>
                    </div>`}
                    <div class="init-wrap">
                        <div class="init-rings">
                            <div class="init-ring init-ring-1"></div>
                            <div class="init-ring init-ring-2"></div>
                            <div class="init-ring init-ring-3"></div>
                            <div class="init-bt ${syncing ? 'init-sync' : ''}">
                                <svg viewBox="0 0 24 24" fill="var(--primary-color, #009ac7)">
                                    <path d="${syncing ? (0, $3cb0a15594fd43d6$export$913ceed56b852519).reading : 'M14.5 12.5l4-4-5.5-5.5v8.5l-4-4-1.5 1.5 5 5-5 5 1.5 1.5 4-4v8.5l5.5-5.5z'}"/>
                                </svg>
                            </div>
                        </div>
                        <div class="init-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, syncing ? 'status_syncing' : 'status_initializing')}</div>
                        ${syncKnown ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="sync-count">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'sync_progress').replace('{done}', syncDone).replace('{total}', syncTotal)}</div>
                        <div class="sync-bar"><div class="sync-bar-fill"
                            style="width: ${(syncShare * 100).toFixed(1)}%"></div></div>` : ''}
                    </div>
                </ha-card>
            `;
        }
        // From HA 2026.8 on, oralb_ble decodes sectors 5/6 itself — take the
        // raw value as-is. Older installations keep the _correctSectorIndex
        // workaround, which only ever compensated the built-in integration's
        // bug of reporting sector 5/6 as 4. oralb_live decodes correctly on
        // every release, so it must never run through the workaround: a
        // legitimately repeated or lower sector after a reconnect would be
        // misread as a wrap and advanced past the real zone.
        const sectorsAreUpstreamDecoded = entityIds.integration === 'oralb_live' || entityIds.integration === 'oralb' && this._sectorEntityDecodesAllSectors(hass, entityIds.sector);
        // Sector: use real entity if available, otherwise compute from time
        let sector;
        if (entityIds.sector) {
            sector = foreignReading ? 'no_sector' : hass.states[entityIds.sector]?.state || 'no_sector';
            // The same oralb_ble release removed the `success` sector value
            // and resets the sector as soon as the motor stops — a finished
            // routine no longer announces itself through the entity, so it is
            // derived here from the reached target (same 0.9 tolerance as the
            // completion latch), keeping the completed view independent of
            // `hold_completed`. Two guards keep the derivation honest: only
            // while the frames are fresh — a broadcast handle that goes
            // offline on its summary screen freezes these values forever, and
            // without the guard the card showed a permanent finished view
            // that neither dismissal nor the hold window could clear — and
            // never against a dismissed recap. Known residue: a mid-session
            // pause within the 0.9 tolerance flashes the finished view until
            // brushing resumes; pause and finish both read idle/no_sector
            // here, the distinguishing bits are masked off upstream. A
            // routine the entity does not report can only come from
            // `routine_length` in the config — without it, a longer routine
            // is measured against the 2-minute default. Older releases
            // deliver `success` directly and pass through unchanged.
            const summaryFresh = !$930552a63f9e9686$export$1a6ef95039f86f17[entityIds.integration]?.broadcast || (Date.now() - Date.parse(hass.states[statusEntityId]?.last_updated ?? '')) / 1000 < $930552a63f9e9686$var$BROADCAST_SILENCE_SECONDS;
            if (sectorsAreUpstreamDecoded && sector === 'no_sector' && !active && summaryFresh && !this._holdDismissed && duration >= (routineLength || (0, $b973a26f761c9c78$export$918b2e620e4fca36)) * 0.9) sector = 'success';
        } else if (routineLength > 0 && active && duration > 0) {
            const sectorDuration = routineLength / numSectors;
            // +1 because _parseRawSectorIndex expects 1-based values (OralB convention)
            const idx = Math.min(numSectors, Math.floor(duration / sectorDuration) + 1);
            sector = String(idx);
        } else if (routineLength > 0 && duration >= routineLength && duration > 0) sector = 'success';
        else sector = 'no_sector';
        // issue #4: while holding a finished session, present it as completed
        // (all zones done, final time) regardless of the now-idle live values.
        if (showCompleted) sector = 'success';
        // A recap that is not on screen takes the session with it. A Sonicare
        // freezes its duration once a session ends and keeps reporting it, so
        // every reading derived from that duration outlives the session it
        // belongs to: the branches above read it as "all zones done", and the
        // timer goes on showing the time the handle stopped at. Both stayed
        // after the × cleared the badge, once the hold window ran out, and on
        // a card opened fresh with that reading already standing.
        //
        // Asked of the recap itself rather than of the reason it is gone, so
        // that every way of losing it is covered. `hold_completed: false` is
        // not one of them: that switches the banner off and says nothing
        // about the session, which the card still shows.
        const sessionWithheld = holdCompleted && !active && !showRecap;
        if (sessionWithheld) sector = 'no_sector';
        // The timer is the one place this shows a reading straight from an
        // entity, so for a few seconds the card prints 0:00 while the sensor
        // behind it still reads 51 - until the handle zeroes it itself. The
        // card is early there, not wrong: the session is not on screen, and
        // nothing else about it is either.
        const displayDuration = sessionWithheld ? 0 : showRecap ? rec.duration : duration;
        // Computed values
        const defaultOrder = numSectors === 6 ? $930552a63f9e9686$export$d18f9bb4634fc18d : $930552a63f9e9686$export$5055f2a665f9cd1e;
        const sectorOrder = config.sector_order?.length === numSectors ? config.sector_order : defaultOrder;
        // Sonicare reports anatomical sectors including revisits (White+,
        // Gum Health), so a zone already finished must stay finished when the
        // reading jumps back. Passed to the resolver as behaviour rather than
        // as an integration name.
        const allowsRevisits = entityIds.integration === 'philips_sonicare_ble' && routineLength > 0;
        const resolved = (0, $19924b6af6e06bb0$export$fbe194d49df99db9)(this._sectorState(), {
            sector: sector,
            active: active,
            zoneCount: sectorOrder.length,
            duration: duration,
            routineLength: routineLength,
            allowsRevisits: allowsRevisits,
            sectorsAreUpstreamDecoded: sectorsAreUpstreamDecoded
        });
        this._applySectorState(resolved.state);
        const correctedIndex = resolved.index;
        const targetDuration = routineLength || (0, $b973a26f761c9c78$export$918b2e620e4fca36);
        // What a recap is measured against: the routine that ran, not the one
        // set now. Switching mode after brushing would otherwise redraw the
        // session against a different length - a 3:20 Gum Health run suddenly
        // reported as 32% of a 2:00 Clean. Falls back to the live reading
        // where the session never recorded one.
        const recapTarget = showRecap && rec.target || targetDuration;
        this._live = {
            duration: displayDuration,
            target: recapTarget
        };
        // A session shown with its touch-ups: the longest part, and the rest.
        const split = showRecap && !sessionWithheld ? (0, $11175987bff6b595$export$a3a17fc6c5fdfef1)(rec) : null;
        const touchUp = split ? {
            first: split.main,
            rest: split.rest
        } : null;
        // A session that stopped early, with no zones to show for it. The
        // card only knows which zones were brushed if it was open at the
        // time - reload the page and that is gone, while the recap itself
        // survives in the reading or the record. The badge then said "4 of 6
        // zones finished" over a ring with nothing marked at all.
        //
        // The count is the one the badge prints, worked out the same way, so
        // the two cannot disagree. Which zones those were is the routine's
        // order, which is what the card already assumes for every handle
        // that reports no sectors of its own. Only where nothing was
        // observed: a session the card did watch keeps what it saw, revisits
        // and all.
        //
        // Zeroed where the session is withheld: on a handle that allows
        // revisits the count is worked out from the running duration and not
        // from `sector`, so clearing the sector alone left every zone marked.
        // The two cases cannot overlap - `showAborted` needs a recap on
        // screen, `sessionWithheld` needs none.
        // A session opened from the week or the day that is not the one the
        // handle last reported: the zones and "complete" the live reading
        // holds belong to that other session. A 0:20 from days ago showed
        // the whole ring green because the newest session was complete.
        // Its own zones come from its length, as for any unwatched session.
        const foreignRec = !!borrowed && !(this._completed && Math.abs(borrowed.endedAt - this._completedAt) <= this.constructor.RECORD_CLOCK_SLACK_MS);
        const shownSector = foreignRec ? rec.isFull ? 'success' : null : sector;
        const doneCount = sessionWithheld ? 0 : foreignRec ? rec.isFull ? sectorOrder.length : Math.min(sectorOrder.length, Math.floor(displayDuration / (recapTarget / sectorOrder.length))) : showAborted && !resolved.doneCount ? Math.min(sectorOrder.length, Math.floor(displayDuration / (recapTarget / sectorOrder.length))) : resolved.doneCount;
        const shownIndex = foreignRec ? -1 : correctedIndex;
        const sectorClassData = this._getSectorData(shownSector, shownIndex, sectorOrder, doneCount);
        const sectorLabel = this._getSectorLabel(shownSector, shownIndex, sectorOrder);
        const isSuccess = shownSector === 'success';
        // The zones the brush rated itself take the place of those worked out
        // from the time.
        const zones = showRecap && !sessionWithheld ? this._zonesFor(hass, rec) : null;
        const brushHeard = !active && this._awaiting(hass);
        // Said in the place of the newest session's banner, so not over what
        // somebody has just picked there; the week and today cards have none.
        const awaiting = brushHeard && !showRecap && !showCharging && !historyCard && !this._pick && !this._give && !this._giveDone;
        const batteryColor = batteryUnavailable ? 'muted' : this._getBatteryChipColor(batteryLevel);
        const statusCharging = status === 'charging' || status === 'charge';
        // Most handles say so in their status; oclean_ble has a charging
        // sensor of its own instead. Only the battery glyph takes that one:
        // a handle reporting "charging" is awake and talking, a charging
        // sensor that holds its last value says nothing about the link.
        const batteryIsCharging = statusCharging || !!entityIds.charging && hass.states[entityIds.charging]?.state === 'on';
        const batteryIconName = batteryUnavailable ? 'mdi:battery-unknown' : this._getBatteryIcon(batteryLevel, batteryIsCharging);
        const pressureColor = this._getPressureColor(pressure);
        const pressureClass = this._getPressureClass(pressure);
        const intensityColor = this._getIntensityColor(intensity);
        // oclean_ble names a programme it does not know by its number.
        const modeUnavailable = mode === 'unavailable' || mode === 'unknown' || mode === 'N/A' || entityIds.integration === 'oclean_ble' && /^\d+$/.test(mode);
        const modeMissing = !entityIds.mode && !entityIds.mode_select || modeUnavailable && entityIds.integration === 'oclean_ble';
        const modeIcon = modeUnavailable ? 'mdi:brush-variant' : this._getModeIcon(mode);
        const modeLabel = modeUnavailable ? "\u2013" : this._getModeLabel(mode);
        const progressPct = showCompleted ? 100 : Math.min(100, Math.round(displayDuration / recapTarget * 100));
        // The bar is divided by the routine's own steps where they are
        // known, and by the zone count everywhere else. Deliberately not
        // `numSectors`, which counts zones and is right for the ring, the
        // zone order and the "x of y" sentence - only the bar is about
        // pacing. `num_sectors` in the configuration overrides the zone
        // count for those, not this: how often the handle buzzes is the
        // handle's business, not a display setting.
        const segmentSeconds = (showRecap ? rec.stepSeconds || liveStepSeconds : liveStepSeconds) || Array.from({
            length: numSectors || 1
        }, ()=>1);
        const segmentTotal = segmentSeconds.reduce((sum, value)=>sum + value, 0);
        // The time-based fill, sliced into one sub-bar per step so the
        // boundaries are visible - and each sub-bar as wide as its step is
        // long, so an uneven routine draws uneven segments.
        let elapsedShare = 0;
        const segments = segmentSeconds.map((seconds)=>{
            const start = elapsedShare / segmentTotal;
            elapsedShare += seconds;
            const end = elapsedShare / segmentTotal;
            return {
                seconds: seconds,
                pct: Math.max(0, Math.min(100, (progressPct / 100 - start) / (end - start) * 100))
            };
        });
        const statusKey = 'status_' + statusSlug;
        const displayStatus = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, statusKey) !== statusKey ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, statusKey) : status.replace(/_/g, ' ');
        const pressureKey = 'pressure_' + String(pressure).toLowerCase();
        const displayPressure = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, pressureKey) !== pressureKey ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, pressureKey) : pressure.replace(/_/g, ' ');
        const intensityKey = 'intensity_' + String(intensity).toLowerCase();
        const displayIntensity = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, intensityKey) !== intensityKey ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, intensityKey) : intensity.replace(/_/g, ' ');
        // A brush just heard from is there, whenever it was last read.
        const btConnected = brushHeard || $930552a63f9e9686$export$c7389aaeaea1415e({
            integration: entityIds.integration,
            connectionState: entityIds.ble_connected ? hass.states[entityIds.ble_connected]?.state ?? 'off' : null,
            status: status,
            lastUpdated: entityIds.last_sync ? hass.states[entityIds.last_sync]?.state : statusEntityId ? hass.states[statusEntityId]?.last_updated : null,
            now: Date.now()
        });
        const btActive = active || statusCharging;
        // Stored sessions being read: a sync shown below, or only the
        // session that just ended, which shows nothing else.
        const historyAttrs = entityIds.session_history ? hass.states[entityIds.session_history]?.attributes || {} : {};
        const btReading = !!(historyAttrs.syncing || historyAttrs.fetching);
        // Charging station (oralb_live): the handle talks through an iO Sense
        // instead of holding its single BLE slot for us. Both facts sit on the
        // main entity, so no extra entity lookup is needed. Deliberately not a
        // health signal — an idle station is the normal state between sessions,
        // and losing it only degrades the integration to advertisements.
        const baseAttrs = hass.states[entityIds.base_entity]?.attributes || {};
        const hasCharger = !!baseAttrs.charger_address;
        const viaCharger = baseAttrs.data_source === 'charger_bridge';
        // Its record, with the pressure, may still be on its way from the
        // handle. An older one opened from the day views has all it will get.
        const recapReading = !dailyView && (!opened || this._completed && rec.at === this._completedAt) ? this._readingSign(hass) : '';
        // Age line under the done badge ("2 h ago") — a held recap must not
        // read as a just-finished session the next morning. Ticks via the
        // existing 1 s interval.
        const completedAgo = showRecap && rec.at > 0 ? this._ageText(hass, rec.at) : '';
        // The relative time answers "recently or not", which is what the
        // badge is for. When that is not enough - was it this morning or
        // last night - the exact time is one hover away rather than a
        // second line nobody reads.
        const completedAtLabel = showRecap && rec.at > 0 ? (0, $c32e617c3becedab$export$8b492ed8828f789c)(hass, rec.at) : '';
        // Where the recap came from. The three sources differ in what they
        // are worth - one was watched happening, one was worked out from
        // recorded history, and one is the brush's own record - and that is
        // worth being able to find out when a reading surprises somebody.
        const completedSourceLabel = showRecap ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, {
            device: rec.fromStore ? 'recap_source_device' : 'recap_source_counted',
            history: 'recap_source_history',
            reading: 'recap_source_reading'
        }[rec.source] || 'recap_source_live') : '';
        // ---- Configurable property placement (chips + corners) ----
        const layout = $930552a63f9e9686$export$367d6925611d406e(this._normalizeLayout(config), entityIds);
        const POS_CLASS = {
            top_left: 'tl',
            top_right: 'tr',
            bottom_left: 'bl',
            bottom_right: 'br'
        };
        const brushheadPct = brushheadWear !== null ? Math.round(100 - brushheadWear) : null;
        const scoreState = entityIds.score ? hass.states[entityIds.score]?.state : null;
        const scoreAvailable = scoreState && scoreState !== 'unavailable' && scoreState !== 'unknown';
        // Star shape and colour both step with the score so the icon still
        // reads in the compact layout (non-numeric scores keep the
        // neutral full gold star).
        const scoreNum = parseFloat(scoreState);
        const scoreTier = !scoreAvailable || isNaN(scoreNum) || scoreNum >= 85 ? 2 : scoreNum >= 60 ? 1 : 0;
        const scoreIcon = [
            'mdi:star-outline',
            'mdi:star-half-full',
            'mdi:star'
        ][scoreTier];
        const scoreColor = [
            'red',
            'amber',
            'gold'
        ][scoreTier];
        // The handle's own display face, latched at the end of the session and
        // shown in the done badge. Undecoded values carry `code` and render a
        // question mark with the raw value, so users can report what their
        // handle actually showed (issue #20).
        // The badge's glyph slot holds whichever verdict the handle gave. The
        // two can never collide - the face is oralb_live, the score is Xiaomi -
        // so they share the place rather than competing for it. That is also
        // why show_verdict is a plain on/off and not a choice between the two:
        // on any given device there is only ever one candidate, so "show the
        // face instead of the score" would be a setting with nothing to switch.
        const showVerdict = showRecap && config.show_verdict !== false;
        // A handle that shows no face of its own can still be given a verdict,
        // but it has to be ours rather than the device's - computed from what
        // the session was, and said to be ours on the badge.
        //
        // Measured against the routine rather than in absolute seconds: two
        // minutes is a whole session on one handle and half of one on
        // another. Pressure only ever lowers the verdict - brushing gently is
        // not an achievement, brushing hard is a fault.
        // Not where the device already gives a verdict of its own - a face
        // from the handle or a score from the integration. They share this
        // one slot on the badge, and a computed opinion must not push a
        // reported fact out of it.
        // Only for a recap read from the handle's own record. That is where
        // the two things a verdict needs actually are - the routine this
        // session ran and how much of it was brushed too hard - and a
        // rebuild from recorder rows knows neither.
        // How far the session got is enough for a verdict on its own; how
        // hard it was brushed is what sharpens the top of the scale.
        //
        // The best face is reserved for the pressure reading, because it is
        // the one thing the clock cannot say: "ran its course" and "ran its
        // course and was brushed gently" are different sessions, and only
        // the second deserves the best of four faces. Without the reading
        // the card gives the best its data supports rather than the best
        // there is - and never praises a session brushed hard throughout for
        // having lasted, which is what a duration-only top mark would do.
        const { recapFace: recapFace, recapScore: recapScore, recapPressure: recapPressure, badgeToneClass: badgeToneClass } = this._verdictOf(hass, rec, targetDuration, showVerdict, showAborted);
        // Brush head type (issue #13): the type sensor carries the short
        // family name as an attribute - one source for every head type.
        // Integrations without it get the full formatted enum text (two-line).
        // Hidden while no head is attached (state unknown), matching the wear
        // reading.
        const headTypeState = entityIds.brushhead_type ? hass.states[entityIds.brushhead_type] : null;
        const headTypeAttrs = headTypeState?.attributes || {};
        // A head not on the handle has its kind from the list, which spells
        // family and letter as one: "Clean (C)".
        const myType = headOnHandle ? null : /^(.*?)(?: \(\w\))?$/.exec(this._headTypeName(hass, myHead?.type));
        const headTypeLabel = myType ? myType[1] || null : headTypeState && headTypeState.state !== 'unavailable' && headTypeState.state !== 'unknown' ? headTypeAttrs.family_name || (hass.formatEntityState ? hass.formatEntityState(headTypeState) : headTypeState.state) : null;
        const headTypeWrap = headTypeLabel && !myType && !headTypeAttrs.family_name;
        // Quieter while it is not on the handle, in the colour of its wear.
        const headAway = headOnHandle ? '' : 'head-away';
        const headTitle = headOnHandle ? '' : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_off_handle');
        const showHead = (entity)=>headOnHandle ? this._showMoreInfo(entity) : this._toggleHeads(true);
        // Shared brush-head glyph (chip icon and corner marker): the head
        // capsule in side view — bristles sticking out sideways, the typical
        // Sonicare silhouette. The fill steps in quarters instead of tracking
        // the exact percentage: at icon size a continuous fill is unreadable,
        // discrete jumps are not.
        // Head value display (issue #14): % remaining (default), % used, or
        // the integration's estimated sessions left. Sessions fall back to
        // remaining when the sensor is missing or unreadable; the glyph fill
        // and colour always follow wear.
        const headSessionsRaw = entityIds.brushhead_sessions && headOnHandle ? parseInt(hass.states[entityIds.brushhead_sessions]?.state) : NaN;
        const headValue = config.head_display === 'used' && brushheadWear !== null ? `${Math.round(brushheadWear)}%` : config.head_display === 'sessions' && Number.isFinite(headSessionsRaw) ? `${headSessionsRaw}\xd7` : `${brushheadPct}%`;
        const bhSteps = brushheadPct > 75 ? 4 : brushheadPct > 50 ? 3 : brushheadPct > 25 ? 2 : 1;
        const bhClipY = 30 - bhSteps * 7.5;
        const bhColor = this._getBrushheadColor(brushheadWear);
        const bhFill = $930552a63f9e9686$export$23b2f208c76e2ad[bhColor];
        // Both shapes of the head glyph, told apart by what fills it. The wear
        // reading fills to its percentage; a countdown fills to its tier,
        // because Oral-B reports no lifetime total to take a proportion of.
        // `fill` of null would draw the bare capsule, which nothing asks
        // for: an unfilled glyph reads as a worn head.
        const headSvg = (fill = bhFill, steps = bhSteps)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <svg viewBox="0 0 24 30" class="brushhead-svg">
                <defs>
                    <clipPath id="bh-fill-${this._bhClipId}-${steps}">
                        <rect x="0" y="${30 - steps * 7.5}" width="24" height="${steps * 7.5}"/>
                    </clipPath>
                </defs>
                <path d="M11,5 C11,1.5 13,0 15.5,0 C18,0 20,1.5 20,5 L20,25 C20,28.5 18,30 15.5,30 C13,30 11,28.5 11,25 Z" fill="none" stroke="var(--secondary-text-color, #888)" stroke-width="2"/>
                <path d="M11,5 C11,1.5 13,0 15.5,0 C18,0 20,1.5 20,5 L20,25 C20,28.5 18,30 15.5,30 C13,30 11,28.5 11,25 Z" fill="${fill || 'none'}" opacity="0.8" clip-path="url(#bh-fill-${this._bhClipId}-${steps})"/>
                <line x1="10.5" y1="4" x2="3" y2="4" stroke="var(--secondary-text-color, #888)" stroke-width="1.7"/>
                <line x1="10.5" y1="8" x2="2.5" y2="8" stroke="var(--secondary-text-color, #888)" stroke-width="1.7"/>
                <line x1="10.5" y1="12" x2="3" y2="12" stroke="var(--secondary-text-color, #888)" stroke-width="1.7"/>
                <line x1="10.5" y1="16" x2="4.5" y2="16" stroke="var(--secondary-text-color, #888)" stroke-width="1.7"/>
            </svg>`;
        // What the two counters show and how urgently. The thresholds are on
        // the remainder itself, not on a percentage of anything: "under three
        // days left" is a statement about what is left and needs no lifetime
        // total, which is exactly what makes it honest here.
        // Inclusive at both edges of the warning band: exactly fourteen days
        // left is the last day of the fortnight, not the first day past it,
        // and exactly three is the day the warning is for.
        const refillColor = (value, warn, bad)=>value < bad ? 'red' : value <= warn ? 'amber' : 'green';
        const daysColor = refillDays === null ? 'green' : refillColor(refillDays, 14, 3);
        const hoursColor = refillHours === null ? 'green' : refillColor(refillHours, 2, 0.5);
        // The handle reports fractions the sensor passes through untouched
        // (4.98916666666667 h). One decimal while that still says something,
        // whole hours once it does not.
        const daysValue = refillDays === null ? '' : `${Math.round(refillDays)} d`;
        const hoursValue = refillHours === null ? '' : `${refillHours < 10 ? (0, $c32e617c3becedab$export$845857f28dc08744)(hass, refillHours, 1) : Math.round(refillHours)} h`;
        const batteryTimeValue = batteryMinutes === null ? '' : $930552a63f9e9686$export$1bff3f72e486e1b(batteryMinutes, hass);
        // Oral-B Live marks the estimate as assumed after a restart and while
        // the brush sleeps, which is most of the time between sessions. Hidden
        // it would hardly ever be seen; greyed it is the last known value.
        const batteryTimeColor = entityIds.battery_time && $930552a63f9e9686$export$74f91af05edc8ac1(hass.states[entityIds.battery_time]) ? 'muted' : batteryColor;
        // One slot, two shapes: a wear percentage where the handle reports
        // one, otherwise Oral-B's day counter. Never both — no handle offers
        // both, and the label says which is on screen.
        const headIsCountdown = brushheadPct === null && refillDays !== null;
        const headEntity = headIsCountdown ? entityIds.head_age || entityIds.refill_days : entityIds.brushhead_wear;
        // Where the handle counts from a reset, the reading opens it.
        const canResetHead = (headIsCountdown || !!entityIds.head_changed) && !!entityIds.head_reset && !!hass.states[entityIds.head_reset] && hass.states[entityIds.head_reset].state !== 'unavailable';
        // A question left open is not answered later, and brushing ends it.
        if (this._reset && !this._resetting && (active || !canResetHead && this._reset.step === 'ask')) this._reset = null;
        // A brush that waits for the day of its head asks by itself, until it
        // is told or the question is put away. Nobody looks for a new reading.
        const headAsks = canResetHead && !historyCard && hass.states[entityIds.head_changed]?.state === 'unknown' && [
            ...layout.chips,
            ...Object.values(layout.corners)
        ].includes('brush_head');
        if (headAsks && !active && !this._reset && !this._headAskedBefore()) this._reset = {
            step: 'info',
            asked: true
        };
        if (!headAsks && this._reset?.asked) this._reset = null;
        const openHead = ()=>canResetHead ? this._toggleReset() : showHead(headEntity);
        const headCaret = canResetHead ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="mode-caret"> ${this._reset ? "\u25B4" : "\u25BE"}</span>` : '';
        const headLabel = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, headIsCountdown ? 'chip_head_days' : 'chip_head');
        // Nothing counted yet: a dash, which opens the panel to begin.
        const headUnset = !headIsCountdown && brushheadPct === null && canResetHead;
        const headShown = headIsCountdown ? daysValue : headAsks ? '+' : headUnset ? "\u2013" : headValue;
        const headColor = headIsCountdown ? daysColor : headAsks ? 'blue' : headUnset ? 'muted' : bhColor;
        // The countdown fills to its tier: three quarters, two, one. The
        // handle reports only what is left, never the total, so a proportion
        // would need a scale invented for it - and the tiers are the scale
        // the card already stands behind, stated once as colour and once as
        // height. Never full, which would read as a fresh head, and never
        // empty, which would read as a spent one.
        const countdownSteps = {
            green: 3,
            amber: 2,
            red: 1
        };
        const headGlyph = ()=>headIsCountdown ? headSvg($930552a63f9e9686$export$23b2f208c76e2ad[daysColor], countdownSteps[daysColor]) : headUnset ? headSvg(null, 0) : headSvg(bhFill);
        const headAvailable = headIsCountdown || brushheadPct !== null || headUnset;
        // A property rendered as a full chip. Returns '' when the reading is
        // absent on this device, so the slot collapses instead of showing '–'.
        const chipEl = (prop)=>{
            switch(prop){
                case 'battery':
                    if (!entityIds.battery) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip" role="button" tabindex="0" @click="${()=>this._showMoreInfo(entityIds.battery)}">
                        <div class="chip-icon ${batteryColor}"><ha-icon icon="${batteryIconName}"></ha-icon></div>
                        <span class="chip-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_battery')}</span>
                        <div class="chip-value ${batteryColor}">${batteryUnavailable ? "\u2013" : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${batteryLevel}%`}</div>
                    </div>`;
                case 'pressure':
                    if (!pressureEntity) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip" role="button" tabindex="0" @click="${()=>this._showMoreInfo(pressureEntity)}">
                        ${this._pressureBars(pressureClass)}
                        <span class="chip-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_pressure')}</span>
                        <div class="chip-value ${pressureColor}">${displayPressure}</div>
                    </div>`;
                case 'intensity':
                    if (!intensityEntity) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip" role="button" tabindex="0" @click="${()=>this._showMoreInfo(intensityEntity)}">
                        <div class="chip-icon ${intensityColor}">${this._intensityDial(intensity)}</div>
                        <span class="chip-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_intensity')}</span>
                        <div class="chip-value ${intensityColor}">${displayIntensity}</div>
                    </div>`;
                case 'mode':
                    if (modeMissing) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip mode-chip-wrap ${canSelectMode ? 'selectable' : ''}" role="button" tabindex="0" @click="${(e)=>this._handleModeChipClick(e)}">
                        <div class="chip-icon ${modeUnavailable ? 'muted' : 'blue'}"><ha-icon icon="${modeIcon}"></ha-icon></div>
                        <span class="chip-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_mode')}</span>
                        <div class="chip-value ${modeUnavailable ? '' : 'blue'}">${modeLabel}${canSelectMode ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="mode-caret"> ▾</span>` : ''}</div>
                        ${this._showModeDropdown && canSelectMode ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                            <div class="dropdown-backdrop" @click="${(e)=>{
                        e.stopPropagation();
                        this._closeModeDropdown();
                    }}"></div>
                            <div class="mode-dropdown${this._modeDropdownUp ? ' up' : ''}${this._modeDropdownStart ? ' start' : ''}" style="${this._modeDropdownShift ? `margin-${this._modeDropdownStart ? 'left' : 'right'}: -${Math.round(this._modeDropdownShift)}px` : ''}">
                                ${modeOptions.map((opt)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                                    <div class="mode-option ${opt === mode ? 'active' : ''}" role="button" tabindex="0"
                                         @click="${(e)=>{
                            e.stopPropagation();
                            this._selectMode(opt);
                        }}">
                                        <ha-icon icon="${this._getModeIcon(opt)}"></ha-icon>
                                        <span>${this._getModeLabel(opt)}</span>
                                    </div>
                                `)}
                            </div>
                        ` : ''}
                    </div>`;
                case 'score':
                    if (!scoreAvailable) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip" role="button" tabindex="0" @click="${()=>this._showMoreInfo(entityIds.score)}">
                        <div class="chip-icon ${scoreColor}"><ha-icon icon="${scoreIcon}"></ha-icon></div>
                        <span class="chip-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_score')}</span>
                        <div class="chip-value ${scoreColor}">${scoreState}</div>
                    </div>`;
                case 'brush_head':
                    if (!headAvailable) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip ${headAway}" title="${headTitle}" role="button" tabindex="0" @click="${openHead}">
                        <div class="chip-icon">${headGlyph()}</div>
                        <span class="chip-label">${headLabel}</span>
                        <div class="chip-value prose ${headColor}">${headShown}${headCaret}</div>
                    </div>`;
                case 'head_time':
                    if (refillHours === null) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip" role="button" tabindex="0" @click="${()=>this._showMoreInfo(entityIds.refill_brushing_time)}">
                        <div class="chip-icon">${headSvg($930552a63f9e9686$export$23b2f208c76e2ad[hoursColor], countdownSteps[hoursColor])}</div>
                        <span class="chip-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_head_time')}</span>
                        <div class="chip-value prose ${hoursColor}">${hoursValue}</div>
                    </div>`;
                case 'battery_time':
                    if (batteryMinutes === null) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip" role="button" tabindex="0" @click="${()=>this._showMoreInfo(entityIds.battery_time)}">
                        <div class="chip-icon ${batteryTimeColor}"><ha-icon icon="mdi:battery-clock"></ha-icon></div>
                        <span class="chip-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_battery_time')}</span>
                        <div class="chip-value prose ${batteryTimeColor}">${batteryTimeValue}</div>
                    </div>`;
                case 'head_type':
                    if (!headTypeLabel) return '';
                    return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="chip named ${headAway}" title="${headTitle}" role="button" tabindex="0" @click="${()=>showHead(entityIds.brushhead_type)}">
                        <div class="chip-icon"><ha-icon icon="mdi:toothbrush"></ha-icon></div>
                        <span class="chip-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_head_type')}</span>
                        <div class="chip-value prose ${headTypeWrap ? 'wrap' : ''}">${headTypeLabel}</div>
                    </div>`;
                default:
                    return '';
            }
        };
        // A property rendered as a compact corner marker (icon + label + value).
        // brush_head keeps its richer fill glyph; everything else is icon+value.
        const cornerEl = (pos, prop)=>{
            const cls = POS_CLASS[pos];
            if (prop === 'brush_head') {
                if (!headAvailable) return '';
                return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="card-corner ${cls} brushhead-indicator ${headAway}" title="${headTitle}" role="button" tabindex="0" @click="${openHead}">
                    ${headGlyph()}
                    <span class="corner-lbl">${headLabel}</span>
                    <span class="corner-val ${headColor}">${headShown}${headCaret}</span>
                </div>`;
            }
            if (prop === 'head_time') {
                if (refillHours === null) return '';
                return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="card-corner ${cls} brushhead-indicator" role="button" tabindex="0" @click="${()=>this._showMoreInfo(entityIds.refill_brushing_time)}">
                    ${headSvg($930552a63f9e9686$export$23b2f208c76e2ad[hoursColor], countdownSteps[hoursColor])}
                    <span class="corner-lbl">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_head_time')}</span>
                    <span class="corner-val ${hoursColor}">${hoursValue}</span>
                </div>`;
            }
            const marker = (entityId, icon, colorClass, label, value, open = ()=>this._showMoreInfo(entityId), extra = '', title = '')=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="card-corner ${cls} ${extra}" title="${title}" role="button" tabindex="0" @click="${open}">
                    <ha-icon class="corner-ico ${colorClass}" icon="${icon}"></ha-icon>
                    <span class="corner-lbl">${label}</span>
                    <span class="corner-val ${colorClass}">${value}</span>
                </div>`;
            // Same marker, but for the readings the card draws itself rather
            // than picking from MDI.
            const glyphMarker = (entityId, glyph, colorClass, label, value)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="card-corner ${cls}" role="button" tabindex="0" @click="${()=>this._showMoreInfo(entityId)}">
                    <span class="corner-ico ${colorClass}">${glyph}</span>
                    <span class="corner-lbl">${label}</span>
                    <span class="corner-val ${colorClass}">${value}</span>
                </div>`;
            switch(prop){
                case 'battery':
                    if (!entityIds.battery) return '';
                    return marker(entityIds.battery, batteryIconName, batteryColor, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_battery'), batteryUnavailable ? "\u2013" : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${batteryLevel}%`);
                case 'battery_time':
                    if (batteryMinutes === null) return '';
                    return marker(entityIds.battery_time, 'mdi:battery-clock', batteryTimeColor, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_battery_time'), batteryTimeValue);
                case 'pressure':
                    if (!pressureEntity) return '';
                    return glyphMarker(pressureEntity, this._pressureBars(pressureClass), pressureColor, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_pressure'), displayPressure);
                case 'intensity':
                    if (!intensityEntity) return '';
                    return glyphMarker(intensityEntity, this._intensityDial(intensity), intensityColor, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_intensity'), displayIntensity);
                case 'mode':
                    if (modeMissing) return '';
                    return marker(entityIds.mode_select || entityIds.mode, modeIcon, modeUnavailable ? 'muted' : 'blue', (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_mode'), modeLabel);
                case 'score':
                    if (!scoreAvailable) return '';
                    return marker(entityIds.score, scoreIcon, scoreColor, (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_score'), scoreState);
                case 'head_type':
                    if (!headTypeLabel) return '';
                    // Fallback labels ride 'wrap' through the colorClass slot:
                    // two-line value, no color. Short labels fit as-is.
                    return marker(entityIds.brushhead_type, 'mdi:toothbrush', headTypeWrap ? 'wrap' : '', (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'chip_head_type'), headTypeLabel, ()=>showHead(entityIds.brushhead_type), headAway, headTitle);
                default:
                    return '';
            }
        };
        // The week card is the week alone.
        const chipEls = historyCard ? [] : layout.chips.map(chipEl).filter((x)=>x !== '');
        const [topLeftEl, topRightEl, bottomLeftEl, bottomRightEl] = [
            'top_left',
            'top_right',
            'bottom_left',
            'bottom_right'
        ].map((pos)=>layout.corners[pos] && !historyCard ? cornerEl(pos, layout.corners[pos]) : '');
        // Opened from the tile, the header holds the button back to it.
        const showHeader = config.show_header !== false || !!this._tileOpen;
        // Surface high-pressure warnings simultaneously in the header, around the
        // teeth, and at the timer for at-a-glance visibility while brushing.
        const pressingHard = active && !!pressureEntity && pressureClass === 'p-high';
        // Show active brush status in the header, or today's progress while idle
        // (unless the today view already displays it as its own heading).
        const todayOnScreen = dailyView && !showCharging && !this._dayAll && this._idleView(config) !== 'week';
        const restingNow = [
            'idle',
            'standby',
            'off',
            'sleeping',
            'sleep',
            'charging',
            'charge',
            'shutdown',
            'background'
        ].includes(String(statusSlug).toLowerCase());
        // A state Oral-B Live only retained says nothing about the handle now.
        const heard = btConnected && !(entityIds.integration === 'oralb_live' && baseAttrs.assumed_state === true);
        // The station holds the connection where the data comes through it.
        const near = heard && !viaCharger && !$930552a63f9e9686$export$e5d1dae7d21bae4e({
            integration: entityIds.integration,
            liveConnection: baseAttrs.live_connection
        });
        const link = this._link(hass, entityIds, {
            bluetooth: !heard ? 'conn_bt_disconnected' : near ? 'conn_bt_near' : viaCharger ? btActive ? 'conn_bt_charger_active' : 'conn_bt_charger_connected' : btReading ? 'conn_bt_reading' : btActive ? 'conn_bt_active' : 'conn_bt_connected',
            charger: !hasCharger ? '' : viaCharger ? 'conn_via_charger' : 'conn_charger_paired',
            connected: heard,
            near: near,
            reading: btReading,
            live: btConnected && btActive
        });
        // The cards with days alone keep them on screen while the handle is being
        // connected, and say so in the header instead of a whole screen for it.
        const linking = historyCard && activity === 'initializing';
        if (linking) link.linking = true;
        // The warning stands alone: next to the status it was cut off on narrow cards.
        const headerState = pressingHard ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_legend_high') : linking ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'status_initializing') : !active && restingNow && dailySessions !== null && !todayOnScreen ? this._todayText(hass, dailySessions) : displayStatus;
        if (this._tileShown()) {
            const time = this._formatTime(displayDuration);
            if (active) return this._renderTile(hass, {
                name: tileName,
                link: link,
                tone: pressingHard ? 'active hard' : 'active',
                warn: pressingHard,
                line: pressingHard ? headerState : [
                    sectorLabel,
                    modeUnavailable ? '' : modeLabel
                ].filter(Boolean).join(" \xb7 ") || displayStatus,
                value: time,
                segments: segments
            });
            if (showRecap || isSuccess && !dailyView) // The verdict takes the icon's place; the badges would cover part of it.
            return this._renderTile(hass, {
                name: tileName,
                link: recapFace || recapScore ? null : link,
                tone: {
                    aborted: 'warn',
                    severe: 'hard'
                }[badgeToneClass] || 'good',
                face: recapFace,
                score: recapScore,
                line: (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, showAborted ? 'week_legend_stopped' : zones?.gaps ? 'gaps_title' : 'complete')}${recapPressure}`,
                value: time,
                segments: segments
            });
            const level = batteryUnavailable ? NaN : Number(batteryLevel);
            const seenAt = this._seenAt(hass, entityIds, btConnected);
            const notice = (0, $630245dc668f4c49$export$380609c8beb458fd)({
                charging: chargingNow && linkUp && !(level > (0, $8fe00a792f4b12e4$export$58eae6c602bc5c6b)(config)),
                battery: level,
                headWear: brushheadWear,
                headDays: refillDays,
                seenAt: seenAt,
                now: Date.now()
            });
            const count = dailySessions && this._todayCount(dailySessions);
            const todayLine = count && (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="tile-wide">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_today')} · </span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_count').replace('{n}', count.done).replace('{goal}', count.goal)}`;
            return this._renderTile(hass, {
                name: tileName,
                link: link,
                tone: {
                    charging: 'good',
                    battery: 'warn',
                    head: 'warn'
                }[notice] || '',
                warn: notice === 'battery' || notice === 'head',
                line: notice === 'battery' ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'tile_battery_low') : notice === 'head' ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'tile_head_worn') : notice === 'silent' ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'tile_last_seen').replace('{time}', (0, $c32e617c3becedab$export$a8859a12c9f593b4)(hass, seenAt)) : notice === 'charging' ? displayStatus : count && restingNow ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${todayLine}${count.today ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="tile-wide">${this._streakText(hass, dailySessions, Date.now())}</span>` : ''}` : displayStatus,
                battery: (notice === 'battery' || notice === 'charging') && !batteryUnavailable ? {
                    icon: batteryIconName,
                    text: `${Math.round(level)}%`
                } : null,
                pills: count ? this._tilePills(hass, count.today, count.goal, count.list, sectorOrder.length) : []
            });
        }
        // Show the active zone above the timer, falling back to brush status when the header is hidden.
        const zoneText = zones?.gaps ? '' : sectorLabel || (showHeader ? '' : displayStatus);
        // Too much pressure colors the zone red and is named in the header. Without
        // either of the two it is named under the timer, in place of the target: a
        // line of its own would run into the teeth.
        const warnAtTimer = pressingHard && !(sectorLabel && showHeader);
        const timer = (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            ${zoneText ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="zone-label ${pressingHard ? 'hard' : isSuccess ? 'complete' : ''}">${zoneText}</span>` : ''}
            <div class="timer-display" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'session')}">
                ${this._formatTime(touchUp ? touchUp.first : displayDuration)}
            </div>
            <span class="timer-target ${warnAtTimer ? 'hard' : ''}">${warnAtTimer ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_legend_high') : touchUp ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="timer-touchup">+ ${this._formatTime(touchUp.rest)}</span>` : recapTarget > 0 ? `/ ${this._formatTime(recapTarget)}` : ''}</span>`;
        const openDuration = ()=>this._showMoreInfo(entityIds.duration);
        // 'none' drops the tooth ring for a large standalone timer (compact
        // panel setups); anything else renders the classic teeth graphic.
        const showTeeth = config.tooth_style !== 'none';
        // Chips: configurable via layout.chips (omitted when empty).
        const chipsOnTop = config.chips_position !== 'bottom';
        const chipsRow = chipEls.length ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="chips-row${chipsOnTop ? '' : ' at-bottom'}${chipEls.length === 4 ? ' four-chips' : ''}" @keydown=${$930552a63f9e9686$var$pressKey}>${chipEls}</div>` : '';
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <ha-card class="${[
            (0, $d8078e452c66bdbe$export$22dd5c8a9b99170d)(hass) && 'title-case',
            (0, $630245dc668f4c49$export$c3f9e5a872ef8e7b)(config) && 'week-card',
            (0, $630245dc668f4c49$export$c21ba66af1d28e58)(config) && 'today-card'
        ].filter(Boolean).join(' ')}" style="${this._cardStyle()}" ?data-resting=${!active}>
                <!-- Header -->
                ${showHeader ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="card-header ${this._accentStyle() === 'header' ? 'tinted' : ''}">
                    ${this._headerTile(headerName, headerState, pressingHard ? 'active hard' : active ? 'active' : '', link)}
                    <div class="header-icons" @keydown=${$930552a63f9e9686$var$pressKey}>
                        ${headPerson ? this._headButton(hass, person) : person ? this._orderButton(hass) : ''}
                        <svg class="more-info-btn" viewBox="0 0 24 24" fill="currentColor" stroke="none" role="button" tabindex="0"
                             @click="${()=>this._showDeviceInfo()}">
                            <title>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'conn_device_info')}</title>
                            <circle cx="12" cy="5" r="1.5"/>
                            <circle cx="12" cy="12" r="1.5"/>
                            <circle cx="12" cy="19" r="1.5"/>
                        </svg>
                        ${this._tileCloseButton(hass)}
                    </div>
                </div>` : ''}

                ${headPerson ? this._headProgress(hass, btConnected) : ''}
                ${headPerson ? this._headPanel(hass, person, showHeader) : ''}
                ${person ? this._orderHint(hass, person) : ''}
                ${person && !headPerson ? this._orderPanel(hass) : ''}

                ${chipsOnTop ? chipsRow : ''}
                ${canResetHead && !historyCard ? this._resetPanel(hass, entityIds, headAgeDays) : ''}

                <!-- Tooth visual -->
                <div class="visual-area">
                    ${showCharging ? this._renderCharging(hass, Number(batteryLevel)) : dailyView && this._dayAll ? this._renderDayAll(hass, dailySessions, sectorOrder.length, !!(entityIds.pressure_state || entityIds.pressure)) : dailyView ? this._idleView(config) === 'week' ? this._renderWeekPanel(hass, dailySessions, sectorOrder.length, !!(entityIds.pressure_state || entityIds.pressure)) : this._renderDailyPanel(hass, dailySessions, sectorOrder.length) : showTeeth ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="stage" @keydown=${$930552a63f9e9686$var$pressKey}>
                        <div class="tooth-wrap ${isSuccess ? 'complete' : ''} ${pressingHard ? 'hard' : ''}">
                            ${zones ? (0, $84db147239ed44e7$export$10395582dfff5f86)(zones, this._zonesText(hass, zones, showCompleted)) : (0, $84db147239ed44e7$export$d760b013da4dfa06)(sectorClassData, numSectors)}
                            <div class="center-info" role="button" tabindex="0" @click=${openDuration}>${timer}</div>
                        </div>
                        ${topLeftEl}${topRightEl}${bottomLeftEl}${bottomRightEl}
                    </div>` : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="stage standalone" @keydown=${$930552a63f9e9686$var$pressKey}>
                        <div>${topLeftEl}${bottomLeftEl}</div>
                        <div class="center-info standalone" role="button" tabindex="0" @click=${openDuration}>${timer}</div>
                        <div>${topRightEl}${bottomRightEl}</div>
                    </div>`}

                    ${''}
                    ${!historyCard && (dailyView || showCharging) && (bottomLeftEl || bottomRightEl || !showHeader && !restingStatus) ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="status-row" @keydown=${$930552a63f9e9686$var$pressKey}>
                        <div>${bottomLeftEl}</div>
                        <div class="status-main">${showHeader || restingStatus ? '' : displayStatus}</div>
                        <div>${bottomRightEl}</div>
                    </div>` : ''}

                    <div class="progress-wrap ${historyCard && !opened ? '' : active || isSuccess || showAborted ? 'visible' : ''} ${isSuccess ? 'complete' : ''} ${config.progress_size === 'bold' ? 'bar-bold' : config.progress_size === 'xl' ? 'bar-xl' : ''}">
                        ${zones ? this._zoneBar(zones) : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPct}">
                            ${segments.map((segment)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="progress-seg" style="flex-grow: ${segment.seconds}">
                                        <div class="progress-fill" style="width: ${segment.pct}%"></div>
                                    </div>`)}
                        </div>`}
                        ${zones ? this._zoneList(hass, zones) : ''}
                    </div>
                </div>

                <!-- Day views: the newest session's banner -->
                ${awaiting ? this._renderAwaiting(hass) : ''}
                ${dailyView && !awaiting && (!historyCard || this._giveDone || dailySessions?.some((s)=>this._isPicked(s))) ? this._renderDailyStrip(hass, dailySessions, sectorOrder.length) : ''}

                <!-- Done badge -->
                <div class="done-badge ${(isSuccess || showAborted) && !(historyCard && !opened) ? 'show' : ''} ${badgeToneClass}">
                    ${showRecap && (!opened || this._completed && rec.at === this._completedAt) ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <button class="done-dismiss"
                            @click=${()=>this._dismissHold()}>&times;</button>` : ''}
                    <div class="done-body ${recapFace || recapScore ? '' : 'text-only'} ${dailyEnabled && showRecap ? 'tap' : ''}"
                         title="${dailyEnabled && showRecap ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, this._idleView(config) === 'week' ? 'week_back' : 'daily_back') : ''}"
                         role=${dailyEnabled && showRecap ? 'button' : (0, $31da526ed6c1a4b9$export$45b790e32b2810ee)} tabindex=${dailyEnabled && showRecap ? 0 : (0, $31da526ed6c1a4b9$export$45b790e32b2810ee)} @keydown=${$930552a63f9e9686$var$pressKey}
                         @click=${dailyEnabled && showRecap ? ()=>this._closeDailySession() : null}>
                        ${recapFace ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="done-face">
                            <svg class="done-smiley ${recapFace.color}" viewBox="0 0 24 24"
                                 fill="currentColor">
                                ${recapFace.code ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<title>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'smiley_unknown_hint')}</title>` : recapFace.computed ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<title>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'verdict_computed')}</title>` : ''}
                                <path d="${recapFace.path}"/>
                            </svg>
                            ${recapFace.code ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="done-face-code">${recapFace.code}</span>` : ''}
                        </div>` : recapScore ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="done-face">
                            <ha-icon class="done-score ${recapScore.color}"
                                     icon="${recapScore.icon}"></ha-icon>
                            <span class="done-face-value ${recapScore.color}">${recapScore.value}</span>
                        </div>` : ''}
                        ${dailyEnabled && showRecap ? this._navIcon(this._idleView(config) === 'week' ? (0, $3cb0a15594fd43d6$export$53de1e1611bbda27).week : (0, $3cb0a15594fd43d6$export$53de1e1611bbda27).today) : ''}
                        ${dailyEnabled && showRecap && !opened && this._completedAt > 0 ? (()=>{
            // How long the end screen still stands: a bar
            // running down to the day view.
            const total = this._summaryMs(config) / 1000;
            const gone = Math.max(0, (Date.now() - this._summaryAnchor()) / 1000);
            return total > 0 ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="done-countdown" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_back')}">
                                <span style="animation-duration: ${total}s; animation-delay: -${Math.min(gone, total).toFixed(1)}s"></span></span>` : '';
        })() : ''}
                        <div class="done-text">
                            ${showAborted ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                            <p><span title="${completedSourceLabel}">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'aborted_title')}</span>${completedAgo ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` <span class="done-age" title="${completedAtLabel}">(${completedAgo})</span>` : ''}</p>
                            <span>${zones ? this._zonesText(hass, zones, false) : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'aborted_zones').replace('{x}', Math.min(numSectors || 4, Math.floor(displayDuration / (recapTarget / (numSectors || 4))))).replace('{y}', numSectors || 4)}${recapPressure}${recapReading}</span>` : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                            <p><span title="${completedSourceLabel}">${recapFace || recapScore || zones?.gaps ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`&#10003; `}${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, zones?.gaps ? 'gaps_title' : 'done_title')}</span>${completedAgo ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` <span class="done-age" title="${completedAtLabel}">(${completedAgo})</span>` : ''}</p>
                            <span>${zones ? this._zonesText(hass, zones, true) : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'done_zones')}${recapPressure}${recapReading}</span>`}
                        </div>
                    </div>
                </div>

                ${chipsOnTop ? '' : chipsRow}
            </ha-card>
        `;
    }
    /**
     * The daily view in place of the teeth: one ring per session today,
     * filled against the routine that session ran (green complete, amber
     * stopped early), a dashed ring for each session still to come.
     */ // The brush on its charger: a battery filling up, with the level under it.
    // A tap puts it away until the brush next starts charging.
    _renderCharging(hass, level) {
        const pct = Number.isFinite(level) ? Math.max(0, Math.min(100, Math.round(level))) : 0;
        const full = pct >= 100;
        const bubbles = [
            {
                size: 3,
                top: 20,
                left: 15,
                dur: 2.5,
                delay: 0
            },
            {
                size: 5,
                top: 45,
                left: 30,
                dur: 3,
                delay: 0.8
            },
            {
                size: 2,
                top: 65,
                left: 50,
                dur: 2.2,
                delay: 1.5
            },
            {
                size: 4,
                top: 35,
                left: 10,
                dur: 3.5,
                delay: 2
            },
            {
                size: 3,
                top: 55,
                left: 40,
                dur: 2.8,
                delay: 0.4
            }
        ];
        const label = full ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'charging_full') : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'status_charging');
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="charging-wrap ${full ? 'full' : ''}" role="button" tabindex="0" aria-label="${label}: ${pct}%"
                @keydown=${$930552a63f9e9686$var$pressKey} @click=${()=>{
            this._chargingDismissed = true;
            this.requestUpdate();
        }}>
                <div class="charging-battery" role="img" aria-label="${label}: ${pct}%">
                    <div class="charging-cap"></div>
                    <div class="charging-body">
                        <div class="charging-liquid" style="width:${pct}%">
                            ${pct > 0 && !full ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="charging-wave">
                                <div class="charging-wave-inner">
                                    <svg viewBox="0 0 14 200" preserveAspectRatio="none" style="width:14px;height:100%">
                                        <path d="M7,0 Q0,12.5 7,25 Q14,37.5 7,50 Q0,62.5 7,75 Q14,87.5 7,100 Q0,112.5 7,125 Q14,137.5 7,150 Q0,162.5 7,175 Q14,187.5 7,200 L0,200 L0,0 Z" fill="var(--charge-color)"/>
                                    </svg>
                                </div>
                            </div>` : ''}
                            ${full ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="charging-bubbles">
                                ${bubbles.map((b)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="charging-bubble"
                                    style="width:${b.size}px;height:${b.size}px;top:${b.top}%;left:${b.left}%;animation-duration:${b.dur}s;animation-delay:${b.delay}s"></div>`)}
                            </div>`}
                        </div>
                        <div class="charging-bolt">
                            <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                        </div>
                    </div>
                </div>
                <div class="charging-pct">${pct}%</div>
                <div class="charging-sub">
                    <span>${label}</span>
                    ${full ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="charging-dots" aria-hidden="true"><span class="charging-dot"></span><span class="charging-dot"></span><span class="charging-dot"></span></span>`}
                </div>
            </div>`;
    }
    _renderDailyPanel(hass, sessions, zones) {
        const page = this._dayPage || 0;
        const shown = this._shiftDay((0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(Date.now()), page);
        const today = (0, $f6f75536ca790a95$export$429214786a3bb828)(sessions, shown);
        const own = today.filter((s)=>!s.unsure);
        const goal = this._dailyGoal();
        const total = own.reduce((sum, s)=>sum + s.duration, 0);
        const ring = (s)=>this._dayRing(hass, s, zones);
        // The session going on right now, on today's page only (and only the
        // today card is on screen then).
        const live = this._liveSince && !page ? (0, $11175987bff6b595$export$237466b926e29c8d)(this._liveSince, this._parts()) : null;
        return this._renderDailyRings(hass, sessions, ring, today, goal, total, shown, page, zones, live);
    }
    /** The session going on: the ring fills towards the routine, with its time. */ _liveSlot(hass, path = null) {
        const { duration: duration, target: target } = this._live;
        const c = 2 * Math.PI * 44;
        const frac = Math.min(1, duration / target);
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="daily-slot live"><svg class="daily-ring live" viewBox="0 0 120 120" role="img"
                aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_place_live')} · ${this._formatTime(duration)}">
                <circle cx="60" cy="60" r="44" class="daily-track"/>
                ${frac > 0 ? (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<circle cx="60" cy="60" r="44" class="daily-arc"
                    stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - frac)}"
                    transform="rotate(-90 60 60)"/>` : ''}
                <text x="60" y="69" class="daily-ring-text">${this._formatTime(duration)}</text></svg>
            <span class="daily-when">${path ? this._partIcon(path) : ''}${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'status_running')}</span></div>`;
    }
    _partIcon(path) {
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="daily-part" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
    }
    /** One session as a ring, filled as far as it ran; an empty one dashed. */ _dayRing(hass, s, zones) {
        {
            const r = 44;
            const c = 2 * Math.PI * r;
            if (!s) return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="daily-ring empty" viewBox="0 0 120 120" aria-hidden="true">
                    <circle cx="60" cy="60" r="${r}" class="daily-track dashed"/>
                    <text x="60" y="68" class="daily-ring-text">–</text></svg>`;
            const v = (0, $f6f75536ca790a95$export$842ef0444a780171)(s.duration, s.target, zones);
            const frac = Math.min(1, s.duration / v.target);
            // Brushed too hard: framed amber, as the week frames its pill.
            const pv = (0, $11175987bff6b595$export$cd60ecc717eb3f76)(s, this._pressureShare());
            const high = pv === 'high' || pv === 'firm';
            if (s.unsure) return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="daily-ring unsure" viewBox="0 0 120 120" role="img"
                        aria-label="${this._durationText(s)} · ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, (0, $6ea00b1fb53290c9$export$b781b3b996e1d041)(s))}">
                    <circle cx="60" cy="60" r="${r}" class="daily-track dashed"/>
                    <text x="60" y="62" class="daily-ring-text">?</text>
                    <text x="60" y="84" class="daily-ring-touchup">${this._durationText(s)}</text></svg>`;
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="daily-ring ${v.full ? 'full' : 'stopped'}${s.tentative ? ' tentative' : ''}" viewBox="0 0 120 120"
                    role="img" aria-label="${this._durationText(s)} · ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, v.full ? 'week_legend_full' : 'week_legend_stopped')}${high ? ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, pv === 'firm' ? 'week_pressure_firm' : 'week_pressure_high')}` : ''}">
                <!-- No mark for the newest: two rings and the line below say
                     which it is, and a second circle beside the red one read
                     as a double frame. -->
                ${high ? (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<circle cx="60" cy="60" r="51.5" class="daily-high ${pv === 'firm' ? 'firm' : ''}"/>` : ''}
                <circle cx="60" cy="60" r="${r}" class="daily-track"/>
                <circle cx="60" cy="60" r="${r}" class="daily-arc"
                    stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - frac)}"
                    transform="rotate(-90 60 60)"/>
                ${(0, $11175987bff6b595$export$a3a17fc6c5fdfef1)(s) ? (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`
                <text x="60" y="64" class="daily-ring-text">${this._formatTime((0, $11175987bff6b595$export$a3a17fc6c5fdfef1)(s).main)}</text>
                <text x="60" y="84" class="daily-ring-touchup">+ ${this._formatTime((0, $11175987bff6b595$export$a3a17fc6c5fdfef1)(s).rest)}</text>` : (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<text x="60" y="69" class="daily-ring-text">${this._formatTime(s.duration)}</text>`}</svg>`;
        }
    }
    _renderDailyRings(hass, sessions, ring, today, goal, total, shown, page, zones, live) {
        // Twice a day - the default - is a morning and an evening, three times
        // has midday between them, the same places the week has: a session
        // goes where it was brushed, and a morning gone by unbrushed says so.
        // Any other goal keeps the rings in the order brushed.
        if (goal === this._parts().length) return this._renderDailyPlaces(hass, sessions, ring, zones, live);
        const own = today.filter((s)=>!s.unsure);
        // The one going on takes the next free ring, or one more.
        const slots = Math.max(goal, own.length + (live ? 1 : 0)) + today.length - own.length;
        const items = [];
        for(let i = 0; i < slots; i++){
            const s = today[i] || null;
            if (live && i === today.length) {
                items.push(this._liveSlot(hass));
                continue;
            }
            items.push(s ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="${this._isPicked(s) ? 'daily-slot picked' : 'daily-slot'}"
                        @click=${()=>this._pickSession(s)}>
                        ${ring(s)}<span class="daily-when">${(0, $c32e617c3becedab$export$88b8a145aada0103)(hass, s.endedAt)}</span></button>` : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="daily-slot">${ring(null)}<span class="daily-when">&nbsp;</span></div>`);
        }
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="daily-panel">
            <div class="daily-head">${(()=>{
            const nav = this._dayNav(hass, shown, page);
            return this._viewHead('', nav.title, (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${this._countText(hass, 'daily_count', own, goal, zones)}${own.length ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` · ${this._formatTime(total)}` : ''}`, nav.buttons);
        })()}</div>
            <div class="daily-rings">${items}</div>
            ${this._legendPanel(hass, this._legendMarks, false, [
            'open'
        ])}
        </div>`;
    }
    /** Today as the week has it: a ring for each part of the day. */ _renderDailyPlaces(hass, sessions, ring, zones, live) {
        const now = Date.now();
        const parts = this._parts();
        // The day still being brushed: until 3 o'clock that is yesterday's
        // evening. Paged back, the day that many before it.
        const page = this._dayPage || 0;
        const day = this._shiftDay((0, $11175987bff6b595$export$237466b926e29c8d)(now).day, page);
        const list = (sessions || []).filter((s)=>(0, $11175987bff6b595$export$237466b926e29c8d)((0, $11175987bff6b595$export$73bff514fa2e162d)(s)).day === day);
        const own = list.filter((s)=>!s.unsure);
        const last = own.length ? own.reduce((a, b)=>b.endedAt > a.endedAt ? b : a) : null;
        const fresh = last && !page && this._placeOpen(last) ? last : null;
        // The today card shows its places before there is anything to put in them.
        const [today] = (0, $11175987bff6b595$export$358d7f28df906d5e)(list, [
            day
        ], now, sessions ? this._daily?.coverage || -Infinity : Infinity, fresh ? fresh.endedAt : null, this.constructor.RECORD_CLOCK_SLACK_MS, (s)=>(0, $f6f75536ca790a95$export$842ef0444a780171)(s.duration, s.target, zones).full, this._partsOff(), parts);
        const places = parts.map(({ part: part })=>today[part]);
        const total = own.reduce((sum, s)=>sum + s.duration, 0);
        const item = (p, path, part)=>{
            const running = live && live.day === day && `week_${live.part}` === part ? this._liveSlot(hass, path) : '';
            // A second time the same morning gets a ring of its own.
            if (running) return p.session ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${place(p, path, part)}${running}` : running;
            return place(p, path, part);
        };
        const place = (p, path, part)=>{
            const label = (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="daily-when">${this._partIcon(path)}${p.session ? (0, $c32e617c3becedab$export$88b8a145aada0103)(hass, p.session.endedAt) : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, p.state === 'off' ? 'order_off' : p.state === 'open' ? 'week_place_open' : p.state === 'missed' ? 'week_place_missed' : 'week_place_unknown')}${p.count > 1 ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` <span class="daily-extra" role="button" tabindex="0" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_all_open')}" @keydown=${$930552a63f9e9686$var$pressKey}
                    @click=${(e)=>{
                e.stopPropagation();
                this._showDayAll(day);
            }}>+${p.count - 1}</span>` : ''}</span>`;
            if (!p.session) return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="daily-slot ${p.state}" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, part)}">${ring(null)}${label}</div>`;
            const s = p.session;
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="${this._isPicked(s) ? 'daily-slot picked' : 'daily-slot'}"
                    @click=${()=>this._pickSession(s)}>${ring(s)}${label}</button>`;
        };
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="daily-panel">
            <div class="daily-head">${(()=>{
            const nav = this._dayNav(hass, day, page);
            const placed = places.filter((p)=>p.state === 'done').map((p)=>p.session);
            return this._viewHead('', nav.title, (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${this._countText(hass, 'daily_count', placed, places.filter((p)=>p.due).length, zones)}${own.length ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` · ${this._formatTime(total)}` : ''}`, nav.buttons);
        })()}</div>
            <div class="daily-rings">${parts.map(({ part: part })=>item(today[part], $930552a63f9e9686$var$PART_ICONS[part], `week_${part}`))}</div>
            ${this._legendPanel(hass, this._legendMarks, false, [
            'open',
            'missed',
            'unknown'
        ])}
        </div>`;
    }
    /**
     * What the card shows while nobody brushes: 'week' (the default),
     * 'today', or 'teeth'. The day views replace the teeth, so without teeth
     * (tooth_style: none) there is nothing to replace and the teeth view's
     * rules apply.
     */ _idleView(config = this.config) {
        // The tile says how the day stands, whatever the full card shows at rest.
        if (this._tileShown(config)) return config.idle_view === 'today' ? 'today' : 'week';
        if ((0, $630245dc668f4c49$export$c3f9e5a872ef8e7b)(config)) return 'week';
        if ((0, $630245dc668f4c49$export$c21ba66af1d28e58)(config)) return 'today';
        if (config?.tooth_style === 'none') return 'teeth';
        const view = config?.idle_view;
        return view === 'teeth' || view === 'today' ? view : 'week';
    }
    /**
     * How long, in hours, a finished session counts as the one just
     * brushed: how far back a record may date it and how far back the
     * history rebuild looks. With the teeth view that is the hold itself
     * (hold_duration). The day views keep the session in their line however
     * long the teeth stay, so there it is a fixed half hour - tying it to
     * the seconds the teeth are shown would turn away a record the handle
     * files a minute after the motor stops.
     */ _recapWindowHours(config = this.config) {
        if (this._idleView(config) !== 'teeth') return 0.5;
        return config?.hold_duration !== undefined ? Number(config.hold_duration) || 0 : 0.5;
    }
    /**
     * How long the teeth of a finished session stay before a day view takes
     * over (summary_duration, seconds). Twenty by default: as long as an
     * Oral-B handle shows its face after brushing.
     */ _summaryMs(config = this.config) {
        const seconds = Number(config?.summary_duration);
        return (config?.summary_duration !== undefined && config.summary_duration !== '' && Number.isFinite(seconds) && seconds >= 0 ? seconds : $930552a63f9e9686$var$SUMMARY_SECONDS) * 1000;
    }
    /**
     * The share of a session brushed too hard above which it counts as too
     * hard: pressure_limit (percent) where set, else the card's default.
     * One rule for the week's dots and the recap's verdict.
     */ /** From how many days in a row the week shows the streak (streak_min, 0 = never). */ _streakMin(config = this.config) {
        const n = Number(config?.streak_min);
        return config?.streak_min !== undefined && config.streak_min !== '' && Number.isFinite(n) && n >= 0 ? Math.floor(n) : 3;
    }
    // How many weeks before this one the week loads for the streak.
    static STREAK_PAGES = 4;
    _pressureShare() {
        const limit = Number(this.config?.pressure_limit);
        return this.config?.pressure_limit !== undefined && this.config.pressure_limit !== '' && Number.isFinite(limit) && limit >= 0 ? limit / 100 : (0, $11175987bff6b595$export$9190c09f52746007);
    }
    // How long a page other than the last seven days stays before the card
    // goes back by itself, and how far back it lets anybody page.
    static WEEK_PAGE_MS = 30000;
    static WEEK_MAX_PAGES = 8;
    /**
     * When the end screen of the day views started counting: the first time
     * the card saw this session end. A record of the same session filed a
     * minute later dates its ending anew - a minute off either way - and must
     * not start the 20 seconds over, nor a clock ahead of the browser's
     * stretch them.
     */ _summaryAnchor() {
        const end = this._completedAt;
        if (!(end > 0)) return 0;
        // The same session told again (a record after the watched end) keeps
        // its countdown; a touch-up seconds later is close in time but not
        // in length, and starts its own.
        const same = this._summaryFor > 0 && Math.abs(this._summaryFor - end) <= this.constructor.RECORD_CLOCK_SLACK_MS && (0, $f6f75536ca790a95$export$49261f0ecac7d7f7)(this._summaryDuration, this._completedDuration);
        if (!same) this._summaryAt = Math.min(this._recordArrived(end), Date.now());
        this._summaryFor = end;
        this._summaryDuration = this._completedDuration;
        return this._summaryAt;
    }
    /**
     * When a session that ended at `end` reached Home Assistant. A handle with
     * no live state hands it over minutes later, and an end screen counted
     * from the end of the session would be over before it could show. A
     * restart of Home Assistant writes the record anew without reading the
     * handle, so the two have to go together.
     */ _recordArrived(end) {
        const ids = this._entityIds;
        if ($930552a63f9e9686$export$1a6ef95039f86f17[ids?.integration]?.live !== false || Date.now() - end > this.constructor.ARRIVAL_MS) return end;
        const at = Date.parse(this._hass?.states[ids.last_session]?.last_changed);
        const read = Date.parse(this._hass?.states[ids.last_sync]?.state);
        return Math.abs(at - read) <= this.constructor.RECORD_CLOCK_SLACK_MS ? Math.max(end, at) : end;
    }
    static ARRIVAL_MS = 3600000;
    /**
     * The zones the brush rated in this session, or null. It rates its last
     * session only, and one with touch-ups is more than that.
     */ _zonesFor(hass, rec) {
        const ids = this._entityIds;
        if (!rec?.at || rec.parts?.length > 1 || !(ids?.zone_levels || ids?.quadrant_seconds)) return null;
        const duration = $930552a63f9e9686$export$1791f02d01a6ae8(hass.states[ids.last_session_duration]);
        const endedAt = $930552a63f9e9686$export$3da35783471e0780(hass.states[ids.last_session]?.state, duration, ids.integration);
        return Math.abs(endedAt - rec.at) <= 5000 && (0, $f6f75536ca790a95$export$49261f0ecac7d7f7)(duration, rec.duration) ? (0, $ebbf7f96b933e998$export$20174bddd661abf9)(hass, ids, duration) : null;
    }
    /** "Outer 4 of 4 · Inner 1 of 4", or by quadrant where the sides are not told apart. */ _zonesText(hass, zones, full) {
        if (full && !zones.gaps) return (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'done_zones');
        return zones.split ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'gaps_sides').replace('{x}', (0, $ebbf7f96b933e998$export$23c85ab233c6c437)(zones, 'out')).replace('{y}', (0, $ebbf7f96b933e998$export$23c85ab233c6c437)(zones, 'in')) : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'aborted_zones').replace('{x}', (0, $ebbf7f96b933e998$export$23c85ab233c6c437)(zones)).replace('{y}', 4);
    }
    /** The zones with this rating by name; a quadrant with both sides is named once. */ _zoneNames(hass, zones, rating) {
        const named = (key, side)=>{
            const name = side ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, side).replace('{zone}', (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, key)) : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, key);
            return name.charAt(0).toLowerCase() + name.slice(1);
        };
        return (0, $ebbf7f96b933e998$export$61e1f9651c95e7b2).flatMap((q)=>{
            if (!zones.split) return zones.levels[q] === rating ? [
                named(`zone_${q}`)
            ] : [];
            const out = zones.levels[`${q}_out`] === rating;
            const inner = zones.levels[`${q}_in`] === rating;
            return out && inner ? [
                named(`zone_${q}`)
            ] : out ? [
                named(`zone_${q}`, 'zone_outer')
            ] : inner ? [
                named(`zone_${q}`, 'zone_inner')
            ] : [];
        }).join(', ');
    }
    /** The bar under the ring: a segment per quadrant, outer side above inner. */ _zoneBar(zones) {
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="progress-track zone-track" aria-hidden="true">
            ${(0, $ebbf7f96b933e998$export$61e1f9651c95e7b2).map((q)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="progress-seg">${(zones.split ? [
                `${q}_out`,
                `${q}_in`
            ] : [
                q
            ]).map((name)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="zone-strip ${zones.levels[name]}"></div>`)}</div>`)}
        </div>`;
    }
    /** What was brushed too briefly and what not at all. */ _zoneList(hass, zones) {
        const lines = [
            [
                'too_short',
                'zones_short'
            ],
            [
                'not_brushed',
                'zones_missed'
            ]
        ].map(([rating, key])=>[
                rating,
                key,
                this._zoneNames(hass, zones, rating)
            ]).filter(([, , names])=>names);
        return lines.length ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="zone-list">${lines.map(([rating, key, names])=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div><span class="zone-dot ${rating}" aria-hidden="true"></span><span><b>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, key)}:</b> ${names}</span></div>`)}</div>` : '';
    }
    /**
     * The brush is awake and its session still to be read. Said for one poll
     * interval at most: a brush that keeps talking without a poll getting
     * through must not leave the card waiting for good.
     */ _awaiting(hass) {
        const now = Date.now();
        if (!(0, $ebbf7f96b933e998$export$d78684fbabdfe72)(hass, this._entityIds, now)) {
            this._awaitSince = 0;
            return false;
        }
        this._awaitSince ||= now;
        return now - this._awaitSince < (0, $ebbf7f96b933e998$export$f2a6c6f3a51204b4);
    }
    _renderAwaiting(hass) {
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="done-badge show day quiet awaiting" role="status"><div class="done-body">
            <div class="done-face"><svg class="done-reading" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${(0, $3cb0a15594fd43d6$export$913ceed56b852519).reading}"/></svg></div>
            <div class="done-text"><p><span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'awaiting_title')}</span></p><span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'awaiting_text')}</span></div>
            <span class="done-countdown"><span></span></span>
        </div></div>`;
    }
    /** Page the week view: -1 back, +1 forward; touching it restarts its clock. */ _pageWeek(delta) {
        this._legendOpen = false;
        const page = Math.max(-this.constructor.WEEK_MAX_PAGES, Math.min(0, (this._weekPage || 0) + delta));
        this._weekPage = page;
        this._weekReach = Math.min(this._weekReach || 0, page);
        this._weekPagedAt = Date.now();
        this.requestUpdate();
    }
    /**
     * When a session ended, for the banner: "just now" and minutes within
     * the hour; past it - "160 h ago" is a sum nobody does - the time today,
     * "yesterday" with the time, else the date.
     */ _ageText(hass, at) {
        const mins = Math.floor((Date.now() - at) / 60000);
        if (mins < 1) return (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'completed_just_now');
        if (mins < 60) return (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'completed_ago_minutes').replace('{n}', mins);
        const today = (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(Date.now());
        return at >= today ? (0, $c32e617c3becedab$export$88b8a145aada0103)(hass, at) : at >= (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(today - 1) ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_yesterday').replace('{time}', (0, $c32e617c3becedab$export$88b8a145aada0103)(hass, at)) : `${(0, $c32e617c3becedab$export$c4e890008b690b8d)(hass, at)} ${(0, $c32e617c3becedab$export$88b8a145aada0103)(hass, at)}`;
    }
    /**
     * The verdict a recap carries and the colour it gives the banner: the
     * handle's face or score where it reports one, else one worked out from
     * the session; too hard named as the reason; stopped early in red.
     */ _verdictOf(hass, rec, targetDuration, showVerdict, showAborted) {
        const gaps = !!this._zonesFor(hass, rec)?.gaps;
        const ownVerdict = showVerdict && rec.source === 'device' && !rec.face && !Number.isFinite(parseFloat(rec.score)) && rec.duration > 0 ? (()=>{
            // The routine this session ran, where the recap carries it:
            // measuring a three-minute session against whatever the
            // handle is set to now would judge the wrong routine.
            const ran = rec.duration / (rec.target || targetDuration);
            if (ran < 0.5) return 'poor';
            if (ran < 0.9 || gaps) return 'fair';
            if (!Number.isFinite(rec.pressure)) return 'good';
            const pressed = rec.pressure / rec.duration;
            // As the manufacturer's app: up to the share great, up to
            // the hard share good, above it fair.
            return pressed > Math.max(this._pressureShare(), (0, $11175987bff6b595$export$e04aca272a66ca84)) ? 'fair' : pressed > this._pressureShare() ? 'good' : 'excellent';
        })() : null;
        const recapFace = showVerdict ? (0, $3cb0a15594fd43d6$export$d36f2381693bb845)(rec.face, rec.mode) || (ownVerdict ? {
            ...(0, $3cb0a15594fd43d6$export$51416f8ac832a017)[ownVerdict],
            computed: true
        } : null) : null;
        const recapScoreNum = showVerdict && !recapFace ? parseFloat(rec.score) : NaN;
        const recapScore = Number.isFinite(recapScoreNum) ? {
            value: rec.score,
            icon: [
                'mdi:star-outline',
                'mdi:star-half-full',
                'mdi:star'
            ][recapScoreNum >= 85 ? 2 : recapScoreNum >= 60 ? 1 : 0],
            color: [
                'red',
                'amber',
                'gold'
            ][recapScoreNum >= 85 ? 2 : recapScoreNum >= 60 ? 1 : 0]
        } : null;
        // What the badge is coloured by: the harsher of what happened and how
        // it was judged. A session cut short is amber whatever face it wears,
        // and one judged badly is red even where the words only say it ended
        // early - "1 of 6 zones" beside a red face reads as one verdict,
        // an amber sentence beside a red face as two that disagree.
        //
        // Only ever harsher: a friendly face must not paint an aborted
        // session green, because what the badge says first is what happened,
        // and that did not change.
        // Brushed too hard: the one thing a full session can still be marked
        // down for, so the banner names it - an amber face beside "all
        // finished" would otherwise leave the reader guessing why.
        const recapHighPct = Number.isFinite(rec.pressure) && rec.duration > 0 && rec.pressure / rec.duration > this._pressureShare() ? Math.round(rec.pressure / rec.duration * 100) : null;
        // Short, as in the week's key: the line already says how far it got.
        const recapHard = recapHighPct !== null && recapHighPct / 100 > Math.max(this._pressureShare(), (0, $11175987bff6b595$export$e04aca272a66ca84));
        // A reading with nothing to mark down is said as well; without a
        // reading nothing is.
        const recapPressure = recapHighPct !== null ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` · <span class="done-high">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, recapHard ? 'week_legend_high' : 'week_legend_firm')} (${recapHighPct} %)</span>` : Number.isFinite(rec.pressure) && rec.duration > 0 ? ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_pressure_ok')}` : '';
        const TONE_RANK = {
            green: 0,
            gold: 0,
            muted: 0,
            amber: 1,
            red: 2
        };
        const verdictTone = recapFace?.color ?? recapScore?.color ?? null;
        // Stopped early is red, as in the week and the day; amber is left
        // for a session brushed too hard.
        const badgeTone = Math.max(showAborted ? 2 : gaps ? 1 : 0, TONE_RANK[verdictTone] ?? 0);
        const badgeToneClass = [
            '',
            'aborted',
            'severe'
        ][badgeTone];
        return {
            recapFace: recapFace,
            recapScore: recapScore,
            recapPressure: recapPressure,
            badgeToneClass: badgeToneClass
        };
    }
    /**
     * Whether a session's place - its part of the day - is still the
     * current one. Until then the day views mark it as just brushed; after,
     * it is history, and nobody has to put it away by hand.
     */ _placeOpen(s, now = Date.now()) {
        if (!s) return false;
        const parts = this._parts();
        const { day: day, part: part } = (0, $11175987bff6b595$export$237466b926e29c8d)((0, $11175987bff6b595$export$73bff514fa2e162d)(s), parts);
        return now < (0, $11175987bff6b595$export$5e063faf1968683e)(day, part, parts).end;
    }
    /** As far back as the week view pages: eight weeks of days. */ static DAY_MAX_PAGES = 55;
    /** Page the today view a day at a time; touching it restarts its clock. */ _pageDay(delta) {
        this._legendOpen = false;
        const page = Math.max(-this.constructor.DAY_MAX_PAGES, Math.min(0, (this._dayPage || 0) + delta));
        this._dayPage = page;
        // The history is loaded a week at a time: day -k lies in the week
        // page that reaches it.
        const weeks = -Math.ceil(Math.max(0, -page - 6) / 7);
        this._weekReach = Math.min(this._weekReach || 0, weeks);
        this._dayPagedAt = Date.now();
        this.requestUpdate();
    }
    /** Back to today. */ _dayToCurrent() {
        this._dayPage = 0;
        this._weekReach = 0;
        this._dayPagedAt = 0;
        this.requestUpdate();
    }
    /** The day `page` days from `day` (a local midnight), across clock changes. */ _shiftDay(day, page) {
        const d = new Date(day);
        d.setDate(d.getDate() + page);
        return (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(d.getTime());
    }
    /** The today view's heading: ‹ today or the day paged to › */ _dayNav(hass, day, page) {
        const coverage = this._daily?.coverage || -Infinity;
        const atLimit = page <= -this.constructor.DAY_MAX_PAGES || coverage > day;
        const label = page === -1 ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_yesterday') : page ? `${(0, $c32e617c3becedab$export$407180b957f39d7e)(hass, day)}, ${(0, $c32e617c3becedab$export$c4e890008b690b8d)(hass, day)}` : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_today');
        return {
            title: (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="week-title ${page ? 'paged' : ''}" ?disabled=${!page}
                    title="${page ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_back') : ''}" @click=${()=>this._dayToCurrent()}>
                <span class="view-title">${label}</span>
            </button>`,
            buttons: (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="week-arrow" ?disabled=${atLimit} aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_prev')}"
                    @click=${()=>this._pageDay(-1)}>${this._pageIcon($930552a63f9e9686$var$CHEVRON_LEFT_PATH)}</button>
                <button class="week-arrow" ?disabled=${!page} aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_next')}"
                    @click=${()=>this._pageDay(1)}>${this._pageIcon($930552a63f9e9686$var$CHEVRON_RIGHT_PATH)}</button>
                ${this._legendButton(hass)}`
        };
    }
    /** Back to the last seven days. */ _weekToCurrent() {
        this._weekPage = 0;
        this._weekReach = 0;
        this._weekPagedAt = 0;
        this.requestUpdate();
    }
    /** Days in a row with every part due brushed, from streak_min on. */ _streakText(hass, sessions, now) {
        const streakMin = this._streakMin();
        const off = this._partsOff();
        const parts = this._parts();
        const streak = streakMin > 0 ? (0, $11175987bff6b595$export$5102a2d59b7e69f)(sessions || [], now, this._daily?.coverage || -Infinity, this._daily?.from ?? -Infinity, undefined, off, parts) : null;
        const title = {
            1: 'week_streak_title_once',
            3: 'week_streak_title_thrice'
        }[parts.length - off.length] ?? 'week_streak_title';
        return streak && streak.days >= streakMin ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` <span class="week-streak" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, title).replace('{n}', streak.days)}">· <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${$930552a63f9e9686$var$FIRE_PATH}"/></svg>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, streak.capped ? 'week_streak_more' : 'week_streak').replace('{n}', streak.days)}</span>` : '';
    }
    /**
     * The week view in place of the teeth (idle_view: week, the default):
     * seven days, each with a place per part of the day. A place holds
     * the session brushed in it - filled as far as it ran against its
     * routine, green complete, amber stopped early, with a mark beside it
     * for how hard it was brushed - or says that nobody brushed (an empty track),
     * that the place is still to come (dashed), or that there is no data
     * that far back (dotted). Above, how many of the places due were
     * brushed. Paged back seven days at a time with the arrows.
     *
     * The marks only where the brush reads pressure at all. Sessions
     * rebuilt from the recorder are the ones Home Assistant saw, which the
     * footnote says.
     */ _renderWeekPanel(hass, sessions, zones, readsPressure) {
        const now = Date.now();
        const page = this._weekPage || 0;
        const days = (0, $11175987bff6b595$export$1db311f9126bfd7b)(now, page);
        const pageEnd = (0, $f6f75536ca790a95$export$992728922317ffc8)(days[6]);
        const list = (sessions || []).filter((s)=>{
            const t = (0, $11175987bff6b595$export$73bff514fa2e162d)(s);
            return t >= days[0] && t < pageEnd + 10800000;
        });
        const share = this._pressureShare();
        const dots = readsPressure || list.some((s)=>(0, $11175987bff6b595$export$cd60ecc717eb3f76)(s, share) !== null);
        const fromRecorder = this._daily?.source === 'recorder';
        // The week card shows its places before there is anything to put in them.
        const coverage = sessions ? this._daily?.coverage || -Infinity : Infinity;
        // The session the line below describes is the one marked as new.
        const last = this._newestSession(sessions);
        // As the line does: a session of today's, until it is dismissed.
        const fresh = last && this._placeOpen(last) ? last : null;
        const parts = this._parts();
        const week = (0, $11175987bff6b595$export$358d7f28df906d5e)(list, days, now, coverage, fresh ? fresh.endedAt : null, this.constructor.RECORD_CLOCK_SLACK_MS, (s)=>(0, $f6f75536ca790a95$export$842ef0444a780171)(s.duration, s.target, zones).full, this._partsOff(), parts);
        let done = 0;
        let complete = 0;
        let due = 0;
        let total = 0;
        let anyUnknown = false;
        let anyUnsure = false;
        for (const d of week)for (const { part: part } of parts){
            const place = d[part];
            if (place.state === 'done') {
                done++;
                due++;
                total += place.session.duration;
                if ((0, $f6f75536ca790a95$export$842ef0444a780171)(place.session.duration, place.session.target, zones).full) complete++;
            }
            if (place.state === 'missed') due++;
            if (place.state === 'unsure') anyUnsure = true;
            if (place.state === 'unknown') anyUnknown = true;
        }
        const avg = done ? Math.round(total / done) : 0;
        const today = (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(now);
        // On the current week only.
        const streakText = page ? '' : this._streakText(hass, sessions, now);
        const todayCol = (d, part)=>d.day === today ? ` today-col ${part}` : '';
        const mark = (p)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-mark ${p === 'high' ? 'high' : p === 'firm' ? 'firm' : ''}"></span>`;
        // Where the session going on right now belongs (only the week card is
        // on screen then). A result already there comes back once it ends.
        const live = this._liveSince ? (0, $11175987bff6b595$export$237466b926e29c8d)(this._liveSince, parts) : null;
        const cell = (d, place, part)=>{
            const label = `${(0, $c32e617c3becedab$export$407180b957f39d7e)(hass, d.day)} ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, `week_${part}`)}`;
            if (live && live.day === d.day && live.part === part) {
                const text = `${label}: ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_place_live')}`;
                return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-place live${todayCol(d, part)}" role="img" title="${text}" aria-label="${text}">
                    <span class="week-pill"><svg class="week-brush" viewBox="0 0 24 24" aria-hidden="true"><path d="${$930552a63f9e9686$var$BRUSH_PATH}"/></svg></span>${mark(null)}</span>`;
            }
            if (place.state === 'unsure') {
                const s = place.session;
                return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="${this._isPicked(s) ? 'week-place unsure picked' : 'week-place unsure'}${todayCol(d, part)}" @click=${()=>this._pickSession(s)}
                        title="${label} · ${(0, $c32e617c3becedab$export$88b8a145aada0103)(hass, s.endedAt)} · ${this._durationText(s)} · ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, (0, $6ea00b1fb53290c9$export$b781b3b996e1d041)(s))}">
                    <span class="week-pill"><span class="week-unsure">?</span></span>${mark(null)}</button>`;
            }
            if (place.state !== 'done') return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-place ${place.state}${todayCol(d, part)}" title="${label}: ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, place.state === 'off' ? 'order_off' : `week_place_${place.state}`)}">
                    <span class="week-pill"></span>${mark(null)}</span>`;
            const s = place.session;
            const v = (0, $f6f75536ca790a95$export$842ef0444a780171)(s.duration, s.target, zones);
            const fill = Math.min(1, s.duration / v.target) * 100;
            const p = dots ? (0, $11175987bff6b595$export$cd60ecc717eb3f76)(s, share) : undefined;
            // A sign as well as the colour: complete and stopped early must
            // not tell apart by red and green alone.
            const sign = v.full ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="week-sign" viewBox="0 0 24 24" aria-hidden="true"><path d="${$930552a63f9e9686$var$CHECK_PATH}"/></svg>` : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-sign minus"></span>`;
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="${this._isPicked(s) ? 'week-place done picked' : 'week-place done'}${todayCol(d, part)}" @click=${()=>this._pickSession(s)}
                    title="${label} · ${(0, $c32e617c3becedab$export$88b8a145aada0103)(hass, s.endedAt)} · ${this._durationText(s)}${p === undefined ? '' : ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, p === 'high' ? 'week_pressure_high' : p === 'firm' ? 'week_pressure_firm' : p === 'normal' ? 'week_pressure_ok' : 'week_pressure_unknown')}`}${s.tentative ? ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'order_tentative')}` : ''}">
                <span class="${[
                'week-pill',
                v.full ? '' : 'stopped',
                s.tentative ? 'tentative' : '',
                p === 'high' ? 'high' : p === 'firm' ? 'firm' : ''
            ].filter(Boolean).join(' ')}"><span class="week-fill ${v.full ? 'full' : 'stopped'}"
                    style="width: ${fill.toFixed(1)}%"></span>${sign}</span>${mark(p)}
            </button>`;
        };
        const rowIcon = (path, part)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-row-icon" title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, part)}">
            <svg viewBox="0 0 24 24" aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, part)}"><path d="${path}"/></svg></span>`;
        // Older pages only where the data may reach them: it starts inside
        // this page (or nowhere), so there is nothing before it.
        const atLimit = page <= -this.constructor.WEEK_MAX_PAGES || coverage > days[0];
        const rangeText = `${(0, $c32e617c3becedab$export$c4e890008b690b8d)(hass, days[0])} \u{2013} ${(0, $c32e617c3becedab$export$c4e890008b690b8d)(hass, days[6])}`;
        const swatch = (cls)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-key-pill ${cls}"></span>`;
        // One line, only where there is something to say: where the
        // data stops first (the plain places need saying), else that the
        // recorder only saw what was in range.
        const note = !sessions ? '' : anyUnknown ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_no_older') : fromRecorder ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_seen_only') : '';
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="week-panel">
            ${this._viewHead('', (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="week-title ${page ? 'paged' : ''}" ?disabled=${!page}
                        title="${page ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_back') : ''}" @click=${()=>this._weekToCurrent()}>
                    <span class="view-title">${page ? rangeText : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_title')}</span>
                </button>`, done || due || anyUnsure ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_goal').replace('{n}', done).replace('{goal}', due)}${complete < done ? ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_complete').replace('{n}', complete)}` : ''}${done ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` <span class="week-avg">· ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_avg').replace('{t}', this._formatTime(avg))}</span>` : ''}${streakText}` : !sessions && this._daily?.state !== 'done' ? '\u00a0' : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, page ? 'week_empty_range' : 'week_empty'), (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="week-arrow" ?disabled=${atLimit} aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_prev')}"
                        @click=${()=>this._pageWeek(-1)}>${this._pageIcon($930552a63f9e9686$var$CHEVRON_LEFT_PATH)}</button>
                    <button class="week-arrow" ?disabled=${!page} aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'week_next')}"
                        @click=${()=>this._pageWeek(1)}>${this._pageIcon($930552a63f9e9686$var$CHEVRON_RIGHT_PATH)}</button>
                    ${this._legendButton(hass)}`)}
            <div class="week-grid">
                <span></span>
                ${week.map((d)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="week-label ${d.day === today ? 'today' : ''}"
                        title="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'day_all_open')}" @click=${()=>this._showDayAll(d.day)}><span
                        class="week-wd">${(0, $c32e617c3becedab$export$407180b957f39d7e)(hass, d.day)}</span><span class="week-dn">${new Date(d.day).getDate()}${d.extra ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="week-extra">+${d.extra}</span>` : ''}</span></button>`)}
                ${parts.map(({ part: part })=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${rowIcon($930552a63f9e9686$var$PART_ICONS[part], `week_${part}`)}
                ${week.map((d)=>cell(d, d[part], part))}`)}
            </div>
            ${note ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="week-note">${anyUnknown ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${swatch('unknown')} ` : ''}${note}</div>` : ''}
            ${this._legendPanel(hass, dots, true)}
        </div>`;
    }
    /**
     * The line below the daily view: the last session in short, in the
     * recap's colours until the recap was dismissed, then grey. Tapping it
     * brings that session's teeth back.
     */ _renderDailyStrip(hass, sessions, zones) {
        // The banner the teeth view shows after brushing: for the session
        // picked in the week or the day, else the newest, always in its
        // verdict's colour - the same banner must not change colour with the
        // hour. Grey is left for "not brushed yet today". Only the arrow
        // opens it.
        const now = Date.now();
        const newest = this._newestSession(sessions);
        const picked = this._pick ? sessions.find((x)=>this._isPicked(x)) || null : null;
        const today = (0, $f6f75536ca790a95$export$429214786a3bb828)(sessions, (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(now));
        // Not on an older session picked: what is being read is not about it.
        const reading = !picked || picked === newest ? this._readingSign(hass) : '';
        const plain = (title, sub, open)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="done-badge show day quiet">
            <div class="done-body text-only">
                <div class="done-text"><p>${title}${sub ? '' : reading}</p>${sub ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span>${sub}${reading}</span>` : ''}</div>
                ${open ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${this._giveButton(hass, open)}${this._openButton(hass, open)}` : ''}
            </div></div>`;
        const withList = (banner, session)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="give-place">${banner}${this._giveList(hass, session)}</div>`;
        if (this._giveDone) return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="done-badge show day quiet"><div class="done-body text-only give-done">
                <div class="done-text"><p>${this._personName(hass, this._giveDone.person)}</p><span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, this._giveDone.error ? 'heads_failed' : 'heads_saved')}</span></div>
                <button class="heads-act" ?disabled=${!!this._giveDone.saving} @click=${()=>this._undoGive()}>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_undo')}</button>
            </div></div>`;
        if (!newest) return plain((0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_not_yet'), '', null);
        if (!picked && !today.length) {
            // "Last brushed" is said of this person's own sessions only.
            const own = sessions.filter((s)=>!s.unsure).pop();
            return withList(plain((0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_not_yet'), own ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_last').replace('{when}', this._ageText(hass, own.endedAt)) : '', own || null), own);
        }
        const last = picked || newest;
        if (last.unsure) return withList(plain((0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'head_unsure')} <span class="done-age">(${this._ageText(hass, last.endedAt)})</span>`, `${this._durationText(last)} \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, (0, $6ea00b1fb53290c9$export$b781b3b996e1d041)(last))}`, last), last);
        const rec = this._recFor(last, zones);
        const aborted = !rec.isFull;
        const { recapFace: recapFace, recapScore: recapScore, recapPressure: recapPressure, badgeToneClass: badgeToneClass } = this._verdictOf(hass, rec, rec.target || last.target, this.config?.show_verdict !== false, aborted);
        const v = (0, $f6f75536ca790a95$export$842ef0444a780171)(last.duration, last.target, zones);
        const p = (0, $11175987bff6b595$export$cd60ecc717eb3f76)(last, this._pressureShare());
        const rated = this._zonesFor(hass, rec);
        const zonesText = rated ? this._zonesText(hass, rated, !aborted) : aborted ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'aborted_zones').replace('{x}', v.zonesDone).replace('{y}', v.zones) : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'done_zones');
        return withList((0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="${[
            'done-badge show day',
            badgeToneClass,
            picked ? 'picked' : ''
        ].filter(Boolean).join(' ')}">
            <div class="done-body ${recapFace || recapScore ? '' : 'text-only'}">
                ${recapFace ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="done-face">
                    <svg class="done-smiley ${recapFace.color}" viewBox="0 0 24 24" fill="currentColor">
                        ${recapFace.computed ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<title>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'verdict_computed')}</title>` : ''}
                        <path d="${recapFace.path}"/></svg></div>` : recapScore ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="done-face">
                    <ha-icon class="done-score ${recapScore.color}" icon="${recapScore.icon}"></ha-icon>
                    <span class="done-face-value ${recapScore.color}">${recapScore.value}</span></div>` : ''}
                <div class="done-text">
                    <p><span>${aborted ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'aborted_title') : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${recapFace || recapScore || rated?.gaps ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`&#10003; `}${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, rated?.gaps ? 'gaps_title' : 'done_title')}`}</span>
                        <span class="done-age">(${this._ageText(hass, last.endedAt)})</span></p>
                    <span>${this._durationText(last)} · ${zonesText}${recapPressure || (p === 'normal' ? ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_pressure_ok')}` : '')}${reading}${last.tentative ? ` \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'order_tentative')}` : ''}</span>
                </div>
                ${this._giveButton(hass, last)}${this._openButton(hass, last)}
            </div>
        </div>`, last);
    }
    /**
     * The turning arrows in the banner while the integration fetches the
     * handle's record of the last session, which brings its pressure: they
     * stand where that is about to be. Not for older sessions or brush heads
     * being caught up on.
     */ _readingSign(hass) {
        const id = this._entityIds?.session_history;
        return id && hass.states[id]?.attributes?.fetching ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)` · <svg class="done-reading" viewBox="0 0 24 24"
            fill="currentColor" role="img" aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'conn_bt_reading')}"><title>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'conn_bt_reading')}</title><path d="${(0, $3cb0a15594fd43d6$export$913ceed56b852519).reading}"/></svg>` : '';
    }
    /**
     * The session the line below the day views describes: the newest - but
     * on a card for one person, theirs from today before one of nobody known.
     */ _newestSession(sessions) {
        const all = sessions || [];
        const own = all.filter((s)=>!s.unsure);
        const last = own[own.length - 1];
        return last && last.endedAt >= (0, $f6f75536ca790a95$export$63fa379ae8a9ba2)(Date.now()) ? last : all[all.length - 1] || null;
    }
    // --- Whose brush heads (person) ---
    _personName(hass, person) {
        return hass.states[person]?.attributes?.friendly_name || person.replace(/^person\./, '');
    }
    /** Heads nobody has said anything about that settles it for this person. */ _openHeads(person) {
        const heads = this._heads();
        return heads.filter((h)=>(0, $6ea00b1fb53290c9$export$308e9650c1b10efb)(h.serial, heads, person) === 'open').sort((a, b)=>b.lastUsed - a.lastUsed);
    }
    /** Whether one of them is recent enough to point it out. */ _asksForHead(person) {
        const current = this._currentHead();
        return this._openHeads(person).some((h)=>(0, $6ea00b1fb53290c9$export$f24c284bba2b0aff)(h, current));
    }
    /** Whether the integration is known not to file the heads. */ _headsOff() {
        if (this._daily?.state !== 'done') return false;
        // Not answered this once says nothing about the option; without the
        // action the integration is older than it.
        return this._daily.heads ? !this._daily.heads.enabled : !this._hass?.services?.[this._entityIds?.integration]?.get_sessions;
    }
    /**
     * The brush head in the header: lit while the head on the handle is this
     * person's, which tells several cards apart in every view, and with a
     * plus where there is one to assign.
     */ _headButton(hass, person) {
        const open = this._asksForHead(person);
        const off = this._headsOff();
        const on = (0, $6ea00b1fb53290c9$export$308e9650c1b10efb)(this._currentHead()?.serial, this._heads(), person) === 'mine';
        const about = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, off ? 'heads_off_title' : open ? 'heads_new' : 'heads_title').replace('{name}', this._personName(hass, person));
        const label = off ? about : `${about} \xb7 ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, on ? 'heads_on_handle' : 'heads_off_handle')}`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="heads-btn" title="${label}"
                aria-label="${label}" aria-expanded="${!!this._headsOpen}" @click=${()=>this._toggleHeads()}>
            <svg class="conn-icon ${on ? 'active' : 'away'}" viewBox="0 0 24 24" fill="currentColor"><path d="${$930552a63f9e9686$var$HEAD_PATH}"/></svg>${off ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="heads-badge">!</span>` : open ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="heads-badge">+</span>` : ''}</button>`;
    }
    _toggleHeads(open = !this._headsOpen) {
        this._headsOpen = open;
        this._headError = false;
        if (!open) this._headUndo = null;
        this._headsAll = false;
        this.requestUpdate();
    }
    /** Whether the question for the day of the head was put away on this screen. */ _headAskedBefore(now = false) {
        const key = `toothbrush-card-head-asked-${this.config.device_id}`;
        this._headAsked ||= {};
        try {
            if (now) localStorage.setItem(key, '1');
            else if (localStorage.getItem(key)) return true;
        } catch  {}
        if (now) this._headAsked[key] = true;
        return !!this._headAsked[key];
    }
    /** The panel of a brush head counted from a reset. */ _toggleReset(open = !this._reset) {
        if (!open && this._reset?.asked) this._headAskedBefore(true);
        // Opened again while the press is under way: still that press.
        this._reset = open ? this._resetting || {
            step: 'info'
        } : null;
        this.requestUpdate();
    }
    _resetStep(step) {
        this._reset = {
            step: step
        };
        this.requestUpdate();
    }
    /** Sets the counter back. For one the handle keeps, the call returns once it has confirmed. */ async _resetHead() {
        if (this._resetting) return;
        const mine = this._reset = this._resetting = {
            step: 'busy'
        };
        this.requestUpdate();
        let step = 'done';
        try {
            // The panel says itself when it fails, so no toast on top.
            await this._hass.callService('button', 'press', {
                entity_id: this._entityIds.head_reset
            }, undefined, false);
        } catch (e) {
            console.debug('toothbrush-card: brush head reset failed', e);
            // Refused, or the connection to Home Assistant gone (a number):
            // the brush has no part in it.
            step = e?.code === 'unauthorized' || typeof e?.code === 'number' ? 'refused' : 'failed';
        }
        if (this._resetting === mine) this._resetting = null;
        // Closed, or another device by now: the answer is for nobody.
        if (this._reset === mine) this._resetStep(step);
    }
    _resetPanel(hass, entityIds, age) {
        if (!this._reset) return '';
        const { step: step } = this._reset;
        const sessions = Number(hass.states[entityIds.head_sessions]?.state);
        // Counted by the integration from the sessions, not by the handle.
        const counted = !!entityIds.head_changed;
        const rest = Number.parseInt(hass.states[entityIds.brushhead_sessions]?.state, 10);
        const changed = Date.parse(`${hass.states[entityIds.head_changed]?.state}T12:00:00`);
        // Nothing entered yet: says what for, and asks for the day first. The
        // button alone would call a head used for weeks a new one.
        const unset = counted && !Number.isFinite(changed);
        const left = !counted ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'head_days_left').replace('{n}', Math.round((0, $7d445fa2ac3800d6$export$6034eecb7c47545d)(age))) : unset ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'head_reset_none') : Number.isFinite(rest) ? `${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'head_display_sessions')}: ${rest}` : '';
        const since = counted ? changed : Date.now() - age * 86400000;
        const act = (key, run, primary = false)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="heads-act ${primary ? 'primary' : ''}"
            ?disabled=${step === 'busy'} @click=${run}>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, key)}</button>`;
        const confirming = step === 'ask' || step === 'busy';
        const failed = step === 'failed' || step === 'refused';
        const text = confirming ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, counted ? 'head_reset_note_wear' : 'head_reset_note').replace('{n}', (0, $7d445fa2ac3800d6$export$8d9610870aef9f5f)) : failed ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, counted || step === 'refused' ? 'heads_failed' : 'head_reset_failed') : step === 'done' ? `${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'head_reset_done')} ${left}` : [
            left,
            sessions > 0 ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, sessions === 1 ? 'day_all_count_one' : 'day_all_count').replace('{n}', sessions) : ''
        ].filter(Boolean).join(" \xb7 ");
        const enterDate = ()=>this._showMoreInfo(entityIds.head_changed);
        const sinceText = step === 'info' && Number.isFinite(since) ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'head_since').replace('{date}', (0, $c32e617c3becedab$export$6fc082e5cc44c8b5)(hass, since)) : '';
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-panel" role="group" aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'head_title')}">
            <div class="heads-head"><span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, confirming ? 'head_reset_ask' : 'head_title')}</span>
                <button class="legend-close" aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_close')}" @click=${()=>this._toggleReset(false)}>×</button></div>
            <div class="heads-note ${failed ? 'error' : ''}" role="status">${text}${sinceText ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${text ? " \xb7 " : ''}${counted ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="head-date" aria-label="${sinceText}, ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'head_enter_date')}" @click=${enterDate}>${sinceText}</button>` : sinceText}` : ''}</div>
            ${step === 'done' ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="reset-acts">${step === 'info' && unset ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${act('head_enter_date', enterDate, true)}
                    ${act('head_just_changed', ()=>this._resetHead())}` : step === 'info' ? act('head_new', ()=>this._resetStep('ask'), true) : failed ? act('head_reset_retry', ()=>this._resetHead(), true) : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${act(step === 'busy' ? 'head_reset_busy' : 'head_reset_yes', ()=>this._resetHead(), true)}
                    ${act('head_reset_cancel', ()=>this._resetStep('info'))}`}</div>`}
        </div>`;
    }
    /**
     * Whose heads: this person's, and those still to assign. Without a
     * header, a line opens it where there is something to do.
     */ _headPanel(hass, person, showHeader) {
        const name = this._personName(hass, person);
        const text = (key)=>(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, key).replace('{name}', name);
        const open = this._openHeads(person);
        const off = this._headsOff();
        if (!this._headsOpen) {
            if (showHeader || !(off || this._asksForHead(person))) return '';
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="heads-hint" @click=${()=>this._toggleHeads(true)}>${text(off ? 'heads_off_title' : 'heads_new')}</button>`;
        }
        const heads = this._heads();
        const mine = heads.filter((h)=>(0, $6ea00b1fb53290c9$export$308e9650c1b10efb)(h.serial, heads, person) === 'mine');
        const onHandle = this._currentHead();
        const current = onHandle?.serial;
        const mineShown = (0, $6ea00b1fb53290c9$export$53db6871d614e8e2)(mine, onHandle, this._headsAll);
        const openShown = (0, $6ea00b1fb53290c9$export$53db6871d614e8e2)(open, onHandle, this._headsAll);
        // Years of heads: the older ones on request.
        const folded = [
            mine,
            open
        ].some((l)=>(0, $6ea00b1fb53290c9$export$53db6871d614e8e2)(l, onHandle).length < l.length);
        const about = (h)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<svg class="heads-mark ${h.serial === current ? 'on' : ''}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${$930552a63f9e9686$var$HEAD_PATH}"/></svg>
            <span class="heads-about"><span class="heads-name"><span class="heads-serial" title="${h.serial}">${(0, $6ea00b1fb53290c9$export$20e949be0ced0533)(h.serial)}</span>${h.serial === current ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="heads-on">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_on_handle')}</span>` : ''}</span>
            <span class="heads-sub">${[
                this._headTypeName(hass, h.type),
                h.wear !== null ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_worn').replace('{n}', Math.round(h.wear)) : '',
                h.sessions ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, h.sessions === 1 ? 'day_all_count_one' : 'day_all_count').replace('{n}', h.sessions) : '',
                h.lastUsed ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'daily_last').replace('{when}', this._ageText(hass, h.lastUsed)) : ''
            ].filter(Boolean).join(" \xb7 ")}</span></span>`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-panel" role="group" aria-label="${text('heads_title')}">
            <div class="heads-head"><span>${text('heads_title')}</span>
                <button class="legend-close" aria-label="${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_close')}" @click=${()=>this._toggleHeads(false)}>×</button></div>
            ${off ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-note">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_off')}</div>` : ''}
            ${mineShown.map((h)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-row">${about(h)}
                <button class="heads-act" @click=${()=>this._setHead(h, {})}>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_remove')}</button></div>`)}
            ${!mine.length && !off ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-note">${text('heads_none')}</div>` : ''}
            ${open.length ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="legend-sub">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_open')}</div>` : ''}
            ${openShown.map((h)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-row new">${about(h)}<span class="heads-acts">
                <button class="heads-act primary" @click=${()=>this._setHead(h, {
                    person: person
                })}>${text('heads_add')}</button>
                <button class="heads-act" @click=${()=>this._setHead(h, {
                    not_person: person
                })}>${text('heads_not')}</button></span></div>`)}
            ${folded ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="heads-act heads-all" aria-expanded="${!!this._headsAll}"
                @click=${()=>{
            this._headsAll = !this._headsAll;
            this.requestUpdate();
        }}>${this._headsAll ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_fewer') : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_all').replace('{n}', mine.length + open.length)}</button>` : ''}
            ${this._headUndo ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-note">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_saved')}
                <button class="heads-act" @click=${()=>this._undoHead()}>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_undo')}</button></div>` : ''}
            ${this._headError ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-note error">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_failed')}</div>` : ''}
        </div>`;
    }
    /** A head's kind in words, as the integration's own sensor puts it. */ _headTypeName(hass, type) {
        return type && hass.localize?.(`component.${this._entityIds.integration}.entity.sensor.brushhead_type.state.${type}`) || '';
    }
    /**
     * The heads of the sessions being fetched, or waiting for the brush to
     * wake: why the days are still full of question marks.
     */ _headProgress(hass, connected) {
        const p = (0, $6ea00b1fb53290c9$export$639050636755014f)(hass.states[this._entityIds.session_history]?.attributes, connected);
        if (!p) return '';
        if (!p.total) return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-hint heads-progress">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_waiting').replace('{n}', p.waiting)}</div>`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="heads-hint heads-progress">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'heads_fetching').replace('{done}', p.done).replace('{total}', p.total)}
            <div class="sync-bar"><div class="sync-bar-fill" style="width: ${(p.done / p.total * 100).toFixed(1)}%"></div></div></div>`;
    }
    async _assignHead(serial, whose) {
        await this._hass.callWS({
            type: 'call_service',
            domain: this._entityIds.integration,
            service: 'assign_brushhead',
            service_data: {
                serial: serial,
                ...whose
            }
        });
    }
    /** Say whose a head is ({person}), whose not ({not_person}), or neither ({}). */ async _setHead(head, whose) {
        await this._saveHeads([
            [
                head.serial,
                whose
            ]
        ], head);
    }
    /** Back to what was said about the head before. */ async _undoHead() {
        const { serial: serial, person: person, not: not } = this._headUndo;
        await this._saveHeads([
            [
                serial,
                {}
            ],
            ...not.map((p)=>[
                    serial,
                    {
                        not_person: p
                    }
                ]),
            ...person ? [
                [
                    serial,
                    {
                        person: person
                    }
                ]
            ] : []
        ], null);
    }
    async _saveHeads(steps, undo) {
        if (this._headSaving) return;
        this._headSaving = true;
        this._headError = false;
        try {
            for (const [serial, whose] of steps)await this._assignHead(serial, whose);
            this._headUndo = undo;
        } catch (e) {
            console.warn('toothbrush-card: assign_brushhead failed', e);
            this._headError = true;
        }
        this._headSaving = false;
        // The integration answers with the new state of things.
        this._daily.mark = '';
        this.requestUpdate();
    }
    get _bhClipId() {
        if (!this.__bhClipId) this.__bhClipId = Math.random().toString(36).slice(2, 8);
        return this.__bhClipId;
    }
    _getBrushheadColor(wear) {
        // Chip colour class (green/amber/red), shared by the glyph fill and
        // the value text so head matches the battery chip sitting next to it.
        if (wear >= 80) return 'red';
        if (wear >= 60) return 'amber';
        return 'green';
    }
    _getBatteryIcon(level, is_charging) {
        const batteryLevel = parseInt(level, 10);
        if (is_charging === true) return 'mdi:battery-charging';
        if (batteryLevel <= 5) return 'mdi:battery-alert-variant-outline';
        const roundedLevel = Math.min(100, Math.ceil(batteryLevel / 10) * 10);
        if (roundedLevel === 0) return 'mdi:battery-outline';
        if (roundedLevel === 100) return 'mdi:battery';
        return `mdi:battery-${roundedLevel}`;
    }
    _getModeIcon(mode) {
        const cleanMode = String(mode).toLowerCase().replace(/ /g, '_');
        if ((0, $3cb0a15594fd43d6$export$1e083828221390e5)[cleanMode]) return (0, $3cb0a15594fd43d6$export$1e083828221390e5)[cleanMode];
        // oclean_ble has some forty programmes, named by what they do.
        const kind = this._entityIds?.integration === 'oclean_ble' && [
            [
                /whiten/,
                'whiten'
            ],
            [
                /gum/,
                'gum_care'
            ],
            [
                /spa|massage/,
                'massage'
            ],
            [
                /sensitiv|gentle/,
                'sensitive'
            ],
            [
                /clean|brush/,
                'clean'
            ]
        ].find(([re])=>re.test(cleanMode));
        return (0, $3cb0a15594fd43d6$export$1e083828221390e5)[kind ? kind[1] : 'default'];
    }
    _getModeLabel(mode) {
        const cleanMode = String(mode).toLowerCase().replace(/ /g, '_');
        const key = 'mode_' + cleanMode;
        const translated = (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this._textHass, key);
        return translated !== key ? translated : mode.replace(/_/g, ' ');
    }
    _handleModeChipClick(e) {
        const entityIds = this._entityIds;
        const hass = this._hass;
        if (!hass || !entityIds) return;
        const status = entityIds.base_entity ? hass.states[entityIds.base_entity]?.state : 'unknown';
        const active = this._isActive(status);
        const modeSelectState = entityIds.mode_select ? hass.states[entityIds.mode_select] : null;
        const canSelect = entityIds.mode_select && modeSelectState?.state !== 'unavailable' && !active;
        if (canSelect) {
            this._showModeDropdown = !this._showModeDropdown;
            // Opens downward, and upward only where there is more room for it.
            const chip = e?.currentTarget?.getBoundingClientRect?.();
            const below = chip ? window.innerHeight - chip.bottom : 0;
            this._modeDropdownUp = !!chip && below < $930552a63f9e9686$var$MODE_DROPDOWN_HEIGHT && chip.top > below;
            // Wider than its chip: it grows towards the side of the card with more room.
            const card = this.getBoundingClientRect?.();
            const toEnd = chip && card ? card.right - chip.left : 0;
            const toStart = chip && card ? chip.right - card.left : 0;
            this._modeDropdownStart = toEnd > toStart;
            // A chip in the middle of a narrow card leaves too little on either side.
            this._modeDropdownShift = toEnd || toStart ? Math.max(0, $930552a63f9e9686$var$MODE_DROPDOWN_WIDTH - Math.max(toEnd, toStart)) : 0;
            this.requestUpdate();
        } else this._showMoreInfo(entityIds.mode || entityIds.mode_select);
    }
    _closeModeDropdown() {
        this._showModeDropdown = false;
        this.requestUpdate();
    }
    async _selectMode(option) {
        this._showModeDropdown = false;
        this.requestUpdate();
        await this._hass.callService('select', 'select_option', {
            entity_id: this._entityIds.mode_select,
            option: option
        });
    }
    _formatTime(seconds) {
        const secs = parseInt(seconds);
        if (isNaN(secs) || secs < 0) return '0:00';
        const minutes = Math.floor(secs / 60);
        const remainingSeconds = secs % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    static get styles() {
        return (0, $7196f8f461296504$export$8d80f9cac07cdb3)((0, (/*@__PURE__*/$parcel$interopDefault($8f9412b09dbdb6ad$exports))));
    }
    static getConfigElement() {
        return document.createElement('toothbrush-card-editor');
    }
    static getStubConfig(hass) {
        const entry = Object.values(hass.entities).find($930552a63f9e9686$export$f8997d7b344b36dd);
        return {
            device_id: entry ? entry.device_id : ""
        };
    }
}






/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const { I: $fa4883bb16db307e$var$t } = (0, $31da526ed6c1a4b9$export$8613d1ca9052b22e), $fa4883bb16db307e$export$c3825b437cbdea5c = (o)=>null === o || "object" != typeof o && "function" != typeof o, $fa4883bb16db307e$export$80c36ae3cab9881d = {
    HTML: 1,
    SVG: 2,
    MATHML: 3
}, $fa4883bb16db307e$export$6b6d145ec2a44ca9 = (o, t)=>void 0 === t ? void 0 !== o?._$litType$ : o?._$litType$ === t, $fa4883bb16db307e$export$6a0e8de894d2fcca = (o)=>null != o?._$litType$?.h, $fa4883bb16db307e$export$2f448fec17d50a3e = (o)=>void 0 !== o?._$litDirective$, $fa4883bb16db307e$export$f28e31de6a6eaf32 = (o)=>o?._$litDirective$, $fa4883bb16db307e$export$7f431ad0fff82fd9 = (o)=>void 0 === o.strings, $fa4883bb16db307e$var$r = ()=>document.createComment(""), $fa4883bb16db307e$export$291b2338ad9b0b30 = (o, i, n)=>{
    const e = o._$AA.parentNode, l = void 0 === i ? o._$AB : i._$AA;
    if (void 0 === n) {
        const i = e.insertBefore($fa4883bb16db307e$var$r(), l), d = e.insertBefore($fa4883bb16db307e$var$r(), l);
        n = new $fa4883bb16db307e$var$t(i, d, o, o.options);
    } else {
        const t = n._$AB.nextSibling, i = n._$AM, d = i !== o;
        if (d) {
            let t;
            n._$AQ?.(o), n._$AM = o, void 0 !== n._$AP && (t = o._$AU) !== i._$AU && n._$AP(t);
        }
        if (t !== l || d) {
            let o = n._$AA;
            for(; o !== t;){
                const t = o.nextSibling;
                e.insertBefore(o, l), o = t;
            }
        }
    }
    return n;
}, $fa4883bb16db307e$export$cb8bf9562088e9f4 = (o, t, i = o)=>(o._$AI(t, i), o), $fa4883bb16db307e$var$u = {}, $fa4883bb16db307e$export$ea70d9dd5965b1c8 = (o, t = $fa4883bb16db307e$var$u)=>o._$AH = t, $fa4883bb16db307e$export$59e9bce518cde500 = (o)=>o._$AH, $fa4883bb16db307e$export$3133b3144bbba267 = (o)=>{
    o._$AR(), o._$AA.remove();
}, $fa4883bb16db307e$export$7f600b8138c094dc = (o)=>{
    o._$AR();
};


/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const $b145e4450428ccc4$export$8dbf9c790527241e = (0, $2d84707df8ef1d74$export$99b43ad1ed32e735)(class extends (0, $2d84707df8ef1d74$export$befdefbdce210f91) {
    constructor(){
        super(...arguments), this.key = (0, $31da526ed6c1a4b9$export$45b790e32b2810ee);
    }
    render(r, t) {
        return this.key = r, t;
    }
    update(r, [t, e]) {
        return t !== this.key && ((0, $fa4883bb16db307e$export$ea70d9dd5965b1c8)(r), this.key = t), e;
    }
});











// Small pictures for the choices in the editor, as Home Assistant's own editors
// have them. They are shown as images, so theme variables do not reach them.
const $46e6b355d5fc88a7$var$THEME = {
    light: {
        line: '#bdbdbd',
        card: '#ffffff',
        part: '#d5d5d5'
    },
    dark: {
        line: '#6f6f6f',
        card: '#1c1c1c',
        part: '#4d4d4d'
    }
};
const $46e6b355d5fc88a7$var$MARK = '#009ac7';
/** The card in outline, with the row of chips marked where it would sit. */ function $46e6b355d5fc88a7$var$chipsPicture(position, teeth, { line: line, card: card, part: part }) {
    const chipsY = position === 'bottom' ? 66 : 22;
    const middle = position === 'bottom' ? 40 : 56;
    const chips = [
        10,
        36,
        62
    ].map((x)=>`<rect x="${x}" y="${chipsY}" width="24" height="12" rx="4" fill="${$46e6b355d5fc88a7$var$MARK}"/>`).join('');
    // Without the teeth there is the big timer and the bar under it.
    const center = teeth ? `<circle cx="48" cy="${middle}" r="15" fill="none" stroke="${part}" stroke-width="6" stroke-dasharray="5.2 1.53"/>` : `<rect x="30" y="${middle - 10}" width="36" height="12" rx="3" fill="${part}"/><rect x="14" y="${middle + 9}" width="68" height="3" rx="1.5" fill="${part}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="84" viewBox="0 0 96 84"><rect x="1" y="1" width="94" height="82" rx="9" fill="${card}" stroke="${line}" stroke-width="1.5"/><circle cx="14" cy="12" r="5" fill="${part}"/><rect x="23" y="10" width="32" height="4" rx="2" fill="${part}"/>${chips}${center}</svg>`;
}
const $46e6b355d5fc88a7$var$asUrl = (svg)=>`data:image/svg+xml,${encodeURIComponent(svg)}`;
function $46e6b355d5fc88a7$export$50d3bafa311381b2(position, teeth = true) {
    return {
        src: $46e6b355d5fc88a7$var$asUrl($46e6b355d5fc88a7$var$chipsPicture(position, teeth, $46e6b355d5fc88a7$var$THEME.light)),
        src_dark: $46e6b355d5fc88a7$var$asUrl($46e6b355d5fc88a7$var$chipsPicture(position, teeth, $46e6b355d5fc88a7$var$THEME.dark))
    };
}


// The people of a shared brush, in the preview of whose session was whose.
const $2e9f76afc74d559a$var$PEOPLE_COLORS = [
    '#0089b3',
    '#8250c4',
    '#c25a00',
    '#2e7d32'
];
const $2e9f76afc74d559a$var$PREVIEW_DAYS = 14;
const $2e9f76afc74d559a$var$PREVIEW_UNCLEAR = 3;
class $2e9f76afc74d559a$export$eec44ce80a6d3e24 extends (0, $e89bd179aac61174$export$3f2f9f5909897157) {
    static get properties() {
        return {
            hass: {
                attribute: false
            },
            _config: {
                state: true
            },
            _dragIndex: {
                state: true
            },
            _overIndex: {
                state: true
            },
            _rule: {
                state: true
            },
            _ruleDraft: {
                state: true
            },
            _ruleNote: {
                state: true
            },
            _ruleOpen: {
                state: true
            }
        };
    }
    constructor(){
        super();
        this._dragIndex = -1;
        this._overIndex = -1;
        // Whose session is whose on a shared brush: `_rule` as stored for the handle, not
        // part of this card's config; `_ruleDraft` while it is being changed.
        this._unwatchRule();
    }
    disconnectedCallback() {
        super.disconnectedCallback?.();
        this._unwatchRule();
    }
    setConfig(config) {
        if (this._ruleFor && this._ruleFor !== config.device_id) this._unwatchRule();
        this._config = config;
    }
    get _sectorOrder() {
        const numSectors = this._getNumSectors();
        const defaultOrder = numSectors === 6 ? (0, $930552a63f9e9686$export$d18f9bb4634fc18d) : (0, $930552a63f9e9686$export$5055f2a665f9cd1e);
        if (this._config.sector_order?.length === numSectors) return [
            ...this._config.sector_order
        ];
        return [
            ...defaultOrder
        ];
    }
    _getNumSectors() {
        if (this._config?.num_sectors) return this._config.num_sectors;
        return this._getEntityNumSectors();
    }
    _getEntityNumSectors() {
        if (!this.hass || !this._config?.device_id) return 4;
        for(const entityId in this.hass.entities){
            const entity = this.hass.entities[entityId];
            if (entity.device_id === this._config.device_id && entity.translation_key === 'number_of_sectors') return parseInt(this.hass.states[entityId]?.state) || 4;
        }
        return 4;
    }
    _hasSectorEntity() {
        if (!this.hass || !this._config?.device_id) return false;
        return Object.values(this.hass.entities).some((e)=>e.device_id === this._config.device_id && e.translation_key === 'sector');
    }
    /**
     * The handle's own ring colour, if this device reports one. Read through
     * the card's own reader, so the hint can never promise an accent the card
     * would not paint.
     */ _ringColor() {
        if (!this.hass || !this._config?.device_id) return null;
        return (0, $930552a63f9e9686$export$3377c1afbe28d21)(this.hass, this._deviceIds());
    }
    _hasVerdictSource() {
        if (!this.hass || !this._config?.device_id) return false;
        // Resolved the same way the card resolves it, rather than by a rule
        // of its own: a switch shown for a device whose verdict the card
        // would never render is a control that does nothing.
        const ids = this._deviceIds();
        // A handle that reports neither can still be given a verdict the card
        // works out itself - but only from its own record of the session, so
        // that entity is what makes the switch worth showing.
        return !!(ids.smiley || ids.score || ids.last_session);
    }
    /** Whether the sessions of this device say which brush head was on. */ _filesHeads() {
        if (!this.hass || !this._config?.device_id) return false;
        return (0, $6ea00b1fb53290c9$export$cf797a453fd76e73)(this._deviceIds());
    }
    /** Whether they can be told apart by the order people brush in instead. */ _usesOrder() {
        if (!this.hass || !this._config?.device_id) return false;
        return (0, $3abb46ecdedeb9c5$export$cbd92e8d6ac89a84)(this._deviceIds());
    }
    _watchRule() {
        const id = this._config.device_id;
        if (this.isConnected === false || this._ruleFor === id) return;
        this._unwatchRule();
        this._ruleFor = id;
        this._endRule = (0, $3abb46ecdedeb9c5$export$f002a7125f8e0407)(this.hass, id, (rule, supported)=>{
            this._rule = rule;
            this._ruleSupported = supported;
        });
        this._endSessions = (0, $3abb46ecdedeb9c5$export$e47f94a91a7d06e)((device)=>{
            if (device === id) this.requestUpdate();
        });
    }
    _unwatchRule() {
        this._endRule?.();
        this._endRule = null;
        this._endSessions?.();
        this._endSessions = null;
        this._ruleFor = null;
        // undefined: not answered yet.
        this._rule = undefined;
        this._ruleSupported = true;
        this._ruleDraft = null;
        this._ruleNote = null;
        // Opened or shut by hand; until then open while nothing is set up.
        this._ruleOpen = null;
    }
    /** The rule on screen: as being changed, as stored, or begun with this card's person. */ _shownRule() {
        return this._ruleDraft || this._rule || {
            mode: 'time',
            order: this._config.person ? [
                this._config.person
            ] : [],
            fewer: {},
            times: {}
        };
    }
    _changeRule(order, fewer = this._shownRule().fewer) {
        // Somebody taken out is taken out everywhere. A choice begun but not
        // finished is kept while editing; only a whole one is saved.
        const kept = {};
        for(let n = 1; n < order.length; n++)kept[n] = (fewer[n] || []).filter((p)=>order.includes(p));
        this._draftRule({
            order: order,
            fewer: kept
        });
    }
    _draftRule(change) {
        this._ruleDraft = {
            ...this._shownRule(),
            ...change
        };
        this._ruleNote = null;
        this._ruleOpen = true;
    }
    /** Somebody's time, `i` 0 from and 1 until; both empty for none. */ _setTime(person, part, i, value) {
        const { times: times = {} } = this._shownRule();
        const time = [
            ...times[person]?.[part] || [
                '',
                ''
            ]
        ];
        time[i] = value;
        this._draftRule({
            times: {
                ...times,
                [person]: {
                    ...times[person],
                    [part]: time
                }
            }
        });
    }
    _moveInRule(i, by) {
        const order = [
            ...this._shownRule().order
        ];
        [order[i], order[i + by]] = [
            order[i + by],
            order[i]
        ];
        this._changeRule(order);
    }
    /** Who it was when only `n` brushed: tapped on or off, the first one tapped gives way. */ _pickFewer(n, person) {
        const { order: order, fewer: fewer } = this._shownRule();
        const now = fewer[n] || [];
        const picked = person === null ? [] : now.includes(person) ? now.filter((p)=>p !== person) : [
            ...now,
            person
        ].slice(-n);
        this._changeRule(order, {
            ...fewer,
            [n]: picked
        });
    }
    async _saveRule() {
        if (this._ruleSaving) return;
        this._ruleSaving = true;
        const id = this._config.device_id;
        const draft = this._shownRule();
        let note = 'heads_saved';
        try {
            await (0, $3abb46ecdedeb9c5$export$84a3f3f0ad150afa)(this.hass, id, (0, $3abb46ecdedeb9c5$export$73ca838652de6400)(draft));
            // Changed again meanwhile: that is still to save.
            if (this._ruleDraft === draft) this._ruleDraft = null;
        } catch (e) {
            console.warn('toothbrush-card: the brushing order was not saved', e);
            note = 'heads_failed';
        }
        this._ruleSaving = false;
        if (this._config.device_id === id) this._ruleNote = note;
    }
    /** The people sharing the handle: once for all its cards, with a button of its own. */ _renderRule() {
        this._watchRule();
        if (!this._config.person && !this._rule && !this._ruleDraft) return '';
        const text = (key)=>(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, key);
        const box = (content)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="field rule-box">
            <div class="rule-title">${text('order_title')}</div>${content}</div>`;
        if (this._rule === undefined) return box('');
        if (!this._ruleSupported) return box((0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-note">${text('order_unsupported')}</div>`);
        const rule = this._shownRule();
        const { order: order } = rule;
        const byTime = rule.mode === 'time';
        const admin = this.hass.user?.is_admin !== false;
        const name = (p)=>this.hass.states[p]?.attributes?.friendly_name || p.replace(/^person\./, '');
        const open = this._ruleOpen ?? !this._rule;
        const head = (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="rule-head" aria-expanded="${open}" @click=${()=>{
            this._ruleOpen = !open;
        }}>
            <span class="rule-title">${text('order_title')}</span>
            ${open ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="rule-note">${text(byTime ? 'order_by_time' : 'order_by_order')} · ${order.map(name).join(', ')}${this._ruleDraft ? ` \xb7 ${text('order_unsaved')}` : ''}</span>`}
            <span class="rule-fold" aria-hidden="true">${open ? "\u25B4" : "\u25BE"}</span></button>`;
        if (!open) return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="field rule-box ${this._ruleDraft ? 'unsaved' : ''}">${head}</div>`;
        const problem = byTime ? (0, $3abb46ecdedeb9c5$export$6f077eb9463e34d4)(rule) : null;
        const half = !byTime && order.some((_, n)=>n && rule.fewer[n]?.length && rule.fewer[n].length < n);
        // One alone needs no rule; nobody takes it away.
        const ready = !!this._ruleDraft && order.length !== 1 && !half && !(problem && order.length);
        const wrong = problem && (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${problem.part ? `${text(`week_${problem.part}`)}: ` : ''}${text(problem.key).replace('{name}', name(problem.who[0])).replace('{other}', problem.who[1] ? name(problem.who[1]) : '')}`;
        const mode = (key, on)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="rule-mode ${on ? 'on' : ''}" aria-pressed="${on}" ?disabled=${!admin}
            @click=${()=>{
                if (!on) this._draftRule({
                    mode: key
                });
            }}>${text(`order_by_${key}`)}</button>`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="field rule-box ${this._ruleDraft ? 'unsaved' : ''}">${head}
            <div class="rule-note">${text('order_note')}</div>
            <div class="rule-modes" role="group">${mode('time', byTime)}${mode('order', !byTime)}</div>
            <div class="rule-note">${text(byTime ? 'order_by_time_hint' : 'order_by_order_hint')}</div>
            ${order.map((p, i)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-row">
                <span class="rule-no" style="background: ${$2e9f76afc74d559a$var$PEOPLE_COLORS[i]}">${byTime ? name(p).charAt(0).toUpperCase() : i + 1}</span>
                <span class="rule-who">${name(p)} ${byTime ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span>${text(i ? 'order_next' : 'order_first')}</span>`}</span>
                ${admin ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    ${byTime ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <button class="rule-btn" ?disabled=${!i} title="${text('order_up')}" aria-label="${text('order_up')}: ${name(p)}"
                        @click=${()=>this._moveInRule(i, -1)}>↑</button>
                    <button class="rule-btn" ?disabled=${i === order.length - 1} title="${text('order_down')}" aria-label="${text('order_down')}: ${name(p)}"
                        @click=${()=>this._moveInRule(i, 1)}>↓</button>`}
                    <button class="rule-btn" aria-label="${text('heads_remove')}: ${name(p)}"
                        @click=${()=>this._changeRule(order.filter((x)=>x !== p))}>${text('heads_remove')}</button>` : ''}
            </div>
            ${byTime ? this._renderTimes(p, name(p), rule.times?.[p], problem, admin) : ''}`)}
            ${''}
            ${admin && order.length < (0, $3abb46ecdedeb9c5$export$a3b48c06cd9dbbc5) ? (0, $b145e4450428ccc4$export$8dbf9c790527241e)(order.join(), (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<ha-selector
                .hass=${this.hass}
                .selector=${{
            entity: {
                filter: {
                    domain: 'person'
                },
                exclude_entities: order
            }
        }}
                .required=${false}
                .value=${''}
                .label=${text('order_add')}
                @value-changed=${(ev)=>{
            ev.stopPropagation?.();
            const p = ev.detail.value;
            if (p && !order.includes(p)) this._changeRule([
                ...order,
                p
            ]);
        }}
            ></ha-selector>`) : ''}
            ${byTime || order.length < 2 ? '' : this._renderFewer(rule, name, admin)}
            ${this._renderPreview(rule, name)}
            ${admin && this._ruleDraft ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-warn">${text('order_unsaved_hint')}</div>` : ''}
            ${admin ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-end">
                <span class="rule-note" role="status">${order.length === 1 ? text('order_two') : half ? text('order_half') : wrong && order.length ? wrong : this._ruleNote ? text(this._ruleNote) : ''}</span>
                <button class="rule-btn save" ?disabled=${!ready} @click=${()=>this._saveRule()}>${text('order_save')}</button>
            </div>` : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-note">${text('order_admin')}</div>`}</div>`;
    }
    /** When somebody brushes, in the morning and in the evening. */ _renderTimes(person, name, times, problem, admin) {
        const text = (key)=>(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, key);
        // The clock in the field follows the theme on screen, not the system's.
        const scheme = this.hass.themes?.darkMode ? 'dark' : 'light';
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-times" style="color-scheme: ${scheme}">${(0, $3abb46ecdedeb9c5$export$fcd1e3dcce9c5364).map((part)=>{
            const bad = problem?.part === part && problem.who.includes(person);
            const field = (i)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<input type="time" class="${bad ? 'bad' : ''}" .value=${times?.[part]?.[i] || ''} ?disabled=${!admin}
                aria-label="${name}, ${text(`week_${part}`)}, ${text(i ? 'order_until' : 'order_from')}" aria-invalid="${bad}"
                @change=${(ev)=>this._setTime(person, part, i, ev.target.value)}>`;
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-time"><span class="rule-part">${text(`week_${part}`)}</span><span class="rule-span">${field(0)}<span>–</span>${field(1)}</span></div>`;
        })}</div>`;
    }
    /** Who it was when not everybody brushed: left unclear unless said, so out of the way. */ _renderFewer({ order: order, fewer: fewer }, name, admin) {
        const text = (key)=>(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, key);
        const counts = order.slice(1).map((_, i)=>i + 1);
        const said = counts.some((n)=>fewer[n]?.length);
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<details class="rule-fewer">
            <summary>${text('order_when_fewer')}${said ? '' : `: ${text('order_open')}`}</summary>
            ${counts.map((n)=>{
            const picked = fewer[n] || [];
            const chip = (label, on, person)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<button class="rule-btn ${on ? 'on' : ''}" aria-pressed="${on}"
                    ?disabled=${!admin} @click=${()=>this._pickFewer(n, person)}>${label}</button>`;
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-ask">${text(n === 1 ? 'order_one' : 'order_some').replace('{n}', n)}</div>
                    <div class="rule-chips">${order.map((p)=>chip(name(p), picked.includes(p), p))}${chip(text('order_open'), !picked.length, null)}</div>`;
        })}</details>`;
    }
    /** The rule tried out on the last sessions, before it is saved. */ _renderPreview(rule, name) {
        const now = Date.now();
        const from = now - $2e9f76afc74d559a$var$PREVIEW_DAYS * 86400000;
        // What the rule itself makes of them, without what was put right by hand.
        const sessions = (0, $3abb46ecdedeb9c5$export$c6bd895bbaa1f6fb)(this._config.device_id).filter((s)=>s.endedAt >= from).map(({ person: person, ...s })=>s);
        if (!sessions.length || !rule.order.length) return '';
        const text = (key)=>(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, key);
        const { order: order } = rule;
        const list = (0, $3abb46ecdedeb9c5$export$3340095ed25aa42a)(sessions, rule.mode === 'time' ? rule : (0, $3abb46ecdedeb9c5$export$73ca838652de6400)(rule), now, true, (0, $11175987bff6b595$export$1a5b5c57be68b274)(this._config));
        const bar = (part)=>{
            const [first, last] = (0, $3abb46ecdedeb9c5$export$388e5ce185415c0d)[part];
            const x = (minute)=>((minute - first) / (last - first) * 100).toFixed(1);
            const clock = (minute)=>(0, $c32e617c3becedab$export$88b8a145aada0103)(this.hass, new Date(2026, 0, 1, 0, minute).getTime());
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-note">${text(`week_${part}`)}</div>
                <div class="rule-bar">${rule.mode !== 'time' ? '' : order.map((p, i)=>{
                const w = (0, $3abb46ecdedeb9c5$export$b4f4373a7fbefac5)(part, rule.times?.[p]?.[part]);
                return w ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="rule-band" style="left: ${x(w[0])}%; width: ${(x(w[1]) - x(w[0])).toFixed(1)}%; background: ${$2e9f76afc74d559a$var$PEOPLE_COLORS[i]}"></span>` : '';
            })}${list.filter((s)=>(0, $11175987bff6b595$export$237466b926e29c8d)((0, $11175987bff6b595$export$73bff514fa2e162d)(s)).part === part).map((s, i)=>{
                const d = new Date((0, $11175987bff6b595$export$73bff514fa2e162d)(s));
                let minute = d.getHours() * 60 + d.getMinutes();
                if (minute < first) minute += 1440;
                // In four rows, or sessions at the same time of day hide one another.
                return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span class="rule-dot ${s.who ? '' : 'open'}" title="${(0, $c32e617c3becedab$export$88b8a145aada0103)(this.hass, d.getTime())} · ${s.who ? name(s.who) : text(s.why)}"
                        style="left: ${x(minute)}%; top: ${4 + i % 4 * 5}px;${s.who ? ` background: ${$2e9f76afc74d559a$var$PEOPLE_COLORS[order.indexOf(s.who)]}` : ''}"></span>`;
            })}</div>
                <div class="rule-axis"><span>${clock(first)}</span><span>${clock((first + last) / 2)}</span><span>${clock(last)}</span></div>`;
        };
        // Which ones and why, in words: the bars only say so on hovering.
        const unclear = rule.mode === 'time' || (0, $3abb46ecdedeb9c5$export$73ca838652de6400)(rule) ? list.filter((s)=>!s.who) : [];
        const count = (who)=>list.filter((s)=>s.who === who).length;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<div class="rule-preview">
            <div class="rule-ask">${text('order_preview')}</div>
            ${(0, $3abb46ecdedeb9c5$export$fcd1e3dcce9c5364).map(bar)}
            <div class="rule-sums">${order.map((p, i)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<span><span class="rule-key" style="background: ${$2e9f76afc74d559a$var$PEOPLE_COLORS[i]}"></span>${name(p)} ${count(p)}</span>`)}
                <span><span class="rule-key open"></span>${text('order_open')} ${count(null)}</span></div>
            ${unclear.length ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<ul class="rule-unclear">${unclear.slice(-$2e9f76afc74d559a$var$PREVIEW_UNCLEAR).reverse().map((s)=>{
            const at = (0, $11175987bff6b595$export$73bff514fa2e162d)(s);
            return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<li>${(0, $c32e617c3becedab$export$407180b957f39d7e)(this.hass, at)} ${(0, $c32e617c3becedab$export$c4e890008b690b8d)(this.hass, at)}, ${(0, $c32e617c3becedab$export$88b8a145aada0103)(this.hass, at)} · ${text(s.why)}</li>`;
        })}${unclear.length > $2e9f76afc74d559a$var$PREVIEW_UNCLEAR ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`<li>+${unclear.length - $2e9f76afc74d559a$var$PREVIEW_UNCLEAR}</li>` : ''}</ul>` : ''}
        </div>`;
    }
    /** Whether this device keeps a record of its own sessions. */ _hasSessionRecord() {
        if (!this.hass || !this._config?.device_id) return false;
        return !!this._deviceIds().last_session;
    }
    /**
     * Whether a session could be reconstructed from stored readings.
     *
     * The rebuild works off the elapsed-time reading or the brushing switch, so
     * a device with neither has nothing to rebuild from and the switch would do nothing.
     */ _canRebuildFromHistory() {
        if (!this.hass || !this._config?.device_id) return false;
        const ids = this._deviceIds();
        return !!(ids.duration || ids.brushing_switch);
    }
    _fireConfig(config) {
        this.dispatchEvent(new CustomEvent('config-changed', {
            bubbles: true,
            composed: true,
            detail: {
                config: config
            }
        }));
    }
    _valueChanged(key, value) {
        const newConfig = {
            ...this._config,
            [key]: value
        };
        if (value === '' || value === undefined) delete newConfig[key];
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    // Whether the recap is shown at all - its own switch, so that the
    // dropdown below is only ever about how long. An off state hidden in a
    // list of durations reads as one duration among many, which it is not.
    _recapEnabled() {
        return this._config.hold_completed !== false;
    }
    // Configs written before the switch existed carry `hold_completed:false`
    // and are read by it unchanged - the key means what it always meant.
    _recapEnabledChanged(enabled) {
        const newConfig = {
            ...this._config
        };
        delete newConfig.hold_completed;
        if (!enabled) newConfig.hold_completed = false;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    // The dropdown is now only the duration: '0.5' (default) writes no key,
    // anything else `hold_duration` in hours.
    _holdValue() {
        return this._config.hold_duration !== undefined ? String(this._config.hold_duration) : '0.5';
    }
    // The view while nobody brushes. The week is the default and writes no
    // key; the other two are written out.
    _idleViewValue() {
        return [
            'teeth',
            'today'
        ].includes(this._config.idle_view) ? this._config.idle_view : 'week';
    }
    // The full card is the default and writes no key.
    _viewChanged(value) {
        this._valueChanged('view', [
            'tile',
            'today',
            'week'
        ].includes(value) ? value : '');
    }
    _idleViewChanged(value) {
        this._valueChanged('idle_view', value === 'teeth' || value === 'today' ? value : '');
    }
    /** Two or three a day, and another number where the YAML has one. */ _dailySessionsOptions() {
        const counts = [
            ...new Set([
                2,
                3,
                Number(this._config.daily_sessions) || 2
            ])
        ].sort((a, b)=>a - b);
        return counts.map((n)=>({
                value: String(n),
                label: n === 2 || n === 3 ? `${n} (${(0, $11175987bff6b595$export$1a5b5c57be68b274)({
                    daily_sessions: n
                }).map(({ part: part })=>(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, `week_${part}`)).join(', ')})` : String(n)
            }));
    }
    // Two is the default and writes no key; midday has hours only among three.
    _dailySessionsChanged(value) {
        const count = Number(value) || 2;
        const newConfig = {
            ...this._config
        };
        delete newConfig.daily_sessions;
        if (count !== 2) newConfig.daily_sessions = count;
        if (count !== 3) {
            delete newConfig.midday_from;
            delete newConfig.midday_until;
        }
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    /** Full hours from `first` to `last`, as the clock of the language has them. */ _hourOptions(first, last) {
        return Array.from({
            length: last - first + 1
        }, (_, i)=>({
                value: String(first + i),
                label: (0, $c32e617c3becedab$export$88b8a145aada0103)(this.hass, new Date(2026, 0, 1, first + i).getTime())
            }));
    }
    /** `key`: midday_from or midday_until. The other one gives way where they would cross. */ _middayChanged(key, value) {
        // A cleared dropdown says nothing.
        if (!value) return;
        let [, { from: from }, { from: until }] = (0, $11175987bff6b595$export$1a5b5c57be68b274)(this._config);
        if (key === 'midday_from') {
            from = Number(value);
            until = Math.max(until, from + 1);
        } else {
            until = Number(value);
            from = Math.min(from, until - 1);
        }
        const newConfig = {
            ...this._config
        };
        delete newConfig.midday_from;
        delete newConfig.midday_until;
        if (from !== (0, $11175987bff6b595$export$12ff5c3bfd2b65e1)) newConfig.midday_from = from;
        if (until !== (0, $11175987bff6b595$export$a21e845e6cd2e21e)) newConfig.midday_until = until;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    _renderDailySessions() {
        const parts = (0, $11175987bff6b595$export$1a5b5c57be68b274)(this._config);
        const select = (options, label, value, changed, indented = false)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="${indented ? 'field indented' : 'field'}">
                <ha-selector
                    .hass=${this.hass}
                    .selector=${{
                select: {
                    mode: 'dropdown',
                    options: options
                }
            }}
                    .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, label)}
                    .value=${value}
                    @value-changed=${(ev)=>changed(ev.detail.value)}
                ></ha-selector>
            </div>`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`${select(this._dailySessionsOptions(), 'config_daily_sessions', String(Number(this._config.daily_sessions) || 2), (value)=>this._dailySessionsChanged(value))}
            ${parts.length !== 3 ? '' : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                ${select(this._hourOptions(4, 22), 'config_midday_from', String(parts[1].from), (value)=>this._middayChanged('midday_from', value), true)}
                ${select(this._hourOptions(5, 23), 'config_midday_until', String(parts[2].from), (value)=>this._middayChanged('midday_until', value), true)}`}`;
    }
    /**
     * Whether the brush can say it is charging. A state that lists its
     * options without it never will, and the section would do nothing.
     */ _reportsCharging() {
        if (!this.hass || !this._config?.device_id) return false;
        const options = this.hass.states[this._deviceIds().base_entity]?.attributes?.options;
        return !Array.isArray(options) || options.some((o)=>[
                'charging',
                'charge'
            ].includes(String(o).toLowerCase()));
    }
    _chargingUntilChanged(value) {
        this._valueChanged('charging_until', Number(value) === (0, $8fe00a792f4b12e4$export$a3b171aefc927ffa) ? '' : value);
    }
    // The end screen of the day views: '20' (default) writes no key,
    // anything else `summary_duration` in seconds.
    _summaryValue() {
        return this._config.summary_duration !== undefined ? String(this._config.summary_duration) : '20';
    }
    _summaryChanged(value) {
        const newConfig = {
            ...this._config
        };
        delete newConfig.summary_duration;
        if (value !== undefined && value !== '20') newConfig.summary_duration = Number(value);
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    _holdChanged(value) {
        const newConfig = {
            ...this._config
        };
        delete newConfig.hold_duration;
        if (value !== undefined && value !== '0.5') newConfig.hold_duration = Number(value);
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    _deviceOptions() {
        const seen = new Map();
        for(const entityId in this.hass.entities){
            const entity = this.hass.entities[entityId];
            if (!entity.device_id || seen.has(entity.device_id)) continue;
            if (!(0, $930552a63f9e9686$export$f8997d7b344b36dd)(entity)) continue;
            const device = this.hass.devices?.[entity.device_id];
            seen.set(entity.device_id, device?.name_by_user || device?.name || entity.device_id);
        }
        const options = [
            ...seen.entries()
        ].map(([value, label])=>({
                value: value,
                label: label
            })).sort((a, b)=>a.label.localeCompare(b.label));
        // Keep a manually configured device_id visible instead of "Unknown
        // device selected", even if it doesn't qualify above.
        const current = this._config.device_id;
        if (current && !seen.has(current)) {
            const device = this.hass.devices?.[current];
            options.push({
                value: current,
                label: device?.name_by_user || device?.name || current
            });
        }
        return options;
    }
    _deviceChanged(ev) {
        const deviceId = ev.detail.value;
        const newConfig = {
            ...this._config,
            device_id: deviceId
        };
        delete newConfig.sector_order;
        delete newConfig.num_sectors;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    // --- Drag & Drop ---
    _dragStart(ev, index) {
        this._dragIndex = index;
        ev.dataTransfer.effectAllowed = 'move';
    }
    _dragOver(ev, index) {
        ev.preventDefault();
        ev.dataTransfer.dropEffect = 'move';
        if (index !== this._overIndex) this._overIndex = index;
    }
    _drop(ev, index) {
        ev.preventDefault();
        if (this._dragIndex === -1 || this._dragIndex === index) {
            this._dragIndex = -1;
            this._overIndex = -1;
            return;
        }
        const order = this._sectorOrder;
        const [moved] = order.splice(this._dragIndex, 1);
        order.splice(index, 0, moved);
        this._dragIndex = -1;
        this._overIndex = -1;
        this._valueChanged('sector_order', order);
    }
    _moveItem(index, direction) {
        const target = index + direction;
        const order = this._sectorOrder;
        if (target < 0 || target >= order.length) return;
        [order[index], order[target]] = [
            order[target],
            order[index]
        ];
        this._valueChanged('sector_order', order);
    }
    _dragEnd() {
        this._dragIndex = -1;
        this._overIndex = -1;
    }
    _resetOrder() {
        const newConfig = {
            ...this._config
        };
        delete newConfig.sector_order;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    _numSectorsChanged(value) {
        const parsed = parseInt(value);
        const entityValue = this._getEntityNumSectors();
        const newConfig = {
            ...this._config
        };
        if (parsed && parsed !== entityValue) newConfig.num_sectors = parsed;
        else delete newConfig.num_sectors;
        delete newConfig.sector_order;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    // --- Layout (property placement) ---
    _deviceIds() {
        if (!this.hass || !this._config?.device_id) return {};
        return (0, $930552a63f9e9686$export$23f5d0f4bf90bc55)(this.hass, this._config.device_id);
    }
    // Effective layout as fixed-length editor slots: chips padded to 4, all four
    // corner keys present (empty string = unset). Resolved for the device so the
    // shared contact slot reads as the reading it actually has (intensity vs
    // pressure).
    _editorLayout() {
        const ids = this._deviceIds();
        const avail = this._availableSet(ids);
        const eff = (0, $930552a63f9e9686$export$367d6925611d406e)((0, $930552a63f9e9686$export$d859d72b10c9a984)(this._config), ids);
        // Drop readings the device doesn't have so the editor never shows a slot
        // filled with something that can't render (e.g. the default head corner
        // on a handle without a brush-head sensor).
        const availChips = eff.chips.filter((p)=>avail.has(p));
        const chips = [
            0,
            1,
            2,
            3
        ].map((i)=>availChips[i] || '');
        const corners = {};
        for (const k of (0, $930552a63f9e9686$export$b6dc3c540a3cf071))corners[k] = avail.has(eff.corners[k]) ? eff.corners[k] : '';
        return {
            chips: chips,
            corners: corners
        };
    }
    // Properties already placed in a slot other than `except` — excluded from
    // that slot's menu so every reading is used at most once.
    _usedElsewhere(except) {
        const L = this._editorLayout();
        const used = new Set();
        L.chips.forEach((p, i)=>{
            if (p && `chip${i}` !== except) used.add(p);
        });
        for (const k of (0, $930552a63f9e9686$export$b6dc3c540a3cf071))if (L.corners[k] && `corner${k}` !== except) used.add(L.corners[k]);
        return used;
    }
    // Readings this device actually provides — everything else is hidden from
    // the menus so we never offer a chip that could not render. Pressure and
    // intensity are offered independently whenever the device exposes them (some
    // handles report both), so either can be placed.
    _availableSet(ids) {
        const a = new Set();
        if (ids.battery) a.add('battery');
        if (ids.pressure_state || ids.pressure) a.add('pressure');
        if (ids.intensity) a.add('intensity');
        if (ids.mode || ids.mode_select) a.add('mode');
        if (ids.score) a.add('score');
        // Oral-B fills the same slot with its day counter where there is no
        // wear reading, and offers brushing time as a second placeable one.
        if (ids.brushhead_wear || ids.refill_days || ids.head_age) a.add('brush_head');
        if (ids.refill_brushing_time) a.add('head_time');
        if (ids.brushhead_type) a.add('head_type');
        if (ids.battery_time) a.add('battery_time');
        return a;
    }
    _propLabel(prop) {
        // The head slot is named for what it will actually show: a wear
        // percentage on a handle that reports one, Oral-B's day counter
        // otherwise. Picking the wrong name would make the editor describe a
        // reading the card is not going to draw.
        if (prop === 'brush_head') {
            const ids = this._deviceIds();
            return (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, !ids.brushhead_wear && (ids.refill_days || ids.head_age) ? 'chip_head_days' : 'chip_head') || prop;
        }
        return (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'chip_' + prop) || prop;
    }
    _propOptions(current, usedElsewhere, avail) {
        const opts = [
            {
                value: 'none',
                label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'layout_none') || "\u2014"
            }
        ];
        for (const p of (0, $930552a63f9e9686$export$334d820851c0d6af)){
            if (p !== current && !avail.has(p)) continue;
            if (p === current || !usedElsewhere.has(p)) opts.push({
                value: p,
                label: this._propLabel(p)
            });
        }
        return opts;
    }
    _writeLayout(L) {
        const chips = L.chips.filter(Boolean);
        const corners = {};
        for (const k of (0, $930552a63f9e9686$export$b6dc3c540a3cf071))if (L.corners[k]) corners[k] = L.corners[k];
        const newConfig = {
            ...this._config,
            layout: {
                chips: chips,
                corners: corners
            }
        };
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    _layoutChipChanged(i, value) {
        const L = this._editorLayout();
        L.chips[i] = value === 'none' ? '' : value;
        this._writeLayout(L);
    }
    _layoutCornerChanged(pos, value) {
        const L = this._editorLayout();
        L.corners[pos] = value === 'none' ? '' : value;
        this._writeLayout(L);
    }
    _resetLayout() {
        const newConfig = {
            ...this._config
        };
        delete newConfig.layout;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    get _hasCustomOptions() {
        return Object.keys(this._config).some((k)=>k !== 'type' && k !== 'device_id');
    }
    _resetAll() {
        if (!confirm((0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_reset_all_confirm'))) return;
        const newConfig = {
            type: this._config.type
        };
        if (this._config.device_id) newConfig.device_id = this._config.device_id;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    _colorField(key, labelKey, fallback) {
        const value = this._config[key] || '';
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="field">
                <div class="section-label">
                    <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, labelKey)}</span>
                    ${value ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <button class="reset-btn" @click=${()=>this._valueChanged(key, '')}>Reset</button>
                    ` : ''}
                </div>
                <div class="color-field">
                    <input type="color" class="color-input"
                           .value=${value || fallback}
                           @input=${(ev)=>this._valueChanged(key, ev.target.value)}>
                    <ha-input
                        .value=${value}
                        .placeholder=${fallback}
                        @input=${(ev)=>this._valueChanged(key, ev.target.value)}
                    ></ha-input>
                </div>
            </div>
        `;
    }
    // The three tooth colors as one compact row under a shared heading;
    // the heading's Reset clears all of them.
    _colorRow() {
        const items = [
            [
                'tooth_color',
                'color_tooth',
                '#d1d5db'
            ],
            [
                'active_color',
                'color_active',
                '#93c5fd'
            ],
            [
                'done_color',
                'color_done',
                '#bbf7d0'
            ]
        ];
        const anySet = items.some(([key])=>this._config[key]);
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="field">
                <div class="section-label">
                    <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_tooth_colors')}</span>
                    ${anySet ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <button class="reset-btn" @click=${this._resetColors}>Reset</button>
                    ` : ''}
                </div>
                <div class="color-row">
                    ${items.map(([key, labelKey, fallback])=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="color-item">
                            <input type="color" class="color-input"
                                   .value=${this._config[key] || fallback}
                                   @input=${(ev)=>this._valueChanged(key, ev.target.value)}>
                            <span class="color-item-lbl">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, labelKey)}</span>
                        </div>
                    `)}
                </div>
            </div>
        `;
    }
    _resetColors = ()=>{
        const newConfig = {
            ...this._config
        };
        delete newConfig.tooth_color;
        delete newConfig.active_color;
        delete newConfig.done_color;
        this._config = newConfig;
        this._fireConfig(newConfig);
    };
    _renderLayoutSection() {
        const L = this._editorLayout();
        const avail = this._availableSet(this._deviceIds());
        const posLabels = {
            top_left: 'pos_top_left',
            top_right: 'pos_top_right',
            bottom_left: 'pos_bottom_left',
            bottom_right: 'pos_bottom_right'
        };
        const selector = (options)=>({
                select: {
                    mode: 'dropdown',
                    options: options
                }
            });
        // The position of the chips is picked from pictures: a dropdown like the
        // slots around it was easily missed. A Home Assistant without the boxes
        // still shows a dropdown.
        const teeth = this._config.tooth_style !== 'none';
        // Each corner's list stands where the corner is, around what the card shows.
        const corner = (k)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="field">
                <ha-selector
                    .hass=${this.hass}
                    .selector=${selector(this._propOptions(L.corners[k], this._usedElsewhere('corner' + k), avail))}
                    .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, posLabels[k])}
                    .value=${L.corners[k] || 'none'}
                    @value-changed=${(ev)=>this._layoutCornerChanged(k, ev.detail.value)}
                ></ha-selector>
            </div>`;
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="group-label">
                <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_layout')}</span>
                <button class="reset-btn" ?disabled=${!this._config.layout}
                        @click=${this._resetLayout}>Reset</button>
            </div>
            <div class="sector-mode-hint">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_layout_hint')}</div>

            <div class="sub-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_layout_chips')}</div>
            <div class="field">
                <ha-selector
                    .hass=${this.hass}
                    .selector=${{
            select: {
                mode: 'box',
                box_max_columns: 2,
                options: [
                    {
                        value: 'top',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'chips_position_top'),
                        image: (0, $46e6b355d5fc88a7$export$50d3bafa311381b2)('top', teeth)
                    },
                    {
                        value: 'bottom',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'chips_position_bottom'),
                        image: (0, $46e6b355d5fc88a7$export$50d3bafa311381b2)('bottom', teeth)
                    }
                ]
            }
        }}
                    .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_chips_position')}
                    .value=${this._config.chips_position === 'bottom' ? 'bottom' : 'top'}
                    @value-changed=${(ev)=>this._valueChanged('chips_position', ev.detail.value === 'bottom' ? 'bottom' : '')}
                ></ha-selector>
            </div>
            ${[
            0,
            1,
            2,
            3
        ].map((i)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${selector(this._propOptions(L.chips[i], this._usedElsewhere('chip' + i), avail))}
                        .label=${`${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_layout_chip')} ${i + 1}`}
                        .value=${L.chips[i] || 'none'}
                        @value-changed=${(ev)=>this._layoutChipChanged(i, ev.detail.value)}
                    ></ha-selector>
                </div>
            `)}

            <div class="sub-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_layout_corners')}</div>
            <div class="corner-map">
                ${(0, $930552a63f9e9686$export$b6dc3c540a3cf071).slice(0, 2).map(corner)}
                <svg class="corner-middle" viewBox="0 0 120 104" aria-hidden="true">${teeth ? (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<circle cx="60" cy="52" r="42" stroke-width="11" stroke-dasharray="13.3 3.19"/>` : (0, $31da526ed6c1a4b9$export$7ed1367e7fa1ad68)`<path d="M36 44H84" stroke-width="22" stroke-linecap="round"/><path d="M8 78H112" stroke-width="6" stroke-linecap="round"/>`}</svg>
                ${(0, $930552a63f9e9686$export$b6dc3c540a3cf071).slice(2).map(corner)}
            </div>
        `;
    }
    // Own section: how readings are displayed, as opposed to the layout
    // section, which is about where they sit.
    _renderValueDisplaySection() {
        const ids = this._deviceIds();
        if (!this._availableSet(ids).has('brush_head')) return '';
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="group-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'group_value_display')}</div>
            <div class="sector-mode-hint">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_value_display_hint')}</div>
            <div class="field">
                <ha-selector
                    .hass=${this.hass}
                    .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: 'remaining',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'head_display_remaining')
                    },
                    {
                        value: 'used',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'head_display_used')
                    },
                    ...ids?.brushhead_sessions ? [
                        {
                            value: 'sessions',
                            label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'head_display_sessions')
                        }
                    ] : []
                ]
            }
        }}
                    .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_head_display')}
                    .value=${this._config.head_display || 'remaining'}
                    @value-changed=${(ev)=>this._headDisplayChanged(ev.detail.value)}
                ></ha-selector>
            </div>
        `;
    }
    // 1 is the default and maps to no config key.
    _scaleChanged(value) {
        const newConfig = {
            ...this._config
        };
        const n = Number(value);
        if (!Number.isFinite(n) || n === 1) delete newConfig.scale;
        else newConfig.scale = Math.round(n * 10) / 10;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    // 'slim' is the default and maps to no config key.
    _progressSizeChanged(value) {
        const newConfig = {
            ...this._config
        };
        if (!value || value === 'slim') delete newConfig.progress_size;
        else newConfig.progress_size = value;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    // 'remaining' is the default and maps to no config key.
    _headDisplayChanged(value) {
        const newConfig = {
            ...this._config
        };
        if (!value || value === 'remaining') delete newConfig.head_display;
        else newConfig.head_display = value;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }
    render() {
        if (!this.hass || !this._config) return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)``;
        const order = this._sectorOrder;
        const numSectors = this._getNumSectors();
        const defaultOrder = numSectors === 6 ? (0, $930552a63f9e9686$export$d18f9bb4634fc18d) : (0, $930552a63f9e9686$export$5055f2a665f9cd1e);
        const isCustom = this._config.sector_order?.length === numSectors && JSON.stringify(this._config.sector_order) !== JSON.stringify(defaultOrder);
        // The today and week cards have no teeth, readings or charging view: their options
        // are left out, but stay in the config for a change back.
        const full = ![
            'today',
            'week'
        ].includes(this._config.view);
        return (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
            <div class="editor">
                <div class="group-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'group_device')}</div>
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{
            select: {
                mode: 'dropdown',
                options: this._deviceOptions()
            }
        }}
                        .value=${this._config.device_id || ''}
                        .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_device') || 'Device'}
                        @value-changed=${this._deviceChanged}
                    ></ha-selector>
                </div>
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: 'card',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'view_card')
                    },
                    {
                        value: 'tile',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'view_tile')
                    },
                    {
                        value: 'today',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'daily_today')
                    },
                    {
                        value: 'week',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'view_week')
                    }
                ]
            }
        }}
                        .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_view')}
                        .value=${[
            'tile',
            'today',
            'week'
        ].includes(this._config.view) ? this._config.view : 'card'}
                        @value-changed=${(ev)=>this._viewChanged(ev.detail.value)}
                    ></ha-selector>
                </div>

                ${this._filesHeads() || this._usesOrder() ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{
            entity: {
                filter: {
                    domain: 'person'
                }
            }
        }}
                        .required=${false}
                        .value=${this._config.person || ''}
                        .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_person')}
                        @value-changed=${(ev)=>this._valueChanged('person', ev.detail.value || '')}
                    ></ha-selector>
                    <div class="sector-mode-hint">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, this._filesHeads() ? 'config_person_hint' : 'config_person_hint_order')}</div>
                </div>` : ''}
                ${this._usesOrder() ? this._renderRule() : ''}

                <div class="group-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'group_header')}</div>
                <div class="field row">
                    <ha-switch
                        .checked=${this._config.show_header !== false}
                        @change=${(ev)=>this._valueChanged('show_header', ev.target.checked ? '' : false)}
                    ></ha-switch>
                    <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_show_header')}</span>
                </div>

                ${this._config.show_header !== false ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="field">
                    <ha-input
                        .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_title')}
                        .value=${this._config.title || ''}
                        @input=${(ev)=>this._valueChanged('title', ev.target.value)}
                    ></ha-input>
                </div>

                <div class="field row">
                    <ha-switch
                        .checked=${this._config.show_subtitle !== false}
                        @change=${(ev)=>this._valueChanged('show_subtitle', ev.target.checked)}
                    ></ha-switch>
                    <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_subtitle')}</span>
                </div>

                <div class="field">
                    <div class="section-label">
                        <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_accent_color')}</span>
                        ${this._config.accent_color ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                            <button class="reset-btn" @click=${()=>this._valueChanged('accent_color', '')}>Reset</button>
                        ` : ''}
                    </div>
                    <div class="color-grid">
                        ${(0, $930552a63f9e9686$export$bde3a8f4155c4c5).map((c)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                            <button class="color-swatch ${this._config.accent_color === c.color ? 'selected' : ''}"
                                    style="background: ${c.color}"
                                    title="${c.name}"
                                    @click=${()=>this._valueChanged('accent_color', c.color)}>
                            </button>
                        `)}
                    </div>
                    ${this._ringColor() ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="sector-mode-hint ring-hint">
                            ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_accent_color_ring')}
                            <span class="ring-swatch" style="background: ${this._ringColor()}"></span>
                            ${this._ringColor()}
                        </div>
                    ` : ''}
                </div>

                ${this._config.accent_color || this._ringColor() ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: 'header',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'accent_style_header')
                    },
                    {
                        value: 'icon',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'accent_style_icon')
                    }
                ]
            }
        }}
                        .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_accent_style')}
                        .value=${this._config.accent_style === 'icon' ? 'icon' : 'header'}
                        @value-changed=${(ev)=>this._valueChanged('accent_style', ev.detail.value === 'icon' ? 'icon' : '')}
                    ></ha-selector>
                </div>` : ''}` : ''}

                <div class="group-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'group_teeth')}</div>
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{
            number: {
                min: 0.8,
                max: 2,
                step: 0.1,
                mode: 'slider'
            }
        }}
                        .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_scale')}
                        .value=${Number(this._config.scale) || 1}
                        @value-changed=${(ev)=>this._scaleChanged(ev.detail.value)}
                    ></ha-selector>
                </div>
                ${full ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: 'slim',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'progress_size_slim')
                    },
                    {
                        value: 'bold',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'progress_size_bold')
                    },
                    {
                        value: 'xl',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'progress_size_xl')
                    }
                ]
            }
        }}
                        .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_progress_size')}
                        .value=${this._config.progress_size || 'slim'}
                        @value-changed=${(ev)=>this._progressSizeChanged(ev.detail.value)}
                    ></ha-selector>
                </div>
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: 'teeth',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'tooth_style_teeth')
                    },
                    {
                        value: 'none',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'tooth_style_none')
                    }
                ]
            }
        }}
                        .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_tooth_style')}
                        .value=${this._config.tooth_style === 'none' ? 'none' : 'teeth'}
                        @value-changed=${(ev)=>this._valueChanged('tooth_style', ev.detail.value === 'none' ? 'none' : '')}
                    ></ha-selector>
                </div>

                ${this._config.tooth_style !== 'none' ? this._colorRow() : ''}` : ''}

                ${full && this._config.device_id && this._config.tooth_style !== 'none' ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="group-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'group_sectors')}</div>
                    <div class="field">
                        <ha-selector
                            .hass=${this.hass}
                            .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: '4',
                        label: '4'
                    },
                    {
                        value: '6',
                        label: '6'
                    }
                ]
            }
        }}
                            .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_num_sectors')}
                            .value=${String(numSectors)}
                            @value-changed=${(ev)=>this._numSectorsChanged(ev.detail.value)}
                        ></ha-selector>
                    </div>

                    <div class="section-label">
                        <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_sector_order')}</span>
                        ${isCustom ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                            <button class="reset-btn" @click=${this._resetOrder}>Reset</button>
                        ` : ''}
                    </div>
                    <div class="sector-mode-hint">
                        ${this._hasSectorEntity() ? (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_sector_mode_device') : (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_sector_mode_time')}
                    </div>
                    <div class="sector-revisit-hint">
                        ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_sector_revisit_hint')}
                    </div>
                    <div class="sector-list" @dragend=${this._dragEnd}>
                        ${order.map((zone, i)=>(0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                            <div class="sector-item ${this._dragIndex === i ? 'dragging' : ''} ${this._overIndex === i && this._dragIndex !== i ? 'over' : ''}"
                                 draggable="true"
                                 @dragstart=${(ev)=>this._dragStart(ev, i)}
                                 @dragover=${(ev)=>this._dragOver(ev, i)}
                                 @drop=${(ev)=>this._drop(ev, i)}>
                                <span class="grip">☰</span>
                                <span class="sector-num">${i + 1}</span>
                                <span class="sector-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'zone_' + zone)}</span>
                                <span class="move-buttons">
                                    <button class="move-btn" ?disabled=${i === 0}
                                            @click=${(ev)=>{
                ev.stopPropagation();
                this._moveItem(i, -1);
            }}>▲</button>
                                    <button class="move-btn" ?disabled=${i === order.length - 1}
                                            @click=${(ev)=>{
                ev.stopPropagation();
                this._moveItem(i, 1);
            }}>▼</button>
                                </span>
                            </div>
                        `)}
                    </div>

                ` : ''}

                ${full && this._config.device_id ? this._renderLayoutSection() : ''}

                ${full && this._config.device_id ? this._renderValueDisplaySection() : ''}

                <div class="group-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'group_recap')}</div>
                <div class="field row">
                    <ha-switch
                        .checked=${this._recapEnabled()}
                        @change=${(ev)=>this._recapEnabledChanged(ev.target.checked)}
                    ></ha-switch>
                    <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_show_recap')}</span>
                </div>
                ${this._recapEnabled() ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    ${this._hasVerdictSource() ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="field row indented">
                            <ha-switch
                                .checked=${this._config.show_verdict !== false}
                                @change=${(ev)=>this._valueChanged('show_verdict', ev.target.checked ? '' : false)}
                            ></ha-switch>
                            <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_show_verdict')}</span>
                        </div>
                    ` : ''}
                    ${this._hasSessionRecord() ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="field row indented">
                            <ha-switch
                                .checked=${this._config.device_recap !== false}
                                @change=${(ev)=>this._valueChanged('device_recap', ev.target.checked ? '' : false)}
                            ></ha-switch>
                            <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_device_recap')}</span>
                        </div>
                    ` : ''}
                    ${this._canRebuildFromHistory() ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="field row indented">
                            <ha-switch
                                .checked=${this._config.history_recap !== false}
                                @change=${(ev)=>this._valueChanged('history_recap', ev.target.checked ? '' : false)}
                            ></ha-switch>
                            <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_history_recap')}</span>
                        </div>
                    ` : ''}
                    ${!full ? '' : this._idleViewValue() === 'teeth' || this._config.tooth_style === 'none' ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="field indented">
                        <ha-selector
                            .hass=${this.hass}
                            .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: '0.25',
                        label: '15 min'
                    },
                    {
                        value: '0.5',
                        label: '30 min'
                    },
                    {
                        value: '1',
                        label: '1 h'
                    },
                    {
                        value: '4',
                        label: '4 h'
                    },
                    {
                        value: '8',
                        label: '8 h'
                    },
                    {
                        value: '12',
                        label: '12 h'
                    },
                    {
                        value: '24',
                        label: '24 h'
                    },
                    {
                        value: '0',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'hold_until_next_session')
                    }
                ]
            }
        }}
                            .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_hold_duration')}
                            .value=${this._holdValue()}
                            @value-changed=${(ev)=>this._holdChanged(ev.detail.value)}
                        ></ha-selector>
                    </div>` : (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="field indented">
                        <ha-selector
                            .hass=${this.hass}
                            .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: '20',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'summary_like_handle')
                    },
                    {
                        value: '60',
                        label: '1 min'
                    },
                    {
                        value: '300',
                        label: '5 min'
                    },
                    {
                        value: '1800',
                        label: '30 min'
                    }
                ]
            }
        }}
                            .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_summary_duration')}
                            .value=${this._summaryValue()}
                            @value-changed=${(ev)=>this._summaryChanged(ev.detail.value)}
                        ></ha-selector>
                    </div>`}
                ` : ''}

                <div class="field row">
                    <ha-switch
                        .checked=${this._config.merge_touch_ups !== false}
                        @change=${(ev)=>this._valueChanged('merge_touch_ups', ev.target.checked ? '' : false)}
                    ></ha-switch>
                    <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_merge_touch_ups')}</span>
                </div>

                <div class="field row">
                    <ha-switch
                        .checked=${this._config.show_legend !== false}
                        @change=${(ev)=>this._valueChanged('show_legend', ev.target.checked ? '' : false)}
                    ></ha-switch>
                    <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_show_legend')}</span>
                </div>

                ${full && this._config.tooth_style !== 'none' ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="field">
                        <ha-selector
                            .hass=${this.hass}
                            .selector=${{
            select: {
                mode: 'dropdown',
                options: [
                    {
                        value: 'teeth',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_idle_view_teeth')
                    },
                    {
                        value: 'today',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_idle_view_today')
                    },
                    {
                        value: 'week',
                        label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_idle_view_week')
                    }
                ]
            }
        }}
                            .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_idle_view')}
                            .value=${this._idleViewValue()}
                            @value-changed=${(ev)=>this._idleViewChanged(ev.detail.value)}
                        ></ha-selector>
                    </div>
                ` : ''}

                ${this._renderDailySessions()}

                ${full && this._reportsCharging() ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                    <div class="group-label">${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'group_charging')}</div>
                    <div class="field row">
                        <ha-switch
                            .checked=${this._config.show_charging !== false}
                            @change=${(ev)=>this._valueChanged('show_charging', ev.target.checked ? '' : false)}
                        ></ha-switch>
                        <span>${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_show_charging')}</span>
                    </div>
                    ${this._config.show_charging !== false ? (0, $31da526ed6c1a4b9$export$c0bb0b647f701bb5)`
                        <div class="field indented">
                            <ha-selector
                                .hass=${this.hass}
                                .selector=${{
            number: {
                min: 10,
                max: 100,
                step: 5,
                mode: 'slider',
                unit_of_measurement: '%'
            }
        }}
                                .label=${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_charging_until')}
                                .value=${(0, $8fe00a792f4b12e4$export$58eae6c602bc5c6b)(this._config)}
                                @value-changed=${(ev)=>this._chargingUntilChanged(ev.detail.value)}
                            ></ha-selector>
                        </div>
                    ` : ''}
                ` : ''}

                <button class="reset-all-btn" ?disabled=${!this._hasCustomOptions}
                        @click=${this._resetAll}>
                    ${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(this.hass, 'config_reset_all')}
                </button>

                <div class="build-info">
                    Toothbrush Card v${0, $930552a63f9e9686$export$d5e7ce6d07daf10f} · Build ${0, $de15c9db4b7b9358$export$17b81730949de002}
                </div>
            </div>
        `;
    }
    static get styles() {
        return (0, $7196f8f461296504$export$dbf350e5966cf602)`
            .editor {
                padding: 16px;
            }
            .field {
                margin-bottom: 16px;
            }
            .field.row {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            /* Settings that only mean anything while the summary is shown,
               set in from the switch that governs them. */
            .field.indented {
                margin-left: 24px;
            }
            ha-input {
                display: block;
                width: 100%;
            }
            .section-label {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-weight: 500;
                font-size: 14px;
                margin: 20px 0 8px;
                color: var(--primary-text-color);
            }
            .group-label {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--secondary-text-color, #888);
                border-top: 1px solid var(--divider-color, #e5e7eb);
                padding-top: 14px;
                margin: 24px 0 12px;
            }
            .group-label:first-child {
                border-top: none;
                padding-top: 0;
                margin-top: 0;
            }
            .reset-btn {
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 6px;
                padding: 4px 10px;
                font-size: 12px;
                cursor: pointer;
                color: var(--primary-text-color);
            }
            .reset-btn:hover:not([disabled]) {
                background: var(--secondary-background-color, #f5f5f5);
            }
            .reset-btn[disabled] {
                opacity: 0.4;
                cursor: default;
            }
            .reset-all-btn {
                display: block;
                width: 100%;
                margin-top: 24px;
                padding: 8px 12px;
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 8px;
                font-size: 13px;
                cursor: pointer;
                color: var(--error-color, #db4437);
            }
            .reset-all-btn:hover:not([disabled]) {
                border-color: var(--error-color, #db4437);
                background: var(--secondary-background-color, #f5f5f5);
            }
            .reset-all-btn[disabled] {
                opacity: 0.4;
                cursor: default;
            }
            .build-info {
                margin-top: 16px;
                text-align: center;
                font-size: 11px;
                color: var(--secondary-text-color, #727272);
                opacity: 0.8;
            }
            .sector-mode-hint {
                font-size: 12px;
                color: var(--secondary-text-color, #888);
                font-style: italic;
                margin-bottom: 8px;
            }
            /* The hint sits under the swatch grid and needs room from it. */
            .ring-hint {
                margin-top: 10px;
            }
            /* Shows the colour the hint names, beside the value itself. */
            .ring-swatch {
                display: inline-block;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                border: 1px solid var(--divider-color, #e0e0e0);
                vertical-align: baseline;
            }
            .rule-box {
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 12px;
                padding: 14px;
                display: grid;
                grid-template-columns: minmax(0, 1fr);
                gap: 10px;
            }
            .rule-box.unsaved { border-color: var(--warning-color, #ffa600); }
            .rule-warn {
                padding: 8px 10px;
                border-left: 3px solid var(--warning-color, #ffa600);
                font-size: 13px;
                color: var(--primary-text-color);
            }
            .rule-unclear { margin: 0; padding: 0; list-style: none; font-size: 12px; color: var(--secondary-text-color, #888); }
            .rule-title, .rule-ask {
                font-size: 14px;
                font-weight: 500;
                color: var(--primary-text-color);
            }
            .rule-note {
                font-size: 12px;
                color: var(--secondary-text-color, #888);
            }
            .rule-row, .rule-chips, .rule-end {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 8px;
            }
            .rule-no {
                flex: none;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                font-size: 12px;
                font-weight: 700;
                line-height: 22px;
                text-align: center;
                background: var(--primary-color, #03a9f4);
                color: var(--text-primary-color, #fff);
            }
            .rule-who {
                flex: 1;
                min-width: 0;
                font-size: 14px;
                color: var(--primary-text-color);
            }
            .rule-who span {
                font-size: 13px;
                color: var(--secondary-text-color, #888);
            }
            .rule-head {
                display: flex;
                flex-wrap: wrap;
                align-items: baseline;
                gap: 2px 8px;
                padding: 0;
                border: 0;
                background: none;
                font: inherit;
                text-align: left;
                cursor: pointer;
                color: var(--primary-text-color);
            }
            .rule-fold { margin-left: auto; }
            .rule-modes {
                display: flex;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 20px;
                overflow: hidden;
            }
            .rule-mode {
                flex: 1;
                min-height: 40px;
                border: 0;
                background: none;
                font: inherit;
                font-size: 14px;
                cursor: pointer;
                color: var(--primary-text-color);
            }
            .rule-mode.on {
                background: var(--primary-color, #03a9f4);
                color: var(--text-primary-color, #fff);
            }
            .rule-mode[disabled] { cursor: default; }
            .rule-times {
                display: grid;
                gap: 8px;
                padding-left: 30px;
                font-size: 13px;
                color: var(--secondary-text-color, #888);
            }
            /* The word above its two fields where they do not fit beside it. */
            .rule-time { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; }
            .rule-part { flex: 0 0 70px; }
            .rule-span { flex: 1 1 200px; min-width: 0; max-width: 260px; display: flex; align-items: center; gap: 6px; }
            .rule-times input {
                box-sizing: border-box;
                flex: 1 1 0;
                min-width: 0;
                height: 36px;
                padding: 0 6px;
                border: 0;
                border-bottom: 1px solid var(--secondary-text-color, #888);
                border-radius: 4px 4px 0 0;
                background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
                color: var(--primary-text-color);
                color-scheme: inherit;
                font: inherit;
                font-size: 14px;
            }
            .rule-times input.bad { border-bottom: 2px solid var(--error-color, #dc2626); }
            .rule-fewer summary { font-size: 14px; cursor: pointer; color: var(--primary-text-color); }
            .rule-fewer .rule-ask { margin: 10px 0 6px; font-weight: 400; }
            .rule-preview { display: grid; gap: 4px; }
            .rule-bar {
                position: relative;
                height: 34px;
                border-radius: 6px;
                overflow: hidden;
                background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
            }
            .rule-band { position: absolute; top: 0; bottom: 0; opacity: 0.25; }
            .rule-dot {
                position: absolute;
                box-sizing: border-box;
                width: 10px;
                height: 10px;
                margin-left: -5px;
                border-radius: 50%;
                border: 1.5px solid var(--card-background-color, #fff);
            }
            .rule-dot.open, .rule-key.open { border: 2px solid var(--primary-text-color, #212121); background: var(--card-background-color, #fff); }
            .rule-axis { display: flex; justify-content: space-between; font-size: 11px; color: var(--secondary-text-color, #888); }
            .rule-sums { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 13px; color: var(--primary-text-color); }
            .rule-key { display: inline-block; box-sizing: border-box; width: 10px; height: 10px; margin-right: 5px; border-radius: 50%; }
            .rule-end {
                justify-content: flex-end;
            }
            .rule-btn {
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 16px;
                padding: 6px 12px;
                font: inherit;
                font-size: 13px;
                cursor: pointer;
                color: var(--primary-text-color);
            }
            .rule-btn.on, .rule-btn.save:not([disabled]) {
                background: var(--primary-color, #03a9f4);
                border-color: transparent;
                color: var(--text-primary-color, #fff);
            }
            .rule-btn[disabled] {
                cursor: default;
            }
            .rule-btn[disabled]:not(.on) {
                opacity: 0.4;
            }
            .corner-map {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 12px 8px;
                margin-bottom: 12px;
                padding: 8px;
                border: 1px solid var(--divider-color);
                border-radius: var(--ha-card-border-radius, 12px);
            }
            .corner-map .field { margin: 0; min-width: 0; }
            .corner-middle {
                grid-column: 1 / -1;
                justify-self: center;
                width: 96px;
                fill: none;
                stroke: var(--divider-color);
            }
            .sub-label {
                font-size: 13px;
                font-weight: 500;
                color: var(--secondary-text-color, #888);
                margin: 12px 0 6px;
            }
            .sector-revisit-hint {
                font-size: 11px;
                color: var(--secondary-text-color, #888);
                margin-bottom: 8px;
                line-height: 1.4;
            }
            .sector-list {
                display: flex;
                flex-direction: column;
                gap: 4px;
            }
            .sector-item {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 8px 12px;
                background: var(--card-background-color, #fff);
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 8px;
                cursor: grab;
                user-select: none;
                transition: opacity 0.15s, border-color 0.15s;
            }
            .sector-item:active {
                cursor: grabbing;
            }
            .sector-item.dragging {
                opacity: 0.3;
            }
            .sector-item.over {
                border-color: var(--primary-color, #03a9f4);
                border-style: dashed;
            }
            .grip {
                color: var(--disabled-text-color, #bdbdbd);
                font-size: 14px;
                line-height: 1;
            }
            .sector-num {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                background: var(--primary-color, #03a9f4);
                color: #fff;
                font-size: 12px;
                font-weight: 600;
                flex-shrink: 0;
            }
            .sector-label {
                font-size: 14px;
                color: var(--primary-text-color);
                flex: 1;
            }
            .move-buttons {
                display: flex;
                gap: 4px;
                margin-left: auto;
            }
            .move-btn {
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 4px;
                width: 28px;
                height: 24px;
                cursor: pointer;
                color: var(--primary-text-color);
                font-size: 10px;
                padding: 0;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .move-btn:hover:not([disabled]) {
                background: var(--secondary-background-color, #f5f5f5);
            }
            .move-btn[disabled] {
                opacity: 0.25;
                cursor: default;
            }
            .color-field {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .color-row {
                display: flex;
                gap: 16px;
            }
            .color-item {
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
            }
            .color-item .color-input {
                width: 100%;
            }
            .color-item-lbl {
                font-size: 11px;
                color: var(--secondary-text-color);
            }
            .color-input {
                width: 40px;
                height: 36px;
                padding: 0;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 8px;
                background: none;
                cursor: pointer;
                flex-shrink: 0;
            }
            .color-field ha-input {
                flex: 1;
            }
            .color-grid {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .color-swatch {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                border: 2px solid var(--divider-color, #e0e0e0);
                cursor: pointer;
                padding: 0;
                transition: transform 0.15s, border-color 0.15s;
                box-sizing: border-box;
            }
            .color-swatch:hover {
                transform: scale(1.15);
            }
            .color-swatch.selected {
                border-color: var(--primary-text-color, #333);
                border-width: 3px;
                box-shadow: 0 0 0 2px var(--card-background-color, #fff),
                            0 0 0 4px var(--primary-text-color, #333);
            }
        `;
    }
}


// What Home Assistant's card picker shows and searches for this card.
// The description is what the picker searches, next to the card's type and
// name. It names every supported integration, so that looking for one of them
// finds this card. A new integration needs its name added here.

const $7937d5dd23b78d5c$export$8e72777ef5fdafe = [
    'Oral-B',
    'Oral-B Live',
    'Philips Sonicare BLE',
    'Xiaomi BLE',
    'Laifen BLE',
    'quip BLE',
    'Oclean BLE',
    'GUM Playbrush'
];
function $7937d5dd23b78d5c$export$1cddbd60d40d9709(hass) {
    return `${(0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, 'card_description')}: ${$7937d5dd23b78d5c$export$8e72777ef5fdafe.join(', ')}`;
}
// The card's other looks, as the picker offers them next to the full card.
const $7937d5dd23b78d5c$var$VARIANTS = {
    compact: {
        label: 'suggestion_compact',
        config: {
            tooth_style: 'none'
        }
    },
    tile: {
        label: 'view_tile',
        config: {
            view: 'tile'
        }
    },
    today: {
        label: 'daily_today',
        config: {
            view: 'today'
        }
    },
    week: {
        label: 'view_week',
        config: {
            view: 'week'
        }
    }
};
function $7937d5dd23b78d5c$export$2936c34a422bd165(hass, device_id) {
    const config = {
        type: 'custom:toothbrush-card',
        device_id: device_id
    };
    return [
        {
            config: config
        },
        ...Object.values($7937d5dd23b78d5c$var$VARIANTS).map((v)=>({
                label: (0, $d8078e452c66bdbe$export$625550452a3fa3ec)(hass, v.label),
                config: {
                    ...config,
                    ...v.config
                }
            }))
    ];
}
const $7937d5dd23b78d5c$export$d77caf404ddd83ee = (Card, variant)=>class extends Card {
        static getStubConfig(hass) {
            return {
                type: 'custom:toothbrush-card',
                ...Card.getStubConfig(hass),
                ...$7937d5dd23b78d5c$var$VARIANTS[variant].config
            };
        }
    };


customElements.define('toothbrush-card', (0, $930552a63f9e9686$export$e2f41388bb2b94a0));
customElements.define('toothbrush-card-editor', (0, $2e9f76afc74d559a$export$eec44ce80a6d3e24));
window.customCards = window.customCards || [];
window.customCards.push({
    type: "toothbrush-card",
    name: "Toothbrush Card",
    // Read when the picker opens: this file loads before the language is known.
    get description () {
        return (0, $7937d5dd23b78d5c$export$1cddbd60d40d9709)(document.querySelector("home-assistant")?.hass);
    },
    preview: true,
    documentationURL: "https://github.com/mtheli/toothbrush-card",
    // Card picker suggestion (HA 2026.6+): suggest this card when the picked
    // entity belongs to a supported toothbrush. The entity may sit on the
    // main device or on a sub-device (Sonicare Brush Head / Connection), so
    // accept the picked device, its via_device parent and config-entry
    // siblings — and always point the config at the main state entity's
    // device, which is what the card expects.
    getEntitySuggestion: (hass, entityId)=>{
        const entity = hass.entities?.[entityId];
        if (!entity) return null;
        if ((0, $930552a63f9e9686$export$f8997d7b344b36dd)(entity)) // setConfig rejects a falsy device_id — better no suggestion
        // than one whose preview renders an error card.
        return entity.device_id ? (0, $7937d5dd23b78d5c$export$2936c34a422bd165)(hass, entity.device_id) : null;
        const devices = hass.devices || {};
        const picked = devices[entity.device_id];
        if (!picked) return null;
        const candidates = new Set([
            entity.device_id
        ]);
        const parentId = (0, $930552a63f9e9686$export$56882c1950387ae)(picked);
        if (parentId) candidates.add(parentId);
        const pickedEntries = (0, $930552a63f9e9686$export$44b7fcda47dadad)(picked);
        for (const d of Object.values(devices))if ((0, $930552a63f9e9686$export$44b7fcda47dadad)(d).some((ce)=>pickedEntries.includes(ce))) candidates.add(d.id);
        const main = Object.values(hass.entities).find((e)=>candidates.has(e.device_id) && (0, $930552a63f9e9686$export$f8997d7b344b36dd)(e));
        return main ? (0, $7937d5dd23b78d5c$export$2936c34a422bd165)(hass, main.device_id) : null;
    }
});
// Without suggestions of their own: the card above already suggests them all.
for (const [variant, name] of [
    [
        "compact",
        "Compact"
    ],
    [
        "tile",
        "Tile"
    ],
    [
        "today",
        "Today"
    ],
    [
        "week",
        "Week"
    ]
]){
    const type = `toothbrush-${variant}-card`;
    customElements.define(type, (0, $7937d5dd23b78d5c$export$d77caf404ddd83ee)((0, $930552a63f9e9686$export$e2f41388bb2b94a0), variant));
    window.customCards.push({
        type: type,
        name: `Toothbrush ${name} Card`,
        get description () {
            return (0, $7937d5dd23b78d5c$export$1cddbd60d40d9709)(document.querySelector("home-assistant")?.hass);
        },
        preview: true,
        documentationURL: "https://github.com/mtheli/toothbrush-card"
    });
}
console.info(`%c TOOTHBRUSH-CARD %c v${(0, $930552a63f9e9686$export$d5e7ce6d07daf10f)} \xb7 ${(0, $de15c9db4b7b9358$export$17b81730949de002)} `, "color:#fff;background:#1c1c1c;padding:2px 6px;border-radius:4px 0 0 4px;font-weight:700", "color:#1c1c1c;background:#42a5f5;padding:2px 6px;border-radius:0 4px 4px 0;font-weight:700");


