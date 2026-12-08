import { afterEach, describe, expect, it, vi } from 'vitest';

describe('opt-in analytics', () => {
  afterEach(() => {
    history.replaceState({}, '', '/');
    document.getElementById('yhans-ga4')?.remove();
    Reflect.deleteProperty(window, 'dataLayer');
    Reflect.deleteProperty(window, 'gtag');
    Reflect.deleteProperty(window, 'ga-disable-G-LOCALTEST');
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('loads once after consent, sends only the approved route and event name, and honors opt-out', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-LOCALTEST');
    history.replaceState({}, '', '/packages?address=test%40example.com#private-note');
    const analytics = await import('./analytics');
    analytics.trackConversion('inquiry_details_copied');
    expect(document.getElementById('yhans-ga4')).toBeNull();

    expect(analytics.setAnalyticsEnabled(true)).toBe(true);
    expect(analytics.setAnalyticsEnabled(true)).toBe(true);
    expect(document.querySelectorAll('#yhans-ga4')).toHaveLength(1);
    analytics.trackPage('/packages');
    analytics.trackPage('/packages');
    analytics.trackConversion('inquiry_details_copied');

    const calls = (Reflect.get(window, 'dataLayer') as IArguments[]).map((item) => Array.from(item));
    expect(calls.filter((item) => item[1] === 'page_view')).toHaveLength(1);
    expect(calls.at(-1)).toEqual(['event', 'inquiry_details_copied', {
      page_location: window.location.origin + '/packages',
      page_referrer: '',
    }]);
    expect(JSON.stringify(calls)).not.toMatch(/private-note|example.com/);

    analytics.setAnalyticsEnabled(false);
    analytics.trackConversion('contact_phone_click');
    expect(Reflect.get(window, 'ga-disable-G-LOCALTEST')).toBe(true);
    expect(Reflect.get(window, 'dataLayer')).toHaveLength(calls.length);
  });

  it('classifies only known AI referral hosts', async () => {
    const { classifyAiReferrer } = await import('./analytics');
    expect(classifyAiReferrer('https://chatgpt.com/?thread=example')).toBe('chatgpt');
    expect(classifyAiReferrer('https://www.perplexity.ai/')).toBe('perplexity');
    expect(classifyAiReferrer('https://chatgpt.com.example.test/')).toBeUndefined();
    expect(classifyAiReferrer('')).toBeUndefined();
  });
});
