import { c as createLucideIcon, u as useNavigate, b as useAppStore, j as jsxRuntimeExports } from "./index-UJuEdPJe.js";
import { B as Button } from "./button-BbyX1vl6.js";
import { L as Layout } from "./Layout-DomGDid0.js";
import { u as useAnalysis } from "./useAnalysis-CuLv7Pn7.js";
import { m as motion } from "./proxy-9-PXQDsh.js";
import { C as Clock } from "./clock-CpkSEM35.js";
import { I as Image, V as Video } from "./video-DpfGcxgv.js";
import { C as CircleCheck } from "./circle-check-wB3SF3yV.js";
import { T as TriangleAlert } from "./triangle-alert-8Oia4KMb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function ResultCard({
  result,
  index,
  onClick
}) {
  const isReal = result.verdict === "real";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { y: 12, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { delay: index * 0.05 },
      onClick,
      className: "glass-subtle rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border hover:border-primary/20 transition-smooth group",
      "data-ocid": `history.result_item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isReal ? "bg-secondary/10 border border-secondary/30" : "bg-destructive/10 border border-destructive/30"}`,
            children: result.mediaType === "image" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              Image,
              {
                className: `w-5 h-5 ${isReal ? "neon-green" : "neon-red"}`
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: `w-5 h-5 ${isReal ? "neon-green" : "neon-red"}` })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: result.fileName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
              new Date(result.timestamp).toLocaleDateString(),
              " ",
              new Date(result.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
              })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-mono font-bold neon-blue", children: [
            result.confidenceScore,
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${isReal ? "verdict-real" : "verdict-ai"}`,
              children: [
                isReal ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" }),
                isReal ? "REAL" : "AI"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function HistoryPage() {
  const navigate = useNavigate();
  const { history, clearHistory } = useAnalysis();
  const { setCurrentAnalysis } = useAppStore();
  function viewResult(result) {
    setCurrentAnalysis(result);
    void navigate({ to: "/result" });
  }
  const imageCount = history.filter((r) => r.mediaType === "image").length;
  const videoCount = history.filter((r) => r.mediaType === "video").length;
  const aiCount = history.filter((r) => r.verdict === "ai").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-3xl mx-auto px-4 sm:px-6 py-8 w-full",
      "data-ocid": "history.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Analysis History" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
              history.length,
              " total analyses"
            ] })
          ] }),
          history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: clearHistory,
              className: "border-destructive/40 text-destructive hover:bg-destructive/10 transition-smooth",
              "data-ocid": "history.clear_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 mr-1.5" }),
                " Clear All"
              ]
            }
          )
        ] }),
        history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-6", children: [
          { label: "Images", value: imageCount, color: "neon-blue" },
          { label: "Videos", value: videoCount, color: "neon-green" },
          { label: "AI Detected", value: aiCount, color: "neon-red" }
        ].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { y: 12, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { delay: i * 0.1 },
            className: "glass rounded-xl p-3 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-display font-bold text-2xl ${s.color}`, children: s.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: s.label })
            ]
          },
          s.label
        )) }),
        history.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "history.results_list", children: history.map((result, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultCard,
          {
            result,
            index: i,
            onClick: () => viewResult(result)
          },
          result.id
        )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "glass rounded-2xl p-16 flex flex-col items-center gap-3 text-center",
            "data-ocid": "history.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-10 h-10 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No history yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your analysis results will appear here" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => void navigate({ to: "/dashboard" }),
                  className: "mt-2 bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 glow-blue transition-smooth",
                  "data-ocid": "history.start_analysis_button",
                  children: "Start Analyzing"
                }
              )
            ]
          }
        )
      ]
    }
  ) });
}
export {
  HistoryPage as default
};
