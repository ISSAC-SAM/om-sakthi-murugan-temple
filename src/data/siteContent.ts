export type Language = 'en' | 'ta';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface TempleSiteShellContent {
  templeName: string;
  tagline: string;
  sacredInvocation: string;
  languageToggleLabel: string;
  navItems: NavItem[];
  shellBadge: string;
  shellTitle: string;
  shellDescription: string;
  shellStatusNote: string;
  footerCopyright: string;
}

/**
 * Typed bilingual content structure prepared for future Supabase CMS integration.
 * No database connection is active in this initial setup phase.
 */
export const SITE_CONTENT: Record<Language, TempleSiteShellContent> = {
  en: {
    templeName: 'Om Sakthi Murugan Temple',
    tagline: 'Devotion • Tradition • Grace',
    sacredInvocation: 'Vetrivel Muruganukku Arohara',
    languageToggleLabel: 'தமிழ்',
    navItems: [
      { id: 'home', label: 'Home', href: '#home' },
      { id: 'timings', label: 'Pooja Timings', href: '#timings' },
      { id: 'sevas', label: 'Sevas', href: '#sevas' },
      { id: 'festivals', label: 'Festivals', href: '#festivals' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
    shellBadge: 'Official Temple Portal • Foundation Shell',
    shellTitle: 'Welcome to Om Sakthi Murugan Temple',
    shellDescription:
      'A sacred sanctuary dedicated to Lord Murugan and Goddess Sakthi. Temple schedules, seva details, and festival announcements will be added here in the upcoming phases.',
    shellStatusNote: 'Site structure initialized — sections coming soon.',
    footerCopyright: 'Om Sakthi Murugan Temple. All rights reserved.',
  },
  ta: {
    templeName: 'ஓம் சக்தி முருகன் கோவில்',
    tagline: 'பக்தி • பாரம்பரியம் • அருள்',
    sacredInvocation: 'வெற்றிவேல் முருகனுக்கு அரோகரா',
    languageToggleLabel: 'English',
    navItems: [
      { id: 'home', label: 'முகப்பு', href: '#home' },
      { id: 'timings', label: 'பூஜை நேரங்கள்', href: '#timings' },
      { id: 'sevas', label: 'சேவைகள்', href: '#sevas' },
      { id: 'festivals', label: 'திருவிழாக்கள்', href: '#festivals' },
      { id: 'contact', label: 'தொடர்பு', href: '#contact' },
    ],
    shellBadge: 'அதிகாரப்பூர்வ கோவில் தளம் • அடிப்படை வடிவமைப்பு',
    shellTitle: 'ஓம் சக்தி முருகன் கோவிலுக்கு நல்வரவு',
    shellDescription:
      'முருகப்பெருமான் மற்றும் சக்தி அம்மனுக்கு அர்ப்பணிக்கப்பட்ட புனித ஆலயம். பூஜை நேரங்கள், சேவை விவரங்கள் மற்றும் திருவிழா அறிவிப்புகள் அடுத்த கட்டங்களில் இணைக்கப்படும்.',
    shellStatusNote: 'தள அடிப்படை கட்டமைப்பு தயாராக உள்ளது — பகுதிகள் விரைவில் சேர்க்கப்படும்.',
    footerCopyright: 'ஓம் சக்தி முருகன் கோவில். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  },
};
