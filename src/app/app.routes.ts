import { Routes } from '@angular/router';
import { SITE } from './core/site';
import { About } from './pages/about/about';
import { ContactPage } from './pages/contact/contact';
import { Home } from './pages/home/home';
import { PortfolioPage } from './pages/portfolio/portfolio';
import { ServiceDetail } from './pages/service-detail/service-detail';
import { ServicesPage } from './pages/services/services';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Advertising, Branding, Signage & Exhibitions',
    data: { description: SITE.description },
  },
  {
    path: 'about',
    component: About,
    title: 'About Us',
    data: {
      description:
        'Sasnet Advertising designs, produces and installs branding, signage, exhibition stands, vehicle graphics, displays and events.',
    },
  },
  {
    path: 'services',
    component: ServicesPage,
    title: 'Services',
    data: {
      description:
        'Event management, exhibition stands, branding, signage, vehicle branding and display stands from Sasnet Advertising.',
    },
  },
  {
    path: 'services/:slug',
    component: ServiceDetail,
    title: 'Service',
    data: { description: 'Advertising services from Sasnet Advertising.' },
  },
  {
    path: 'portfolio',
    component: PortfolioPage,
    title: 'Portfolio',
    data: {
      description: 'A look at the kinds of branding, signage, exhibition and event work Sasnet Advertising produces.',
    },
  },
  {
    path: 'contact',
    component: ContactPage,
    title: 'Contact Us',
    data: { description: 'Call or email Sasnet Advertising in Jeddah.' },
  },
  { path: '**', redirectTo: '' },
];
