import { Button } from "@/components/ui/button";
import { Navigate } from "@tanstack/react-router";
import { Activity, Eye, Lock, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../hooks/useAuth";

const features = [
  {
    icon: Eye,
    label: "Deep Image Analysis",
    desc: "CNN + Vision Transformer forensic scan",
  },
  {
    icon: Activity,
    label: "Video Frame Detection",
    desc: "Frame-by-frame deepfake timeline",
  },
  {
    icon: Zap,
    label: "Real-time Camera Mode",
    desc: "Live authenticity scoring",
  },
  {
    icon: Lock,
    label: "Ensemble AI Engine",
    desc: "6-model weighted verdict system",
  },
];

export default function LoginPage() {
  const { isAuthenticated, signIn, loginStatus } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div
      className="min-h-screen bg-background flex overflow-hidden relative"
      data-ocid="login.page"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,oklch(0.65_0.28_264_/_0.15)_0%,transparent_60%)] pointer-events-none" />

      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-center px-16 w-1/2 relative z-10">
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/40 flex items-center justify-center glow-blue">
              <Shield className="w-6 h-6 neon-blue" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-foreground">
                DeepFake Shield AI
              </h1>
              <p className="text-xs neon-blue font-mono tracking-widest">
                GUARDIAN SYSTEM v2.4
              </p>
            </div>
          </div>

          <h2 className="font-display font-bold text-5xl text-foreground leading-tight mb-4">
            Truth in Every
            <br />
            <span className="neon-blue">Pixel.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-sm mb-10">
            Military-grade deepfake detection powered by an ensemble of 6 neural
            networks. Know what's real.
          </p>

          <div className="grid grid-cols-2 gap-3">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass rounded-xl p-4"
              >
                <f.icon className="w-5 h-5 neon-blue mb-2" />
                <p className="font-display font-semibold text-sm text-foreground">
                  {f.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel — login */}
      <div className="flex-1 flex items-center justify-center px-6 relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center glow-blue">
              <Shield className="w-5 h-5 neon-blue" />
            </div>
            <span className="font-display font-bold text-lg">
              DeepFake Shield AI
            </span>
          </div>

          <div className="glass rounded-2xl p-8 shadow-glass">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                <span className="text-xs neon-blue font-mono tracking-widest">
                  SECURE ACCESS
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-foreground">
                Welcome Back
              </h3>
              <p className="text-muted-foreground text-sm mt-1">
                Sign in to access your analysis dashboard
              </p>
            </div>

            <Button
              onClick={signIn}
              disabled={loginStatus === "logging-in"}
              className="w-full h-12 bg-primary/20 border border-primary/50 text-primary hover:bg-primary/30 glow-blue font-display font-semibold text-base transition-smooth"
              data-ocid="login.signin_button"
            >
              {loginStatus === "logging-in" ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  Authenticating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Sign in with Internet Identity
                </span>
              )}
            </Button>

            <div className="mt-6 pt-6 border-t border-white/10 text-center">
              <p className="text-xs text-muted-foreground">
                Secured by Internet Identity — no passwords, no data leaks
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
