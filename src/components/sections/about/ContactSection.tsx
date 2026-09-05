import {
  BUSINESS,
  CONTACT_LINKS,
  EMAIL_ADDRESS,
  PHONE_NUMBERS,
} from '../../../data/business';
import { Container } from '../../ui/Container';
import { Icon } from '../../ui/Icon';
import { SectionHeading } from '../../ui/SectionHeading';

export function ContactSection() {
  const contacts = [
    {
      contact: CONTACT_LINKS[2],
      title: 'Phone / Viber',
      detail: PHONE_NUMBERS[0],
    },
    {
      contact: CONTACT_LINKS[3],
      title: 'Phone / Viber 2',
      detail: PHONE_NUMBERS[1],
    },
    { contact: CONTACT_LINKS[1], title: 'Email', detail: EMAIL_ADDRESS },
    {
      contact: CONTACT_LINKS[0],
      title: 'Facebook',
      detail: BUSINESS.facebookDisplayName,
    },
  ];
  return (
    <section
      aria-labelledby="contact-title"
      className="bg-cream-50 py-10 sm:py-14"
      id="contact"
    >
      <Container className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Let's plan your gathering"
            id="contact-title"
            title="Contact Us"
          />
          <p className="mt-3 text-sm leading-6 text-ink-700">
            {BUSINESS.owner} · {BUSINESS.role}
          </p>
          <p className="mt-3 max-w-lg leading-7 text-ink-700">
            Share your event date, location, guest count, and preferred service.
            We'll help you with availability and a quotation.
          </p>
        </div>
        <div>
          <div className="grid gap-x-6 sm:grid-cols-2">
            {contacts.map(({ contact, title, detail }) => (
              <a
                className="group flex min-h-20 items-center justify-between gap-3 border-b border-cream-300 py-4"
                href={contact.href}
                key={title}
                {...(contact.external
                  ? { target: '_blank', rel: 'noreferrer noopener' }
                  : {})}
              >
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-widest text-ink-600">
                    {title}
                  </span>
                  <span className="mt-1 block break-words text-sm font-semibold text-burgundy-900 group-hover:underline">
                    {detail}
                  </span>
                </span>
                <Icon
                  className="shrink-0 text-burgundy-800"
                  name="arrowRight"
                  size={19}
                />
                {contact.external ? <span className="sr-only">Opens in a new tab</span> : null}
              </a>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm leading-6 text-ink-700">
            <p>
              <strong className="block text-ink-900">Business hours</strong>
              {BUSINESS.hours}
            </p>
            <p>
              <strong className="block text-ink-900">Payment methods</strong>
              {BUSINESS.paymentMethods.join(' · ')}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
