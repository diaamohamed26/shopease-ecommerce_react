import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Check } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>

        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}

        <button
          className={`heart-button ${liked ? 'liked' : ''}`}
          onClick={() => setLiked(!liked)}
          aria-label="Toggle wishlist"
        >
          <Heart fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-details">
        <div>
          <Link to={`/product/${product.id}`}>
            <h3>{product.name}</h3>
          </Link>
          <p>{product.category}</p>

          <strong>${product.price.toFixed(2)}</strong>

          {product.oldPrice && (
            <del>${product.oldPrice.toFixed(2)}</del>
          )}
        </div>

        <button className="add-cart" onClick={handleAdd}>
          {added ? <Check /> : <ShoppingCart />}
        </button>
      </div>
    </article>
  );
}
