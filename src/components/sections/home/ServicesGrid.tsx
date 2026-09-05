import { Link } from 'react-router-dom';
import { GALLERY, type GalleryKey } from '../../../data/gallery';
import { SERVICE_OFFERINGS } from '../../../data/services';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';
import { ZoomableImage } from '../../ui/ZoomableImage';

const SERVICE_IMAGE_BY_ID: Record<string, GalleryKey> = {
  'full-catering': 'fullCatering',
  'grazing-tables': 'grazingTable',
  'food-trays': 'foodTraysFeature',
  'packed-meals': 'packedMeals',
};

const SERVICE_DETAILS: Record<string, { href: string; label: string }> = {
  'full-catering': { href: '/packages#regular-packages', label: 'View catering menu' },
  'grazing-tables': { href: '/packages#grazing-table', label: 'View grazing table' },
  'food-trays': { href: '/packages#food-trays', label: 'Browse food trays' },
  'packed-meals': { href: '/packages#packed-meals', label: 'Explore packed meals' },
};

export function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" className="bg-cream-100 py-11 sm:py-12 lg:py-14">
      <Container>
        <SectionHeading
          description="Food and service options for celebrations, business functions, and group events."
          id="services-title"
          title="Our Services"
        />
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-testid="services-scroller">
          {SERVICE_OFFERINGS.map((service) => (
            <article className="grid grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] gap-4 border-b border-cream-300 pb-5 sm:flex sm:flex-col sm:gap-0 sm:border-0 sm:pb-0" key={service.id}>
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-cream-200 sm:aspect-[4/3]">
                <ZoomableImage
                  asset={GALLERY[SERVICE_IMAGE_BY_ID[service.id]]}
                  className={`h-full ${service.id === 'grazing-tables' ? 'object-center' : ''}`}
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 sm:pt-4">
                <h3 className="font-display text-xl font-bold text-burgundy-900">{service.name}</h3>
                <p className="text-sm leading-6 text-ink-700">{service.description}</p>
                <Link className="mt-auto flex min-h-11 items-center gap-2 pt-2 text-sm font-semibold text-burgundy-900 underline decoration-cream-300 underline-offset-4 hover:decoration-burgundy-900" to={SERVICE_DETAILS[service.id].href}>
                  {SERVICE_DETAILS[service.id].label} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
