import type { ReactNode } from 'react';
import type { ImageAsset } from '../../types/content';
import { Container } from './Container';
import { ResponsiveImage } from './ResponsiveImage';

export function PhotoHero({ name, title, description, image, avifSrcSet, children }: {
  name: 'packages' | 'events' | 'about';
  title: ReactNode;
  description: string;
  image: ImageAsset;
  avifSrcSet?: string;
  children?: ReactNode;
}) {
  return (
    <section className={"photo-hero photo-hero-" + name} id={name + "-overview"} aria-labelledby={name + "-hero-title"} data-testid={name + "-hero"}>
      <div className="photo-hero-image">
        <ResponsiveImage
          asset={image}
          avifSrcSet={avifSrcSet}
          className="h-full"
          eager
          sizes="100vw"
        />
      </div>
      <Container>
        <div data-testid={name + "-hero-content"}>
          <p className="eyebrow">Fairview, Quezon City</p>
          <h1 id={name + "-hero-title"}>{title}</h1>
          <p className="photo-hero-description">{description}</p>
          {children}
        </div>
      </Container>
    </section>
  );
}
