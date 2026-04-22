import { useNavigate } from "@tanstack/react-router";
import { Shield, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      void navigate({ to: "/login" });
    }, 2600);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="min-h-screen bg-background flex items-center justify-center overflow-hidden relative"
      data-ocid="splash.page"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Scanline effect */}
      <div className="absolute inset-x-0 h-px bg-primary/20 animate-scanline pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.65_0.28_264_/_0.12)_0%,transparent_65%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6 z-10"
      >
        {/* Logo animation */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative"
        >
          <div className="w-24 h-24 rounded-3xl bg-primary/10 border-2 border-primary/50 flex items-center justify-center glow-blue">
            <Shield className="w-12 h-12 neon-blue" />
          </div>
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
            className="absolute -inset-2 rounded-3xl border border-primary/20"
          />
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 2,
              delay: 0.3,
            }}
            className="absolute -inset-4 rounded-3xl border border-primary/10"
          />
        </motion.div>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="font-display font-bold text-4xl text-foreground tracking-tight">
            DeepFake Shield
          </h1>
          <div className="flex items-center justify-center gap-2 mt-1">
            <Zap className="w-3.5 h-3.5 neon-blue" />
            <span className="text-sm neon-blue font-mono tracking-[0.3em] uppercase">
              AI Guardian
            </span>
            <Zap className="w-3.5 h-3.5 neon-blue" />
          </div>
          <p className="text-muted-foreground text-sm mt-2">
            Advanced Media Authentication System
          </p>
        </motion.div>

        {/* Loading bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="w-48 h-0.5 bg-muted/50 rounded-full overflow-hidden"
        >
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.9, duration: 1.5, ease: "easeInOut" }}
            className="h-full bg-primary rounded-full glow-blue"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-xs text-muted-foreground font-mono tracking-widest uppercase"
        >
          Initializing Neural Engine...
        </motion.p>
      </motion.div>
    </div>
  );
}
