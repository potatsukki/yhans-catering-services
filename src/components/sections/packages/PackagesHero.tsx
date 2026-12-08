import { GALLERY } from '../../../data/gallery';
import { PageHero } from '../../ui/PageHero';

export function PackagesHero() {
  return (
    <PageHero
      name="packages"
      image={GALLERY.lumpiangShanghaiMenu}
      title="The menu"
      description="Browse dishes and save your choices for an inquiry."
    />
  );
}
