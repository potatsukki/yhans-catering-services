import { useEffect, useRef, type KeyboardEvent } from 'react';
const serviceIcons = {
  'regular-packages': 'M2 18h20M4 15a8 8 0 0 1 16 0ZM12 7V4m-1 0h2',
  'grazing-table': 'M3 16h18l-2 4H5ZM6 16a4 4 0 1 1 6-5 4 4 0 1 1 6 5M12 11Q12 4 8 4q0 5 4 5m0 0q1-5 5-5-1 5-5 5',
  'packed-meals': 'M3 8h18v11H3zM8 8V5h8v3M3 12h18M10 12v2h4v-2',
  'food-trays': 'M3 6h18v12H3zM6 9h12v6H6zM1 10v4m22-4v4',
  'additional-services': 'M10 4Q10 13 2 13q8 0 8 9 0-9 8-9-8 0-8-9ZM19 2v6m-3-3h6',
};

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
            <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
              <path d={serviceIcons[id]} />
            </svg>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
