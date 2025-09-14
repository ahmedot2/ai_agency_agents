export type Pricing = 'Free' | 'Freemium' | 'Paid' | 'Contact for pricing';

export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  categories: string[];
  pricing: Pricing;
  source: string;
  image: string;
  imageHint: string;
}

export interface Directory {
  id: string;
  name: string;
  url: string;
  description: string;
  domainRating?: number;
  categories: string[];
  toolCount?: number;
  source: string;
  verified: boolean;
  image: string;
  imageHint: string;
}
