import { Link } from "react-router-dom";
import { SERVICE_OFFERINGS } from "../../../data/services";
import { GALLERY } from "../../../data/gallery";
import { Container } from "../../ui/Container";
import { Icon } from "../../ui/Icon";
import { ResponsiveImage } from "../../ui/ResponsiveImage";

const serviceLinks = {
  "full-catering": "/packages#regular-packages",
  "grazing-tables": "/packages#grazing-table",
  "food-trays": "/packages#food-trays",
  "packed-meals": "/packages#packed-meals",
} as const;

export function ServicesGrid() {
  return (
    <section className="service-spread" aria-labelledby="services-title">
      <Container className="service-spread-grid">
        <figure className="service-spread-photo">
          <ResponsiveImage
            asset={GALLERY.grazingTableComplete}
            className="h-full"
            sizes="(max-width: 767px) 100vw, 46vw"
          />
        </figure>
        <div>
          <h2 className="editorial-heading" id="services-title">What are you planning?</h2>
          <ul className="service-spread-links" data-testid="services-scroller">
            {SERVICE_OFFERINGS.map((service) => (
              <li key={service.id}>
                <Link to={serviceLinks[service.id]} aria-label={service.name}>
                  <div>
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                  </div>
                  <Icon name="arrowRight" size={21} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
