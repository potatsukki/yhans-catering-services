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
          <p className="eyebrow">Event inquiry</p>
          <h2 className="editorial-heading" id="inquiry-title">
            Tell us about <em>your event</em>
          </h2>
          <p className="section-description">Prepare a message to copy or send by email. You can review it first.</p>
        </div>
        <InquiryForm />
      </Container>
    </section>
  );
}
