import type { Language, TempleHomepageContent } from '../types/temple';
import { TempleIcon } from './TempleIcon';

interface ContactSectionProps {
  language: Language;
  contact: TempleHomepageContent['contact'];
}

export function ContactSection({ language, contact }: ContactSectionProps) {
  return (
    <section id="contact" className="bg-light-surface py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-1 text-center">
          <span
            lang={language}
            className="font-label text-[13px] font-bold uppercase tracking-wider text-light-secondary"
          >
            {contact.label}
          </span>
          <h2
            lang={language}
            className="font-headline text-[26px] font-semibold leading-8 text-light-primary md:text-4xl md:leading-[44px]"
          >
            {contact.heading}
          </h2>
          <p lang={language} className="font-tamil text-base leading-relaxed text-light-secondary">
            {contact.tamilSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex items-start gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm">
              <TempleIcon name="location" className="h-6 w-6 shrink-0 text-light-secondary" />
              <div>
                <h3
                  lang={language}
                  className="mb-1 font-headline text-[22px] font-semibold text-light-primary"
                >
                  {contact.addressTitle}
                </h3>
                <p
                  lang={language}
                  className="font-body text-base leading-6 text-light-on-surface-variant"
                >
                  {contact.addressBody}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm">
              <TempleIcon name="phone" className="h-6 w-6 shrink-0 text-light-secondary" />
              <div>
                <h3
                  lang={language}
                  className="mb-1 font-headline text-[22px] font-semibold text-light-primary"
                >
                  {contact.phoneTitle}
                </h3>
                <p
                  lang={language}
                  className="font-body text-base leading-6 tabular-nums text-light-on-surface-variant"
                >
                  {contact.phoneBody}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm">
              <TempleIcon name="clock" className="h-6 w-6 shrink-0 text-light-secondary" />
              <div>
                <h3
                  lang={language}
                  className="mb-1 font-headline text-[22px] font-semibold text-light-primary"
                >
                  {contact.hoursTitle}
                </h3>
                <p
                  lang={language}
                  className="font-body text-base leading-6 text-light-on-surface-variant"
                >
                  {contact.hoursBody}
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps Placeholder */}
          <div className="lg:col-span-7">
            <div className="flex h-full min-h-72 flex-col items-center justify-center gap-2 rounded-md border border-light-outline-variant bg-light-surface-container p-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-temple-gold bg-light-surface-container-lowest text-light-secondary shadow-sm">
                <TempleIcon name="map" className="h-7 w-7" />
              </div>
              <h3
                lang={language}
                className="font-headline text-[22px] font-semibold text-light-primary"
              >
                {contact.mapTitle}
              </h3>
              <p
                lang={language}
                className="max-w-md font-body text-base leading-6 text-light-on-surface-variant"
              >
                {contact.mapBody}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
