import type { Product } from '../../types';
import ProductGrid from './ProductGrid';

export default function ProductSlider({ products }: { products: Product[] }) {
  return (
    <div className="product-slider">
      <ProductGrid products={products} />
    </div>
  );
}
