import { useEffect, useState } from 'react';
import type { Language, TempleHomepageContent } from '../types/temple';
import { TempleIcon } from './TempleIcon';

interface HeaderProps {
  language: Language;
  content: TempleHomepageContent;
  onSelectLanguage: (lang: Language) => void;
}

export function Header({ language, content, onSelectLanguage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 shadow-sm backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Temple Brand Logo & Title */}
          <a
            href="#home"
            className="group flex min-w-0 items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-temple-gold bg-light-primary text-light-on-primary shadow-sm sm:h-11 sm:w-11"
              aria-label={content.brand.logoAriaLabel}
            >
              <TempleIcon name="vel" className="h-5 w-5 text-temple-gold sm:h-6 sm:w-6" />
            </div>
            <div className="flex min-w-0 flex-col">
              <span
                lang={language}
                className="truncate font-headline text-lg font-bold leading-tight text-light-primary"
              >
                {content.brand.name}
              </span>
              <span
                lang={language === 'en' ? 'ta' : 'en'}
                className="hidden truncate text-xs font-semibold leading-tight text-light-secondary sm:block"
              >
                {content.brand.tamilSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 xl:flex">
            {content.navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                lang={language}
                className="whitespace-nowrap font-label text-[13px] font-bold tracking-wide text-light-on-surface transition-colors duration-150 hover:text-light-secondary focus-visible:underline focus-visible:outline-none"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Language Switcher, Book Pooja CTA, Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <div
              className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container p-1"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                aria-pressed={language === 'en'}
                className={`min-h-8 rounded-full px-2.5 py-1 font-label text-xs font-bold transition-colors duration-150 ${
                  language === 'en'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                lang="ta"
                onClick={() => onSelectLanguage('ta')}
                aria-pressed={language === 'ta'}
                className={`min-h-8 rounded-full px-2.5 py-1 font-tamil text-xs font-bold transition-colors duration-150 ${
                  language === 'ta'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                தமிழ்
              </button>
            </div>

            <a
              href="#booking"
              lang={language}
              className="hidden items-center justify-center gap-2 whitespace-nowrap rounded bg-light-secondary px-4 py-2.5 font-label text-[13px] font-bold text-light-on-secondary shadow-sm transition-colors duration-150 hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold sm:inline-flex"
            >
              <TempleIcon name="temple" className="h-4 w-4" />
              <span>{content.headerCta}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold xl:hidden"
            >
              <TempleIcon name={mobileMenuOpen ? 'close' : 'menu'} className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-light-outline-variant py-4 xl:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {content.navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  lang={language}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded px-3 py-2 font-label text-[15px] font-bold text-light-on-surface hover:bg-light-surface-container-low"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#booking"
                lang={language}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-light-secondary px-6 py-3 font-label text-[15px] font-bold text-light-on-secondary hover:bg-light-primary"
              >
                <TempleIcon name="temple" className="h-4 w-4" />
                <span>{content.headerCta}</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
