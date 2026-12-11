import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      login(email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <main className="auth-page">
      <h1>Welcome Back</h1>
      <p>Sign in to your ShopEase account.</p>

      <form onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />

        {error && <p className="form-error">{error}</p>}

        <button className="orange-button">SIGN IN</button>
      </form>

      <p>Don't have an account? <Link to="/register">Create Account</Link></p>
    </main>
  );
}
