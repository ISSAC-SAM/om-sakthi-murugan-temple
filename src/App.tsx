import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './components/admin/AdminLayout';
import { RequireAdminAuth } from './components/admin/RequireAdminAuth';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { AdminDataProvider } from './context/AdminDataContext';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { BookingRequestsPage } from './pages/admin/BookingRequestsPage';
import { DashboardOverviewPage } from './pages/admin/DashboardOverviewPage';
import { DonationRecordsPage } from './pages/admin/DonationRecordsPage';
import { FestivalsPage } from './pages/admin/FestivalsPage';
import { GalleryManagementPage } from './pages/admin/GalleryManagementPage';
import { PoojaServicesPage } from './pages/admin/PoojaServicesPage';
import { SettingsPage } from './pages/admin/SettingsPage';
import { TempleDetailsPage } from './pages/admin/TempleDetailsPage';
import { HomePage } from './pages/HomePage';
import type { Language } from './types/temple';

function App() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <AdminDataProvider>
          <Routes>
            {/* Public Temple Homepage */}
            <Route
              path="/"
              element={<HomePage language={language} onSelectLanguage={setLanguage} />}
            />

            {/* Admin Demo Login */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Admin Dashboard Routes */}
            <Route
              path="/admin"
              element={
                <RequireAdminAuth>
                  <AdminLayout />
                </RequireAdminAuth>
              }
            >
              <Route index element={<DashboardOverviewPage />} />
              <Route path="services" element={<PoojaServicesPage />} />
              <Route path="festivals" element={<FestivalsPage />} />
              <Route path="gallery" element={<GalleryManagementPage />} />
              <Route path="bookings" element={<BookingRequestsPage />} />
              <Route path="donations" element={<DonationRecordsPage />} />
              <Route path="temple-details" element={<TempleDetailsPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>

            {/* Fallback to Public Homepage */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AdminDataProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  );
}

export default App;
