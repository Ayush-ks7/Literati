import { Plus, Minus, RotateCcw } from "lucide-react";
import { Pearl } from "@/components/ocean/OceanDecor";

export interface ZoomControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  canZoomIn?: boolean;
  canZoomOut?: boolean;
  currentLevel?: number;
  totalLevels?: number;
  className?: string;
  depthLabel?: string;
}

export function ZoomControls({
  onZoomIn,
  onZoomOut,
  onReset,
  canZoomIn = true,
  canZoomOut = true,
  currentLevel,
  totalLevels,
  className = "",
  depthLabel,
}: ZoomControlsProps) {
  return (
    <aside
      aria-label="3D Zoom and Perspective Controls"
      className={`glass fixed bottom-6 right-4 sm:right-6 z-40 flex items-center gap-1.5 rounded-full p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md border border-aqua/30 transition-all ${className}`}
    >
      {/* Depth Indicator Text if present */}
      {depthLabel && (
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-pearl border-r border-border/50">
          <Pearl size={6} />
          <span className="whitespace-nowrap font-mono">{depthLabel}</span>
        </div>
      )}

      {/* Zoom In (+) */}
      <button
        type="button"
        onClick={onZoomIn}
        disabled={!canZoomIn}
        aria-label="Zoom In (+)"
        title="Zoom In (+)"
        className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-secondary/60 text-pearl transition-all hover:bg-aqua/20 hover:text-aqua active:scale-95 disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
      >
        <Plus className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:scale-110" />
      </button>

      {/* Zoom Out (-) */}
      <button
        type="button"
        onClick={onZoomOut}
        disabled={!canZoomOut}
        aria-label="Zoom Out (-)"
        title="Zoom Out (-)"
        className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-secondary/60 text-pearl transition-all hover:bg-aqua/20 hover:text-aqua active:scale-95 disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
      >
        <Minus className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:scale-110" />
      </button>

      {/* Reset View */}
      <button
        type="button"
        onClick={onReset}
        aria-label="Reset View"
        title="Reset View"
        className="group relative flex items-center gap-1.5 rounded-full bg-secondary/60 px-3 py-1.5 text-xs font-medium text-pearl transition-all hover:bg-aqua/20 hover:text-aqua active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
      >
        <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-90" />
        <span className="hidden sm:inline">Reset</span>
      </button>

      {/* Level counter */}
      {currentLevel !== undefined && totalLevels !== undefined && (
        <span className="px-2 text-[11px] font-mono text-aqua/80">
          {currentLevel + 1}/{totalLevels}
        </span>
      )}
    </aside>
  );
}
