import { Truck, Tag } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="announcement">
      <div className="announcement-item">
        <Truck />
        <span><strong>FREE SHIPPING</strong><small>On orders over $75</small></span>
      </div>
      <div className="announcement-item">
        <Tag />
        <span><strong>EXTRA 10% OFF</strong><small>On prepaid orders</small></span>
      </div>
      <a href="#newsletter">View in Browser</a>
    </div>
  );
}
