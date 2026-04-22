import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface EvidenceItem {
    name: string;
    description: string;
    severity: string;
}
export interface AnalysisInput {
    thumbnailUrl: string;
    fileName: string;
    mediaType: MediaType;
}
export interface VideoTimestampEvent {
    name: string;
    description: string;
    timestampSeconds: number;
}
export interface UserSettings {
    userId: Principal;
    sensitivity: Sensitivity;
}
export interface SuspiciousZone {
    x: number;
    y: number;
    height: number;
    name: string;
    width: number;
}
export interface AnalysisResult {
    id: bigint;
    thumbnailUrl: string;
    realProbability: number;
    userId: Principal;
    aiProbability: number;
    verdict: Verdict;
    confidenceScore: number;
    videoTimeline: Array<VideoTimestampEvent>;
    suspiciousZones: Array<SuspiciousZone>;
    timestamp: bigint;
    mediaType: MediaType;
    evidenceList: Array<EvidenceItem>;
}
export enum MediaType {
    video = "video",
    image = "image"
}
export enum Sensitivity {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum Verdict {
    ai = "ai",
    real = "real"
}
export interface backendInterface {
    analyzeMedia(input: AnalysisInput): Promise<AnalysisResult>;
    clearHistory(): Promise<void>;
    getHistory(): Promise<Array<AnalysisResult>>;
    getSettings(): Promise<UserSettings>;
    updateSettings(sensitivity: Sensitivity): Promise<void>;
}
