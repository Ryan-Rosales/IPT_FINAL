import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from './auth';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    admin_id: '',
    employee_number: '',
    username: '',
    user_ref_id: '',
    first_name: '',
    last_name: '',
    position: '',
    phone: '',
    role: 'Admin',
    status: 'Active',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    axios.post('/api/register', form)
      .then(res => {
        auth.set(res.data.token, res.data.user);
        return axios.get('/api/profile');
      })
      .then(res => {
        auth.set(auth.token(), res.data);
        navigate('/');
      })
      .catch(err => setError(err.response?.data?.message || 'Registration failed'));
  };

  return (
    <div className="auth-container" style={{ maxWidth: 400, margin: '48px auto' }}>
      <h2>Register</h2>
      {error && <div style={{ color: '#b00020', marginBottom: 8 }}>{error}</div>}
      <form onSubmit={onSubmit}>
        <input type="text" placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        <hr style={{ margin: '12px 0', opacity: 0.3 }} />
        <input type="text" placeholder="Admin ID" value={form.admin_id} onChange={e => setForm({ ...form, admin_id: e.target.value })} />
        <input type="text" placeholder="Employee Number" value={form.employee_number} onChange={e => setForm({ ...form, employee_number: e.target.value })} />
        <input type="text" placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} />
        <input type="number" placeholder="User Ref ID" value={form.user_ref_id} onChange={e => setForm({ ...form, user_ref_id: e.target.value })} />
        <input type="text" placeholder="First Name" value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} />
        <input type="text" placeholder="Last Name" value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} />
        <input type="text" placeholder="Position" value={form.position} onChange={e => setForm({ ...form, position: e.target.value })} />
        <input type="text" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="Admin">Admin</option>
          <option value="Staff">Staff</option>
        </select>
        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button type="submit">Create account</button>
      </form>
      <div style={{ marginTop: 12 }}>
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}
