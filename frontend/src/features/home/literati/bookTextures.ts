import * as THREE from 'three';

function createCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/**
 * Generates an aged cream parchment texture with delicate editorial serif lines,
 * illuminated drop cap, ornamental antique-gold borders, and subtle gutter shading.
 */
export function createPageTexture(variant: 'left' | 'right' | 'turning', seed = 0): THREE.CanvasTexture {
  const width = 512;
  const height = 704;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Rich warm parchment base gradient
    const baseGrad = ctx.createLinearGradient(0, 0, width, 0);
    if (variant === 'left') {
      baseGrad.addColorStop(0, '#E0D1B4');
      baseGrad.addColorStop(0.84, '#ECE1CB');
      baseGrad.addColorStop(0.95, '#CDB894');
      baseGrad.addColorStop(1, '#9A815D');
    } else {
      baseGrad.addColorStop(0, '#9A815D');
      baseGrad.addColorStop(0.06, '#CDB894');
      baseGrad.addColorStop(0.18, '#ECE1CB');
      baseGrad.addColorStop(1, '#DFCFAD');
    }
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle organic parchment grain speckles
    for (let i = 0; i < 1800; i += 1) {
      const x = ((i * 73 + seed * 97) % width);
      const y = ((i * 191 + seed * 53) % height);
      const alpha = (i % 7) * 0.008 + 0.015;
      ctx.fillStyle = i % 3 === 0 ? `rgba(41, 27, 27, ${alpha})` : `rgba(183, 149, 96, ${alpha * 0.9})`;
      ctx.fillRect(x, y, i % 5 === 0 ? 2 : 1, 1);
    }

    // Soft vignette edges
    const edgeGrad = ctx.createRadialGradient(width / 2, height / 2, 120, width / 2, height / 2, 460);
    edgeGrad.addColorStop(0, 'rgba(255, 250, 238, 0.14)');
    edgeGrad.addColorStop(1, 'rgba(72, 48, 30, 0.16)');
    ctx.fillStyle = edgeGrad;
    ctx.fillRect(0, 0, width, height);

    // Fine silver-teal double border frame
    const padX = variant === 'left' ? 44 : 56;
    const padRight = variant === 'left' ? 56 : 44;
    const frameW = width - padX - padRight;
    ctx.strokeStyle = 'rgba(14, 116, 144, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(padX, 42, frameW, height - 84);
    ctx.strokeStyle = 'rgba(13, 148, 136, 0.25)';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(padX + 6, 48, frameW - 12, height - 96);

    // Ornamental corner diamonds
    const corners = [
      [padX, 42],
      [padX + frameW, 42],
      [padX, height - 42],
      [padX + frameW, height - 42],
    ];
    ctx.fillStyle = '#B79560';
    corners.forEach(([cx, cy]) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-3, -3, 6, 6);
      ctx.restore();
    });

    // Running header
    ctx.fillStyle = 'rgba(109, 38, 56, 0.72)';
    ctx.font = 'italic 16px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    const headerText =
      variant === 'left'
        ? 'LITERATI  •  NIT RAIPUR'
        : variant === 'turning'
          ? 'WORLD  OF  WORDS'
          : 'FOLIO  OF  IDEAS';
    ctx.fillText(headerText, padX + frameW / 2, 82);

    // Divider flourish
    ctx.strokeStyle = 'rgba(183, 149, 96, 0.7)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX + 60, 96);
    ctx.lineTo(padX + frameW - 60, 96);
    ctx.stroke();

    if (variant === 'left') {
      // Poetic epigraph & emblem on left spread
      ctx.fillStyle = '#6D2638';
      ctx.font = '600 28px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('“Where Ideas', padX + frameW / 2, 195);
      ctx.fillText('Find Their Voice.”', padX + frameW / 2, 232);

      // Minimal decorative botanical/sunburst crest
      ctx.save();
      ctx.translate(padX + frameW / 2, 336);
      ctx.strokeStyle = '#B79560';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.stroke();
      // Fountain nib motif
      ctx.fillStyle = '#6D2638';
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(13, 6);
      ctx.lineTo(6, 22);
      ctx.lineTo(-6, 22);
      ctx.lineTo(-13, 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#E9DDC5';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.lineTo(0, 3);
      ctx.stroke();
      ctx.fillStyle = '#E9DDC5';
      ctx.beginPath();
      ctx.arc(0, 5, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Delicate editorial stanza lines
      const lines = [
        'In quiet margins, worlds awaken,',
        'In whispered ink, new horizons bloom.',
        'Where stories meet across warm tables,',
        'No voice is lost within the gloom.',
      ];
      ctx.fillStyle = 'rgba(41, 27, 27, 0.78)';
      ctx.font = 'italic 16px Georgia, serif';
      lines.forEach((line, idx) => {
        ctx.fillText(line, padX + frameW / 2, 444 + idx * 32);
      });

      // Small multilingual line
      ctx.fillStyle = 'rgba(82, 99, 78, 0.8)';
      ctx.font = '15px Georgia, serif';
      ctx.fillText('शब्द • Verse • दास्तान • Tale', padX + frameW / 2, 594);
    } else {
      // Right / turning page with illuminated drop cap and crisp text lines
      const contentX = padX + 26;
      const contentW = frameW - 52;

      // Illuminated drop cap box
      ctx.fillStyle = 'rgba(109, 38, 56, 0.92)';
      ctx.fillRect(contentX, 126, 62, 62);
      ctx.strokeStyle = '#B79560';
      ctx.lineWidth = 2;
      ctx.strokeRect(contentX + 3, 129, 56, 56);
      ctx.fillStyle = '#E9DDC5';
      ctx.font = '700 44px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(variant === 'turning' && seed % 2 === 1 ? 'S' : 'E', contentX + 31, 173);

      // Opening lines beside drop cap
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(41, 27, 27, 0.85)';
      ctx.font = '15px Georgia, serif';
      const openingLines =
        variant === 'turning' && seed % 2 === 1
          ? [
              'tories travel softly when the',
              'lamp burns low and pages stir.',
              'Each stanza leaves a golden',
            ]
          : [
              'very word opens a doorway',
              'into rooms built of memory,',
              'wonder, and shared curiosity.',
            ];
      openingLines.forEach((line, idx) => {
        ctx.fillText(line, contentX + 74, 144 + idx * 23);
      });

      // Realistic typographic body lines (subtle varied widths)
      ctx.fillStyle = 'rgba(41, 27, 27, 0.62)';
      let y = 216;
      for (let i = 0; i < 16; i += 1) {
        if (i === 7) {
          y += 16;
          // Ornamental chapter dot break
          ctx.fillStyle = '#B79560';
          ctx.textAlign = 'center';
          ctx.font = '16px Georgia, serif';
          ctx.fillText('✦   ✦   ✦', contentX + contentW / 2, y - 4);
          y += 18;
          ctx.fillStyle = 'rgba(41, 27, 27, 0.62)';
          continue;
        }
        const wave = Math.sin(i * 1.9 + seed * 1.3) * 0.14;
        const lineW = i === 6 || i === 15 ? contentW * 0.56 : contentW * (0.88 + wave * 0.5);
        // Subtle variable word bars for crisp legibility at any 3D angle
        let cursor = contentX;
        while (cursor < contentX + lineW - 14) {
          const segW = 14 + (((cursor * 13 + i * 29 + seed * 17) % 34));
          const drawW = Math.min(segW, contentX + lineW - cursor);
          ctx.fillRect(cursor, y, drawW, 3.6);
          cursor += drawW + 7;
        }
        y += 22;
      }
    }

    // Folio page number
    ctx.fillStyle = 'rgba(109, 38, 56, 0.62)';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    const num = variant === 'left' ? 'xii' : `${13 + seed}`;
    ctx.fillText(`— ${num} —`, padX + frameW / 2, height - 56);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a deep burgundy leather cover texture with antique gold foil filigree.
 */
export function createLeatherCoverTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 512;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#0d4a60');
    grad.addColorStop(0.5, '#0a3347');
    grad.addColorStop(1, '#041d2c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle leather grain pebbles
    for (let i = 0; i < 4200; i += 1) {
      const x = (i * 137) % width;
      const y = (i * 251) % height;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(2, 12, 20, 0.2)' : 'rgba(103, 232, 249, 0.05)';
      ctx.fillRect(x, y, 2, 2);
    }

    // Silver-cyan foil embossed double border
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.85)';
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 22, width - 44, height - 44);
    ctx.lineWidth = 1.6;
    ctx.strokeRect(36, 36, width - 72, height - 72);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a finely stacked gilded page-edge texture for the thick paper blocks.
 */
export function createPageEdgesTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 128;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#D7C39A';
    ctx.fillRect(0, 0, width, height);

    for (let y = 0; y < height; y += 2) {
      const shade = y % 6 === 0 ? '#A98A56' : y % 4 === 0 ? '#C9B286' : '#E9DDC5';
      ctx.fillStyle = shade;
      ctx.fillRect(0, y, width, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a crisp glowing serif letter sprite texture (multilingual mix!).
 */
export function createGlyphTexture(glyph: string, color = '#E9DDC5'): THREE.CanvasTexture {
  const size = 128;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const glow = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, 54);
    glow.addColorStop(0, 'rgba(103, 232, 249, 0.36)');
    glow.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 600 66px "Cormorant Garamond", Georgia, serif';
    ctx.shadowColor = 'rgba(34, 211, 238, 0.85)';
    ctx.shadowBlur = 12;
    ctx.fillText(glyph, size / 2, size / 2 + 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft radial warm halo glow texture for behind the floating book.
 */
export function createHaloTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(224, 242, 254, 0.56)');
    grad.addColorStop(0.28, 'rgba(34, 211, 238, 0.34)');
    grad.addColorStop(0.58, 'rgba(13, 148, 136, 0.24)');
    grad.addColorStop(1, 'rgba(4, 19, 29, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
