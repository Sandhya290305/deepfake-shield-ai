import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AnalysisResult, AppUser, UserSettings } from "./types";

interface AppState {
  // Current analysis being processed or viewed
  currentAnalysis: AnalysisResult | null;
  setCurrentAnalysis: (result: AnalysisResult | null) => void;

  // Analysis history
  history: AnalysisResult[];
  addToHistory: (result: AnalysisResult) => void;
  clearHistory: () => void;

  // User settings
  settings: UserSettings;
  updateSettings: (settings: Partial<UserSettings>) => void;

  // User state
  user: AppUser | null;
  setUser: (user: AppUser | null) => void;

  // UI state
  isAnalyzing: boolean;
  setIsAnalyzing: (value: boolean) => void;

  analysisProgress: number;
  setAnalysisProgress: (value: number) => void;

  currentFile: File | null;
  setCurrentFile: (file: File | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentAnalysis: null,
      setCurrentAnalysis: (result) => set({ currentAnalysis: result }),

      history: [],
      addToHistory: (result) =>
        set((state) => ({
          history: [result, ...state.history].slice(0, 50),
        })),
      clearHistory: () => set({ history: [] }),

      settings: {
        sensitivity: "medium",
        showSuspiciousZones: true,
        autoAnalyze: false,
        notificationsEnabled: true,
      },
      updateSettings: (partial) =>
        set((state) => ({
          settings: { ...state.settings, ...partial },
        })),

      user: null,
      setUser: (user) => set({ user }),

      isAnalyzing: false,
      setIsAnalyzing: (value) => set({ isAnalyzing: value }),

      analysisProgress: 0,
      setAnalysisProgress: (value) => set({ analysisProgress: value }),

      currentFile: null,
      setCurrentFile: (file) => set({ currentFile: file }),
    }),
    {
      name: "deepfake-shield-store",
      partialize: (state) => ({
        history: state.history,
        settings: state.settings,
        user: state.user,
      }),
    },
  ),
);
