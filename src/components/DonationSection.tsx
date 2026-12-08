import { useState, type FormEvent } from 'react';
import type { Language, TempleHomepageContent } from '../types/temple';

interface DonationSectionProps {
  language: Language;
  donation: TempleHomepageContent['donation'];
}

export function DonationSection({ language, donation }: DonationSectionProps) {
  const [devoteeName, setDevoteeName] = useState('');
  const [amount, setAmount] = useState('');
  const [purposeIndex, setPurposeIndex] = useState(0);
  const [showDemoNotice, setShowDemoNotice] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowDemoNotice(true);
  };

  return (
    <div
      id="donation"
      className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-sm sm:p-8"
    >
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            lang={language}
            className="font-headline text-[28px] font-semibold leading-9 text-light-primary"
          >
            {donation.heading}
          </h2>
          <span
            role="status"
            lang={language}
            className="inline-flex items-center gap-1 rounded-full border border-temple-gold/40 bg-light-tertiary-container px-3 py-1 font-label text-xs font-bold text-light-on-tertiary-container"
          >
            {donation.badge}
          </span>
        </div>

        <p lang={language} className="mb-6 font-body text-sm leading-5 text-light-on-surface-variant">
          {donation.disclaimer}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span lang={language} className="font-label text-[13px] font-bold text-light-on-surface">
              {donation.devoteeNameLabel}
            </span>
            <input
              type="text"
              required
              value={devoteeName}
              onChange={(event) => setDevoteeName(event.target.value)}
              placeholder={donation.devoteeNamePlaceholder}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-base text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span lang={language} className="font-label text-[13px] font-bold text-light-on-surface">
              {donation.amountLabel}
            </span>
            <input
              type="number"
              min={1}
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder={donation.amountPlaceholder}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-base tabular-nums text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span lang={language} className="font-label text-[13px] font-bold text-light-on-surface">
              {donation.purposeLabel}
            </span>
            <select
              required
              value={purposeIndex}
              onChange={(event) => setPurposeIndex(Number(event.target.value))}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-base text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            >
              {donation.purposes.map((purpose, idx) => (
                <option key={purpose} value={idx}>
                  {purpose}
                </option>
              ))}
            </select>
          </label>

          <button
            type="submit"
            lang={language}
            className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded bg-light-primary px-6 py-3 font-label text-[15px] font-bold text-light-on-primary shadow-sm transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-temple-gold"
          >
            {donation.submitBtn}
          </button>
        </form>

        {showDemoNotice && (
          <div
            role="status"
            lang={language}
            className="mt-4 rounded border border-light-outline-variant bg-light-surface-variant p-4 font-body text-sm leading-5 text-light-on-surface-variant"
          >
            {donation.demoNotice}
          </div>
        )}
      </div>
    </div>
  );
}
