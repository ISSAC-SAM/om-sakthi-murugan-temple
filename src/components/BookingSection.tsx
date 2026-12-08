import { useState, type FormEvent } from 'react';
import type { BookingFormData, Language, PoojaService, TempleHomepageContent } from '../types/temple';
import { TempleIcon } from './TempleIcon';

interface BookingSectionProps {
  language: Language;
  booking: TempleHomepageContent['booking'];
  poojaOptions: PoojaService[];
}

export function BookingSection({ language, booking, poojaOptions }: BookingSectionProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    devoteeName: '',
    mobileNumber: '',
    poojaId: poojaOptions[0]?.id ?? 'daily-pooja',
    preferredDate: '',
  });
  const [submittedPreview, setSubmittedPreview] = useState<{
    poojaId: string;
    preferredDate: string;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedPreview({
      poojaId: formData.poojaId,
      preferredDate: formData.preferredDate,
    });
  };

  const confirmedPoojaTitle =
    poojaOptions.find((item) => item.id === submittedPreview?.poojaId)?.title ??
    poojaOptions[0]?.title ??
    '';

  return (
    <div className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm sm:p-8">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            lang={language}
            className="font-headline text-[28px] font-semibold leading-9 text-light-primary"
          >
            {booking.heading}
          </h2>
          <span
            role="status"
            lang={language}
            className="inline-flex items-center gap-1 rounded-full border border-temple-gold/40 bg-light-tertiary-container px-3 py-1 font-label text-xs font-bold text-light-on-tertiary-container"
          >
            {booking.badge}
          </span>
        </div>

        <p lang={language} className="mb-6 font-body text-sm leading-5 text-light-on-surface-variant">
          {booking.disclaimer}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span lang={language} className="font-label text-[13px] font-bold text-light-on-surface">
              {booking.devoteeNameLabel}
            </span>
            <input
              type="text"
              required
              value={formData.devoteeName}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, devoteeName: event.target.value }))
              }
              placeholder={booking.devoteeNamePlaceholder}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-base text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span lang={language} className="font-label text-[13px] font-bold text-light-on-surface">
              {booking.mobileLabel}
            </span>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3 text-light-on-surface-variant">
                <TempleIcon name="phone" className="h-4 w-4" />
              </span>
              <input
                type="tel"
                required
                inputMode="tel"
                value={formData.mobileNumber}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, mobileNumber: event.target.value }))
                }
                placeholder={booking.mobilePlaceholder}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest py-2.5 pl-10 pr-4 font-body text-base text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span lang={language} className="font-label text-[13px] font-bold text-light-on-surface">
                {booking.poojaSelectLabel}
              </span>
              <select
                required
                value={formData.poojaId}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, poojaId: event.target.value }))
                }
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-base text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              >
                {poojaOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span lang={language} className="font-label text-[13px] font-bold text-light-on-surface">
                {booking.dateLabel}
              </span>
              <input
                type="date"
                required
                value={formData.preferredDate}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, preferredDate: event.target.value }))
                }
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-base text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>

          <button
            type="submit"
            lang={language}
            className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded bg-light-secondary px-6 py-3 font-label text-[15px] font-bold text-light-on-secondary shadow-sm transition-colors duration-150 hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
          >
            {booking.submitBtn}
          </button>
        </form>

        {submittedPreview && (
          <div
            role="status"
            lang={language}
            className="mt-4 rounded border border-temple-gold/50 bg-light-tertiary-container p-4 font-body text-sm leading-5 text-light-on-tertiary-container"
          >
            {booking.confirmationTemplate(confirmedPoojaTitle, submittedPreview.preferredDate)}
          </div>
        )}
      </div>
    </div>
  );
}
