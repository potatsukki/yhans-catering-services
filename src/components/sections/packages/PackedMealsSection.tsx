import { GALLERY } from '../../../data/gallery';
import { FACEBOOK_CTA } from '../../../data/navigation';
import {
  BREAKFAST_FOOD_PACK,
  LUNCH_DINNER_PACKED_MEALS,
  type PackedMealDish,
} from '../../../data/packages';
import { ButtonLink } from '../../ui/ButtonLink';
import { Container } from '../../ui/Container';
import { SectionHeading } from '../../ui/SectionHeading';
import { ZoomableImage } from '../../ui/ZoomableImage';
import { SaveDish, useMenuDraft, type DraftDish } from './MenuDraft';

function PackedMealChoice({ dish }: { dish: DraftDish }) {
  const { items, toggle, packedMealQuantities, setPackedMealQuantity } =
    useMenuDraft();
  const selected = items.some(
    (item) => item.id === dish.id && item.service === dish.service,
  );
  const quantity = packedMealQuantities[`${dish.service}:${dish.id}`] ?? '';

  if (!selected) return <SaveDish dish={dish} />;

  return (
    <div className="flex shrink-0 items-center gap-2">
      <label className="grid gap-1 text-xs font-semibold text-burgundy-900">
        <span>
          Quantity <span aria-hidden="true" className="text-red-700">*</span>
          <span className="sr-only"> (required)</span>
        </span>
        <input
          aria-label={`Quantity for ${dish.name}`}
          aria-required="true"
          className="min-h-11 w-24 rounded-lg border border-cream-300 bg-white px-3 text-sm font-normal text-ink-900 placeholder:text-ink-500"
          inputMode="numeric"
          onChange={(event) => setPackedMealQuantity(dish, event.target.value)}
          placeholder="e.g. 20"
          required
          type="text"
          value={quantity}
        />
        {!quantity ? (
          <span className="font-normal text-red-700">Required</span>
        ) : null}
      </label>
      <button
        aria-label={`Remove ${dish.name}`}
        aria-pressed="true"
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg border border-burgundy-900 bg-burgundy-900 px-3 text-sm font-semibold text-cream-50"
        onClick={() => toggle(dish)}
        type="button"
      >
        Remove
      </button>
    </div>
  );
}

function MealMenu({
  name,
  description,
  meals,
  id,
  testId,
}: {
  name: string;
  description: string;
  meals: readonly PackedMealDish[];
  id: string;
  testId: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className="mt-8 border-t border-cream-300 pt-7"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3
          className="font-display text-2xl font-bold text-burgundy-900 sm:text-3xl"
          id={id}
        >
          {name}
        </h3>
        <span className="shrink-0 text-sm text-ink-700">
          {meals.length} meals
        </span>
      </div>
      <p className="mt-2 text-sm leading-6 text-ink-700">{description}</p>
      <ul className="mt-3 grid gap-x-8 md:grid-cols-2" data-testid={testId}>
        {meals.map((meal) => (
          <li
            className="flex min-h-20 items-center justify-between gap-3 border-b border-cream-300 py-3"
            key={meal.id}
          >
            <div>
              <span className="text-sm font-semibold text-ink-900">
                {meal.name}
              </span>
              {meal.badge ? (
                <span className="mt-1 block text-xs font-bold text-burgundy-800">
                  {meal.badge}
                </span>
              ) : null}
            </div>
            <PackedMealChoice
              dish={{
                id: meal.id,
                name: meal.name,
                category: name,
                service: 'Packed Meals',
              }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PackedMealsSection() {
  return (
    <section
      aria-labelledby="packed-meals-title"
      className="bg-cream-50 py-10 sm:py-14"
      id="packed-meals"
    >
      <Container>
        <div
          className="grid items-center gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:gap-10"
          data-testid="packed-meals-feature"
        >
          <div className="h-44 overflow-hidden rounded-xl bg-cream-200 sm:h-64">
            <ZoomableImage
              asset={GALLERY.packedMealsGroupOrder}
              className="h-full"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              id="packed-meals-title"
              title="Packed Meals"
              description="Individually packed breakfast, lunch, and dinner for offices, call center accounts, meetings, seminars, and group events."
            />
            <p className="mt-3 text-sm leading-6 text-ink-700">
              Save your preferred meals and enter the quantity beside each
              choice, then share your delivery details for a quotation.
            </p>
          </div>
        </div>
        <div data-testid="packed-meals-catalog">
          <MealMenu
            name={BREAKFAST_FOOD_PACK.name}
            description={BREAKFAST_FOOD_PACK.description}
            meals={BREAKFAST_FOOD_PACK.options}
            id="breakfast-food-pack-title"
            testId="breakfast-meal-grid"
          />
          <MealMenu
            name="Lunch & Dinner Food Packs"
            description="All lunch and dinner food packs include rice and vegetables."
            meals={LUNCH_DINNER_PACKED_MEALS}
            id="lunch-dinner-food-packs-title"
            testId="packed-meal-grid"
          />
        </div>
        <div
          className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
          aria-label="Packed meal pricing and inquiry"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-burgundy-900">
              Request a packed-meal quotation
            </h3>
            <p className="mt-1 text-sm leading-6 text-ink-700">
              Final pricing depends on your meals, quantity, location, and
              delivery arrangement.
            </p>
          </div>
          <ButtonLink external href={FACEBOOK_CTA.href} icon="arrowRight">
            Ask About Packed Meals
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
