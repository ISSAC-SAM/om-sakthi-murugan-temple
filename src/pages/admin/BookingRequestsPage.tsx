import { useState } from 'react';
import { useAdminData } from '../../context/AdminDataContext';
import type { DemoBookingStatus } from '../../types/admin';

export function BookingRequestsPage() {
  const { demoBookings, updateDemoBookingStatus } = useAdminData();
  const [statusFilter, setStatusFilter] = useState<'all' | DemoBookingStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = demoBookings.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.devoteePlaceholder.toLowerCase().includes(q) ||
      item.poojaName.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-lg border border-temple-gold/50 bg-light-tertiary-container p-4 text-sm text-light-on-tertiary-container">
        <strong>Sample Demo Data Only:</strong> These records are placeholder examples for admin
        UI demonstration. No real devotee bookings are stored or transmitted.
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: 'All Sample Entries' },
            { id: 'demo-pending' as const, label: 'Demo Pending' },
            { id: 'demo-reviewed' as const, label: 'Demo Reviewed' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-full px-3.5 py-1.5 font-label text-xs font-bold transition-colors ${
                statusFilter === tab.id
                  ? 'bg-light-primary text-light-on-primary'
                  : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter sample requests..."
          aria-label="Filter sample booking requests"
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none sm:w-64"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-label text-xs font-bold uppercase tracking-wide text-light-on-surface-variant">
              <th className="px-4 py-3">Demo ID</th>
              <th className="px-4 py-3">Devotee (Sample)</th>
              <th className="px-4 py-3">Contact (Placeholder)</th>
              <th className="px-4 py-3">Pooja</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Demo Status</th>
              <th className="px-4 py-3 text-right">Demo Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60 font-body text-sm">
            {filtered.map((booking) => (
              <tr key={booking.id} className="hover:bg-light-surface-container-low/50">
                <td className="px-4 py-3 font-label text-xs font-bold text-light-primary">
                  {booking.id}
                </td>
                <td className="px-4 py-3 text-light-on-surface">{booking.devoteePlaceholder}</td>
                <td className="px-4 py-3 text-xs tabular-nums text-light-on-surface-variant">
                  {booking.contactPlaceholder}
                </td>
                <td className="px-4 py-3 font-semibold text-light-on-surface">{booking.poojaName}</td>
                <td className="px-4 py-3 text-xs text-light-on-surface-variant">
                  {booking.preferredDatePlaceholder}
                </td>
                <td className="px-4 py-3">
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
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() =>
                      updateDemoBookingStatus(
                        booking.id,
                        booking.status === 'demo-pending' ? 'demo-reviewed' : 'demo-pending',
                      )
                    }
                    className="rounded border border-light-primary px-3 py-1 font-label text-xs font-bold text-light-primary hover:bg-light-primary hover:text-light-on-primary"
                  >
                    {booking.status === 'demo-pending' ? 'Mark Demo Reviewed' : 'Set Demo Pending'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
