import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './DepthCarousel.css';

export type DepthCarouselItem = {
  image: string;
  alt: string;
};

type DepthCarouselProps = {
  items: DepthCarouselItem[];
  depth?: number;
  spread?: number;
  tilt?: number;
  tiltDirection?: 'left' | 'right';
  perspective?: number;
  visibleCards?: number;
  falloff?: number;
  blur?: number;
  showControls?: boolean;
  showIndicators?: boolean;
  loop?: boolean;
};

export function DepthCarousel({
  items,
  depth = 220,
  spread = 90,
  tilt = 22,
  tiltDirection = 'right',
  perspective = 1400,
  visibleCards = 4,
  falloff = 0.2,
  blur = 6,
  showControls = true,
  showIndicators = true,
  loop = true,
}: DepthCarouselProps) {
  const [active, setActive] = useState(0);
  const [dragX, setDragX] = useState(0);
  const dragStart = useRef<number | null>(null);
  const hasMoved = useRef(false);

  const count = items.length;
  const goTo = useCallback((index: number) => {
    if (!count) return;
    if (loop) setActive((index + count) % count);
    else setActive(Math.max(0, Math.min(count - 1, index)));
  }, [count, loop]);

  const previous = useCallback(() => goTo(active - 1), [active, goTo]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previous, next]);

  if (!count) return null;

  const cardStyle = (index: number): React.CSSProperties => {
    let offset = index - active;
    if (loop && count > 1) {
      if (offset > count / 2) offset -= count;
      if (offset < -count / 2) offset += count;
    }
    const abs = Math.abs(offset);
    if (abs > visibleCards) {
      return { opacity: 0, pointerEvents: 'none', visibility: 'hidden' };
    }
    const direction = tiltDirection === 'right' ? 1 : -1;
    const progress = Math.min(1, abs * falloff);
    const translateX = offset * spread + (dragX * 0.18);
    const translateZ = -abs * depth;
    const rotateY = offset === 0 ? 0 : -offset * tilt * direction;
    const scale = 1 - progress * 0.16;
    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      zIndex: 100 - abs,
      opacity: abs === 0 ? 1 : Math.max(0.18, 0.88 - abs * 0.2),
      filter: `blur(${abs === 0 ? 0 : Math.min(blur, abs * 1.25)}px)`,
      visibility: 'visible',
    };
  };

  const startDrag = (clientX: number) => {
    dragStart.current = clientX;
    hasMoved.current = false;
  };
  const moveDrag = (clientX: number) => {
    if (dragStart.current === null) return;
    const delta = clientX - dragStart.current;
    if (Math.abs(delta) > 5) hasMoved.current = true;
    setDragX(delta);
  };
  const endDrag = (clientX: number) => {
    if (dragStart.current === null) return;
    const delta = clientX - dragStart.current;
    if (Math.abs(delta) > 55) delta < 0 ? next() : previous();
    dragStart.current = null;
    setDragX(0);
  };

  return (
    <div
      className="depth-carousel"
      style={{ '--depth-perspective': `${perspective}px` } as React.CSSProperties}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        startDrag(event.clientX);
      }}
      onPointerMove={(event) => {
        if (dragStart.current !== null) moveDrag(event.clientX);
      }}
      onPointerUp={(event) => endDrag(event.clientX)}
      onPointerCancel={() => {
        dragStart.current = null;
        setDragX(0);
      }}
      onDragStart={(event) => event.preventDefault()}
    >
      <div className="depth-carousel-stage" aria-live="polite">
        {items.map((item, index) => (
          <button
            type="button"
            className={`depth-carousel-card ${index === active ? 'is-active' : ''}`}
            style={cardStyle(index)}
            key={`${item.image}-${index}`}
            onClick={() => {
              if (!hasMoved.current) goTo(index);
            }}
            aria-label={`${item.alt}${index === active ? ', current image' : ''}`}
            tabIndex={index === active ? 0 : -1}
          >
            <img src={item.image} alt={item.alt} draggable={false} />
          </button>
        ))}
      </div>

      {showControls && (
        <div className="depth-carousel-controls">
          <button type="button" onClick={previous} aria-label="Previous gallery image">
            <ChevronLeft size={18} />
          </button>
          <button type="button" onClick={next} aria-label="Next gallery image">
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {showIndicators && (
        <div className="depth-carousel-indicators" aria-label="Gallery image indicators">
          {items.map((item, index) => (
            <button
              type="button"
              key={`${item.alt}-${index}`}
              className={index === active ? 'is-active' : ''}
              onClick={() => goTo(index)}
              aria-label={`Show gallery image ${index + 1}`}
              aria-current={index === active ? 'true' : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
