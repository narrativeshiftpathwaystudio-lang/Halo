"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Particles from "@/components/Particles";
import { useProgress } from "@/lib/useProgress";

export default function LandingPage() {
  const router = useRouter();
  const { beginJourney, progress, hydrated } = useProgress();
  const [mounted, setMounted] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleBegin = () => {
    setIsNavigating(true);
    beginJourney();
    router.push("/dashboard");
  };

  // If already started, show a "Continue" button variant
  const hasStarted = hydrated && progress.completedStages.length > 0;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-journey">
      {/* Particle layer */}
      <Particles />

      {/* Ambient radial glows */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(31,122,108,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(212,175,55,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Main content */}
      <main
        className={`
          relative z-10 flex flex-col items-center justify-center
          text-center px-6 max-w-2xl mx-auto
          transition-all duration-1000
          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        `}
      >
        {/* Symbol */}
        <div
          className={`
            mb-8 transition-all duration-1000 delay-200
            ${mounted ? "opacity-100 scale-100" : "opacity-0 scale-90"}
          `}
        >
          <div className="relative inline-block">
            {/* Outer pulsing ring */}
            <div
              className="absolute inset-[-12px] rounded-full border border-gold/20 animate-pulse"
              style={{ animationDuration: "3s" }}
            />
            <div
              className="absolute inset-[-24px] rounded-full border border-gold/10 animate-pulse"
              style={{ animationDuration: "3s", animationDelay: "1s" }}
            />
            {/* Inner circle */}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(212,175,55,0.15) 0%, rgba(31,122,108,0.1) 100%)",
                border: "1px solid rgba(212,175,55,0.3)",
                boxShadow: "0 0 30px rgba(212,175,55,0.15), inset 0 0 20px rgba(212,175,55,0.05)",
              }}
            >
              {/* SVG butterfly */}
              <svg
                viewBox="0 0 64 64"
                className="w-10 h-10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Left wings */}
                <path
                  d="M32 32 C28 24 16 20 10 26 C6 30 8 38 14 40 C22 42 30 36 32 32Z"
                  fill="rgba(212,175,55,0.6)"
                  stroke="rgba(212,175,55,0.8)"
                  strokeWidth="0.5"
                />
                <path
                  d="M32 32 C26 36 18 44 12 42 C8 40 8 34 12 32 C18 30 28 32 32 32Z"
                  fill="rgba(212,175,55,0.4)"
                  stroke="rgba(212,175,55,0.6)"
                  strokeWidth="0.5"
                />
                {/* Right wings */}
                <path
                  d="M32 32 C36 24 48 20 54 26 C58 30 56 38 50 40 C42 42 34 36 32 32Z"
                  fill="rgba(212,175,55,0.6)"
                  stroke="rgba(212,175,55,0.8)"
                  strokeWidth="0.5"
                />
                <path
                  d="M32 32 C38 36 46 44 52 42 C56 40 56 34 52 32 C46 30 36 32 32 32Z"
                  fill="rgba(212,175,55,0.4)"
                  stroke="rgba(212,175,55,0.6)"
                  strokeWidth="0.5"
                />
                {/* Body */}
                <ellipse cx="32" cy="32" rx="1.5" ry="8" fill="rgba(212,175,55,0.9)" />
                {/* Antennae */}
                <path
                  d="M31 25 C29 20 26 17 25 15"
                  stroke="rgba(212,175,55,0.6)"
                  strokeWidth="0.75"
                  strokeLinecap="round"
                />
                <path
                  d="M33 25 C35 20 38 17 39 15"
                  stroke="rgba(212,175,55,0.6)"
                  strokeWidth="0.75"
                  strokeLinecap="round"
                />
                <circle cx="25" cy="14.5" r="1" fill="rgba(212,175,55,0.7)" />
                <circle cx="39" cy="14.5" r="1" fill="rgba(212,175,55,0.7)" />
              </svg>
            </div>
          </div>
        </div>

        {/* Eyebrow */}
        <div
          className={`
            mb-4 transition-all duration-700 delay-300
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          <span className="phase-badge-1 phase-badge">
            A Guided Transformation Journey
          </span>
        </div>

        {/* Main title */}
        <h1
          className={`
            font-serif text-5xl sm:text-6xl md:text-7xl font-light leading-none tracking-tight mb-4
            transition-all duration-700 delay-400
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          <span className="text-gold-gradient-animate">Cocoon</span>
          <span className="text-white/80"> to </span>
          <span className="text-gold-gradient-animate">Butterfly</span>
        </h1>

        {/* Subtitle */}
        <p
          className={`
            font-serif text-xl sm:text-2xl text-white/50 italic mb-3 font-light
            transition-all duration-700 delay-500
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          The 9 Stages of Transformation
        </p>

        {/* Divider */}
        <div
          className={`
            w-24 divider-gold my-6
            transition-all duration-700 delay-600
            ${mounted ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}
          `}
        />

        {/* Description */}
        <p
          className={`
            text-white/45 text-base sm:text-lg leading-relaxed max-w-md mb-10
            transition-all duration-700 delay-700
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          A self-guided inner journey through nine sacred stages — from
          recognizing what must change, to the full emergence of who you are
          becoming.
        </p>

        {/* CTA Button */}
        <div
          className={`
            transition-all duration-700 delay-[800ms]
            ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          <button
            onClick={handleBegin}
            disabled={isNavigating}
            className="btn-gold px-10 py-4 rounded-full text-base font-semibold tracking-wide uppercase"
          >
            {isNavigating
              ? "Entering..."
              : hasStarted
              ? "Continue Your Journey"
              : "Begin Your Transformation"}
          </button>
        </div>

        {/* Phase indicator */}
        <div
          className={`
            mt-12 flex items-center gap-6 text-sm text-white/25
            transition-all duration-700 delay-[900ms]
            ${mounted ? "opacity-100" : "opacity-0"}
          `}
        >
          <span>Foundations</span>
          <span className="text-gold/30">·</span>
          <span>Metamorphosis</span>
          <span className="text-gold/30">·</span>
          <span>Guide</span>
        </div>
      </main>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-[1]"
        style={{
          background: "linear-gradient(to top, rgba(11,31,58,0.8), transparent)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
