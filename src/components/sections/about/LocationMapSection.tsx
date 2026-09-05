import { useState } from 'react';
import { LOCATION_DETAILS } from '../../../data/business';
import { ButtonLink } from '../../ui/ButtonLink';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';

export function LocationMapSection() {
  const [mapLoaded, setMapLoaded] = useState(false);
  return (
    <section
      aria-labelledby="location-map-title"
      className="bg-cream-100 py-10 sm:py-14"
      id="where-to-find-us"
    >
      <Container className="grid items-stretch gap-7 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Visit Us"
            id="location-map-title"
            title="Where to Find Us"
          />
          <address className="mt-4 text-sm not-italic leading-6 text-ink-700">
            {LOCATION_DETAILS.addressLines.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </address>
          <p className="mt-2 text-sm font-semibold text-ink-900">
            {LOCATION_DETAILS.hours}
          </p>
          <p className="mt-3 text-sm leading-6 text-ink-700">
            {LOCATION_DETAILS.visitNote}
          </p>
          <ButtonLink
            className="mt-4"
            external
            href={LOCATION_DETAILS.mapsPageUrl}
            icon="location"
            variant="tertiary"
          >
            Open in Google Maps
          </ButtonLink>
          <div className="mt-5 border-t border-cream-300 pt-5">
            <h3 className="font-display text-2xl font-bold text-burgundy-900">
              Complimentary Food Tasting
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink-700">
              {LOCATION_DETAILS.foodTastingNote}
            </p>
            <ButtonLink
              className="mt-4"
              external
              href={LOCATION_DETAILS.facebookUrl}
              icon="arrowRight"
            >
              Request a Food Tasting
            </ButtonLink>
          </div>
        </div>
        <div className="grid min-h-80 place-items-center overflow-hidden border border-cream-300 bg-cream-200">
          {mapLoaded ? <iframe
            allowFullScreen
            className="h-full min-h-80 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={LOCATION_DETAILS.mapsEmbedUrl}
            title="Google Maps location of Yhan’s Catering Services"
          /> : <div className="max-w-sm p-8 text-center"><p className="eyebrow">West Fairview · Quezon City</p><h3 className="mt-4 font-display text-4xl">Come say hello.</h3><p className="mt-4 text-sm leading-7 text-ink-700">{LOCATION_DETAILS.visitNote}</p><button className="inquiry-submit mt-6" type="button" onClick={() => setMapLoaded(true)}>Load location map</button><p className="mt-3 text-xs text-ink-700">Loads Google Maps when you choose.</p></div>}
        </div>
      </Container>
    </section>
  );
}
