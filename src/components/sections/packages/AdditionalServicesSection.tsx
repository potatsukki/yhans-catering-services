import {
  ADDITIONAL_EVENT_SERVICES,
  ADDITIONAL_SERVICES_NOTE,
} from '../../../data/services';
import { GALLERY } from '../../../data/gallery';
import { FACEBOOK_CTA } from '../../../data/navigation';
import { Container } from '../../ui/Container';
import { ButtonLink } from '../../ui/ButtonLink';
import { Icon } from '../../ui/Icon';
import { ZoomableImage } from '../../ui/ZoomableImage';

const extras = {
  'event-styling': { icon: 'sparkle', detail: 'Share your theme, colors, and ideas for the tables.' },
  'venue-decoration': { icon: 'presentation', detail: 'Plan a backdrop for the stage or photo area.' },
  'sound-system': { icon: 'music', detail: 'Discuss music and microphones for your venue.' },
  'event-host': { icon: 'message', detail: 'Talk through introductions, games, and the program.' },
  'photo-video': { icon: 'camera', detail: 'Choose the moments you want captured.' },
} as const;

export function AdditionalServicesSection() {
  return (
    <section aria-labelledby="additional-services-title" id="additional-services">
      <Container>
        <div className="extras-layout">
          <div>
            <h2 id="additional-services-title">Additional Event Services</h2>
            <p>{ADDITIONAL_SERVICES_NOTE}</p>
            <ul data-testid="additional-services-grid">
              {ADDITIONAL_EVENT_SERVICES.map(({ id, name }) => {
                const { icon, detail } = extras[id];
                return (
                  <li key={id}>
                    <span className="extra-icon">
                      {icon === 'music' || icon === 'camera' ? (
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                          <path d={icon === 'music' ? 'M9 17V6l11-3v12M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0' : 'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'} />
                        </svg>
                      ) : <Icon name={icon} size={22} />}
                    </span>
                    <div><h3>{name}</h3><p>{detail}</p></div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="extras-photo">
            <ZoomableImage asset={GALLERY.sampleReception} className="h-full" sizes="(max-width: 767px) 100vw, 45vw" />
          </div>
        </div>
        <div className="menu-inquiry">
          <div>
            <h3>Plan the <em>details</em></h3>
            <p>Send your date, venue, and preferred extras so we can check availability.</p>
          </div>
          <ButtonLink external href={FACEBOOK_CTA.href} icon="facebook" variant="secondary">Discuss Event Extras</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
