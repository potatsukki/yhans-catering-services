import hero480 from "../../../assets/images/optimized/beef-kare-kare-tray-480.avif";
import hero960 from "../../../assets/images/optimized/beef-kare-kare-tray-960.avif";
import hero1448 from "../../../assets/images/optimized/beef-kare-kare-tray-1448.avif";
import { BUSINESS } from "../../../data/business";
import { GALLERY } from "../../../data/gallery";
import { ButtonLink } from "../../ui/ButtonLink";
import { Container } from "../../ui/Container";
import { ResponsiveImage } from "../../ui/ResponsiveImage";

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="banquet-hero" data-testid="home-hero" id="home-overview">
      <div className="banquet-hero-stage">
        <figure className="banquet-hero-photo">
          <ResponsiveImage asset={GALLERY.beefKareKareTray} avifSrcSet={`${hero480} 480w, ${hero960} 960w, ${hero1448} 1448w`} className="h-full" eager sizes="100vw" />
        </figure>
        <Container className="banquet-hero-content">
          <div className="banquet-hero-copy" data-testid="home-hero-content">
            <p className="eyebrow">Catering from Fairview, Quezon City</p>
            <h1 id="home-hero-title">Catering &amp; <em>food trays</em></h1>
            <p className="banquet-hero-description">
              Filipino favorites for family celebrations, weddings, and office gatherings.
            </p>
            <div className="banquet-hero-actions">
              <ButtonLink href="/packages#regular-packages" variant="secondary">Explore catering menus</ButtonLink>
              <ButtonLink href="/packages#food-trays" variant="tertiary">Browse food trays</ButtonLink>
            </div>
          </div>
        </Container>
        <Container className="banquet-hero-details">
          <p>Catering for <strong>{BUSINESS.guestCapacity.join("–")} guests</strong></p>
          <p>Quezon City · Caloocan · Manila</p>
          <p>Serving since <strong>{BUSINESS.established}</strong></p>
        </Container>
      </div>
    </section>
  );
}
