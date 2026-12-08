import { getRuntimeSiteUrl } from '../config/siteUrl';
import { BUSINESS } from '../data/business';
import { getStructuredData } from './localBusiness';
import { getPageMeta, SEARCH_ROBOTS } from './pageMeta';

export function getRouteSeo(pathname: string, siteUrl = getRuntimeSiteUrl()) {
  const route = getPageMeta(pathname);
  if (!route) return {
    title: 'Page Not Found | ' + BUSINESS.name,
    canonical: null,
    tags: {
      description: 'Explore Yhan’s catering menu or return to the home page.',
      robots: 'noindex, follow',
    },
    structuredData: null,
  };

  const { title, description, card, imageAlt } = route;
  const canonical = siteUrl + route.pathname;
  const image = siteUrl + '/social/' + card + '.jpg';
  return {
    title,
    canonical,
    tags: {
      description,
      robots: SEARCH_ROBOTS,
      'og:title': title,
      'og:description': description,
      'og:type': 'website',
      'og:url': canonical,
      'og:site_name': BUSINESS.name,
      'og:locale': 'en_PH',
      'og:image': image,
      'og:image:secure_url': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:type': 'image/jpeg',
      'og:image:alt': imageAlt,
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': imageAlt,
    },
    structuredData: getStructuredData(siteUrl, route.pathname, title, description, image),
  };
}

export function metaAttribute(name: string) {
  return name.startsWith('og:') ? 'property' : 'name';
}

export function serializeStructuredData(value: NonNullable<ReturnType<typeof getRouteSeo>['structuredData']>) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function renderSeoHead(pathname: string) {
  const { title, canonical, tags, structuredData } = getRouteSeo(pathname);
  return [
    '<title>' + escapeHtml(title) + '</title>',
    ...Object.entries(tags).map(([name, value]) =>
      '<meta ' + metaAttribute(name) + '="' + name + '" content="' + escapeHtml(value) + '">'),
    canonical ? '<link rel="canonical" href="' + escapeHtml(canonical) + '">' : '',
    structuredData ? '<script id="site-jsonld" type="application/ld+json">' + serializeStructuredData(structuredData) + '</script>' : '',
  ].join('\n');
}
