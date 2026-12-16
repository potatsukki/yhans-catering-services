import { useLocation } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PageHero } from '../components/ui/PageHero';
import { ButtonLink } from '../components/ui/ButtonLink';

export function PagePlaceholder({ pathname }: { pathname: string }) {
  return (
    <div className="page-placeholder" data-path={pathname} role="status" aria-label="Loading page">
      <div className="shell-hero"><div><i /><i /><i /><i /><i /><i /></div></div>
      <div className="shell-nav">
        {Array.from({ length: pathname === '/packages' ? 5 : 4 }, (_, index) => <i key={index} />)}
      </div>
      <div className="shell-content"><i /><div><i /><i /><i /><i /></div></div>
    </div>
  );
}

export function RouteLoading() {
  const { pathname } = useLocation();
  return (
    <>
      <Header />
      <PagePlaceholder pathname={pathname} />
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
