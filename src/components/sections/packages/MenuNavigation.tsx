import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Container } from '../../ui/Container';

export const MENU_TABS = [
  { id: 'regular-packages', label: 'Catering' },
  { id: 'grazing-table', label: 'Grazing Table' },
  { id: 'packed-meals', label: 'Packed Meals' },
  { id: 'food-trays', label: 'Food Trays' },
  { id: 'additional-services', label: 'Event Extras' },
] as const;

export type MenuTabId = typeof MENU_TABS[number]['id'];

export function menuTabFromHash(hash: string): MenuTabId {
  return MENU_TABS.find(({ id }) => hash === '#' + id)?.id ?? 'regular-packages';
}

type MenuNavigationProps = {
  readonly activeId: MenuTabId;
  readonly onSelect: (id: MenuTabId) => void;
};

export function MenuNavigation({ activeId, onSelect }: MenuNavigationProps) {
  const buttons = useRef(new Map<MenuTabId, HTMLButtonElement>());
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const revealActiveTab = () => {
      const rail = railRef.current;
      const button = buttons.current.get(activeId);
      if (!rail || !button) return;
      const railBounds = rail.getBoundingClientRect();
      const buttonBounds = button.getBoundingClientRect();
      const offset = buttonBounds.left < railBounds.left
        ? buttonBounds.left - railBounds.left
        : Math.max(0, buttonBounds.right - railBounds.right);
      if (offset !== 0) rail.scrollTo({ left: rail.scrollLeft + offset, behavior: 'instant' });
    };
    revealActiveTab();
    window.addEventListener('resize', revealActiveTab);
    return () => window.removeEventListener('resize', revealActiveTab);
  }, [activeId]);
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowRight': nextIndex = (index + 1) % MENU_TABS.length; break;
      case 'ArrowLeft': nextIndex = (index - 1 + MENU_TABS.length) % MENU_TABS.length; break;
      case 'Home': nextIndex = 0; break;
      case 'End': nextIndex = MENU_TABS.length - 1; break;
      default: return;
    }
    event.preventDefault();
    const id = MENU_TABS[nextIndex].id;
    onSelect(id);
    buttons.current.get(id)?.focus();
  };

  return (
    <div className="sticky top-[84px] z-20 border-y border-cream-300 bg-cream-50 lg:top-[102px]" data-menu-navigation>
      <Container>
        <div aria-label="Menu categories" className="horizontal-card-scroller flex gap-1 overflow-x-auto overscroll-x-contain py-1.5 sm:gap-x-4 sm:py-2" ref={railRef} role="tablist">
          {MENU_TABS.map(({ id, label }, index) => (
            <button
              aria-controls={'menu-panel-' + id}
              aria-selected={activeId === id}
              className={'menu-tab flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-md px-3 py-2 !text-[0.8125rem] font-semibold leading-tight sm:!text-sm ' + (activeId === id ? 'bg-burgundy-900 text-cream-50' : 'text-ink-700 hover:bg-cream-200 hover:text-burgundy-900')}
              id={'menu-tab-' + id}
              key={id}
              onClick={() => onSelect(id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              ref={(element) => { if (element) buttons.current.set(id, element); else buttons.current.delete(id); }}
              role="tab"
              tabIndex={activeId === id ? 0 : -1}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </Container>
    </div>
  );
}
