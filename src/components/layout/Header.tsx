import { NavLink } from 'react-router-dom';
import { BUSINESS } from '../../data/business';
import { GALLERY } from '../../data/gallery';
import { NAVIGATION_ITEMS, PRIMARY_CTA } from '../../data/navigation';
import { ButtonLink } from '../ui/ButtonLink';
import { Container } from '../ui/Container';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  return (
    <header
      className="sticky top-0 z-30 border-b border-cream-300 bg-cream-50"
      data-scroll-state="visible"
      data-site-header
    >
      <Container className="flex h-20 items-center justify-between gap-6 py-3">
        <NavLink
          aria-label={`${BUSINESS.name} home`}
          className="block w-[165px] shrink-0 sm:w-[184px]"
          end
          to="/"
        >
          <ResponsiveImage
            asset={GALLERY.logo}
            eager
            height={GALLERY.logo.height}
            objectFit="contain"
            sizes="184px"
            width={GALLERY.logo.width}
          />
        </NavLink>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-9"
        >
          <ul className="flex items-center gap-5 xl:gap-8">
            {NAVIGATION_ITEMS.map((item) => (
              <li key={item.href}>
                <NavLink
                  className={({ isActive }) =>
                    `flex min-h-11 items-center border-b-2 px-1 text-sm font-semibold transition-colors ${isActive ? 'border-burgundy-800 text-burgundy-900' : 'border-transparent text-ink-700 hover:border-cream-300 hover:text-burgundy-900'}`
                  }
                  end={item.href === '/'}
                  to={item.href}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ButtonLink href={PRIMARY_CTA.href}>
            {PRIMARY_CTA.label}
          </ButtonLink>
        </nav>
        <MobileNavigation />
      </Container>
    </header>
  );
}
