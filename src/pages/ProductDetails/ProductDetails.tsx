import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star, Check } from 'lucide-react';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Breadcrumb from '../../components/common/Breadcrumb';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addItem } = useCart();
  const { toggleWishlist, isFavorite } = useWishlist();
  const [size, setSize] = useState('M');
  const [added, setAdded] = useState(false);

  if (!product) {
    return <main className="container page-content"><h1>Product not found</h1><Link to="/shop">Back to shop</Link></main>;
  }

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <main className="container page-content">
      <Breadcrumb current={product.name} />

      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>

          <div className="rating">
            <Star fill="#f5a623" color="#f5a623" />
            {product.rating} / 5
          </div>

          <h2>${product.price.toFixed(2)}</h2>

          {product.oldPrice && <del>${product.oldPrice.toFixed(2)}</del>}

          <p>{product.description}</p>

          <h4>Select Size</h4>
          <div className="sizes">
            {['S', 'M', 'L', 'XL'].map(item => (
              <button
                key={item}
                className={size === item ? 'selected' : ''}
                onClick={() => setSize(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="stock-status">
            {product.stock > 0 ? '✓ In Stock' : 'Out of Stock'}
          </p>

          <button className="orange-button add-to-bag" onClick={handleAdd}>
            {added ? <Check /> : <ShoppingBag />}
            {added ? 'ADDED TO BAG' : 'ADD TO BAG'}
          </button>

          <button
            className="wishlist-detail"
            onClick={() => toggleWishlist(product)}
          >
            <Heart fill={isFavorite(product.id) ? 'currentColor' : 'none'} />
            {isFavorite(product.id) ? 'SAVED TO WISHLIST' : 'ADD TO WISHLIST'}
          </button>

          <div className="product-description">
            <h3>Product Description</h3>
            <p>{product.description}</p>
            <p>Premium quality. Designed for everyday comfort and style.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
