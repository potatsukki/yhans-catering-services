import { ButtonLink } from '../../ui/ButtonLink';
import { PhotoHero } from '../../ui/PhotoHero';
import { GALLERY } from '../../../data/gallery';

export function EventsHero() {
  return (
    <PhotoHero
      name="events"
      image={GALLERY.sampleReception}
      title={<> Events <em>catered by Yhan’s</em></>}
      description="Explore buffet spreads, grazing tables, and reception setups."
      children={<div className="page-intro-action"><ButtonLink href="#events-gallery" variant="secondary">Browse event photos</ButtonLink></div>}
    />
  );
}
