import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports, S as Shield } from "./index-UJuEdPJe.js";
import { L as Layout } from "./Layout-DomGDid0.js";
import { u as useAnalysis } from "./useAnalysis-CuLv7Pn7.js";
import { m as motion } from "./proxy-9-PXQDsh.js";
import { E as Eye } from "./eye-DTl1cd0M.js";
import { A as Activity } from "./activity-BG0corko.js";
import { C as CircleCheck } from "./circle-check-wB3SF3yV.js";
import "./button-BbyX1vl6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M17 20v2", key: "1rnc9c" }],
  ["path", { d: "M17 2v2", key: "11trls" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M2 17h2", key: "7oei6x" }],
  ["path", { d: "M2 7h2", key: "asdhe0" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "M20 17h2", key: "1fpfkl" }],
  ["path", { d: "M20 7h2", key: "1o8tra" }],
  ["path", { d: "M7 20v2", key: "4gnj0m" }],
  ["path", { d: "M7 2v2", key: "1i4yhu" }],
  ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
  ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
];
const Cpu = createLucideIcon("cpu", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode);
const stages = [
  { icon: Cpu, label: "Initializing CNN Classifier", color: "neon-blue" },
  { icon: Eye, label: "Running Vision Transformer", color: "neon-blue" },
  { icon: Layers, label: "Deepfake Forensic Analysis", color: "neon-blue" },
  { icon: Database, label: "Scanning Metadata Signatures", color: "neon-blue" },
  { icon: Activity, label: "Frame Consistency Check", color: "neon-blue" },
  { icon: ChartNoAxesColumn, label: "Audio-Video Sync Model", color: "neon-blue" },
  { icon: Shield, label: "Computing Weighted Ensemble", color: "neon-blue" },
  { icon: CircleCheck, label: "Finalizing Verdict", color: "neon-green" }
];
function AnalysisPage() {
  const navigate = useNavigate();
  const { isAnalyzing, analysisProgress, currentAnalysis } = useAnalysis();
  reactExports.useEffect(() => {
    if (!isAnalyzing && currentAnalysis) {
      void navigate({ to: "/result" });
    } else if (!isAnalyzing && !currentAnalysis) {
      void navigate({ to: "/dashboard" });
    }
  }, [isAnalyzing, currentAnalysis, navigate]);
  const activeStageIndex = Math.floor(analysisProgress / 100 * stages.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { hideNav: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex items-center justify-center relative overflow-hidden",
      "data-ocid": "analysis.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid-pattern opacity-20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.65_0.28_264_/_0.08)_0%,transparent_70%)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "z-10 w-full max-w-lg px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                animate: { rotate: 360 },
                transition: {
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 8,
                  ease: "linear"
                },
                className: "absolute -inset-6 rounded-full border border-primary/20 border-dashed"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                animate: { rotate: -360 },
                transition: {
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 12,
                  ease: "linear"
                },
                className: "absolute -inset-10 rounded-full border border-primary/10 border-dashed"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-3xl bg-primary/10 border-2 border-primary/50 flex items-center justify-center glow-blue", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-12 h-12 neon-blue" }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-1", children: "Analyzing Media" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Ensemble AI engine running 6-model analysis..." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", "data-ocid": "analysis.loading_state", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: "Neural Analysis" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono neon-blue", children: [
                analysisProgress,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted/50 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                style: { width: `${analysisProgress}%` },
                className: "h-full bg-primary rounded-full glow-blue transition-all duration-300"
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-5 space-y-3", children: stages.map((stage, i) => {
            const isActive = i === activeStageIndex;
            const isDone = i < activeStageIndex;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { x: -10, opacity: 0 },
                animate: { x: 0, opacity: isDone || isActive ? 1 : 0.35 },
                transition: { delay: i * 0.05 },
                className: "flex items-center gap-3",
                "data-ocid": `analysis.stage_item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isDone ? "bg-secondary/20 border border-secondary/40" : isActive ? "bg-primary/20 border border-primary/40 glow-blue" : "bg-muted/30 border border-muted/50"}`,
                      children: isDone ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 neon-green" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        stage.icon,
                        {
                          className: `w-3.5 h-3.5 ${isActive ? "neon-blue" : "text-muted-foreground"}`
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `text-sm font-mono ${isDone ? "neon-green" : isActive ? "text-foreground" : "text-muted-foreground"}`,
                      children: [
                        stage.label,
                        isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 animate-pulse", children: "..." })
                      ]
                    }
                  )
                ]
              },
              stage.label
            );
          }) })
        ] })
      ]
    }
  ) });
}
export {
  AnalysisPage as default
};
