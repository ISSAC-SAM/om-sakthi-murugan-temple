import { useAdminData } from '../../context/AdminDataContext';

export function SettingsPage() {
  const { settings, updateSettings, resetAllMockData } = useAdminData();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-2xl font-bold text-light-primary">
          Admin & Portal Settings (Demo)
        </h2>
        <p className="font-body text-sm text-light-on-surface-variant">
          Local preview configuration and architecture readiness status.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Local Preview Settings */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm">
          <h3 className="mb-4 font-headline text-xl font-bold text-light-primary">
            Preview Preferences
          </h3>

          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold text-light-on-surface">
                Default Public Language Preference
              </span>
              <select
                value={settings.defaultPublicLanguage}
                onChange={(e) =>
                  updateSettings({
                    ...settings,
                    defaultPublicLanguage: e.target.value as 'en' | 'ta',
                  })
                }
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-sm focus:border-light-primary focus:outline-none"
              >
                <option value="en">English (EN)</option>
                <option value="ta">Tamil (தமிழ்)</option>
              </select>
            </label>

            <label className="flex items-center justify-between gap-3 rounded border border-light-outline-variant/70 bg-light-surface-container-low p-3">
              <div>
                <p className="font-label text-xs font-bold text-light-on-surface">
                  Show Demo Status Badges
                </p>
                <p className="font-body text-xs text-light-on-surface-variant">
                  Keep clear demo notices visible across forms and tables.
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.showDemoBanners}
                onChange={(e) =>
                  updateSettings({ ...settings, showDemoBanners: e.target.checked })
                }
                className="h-4 w-4 rounded border-light-outline-variant text-light-primary"
              />
            </label>

            <label className="flex items-center justify-between gap-3 rounded border border-light-outline-variant/70 bg-light-surface-container-low p-3">
              <div>
                <p className="font-label text-xs font-bold text-light-on-surface">
                  Maintenance Preview Flag (Mock)
                </p>
                <p className="font-body text-xs text-light-on-surface-variant">
                  Local toggle demonstration only — does not disable public routes.
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.maintenancePreviewMode}
                onChange={(e) =>
                  updateSettings({ ...settings, maintenancePreviewMode: e.target.checked })
                }
                className="h-4 w-4 rounded border-light-outline-variant text-light-primary"
              />
            </label>
          </div>
        </section>

        {/* System Status & Mock Reset */}
        <section className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm">
          <div>
            <h3 className="mb-4 font-headline text-xl font-bold text-light-primary">
              Integration & Demo Data Status
            </h3>

            <ul className="flex flex-col gap-3 font-body text-sm">
              <li className="flex items-center justify-between rounded border border-light-outline-variant/70 px-3.5 py-2.5">
                <span className="text-light-on-surface">Supabase Database</span>
                <span className="rounded-full bg-light-tertiary-container px-2.5 py-0.5 font-label text-xs font-bold text-light-on-tertiary-container">
                  Not Connected (Future Phase)
                </span>
              </li>
              <li className="flex items-center justify-between rounded border border-light-outline-variant/70 px-3.5 py-2.5">
                <span className="text-light-on-surface">Authentication Mode</span>
                <span className="rounded-full bg-light-tertiary-container px-2.5 py-0.5 font-label text-xs font-bold text-light-on-tertiary-container">
                  Mock Demo Session Only
                </span>
              </li>
              <li className="flex items-center justify-between rounded border border-light-outline-variant/70 px-3.5 py-2.5">
                <span className="text-light-on-surface">Payment Gateway</span>
                <span className="rounded-full bg-light-surface-variant px-2.5 py-0.5 font-label text-xs font-bold text-light-on-surface-variant">
                  Disabled (Visual Demo Only)
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-6 border-t border-light-outline-variant/60 pt-4">
            <button
              type="button"
              onClick={resetAllMockData}
              className="w-full rounded border border-light-secondary px-4 py-2.5 font-label text-xs font-bold text-light-secondary transition-colors hover:bg-light-secondary hover:text-light-on-secondary"
            >
              Reset All Local Mock Data to Defaults
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
