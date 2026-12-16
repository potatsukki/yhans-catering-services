import { BUSINESS } from "../../../data/business";
import {
  MENU_CATEGORIES,
  REGULAR_SHARED_INCLUSIONS,
  type MenuCategory,
  REGULAR_OVERFLOW_NOTE,
} from "../../../data/packages";
import { GALLERY } from "../../../data/gallery";
import { CustomizationNote } from "./CustomizationNote";
import { Container } from "../../ui/Container";
import { SectionHeading } from "../../ui/SectionHeading";
import { DishCatalog } from "./DishCatalog";

const menuCategories: readonly MenuCategory[] = MENU_CATEGORIES;
const categories = [...menuCategories]
  .sort((a, b) => {
    const order = [
      "beef",
      "chicken",
      "pork",
      "vegetables",
      "pasta-noodles",
      "dessert",
    ];
    return order.indexOf(a.id) - order.indexOf(b.id);
  })
  .map((category) => ({
    id: category.id,
    name: category.name,
    dishes: category.dishes.map((dish) => ({
      id: dish.id,
      name: dish.name,
      image: dish.imageAlt
        ? { ...GALLERY[dish.imageKey], alt: dish.imageAlt }
        : GALLERY[dish.imageKey],
    })),
  }));

export function RegularPackagesSection() {
  return (
    <section
      aria-labelledby="regular-packages-title"
      className="bg-cream-50 py-8 sm:py-12"
      id="regular-packages"
    >
      <Container>
        <SectionHeading align="left" id="regular-packages-title" title="Catering menu" />
        <p className="mt-1 text-sm text-ink-700">
          Buffet for <strong>{BUSINESS.guestCapacity.join("–")} guests</strong> · Price by quote
        </p>
        <details className="catering-inclusions">
          <summary>What’s included?</summary>
          <h3
            className="sr-only"
            id="regular-inclusions-title"
          >
            Included with Your Catering Menu
          </h3>
          <ul
            className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-700"
            data-testid="regular-inclusions-grid"
          >
            {REGULAR_SHARED_INCLUSIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-ink-700">
            {REGULAR_OVERFLOW_NOTE}
          </p>
        </details>
        <DishCatalog
          categories={categories}
          service="Catering"
          testId="custom-menu-categories"
        />
        <CustomizationNote />
      </Container>
    </section>
  );
}
