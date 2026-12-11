import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

export default function Wishlist() {
  const { items, toggleWishlist } = useWishlist();
  const { addItem } = useCart();

  return (
    <main className="container page-content">
      <h1>My Wishlist</h1>
      <p>Products you have saved for later.</p>

      {items.length === 0 ? (
        <div className="empty-state">
          <Heart size={45} />
          <h2>Your wishlist is empty</h2>
          <Link to="/shop" className="orange-button">EXPLORE PRODUCTS</Link>
        </div>
      ) : (
        <div className="product-grid">
          {items.map(product => (
            <article className="product-card" key={product.id}>
              <img className="wishlist-image" src={product.image} alt={product.name} />
              <div className="product-details">
                <div>
                  <h3>{product.name}</h3>
                  <strong>${product.price.toFixed(2)}</strong>
                </div>
                <button className="add-cart" onClick={() => addItem(product)}>
                  <Heart />
                </button>
                <button className="add-cart" onClick={() => toggleWishlist(product)}>
                  <Trash2 />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
