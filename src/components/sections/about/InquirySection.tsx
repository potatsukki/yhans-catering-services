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
          <p className="eyebrow">A good place to start</p>
          <h2 className="editorial-heading" id="inquiry-title">
            Tell us about <em>your gathering.</em>
          </h2>
          <p className="section-description">
            Bring your ideas, your questions, and your appetite. We’ll discuss
            the menu and arrangements with you.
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
