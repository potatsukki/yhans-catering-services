import { PageHero } from '../../ui/PageHero';
import { SUPPLIED_EVENT_PHOTOS } from '../../../data/eventPhotos';

export function EventsHero() {
  return (
    <PageHero
      name="events"
      image={SUPPLIED_EVENT_PHOTOS[22]}
      title="Around the celebration table."
      description="The food, the thoughtful details, and the people who bring it all together. A look at gatherings prepared by Yhan’s."
    />
  );
}
