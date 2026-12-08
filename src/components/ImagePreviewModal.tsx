import { useEffect } from 'react';
import type { GalleryItem, Language } from '../types/temple';
import { TempleIcon } from './TempleIcon';

interface ImagePreviewModalProps {
  item: GalleryItem | null;
  language: Language;
  closeLabel: string;
  onClose: () => void;
}

export function ImagePreviewModal({
  item,
  language,
  closeLabel,
  onClose,
}: ImagePreviewModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-caption"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-xl">
        <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant px-6 py-4">
          <span
            lang={language}
            className="rounded-full border border-temple-gold/40 bg-light-tertiary-container px-3 py-1 font-label text-xs font-bold text-light-on-tertiary-container"
          >
            {item.categoryLabel}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex h-10 w-10 items-center justify-center rounded border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
          >
            <TempleIcon name="close" className="h-5 w-5" />
          </button>
        </div>

        <div className="bg-light-surface-container">
          <img
            src={item.image}
            alt={item.imageAlt}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-6">
          <p
            id="gallery-modal-caption"
            lang={language}
            className="font-body text-base leading-6 text-light-on-surface"
          >
            {item.modalCaption}
          </p>
          <button
            type="button"
            onClick={onClose}
            lang={language}
            className="min-h-10 shrink-0 rounded border border-light-primary px-4 py-2 font-label text-[13px] font-bold text-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
