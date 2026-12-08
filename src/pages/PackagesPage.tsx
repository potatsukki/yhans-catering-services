import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AdditionalServicesSection } from '../components/sections/packages/AdditionalServicesSection';
import { CustomizationNote } from '../components/sections/packages/CustomizationNote';
import { FoodTraysSection } from '../components/sections/packages/FoodTraysSection';
import { GrazingTableSection } from '../components/sections/packages/GrazingTableSection';
import { PackedMealsSection } from '../components/sections/packages/PackedMealsSection';
import { MENU_TABS, MenuNavigation, menuTabFromHash, type MenuTabId } from '../components/sections/packages/MenuNavigation';
import { PackagesHero } from '../components/sections/packages/PackagesHero';
import { RegularPackagesSection } from '../components/sections/packages/RegularPackagesSection';
import { ButtonLink } from '../components/ui/ButtonLink';
import { SERVICE_PAGES, servicePath } from '../data/servicePages';
import { SectionLink } from '../components/ui/SectionLink';
import { Container } from '../components/ui/Container';
import { CtaBand } from '../components/ui/CtaBand';
import { FACEBOOK_CTA } from '../data/navigation';

export function PackagesPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [interactive, setInteractive] = useState(false);
  useEffect(() => { setInteractive(true); }, []);
  const activeId = interactive ? menuTabFromHash(hash) : 'regular-packages';

  const selectTab = (id: MenuTabId) => {
    if (activeId === id) return;
    // Only reset a deeply scrolled catalog; near the introduction, keep the viewport still.
    const navigation = document.querySelector<HTMLElement>('[data-menu-navigation]');
    const headerHeight = document.querySelector('[data-site-header]')?.getBoundingClientRect().height ?? 0;
    const heroBottom = document.querySelector('[data-testid=packages-hero]')?.getBoundingClientRect().bottom ?? 0;
    if (navigation && heroBottom < headerHeight) {
      window.scrollTo({ top: Math.max(0, window.scrollY + heroBottom - headerHeight), behavior: 'instant' });
    }
    void navigate(`/packages#${id}`, { state: { menuTabChange: true } });
  };

  return (
    <>
      <PackagesHero />
      <Container className="menu-browse">
        <MenuNavigation activeId={activeId} interactive={interactive} onSelect={selectTab} />
        <div className="menu-browse-content">
          {MENU_TABS.map(({ id }) => (
            <div aria-labelledby={`menu-tab-${id}`} hidden={activeId !== id} id={`menu-panel-${id}`} key={id} role="tabpanel" tabIndex={0}>
              {activeId === id ? (
                <div className="menu-panel-enter" key={id}>
                  {id === 'regular-packages' ? <><RegularPackagesSection /><CustomizationNote /></> : null}
                  {id === 'grazing-table' ? <GrazingTableSection /> : null}
                  {id === 'packed-meals' ? <PackedMealsSection /> : null}
                  {id === 'food-trays' ? <FoodTraysSection /> : null}
                  {id === 'additional-services' ? <AdditionalServicesSection /> : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
      <Container as="section" className="border-t border-cream-300 py-8" aria-labelledby="service-options-title">
        <h2 id="service-options-title" className="font-display text-3xl font-semibold text-burgundy-900">Compare catering services</h2>
        <ul className="mt-2 flex flex-wrap gap-x-6">
          {SERVICE_PAGES.map(({ slug, name }) => <li key={slug}><SectionLink href={servicePath(slug)}>{name}</SectionLink></li>)}
        </ul>
      </Container>
      <CtaBand
        actions={
          <ButtonLink external href={FACEBOOK_CTA.href} icon="facebook" variant="tertiary">
            {FACEBOOK_CTA.label}
          </ButtonLink>
        }
        title="Need a custom setup?"
      />
    </>
  );
}
