import { GALLERY } from "../../../data/gallery";
import { Container } from "../../ui/Container";
import { SectionLink } from "../../ui/SectionLink";
import { ZoomableImage } from "../../ui/ZoomableImage";

const foodPhotos = [
  { photo: GALLERY.lumpiangShanghaiMenu, name: "Lumpiang Shanghai" },
  { photo: GALLERY.pancitCantonTray, name: "Pancit Canton" },
  { photo: GALLERY.beefCaldereta, name: "Beef Caldereta" },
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
            <h2 className="editorial-heading" id="best-seller-title">
              From Yhan’s <em>kitchen.</em>
            </h2>
          </div>
          <SectionLink href="/packages">View Full Menu</SectionLink>
        </div>
        <div className="food-feature-grid" data-testid="popular-choices-grid">
          {foodPhotos.map(({ photo, name }) => (
            <figure key={photo.src}>
              <div className="food-feature-image">
                <ZoomableImage
                  asset={photo}
                  className="h-full"
                  sizes="(max-width: 639px) 100vw, 33vw"
                />
              </div>
              <figcaption>
                <h3>{name}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
