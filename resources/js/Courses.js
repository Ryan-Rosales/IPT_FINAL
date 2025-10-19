import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import '../sass/Navbar.scss';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ name: '', code: '', department_id: '', status: 'Active' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/courses')
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
    
    axios.get('/api/departments')
      .then(res => setDepartments(res.data))
      .catch(err => console.error(err));
  }, []);

  const addCourse = () => {
    axios.post('/api/courses', form)
      .then(res => {
        setCourses([...courses, res.data]);
        setForm({ name: '', code: '', department_id: '', status: 'Active' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to add course.');
        }
      });
  };

  const updateCourse = () => {
    axios.put(`/api/courses/${editingId}`, form)
      .then(res => {
        setCourses(courses.map(c => (c.id === editingId ? res.data : c)));
        setEditingId(null);
        setForm({ name: '', code: '', department_id: '', status: 'Active' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to update course.');
        }
      });
  };

  const deleteCourse = (id) => {
    axios.delete(`/api/courses/${id}`)
      .then(() => {
        setCourses(courses.filter(c => c.id !== id));
        setError('');
      })
      .catch(err => {
        setError(err.response?.data?.message || 'Failed to delete course.');
      });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const startEdit = (course) => {
    setEditingId(course.id);
    setForm({
      name: course.name,
      code: course.code,
      department_id: course.department_id || '',
      status: course.status
    });
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-table-section">
        <div className="dashboard-table-header">
          <div>
            <h4>Courses Management</h4>
            <span>Manage course profiles and assignments ({courses.length} courses)</span>
          </div>
          <button
            type="button"
            className="add-btn"
            onClick={() => document.getElementById('course-form')?.scrollIntoView({ behavior: 'smooth' })}
            disabled={editingId !== null}
          >
            + Add Course
          </button>
        </div>
        {error && (
          <div style={{ color: '#b00020', marginBottom: '8px' }}>{error}</div>
        )}
        <form id="course-form" className="course-form" onSubmit={e => { e.preventDefault(); editingId ? updateCourse() : addCourse(); }} style={{marginBottom: '16px'}}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Course Name" required />
          <input name="code" value={form.code} onChange={handleChange} placeholder="Course Code" required />
          <select name="department_id" value={form.department_id} onChange={handleChange} required>
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept.id} value={dept.id}>{dept.name}</option>
            ))}
          </select>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button type="submit">{editingId ? 'Update' : 'Add'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', code: '', department_id: '', status: 'Active' }); }}>Cancel</button>}
        </form>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.name}</td>
                <td>{course.code}</td>
                <td>{course.department ? course.department.name : 'N/A'}</td>
                <td><span className="status active">{course.status}</span></td>
                <td>
                  <button className="action-btn edit" onClick={() => startEdit(course)}>Edit</button>
                  <button className="action-btn delete" onClick={() => deleteCourse(course.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Courses;
