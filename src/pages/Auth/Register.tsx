import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    }
  };

  return (
    <main className="auth-page">
      <h1>Create Account</h1>
      <p>Join ShopEase today.</p>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input value={name} onChange={e => setName(e.target.value)} required />

        <label>Email Address</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />

        {error && <p className="form-error">{error}</p>}

        <button className="orange-button">CREATE ACCOUNT</button>
      </form>

      <p>Already have an account? <Link to="/login">Sign In</Link></p>
    </main>
  );
}
