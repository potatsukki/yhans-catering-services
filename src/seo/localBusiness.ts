import { BUSINESS, CONTACT_LINKS, EMAIL_ADDRESS, LOCATION_DETAILS } from '../data/business';
import { SERVICE_PAGES, servicePath } from '../data/servicePages';

export function getStructuredData(siteUrl: string, pathname: string, title: string, description: string, image: string) {
  const businessId = siteUrl + '/#localbusiness';
  const websiteId = siteUrl + '/#website';
  const url = siteUrl + pathname;
  const service = SERVICE_PAGES.find(({ slug }) => servicePath(slug) === pathname);
  const logo = { '@type': 'ImageObject', url: siteUrl + '/brand-logo.png', width: 600, height: 200 };
  const page = {
    '@type': 'WebPage',
    '@id': url + '#webpage',
    url,
    name: title,
    description,
    inLanguage: 'en-PH',
    isPartOf: { '@id': websiteId },
    about: { '@id': service ? url + '#service' : businessId },
    primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
    ...(service ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: BUSINESS.name,
        url: siteUrl + '/',
        logo,
        image: siteUrl + '/social/home.jpg',
        telephone: CONTACT_LINKS[2].href.slice(4),
        email: EMAIL_ADDRESS,
        foundingDate: String(BUSINESS.established),
        description: 'Filipino event catering, grazing tables, food trays and packed meals from Fairview, Quezon City.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: LOCATION_DETAILS.addressLines.slice(0, 2).join(', '),
          addressLocality: 'Quezon City',
          addressRegion: 'Metro Manila',
          postalCode: '1118',
          addressCountry: 'PH',
        },
        areaServed: ['Quezon City', 'Caloocan', 'Manila'].map((name) => ({ '@type': 'City', name })),
        openingHours: 'Mo-Su 08:00-19:00',
        sameAs: ['https://www.facebook.com/yhanscateringserviceofficial'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Yhan’s catering services',
          itemListElement: SERVICE_PAGES.map(({ slug }) => ({
            '@type': 'Offer',
            itemOffered: { '@id': siteUrl + servicePath(slug) + '#service' },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl + '/',
        name: BUSINESS.name,
        inLanguage: 'en-PH',
        publisher: { '@id': businessId },
      },
      page,
      ...(service ? [{
        '@type': 'Service',
        '@id': url + '#service',
        url,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        provider: { '@id': businessId },
        areaServed: ['Quezon City', 'Caloocan', 'Manila'],
      }, {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/' },
          { '@type': 'ListItem', position: 2, name: 'Menu', item: siteUrl + '/packages' },
          { '@type': 'ListItem', position: 3, name: service.name, item: url },
        ],
      }] : []),
    ],
  };
}
