import { Icon } from '../../ui/Icon';
import { EVENT_TYPES } from '../../../data/events';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';

export function WhatWeCater() {
  return (
    <section
      aria-labelledby="what-we-cater-title"
      className="bg-cream-100 py-8 sm:py-10"
      id="what-we-cater"
    >
      <Container className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          align="left"
          id="what-we-cater-title"
          title="What We Cater"
        />
        <ul
          className="grid grid-cols-2 gap-x-5 gap-y-3 self-center"
          data-testid="what-we-cater-grid"
        >
          {EVENT_TYPES.map((event) => (
            <li
              className="border-b border-cream-300 pb-2 text-sm font-semibold text-ink-900"
              key={event.id}
            >
              <Icon name={event.icon === 'graduation-cap' ? 'graduation' : event.icon} size={21} />
              {event.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
