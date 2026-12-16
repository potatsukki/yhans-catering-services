import type { ServiceOffering } from '../types/content';

export const SERVICE_OFFERINGS = [
  {
    id: 'full-catering',
    name: 'Full Catering',
    description: 'Buffet setup, tables, chairs, and service staff.',
    imageKey: 'fullCatering',
  },
  {
    id: 'grazing-tables',
    name: 'Grazing Tables',
    description: 'Sweet and savory bites on a styled table.',
    imageKey: 'grazingTable',
  },
  {
    id: 'food-trays',
    name: 'Food Trays',
    description: 'Sharing trays for parties and office lunches.',
    imageKey: 'foodTrays',
  },
  {
    id: 'packed-meals',
    name: 'Packed Meals',
    description: 'Individual meal boxes for groups and meetings.',
    imageKey: 'packedMeals',
  },
] as const satisfies readonly ServiceOffering[];

export const ADDITIONAL_EVENT_SERVICES = [
  {
    id: 'event-styling',
    name: 'Event Styling',
    description: 'Event styling may be arranged through trusted partners.',
    arrangedThroughPartners: true,
  },
  {
    id: 'venue-decoration',
    name: 'Venue Decoration and Backdrop',
    description: 'Venue decoration and backdrop services may be arranged through trusted partners.',
    arrangedThroughPartners: true,
  },
  {
    id: 'sound-system',
    name: 'Sound System',
    description: 'Sound system services may be arranged through trusted partners.',
    arrangedThroughPartners: true,
  },
  {
    id: 'event-host',
    name: 'Event Host',
    description: 'Event host services may be arranged through trusted partners.',
    arrangedThroughPartners: true,
  },
  {
    id: 'photo-video',
    name: 'Photographer / Videographer',
    description: 'Photographer and videographer services may be arranged through trusted partners.',
    arrangedThroughPartners: true,
  },
] as const satisfies readonly ServiceOffering[];

export const ADDITIONAL_SERVICES_NOTE =
  'These services can be arranged through trusted partners. We’ll confirm availability and what’s included for your event.';

export const CUSTOMIZATION_NOTE =
  'Swap dishes within the same food category. Ask us about premium substitutions, extra dishes, or special requests.';
