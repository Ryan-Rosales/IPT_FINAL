import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from './auth';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    axios.post('/api/login', form)
      .then(res => {
        auth.set(res.data.token, res.data.user);
        // fetch fresh profile info for completeness
        return axios.get('/api/profile');
      })
      .then(res => {
        // ensure navbar sees the richer profile
        auth.set(auth.token(), res.data);
        setPreview(res.data);
        navigate('/');
      })
      .catch(err => setError(err.response?.data?.message || 'Login failed'));
  };

  return (
    <div className="auth-container" style={{ maxWidth: 400, margin: '48px auto' }}>
      <h2>Login</h2>
      {error && <div style={{ color: '#b00020', marginBottom: 8 }}>{error}</div>}
      <form onSubmit={onSubmit}>
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        <button type="submit">Login</button>
      </form>
      {preview && (
        <div style={{ marginTop: 12, fontSize: 12, color: '#374151' }}>
          <div>Welcome, {preview.name}</div>
          <div>{preview.email}</div>
        </div>
      )}
      <div style={{ marginTop: 12 }}>
        No account? <Link to="/register">Register</Link>
      </div>
    </div>
  );
}
