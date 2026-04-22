import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, S as Shield } from "./index-UJuEdPJe.js";
import { m as motion, Z as Zap } from "./proxy-9-PXQDsh.js";
function SplashPage() {
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    const timer = setTimeout(() => {
      void navigate({ to: "/login" });
    }, 2600);
    return () => clearTimeout(timer);
  }, [navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex items-center justify-center overflow-hidden relative",
      "data-ocid": "splash.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid-pattern opacity-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 h-px bg-primary/20 animate-scanline pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.65_0.28_264_/_0.12)_0%,transparent_65%)] pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.8 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
            className: "flex flex-col items-center gap-6 z-10",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { y: 20, opacity: 0 },
                  animate: { y: 0, opacity: 1 },
                  transition: { delay: 0.2, duration: 0.6 },
                  className: "relative",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-3xl bg-primary/10 border-2 border-primary/50 flex items-center justify-center glow-blue", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-12 h-12 neon-blue" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        animate: { scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] },
                        transition: { repeat: Number.POSITIVE_INFINITY, duration: 2 },
                        className: "absolute -inset-2 rounded-3xl border border-primary/20"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        animate: { scale: [1, 1.5, 1], opacity: [0.3, 0.7, 0.3] },
                        transition: {
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 2,
                          delay: 0.3
                        },
                        className: "absolute -inset-4 rounded-3xl border border-primary/10"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { y: 16, opacity: 0 },
                  animate: { y: 0, opacity: 1 },
                  transition: { delay: 0.4, duration: 0.6 },
                  className: "text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-4xl text-foreground tracking-tight", children: "DeepFake Shield" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 neon-blue" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm neon-blue font-mono tracking-[0.3em] uppercase", children: "AI Guardian" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 neon-blue" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Advanced Media Authentication System" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 0.8 },
                  className: "w-48 h-0.5 bg-muted/50 rounded-full overflow-hidden",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { width: "0%" },
                      animate: { width: "100%" },
                      transition: { delay: 0.9, duration: 1.5, ease: "easeInOut" },
                      className: "h-full bg-primary rounded-full glow-blue"
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 1.2 },
                  className: "text-xs text-muted-foreground font-mono tracking-widest uppercase",
                  children: "Initializing Neural Engine..."
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  SplashPage as default
};
