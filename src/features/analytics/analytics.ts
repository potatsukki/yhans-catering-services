import { INDEXABLE_PATHS } from '../../seo/pageMeta';

const configuredId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
export const measurementId = /^G-[A-Z0-9]+$/.test(configuredId ?? '') ? configuredId : undefined;
export const analyticsPreferenceKey = 'yhans-analytics-preference';

export type ConversionEvent =
  | 'menu_item_saved'
  | 'menu_review_open'
  | 'inquiry_details_copied'
  | 'contact_facebook_click'
  | 'contact_phone_click'
  | 'contact_email_click';

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

let enabled = false;
let lastPage: string | undefined;

export function classifyAiReferrer(referrer: string) {
  try {
    const hostname = new URL(referrer).hostname;
    if (hostname === 'chatgpt.com' || hostname === 'chat.openai.com') return 'chatgpt';
    if (hostname === 'perplexity.ai' || hostname === 'www.perplexity.ai') return 'perplexity';
    if (hostname === 'copilot.microsoft.com') return 'copilot';
    if (hostname === 'gemini.google.com') return 'gemini';
  } catch { /* Direct visits have no referrer URL. */ }
  return undefined;
}

function safeReferrerOrigin(referrer: string) {
  try {
    const url = new URL(referrer);
    if (url.protocol !== 'https:') return '';
    if (classifyAiReferrer(referrer) || /^(www\.)?(google\.(com|com\.ph)|bing\.com|(?:m\.|l\.|lm\.)?facebook\.com)$/.test(url.hostname)) return url.origin;
  } catch { /* An empty or invalid referrer is treated as direct. */ }
  return '';
}

export function setAnalyticsEnabled(value: boolean) {
  if (!measurementId) return false;
  const browser: AnalyticsWindow = window;
  const existingTag = document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
  if (value && existingTag && existingTag.id !== 'yhans-ga4') return false;

  enabled = value;
  Reflect.set(browser, `ga-disable-${measurementId}`, !value);
  if (!value) {
    lastPage = undefined;
    return false;
  }
  if (!existingTag) {
    browser.dataLayer ??= [];
    browser.gtag = function () { browser.dataLayer?.push(arguments); };
    browser.gtag('js', new Date());
    browser.gtag('config', measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: window.location.origin + '/',
      page_referrer: '',
    });
    const script = document.createElement('script');
    script.id = 'yhans-ga4';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
  }
  return true;
}

export function trackPage(pathname: string) {
  if (!enabled) return;
  if (!INDEXABLE_PATHS.includes(pathname)) {
    lastPage = undefined;
    return;
  }
  if (lastPage === pathname) return;
  const referrer = lastPage ? '' : document.referrer;
  const aiSource = classifyAiReferrer(referrer);
  const publicOrigin = safeReferrerOrigin(referrer);
  lastPage = pathname;
  (window as AnalyticsWindow).gtag?.('event', 'page_view', {
    page_location: window.location.origin + pathname,
    page_referrer: publicOrigin,
    ...(aiSource ? { ai_source: aiSource } : {}),
  });
}

export function trackConversion(event: ConversionEvent) {
  if (!enabled || !INDEXABLE_PATHS.includes(window.location.pathname)) return;
  (window as AnalyticsWindow).gtag?.('event', event, {
    page_location: window.location.origin + window.location.pathname,
    page_referrer: '',
  });
}
