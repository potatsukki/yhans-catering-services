import { useState } from "react";
import { TESTIMONIALS } from "../../../data/testimonials";
import { Container } from "../../ui/Container";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const count = TESTIMONIALS.length;
  const move = (step: number) => setActive(index => (index + step + count) % count);

  return (
    <section id="testimonials" className="testimonials-section" aria-labelledby="testimonials-title" data-testid="testimonials-section">
      <Container>
        <div className="testimonial-layout">
          <div>
            <h2 className="editorial-heading" id="testimonials-title">
              Kind <em>words</em>
            </h2>
            <p className="testimonial-subtitle">From our customers</p>
          </div>
          <div className="testimonial-quotes" data-testid="testimonials-scroller" aria-live="polite" aria-atomic="true">
            {TESTIMONIALS.map(({ id, name, message, eventType }, index) => (
              <figure key={id} hidden={index !== active}>
                <blockquote>“{message}”</blockquote>
                <figcaption>
                  <strong>{name}</strong>
                  <span>{eventType}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="testimonial-controls">
            <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}>←</button>
            <span>{active + 1} of {count}</span>
            <button type="button" aria-label="Next testimonial" onClick={() => move(1)}>→</button>
          </div>
        </div>
      </Container>
    </section>
  );
}
