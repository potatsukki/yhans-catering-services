import { GALLERY } from "../../../data/gallery";
import { FACEBOOK_CTA } from "../../../data/navigation";
import { GRAZING_TABLE_OFFER as offer } from "../../../data/packages";
import { ButtonLink } from "../../ui/ButtonLink";
import { Container } from "../../ui/Container";
import { Price, formatPhp } from "../../ui/Price";
import { SectionHeading } from "../../ui/SectionHeading";
import { ZoomableImage } from "../../ui/ZoomableImage";
import { Icon } from "../../ui/Icon";
import { useMenuDraft } from "./MenuDraft";

const groups = [
  { title: "Savory bites", indices: [1, 2, 4, 5, 12, 18, 20, 21] },
  {
    title: "Cheese, fruit & accompaniments",
    indices: [7, 8, 9, 10, 11, 15, 16],
  },
  { title: "Something sweet", indices: [0, 3, 6, 13, 14, 17, 19] },
];

export function GrazingTableSection() {
  const { grazingTableSelected, toggleGrazingTable } = useMenuDraft();
  return (
    <section
      aria-labelledby="grazing-table-title"
      className="bg-cream-50 py-10 sm:py-14"
      id="grazing-table"
    >
      <Container>
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-cream-200">
            <ZoomableImage asset={GALLERY[offer.imageKey]} className="h-full" />
          </div>
          <div>
            <SectionHeading
              align="left"
              id="grazing-table-title"
              title={offer.title}
              description={offer.description}
            />
            <div className="mt-5 border-y border-cream-300 py-4">
              <p className="mb-2 text-sm font-semibold text-burgundy-900">
                Regular catering + grazing table
              </p>
              <Price amount={offer.pricePerGuestPhp} suffix="per guest" />
              <p className="mt-2 text-sm leading-6 text-ink-700">
                Combined package price. For 50 guests:{" "}
                {formatPhp(offer.pricePerGuestPhp * 50)}.
              </p>
              <p className="mt-2 font-semibold text-burgundy-900">
                Minimum {offer.minimumGuests} guests
              </p>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-700">
              {offer.setupNote}. {offer.totalNote}.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button
                aria-pressed={grazingTableSelected}
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                  grazingTableSelected
                    ? "bg-burgundy-900 text-cream-50"
                    : "bg-gold-500 text-burgundy-950 hover:bg-gold-400"
                }`}
                onClick={toggleGrazingTable}
                type="button"
              >
                <Icon
                  name={grazingTableSelected ? "check" : "plus"}
                  size={18}
                />
                {grazingTableSelected
                  ? "Grazing Table selected"
                  : "Select Catering + Grazing Table"}
              </button>
              <ButtonLink
                external
                href={FACEBOOK_CTA.href}
                icon="arrowRight"
                variant="tertiary"
              >
                Ask a question
              </ButtonLink>
            </div>
            {grazingTableSelected ? (
              <p
                className="mt-3 text-sm font-semibold text-burgundy-900"
                role="status"
              >
                Your Catering rate is now {formatPhp(offer.pricePerGuestPhp)} per guest.
              </p>
            ) : null}
          </div>
        </div>
        <h3 className="mt-10 font-display text-3xl font-bold text-burgundy-900">
          Grazing Table Inclusions
        </h3>
        <div
          className="mt-5 grid gap-7 md:grid-cols-3"
          data-testid="grazing-table-inclusions"
        >
          {groups.map((group) => (
            <div key={group.title}>
              <h4 className="border-b border-cream-300 pb-3 text-sm font-bold text-burgundy-900">
                {group.title}
              </h4>
              <ul className="mt-3 space-y-2">
                {group.indices.map((index) => (
                  <li
                    className="text-sm leading-6 text-ink-700"
                    key={offer.inclusions[index]}
                  >
                    {offer.inclusions[index]}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
