import { ButtonLink } from '../../ui/ButtonLink';
import { PageHero } from '../../ui/PageHero';
import { GALLERY } from '../../../data/gallery';

export function AboutHero() {
  return (
    <PageHero
      name="about"
      image={GALLERY.cateringCrew}
      title="Meet Yhan’s Catering"
      description="From a simple kitchen setup in 2010 to celebrations across Metro Manila. Meet the people behind Yhan’s Catering Services."
      children={<div className="page-intro-action"><ButtonLink href="#inquiry" variant="secondary">Prepare an inquiry</ButtonLink></div>}
    />
  );
}
