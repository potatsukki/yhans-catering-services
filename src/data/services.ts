import type { ServiceOffering } from '../types/content';

export const SERVICE_OFFERINGS = [
  {
    id: 'full-catering',
    name: 'Full Catering',
    description: 'Full-service catering with buffet setup, tables, chairs, and waiters and waitresses.',
    imageKey: 'fullCatering',
  },
  {
    id: 'grazing-tables',
    name: 'Grazing Tables',
    description: 'Full-service catering with a styled grazing table of sweet and savory bites.',
    imageKey: 'grazingTable',
  },
  {
    id: 'food-trays',
    name: 'Food Trays',
    description: 'Food trays for parties, offices, and group meals. Browse dishes and save your choices.',
    imageKey: 'foodTrays',
  },
  {
    id: 'packed-meals',
    name: 'Packed Meals',
    description: 'Breakfast, lunch, and dinner food packs for businesses, meetings, seminars, and group orders.',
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
  'Additional event services may be arranged through trusted partners. Availability and scope will be discussed directly based on your event requirements.';

export const CUSTOMIZATION_NOTE =
  'Selected dishes may be replaced with another option from the same food category. Premium substitutions, additional dishes, and special requests can be discussed directly.';
