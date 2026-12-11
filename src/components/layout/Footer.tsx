import { Link } from 'react-router-dom';
import {
  Mail, Phone, MapPin, AtSign, Camera, MessageCircle
} from 'lucide-react';
import { footerNavigation } from '../../data/navigation';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        <div className="footer-brand">
          <Link to="/" className="logo-mark">
            <span className="logo-icon">S</span>
            <span><strong>Shop<span>Ease</span></strong>
              <small>Shop Smart. Live Better.</small>
            </span>
          </Link>
          <p>Your one-stop destination for quality products at unbeatable prices.</p>
          <div className="social-links">
            <a href="#facebook"><AtSign /></a>
            <a href="#instagram"><Camera /></a>
            <a href="#twitter"><MessageCircle /></a>
          </div>
        </div>

        <div>
          <h4>QUICK LINKS</h4>
          {footerNavigation.quickLinks.map(link => (
            <Link key={link.label} to={link.path}>{link.label}</Link>
          ))}
        </div>

        <div>
          <h4>CUSTOMER CARE</h4>
          {footerNavigation.customerCare.map(link => (
            <Link key={link.label} to={link.path}>{link.label}</Link>
          ))}
        </div>

        <div className="contact-info">
          <h4>CONTACT US</h4>
          <p><Mail /> support@shopease.com</p>
          <p><Phone /> +1 234 567 8900</p>
          <p><MapPin /> 123 Commerce St, New York, NY 10001</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 ShopEase. All rights reserved.
        <p>You are receiving this email because you subscribed to our newsletter.</p>
        <a href="#unsubscribe">Unsubscribe</a>
      </div>
    </footer>
  );
}
