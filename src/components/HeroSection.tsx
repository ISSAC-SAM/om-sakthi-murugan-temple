import { HERO_IMAGE } from '../data/templeContent';
import type { Language, TempleHomepageContent } from '../types/temple';
import { TempleIcon } from './TempleIcon';

interface HeroSectionProps {
  language: Language;
  hero: TempleHomepageContent['hero'];
}

export function HeroSection({ language, hero }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-light-primary">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt={hero.imageAlt}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-light-primary/80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="flex max-w-3xl flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-temple-gold/70 bg-light-primary-container/95 px-3.5 py-1.5 text-light-on-primary-container">
            <TempleIcon name="sparkles" className="h-4 w-4 text-temple-gold" />
            <span lang={language} className="font-label text-xs font-bold tracking-wide">
              {hero.eyebrow}
            </span>
          </div>

          <h1
            lang={language}
            className="font-display text-3xl font-bold leading-tight text-light-on-primary sm:text-5xl lg:text-[56px] lg:leading-[64px]"
          >
            {hero.title}
          </h1>

          <p
            lang={language === 'en' ? 'ta' : 'en'}
            className="font-tamil text-2xl font-semibold leading-snug text-light-tertiary-container md:text-[32px] md:leading-[44px]"
          >
            {hero.tamilTitle}
          </p>

          <p
            lang={language}
            className="max-w-prose font-body text-lg leading-7 text-light-on-primary-container"
          >
            {hero.subtitle}
          </p>

          <div className="flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#booking"
              lang={language}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded bg-light-secondary px-6 py-3 font-label text-[15px] font-bold text-light-on-secondary shadow-md transition-colors duration-150 hover:bg-saffron-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold sm:w-auto"
            >
              <TempleIcon name="temple" className="h-4 w-4" />
              <span>{hero.primaryCta}</span>
            </a>

            <a
              href="#about"
              lang={language}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded border border-temple-gold bg-light-primary-container/90 px-6 py-3 font-label text-[15px] font-bold text-light-on-primary transition-colors duration-150 hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold sm:w-auto"
            >
              <span>{hero.secondaryCta}</span>
              <TempleIcon name="arrowDown" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
