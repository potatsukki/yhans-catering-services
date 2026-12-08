import { AnalyticsPreference } from '../../features/analytics/AnalyticsPreference';
import { Link } from 'react-router-dom';
import {
  BUSINESS,
  EMAIL_ADDRESS,
  FACEBOOK_URL,
  PHONE_NUMBERS,
} from '../../data/business';
import { GALLERY } from '../../data/gallery';
import { NAVIGATION_ITEMS } from '../../data/navigation';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { ResponsiveImage } from '../ui/ResponsiveImage';

export function Footer() {
  return (
    <footer className="border-t border-cream-300 bg-cream-100" data-site-footer>
      <Container className="grid grid-cols-2 gap-x-6 gap-y-6 py-12 lg:grid-cols-[1.1fr_1.5fr_0.8fr_1fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <div className="h-16 w-48">
            <ResponsiveImage
              asset={GALLERY.logo}
              className="h-full"
              objectFit="contain"
            />
          </div>
          <p className="mt-4 max-w-48 font-display text-2xl italic leading-tight text-burgundy-900">
            {BUSINESS.tagline}
          </p>
          <a
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-burgundy-900 hover:underline"
            href={FACEBOOK_URL}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Icon name="facebook" size={18} />
            Follow us on Facebook
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-display text-xl font-bold text-burgundy-900">
            Contact Us
          </h2>
          <div className="mt-1 flex flex-wrap gap-x-6">
            {PHONE_NUMBERS.map((phone) => (
              <a
                className="flex min-h-11 items-center text-sm text-ink-800 hover:underline"
                href={`tel:+63${phone.replace(/\D/g, '').slice(1)}`}
                key={phone}
              >
                {phone}
              </a>
            ))}
          </div>
          <a
            className="flex min-h-11 items-center break-all text-sm text-ink-800 hover:underline"
            href={`mailto:${EMAIL_ADDRESS}`}
          >
            {EMAIL_ADDRESS}
          </a>
          <p className="mt-1 text-sm leading-6 text-ink-700">
            {BUSINESS.address}
          </p>
          <p className="mt-2 text-sm text-ink-700">{BUSINESS.hours}</p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-burgundy-900">
            Explore
          </h2>
          <nav aria-label="Footer navigation" className="mt-2">
            <ul>
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    className="flex min-h-11 items-center text-sm text-ink-700 hover:text-burgundy-900 hover:underline"
                    to={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-burgundy-900">
            Service Areas
          </h2>
          <p className="mt-3 text-sm leading-6 text-ink-700">
            {BUSINESS.serviceAreas.join(' · ')}
          </p>
          <h2 className="mt-5 font-display text-xl font-bold text-burgundy-900">
            Payment
          </h2>
          <p className="mt-2 text-sm leading-6 text-ink-700">
            {BUSINESS.paymentMethods.join(' · ')}
          </p>
        </div>
      </Container>
      <div className="bg-burgundy-950 px-4 py-4 text-center text-xs leading-5 text-cream-100">
        © {new Date().getFullYear()} {BUSINESS.name}. All Rights Reserved.
        <AnalyticsPreference />
      </div>
    </footer>
  );
}
