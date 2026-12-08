import { DEITY_IMAGE } from '../data/templeContent';
import type { Language, TempleHomepageContent } from '../types/temple';
import { TempleIcon } from './TempleIcon';

interface DeitySectionProps {
  language: Language;
  deity: TempleHomepageContent['deity'];
}

export function DeitySection({ language, deity }: DeitySectionProps) {
  return (
    <section
      id="deities"
      className="border-y border-light-outline-variant bg-light-surface-container-low py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-7">
            <span
              lang={language}
              className="font-label text-[13px] font-bold uppercase tracking-wider text-light-secondary"
            >
              {deity.label}
            </span>

            <h2
              lang={language}
              className="font-headline text-[26px] font-semibold leading-8 text-light-primary md:text-4xl md:leading-[44px]"
            >
              {deity.heading}
            </h2>

            <p
              lang={language}
              className="font-tamil text-2xl font-semibold leading-8 text-light-secondary"
            >
              {deity.tamilSubheading}
            </p>

            <p lang={language} className="font-body text-base leading-6 text-light-on-surface-variant">
              {deity.description}
            </p>

            <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4">
                <div className="mb-1 flex items-center gap-2">
                  <TempleIcon name="flare" className="h-5 w-5 shrink-0 text-temple-gold" />
                  <h3
                    lang={language}
                    className="font-headline text-[22px] font-semibold text-light-primary"
                  >
                    {deity.sacredVelTitle}
                  </h3>
                </div>
                <p
                  lang={language}
                  className="font-body text-sm leading-5 text-light-on-surface-variant"
                >
                  {deity.sacredVelBody}
                </p>
              </div>

              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4">
                <div className="mb-1 flex items-center gap-2">
                  <TempleIcon name="lotus" className="h-5 w-5 shrink-0 text-temple-gold" />
                  <h3
                    lang={language}
                    className="font-headline text-[22px] font-semibold text-light-primary"
                  >
                    {deity.devotionalGraceTitle}
                  </h3>
                </div>
                <p
                  lang={language}
                  className="font-body text-sm leading-5 text-light-on-surface-variant"
                >
                  {deity.devotionalGraceBody}
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="overflow-hidden rounded-lg border-2 border-temple-gold/50 bg-light-surface-container-lowest p-2 shadow-md">
              <img
                src={DEITY_IMAGE}
                alt={deity.imageAlt}
                className="aspect-[4/3] w-full rounded-md object-cover lg:aspect-[3/4]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
