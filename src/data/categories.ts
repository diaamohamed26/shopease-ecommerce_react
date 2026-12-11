export interface Category {
  id: number;
  name: string;
  image: string;
  description: string;
  slug: string;
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
    description: "Discover women's fashion.",
    slug: "women",
  },
  {
    id: 2,
    name: "Men",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800",
    description: "Explore men's collections.",
    slug: "men",
  },
  {
    id: 3,
    name: "Home & Living",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
    description: "Make your home beautiful.",
    slug: "home-living",
  },
  {
    id: 4,
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
    description: "Beauty and personal care.",
    slug: "beauty",
  },
  {
    id: 5,
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    description: "Discover modern technology.",
    slug: "electronics",
  },
];
