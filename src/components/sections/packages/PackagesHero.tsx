import hero480 from "../../../assets/images/optimized/lumpiang-shanghai-menu-480.avif";
import hero960 from "../../../assets/images/optimized/lumpiang-shanghai-menu-960.avif";
import hero1448 from "../../../assets/images/optimized/lumpiang-shanghai-menu-1448.avif";
import { GALLERY } from '../../../data/gallery';
import { PageHero } from '../../ui/PageHero';

export function PackagesHero() {
  return (
    <PageHero
      name="packages"
      image={GALLERY.lumpiangShanghaiMenu} avifSrcSet={`${hero480} 480w, ${hero960} 960w, ${hero1448} 1448w`}
      title="Filipino catering menu"
      description="Browse Filipino dishes for catered events, food trays, grazing tables and packed meals. Save your choices for an inquiry."
    />
  );
}
