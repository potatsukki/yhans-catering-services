import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Icon } from '../../ui/Icon';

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
  readonly interactive: boolean;
  readonly onSelect: (id: MenuTabId) => void;
};

export function MenuNavigation({ activeId, interactive, onSelect }: MenuNavigationProps) {
  const buttons = useRef(new Map<MenuTabId, HTMLButtonElement>());
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = rail.current;
    const active = buttons.current.get(activeId);
    if (!container || !active || container.scrollWidth <= container.clientWidth) return;
    const tab = active.getBoundingClientRect();
    const view = container.getBoundingClientRect();
    if (tab.left < view.left) container.scrollLeft += tab.left - view.left;
    if (tab.right > view.right) container.scrollLeft += tab.right - view.right;
  }, [activeId]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight': nextIndex = (index + 1) % MENU_TABS.length; break;
      case 'ArrowUp':
      case 'ArrowLeft': nextIndex = (index - 1 + MENU_TABS.length) % MENU_TABS.length; break;
      case 'Home': nextIndex = 0; break;
      case 'End': nextIndex = MENU_TABS.length - 1; break;
      default: return;
    }
    event.preventDefault();
    const id = MENU_TABS[nextIndex].id;
    onSelect(id);
    buttons.current.get(id)?.focus({ preventScroll: true });
  };

  return (
    <div className="menu-service-navigation" data-menu-navigation>
      <div aria-label="Menu categories" className="menu-service-tabs horizontal-card-scroller" ref={rail} role="tablist">
        {MENU_TABS.map(({ id, label }, index) => (
          <button
            aria-controls={'menu-panel-' + id}
            aria-selected={activeId === id}
            disabled={!interactive}
            className="menu-tab"
            id={'menu-tab-' + id}
            key={id}
            onClick={() => onSelect(id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            ref={(element) => { if (element) buttons.current.set(id, element); else buttons.current.delete(id); }}
            role="tab"
            tabIndex={activeId === id ? 0 : -1}
            type="button"
          >
            <span>{label}</span>
            <Icon name="arrowRight" size={16} />
          </button>
        ))}
      </div>
    </div>
  );
}
