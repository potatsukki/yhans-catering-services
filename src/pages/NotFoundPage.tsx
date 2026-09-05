import { ButtonLink } from '../components/ui/ButtonLink';
import { PageHero } from '../components/ui/PageHero';

export function NotFoundPage() {
  return (
    <PageHero
      name="not-found"
      title="A little off the menu."
      description="We couldn't find that page. Let's get you back to something delicious."
    >
      <p className="mt-4 text-sm font-semibold text-burgundy-900">
        404 · Page not found
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <ButtonLink href="/" icon="arrowRight">
          Back to Home
        </ButtonLink>
        <ButtonLink href="/packages" variant="tertiary">
          Explore the Menu
        </ButtonLink>
      </div>
    </PageHero>
  );
}
