import { TESTIMONIALS } from "../../../data/testimonials";
import { Container } from "../../ui/Container";

export function TestimonialsSection() {
  return (
    <section
      className="editorial-section testimonials-section"
      aria-labelledby="testimonials-title"
      data-testid="testimonials-section"
    >
      <Container>
        <p className="eyebrow">In our customers’ words</p>
        <h2 className="editorial-heading" id="testimonials-title">
          Good company. <em>Happy memories.</em>
        </h2>
        <div className="testimonial-grid" data-testid="testimonials-scroller">
          {TESTIMONIALS.map((testimonial) => (
            <figure key={testimonial.id}>
              <blockquote>“{testimonial.message}”</blockquote>
              <figcaption>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.eventType}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
