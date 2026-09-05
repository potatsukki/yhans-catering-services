import { EMAIL_ADDRESS } from "../../data/business";
import {
  REGULAR_PRICE_PER_GUEST_PHP,
  GRAZING_TABLE_OFFER,
} from "../../data/packages";
import { formatPhp } from "../../components/ui/Price";
import type { DraftDish, InquiryDetails } from "./InquiryContext";

export function manilaToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
export function validateInquiry(
  details: InquiryDetails,
  today = manilaToday(),
): Partial<Record<keyof InquiryDetails, string>> {
  const errors: Partial<Record<keyof InquiryDetails, string>> = {};
  if (!details.name.trim())
    errors.name = "Enter your name so we know who to reply to.";
  const contact = details.contact.trim();
  if (
    details.contactMethod === "email"
      ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
      : !/^(09\d{9}|\+639\d{9})$/.test(contact.replace(/[\s()-]/g, ""))
  )
    errors.contact =
      details.contactMethod === "email"
        ? "Enter a valid email address."
        : "Enter a mobile number starting with 09 or +639.";
  if (
    details.guests &&
    (!/^\d+$/.test(details.guests) ||
      !Number.isSafeInteger(Number(details.guests)) ||
      Number(details.guests) < 1)
  )
    errors.guests = "Enter a whole number of at least 1, or leave this blank.";
  if (
    details.date &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(details.date) ||
      details.date < today ||
      Number.isNaN(Date.parse(details.date)) ||
      new Date(details.date).toISOString().slice(0, 10) !== details.date)
  )
    errors.date =
      "Choose today or a future date, or leave this blank if tentative.";
  return errors;
}
export function buildInquiry(
  details: InquiryDetails,
  items: DraftDish[],
  grazing: boolean,
  quantities: Record<string, string>,
): string {
  const hasCatering =
    grazing ||
    items.some((item) => item.service === "Catering") ||
    ["Full Catering", "Catering + Grazing Table"].includes(details.offering);
  const withGrazing =
    grazing || details.offering === "Catering + Grazing Table";
  const rate = withGrazing
    ? GRAZING_TABLE_OFFER.pricePerGuestPhp
    : REGULAR_PRICE_PER_GUEST_PHP;
  const guests = Number(details.guests);
  return [
    "Hi Yhan’s! I’d like to discuss my event and request a quotation.",
    "",
    `Name: ${details.name.trim()}`,
    `${details.contactMethod === "phone" ? "Mobile" : "Email"}: ${details.contact.trim()}`,
    `Occasion: ${details.occasion || "To be discussed"}`,
    `Event date: ${details.date || "Tentative / not decided"}`,
    `Estimated guests: ${details.guests || "To be discussed"}`,
    `Venue / city: ${details.location.trim() || "To be decided"}`,
    `Service: ${details.offering || "Please help me choose"}`,
    "",
    ...(items.length
      ? [
          "SAVED MENU PREFERENCES",
          ...items.map(
            (item) =>
              `• ${item.service} / ${item.category}: ${item.name}${quantities[item.service + ":" + item.id] ? " — " + quantities[item.service + ":" + item.id] + " meals" : ""}`,
          ),
          "These are initial preferences; please help me finalize the menu.",
          "",
        ]
      : []),
    ...(withGrazing ? ["Regular Catering + Grazing Table requested.", ""] : []),
    ...(hasCatering
      ? [
          `Published catering rate: ${formatPhp(rate)} per guest.`,
          ...(Number.isInteger(guests) && guests >= 50 && guests <= 600
            ? [
                `Base catering estimate: ${formatPhp(guests * rate)} (${guests} × ${formatPhp(rate)}).`,
              ]
            : []),
          "Final quotation, travel, substitutions, and other arrangements are confirmed directly.",
          "",
        ]
      : []),
    ...(details.notes.trim() ? [`Notes: ${details.notes.trim()}`, ""] : []),
    "Please confirm availability and the next steps. This is an inquiry, not a confirmed booking.",
  ].join("\n");
}
export function inquiryEmailHref(message: string): string {
  return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Event inquiry from Yhan’s website")}&body=${encodeURIComponent(message)}`;
}
