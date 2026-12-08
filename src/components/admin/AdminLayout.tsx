import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useAdminData } from '../../context/AdminDataContext';
import { TempleIcon } from '../TempleIcon';
import { AdminIcon, type AdminIconName } from './AdminIcon';

interface SidebarItem {
  to: string;
  label: string;
  icon: AdminIconName;
  end?: boolean;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { to: '/admin', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/admin/services', label: 'Pooja Services', icon: 'services' },
  { to: '/admin/festivals', label: 'Festivals', icon: 'festivals' },
  { to: '/admin/gallery', label: 'Gallery Management', icon: 'gallery' },
  { to: '/admin/bookings', label: 'Booking Requests', icon: 'bookings' },
  { to: '/admin/donations', label: 'Donation Records', icon: 'donations' },
  { to: '/admin/temple-details', label: 'Temple Details', icon: 'details' },
  { to: '/admin/settings', label: 'Settings', icon: 'settings' },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { adminUser, logout } = useAdminAuth();
  const { statusMessage, clearStatusMessage } = useAdminData();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  const activeNav =
    SIDEBAR_ITEMS.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to),
    ) ?? SIDEBAR_ITEMS[0];

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const sidebarNavContent = (
    <div className="flex h-full flex-col bg-light-primary text-light-on-primary">
      {/* Temple Brand in Sidebar */}
      <div className="flex items-center justify-between gap-2 border-b border-temple-gold/40 px-4 py-4">
        <Link to="/admin" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-temple-gold bg-light-primary-container text-temple-gold">
            <TempleIcon name="vel" className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-headline text-base font-bold leading-tight text-light-on-primary">
              Om Sakthi Murugan
            </p>
            <p className="truncate font-label text-[11px] font-bold uppercase tracking-wider text-temple-gold">
              Admin Console
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation sidebar"
          className="rounded p-1.5 text-light-on-primary-container hover:bg-light-primary-container lg:hidden"
        >
          <AdminIcon name="close" className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Modules */}
      <nav aria-label="Admin Sidebar Navigation" className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-1">
          {SIDEBAR_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2.5 font-label text-[13px] font-bold transition-colors ${
                    isActive
                      ? 'border-l-4 border-temple-gold bg-light-primary-container text-temple-gold shadow-sm'
                      : 'text-light-on-primary-container/90 hover:bg-light-primary-container/60 hover:text-light-on-primary'
                  }`
                }
              >
                <AdminIcon name={item.icon} className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Public Site Link & Demo Disclaimer */}
      <div className="border-t border-light-on-primary/15 p-3">
        <Link
          to="/"
          className="flex items-center justify-between gap-2 rounded-md border border-temple-gold/40 bg-light-primary-container/60 px-3 py-2 font-label text-xs font-bold text-light-on-primary transition-colors hover:bg-light-primary-container"
        >
          <span>View Public Website</span>
          <AdminIcon name="external" className="h-3.5 w-3.5 text-temple-gold" />
        </Link>
        <p className="mt-2 px-1 font-body text-[11px] text-light-on-primary-container/75">
          Local mock data only • Supabase not connected
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-light-surface-container-low text-light-on-surface">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-temple-gold/30 lg:block">
        <div className="sticky top-0 h-screen">{sidebarNavContent}</div>
      </aside>

      {/* Mobile Collapsible Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation Drawer"
        >
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-light-on-surface/60"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] shadow-xl">
            {sidebarNavContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface-container-lowest/95 px-4 py-3 shadow-sm backdrop-blur sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open navigation sidebar"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low lg:hidden"
              >
                <AdminIcon name="menu" className="h-5 w-5" />
              </button>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="truncate font-headline text-xl font-bold text-light-primary sm:text-2xl">
                    {activeNav.label}
                  </h1>
                  <span className="rounded-full border border-temple-gold/50 bg-light-tertiary-container px-2.5 py-0.5 font-label text-[11px] font-bold text-light-on-tertiary-container">
                    Demo Mode (Mock Data)
                  </span>
                </div>
              </div>
            </div>

            {/* Admin Profile & Logout */}
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-low py-1 pl-1.5 pr-3 sm:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-light-primary text-temple-gold">
                  <AdminIcon name="user" className="h-4 w-4" />
                </span>
                <div className="text-left leading-tight">
                  <p className="font-label text-xs font-bold text-light-on-surface">
                    {adminUser?.name ?? 'Demo Temple Admin'}
                  </p>
                  <p className="font-body text-[11px] text-light-on-surface-variant">
                    {adminUser?.roleLabel ?? 'Mock Administrator'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-light-primary px-3 py-1.5 font-label text-xs font-bold text-light-primary transition-colors hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
              >
                <AdminIcon name="logout" className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Global Action Confirmation Banner */}
        {statusMessage && (
          <div className="mx-4 mt-4 sm:mx-6">
            <div
              role="status"
              className="flex items-center justify-between gap-3 rounded-lg border border-temple-gold/60 bg-light-tertiary-container px-4 py-3 text-sm text-light-on-tertiary-container shadow-sm"
            >
              <div className="flex items-center gap-2">
                <AdminIcon name="check" className="h-4 w-4 shrink-0 text-light-secondary" />
                <span className="font-body">{statusMessage}</span>
              </div>
              <button
                type="button"
                onClick={clearStatusMessage}
                aria-label="Dismiss notification"
                className="rounded p-1 hover:bg-temple-gold/20"
              >
                <AdminIcon name="close" className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Active Module Content */}
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
