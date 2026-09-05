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
import {
  FOOD_TRAY,
  GRAZING_TABLE_OFFER,
  MENU_CATEGORIES,
  REGULAR_PRICE_PER_GUEST_PHP,
  REGULAR_SHARED_INCLUSIONS,
} from '../../../data/packages';
import { ButtonLink } from '../../ui/ButtonLink';
import { Icon } from '../../ui/Icon';
import { formatPhp } from '../../ui/Price';

export type DraftDish = {
  id: string;
  name: string;
  category: string;
  service: 'Catering' | 'Food Trays' | 'Packed Meals';
};
const STORAGE_KEY = 'yhans-menu-draft-v1';
const PACKED_QUANTITY_STORAGE_KEY = 'yhans-packed-meal-quantities-v1';
const GRAZING_STORAGE_KEY = 'yhans-grazing-table-selected-v1';
const INQUIRY_DETAILS_STORAGE_KEY = 'yhans-menu-inquiry-details-v1';
const DRAFT_PANEL_OPEN_STORAGE_KEY = 'yhans-menu-draft-panel-open-v1';
const MENU_INQUIRY_EMAIL_ADDRESS = 'camara.sean13@gmail.com';
export const CATERING_CATEGORY_COUNT = MENU_CATEGORIES.length;
const DraftContext = createContext<{
  items: DraftDish[];
  toggle: (dish: DraftDish) => void;
  packedMealQuantities: Record<string, string>;
  setPackedMealQuantity: (dish: DraftDish, quantity: string) => void;
  grazingTableSelected: boolean;
  toggleGrazingTable: () => void;
} | null>(null);

function normalizeDraft(items: DraftDish[]) {
  return items.reduce<DraftDish[]>((normalized, dish) => {
    const existingIndex = normalized.findIndex((item) =>
      dish.service === 'Catering'
        ? item.service === 'Catering' &&
          item.category.trim().toLocaleLowerCase() ===
            dish.category.trim().toLocaleLowerCase()
        : item.service === dish.service && item.id === dish.id,
    );
    if (existingIndex >= 0) normalized.splice(existingIndex, 1);
    normalized.push(dish);
    return normalized;
  }, []);
}

function readDraft(): DraftDish[] {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '[]',
    );
    if (!Array.isArray(value)) return [];
    return normalizeDraft(
      value
        .filter(
          (dish): dish is DraftDish =>
            dish &&
            typeof dish.id === 'string' &&
            typeof dish.name === 'string' &&
            typeof dish.category === 'string' &&
            ['Catering', 'Food Trays', 'Packed Meals'].includes(dish.service),
        )
        .slice(0, 100),
    );
  } catch {
    return [];
  }
}

function readPackedMealQuantities(): Record<string, string> {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(PACKED_QUANTITY_STORAGE_KEY) ?? '{}',
    );
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value)
        .filter(
          ([key, quantity]) =>
            key.startsWith('Packed Meals:') &&
            typeof quantity === 'string' &&
            /^\d*$/.test(quantity),
        )
        .slice(0, 100),
    );
  } catch {
    return {};
  }
}

type InquiryDetails = {
  fullName: string;
  mobileNumber: string;
  date: string;
  guests: string;
  location: string;
};

const EMPTY_INQUIRY_DETAILS: InquiryDetails = {
  fullName: '',
  mobileNumber: '',
  date: '',
  guests: '',
  location: '',
};

function readInquiryDetails(): InquiryDetails {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(INQUIRY_DETAILS_STORAGE_KEY) ?? '{}',
    );
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return EMPTY_INQUIRY_DETAILS;
    }
    const details = value as Partial<InquiryDetails>;
    return {
      fullName: typeof details.fullName === 'string' ? details.fullName : '',
      mobileNumber:
        typeof details.mobileNumber === 'string' ? details.mobileNumber : '',
      date: typeof details.date === 'string' ? details.date : '',
      guests: typeof details.guests === 'string' ? details.guests : '',
      location: typeof details.location === 'string' ? details.location : '',
    };
  } catch {
    return EMPTY_INQUIRY_DETAILS;
  }
}

export function useMenuDraft() {
  return (
    useContext(DraftContext) ?? {
      items: [],
      toggle: () => {},
      packedMealQuantities: {},
      setPackedMealQuantity: () => {},
      grazingTableSelected: false,
      toggleGrazingTable: () => {},
    }
  );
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
  const [open, setOpen] = useState(
    () => localStorage.getItem(DRAFT_PANEL_OPEN_STORAGE_KEY) === 'true',
  );
  const [copyState, setCopyState] = useState('');
  const [grazingTableSelected, setGrazingTableSelected] = useState(
    () => localStorage.getItem(GRAZING_STORAGE_KEY) === 'true',
  );
  const [packedMealQuantities, setPackedMealQuantities] = useState<
    Record<string, string>
  >(readPackedMealQuantities);
  const [showErrors, setShowErrors] = useState(false);
  const [savedInquiryDetails] = useState(readInquiryDetails);
  const [fullName, setFullName] = useState(savedInquiryDetails.fullName);
  const [mobileNumber, setMobileNumber] = useState(
    savedInquiryDetails.mobileNumber,
  );
  const [date, setDate] = useState(savedInquiryDetails.date);
  const [guests, setGuests] = useState(savedInquiryDetails.guests);
  const [location, setLocation] = useState(savedInquiryDetails.location);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reviewRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_PANEL_OPEN_STORAGE_KEY, String(open));
    } catch {
      /* The draft can still be reviewed in this visit when storage is unavailable. */
    }
  }, [open]);
  useEffect(() => {
    try {
      localStorage.setItem(
        INQUIRY_DETAILS_STORAGE_KEY,
        JSON.stringify({ fullName, mobileNumber, date, guests, location }),
      );
    } catch {
      /* Form values still work in this visit when storage is unavailable. */
    }
  }, [fullName, mobileNumber, date, guests, location]);
  useEffect(() => {
    try {
      localStorage.setItem(
        PACKED_QUANTITY_STORAGE_KEY,
        JSON.stringify(packedMealQuantities),
      );
    } catch {
      /* Quantities still work during this visit when storage is unavailable. */
    }
  }, [packedMealQuantities]);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* Browsing still works when storage is unavailable. */
    }
  }, [items]);
  useEffect(() => {
    try {
      localStorage.setItem(
        GRAZING_STORAGE_KEY,
        String(grazingTableSelected),
      );
    } catch {
      /* The package can still be selected when storage is unavailable. */
    }
  }, [grazingTableSelected]);
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--draft-bar-height',
      items.length || grazingTableSelected ? '84px' : '0px',
    );
    return () =>
      document.documentElement.style.removeProperty('--draft-bar-height');
  }, [items.length, grazingTableSelected]);
  useEffect(() => {
    setCopyState('');
  }, [
    items,
    grazingTableSelected,
    packedMealQuantities,
    fullName,
    mobileNumber,
    date,
    guests,
    location,
  ]);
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
      const normalized = normalizeDraft(current);
      const exists = normalized.some(
        (item) => item.id === dish.id && item.service === dish.service,
      );
      if (exists)
        return normalized.filter(
          (item) => !(item.id === dish.id && item.service === dish.service),
        );
      const others =
        dish.service === 'Catering'
          ? normalized.filter(
              (item) =>
                item.service !== 'Catering' ||
                item.category.trim().toLocaleLowerCase() !==
                  dish.category.trim().toLocaleLowerCase(),
            )
          : normalized;
      return [...others, dish];
    });
  const cateringCount = items.filter(
    (item) => item.service === 'Catering',
  ).length;
  const foodTrayCount = items.filter(
    (item) => item.service === 'Food Trays',
  ).length;
  const packedMeals = items.filter((item) => item.service === 'Packed Meals');
  const hasPackedMeals = packedMeals.length > 0;
  const hasCateringPackage = cateringCount > 0 || grazingTableSelected;
  const needsSharedQuantity = hasCateringPackage || foodTrayCount > 0;
  const minimumQuantity = hasCateringPackage ? 50 : FOOD_TRAY.minimumGuests;
  const guestCount = Number.parseInt(guests, 10);
  const validMobileNumber = /^09\d{9}$/.test(mobileNumber);
  const cateringComplete =
    !hasCateringPackage || cateringCount === CATERING_CATEGORY_COUNT;
  const packedMealQuantitiesComplete = packedMeals.every((item) => {
    const quantity = Number.parseInt(
      packedMealQuantities[`${item.service}:${item.id}`] ?? '',
      10,
    );
    return Number.isFinite(quantity) && quantity > 0;
  });
  const detailsComplete =
    Boolean(fullName.trim()) &&
    validMobileNumber &&
    Boolean(date) &&
    (!needsSharedQuantity ||
      (Number.isFinite(guestCount) && guestCount >= minimumQuantity)) &&
    packedMealQuantitiesComplete &&
    Boolean(location.trim());
  const hasDraft = Boolean(items.length) || grazingTableSelected;
  const inquiryReady = hasDraft && detailsComplete && cateringComplete;
  const cateringRate = grazingTableSelected
    ? GRAZING_TABLE_OFFER.pricePerGuestPhp
    : REGULAR_PRICE_PER_GUEST_PHP;
  const cateringTotal =
    hasCateringPackage && guestCount >= 50
      ? guestCount * cateringRate
      : 0;
  const cateringDishes = items.filter((item) => item.service === 'Catering');
  const foodTrayDishes = items.filter((item) => item.service === 'Food Trays');
  const message = [
    'Hi Yhan’s! I’d like to ask about availability and a quotation.',
    '',
    'CONTACT & EVENT DETAILS',
    ...[
      fullName && `Full name: ${fullName}`,
      validMobileNumber && `Mobile number: ${mobileNumber}`,
      date && `Event date: ${date}`,
      needsSharedQuantity && guests && `Guests / serving quantity: ${guests}`,
      location && `Exact venue location: ${location}`,
    ].filter(Boolean),
    '',
    ...(hasCateringPackage
      ? [
          'SELECTED CATERING MENU',
          ...cateringDishes.map(
            (item) => `• ${item.category} — ${item.name}`,
          ),
          '',
          'CATERING PACKAGE & INCLUSIONS',
          `Package: ${grazingTableSelected ? 'Regular Catering + Grazing Table' : 'Regular Catering'}`,
          'Regular Catering includes:',
          ...REGULAR_SHARED_INCLUSIONS.map((inclusion) => `• ${inclusion}`),
          ...(grazingTableSelected
            ? [
                '',
                'Grazing Table includes:',
                ...GRAZING_TABLE_OFFER.inclusions.map(
                  (inclusion) => `• ${inclusion}`,
                ),
              ]
            : []),
          '',
        ]
      : []),
    ...(foodTrayCount
      ? [
          'SELECTED FOOD TRAYS',
          ...foodTrayDishes.map(
            (item) => `• ${item.category} — ${item.name}`,
          ),
          `Minimum: ${FOOD_TRAY.minimumGuests} servings per selected tray`,
          '',
        ]
      : []),
    ...(hasPackedMeals
      ? [
          'SELECTED PACKED MEALS',
          ...packedMeals.map((item) => {
            const quantity =
              packedMealQuantities[`${item.service}:${item.id}`];
            return `• ${item.category} — ${item.name}${quantity ? ` — ${quantity} pieces` : ''}`;
          }),
          'Inclusions:',
          ...(packedMeals.some(
            (item) => item.category === 'Breakfast Food Packs',
          )
            ? ['• Breakfast food packs include egg and rice as listed.']
            : []),
          ...(packedMeals.some(
            (item) => item.category === 'Lunch & Dinner Food Packs',
          )
            ? ['• Lunch and dinner food packs include rice and vegetables.']
            : []),
          '',
        ]
      : []),
    'PRICE SUMMARY',
    ...(hasCateringPackage
      ? [
          `• ${grazingTableSelected ? 'Regular Catering + Grazing Table' : 'Regular Catering'}: ${formatPhp(cateringRate)} per guest`,
          ...(cateringTotal
            ? [`• Calculated Catering total: ${formatPhp(cateringTotal)} (${guestCount} guests × ${formatPhp(cateringRate)})`]
            : []),
        ]
      : []),
    ...(foodTrayCount
      ? ['• Food Trays: Pricing is provided directly by Yhan’s. Please email or message on Facebook for a quotation.']
      : []),
    ...(hasPackedMeals
      ? ['• Packed Meals: Pricing is provided directly by Yhan’s. Please email or message on Facebook for a quotation.']
      : []),
    '',
    'NEXT STEP',
    foodTrayCount || hasPackedMeals
      ? 'Please send this inquiry by email or Facebook message so Yhan’s can confirm availability, booking details, and pricing for the selected Food Trays or Packed Meals. Thank you!'
      : 'Please confirm availability and booking details. Thank you!',
  ].join('\n');
  const handleMobileNumberChange = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (!digits || digits === '0' || digits.startsWith('09')) {
      setMobileNumber(digits);
      return;
    }
    setMobileNumber(digits.startsWith('0') ? '0' : '');
  };
  const emailHref = `mailto:${MENU_INQUIRY_EMAIL_ADDRESS}?${new URLSearchParams({
    subject: "Catering inquiry from Yhan's website",
    body: message,
  }).toString()}`;
  const otherCounts = (['Food Trays', 'Packed Meals'] as DraftDish['service'][])
    .map((service) => ({
      service,
      count: items.filter((item) => item.service === service).length,
    }))
    .filter(({ count }) => count > 0);
  const summary = [
    grazingTableSelected ? 'Grazing Table selected' : '',
    cateringCount
      ? `${cateringCount} of ${CATERING_CATEGORY_COUNT} Catering categories`
      : '',
    ...otherCounts.map(({ service, count }) => `${count} ${service}`),
  ]
    .filter(Boolean)
    .join(' · ');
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
  const revealErrors = () => {
    setShowErrors(true);
    requestAnimationFrame(() =>
      panelRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus(),
    );
  };
  const handleCopy = () => {
    if (!inquiryReady) {
      revealErrors();
      return;
    }
    void copy();
  };

  return (
    <DraftContext.Provider
      value={{
        items,
        toggle,
        packedMealQuantities,
        setPackedMealQuantity: (dish, quantity) =>
          setPackedMealQuantities((current) => ({
            ...current,
            [`${dish.service}:${dish.id}`]: quantity.replace(/\D/g, ''),
          })),
        grazingTableSelected,
        toggleGrazingTable: () =>
          setGrazingTableSelected((selected) => !selected),
      }}
    >
      <div className={hasDraft ? 'pb-24' : ''}>{children}</div>
      {hasDraft && !open ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-300 bg-cream-50 px-4 py-3 shadow-[0_-4px_24px_rgba(74,7,17,0.08)]">
          <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-burgundy-900" aria-live="polite">
                {items.length
                  ? `${items.length} ${items.length === 1 ? 'choice' : 'choices'} saved`
                  : 'Grazing Table package selected'}
              </p>
              <p className="text-xs text-ink-700">{summary}</p>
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
                <div
                  aria-label="Selected services"
                  className="mt-5 space-y-4"
                >
                  {hasCateringPackage ? (
                    <section
                      aria-labelledby="draft-catering-title"
                      className="overflow-hidden rounded-xl border border-cream-300 bg-white"
                    >
                      <div className="border-b border-cream-300 bg-cream-100 px-4 py-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3
                            className="font-display text-xl font-bold text-burgundy-900"
                            id="draft-catering-title"
                          >
                            Catering
                          </h3>
                          <span className="rounded-full bg-burgundy-900 px-2.5 py-1 text-xs font-semibold text-cream-50">
                            {cateringCount} of {CATERING_CATEGORY_COUNT} menu choices
                          </span>
                        </div>
                        <dl className="mt-2 flex flex-wrap gap-2 text-xs text-ink-700">
                          <div className="rounded-full border border-cream-300 bg-white px-2.5 py-1">
                            <dt className="sr-only">Rate</dt>
                            <dd>{formatPhp(cateringRate)} per guest</dd>
                          </div>
                          <div className="rounded-full border border-cream-300 bg-white px-2.5 py-1">
                            <dt className="sr-only">Minimum</dt>
                            <dd>50 guests minimum</dd>
                          </div>
                          {grazingTableSelected ? (
                            <div className="rounded-full bg-gold-500 px-2.5 py-1 font-semibold text-burgundy-950">
                              <dt className="sr-only">Package upgrade</dt>
                              <dd>Grazing Table included</dd>
                            </div>
                          ) : null}
                        </dl>
                      </div>
                      {cateringDishes.length ? (
                        <ul className="divide-y divide-cream-300 px-4">
                          {cateringDishes.map((item) => (
                            <li
                              className="flex items-center justify-between gap-4 py-3"
                              key={item.service + item.id}
                            >
                              <div className="min-w-0">
                                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-ink-600">
                                  {item.category}
                                </p>
                                <p className="mt-0.5 font-semibold text-burgundy-900">
                                  {item.name}
                                </p>
                              </div>
                              <button
                                aria-label={`Remove ${item.name} from draft`}
                                className="min-h-11 shrink-0 px-2 text-sm underline underline-offset-4"
                                onClick={() => toggle(item)}
                                type="button"
                              >
                                Remove
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="px-4 py-4 text-sm leading-6 text-ink-700">
                          Choose one dish from every Catering category to complete this package.
                        </p>
                      )}
                    </section>
                  ) : null}

                  {foodTrayDishes.length ? (
                    <section
                      aria-labelledby="draft-food-trays-title"
                      className="overflow-hidden rounded-xl border border-cream-300 bg-white"
                    >
                      <div className="border-b border-cream-300 bg-cream-100 px-4 py-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3
                            className="font-display text-xl font-bold text-burgundy-900"
                            id="draft-food-trays-title"
                          >
                            Food Trays
                          </h3>
                          <span className="text-xs font-semibold text-ink-700">
                            {foodTrayDishes.length} selected
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-ink-700">
                          Minimum {FOOD_TRAY.minimumGuests} servings per tray · Price by quotation
                        </p>
                      </div>
                      <ul className="divide-y divide-cream-300 px-4">
                        {foodTrayDishes.map((item) => (
                          <li
                            className="flex items-center justify-between gap-4 py-3"
                            key={item.service + item.id}
                          >
                            <div className="min-w-0">
                              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-ink-600">
                                {item.category}
                              </p>
                              <p className="mt-0.5 font-semibold text-burgundy-900">
                                {item.name}
                              </p>
                            </div>
                            <button
                              aria-label={`Remove ${item.name} from draft`}
                              className="min-h-11 shrink-0 px-2 text-sm underline underline-offset-4"
                              onClick={() => toggle(item)}
                              type="button"
                            >
                              Remove
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}

                  {packedMeals.length ? (
                    <section
                      aria-labelledby="draft-packed-meals-title"
                      className="overflow-hidden rounded-xl border border-cream-300 bg-white"
                    >
                      <div className="border-b border-cream-300 bg-cream-100 px-4 py-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3
                            className="font-display text-xl font-bold text-burgundy-900"
                            id="draft-packed-meals-title"
                          >
                            Packed Meals
                          </h3>
                          <span className="text-xs font-semibold text-ink-700">
                            {packedMeals.length} selected
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-ink-700">
                          Quantities entered while choosing · Price by quotation
                        </p>
                      </div>
                      <ul className="divide-y divide-cream-300 px-4">
                        {packedMeals.map((item) => (
                          <li
                            className="flex items-start justify-between gap-4 py-3"
                            key={item.service + item.id}
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-ink-600">
                                {item.category}
                              </p>
                              <p className="mt-0.5 font-semibold text-burgundy-900">
                                {item.name}
                              </p>
                              <p className="mt-1 text-sm text-ink-700">
                                Quantity: {packedMealQuantities[`${item.service}:${item.id}`] || 'Not entered'}
                              </p>
                            </div>
                            <button
                              aria-label={`Remove ${item.name} from draft`}
                              className="min-h-11 shrink-0 px-2 text-sm underline underline-offset-4"
                              onClick={() => toggle(item)}
                              type="button"
                            >
                              Remove
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                </div>
                {!hasDraft ? (
                  <p className="my-6 text-ink-700">
                    Your draft is empty. Close this panel to browse the menu.
                  </p>
                ) : null}
                {showErrors && !cateringComplete ? (
                  <p className="mt-4 text-sm font-semibold text-red-700" role="alert">
                    Choose one dish from each Catering category.{' '}
                    {CATERING_CATEGORY_COUNT - cateringCount} remaining.
                  </p>
                ) : null}
                {showErrors && !packedMealQuantitiesComplete ? (
                  <p className="mt-4 text-sm font-semibold text-red-700" role="alert">
                    Close this review and add a quantity beside every selected Packed Meal.
                  </p>
                ) : null}
                <fieldset className="mt-5 grid gap-3 sm:grid-cols-2">
                  <legend className="mb-3 text-sm font-semibold text-burgundy-900">
                    Your details and event details
                  </legend>
                  <p className="-mt-1 text-xs text-ink-700 sm:col-span-2">
                    Contact details, date, location, and applicable quantities are required.
                  </p>
                  <label className="grid content-start gap-1.5 text-sm sm:col-span-2">
                    Full name
                    <input
                      aria-invalid={showErrors && !fullName.trim()}
                      autoComplete="name"
                      className="min-h-11 rounded-lg border border-cream-300 bg-white px-3"
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="Your full name"
                      required
                      type="text"
                      value={fullName}
                    />
                    {showErrors && !fullName.trim() ? (
                      <span className="text-xs text-red-700" role="alert">
                        Enter your full name.
                      </span>
                    ) : null}
                  </label>
                  <label className="grid content-start gap-1.5 text-sm">
                    Mobile number
                    <input
                      autoComplete="tel"
                      aria-describedby="mobile-number-hint mobile-number-error"
                      aria-invalid={showErrors && !validMobileNumber}
                      className="min-h-11 rounded-lg border border-cream-300 bg-white px-3"
                      inputMode="tel"
                      maxLength={11}
                      onChange={(event) => handleMobileNumberChange(event.target.value)}
                      pattern="09[0-9]{9}"
                      placeholder="09XXXXXXXXX"
                      required
                      type="tel"
                      value={mobileNumber}
                    />
                    <span className="text-xs text-ink-700" id="mobile-number-hint">
                      Use 11 digits, starting with 09.
                    </span>
                    {showErrors && !validMobileNumber ? (
                      <span className="text-xs text-red-700" id="mobile-number-error" role="alert">
                        {mobileNumber
                          ? 'Enter a valid 11-digit number starting with 09.'
                          : 'Enter your mobile number.'}
                      </span>
                    ) : null}
                  </label>
                  <label className="grid content-start gap-1.5 text-sm">
                    Date
                    <input
                      aria-invalid={showErrors && !date}
                      className="min-h-11 min-w-0 rounded-lg border border-cream-300 bg-white px-3"
                      onChange={(event) => setDate(event.target.value)}
                      required
                      type="date"
                      value={date}
                    />
                    {showErrors && !date ? (
                      <span className="text-xs text-red-700" role="alert">
                        Select the event date.
                      </span>
                    ) : null}
                  </label>
                  {needsSharedQuantity ? (
                    <label className="grid content-start gap-1.5 text-sm">
                      {hasCateringPackage
                        ? 'Number of guests'
                        : 'Servings per food tray'}
                      <input
                        aria-invalid={
                          showErrors &&
                          !(Number.isFinite(guestCount) &&
                            guestCount >= minimumQuantity)
                        }
                        className="min-h-11 rounded-lg border border-cream-300 bg-white px-3"
                        min={minimumQuantity}
                        onChange={(event) => setGuests(event.target.value)}
                        placeholder={`Minimum ${minimumQuantity}`}
                        required
                        type="number"
                        value={guests}
                      />
                      {showErrors &&
                      !(Number.isFinite(guestCount) &&
                        guestCount >= minimumQuantity) ? (
                        <span className="text-xs text-red-700" role="alert">
                          Enter at least {minimumQuantity}.
                        </span>
                      ) : null}
                    </label>
                  ) : null}
                  <label className="grid content-start gap-1.5 text-sm sm:col-span-2">
                    Exact venue location
                    <input
                      autoComplete="street-address"
                      aria-invalid={showErrors && !location.trim()}
                      className="min-h-11 rounded-lg border border-cream-300 bg-white px-3"
                      onChange={(event) => setLocation(event.target.value)}
                      placeholder="Venue name, street, barangay, city"
                      required
                      type="text"
                      value={location}
                    />
                    {showErrors && !location.trim() ? (
                      <span className="text-xs text-red-700" role="alert">
                        Enter the exact venue location.
                      </span>
                    ) : null}
                  </label>
                </fieldset>
                <label className="mt-5 grid gap-2 text-sm font-semibold">
                  Your inquiry
                  <textarea
                    className="h-64 rounded-lg border border-cream-300 bg-cream-100 p-4 text-sm font-normal leading-6"
                    readOnly
                    ref={textRef}
                    value={message}
                  />
                </label>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <button
                    className="min-h-11 rounded-lg bg-burgundy-900 px-5 py-3 font-semibold text-cream-50 disabled:opacity-40"
                    onClick={handleCopy}
                    type="button"
                  >
                    Copy inquiry
                  </button>
                  <ButtonLink
                    aria-disabled={!inquiryReady}
                    external
                    href={emailHref}
                    icon="email"
                    onClick={(event) => {
                      if (inquiryReady) return;
                      event.preventDefault();
                      revealErrors();
                    }}
                    variant="tertiary"
                  >
                    Email inquiry
                  </ButtonLink>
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
                    (showErrors && !cateringComplete
                      ? `Choose one dish from all ${CATERING_CATEGORY_COUNT} Catering categories before sending. ${CATERING_CATEGORY_COUNT - cateringCount} remaining.`
                      : showErrors && !detailsComplete
                        ? 'Complete the highlighted required fields before sending.'
                        : 'Email inquiry opens this message in your email app. You can also copy it for Facebook.')}
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </DraftContext.Provider>
  );
}
