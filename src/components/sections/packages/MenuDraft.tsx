import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { FACEBOOK_CTA } from '../../../data/navigation';
import { ButtonLink } from '../../ui/ButtonLink';
import { Icon } from '../../ui/Icon';

export type DraftDish = {
  id: string;
  name: string;
  category: string;
  service: 'Catering' | 'Food Trays' | 'Packed Meals';
};
const STORAGE_KEY = 'yhans-menu-draft-v1';
const DraftContext = createContext<{
  items: DraftDish[];
  toggle: (dish: DraftDish) => void;
} | null>(null);

function readDraft(): DraftDish[] {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '[]',
    );
    if (!Array.isArray(value)) return [];
    return value
      .filter(
        (dish): dish is DraftDish =>
          dish &&
          typeof dish.id === 'string' &&
          typeof dish.name === 'string' &&
          typeof dish.category === 'string' &&
          ['Catering', 'Food Trays', 'Packed Meals'].includes(dish.service),
      )
      .slice(0, 100);
  } catch {
    return [];
  }
}

export function useMenuDraft() {
  return useContext(DraftContext) ?? { items: [], toggle: () => {} };
}

export function SaveDish({ dish }: { dish: DraftDish }) {
  const { items, toggle } = useMenuDraft();
  const selected = items.some(
    (item) => item.id === dish.id && item.service === dish.service,
  );
  return (
    <button
      aria-label={`${selected ? 'Remove' : 'Save'} ${dish.name}`}
      aria-pressed={selected}
      className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 text-sm font-semibold ${selected ? 'border-burgundy-900 bg-burgundy-900 text-cream-50' : 'border-cream-300 bg-cream-50 text-burgundy-900 hover:border-burgundy-900'}`}
      onClick={() => toggle(dish)}
      type="button"
    >
      <Icon name={selected ? 'check' : 'plus'} size={15} />
      {selected ? 'Saved' : 'Save'}
    </button>
  );
}

export function MenuDraftProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<DraftDish[]>(readDraft);
  const [open, setOpen] = useState(false);
  const [copyState, setCopyState] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [location, setLocation] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reviewRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* Browsing still works when storage is unavailable. */
    }
  }, [items]);
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--draft-bar-height',
      items.length ? '84px' : '0px',
    );
    return () =>
      document.documentElement.style.removeProperty('--draft-bar-height');
  }, [items.length]);
  useEffect(() => {
    setCopyState('');
  }, [items, date, guests, location]);
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key !== 'Tab') return;
      const controls = panelRef.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled),a[href],input,textarea',
      );
      if (!controls?.length) return;
      const first = controls[0],
        last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      requestAnimationFrame(() =>
        (
          reviewRef.current ??
          document.querySelector<HTMLElement>(
            '[role="tab"][aria-selected="true"]',
          ) ??
          previousFocus
        )?.focus(),
      );
    };
  }, [open]);

  const toggle = (dish: DraftDish) =>
    setItems((current) => {
      const exists = current.some(
        (item) => item.id === dish.id && item.service === dish.service,
      );
      if (exists)
        return current.filter(
          (item) => !(item.id === dish.id && item.service === dish.service),
        );
      const others =
        dish.service === 'Catering'
          ? current.filter(
              (item) =>
                item.service !== 'Catering' || item.category !== dish.category,
            )
          : current;
      return [...others, dish];
    });
  const message = [
    'Hi Yhan’s! I’d like to ask about availability and a quotation.',
    ...[
      date && `Event date: ${date}`,
      guests && `Guests / meal quantity: ${guests}`,
      location && `Location: ${location}`,
    ].filter(Boolean),
    '',
    ...(['Catering', 'Food Trays', 'Packed Meals'] as const).flatMap(
      (service) => {
        const dishes = items.filter((item) => item.service === service);
        return dishes.length
          ? [
              service + ':',
              ...dishes.map((item) => `• ${item.category}: ${item.name}`),
              '',
            ]
          : [];
      },
    ),
    'Please let me know the available options, inclusions, and final price. Thank you!',
  ].join('\n');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState('Copied. Open Facebook and paste your inquiry.');
    } catch {
      textRef.current?.focus();
      textRef.current?.select();
      setCopyState(
        'Copy is unavailable here. Select and copy the inquiry below.',
      );
    }
  };

  return (
    <DraftContext.Provider value={{ items, toggle }}>
      <div className={items.length ? 'pb-24' : ''}>{children}</div>
      {items.length > 0 && !open ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-300 bg-cream-50 px-4 py-3 shadow-[0_-4px_24px_rgba(74,7,17,0.08)]">
          <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-burgundy-900" aria-live="polite">
                {items.length} {items.length === 1 ? 'dish' : 'dishes'} saved
              </p>
              <p className="hidden text-xs text-ink-700 sm:block">
                Review your choices and copy an inquiry.
              </p>
            </div>
            <button
              className="min-h-11 rounded-lg bg-burgundy-900 px-5 py-2 text-sm font-semibold text-cream-50"
              onClick={() => setOpen(true)}
              ref={reviewRef}
              type="button"
            >
              Review menu <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      ) : null}
      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[110] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-5"
              onClick={(event) => {
                if (event.target === event.currentTarget) setOpen(false);
              }}
            >
              <div
                aria-labelledby="draft-title"
                aria-modal="true"
                className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-cream-50 p-5 sm:rounded-2xl sm:p-8"
                data-lenis-prevent
                ref={panelRef}
                role="dialog"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2
                      className="font-display text-3xl font-bold text-burgundy-900"
                      id="draft-title"
                    >
                      Your menu draft
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-ink-700">
                      These are your preferences. Availability and the final
                      menu are confirmed directly with Yhan’s.
                    </p>
                  </div>
                  <button
                    aria-label="Close menu draft"
                    className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-cream-300"
                    onClick={() => setOpen(false)}
                    ref={closeRef}
                    type="button"
                  >
                    <Icon name="close" />
                  </button>
                </div>
                {items.length ? (
                  <ul className="mt-5 divide-y divide-cream-300">
                    {items.map((item) => (
                      <li
                        className="flex items-center justify-between gap-3 py-3"
                        key={item.service + item.id}
                      >
                        <div>
                          <p className="font-semibold text-burgundy-900">
                            {item.name}
                          </p>
                          <p className="text-xs text-ink-700">
                            {item.service} · {item.category}
                          </p>
                        </div>
                        <button
                          aria-label={`Remove ${item.name} from draft`}
                          className="min-h-11 px-2 text-sm underline underline-offset-4"
                          onClick={() => toggle(item)}
                          type="button"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="my-6 text-ink-700">
                    Your draft is empty. Close this panel to browse the menu.
                  </p>
                )}
                <fieldset className="mt-5 grid gap-3 sm:grid-cols-2">
                  <legend className="mb-3 text-sm font-semibold text-burgundy-900">
                    Event details{' '}
                    <span className="font-normal text-ink-700">(optional)</span>
                  </legend>
                  <label className="grid gap-1.5 text-sm">
                    Date
                    <input
                      className="min-h-11 min-w-0 rounded-lg border border-cream-300 bg-white px-3"
                      onChange={(event) => setDate(event.target.value)}
                      type="date"
                      value={date}
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm">
                    Guests / meal quantity
                    <input
                      className="min-h-11 rounded-lg border border-cream-300 bg-white px-3"
                      min="1"
                      onChange={(event) => setGuests(event.target.value)}
                      type="number"
                      value={guests}
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm sm:col-span-2">
                    Location
                    <input
                      className="min-h-11 rounded-lg border border-cream-300 bg-white px-3"
                      onChange={(event) => setLocation(event.target.value)}
                      placeholder="City or venue"
                      type="text"
                      value={location}
                    />
                  </label>
                </fieldset>
                <label className="mt-5 grid gap-2 text-sm font-semibold">
                  Your inquiry
                  <textarea
                    className="h-40 rounded-lg border border-cream-300 bg-cream-100 p-3 text-sm font-normal leading-6"
                    readOnly
                    ref={textRef}
                    value={message}
                  />
                </label>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <button
                    className="min-h-11 rounded-lg bg-burgundy-900 px-5 py-3 font-semibold text-cream-50 disabled:opacity-40"
                    disabled={!items.length}
                    onClick={() => void copy()}
                    type="button"
                  >
                    Copy inquiry
                  </button>
                  <ButtonLink
                    external
                    href={FACEBOOK_CTA.href}
                    icon="facebook"
                    variant="tertiary"
                  >
                    Open Facebook
                  </ButtonLink>
                </div>
                <p
                  aria-live="polite"
                  className="mt-3 text-sm leading-6 text-ink-700"
                >
                  {copyState ||
                    'Copy your inquiry, then paste it into a message on our Facebook page.'}
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </DraftContext.Provider>
  );
}
