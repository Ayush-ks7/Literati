import React, { useEffect, useRef, useState, useCallback, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalScrollSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  subheading?: string;
  scriptAccent?: string;
  panelCount: number;
  reducedMotion?: boolean;
  theme?: 'ink' | 'burgundy' | 'sage' | 'deep';
  children: ReactNode;
}

/**
 * Window-scrolling GSAP ScrollTrigger horizontal storytelling section.
 * Uses a sticky 100vh viewport inside a dynamically sized vertical wrapper so
 * vertical scrolling smoothly glides content horizontally without scroll traps,
 * and seamlessly falls back to natural touch-swipe on mobile or reduced-motion.
 */
export const HorizontalScrollSection: React.FC<HorizontalScrollSectionProps> = ({
  id,
  eyebrow,
  heading,
  subheading,
  scriptAccent,
  panelCount,
  reducedMotion = false,
  theme = 'ink',
  children,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const swipeTrackRef = useRef<HTMLDivElement>(null);

  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const [progress, setProgress] = useState(0);
  const [wrapperHeight, setWrapperHeight] = useState<string>('auto');

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const handleChange = () => setIsCompact(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const useSwipeMode = isCompact || reducedMotion;

  useEffect(() => {
    if (useSwipeMode) {
      setWrapperHeight('auto');
      return undefined;
    }

    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return undefined;

    let ctx: gsap.Context | null = null;

    const setup = () => {
      ctx?.revert();
      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 96);
      const totalHeight = Math.max(window.innerHeight * 1.35, maxTranslate * 0.95 + window.innerHeight);
      wrapper.style.height = `${Math.round(totalHeight)}px`;
      setWrapperHeight(`${Math.round(totalHeight)}px`);

      ctx = gsap.context(() => {
        gsap.fromTo(
          track,
          { x: 0 },
          {
            x: -maxTranslate,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.65,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                setProgress(self.progress);
              },
            },
          }
        );
      }, wrapper);
    };

    setup();
    const ro = new ResizeObserver(() => {
      setup();
      ScrollTrigger.refresh();
    });
    ro.observe(track);
    window.addEventListener('resize', setup, { passive: true });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('resize', setup);
      ro.disconnect();
      ctx?.revert();
    };
  }, [useSwipeMode, panelCount]);

  const handleSwipeScroll = useCallback(() => {
    const el = swipeTrackRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    setProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  }, []);

  const scrollByStep = useCallback(
    (direction: -1 | 1) => {
      if (useSwipeMode) {
        const el = swipeTrackRef.current;
        if (!el) return;
        el.scrollBy({
          left: direction * Math.max(300, el.clientWidth * 0.8),
          behavior: 'smooth',
        });
        return;
      }

      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const startTop = wrapper.getBoundingClientRect().top + window.scrollY;
      const distance = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const step = distance / Math.max(1, panelCount - 1);
      const targetTop = Math.max(
        startTop,
        Math.min(startTop + distance, window.scrollY + direction * step)
      );
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    },
    [useSwipeMode, panelCount]
  );

  const activeStep = Math.min(panelCount, Math.max(1, Math.round(progress * (panelCount - 1)) + 1));
  const displayStep = String(activeStep).padStart(2, '0');
  const displayTotal = String(panelCount).padStart(2, '0');

  return (
    <section
      id={id}
      ref={wrapperRef}
      className={`lh-horiz-wrapper lh-theme-${theme} ${useSwipeMode ? 'is-swipe-mode' : 'is-scrub-mode'}`}
      style={{ height: useSwipeMode ? 'auto' : wrapperHeight }}
      aria-label={heading}
    >
      <div className={useSwipeMode ? 'lh-horiz-static' : 'lh-horiz-sticky'}>
        <div className="lh-horiz-header">
          <div className="lh-horiz-heading-group">
            <p className="lh-eyebrow">
              <span className="lh-eyebrow-rule" aria-hidden="true" />
              <span>{eyebrow}</span>
              {scriptAccent && <span className="lh-script-inline">{scriptAccent}</span>}
            </p>
            <h2 className="lh-section-title">{heading}</h2>
            {subheading && <p className="lh-horiz-subtitle">{subheading}</p>}
          </div>

          <div className="lh-horiz-controls">
            <span className="lh-horiz-hint">
              {useSwipeMode ? 'Swipe horizontally' : 'Scroll to glide'}
            </span>
            <div className="lh-horiz-counter" aria-live="polite">
              <span>{displayStep}</span>
              <span className="lh-horiz-slash">/</span>
              <span>{displayTotal}</span>
            </div>
            <div className="lh-horiz-arrows">
              <button
                type="button"
                className="lh-arrow-btn"
                onClick={() => scrollByStep(-1)}
                aria-label={`Previous ${heading} item`}
                disabled={progress <= 0.02}
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                className="lh-arrow-btn"
                onClick={() => scrollByStep(1)}
                aria-label={`Next ${heading} item`}
                disabled={progress >= 0.98}
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        <div
          className={useSwipeMode ? 'lh-horiz-viewport-swipe' : 'lh-horiz-viewport'}
          ref={useSwipeMode ? swipeTrackRef : undefined}
          onScroll={useSwipeMode ? handleSwipeScroll : undefined}
        >
          <div className="lh-horiz-track" ref={trackRef}>
            {children}
          </div>
        </div>

        <div className="lh-horiz-progress-wrap" aria-hidden="true">
          <div className="lh-horiz-progress-rail">
            <div
              className="lh-horiz-progress-fill"
              style={{ width: `${Math.max(10, progress * 100)}%` }}
            />
          </div>
          <span className="lh-horiz-progress-label">
            <ArrowRight size={12} />
            <span>{progress >= 0.95 ? 'Continue below' : 'More ahead'}</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default HorizontalScrollSection;
