import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import "./ScrollStack.css";

interface ScrollStackProps {
  children: ReactNode;
  className?: string;
}

export function ScrollStack({ children, className = "" }: ScrollStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(
        stack.querySelectorAll<HTMLElement>("[data-scroll-stack-item]"),
      );

      items.forEach((item, index) => {
        const card = item.querySelector<HTMLElement>(
          "[data-scroll-stack-card]",
        );
        if (!card) return;
        const next = items[index + 1];
        if (!next) {
          card.style.setProperty("--stack-scale", "1");
          card.style.setProperty("--stack-y", "0px");
          card.style.setProperty("--stack-brightness", "1");
          return;
        }
        const nextRect = next.getBoundingClientRect();
        const stickyTop = 96;
        const distance = nextRect.top - stickyTop;
        const progress = Math.max(0, Math.min(1, 1 - distance / 560));
        card.style.setProperty("--stack-scale", (1 - progress * 0.035).toFixed(3));
        card.style.setProperty("--stack-y", `${(-progress * 8).toFixed(1)}px`);
        card.style.setProperty("--stack-brightness", (1 - progress * 0.08).toFixed(3));
      });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={stackRef} className={`scroll-stack ${className}`}>
      {children}
    </div>
  );
}

export function ScrollStackItem({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      data-scroll-stack-item
      className={`scroll-stack-item ${className}`}
      style={style}
    >
      <div data-scroll-stack-card className="scroll-stack-card">
        {children}
      </div>
    </div>
  );
}
