import hero480 from "../../../assets/images/optimized/hero-buffet-480.avif";
import hero960 from "../../../assets/images/optimized/hero-buffet-960.avif";
import hero1448 from "../../../assets/images/optimized/hero-buffet-1448.avif";
import hero1916 from "../../../assets/images/optimized/hero-buffet-1916.avif";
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
          {/* Cover scales the panoramic photo to the stage height before cropping its sides. */}
          <ResponsiveImage
            asset={GALLERY.buffetHero}
            avifSrcSet={`${hero480} 480w, ${hero960} 960w, ${hero1448} 1448w, ${hero1916} 1916w`}
            className="h-full"
            eager
            sizes="(max-width: 767px) clamp(61rem, 164svh, 84rem), max(100vw, clamp(80rem, 234svh - 21rem, 112rem))"
          />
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
