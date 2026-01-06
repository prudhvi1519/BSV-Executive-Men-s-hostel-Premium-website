export interface PricingTier {
  title: string;
  price: number;
  sharing: number;
  description: string;
  features: string[];
}

export interface Amenity {
  title: string;
  subtitle: string;
  image?: string;
  size: 'large' | 'tall' | 'medium' | 'small';
  icon?: React.ReactNode;
}