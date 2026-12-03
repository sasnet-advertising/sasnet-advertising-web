import { PortfolioCategory, PortfolioItem } from '../models';

// Stock photography placeholders: replace with real Sasnet project photos.
export const PORTFOLIO: readonly PortfolioItem[] = [
  { title: 'Concert stage production', category: 'Events', image: { src: 'images/work-stage.webp', alt: 'Stage with colourful lighting at a live event' } },
  { title: 'Fleet truck graphics', category: 'Vehicle Branding', image: { src: 'images/work-vehicle-wrap.jpg', alt: 'Box truck with a red, black and white graphic wrap on an open road' } },
  { title: 'Digital billboard campaign', category: 'Outdoor', image: { src: 'images/work-billboards.webp', alt: 'City street lined with illuminated billboards' } },
  { title: 'Creative brand toolkit', category: 'Branding', image: { src: 'images/work-design.webp', alt: 'Design workstation with creative software' } },
  { title: 'Exhibition stand', category: 'Exhibitions', image: { src: 'images/work-exhibition-stand.jpg', alt: 'Custom exhibition stand with wood counters and a red geometric wall' } },
  { title: 'Storefront signage', category: 'Signage', image: { src: 'images/work-shopfront-sign.jpg', alt: 'Illuminated shopfront letters above a dark blue storefront at dusk' } },
  { title: 'Retail display stand', category: 'Display Stands', image: { src: 'images/work-display-stand.jpg', alt: 'Freestanding retail display with wood shelves and plain product boxes' }, wide: true },
  { title: 'Coach livery wrap', category: 'Vehicle Branding', image: { src: 'images/work-coach.webp', alt: 'Coach parked at dusk' } },
  { title: 'Print collateral', category: 'Branding', image: { src: 'images/work-print.webp', alt: 'Assortment of printed magazines and brochures' } },
  { title: 'Corporate summit', category: 'Events', image: { src: 'images/work-audience.webp', alt: 'Delegates attending a corporate summit' } },
  { title: 'Shopping arcade signage', category: 'Signage', image: { src: 'images/work-arcade.webp', alt: 'Shopping arcade with storefront signs' }, wide: true },
  { title: 'Supermarket gondolas', category: 'Display Stands', image: { src: 'images/work-shelves.webp', alt: 'Supermarket aisle with product shelving' } },
];

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  ...new Set(PORTFOLIO.map((item) => item.category)),
];
