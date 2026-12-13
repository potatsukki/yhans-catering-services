import { BUSINESS } from "../../../data/business";
import {
  MENU_CATEGORIES,
  REGULAR_SHARED_INCLUSIONS,
  type MenuCategory,
  REGULAR_OVERFLOW_NOTE,
} from "../../../data/packages";
import { GALLERY } from "../../../data/gallery";
import { FACEBOOK_CTA } from "../../../data/navigation";
import { ButtonLink } from "../../ui/ButtonLink";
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
          Buffet service for <strong>{BUSINESS.guestCapacity.join("–")} guests</strong> · Pricing by quotation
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
        <div className="mt-10 flex flex-col gap-4 border-t border-cream-300 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-ink-700">
            Need a substitution? Discuss your preferred dishes, event date,
            location, and guest count with us.
          </p>
          <ButtonLink external href={FACEBOOK_CTA.href} icon="facebook">
            Discuss Your Menu with Yhan’s
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
