import { useEffect, useRef, useState, type ReactNode } from "react";
import { trackConversion } from "../../../features/analytics/analytics";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import {
  InquiryProvider,
  useInquiry,
  type DraftDish,
} from "../../../features/inquiry/InquiryContext";
import { InquiryForm } from "../../../features/inquiry/InquiryForm";
import { MENU_CATEGORIES } from "../../../data/packages";
import { Icon } from "../../ui/Icon";
export type { DraftDish } from "../../../features/inquiry/InquiryContext";
export const CATERING_CATEGORY_COUNT = MENU_CATEGORIES.length;
export const useMenuDraft = useInquiry;

export function SaveDish({ dish }: { dish: DraftDish }) {
  const { items, toggle, preferencesReady } = useInquiry();
  const selected = items.some(
    (item) => item.id === dish.id && item.service === dish.service,
  );
  const previous = !selected && dish.service === "Catering"
    ? items.find(item => item.service === dish.service && item.category.trim().toLowerCase() === dish.category.trim().toLowerCase())
    : undefined;
  return (
    <button
      aria-label={previous ? `Replace ${previous.name} with ${dish.name}` : (selected ? "Remove " : "Save ") + dish.name}
      aria-pressed={selected}
      disabled={!preferencesReady}
      className={
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-3 transition-colors text-sm font-semibold " +
        (selected
          ? "border-burgundy-900 bg-burgundy-900 text-cream-50"
          : "border-ink-500 bg-cream-50 text-burgundy-900 hover:border-burgundy-900")
      }
      onClick={() => {
        toggle(dish);
        if (!selected) trackConversion("menu_item_saved");
      }}
      type="button"
    >
      <Icon name={selected ? "check" : "plus"} size={15} />
      {selected ? "Saved" : previous ? "Replace" : "Save"}
    </button>
  );
}
function DraftReview() {
  const { items, grazingTableSelected } = useInquiry();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const reviewRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasDraft = items.length > 0 || grazingTableSelected;
  const showBar = hasDraft && pathname === "/packages";
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--draft-bar-height",
      showBar ? "96px" : "0px",
    );
    return () => {
      document.documentElement.style.removeProperty("--draft-bar-height");
    };
  }, [showBar]);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const root = document.getElementById("root");
    if (root) root.inert = true;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const controls = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          "button:not(:disabled),a[href],input,select,textarea,summary",
        ) ?? [],
      ).filter((el) => el.getClientRects().length);
      const first = controls[0],
        last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (root) root.inert = false;
      document.removeEventListener("keydown", onKey);
      requestAnimationFrame(() => (reviewRef.current ?? previous)?.focus());
    };
  }, [open]);
  return (
    <>
      {showBar && !open ? (
        <div className="draft-bar">
          <div className="draft-bar-inner">
            <p aria-live="polite">
              <strong>
                {items.length
                  ? items.length +
                    (items.length === 1 ? " choice saved" : " choices saved")
                  : "Grazing table selected"}
              </strong>
              <span className="draft-help">Edit your choices or ask for a quote.</span>
            </p>
            <button
              className="inquiry-submit"
              ref={reviewRef}
              onClick={() => {
                setOpen(true);
                trackConversion("menu_review_open");
              }}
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
              className="draft-dialog-backdrop"
              onClick={(event) => {
                if (event.target === event.currentTarget) setOpen(false);
              }}
            >
              <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="draft-title"
                className="draft-dialog"
              >
                <div className="draft-dialog-header">
                  <div>
                    <h2 id="draft-title">Your menu inquiry</h2>
                  </div>
                  <button
                    type="button"
                    aria-label="Close menu draft"
                    ref={closeRef}
                    onClick={() => setOpen(false)}
                  >
                    <Icon name="close" className="mx-auto" />
                  </button>
                </div>
                <InquiryForm />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
export function MenuDraftProvider({ children }: { children: ReactNode }) {
  return (
    <InquiryProvider>
      {children}
      <DraftReview />
    </InquiryProvider>
  );
}
