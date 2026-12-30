import React, { useId } from 'react';
import './GlassSurface.css';

export interface GlassSurfaceProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  borderRadius?: number;
  blur?: number;
  saturation?: number;
  refraction?: number;
  opacity?: number;
  distortionScale?: number;
  as?: 'div' | 'header' | 'nav' | 'section' | 'article';
}

/**
 * GlassSurface — React Bits inspired liquid glass panel.
 * Combines an SVG displacement/refraction filter (Chromium) with crisp
 * multi-layer backdrop blur, specular rim highlight, and translucent teal-blue tint.
 */
export const GlassSurface: React.FC<GlassSurfaceProps> = ({
  children,
  className = '',
  style,
  borderRadius = 20,
  blur = 18,
  saturation = 1.45,
  refraction = 18,
  opacity = 0.58,
  distortionScale = 0.018,
  as: Component = 'div',
}) => {
  const rawId = useId();
  const filterId = `glass-refraction-${rawId.replace(/:/g, '')}`;

  const cssVars = {
    '--glass-radius': `${borderRadius}px`,
    '--glass-blur': `${blur}px`,
    '--glass-sat': saturation,
    '--glass-opacity': opacity,
    '--glass-filter': `url(#${filterId})`,
    ...style,
  } as React.CSSProperties;

  return (
    <Component className={`rb-glass-surface has-refraction ${className}`} style={cssVars}>
      <svg
        className="rb-glass-svg-defs"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id={filterId}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={`${distortionScale} ${distortionScale * 1.45}`}
              numOctaves={2}
              seed={7}
              result="turbulence"
            />
            <feGaussianBlur
              in="turbulence"
              stdDeviation="2.5"
              result="softNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale={refraction}
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feComponentTransfer in="displaced" result="brightened">
              <feFuncR type="linear" slope="1.03" />
              <feFuncG type="linear" slope="1.05" />
              <feFuncB type="linear" slope="1.07" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <span className="rb-glass-sheen" aria-hidden="true" />
      <span className="rb-glass-rim" aria-hidden="true" />
      <div className="rb-glass-content">{children}</div>
    </Component>
  );
};

export default GlassSurface;
