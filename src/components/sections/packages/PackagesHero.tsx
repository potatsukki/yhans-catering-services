import hero480 from "../../../assets/images/optimized/food-trays-feature-480.avif";
import hero960 from "../../../assets/images/optimized/food-trays-feature-960.avif";
import hero1448 from "../../../assets/images/optimized/food-trays-feature-1448.avif";
import { GALLERY } from '../../../data/gallery';
import { PhotoHero } from '../../ui/PhotoHero';

import type { MenuTabId } from './MenuNavigation';

export function PackagesHero({ activeId }: { activeId: MenuTabId }) {
  if (activeId === 'additional-services') {
    return <PhotoHero name="packages" image={GALLERY.receptionTable}
      title={<>Event <em>extras</em></>}
      description="From the first welcome to the last dance." />;
  }
  if (activeId === 'food-trays') {
    return <PhotoHero name="packages" image={GALLERY.foodTrays}
      title={<>Party <em>food trays</em></>}
      description="Save your picks and ask us about delivery." />;
  }
  const grazing = activeId === 'grazing-table';
  return (
    <PhotoHero
      name="packages"
      image={grazing ? GALLERY.grazingTable : GALLERY.foodTraysFeature}
      avifSrcSet={grazing ? undefined : `${hero480} 480w, ${hero960} 960w, ${hero1448} 1448w`}
      title={<>Filipino <em>catering menu</em></>}
      description={grazing ? "A buffet and grazing table in one package." : "Save your favorites for a personalized quote."}
    />
  );
}
