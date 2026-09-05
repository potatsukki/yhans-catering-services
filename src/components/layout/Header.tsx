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
      className="sticky top-0 z-30 border-b border-gold-200 bg-cream-50 shadow-[0_2px_14px_rgba(74,7,17,0.05)]"
      data-scroll-state="visible"
      data-site-header
    >
      <Container className="flex min-h-[84px] items-center justify-between gap-6 py-2 lg:min-h-[102px]">
        <NavLink
          aria-label={`${BUSINESS.name} home`}
          className="block w-[190px] shrink-0 sm:w-[235px] lg:w-[255px]"
          end
          to="/"
        >
          <ResponsiveImage
            alt={GALLERY.logo.alt}
            eager
            height={GALLERY.logo.height}
            objectFit="contain"
            src={GALLERY.logo.src}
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
          <ButtonLink external href={PRIMARY_CTA.href} icon="arrowRight">
            {PRIMARY_CTA.label}
          </ButtonLink>
        </nav>
        <MobileNavigation />
      </Container>
    </header>
  );
}
