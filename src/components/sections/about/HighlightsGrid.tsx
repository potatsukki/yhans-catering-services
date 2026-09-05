import { ABOUT_HIGHLIGHTS } from '../../../data/business';

export function HighlightsGrid() {
  return (
    <div
      className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-cream-300 pt-4"
      data-testid="about-highlights"
    >
      {ABOUT_HIGHLIGHTS.map((highlight) => (
        <article key={highlight.id}>
          <h3 className="text-sm font-semibold leading-6 text-burgundy-900">
            {highlight.title}
          </h3>
        </article>
      ))}
    </div>
  );
}
