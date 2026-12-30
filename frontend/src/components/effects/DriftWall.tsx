import React, { useEffect, useMemo, useRef, useState } from 'react';
import './DriftWall.css';

export interface DriftWallItem {
  image: string;
  alt: string;
  caption?: string;
}

export interface DriftWallProps {
  items: DriftWallItem[];
  columns?: number;
  tileWidth?: number;
  tileHeight?: number;
  gap?: number;
  radius?: number;
  tilt?: number;
  turn?: number;
  perspective?: number;
  depth?: number;
  speed?: number;
  direction?: 'up' | 'down';
  variance?: number;
  parallax?: number;
  pauseOnHover?: boolean;
  lift?: number;
  fade?: number;
  dim?: number;
  grayscale?: boolean;
  overlayColor?: string;
  className?: string;
}

/**
 * DriftWall — React Bits DriftWall 3D perspective infinite gallery wall.
 * Arranges photographs into drifting vertical columns tilted in 3D space with
 * per-column speed variance, smooth mouse parallax, edge fade vignette, and
 * hover lift/brighten interactions.
 */
export const DriftWall: React.FC<DriftWallProps> = ({
  items,
  columns = 5,
  tileWidth = 200,
  tileHeight = 132,
  gap = 18,
  radius = 14,
  tilt = 16,
  turn = -14,
  perspective = 1200,
  depth = 120,
  speed = 42,
  direction = 'up',
  variance = 0.45,
  parallax = 0.6,
  pauseOnHover = false,
  lift = 64,
  fade = 0.6,
  dim = 0.55,
  grayscale = false,
  overlayColor = 'rgba(6, 28, 40, 0.58)',
  className = '',
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => setReducedMotion(mq.matches);

    window.addEventListener('resize', onResize, { passive: true });
    mq.addEventListener('change', onMotionChange);
    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Subtle pointer parallax on desktop (no heavy re-renders)
  useEffect(() => {
    const stage = stageRef.current;
    const plane = planeRef.current;
    if (!stage || !plane || reducedMotion || parallax <= 0) return undefined;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      targetX = nx * 10 * parallax;
      targetY = -ny * 8 * parallax;
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      plane.style.setProperty('--dw-px', `${currentY.toFixed(3)}deg`);
      plane.style.setProperty('--dw-py', `${currentX.toFixed(3)}deg`);
      rafId = requestAnimationFrame(animate);
    };

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [parallax, reducedMotion]);

  // Responsive column & tile scaling while keeping requested desktop specs exact
  const effectiveColumns = useMemo(() => {
    if (viewportWidth < 520) return Math.min(2, columns);
    if (viewportWidth < 780) return Math.min(3, columns);
    if (viewportWidth < 1080) return Math.min(4, columns);
    return columns;
  }, [viewportWidth, columns]);

  const effectiveScale = useMemo(() => {
    if (viewportWidth < 520) return 0.78;
    if (viewportWidth < 780) return 0.88;
    return 1;
  }, [viewportWidth]);

  const w = Math.round(tileWidth * effectiveScale);
  const h = Math.round(tileHeight * effectiveScale);
  const g = Math.round(gap * effectiveScale);

  const columnData = useMemo(() => {
    if (!items.length) return [];

    // Deterministic column shuffle so adjacent columns show varied photographs
    const cols: { tiles: DriftWallItem[]; duration: number; reverse: boolean; offset: number }[] =
      [];

    for (let c = 0; c < effectiveColumns; c += 1) {
      const baseList: DriftWallItem[] = [];
      const minPerCol = Math.max(6, Math.ceil(items.length / effectiveColumns) * 2);
      const stride = Math.max(1, Math.floor(items.length / effectiveColumns));

      for (let i = 0; i < minPerCol; i += 1) {
        const idx = (i * 2 + c * stride + c) % items.length;
        baseList.push(items[idx]);
      }

      // Deterministic variance factor in [-variance, +variance]
      const wave = Math.sin((c + 1) * 1.93) * variance;
      const colSpeed = Math.max(18, speed * (1 + wave * 0.55));
      const reverse = direction === 'down' ? c % 2 === 0 : c % 2 === 1;

      cols.push({
        tiles: [...baseList, ...baseList],
        duration: colSpeed,
        reverse,
        offset: (c % 3) * -14,
      });
    }
    return cols;
  }, [items, effectiveColumns, speed, direction, variance]);

  if (!items.length) return null;

  const containerStyle = {
    '--dw-perspective': `${perspective}px`,
    '--dw-tilt': `${tilt}deg`,
    '--dw-turn': `${turn}deg`,
    '--dw-depth': `-${depth}px`,
    '--dw-tile-w': `${w}px`,
    '--dw-tile-h': `${h}px`,
    '--dw-gap': `${g}px`,
    '--dw-radius': `${radius}px`,
    '--dw-lift': `${lift}px`,
    '--dw-dim': dim,
    '--dw-fade': fade,
    '--dw-overlay': overlayColor,
    '--dw-gray': grayscale ? '1' : '0',
  } as React.CSSProperties;

  return (
    <div
      ref={stageRef}
      className={`rb-driftwall ${pauseOnHover ? 'pause-on-hover' : ''} ${reducedMotion ? 'is-reduced' : ''} ${className}`}
      style={containerStyle}
      aria-label="Literati photographic gallery wall"
    >
      <div className="rb-driftwall-viewport">
        <div ref={planeRef} className="rb-driftwall-plane">
          {columnData.map((col, colIdx) => (
            <div className="rb-driftwall-col" key={`dw-col-${colIdx}`}>
              <div
                className={`rb-driftwall-track ${col.reverse ? 'is-down' : 'is-up'}`}
                style={{
                  animationDuration: `${col.duration.toFixed(2)}s`,
                  animationDelay: `${col.offset}s`,
                }}
              >
                {col.tiles.map((item, tileIdx) => (
                  <figure
                    className="rb-driftwall-tile"
                    key={`dw-${colIdx}-${tileIdx}`}
                    tabIndex={tileIdx < col.tiles.length / 2 ? 0 : -1}
                    aria-hidden={tileIdx >= col.tiles.length / 2 ? true : undefined}
                  >
                    <img
                      src={item.image}
                      alt={tileIdx < col.tiles.length / 2 ? item.alt : ''}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                    <span className="rb-driftwall-veil" aria-hidden="true" />
                    <span className="rb-driftwall-rim" aria-hidden="true" />
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edge fade vignette tuned to deep blue/teal backdrop */}
      <div className="rb-driftwall-fade-top" aria-hidden="true" />
      <div className="rb-driftwall-fade-bottom" aria-hidden="true" />
      <div className="rb-driftwall-fade-sides" aria-hidden="true" />
    </div>
  );
};

export default DriftWall;
