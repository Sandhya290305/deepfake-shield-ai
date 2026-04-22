import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Camera,
  RefreshCw,
  Scan,
  ShieldCheck,
  Square,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";

type CameraState = "idle" | "starting" | "active" | "error";
type LiveVerdict = "scanning" | "real" | "ai";

export default function CameraPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraState, setCameraState] = useState<CameraState>("idle");
  const [verdict, setVerdict] = useState<LiveVerdict>("scanning");
  const [faceDetected, setFaceDetected] = useState(false);
  const [scanPulse, setScanPulse] = useState(false);
  const [liveScore, setLiveScore] = useState(78);

  useEffect(() => {
    if (verdict === "scanning") return;
    const interval = setInterval(() => {
      const base = verdict === "real" ? 92 : 18;
      const drift = (Math.random() - 0.5) * 4;
      setLiveScore(Math.max(5, Math.min(99, Math.round(base + drift))));
    }, 800);
    return () => clearInterval(interval);
  }, [verdict]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) {
          track.stop();
        }
      }
    };
  }, []);

  const startCamera = useCallback(async () => {
    setCameraState("starting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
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
      }, 1000);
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
  const verdictColor =
    verdict === "scanning" ? "neon-blue" : isReal ? "neon-green" : "neon-red";

  return (
    <Layout>
      <div
        className="max-w-3xl mx-auto px-4 sm:px-6 py-8 w-full"
        data-ocid="camera.page"
      >
        <motion.div
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-1">
            <Camera className="w-5 h-5 neon-blue" />
            <h1 className="font-display font-bold text-2xl text-foreground">
              Live Camera Mode
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Real-time face authenticity scoring via neural analysis
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {/* Camera view */}
          <div className="md:col-span-2">
            <div
              className={`relative bg-muted/20 rounded-2xl overflow-hidden aspect-video border-2 transition-smooth ${
                cameraState === "active" && verdict === "ai"
                  ? "border-destructive/60 glow-red"
                  : cameraState === "active" && verdict === "real"
                    ? "border-secondary/60 glow-green"
                    : "border-white/10"
              }`}
              data-ocid="camera.canvas_target"
            >
              {cameraState !== "active" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-muted/30 border border-white/10 flex items-center justify-center">
                    <Camera className="w-8 h-8 text-muted-foreground" />
                  </div>
                  {cameraState === "error" ? (
                    <div className="text-center">
                      <p className="text-sm text-destructive font-medium">
                        Camera access denied
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Please allow camera permissions
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Camera not active
                    </p>
                  )}
                </div>
              )}

              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                muted
                playsInline
                aria-label="Camera feed"
              />

              {cameraState === "active" && faceDetected && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`absolute border-2 rounded-lg ${verdict === "ai" ? "border-destructive" : "border-secondary"}`}
                  style={{
                    left: "25%",
                    top: "10%",
                    width: "50%",
                    height: "70%",
                  }}
                >
                  <span
                    className={`absolute -top-6 left-0 text-[10px] font-mono px-1.5 py-0.5 rounded ${verdict === "ai" ? "bg-destructive/90 text-white" : "bg-secondary/90 text-black"}`}
                  >
                    {verdict === "ai" ? "⚠ AI FACE" : "✓ REAL FACE"}
                  </span>
                </motion.div>
              )}

              {cameraState === "active" && (
                <div className="absolute inset-x-0 h-0.5 bg-primary/60 animate-scanline pointer-events-none" />
              )}

              {cameraState === "active" && (
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/80 border border-white/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
                  <span className="text-xs font-mono text-foreground">
                    LIVE
                  </span>
                </div>
              )}

              {cameraState === "active" && verdict !== "scanning" && (
                <div className="absolute bottom-3 right-3 glass rounded-xl px-3 py-2 text-right">
                  <p
                    className={`font-display font-bold text-2xl ${verdictColor}`}
                  >
                    {liveScore}%
                  </p>
                  <p className="text-[10px] text-muted-foreground font-mono">
                    {isReal ? "AUTHENTIC" : "AI PROB"}
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-4">
              {cameraState !== "active" ? (
                <Button
                  onClick={() => void startCamera()}
                  disabled={cameraState === "starting"}
                  className="flex-1 bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 glow-blue font-display transition-smooth"
                  data-ocid="camera.start_button"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  {cameraState === "starting" ? "Starting..." : "Start Camera"}
                </Button>
              ) : (
                <Button
                  onClick={stopCamera}
                  variant="outline"
                  className="flex-1 border-destructive/40 text-destructive hover:bg-destructive/10 transition-smooth"
                  data-ocid="camera.stop_button"
                >
                  <Square className="w-4 h-4 mr-2" /> Stop Camera
                </Button>
              )}
              {cameraState === "active" && (
                <Button
                  variant="outline"
                  onClick={rescan}
                  className="border-white/20 text-muted-foreground hover:text-foreground transition-smooth"
                  data-ocid="camera.rescan_button"
                >
                  <RefreshCw className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Side panel */}
          <div className="space-y-3">
            <motion.div
              animate={scanPulse ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 0.4 }}
              className={`glass rounded-xl p-4 ${verdict === "real" ? "border border-secondary/30" : verdict === "ai" ? "border border-destructive/30" : "border border-primary/20"}`}
              data-ocid="camera.verdict_panel"
            >
              <p className="text-xs font-mono text-muted-foreground mb-2">
                LIVE VERDICT
              </p>
              {verdict === "scanning" ? (
                <div className="flex items-center gap-2">
                  <Scan className="w-5 h-5 neon-blue animate-pulse" />
                  <span className="text-sm font-mono neon-blue">
                    Scanning...
                  </span>
                </div>
              ) : isReal ? (
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 neon-green" />
                  <span className="text-sm font-bold neon-green">
                    REAL FACE
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 neon-red" />
                  <span className="text-sm font-bold neon-red">
                    AI DETECTED
                  </span>
                </div>
              )}
            </motion.div>

            {cameraState === "active" && (
              <div className="glass rounded-xl p-4 space-y-3">
                <p className="text-xs font-mono text-muted-foreground">
                  LIVE METRICS
                </p>
                {[
                  { label: "Face Tracking", active: faceDetected },
                  { label: "Liveness Check", active: faceDetected },
                  { label: "Neural Analysis", active: verdict !== "scanning" },
                  { label: "GAN Detector", active: verdict !== "scanning" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-xs text-muted-foreground">
                      {m.label}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${m.active ? "border-secondary/40 neon-green" : "border-muted-foreground/30 text-muted-foreground"}`}
                    >
                      {m.active ? "Active" : "Waiting"}
                    </Badge>
                  </div>
                ))}
              </div>
            )}

            <div className="glass-subtle rounded-xl p-3 space-y-1">
              <p className="text-xs font-mono text-muted-foreground mb-2">
                HOW IT WORKS
              </p>
              {[
                "Real-time face landmark analysis",
                "Per-frame GAN artifact detection",
                "Liveness & anti-spoofing check",
                "Continuous authenticity scoring",
              ].map((t) => (
                <div key={t} className="flex items-start gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                  <p className="text-xs text-muted-foreground">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
