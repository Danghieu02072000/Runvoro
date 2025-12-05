import { j as jsxRuntimeExports } from "./jsx-runtime.js";
import "./index.js";
import { c as createRoot } from "./client.js";
function ExampleEntry() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-green-600 text-white rounded", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold", children: "Example Entry" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2", children: "This is a quick test for JSX in a .jsx entry file." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        className: "mt-3 px-3 py-1 bg-white text-green-600 rounded",
        onClick: () => alert("Example button clicked"),
        children: "Test"
      }
    )
  ] });
}
function init() {
  const el = document.getElementById("example-root");
  if (el) {
    const root = createRoot(el);
    root.render(/* @__PURE__ */ jsxRuntimeExports.jsx(ExampleEntry, {}));
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else init();
