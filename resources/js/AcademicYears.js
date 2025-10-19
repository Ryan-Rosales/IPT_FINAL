import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import '../sass/Navbar.scss';

function AcademicYears() {
  const [years, setYears] = useState([]);
  const [form, setForm] = useState({ year: '', status: 'Active' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/academic-years')
      .then(res => setYears(res.data))
      .catch(err => console.error(err));
  }, []);

  const addYear = () => {
    axios.post('/api/academic-years', form)
      .then(res => {
        setYears([...years, res.data]);
        setForm({ year: '', status: 'Active' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to add academic year.');
        }
      });
  };

  const updateYear = () => {
    axios.put(`/api/academic-years/${editingId}`, form)
      .then(res => {
        setYears(years.map(y => (y.id === editingId ? res.data : y)));
        setEditingId(null);
        setForm({ year: '', status: 'Active' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to update academic year.');
        }
      });
  };

  const deleteYear = (id) => {
    axios.delete(`/api/academic-years/${id}`)
      .then(() => {
        setYears(years.filter(y => y.id !== id));
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to delete academic year.'));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const startEdit = (year) => {
    setEditingId(year.id);
    setForm({
      year: year.year,
      status: year.status
    });
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-table-section">
        <div className="dashboard-table-header">
          <div>
            <h4>Academic Years Management</h4>
            <span>Manage academic years and assignments ({years.length} years)</span>
          </div>
          <button
            type="button"
            className="add-btn"
            onClick={() => document.getElementById('year-form')?.scrollIntoView({ behavior: 'smooth' })}
            disabled={editingId !== null}
          >
            + Add Academic Year
          </button>
        </div>
        {error && (
          <div style={{ color: '#b00020', marginBottom: '8px' }}>{error}</div>
        )}
        <form id="year-form" className="year-form" onSubmit={e => { e.preventDefault(); editingId ? updateYear() : addYear(); }} style={{marginBottom: '16px'}}>
          <input name="year" value={form.year} onChange={handleChange} placeholder="Academic Year" required />
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button type="submit">{editingId ? 'Update' : 'Add'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ year: '', status: 'Active' }); }}>Cancel</button>}
        </form>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Academic Year</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {years.map((year) => (
              <tr key={year.id}>
                <td>{year.year}</td>
                <td><span className="status active">{year.status}</span></td>
                <td>
                  <button className="action-btn edit" onClick={() => startEdit(year)}>Edit</button>
                  <button className="action-btn delete" onClick={() => deleteYear(year.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default AcademicYears;
