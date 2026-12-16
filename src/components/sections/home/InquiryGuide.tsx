import { Link } from "react-router-dom";
import { ButtonLink } from "../../ui/ButtonLink";
import { Container } from "../../ui/Container";

export function InquiryGuide() {
  return (
    <section
      className="inquiry-guide"
      id="how-to-book"
      aria-labelledby="inquiry-guide-title"
    >
      <div className="booking-guide">
        <Container>
          <p className="eyebrow">How to book</p>
          <h2 className="editorial-heading" id="inquiry-guide-title">
            Plan your <em>event</em>
          </h2>
          <ol className="inquiry-steps">
            <li>
              <span aria-hidden="true">01</span>
              <h3>Share your plans</h3>
              <p>Tell us the occasion and guest count. Add a date and venue if you have them.</p>
            </li>
            <li>
              <span aria-hidden="true">02</span>
              <h3>Choose your menu</h3>
              <p>Pick your dishes. We’ll check availability and send a quote for your menu and setup.</p>
            </li>
            <li>
              <span aria-hidden="true">03</span>
              <h3>Reserve your date</h3>
              <p>Sign the catering contract and make the agreed down payment to secure your date.</p>
            </li>
          </ol>
          <div className="booking-links">
            <ButtonLink href="/about-contact#inquiry" variant="secondary">Start an inquiry</ButtonLink>
            <Link to="/about-contact#booking-process">Booking and payment details</Link>
          </div>
        </Container>
      </div>
      <Container>
        <div className="home-faq">
          <h3>Common questions</h3>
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
                Discuss substitutions, additional dishes, and special requests with the team.
              </p>
            </details>
            <details>
              <summary>Does an inquiry reserve my date?</summary>
              <p>
                No. Details are confirmed through a catering contract, and the
                down payment in your contract reserves the date. The remaining
                balance is due three days before the event.
              </p>
            </details>
          </div>
        </div>
      </Container>
    </section>
  );
}
