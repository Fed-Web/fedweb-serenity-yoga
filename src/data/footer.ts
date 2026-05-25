import type { FooterColumn } from '../types';

export const footerColumns: FooterColumn[] = [
  {
    heading: 'Inspiration',
    links: [
      { label: 'Online yoga',           href: '#' },
      { label: 'Yoga studios',          href: '#' },
      { label: 'Yoga retreats',         href: '#' },
      { label: 'Meditation classes',    href: '#' },
      { label: 'Certification programs',href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Our mission',  href: '#' },
      { label: 'Our trainers', href: '#trainers' },
      { label: 'Our schedule', href: '#classes' },
      { label: 'Pricing',      href: '#' },
      { label: 'Careers',      href: '#' },
    ],
  },
];

export const contact = {
  heading: 'Contact info',
  street: '127 Saraswati Lane',
  city: 'Brooklyn, NY',
  zip: '11201',
  phone: '+1 (555) 010-2025',
  email: 'hello@serenityyoga.co',
};
