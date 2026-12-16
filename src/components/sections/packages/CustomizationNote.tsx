import { CUSTOMIZATION_NOTE } from '../../../data/services';
import { FACEBOOK_CTA } from '../../../data/navigation';
import { ButtonLink } from '../../ui/ButtonLink';

export function CustomizationNote() {
  return (
    <section className="menu-inquiry" aria-labelledby="customization-note-title" id="customization-note">
      <div>
        <h2 id="customization-note-title">Make it <em>yours</em></h2>
        <p>{CUSTOMIZATION_NOTE}</p>
      </div>
      <ButtonLink external href={FACEBOOK_CTA.href} icon="facebook" variant="secondary">
        Discuss Your Menu with Yhan’s
      </ButtonLink>
    </section>
  );
}
