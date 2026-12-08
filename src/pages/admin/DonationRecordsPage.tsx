import { useState } from 'react';
import { useAdminData } from '../../context/AdminDataContext';

export function DonationRecordsPage() {
  const { demoDonations } = useAdminData();
  const [purposeFilter, setPurposeFilter] = useState<string>('all');

  const purposes = ['all', ...Array.from(new Set(demoDonations.map((d) => d.purpose)))];
  const visibleDonations =
    purposeFilter === 'all'
      ? demoDonations
      : demoDonations.filter((item) => item.purpose === purposeFilter);

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-lg border border-light-outline-variant bg-light-surface-variant p-4 text-sm text-light-on-surface-variant">
        <strong className="text-light-primary">Visual Demo Only — No Real Payments:</strong> All
        entries listed here are sample demo placeholders for layout inspection. No payment gateway
        is integrated and no financial transactions are recorded.
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {purposes.map((purpose) => (
          <button
            key={purpose}
            type="button"
            onClick={() => setPurposeFilter(purpose)}
            className={`rounded-full px-3.5 py-1.5 font-label text-xs font-bold transition-colors ${
              purposeFilter === purpose
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
            }`}
          >
            {purpose === 'all' ? 'All Sample Purposes' : purpose}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-label text-xs font-bold uppercase tracking-wide text-light-on-surface-variant">
              <th className="px-4 py-3">Demo ID</th>
              <th className="px-4 py-3">Donor (Sample)</th>
              <th className="px-4 py-3">Purpose</th>
              <th className="px-4 py-3">Amount (Placeholder)</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Mode</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60 font-body text-sm">
            {visibleDonations.map((record) => (
              <tr key={record.id} className="hover:bg-light-surface-container-low/50">
                <td className="px-4 py-3 font-label text-xs font-bold text-light-primary">
                  {record.id}
                </td>
                <td className="px-4 py-3 text-light-on-surface">{record.donorPlaceholder}</td>
                <td className="px-4 py-3 text-light-on-surface-variant">{record.purpose}</td>
                <td className="px-4 py-3 font-semibold text-light-secondary">
                  {record.amountPlaceholder}
                </td>
                <td className="px-4 py-3 text-xs text-light-on-surface-variant">
                  {record.datePlaceholder}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-block rounded-full border border-temple-gold/40 bg-light-tertiary-container px-2.5 py-0.5 font-label text-[11px] font-bold text-light-on-tertiary-container">
                    {record.modeLabel}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
