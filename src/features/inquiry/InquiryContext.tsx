import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type DraftDish = {
  id: string;
  name: string;
  category: string;
  service: "Catering" | "Food Trays" | "Packed Meals";
};
export type InquiryDetails = {
  name: string;
  contact: string;
  contactMethod: "phone" | "email";
  occasion: string;
  guests: string;
  date: string;
  location: string;
  offering: string;
  notes: string;
};
export const EMPTY_DETAILS: InquiryDetails = {
  name: "",
  contact: "",
  contactMethod: "phone",
  occasion: "",
  guests: "",
  date: "",
  location: "",
  offering: "",
  notes: "",
};
export type CatalogFilter = { query: string; categoryId: string };
const EMPTY_FILTERS: Record<"Catering" | "Food Trays", CatalogFilter> = {
  Catering: { query: "", categoryId: "all" },
  "Food Trays": { query: "", categoryId: "all" },
};
const STORAGE_KEY = "yhans-menu-draft-v1";
function readDraft(): DraftDish[] {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    if (!Array.isArray(value)) return [];
    return value
      .filter(
        (dish): dish is DraftDish =>
          dish &&
          typeof dish.id === "string" &&
          typeof dish.name === "string" &&
          typeof dish.category === "string" &&
          ["Catering", "Food Trays", "Packed Meals"].includes(dish.service),
      )
      .slice(0, 100)
      .reduce<DraftDish[]>(
        (items, dish) => [
          ...items.filter((item) =>
            dish.service === "Catering"
              ? item.service !== "Catering" ||
                item.category.trim().toLowerCase() !==
                  dish.category.trim().toLowerCase()
              : item.service !== dish.service || item.id !== dish.id,
          ),
          dish,
        ],
        [],
      );
  } catch {
    return [];
  }
}
function readGrazing(): boolean {
  try {
    return localStorage.getItem("yhans-grazing-table-selected-v1") === "true";
  } catch {
    return false;
  }
}
function readQuantities(): Record<string, string> {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem("yhans-packed-meal-quantities-v1") ?? "{}",
    );
    return value && typeof value === "object" && !Array.isArray(value)
      ? Object.fromEntries(
          Object.entries(value)
            .filter(
              ([key, quantity]) =>
                key.startsWith("Packed Meals:") &&
                typeof quantity === "string" &&
                /^\d*$/.test(quantity),
            )
            .slice(0, 100),
        )
      : {};
  } catch {
    return {};
  }
}
type ContextValue = {
  preferencesReady: boolean;
  items: DraftDish[];
  toggle: (dish: DraftDish) => void;
  packedMealQuantities: Record<string, string>;
  setPackedMealQuantity: (dish: DraftDish, quantity: string) => void;
  grazingTableSelected: boolean;
  toggleGrazingTable: () => void;
  details: InquiryDetails;
  setDetails: (details: InquiryDetails) => void;
  catalogFilters: typeof EMPTY_FILTERS;
  setCatalogFilter: (
    service: "Catering" | "Food Trays",
    filter: CatalogFilter,
  ) => void;
};
const InquiryContext = createContext<ContextValue | null>(null);
export function useInquiry() {
  return (
    useContext(InquiryContext) ?? {
      preferencesReady: true,
      items: [],
      toggle: () => {},
      packedMealQuantities: {},
      setPackedMealQuantity: () => {},
      grazingTableSelected: false,
      toggleGrazingTable: () => {},
      details: EMPTY_DETAILS,
      setDetails: () => {},
      catalogFilters: EMPTY_FILTERS,
      setCatalogFilter: () => {},
    }
  );
}
export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<DraftDish[]>([]);
  const [grazingTableSelected, setGrazing] = useState(false);
  const [packedMealQuantities, setQuantities] = useState<
    Record<string, string>
  >({});
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [details, setDetails] = useState<InquiryDetails>(EMPTY_DETAILS);
  // Browsing state survives tab and route changes, but is never persisted.
  const [catalogFilters, setCatalogFilters] = useState(EMPTY_FILTERS);
  useEffect(() => {
    setItems(readDraft());
    setGrazing(readGrazing());
    setQuantities(readQuantities());
    setPreferencesReady(true);
    // Retire earlier personal-data persistence. Only dish preferences are saved.
    try {
      localStorage.removeItem("yhans-menu-inquiry-details-v1");
      localStorage.removeItem("yhans-menu-draft-panel-open-v1");
    } catch {
      /* Storage is optional. */
    }
  }, []);
  useEffect(() => {
    if (!preferencesReady) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      localStorage.setItem(
        "yhans-grazing-table-selected-v1",
        String(grazingTableSelected),
      );
    } catch {
      /* In-memory browsing remains available. */
    }
  }, [items, grazingTableSelected, preferencesReady]);
  useEffect(() => {
    if (!preferencesReady) return;
    try {
      localStorage.setItem(
        "yhans-packed-meal-quantities-v1",
        JSON.stringify(packedMealQuantities),
      );
    } catch {
      /* Optional preferences only. */
    }
  }, [packedMealQuantities, preferencesReady]);
  const toggle = (dish: DraftDish) =>
    setItems((current) => {
      if (
        current.some(
          (item) => item.id === dish.id && item.service === dish.service,
        )
      )
        return current.filter(
          (item) => !(item.id === dish.id && item.service === dish.service),
        );
      const others =
        dish.service === "Catering"
          ? current.filter(
              (item) =>
                item.service !== "Catering" ||
                item.category.trim().toLowerCase() !== dish.category.trim().toLowerCase(),
            )
          : current;
      return [...others, dish];
    });
  return (
    <InquiryContext.Provider
      value={{
        preferencesReady,
        items,
        toggle,
        details,
        setDetails,
        packedMealQuantities,
        grazingTableSelected,
        catalogFilters,
        setCatalogFilter: (service, filter) =>
          setCatalogFilters((current) => ({ ...current, [service]: filter })),
        toggleGrazingTable: () => setGrazing((value) => !value),
        setPackedMealQuantity: (dish, quantity) =>
          setQuantities((current) => ({
            ...current,
            [dish.service + ":" + dish.id]: quantity.replace(/\D/g, ""),
          })),
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}
