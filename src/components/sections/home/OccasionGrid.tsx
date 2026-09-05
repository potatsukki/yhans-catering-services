import { HOME_EVENT_TYPES } from '../../../data/events';
import { Container } from '../../ui/Container';

export function OccasionGrid() {
  return (
    <section
      aria-labelledby="occasion-title"
      className="border-y border-cream-300 bg-cream-50 py-7 sm:py-9"
    >
      <Container className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <h2
          className="font-display text-3xl font-bold text-burgundy-900"
          id="occasion-title"
        >
          Catering for Every Occasion
        </h2>
        <ul
          className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-ink-700"
          data-testid="occasion-grid"
        >
          {HOME_EVENT_TYPES.map((event) => (
            <li className="border-b border-cream-300 pb-1" key={event.id}>
              {event.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
