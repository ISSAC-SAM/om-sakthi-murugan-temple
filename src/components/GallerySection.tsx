import { useState } from 'react';
import type { GalleryCategory, GalleryItem, Language, TempleHomepageContent } from '../types/temple';
import { ImagePreviewModal } from './ImagePreviewModal';
import { TempleIcon } from './TempleIcon';

interface GallerySectionProps {
  language: Language;
  gallery: TempleHomepageContent['gallery'];
}

export function GallerySection({ language, gallery }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? gallery.items
      : gallery.items.filter((item) => item.category === activeCategory);

  const activePreviewItem: GalleryItem | null =
    gallery.items.find((item) => item.id === previewItemId) ?? null;

  return (
    <section id="gallery" className="bg-light-surface py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-1">
            <span
              lang={language}
              className="font-label text-[13px] font-bold uppercase tracking-wider text-light-secondary"
            >
              {gallery.label}
            </span>
            <h2
              lang={language}
              className="font-headline text-[26px] font-semibold leading-8 text-light-primary md:text-4xl md:leading-[44px]"
            >
              {gallery.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Gallery Categories">
            {gallery.filters.map((filter) => {
              const isSelected = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  lang={language}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`min-h-10 rounded-full px-4 py-2 font-label text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-sm"
            >
              <button
                type="button"
                onClick={() => setPreviewItemId(item.id)}
                className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
              >
                <div className="overflow-hidden bg-light-surface-container">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 p-4 font-body text-sm text-light-on-surface-variant">
                  <span lang={language}>{item.caption}</span>
                  <TempleIcon name="zoomIn" className="h-4 w-4 shrink-0 text-light-primary" />
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      <ImagePreviewModal
        item={activePreviewItem}
        language={language}
        closeLabel={gallery.closePreviewLabel}
        onClose={() => setPreviewItemId(null)}
      />
    </section>
  );
}
