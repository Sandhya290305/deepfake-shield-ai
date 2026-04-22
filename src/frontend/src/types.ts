export type MediaType = "image" | "video";
export type Verdict = "real" | "ai";
export type Sensitivity = "low" | "medium" | "high";

export interface EvidenceItem {
  id: string;
  label: string;
  description: string;
  severity: "low" | "medium" | "high";
  detected: boolean;
}

export interface SuspiciousZone {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage
  height: number; // percentage
  label: string;
}

export interface VideoTimestampEvent {
  timestamp: string; // e.g. "00:03"
  timestampSeconds: number;
  label: string;
  severity: "low" | "medium" | "high";
}

export interface AnalysisResult {
  id: string;
  userId: string;
  mediaType: MediaType;
  verdict: Verdict;
  realProbability: number; // 0-100
  aiProbability: number; // 0-100
  confidenceScore: number; // 0-100
  evidenceList: EvidenceItem[];
  suspiciousZones: SuspiciousZone[];
  videoTimeline: VideoTimestampEvent[];
  thumbnailUrl: string;
  timestamp: number;
  fileName: string;
  riskLevel: "none" | "low" | "medium" | "high" | "critical";
}

export interface AnalysisInput {
  fileUrl: string;
  fileName: string;
  mediaType: MediaType;
}

export interface UserSettings {
  sensitivity: Sensitivity;
  showSuspiciousZones: boolean;
  autoAnalyze: boolean;
  notificationsEnabled: boolean;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  isAuthenticated: boolean;
}
