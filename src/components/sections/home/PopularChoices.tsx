import { SUPPLIED_EVENT_PHOTOS } from "../../../data/eventPhotos";
import { Container } from "../../ui/Container";
import { SectionLink } from "../../ui/SectionLink";
import { ZoomableImage } from "../../ui/ZoomableImage";

const foodPhotos = [
  SUPPLIED_EVENT_PHOTOS[7],
  SUPPLIED_EVENT_PHOTOS[8],
  SUPPLIED_EVENT_PHOTOS[24],
];
export function PopularChoices() {
  return (
    <section
      className="editorial-section food-feature"
      aria-labelledby="best-seller-title"
    >
      <Container>
        <div className="section-topline">
          <div>
            <p className="eyebrow">A little taste of Yhan’s</p>
            <h2 className="editorial-heading" id="best-seller-title">
              Made for <em>sharing.</em>
            </h2>
          </div>
          <SectionLink href="/packages">View Full Menu</SectionLink>
        </div>
        <div className="food-feature-grid" data-testid="popular-choices-grid">
          {foodPhotos.map((photo, index) => (
            <figure key={photo.src}>
              <div className="food-feature-image">
                <ZoomableImage
                  asset={photo}
                  className="h-full"
                  sizes="(max-width: 639px) 100vw, 33vw"
                />
              </div>
              <figcaption>
                <span>0{index + 1}</span>
                <h3>{photo.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="food-feature-note">
          Browse the dishes, save your preferences, and make the menu your own.
          Final details are confirmed with our team.
        </p>
      </Container>
    </section>
  );
}
