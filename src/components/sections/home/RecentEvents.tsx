import { EVENT_GALLERY_CATEGORIES, FEATURED_CATERING_EVENTS } from '../../../data/events';
import { SectionLink } from '../../ui/SectionLink';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';
import { ZoomableImage } from '../../ui/ZoomableImage';

export function RecentEvents() {
  return (
    <section aria-labelledby="recent-events-title" className="bg-cream-50 py-11 sm:py-12 lg:py-14">
      <Container>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <SectionHeading
            align="left"
            description="A glimpse at the celebrations, table arrangements, and catering setups prepared by Yhan’s Catering Services."
            id="recent-events-title"
            title="From Recent Events"
          />
          <SectionLink href="/events">View All Events</SectionLink>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {FEATURED_CATERING_EVENTS.map((event) => (
            <article className="grid grid-cols-[0.8fr_1fr] items-center gap-4 sm:block" key={event.id}>
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-cream-200 [&_img]:h-full">
                <ZoomableImage asset={event.images[0]} className="h-full" />
              </div>
              <div className="sm:pt-4">
                <p className="text-xs font-semibold text-burgundy-700">
                  {EVENT_GALLERY_CATEGORIES.find((category) => category.id === event.category)?.label}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold leading-tight text-burgundy-900 sm:text-2xl">{event.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
