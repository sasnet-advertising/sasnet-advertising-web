import { NavLink } from './models';

export const SITE = {
  name: 'Sasnet Advertising',
  description:
    'Sasnet Advertising is a full-service advertising company creating branding, signage, exhibition stands, vehicle graphics, display solutions and events that put businesses in the spotlight.',
  logo: {
    src: 'images/sasnet-logo.jpg',
    width: 1008,
    height: 340,
    alt: 'Sasnet Advertising',
  },
  contact: {
    phone: '+966 54 406 5093',
    emails: ['Info@sasnetadv.com', 'Marketing@sasnetadv.com'],
    address: 'Business Tower\nAl-Madinah Al-Munawarah Rd, Jeddah',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Business%20Tower%2C%20Al-Madinah%20Al-Munawarah%20Rd%2C%20Jeddah',
  },
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Home', path: '/', exact: true },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact Us', path: '/contact' },
];

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}
