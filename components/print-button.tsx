'use client';

export function PrintButton({ locale = 'en' }: { locale?: 'en' | 'bn' }) {
  return (
    <button type="button" className="quiet-button" onClick={() => window.print()}>
      {locale === 'bn' ? 'প্রিন্ট / PDF হিসেবে সংরক্ষণ করুন' : 'Print / Save as PDF'}
    </button>
  );
}
