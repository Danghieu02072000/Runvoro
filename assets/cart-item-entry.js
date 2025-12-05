import { j as jsxRuntimeExports } from "./jsx-runtime.js";
import { I as Image } from "./image-entry.js";
import "./index.js";
function QuantityInput({
  min = 0,
  max = 9999,
  quantity,
  setQuantity,
  disabled = false,
  classWrap = "",
  classButton = "p-0",
  isLoading = false,
  title
}) {
  console.log(quantity);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `relative ${classWrap}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex h-[34px] w-[110px] items-center justify-center gap-1 overflow-hidden border border-default", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { children: "-" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-1 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "number",
        value: quantity,
        className: "w-full border-none p-0 text-center text-xs text-primary-900 !shadow-none !ring-0",
        min,
        max
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { children: "+" })
  ] }) });
}
function CartItem({ item }) {
  const { id, url, title, featured_image: featuredImage, options_with_values: optionsWithValues, quantity } = item;
  console.log(quantity);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { class: "p-5 border border-solid border-default flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { class: "w-[220px] shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Image,
      {
        url: featuredImage.url,
        width: featuredImage.width,
        height: featuredImage.height,
        alt: featuredImage.alt,
        className: "aspect-square w-full m-0",
        imageClass: "w-full aspect-square"
      },
      id
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: url, className: "text-base font-semibold text-primary-800", children: item == null ? void 0 : item.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-semibold text-primary-800", children: item == null ? void 0 : item.price })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col", children: optionsWithValues.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        option.name,
        " : ",
        option.value
      ] }, option.value)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        QuantityInput,
        {
          quantity
        }
      ) })
    ] })
  ] });
}
export {
  CartItem as C
};
