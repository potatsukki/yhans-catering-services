import { SUPPLIED_EVENT_PHOTOS } from "../../../data/eventPhotos";
import { SectionLink } from "../../ui/SectionLink";
import { Container } from "../../ui/Container";
import { ZoomableImage } from "../../ui/ZoomableImage";

export function RecentEvents() {
  return (
    <section
      id="recent-events"
      className="celebration-stories"
      aria-labelledby="recent-events-title"
    >
      <Container>
        <div className="stories-heading">
          <h2 className="editorial-heading" id="recent-events-title">Our <em>events</em></h2>
          <SectionLink href="/events">View All Events</SectionLink>
        </div>
        <div className="celebration-stories-grid">
          {[
            { photo: SUPPLIED_EVENT_PHOTOS[0], caption: "Balik Eskwela Recognition" },
            { photo: SUPPLIED_EVENT_PHOTOS[5], caption: "Birthday grazing table" },
            { photo: SUPPLIED_EVENT_PHOTOS[4], caption: "Banquet service" },
          ].map(({ photo, caption }, index) => (
            <figure key={photo.src}>
              <div>
                <ZoomableImage
                  asset={photo}
                  className="h-full"
                  sizes={index === 0 ? "(max-width: 767px) 100vw, 60vw" : "(max-width: 767px) 50vw, 40vw"}
                />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
