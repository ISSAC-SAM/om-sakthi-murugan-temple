import { useEffect, useState } from 'react';
import type { Language, PoojaService, TempleHomepageContent } from '../types/temple';
import { TempleIcon } from './TempleIcon';

interface ServicesSectionProps {
  language: Language;
  services: TempleHomepageContent['services'];
}

export function ServicesSection({ language, services }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<PoojaService | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  return (
    <section id="services" className="bg-light-surface py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-2 text-center">
          <span
            lang={language}
            className="font-label text-[13px] font-bold uppercase tracking-wider text-light-secondary"
          >
            {services.label}
          </span>
          <h2
            lang={language}
            className="font-headline text-[26px] font-semibold leading-8 text-light-primary md:text-4xl md:leading-[44px]"
          >
            {services.heading}
          </h2>
          <p lang={language} className="font-tamil text-base leading-relaxed text-light-secondary">
            {services.tamilSubheading}
          </p>
          <p lang={language} className="font-body text-base leading-6 text-light-on-surface-variant">
            {services.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((service) => (
            <article
              key={service.id}
              className="flex h-full flex-col justify-between overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-sm"
            >
              <div>
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-col gap-2 p-6">
                  <header>
                    <h3
                      lang={language}
                      className="font-headline text-[22px] font-semibold leading-7 text-light-primary"
                    >
                      {service.title}
                    </h3>
                    <p
                      lang={language}
                      className="font-body text-sm leading-5 text-light-secondary"
                    >
                      {service.timingPlaceholder}
                    </p>
                  </header>
                  <p
                    lang={language}
                    className="font-body text-base leading-6 text-light-on-surface-variant"
                  >
                    {service.summary}
                  </p>
                </div>
              </div>

              <footer className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  lang={language}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded border border-light-primary bg-light-surface-container-lowest px-4 py-2.5 font-label text-[13px] font-bold text-light-primary transition-colors duration-150 hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
                >
                  <span>{services.viewDetailsBtn}</span>
                  <TempleIcon name="arrowRight" className="h-4 w-4" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedService(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div className="flex max-h-[90vh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <h3
                id="service-modal-title"
                lang={language}
                className="font-headline text-[28px] font-semibold leading-9 text-light-primary"
              >
                {selectedService.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label={services.modalCloseBtn}
                className="flex h-10 w-10 items-center justify-center rounded border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
              >
                <TempleIcon name="close" className="h-5 w-5" />
              </button>
            </div>

            <p lang={language} className="font-body text-sm font-semibold text-light-secondary">
              {selectedService.timingPlaceholder}
            </p>

            <p
              lang={language}
              className="font-body text-base leading-6 text-light-on-surface-variant"
            >
              {selectedService.modalDescription}
            </p>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                lang={language}
                className="min-h-10 rounded border border-light-primary px-4 py-2 font-label text-[13px] font-bold text-light-primary hover:bg-light-surface-container-low"
              >
                {services.modalCloseBtn}
              </button>
              <a
                href="#booking"
                onClick={() => setSelectedService(null)}
                lang={language}
                className="inline-flex min-h-10 items-center rounded bg-light-secondary px-4 py-2 font-label text-[13px] font-bold text-light-on-secondary hover:bg-light-primary"
              >
                {services.modalBookBtn}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
