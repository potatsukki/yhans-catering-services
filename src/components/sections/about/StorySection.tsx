import { ABOUT_STORY, FOUNDER_STORY } from '../../../data/booking';
import { BUSINESS } from '../../../data/business';
import { GALLERY } from '../../../data/gallery';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';
import { ZoomableImage } from '../../ui/ZoomableImage';
import { HighlightsGrid } from './HighlightsGrid';

export function StorySection() {
  return (
    <section
      aria-labelledby="story-title"
      className="bg-cream-100 py-10 sm:py-14"
      id="story"
    >
      <Container>
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="aspect-[3/2] overflow-hidden rounded-xl bg-cream-200 [&_img]:h-full">
            <ZoomableImage asset={GALLERY.cateringCrew} />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              id="story-title"
              title="Serving Celebrations Since 2010"
            />
            <p className="mt-4 text-base leading-7 text-ink-700">
              {ABOUT_STORY}
            </p>
            <HighlightsGrid />
          </div>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-xl bg-burgundy-950 text-cream-50 sm:grid-cols-[0.65fr_1fr]">
          <div className="h-72 overflow-hidden sm:h-[26rem] lg:h-[28rem] [&_img]:h-full [&_img]:object-[center_25%]">
            <ZoomableImage asset={GALLERY.marianneChef} />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-200">
              The person behind the table
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Meet Chef Marianne
            </h3>
            <p className="mt-2 text-sm font-semibold text-gold-200">
              {BUSINESS.owner} · {BUSINESS.role}
            </p>
            <p className="mt-4 text-sm leading-7 text-cream-100">
              {FOUNDER_STORY[0]}
            </p>
            <details className="mt-3 text-sm leading-7 text-cream-100">
              <summary className="flex min-h-11 cursor-pointer items-center underline decoration-gold-400 underline-offset-4">
                More about her journey
              </summary>
              <p className="pt-2">{FOUNDER_STORY[1]}</p>
            </details>
          </div>
        </div>
      </Container>
    </section>
  );
}
