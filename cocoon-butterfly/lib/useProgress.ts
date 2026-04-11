"use client";

import { useState, useEffect, useCallback } from "react";
import { TOTAL_STAGES } from "./stages";

// ============================================================
// TYPES
// ============================================================

export interface JournalEntry {
  stageId: number;
  content: string;
  completedAt: string; // ISO timestamp
}

export interface ProgressState {
  currentStage: number;       // The highest unlocked stage (1–9)
  completedStages: number[];  // Array of completed stage IDs
  journalEntries: Record<number, string>; // stageId → journal text
  startedAt: string | null;   // ISO timestamp when journey began
  completedAt: string | null; // ISO timestamp when all stages done
}

const STORAGE_KEY = "cocoon_butterfly_progress";

const DEFAULT_STATE: ProgressState = {
  currentStage: 1,
  completedStages: [],
  journalEntries: {},
  startedAt: null,
  completedAt: null,
};

// ============================================================
// HOOK
// ============================================================

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as ProgressState;
        setProgress(parsed);
      }
    } catch (e) {
      console.error("Failed to load progress from localStorage", e);
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage whenever progress changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error("Failed to save progress to localStorage", e);
    }
  }, [progress, hydrated]);

  // ── Actions ────────────────────────────────────────────

  const beginJourney = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      startedAt: prev.startedAt ?? new Date().toISOString(),
    }));
  }, []);

  const updateJournal = useCallback((stageId: number, content: string) => {
    setProgress((prev) => ({
      ...prev,
      journalEntries: {
        ...prev.journalEntries,
        [stageId]: content,
      },
    }));
  }, []);

  const completeStage = useCallback((stageId: number) => {
    setProgress((prev) => {
      if (prev.completedStages.includes(stageId)) return prev;

      const completedStages = [...prev.completedStages, stageId];
      const nextStage = Math.min(stageId + 1, TOTAL_STAGES);
      const isFullyComplete = completedStages.length === TOTAL_STAGES;

      return {
        ...prev,
        completedStages,
        currentStage: isFullyComplete ? TOTAL_STAGES : nextStage,
        completedAt: isFullyComplete ? new Date().toISOString() : null,
        startedAt: prev.startedAt ?? new Date().toISOString(),
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
  }, []);

  // ── Derived helpers ────────────────────────────────────

  const isCompleted = useCallback(
    (stageId: number) => progress.completedStages.includes(stageId),
    [progress.completedStages]
  );

  const isUnlocked = useCallback(
    (stageId: number) => {
      if (stageId === 1) return true;
      return progress.completedStages.includes(stageId - 1);
    },
    [progress.completedStages]
  );

  const getJournalEntry = useCallback(
    (stageId: number) => progress.journalEntries[stageId] ?? "",
    [progress.journalEntries]
  );

  const completionPercentage = Math.round(
    (progress.completedStages.length / TOTAL_STAGES) * 100
  );

  const isJourneyComplete = progress.completedStages.length === TOTAL_STAGES;

  return {
    progress,
    hydrated,
    isCompleted,
    isUnlocked,
    getJournalEntry,
    completionPercentage,
    isJourneyComplete,
    beginJourney,
    updateJournal,
    completeStage,
    resetProgress,
  };
}
