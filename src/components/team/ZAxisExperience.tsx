import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
  type WheelEvent as ReactWheelEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { Pearl } from "@/components/ocean/OceanDecor";
import { ZoomControls } from "./ZoomControls";

export interface ZAxisSlide {
  id: string;
  label: string;
  depthName?: string;
  content: ReactNode;
}

export interface ZAxisExperienceProps {
  slides: ZAxisSlide[];
  initialIndex?: number;
  onSlideChange?: (index: number) => void;
  className?: string;
}

export function ZAxisExperience({
  slides,
  initialIndex = 0,
  onSlideChange,
  className = "",
}: ZAxisExperienceProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  // Fine zoom level modifier applied onto active section (0.8x to 1.3x)
  const [userZoomScale, setUserZoomScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastTransitionTime = useRef(0);
  const wheelDeltaAccumulator = useRef(0);
  const touchStartY = useRef<number | null>(null);

  const goToSlide = useCallback(
    (index: number) => {
      const target = Math.max(0, Math.min(slides.length - 1, index));
      if (target !== activeIndex) {
        setActiveIndex(target);
        setUserZoomScale(1);
        onSlideChange?.(target);
      }
    },
    [slides.length, activeIndex, onSlideChange],
  );

  const zoomIn = useCallback(() => {
    // If not at the last section, dive into the next deeper section
    if (activeIndex < slides.length - 1) {
      goToSlide(activeIndex + 1);
    } else {
      // At the end, increase zoom scale slightly for closer inspection
      setUserZoomScale((prev) => Math.min(1.25, prev + 0.1));
    }
  }, [activeIndex, slides.length, goToSlide]);

  const zoomOut = useCallback(() => {
    // If zoomed in close, return to normal scale first
    if (userZoomScale > 1.05) {
      setUserZoomScale(1);
    } else if (activeIndex > 0) {
      goToSlide(activeIndex - 1);
    } else {
      // Zoom out for wider perspective
      setUserZoomScale((prev) => Math.max(0.85, prev - 0.1));
    }
  }, [activeIndex, userZoomScale, goToSlide]);

  const resetView = useCallback(() => {
    setActiveIndex(0);
    setUserZoomScale(1);
    onSlideChange?.(0);
  }, [onSlideChange]);

  // Check if inner content is scrolled before navigating Z-axis
  const shouldAllowZNav = useCallback(
    (deltaY: number, target: HTMLElement | null): boolean => {
      if (!target) return true;
      const scrollable = target.closest(
        ".scrollable-content",
      ) as HTMLElement | null;
      if (!scrollable) return true;

      const tolerance = 6;
      const isAtTop = scrollable.scrollTop <= tolerance;
      const isAtBottom =
        scrollable.scrollTop + scrollable.clientHeight >=
        scrollable.scrollHeight - tolerance;

      if (deltaY > 0 && !isAtBottom) {
        return false;
      }
      if (deltaY < 0 && !isAtTop) {
        return false;
      }
      return true;
    },
    [],
  );

  const handleWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    const now = performance.now();
    if (now - lastTransitionTime.current < 550) return;

    if (!shouldAllowZNav(e.deltaY, e.target as HTMLElement | null)) {
      return;
    }

    wheelDeltaAccumulator.current += e.deltaY;

    if (Math.abs(wheelDeltaAccumulator.current) >= 40) {
      if (wheelDeltaAccumulator.current > 0) {
        zoomIn();
      } else {
        zoomOut();
      }
      wheelDeltaAccumulator.current = 0;
      lastTransitionTime.current = now;
    }
  };

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartY.current === null) return;
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;
    touchStartY.current = null;

    const now = performance.now();
    if (now - lastTransitionTime.current < 500) return;

    if (!shouldAllowZNav(deltaY, e.target as HTMLElement | null)) {
      return;
    }

    if (Math.abs(deltaY) >= 35) {
      if (deltaY > 0) {
        zoomIn(); // swipe up advances into next tier
      } else {
        zoomOut(); // swipe down returns to previous tier
      }
      lastTransitionTime.current = now;
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        zoomIn();
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        zoomOut();
      } else if (e.key === "Home") {
        e.preventDefault();
        resetView();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomIn, zoomOut, resetView]);

  const currentSlide = slides[activeIndex];

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative h-[calc(100vh-57px)] w-full overflow-hidden select-none [perspective:1200px] [perspective-origin:50%_50%] ${className}`}
      style={{ touchAction: "pan-y" }}
    >
      {/* 3D World Space */}
      <div className="relative h-full w-full [transform-style:preserve-3d]">
        {slides.map((slide, index) => {
          const delta = index - activeIndex;
          let transform = "translate3d(0, 0, 0px) scale(1)";
          let opacity = 1;
          let filter = "blur(0px)";
          let pointerEvents: "auto" | "none" = "auto";
          let visibility: "visible" | "hidden" = "visible";

          if (delta === 0) {
            transform = `translate3d(0, 0, 0px) scale(${userZoomScale})`;
            opacity = 1;
            filter = "blur(0px)";
            pointerEvents = "auto";
            visibility = "visible";
          } else if (delta > 0) {
            // Deeper sections approaching as visitor scrolls
            const zDistance = -Math.min(delta * 850, 2600);
            const scale = Math.max(0.35, 1 - delta * 0.3);
            transform = `translate3d(0, 0, ${zDistance}px) scale(${scale})`;
            opacity = delta === 1 ? 0.08 : 0;
            filter = "blur(12px)";
            pointerEvents = "none";
            visibility = delta === 1 ? "visible" : "hidden";
          } else {
            // Passed sections zooming towards camera / fading
            const zDistance = Math.min(-delta * 750, 2000);
            const scale = 1 + -delta * 0.5;
            transform = `translate3d(0, 0, ${zDistance}px) scale(${scale})`;
            opacity = 0;
            filter = "blur(14px)";
            pointerEvents = "none";
            visibility = "hidden";
          }

          return (
            <div
              key={slide.id}
              className="absolute inset-0 h-full w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform,
                opacity,
                filter,
                pointerEvents,
                visibility,
                zIndex: delta === 0 ? 20 : 10,
              }}
            >
              <div className="h-full w-full">{slide.content}</div>
            </div>
          );
        })}
      </div>

      {/* Floating 3D Depth Navigator Pearls (Right Side) */}
      {slides.length > 1 && (
        <nav
          aria-label="3D Tier Navigation"
          className="glass absolute right-3 sm:right-6 top-1/2 z-30 hidden sm:flex -translate-y-1/2 flex-col items-center gap-3 rounded-full px-2.5 py-4 border border-aqua/30 shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Jump to ${slide.label}`}
                title={slide.label}
                className="group relative flex items-center justify-center p-1.5 focus:outline-none"
              >
                <span
                  className={`block rounded-full transition-all duration-400 ${
                    isActive
                      ? "h-4 w-4 bg-aqua shadow-glow ring-2 ring-pearl"
                      : "h-2.5 w-2.5 bg-muted-foreground/40 hover:bg-pearl/80"
                  }`}
                />
                {/* Floating tooltip */}
                <span className="glass pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium text-pearl opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                  {slide.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Bottom Dive / Surface Indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
        {activeIndex < slides.length - 1 ? (
          <button
            type="button"
            onClick={zoomIn}
            className="glass pointer-events-auto flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-aqua shadow-glow transition-all hover:border-aqua/80 hover:text-pearl active:scale-95"
          >
            <Pearl size={8} />
            <span>Scroll or tap to dive deeper</span>
            <span aria-hidden className="animate-bounce">
              ⌄
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="glass pointer-events-auto flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-aqua/80 hover:text-pearl active:scale-95"
          >
            <Pearl size={8} />
            <span>Return to surface</span>
            <span aria-hidden className="animate-bounce">
              ⌃
            </span>
          </button>
        )}
      </div>

      {/* Docked Zoom Controls (+ / - / Reset) */}
      <ZoomControls
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onReset={resetView}
        canZoomIn={activeIndex < slides.length - 1 || userZoomScale < 1.25}
        canZoomOut={activeIndex > 0 || userZoomScale > 0.85}
        currentLevel={activeIndex}
        totalLevels={slides.length}
        depthLabel={currentSlide?.label}
      />
    </div>
  );
}
