import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import { FaEdit, FaTrash, FaArchive } from 'react-icons/fa';
import '../sass/Navbar.scss';

function Faculty() {
  const [faculty, setFaculty] = useState([]);
  const [archivedFaculty, setArchivedFaculty] = useState([]);
  const [form, setForm] = useState({ number: '', name: '', department: '', position: '', email: '', status: 'Active', academicYear: '' });
  const [academicYears, setAcademicYears] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [view, setView] = useState('active'); // 'active' | 'archived'

  // READ
  useEffect(() => {
    axios.get('/api/faculty')
      .then(response => setFaculty(response.data))
      .catch(error => console.error(error));
    axios.get('/api/faculty-archived')
      .then(response => setArchivedFaculty(response.data))
      .catch(error => console.error(error));
    axios.get('/api/academic-years')
      .then(response => setAcademicYears(response.data))
      .catch(error => console.error(error));
  }, []);

  // CREATE
  const addFaculty = () => {
    axios.post('/api/faculty', form)
      .then(res => {
        setFaculty([...faculty, res.data]);
        setForm({ number: '', name: '', department: '', position: '', email: '', status: 'Active', academicYear: '' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to add faculty.');
        }
      });
  };

  // UPDATE
  const updateFaculty = () => {
    axios.put(`/api/faculty/${editingId}`, form)
      .then(res => {
        setFaculty(faculty.map(f => (f.id === editingId ? res.data : f)));
        setEditingId(null);
        setForm({ number: '', name: '', department: '', position: '', email: '', status: 'Active', academicYear: '' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to update faculty.');
        }
      });
  };

  // ARCHIVE (soft delete)
  const archiveFaculty = (id) => {
    axios.delete(`/api/faculty/${id}`)
      .then(() => {
        setFaculty(faculty.filter(f => f.id !== id));
        // refresh archived list
        axios.get('/api/faculty-archived').then(res => setArchivedFaculty(res.data)).catch(() => {});
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to delete faculty.'));
  };

  // HARD DELETE
  const deleteFaculty = (id) => {
    axios.delete(`/api/faculty/${id}/force`)
      .then(() => {
        setFaculty(faculty.filter(f => f.id !== id));
        setArchivedFaculty(archivedFaculty.filter(f => f.id !== id));
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to permanently delete faculty.'));
  };

  // RESTORE
  const restoreFaculty = (id) => {
    axios.post(`/api/faculty/${id}/restore`)
      .then(res => {
        setArchivedFaculty(archivedFaculty.filter(f => f.id !== id));
        setFaculty(prev => [...prev, res.data]);
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to restore faculty.'));
  };

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  // Start editing
  const startEdit = (member) => {
    setEditingId(member.id);
    setForm({
      number: member.number,
      name: member.name,
      department: member.department,
      position: member.position,
      email: member.email,
      status: member.status,
      academicYear: member.academicYear || ''
    });
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-table-section">
        <div className="dashboard-table-header">
          <div>
            <h4>Faculty Management</h4>
            <span>
              Manage faculty profiles and assignments ({view === 'active' ? faculty.length : archivedFaculty.length} {view === 'active' ? 'active faculty' : 'archived'})
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button
              type="button"
              className={`tab-switch ${view === 'active' ? 'active' : ''}`}
              onClick={() => setView('active')}
            >
              Active
            </button>
            <button
              type="button"
              className={`tab-switch ${view === 'archived' ? 'active' : ''}`}
              onClick={() => setView('archived')}
            >
              Archived
            </button>
            {view === 'active' && (
              <button
                type="button"
                className="add-btn"
                onClick={() => document.getElementById('faculty-form')?.scrollIntoView({ behavior: 'smooth' })}
                disabled={editingId !== null}
              >
                + Add Faculty
              </button>
            )}
          </div>
        </div>
        {error && (
          <div style={{ color: '#b00020', marginBottom: '8px' }}>{error}</div>
        )}
        {view === 'active' && (
          <form id="faculty-form" className="faculty-form" onSubmit={e => { e.preventDefault(); editingId ? updateFaculty() : addFaculty(); }} style={{marginBottom: '16px'}}>
            <input name="number" value={form.number} onChange={handleChange} placeholder="Employee Number" required />
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
            <input name="department" value={form.department} onChange={handleChange} placeholder="Department" required />
            <input name="position" value={form.position} onChange={handleChange} placeholder="Position" required />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <select name="academicYear" value={form.academicYear} onChange={handleChange} required>
              <option value="">Select Academic Year</option>
              {academicYears.map((y) => (
                <option key={y.id} value={y.year}>{y.year}</option>
              ))}
            </select>
            <button type="submit">{editingId ? 'Update' : 'Add'}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ number: '', name: '', department: '', position: '', email: '', status: 'Active', academicYear: '' }); }}>Cancel</button>}
          </form>
        )}
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Employee Number</th>
              <th>Name</th>
              {view === 'active' && <th>Department</th>}
              {view === 'active' && <th>Position</th>}
              {view === 'active' && <th>Email</th>}
              <th>Status</th>
              <th>Academic Year</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {(view === 'active' ? faculty : archivedFaculty).map((member) => (
              <tr key={member.id}>
                <td><b>{member.number}</b></td>
                <td>{member.name}</td>
                {view === 'active' && <td>{member.department}</td>}
                {view === 'active' && <td>{member.position}</td>}
                {view === 'active' && <td>{member.email}</td>}
                <td><span className="status active">{member.status}</span></td>
                <td>{member.academicYear || '-'}</td>
                <td>
                  {view === 'active' ? (
                    <>
                      <button className="action-btn edit" title="Edit" onClick={() => startEdit(member)}><FaEdit /></button>
                      <button className="action-btn delete" title="Delete" onClick={() => deleteFaculty(member.id)}><FaTrash /></button>
                      <button className="action-btn" title="Archive" onClick={() => archiveFaculty(member.id)}><FaArchive /></button>
                    </>
                  ) : (
                    <button className="action-btn" title="Restore" onClick={() => restoreFaculty(member.id)}>Restore</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Faculty;
