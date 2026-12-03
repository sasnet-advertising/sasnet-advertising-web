import { ServiceItem } from '../models';

export const SERVICES: readonly ServiceItem[] = [
  {
    slug: 'event-management',
    title: 'Event Management',
    summary: 'Launches, conferences and brand experiences planned and produced end to end.',
    description:
      'From the first concept to the final applause, we plan, design and run events that leave a lasting impression. Staging, lighting, audio-visual, décor and on-site crew are coordinated by one team so you can focus on your guests.',
    highlights: ['Product launches & corporate events', 'Stage, lighting & AV production', 'Themed décor and branded environments', 'On-site coordination and crew'],
    image: { src: 'images/service-events.webp', alt: 'Crowd at a live event with stage lighting and confetti' },
  },
  {
    slug: 'exhibition-stands',
    title: 'Exhibition Stands',
    summary: 'Custom and modular stands designed, fabricated and installed for trade shows.',
    description:
      'Stand out on the show floor with exhibition stands built around your brand and your goals. We handle 3D design, fabrication, graphics, furniture, installation and dismantling for custom and modular builds.',
    highlights: ['3D concept design', 'Custom & modular fabrication', 'Large-format graphics and lighting', 'Installation & dismantling'],
    image: { src: 'images/service-exhibition.webp', alt: 'Exhibition hall with stands and presentation screens' },
  },
  {
    slug: 'branding',
    title: 'Branding',
    summary: 'Brand identities and indoor & outdoor branding that stay consistent everywhere.',
    description:
      'A strong brand is recognised instantly. We create identities, guidelines and branded environments, then roll them out across offices, retail spaces, events and print with consistent quality.',
    highlights: ['Logo & identity design', 'Brand guidelines', 'Office and retail environment graphics', 'Print & promotional material'],
    image: { src: 'images/service-branding.webp', alt: 'Colour swatches and brand design samples' },
  },
  {
    slug: 'signages',
    title: 'Signages',
    summary: 'Illuminated, 3D and wayfinding signage that makes your location unmissable.',
    description:
      'Signage is often the first impression of your business. We design, manufacture and install shopfront signs, illuminated letters, pylons, wayfinding and interior signage built to last.',
    highlights: ['Shopfront & façade signs', 'Illuminated & 3D letters', 'Wayfinding systems', 'Indoor and outdoor installation'],
    image: { src: 'images/service-signage.webp', alt: 'Shop front with signage at dusk' },
  },
  {
    slug: 'vehicle-branding',
    title: 'Vehicle Branding',
    summary: 'Full and partial wraps that turn every vehicle into a moving billboard.',
    description:
      'Put your brand on the road. We design and apply full wraps, partial wraps and fleet graphics using durable materials, so your vehicles advertise your business wherever they go.',
    highlights: ['Full & partial wraps', 'Fleet graphics programmes', 'Durable cast vinyl materials', 'Design, print & application'],
    image: { src: 'images/service-vehicle.webp', alt: 'Coach with full-body colourful livery' },
  },
  {
    slug: 'display-stands',
    title: 'Display Stands',
    summary: 'Retail displays, podiums and POS units that drive attention at the point of sale.',
    description:
      'Win attention where buying decisions are made. We produce display stands, gondolas, podiums, kiosks and point-of-sale units tailored to your products and retail spaces.',
    highlights: ['Point-of-sale displays', 'Podiums & kiosks', 'Gondolas and shelving units', 'Pop-up & roll-up stands'],
    image: { src: 'images/service-display.webp', alt: 'Retail store interior with product display units' },
  },
];
