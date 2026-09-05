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
    <CtaBand title="Let’s make room for your celebration." description="Good food starts with a conversation. Tell us what you have in mind." actions={<ButtonLink href="/about-contact#inquiry" variant="tertiary">Plan My Event</ButtonLink>} />
  </>;
}
