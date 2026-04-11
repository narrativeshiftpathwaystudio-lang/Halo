"use client";

import { TOTAL_STAGES } from "@/lib/stages";

interface ProgressBarProps {
  completedCount: number;
  currentStage?: number;
  showLabel?: boolean;
  compact?: boolean;
}

export default function ProgressBar({
  completedCount,
  currentStage,
  showLabel = true,
  compact = false,
}: ProgressBarProps) {
  const percentage = Math.round((completedCount / TOTAL_STAGES) * 100);

  return (
    <div className={compact ? "w-full" : "w-full space-y-2"}>
      {showLabel && !compact && (
        <div className="flex justify-between items-center text-sm">
          <span className="text-white/50 tracking-widest uppercase text-xs font-medium">
            Journey Progress
          </span>
          <span className="text-gold font-medium">
            {completedCount} / {TOTAL_STAGES} Stages
          </span>
        </div>
      )}

      {/* Stage pips */}
      <div className="flex gap-1.5 items-center">
        {Array.from({ length: TOTAL_STAGES }, (_, i) => {
          const stageNum = i + 1;
          const isCompleted = stageNum <= completedCount;
          const isCurrent = stageNum === currentStage && !isCompleted;

          // Phase breaks
          const isPhaseBreak = stageNum === 4 || stageNum === 7;

          return (
            <div key={stageNum} className="flex items-center gap-1.5">
              {isPhaseBreak && (
                <div className="w-px h-4 bg-white/15 mx-0.5" />
              )}
              <div
                className={`
                  relative transition-all duration-500
                  ${compact ? "w-4 h-4 rounded-sm" : "w-6 h-6 rounded"}
                  ${
                    isCompleted
                      ? "bg-gold/90 shadow-gold-sm"
                      : isCurrent
                      ? "bg-emerald/60 ring-1 ring-emerald animate-pulse"
                      : "bg-white/10"
                  }
                `}
                title={`Stage ${stageNum}`}
              >
                {isCompleted && (
                  <svg
                    className="absolute inset-0 m-auto w-3 h-3 text-navy"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
                {isCurrent && (
                  <div className="absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Percentage bar */}
      {!compact && (
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${percentage}%`,
              background:
                "linear-gradient(90deg, #1F7A6C 0%, #D4AF37 100%)",
              boxShadow: percentage > 0 ? "0 0 8px rgba(212,175,55,0.4)" : "none",
            }}
          />
        </div>
      )}
    </div>
  );
}
