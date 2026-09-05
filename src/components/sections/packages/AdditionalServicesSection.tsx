import {
  ADDITIONAL_EVENT_SERVICES,
  ADDITIONAL_SERVICES_NOTE,
} from '../../../data/services';
import { GALLERY } from '../../../data/gallery';
import { FACEBOOK_CTA } from '../../../data/navigation';
import { Container } from '../../ui/Container';
import { ButtonLink } from '../../ui/ButtonLink';
import { SectionHeading } from '../../ui/SectionHeading';
import { ZoomableImage } from '../../ui/ZoomableImage';

export function AdditionalServicesSection() {
  return (
    <section
      aria-labelledby="additional-services-title"
      className="bg-cream-50 py-10 sm:py-14"
      id="additional-services"
    >
      <Container className="grid items-start gap-7 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading
            align="left"
            id="additional-services-title"
            title="Additional Event Services"
            description="A few finishing touches for your celebration."
          />
          <ul
            className="mt-5 divide-y divide-cream-300 border-y border-cream-300"
            data-testid="additional-services-grid"
          >
            {ADDITIONAL_EVENT_SERVICES.map((service) => (
              <li
                className="py-4 text-base font-semibold text-burgundy-900"
                key={service.id}
              >
                {service.name}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-7 text-ink-700">
            {ADDITIONAL_SERVICES_NOTE}
          </p>
          <ButtonLink
            className="mt-5"
            external
            href={FACEBOOK_CTA.href}
            icon="arrowRight"
          >
            Discuss Event Extras
          </ButtonLink>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-cream-200">
          <ZoomableImage asset={GALLERY.receptionTable} className="h-full" />
        </div>
      </Container>
    </section>
  );
}
