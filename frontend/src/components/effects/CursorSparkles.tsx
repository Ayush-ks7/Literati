import React, { useEffect, useRef } from 'react';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  twinklePhase: number;
}

const SPARKLE_COLORS = [
  'rgba(255, 255, 255, ',
  'rgba(207, 250, 254, ',
  'rgba(103, 232, 249, ',
  'rgba(45, 212, 191, ',
  'rgba(56, 189, 248, ',
];

/**
 * CursorSparkles — Low-density, unobtrusive cursor trail in teal, cyan, and white.
 * Automatically disabled on touch/coarse-pointer devices and reduced-motion setups.
 */
export const CursorSparkles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const noHover = window.matchMedia('(hover: none)').matches;

    if (reducedMotion || coarsePointer || noHover) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles: SparkleParticle[] = [];
    const MAX_PARTICLES = 34;
    let lastSpawn = 0;
    let lastX = -100;
    let lastY = -100;
    let rafId: number | null = null;

    const drawDiamond = (
      x: number,
      y: number,
      radius: number,
      alpha: number,
      colorPrefix: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `${colorPrefix}${alpha.toFixed(3)})`;
      ctx.shadowColor = `${colorPrefix}${(alpha * 0.85).toFixed(3)})`;
      ctx.shadowBlur = radius * 3.2;

      // Subtle 4-point literary star glint
      ctx.beginPath();
      const inner = radius * 0.28;
      for (let i = 0; i < 8; i += 1) {
        const angle = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? radius : inner;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;

        const progress = p.life / p.maxLife;
        const fade = Math.sin((1 - progress) * Math.PI * 0.5);
        const twinkle = 0.72 + 0.28 * Math.sin(p.life * 0.28 + p.twinklePhase);
        const alpha = p.alpha * fade * twinkle;

        if (alpha > 0.015) {
          drawDiamond(p.x, p.y, p.size * (0.65 + 0.35 * fade), alpha, p.color);
        }
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);

      if (now - lastSpawn < 38 || dist < 9) return;
      lastSpawn = now;
      lastX = e.clientX;
      lastY = e.clientY;

      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }

      const spread = 8;
      particles.push({
        x: e.clientX + (Math.random() - 0.5) * spread,
        y: e.clientY + (Math.random() - 0.5) * spread,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.25 - Math.random() * 0.45,
        size: 1.8 + Math.random() * 2.8,
        alpha: 0.42 + Math.random() * 0.36,
        life: 0,
        maxLife: 34 + Math.floor(Math.random() * 26),
        color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        twinklePhase: Math.random() * Math.PI * 2,
      });

      ensureLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 55,
      }}
    />
  );
};

export default CursorSparkles;
