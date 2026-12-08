import { describe, expect, it } from 'vitest';
import { PRODUCTION_SITE_URL } from '../config/siteUrl';
import { INDEXABLE_ROUTES } from './pageMeta';
import { getRouteSeo, renderSeoHead } from './routeMeta';
import { createRobotsTxt, createSitemapXml } from './siteFiles';

describe('SEO configuration', () => {
  it('uses distinct indexable metadata and consistent production canonicals', () => {
    expect(getRouteSeo('/').canonical).toBe('https://yhanscatering.online/');
    expect(getRouteSeo('/packages').canonical).toBe('https://yhanscatering.online/packages');
    for (const field of ['title', 'description', 'card'] as const)
      expect(new Set(INDEXABLE_ROUTES.map((route) => route[field])).size).toBe(INDEXABLE_ROUTES.length);
    for (const { pathname } of INDEXABLE_ROUTES) {
      const seo = getRouteSeo(pathname);
      expect(seo.tags).toMatchObject({
        'og:url': seo.canonical,
        'og:locale': 'en_PH',
        'og:image:type': 'image/jpeg',
        'og:image:width': '1200',
        'og:image:height': '630',
        'twitter:image': seo.tags['og:image'],
      });
      expect(renderSeoHead(pathname)).toContain('rel="canonical"');
    }
  });

  it('lists only canonical pages and keeps the existing robots policy', () => {
    const robots = createRobotsTxt(PRODUCTION_SITE_URL);
    expect(robots).toBe('User-agent: *\nAllow: /\nSitemap: https://yhanscatering.online/sitemap.xml\n');
    const sitemap = createSitemapXml(PRODUCTION_SITE_URL);
    expect(sitemap.match(/<loc>/g)).toHaveLength(8);
    for (const { pathname } of INDEXABLE_ROUTES)
      expect(sitemap).toContain('<loc>' + PRODUCTION_SITE_URL + pathname + '</loc>');
    expect(sitemap).not.toMatch(/404|#|lastmod/);
    expect(getRouteSeo('/missing')).toMatchObject({ canonical: null, structuredData: null, tags: { robots: 'noindex, follow' } });
  });

  it('describes verified services and LocalBusiness without prices or ratings', () => {
    const { structuredData } = getRouteSeo('/services/food-trays');
    expect(structuredData?.['@graph']).toEqual(expect.arrayContaining([
      expect.objectContaining({ '@type': 'LocalBusiness', name: "Yhan's Catering Services", telephone: '+639566755148', openingHours: 'Mo-Su 08:00-19:00' }),
      expect.objectContaining({ '@type': 'Service', name: 'Food trays' }),
      expect.objectContaining({ '@type': 'BreadcrumbList' }),
    ]));
    expect(JSON.stringify(structuredData)).not.toMatch(/₱|price|rating/i);
  });
});
