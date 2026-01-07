import { useState, useEffect } from "react";

interface LoaderProps {
  onComplete: () => void;
}

const Loader = ({ onComplete }: LoaderProps) => {
  const [phase, setPhase] = useState<"drawing" | "reveal" | "fadeout">("drawing");

  useEffect(() => {
    // Phase 1: Drawing animation
    const drawTimer = setTimeout(() => {
      setPhase("reveal");
    }, 1200);

    // Phase 2: Reveal name
    const revealTimer = setTimeout(() => {
      setPhase("fadeout");
    }, 2000);

    // Phase 3: Fade out and complete
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      clearTimeout(drawTimer);
      clearTimeout(revealTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-500"
      style={{
        opacity: phase === "fadeout" ? 0 : 1,
      }}
    >
      <div className="relative flex flex-col items-center gap-8">
        {/* Animated Logo - Full size, centered */}
        <div
          className="relative w-48 h-48 transition-all duration-700"
          style={{
            opacity: phase === "drawing" ? 1 : phase === "reveal" ? 0.8 : 0,
            transform: phase === "reveal" ? "scale(0.9)" : "scale(1)",
          }}
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full"
            style={{ overflow: "visible" }}
          >
            {/* Background glow */}
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(350, 60%, 70%)" />
                <stop offset="100%" stopColor="hsl(270, 45%, 70%)" />
              </linearGradient>
            </defs>

            {/* Letter A */}
            <path
              d="M 20 90 L 45 30 L 70 90 M 30 70 L 60 70"
              fill="none"
              stroke="url(#logoGradient)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow)"
              className="animate-logo-unwind"
              style={{
                strokeDasharray: 200,
                strokeDashoffset: 0,
              }}
            />

            {/* Letter G */}
            <path
              d="M 100 45 C 100 30, 75 25, 65 45 C 55 65, 65 90, 85 90 C 100 90, 100 75, 100 65 L 85 65"
              fill="none"
              stroke="url(#logoGradient)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow)"
              className="animate-logo-unwind"
              style={{
                strokeDasharray: 200,
                strokeDashoffset: 0,
                animationDelay: "0.3s",
              }}
            />

            {/* Decorative dots */}
            <circle
              cx="45"
              cy="18"
              r="4"
              fill="hsl(270, 45%, 70%)"
              style={{
                opacity: phase !== "drawing" ? 1 : 0,
                transition: "opacity 0.5s ease-out",
              }}
            />
            <circle
              cx="98"
              cy="98"
              r="4"
              fill="hsl(350, 60%, 70%)"
              style={{
                opacity: phase !== "drawing" ? 1 : 0,
                transition: "opacity 0.5s ease-out 0.2s",
              }}
            />
          </svg>
        </div>

        {/* Loading text */}
        <div
          className="flex items-center gap-2 transition-opacity duration-300"
          style={{
            opacity: phase === "drawing" ? 1 : 0,
          }}
        >
          <span className="text-muted-foreground text-sm tracking-widest uppercase">
            Loading
          </span>
          <span className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-lavender animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </span>
        </div>

        {/* Name reveal */}
        <h1
          className="font-calligraphy text-5xl md:text-6xl gradient-text text-center transition-all duration-700"
          style={{
            opacity: phase === "reveal" || phase === "fadeout" ? 1 : 0,
            transform: phase !== "drawing" ? "translateY(0)" : "translateY(20px)",
          }}
        >
          Archana Gurusamy
        </h1>
      </div>
    </div>
  );
};

export default Loader;
