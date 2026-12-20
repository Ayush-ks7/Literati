import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { GalleryImage } from '../data/literatiData';

interface ImageLightboxProps {
  image: GalleryImage | null;
  onClose: () => void;
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (image) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [image]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback light dismiss when <dialog closedby="any"> is unsupported
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const handlePointerDown = (e: PointerEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-dialog"
      aria-labelledby="lightbox-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {image && (
        <div className="lightbox-inner">
          <div className="lightbox-header">
            <h1 id="lightbox-title">{image.caption || image.alt}</h1>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close image preview"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="lightbox-stage">
            <img src={image.src} alt={image.alt} />
          </div>
          {image.caption && <div className="lightbox-caption">{image.caption}</div>}
        </div>
      )}
    </dialog>
  );
}

