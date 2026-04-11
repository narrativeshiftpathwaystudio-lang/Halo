"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Particles from "@/components/Particles";
import ProgressBar from "@/components/ProgressBar";
import { useProgress } from "@/lib/useProgress";
import { getStageById, stages, TOTAL_STAGES } from "@/lib/stages";

export default function StagePage() {
  const router = useRouter();
  const params = useParams();
  const stageId = parseInt(params.id as string, 10);

  const {
    progress,
    hydrated,
    isCompleted,
    isUnlocked,
    getJournalEntry,
    updateJournal,
    completeStage,
    completionPercentage,
  } = useProgress();

  const [mounted, setMounted] = useState(false);
  const [journalText, setJournalText] = useState("");
  const [isCompleting, setIsCompleting] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const stage = getStageById(stageId);
  const stageCompleted = isCompleted(stageId);
  const stageUnlocked = isUnlocked(stageId);
  const isRebirth = stageId === 9;
  const isLastStage = stageId === TOTAL_STAGES;

  const prevStage = stageId > 1 ? getStageById(stageId - 1) : null;
  const nextStage = stageId < TOTAL_STAGES ? getStageById(stageId + 1) : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Load journal entry from storage
  useEffect(() => {
    if (hydrated && stageId) {
      const saved = getJournalEntry(stageId);
      setJournalText(saved);
      setWordCount(saved.trim() ? saved.trim().split(/\s+/).length : 0);
    }
  }, [hydrated, stageId, getJournalEntry]);

  // Redirect if locked
  useEffect(() => {
    if (hydrated && !stageUnlocked && !stageCompleted) {
      router.push("/dashboard");
    }
  }, [hydrated, stageUnlocked, stageCompleted, router]);

  const handleJournalChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const text = e.target.value;
      setJournalText(text);
      updateJournal(stageId, text);
      setWordCount(text.trim() ? text.trim().split(/\s+/).length : 0);
    },
    [stageId, updateJournal]
  );

  const handleComplete = async () => {
    if (isCompleting || stageCompleted) return;

    setIsCompleting(true);

    // Brief dramatic pause
    await new Promise((r) => setTimeout(r, 400));
    completeStage(stageId);
    setJustCompleted(true);
    setIsCompleting(false);

    // After animation, navigate
    await new Promise((r) => setTimeout(r, isRebirth ? 2000 : 1200));

    if (isRebirth) {
      router.push("/dashboard");
    } else {
      router.push("/dashboard");
    }
  };

  // Guard: invalid stage
  if (!stage) {
    return (
      <div className="min-h-screen bg-journey flex flex-col items-center justify-center gap-4">
        <p className="text-white/60">Stage not found.</p>
        <Link href="/dashboard" className="btn-ghost px-6 py-2 rounded-lg text-sm">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-journey flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
      </div>
    );
  }

  const canComplete = journalText.trim().length >= 20;
  const phaseBadgeClass =
    stage.phase === 1
      ? "phase-badge-1"
      : stage.phase === 2
      ? "phase-badge-2"
      : "phase-badge-3";

  return (
    <div className="relative min-h-screen bg-stage-hero">
      <Particles />

      {/* Ambient top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-80 pointer-events-none z-[1]"
        aria-hidden="true"
        style={{
          background: `radial-gradient(ellipse at 50% 0%,
            ${stage.phase === 1
              ? "rgba(31,122,108,0.12)"
              : stage.phase === 2
              ? "rgba(212,175,55,0.10)"
              : "rgba(160,130,220,0.10)"
            } 0%, transparent 70%)`,
        }}
      />

      {/* ── Completion Overlay (just-completed state) ── */}
      {justCompleted && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center
            transition-all duration-700 ${justCompleted ? "opacity-100" : "opacity-0"}`}
          style={{
            background: isRebirth
              ? "radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, rgba(11,31,58,0.97) 60%)"
              : "radial-gradient(ellipse at center, rgba(31,122,108,0.15) 0%, rgba(11,31,58,0.97) 60%)",
          }}
        >
          <div className="text-center space-y-4 animate-butterfly">
            {isRebirth ? (
              <>
                <div className="text-6xl mb-4">⟡</div>
                <h2 className="font-serif text-3xl text-gold-gradient">
                  Rebirth Complete
                </h2>
                <p className="text-white/50 text-base max-w-sm mx-auto">
                  You have completed your transformation.
                </p>
              </>
            ) : (
              <>
                <div className="text-5xl mb-2">✦</div>
                <h2 className="font-serif text-2xl text-white/90">
                  Stage {stageId} Complete
                </h2>
                <p className="text-white/40 text-sm">
                  {nextStage ? `Unlocking Stage ${nextStage.id}: ${nextStage.title}` : "Journey complete"}
                </p>
              </>
            )}
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-8 pb-16">

        {/* ── Top Navigation ─────────────────────────────── */}
        <nav
          className={`
            flex items-center justify-between mb-8
            transition-all duration-500
            ${mounted ? "opacity-100" : "opacity-0"}
          `}
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-white/30 hover:text-white/60 text-xs tracking-widest uppercase font-medium transition-colors"
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Dashboard
          </Link>

          <div className="flex items-center gap-4">
            {/* Stage nav arrows */}
            <div className="flex items-center gap-1">
              {prevStage && isCompleted(prevStage.id) && (
                <Link
                  href={`/stage/${prevStage.id}`}
                  className="w-8 h-8 rounded-lg glass-light flex items-center justify-center text-white/40 hover:text-white/70 transition-all"
                  title={`Stage ${prevStage.id}: ${prevStage.title}`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </Link>
              )}
              {nextStage && (isCompleted(stageId) || stageCompleted) && isUnlocked(nextStage.id) && (
                <Link
                  href={`/stage/${nextStage.id}`}
                  className="w-8 h-8 rounded-lg glass-light flex items-center justify-center text-white/40 hover:text-white/70 transition-all"
                  title={`Stage ${nextStage.id}: ${nextStage.title}`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
            </div>

            <span className="text-white/25 text-xs">
              {stageId} of {TOTAL_STAGES}
            </span>
          </div>
        </nav>

        {/* ── Stage Header ───────────────────────────────── */}
        <header
          className={`
            mb-8 transition-all duration-700 delay-100
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          {/* Phase + status badges */}
          <div className="flex items-center gap-2 flex-wrap mb-4">
            <span className={`phase-badge ${phaseBadgeClass}`}>
              Phase {stage.phase}: {stage.phaseName}
            </span>
            {stageCompleted && (
              <span className="phase-badge bg-gold/10 border border-gold/30 text-gold/80">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Completed
              </span>
            )}
          </div>

          {/* Stage number */}
          <p className="text-white/30 text-sm tracking-widest uppercase font-medium mb-2">
            Stage {stageId}
          </p>

          {/* Title */}
          <h1
            className={`font-serif text-4xl sm:text-5xl font-light leading-tight mb-3
              ${stageCompleted ? "text-gold" : "text-white"}`}
          >
            {stage.title}
          </h1>

          {/* Subtitle */}
          <p className="font-serif text-lg text-white/45 italic font-light">
            {stage.subtitle}
          </p>

          {/* Decorative symbol */}
          <div className="mt-4 flex items-center gap-3">
            <div className="divider-subtle flex-1" />
            <span
              className={`text-xl ${stageCompleted ? "text-gold/60" : "text-white/20"}`}
            >
              {stage.symbol}
            </span>
            <div className="divider-subtle flex-1" />
          </div>
        </header>

        {/* ── Description ────────────────────────────────── */}
        <section
          className={`
            mb-8 transition-all duration-700 delay-200
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          <p className="text-white/60 text-base leading-relaxed">
            {stage.description}
          </p>
        </section>

        {/* ── Reflection Prompts ─────────────────────────── */}
        <section
          className={`
            mb-8 transition-all duration-700 delay-300
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          <h2 className="text-xs tracking-widest uppercase font-medium text-white/30 mb-4 flex items-center gap-3">
            <span>Reflection Prompts</span>
            <span className="flex-1 divider-subtle" />
          </h2>

          <div className="space-y-4">
            {stage.prompts.map((prompt, idx) => (
              <div
                key={idx}
                className="glass-light rounded-xl p-4 flex gap-3"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium mt-0.5
                    ${stage.phase === 1
                      ? "bg-emerald/15 text-emerald-300/70"
                      : stage.phase === 2
                      ? "bg-gold/15 text-gold/70"
                      : "bg-purple-500/15 text-purple-300/70"
                    }`}
                >
                  {idx + 1}
                </div>
                <p className="text-white/65 text-sm leading-relaxed">{prompt}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Journal Input ──────────────────────────────── */}
        <section
          className={`
            mb-8 transition-all duration-700 delay-[400ms]
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs tracking-widest uppercase font-medium text-white/30">
              Your Reflection
            </h2>
            <span className="text-xs text-white/20">
              {wordCount} {wordCount === 1 ? "word" : "words"}
            </span>
          </div>

          <textarea
            className="journal-textarea w-full rounded-xl p-4 text-sm min-h-[240px] sm:min-h-[280px]"
            placeholder="Write freely here. There is no right or wrong way to respond — only your truth matters. Let yourself be honest, messy, and real..."
            value={journalText}
            onChange={handleJournalChange}
            readOnly={stageCompleted && !stageUnlocked}
            spellCheck={false}
          />

          {!canComplete && journalText.length > 0 && journalText.length < 20 && (
            <p className="text-white/25 text-xs mt-2 italic">
              Continue writing to unlock completion...
            </p>
          )}

          {!canComplete && journalText.length === 0 && (
            <p className="text-white/20 text-xs mt-2 italic">
              Engage with the prompts above to complete this stage.
            </p>
          )}
        </section>

        {/* ── Progress Bar ───────────────────────────────── */}
        <div
          className={`
            mb-6 transition-all duration-700 delay-500
            ${mounted ? "opacity-100" : "opacity-0"}
          `}
        >
          <ProgressBar
            completedCount={progress.completedStages.length}
            currentStage={stageId}
            compact
            showLabel={false}
          />
        </div>

        {/* ── Action Buttons ─────────────────────────────── */}
        <div
          className={`
            flex flex-col sm:flex-row gap-3 transition-all duration-700 delay-[550ms]
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          {stageCompleted ? (
            // Already completed state
            <div className="flex-1 flex items-center justify-center gap-3 py-3 rounded-xl border border-gold/20 bg-gold/5">
              <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gold/80 text-sm font-medium">Stage Completed</span>
            </div>
          ) : (
            // Complete button
            <button
              onClick={handleComplete}
              disabled={!canComplete || isCompleting}
              className={`flex-1 btn-gold py-4 rounded-xl text-sm font-semibold tracking-wide uppercase flex items-center justify-center gap-2
                ${!canComplete ? "opacity-40 cursor-not-allowed" : ""}`}
            >
              {isCompleting ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-navy/30 border-t-navy animate-spin" />
                  <span>
                    {isRebirth ? "Completing Transformation..." : "Completing Stage..."}
                  </span>
                </>
              ) : (
                <>
                  <span>
                    {isRebirth ? "Complete My Transformation" : `Complete Stage ${stageId}`}
                  </span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          )}

          <Link
            href="/dashboard"
            className="btn-ghost py-4 px-6 rounded-xl text-sm font-medium text-center flex items-center justify-center"
          >
            Dashboard
          </Link>
        </div>

        {/* Next stage preview */}
        {stageCompleted && nextStage && isUnlocked(nextStage.id) && (
          <div
            className={`mt-6 transition-all duration-700 delay-[600ms]
              ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="divider-subtle mb-6" />
            <p className="text-white/25 text-xs tracking-widest uppercase text-center mb-4">
              Next Stage
            </p>
            <Link
              href={`/stage/${nextStage.id}`}
              className="glass rounded-xl p-4 flex items-center gap-4 hover:border-white/20 transition-all group block border border-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald/10 border border-emerald/20 flex items-center justify-center text-emerald-300/60 font-serif text-base flex-shrink-0">
                {nextStage.symbol}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-white/30 text-xs tracking-widest uppercase mb-0.5">
                  Stage {nextStage.id}
                </p>
                <p className="text-white/70 font-serif text-base group-hover:text-white transition-colors">
                  {nextStage.title}
                </p>
              </div>
              <svg
                className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-0.5 transition-all flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
