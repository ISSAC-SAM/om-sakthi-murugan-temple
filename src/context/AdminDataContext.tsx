import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import {
  INITIAL_ADMIN_SETTINGS,
  INITIAL_DEMO_BOOKINGS,
  INITIAL_DEMO_DONATIONS,
  INITIAL_FESTIVALS,
  INITIAL_GALLERY_ITEMS,
  INITIAL_POOJA_SERVICES,
  INITIAL_TEMPLE_DETAILS,
} from '../data/adminMockData';
import type {
  AdminFestival,
  AdminGalleryItem,
  AdminPoojaService,
  AdminSettingsState,
  DemoBookingRequest,
  DemoBookingStatus,
  DemoDonationRecord,
  TempleDetailsPlaceholder,
} from '../types/admin';

interface AdminDataContextValue {
  services: AdminPoojaService[];
  festivals: AdminFestival[];
  galleryItems: AdminGalleryItem[];
  demoBookings: DemoBookingRequest[];
  demoDonations: DemoDonationRecord[];
  templeDetails: TempleDetailsPlaceholder;
  settings: AdminSettingsState;
  statusMessage: string | null;
  clearStatusMessage: () => void;
  addService: (item: Omit<AdminPoojaService, 'id'>) => void;
  updateService: (item: AdminPoojaService) => void;
  deleteService: (id: string) => void;
  addFestival: (item: Omit<AdminFestival, 'id'>) => void;
  updateFestival: (item: AdminFestival) => void;
  deleteFestival: (id: string) => void;
  addGalleryItem: (item: Omit<AdminGalleryItem, 'id'>) => void;
  updateGalleryItem: (item: AdminGalleryItem) => void;
  deleteGalleryItem: (id: string) => void;
  updateDemoBookingStatus: (id: string, status: DemoBookingStatus) => void;
  updateTempleDetails: (details: TempleDetailsPlaceholder) => void;
  updateSettings: (next: AdminSettingsState) => void;
  resetAllMockData: () => void;
}

const AdminDataContext = createContext<AdminDataContextValue | null>(null);

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<AdminPoojaService[]>(INITIAL_POOJA_SERVICES);
  const [festivals, setFestivals] = useState<AdminFestival[]>(INITIAL_FESTIVALS);
  const [galleryItems, setGalleryItems] = useState<AdminGalleryItem[]>(INITIAL_GALLERY_ITEMS);
  const [demoBookings, setDemoBookings] = useState<DemoBookingRequest[]>(INITIAL_DEMO_BOOKINGS);
  const [demoDonations] = useState<DemoDonationRecord[]>(INITIAL_DEMO_DONATIONS);
  const [templeDetails, setTempleDetails] =
    useState<TempleDetailsPlaceholder>(INITIAL_TEMPLE_DETAILS);
  const [settings, setSettings] = useState<AdminSettingsState>(INITIAL_ADMIN_SETTINGS);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setStatusMessage(message);
  }, []);

  const clearStatusMessage = useCallback(() => {
    setStatusMessage(null);
  }, []);

  const addService = (item: Omit<AdminPoojaService, 'id'>) => {
    const newItem: AdminPoojaService = { ...item, id: `srv-${Date.now()}` };
    setServices((prev) => [newItem, ...prev]);
    notify(`Demo action: Added Pooja Service "${item.title}" to local mock list.`);
  };

  const updateService = (item: AdminPoojaService) => {
    setServices((prev) => prev.map((existing) => (existing.id === item.id ? item : existing)));
    notify(`Demo action: Updated Pooja Service "${item.title}" in local mock list.`);
  };

  const deleteService = (id: string) => {
    const target = services.find((item) => item.id === id);
    setServices((prev) => prev.filter((item) => item.id !== id));
    notify(`Demo action: Deleted Pooja Service "${target?.title ?? id}" from local mock list.`);
  };

  const addFestival = (item: Omit<AdminFestival, 'id'>) => {
    const newItem: AdminFestival = { ...item, id: `fest-${Date.now()}` };
    setFestivals((prev) => [newItem, ...prev]);
    notify(`Demo action: Added Festival "${item.title}" to local mock list.`);
  };

  const updateFestival = (item: AdminFestival) => {
    setFestivals((prev) => prev.map((existing) => (existing.id === item.id ? item : existing)));
    notify(`Demo action: Updated Festival "${item.title}" in local mock list.`);
  };

  const deleteFestival = (id: string) => {
    const target = festivals.find((item) => item.id === id);
    setFestivals((prev) => prev.filter((item) => item.id !== id));
    notify(`Demo action: Deleted Festival "${target?.title ?? id}" from local mock list.`);
  };

  const addGalleryItem = (item: Omit<AdminGalleryItem, 'id'>) => {
    const newItem: AdminGalleryItem = { ...item, id: `gal-${Date.now()}` };
    setGalleryItems((prev) => [newItem, ...prev]);
    notify(`Demo action: Added Gallery entry "${item.title}" to local mock gallery.`);
  };

  const updateGalleryItem = (item: AdminGalleryItem) => {
    setGalleryItems((prev) => prev.map((existing) => (existing.id === item.id ? item : existing)));
    notify(`Demo action: Updated Gallery entry "${item.title}" in local mock gallery.`);
  };

  const deleteGalleryItem = (id: string) => {
    const target = galleryItems.find((item) => item.id === id);
    setGalleryItems((prev) => prev.filter((item) => item.id !== id));
    notify(`Demo action: Deleted Gallery entry "${target?.title ?? id}" from local mock gallery.`);
  };

  const updateDemoBookingStatus = (id: string, status: DemoBookingStatus) => {
    setDemoBookings((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, status } : entry)),
    );
    notify(`Demo action: Updated sample request ${id} status locally (demo data only).`);
  };

  const updateTempleDetails = (details: TempleDetailsPlaceholder) => {
    setTempleDetails(details);
    notify('Demo action: Saved placeholder temple contact details locally (not persisted to database).');
  };

  const updateSettings = (next: AdminSettingsState) => {
    setSettings(next);
    notify('Demo action: Updated local admin settings preview.');
  };

  const resetAllMockData = () => {
    setServices(INITIAL_POOJA_SERVICES);
    setFestivals(INITIAL_FESTIVALS);
    setGalleryItems(INITIAL_GALLERY_ITEMS);
    setDemoBookings(INITIAL_DEMO_BOOKINGS);
    setTempleDetails(INITIAL_TEMPLE_DETAILS);
    setSettings(INITIAL_ADMIN_SETTINGS);
    notify('Demo action: Reset all local mock data back to initial defaults.');
  };

  return (
    <AdminDataContext.Provider
      value={{
        services,
        festivals,
        galleryItems,
        demoBookings,
        demoDonations,
        templeDetails,
        settings,
        statusMessage,
        clearStatusMessage,
        addService,
        updateService,
        deleteService,
        addFestival,
        updateFestival,
        deleteFestival,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        updateDemoBookingStatus,
        updateTempleDetails,
        updateSettings,
        resetAllMockData,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData(): AdminDataContextValue {
  const ctx = useContext(AdminDataContext);
  if (!ctx) {
    throw new Error('useAdminData must be used inside AdminDataProvider');
  }
  return ctx;
}
