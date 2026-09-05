import { SUPPLIED_EVENT_PHOTOS } from "../../../data/eventPhotos";
import { SectionLink } from "../../ui/SectionLink";
import { Container } from "../../ui/Container";
import { ZoomableImage } from "../../ui/ZoomableImage";

export function RecentEvents() {
  return (
    <section
      className="editorial-section celebration-stories"
      aria-labelledby="recent-events-title"
    >
      <Container>
        <div className="section-topline">
          <div>
            <p className="eyebrow">The moments around the meal</p>
            <h2 className="editorial-heading" id="recent-events-title">
              A place to <em>celebrate.</em>
            </h2>
          </div>
          <SectionLink href="/events">View All Events</SectionLink>
        </div>
        <div className="celebration-stories-grid">
          {[SUPPLIED_EVENT_PHOTOS[0], SUPPLIED_EVENT_PHOTOS[4]].map((photo) => (
            <figure key={photo.src}>
              <div>
                <ZoomableImage
                  asset={photo}
                  className="h-full"
                  sizes="(max-width: 639px) 100vw, 60vw"
                />
              </div>
              <figcaption>
                <h3>{photo.title}</h3>
                <p>{photo.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
