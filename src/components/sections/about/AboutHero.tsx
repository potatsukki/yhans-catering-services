import { ButtonLink } from '../../ui/ButtonLink';
import { PhotoHero } from '../../ui/PhotoHero';
import { GALLERY } from '../../../data/gallery';

export function AboutHero() {
  return (
    <PhotoHero
      name="about"
      image={GALLERY.fullCatering}
      title={<> Meet <em>Yhan’s Catering</em></>}
      description="Serving celebrations across Metro Manila since 2010."
      children={<div className="page-intro-action"><ButtonLink href="#inquiry" variant="secondary">Prepare an inquiry</ButtonLink></div>}
    />
  );
}
