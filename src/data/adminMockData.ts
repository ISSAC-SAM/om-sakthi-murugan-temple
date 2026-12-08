import aboutCourtyardImg from '../assets/about_temple_courtyard.jpg';
import deityMuruganImg from '../assets/deity_murugan_shrine.jpg';
import festivalKarthigaiImg from '../assets/festival_karthigai_deepam.jpg';
import festivalPanguniImg from '../assets/festival_panguni_uthiram.jpg';
import festivalSkandaImg from '../assets/festival_skanda_sashti.jpg';
import festivalThaipusamImg from '../assets/festival_thaipusam.jpg';
import heroGopuramImg from '../assets/hero_temple_gopuram.jpg';
import poojaAbhishekamImg from '../assets/pooja_abhishekam.jpg';
import poojaArchanaImg from '../assets/pooja_archana.jpg';
import poojaDailyAartiImg from '../assets/pooja_daily_aarti.jpg';
import poojaSpecialHomamImg from '../assets/pooja_special_homam.jpg';
import type {
  AdminChartDatum,
  AdminFestival,
  AdminGalleryItem,
  AdminPoojaService,
  AdminSettingsState,
  DemoBookingRequest,
  DemoDonationRecord,
  TempleDetailsPlaceholder,
} from '../types/admin';

export const DEMO_ADMIN_CREDENTIALS = {
  email: 'admin@omsakthitemple.demo',
  password: 'MuruganDemo@2026',
  displayName: 'Demo Temple Admin',
  roleLabel: 'Mock Administrator',
} as const;

export const GALLERY_ASSET_PRESETS = [
  { id: 'hero-gopuram', label: 'Temple Gopuram (Asset)', url: heroGopuramImg },
  { id: 'about-courtyard', label: 'Mandapam Courtyard (Asset)', url: aboutCourtyardImg },
  { id: 'deity-shrine', label: 'Lord Murugan Sanctum (Asset)', url: deityMuruganImg },
  { id: 'pooja-aarti', label: 'Daily Deeparadhana (Asset)', url: poojaDailyAartiImg },
  { id: 'pooja-abhishekam', label: 'Sacred Abhishekam (Asset)', url: poojaAbhishekamImg },
  { id: 'pooja-archana', label: 'Archana Basket (Asset)', url: poojaArchanaImg },
  { id: 'pooja-homam', label: 'Vedic Homam (Asset)', url: poojaSpecialHomamImg },
  { id: 'fest-thaipusam', label: 'Thaipusam Kavadi (Asset)', url: festivalThaipusamImg },
  { id: 'fest-skanda', label: 'Skanda Sashti (Asset)', url: festivalSkandaImg },
  { id: 'fest-panguni', label: 'Panguni Uthiram (Asset)', url: festivalPanguniImg },
  { id: 'fest-karthigai', label: 'Karthigai Deepam (Asset)', url: festivalKarthigaiImg },
] as const;

export const INITIAL_POOJA_SERVICES: AdminPoojaService[] = [
  {
    id: 'srv-daily-pooja',
    title: 'Daily Pooja',
    tamilTitle: 'தினசரி பூஜை',
    timingPlaceholder: 'Morning & Evening (Placeholder)',
    feePlaceholder: 'Fee: Placeholder (TBC)',
    summary:
      'Traditional morning and evening worship offerings with Vedic chants, deeparadhana, and sacred prasadam.',
    active: true,
  },
  {
    id: 'srv-abhishekam',
    title: 'Abhishekam',
    tamilTitle: 'அபிஷேகம்',
    timingPlaceholder: 'Schedule: Placeholder (TBC)',
    feePlaceholder: 'Fee: Placeholder (TBC)',
    summary:
      'Sacred bathing ritual of Lord Murugan with holy water, milk, panchamirtham, sandalwood, and rosewater.',
    active: true,
  },
  {
    id: 'srv-archana',
    title: 'Archana',
    tamilTitle: 'அர்ச்சனை',
    timingPlaceholder: 'Daily Hours (Placeholder)',
    feePlaceholder: 'Fee: Placeholder (TBC)',
    summary:
      'Personalised prayer chanting of sacred names with devotee nakshatram, flowers, and coconut offering.',
    active: true,
  },
  {
    id: 'srv-special-pooja',
    title: 'Special Pooja',
    tamilTitle: 'சிறப்பு பூஜை',
    timingPlaceholder: 'By Appointment (Placeholder)',
    feePlaceholder: 'Fee: Placeholder (TBC)',
    summary:
      'Auspicious homams, Sashti special alankaram, and family sankalpam poojas for peace and prosperity.',
    active: true,
  },
];

export const INITIAL_FESTIVALS: AdminFestival[] = [
  {
    id: 'fest-thaipusam',
    title: 'Thaipusam',
    tamilTitle: 'தைப்பூசம்',
    datePlaceholder: 'Date: Placeholder (TBC)',
    description:
      'Auspicious celebration honoring Lord Murugan receiving the sacred Vel, observed with kavadi offerings and special abhishekam.',
    featured: true,
  },
  {
    id: 'fest-skanda-sashti',
    title: 'Skanda Sashti',
    tamilTitle: 'ஸ்கந்த சஷ்டி',
    datePlaceholder: 'Date: Placeholder (TBC)',
    description:
      'Six-day devotional observance culminating in Soorasamharam, celebrating the triumph of divine wisdom over darkness.',
    featured: true,
  },
  {
    id: 'fest-panguni-uthiram',
    title: 'Panguni Uthiram',
    tamilTitle: 'பங்குனி உத்திரம்',
    datePlaceholder: 'Date: Placeholder (TBC)',
    description:
      'Sacred full-moon festival marked by Thirukalyanam celebrations, special alankaram, and community annadanam.',
    featured: true,
  },
  {
    id: 'fest-karthigai-deepam',
    title: 'Karthigai Deepam',
    tamilTitle: 'கார்த்திகை தீபம்',
    datePlaceholder: 'Date: Placeholder (TBC)',
    description:
      'Festival of sacred lights where thousands of clay lamps illuminate the temple courtyards in devotion to Lord Murugan.',
    featured: true,
  },
];

export const INITIAL_GALLERY_ITEMS: AdminGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Temple Gopuram',
    tamilTitle: 'கோவில் கோபுரம்',
    category: 'temple',
    imageUrl: heroGopuramImg,
    caption: 'Temple Architecture — Gopuram Placeholder',
  },
  {
    id: 'gal-2',
    title: 'Mandapam Courtyard',
    tamilTitle: 'மண்டப பிரகாரம்',
    category: 'temple',
    imageUrl: aboutCourtyardImg,
    caption: 'Temple Architecture — Mandapam Courtyard Placeholder',
  },
  {
    id: 'gal-3',
    title: 'Lord Murugan Sanctum',
    tamilTitle: 'முருகப்பெருமான் சன்னதி',
    category: 'deity',
    imageUrl: deityMuruganImg,
    caption: 'Lord Murugan Sanctum — Representative Devotional Imagery',
  },
  {
    id: 'gal-4',
    title: 'Daily Deeparadhana',
    tamilTitle: 'தினசரி தீபாராதனை',
    category: 'pooja',
    imageUrl: poojaDailyAartiImg,
    caption: 'Daily Pooja — Camphor Deeparadhana Placeholder',
  },
  {
    id: 'gal-5',
    title: 'Sacred Abhishekam',
    tamilTitle: 'புனித அபிஷேகம்',
    category: 'pooja',
    imageUrl: poojaAbhishekamImg,
    caption: 'Abhishekam — Consecrated Kalasam & Sandalwood Offerings',
  },
  {
    id: 'gal-6',
    title: 'Thaipusam Kavadi',
    tamilTitle: 'தைப்பூச காவடி',
    category: 'festivals',
    imageUrl: festivalThaipusamImg,
    caption: 'Thaipusam — Kavadi Procession & Marigold Offerings',
  },
  {
    id: 'gal-7',
    title: 'Skanda Sashti',
    tamilTitle: 'ஸ்கந்த சஷ்டி',
    category: 'festivals',
    imageUrl: festivalSkandaImg,
    caption: 'Skanda Sashti — Decorated Mandapam & Ceremonial Lamps',
  },
  {
    id: 'gal-8',
    title: 'Karthigai Deepam',
    tamilTitle: 'கார்த்திகை தீபம்',
    category: 'festivals',
    imageUrl: festivalKarthigaiImg,
    caption: 'Karthigai Deepam — Illuminated Temple Steps',
  },
];

export const INITIAL_DEMO_BOOKINGS: DemoBookingRequest[] = [
  {
    id: 'DEMO-BK-001',
    devoteePlaceholder: 'Sample Devotee A (Demo)',
    contactPlaceholder: '+91 00000 00001 (Demo)',
    poojaName: 'Daily Pooja',
    preferredDatePlaceholder: 'Sample Date (Placeholder)',
    status: 'demo-pending',
    notes: 'Sample demo booking entry for admin preview only.',
  },
  {
    id: 'DEMO-BK-002',
    devoteePlaceholder: 'Sample Devotee B (Demo)',
    contactPlaceholder: '+91 00000 00002 (Demo)',
    poojaName: 'Abhishekam',
    preferredDatePlaceholder: 'Sample Date (Placeholder)',
    status: 'demo-reviewed',
    notes: 'Sample demo booking entry — not a live reservation.',
  },
  {
    id: 'DEMO-BK-003',
    devoteePlaceholder: 'Sample Devotee C (Demo)',
    contactPlaceholder: '+91 00000 00003 (Demo)',
    poojaName: 'Archana',
    preferredDatePlaceholder: 'Sample Date (Placeholder)',
    status: 'demo-pending',
    notes: 'Sample demo booking entry — local preview data only.',
  },
  {
    id: 'DEMO-BK-004',
    devoteePlaceholder: 'Sample Devotee D (Demo)',
    contactPlaceholder: '+91 00000 00004 (Demo)',
    poojaName: 'Special Pooja',
    preferredDatePlaceholder: 'Sample Date (Placeholder)',
    status: 'demo-reviewed',
    notes: 'Sample demo booking entry — no database connected.',
  },
];

export const INITIAL_DEMO_DONATIONS: DemoDonationRecord[] = [
  {
    id: 'DEMO-DN-001',
    donorPlaceholder: 'Sample Donor A (Demo)',
    purpose: 'General Temple Offering',
    amountPlaceholder: 'Placeholder Amount (Demo)',
    datePlaceholder: 'Sample Date (Placeholder)',
    modeLabel: 'Visual Demo Only — No Payment',
  },
  {
    id: 'DEMO-DN-002',
    donorPlaceholder: 'Sample Donor B (Demo)',
    purpose: 'Annadanam Seva',
    amountPlaceholder: 'Placeholder Amount (Demo)',
    datePlaceholder: 'Sample Date (Placeholder)',
    modeLabel: 'Visual Demo Only — No Payment',
  },
  {
    id: 'DEMO-DN-003',
    donorPlaceholder: 'Sample Donor C (Demo)',
    purpose: 'Temple Maintenance',
    amountPlaceholder: 'Placeholder Amount (Demo)',
    datePlaceholder: 'Sample Date (Placeholder)',
    modeLabel: 'Visual Demo Only — No Payment',
  },
  {
    id: 'DEMO-DN-004',
    donorPlaceholder: 'Sample Donor D (Demo)',
    purpose: 'Festival Sponsorship',
    amountPlaceholder: 'Placeholder Amount (Demo)',
    datePlaceholder: 'Sample Date (Placeholder)',
    modeLabel: 'Visual Demo Only — No Payment',
  },
];

export const INITIAL_TEMPLE_DETAILS: TempleDetailsPlaceholder = {
  templeName: 'Om Sakthi Murugan Temple',
  tamilName: 'ஓம் சக்தி முருகன் திருக்கோவில்',
  addressPlaceholder:
    '[Street Address Line, Locality, City, State & Postal Code — Placeholder]',
  phonePlaceholder: '[+91 00000 00000 — Temple Office Placeholder]',
  emailPlaceholder: '[contact@temple-placeholder.example]',
  morningHoursPlaceholder: '[Morning Darshan Timings — Placeholder]',
  eveningHoursPlaceholder: '[Evening Darshan Timings — Placeholder]',
  historyPlaceholder:
    '[Placeholder: Official temple history, founding year, sthala puranam, and consecration details will be added once confirmed by temple management.]',
  mapsStatusNote: 'Google Maps embed placeholder — coordinates pending confirmation.',
};

export const INITIAL_ADMIN_SETTINGS: AdminSettingsState = {
  defaultPublicLanguage: 'en',
  showDemoBanners: true,
  maintenancePreviewMode: false,
};

export const MOCK_OVERVIEW_CHART_DATA: AdminChartDatum[] = [
  { label: 'Sample M1', demoBookings: 4, demoOfferings: 3 },
  { label: 'Sample M2', demoBookings: 6, demoOfferings: 4 },
  { label: 'Sample M3', demoBookings: 5, demoOfferings: 5 },
  { label: 'Sample M4', demoBookings: 8, demoOfferings: 6 },
  { label: 'Sample M5', demoBookings: 7, demoOfferings: 5 },
  { label: 'Sample M6', demoBookings: 9, demoOfferings: 7 },
];
