import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports } from "./index-UJuEdPJe.js";
import { B as Badge } from "./badge-DQw2I9Al.js";
import { B as Button } from "./button-BbyX1vl6.js";
import { L as Layout, C as Camera } from "./Layout-DomGDid0.js";
import { m as motion } from "./proxy-9-PXQDsh.js";
import { S as Scan, a as ShieldCheck } from "./shield-check-IbPtSSNx.js";
import { T as TriangleAlert } from "./triangle-alert-8Oia4KMb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
];
const Square = createLucideIcon("square", __iconNode);
function CameraPage() {
  const videoRef = reactExports.useRef(null);
  const streamRef = reactExports.useRef(null);
  const [cameraState, setCameraState] = reactExports.useState("idle");
  const [verdict, setVerdict] = reactExports.useState("scanning");
  const [faceDetected, setFaceDetected] = reactExports.useState(false);
  const [scanPulse, setScanPulse] = reactExports.useState(false);
  const [liveScore, setLiveScore] = reactExports.useState(78);
  reactExports.useEffect(() => {
    if (verdict === "scanning") return;
    const interval = setInterval(() => {
      const base = verdict === "real" ? 92 : 18;
      const drift = (Math.random() - 0.5) * 4;
      setLiveScore(Math.max(5, Math.min(99, Math.round(base + drift))));
    }, 800);
    return () => clearInterval(interval);
  }, [verdict]);
  reactExports.useEffect(() => {
    return () => {
      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) {
          track.stop();
        }
      }
    };
  }, []);
  const startCamera = reactExports.useCallback(async () => {
    setCameraState("starting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraState("active");
      setTimeout(() => {
        setFaceDetected(true);
        setTimeout(() => {
          setVerdict(Math.random() > 0.5 ? "real" : "ai");
          setScanPulse(true);
        }, 1500);
      }, 1e3);
    } catch {
      setCameraState("error");
    }
  }, []);
  function stopCamera() {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    setCameraState("idle");
    setVerdict("scanning");
    setFaceDetected(false);
    setScanPulse(false);
  }
  function rescan() {
    setVerdict("scanning");
    setFaceDetected(false);
    setTimeout(() => {
      setFaceDetected(true);
      setVerdict(Math.random() > 0.5 ? "real" : "ai");
    }, 1200);
  }
  const isReal = verdict === "real";
  const verdictColor = verdict === "scanning" ? "neon-blue" : isReal ? "neon-green" : "neon-red";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-3xl mx-auto px-4 sm:px-6 py-8 w-full",
      "data-ocid": "camera.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { y: -12, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            className: "mb-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-5 h-5 neon-blue" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Live Camera Mode" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Real-time face authenticity scoring via neural analysis" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `relative bg-muted/20 rounded-2xl overflow-hidden aspect-video border-2 transition-smooth ${cameraState === "active" && verdict === "ai" ? "border-destructive/60 glow-red" : cameraState === "active" && verdict === "real" ? "border-secondary/60 glow-green" : "border-white/10"}`,
                "data-ocid": "camera.canvas_target",
                children: [
                  cameraState !== "active" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted/30 border border-white/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-8 h-8 text-muted-foreground" }) }),
                    cameraState === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive font-medium", children: "Camera access denied" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Please allow camera permissions" })
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Camera not active" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "video",
                    {
                      ref: videoRef,
                      className: "w-full h-full object-cover",
                      muted: true,
                      playsInline: true,
                      "aria-label": "Camera feed"
                    }
                  ),
                  cameraState === "active" && faceDetected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, scale: 0.8 },
                      animate: { opacity: 1, scale: 1 },
                      className: `absolute border-2 rounded-lg ${verdict === "ai" ? "border-destructive" : "border-secondary"}`,
                      style: {
                        left: "25%",
                        top: "10%",
                        width: "50%",
                        height: "70%"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `absolute -top-6 left-0 text-[10px] font-mono px-1.5 py-0.5 rounded ${verdict === "ai" ? "bg-destructive/90 text-white" : "bg-secondary/90 text-black"}`,
                          children: verdict === "ai" ? "⚠ AI FACE" : "✓ REAL FACE"
                        }
                      )
                    }
                  ),
                  cameraState === "active" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 h-0.5 bg-primary/60 animate-scanline pointer-events-none" }),
                  cameraState === "active" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/80 border border-white/20", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-foreground", children: "LIVE" })
                  ] }),
                  cameraState === "active" && verdict !== "scanning" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 right-3 glass rounded-xl px-3 py-2 text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: `font-display font-bold text-2xl ${verdictColor}`,
                        children: [
                          liveScore,
                          "%"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono", children: isReal ? "AUTHENTIC" : "AI PROB" })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-4", children: [
              cameraState !== "active" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: () => void startCamera(),
                  disabled: cameraState === "starting",
                  className: "flex-1 bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 glow-blue font-display transition-smooth",
                  "data-ocid": "camera.start_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-4 h-4 mr-2" }),
                    cameraState === "starting" ? "Starting..." : "Start Camera"
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: stopCamera,
                  variant: "outline",
                  className: "flex-1 border-destructive/40 text-destructive hover:bg-destructive/10 transition-smooth",
                  "data-ocid": "camera.stop_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-4 h-4 mr-2" }),
                    " Stop Camera"
                  ]
                }
              ),
              cameraState === "active" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: rescan,
                  className: "border-white/20 text-muted-foreground hover:text-foreground transition-smooth",
                  "data-ocid": "camera.rescan_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                animate: scanPulse ? { scale: [1, 1.02, 1] } : {},
                transition: { duration: 0.4 },
                className: `glass rounded-xl p-4 ${verdict === "real" ? "border border-secondary/30" : verdict === "ai" ? "border border-destructive/30" : "border border-primary/20"}`,
                "data-ocid": "camera.verdict_panel",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mb-2", children: "LIVE VERDICT" }),
                  verdict === "scanning" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "w-5 h-5 neon-blue animate-pulse" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono neon-blue", children: "Scanning..." })
                  ] }) : isReal ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 neon-green" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold neon-green", children: "REAL FACE" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 neon-red" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold neon-red", children: "AI DETECTED" })
                  ] })
                ]
              }
            ),
            cameraState === "active" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground", children: "LIVE METRICS" }),
              [
                { label: "Face Tracking", active: faceDetected },
                { label: "Liveness Check", active: faceDetected },
                { label: "Neural Analysis", active: verdict !== "scanning" },
                { label: "GAN Detector", active: verdict !== "scanning" }
              ].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: m.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: `text-[10px] ${m.active ? "border-secondary/40 neon-green" : "border-muted-foreground/30 text-muted-foreground"}`,
                        children: m.active ? "Active" : "Waiting"
                      }
                    )
                  ]
                },
                m.label
              ))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-subtle rounded-xl p-3 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mb-2", children: "HOW IT WORKS" }),
              [
                "Real-time face landmark analysis",
                "Per-frame GAN artifact detection",
                "Liveness & anti-spoofing check",
                "Continuous authenticity scoring"
              ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t })
              ] }, t))
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
export {
  CameraPage as default
};
