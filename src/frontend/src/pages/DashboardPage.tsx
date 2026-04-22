import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  Camera,
  ChevronRight,
  Clock,
  ImageIcon,
  Scan,
  ShieldCheck,
  Upload,
  Video,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { useAnalysis } from "../hooks/useAnalysis";
import { useAppStore } from "../store";
import type { MediaType } from "../types";

const stats = [
  { label: "Analyses Today", value: "2,847", change: "+12%" },
  { label: "Deepfakes Caught", value: "1,203", change: "+8%" },
  { label: "Accuracy Rate", value: "99.2%", change: "+0.1%" },
];

interface PreviewState {
  file: File;
  url: string;
  mediaType: MediaType;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { analyzeMedia, setCurrentFile } = useAnalysis();
  const { history } = useAppStore();
  const imageRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState<MediaType | null>(null);
  const [preview, setPreview] = useState<PreviewState | null>(null);

  // Revoke object URL on unmount or when preview changes
  useEffect(() => {
    return () => {
      if (preview?.url) URL.revokeObjectURL(preview.url);
    };
  }, [preview?.url]);

  function selectFile(file: File, mediaType: MediaType) {
    // Revoke previous URL if any
    if (preview?.url) URL.revokeObjectURL(preview.url);
    const url = URL.createObjectURL(file);
    setPreview({ file, url, mediaType });
    setCurrentFile(file);
  }

  function clearPreview() {
    if (preview?.url) URL.revokeObjectURL(preview.url);
    setPreview(null);
    setCurrentFile(null);
    // Reset file inputs
    if (imageRef.current) imageRef.current.value = "";
    if (videoRef.current) videoRef.current.value = "";
  }

  async function startAnalysis() {
    if (!preview) return;
    void navigate({ to: "/analysis" });
    await analyzeMedia({
      fileUrl: preview.url,
      fileName: preview.file.name,
      mediaType: preview.mediaType,
    });
    void navigate({ to: "/result" });
  }

  function handleDrop(e: React.DragEvent, mediaType: MediaType) {
    e.preventDefault();
    setDragOver(null);
    const file = e.dataTransfer.files[0];
    if (file) selectFile(file, mediaType);
  }

  function formatFileSize(bytes: number): string {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  const recentHistory = history.slice(0, 3);

  return (
    <Layout>
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 py-8 w-full"
        data-ocid="dashboard.page"
      >
        {/* Header */}
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            <span className="text-xs neon-green font-mono tracking-widest uppercase">
              System Online
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl text-foreground">
            Upload Media for Analysis
          </h1>
          <p className="text-muted-foreground mt-1">
            Drag & drop or select a file to begin forensic analysis
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-4"
            >
              <p className="text-xs text-muted-foreground font-mono">
                {stat.label}
              </p>
              <p className="font-display font-bold text-xl text-foreground mt-0.5">
                {stat.value}
              </p>
              <p className="text-xs neon-green mt-0.5">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        {/* Preview Panel — shown after file selection */}
        {preview && (
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass rounded-2xl overflow-hidden mb-6 border border-primary/20"
            data-ocid="dashboard.preview_panel"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                {preview.mediaType === "image" ? (
                  <ImageIcon className="w-4 h-4 neon-blue" />
                ) : (
                  <Video className="w-4 h-4 neon-green" />
                )}
                <span className="text-sm font-mono text-foreground truncate max-w-xs">
                  {preview.file.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatFileSize(preview.file.size)}
                </span>
              </div>
              <button
                type="button"
                onClick={clearPreview}
                className="w-6 h-6 rounded-full bg-muted/40 hover:bg-muted/70 flex items-center justify-center transition-smooth"
                data-ocid="dashboard.clear_preview_button"
                aria-label="Clear selected file"
              >
                <X className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </div>

            <div
              className="relative bg-muted/20 flex items-center justify-center"
              style={{ minHeight: "260px", maxHeight: "420px" }}
            >
              {preview.mediaType === "image" ? (
                <img
                  src={preview.url}
                  alt="Selected file preview"
                  className="max-w-full max-h-[420px] w-full object-contain"
                  style={{ display: "block" }}
                />
              ) : (
                <video
                  src={preview.url}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls={false}
                  className="max-w-full max-h-[420px] w-full object-contain"
                  style={{ display: "block" }}
                />
              )}
              {/* Scan overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/70 rounded-tl" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/70 rounded-tr" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/70 rounded-bl" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/70 rounded-br" />
              </div>
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-mono text-muted-foreground">
                  Ready for forensic analysis
                </span>
              </div>
              <Button
                onClick={() => void startAnalysis()}
                className="bg-primary/20 border border-primary/50 text-primary hover:bg-primary/35 glow-blue transition-smooth font-semibold"
                data-ocid="dashboard.analyze_button"
              >
                <Scan className="w-4 h-4 mr-2" />
                Analyze Now
              </Button>
            </div>
          </motion.div>
        )}

        {/* Upload cards — hidden when preview is showing */}
        {!preview && (
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {/* Image upload */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver("image");
              }}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => handleDrop(e, "image")}
              onClick={() => imageRef.current?.click()}
              className={`group relative glass rounded-2xl p-8 flex flex-col items-center justify-center gap-4 min-h-[200px] cursor-pointer transition-smooth border-2 ${
                dragOver === "image"
                  ? "border-primary/60 glow-blue"
                  : "border-transparent hover:border-primary/30"
              }`}
              data-ocid="dashboard.upload_image_button"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:glow-blue transition-smooth">
                <ImageIcon className="w-8 h-8 neon-blue" />
              </div>
              <div className="text-center">
                <p className="font-display font-semibold text-lg text-foreground">
                  Upload Image
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  JPG, PNG, WEBP, GIF
                </p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                <Upload className="w-3 h-3 neon-blue" />
                <span className="text-xs neon-blue font-mono">
                  CNN + VT Analysis
                </span>
              </div>
              <input
                ref={imageRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) selectFile(f, "image");
                }}
              />
            </motion.div>

            {/* Video upload */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver("video");
              }}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => handleDrop(e, "video")}
              onClick={() => videoRef.current?.click()}
              className={`group relative glass rounded-2xl p-8 flex flex-col items-center justify-center gap-4 min-h-[200px] cursor-pointer transition-smooth border-2 ${
                dragOver === "video"
                  ? "border-secondary/60 glow-green"
                  : "border-transparent hover:border-secondary/30"
              }`}
              data-ocid="dashboard.upload_video_button"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/30 flex items-center justify-center group-hover:glow-green transition-smooth">
                <Video className="w-8 h-8 neon-green" />
              </div>
              <div className="text-center">
                <p className="font-display font-semibold text-lg text-foreground">
                  Upload Video
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  MP4, MOV, AVI, WEBM
                </p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
                <Activity className="w-3 h-3 neon-green" />
                <span className="text-xs neon-green font-mono">
                  Frame-by-Frame Analysis
                </span>
              </div>
              <input
                ref={videoRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) selectFile(f, "video");
                }}
              />
            </motion.div>
          </div>
        )}

        {/* Live camera CTA */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-subtle rounded-2xl p-5 flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
              <Camera className="w-6 h-6 neon-blue" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground">
                Live Camera Mode
              </p>
              <p className="text-sm text-muted-foreground">
                Real-time face authenticity scoring
              </p>
            </div>
          </div>
          <Button
            onClick={() => void navigate({ to: "/camera" })}
            variant="outline"
            className="border-primary/40 text-primary hover:bg-primary/15 glow-blue transition-smooth"
            data-ocid="dashboard.live_camera_button"
          >
            Launch <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </motion.div>

        {/* Recent history */}
        {recentHistory.length > 0 && (
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <h2 className="font-display font-semibold text-foreground">
                  Recent Results
                </h2>
              </div>
              <button
                type="button"
                onClick={() => void navigate({ to: "/history" })}
                className="text-xs neon-blue hover:underline"
                data-ocid="dashboard.view_history_link"
              >
                View all →
              </button>
            </div>
            <div
              className="space-y-2"
              data-ocid="dashboard.recent_results_list"
            >
              {recentHistory.map((r, i) => (
                <div
                  key={r.id}
                  className="glass-subtle rounded-xl px-4 py-3 flex items-center justify-between"
                  data-ocid={`dashboard.result_item.${i + 1}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {r.mediaType === "image" ? (
                      <ImageIcon className="w-4 h-4 text-muted-foreground shrink-0" />
                    ) : (
                      <Video className="w-4 h-4 text-muted-foreground shrink-0" />
                    )}
                    <span className="text-sm text-foreground truncate">
                      {r.fileName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <span className="text-xs text-muted-foreground">
                      {r.confidenceScore}%
                    </span>
                    <Badge
                      className={
                        r.verdict === "real"
                          ? "verdict-real text-xs border-0 bg-transparent"
                          : "verdict-ai text-xs border-0 bg-transparent"
                      }
                    >
                      {r.verdict === "real" ? "✓ REAL" : "⚠ AI"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {recentHistory.length === 0 && !preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="glass-subtle rounded-2xl p-10 flex flex-col items-center gap-3 text-center"
            data-ocid="dashboard.empty_state"
          >
            <ShieldCheck className="w-10 h-10 text-muted-foreground" />
            <p className="font-display font-semibold text-foreground">
              No analyses yet
            </p>
            <p className="text-sm text-muted-foreground">
              Upload an image or video above to begin your first forensic scan
            </p>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
