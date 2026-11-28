"use client";

import { useRef, useState, useCallback, useEffect, type MouseEvent } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Technology {
  name: string;
  icon: string;
  color: string;
  level: number;
}

const technologies: Technology[] = [
  { name: "React", icon: "⚛️", color: "#61DAFB", level: 90 },
  { name: "Next.js", icon: "▲", color: "#E5E7EB", level: 85 },
  { name: "TypeScript", icon: "🔷", color: "#3B82F6", level: 80 },
  { name: "Tailwind CSS", icon: "🎨", color: "#06B6D4", level: 95 },
  { name: "FastAPI", icon: "🚀", color: "#14B8A6", level: 75 },
  { name: "LangChain", icon: "⛓️", color: "#38BDF8", level: 72 },
  { name: "LangGraph", icon: "🕸️", color: "#818CF8", level: 70 },
  { name: "Supabase", icon: "🗄️", color: "#3ECF8E", level: 78 },
];

const PROGRESS_INCREMENT = 2;
const PROGRESS_INTERVAL_MS = 16;

export default function Technologies() {
  const reversed = [...technologies].reverse();

  return (
    <TooltipProvider delayDuration={80}>
      <section className="tech-section relative mx-auto w-full max-w-6xl px-4 py-10">
        {/* soft ambient glow behind the rows */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 blur-3xl" />

        <MarqueeRow items={technologies} direction="left" />
        <div className="h-6 md:h-8" />
        <MarqueeRow items={reversed} direction="right" />

        <style jsx global>{`
          .tech-row {
            position: relative;
            overflow: hidden;
            padding: 1.25rem 0;
            -webkit-mask-image: linear-gradient(
              to right,
              transparent 0,
              #000 12%,
              #000 88%,
              transparent 100%
            );
            mask-image: linear-gradient(
              to right,
              transparent 0,
              #000 12%,
              #000 88%,
              transparent 100%
            );
          }
          .tech-track {
            display: flex;
            width: max-content;
            animation: tech-scroll-left 38s linear infinite;
            will-change: transform;
          }
          .tech-track.reverse {
            animation-name: tech-scroll-right;
          }
          .tech-row:hover .tech-track {
            animation-play-state: paused;
          }
          @keyframes tech-scroll-left {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }
          @keyframes tech-scroll-right {
            from {
              transform: translateX(-50%);
            }
            to {
              transform: translateX(0);
            }
          }

          .tech-card {
            --c: #818cf8;
            --mx: 50%;
            --my: 50%;
            position: relative;
            isolation: isolate;
            margin-right: 1.75rem;
            flex-shrink: 0;
            overflow: hidden;
            border-radius: 1.5rem;
            background: linear-gradient(
              160deg,
              rgba(255, 255, 255, 0.14),
              rgba(255, 255, 255, 0.04)
            );
            border: 1px solid rgba(255, 255, 255, 0.16);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.6);
            transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1),
              border-color 0.3s ease, box-shadow 0.45s ease;
          }
          .tech-card:hover,
          .tech-card:focus-visible {
            transform: translateY(-10px) scale(1.06);
            border-color: color-mix(in srgb, var(--c) 70%, white);
            box-shadow: 0 0 0 1px color-mix(in srgb, var(--c) 40%, transparent),
              0 24px 50px -12px color-mix(in srgb, var(--c) 55%, transparent);
            outline: none;
          }
          .tech-card::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            opacity: 0;
            transition: opacity 0.4s ease;
            background: radial-gradient(
              180px circle at var(--mx) var(--my),
              color-mix(in srgb, var(--c) 35%, transparent),
              transparent 70%
            );
          }
          .tech-card:hover::before,
          .tech-card:focus-visible::before {
            opacity: 1;
          }
          .tech-card::after {
            content: "";
            position: absolute;
            left: 18%;
            right: 18%;
            top: 0;
            height: 2px;
            border-radius: 999px;
            background: linear-gradient(90deg, transparent, var(--c), transparent);
            opacity: 0.7;
          }
          .tech-orb {
            transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
          }
          .tech-card:hover .tech-orb {
            transform: scale(1.18) rotate(-6deg);
          }

          @media (prefers-reduced-motion: reduce) {
            .tech-track,
            .tech-track.reverse {
              animation: none;
            }
            .tech-row {
              overflow-x: auto;
            }
          }
        `}</style>
      </section>
    </TooltipProvider>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: Technology[];
  direction: "left" | "right";
}) {
  return (
    <div className="tech-row">
      <div className={`tech-track ${direction === "right" ? "reverse" : ""}`}>
        {/* two identical halves so -50% loops seamlessly */}
        {items.map((tech) => (
          <TechCard key={`a-${tech.name}`} tech={tech} />
        ))}
        {items.map((tech) => (
          <TechCard key={`b-${tech.name}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

function TechCard({ tech }: { tech: Technology }) {
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startProgress = useCallback(() => {
    clear();
    let current = 0;
    setProgress(0);
    intervalRef.current = setInterval(() => {
      current = Math.min(current + PROGRESS_INCREMENT, tech.level);
      setProgress(current);
      if (current >= tech.level) clear();
    }, PROGRESS_INTERVAL_MS);
  }, [tech.level, clear]);

  const stopProgress = useCallback(() => {
    clear();
    setProgress(0);
  }, [clear]);

  useEffect(() => clear, [clear]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  // circular gauge math
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <Tooltip onOpenChange={(open) => (open ? startProgress() : stopProgress())}>
      <TooltipTrigger asChild>
        <div
          role="button"
          tabIndex={0}
          aria-label={`${tech.name}: ${tech.level}%`}
          onMouseMove={onMove}
          className="tech-card flex h-36 w-36 cursor-pointer flex-col items-center justify-center gap-3 p-4 md:h-44 md:w-44"
          style={{ ["--c" as string]: tech.color }}
        >
          <div
            className="tech-orb flex h-16 w-16 items-center justify-center rounded-2xl text-4xl md:h-20 md:w-20 md:text-5xl"
            style={{
              background: `radial-gradient(circle at 30% 25%, ${tech.color}55, ${tech.color}10 70%)`,
              border: `1px solid ${tech.color}55`,
              filter: `drop-shadow(0 6px 16px ${tech.color}70)`,
              color: tech.color,
            }}
          >
            {tech.icon}
          </div>
          <p className="text-base font-bold tracking-tight text-white md:text-lg">
            {tech.name}
          </p>
        </div>
      </TooltipTrigger>

      <TooltipContent
        side="top"
        sideOffset={14}
        className="w-40 rounded-2xl border border-white/20 bg-black/80 p-4 text-white shadow-2xl backdrop-blur-xl"
      >
        <div className="flex flex-col items-center">
          <div className="relative h-24 w-24">
            <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="7"
              />
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke={tech.color}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ filter: `drop-shadow(0 0 6px ${tech.color})` }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xl font-bold">
              {progress}%
            </div>
          </div>
          <p className="mt-2 text-sm font-semibold">مهارت در {tech.name}</p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
