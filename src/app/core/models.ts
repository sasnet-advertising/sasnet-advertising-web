export interface NavLink {
  label: string;
  path: string;
  exact?: boolean;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  description: string;
  highlights: readonly string[];
  image: ImageAsset;
}

export type PortfolioCategory =
  | 'Events'
  | 'Exhibitions'
  | 'Branding'
  | 'Signage'
  | 'Vehicle Branding'
  | 'Display Stands'
  | 'Outdoor';

export interface PortfolioItem {
  title: string;
  category: PortfolioCategory;
  image: ImageAsset;
  wide?: boolean;
}

export interface FeaturedSolution {
  title: string;
  tagline: string;
  scope: string;
  delivery: string;
  category: string;
  serviceSlug: string;
  image: ImageAsset;
}

export interface ValueHighlight {
  label: string;
  icon: IconName;
}

export interface HeroSlide {
  lines: readonly [string, string];
  image: ImageAsset;
}

export type IconName =
  | 'arrow-right'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'phone'
  | 'mail'
  | 'map-pin'
  | 'menu'
  | 'close'
  | 'chevron-down'
  | 'lightbulb'
  | 'award'
  | 'shield'
  | 'zap'
  | 'layers'
  | 'clock'
  | 'tag'
  | 'pencil'
  | 'tool'
  | 'truck'
  | 'check'
  | 'calendar';
