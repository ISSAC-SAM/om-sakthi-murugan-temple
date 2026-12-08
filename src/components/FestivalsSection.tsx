import type { Language, TempleHomepageContent } from '../types/temple';

interface FestivalsSectionProps {
  language: Language;
  festivals: TempleHomepageContent['festivals'];
}

export function FestivalsSection({ language, festivals }: FestivalsSectionProps) {
  return (
    <section
      id="festivals"
      className="border-y border-light-outline-variant bg-light-surface-container-low py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-2 text-center">
          <span
            lang={language}
            className="font-label text-[13px] font-bold uppercase tracking-wider text-light-secondary"
          >
            {festivals.label}
          </span>
          <h2
            lang={language}
            className="font-headline text-[26px] font-semibold leading-8 text-light-primary md:text-4xl md:leading-[44px]"
          >
            {festivals.heading}
          </h2>
          <p lang={language} className="font-tamil text-base leading-relaxed text-light-secondary">
            {festivals.tamilSubheading}
          </p>
          <p lang={language} className="font-body text-base leading-6 text-light-on-surface-variant">
            {festivals.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {festivals.items.map((festival) => (
            <article
              key={festival.id}
              className="flex h-full flex-col overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-sm"
            >
              <img
                src={festival.image}
                alt={festival.imageAlt}
                className="aspect-[4/3] w-full bg-light-surface-container object-cover"
              />
              <div className="flex flex-1 flex-col gap-2 p-6">
                <span
                  lang={language}
                  className="self-start rounded-full border border-temple-gold/40 bg-light-tertiary-container px-2.5 py-0.5 font-label text-xs font-bold text-light-on-tertiary-container"
                >
                  {festival.dateBadge}
                </span>
                <h3
                  lang={language}
                  className="font-headline text-[22px] font-semibold leading-7 text-light-primary"
                >
                  {festival.title}
                </h3>
                <p
                  lang={language}
                  className="font-body text-base leading-6 text-light-on-surface-variant"
                >
                  {festival.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
