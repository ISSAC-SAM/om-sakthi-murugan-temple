export type AdminGalleryCategory = 'temple' | 'deity' | 'pooja' | 'festivals';

export interface AdminPoojaService {
  id: string;
  title: string;
  tamilTitle: string;
  timingPlaceholder: string;
  feePlaceholder: string;
  summary: string;
  active: boolean;
}

export interface AdminFestival {
  id: string;
  title: string;
  tamilTitle: string;
  datePlaceholder: string;
  description: string;
  featured: boolean;
}

export interface AdminGalleryItem {
  id: string;
  title: string;
  tamilTitle: string;
  category: AdminGalleryCategory;
  imageUrl: string;
  caption: string;
}

export type DemoBookingStatus = 'demo-pending' | 'demo-reviewed';

export interface DemoBookingRequest {
  id: string;
  devoteePlaceholder: string;
  contactPlaceholder: string;
  poojaName: string;
  preferredDatePlaceholder: string;
  status: DemoBookingStatus;
  notes: string;
}

export interface DemoDonationRecord {
  id: string;
  donorPlaceholder: string;
  purpose: string;
  amountPlaceholder: string;
  datePlaceholder: string;
  modeLabel: string;
}

export interface TempleDetailsPlaceholder {
  templeName: string;
  tamilName: string;
  addressPlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  morningHoursPlaceholder: string;
  eveningHoursPlaceholder: string;
  historyPlaceholder: string;
  mapsStatusNote: string;
}

export interface AdminSettingsState {
  defaultPublicLanguage: 'en' | 'ta';
  showDemoBanners: boolean;
  maintenancePreviewMode: boolean;
}

export interface AdminChartDatum {
  label: string;
  demoBookings: number;
  demoOfferings: number;
}

export interface AdminUserProfile {
  name: string;
  email: string;
  roleLabel: string;
}
