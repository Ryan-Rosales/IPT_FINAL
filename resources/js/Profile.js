import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import '../sass/Navbar.scss';

function Profile() {
  const [profile, setProfile] = useState({});
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const firstFieldRef = useRef(null);

  useEffect(() => {
    axios.get('/api/profile')
      .then(res => setProfile(res.data))
      .catch(err => {
        // if unauthorized, do nothing; Router will have gated access
        console.error(err);
      });
  }, []);

  const startEdit = () => {
    setForm({
      admin_id: profile.admin_id || '',
      employee_number: profile.employee_number || '',
      username: profile.username || '',
      user_ref_id: profile.user_ref_id || '',
      first_name: profile.first_name || '',
      last_name: profile.last_name || '',
      position: profile.position || '',
      phone: profile.phone || '',
      email: profile.email || '',
      role: profile.role || '',
      status: profile.status || 'Active',
    });
    setEditing(true);
  };

  useEffect(() => {
    if (editing && firstFieldRef.current) {
      try { firstFieldRef.current.focus(); } catch {}
    }
  }, [editing]);

  // Global shortcuts while editing: Ctrl+S to save, Esc to cancel
  useEffect(() => {
    if (!editing) return;
    const handler = (e) => {
      // Ctrl+S / Cmd+S
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        updateProfile();
      }
      // Escape cancels edit
      if (e.key === 'Escape') {
        e.preventDefault();
        setEditing(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [editing, form]);

  const updateProfile = () => {
    axios.put('/api/profile', form)
      .then(res => {
        setProfile(res.data);
        setEditing(false);
        setError('');
        setSuccess('Profile updated successfully.');
        // keep navbar/user context in sync
        try { localStorage.setItem('user', JSON.stringify(res.data)); } catch {}
        setTimeout(() => setSuccess(''), 2000);
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to update profile.');
        }
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Use functional update to avoid stale state when typing quickly
    setForm(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const formEl = e.target.form;
      if (!formEl) return;
      const inputs = Array.from(formEl.querySelectorAll('input, select, textarea'))
        .filter(el => !el.disabled && el.type !== 'hidden');
      const idx = inputs.indexOf(e.target);
      if (idx >= 0) {
        const next = inputs[idx + 1];
        if (next) next.focus();
        else updateProfile();
      }
    }
  };

  const Field = ({ label, children }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 240 }}>
      <label style={{ fontSize: 12, color: '#6b7280' }}>{label}</label>
      {children}
    </div>
  );

  const ReadOnlyInput = ({ value }) => (
    <input value={value || ''} disabled style={{ padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: 6, background: '#f9fafb', color: '#111827' }} readOnly />
  );

  const EditableInput = ({ name, value, placeholder, inputRef }) => (
    <input
      ref={inputRef}
      name={name}
      type="text"
      value={value ?? ''}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      style={{ padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: 6 }}
      autoComplete="off"
    />
  );

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-table-section">
        <div className="dashboard-table-header">
          <div>
            <h4>Administrator Profile</h4>
            <span>Your administrative account information</span>
          </div>
          {!editing && (
            <button className="add-btn" onClick={startEdit}>Edit</button>
          )}
        </div>

        {error && <div style={{ color: '#b00020', marginBottom: 8 }}>{error}</div>}
        {success && <div style={{ color: '#2e7d32', marginBottom: 8 }}>{success}</div>}

  <form id="profile-form" onSubmit={(e) => { e.preventDefault(); updateProfile(); }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 16, background: '#fff', borderRadius: 10, border: '1px solid #e5e7eb' }}>
          <Field label="Admin ID">
            {editing ? <EditableInput name="admin_id" value={form.admin_id} placeholder="Admin ID" inputRef={firstFieldRef} /> : <ReadOnlyInput value={profile.admin_id || '1'} />}
          </Field>
          <Field label="Employee Number">
            {editing ? <EditableInput name="employee_number" value={form.employee_number} placeholder="ADM-001" /> : <ReadOnlyInput value={profile.employee_number || 'ADM-001'} />}
          </Field>
          <Field label="Username">
            {editing ? <EditableInput name="username" value={form.username} placeholder="admin001" /> : <ReadOnlyInput value={profile.username || 'admin001'} />}
          </Field>
          <Field label="User ID">
            {editing ? <EditableInput name="user_ref_id" value={form.user_ref_id} placeholder="7" /> : <ReadOnlyInput value={profile.user_ref_id || '7'} />}
          </Field>
          <Field label="First Name">
            {editing ? <EditableInput name="first_name" value={form.first_name} placeholder="Robert" /> : <ReadOnlyInput value={profile.first_name || 'Robert'} />}
          </Field>
          <Field label="Last Name">
            {editing ? <EditableInput name="last_name" value={form.last_name} placeholder="Johnson" /> : <ReadOnlyInput value={profile.last_name || 'Johnson'} />}
          </Field>
          <Field label="Position">
            {editing ? <EditableInput name="position" value={form.position} placeholder="System Administrator" /> : <ReadOnlyInput value={profile.position || 'System Administrator'} />}
          </Field>
          <Field label="Phone">
            {editing ? <EditableInput name="phone" value={form.phone} placeholder="09189012345" /> : <ReadOnlyInput value={profile.phone || '09189012345'} />}
          </Field>
          <Field label="Email">
            {editing ? <EditableInput name="email" value={form.email} placeholder="robert@example.com" /> : <ReadOnlyInput value={profile.email || 'robert@example.com'} />}
          </Field>
          <Field label="Role">
            {editing ? <EditableInput name="role" value={form.role} placeholder="Admin" /> : <ReadOnlyInput value={profile.role || 'Admin'} />}
          </Field>
           <Field label="Status">
            {editing ? (
              <select name="status" value={form.status} onChange={handleChange} onKeyDown={handleKeyDown} style={{ padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: 6 }}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            ) : (
              <ReadOnlyInput value={profile.status || 'Active'} />
            )}
          </Field>
          {editing && (
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8 }}>
              <button className="add-btn" type="submit">Save</button>
              <button type="button" className="action-btn" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          )}
        </form>

      </section>
    </div>
  );
}

export default Profile;
