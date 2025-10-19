import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

function ArchivedStudents() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/students-archived')
      .then(res => setStudents(res.data))
      .catch(err => setError(err.response?.data?.message || 'Failed to load archived students.'));
  }, []);

  const restoreStudent = (id) => {
    axios.post(`/api/students/${id}/restore`)
      .then(res => {
        setStudents(students.filter(s => s.id !== id));
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to restore student.'));
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-table-section">
        <div className="dashboard-table-header">
          <div>
            <h4>Archived Students</h4>
            <span>{students.length} archived</span>
          </div>
        </div>
        {error && <div style={{ color: '#b00020', marginBottom: '8px' }}>{error}</div>}
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Student Number</th>
              <th>Name</th>
              <th>Academic Year</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.number}</td>
                <td>{s.name}</td>
                <td>{s.academicYear || '-'}</td>
                <td>
                  <button className="action-btn" onClick={() => restoreStudent(s.id)}>Restore</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default ArchivedStudents;
