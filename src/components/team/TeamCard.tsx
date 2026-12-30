import { useState, useRef, type MouseEvent } from "react";
import type { TeamMember } from "@/data/team";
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

export interface TeamCardProps {
  member: TeamMember;
  isFocused?: boolean;
  isBlurred?: boolean;
  prominence?:
    | "highest"
    | "high"
    | "elevated"
    | "medium"
    | "standard"
    | "compact"
    | "compact-grid";
  onHover?: () => void;
  onLeave?: () => void;
  onSelect?: () => void;
}

export function TeamCard({
  member,
  isFocused = false,
  isBlurred = false,
  prominence = "standard",
  onHover,
  onLeave,
  onSelect,
}: TeamCardProps) {
  const [burstCount, setBurstCount] = useState(0);
  const [burstPos, setBurstPos] = useState<{ x: number; y: number } | null>(
    null,
  );
  const cardRef = useRef<HTMLButtonElement>(null);

  const initials = member.name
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

  // Prominence sizing
  const isLeader = prominence === "highest" || prominence === "high";
  const avatarSize =
    prominence === "highest"
      ? "h-28 w-28 sm:h-32 sm:w-32"
      : prominence === "high"
        ? "h-24 w-24 sm:h-28 sm:w-28"
        : prominence === "compact-grid"
          ? "h-16 w-16 sm:h-20 sm:w-20"
          : "h-20 w-20 sm:h-24 sm:w-24";

  const nameSize =
    prominence === "highest"
      ? "text-2xl sm:text-3xl"
      : prominence === "high"
        ? "text-xl sm:text-2xl"
        : prominence === "compact-grid"
          ? "text-base sm:text-lg"
          : "text-lg sm:text-xl";

  const cardPadding =
    prominence === "highest"
      ? "p-6 sm:p-7 min-h-[300px]"
      : prominence === "high"
        ? "p-5 sm:p-6 min-h-[270px]"
        : prominence === "compact-grid"
          ? "p-4 sm:p-5 min-h-[210px]"
          : "p-4 sm:p-5 min-h-[240px]";

  return (
    <button
      ref={cardRef}
      type="button"
      aria-label={`${member.name}, ${member.role}`}
      aria-pressed={isFocused}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={handleClick}
      className={`glass group relative flex w-full flex-col items-center justify-between overflow-hidden rounded-2xl text-center transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua cursor-pointer ${cardPadding} ${
        isBlurred
          ? "scale-[0.97] opacity-40 blur-[2px] brightness-75"
          : isFocused
            ? "scale-[1.04] border-aqua/90 shadow-[0_0_35px_rgba(34,211,238,0.55)] z-20"
            : "hover:-translate-y-1.5 hover:border-aqua/60 hover:shadow-glow"
      }`}
    >
      {/* 21st.dev Pixel Canvas Effect with click burst */}
      <PixelCanvasEffect
        active={isFocused}
        burstTrigger={burstCount}
        burstOrigin={burstPos}
        gap={prominence === "compact-grid" ? 10 : 8}
        speed={isFocused ? 35 : 24}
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

      {/* Circular Profile Photograph / Initials Avatar */}
      <div className="relative z-10 mt-1 flex flex-col items-center">
        <div
          className={`relative overflow-hidden rounded-full p-1 transition-all duration-300 ${avatarSize} ${
            isFocused
              ? "scale-105 ring-4 ring-aqua/80 shadow-[0_0_25px_rgba(34,211,238,0.7)]"
              : "ring-2 ring-aqua/40 group-hover:scale-105 group-hover:ring-aqua/70 group-hover:shadow-[0_0_18px_rgba(34,211,238,0.4)]"
          } [background:var(--gradient-pearl)]`}
        >
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.name}
              loading="lazy"
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary/90 font-display font-bold tracking-wider text-pearl shadow-inner">
              <span
                className={
                  isLeader ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
                }
              >
                {initials}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Name and Designation */}
      <div className="relative z-10 flex w-full flex-1 flex-col justify-end pt-3">
        <h3
          className={`font-display font-semibold leading-snug tracking-wide text-pearl ${nameSize} transition-colors group-hover:text-white`}
        >
          {member.name}
        </h3>
        <p className="mt-1.5 flex items-center justify-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-aqua">
          <Pearl size={prominence === "highest" ? 8 : 6} />
          <span>{member.role}</span>
          <Pearl size={prominence === "highest" ? 8 : 6} />
        </p>
      </div>
    </button>
  );
}
