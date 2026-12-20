import type { GalleryImage } from '../data/literatiData';

interface GalleryStripProps {
  images: GalleryImage[];
  onSelect: (img: GalleryImage) => void;
  ariaLabel?: string;
}

export function GalleryStrip({ images, onSelect, ariaLabel = 'Event gallery' }: GalleryStripProps) {
  if (!images.length) return null;

  return (
    <div className="gallery-grid" role="group" aria-label={ariaLabel}>
      {images.map((img, idx) => (
        <button
          key={`${img.src}-${idx}`}
          type="button"
          className={`gallery-thumb ${img.orientation === 'portrait' ? 'gallery-thumb-portrait' : ''} ${
            img.contain ? 'gallery-thumb-contain' : ''
          }`}
          onClick={() => onSelect(img)}
          aria-label={`View larger image: ${img.caption || img.alt}`}
        >
          <img src={img.src} alt={img.alt} loading="lazy" />
        </button>
      ))}
    </div>
  );
}

