import { Link } from 'react-router-dom';
import { navigation } from '../../data/navigation';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <nav className="mobile-menu">
      {navigation.map(item => (
        <Link key={item.label} to={item.path} onClick={onClose}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
