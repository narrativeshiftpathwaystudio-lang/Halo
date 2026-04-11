"use client";

import { stages, phases } from "@/lib/stages";

interface TransformationTimelineProps {
  completedStages: number[];
  journalEntries: Record<number, string>;
}

export default function TransformationTimeline({
  completedStages,
  journalEntries,
}: TransformationTimelineProps) {
  const completedStageData = stages.filter((s) =>
    completedStages.includes(s.id)
  );

  if (completedStageData.length === 0) {
    return (
      <div className="text-center py-12 text-white/30 text-sm">
        Complete your first stage to begin your timeline.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {phases.map((phase) => {
        const phaseStages = completedStageData.filter(
          (s) => s.phase === phase.id
        );
        if (phaseStages.length === 0) return null;

        return (
          <div key={phase.id}>
            {/* Phase header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs tracking-widest uppercase text-white/40 font-medium px-2">
                Phase {phase.id}: {phase.name}
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Stages in this phase */}
            <div className="space-y-3 ml-2">
              {phaseStages.map((stage, idx) => {
                const entry = journalEntries[stage.id];
                const preview = entry
                  ? entry.slice(0, 120) + (entry.length > 120 ? "..." : "")
                  : null;

                return (
                  <div
                    key={stage.id}
                    className="relative pl-6"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    {/* Timeline line */}
                    {idx < phaseStages.length - 1 && (
                      <div className="absolute left-[9px] top-6 bottom-0 w-px bg-gold/20" />
                    )}

                    {/* Dot */}
                    <div className="absolute left-0 top-1.5 w-[18px] h-[18px] rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    </div>

                    {/* Content */}
                    <div className="bg-white/3 rounded-lg p-3 border border-white/5">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-gold/60 text-xs tracking-widest uppercase font-medium">
                          Stage {stage.id}
                        </span>
                        <span className="text-white/20 text-xs">·</span>
                        <span className="text-white/40 text-xs font-serif">
                          {stage.title}
                        </span>
                      </div>
                      {preview ? (
                        <p className="text-white/50 text-xs leading-relaxed italic">
                          &ldquo;{preview}&rdquo;
                        </p>
                      ) : (
                        <p className="text-white/25 text-xs italic">
                          No journal entry recorded.
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
