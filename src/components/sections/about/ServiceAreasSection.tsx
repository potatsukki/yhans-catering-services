import { Icon } from '../../ui/Icon';
import { BUSINESS } from '../../../data/business';
import { FARTHER_LOCATIONS_NOTE } from '../../../data/booking';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';

export function ServiceAreasSection() {
  return (
    <section
      aria-labelledby="service-areas-title"
      className="bg-cream-100 py-8 sm:py-10"
      id="service-areas"
    >
      <Container className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          align="left"
          id="service-areas-title"
          title="Service Areas"
        />
        <div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-burgundy-900">
            {BUSINESS.serviceAreas.map((area) => (
              <li key={area}><Icon name="location" size={17} />{area}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-ink-700">
            {FARTHER_LOCATIONS_NOTE}
          </p>
        </div>
      </Container>
    </section>
  );
}
