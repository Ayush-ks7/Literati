import React, { useEffect, useRef } from 'react';
import './GlitterWarp.css';

export interface GlitterWarpProps {
  layers?: number;
  accentMix?: number;
  sparkle?: number;
  depthOfField?: number;
  iridescence?: number;
  spikes?: number;
  streak?: number;
  opacity?: number;
  speed?: number;
  cursorInteraction?: boolean;
  cursorLight?: number;
  cursorRadius?: number;
  clickFlash?: boolean;
  adaptiveQuality?: boolean;
  targetFps?: number;
  dpr?: number;
  width?: number | string;
  height?: number | string;
  baseColor?: string;
  accentColor?: string;
  secondaryAccent?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

interface Flake {
  x: number;
  y: number;
  z: number;
  vz: number;
  layer: number; // 0 = far sharp, 1 = main mid, 2 = near bokeh
  size: number;
  rot: number;
  rotSpeed: number;
  phase: number;
  colorIndex: number; // 0 white, 1 cyan, 2 teal, 3 ice blue
  prevScreenX: number;
  prevScreenY: number;
}

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, 'f').slice(0, 6);
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * GlitterWarp — Atmospheric multi-layer warp field of tumbling sparkling flakes.
 * Mirrors the React Bits Pro Glitter Warp prop API with subtle teal/cyan/blue/white
 * literary lighting, pointer light interaction, click flash burst, and adaptive DPR.
 */
export const GlitterWarp: React.FC<GlitterWarpProps> = ({
  layers = 3,
  accentMix = 0.45,
  sparkle = 0.9,
  depthOfField = 0.65,
  iridescence = 0.25,
  spikes = 0.72,
  streak = 0.55,
  opacity = 0.48,
  speed = 0.28,
  cursorInteraction = true,
  cursorLight = 0.9,
  cursorRadius = 0.35,
  clickFlash = true,
  adaptiveQuality = true,
  targetFps = 60,
  dpr = 2,
  width = '100%',
  height = '100%',
  baseColor = '#f0fdfa',
  accentColor = '#22d3ee',
  secondaryAccent = '#14b8a6',
  className = '',
  style,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const clampedLayers = Math.max(1, Math.min(3, Math.round(layers)));

    const palette: [number, number, number][] = [
      hexToRgbTuple(baseColor),
      hexToRgbTuple(accentColor),
      hexToRgbTuple(secondaryAccent),
      [186, 230, 253], // crisp sky white-blue
    ];

    let canvasW = 0;
    let canvasH = 0;
    let qualityScale = 1;
    let frameTimes: number[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvasW = Math.max(1, Math.floor(rect.width));
      canvasH = Math.max(1, Math.floor(rect.height));
      const effectiveDpr = Math.min(window.devicePixelRatio || 1, dpr) * qualityScale;
      canvas.width = Math.max(1, Math.floor(canvasW * effectiveDpr));
      canvas.height = Math.max(1, Math.floor(canvasH * effectiveDpr));
      ctx.setTransform(effectiveDpr, 0, 0, effectiveDpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const baseCount = canvasW < 640 ? 58 : 112;
    const flakes: Flake[] = [];

    const resetFlake = (f: Flake, randomZ: boolean) => {
      const layer = f.layer;
      const spread = layer === 0 ? 1.5 : layer === 1 ? 1.25 : 1.1;
      f.x = (Math.random() - 0.5) * 2.2 * spread;
      f.y = (Math.random() - 0.5) * 2.2 * spread;
      f.z = randomZ ? Math.random() * 0.95 + 0.05 : 1.0;
      f.vz = (0.045 + Math.random() * 0.065) * (layer === 0 ? 0.55 : layer === 1 ? 1 : 1.45);
      f.size =
        layer === 0
          ? 0.9 + Math.random() * 1.1
          : layer === 1
            ? 1.5 + Math.random() * 1.9
            : 2.8 + Math.random() * 3.2;
      f.rot = Math.random() * Math.PI * 2;
      f.rotSpeed = (Math.random() - 0.5) * 1.8;
      f.phase = Math.random() * Math.PI * 2;
      f.colorIndex = Math.random() < accentMix ? 1 + Math.floor(Math.random() * 3) : 0;
      f.prevScreenX = -9999;
      f.prevScreenY = -9999;
    };

    for (let i = 0; i < baseCount; i += 1) {
      const r = Math.random();
      const layer =
        clampedLayers === 1
          ? 0
          : clampedLayers === 2
            ? r < 0.55
              ? 0
              : 1
            : r < 0.42
              ? 0
              : r < 0.82
                ? 1
                : 2;
      const flake: Flake = {
        x: 0,
        y: 0,
        z: 1,
        vz: 0.05,
        layer,
        size: 1.5,
        rot: 0,
        rotSpeed: 0,
        phase: 0,
        colorIndex: 0,
        prevScreenX: -9999,
        prevScreenY: -9999,
      };
      resetFlake(flake, true);
      flakes.push(flake);
    }

    const pointer = { x: -1, y: -1, active: false };
    let flashPower = 0;
    let flashX = canvasW * 0.5;
    let flashY = canvasH * 0.5;

    const onPointerMove = (e: PointerEvent) => {
      if (!cursorInteraction || isTouch) return;
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onClick = (e: MouseEvent) => {
      if (!clickFlash || reducedMotion) return;
      const rect = container.getBoundingClientRect();
      flashX = e.clientX - rect.left;
      flashY = e.clientY - rect.top;
      flashPower = 0.85;
    };

    if (cursorInteraction && !isTouch) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    if (clickFlash) {
      container.addEventListener('click', onClick);
    }

    let rafId = 0;
    let lastTime = performance.now();
    const minFrameBudget = 1000 / Math.max(24, targetFps);

    const drawFourPointSpike = (
      sx: number,
      sy: number,
      len: number,
      r: number,
      g: number,
      b: number,
      a: number
    ) => {
      ctx.save();
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(sx - len, sy);
      ctx.lineTo(sx + len, sy);
      ctx.moveTo(sx, sy - len);
      ctx.lineTo(sx, sy + len);
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      const frameMs = now - lastTime;
      lastTime = now;

      if (adaptiveQuality && !reducedMotion) {
        frameTimes.push(frameMs);
        if (frameTimes.length >= 40) {
          const avg = frameTimes.reduce((acc, v) => acc + v, 0) / frameTimes.length;
          frameTimes = [];
          if (avg > minFrameBudget * 1.45 && qualityScale > 0.65) {
            qualityScale = Math.max(0.65, qualityScale - 0.1);
            resize();
          } else if (avg < minFrameBudget * 1.15 && qualityScale < 1) {
            qualityScale = Math.min(1, qualityScale + 0.05);
            resize();
          }
        }
      }

      ctx.clearRect(0, 0, canvasW, canvasH);

      const cx = canvasW * 0.5;
      const cy = canvasH * 0.5;
      const fov = Math.min(canvasW, canvasH) * 0.78;
      const reach = Math.max(120, canvasH * cursorRadius);

      flashPower *= 0.92;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        if (!reducedMotion) {
          f.z -= f.vz * speed * dt * 2.2;
          f.rot += f.rotSpeed * dt;
          if (f.z <= 0.045) {
            resetFlake(f, false);
          }
        }

        const scale = 1 / f.z;
        const sx = cx + f.x * fov * 0.42 * scale;
        const sy = cy + f.y * fov * 0.42 * scale;

        if (sx < -60 || sx > canvasW + 60 || sy < -60 || sy > canvasH + 60) {
          f.prevScreenX = -9999;
          continue;
        }

        const depthFade = Math.min(1, (1 - f.z) * 1.45) * Math.min(1, f.z * 3.8);
        const tumble = 0.55 + 0.45 * Math.abs(Math.sin(f.phase + now * 0.0012 * sparkle + f.rot));

        let pointerBoost = 0;
        if (pointer.active && cursorInteraction) {
          const pd = Math.hypot(sx - pointer.x, sy - pointer.y);
          if (pd < reach) {
            pointerBoost = (1 - pd / reach) * cursorLight * 0.75;
          }
        }

        let flashBoost = 0;
        if (flashPower > 0.02) {
          const fd = Math.hypot(sx - flashX, sy - flashY);
          flashBoost = flashPower * Math.max(0, 1 - fd / (reach * 1.8));
        }

        const alpha = Math.min(1, depthFade * (0.34 + tumble * 0.52) + pointerBoost + flashBoost) * opacity;
        if (alpha <= 0.01) continue;

        let [r, g, b] = palette[f.colorIndex];
        if (iridescence > 0.01) {
          const shift = Math.sin(f.phase + now * 0.001 + f.z * 8) * iridescence * 22;
          r = Math.max(0, Math.min(255, Math.round(r - shift * 0.4)));
          g = Math.max(0, Math.min(255, Math.round(g + shift * 0.35)));
          b = Math.max(0, Math.min(255, Math.round(b + shift)));
        }

        const radius = f.size * (0.45 + (1 - f.z) * 0.9);

        // Motion streak for fast moving / near flakes
        if (streak > 0 && f.prevScreenX > -999 && !reducedMotion) {
          const sdx = sx - f.prevScreenX;
          const sdy = sy - f.prevScreenY;
          if (sdx * sdx + sdy * sdy > 0.3 && sdx * sdx + sdy * sdy < 2600) {
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx - sdx * (1.2 + streak * 3.2), sy - sdy * (1.2 + streak * 3.2));
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.28).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.6, radius * 0.45);
            ctx.stroke();
          }
        }

        // Defocused bokeh for nearest layer
        if (f.layer === 2 && depthOfField > 0.1) {
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * (1.8 + depthOfField));
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.55).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.16).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, radius * (1.8 + depthOfField), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius * 0.82, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle 4-point star glint spikes on brightest flakes
        if (spikes > 0 && (tumble > 0.88 || pointerBoost > 0.25 || flashBoost > 0.2)) {
          drawFourPointSpike(sx, sy, radius * (2.6 + spikes * 1.9), r, g, b, alpha * 0.72 * spikes);
        }

        f.prevScreenX = sx;
        f.prevScreenY = sy;
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('click', onClick);
    };
  }, [
    layers,
    accentMix,
    sparkle,
    depthOfField,
    iridescence,
    spikes,
    streak,
    opacity,
    speed,
    cursorInteraction,
    cursorLight,
    cursorRadius,
    clickFlash,
    adaptiveQuality,
    targetFps,
    dpr,
    baseColor,
    accentColor,
    secondaryAccent,
  ]);

  return (
    <div
      ref={containerRef}
      className={`rb-glitter-warp ${className}`}
      style={{ width, height, ...style }}
    >
      <canvas ref={canvasRef} className="rb-glitter-warp-canvas" aria-hidden="true" />
      {children && <div className="rb-glitter-warp-content">{children}</div>}
    </div>
  );
};

export default GlitterWarp;
