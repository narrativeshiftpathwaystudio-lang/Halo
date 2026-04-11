"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Particles from "@/components/Particles";
import ProgressBar from "@/components/ProgressBar";
import StageCard from "@/components/StageCard";
import TransformationTimeline from "@/components/TransformationTimeline";
import { useProgress } from "@/lib/useProgress";
import { stages, phases, getStagesForPhase } from "@/lib/stages";

type ViewMode = "journey" | "timeline";

export default function DashboardPage() {
  const router = useRouter();
  const {
    progress,
    hydrated,
    isCompleted,
    isUnlocked,
    completionPercentage,
    isJourneyComplete,
    resetProgress,
  } = useProgress();

  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("journey");
  const [newlyUnlocked, setNewlyUnlocked] = useState<number | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Track newly unlocked stage for animation
  useEffect(() => {
    if (!hydrated) return;
    const nextStage = progress.currentStage;
    if (nextStage > 1 && !isCompleted(nextStage)) {
      setNewlyUnlocked(nextStage);
      const timer = setTimeout(() => setNewlyUnlocked(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [progress.currentStage, hydrated, isCompleted]);

  const handleReset = () => {
    resetProgress();
    setShowResetConfirm(false);
    router.push("/");
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-journey flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
      </div>
    );
  }

  const activeStage = stages.find((s) => !isCompleted(s.id) && isUnlocked(s.id));

  return (
    <div className="relative min-h-screen bg-journey">
      <Particles />

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
          style={{
            background: "radial-gradient(ellipse, rgba(31,122,108,0.08) 0%, transparent 70%)",
          }}
        />
        {isJourneyComplete && (
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 60%)",
            }}
          />
        )}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-16">

        {/* ── Header ─────────────────────────────────────── */}
        <header
          className={`
            mb-10 transition-all duration-700
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
          `}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-white/30 hover:text-white/60 text-xs tracking-widest uppercase font-medium transition-colors mb-4"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Home
              </Link>
              <h1 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-tight">
                Your Journey
              </h1>
              <p className="text-white/40 text-sm mt-1">
                {isJourneyComplete
                  ? "You have completed all 9 stages of transformation."
                  : activeStage
                  ? `Currently in: Stage ${activeStage.id} — ${activeStage.title}`
                  : "Begin with Stage 1 below."}
              </p>
            </div>

            {/* View toggle */}
            <div className="flex-shrink-0 glass rounded-lg p-1 flex gap-1">
              <button
                onClick={() => setViewMode("journey")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all
                  ${viewMode === "journey" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"}`}
              >
                Journey
              </button>
              <button
                onClick={() => setViewMode("timeline")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all
                  ${viewMode === "timeline" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"}`}
              >
                Timeline
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-6">
            <ProgressBar
              completedCount={progress.completedStages.length}
              currentStage={activeStage?.id}
            />
          </div>
        </header>

        {/* ── Journey Complete Banner ─────────────────────── */}
        {isJourneyComplete && (
          <div
            className={`
              mb-8 rounded-2xl p-6 text-center relative overflow-hidden
              border border-gold/30 stage-glow-complete rebirth-entrance
            `}
            style={{
              background: "linear-gradient(135deg, rgba(11,31,58,0.9) 0%, rgba(31,122,108,0.15) 50%, rgba(212,175,55,0.08) 100%)",
            }}
          >
            {/* Radiating rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-32 h-32 rounded-full border border-gold/15 completion-ring" style={{ animationDelay: "0s" }} />
              <div className="w-32 h-32 rounded-full border border-gold/10 completion-ring absolute" style={{ animationDelay: "0.7s" }} />
              <div className="w-32 h-32 rounded-full border border-gold/05 completion-ring absolute" style={{ animationDelay: "1.4s" }} />
            </div>

            <div className="relative z-10">
              <div className="text-3xl mb-3">⟡</div>
              <h2 className="font-serif text-2xl text-gold-gradient mb-2">
                Transformation Complete
              </h2>
              <p className="text-white/50 text-sm max-w-sm mx-auto">
                You have walked all nine stages with courage and honesty.
                You are not who you were when you began.
              </p>
            </div>
          </div>
        )}

        {/* ── Timeline View ──────────────────────────────── */}
        {viewMode === "timeline" && (
          <div
            className={`
              glass rounded-2xl p-6 mb-8
              transition-all duration-500
              ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            <h2 className="font-serif text-xl text-white/70 mb-6 flex items-center gap-3">
              <span>Transformation Timeline</span>
              <span className="text-white/20 font-sans text-sm font-normal">
                {progress.completedStages.length} of 9 stages recorded
              </span>
            </h2>
            <TransformationTimeline
              completedStages={progress.completedStages}
              journalEntries={progress.journalEntries}
            />
          </div>
        )}

        {/* ── Phase Sections ─────────────────────────────── */}
        {viewMode === "journey" && (
          <div className="space-y-8">
            {phases.map((phase, phaseIdx) => {
              const phaseStages = getStagesForPhase(phase.id);
              const phaseCompleted = phaseStages.filter((s) => isCompleted(s.id)).length;
              const phaseTotal = phaseStages.length;
              const isPhaseComplete = phaseCompleted === phaseTotal;
              const isPhaseActive = !isPhaseComplete && phaseStages.some((s) => isUnlocked(s.id));

              return (
                <div
                  key={phase.id}
                  className={`
                    transition-all duration-700
                    ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
                  `}
                  style={{ transitionDelay: `${phaseIdx * 150}ms` }}
                >
                  {/* Phase header */}
                  <div className="flex items-center gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-0.5">
                        <span
                          className={`phase-badge ${
                            phase.id === 1
                              ? "phase-badge-1"
                              : phase.id === 2
                              ? "phase-badge-2"
                              : "phase-badge-3"
                          }`}
                        >
                          Phase {phase.id}
                        </span>
                        {isPhaseComplete && (
                          <span className="text-gold text-xs flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            Complete
                          </span>
                        )}
                      </div>
                      <h2 className={`font-serif text-xl font-medium
                        ${isPhaseComplete ? "text-gold" : isPhaseActive ? "text-white" : "text-white/30"}`}>
                        {phase.name}
                      </h2>
                      <p className={`text-xs italic mt-0.5
                        ${isPhaseActive || isPhaseComplete ? "text-white/35" : "text-white/15"}`}>
                        {phase.tagline}
                      </p>
                    </div>
                    <div className="flex-1 divider-subtle ml-2" />
                    <span className={`text-xs flex-shrink-0
                      ${isPhaseComplete ? "text-gold/60" : "text-white/25"}`}>
                      {phaseCompleted}/{phaseTotal}
                    </span>
                  </div>

                  {/* Stage cards */}
                  <div className="grid gap-3 sm:grid-cols-1">
                    {phaseStages.map((stage) => (
                      <StageCard
                        key={stage.id}
                        stage={stage}
                        isCompleted={isCompleted(stage.id)}
                        isUnlocked={isUnlocked(stage.id)}
                        isActive={activeStage?.id === stage.id}
                        isNew={newlyUnlocked === stage.id}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Footer Actions ─────────────────────────────── */}
        <div className="mt-12 flex justify-center">
          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="text-white/20 hover:text-white/40 text-xs tracking-widest uppercase font-medium transition-colors"
            >
              Reset Journey
            </button>
          ) : (
            <div className="glass rounded-xl p-4 flex flex-col items-center gap-3 text-center">
              <p className="text-white/60 text-sm">
                This will erase all progress and journal entries.
                <br />
                <span className="text-white/40 text-xs">This cannot be undone.</span>
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="btn-ghost px-4 py-2 rounded-lg text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-red-300 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors"
                >
                  Yes, Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
