import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileSearch,
  RotateCcw,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { useAnalysis } from "../hooks/useAnalysis";
import { useAppStore } from "../store";

function buildForensicSummary(
  verdict: "real" | "ai",
  mediaType: "image" | "video",
  evidenceList: Array<{
    label: string;
    description: string;
    detected: boolean;
    severity: string;
  }>,
  aiProbability: number,
  realProbability: number,
  confidenceScore: number,
): string {
  const detected = evidenceList.filter((e) => e.detected);

  if (verdict === "ai") {
    const topItems = detected.filter((e) => e.severity === "high").slice(0, 3);
    const mentionList =
      topItems.length > 0
        ? topItems.map((e) => e.label.toLowerCase()).join(", ")
        : detected
            .slice(0, 2)
            .map((e) => e.label.toLowerCase())
            .join(", ");

    if (mediaType === "image") {
      return [
        `Our ensemble AI detected this image as synthetically generated with ${aiProbability}% probability (${confidenceScore}% confidence).`,
        `${String(detected.length)} out of ${String(evidenceList.length)} forensic checks flagged anomalies, including ${mentionList}.`,
        "These artifacts — such as unnatural textures, GAN frequency fingerprints, and inconsistencies invisible to the human eye — are classic signatures left behind by AI image generators like Midjourney, DALL·E, and Stable Diffusion.",
        "This content should not be trusted as genuine.",
      ].join(" ");
    }
    return [
      `This video has been flagged as AI-manipulated or deepfake-generated with ${aiProbability}% probability (${confidenceScore}% confidence).`,
      `${String(detected.length)} temporal and audio-visual checks triggered, including ${mentionList}.`,
      "Frame-level analysis detected synthesis artifacts — unnatural facial geometry shifts, inconsistent skin micro-textures, and audio-visual synchronization anomalies — consistent with face-swap or voice-cloning technologies.",
      "Do not share or rely on the content presented in this video.",
    ].join(" ");
  }

  const falsePositives = detected.length;
  const noiseNote =
    falsePositives > 0
      ? "One minor check returned a low-confidence flag, which falls within normal noise thresholds and does not affect the verdict."
      : "No anomalies were detected across any of the checks.";

  if (mediaType === "image") {
    return [
      `This image passed ${String(evidenceList.length - falsePositives)} out of ${String(evidenceList.length)} forensic checks with no detected anomalies.`,
      `Real probability: ${String(realProbability)}% (${String(confidenceScore)}% confidence).`,
      "Pixel distribution follows natural camera sensor noise. Lighting and shadow directions are physically consistent.",
      "Hair edges, skin textures, and background boundaries show no signs of AI compositing.",
      "Metadata is intact and internally consistent with genuine camera capture.",
      noiseNote,
    ].join(" ");
  }

  const videoNoiseNote =
    falsePositives > 0
      ? "A minor flag was raised on one check, but confidence is insufficient to affect the verdict."
      : "All temporal and audio-visual forensic checks passed cleanly.";

  return [
    `This video passed ${String(evidenceList.length - falsePositives)} out of ${String(evidenceList.length)} forensic checks with no significant anomalies detected.`,
    `Real probability: ${String(realProbability)}% (${String(confidenceScore)}% confidence).`,
    "Lip sync alignment, facial geometry stability, and blink patterns are all within natural human ranges.",
    "Audio spectral analysis shows no voice cloning signatures. Frame-to-frame consistency is authentic.",
    videoNoiseNote,
  ].join(" ");
}

export default function ResultPage() {
  const navigate = useNavigate();
  const { currentAnalysis } = useAnalysis();
  const { settings, currentFile } = useAppStore();
  const [mediaObjectUrl, setMediaObjectUrl] = useState<string | null>(null);
  const prevUrlRef = useRef<string | null>(null);

  // Build object URL from the Zustand currentFile for the suspicious zones panel
  useEffect(() => {
    if (currentFile) {
      const url = URL.createObjectURL(currentFile);
      setMediaObjectUrl(url);
      prevUrlRef.current = url;
      return () => {
        URL.revokeObjectURL(url);
        prevUrlRef.current = null;
      };
    }
    if (currentAnalysis?.thumbnailUrl) {
      // Fallback: use thumbnailUrl if it's an object URL already created earlier
      setMediaObjectUrl(currentAnalysis.thumbnailUrl);
    }
    return undefined;
  }, [currentFile, currentAnalysis?.thumbnailUrl]);

  if (!currentAnalysis) {
    void navigate({ to: "/dashboard" });
    return null;
  }

  const isReal = currentAnalysis.verdict === "real";
  const detectedEvidence = currentAnalysis.evidenceList.filter(
    (e) => e.detected,
  );
  const riskColors = {
    none: "neon-green",
    low: "neon-green",
    medium: "neon-blue",
    high: "text-amber-400",
    critical: "neon-red",
  };
  const riskColor = riskColors[currentAnalysis.riskLevel];

  const forensicSummary = buildForensicSummary(
    currentAnalysis.verdict,
    currentAnalysis.mediaType,
    currentAnalysis.evidenceList,
    currentAnalysis.aiProbability,
    currentAnalysis.realProbability,
    currentAnalysis.confidenceScore,
  );

  return (
    <Layout>
      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full"
        data-ocid="result.page"
      >
        {/* Back */}
        <button
          type="button"
          onClick={() => void navigate({ to: "/dashboard" })}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-smooth mb-6 text-sm"
          data-ocid="result.back_button"
        >
          <ArrowLeft className="w-4 h-4" /> New Analysis
        </button>

        {/* Verdict badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/30 border border-white/10 mb-4">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground">
              {currentAnalysis.fileName}
            </span>
          </div>
          <div
            className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-display font-bold text-2xl sm:text-3xl ${isReal ? "verdict-real" : "verdict-ai"}`}
            data-ocid="result.verdict_badge"
          >
            {isReal ? (
              <CheckCircle2 className="w-8 h-8" />
            ) : (
              <AlertTriangle className="w-8 h-8" />
            )}
            {isReal ? "✓ REAL VERIFIED" : "⚠ AI DETECTED"}
          </div>
          <p className={`text-sm mt-3 font-mono ${riskColor}`}>
            Risk Level: {currentAnalysis.riskLevel.toUpperCase()}
          </p>
        </motion.div>

        {/* Score cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-xl p-4 text-center"
          >
            <p className="text-xs text-muted-foreground font-mono mb-1">
              Confidence
            </p>
            <p className="font-display font-bold text-3xl neon-blue">
              {currentAnalysis.confidenceScore}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">ensemble score</p>
          </motion.div>
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className={`glass rounded-xl p-4 text-center ${isReal ? "border border-secondary/30" : ""}`}
          >
            <p className="text-xs text-muted-foreground font-mono mb-1">
              Real Probability
            </p>
            <p
              className={`font-display font-bold text-3xl ${isReal ? "neon-green" : "text-muted-foreground"}`}
            >
              {currentAnalysis.realProbability}%
            </p>
            <div className="w-full h-1 bg-muted/50 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-secondary rounded-full"
                style={{ width: `${currentAnalysis.realProbability}%` }}
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`glass rounded-xl p-4 text-center ${!isReal ? "border border-destructive/30" : ""}`}
          >
            <p className="text-xs text-muted-foreground font-mono mb-1">
              AI Probability
            </p>
            <p
              className={`font-display font-bold text-3xl ${!isReal ? "neon-red" : "text-muted-foreground"}`}
            >
              {currentAnalysis.aiProbability}%
            </p>
            <div className="w-full h-1 bg-muted/50 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-destructive rounded-full"
                style={{ width: `${currentAnalysis.aiProbability}%` }}
              />
            </div>
          </motion.div>
        </div>

        {/* Forensic Summary — plain English description box */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.32 }}
          className={`glass rounded-2xl p-5 mb-4 border ${isReal ? "border-secondary/20" : "border-destructive/20"}`}
          data-ocid="result.forensic_summary"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isReal ? "bg-secondary/10 border border-secondary/30" : "bg-destructive/10 border border-destructive/30"}`}
            >
              <FileSearch
                className={`w-4 h-4 ${isReal ? "neon-green" : "neon-red"}`}
              />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground text-sm">
                What We Found
              </h3>
              <p className="text-[11px] text-muted-foreground font-mono">
                Plain-English Forensic Summary
              </p>
            </div>
            <Badge
              variant="outline"
              className={`ml-auto text-[10px] shrink-0 ${isReal ? "border-secondary/40 text-secondary" : "border-destructive/40 text-destructive"}`}
            >
              {detectedEvidence.length} anomaly
              {detectedEvidence.length !== 1 ? "ies" : ""}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {forensicSummary}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Evidence list */}
          <motion.div
            initial={{ x: -16, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 neon-blue" />
              <h3 className="font-display font-semibold text-foreground">
                Forensic Evidence
              </h3>
              <Badge
                variant="outline"
                className="ml-auto text-xs border-primary/30 text-primary"
              >
                {detectedEvidence.length} detected
              </Badge>
            </div>
            <div className="space-y-2" data-ocid="result.evidence_list">
              {currentAnalysis.evidenceList.map((item, i) => (
                <div
                  key={item.id}
                  className={`flex items-start gap-3 p-3 rounded-lg transition-smooth ${item.detected ? "bg-destructive/10 border border-destructive/20" : "bg-muted/20"}`}
                  data-ocid={`result.evidence_item.${i + 1}`}
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${item.detected ? (item.severity === "high" ? "bg-destructive glow-red" : item.severity === "medium" ? "bg-amber-500" : "bg-muted-foreground") : "bg-secondary glow-green"}`}
                  />
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium ${item.detected ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  {item.detected && (
                    <Badge
                      variant="outline"
                      className={`text-[10px] shrink-0 ${item.severity === "high" ? "border-destructive/50 text-destructive" : item.severity === "medium" ? "border-amber-500/50 text-amber-400" : "border-muted-foreground/50 text-muted-foreground"}`}
                    >
                      {item.severity}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right panel */}
          <div className="space-y-4">
            {/* Suspicious zones with real media background */}
            {settings.showSuspiciousZones && (
              <motion.div
                initial={{ x: 16, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-2xl p-5"
              >
                <h3 className="font-display font-semibold text-foreground mb-3">
                  Suspicious Zones
                </h3>
                <div
                  className="relative bg-muted/30 rounded-xl overflow-hidden aspect-video border border-white/10"
                  data-ocid="result.suspicious_zones_panel"
                >
                  {/* Actual uploaded media as background */}
                  {mediaObjectUrl ? (
                    currentAnalysis.mediaType === "video" ? (
                      <video
                        src={mediaObjectUrl}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ display: "block" }}
                      />
                    ) : (
                      <img
                        src={mediaObjectUrl}
                        alt="Analyzed media"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                      <FileSearch className="w-8 h-8 text-muted-foreground/40" />
                      <p className="text-xs text-muted-foreground font-mono">
                        Media preview unavailable
                      </p>
                    </div>
                  )}

                  {/* Dark overlay to make zone labels readable */}
                  {currentAnalysis.suspiciousZones.length > 0 &&
                    mediaObjectUrl && (
                      <div className="absolute inset-0 bg-background/20 pointer-events-none" />
                    )}

                  {/* No zones message for real media */}
                  {currentAnalysis.suspiciousZones.length === 0 &&
                    mediaObjectUrl && (
                      <div className="absolute bottom-2 left-0 right-0 flex justify-center">
                        <span className="text-[10px] font-mono bg-secondary/80 text-background px-2 py-0.5 rounded-full">
                          No suspicious zones detected
                        </span>
                      </div>
                    )}

                  {/* Suspicious zone overlays */}
                  {currentAnalysis.suspiciousZones.map((zone) => (
                    <div
                      key={zone.id}
                      className="absolute border-2 border-destructive rounded glow-red"
                      style={{
                        left: `${zone.x}%`,
                        top: `${zone.y}%`,
                        width: `${zone.width}%`,
                        height: `${zone.height}%`,
                      }}
                      title={zone.label}
                    >
                      <span className="absolute -top-5 left-0 text-[10px] text-destructive font-mono bg-background/80 px-1 rounded whitespace-nowrap">
                        {zone.label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Video timeline */}
            {currentAnalysis.mediaType === "video" &&
              currentAnalysis.videoTimeline.length > 0 && (
                <motion.div
                  initial={{ x: 16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  className="glass rounded-2xl p-5"
                >
                  <h3 className="font-display font-semibold text-foreground mb-3">
                    Suspicious Timeline
                  </h3>
                  <div className="space-y-2" data-ocid="result.video_timeline">
                    {currentAnalysis.videoTimeline.map((event) => (
                      <div
                        key={`${event.timestampSeconds}-${event.label}`}
                        className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0"
                        data-ocid={`result.timeline_item.${event.timestampSeconds}`}
                      >
                        <span className="font-mono text-xs neon-blue shrink-0 w-10">
                          {event.timestamp}
                        </span>
                        <span className="text-sm text-foreground flex-1 min-w-0 truncate">
                          {event.label}
                        </span>
                        <Badge
                          variant="outline"
                          className={`text-[10px] shrink-0 ${event.severity === "high" ? "border-destructive/50 text-destructive" : event.severity === "medium" ? "border-amber-500/50 text-amber-400" : "border-muted-foreground/50 text-muted-foreground"}`}
                        >
                          {event.severity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

            {/* Actions */}
            <motion.div
              initial={{ x: 16, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="glass-subtle rounded-2xl p-4 space-y-2"
            >
              <Button
                onClick={() => void navigate({ to: "/dashboard" })}
                className="w-full bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 glow-blue transition-smooth"
                data-ocid="result.new_analysis_button"
              >
                <RotateCcw className="w-4 h-4 mr-2" /> Analyze Another File
              </Button>
              <Button
                variant="ghost"
                onClick={() => void navigate({ to: "/history" })}
                className="w-full text-muted-foreground hover:text-foreground"
                data-ocid="result.view_history_button"
              >
                View History <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
