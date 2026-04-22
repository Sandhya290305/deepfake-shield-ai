import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  BarChart2,
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  Layers,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Layout } from "../components/Layout";
import { useAnalysis } from "../hooks/useAnalysis";

const stages = [
  { icon: Cpu, label: "Initializing CNN Classifier", color: "neon-blue" },
  { icon: Eye, label: "Running Vision Transformer", color: "neon-blue" },
  { icon: Layers, label: "Deepfake Forensic Analysis", color: "neon-blue" },
  { icon: Database, label: "Scanning Metadata Signatures", color: "neon-blue" },
  { icon: Activity, label: "Frame Consistency Check", color: "neon-blue" },
  { icon: BarChart2, label: "Audio-Video Sync Model", color: "neon-blue" },
  { icon: Shield, label: "Computing Weighted Ensemble", color: "neon-blue" },
  { icon: CheckCircle2, label: "Finalizing Verdict", color: "neon-green" },
];

export default function AnalysisPage() {
  const navigate = useNavigate();
  const { isAnalyzing, analysisProgress, currentAnalysis } = useAnalysis();

  useEffect(() => {
    if (!isAnalyzing && currentAnalysis) {
      void navigate({ to: "/result" });
    } else if (!isAnalyzing && !currentAnalysis) {
      void navigate({ to: "/dashboard" });
    }
  }, [isAnalyzing, currentAnalysis, navigate]);

  const activeStageIndex = Math.floor((analysisProgress / 100) * stages.length);

  return (
    <Layout hideNav>
      <div
        className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden"
        data-ocid="analysis.page"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.65_0.28_264_/_0.08)_0%,transparent_70%)]" />

        <div className="z-10 w-full max-w-lg px-6">
          {/* Central shield */}
          <div className="flex justify-center mb-10">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 8,
                  ease: "linear",
                }}
                className="absolute -inset-6 rounded-full border border-primary/20 border-dashed"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 12,
                  ease: "linear",
                }}
                className="absolute -inset-10 rounded-full border border-primary/10 border-dashed"
              />
              <div className="w-24 h-24 rounded-3xl bg-primary/10 border-2 border-primary/50 flex items-center justify-center glow-blue">
                <Shield className="w-12 h-12 neon-blue" />
              </div>
            </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-2xl text-foreground mb-1">
              Analyzing Media
            </h2>
            <p className="text-muted-foreground text-sm">
              Ensemble AI engine running 6-model analysis...
            </p>
          </div>

          {/* Progress bar */}
          <div className="mb-8" data-ocid="analysis.loading_state">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-muted-foreground">
                Neural Analysis
              </span>
              <span className="text-xs font-mono neon-blue">
                {analysisProgress}%
              </span>
            </div>
            <div className="h-1.5 bg-muted/50 rounded-full overflow-hidden">
              <motion.div
                style={{ width: `${analysisProgress}%` }}
                className="h-full bg-primary rounded-full glow-blue transition-all duration-300"
              />
            </div>
          </div>

          {/* Stages */}
          <div className="glass rounded-2xl p-5 space-y-3">
            {stages.map((stage, i) => {
              const isActive = i === activeStageIndex;
              const isDone = i < activeStageIndex;
              return (
                <motion.div
                  key={stage.label}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: isDone || isActive ? 1 : 0.35 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3"
                  data-ocid={`analysis.stage_item.${i + 1}`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isDone
                        ? "bg-secondary/20 border border-secondary/40"
                        : isActive
                          ? "bg-primary/20 border border-primary/40 glow-blue"
                          : "bg-muted/30 border border-muted/50"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5 neon-green" />
                    ) : (
                      <stage.icon
                        className={`w-3.5 h-3.5 ${isActive ? "neon-blue" : "text-muted-foreground"}`}
                      />
                    )}
                  </div>
                  <span
                    className={`text-sm font-mono ${
                      isDone
                        ? "neon-green"
                        : isActive
                          ? "text-foreground"
                          : "text-muted-foreground"
                    }`}
                  >
                    {stage.label}
                    {isActive && (
                      <span className="ml-2 animate-pulse">...</span>
                    )}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
