import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Breadcrumb from '../../components/common/Breadcrumb';

export default function Cart() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <main className="container page-content">
      <Breadcrumb current="Shopping Bag" />

      <h1>Shopping Bag ({items.length})</h1>

      {items.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={45} />
          <h2>Your bag is empty</h2>
          <p>Discover something you'll love.</p>
          <Link to="/shop" className="orange-button">CONTINUE SHOPPING</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <div className="cart-row" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-row-info">
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <strong>${item.price.toFixed(2)}</strong>

                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus /></button>
                    <button onClick={() => removeItem(item.id)}><Trash2 /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="order-summary">
            <h2>Order Summary</h2>
            <p>Subtotal <strong>${subtotal.toFixed(2)}</strong></p>
            <p>Shipping <strong>Calculated at checkout</strong></p>
            <hr />
            <h3>Total <strong>${subtotal.toFixed(2)}</strong></h3>
            <Link to="/checkout" className="orange-button">
              PROCEED TO CHECKOUT
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}
