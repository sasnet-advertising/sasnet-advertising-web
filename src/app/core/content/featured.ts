import { FeaturedSolution } from '../models';

export const FEATURED_SOLUTIONS: readonly FeaturedSolution[] = [
  {
    title: 'Exhibition Stand Design & Build',
    tagline: 'Custom and modular stands for trade shows and expos',
    scope: 'Concept · 3D design · Fabrication',
    delivery: 'Installation & dismantling',
    category: 'Exhibitions',
    serviceSlug: 'exhibition-stands',
    image: { src: 'images/featured-venue.webp', alt: 'Event venue set up with tables and décor' },
  },
  {
    title: 'Corporate Event Production',
    tagline: 'Launches, conferences, award nights and activations',
    scope: 'Staging · Lighting · AV',
    delivery: 'On-site crew & coordination',
    category: 'Events',
    serviceSlug: 'event-management',
    image: { src: 'images/featured-launch.webp', alt: 'Presentation on a large screen at a conference' },
  },
  {
    title: 'Brand Identity & Rollout',
    tagline: 'Identities, guidelines and branded environments',
    scope: 'Strategy · Design · Print',
    delivery: 'Indoor & outdoor installation',
    category: 'Branding',
    serviceSlug: 'branding',
    image: { src: 'images/featured-identity.webp', alt: 'Designer working on brand artwork with a tablet' },
  },
];
