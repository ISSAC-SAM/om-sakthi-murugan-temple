import { useState, type FormEvent } from 'react';
import { AdminIcon } from '../../components/admin/AdminIcon';
import { useAdminData } from '../../context/AdminDataContext';
import type { AdminPoojaService } from '../../types/admin';

const EMPTY_FORM: Omit<AdminPoojaService, 'id'> = {
  title: '',
  tamilTitle: '',
  timingPlaceholder: 'Placeholder (TBC)',
  feePlaceholder: 'Fee: Placeholder (TBC)',
  summary: '',
  active: true,
};

export function PoojaServicesPage() {
  const { services, addService, updateService, deleteService } = useAdminData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formState, setFormState] = useState<Omit<AdminPoojaService, 'id'>>(EMPTY_FORM);

  const openCreateForm = () => {
    setEditingId(null);
    setFormState(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEditForm = (service: AdminPoojaService) => {
    setEditingId(service.id);
    setFormState({
      title: service.title,
      tamilTitle: service.tamilTitle,
      timingPlaceholder: service.timingPlaceholder,
      feePlaceholder: service.feePlaceholder,
      summary: service.summary,
      active: service.active,
    });
    setFormOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.title.trim()) return;
    if (editingId) {
      updateService({ id: editingId, ...formState });
    } else {
      addService(formState);
    }
    setFormOpen(false);
    setEditingId(null);
    setFormState(EMPTY_FORM);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-2xl font-bold text-light-primary">
            Manage Pooja Services (Mock Data)
          </h2>
          <p className="font-body text-sm text-light-on-surface-variant">
            Add, edit, or remove local pooja service items. Timings and fees remain placeholders.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-light-secondary px-4 py-2 font-label text-xs font-bold text-light-on-secondary shadow-sm hover:bg-light-primary"
        >
          <AdminIcon name="plus" className="h-4 w-4" />
          <span>Add Pooja Service</span>
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-temple-gold/60 bg-light-surface-container-lowest p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-headline text-xl font-bold text-light-primary">
              {editingId ? 'Edit Pooja Service' : 'New Pooja Service'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded p-1 text-light-on-surface-variant hover:bg-light-surface-container-low"
              aria-label="Close form"
            >
              <AdminIcon name="close" className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Service Name (English) *
              </span>
              <input
                type="text"
                required
                value={formState.title}
                onChange={(e) => setFormState((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Kavadi Archana (Demo)"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Service Name (Tamil)
              </span>
              <input
                type="text"
                lang="ta"
                value={formState.tamilTitle}
                onChange={(e) => setFormState((prev) => ({ ...prev, tamilTitle: e.target.value }))}
                placeholder="தமிழ் பெயர்"
                className="rounded border border-light-outline-variant px-3 py-2 font-tamil text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Timing Placeholder
              </span>
              <input
                type="text"
                value={formState.timingPlaceholder}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, timingPlaceholder: e.target.value }))
                }
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Fee Placeholder
              </span>
              <input
                type="text"
                value={formState.feePlaceholder}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, feePlaceholder: e.target.value }))
                }
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Description *
              </span>
              <textarea
                rows={3}
                required
                value={formState.summary}
                onChange={(e) => setFormState((prev) => ({ ...prev, summary: e.target.value }))}
                placeholder="Brief ritual description"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="inline-flex items-center gap-2 sm:col-span-2">
              <input
                type="checkbox"
                checked={formState.active}
                onChange={(e) => setFormState((prev) => ({ ...prev, active: e.target.checked }))}
                className="h-4 w-4 rounded border-light-outline-variant text-light-primary"
              />
              <span className="font-body text-sm text-light-on-surface">
                Visible in public demo list
              </span>
            </label>
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded border border-light-outline-variant px-4 py-2 font-label text-xs font-bold text-light-on-surface hover:bg-light-surface-container-low"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-light-primary px-4 py-2 font-label text-xs font-bold text-light-on-primary hover:bg-light-primary-container"
            >
              {editingId ? 'Save Changes' : 'Create Service'}
            </button>
          </div>
        </form>
      )}

      {/* Services List */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.id}
            className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-headline text-xl font-bold text-light-primary">
                    {service.title}
                  </h3>
                  {service.tamilTitle && (
                    <p lang="ta" className="font-tamil text-sm font-semibold text-light-secondary">
                      {service.tamilTitle}
                    </p>
                  )}
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-label text-[11px] font-bold ${
                    service.active
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-light-surface-container text-light-on-surface-variant'
                  }`}
                >
                  {service.active ? 'Active' : 'Hidden'}
                </span>
              </div>

              <p className="mt-3 font-body text-sm text-light-on-surface-variant">
                {service.summary}
              </p>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded bg-light-surface-container-low px-2.5 py-1 font-body text-light-on-surface-variant">
                  {service.timingPlaceholder}
                </span>
                <span className="rounded bg-light-surface-container-low px-2.5 py-1 font-body text-light-on-surface-variant">
                  {service.feePlaceholder}
                </span>
              </div>
            </div>

            <div className="mt-4 flex justify-end gap-2 border-t border-light-outline-variant/60 pt-3">
              <button
                type="button"
                onClick={() => openEditForm(service)}
                className="inline-flex items-center gap-1.5 rounded border border-light-primary px-3 py-1.5 font-label text-xs font-bold text-light-primary hover:bg-light-surface-container-low"
              >
                <AdminIcon name="edit" className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => deleteService(service.id)}
                className="inline-flex items-center gap-1.5 rounded border border-red-300 px-3 py-1.5 font-label text-xs font-bold text-red-700 hover:bg-red-50"
              >
                <AdminIcon name="trash" className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
