import React, { useEffect, useRef, useState } from 'react';
import './SpecularButton.css';

export interface SpecularButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  radius?: number;
  tint?: string;
  tintOpacity?: number;
  blur?: number;
  textColor?: string;
  lineColor?: string;
  baseColor?: string;
  intensity?: number;
  idleIntensity?: number;
  shineSize?: number;
  shineFade?: number;
  thickness?: number;
  glow?: number;
  followMouse?: boolean;
  proximity?: number;
  autoAnimate?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, 'f').slice(0, 6);
  const num = parseInt(full, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

const VERT_SRC = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 vUv;

uniform vec2 uSize;
uniform float uRadius;
uniform float uAngle;
uniform float uStrength;
uniform float uShineSize;
uniform float uShineFade;
uniform float uThickness;
uniform float uGlow;
uniform vec3 uLineColor;
uniform vec3 uBaseColor;
uniform float uTime;

const float PI = 3.14159265359;

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float angleDiff(float a, float b) {
  float d = mod(a - b + PI, 2.0 * PI) - PI;
  return abs(d);
}

void main() {
  vec2 p = (vUv - 0.5) * uSize;
  float pad = 4.0;
  vec2 halfBox = max(uSize * 0.5 - pad, vec2(1.0));
  float r = min(uRadius, min(halfBox.x, halfBox.y));
  float d = sdRoundedBox(p, halfBox, r);

  float theta = atan(p.y, p.x);
  float diff1 = angleDiff(theta, uAngle);
  float diff2 = angleDiff(theta, uAngle + PI);
  float diff = min(diff1, diff2);

  float coreRad = uShineSize * PI / 180.0;
  float fadeRad = max(uShineFade * PI / 180.0, 0.05);
  float sweep = 1.0 - smoothstep(coreRad, coreRad + fadeRad, diff);

  // Subtle rim line around the rounded rectangle
  float halfStroke = max(uThickness * 0.5, 0.45);
  float edge = 1.0 - smoothstep(halfStroke - 0.5, halfStroke + 0.75, abs(d));

  // Soft outer/inner specular glow near the highlighted arc
  float glowBand = exp(-abs(d) * (0.28 / max(uGlow, 0.2))) * sweep * uGlow;
  float ambientEdge = edge * 0.55;
  float specEdge = edge * sweep * (1.25 * uStrength);

  // Gentle inner top-left glass sheen
  float innerMask = smoothstep(1.0, -1.0, d);
  float innerHighlight = innerMask * exp(d * 0.085) * sweep * 0.16 * uStrength;

  vec3 col = uBaseColor * ambientEdge;
  col += uLineColor * (specEdge + glowBand * 0.42 * uStrength + innerHighlight);

  float alpha = clamp(
    ambientEdge * 0.75 + specEdge * 0.95 + glowBand * 0.28 * uStrength + innerHighlight,
    0.0,
    1.0
  );

  // Subtle breathing shimmer so idle glass feels alive
  float shimmer = 0.94 + 0.06 * sin(uTime * 1.4);
  gl_FragColor = vec4(col * shimmer, alpha);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * SpecularButton — React Bits SpecularButton implementation.
 * Renders a glass surface with a shader-driven specular rim light that tracks
 * the cursor within proximity and smoothly falls back to an ambient idle angle.
 */
export const SpecularButton: React.FC<SpecularButtonProps> = ({
  children,
  size = 'lg',
  radius = 18,
  tint = '#ffffff',
  tintOpacity = 0.04,
  blur = 14,
  textColor = '#f5f5f5',
  lineColor = '#ffffff',
  baseColor = '#525252',
  intensity = 1,
  idleIntensity = 0.35,
  shineSize = 10,
  shineFade = 34,
  thickness = 1.2,
  glow = 1,
  followMouse = true,
  proximity = 250,
  autoAnimate = false,
  disabled = false,
  className = '',
  style,
  type = 'button',
  onClick,
  ...rest
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglActive, setWebglActive] = useState(true);

  const stateRef = useRef({
    targetAngle: -0.65,
    currentAngle: -0.65,
    targetStrength: idleIntensity,
    currentStrength: idleIntensity,
    hovered: false,
    cssAngle: -38,
    cssStrength: idleIntensity,
  });

  useEffect(() => {
    const btn = btnRef.current;
    const canvas = canvasRef.current;
    if (!btn || !canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [lr, lg, lb] = hexToRgb(lineColor);
    const [br, bg, bb] = hexToRgb(baseColor);

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });

    if (!gl) {
      setWebglActive(false);
    }

    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let vertShader: WebGLShader | null = null;
    let fragShader: WebGLShader | null = null;

    let uSize: WebGLUniformLocation | null = null;
    let uRadius: WebGLUniformLocation | null = null;
    let uAngle: WebGLUniformLocation | null = null;
    let uStrength: WebGLUniformLocation | null = null;
    let uShineSize: WebGLUniformLocation | null = null;
    let uShineFade: WebGLUniformLocation | null = null;
    let uThickness: WebGLUniformLocation | null = null;
    let uGlow: WebGLUniformLocation | null = null;
    let uLineColor: WebGLUniformLocation | null = null;
    let uBaseColor: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;

    if (gl) {
      vertShader = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      fragShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      program = gl.createProgram();
      if (vertShader && fragShader && program) {
        gl.attachShader(program, vertShader);
        gl.attachShader(program, fragShader);
        gl.linkProgram(program);
        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);
          buffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW
          );
          const posLoc = gl.getAttribLocation(program, 'aPosition');
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          uSize = gl.getUniformLocation(program, 'uSize');
          uRadius = gl.getUniformLocation(program, 'uRadius');
          uAngle = gl.getUniformLocation(program, 'uAngle');
          uStrength = gl.getUniformLocation(program, 'uStrength');
          uShineSize = gl.getUniformLocation(program, 'uShineSize');
          uShineFade = gl.getUniformLocation(program, 'uShineFade');
          uThickness = gl.getUniformLocation(program, 'uThickness');
          uGlow = gl.getUniformLocation(program, 'uGlow');
          uLineColor = gl.getUniformLocation(program, 'uLineColor');
          uBaseColor = gl.getUniformLocation(program, 'uBaseColor');
          uTime = gl.getUniformLocation(program, 'uTime');

          gl.uniform3f(uLineColor, lr, lg, lb);
          gl.uniform3f(uBaseColor, br, bg, bb);
          gl.uniform1f(uRadius, radius);
          gl.uniform1f(uShineSize, shineSize);
          gl.uniform1f(uShineFade, shineFade);
          gl.uniform1f(uThickness, thickness);
          gl.uniform1f(uGlow, glow);
        } else {
          setWebglActive(false);
          program = null;
        }
      } else {
        setWebglActive(false);
      }
    }

    const syncSize = () => {
      const rect = btn.getBoundingClientRect();
      const pad = 4;
      const w = Math.max(2, Math.ceil(rect.width + pad * 2));
      const h = Math.max(2, Math.ceil(rect.height + pad * 2));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (gl && program) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uSize, w, h);
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(btn);

    const onPointerMove = (e: PointerEvent) => {
      if (!followMouse || disabled || reducedMotion) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      const edgeDx = Math.max(0, Math.abs(dx) - rect.width * 0.5);
      const edgeDy = Math.max(0, Math.abs(dy) - rect.height * 0.5);
      const dist = Math.hypot(edgeDx, edgeDy);

      if (dist <= proximity) {
        const factor = 1 - dist / Math.max(1, proximity);
        stateRef.current.targetAngle = Math.atan2(-dy, dx);
        stateRef.current.targetStrength =
          idleIntensity + (intensity - idleIntensity) * Math.pow(factor, 0.72);
        btn.style.setProperty('--spec-angle', `${Math.atan2(dy, dx) * (180 / Math.PI) + 90}deg`);
      } else if (!stateRef.current.hovered) {
        stateRef.current.targetStrength = idleIntensity;
      }
    };

    const onPointerEnter = () => {
      stateRef.current.hovered = true;
      stateRef.current.targetStrength = intensity;
    };

    const onPointerLeave = () => {
      stateRef.current.hovered = false;
      stateRef.current.targetStrength = idleIntensity;
    };

    if (followMouse) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    btn.addEventListener('pointerenter', onPointerEnter);
    btn.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const startTime = performance.now();

    const shortestLerp = (cur: number, target: number, t: number) => {
      const diff = Math.atan2(Math.sin(target - cur), Math.cos(target - cur));
      return cur + diff * t;
    };

    const tick = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      const st = stateRef.current;

      if (autoAnimate && !st.hovered && !reducedMotion) {
        st.targetAngle = elapsed * 0.9;
      }

      st.currentAngle = shortestLerp(st.currentAngle, st.targetAngle, reducedMotion ? 1 : 0.14);
      st.currentStrength +=
        (st.targetStrength - st.currentStrength) * (reducedMotion ? 1 : 0.1);

      if (gl && program) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uAngle, st.currentAngle);
        gl.uniform1f(uStrength, st.currentStrength);
        gl.uniform1f(uTime, reducedMotion ? 0 : elapsed);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (followMouse) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      btn.removeEventListener('pointerenter', onPointerEnter);
      btn.removeEventListener('pointerleave', onPointerLeave);
      if (gl) {
        if (buffer) gl.deleteBuffer(buffer);
        if (vertShader) gl.deleteShader(vertShader);
        if (fragShader) gl.deleteShader(fragShader);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [
    radius,
    tint,
    tintOpacity,
    lineColor,
    baseColor,
    intensity,
    idleIntensity,
    shineSize,
    shineFade,
    thickness,
    glow,
    followMouse,
    proximity,
    autoAnimate,
    disabled,
  ]);

  const [tr, tg, tb] = hexToRgb(tint);
  const tintRgba = `rgba(${Math.round(tr * 255)}, ${Math.round(tg * 255)}, ${Math.round(tb * 255)}, ${tintOpacity})`;

  const cssVars = {
    '--spec-radius': `${radius}px`,
    '--spec-tint': tintRgba,
    '--spec-text': textColor,
    '--spec-line': lineColor,
    '--spec-base': baseColor,
    '--spec-blur': `${blur}px`,
    ...style,
  } as React.CSSProperties;

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`rb-specular-btn rb-specular-${size} ${webglActive ? 'has-webgl' : 'fallback-css'} ${className}`}
      style={cssVars}
      {...rest}
    >
      <canvas ref={canvasRef} className="rb-specular-canvas" aria-hidden="true" />
      <span className="rb-specular-glass" aria-hidden="true" />
      <span className="rb-specular-label">{children}</span>
    </button>
  );
};

export default SpecularButton;
