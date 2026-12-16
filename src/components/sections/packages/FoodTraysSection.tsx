import { GALLERY } from '../../../data/gallery';
import { FACEBOOK_CTA } from '../../../data/navigation';
import { FOOD_TRAY, FOOD_TRAY_CATEGORIES, type FoodTrayCategory } from '../../../data/packages';
import { ButtonLink } from '../../ui/ButtonLink';
import { Container } from '../../ui/Container';
import { Icon } from '../../ui/Icon';
import { DishCatalog } from './DishCatalog';

const trayCategories: readonly FoodTrayCategory[] = FOOD_TRAY_CATEGORIES;
const categories = [...trayCategories].sort((a, b) => {
  const order = ['beef', 'chicken', 'pork', 'vegetables', 'pasta-noodles', 'fish-seafood', 'desserts'];
  return order.indexOf(a.id) - order.indexOf(b.id);
}).map(category => ({ id: category.id, name: category.name, dishes: category.items.map(item => ({
  id: item.id, name: item.name, image: { ...GALLERY[item.imageKey], alt: item.imageAlt }, badge: item.badge,
})) }));

export function FoodTraysSection() {
  return <section aria-labelledby="food-trays-title" className="bg-cream-50 py-8 sm:py-12" id="food-trays">
    <Container>
      <div className="tray-intro">
        <div>
          <h2 id="food-trays-title">{FOOD_TRAY.name}</h2>
          <p className="tray-serving"><Icon name="users" size={19} />Each tray is good for a minimum of <strong>{FOOD_TRAY.minimumGuests} guests</strong>.</p>
          <p>Choose individual food trays for parties, meetings, or office lunches.</p>
        </div>
        <ButtonLink external href={FACEBOOK_CTA.href} icon="facebook">Ask About Food Trays</ButtonLink>
      </div>
      <DishCatalog categories={categories} service="Food Trays" testId="food-tray-catalog" />
      <p className="mt-8 border-t border-cream-300 pt-5 text-sm leading-6 text-ink-700">Save your preferred trays to prepare an inquiry. Discuss delivery and serving sizes with Yhan’s.</p>
    </Container>
  </section>;
}
