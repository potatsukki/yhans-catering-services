import { CtaBand } from '../components/ui/CtaBand';
import { ButtonLink } from '../components/ui/ButtonLink';
import { HomeHero } from '../components/sections/home/HomeHero';
import { PopularChoices } from '../components/sections/home/PopularChoices';
import { RecentEvents } from '../components/sections/home/RecentEvents';
import { ServicesGrid } from '../components/sections/home/ServicesGrid';
import { InquiryGuide } from '../components/sections/home/InquiryGuide';
import { TestimonialsSection } from '../components/sections/home/TestimonialsSection';

export function HomePage() {
  return <>
    <HomeHero />
    <ServicesGrid />
    <PopularChoices />
    <RecentEvents />
    <InquiryGuide />
    <TestimonialsSection />
    <CtaBand title="Ask about your event" description="Send your preferred dishes, guest count, and event date to Yhan’s." actions={<ButtonLink href="/about-contact#inquiry" variant="tertiary">Plan My Event</ButtonLink>} />
  </>;
}
