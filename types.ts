
export interface Policy {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  color: string;
}

export interface CarouselItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  cta: string;
}

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
  subLinks?: string[];
}
