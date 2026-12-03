import { HeroSlide, ValueHighlight } from '../models';

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    lines: ['Built to be', 'noticed'],
    image: { src: 'images/hero-1.webp', alt: 'Stage lighting over a packed live event' },
  },
  {
    lines: ['Your brand,', 'everywhere'],
    image: { src: 'images/hero-2.webp', alt: 'Illuminated billboards on a city street at night' },
  },
  {
    lines: ['Make every', 'space speak'],
    image: { src: 'images/hero-3.webp', alt: 'Crowd with hands raised at a concert' },
  },
];

export const VALUES: readonly ValueHighlight[] = [
  { label: 'Craft', icon: 'pencil' },
  { label: 'Precision', icon: 'tool' },
  { label: 'Consistency', icon: 'layers' },
  { label: 'Care', icon: 'shield' },
];
