import { useState, type FormEvent } from 'react';
import { AdminIcon } from '../../components/admin/AdminIcon';
import { useAdminData } from '../../context/AdminDataContext';
import { GALLERY_ASSET_PRESETS } from '../../data/adminMockData';
import type { AdminGalleryCategory, AdminGalleryItem } from '../../types/admin';

const EMPTY_GALLERY: Omit<AdminGalleryItem, 'id'> = {
  title: '',
  tamilTitle: '',
  category: 'temple',
  imageUrl: GALLERY_ASSET_PRESETS[0].url,
  caption: '',
};

const CATEGORY_OPTIONS: { id: 'all' | AdminGalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'temple', label: 'Temple' },
  { id: 'deity', label: 'Deity' },
  { id: 'pooja', label: 'Pooja' },
  { id: 'festivals', label: 'Festivals' },
];

export function GalleryManagementPage() {
  const { galleryItems, addGalleryItem, updateGalleryItem, deleteGalleryItem } = useAdminData();
  const [filter, setFilter] = useState<'all' | AdminGalleryCategory>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formState, setFormState] = useState<Omit<AdminGalleryItem, 'id'>>(EMPTY_GALLERY);

  const visibleItems =
    filter === 'all' ? galleryItems : galleryItems.filter((item) => item.category === filter);

  const openCreate = () => {
    setEditingId(null);
    setFormState(EMPTY_GALLERY);
    setFormOpen(true);
  };

  const openEdit = (item: AdminGalleryItem) => {
    setEditingId(item.id);
    setFormState({
      title: item.title,
      tamilTitle: item.tamilTitle,
      category: item.category,
      imageUrl: item.imageUrl,
      caption: item.caption,
    });
    setFormOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.title.trim()) return;
    if (editingId) {
      updateGalleryItem({ id: editingId, ...formState });
    } else {
      addGalleryItem(formState);
    }
    setFormOpen(false);
    setEditingId(null);
    setFormState(EMPTY_GALLERY);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-2xl font-bold text-light-primary">
            Gallery Management (Mock Data)
          </h2>
          <p className="font-body text-sm text-light-on-surface-variant">
            Manage representative temple gallery entries across Temple, Deity, Pooja, and Festivals.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-light-secondary px-4 py-2 font-label text-xs font-bold text-light-on-secondary shadow-sm hover:bg-light-primary"
        >
          <AdminIcon name="plus" className="h-4 w-4" />
          <span>Add Gallery Entry</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORY_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setFilter(option.id)}
            className={`rounded-full px-4 py-1.5 font-label text-xs font-bold transition-colors ${
              filter === option.id
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-temple-gold/60 bg-light-surface-container-lowest p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-headline text-xl font-bold text-light-primary">
              {editingId ? 'Edit Gallery Entry' : 'New Gallery Entry'}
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
              <span className="font-label text-xs font-bold text-light-on-surface">Title *</span>
              <input
                type="text"
                required
                value={formState.title}
                onChange={(e) => setFormState((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Sanctum Gopuram View"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Tamil Title
              </span>
              <input
                type="text"
                lang="ta"
                value={formState.tamilTitle}
                onChange={(e) => setFormState((prev) => ({ ...prev, tamilTitle: e.target.value }))}
                placeholder="தமிழ் தலைப்பு"
                className="rounded border border-light-outline-variant px-3 py-2 font-tamil text-sm focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">Category</span>
              <select
                value={formState.category}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    category: e.target.value as AdminGalleryCategory,
                  }))
                }
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              >
                <option value="temple">Temple</option>
                <option value="deity">Deity</option>
                <option value="pooja">Pooja</option>
                <option value="festivals">Festivals</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Select Temple Asset
              </span>
              <select
                value={formState.imageUrl}
                onChange={(e) => setFormState((prev) => ({ ...prev, imageUrl: e.target.value }))}
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              >
                {GALLERY_ASSET_PRESETS.map((asset) => (
                  <option key={asset.id} value={asset.url}>
                    {asset.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="font-label text-xs font-bold text-light-on-surface">Caption *</span>
              <input
                type="text"
                required
                value={formState.caption}
                onChange={(e) => setFormState((prev) => ({ ...prev, caption: e.target.value }))}
                placeholder="Caption displayed in preview modal"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              />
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
              {editingId ? 'Save Changes' : 'Add Entry'}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm"
          >
            <div>
              <img
                src={item.imageUrl}
                alt={item.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-4">
                <span className="inline-block rounded-full border border-temple-gold/40 bg-light-tertiary-container px-2.5 py-0.5 font-label text-[11px] font-bold capitalize text-light-on-tertiary-container">
                  {item.category}
                </span>
                <h3 className="mt-2 font-headline text-lg font-bold text-light-primary">
                  {item.title}
                </h3>
                {item.tamilTitle && (
                  <p lang="ta" className="font-tamil text-xs font-semibold text-light-secondary">
                    {item.tamilTitle}
                  </p>
                )}
                <p className="mt-1 font-body text-xs text-light-on-surface-variant">
                  {item.caption}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-light-outline-variant/60 px-4 py-3">
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="inline-flex items-center gap-1 rounded border border-light-primary px-2.5 py-1 font-label text-xs font-bold text-light-primary hover:bg-light-surface-container-low"
              >
                <AdminIcon name="edit" className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => deleteGalleryItem(item.id)}
                className="inline-flex items-center gap-1 rounded border border-red-300 px-2.5 py-1 font-label text-xs font-bold text-red-700 hover:bg-red-50"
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
