export type Language = 'en' | 'ta';

export type GalleryCategory = 'all' | 'temple' | 'deity' | 'pooja' | 'festivals';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PoojaService {
  id: string;
  title: string;
  timingPlaceholder: string;
  summary: string;
  modalDescription: string;
  image: string;
  imageAlt: string;
}

export interface FestivalItem {
  id: string;
  title: string;
  dateBadge: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  modalCaption: string;
  image: string;
  imageAlt: string;
}

export interface BookingFormData {
  devoteeName: string;
  mobileNumber: string;
  poojaId: string;
  preferredDate: string;
}

export interface DonationFormData {
  devoteeName: string;
  amount: string;
  purpose: string;
}

export interface TempleHomepageContent {
  brand: {
    name: string;
    tamilSubtitle: string;
    logoAriaLabel: string;
  };
  navItems: NavItem[];
  headerCta: string;
  hero: {
    eyebrow: string;
    title: string;
    tamilTitle: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  about: {
    label: string;
    heading: string;
    tamilSubheading: string;
    description: string;
    placeholderTitle: string;
    placeholderBody: string;
    expandedPlaceholderBody: string;
    readMoreLabel: string;
    readLessLabel: string;
    imageAlt: string;
  };
  deity: {
    label: string;
    heading: string;
    tamilSubheading: string;
    description: string;
    sacredVelTitle: string;
    sacredVelBody: string;
    devotionalGraceTitle: string;
    devotionalGraceBody: string;
    imageAlt: string;
  };
  services: {
    label: string;
    heading: string;
    tamilSubheading: string;
    intro: string;
    viewDetailsBtn: string;
    modalCloseBtn: string;
    modalBookBtn: string;
    items: PoojaService[];
  };
  festivals: {
    label: string;
    heading: string;
    tamilSubheading: string;
    intro: string;
    items: FestivalItem[];
  };
  gallery: {
    label: string;
    heading: string;
    filters: { id: GalleryCategory; label: string }[];
    closePreviewLabel: string;
    items: GalleryItem[];
  };
  booking: {
    heading: string;
    badge: string;
    disclaimer: string;
    devoteeNameLabel: string;
    devoteeNamePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    poojaSelectLabel: string;
    dateLabel: string;
    submitBtn: string;
    confirmationTemplate: (poojaName: string, date: string) => string;
  };
  donation: {
    heading: string;
    badge: string;
    disclaimer: string;
    devoteeNameLabel: string;
    devoteeNamePlaceholder: string;
    amountLabel: string;
    amountPlaceholder: string;
    purposeLabel: string;
    purposes: string[];
    submitBtn: string;
    demoNotice: string;
  };
  contact: {
    label: string;
    heading: string;
    tamilSubheading: string;
    addressTitle: string;
    addressBody: string;
    phoneTitle: string;
    phoneBody: string;
    hoursTitle: string;
    hoursBody: string;
    mapTitle: string;
    mapBody: string;
  };
  footer: {
    title: string;
    tamilTitle: string;
    description: string;
    quickLinksTitle: string;
    contactTitle: string;
    addressLine: string;
    phoneLine: string;
    hoursLine: string;
    copyright: string;
    previewNote: string;
  };
}
