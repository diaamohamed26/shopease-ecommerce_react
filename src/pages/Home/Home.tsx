import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Truck, RotateCcw, Award,
  Headset, ShieldCheck, Tag
} from 'lucide-react';

import { categories } from '../../data/categories';
import { products } from '../../data/products';
import ProductGrid from '../../components/products/ProductGrid';

export default function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
  };

  return (
    <main>
      {/* HERO */}
      <section className="hero container">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800"
          alt="Fashion collection"
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="hero-label">LIMITED TIME ONLY</span>

          <h1>
            Shop More,<br />
            <span>Save More!</span>
          </h1>

          <p>
            Discover amazing deals on your<br />
            favorite products.
          </p>

          <div className="hero-features">
            <div><Tag /><span>Best Prices<small>Guaranteed</small></span></div>
            <div><ShieldCheck /><span>Secure<small>Payments</small></span></div>
            <div><Truck /><span>Fast Delivery<small>Worldwide</small></span></div>
          </div>

          <Link to="/shop" className="orange-button">
            EXPLORE COLLECTION <ArrowRight />
          </Link>
        </div>

        <div className="discount-circle">
          UP TO<strong>50%</strong>OFF
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits container">
        <div><Truck /><span><b>Free Shipping</b><small>On orders over $75</small></span></div>
        <div><RotateCcw /><span><b>Easy Returns</b><small>30-day returns</small></span></div>
        <div><Award /><span><b>Premium Quality</b><small>100% original products</small></span></div>
        <div><Headset /><span><b>24/7 Support</b><small>We're here to help</small></span></div>
      </section>

      {/* CATEGORIES */}
      <section className="container categories-section">
        <h2 className="section-title">Shop By Category</h2>

        <div className="category-grid">
          {categories.map(category => (
            <Link
              to={`/shop?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.id}
            >
              <img src={category.image} alt={category.name} />
              <h3>{category.name}</h3>
              <span>Shop Now <ArrowRight size={13} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* DEAL */}
      <section className="deal-banner container">
        <div className="deal-copy">
          <span>DEAL OF THE DAY</span>
          <h2>Grab It Before<br />It's Gone!</h2>
          <p>Hurry! Limited stock available.</p>
          <Link to="/shop?deals=true" className="orange-button">
            SHOP THE DEAL <ArrowRight />
          </Link>
        </div>

        <div className="deal-product">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
            alt="Smart watch"
          />
          <div>
            <h3>Smart Watch Pro</h3>
            <p>Fitness & Health Tracking</p>
            <strong>$59.99</strong> <del>$119.99</del>
            <small>Only 23 items left!</small>
            <div className="stock-bar"><span /></div>
            <div className="countdown">
              <b>08<small>HRS</small></b>
              <b>12<small>MINS</small></b>
              <b>45<small>SECS</small></b>
              <b>30<small>MSEC</small></b>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="container arrivals-section">
        <div className="section-heading">
          <h2>New Arrivals</h2>
          <Link to="/shop">View All <ArrowRight /></Link>
        </div>
        <ProductGrid products={products.slice(0, 4)} />
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter container" id="newsletter">
        <div className="newsletter-icon">✉</div>

        <div className="newsletter-text">
          <h3>Get Exclusive Offers & Updates</h3>
          <p>Sign up now and get 10% OFF on your first order!</p>
        </div>

        <form onSubmit={subscribe}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button>{subscribed ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</button>
        </form>
      </section>
    </main>
  );
}
