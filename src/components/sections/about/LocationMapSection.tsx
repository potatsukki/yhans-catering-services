import { Icon } from '../../ui/Icon';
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
        <div className="location-panel">
          {mapLoaded ? <iframe
            allowFullScreen
            className="h-full min-h-80 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={LOCATION_DETAILS.mapsEmbedUrl}
            title="Google Maps location of Yhan’s Catering Services"
          /> : (
            <div>
              <Icon name="location" size={36} />
              <h3>West Fairview</h3>
              <p>Quezon City, Metro Manila</p>
              <button className="inquiry-submit" type="button" onClick={() => setMapLoaded(true)}>Load location map</button>
              <small>Loads Google Maps when you choose.</small>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
