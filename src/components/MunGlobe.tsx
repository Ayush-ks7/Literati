import { useEffect, useRef, useState } from 'react';

function createContinentTexture(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Deep ocean base
  ctx.fillStyle = '#091426';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle graticule lines
  ctx.strokeStyle = 'rgba(200, 164, 93, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Continent polygons (equirectangular projection, [lon, lat] -> [x, y])
  const toXY = (lon: number, lat: number): [number, number] => [
    ((lon + 180) / 360) * canvas.width,
    ((90 - lat) / 180) * canvas.height,
  ];

  const drawLand = (coords: [number, number][]) => {
    ctx.beginPath();
    coords.forEach(([lon, lat], i) => {
      const [x, y] = toXY(lon, lat);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  ctx.fillStyle = 'rgba(200, 164, 93, 0.32)';
  ctx.strokeStyle = '#C8A45D';
  ctx.lineWidth = 1.6;

  // North America
  drawLand([
    [-168, 65], [-140, 70], [-100, 72], [-75, 62], [-55, 50], [-70, 42],
    [-80, 25], [-90, 20], [-84, 10], [-95, 16], [-105, 20], [-115, 32],
    [-125, 48], [-150, 60],
  ]);

  // South America
  drawLand([
    [-80, 10], [-60, 10], [-35, -5], [-38, -20], [-55, -35], [-68, -54],
    [-75, -45], [-72, -18], [-81, -4],
  ]);

  // Europe
  drawLand([
    [-10, 36], [-9, 44], [2, 51], [10, 56], [22, 68], [40, 68], [60, 68],
    [55, 52], [40, 45], [28, 41], [15, 38], [3, 43],
  ]);

  // Africa
  drawLand([
    [-17, 15], [-6, 36], [12, 37], [32, 31], [43, 12], [51, 12], [40, -10],
    [35, -25], [20, -35], [14, -22], [9, 4], [-8, 5],
  ]);

  // Asia
  drawLand([
    [40, 45], [60, 68], [100, 74], [145, 70], [175, 65], [160, 54],
    [140, 40], [122, 30], [110, 20], [104, 2], [96, 16], [80, 8],
    [68, 22], [55, 25], [44, 13], [35, 32],
  ]);

  // Australia
  drawLand([
    [114, -22], [130, -12], [142, -11], [153, -26], [148, -38],
    [136, -35], [115, -34],
  ]);

  // Antarctica
  drawLand([
    [-180, -70], [-90, -72], [0, -69], [90, -68], [180, -70],
    [180, -88], [-180, -88],
  ]);

  return canvas;
}

export default function MunGlobe() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cancelled = false;
    let frameId = 0;
    let cleanupFn: (() => void) | undefined;

    const init = async () => {
      try {
        const THREE = await import('three');
        if (cancelled) return;

        const width = container.clientWidth || 340;
        const height = container.clientHeight || 340;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.z = 3.15;

        const texture = new THREE.CanvasTexture(createContinentTexture());
        const globeGeo = new THREE.SphereGeometry(1, 48, 48);
        const globeMat = new THREE.MeshPhongMaterial({
          map: texture,
          specular: new THREE.Color('#C8A45D'),
          shininess: 18,
        });
        const globe = new THREE.Mesh(globeGeo, globeMat);
        globe.rotation.z = 0.15;
        scene.add(globe);

        // Subtle brass orbital ring
        const ringGeo = new THREE.RingGeometry(1.16, 1.175, 72);
        const ringMat = new THREE.MeshBasicMaterial({
          color: '#C8A45D',
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.38,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.4;
        scene.add(ring);

        scene.add(new THREE.AmbientLight('#F4F6FA', 0.85));
        const dirLight = new THREE.DirectionalLight('#FFE7B3', 1.1);
        dirLight.position.set(4, 3, 5);
        scene.add(dirLight);

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const animate = () => {
          if (!reduceMotion) {
            globe.rotation.y += 0.0032;
          }
          renderer.render(scene, camera);
          frameId = requestAnimationFrame(animate);
        };
        animate();

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || 340;
          const h = container.clientHeight || 340;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        cleanupFn = () => {
          window.removeEventListener('resize', onResize);
          cancelAnimationFrame(frameId);
          globeGeo.dispose();
          globeMat.dispose();
          ringGeo.dispose();
          ringMat.dispose();
          texture.dispose();
          renderer.dispose();
        };
      } catch {
        if (!cancelled) setWebglFailed(true);
      }
    };

    init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      cleanupFn?.();
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <svg viewBox="0 0 220 220" width="240" height="240" aria-label="World globe">
          <circle cx="110" cy="110" r="92" fill="#091426" stroke="#C8A45D" strokeWidth="2.5" />
          <ellipse cx="110" cy="110" rx="46" ry="92" fill="none" stroke="rgba(200,164,93,0.45)" strokeWidth="1.5" />
          <line x1="18" y1="110" x2="202" y2="110" stroke="rgba(200,164,93,0.45)" strokeWidth="1.5" />
          <line x1="32" y1="68" x2="188" y2="68" stroke="rgba(200,164,93,0.3)" strokeWidth="1.2" />
          <line x1="32" y1="152" x2="188" y2="152" stroke="rgba(200,164,93,0.3)" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />;
}
