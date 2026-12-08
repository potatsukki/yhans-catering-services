import { Container } from "../../ui/Container";
import { InquiryForm } from "../../../features/inquiry/InquiryForm";

export function InquirySection() {
  return (
    <section
      id="inquiry"
      className="inquiry-section"
      aria-labelledby="inquiry-title"
    >
      <Container className="inquiry-layout">
        <div>
          <h2 className="editorial-heading" id="inquiry-title">
            Prepare an <em>event inquiry.</em>
          </h2>
          <p className="section-description">
            Start with your contact details. You can add the date, guest count, and venue as you decide them.
          </p>
          <p className="inquiry-note">
            Prefer a conversation? Use the phone, Viber, email, or Facebook
            details above.
          </p>
        </div>
        <InquiryForm />
      </Container>
    </section>
  );
}
