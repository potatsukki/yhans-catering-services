import { Link } from "react-router-dom";
import { Container } from "../../ui/Container";

export function InquiryGuide() {
  return (
    <section
      className="editorial-section inquiry-guide"
      aria-labelledby="inquiry-guide-title"
    >
      <Container>
        <div className="section-topline">
          <div>
            <p className="eyebrow">Let’s start with your plans</p>
            <h2 className="editorial-heading" id="inquiry-guide-title">
              From an idea <em>to an occasion.</em>
            </h2>
          </div>
          <p className="section-description">
            You don’t need every detail figured out to begin a conversation.
          </p>
        </div>
        <ol className="inquiry-steps">
          <li>
            <span>01</span>
            <h3>Tell us about it</h3>
            <p>
              Share your occasion, a guest estimate, and your date and location
              if you know them.
            </p>
          </li>
          <li>
            <span>02</span>
            <h3>Find your menu</h3>
            <p>
              Explore the dishes and discuss your choices, setup, availability,
              and quotation with Yhan’s.
            </p>
          </li>
          <li>
            <span>03</span>
            <h3>Make it official</h3>
            <p>
              Confirm the arrangements through a catering contract.{" "}
              <Link to="/about-contact#booking-process">
                See booking and payment details.
              </Link>
            </p>
          </li>
        </ol>
        <div className="home-faq">
          <h3>A few helpful details</h3>
          <div>
            <details>
              <summary>Where do you cater?</summary>
              <p>
                Quezon City, Caloocan, Manila, and nearby Metro Manila areas.
                Farther locations may be accommodated; travel and event
                arrangements are discussed directly.
              </p>
            </details>
            <details>
              <summary>Can I change dishes in a menu?</summary>
              <p>
                Selected dishes may be replaced within the same food category.
                Premium substitutions, additional dishes, and special requests
                may have additional charges.
              </p>
            </details>
            <details>
              <summary>Does an inquiry reserve my date?</summary>
              <p>
                No. Details are confirmed through a catering contract, and a 70%
                down payment is required to reserve the date. The remaining
                balance is due three days before the event.
              </p>
            </details>
          </div>
        </div>
      </Container>
    </section>
  );
}
