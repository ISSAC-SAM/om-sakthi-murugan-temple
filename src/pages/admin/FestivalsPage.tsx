import { useState, type FormEvent } from 'react';
import { AdminIcon } from '../../components/admin/AdminIcon';
import { useAdminData } from '../../context/AdminDataContext';
import type { AdminFestival } from '../../types/admin';

const EMPTY_FESTIVAL: Omit<AdminFestival, 'id'> = {
  title: '',
  tamilTitle: '',
  datePlaceholder: 'Date: Placeholder (TBC)',
  description: '',
  featured: true,
};

export function FestivalsPage() {
  const { festivals, addFestival, updateFestival, deleteFestival } = useAdminData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formState, setFormState] = useState<Omit<AdminFestival, 'id'>>(EMPTY_FESTIVAL);

  const openCreate = () => {
    setEditingId(null);
    setFormState(EMPTY_FESTIVAL);
    setFormOpen(true);
  };

  const openEdit = (festival: AdminFestival) => {
    setEditingId(festival.id);
    setFormState({
      title: festival.title,
      tamilTitle: festival.tamilTitle,
      datePlaceholder: festival.datePlaceholder,
      description: festival.description,
      featured: festival.featured,
    });
    setFormOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.title.trim()) return;
    if (editingId) {
      updateFestival({ id: editingId, ...formState });
    } else {
      addFestival(formState);
    }
    setFormOpen(false);
    setEditingId(null);
    setFormState(EMPTY_FESTIVAL);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-2xl font-bold text-light-primary">
            Manage Festivals (Mock Data)
          </h2>
          <p className="font-body text-sm text-light-on-surface-variant">
            Manage festival calendar entries. Dates are kept as placeholders until confirmed.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-light-secondary px-4 py-2 font-label text-xs font-bold text-light-on-secondary shadow-sm hover:bg-light-primary"
        >
          <AdminIcon name="plus" className="h-4 w-4" />
          <span>Add Festival</span>
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-temple-gold/60 bg-light-surface-container-lowest p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-headline text-xl font-bold text-light-primary">
              {editingId ? 'Edit Festival' : 'New Festival'}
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
                Festival Name (English) *
              </span>
              <input
                type="text"
                required
                value={formState.title}
                onChange={(e) => setFormState((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Vaikasi Visakam"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Festival Name (Tamil)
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

            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Date Placeholder
              </span>
              <input
                type="text"
                value={formState.datePlaceholder}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, datePlaceholder: e.target.value }))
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
                value={formState.description}
                onChange={(e) => setFormState((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Festival observance summary"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="inline-flex items-center gap-2 sm:col-span-2">
              <input
                type="checkbox"
                checked={formState.featured}
                onChange={(e) => setFormState((prev) => ({ ...prev, featured: e.target.checked }))}
                className="h-4 w-4 rounded border-light-outline-variant text-light-primary"
              />
              <span className="font-body text-sm text-light-on-surface">
                Featured in homepage calendar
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
              {editingId ? 'Save Changes' : 'Create Festival'}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {festivals.map((festival) => (
          <article
            key={festival.id}
            className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-headline text-xl font-bold text-light-primary">
                    {festival.title}
                  </h3>
                  {festival.tamilTitle && (
                    <p lang="ta" className="font-tamil text-sm font-semibold text-light-secondary">
                      {festival.tamilTitle}
                    </p>
                  )}
                </div>
                <span className="rounded-full border border-temple-gold/50 bg-light-tertiary-container px-2.5 py-0.5 font-label text-[11px] font-bold text-light-on-tertiary-container">
                  {festival.datePlaceholder}
                </span>
              </div>

              <p className="mt-3 font-body text-sm text-light-on-surface-variant">
                {festival.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-light-outline-variant/60 pt-3">
              <span className="font-label text-[11px] font-bold text-light-on-surface-variant">
                {festival.featured ? 'Featured on Homepage' : 'Standard Listing'}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(festival)}
                  className="inline-flex items-center gap-1.5 rounded border border-light-primary px-3 py-1.5 font-label text-xs font-bold text-light-primary hover:bg-light-surface-container-low"
                >
                  <AdminIcon name="edit" className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteFestival(festival.id)}
                  className="inline-flex items-center gap-1.5 rounded border border-red-300 px-3 py-1.5 font-label text-xs font-bold text-red-700 hover:bg-red-50"
                >
                  <AdminIcon name="trash" className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
