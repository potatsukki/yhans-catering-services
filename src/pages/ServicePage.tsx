import { Link, useLocation } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Container } from '../components/ui/Container';
import { SectionLink } from '../components/ui/SectionLink';
import { GALLERY } from '../data/gallery';
import { SERVICE_PAGES, servicePath } from '../data/servicePages';
import { NotFoundPage } from './NotFoundPage';

export function ServicePage() {
  const { pathname } = useLocation();
  const service = SERVICE_PAGES.find(({ slug }) => servicePath(slug) === pathname.replace(/\/$/, ''));
  if (!service) return <NotFoundPage />;

  return (
    <>
      <Container as="nav" aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 py-2 text-sm text-ink-700">
        <Link className="py-3 underline" to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link className="py-3 underline" to="/packages">Menu</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{service.name}</span>
      </Container>
      <PageHero name="service" title={service.heading} description={service.description} image={GALLERY[service.image]}>
        <div className="page-intro-action flex flex-wrap gap-3">
          <ButtonLink href={'/packages#' + service.tab}>{service.menuLabel}</ButtonLink>
          <ButtonLink href="/about-contact#inquiry" variant="tertiary">Prepare an inquiry</ButtonLink>
        </div>
      </PageHero>
      <Container className="grid gap-8 py-10 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="max-w-2xl">
          {service.sections.map(({ title, text }) => (
            <section key={title} className="border-b border-cream-300 py-5 first:pt-0">
              <h2 className="font-display text-3xl font-semibold text-burgundy-900">{title}</h2>
              <p className="mt-2 leading-7 text-ink-700">{text}</p>
            </section>
          ))}
          <SectionLink href="/events">See real catering setups</SectionLink>
        </div>
        <aside className="border-t border-cream-300 pt-4">
          <h2 className="font-display text-3xl font-semibold text-burgundy-900">Other catering services</h2>
          <ul className="mt-2">
            {SERVICE_PAGES.filter(({ slug }) => slug !== service.slug).map(({ slug, name }) => (
              <li key={slug}><SectionLink href={servicePath(slug)}>{name}</SectionLink></li>
            ))}
          </ul>
        </aside>
      </Container>
    </>
  );
}
