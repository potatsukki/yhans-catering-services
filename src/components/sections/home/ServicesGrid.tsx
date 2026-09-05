import { Link } from "react-router-dom";
import { SERVICE_OFFERINGS } from "../../../data/services";
import { SUPPLIED_EVENT_PHOTOS } from "../../../data/eventPhotos";
import {
  REGULAR_PRICE_PER_GUEST_PHP,
  GRAZING_TABLE_OFFER,
} from "../../../data/packages";
import { formatPhp } from "../../ui/Price";
import { Container } from "../../ui/Container";
import { ResponsiveImage } from "../../ui/ResponsiveImage";

const DETAILS: Record<
  string,
  { href: string; description: string; label: string }
> = {
  "full-catering": {
    href: "/packages#regular-packages",
    description:
      "A complete menu, buffet setup, tables, chairs, and service for your event.",
    label:
      formatPhp(REGULAR_PRICE_PER_GUEST_PHP) + " per guest · 50 guests minimum",
  },
  "grazing-tables": {
    href: "/packages#grazing-table",
    description:
      "Add a generous spread of savory bites, fruit, and sweets to your catered event.",
    label:
      "Catering + grazing · " +
      formatPhp(GRAZING_TABLE_OFFER.pricePerGuestPhp) +
      " per guest",
  },
  "food-trays": {
    href: "/packages#food-trays",
    description:
      "Your choice of dishes for parties, office gatherings, and meals together.",
    label: "Ask about serving sizes and prices",
  },
  "packed-meals": {
    href: "/packages#packed-meals",
    description: "Individual meals for meetings, seminars, and busy teams.",
    label: "Breakfast, lunch & dinner · Price on request",
  },
};

export function ServicesGrid() {
  return (
    <section
      className="editorial-section services-section"
      aria-labelledby="services-title"
    >
      <Container className="service-editorial-grid">
        <div>
          <p className="eyebrow">Something for every gathering</p>
          <h2 className="editorial-heading" id="services-title">
            Your occasion.
            <br />
            <em>Our table.</em>
          </h2>
          <p className="section-description">
            A big celebration or a meal with your favorite people. Find the
            service that fits.
          </p>
          <figure className="service-detail-photo">
            <ResponsiveImage
              asset={SUPPLIED_EVENT_PHOTOS[28]}
              className="h-full"
              sizes="(max-width: 767px) 100vw, 380px"
            />
            <figcaption>Little bites. Plenty to share.</figcaption>
          </figure>
        </div>
        <div className="service-list" data-testid="services-scroller">
          {SERVICE_OFFERINGS.map((service, index) => (
            <article key={service.id}>
              <span className="service-number" aria-hidden="true">
                0{index + 1}
              </span>
              <div>
                <h3>
                  <Link to={DETAILS[service.id].href}>
                    {service.name}
                    <span aria-hidden="true">↗</span>
                  </Link>
                </h3>
                <p>{DETAILS[service.id].description}</p>
                <span className="service-price">
                  {DETAILS[service.id].label}
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
