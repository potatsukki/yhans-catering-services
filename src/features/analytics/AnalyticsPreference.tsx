import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { analyticsPreferenceKey, measurementId, setAnalyticsEnabled, trackConversion, trackPage } from './analytics';

export function AnalyticsPreference() {
  const { pathname } = useLocation();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!measurementId) return;
    try {
      if (localStorage.getItem(analyticsPreferenceKey) === 'allow') {
        setAllowed(setAnalyticsEnabled(true));
      }
    } catch { /* Analytics stays off if the preference cannot be read. */ }
  }, []);

  useEffect(() => {
    if (!allowed) return;
    trackPage(pathname);
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.protocol === 'tel:') trackConversion('contact_phone_click');
      else if (anchor.protocol === 'mailto:') trackConversion('contact_email_click');
      else if (anchor.hostname === 'www.facebook.com' || anchor.hostname === 'facebook.com') trackConversion('contact_facebook_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [allowed, pathname]);

  if (!measurementId) return null;
  return (
    <button
      type="button"
      aria-pressed={allowed}
      className="min-h-11 px-2 text-xs underline underline-offset-4"
      onClick={() => {
        const enabled = setAnalyticsEnabled(!allowed);
        setAllowed(enabled);
        try { localStorage.setItem(analyticsPreferenceKey, enabled ? 'allow' : 'off'); }
        catch { /* The current in-memory choice still takes effect. */ }
      }}
    >
      Allow usage analytics
    </button>
  );
}
