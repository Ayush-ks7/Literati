import { useState, useRef, type MouseEvent } from "react";
import type { DeveloperMember } from "@/data/developers";
import { Pearl } from "@/components/ocean/OceanDecor";
import { PixelCanvasEffect } from "./PixelCanvasEffect";

const SPARK_PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 70 + (i % 3) * 20;
  return {
    px: `${Math.cos(angle) * dist}px`,
    py: `${Math.sin(angle) * dist}px`,
  };
});

export interface DeveloperCardProps {
  developer: DeveloperMember;
  index: number;
  isFocused?: boolean;
  isBlurred?: boolean;
  onHover?: () => void;
  onLeave?: () => void;
  onSelect?: () => void;
}

export function DeveloperCard({
  developer,
  index,
  isFocused = false,
  isBlurred = false,
  onHover,
  onLeave,
  onSelect,
}: DeveloperCardProps) {
  const [burstCount, setBurstCount] = useState(0);
  const [burstPos, setBurstPos] = useState<{ x: number; y: number } | null>(
    null,
  );
  const cardRef = useRef<HTMLButtonElement>(null);

  const initials = developer.name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setBurstPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    setBurstCount((b) => b + 1);
    onSelect?.();
  };

  return (
    <button
      ref={cardRef}
      type="button"
      aria-label={`${developer.name}, ${developer.role}`}
      aria-pressed={isFocused}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={handleClick}
      className={`glass group relative flex w-full flex-col items-center justify-between overflow-hidden rounded-2xl p-5 sm:p-6 min-h-[260px] text-center transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua cursor-pointer ${
        isBlurred
          ? "scale-[0.97] opacity-40 blur-[2px] brightness-75"
          : isFocused
            ? "scale-[1.04] border-aqua/90 shadow-[0_0_35px_rgba(34,211,238,0.6)] z-20"
            : "hover:-translate-y-1.5 hover:border-aqua/60 hover:shadow-glow"
      }`}
    >
      {/* Pixel Canvas Effect with click burst */}
      <PixelCanvasEffect
        active={isFocused}
        burstTrigger={burstCount}
        burstOrigin={burstPos}
        gap={8}
        speed={isFocused ? 36 : 24}
        className="rounded-2xl"
      />

      {/* Cyber/Ocean animated frame border on click */}
      {isFocused && (
        <span
          key={`frame-${burstCount}`}
          aria-hidden
          className="pixel-frame pointer-events-none absolute -inset-1 rounded-2xl border-2 border-dashed border-aqua/70 [border-image:repeating-linear-gradient(90deg,var(--aqua)_0_8px,var(--pearl)_8px_14px,var(--accent)_14px_22px)_2] shadow-glow"
        />
      )}

      {/* Burst spark particles */}
      {burstCount > 0 && isFocused && (
        <span
          key={`burst-${burstCount}`}
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
        >
          <span className="digital-sheen absolute inset-x-0 h-1/2 bg-[repeating-linear-gradient(0deg,transparent_0_3px,color-mix(in_oklab,var(--aqua)_30%,transparent)_3px_5px)]" />
          {SPARK_PARTICLES.map((p, i) => (
            <span
              key={i}
              className="pearl pearl-particle absolute left-1/2 top-1/3 h-1.5 w-1.5"
              style={{
                ["--px" as string]: p.px,
                ["--py" as string]: p.py,
              }}
            />
          ))}
        </span>
      )}

      {/* Circular Profile Photograph */}
      <div className="relative z-10 mt-1 flex flex-col items-center">
        <div
          className={`relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full p-1 transition-all duration-300 ${
            isFocused
              ? "scale-105 ring-4 ring-aqua/80 shadow-[0_0_25px_rgba(34,211,238,0.7)]"
              : "ring-2 ring-aqua/40 group-hover:scale-105 group-hover:ring-aqua/70 group-hover:shadow-[0_0_18px_rgba(34,211,238,0.4)]"
          } [background:var(--gradient-pearl)]`}
        >
          {developer.photo ? (
            <img
              src={developer.photo}
              alt={developer.name}
              loading="lazy"
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary/90 font-display text-2xl sm:text-3xl font-bold tracking-wider text-pearl shadow-inner">
              {initials}
            </div>
          )}
        </div>
      </div>

      {/* Name and Role */}
      <div className="relative z-10 flex w-full flex-1 flex-col justify-end pt-3">
        <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug tracking-wide text-pearl transition-colors group-hover:text-white">
          {developer.name}
        </h3>
        <p className="mt-1.5 flex items-center justify-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-aqua">
          <Pearl size={6} />
          <span>{developer.role}</span>
          <Pearl size={6} />
        </p>
      </div>

      {/* Order Badge */}
      <span className="glass absolute top-3 right-3 z-10 rounded-full px-2 py-0.5 text-[10px] font-mono text-muted-foreground group-hover:text-aqua">
        0{index + 1}
      </span>
    </button>
  );
}
