import { HELPFUL_INFORMATION } from '../../../data/booking';
import { Container } from '../../ui/Container';
import { Icon } from '../../ui/Icon';
import { SectionHeading } from '../../ui/SectionHeading';

export function HelpfulInformationSection() {
  return (
    <section
      aria-labelledby="helpful-information-title"
      className="bg-cream-50 py-10 sm:py-14"
      id="helpful-information"
    >
      <Container className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          align="left"
          id="helpful-information-title"
          title="Helpful Information"
          description="A few details before you get in touch."
        />
        <div className="divide-y divide-cream-300 border-y border-cream-300">
          {HELPFUL_INFORMATION.map((item) => (
            <details className="group" key={item.id}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-burgundy-900 [&::-webkit-details-marker]:hidden">
                {item.title}
                <Icon
                  className="shrink-0 transition-transform group-open:rotate-180"
                  name="chevronDown"
                  size={18}
                />
              </summary>
              <p className="pb-5 text-sm leading-7 text-ink-700">
                {item.description}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
