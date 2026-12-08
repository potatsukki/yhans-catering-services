import { SERVICE_PAGES, servicePath } from '../data/servicePages.ts';

const brand = "Yhan's Catering Services";
export const INDEXABLE_ROUTES = [
  {
    pathname: '/',
    title: brand + ' | Catering in Fairview, Quezon City',
    description: 'Yhan’s serves Filipino buffets, food trays, grazing tables and packed meals from Fairview, Quezon City. Plan catering for celebrations and company events.',
    card: 'home',
    imageAlt: 'Yhan’s Catering Services logo and a tray of beef kare-kare',
  },
  {
    pathname: '/packages',
    title: 'Filipino Catering Menu & Food Trays | ' + brand,
    description: 'Browse Yhan’s Filipino dishes for staffed catering, food trays, grazing tables and packed meals. Save your menu choices and prepare an inquiry.',
    card: 'menu',
    imageAlt: 'Yhan’s Catering Services logo beside a serving dish of lumpiang Shanghai',
  },
  {
    pathname: '/about-contact',
    title: 'About & Contact | ' + brand + ' in Fairview',
    description: 'Meet the Yhan’s Catering team in Fairview, Quezon City. Check operating hours and service areas, and inquire through Facebook, phone or email.',
    card: 'about',
    imageAlt: 'Yhan’s Catering Services logo and the catering team behind a buffet',
  },
  {
    pathname: '/events',
    title: 'Event Catering Gallery in Quezon City | ' + brand,
    description: 'See Yhan’s real event photos, from buffet spreads and grazing tables to setups for birthdays, school functions and company gatherings.',
    card: 'events',
    imageAlt: 'Yhan’s Catering Services logo and a banquet room set for guests',
  },
  ...SERVICE_PAGES.map((service) => ({
    pathname: servicePath(service.slug),
    title: service.title + ' | ' + brand,
    description: service.description,
    card: service.slug,
    imageAlt: ({
      'full-service-catering': 'Yhan’s full-service buffet and catering team',
      'grazing-tables': 'Yhan’s grazing spread with fruit, savory bites and sweets',
      'food-trays': 'Yhan’s pancit Canton served in a food tray',
      'packed-meals': 'Yhan’s boxed meals packed for a group order',
    })[service.slug],
  })),
];

export const INDEXABLE_PATHS = INDEXABLE_ROUTES.map((route) => route.pathname);
export const SEARCH_ROBOTS = 'index, follow, max-image-preview:large';

export function getPageMeta(pathname: string) {
  return INDEXABLE_ROUTES.find((route) => route.pathname === pathname);
}
