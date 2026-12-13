import { trackConversion } from "../analytics/analytics";
import { useId, useRef, useState } from "react";
import { FACEBOOK_URL, EMAIL_ADDRESS } from "../../data/business";
import { ButtonLink } from "../../components/ui/ButtonLink";
import { Select } from "../../components/ui/Select";
import { useInquiry, type InquiryDetails } from "./InquiryContext";
import {
  buildInquiry,
  inquiryEmailHref,
  manilaToday,
  validateInquiry,
} from "./inquiry";

export function InquiryForm() {
  const {
    items,
    toggle,
    grazingTableSelected,
    toggleGrazingTable,
    packedMealQuantities,
    details,
    setDetails,
  } = useInquiry();
  const prefix = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLPreElement>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [status, setStatus] = useState("");
  const [copiedMessage, setCopiedMessage] = useState<string>();
  const [copying, setCopying] = useState(false);
  const errors = validateInquiry(details);
  const message = buildInquiry(
    details,
    items,
    grazingTableSelected,
    packedMealQuantities,
  );
  const update = (key: keyof InquiryDetails, value: string) => {
    setDetails({ ...details, [key]: value });
    setStatus("");
  };
  const validate = () => {
    setShowErrors(true);
    if (!Object.keys(errors).length) return true;
    setStatus(
      "Please check the highlighted fields. Your other details have been kept.",
    );
    requestAnimationFrame(() =>
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus(),
    );
    return false;
  };
  const copy = async () => {
    if (!validate()) return;
    setStatus("");
    setCopiedMessage(undefined);
    setCopying(true);
    try {
      await navigator.clipboard.writeText(message);
      trackConversion("inquiry_details_copied");
      setCopiedMessage(message);
    } catch {
      setStatus(
        "Automatic copying is unavailable. Select and copy the event details below, then paste them into your message.",
      );
      requestAnimationFrame(() => {
        const preview = summaryRef.current;
        if (!preview) return;
        preview.focus();
        window.getSelection()?.selectAllChildren(preview);
      });
    } finally {
      setCopying(false);
    }
  };
  const fieldProps = (key: keyof InquiryDetails) => ({
    id: prefix + key,
    "aria-labelledby": prefix + key + "-label",
    "aria-invalid": showErrors && Boolean(errors[key]),
    "aria-describedby":
      showErrors && errors[key] ? prefix + key + "-error" : undefined,
  });
  const error = (key: keyof InquiryDetails) =>
    showErrors && errors[key] ? (
      <small className="field-error" id={prefix + key + "-error"}>
        {errors[key]}
      </small>
    ) : null;
  return (
    <form
      className="inquiry-form"
      ref={formRef}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void copy();
      }}
      aria-label="Event inquiry"
    >
      {items.length || grazingTableSelected ? (
        <div className="inquiry-context">
          <h3>Your saved preferences</h3>
          <ul>
            {items.map((item) => (
              <li key={item.service + item.id}>
                <span>
                  <strong>{item.name}</strong>
                  <br />
                  {item.service} · {item.category}
                  {packedMealQuantities[item.service + ":" + item.id]
                    ? " · " +
                      packedMealQuantities[item.service + ":" + item.id] +
                      " meals"
                    : ""}
                </span>
                <button
                  type="button"
                  onClick={() => { setStatus(""); toggle(item); }}
                  aria-label={"Remove " + item.name + " from inquiry"}
                >
                  Remove
                </button>
              </li>
            ))}
            {grazingTableSelected ? (
              <li>
                Catering + Grazing Table
                <button type="button" onClick={() => { setStatus(""); toggleGrazingTable(); }}>
                  Remove grazing table
                </button>
              </li>
            ) : null}
          </ul>
          <p className="inquiry-note">
            You can request a quote before choosing every dish.
          </p>
        </div>
      ) : null}
      <p className="inquiry-note">
        Only your name and one contact method are required. Leave any event
        details blank if you’re still planning.
      </p>
      {showErrors && Object.keys(errors).length ? (
        <p
          role="alert"
          className="inquiry-note"
          style={{ color: "var(--error)" }}
        >
          Please correct {Object.keys(errors).length} highlighted{" "}
          {Object.keys(errors).length === 1 ? "field" : "fields"} below.
        </p>
      ) : null}
      <div className="inquiry-fields">
        <label className="inquiry-field field-wide" htmlFor={prefix + "name"}>
          <span id={prefix + "name-label"}>Your name (required)</span>
          <input
            {...fieldProps("name")}
            autoComplete="name"
            placeholder="Enter your name"
            required
            maxLength={100}
            value={details.name}
            onChange={(e) => update("name", e.target.value)}
          />
          {error("name")}
        </label>
        <Select
          className="inquiry-select"
          label="Reply by"
          value={details.contactMethod}
          onChange={(value) => update("contactMethod", value)}
          options={[
            { value: "phone", label: "Phone / Viber" },
            { value: "email", label: "Email" },
          ]}
        />
        <label className="inquiry-field" htmlFor={prefix + "contact"}>
          <span id={prefix + "contact-label"}>
            {details.contactMethod === "phone"
              ? "Mobile number"
              : "Email address"}{" "}
            (required)
          </span>
          <input
            {...fieldProps("contact")}
            autoComplete={details.contactMethod === "phone" ? "tel" : "email"}
            type={details.contactMethod === "phone" ? "tel" : "email"}
            placeholder={
              details.contactMethod === "phone"
                ? "09XX XXX XXXX"
                : "you@example.com"
            }
            required
            maxLength={254}
            value={details.contact}
            onChange={(e) => update("contact", e.target.value)}
          />
          {error("contact")}
        </label>
        <label className="inquiry-field" htmlFor={prefix + "guests"}>
          <span id={prefix + "guests-label"}>Estimated guests (optional)</span>
          <input
            {...fieldProps("guests")}
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            placeholder="e.g. 50"
            value={details.guests}
            onChange={(e) => update("guests", e.target.value)}
          />
          {error("guests")}
        </label>
        <label className="inquiry-field" htmlFor={prefix + "date"}>
          <span id={prefix + "date-label"}>Event date (optional)</span>
          <input
            {...fieldProps("date")}
            type="date"
            min={manilaToday()}
            value={details.date}
            onChange={(e) => update("date", e.target.value)}
          />
          <small>Leave blank if your date is tentative.</small>
          {error("date")}
        </label>
      </div>
      <details className="inquiry-more">
        <summary>More event details (optional)</summary>
        <div className="inquiry-fields">
          <Select
            className="inquiry-select"
            label="Occasion (optional)"
            value={details.occasion}
            onChange={(value) => update("occasion", value)}
            options={[
              { value: "", label: "Still planning" },
              ...[
                "Wedding",
                "Birthday",
                "Debut",
                "Baptism / christening",
                "Graduation",
                "Corporate event",
                "Seminar",
                "Family gathering",
                "Other celebration",
              ].map((option) => ({ value: option, label: option })),
            ]}
          />
          <label className="inquiry-field">
            Venue / city (optional)
            <input
              autoComplete="address-level2"
              placeholder="e.g. Quezon City, venue to follow"
              maxLength={200}
              value={details.location}
              onChange={(e) => update("location", e.target.value)}
            />
          </label>
          <Select
            className="inquiry-select field-wide"
            label="Service you’re considering (optional)"
            value={details.offering}
            onChange={(value) => update("offering", value)}
            options={[
              { value: "", label: "Help me choose" },
              ...[
                "Full Catering",
                "Catering + Grazing Table",
                "Food Trays",
                "Packed Meals",
                "Event Extras",
              ].map((option) => ({ value: option, label: option })),
            ]}
          />
          <label className="inquiry-field field-wide">
            Anything else? (optional)
            <textarea
              maxLength={2000}
              placeholder="Share any menu preferences or event requirements."
              value={details.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </label>
        </div>
      </details>
      <p className="mt-5 text-sm">Copy your details, then paste and send them in a Facebook message to Yhan’s. You can also send them by email.</p>
      <div className="inquiry-actions">
        <button className="inquiry-submit" type="submit" disabled={copying}>
          {copying ? "Copying…" : "Copy Event Details"}
        </button>
        <ButtonLink
          href={FACEBOOK_URL}
          external
          variant="tertiary"
          onClick={() =>
            setStatus(
              copiedMessage === message ? "Paste the details into your Facebook message." : "Copy your latest details before pasting them into Facebook.",
            )
          }
        >
          Open Facebook
        </ButtonLink>
        <ButtonLink
          variant="tertiary"
          href={inquiryEmailHref(message)}
          onClick={(event) => {
            if (!validate()) {
              event.preventDefault();
              return;
            }
            setStatus(
              "Your email app will open a draft addressed to " +
                EMAIL_ADDRESS +
                ". Review it and send it there; opening the app does not send your inquiry.",
            );
          }}
        >
          Open Email Draft
        </ButtonLink>
      </div>
      <p className="inquiry-status" role="status">
        {status || (copiedMessage === message
          ? "Event details copied. Paste them into your message. Nothing has been sent yet."
          : copiedMessage ? "Your details changed. Copy them again before sending."
          : "This form prepares your message. It does not submit an inquiry or reserve a date. Personal details stay in memory for this visit and clear on refresh.")}
      </p>
      <div className="mt-5">
        <p className="text-sm font-semibold" id={prefix + "preview-label"}>Preview event details</p>
        <pre
          ref={summaryRef}
          className="inquiry-summary"
          role="region"
          aria-labelledby={prefix + "preview-label"}
          tabIndex={-1}
        >{message}</pre>
      </div>
    </form>
  );
}
