import { GALLERY } from "../../../data/gallery";
import { FACEBOOK_CTA } from "../../../data/navigation";
import { GRAZING_TABLE_OFFER as offer } from "../../../data/packages";
import { ButtonLink } from "../../ui/ButtonLink";
import { Container } from "../../ui/Container";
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
        <div className="grazing-feature">
          <div className="grazing-photo">
            <ZoomableImage asset={GALLERY[offer.imageKey]} className="h-full" />
          </div>
          <div className="grazing-copy">
            <h2 id="grazing-table-title">{offer.title}</h2>
            <div className="grazing-facts">
              <span><Icon name="users" size={18} />Minimum {offer.minimumGuests} guests</span>
              <span><Icon name="utensils" size={18} />{offer.inclusions.length} items</span>
            </div>
            <p>{offer.description}</p>
            <p>{offer.setupNote}.</p>
            <div className="grazing-actions">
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
                Catering and grazing table added to your inquiry.
              </p>
            ) : null}
          </div>
        </div>
        <h3 className="mt-10 font-display text-3xl font-bold text-burgundy-900">
          Grazing Table Inclusions
        </h3>
        <div
          className="grazing-groups"
          data-testid="grazing-table-inclusions"
        >
          {groups.map((group) => (
            <details key={group.title} open={group === groups[0]}>
              <summary>
                {group.title}
                <Icon name="chevronDown" size={18} />
              </summary>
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
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
