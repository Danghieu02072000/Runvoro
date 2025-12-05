import { j as jsxRuntimeExports } from "./jsx-runtime.js";
import "./index.js";
import { c as createRoot } from "./client.js";
function Hello() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 text-white rounded-lg bg-black shadow-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold", children: "Hello" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2", children: "This is a custom element powered by React and Tailwind CSS" })
  ] });
}
function init() {
  const container = document.getElementById("hello-root");
  if (container) {
    const root = createRoot(container);
    root.render(/* @__PURE__ */ jsxRuntimeExports.jsx(Hello, {}));
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
