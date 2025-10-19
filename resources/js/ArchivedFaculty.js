import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

function ArchivedFaculty() {
  const [faculty, setFaculty] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/faculty-archived')
      .then(res => setFaculty(res.data))
      .catch(err => setError(err.response?.data?.message || 'Failed to load archived faculty.'));
  }, []);

  const restoreFaculty = (id) => {
    axios.post(`/api/faculty/${id}/restore`)
      .then(res => {
        setFaculty(faculty.filter(f => f.id !== id));
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to restore faculty.'));
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-table-section">
        <div className="dashboard-table-header">
          <div>
            <h4>Archived Faculty</h4>
            <span>{faculty.length} archived</span>
          </div>
        </div>
        {error && <div style={{ color: '#b00020', marginBottom: '8px' }}>{error}</div>}
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Employee Number</th>
              <th>Name</th>
              <th>Academic Year</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map((m) => (
              <tr key={m.id}>
                <td>{m.number}</td>
                <td>{m.name}</td>
                <td>{m.academicYear || '-'}</td>
                <td>
                  <button className="action-btn" onClick={() => restoreFaculty(m.id)}>Restore</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default ArchivedFaculty;
