import { PageHero } from '../../ui/PageHero';
import { GALLERY } from '../../../data/gallery';

export function AboutHero() {
  return (
    <PageHero
      name="about"
      image={GALLERY.cateringCrew}
      title="Good food. Personal care."
      description="From a simple kitchen setup in 2010 to celebrations across Metro Manila. Meet the people behind Yhan’s Catering Services."
    />
  );
}
