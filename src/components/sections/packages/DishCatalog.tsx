import { useEffect, useState } from "react";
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
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const visible = compact ? categories : categories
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
      <div className="catalog-filters">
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
          label="Category"
          value={categoryId}
          onChange={setCategoryId}
          options={[
            { value: "all", label: "All dishes" },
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
        <div className="mt-6 space-y-10">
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
              <div className="catalog-category-heading">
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
                className="catalog-dishes"
                data-testid={
                  service === "Catering"
                    ? `menu-dishes-${category.id}`
                    : `food-tray-grid-${category.id}`
                }
              >
                {category.dishes.map((dish) => (
                  <article className="catalog-dish" key={dish.id}>
                    <div className="catalog-dish-photo">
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
                    <div className="catalog-dish-info">
                      <h4 className="font-display text-2xl font-bold leading-tight text-burgundy-900 sm:text-2xl">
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
