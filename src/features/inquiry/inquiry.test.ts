import { describe, expect, it } from "vitest";
import { EMPTY_DETAILS } from "./InquiryContext";
import {
  buildInquiry,
  inquiryEmailHref,
  manilaToday,
  validateInquiry,
} from "./inquiry";

describe("inquiry handoff rules", () => {
  const valid = {
    ...EMPTY_DETAILS,
    name: "Test Guest",
    contact: "0917 123 4567",
  };
  it("allows an uncertain date, venue, guests, and an incomplete menu", () => {
    expect(validateInquiry(valid, "2026-09-05")).toEqual({});
    const summary = buildInquiry(
      valid,
      [
        {
          id: "beef",
          name: "Beef Caldereta",
          category: "Beef",
          service: "Catering",
        },
      ],
      false,
      {},
    );
    expect(summary).toContain("Beef Caldereta");
    expect(summary).toContain("Tentative / not decided");
    expect(summary).toContain("Venue / city: To be decided");
    expect(summary).not.toContain("Base catering estimate");
  });
  it("validates positive whole quantities and real future dates without losing details", () => {
    for (const guests of ["0", "-1", "1.5", "1e3"])
      expect(validateInquiry({ ...valid, guests }).guests).toBeTruthy();
    for (const date of ["2026-09-04", "2027-02-30", "bad"])
      expect(
        validateInquiry({ ...valid, date }, "2026-09-05").date,
      ).toBeTruthy();
    expect(
      validateInquiry({ ...valid, date: "2026-09-05" }, "2026-09-05").date,
    ).toBeUndefined();
    expect(valid.name).toBe("Test Guest");
  });
  it("uses Manila calendar dates even when UTC is on the previous day", () => {
    expect(manilaToday(new Date("2026-09-04T17:00:00Z"))).toBe("2026-09-05");
  });
  it("accepts one valid contact method and prepares a combined inquiry without prices", () => {
    expect(
      validateInquiry({
        ...valid,
        contactMethod: "email",
        contact: "test@example.com",
      }),
    ).toEqual({});
    expect(validateInquiry({ ...valid, contact: "+639171234567" })).toEqual({});
    expect(validateInquiry({ ...valid, contact: "123" }).contact).toBeTruthy();
    const message = buildInquiry({ ...valid, guests: "50" }, [], true, {});
    expect(message).toContain("Regular Catering + Grazing Table requested.");
    expect(message).not.toMatch(/₱|Published catering rate|Base catering estimate/);
    const href = inquiryEmailHref(message);
    expect(href).toMatch(/^mailto:marianne03natanawan@gmail.com\?/);
    expect(new URLSearchParams(href.split("?")[1]).get("body")).toBe(message);
  });
});
