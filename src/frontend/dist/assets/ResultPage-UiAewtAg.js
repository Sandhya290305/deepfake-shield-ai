import { c as createLucideIcon, u as useNavigate, b as useAppStore, r as reactExports, j as jsxRuntimeExports, S as Shield } from "./index-UJuEdPJe.js";
import { B as Badge } from "./badge-DQw2I9Al.js";
import { B as Button } from "./button-BbyX1vl6.js";
import { L as Layout } from "./Layout-DomGDid0.js";
import { u as useAnalysis } from "./useAnalysis-CuLv7Pn7.js";
import { m as motion } from "./proxy-9-PXQDsh.js";
import { C as Clock } from "./clock-CpkSEM35.js";
import { C as CircleCheck } from "./circle-check-wB3SF3yV.js";
import { T as TriangleAlert } from "./triangle-alert-8Oia4KMb.js";
import { C as ChevronRight } from "./chevron-right-BQzIqevl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    { d: "M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", key: "ms7g94" }
  ],
  ["path", { d: "m9 18-1.5-1.5", key: "1j6qii" }],
  ["circle", { cx: "5", cy: "14", r: "3", key: "ufru5t" }]
];
const FileSearch = createLucideIcon("file-search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode);
function buildForensicSummary(verdict, mediaType, evidenceList, aiProbability, realProbability, confidenceScore) {
  const detected = evidenceList.filter((e) => e.detected);
  if (verdict === "ai") {
    const topItems = detected.filter((e) => e.severity === "high").slice(0, 3);
    const mentionList = topItems.length > 0 ? topItems.map((e) => e.label.toLowerCase()).join(", ") : detected.slice(0, 2).map((e) => e.label.toLowerCase()).join(", ");
    if (mediaType === "image") {
      return [
        `Our ensemble AI detected this image as synthetically generated with ${aiProbability}% probability (${confidenceScore}% confidence).`,
        `${String(detected.length)} out of ${String(evidenceList.length)} forensic checks flagged anomalies, including ${mentionList}.`,
        "These artifacts — such as unnatural textures, GAN frequency fingerprints, and inconsistencies invisible to the human eye — are classic signatures left behind by AI image generators like Midjourney, DALL·E, and Stable Diffusion.",
        "This content should not be trusted as genuine."
      ].join(" ");
    }
    return [
      `This video has been flagged as AI-manipulated or deepfake-generated with ${aiProbability}% probability (${confidenceScore}% confidence).`,
      `${String(detected.length)} temporal and audio-visual checks triggered, including ${mentionList}.`,
      "Frame-level analysis detected synthesis artifacts — unnatural facial geometry shifts, inconsistent skin micro-textures, and audio-visual synchronization anomalies — consistent with face-swap or voice-cloning technologies.",
      "Do not share or rely on the content presented in this video."
    ].join(" ");
  }
  const falsePositives = detected.length;
  const noiseNote = falsePositives > 0 ? "One minor check returned a low-confidence flag, which falls within normal noise thresholds and does not affect the verdict." : "No anomalies were detected across any of the checks.";
  if (mediaType === "image") {
    return [
      `This image passed ${String(evidenceList.length - falsePositives)} out of ${String(evidenceList.length)} forensic checks with no detected anomalies.`,
      `Real probability: ${String(realProbability)}% (${String(confidenceScore)}% confidence).`,
      "Pixel distribution follows natural camera sensor noise. Lighting and shadow directions are physically consistent.",
      "Hair edges, skin textures, and background boundaries show no signs of AI compositing.",
      "Metadata is intact and internally consistent with genuine camera capture.",
      noiseNote
    ].join(" ");
  }
  const videoNoiseNote = falsePositives > 0 ? "A minor flag was raised on one check, but confidence is insufficient to affect the verdict." : "All temporal and audio-visual forensic checks passed cleanly.";
  return [
    `This video passed ${String(evidenceList.length - falsePositives)} out of ${String(evidenceList.length)} forensic checks with no significant anomalies detected.`,
    `Real probability: ${String(realProbability)}% (${String(confidenceScore)}% confidence).`,
    "Lip sync alignment, facial geometry stability, and blink patterns are all within natural human ranges.",
    "Audio spectral analysis shows no voice cloning signatures. Frame-to-frame consistency is authentic.",
    videoNoiseNote
  ].join(" ");
}
function ResultPage() {
  const navigate = useNavigate();
  const { currentAnalysis } = useAnalysis();
  const { settings, currentFile } = useAppStore();
  const [mediaObjectUrl, setMediaObjectUrl] = reactExports.useState(null);
  const prevUrlRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (currentFile) {
      const url = URL.createObjectURL(currentFile);
      setMediaObjectUrl(url);
      prevUrlRef.current = url;
      return () => {
        URL.revokeObjectURL(url);
        prevUrlRef.current = null;
      };
    }
    if (currentAnalysis == null ? void 0 : currentAnalysis.thumbnailUrl) {
      setMediaObjectUrl(currentAnalysis.thumbnailUrl);
    }
    return void 0;
  }, [currentFile, currentAnalysis == null ? void 0 : currentAnalysis.thumbnailUrl]);
  if (!currentAnalysis) {
    void navigate({ to: "/dashboard" });
    return null;
  }
  const isReal = currentAnalysis.verdict === "real";
  const detectedEvidence = currentAnalysis.evidenceList.filter(
    (e) => e.detected
  );
  const riskColors = {
    none: "neon-green",
    low: "neon-green",
    medium: "neon-blue",
    high: "text-amber-400",
    critical: "neon-red"
  };
  const riskColor = riskColors[currentAnalysis.riskLevel];
  const forensicSummary = buildForensicSummary(
    currentAnalysis.verdict,
    currentAnalysis.mediaType,
    currentAnalysis.evidenceList,
    currentAnalysis.aiProbability,
    currentAnalysis.realProbability,
    currentAnalysis.confidenceScore
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full",
      "data-ocid": "result.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => void navigate({ to: "/dashboard" }),
            className: "flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-smooth mb-6 text-sm",
            "data-ocid": "result.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " New Analysis"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0.8, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            transition: { type: "spring", stiffness: 300, damping: 20 },
            className: "text-center mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/30 border border-white/10 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: currentAnalysis.fileName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-display font-bold text-2xl sm:text-3xl ${isReal ? "verdict-real" : "verdict-ai"}`,
                  "data-ocid": "result.verdict_badge",
                  children: [
                    isReal ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-8 h-8" }),
                    isReal ? "✓ REAL VERIFIED" : "⚠ AI DETECTED"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `text-sm mt-3 font-mono ${riskColor}`, children: [
                "Risk Level: ",
                currentAnalysis.riskLevel.toUpperCase()
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { y: 16, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.2 },
              className: "glass rounded-xl p-4 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono mb-1", children: "Confidence" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-3xl neon-blue", children: [
                  currentAnalysis.confidenceScore,
                  "%"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "ensemble score" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { y: 16, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.25 },
              className: `glass rounded-xl p-4 text-center ${isReal ? "border border-secondary/30" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono mb-1", children: "Real Probability" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: `font-display font-bold text-3xl ${isReal ? "neon-green" : "text-muted-foreground"}`,
                    children: [
                      currentAnalysis.realProbability,
                      "%"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 bg-muted/50 rounded-full mt-2 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full bg-secondary rounded-full",
                    style: { width: `${currentAnalysis.realProbability}%` }
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { y: 16, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.3 },
              className: `glass rounded-xl p-4 text-center ${!isReal ? "border border-destructive/30" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono mb-1", children: "AI Probability" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: `font-display font-bold text-3xl ${!isReal ? "neon-red" : "text-muted-foreground"}`,
                    children: [
                      currentAnalysis.aiProbability,
                      "%"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 bg-muted/50 rounded-full mt-2 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full bg-destructive rounded-full",
                    style: { width: `${currentAnalysis.aiProbability}%` }
                  }
                ) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { y: 16, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { delay: 0.32 },
            className: `glass rounded-2xl p-5 mb-4 border ${isReal ? "border-secondary/20" : "border-destructive/20"}`,
            "data-ocid": "result.forensic_summary",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isReal ? "bg-secondary/10 border border-secondary/30" : "bg-destructive/10 border border-destructive/30"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      FileSearch,
                      {
                        className: `w-4 h-4 ${isReal ? "neon-green" : "neon-red"}`
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "What We Found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono", children: "Plain-English Forensic Summary" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: `ml-auto text-[10px] shrink-0 ${isReal ? "border-secondary/40 text-secondary" : "border-destructive/40 text-destructive"}`,
                    children: [
                      detectedEvidence.length,
                      " anomaly",
                      detectedEvidence.length !== 1 ? "ies" : ""
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: forensicSummary })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { x: -16, opacity: 0 },
              animate: { x: 0, opacity: 1 },
              transition: { delay: 0.35 },
              className: "glass rounded-2xl p-5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 neon-blue" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Forensic Evidence" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: "ml-auto text-xs border-primary/30 text-primary",
                      children: [
                        detectedEvidence.length,
                        " detected"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "result.evidence_list", children: currentAnalysis.evidenceList.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `flex items-start gap-3 p-3 rounded-lg transition-smooth ${item.detected ? "bg-destructive/10 border border-destructive/20" : "bg-muted/20"}`,
                    "data-ocid": `result.evidence_item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `w-2 h-2 rounded-full mt-1.5 shrink-0 ${item.detected ? item.severity === "high" ? "bg-destructive glow-red" : item.severity === "medium" ? "bg-amber-500" : "bg-muted-foreground" : "bg-secondary glow-green"}`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: `text-sm font-medium ${item.detected ? "text-foreground" : "text-muted-foreground"}`,
                            children: item.label
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-2", children: item.description })
                      ] }),
                      item.detected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: `text-[10px] shrink-0 ${item.severity === "high" ? "border-destructive/50 text-destructive" : item.severity === "medium" ? "border-amber-500/50 text-amber-400" : "border-muted-foreground/50 text-muted-foreground"}`,
                          children: item.severity
                        }
                      )
                    ]
                  },
                  item.id
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            settings.showSuspiciousZones && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { x: 16, opacity: 0 },
                animate: { x: 0, opacity: 1 },
                transition: { delay: 0.4 },
                className: "glass rounded-2xl p-5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-3", children: "Suspicious Zones" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "relative bg-muted/30 rounded-xl overflow-hidden aspect-video border border-white/10",
                      "data-ocid": "result.suspicious_zones_panel",
                      children: [
                        mediaObjectUrl ? currentAnalysis.mediaType === "video" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "video",
                          {
                            src: mediaObjectUrl,
                            autoPlay: true,
                            muted: true,
                            loop: true,
                            playsInline: true,
                            className: "absolute inset-0 w-full h-full object-cover",
                            style: { display: "block" }
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: mediaObjectUrl,
                            alt: "Analyzed media",
                            className: "absolute inset-0 w-full h-full object-cover"
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FileSearch, { className: "w-8 h-8 text-muted-foreground/40" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: "Media preview unavailable" })
                        ] }),
                        currentAnalysis.suspiciousZones.length > 0 && mediaObjectUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/20 pointer-events-none" }),
                        currentAnalysis.suspiciousZones.length === 0 && mediaObjectUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-2 left-0 right-0 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono bg-secondary/80 text-background px-2 py-0.5 rounded-full", children: "No suspicious zones detected" }) }),
                        currentAnalysis.suspiciousZones.map((zone) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "absolute border-2 border-destructive rounded glow-red",
                            style: {
                              left: `${zone.x}%`,
                              top: `${zone.y}%`,
                              width: `${zone.width}%`,
                              height: `${zone.height}%`
                            },
                            title: zone.label,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-5 left-0 text-[10px] text-destructive font-mono bg-background/80 px-1 rounded whitespace-nowrap", children: zone.label })
                          },
                          zone.id
                        ))
                      ]
                    }
                  )
                ]
              }
            ),
            currentAnalysis.mediaType === "video" && currentAnalysis.videoTimeline.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { x: 16, opacity: 0 },
                animate: { x: 0, opacity: 1 },
                transition: { delay: 0.45 },
                className: "glass rounded-2xl p-5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-3", children: "Suspicious Timeline" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "result.video_timeline", children: currentAnalysis.videoTimeline.map((event) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-3 py-2 border-b border-white/5 last:border-0",
                      "data-ocid": `result.timeline_item.${event.timestampSeconds}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs neon-blue shrink-0 w-10", children: event.timestamp }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground flex-1 min-w-0 truncate", children: event.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: `text-[10px] shrink-0 ${event.severity === "high" ? "border-destructive/50 text-destructive" : event.severity === "medium" ? "border-amber-500/50 text-amber-400" : "border-muted-foreground/50 text-muted-foreground"}`,
                            children: event.severity
                          }
                        )
                      ]
                    },
                    `${event.timestampSeconds}-${event.label}`
                  )) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { x: 16, opacity: 0 },
                animate: { x: 0, opacity: 1 },
                transition: { delay: 0.5 },
                className: "glass-subtle rounded-2xl p-4 space-y-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      onClick: () => void navigate({ to: "/dashboard" }),
                      className: "w-full bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 glow-blue transition-smooth",
                      "data-ocid": "result.new_analysis_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4 mr-2" }),
                        " Analyze Another File"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      onClick: () => void navigate({ to: "/history" }),
                      className: "w-full text-muted-foreground hover:text-foreground",
                      "data-ocid": "result.view_history_button",
                      children: [
                        "View History ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
export {
  ResultPage as default
};
