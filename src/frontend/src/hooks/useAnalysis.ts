import { useAppStore } from "../store";
import type {
  AnalysisInput,
  AnalysisResult,
  EvidenceItem,
  MediaType,
  SuspiciousZone,
  UserSettings,
  Verdict,
  VideoTimestampEvent,
} from "../types";

// Simulated AI engine — produces realistic, weighted scores
function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

// Tighter distribution — skews toward the mean with less wild variance
function tightRandom(min: number, max: number, bias = 0.5): number {
  // Average two random numbers for tighter distribution (central limit theorem)
  const r = (Math.random() + Math.random()) / 2;
  const skewed =
    r < bias ? (r / bias) * bias : 1 - ((1 - r) / (1 - bias)) * (1 - bias);
  return Math.round(min + Math.max(0, Math.min(1, skewed)) * (max - min));
}

function generateImageEvidence(verdict: Verdict): EvidenceItem[] {
  const allChecks = [
    {
      id: "fingers",
      label: "Finger / Hand Deformities",
      descriptionAI:
        "Unnatural finger proportions and fused digits detected — AI generators frequently fail to render human hands accurately, producing extra fingers or impossible joint angles.",
      descriptionReal:
        "No hand or finger deformities detected. Finger proportions and joint geometry are consistent with natural anatomy.",
      severity: "high" as const,
    },
    {
      id: "hair",
      label: "Hair Edge Artifacts",
      descriptionAI:
        "Fraying or semi-transparent blurs at the hairline — a hallmark of AI diffusion models that struggle to produce sharp, coherent hair strands against complex backgrounds.",
      descriptionReal:
        "Hair edges appear natural. No blurring or transparency artifacts at the hairline boundary.",
      severity: "medium" as const,
    },
    {
      id: "lighting",
      label: "Lighting & Shadow Mismatch",
      descriptionAI:
        "The light source direction on the face contradicts shadow placement on objects nearby. AI composites often borrow face textures from one environment and place them in another.",
      descriptionReal:
        "Lighting is physically consistent across the image. Shadow direction and intensity match the apparent light source.",
      severity: "high" as const,
    },
    {
      id: "background",
      label: "Background Blending Errors",
      descriptionAI:
        "Seam artifacts and frequency discontinuities detected at the subject-background boundary — consistent with neural network in-painting or compositing operations.",
      descriptionReal:
        "No blending seams found. Subject and background share consistent depth-of-field, focus, and edge sharpness.",
      severity: "medium" as const,
    },
    {
      id: "pixels",
      label: "Pixel Pattern Irregularities",
      descriptionAI:
        "GAN fingerprint detected in the frequency domain. Neural networks leave subtle, repeating texture 'fingerprints' invisible to the eye but captured by spectral analysis.",
      descriptionReal:
        "Pixel distribution follows natural camera sensor noise patterns. No synthetic texture fingerprints found.",
      severity: "high" as const,
    },
    {
      id: "metadata",
      label: "Metadata Tampering",
      descriptionAI:
        "EXIF data is missing, stripped, or shows inconsistencies between camera model and lens parameters — often indicating the file was generated rather than captured.",
      descriptionReal:
        "EXIF metadata is intact and internally consistent. Camera make/model and GPS timestamps align properly.",
      severity: "low" as const,
    },
    {
      id: "compression",
      label: "Compression Artifact Analysis",
      descriptionAI:
        "DCT block artifacts don't match the claimed camera's compression profile. AI outputs often have anomalous compression signatures when re-saved.",
      descriptionReal:
        "Compression artifacts are consistent with the file's claimed source. No anomalous DCT blocking patterns detected.",
      severity: "medium" as const,
    },
    {
      id: "eyes",
      label: "Eye Symmetry & Reflection",
      descriptionAI:
        "Iris texture, pupil shape, and corneal reflections are inconsistent or mirrored incorrectly — AI models frequently fail to maintain bilateral symmetry and realistic catchlights.",
      descriptionReal:
        "Eye geometry, pupil symmetry, and corneal catchlights appear natural and consistent with real camera optics.",
      severity: "high" as const,
    },
  ];

  // For AI verdict: ensure at least 3-5 detections with high-severity checks triggered
  // For real verdict: ensure at most 0-1 false positives
  if (verdict === "ai") {
    const highPriorityIds = ["fingers", "pixels", "lighting", "eyes", "hair"];
    return allChecks.map((check) => {
      // High-priority checks almost always trigger for AI
      const isHighPriority = highPriorityIds.includes(check.id);
      const detectionChance = isHighPriority ? 0.88 : 0.62;
      const detected = Math.random() < detectionChance;
      return {
        id: check.id,
        label: check.label,
        description: detected ? check.descriptionAI : check.descriptionReal,
        severity: check.severity,
        detected,
      };
    });
  }
  // Real: max 1 false positive — roll once to decide which check (if any) triggers
  const falsePositiveIndex =
    Math.random() < 0.12 ? Math.floor(Math.random() * allChecks.length) : -1;
  return allChecks.map((check, i) => ({
    id: check.id,
    label: check.label,
    description:
      i === falsePositiveIndex ? check.descriptionAI : check.descriptionReal,
    severity: check.severity,
    detected: i === falsePositiveIndex,
  }));
}

function generateVideoEvidence(verdict: Verdict): EvidenceItem[] {
  const checks = [
    {
      id: "lipsync",
      label: "Lip Sync Mismatch",
      descriptionAI:
        "Audio-visual phoneme alignment shows a consistent temporal offset. Mouth movements do not match spoken audio — a key sign of deepfake face-swapping on pre-existing video.",
      descriptionReal:
        "Lip movements are well-synchronized with audio throughout the clip. No phoneme timing offset detected.",
      severity: "high" as const,
    },
    {
      id: "morph",
      label: "Face Morph Flickering",
      descriptionAI:
        "Per-frame facial geometry variance exceeds natural movement threshold. The face structure subtly morphs between frames — typical of neural network rendering instability.",
      descriptionReal:
        "Facial geometry remains stable across consecutive frames. No morphing or structural flickering detected.",
      severity: "high" as const,
    },
    {
      id: "blink",
      label: "Eye Blink Irregularity",
      descriptionAI:
        "Blink frequency and duration are statistically abnormal. Early deepfake models rarely blinked at all; newer ones over-correct with robotic, evenly-spaced blinks.",
      descriptionReal:
        "Blink patterns fall within natural human ranges for frequency and duration.",
      severity: "medium" as const,
    },
    {
      id: "skin",
      label: "Skin Texture Shifting",
      descriptionAI:
        "Micro-texture features (pores, fine lines) change inconsistently between frames in a way natural skin does not — suggesting frame-level neural synthesis.",
      descriptionReal:
        "Skin texture is stable across frames. Fine details like pores and wrinkles remain consistent.",
      severity: "medium" as const,
    },
    {
      id: "audio",
      label: "Audio Mismatch Detection",
      descriptionAI:
        "Spectral analysis at 4–8kHz reveals voice cloning artifacts — a frequency band where voice synthesis models leave distinctive distortion signatures.",
      descriptionReal:
        "Audio spectral profile is consistent with a genuine recording. No voice synthesis artifacts detected.",
      severity: "high" as const,
    },
    {
      id: "background_warp",
      label: "Background Warping",
      descriptionAI:
        "Background pixels near the face boundary distort in sync with head movement — an artifact of face-swap networks that warp the original background to accommodate the inserted face.",
      descriptionReal:
        "Background remains stable. No spatial distortion or warping artifacts detected around the subject.",
      severity: "medium" as const,
    },
    {
      id: "head_glitch",
      label: "Head Movement Glitches",
      descriptionAI:
        "Rotational velocity in 3 frame sequences exceeds physiological limits. The head moves too quickly or unnaturally for organic human motion.",
      descriptionReal:
        "Head movement is fluid and within natural physiological limits throughout the clip.",
      severity: "high" as const,
    },
    {
      id: "interpolation",
      label: "Frame Interpolation Artifacts",
      descriptionAI:
        "Temporal ghosting between frames is consistent with neural network frame synthesis — objects blur or duplicate in ways optical flow algorithms would not produce.",
      descriptionReal:
        "No temporal ghosting or unnatural blur trails between frames. Frame transitions appear organic.",
      severity: "low" as const,
    },
    {
      id: "voice_clone",
      label: "Voice Cloning Indicators",
      descriptionAI:
        "Mel-frequency cepstral coefficient (MFCC) patterns match known text-to-speech synthesis signatures. The voice lacks the natural micro-variations of genuine human speech.",
      descriptionReal:
        "Voice MFCC patterns are consistent with natural human speech. No synthesis signatures detected.",
      severity: "high" as const,
    },
    {
      id: "meta",
      label: "Metadata Inconsistencies",
      descriptionAI:
        "Container metadata timestamps don't align with encoded frame timestamps — suggesting the video was re-encoded or synthetically assembled rather than captured natively.",
      descriptionReal:
        "Video metadata is internally consistent. Container, codec, and frame timestamps align as expected.",
      severity: "low" as const,
    },
  ];

  if (verdict === "ai") {
    const criticalIds = [
      "lipsync",
      "morph",
      "audio",
      "voice_clone",
      "head_glitch",
    ];
    return checks.map((check) => {
      const isCritical = criticalIds.includes(check.id);
      const detectionChance = isCritical ? 0.85 : 0.58;
      const detected = Math.random() < detectionChance;
      return {
        id: check.id,
        label: check.label,
        description: detected ? check.descriptionAI : check.descriptionReal,
        severity: check.severity,
        detected,
      };
    });
  }
  const falsePositiveIndex =
    Math.random() < 0.08 ? Math.floor(Math.random() * checks.length) : -1;
  return checks.map((check, i) => ({
    id: check.id,
    label: check.label,
    description:
      i === falsePositiveIndex ? check.descriptionAI : check.descriptionReal,
    severity: check.severity,
    detected: i === falsePositiveIndex,
  }));
}

function generateSuspiciousZones(verdict: Verdict): SuspiciousZone[] {
  if (verdict === "real" && Math.random() > 0.08) return [];

  const zoneTemplates = [
    { x: 15, y: 10, width: 30, height: 35, label: "Face Region" },
    { x: 60, y: 60, width: 25, height: 20, label: "Background Artifact" },
    { x: 10, y: 65, width: 20, height: 25, label: "Hand Deformity" },
    { x: 40, y: 5, width: 20, height: 15, label: "Hair Edge Blur" },
  ];

  const count = verdict === "ai" ? Math.floor(Math.random() * 3) + 2 : 1;
  return zoneTemplates.slice(0, count).map((z, _i) => ({
    id: `zone-${_i}`,
    ...z,
  }));
}

function generateVideoTimeline(verdict: Verdict): VideoTimestampEvent[] {
  if (verdict === "real" && Math.random() > 0.08) return [];

  const events: VideoTimestampEvent[] = [
    {
      timestamp: "00:03",
      timestampSeconds: 3,
      label: "Lip sync mismatch detected",
      severity: "high",
    },
    {
      timestamp: "00:07",
      timestampSeconds: 7,
      label: "Face morph artifact",
      severity: "high",
    },
    {
      timestamp: "00:11",
      timestampSeconds: 11,
      label: "Voice anomaly pattern",
      severity: "medium",
    },
    {
      timestamp: "00:15",
      timestampSeconds: 15,
      label: "Skin texture inconsistency",
      severity: "medium",
    },
    {
      timestamp: "00:22",
      timestampSeconds: 22,
      label: "Background warping",
      severity: "low",
    },
    {
      timestamp: "00:28",
      timestampSeconds: 28,
      label: "Head movement glitch",
      severity: "high",
    },
  ];

  if (verdict === "real") return events.slice(0, 1);
  const count = Math.floor(Math.random() * 3) + 3;
  return events.slice(0, count);
}

function getRiskLevel(aiProb: number): AnalysisResult["riskLevel"] {
  if (aiProb >= 95) return "critical";
  if (aiProb >= 80) return "high";
  if (aiProb >= 50) return "medium";
  if (aiProb >= 20) return "low";
  return "none";
}

// Sensitivity-based threshold: how high AI score must be to flip verdict to "ai"
function getThreshold(sensitivity: "low" | "medium" | "high"): number {
  if (sensitivity === "low") return 0.72; // strict — fewer false positives
  if (sensitivity === "medium") return 0.65; // balanced
  return 0.55; // aggressive — catches more AI, more false positives
}

export function simulateAnalysis(
  input: AnalysisInput,
  sensitivity: "low" | "medium" | "high",
): Promise<AnalysisResult> {
  return new Promise((resolve) => {
    const threshold = getThreshold(sensitivity);

    // Raw ensemble AI score — tight distribution centered near a bias point
    // "True AI" files cluster around 0.82, "True Real" cluster near 0.18
    // We simulate the distribution by picking a base class, then adding tight noise
    const trueClass: Verdict = Math.random() < 0.5 ? "ai" : "real";
    const baseProbability =
      trueClass === "ai"
        ? 0.78 + Math.random() * 0.18 // AI files: score range 0.78–0.96
        : 0.04 + Math.random() * 0.22; // Real files: score range 0.04–0.26

    // Apply tight Gaussian-like noise (average of 3 rolls)
    const noise =
      ((Math.random() + Math.random() + Math.random()) / 3 - 0.5) * 0.08;
    const ensembleScore = Math.max(0, Math.min(1, baseProbability + noise));

    // Verdict is determined strictly by the threshold
    const verdict: Verdict = ensembleScore >= threshold ? "ai" : "real";

    // Derive probabilities that are strongly separated and consistent with verdict
    let aiProb: number;
    let realProb: number;

    if (verdict === "ai") {
      aiProb = tightRandom(82, 99);
      realProb = Math.max(1, 100 - aiProb - tightRandom(0, 4));
    } else {
      realProb = tightRandom(88, 99);
      aiProb = Math.max(1, 100 - realProb - tightRandom(0, 4));
    }

    const confidence =
      verdict === "ai" ? tightRandom(88, 99) : tightRandom(90, 99);

    const result: AnalysisResult = {
      id: generateId(),
      userId: "current-user",
      mediaType: input.mediaType,
      verdict,
      realProbability: realProb,
      aiProbability: aiProb,
      confidenceScore: confidence,
      evidenceList:
        input.mediaType === "image"
          ? generateImageEvidence(verdict)
          : generateVideoEvidence(verdict),
      suspiciousZones: generateSuspiciousZones(verdict),
      videoTimeline:
        input.mediaType === "video" ? generateVideoTimeline(verdict) : [],
      thumbnailUrl: input.fileUrl,
      timestamp: Date.now(),
      fileName: input.fileName,
      riskLevel: getRiskLevel(aiProb),
    };

    setTimeout(() => resolve(result), 100);
  });
}

export function useAnalysis() {
  const {
    currentAnalysis,
    setCurrentAnalysis,
    history,
    addToHistory,
    clearHistory: storeClearHistory,
    settings,
    updateSettings: storeUpdateSettings,
    isAnalyzing,
    setIsAnalyzing,
    analysisProgress,
    setAnalysisProgress,
    currentFile,
    setCurrentFile,
  } = useAppStore();

  async function analyzeMedia(input: AnalysisInput): Promise<AnalysisResult> {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate multi-stage analysis progress
    const stages = [
      { label: "Initializing CNN classifier...", progress: 12 },
      { label: "Running Vision Transformer...", progress: 28 },
      { label: "Forensic deepfake analysis...", progress: 45 },
      { label: "Scanning metadata signatures...", progress: 58 },
      { label: "Frame consistency check...", progress: 72 },
      { label: "Audio-video sync model...", progress: 85 },
      { label: "Computing weighted ensemble...", progress: 94 },
      { label: "Finalizing verdict...", progress: 100 },
    ];

    for (const stage of stages) {
      await new Promise((r) => setTimeout(r, 220 + Math.random() * 150));
      setAnalysisProgress(stage.progress);
    }

    const result = await simulateAnalysis(input, settings.sensitivity);
    setCurrentAnalysis(result);
    addToHistory(result);
    setIsAnalyzing(false);
    return result;
  }

  function getHistory(): AnalysisResult[] {
    return history;
  }

  function clearHistory(): void {
    storeClearHistory();
  }

  function getSettings(): UserSettings {
    return settings;
  }

  function updateSettings(partial: Partial<UserSettings>): void {
    storeUpdateSettings(partial);
  }

  return {
    currentAnalysis,
    history,
    isAnalyzing,
    analysisProgress,
    currentFile,
    setCurrentFile,
    analyzeMedia,
    getHistory,
    clearHistory,
    getSettings,
    updateSettings,
  };
}
