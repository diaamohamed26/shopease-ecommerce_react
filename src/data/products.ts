export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
  rating: number;
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Essential Hoodie",
    category: "Women",
    description: "Comfortable premium oversized hoodie.",
    price: 39.99,
    oldPrice: 49.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
    badge: "NEW",
    rating: 4.8,
    stock: 35,
  },
  {
    id: 2,
    name: "Leather Handbag",
    category: "Women",
    description: "Elegant everyday leather handbag.",
    price: 59.99,
    oldPrice: 79.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
    badge: "NEW",
    rating: 4.9,
    stock: 20,
  },
  {
    id: 3,
    name: "Classic Sneakers",
    category: "Men",
    description: "Minimal white everyday sneakers.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    badge: "NEW",
    rating: 4.7,
    stock: 45,
  },
  {
    id: 4,
    name: "Eau de Parfum",
    category: "Beauty",
    description: "Luxury fragrance for everyday wear.",
    price: 29.99,
    oldPrice: 39.99,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800",
    badge: "NEW",
    rating: 4.6,
    stock: 30,
  },
  {
    id: 5,
    name: "Modern Living Chair",
    category: "Home & Living",
    description: "Modern minimalist interior furniture.",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    rating: 4.8,
    stock: 12,
  },
  {
    id: 6,
    name: "Wireless Headphones",
    category: "Electronics",
    description: "Premium wireless headphones.",
    price: 89.99,
    oldPrice: 119.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    badge: "SALE",
    rating: 4.7,
    stock: 18,
  },
  {
    id: 7,
    name: "Classic Men's Jacket",
    category: "Men",
    description: "Smart casual everyday jacket.",
    price: 74.99,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
    rating: 4.5,
    stock: 22,
  },
  {
    id: 8,
    name: "Women's Summer Dress",
    category: "Women",
    description: "Elegant summer dress.",
    price: 54.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
    badge: "POPULAR",
    rating: 4.9,
    stock: 16,
  },
];
