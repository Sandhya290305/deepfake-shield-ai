import { c as createLucideIcon, a as useAuth, j as jsxRuntimeExports, N as Navigate, S as Shield } from "./index-UJuEdPJe.js";
import { B as Button } from "./button-BbyX1vl6.js";
import { m as motion, Z as Zap } from "./proxy-9-PXQDsh.js";
import { E as Eye } from "./eye-DTl1cd0M.js";
import { A as Activity } from "./activity-BG0corko.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
const features = [
  {
    icon: Eye,
    label: "Deep Image Analysis",
    desc: "CNN + Vision Transformer forensic scan"
  },
  {
    icon: Activity,
    label: "Video Frame Detection",
    desc: "Frame-by-frame deepfake timeline"
  },
  {
    icon: Zap,
    label: "Real-time Camera Mode",
    desc: "Live authenticity scoring"
  },
  {
    icon: Lock,
    label: "Ensemble AI Engine",
    desc: "6-model weighted verdict system"
  }
];
function LoginPage() {
  const { isAuthenticated, signIn, loginStatus } = useAuth();
  if (isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/dashboard" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex overflow-hidden relative",
      "data-ocid": "login.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid-pattern opacity-30" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,oklch(0.65_0.28_264_/_0.15)_0%,transparent_60%)] pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:flex flex-col justify-center px-16 w-1/2 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { x: -40, opacity: 0 },
            animate: { x: 0, opacity: 1 },
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-2xl bg-primary/15 border border-primary/40 flex items-center justify-center glow-blue", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-6 h-6 neon-blue" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "DeepFake Shield AI" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs neon-blue font-mono tracking-widest", children: "GUARDIAN SYSTEM v2.4" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-5xl text-foreground leading-tight mb-4", children: [
                "Truth in Every",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "neon-blue", children: "Pixel." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-sm mb-10", children: "Military-grade deepfake detection powered by an ensemble of 6 neural networks. Know what's real." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: features.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { y: 20, opacity: 0 },
                  animate: { y: 0, opacity: 1 },
                  transition: { delay: 0.3 + i * 0.1 },
                  className: "glass rounded-xl p-4",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "w-5 h-5 neon-blue mb-2" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: f.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: f.desc })
                  ]
                },
                f.label
              )) })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center px-6 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { y: 30, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
            className: "w-full max-w-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:hidden flex items-center gap-2 mb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center glow-blue", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 neon-blue" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg", children: "DeepFake Shield AI" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-8 shadow-glass", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs neon-blue font-mono tracking-widest", children: "SECURE ACCESS" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-2xl text-foreground", children: "Welcome Back" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Sign in to access your analysis dashboard" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: signIn,
                    disabled: loginStatus === "logging-in",
                    className: "w-full h-12 bg-primary/20 border border-primary/50 text-primary hover:bg-primary/30 glow-blue font-display font-semibold text-base transition-smooth",
                    "data-ocid": "login.signin_button",
                    children: loginStatus === "logging-in" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" }),
                      "Authenticating..."
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }),
                      "Sign in with Internet Identity"
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 pt-6 border-t border-white/10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Secured by Internet Identity — no passwords, no data leaks" }) })
              ] })
            ]
          }
        ) })
      ]
    }
  );
}
export {
  LoginPage as default
};
