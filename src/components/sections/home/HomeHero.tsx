import { FACEBOOK_CTA } from '../../../data/navigation';
import { ButtonLink } from '../../ui/ButtonLink';
import { PageHero } from '../../ui/PageHero';

export function HomeHero() {
  return (
    <PageHero
      name="home"
      title="Making Every Celebration Delicious"
      description="Catering, grazing tables, and freshly prepared meals for your next celebration."
    >
      <p className="mt-3 max-w-[15rem] text-xs font-semibold leading-5 text-burgundy-800 sm:max-w-sm">Fairview, Quezon City · Serving celebrations since 2010</p>
      <div className="mt-6 flex w-full max-w-[15rem] flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
        <ButtonLink href="/packages" icon="utensils">View Menu</ButtonLink>
        <ButtonLink external href={FACEBOOK_CTA.href} icon="facebook" variant="tertiary">
          Inquire on Facebook
        </ButtonLink>
      </div>
    </PageHero>
  );
}
