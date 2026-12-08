import { AboutSection } from '../components/AboutSection';
import { BookingSection } from '../components/BookingSection';
import { ContactSection } from '../components/ContactSection';
import { DeitySection } from '../components/DeitySection';
import { DonationSection } from '../components/DonationSection';
import { FestivalsSection } from '../components/FestivalsSection';
import { Footer } from '../components/Footer';
import { GallerySection } from '../components/GallerySection';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { TEMPLE_CONTENT } from '../data/templeContent';
import type { Language } from '../types/temple';

interface HomePageProps {
  language: Language;
  onSelectLanguage: (lang: Language) => void;
}

export function HomePage({ language, onSelectLanguage }: HomePageProps) {
  const content = TEMPLE_CONTENT[language];

  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-light-on-surface">
      {/* 1. Header */}
      <Header
        language={language}
        content={content}
        onSelectLanguage={onSelectLanguage}
      />

      <main className="flex-1">
        {/* 2. Hero */}
        <HeroSection language={language} hero={content.hero} />

        {/* 3. About Temple */}
        <AboutSection language={language} about={content.about} />

        {/* 4. Deity */}
        <DeitySection language={language} deity={content.deity} />

        {/* 5. Pooja & Services */}
        <ServicesSection language={language} services={content.services} />

        {/* 6. Festivals */}
        <FestivalsSection language={language} festivals={content.festivals} />

        {/* 7. Photo Gallery */}
        <GallerySection language={language} gallery={content.gallery} />

        {/* 8 & 9. Online Pooja Booking (Demo) & Donation (Visual Demo) */}
        <section
          id="booking"
          className="border-y border-light-outline-variant bg-light-surface-container-low py-12 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
              <BookingSection
                language={language}
                booking={content.booking}
                poojaOptions={content.services.items}
              />
              <DonationSection language={language} donation={content.donation} />
            </div>
          </div>
        </section>

        {/* 10. Contact */}
        <ContactSection language={language} contact={content.contact} />
      </main>

      {/* 11. Footer */}
      <Footer
        language={language}
        footer={content.footer}
        navItems={content.navItems}
      />
    </div>
  );
}
