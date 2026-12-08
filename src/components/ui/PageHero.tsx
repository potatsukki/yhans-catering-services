import type { ReactNode } from "react";
import { BUSINESS } from "../../data/business";
import { SUPPLIED_EVENT_PHOTOS } from "../../data/eventPhotos";
import { Container } from "./Container";
import { ResponsiveImage } from "./ResponsiveImage";
import type { ImageAsset } from "../../types/content";

type PageHeroProps = {
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly children?: ReactNode;
  readonly image?: ImageAsset;
  readonly avifSrcSet?: string;
};

export function PageHero({
  name,
  title,
  description,
  children,
  avifSrcSet,
  image = SUPPLIED_EVENT_PHOTOS[7],
}: PageHeroProps) {
  return (
    <section
      aria-labelledby={name + "-hero-title"}
      className={"page-intro page-intro-" + name}
      data-testid={name + "-hero"}
      id={name + "-overview"}
    >
      <Container className="page-intro-grid">
        <div data-testid={name + "-hero-content"}>
          <p className="eyebrow">{BUSINESS.name} · Fairview, Quezon City</p>
          <h1 id={name + "-hero-title"}>{title}</h1>
          <p className="page-intro-description">{description}</p>
          {children}
        </div>
        <div className="page-intro-photo" data-reveal-image>
          <ResponsiveImage
            asset={image}
            avifSrcSet={avifSrcSet}
            className="h-full"
            eager
            sizes="(max-width: 767px) 100vw, 45vw"
          />
        </div>
      </Container>
    </section>
  );
}
