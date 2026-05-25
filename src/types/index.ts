export interface NavLink {
  label: string;
  href: string;
}

export interface ClassCard {
  kind: 'video' | 'video' | 'join';
  badge: string;
  title?: string;
  image: string;
  alt: string;
}

export interface Trainer {
  name: string;
  image: string;
}

export interface Event {
  title: string;
  image: string;
  cta: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}
