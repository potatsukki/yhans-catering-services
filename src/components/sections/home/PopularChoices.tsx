import { GALLERY, type GalleryKey } from '../../../data/gallery';
import { HOME_BEST_SELLERS } from '../../../data/packages';
import { Badge } from '../../ui/Badge';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';
import { SectionLink } from '../../ui/SectionLink';
import { ZoomableImage } from '../../ui/ZoomableImage';

export function PopularChoices() {
  return (
    <section aria-labelledby="best-seller-title" className="bg-cream-50 py-11 sm:py-12 lg:py-14">
      <Container>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <SectionHeading
            align="left"
            description="Explore these dishes and grazing table options for your next gathering."
            id="best-seller-title"
            title="Best Seller"
          />
          <SectionLink href="/packages">View Full Menu</SectionLink>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" data-testid="popular-choices-grid">
          {HOME_BEST_SELLERS.map((choice) => (
            <article className="relative rounded-xl border border-cream-300 bg-cream-50" key={choice.id}>
              {choice.badge ? (
                <Badge className="absolute -right-1 -top-2 z-10 min-h-0 whitespace-nowrap px-2 py-0.5 text-[0.6rem] tracking-[0.1em] shadow-sm" tone="gold">
                  {choice.badge}
                </Badge>
              ) : null}
              <div className="aspect-[4/3] overflow-hidden rounded-t-[calc(0.75rem-1px)] bg-cream-200 [&_img]:h-full">
                <ZoomableImage asset={GALLERY[choice.imageKey as GalleryKey]} className="h-full" />
              </div>
              <div className="flex min-h-20 flex-col items-start justify-center p-4">
                <h3 className="font-display text-lg font-bold text-burgundy-900 sm:text-xl">{choice.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
