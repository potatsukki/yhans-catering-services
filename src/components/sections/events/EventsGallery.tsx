import { useRef, useState } from "react";
import {
  CATERING_EVENTS,
  EVENT_GALLERY_CATEGORIES,
  type AvailableCateringEvent,
} from "../../../data/events";
import { Container } from "../../ui/Container";
import { ResponsiveImage } from "../../ui/ResponsiveImage";
import { ImageLightbox } from "../../ui/ZoomableImage";
import { SectionHeading } from "../../ui/SectionHeading";
import { Select } from "../../ui/Select";

const events = CATERING_EVENTS.filter(
  (event): event is AvailableCateringEvent => event.photoStatus === "available",
);
const categories = EVENT_GALLERY_CATEGORIES.filter((category) =>
  events.some((event) => event.category === category.id),
);

export function EventsGallery() {
  const [category, setCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const filtered = events.filter(
    (event) => category === "all" || event.category === category,
  );
  const active = activeIndex === null ? null : filtered[activeIndex];
  const close = () => {
    setActiveIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };
  return (
    <section
      aria-labelledby="events-gallery-title"
      className="bg-cream-50 py-9 sm:py-14"
      id="events-gallery"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            id="events-gallery-title"
            title="Celebrations We’ve Prepared"
            description="Explore the food, the details, and the people behind each setup."
          />
          <Select
            className="sm:w-56 sm:shrink-0"
            label="Explore by category"
            value={category}
            onChange={(value) => {
              setCategory(value);
              setVisibleCount(6);
            }}
            options={[
              { value: "all", label: "All photos" },
              ...categories.map((item) => ({
                value: item.id,
                label: item.label,
              })),
            ]}
          />
        </div>
        <p aria-live="polite" className="mt-4 text-xs text-ink-700">
          {filtered.length} photos · Select a photo for a closer look
        </p>
        <div
          className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="events-gallery-grid"
        >
          {filtered.slice(0, visibleCount).map((event, index) => (
            <article key={event.id}>
              <button
                aria-label={"Open larger image of " + event.title}
                className="group block w-full overflow-hidden rounded-sm bg-cream-100"
                onClick={(click) => {
                  triggerRef.current = click.currentTarget;
                  setActiveIndex(index);
                }}
                type="button"
              >
                <span className="block aspect-[4/3]">
                  <ResponsiveImage
                    asset={event.images[0]}
                    className="h-full"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 380px"
                  />
                </span>
              </button>
              <p className="mt-4 text-xs font-semibold text-burgundy-700">
                {
                  EVENT_GALLERY_CATEGORIES.find(
                    (item) => item.id === event.category,
                  )?.label
                }
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-burgundy-900">
                {event.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-700">
                {event.description}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-9 flex flex-col items-center gap-3 border-t border-cream-300 pt-7">
          <p className="text-sm text-ink-700">
            Showing {Math.min(visibleCount, filtered.length)} of{" "}
            {filtered.length} photos
          </p>
          {visibleCount < filtered.length ? (
            <button
              className="min-h-11 rounded-lg border border-burgundy-900 px-6 py-3 text-sm font-semibold text-burgundy-900 hover:bg-cream-100"
              onClick={() => setVisibleCount((count) => count + 6)}
              type="button"
            >
              Show more photos
            </button>
          ) : (
            <p className="text-xs text-ink-700">
              You’ve seen all photos in this category.
            </p>
          )}
        </div>
      </Container>
      {active && activeIndex !== null ? (
        <ImageLightbox
          asset={active.images[0]}
          caption={active.description}
          position={`${activeIndex + 1} of ${filtered.length}`}
          onClose={close}
          onPrevious={
            activeIndex > 0 ? () => setActiveIndex(activeIndex - 1) : undefined
          }
          onNext={
            activeIndex < filtered.length - 1
              ? () => setActiveIndex(activeIndex + 1)
              : undefined
          }
        />
      ) : null}
    </section>
  );
}
