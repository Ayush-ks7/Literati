import React, { useMemo, useRef, useEffect, useState, Component, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';
import {
  createPageTexture,
  createLeatherCoverTexture,
  createPageEdgesTexture,
  createGlyphTexture,
  createHaloTexture,
} from './bookTextures';
import { BookFallback } from './BookFallback';

/* ============================================================================
   WebGL Detection & Error Boundary Fallback
   ============================================================================ */

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.warn('3D Book scene fell back gracefully:', error.message);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* ============================================================================
   Curved Turning Page Mesh (Multi-segment animated breeze curvature)
   ============================================================================ */

interface TurningPageProps {
  index: number;
  totalPages: number;
  texture: THREE.CanvasTexture;
  backTexture: THREE.CanvasTexture;
  reducedMotion: boolean;
}

const PAGE_W = 2.02;
const PAGE_H = 2.86;
const SEG_X = 24;
const SEG_Y = 8;

const TurningPage: React.FC<TurningPageProps> = ({
  index,
  totalPages,
  texture,
  backTexture,
  reducedMotion,
}) => {
  const frontRef = useRef<THREE.Mesh>(null);
  const backRef = useRef<THREE.Mesh>(null);

  // Build fresh PlaneGeometries shifted so x=0 sits at the book spine
  const { frontGeo, backGeo, basePositions } = useMemo(() => {
    const f = new THREE.PlaneGeometry(PAGE_W, PAGE_H, SEG_X, SEG_Y);
    f.translate(PAGE_W / 2, 0, 0);
    const b = new THREE.PlaneGeometry(PAGE_W, PAGE_H, SEG_X, SEG_Y);
    b.translate(PAGE_W / 2, 0, 0);
    const base = new Float32Array(f.attributes.position.array);
    return { frontGeo: f, backGeo: b, basePositions: base };
  }, []);

  useEffect(() => {
    return () => {
      frontGeo.dispose();
      backGeo.dispose();
    };
  }, [frontGeo, backGeo]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const cycle = 9.5; // Slow, graceful turning rhythm
    const offset = (index / totalPages) * cycle;
    const raw = reducedMotion
      ? index / (totalPages + 0.5)
      : ((t + offset) % cycle) / cycle;

    // Ease into a gentle breeze pause on right side, smooth arc across, rest on left
    let progress = 0;
    if (reducedMotion) {
      progress = 0.08 + raw * 0.72;
    } else if (raw < 0.22) {
      progress = 0.02 + Math.sin(t * 0.9 + index) * 0.012;
    } else if (raw < 0.76) {
      const local = (raw - 0.22) / 0.54;
      progress = local * local * (3 - 2 * local); // smoothstep
    } else {
      progress = 0.985 + Math.sin(t * 0.8 + index) * 0.01;
    }

    const angle = progress * Math.PI; // 0 = right side, PI = left side
    const arcStrength = Math.sin(angle); // Peaks mid-turn
    const fPos = frontGeo.attributes.position as THREE.BufferAttribute;
    const bPos = backGeo.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < fPos.count; i += 1) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const u = bx / PAGE_W; // 0 at spine -> 1 at outer fore-edge
      const v = by / (PAGE_H / 2); // -1 bottom -> 1 top

      // Gentle upward S-curve arch across the page + fluttering corner in the breeze
      const arch =
        Math.sin(u * Math.PI) * (0.28 + arcStrength * 0.42) +
        Math.pow(u, 2.2) * Math.sin(t * 2.1 + index * 1.4 - v * 0.7) * (reducedMotion ? 0.01 : 0.055 * (0.3 + arcStrength));

      // Subtle paper sag near the top/bottom corners while turning
      const cornerCurl = u * u * v * 0.04 * arcStrength;

      // Rotate around the spine axis (z=0, x=0) with slight natural arch displacement
      const baseAngle = angle - Math.pow(u, 1.35) * 0.34 * arcStrength;
      const x = Math.cos(baseAngle) * bx;
      const z = Math.sin(baseAngle) * bx + arch * (0.7 + 0.3 * Math.cos(angle));
      const y = by + cornerCurl;

      // Offset back face minimally along normal to avoid z-fighting
      const eps = 0.004;
      const nx = -Math.sin(baseAngle) * eps;
      const nz = Math.cos(baseAngle) * eps;

      fPos.setXYZ(i, x + nx, y, z + nz);
      bPos.setXYZ(i, x - nx, y, z - nz);
    }

    fPos.needsUpdate = true;
    bPos.needsUpdate = true;
    frontGeo.computeVertexNormals();
    backGeo.computeVertexNormals();

    // Prevent z-stacking collisions between resting pages
    const stackLift = (index + 1) * 0.018;
    if (frontRef.current && backRef.current) {
      frontRef.current.position.z = 0.16 + stackLift;
      backRef.current.position.z = 0.16 + stackLift;
    }
  });

  return (
    <group>
      <mesh ref={frontRef} geometry={frontGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={texture}
          roughness={0.82}
          metalness={0.04}
          side={THREE.FrontSide}
        />
      </mesh>
      <mesh ref={backRef} geometry={backGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={backTexture}
          roughness={0.84}
          metalness={0.04}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
};

/* ============================================================================
   Loose Drifting Parchment Pages Around the Book
   ============================================================================ */

interface DriftingPageProps {
  orbitRadius: number;
  baseY: number;
  speed: number;
  phase: number;
  scale: number;
  texture: THREE.CanvasTexture;
  reducedMotion: boolean;
}

const DriftingLoosePage: React.FC<DriftingPageProps> = ({
  orbitRadius,
  baseY,
  speed,
  phase,
  scale,
  texture,
  reducedMotion,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.68, 0.94, 10, 6);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i += 1) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const curl = Math.sin(px * 3.8) * 0.08 + Math.cos(py * 2.4) * 0.04;
      pos.setZ(i, curl);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const angle = reducedMotion ? phase : t * speed + phase;
    meshRef.current.position.set(
      Math.cos(angle) * orbitRadius,
      baseY + Math.sin(angle * 1.4 + phase) * (reducedMotion ? 0.05 : 0.28),
      Math.sin(angle) * (orbitRadius * 0.55) - 0.35
    );
    meshRef.current.rotation.set(
      0.32 + Math.sin(t * 0.45 + phase) * (reducedMotion ? 0.05 : 0.26),
      angle * 0.45 + 0.5,
      Math.cos(t * 0.5 + phase) * (reducedMotion ? 0.05 : 0.28)
    );
  });

  return (
    <mesh ref={meshRef} geometry={geo} scale={scale}>
      <meshStandardMaterial
        map={texture}
        roughness={0.85}
        metalness={0.04}
        side={THREE.DoubleSide}
        transparent
        opacity={0.88}
      />
    </mesh>
  );
};

/* ============================================================================
   Floating Multilingual Serif Letters / Glyphs
   ============================================================================ */

const GLYPHS = ['W', 'O', 'R', 'D', 'S', 'क', 'अ', 'र', '✦', '§', '“', '”'];

const FloatingGlyphs: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const spritesRef = useRef<(THREE.Sprite | null)[]>([]);

  const items = useMemo(() => {
    return GLYPHS.map((glyph, i) => {
      const tex = createGlyphTexture(glyph, i % 3 === 0 ? '#67e8f9' : '#f0fdfa');
      const angle = (i / GLYPHS.length) * Math.PI * 2;
      return {
        tex,
        radius: 2.95 + (i % 4) * 0.52,
        y: -1.45 + ((i * 0.72) % 3.1),
        speed: 0.14 + (i % 3) * 0.05,
        phase: angle,
        size: i >= 8 ? 0.34 : 0.48 + (i % 2) * 0.1,
      };
    });
  }, []);

  useEffect(() => {
    return () => {
      items.forEach((item) => item.tex.dispose());
    };
  }, [items]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    spritesRef.current.forEach((sprite, i) => {
      if (!sprite) return;
      const item = items[i];
      const a = reducedMotion ? item.phase : item.phase + t * item.speed;
      sprite.position.set(
        Math.cos(a) * item.radius,
        item.y + Math.sin(t * 0.6 + item.phase) * (reducedMotion ? 0.04 : 0.24),
        Math.sin(a) * 1.45 - 0.15
      );
      const mat = sprite.material as THREE.SpriteMaterial;
      mat.opacity = 0.42 + Math.sin(t * 1.1 + i * 1.7) * 0.26;
    });
  });

  return (
    <group>
      {items.map((item, i) => (
        <sprite
          key={`${GLYPHS[i]}-${i}`}
          ref={(el) => {
            spritesRef.current[i] = el;
          }}
          scale={[item.size, item.size, 1]}
        >
          <spriteMaterial
            map={item.tex}
            transparent
            opacity={0.62}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  );
};

/* ============================================================================
   Main 3D Open Hardcover Book Assembly
   ============================================================================ */

const OpenBookModel: React.FC<{ reducedMotion: boolean; shiftRight: number }> = ({
  reducedMotion,
  shiftRight,
}) => {
  const bookGroupRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const textures = useMemo(() => {
    return {
      leftPage: createPageTexture('left', 1),
      rightPage: createPageTexture('right', 2),
      turningPages: [
        createPageTexture('turning', 3),
        createPageTexture('turning', 4),
        createPageTexture('turning', 5),
        createPageTexture('turning', 6),
        createPageTexture('turning', 7),
      ],
      leather: createLeatherCoverTexture(),
      edges: createPageEdgesTexture(),
      halo: createHaloTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.leftPage.dispose();
      textures.rightPage.dispose();
      textures.turningPages.forEach((t) => t.dispose());
      textures.leather.dispose();
      textures.edges.dispose();
      textures.halo.dispose();
    };
  }, [textures]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (bookGroupRef.current) {
      // Smooth mouse-tilt + gentle yaw sway
      const targetRotY = -0.32 + pointer.x * 0.28 + (reducedMotion ? 0 : Math.sin(t * 0.38) * 0.09);
      const targetRotX = -0.58 - pointer.y * 0.2 + (reducedMotion ? 0 : Math.cos(t * 0.45) * 0.045);
      const targetRotZ = 0.08 + pointer.x * 0.05;

      bookGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        bookGroupRef.current.rotation.y,
        targetRotY,
        0.055
      );
      bookGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        bookGroupRef.current.rotation.x,
        targetRotX,
        0.055
      );
      bookGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        bookGroupRef.current.rotation.z,
        targetRotZ,
        0.055
      );
      bookGroupRef.current.position.y =
        -0.12 + (reducedMotion ? 0 : Math.sin(t * 0.72) * 0.14);
    }

    if (ribbonRef.current && !reducedMotion) {
      ribbonRef.current.rotation.z = Math.sin(t * 1.4) * 0.08;
      ribbonRef.current.rotation.x = 0.22 + Math.cos(t * 1.1) * 0.06;
    }

    if (haloRef.current && !reducedMotion) {
      const pulse = 1 + Math.sin(t * 0.85) * 0.06;
      haloRef.current.scale.set(pulse, pulse, 1);
    }
  });

  // Materials for stacked gilded paper blocks
  const leftBlockMaterials = useMemo(() => {
    const edgeMat = new THREE.MeshStandardMaterial({
      map: textures.edges,
      roughness: 0.55,
      metalness: 0.35,
    });
    const topMat = new THREE.MeshStandardMaterial({
      map: textures.leftPage,
      roughness: 0.82,
      metalness: 0.03,
    });
    const baseMat = new THREE.MeshStandardMaterial({
      color: '#D5C3A1',
      roughness: 0.88,
    });
    return [edgeMat, edgeMat, edgeMat, edgeMat, topMat, baseMat];
  }, [textures]);

  const rightBlockMaterials = useMemo(() => {
    const edgeMat = new THREE.MeshStandardMaterial({
      map: textures.edges,
      roughness: 0.55,
      metalness: 0.35,
    });
    const topMat = new THREE.MeshStandardMaterial({
      map: textures.rightPage,
      roughness: 0.82,
      metalness: 0.03,
    });
    const baseMat = new THREE.MeshStandardMaterial({
      color: '#D5C3A1',
      roughness: 0.88,
    });
    return [edgeMat, edgeMat, edgeMat, edgeMat, topMat, baseMat];
  }, [textures]);

  useEffect(() => {
    return () => {
      leftBlockMaterials.forEach((m) => m.dispose());
      rightBlockMaterials.forEach((m) => m.dispose());
    };
  }, [leftBlockMaterials, rightBlockMaterials]);

  const coverW = 2.26;
  const coverH = 3.12;
  const coverDepth = 0.08;
  const blockW = 2.04;
  const blockH = 2.88;
  const blockDepth = 0.24;

  return (
    <group position={[shiftRight, 0.05, 0]}>
      {/* Magical warm backlight halo behind the floating book */}
      <mesh ref={haloRef} position={[0, 0.1, -1.55]}>
        <planeGeometry args={[7.8, 7.8]} />
        <meshBasicMaterial
          map={textures.halo}
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Main animated book group */}
      <Float
        speed={reducedMotion ? 0 : 1.15}
        rotationIntensity={reducedMotion ? 0 : 0.1}
        floatIntensity={reducedMotion ? 0 : 0.22}
      >
        <group ref={bookGroupRef} rotation={[-0.58, -0.32, 0.08]}>
          {/* Spine & Raised Leather Bands */}
          <mesh position={[0, 0, -0.06]} castShadow receiveShadow>
            <boxGeometry args={[0.38, coverH, 0.14]} />
            <meshStandardMaterial color="#083244" roughness={0.62} metalness={0.2} />
          </mesh>
          {[-1.12, -0.56, 0, 0.56, 1.12].map((bandY) => (
            <mesh key={bandY} position={[0, bandY, -0.135]}>
              <boxGeometry args={[0.4, 0.065, 0.04]} />
              <meshStandardMaterial color="#67e8f9" roughness={0.3} metalness={0.78} />
            </mesh>
          ))}

          {/* Left Hardcover Board */}
          <group position={[-0.14, 0, -0.02]} rotation={[0, -0.08, 0]}>
            <mesh position={[-coverW / 2, 0, -0.02]} castShadow receiveShadow>
              <boxGeometry args={[coverW, coverH, coverDepth]} />
              <meshStandardMaterial
                map={textures.leather}
                roughness={0.62}
                metalness={0.18}
              />
            </mesh>
            {/* Brass corner protectors */}
            {[
              [-coverW + 0.09, coverH / 2 - 0.09],
              [-coverW + 0.09, -coverH / 2 + 0.09],
            ].map(([cx, cy], idx) => (
              <mesh key={idx} position={[cx, cy, 0.025]}>
                <boxGeometry args={[0.2, 0.2, 0.03]} />
                <meshStandardMaterial color="#B79560" roughness={0.28} metalness={0.85} />
              </mesh>
            ))}
            {/* Left Thick Page Block */}
            <mesh
              position={[-blockW / 2 - 0.02, 0, blockDepth / 2 + 0.02]}
              material={leftBlockMaterials}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[blockW, blockH, blockDepth]} />
            </mesh>
          </group>

          {/* Right Hardcover Board */}
          <group position={[0.14, 0, -0.02]} rotation={[0, 0.08, 0]}>
            <mesh position={[coverW / 2, 0, -0.02]} castShadow receiveShadow>
              <boxGeometry args={[coverW, coverH, coverDepth]} />
              <meshStandardMaterial
                map={textures.leather}
                roughness={0.62}
                metalness={0.18}
              />
            </mesh>
            {/* Brass corner protectors */}
            {[
              [coverW - 0.09, coverH / 2 - 0.09],
              [coverW - 0.09, -coverH / 2 + 0.09],
            ].map(([cx, cy], idx) => (
              <mesh key={idx} position={[cx, cy, 0.025]}>
                <boxGeometry args={[0.2, 0.2, 0.03]} />
                <meshStandardMaterial color="#B79560" roughness={0.28} metalness={0.85} />
              </mesh>
            ))}
            {/* Right Thick Page Block */}
            <mesh
              position={[blockW / 2 + 0.02, 0, blockDepth / 2 + 0.02]}
              material={rightBlockMaterials}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[blockW, blockH, blockDepth]} />
            </mesh>
          </group>

          {/* Center Spine Valley Shadow Bar */}
          <mesh position={[0, 0, 0.145]}>
            <boxGeometry args={[0.16, blockH, 0.04]} />
            <meshStandardMaterial color="#061e2d" roughness={0.92} />
          </mesh>

          {/* Teal Silk Bookmark Ribbon */}
          <mesh ref={ribbonRef} position={[0.04, -1.78, 0.18]} rotation={[0.22, 0, 0]}>
            <planeGeometry args={[0.13, 1.05]} />
            <meshStandardMaterial
              color="#0d9488"
              roughness={0.5}
              metalness={0.22}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Gently Turning Curved Pages */}
          {textures.turningPages.map((tex, idx) => (
            <TurningPage
              key={idx}
              index={idx}
              totalPages={textures.turningPages.length}
              texture={tex}
              backTexture={textures.leftPage}
              reducedMotion={reducedMotion}
            />
          ))}
        </group>
      </Float>

      {/* Loose Drifting Parchment Pages */}
      <DriftingLoosePage
        orbitRadius={3.25}
        baseY={0.8}
        speed={0.18}
        phase={0.4}
        scale={0.78}
        texture={textures.turningPages[0]}
        reducedMotion={reducedMotion}
      />
      <DriftingLoosePage
        orbitRadius={3.55}
        baseY={-0.75}
        speed={0.15}
        phase={2.5}
        scale={0.65}
        texture={textures.turningPages[2]}
        reducedMotion={reducedMotion}
      />
      <DriftingLoosePage
        orbitRadius={2.95}
        baseY={1.35}
        speed={0.13}
        phase={4.3}
        scale={0.56}
        texture={textures.leftPage}
        reducedMotion={reducedMotion}
      />

      {/* Floating Multilingual Letters */}
      <FloatingGlyphs reducedMotion={reducedMotion} />

      {/* Luminous Cyan & White Dust Motes / Magical Sparkles */}
      <Sparkles
        count={reducedMotion ? 24 : 68}
        scale={[7.5, 5.4, 4.2]}
        size={2.6}
        speed={reducedMotion ? 0.04 : 0.28}
        opacity={0.72}
        color="#f0fdfa"
      />
      <Sparkles
        count={reducedMotion ? 16 : 42}
        scale={[5.6, 4.2, 3.2]}
        size={3.4}
        speed={reducedMotion ? 0.03 : 0.22}
        opacity={0.82}
        color="#22d3ee"
      />
    </group>
  );
};

/* ============================================================================
   Public Exported Hero Canvas Component
   ============================================================================ */

interface FloatingBookSceneProps {
  reducedMotion?: boolean;
}

export const FloatingBookScene: React.FC<FloatingBookSceneProps> = ({ reducedMotion = false }) => {
  const [webglReady] = useState<boolean>(() => detectWebGL());
  const [contextLost, setContextLost] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!webglReady || contextLost) {
    return <BookFallback />;
  }

  return (
    <SceneErrorBoundary fallback={<BookFallback />}>
      <div className="literati-three-canvas-wrap" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.2, isDesktop ? 6.6 : 8.1], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            gl.domElement.addEventListener('webglcontextlost', handleLost, false);
          }}
        >
          {/* Refined teal/deep-blue/white literary lighting rig */}
          <ambientLight intensity={0.52} color="#e0f2fe" />
          <hemisphereLight args={['#e0f2fe', '#062535', 0.65]} />
          <directionalLight
            position={[4.2, 6.2, 5.5]}
            intensity={1.75}
            color="#f0fdfa"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight
            position={[isDesktop ? 1.5 : 0, 1.4, 2.2]}
            intensity={1.65}
            distance={10}
            color="#67e8f9"
          />
          <pointLight
            position={[-3.2, -1.6, -1.4]}
            intensity={1.05}
            distance={9}
            color="#0d9488"
          />
          <pointLight
            position={[3.4, -1.8, 1.2]}
            intensity={0.55}
            distance={8}
            color="#0284c7"
          />

          <OpenBookModel reducedMotion={reducedMotion} shiftRight={isDesktop ? 0.55 : 0} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
};

export default FloatingBookScene;
