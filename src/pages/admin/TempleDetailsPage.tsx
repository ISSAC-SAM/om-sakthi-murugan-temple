import { useState, type FormEvent } from 'react';
import { useAdminData } from '../../context/AdminDataContext';
import type { TempleDetailsPlaceholder } from '../../types/admin';

export function TempleDetailsPage() {
  const { templeDetails, updateTempleDetails } = useAdminData();
  const [formState, setFormState] = useState<TempleDetailsPlaceholder>(templeDetails);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateTempleDetails(formState);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-2xl font-bold text-light-primary">
          Temple Contact & Placeholder Information
        </h2>
        <p className="font-body text-sm text-light-on-surface-variant">
          Edit placeholder temple details in local state. Database persistence will be enabled when
          Supabase is connected in a future phase.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-light-on-surface">
              Temple Name (English)
            </span>
            <input
              type="text"
              required
              value={formState.templeName}
              onChange={(e) => setFormState((prev) => ({ ...prev, templeName: e.target.value }))}
              className="rounded border border-light-outline-variant px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-light-on-surface">
              Temple Name (Tamil)
            </span>
            <input
              type="text"
              lang="ta"
              value={formState.tamilName}
              onChange={(e) => setFormState((prev) => ({ ...prev, tamilName: e.target.value }))}
              className="rounded border border-light-outline-variant px-3.5 py-2 font-tamil text-sm focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="font-label text-xs font-bold text-light-on-surface">
              Address Placeholder
            </span>
            <input
              type="text"
              value={formState.addressPlaceholder}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, addressPlaceholder: e.target.value }))
              }
              className="rounded border border-light-outline-variant px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-light-on-surface">
              Phone Placeholder
            </span>
            <input
              type="text"
              value={formState.phonePlaceholder}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, phonePlaceholder: e.target.value }))
              }
              className="rounded border border-light-outline-variant px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-light-on-surface">
              Email Placeholder
            </span>
            <input
              type="text"
              value={formState.emailPlaceholder}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, emailPlaceholder: e.target.value }))
              }
              className="rounded border border-light-outline-variant px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-light-on-surface">
              Morning Hours Placeholder
            </span>
            <input
              type="text"
              value={formState.morningHoursPlaceholder}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, morningHoursPlaceholder: e.target.value }))
              }
              className="rounded border border-light-outline-variant px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold text-light-on-surface">
              Evening Hours Placeholder
            </span>
            <input
              type="text"
              value={formState.eveningHoursPlaceholder}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, eveningHoursPlaceholder: e.target.value }))
              }
              className="rounded border border-light-outline-variant px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="font-label text-xs font-bold text-light-on-surface">
              History / Sthala Puranam Placeholder
            </span>
            <textarea
              rows={3}
              value={formState.historyPlaceholder}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, historyPlaceholder: e.target.value }))
              }
              className="rounded border border-light-outline-variant px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="font-label text-xs font-bold text-light-on-surface">
              Google Maps Placeholder Note
            </span>
            <input
              type="text"
              value={formState.mapsStatusNote}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, mapsStatusNote: e.target.value }))
              }
              className="rounded border border-light-outline-variant px-3.5 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-5 flex justify-end gap-3 border-t border-light-outline-variant/60 pt-4">
          <button
            type="button"
            onClick={() => setFormState(templeDetails)}
            className="rounded border border-light-outline-variant px-4 py-2 font-label text-xs font-bold text-light-on-surface hover:bg-light-surface-container-low"
          >
            Revert Unsaved
          </button>
          <button
            type="submit"
            className="rounded bg-light-primary px-5 py-2 font-label text-xs font-bold text-light-on-primary shadow-sm hover:bg-light-primary-container"
          >
            Save Placeholder Details
          </button>
        </div>
      </form>
    </div>
  );
}
