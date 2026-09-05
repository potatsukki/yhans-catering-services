import type { ImageAsset } from "../../../types/content";
import { SaveDish, useMenuDraft } from "./MenuDraft";
import { ZoomableImage } from "../../ui/ZoomableImage";
import { Select } from "../../ui/Select";

export type CatalogCategory = {
  id: string;
  name: string;
  dishes: { id: string; name: string; image: ImageAsset; badge?: string }[];
};

export function DishCatalog({
  categories,
  service,
  testId,
}: {
  categories: CatalogCategory[];
  service: "Catering" | "Food Trays";
  testId: string;
}) {
  const { items, catalogFilters, setCatalogFilter } = useMenuDraft();
  const { query, categoryId } = catalogFilters[service];
  const setQuery = (value: string) => setCatalogFilter(service, { query: value, categoryId });
  const setCategoryId = (value: string) => setCatalogFilter(service, { query, categoryId: value });
  const resetFilters = () => setCatalogFilter(service, { query: '', categoryId: 'all' });
  const visible = categories
    .filter((category) => categoryId === "all" || category.id === categoryId)
    .map((category) => ({
      ...category,
      dishes: category.dishes.filter((dish) =>
        dish.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    }))
    .filter((category) => category.dishes.length);
  const count = visible.reduce(
    (total, category) => total + category.dishes.length,
    0,
  );
  const prefix = service === "Catering" ? "menu" : "food-tray";
  const selectedCateringCategories = new Set(
    items
      .filter((item) => item.service === "Catering")
      .map((item) => item.category.trim().toLocaleLowerCase()),
  ).size;
  return (
    <div className="mt-7" data-testid={testId}>
      <div className="flex flex-col gap-3 border-y border-cream-300 py-4 sm:flex-row sm:items-end">
        <label className="flex-1 text-sm font-semibold text-burgundy-900">
          Find a dish
          <input
            className="mt-2 block min-h-11 w-full rounded-lg border border-cream-300 bg-white px-3 font-normal text-ink-900 placeholder:text-ink-500"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search dishes…"
            type="search"
            value={query}
          />
        </label>
        <Select
          className="sm:w-60"
          label="Category"
          value={categoryId}
          onChange={setCategoryId}
          options={[
            { value: "all", label: "All categories" },
            ...categories.map((category) => ({
              value: category.id,
              label: category.name,
            })),
          ]}
        />
        {query || categoryId !== 'all' ? (
          <button className="min-h-11 px-3 text-sm font-semibold underline underline-offset-4" onClick={resetFilters} type="button">Clear filters</button>
        ) : null}
      </div>
      <p aria-live="polite" className="mt-3 text-xs text-ink-700">
        {count} {count === 1 ? "dish" : "dishes"}
        {service === "Catering"
          ? ` · ${selectedCateringCategories} of ${categories.length} categories selected`
          : " · Save the dishes you would like to ask about."}
      </p>
      {service === "Catering" ? (
        <p className="mt-2 text-sm leading-6 text-ink-700">
          Choose one dish from each category. Choosing another dish in the same
          category replaces your previous choice.
        </p>
      ) : null}
      {visible.length ? (
        <div className="mt-7 space-y-10">
          {visible.map((category) => (
            <section
              aria-labelledby={`${prefix}-${category.id}-title`}
              data-testid={
                service === "Catering"
                  ? `menu-category-${category.id}`
                  : `food-tray-category-${category.id}`
              }
              key={category.id}
            >
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3
                  className="font-display text-3xl font-bold text-burgundy-900"
                  id={`${prefix}-${category.id}-title`}
                >
                  {category.name}
                </h3>
                <span className="text-xs text-ink-700">
                  {category.dishes.length} dishes
                </span>
              </div>
              <div
                className="grid grid-cols-2 items-start gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4"
                data-testid={
                  service === "Catering"
                    ? `menu-dishes-${category.id}`
                    : `food-tray-grid-${category.id}`
                }
              >
                {category.dishes.map((dish) => (
                  <article className="min-w-0" key={dish.id}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-cream-100">
                      <ZoomableImage
                        asset={dish.image}
                        className="h-full"
                        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 280px"
                      />
                      {dish.badge ? (
                        <span className="absolute bottom-2 left-2 rounded bg-cream-50 px-2 py-1 text-[10px] font-semibold text-burgundy-900">
                          {dish.badge}
                        </span>
                      ) : null}
                    </div>
                    <div className="flex min-h-[5.5rem] flex-col items-start justify-between gap-2 pt-3">
                      <h4 className="font-display text-xl font-bold leading-tight text-burgundy-900 sm:text-2xl">
                        {dish.name}
                      </h4>
                      <SaveDish
                        dish={{
                          id: dish.id,
                          name: dish.name,
                          category: category.name,
                          service,
                        }}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="py-14 text-center">
          <h3 className="font-display text-2xl font-bold text-burgundy-900">
            No dishes found
          </h3>
          <p className="mt-2 text-sm text-ink-700">
            Try another name or browse all categories.
          </p>
        </div>
      )}
    </div>
  );
}
