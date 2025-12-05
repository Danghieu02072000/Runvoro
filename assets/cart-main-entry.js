import { j as jsxRuntimeExports } from "./jsx-runtime.js";
import { R as React } from "./index.js";
import { a as client } from "./client.js";
import { C as CartItem } from "./cart-item-entry.js";
import "./image-entry.js";
var x = Object.defineProperty;
var T = (t, e, s) => e in t ? x(t, e, { enumerable: true, configurable: true, writable: true, value: s }) : t[e] = s;
var d = (t, e, s) => T(t, typeof e != "symbol" ? e + "" : e, s);
const V = {
  stringify: (t) => t ? "true" : "false",
  parse: (t) => /^[ty1-9]/i.test(t)
}, _ = {
  stringify: (t) => t.name,
  parse: (t, e, s) => {
    const c = (() => {
      if (typeof window < "u" && t in window)
        return window[t];
      if (typeof global < "u" && t in global)
        return global[t];
    })();
    return typeof c == "function" ? c.bind(s) : void 0;
  }
}, $ = {
  stringify: (t) => JSON.stringify(t),
  parse: (t) => JSON.parse(t)
};
function E(t) {
  return t.replace(
    /([a-z0-9])([A-Z])/g,
    (e, s, c) => `${s}-${c.toLowerCase()}`
  );
}
function N(t) {
  return t.replace(/[-:]([a-z])/g, (e, s) => `${s.toUpperCase()}`);
}
const L = {
  stringify: (t) => t.name,
  parse: (t, e, s) => {
    const c = (() => {
      const y = N(e);
      if (typeof s < "u" && y in s.container)
        return s.container[y];
    })();
    return typeof c == "function" ? c.bind(s) : void 0;
  }
}, z = {
  stringify: (t) => `${t}`,
  parse: (t) => parseFloat(t)
}, J = {
  stringify: (t) => t,
  parse: (t) => t
}, v = {
  string: J,
  number: z,
  boolean: V,
  function: _,
  method: L,
  json: $
}, m = Symbol.for("r2wc.render"), g = Symbol.for("r2wc.connected"), l = Symbol.for("r2wc.context"), i = Symbol.for("r2wc.props");
function F(t, e, s) {
  var O, j, k;
  e.props || (e.props = t.propTypes ? Object.keys(t.propTypes) : []), e.events || (e.events = []);
  const c = Array.isArray(e.props) ? e.props.slice() : Object.keys(e.props), y = Array.isArray(e.events) ? e.events.slice() : Object.keys(e.events), b = {}, S = {}, w2 = {}, A = {};
  for (const r of c) {
    b[r] = Array.isArray(e.props) ? "string" : e.props[r];
    const h = E(r);
    w2[r] = h, A[h] = r;
  }
  for (const r of y)
    S[r] = Array.isArray(e.events) ? {} : e.events[r];
  class C extends HTMLElement {
    constructor() {
      super();
      d(this, k, true);
      d(this, j);
      d(this, O, {});
      d(this, "container");
      e.shadow ? this.container = this.attachShadow({
        mode: e.shadow
      }) : this.container = this, this[i].container = this.container;
      for (const n of c) {
        const a = w2[n], o = this.getAttribute(a), f = b[n], u = f ? v[f] : null;
        if (f === "method") {
          const p = N(a);
          Object.defineProperty(this[i].container, p, {
            enumerable: true,
            configurable: true,
            get() {
              return this[i][p];
            },
            set(P) {
              this[i][p] = P, this[m]();
            }
          }), this[i][n] = u.parse(o, a, this);
        }
        u != null && u.parse && o && (this[i][n] = u.parse(o, a, this));
      }
      for (const n of y)
        this[i][n] = (a) => {
          const o = n.replace(/^on/, "").toLowerCase();
          this.dispatchEvent(
            new CustomEvent(o, { detail: a, ...S[n] })
          );
        };
    }
    static get observedAttributes() {
      return Object.keys(A);
    }
    connectedCallback() {
      this[g] = true, this[m]();
    }
    disconnectedCallback() {
      this[g] = false, this[l] && s.unmount(this[l]), delete this[l];
    }
    attributeChangedCallback(n, a, o) {
      const f = A[n], u = b[f], p = u ? v[u] : null;
      f in b && (p != null && p.parse) && o && (this[i][f] = p.parse(o, n, this), this[m]());
    }
    [(k = g, j = l, O = i, m)]() {
      this[g] && (this[l] ? s.update(this[l], this[i]) : this[l] = s.mount(
        this.container,
        t,
        this[i]
      ));
    }
  }
  for (const r of c) {
    const h = w2[r], n = b[r];
    Object.defineProperty(C.prototype, r, {
      enumerable: true,
      configurable: true,
      get() {
        return this[i][r];
      },
      set(a) {
        this[i][r] = a;
        const o = n ? v[n] : null;
        if (o != null && o.stringify) {
          const f = o.stringify(a, h, this);
          this.getAttribute(h) !== f && this.setAttribute(h, f);
        } else
          this[m]();
      }
    });
  }
  return C;
}
function w(m2, i2, e, d2 = {}) {
  function f(r, n, u) {
    const o = i2.createElement(n, u);
    if ("createRoot" in e) {
      const t = e.createRoot(r);
      return t.render(o), {
        container: r,
        root: t,
        ReactComponent: n
      };
    }
    if ("render" in e)
      return e.render(o, r), {
        container: r,
        ReactComponent: n
      };
    throw new Error("Invalid ReactDOM instance provided.");
  }
  function p({ container: r, root: n, ReactComponent: u }, o) {
    const t = i2.createElement(u, o);
    if (n) {
      n.render(t);
      return;
    }
    if ("render" in e) {
      e.render(t, r);
      return;
    }
  }
  function l2({ container: r, root: n }) {
    if (n) {
      n.unmount();
      return;
    }
    if ("unmountComponentAtNode" in e) {
      e.unmountComponentAtNode(r);
      return;
    }
  }
  return F(m2, d2, { mount: f, unmount: l2, update: p });
}
function CartMain() {
  const cart = GM_STATE.cart.initCart;
  console.log(cart);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1/2", children: cart.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    CartItem,
    {
      item
    },
    `${item.id}-${item.properties}`
  )) });
}
const CartMainMC = w(CartMain, React, client);
customElements.define("cart-main", CartMainMC);
