import { useState } from 'react';
import { ABOUT_IMAGE } from '../data/templeContent';
import type { Language, TempleHomepageContent } from '../types/temple';
import { TempleIcon } from './TempleIcon';

interface AboutSectionProps {
  language: Language;
  about: TempleHomepageContent['about'];
}

export function AboutSection({ language, about }: AboutSectionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="bg-light-surface py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-2 shadow-md">
              <img
                src={ABOUT_IMAGE}
                alt={about.imageAlt}
                className="aspect-[4/3] w-full rounded-md object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <span
              lang={language}
              className="font-label text-[13px] font-bold uppercase tracking-wider text-light-secondary"
            >
              {about.label}
            </span>

            <h2
              lang={language}
              className="font-headline text-[26px] font-semibold leading-8 text-light-primary md:text-4xl md:leading-[44px]"
            >
              {about.heading}
            </h2>

            <p lang={language} className="font-tamil text-base leading-relaxed text-light-secondary">
              {about.tamilSubheading}
            </p>

            <p lang={language} className="font-body text-base leading-6 text-light-on-surface-variant">
              {about.description}
            </p>

            <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-4">
              <p lang={language} className="mb-1 font-label text-xs font-bold text-light-primary">
                {about.placeholderTitle}
              </p>
              <p lang={language} className="font-body text-sm leading-5 text-light-on-surface-variant">
                {about.placeholderBody}
              </p>
            </div>

            {expanded && (
              <div className="rounded-md border border-temple-gold/40 bg-light-tertiary-container p-4">
                <p
                  lang={language}
                  className="font-body text-sm leading-5 text-light-on-tertiary-container"
                >
                  {about.expandedPlaceholderBody}
                </p>
              </div>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                lang={language}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded border border-light-primary bg-light-surface-container-lowest px-6 py-3 font-label text-[15px] font-bold text-light-primary transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold sm:w-auto"
              >
                <span>{expanded ? about.readLessLabel : about.readMoreLabel}</span>
                <TempleIcon name={expanded ? 'chevronUp' : 'chevronDown'} className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
