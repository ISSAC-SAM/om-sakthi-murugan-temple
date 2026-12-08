import { Link } from 'react-router-dom';
import { AdminIcon, type AdminIconName } from '../../components/admin/AdminIcon';
import { useAdminData } from '../../context/AdminDataContext';
import { MOCK_OVERVIEW_CHART_DATA } from '../../data/adminMockData';

interface SummaryCardConfig {
  label: string;
  value: number;
  sublabel: string;
  icon: AdminIconName;
  to: string;
  badge?: string;
}

export function DashboardOverviewPage() {
  const { services, festivals, galleryItems, demoBookings, demoDonations } = useAdminData();

  const summaryCards: SummaryCardConfig[] = [
    {
      label: 'Total Pooja Services',
      value: services.length,
      sublabel: 'Configured in local list',
      icon: 'services',
      to: '/admin/services',
    },
    {
      label: 'Total Festivals',
      value: festivals.length,
      sublabel: 'Calendar placeholders',
      icon: 'festivals',
      to: '/admin/festivals',
    },
    {
      label: 'Gallery Images',
      value: galleryItems.length,
      sublabel: 'Across 4 categories',
      icon: 'gallery',
      to: '/admin/gallery',
    },
    {
      label: 'Demo Booking Requests',
      value: demoBookings.length,
      sublabel: 'Sample mock entries only',
      icon: 'bookings',
      to: '/admin/bookings',
      badge: 'Demo Data',
    },
    {
      label: 'Demo Donations',
      value: demoDonations.length,
      sublabel: 'Visual demo records only',
      icon: 'donations',
      to: '/admin/donations',
      badge: 'Visual Demo',
    },
  ];

  const maxChartValue = Math.max(
    ...MOCK_OVERVIEW_CHART_DATA.flatMap((d) => [d.demoBookings, d.demoOfferings]),
    1,
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Demo Environment Notice */}
      <div className="rounded-lg border border-temple-gold/50 bg-light-surface-container-lowest p-4 shadow-sm">
        <p className="font-body text-sm text-light-on-surface-variant">
          <strong className="font-bold text-light-primary">Overview Notice:</strong> All counts,
          chart series, booking requests, and donation records shown below use local mock data only.
          Supabase and payment gateways are not connected.
        </p>
      </div>

      {/* 5 Summary Cards */}
      <section aria-label="Dashboard Summary Cards">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {summaryCards.map((card) => (
            <Link
              key={card.label}
              to={card.to}
              className="group flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm transition-colors hover:border-temple-gold"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-light-primary text-temple-gold">
                  <AdminIcon name={card.icon} className="h-5 w-5" />
                </span>
                {card.badge && (
                  <span className="rounded-full border border-temple-gold/50 bg-light-tertiary-container px-2 py-0.5 font-label text-[10px] font-bold uppercase text-light-on-tertiary-container">
                    {card.badge}
                  </span>
                )}
              </div>

              <div className="mt-4">
                <p className="font-headline text-3xl font-bold tabular-nums text-light-primary">
                  {card.value}
                </p>
                <p className="mt-0.5 font-label text-xs font-bold text-light-on-surface group-hover:text-light-secondary">
                  {card.label}
                </p>
                <p className="mt-0.5 font-body text-xs text-light-on-surface-variant">
                  {card.sublabel}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Chart + Recent Demo Booking Requests */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Simple Mock Overview Chart */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm xl:col-span-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-xl font-bold text-light-primary">
                Demo Activity Overview
              </h2>
              <p className="font-body text-xs text-light-on-surface-variant">
                Sample mock chart data — not live metrics
              </p>
            </div>
            <span className="rounded-full bg-light-surface-container px-2.5 py-1 font-label text-[11px] font-bold text-light-secondary">
              Mock Chart
            </span>
          </div>

          {/* Legend */}
          <div className="mb-4 flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 font-body text-light-on-surface-variant">
              <span className="h-2.5 w-2.5 rounded-sm bg-light-primary" />
              Demo Bookings (Sample)
            </span>
            <span className="inline-flex items-center gap-1.5 font-body text-light-on-surface-variant">
              <span className="h-2.5 w-2.5 rounded-sm bg-saffron-accent" />
              Demo Offerings (Sample)
            </span>
          </div>

          {/* Bar Chart */}
          <div className="flex h-52 items-end justify-between gap-3 rounded-md border border-light-outline-variant/60 bg-light-surface-container-low px-4 pb-3 pt-6">
            {MOCK_OVERVIEW_CHART_DATA.map((item) => {
              const bookingHeightPct = Math.round((item.demoBookings / maxChartValue) * 100);
              const offeringHeightPct = Math.round((item.demoOfferings / maxChartValue) * 100);
              return (
                <div key={item.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className="flex h-36 w-full items-end justify-center gap-1.5">
                    <div
                      title={`Demo Bookings: ${item.demoBookings}`}
                      style={{ height: `${bookingHeightPct}%` }}
                      className="w-3 rounded-t bg-light-primary transition-all sm:w-4"
                    />
                    <div
                      title={`Demo Offerings: ${item.demoOfferings}`}
                      style={{ height: `${offeringHeightPct}%` }}
                      className="w-3 rounded-t bg-saffron-accent transition-all sm:w-4"
                    />
                  </div>
                  <span className="font-label text-[11px] font-bold text-light-on-surface-variant">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Demo Booking Requests Table */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm xl:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-xl font-bold text-light-primary">
                Recent Demo Booking Requests
              </h2>
              <p className="font-body text-xs text-light-on-surface-variant">
                Sample placeholder entries for layout preview only
              </p>
            </div>
            <Link
              to="/admin/bookings"
              className="rounded border border-light-primary px-3 py-1.5 font-label text-xs font-bold text-light-primary hover:bg-light-primary hover:text-light-on-primary"
            >
              View All Demo Requests
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-label text-xs font-bold uppercase tracking-wide text-light-on-surface-variant">
                  <th className="px-3 py-2.5">Demo ID</th>
                  <th className="px-3 py-2.5">Devotee (Sample)</th>
                  <th className="px-3 py-2.5">Pooja</th>
                  <th className="px-3 py-2.5">Date</th>
                  <th className="px-3 py-2.5">Demo Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60 font-body text-sm">
                {demoBookings.slice(0, 5).map((booking) => (
                  <tr key={booking.id} className="hover:bg-light-surface-container-low/60">
                    <td className="px-3 py-2.5 font-label text-xs font-bold text-light-primary">
                      {booking.id}
                    </td>
                    <td className="px-3 py-2.5 text-light-on-surface">{booking.devoteePlaceholder}</td>
                    <td className="px-3 py-2.5 text-light-on-surface-variant">{booking.poojaName}</td>
                    <td className="px-3 py-2.5 text-xs text-light-on-surface-variant">
                      {booking.preferredDatePlaceholder}
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-label text-[11px] font-bold ${
                          booking.status === 'demo-reviewed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-light-tertiary-container text-light-on-tertiary-container'
                        }`}
                      >
                        {booking.status === 'demo-reviewed' ? 'Demo Reviewed' : 'Demo Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
