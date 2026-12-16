import { Link } from "react-router-dom";
import { SERVICE_OFFERINGS } from "../../../data/services";
import { GALLERY } from "../../../data/gallery";
import { Container } from "../../ui/Container";
import { Icon } from "../../ui/Icon";
import { ResponsiveImage } from "../../ui/ResponsiveImage";

const serviceLinks = {
  "full-catering": "/services/full-service-catering",
  "grazing-tables": "/services/grazing-tables",
  "food-trays": "/services/food-trays",
  "packed-meals": "/services/packed-meals",
} as const;

export function ServicesGrid() {
  return (
    <section id="services" className="service-spread" aria-labelledby="services-title">
      <Container>
        <h2 className="editorial-heading" id="services-title">Our <em>services</em></h2>
        <ul className="service-spread-links" data-testid="services-scroller">
          {SERVICE_OFFERINGS.map((service) => (
            <li key={service.id}>
              <Link to={serviceLinks[service.id]} aria-label={service.name}>
                <div className="service-photo">
                  <ResponsiveImage asset={GALLERY[service.imageKey]} className="h-full" sizes="(max-width: 899px) 46vw, 24vw" />
                </div>
                <h3>{service.name}<Icon name="arrowRight" size={18} /></h3>
                <p>{service.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
