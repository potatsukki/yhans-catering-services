import { PageHero } from '../../ui/PageHero';
import { SUPPLIED_EVENT_PHOTOS } from '../../../data/eventPhotos';

export function EventsHero() {
  return (
    <PageHero
      name="events"
      image={SUPPLIED_EVENT_PHOTOS[0]}
      title="Our Events"
      description="Explore celebrations, table setups, buffet arrangements, and special occasions catered by Yhan's Catering Services."
    />
  );
}
