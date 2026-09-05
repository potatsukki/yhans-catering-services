import { BUSINESS } from "../../../data/business";
import { SUPPLIED_EVENT_PHOTOS } from "../../../data/eventPhotos";
import { ButtonLink } from "../../ui/ButtonLink";
import { Container } from "../../ui/Container";
import { ResponsiveImage } from "../../ui/ResponsiveImage";

export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="celebration-hero"
      data-testid="home-hero"
      id="home-overview"
    >
      <Container>
        <div className="celebration-hero-grid">
          <div
            className="celebration-hero-copy"
            data-testid="home-hero-content"
          >
            <p className="eyebrow">From our kitchen to your celebration</p>
            <h1 id="home-hero-title">
              Good food.
              <br />
              <em>Beautiful</em>
              <br />
              celebrations.
            </h1>
            <p className="hero-description">
              Bring everyone to the table. Catering, grazing tables, food trays,
              and packed meals from Fairview, Quezon City.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/about-contact#inquiry">
                Plan My Event
              </ButtonLink>
              <ButtonLink href="/packages" variant="tertiary">
                Explore Menus
              </ButtonLink>
            </div>
            <p className="hero-signature">
              Making Every Celebration Delicious{" "}
              <span>Since {BUSINESS.established}</span>
            </p>
          </div>
          <figure className="celebration-hero-photo">
            <div className="hero-photo-frame" data-reveal-image>
              <ResponsiveImage
                asset={SUPPLIED_EVENT_PHOTOS[12]}
                className="h-full object-[58%_center]"
                eager
                sizes="(max-width: 767px) calc(100vw - 40px), 52vw"
              />
            </div>
            <figcaption>
              <span>A table prepared by Yhan’s</span>
              <span>Food. Details. Care.</span>
            </figcaption>
          </figure>
        </div>
        <div className="hero-footnote">
          <p>
            Catering for <strong>50–600 guests</strong>
          </p>
          <p>Quezon City · Caloocan · Manila</p>
          <a href="#services-title">
            Find your kind of gathering <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
