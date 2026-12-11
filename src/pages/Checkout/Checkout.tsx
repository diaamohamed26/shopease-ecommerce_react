import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function Checkout() {
  const { subtotal, clearCart, items } = useCart();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!items.length) return;

    alert(`Thank you ${name}! Your demo order has been submitted.`);
    clearCart();
    navigate('/');
  };

  return (
    <main className="container page-content">
      <h1>Checkout</h1>

      {items.length === 0 ? (
        <div className="empty-state">
          <h2>Your shopping bag is empty</h2>
          <Link to="/shop" className="orange-button">SHOP NOW</Link>
        </div>
      ) : (
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={submitOrder}>
            <h2>Delivery Information</h2>

            <label>Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} required />

            <label>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />

            <label>Delivery Address</label>
            <input value={address} onChange={e => setAddress(e.target.value)} required />

            <label>City</label>
            <input value={city} onChange={e => setCity(e.target.value)} required />

            <button className="orange-button">PLACE ORDER</button>
          </form>

          <aside className="order-summary">
            <h2>Your Order</h2>
            <p>Products <strong>{items.length}</strong></p>
            <p>Subtotal <strong>${subtotal.toFixed(2)}</strong></p>
            <p>Shipping <strong>Free</strong></p>
            <hr />
            <h3>Total <strong>${subtotal.toFixed(2)}</strong></h3>
          </aside>
        </div>
      )}
    </main>
  );
}
