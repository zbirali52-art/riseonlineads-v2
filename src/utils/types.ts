export interface Page {
  render(): string;
  mount(): void;
  unmount(): void;
}

export interface CaseStudy {
  id: string;
  name: string;
  location: string;
  revenueBefore: string;
  revenueAfter: string;
  roi: string;
  leads: number;
  jobs: number;
  videoId: string;
  thumbnail: string;
  testimonial: string;
  avatar: string;
  category: 'land-clearing' | 'forestry-mulching' | 'excavation';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  cta: string;
}

export interface PricingTier {
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  features: string[];
  cta: string;
  popular?: boolean;
}
