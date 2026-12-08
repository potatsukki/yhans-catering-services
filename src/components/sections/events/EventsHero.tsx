import { ButtonLink } from '../../ui/ButtonLink';
import { PageHero } from '../../ui/PageHero';
import { SUPPLIED_EVENT_PHOTOS } from '../../../data/eventPhotos';

export function EventsHero() {
  return (
    <PageHero
      name="events"
      image={SUPPLIED_EVENT_PHOTOS[1]}
      title="Events catered by Yhan’s"
      description="See the buffet spreads, grazing tables, and room setups from our events."
      children={<div className="page-intro-action"><ButtonLink href="#events-gallery" variant="secondary">Browse event photos</ButtonLink></div>}
    />
  );
}
