import { Link } from 'react-router-dom';
import type { Language, NavItem, TempleHomepageContent } from '../types/temple';

interface FooterProps {
  language: Language;
  footer: TempleHomepageContent['footer'];
  navItems: NavItem[];
}

export function Footer({ language, footer, navItems }: FooterProps) {
  return (
    <footer className="border-t-4 border-temple-gold bg-light-primary text-light-on-primary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-light-on-primary/20 pb-8 md:grid-cols-12">
          <div className="flex flex-col gap-2 md:col-span-5">
            <h3
              lang={language}
              className="font-headline text-[28px] font-semibold leading-9 text-light-on-primary"
            >
              {footer.title}
            </h3>
            <p
              lang={language === 'en' ? 'ta' : 'en'}
              className="font-tamil text-base text-temple-gold"
            >
              {footer.tamilTitle}
            </p>
            <p
              lang={language}
              className="max-w-md font-body text-sm leading-5 text-light-on-primary-container"
            >
              {footer.description}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:col-span-3">
            <h4
              lang={language}
              className="font-label text-[13px] font-bold uppercase tracking-wider text-temple-gold"
            >
              {footer.quickLinksTitle}
            </h4>
            <ul className="flex flex-col gap-1.5 font-body text-sm text-light-on-primary-container">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    lang={language}
                    className="transition-colors hover:text-light-on-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:col-span-4">
            <h4
              lang={language}
              className="font-label text-[13px] font-bold uppercase tracking-wider text-temple-gold"
            >
              {footer.contactTitle}
            </h4>
            <p lang={language} className="font-body text-sm text-light-on-primary-container">
              {footer.addressLine}
            </p>
            <p
              lang={language}
              className="font-body text-sm tabular-nums text-light-on-primary-container"
            >
              {footer.phoneLine}
            </p>
            <p lang={language} className="font-body text-sm text-light-on-primary-container">
              {footer.hoursLine}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 pt-6 font-body text-sm text-light-on-primary-container sm:flex-row">
          <p lang={language}>{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <p lang={language}>{footer.previewNote}</p>
            <Link
              to="/admin/login"
              className="font-label text-xs font-bold text-temple-gold underline-offset-4 hover:underline"
            >
              {language === 'ta' ? 'நிர்வாக தளம்' : 'Admin Portal'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
