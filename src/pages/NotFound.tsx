import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container page-content empty-state">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <Link to="/" className="orange-button">BACK TO HOME</Link>
    </main>
  );
}
