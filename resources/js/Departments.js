import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import '../sass/Navbar.scss';

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ name: '', code: '', status: 'Active' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/departments')
      .then(res => setDepartments(res.data))
      .catch(err => console.error(err));
  }, []);

  const addDepartment = () => {
    axios.post('/api/departments', form)
      .then(res => {
        setDepartments([...departments, res.data]);
        setForm({ name: '', code: '', status: 'Active' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to add department.');
        }
      });
  };

  const updateDepartment = () => {
    axios.put(`/api/departments/${editingId}`, form)
      .then(res => {
        setDepartments(departments.map(d => (d.id === editingId ? res.data : d)));
        setEditingId(null);
        setForm({ name: '', code: '', status: 'Active' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to update department.');
        }
      });
  };

  const deleteDepartment = (id) => {
    axios.delete(`/api/departments/${id}`)
      .then(() => {
        setDepartments(departments.filter(d => d.id !== id));
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to delete department.'));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const startEdit = (department) => {
    setEditingId(department.id);
    setForm({
      name: department.name,
      code: department.code,
      status: department.status
    });
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-table-section">
        <div className="dashboard-table-header">
          <div>
            <h4>Departments Management</h4>
            <span>Manage department profiles and assignments ({departments.length} departments)</span>
          </div>
          <button
            type="button"
            className="add-btn"
            onClick={() => document.getElementById('department-form')?.scrollIntoView({ behavior: 'smooth' })}
            disabled={editingId !== null}
          >
            + Add Department
          </button>
        </div>
        {error && (
          <div style={{ color: '#b00020', marginBottom: '8px' }}>{error}</div>
        )}
        <form id="department-form" className="department-form" onSubmit={e => { e.preventDefault(); editingId ? updateDepartment() : addDepartment(); }} style={{marginBottom: '16px'}}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Department Name" required />
          <input name="code" value={form.code} onChange={handleChange} placeholder="Department Code" required />
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button type="submit">{editingId ? 'Update' : 'Add'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', code: '', status: 'Active' }); }}>Cancel</button>}
        </form>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((department) => (
              <tr key={department.id}>
                <td>{department.name}</td>
                <td>{department.code}</td>
                <td><span className="status active">{department.status}</span></td>
                <td>
                  <button className="action-btn edit" onClick={() => startEdit(department)}>Edit</button>
                  <button className="action-btn delete" onClick={() => deleteDepartment(department.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Departments;
