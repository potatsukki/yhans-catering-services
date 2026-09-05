import { BOOKING_POLICY_NOTE, BOOKING_STEPS } from '../../../data/booking';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';

export function BookingProcess() {
  return (
    <section
      aria-labelledby="booking-process-title"
      className="bg-cream-50 py-10 sm:py-14"
      id="booking-process"
    >
      <Container className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            id="booking-process-title"
            title="Booking Process"
            description="From your first inquiry to the day of your event."
          />
          <p className="mt-5 border-l-2 border-gold-400 pl-4 text-sm leading-6 text-ink-700">
            {BOOKING_POLICY_NOTE}
          </p>
        </div>
        <ol
          className="divide-y divide-cream-300"
          data-testid="booking-process-scroller"
        >
          {BOOKING_STEPS.map((step) => (
            <li
              className="flex items-start gap-4 py-4 first:pt-0"
              key={step.number}
            >
              <span
                aria-hidden="true"
                className="pt-0.5 font-display text-2xl text-burgundy-800"
                data-testid={`booking-step-number-${step.number}`}
              >
                {String(step.number).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-base font-semibold text-burgundy-900">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-ink-700">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
