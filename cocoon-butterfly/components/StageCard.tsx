"use client";

import Link from "next/link";
import { Stage } from "@/lib/stages";

interface StageCardProps {
  stage: Stage;
  isCompleted: boolean;
  isUnlocked: boolean;
  isActive?: boolean;
  isNew?: boolean; // just-unlocked animation
}

export default function StageCard({
  stage,
  isCompleted,
  isUnlocked,
  isActive = false,
  isNew = false,
}: StageCardProps) {
  const isLocked = !isUnlocked && !isCompleted;

  const cardContent = (
    <div
      className={`
        relative rounded-xl border transition-all duration-500 overflow-hidden
        ${compact_padding}
        ${isCompleted
          ? "border-gold/40 bg-gradient-to-br from-navy-500/80 to-emerald/10 shadow-gold"
          : isActive
          ? "border-emerald/60 bg-gradient-to-br from-navy-500/80 to-emerald/15 shadow-emerald"
          : isUnlocked
          ? "border-white/15 bg-navy-500/60 hover:border-white/30 hover:bg-navy-400/60 hover:shadow-glass-hover"
          : "border-white/5 bg-navy-600/40 opacity-50"
        }
        ${isNew ? "animate-unlock" : ""}
        ${!isLocked ? "cursor-pointer group" : "cursor-not-allowed"}
        shadow-glass
      `}
    >
      {/* Completed glow overlay */}
      {isCompleted && (
        <div className="absolute inset-0 pointer-events-none rounded-xl animate-glow-pulse"
          style={{
            background: "radial-gradient(ellipse at top left, rgba(212,175,55,0.08) 0%, transparent 70%)",
          }}
        />
      )}

      {/* Lock overlay */}
      {isLocked && (
        <div className="absolute inset-0 rounded-xl backdrop-blur-[1px] bg-navy-600/20 z-10 flex items-center justify-center">
          <svg className="w-5 h-5 text-white/20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 1C8.676 1 6 3.676 6 7v1H4v15h16V8h-2V7c0-3.324-2.676-6-6-6zm0 2c2.276 0 4 1.724 4 4v1H8V7c0-2.276 1.724-4 4-4zm0 9a2 2 0 110 4 2 2 0 010-4z"/>
          </svg>
        </div>
      )}

      <div className="relative z-20 flex items-start gap-3">
        {/* Stage number + symbol */}
        <div className={`
          flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg
          transition-all duration-300
          ${isCompleted
            ? "bg-gold/20 text-gold"
            : isActive
            ? "bg-emerald/20 text-emerald-300"
            : isUnlocked
            ? "bg-white/5 text-white/40 group-hover:bg-white/10 group-hover:text-white/60"
            : "bg-white/5 text-white/20"
          }
        `}>
          {isCompleted ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <span className="font-serif text-base">{stage.symbol}</span>
          )}
        </div>

        {/* Text content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={`text-xs tracking-widest uppercase font-medium
              ${isCompleted ? "text-gold/60" : "text-white/30"}`}>
              Stage {stage.id}
            </span>
          </div>
          <h3 className={`font-serif text-base font-medium leading-snug
            ${isCompleted
              ? "text-gold"
              : isUnlocked
              ? "text-white group-hover:text-white"
              : "text-white/30"
            }`}>
            {stage.title}
          </h3>
          <p className={`text-xs mt-1 leading-relaxed line-clamp-2
            ${isCompleted ? "text-white/40" : isUnlocked ? "text-white/35 group-hover:text-white/50" : "text-white/15"}`}>
            {stage.subtitle}
          </p>
        </div>

        {/* Arrow indicator */}
        {isUnlocked && !isLocked && (
          <div className={`flex-shrink-0 self-center transition-all duration-300
            ${isCompleted ? "text-gold/40" : "text-white/20 group-hover:text-white/40 group-hover:translate-x-0.5"}`}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );

  if (isLocked) {
    return cardContent;
  }

  return (
    <Link href={`/stage/${stage.id}`} className="block">
      {cardContent}
    </Link>
  );
}

const compact_padding = "p-4";
