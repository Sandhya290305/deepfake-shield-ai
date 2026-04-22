import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ImageIcon,
  Trash2,
  Video,
} from "lucide-react";
import { motion } from "motion/react";
import { Layout } from "../components/Layout";
import { useAnalysis } from "../hooks/useAnalysis";
import { useAppStore } from "../store";
import type { AnalysisResult } from "../types";

function ResultCard({
  result,
  index,
  onClick,
}: { result: AnalysisResult; index: number; onClick: () => void }) {
  const isReal = result.verdict === "real";
  return (
    <motion.div
      initial={{ y: 12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className="glass-subtle rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border hover:border-primary/20 transition-smooth group"
      data-ocid={`history.result_item.${index + 1}`}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isReal ? "bg-secondary/10 border border-secondary/30" : "bg-destructive/10 border border-destructive/30"}`}
      >
        {result.mediaType === "image" ? (
          <ImageIcon
            className={`w-5 h-5 ${isReal ? "neon-green" : "neon-red"}`}
          />
        ) : (
          <Video className={`w-5 h-5 ${isReal ? "neon-green" : "neon-red"}`} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {result.fileName}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <Clock className="w-3 h-3 text-muted-foreground" />
          <p className="text-xs text-muted-foreground font-mono">
            {new Date(result.timestamp).toLocaleDateString()}{" "}
            {new Date(result.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-sm font-mono font-bold neon-blue">
          {result.confidenceScore}%
        </span>
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${isReal ? "verdict-real" : "verdict-ai"}`}
        >
          {isReal ? (
            <CheckCircle2 className="w-3.5 h-3.5" />
          ) : (
            <AlertTriangle className="w-3.5 h-3.5" />
          )}
          {isReal ? "REAL" : "AI"}
        </div>
      </div>
    </motion.div>
  );
}

export default function HistoryPage() {
  const navigate = useNavigate();
  const { history, clearHistory } = useAnalysis();
  const { setCurrentAnalysis } = useAppStore();

  function viewResult(result: AnalysisResult) {
    setCurrentAnalysis(result);
    void navigate({ to: "/result" });
  }

  const imageCount = history.filter((r) => r.mediaType === "image").length;
  const videoCount = history.filter((r) => r.mediaType === "video").length;
  const aiCount = history.filter((r) => r.verdict === "ai").length;

  return (
    <Layout>
      <div
        className="max-w-3xl mx-auto px-4 sm:px-6 py-8 w-full"
        data-ocid="history.page"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Analysis History
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              {history.length} total analyses
            </p>
          </div>
          {history.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearHistory}
              className="border-destructive/40 text-destructive hover:bg-destructive/10 transition-smooth"
              data-ocid="history.clear_button"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Clear All
            </Button>
          )}
        </div>

        {/* Summary */}
        {history.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Images", value: imageCount, color: "neon-blue" },
              { label: "Videos", value: videoCount, color: "neon-green" },
              { label: "AI Detected", value: aiCount, color: "neon-red" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-3 text-center"
              >
                <p className={`font-display font-bold text-2xl ${s.color}`}>
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {/* List */}
        {history.length > 0 ? (
          <div className="space-y-2" data-ocid="history.results_list">
            {history.map((result, i) => (
              <ResultCard
                key={result.id}
                result={result}
                index={i}
                onClick={() => viewResult(result)}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-2xl p-16 flex flex-col items-center gap-3 text-center"
            data-ocid="history.empty_state"
          >
            <Clock className="w-10 h-10 text-muted-foreground" />
            <p className="font-display font-semibold text-foreground">
              No history yet
            </p>
            <p className="text-sm text-muted-foreground">
              Your analysis results will appear here
            </p>
            <Button
              onClick={() => void navigate({ to: "/dashboard" })}
              className="mt-2 bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 glow-blue transition-smooth"
              data-ocid="history.start_analysis_button"
            >
              Start Analyzing
            </Button>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
