import { useLocation } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PageHero } from '../components/ui/PageHero';
import { ButtonLink } from '../components/ui/ButtonLink';

export function RouteLoading() {
  const { pathname } = useLocation();
  const title =
    pathname === '/packages'
      ? 'Menu'
      : pathname === '/events'
        ? 'Our Events'
        : pathname === '/about-contact'
          ? 'About & Contact'
          : "Yhan's Catering Services";
  return (
    <>
      <Header />
      <main aria-busy="true">
        <PageHero
          name="loading"
          title={title}
          description="Food and thoughtful service for your next gathering."
        />
        <p
          className="px-5 py-12 text-center text-sm text-ink-700"
          role="status"
        >
          Loading the page…
        </p>
      </main>
      <Footer />
    </>
  );
}

export function RouteError() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          name="error"
          title="Let's try that again."
          description="This page couldn't finish loading. Check your connection and try again."
        >
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              className="min-h-11 rounded-lg bg-burgundy-900 px-5 py-3 text-sm font-semibold text-cream-50"
              onClick={() => window.location.reload()}
              type="button"
            >
              Try again
            </button>
            <ButtonLink href="/" variant="tertiary">
              Back to Home
            </ButtonLink>
          </div>
        </PageHero>
      </main>
      <Footer />
    </>
  );
}
