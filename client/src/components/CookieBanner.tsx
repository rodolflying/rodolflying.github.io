import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { ctaClass } from '@/components/ui/headers';
import { analyticsEnabled, CONSENT_EVENT, getConsent, setConsent } from '@/lib/analytics';

/**
 * Asks before measuring. Accept and Reject weigh the same; nothing is measured until Accept.
 * The footer's "Cookie preferences" reopens it.
 */
const CookieBanner = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(() => analyticsEnabled && getConsent() === null);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (value: 'granted' | 'denied') => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div role="region" aria-label={t('cookies.title')} className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-6 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-line bg-surface-1 p-5 shadow-2xl sm:flex sm:items-center sm:gap-6">
        <p className="text-sm text-ink-2 leading-relaxed">
          {t('cookies.text')}{' '}
          <Link href="/privacidad" className="text-star underline underline-offset-2 hover:text-star-soft">
            {t('cookies.policy')}
          </Link>
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-0 sm:flex sm:flex-shrink-0">
          <button type="button" onClick={() => choose('denied')} className={ctaClass('secondary', 'justify-center')}>
            {t('cookies.reject')}
          </button>
          <button type="button" onClick={() => choose('granted')} className={ctaClass('secondary', 'justify-center')}>
            {t('cookies.accept')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
