import hero480 from "../../../assets/images/optimized/food-trays-feature-480.avif";
import hero960 from "../../../assets/images/optimized/food-trays-feature-960.avif";
import hero1448 from "../../../assets/images/optimized/food-trays-feature-1448.avif";
import { GALLERY } from '../../../data/gallery';
import { PhotoHero } from '../../ui/PhotoHero';

export function PackagesHero() {
  return (
    <PhotoHero
      name="packages"
      image={GALLERY.foodTraysFeature}
      avifSrcSet={`${hero480} 480w, ${hero960} 960w, ${hero1448} 1448w`}
      title={<>Filipino <em>catering menu</em></>}
      description="Choose your dishes and request a quote."
    />
  );
}
