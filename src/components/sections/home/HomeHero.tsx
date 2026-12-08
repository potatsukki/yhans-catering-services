import { useEffect, useRef } from "react";
import gsap from "gsap";
import { BUSINESS } from "../../../data/business";
import { GALLERY } from "../../../data/gallery";
import { ButtonLink } from "../../ui/ButtonLink";
import { Container } from "../../ui/Container";
import { ResponsiveImage } from "../../ui/ResponsiveImage";

export function HomeHero() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ defaults: { ease: "power2.out" } });
      timeline
        .fromTo(".banquet-hero-photo img", { scale: 1.065 }, { scale: 1, duration: 0.85 })
        .fromTo(".banquet-hero-copy h1 em", { y: 9 }, { y: 0, duration: 0.65 }, 0.12);
    }, stage);
    return () => motion.revert();
  }, []);

  return (
    <section aria-labelledby="home-hero-title" className="banquet-hero" data-testid="home-hero" id="home-overview">
      <div className="banquet-hero-stage" ref={stage}>
        <figure className="banquet-hero-photo">
          <ResponsiveImage asset={GALLERY.beefKareKareTray} className="h-full" eager sizes="100vw" />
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
