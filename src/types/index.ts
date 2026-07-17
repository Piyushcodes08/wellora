export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  images: string[];
  hoverImage: string;
  badge?: 'Best Seller' | 'New' | 'Sale' | 'Trending';
  isSoldOut?: boolean;
  rating: number;
  reviewCount: number;
  price: number;
  mrp: number;
  discount: number;
  concerns: string[];
  routine: string[];
  ingredients: string[];
  variants?: { id: string; label: string; price: number }[];
  inventory: number;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  benefit: string;
  image: string;
  href: string;
}

export interface Concern {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Routine {
  id: string;
  name: string;
  useCase: string;
  image: string;
  startingPrice: number;
  productIds: string[];
}

export interface Ingredient {
  id: string;
  name: string;
  benefit: string;
  routine: string;
  image: string;
}

export interface Bundle {
  id: string;
  name: string;
  benefit: string;
  images: string[];
  individualTotal: number;
  bundlePrice: number;
  savings: number;
  productIds: string[];
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  title: string;
  testimonial: string;
  concern: string;
  productId: string;
  productName: string;
  duration: string;
  verified: boolean;
  initials: string;
}

export interface Article {
  id: string;
  title: string;
  expert: string;
  qualification: string;
  thumbnail: string;
  readTime: string;
  topic: string;
}
