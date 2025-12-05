import { R as React } from "./index.js";
import { c as createRoot } from "./client.js";
const Test2 = ({ message = "Xin chào từ React trong .js!" }) => {
  return React.createElement(
    "div",
    { className: "p-4 bg-blue-600 text-white rounded" },
    React.createElement("h2", { className: "text-xl font-semibold" }, "Section Test 2"),
    React.createElement("p", { className: "mt-2" }, message),
    React.createElement(
      "button",
      {
        className: "mt-3 px-3 py-1 bg-white text-blue-600 rounded",
        onClick: () => alert("Button clicked from JS without JSX")
      },
      "Click me"
    )
  );
};
function init() {
  const container = document.getElementById("test2-root");
  if (container) {
    const root = createRoot(container);
    root.render(React.createElement(Test2, { message: "Hello from a .js file with JSX!" }));
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
