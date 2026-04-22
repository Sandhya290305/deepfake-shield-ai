import { c as createLucideIcon, u as useNavigate, b as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-UJuEdPJe.js";
import { B as Badge } from "./badge-DQw2I9Al.js";
import { B as Button } from "./button-BbyX1vl6.js";
import { L as Layout, C as Camera } from "./Layout-DomGDid0.js";
import { u as useAnalysis } from "./useAnalysis-CuLv7Pn7.js";
import { m as motion } from "./proxy-9-PXQDsh.js";
import { I as Image, V as Video } from "./video-DpfGcxgv.js";
import { S as Scan, a as ShieldCheck } from "./shield-check-IbPtSSNx.js";
import { A as Activity } from "./activity-BG0corko.js";
import { C as ChevronRight } from "./chevron-right-BQzIqevl.js";
import { C as Clock } from "./clock-CpkSEM35.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const stats = [
  { label: "Analyses Today", value: "2,847", change: "+12%" },
  { label: "Deepfakes Caught", value: "1,203", change: "+8%" },
  { label: "Accuracy Rate", value: "99.2%", change: "+0.1%" }
];
function DashboardPage() {
  const navigate = useNavigate();
  const { analyzeMedia, setCurrentFile } = useAnalysis();
  const { history } = useAppStore();
  const imageRef = reactExports.useRef(null);
  const videoRef = reactExports.useRef(null);
  const [dragOver, setDragOver] = reactExports.useState(null);
  const [preview, setPreview] = reactExports.useState(null);
  reactExports.useEffect(() => {
    return () => {
      if (preview == null ? void 0 : preview.url) URL.revokeObjectURL(preview.url);
    };
  }, [preview == null ? void 0 : preview.url]);
  function selectFile(file, mediaType) {
    if (preview == null ? void 0 : preview.url) URL.revokeObjectURL(preview.url);
    const url = URL.createObjectURL(file);
    setPreview({ file, url, mediaType });
    setCurrentFile(file);
  }
  function clearPreview() {
    if (preview == null ? void 0 : preview.url) URL.revokeObjectURL(preview.url);
    setPreview(null);
    setCurrentFile(null);
    if (imageRef.current) imageRef.current.value = "";
    if (videoRef.current) videoRef.current.value = "";
  }
  async function startAnalysis() {
    if (!preview) return;
    void navigate({ to: "/analysis" });
    await analyzeMedia({
      fileUrl: preview.url,
      fileName: preview.file.name,
      mediaType: preview.mediaType
    });
    void navigate({ to: "/result" });
  }
  function handleDrop(e, mediaType) {
    e.preventDefault();
    setDragOver(null);
    const file = e.dataTransfer.files[0];
    if (file) selectFile(file, mediaType);
  }
  function formatFileSize(bytes) {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  const recentHistory = history.slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-7xl mx-auto px-4 sm:px-6 py-8 w-full",
      "data-ocid": "dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { y: -16, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            className: "mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs neon-green font-mono tracking-widest uppercase", children: "System Online" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-foreground", children: "Upload Media for Analysis" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Drag & drop or select a file to begin forensic analysis" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-8", children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { y: 16, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { delay: i * 0.1 },
            className: "glass rounded-xl p-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: stat.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground mt-0.5", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs neon-green mt-0.5", children: stat.change })
            ]
          },
          stat.label
        )) }),
        preview && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0.97, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            className: "glass rounded-2xl overflow-hidden mb-6 border border-primary/20",
            "data-ocid": "dashboard.preview_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-3 border-b border-white/10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  preview.mediaType === "image" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-4 h-4 neon-blue" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4 neon-green" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono text-foreground truncate max-w-xs", children: preview.file.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatFileSize(preview.file.size) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: clearPreview,
                    className: "w-6 h-6 rounded-full bg-muted/40 hover:bg-muted/70 flex items-center justify-center transition-smooth",
                    "data-ocid": "dashboard.clear_preview_button",
                    "aria-label": "Clear selected file",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 text-muted-foreground" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "relative bg-muted/20 flex items-center justify-center",
                  style: { minHeight: "260px", maxHeight: "420px" },
                  children: [
                    preview.mediaType === "image" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: preview.url,
                        alt: "Selected file preview",
                        className: "max-w-full max-h-[420px] w-full object-contain",
                        style: { display: "block" }
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "video",
                      {
                        src: preview.url,
                        autoPlay: true,
                        muted: true,
                        loop: true,
                        playsInline: true,
                        controls: false,
                        className: "max-w-full max-h-[420px] w-full object-contain",
                        style: { display: "block" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/70 rounded-tl" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/70 rounded-tr" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/70 rounded-bl" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/70 rounded-br" })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 flex items-center justify-between gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary animate-pulse" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: "Ready for forensic analysis" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: () => void startAnalysis(),
                    className: "bg-primary/20 border border-primary/50 text-primary hover:bg-primary/35 glow-blue transition-smooth font-semibold",
                    "data-ocid": "dashboard.analyze_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "w-4 h-4 mr-2" }),
                      "Analyze Now"
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        !preview && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-4 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { x: -20, opacity: 0 },
              animate: { x: 0, opacity: 1 },
              transition: { delay: 0.2 },
              onDragOver: (e) => {
                e.preventDefault();
                setDragOver("image");
              },
              onDragLeave: () => setDragOver(null),
              onDrop: (e) => handleDrop(e, "image"),
              onClick: () => {
                var _a;
                return (_a = imageRef.current) == null ? void 0 : _a.click();
              },
              className: `group relative glass rounded-2xl p-8 flex flex-col items-center justify-center gap-4 min-h-[200px] cursor-pointer transition-smooth border-2 ${dragOver === "image" ? "border-primary/60 glow-blue" : "border-transparent hover:border-primary/30"}`,
              "data-ocid": "dashboard.upload_image_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:glow-blue transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-8 h-8 neon-blue" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-lg text-foreground", children: "Upload Image" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "JPG, PNG, WEBP, GIF" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-3 h-3 neon-blue" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs neon-blue font-mono", children: "CNN + VT Analysis" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: imageRef,
                    type: "file",
                    accept: "image/*",
                    className: "hidden",
                    onChange: (e) => {
                      var _a;
                      const f = (_a = e.target.files) == null ? void 0 : _a[0];
                      if (f) selectFile(f, "image");
                    }
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { x: 20, opacity: 0 },
              animate: { x: 0, opacity: 1 },
              transition: { delay: 0.3 },
              onDragOver: (e) => {
                e.preventDefault();
                setDragOver("video");
              },
              onDragLeave: () => setDragOver(null),
              onDrop: (e) => handleDrop(e, "video"),
              onClick: () => {
                var _a;
                return (_a = videoRef.current) == null ? void 0 : _a.click();
              },
              className: `group relative glass rounded-2xl p-8 flex flex-col items-center justify-center gap-4 min-h-[200px] cursor-pointer transition-smooth border-2 ${dragOver === "video" ? "border-secondary/60 glow-green" : "border-transparent hover:border-secondary/30"}`,
              "data-ocid": "dashboard.upload_video_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/30 flex items-center justify-center group-hover:glow-green transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-8 h-8 neon-green" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-lg text-foreground", children: "Upload Video" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "MP4, MOV, AVI, WEBM" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-3 h-3 neon-green" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs neon-green font-mono", children: "Frame-by-Frame Analysis" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: videoRef,
                    type: "file",
                    accept: "video/*",
                    className: "hidden",
                    onChange: (e) => {
                      var _a;
                      const f = (_a = e.target.files) == null ? void 0 : _a[0];
                      if (f) selectFile(f, "video");
                    }
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { y: 16, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { delay: 0.4 },
            className: "glass-subtle rounded-2xl p-5 flex items-center justify-between mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-6 h-6 neon-blue" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Live Camera Mode" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Real-time face authenticity scoring" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: () => void navigate({ to: "/camera" }),
                  variant: "outline",
                  className: "border-primary/40 text-primary hover:bg-primary/15 glow-blue transition-smooth",
                  "data-ocid": "dashboard.live_camera_button",
                  children: [
                    "Launch ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
                  ]
                }
              )
            ]
          }
        ),
        recentHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { y: 16, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { delay: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Recent Results" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => void navigate({ to: "/history" }),
                    className: "text-xs neon-blue hover:underline",
                    "data-ocid": "dashboard.view_history_link",
                    children: "View all →"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "space-y-2",
                  "data-ocid": "dashboard.recent_results_list",
                  children: recentHistory.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "glass-subtle rounded-xl px-4 py-3 flex items-center justify-between",
                      "data-ocid": `dashboard.result_item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                          r.mediaType === "image" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-4 h-4 text-muted-foreground shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground truncate", children: r.fileName })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 ml-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                            r.confidenceScore,
                            "%"
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              className: r.verdict === "real" ? "verdict-real text-xs border-0 bg-transparent" : "verdict-ai text-xs border-0 bg-transparent",
                              children: r.verdict === "real" ? "✓ REAL" : "⚠ AI"
                            }
                          )
                        ] })
                      ]
                    },
                    r.id
                  ))
                }
              )
            ]
          }
        ),
        recentHistory.length === 0 && !preview && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.5 },
            className: "glass-subtle rounded-2xl p-10 flex flex-col items-center gap-3 text-center",
            "data-ocid": "dashboard.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-10 h-10 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No analyses yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Upload an image or video above to begin your first forensic scan" })
            ]
          }
        )
      ]
    }
  ) });
}
export {
  DashboardPage as default
};
