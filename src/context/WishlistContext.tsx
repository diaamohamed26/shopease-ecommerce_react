import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Product } from '../types';

interface WishlistContextType {
  items: Product[];
  toggleWishlist: (product: Product) => void;
  isFavorite: (id: number) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  const toggleWishlist = (product: Product) => {
    setItems(current =>
      current.some(item => item.id === product.id)
        ? current.filter(item => item.id !== product.id)
        : [...current, product]
    );
  };

  const isFavorite = (id: number) => items.some(item => item.id === id);

  return (
    <WishlistContext.Provider value={{ items, toggleWishlist, isFavorite }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('WishlistProvider is missing');
  return context;
}
