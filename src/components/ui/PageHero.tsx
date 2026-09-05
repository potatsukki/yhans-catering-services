import { useEffect, useRef, type ReactNode } from 'react';
import { BUSINESS } from '../../data/business';
import { GALLERY } from '../../data/gallery';
import { Container } from './Container';
import { ResponsiveImage } from './ResponsiveImage';
import type { ImageAsset } from '../../types/content';

type PageHeroProps = {
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly children?: ReactNode;
  readonly image?: ImageAsset;
};

export function PageHero({
  name,
  title,
  description,
  children,
  image = GALLERY.buffetHero,
}: PageHeroProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches)
      return;
    let disposed = false;
    let cleanup = () => {};
    void import('gsap')
      .then(({ default: gsap }) => {
        const content = contentRef.current;
        if (disposed || !content?.isConnected) return;
        const media = gsap.matchMedia();
        media.add('(prefers-reduced-motion: no-preference)', () => {
          if (disposed || !content.isConnected) return;
          const words = content.querySelectorAll('[data-hero-word]');
          if (!words.length) return;
          const context = gsap.context(() => {
            gsap.fromTo(
              words,
              { y: 7, opacity: 0.8 },
              {
                y: 0,
                opacity: 1,
                duration: 0.28,
                stagger: 0.025,
                ease: 'power2.out',
                clearProps: 'opacity,transform',
              },
            );
          }, content);
          return () => context.revert();
        });
        cleanup = () => media.revert();
      })
      .catch(() => {
        /* Content remains complete if optional motion cannot load. */
      });
    return () => {
      disposed = true;
      cleanup();
    };
  }, [title]);
  return (
    <section
      aria-labelledby={`${name}-hero-title`}
      className="relative isolate overflow-hidden border-b-4 border-gold-400 bg-cream-100"
      data-testid={`${name}-hero`}
      id={`${name}-overview`}
    >
      <div className="absolute inset-0 -z-20 [&_img]:h-full">
        <ResponsiveImage
          asset={image}
          className="h-full w-full object-center"
          sizes={
            name === 'home'
              ? '(max-width: 639px) 1100px, 100vw'
              : '(max-width: 639px) 640px, 100vw'
          }
          eager
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,248,236,0.97)_0%,rgba(255,248,236,0.94)_50%,rgba(255,248,236,0.8)_72%,rgba(255,248,236,0.12)_100%)] sm:bg-[linear-gradient(90deg,rgba(255,248,236,0.97)_0%,rgba(255,248,236,0.92)_44%,rgba(255,248,236,0.42)_58%,rgba(255,248,236,0.04)_76%)]" />
      <Container className="flex items-center py-7 sm:py-10">
        <div
          className="relative z-10 flex w-full max-w-[34rem] flex-col items-start"
          data-testid={`${name}-hero-content`}
          ref={contentRef}
        >
          <p className="mb-2 hidden font-body text-xs font-bold uppercase tracking-[0.25em] text-burgundy-700 sm:block">
            {BUSINESS.name}
          </p>
          <h1
            aria-label={title}
            id={`${name}-hero-title`}
            className="font-display text-[clamp(2.6rem,6vw,4.6rem)] font-bold leading-[0.95] text-burgundy-900"
          >
            <span aria-hidden="true">
              {title.split(' ').map((word, index) => (
                <span key={index}>
                  <span className="inline-block" data-hero-word>
                    {word}
                  </span>{' '}
                </span>
              ))}
            </span>
          </h1>
          <p className="mt-4 max-w-[15rem] text-sm leading-6 text-ink-700 sm:max-w-sm sm:text-base">
            {description}
          </p>
          {children}
        </div>
      </Container>
    </section>
  );
}
