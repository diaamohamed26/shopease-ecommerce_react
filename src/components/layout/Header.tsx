import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, ShoppingBag, UserRound, Heart, Menu, X
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { navigation } from '../../data/navigation';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { count } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(search)}`);
  };

  return (
    <header className="site-header">
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>

      <Link to="/" className="logo-mark">
        <span className="logo-icon"><ShoppingBag /></span>
        <span>
          <strong>Shop<span>Ease</span></strong>
          <small>Shop Smart. Live Better.</small>
        </span>
      </Link>

      <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
        {navigation.map(item => (
          <Link key={item.label} to={item.path} onClick={() => setMenuOpen(false)}>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products"
          />
          <button type="submit"><Search size={18} /></button>
        </form>

        <Link to="/login" className="header-icon"><UserRound /></Link>
        <Link to="/wishlist" className="header-icon"><Heart /></Link>

        <Link to="/cart" className="header-icon cart-icon">
          <ShoppingBag />
          <span className="cart-count">{count}</span>
        </Link>

        <Link to="/shop" className="shop-now">SHOP NOW</Link>
      </div>
    </header>
  );
}
