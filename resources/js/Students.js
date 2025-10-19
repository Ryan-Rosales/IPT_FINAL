import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import { FaEdit, FaTrash, FaArchive } from 'react-icons/fa';
import '../sass/Navbar.scss';

function Students() {
  const [students, setStudents] = useState([]);
  const [archivedStudents, setArchivedStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ number: '', name: '', department_id: '', course_id: '', yearLevel: '', academicYear: '', status: 'Active' });
  const [academicYears, setAcademicYears] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [view, setView] = useState('active'); // 'active' | 'archived'

  // READ
  useEffect(() => {
    axios.get('/api/students')
      .then(response => setStudents(response.data))
      .catch(error => console.error(error));

    axios.get('/api/students-archived')
      .then(response => setArchivedStudents(response.data))
      .catch(error => console.error(error));

    axios.get('/api/departments')
      .then(response => setDepartments(response.data))
      .catch(error => console.error(error));

    axios.get('/api/courses')
      .then(response => setCourses(response.data))
      .catch(error => console.error(error));

    axios.get('/api/academic-years')
      .then(response => setAcademicYears(response.data))
      .catch(error => console.error(error));
  }, []);

  // CREATE
  const addStudent = () => {
    axios.post('/api/students', form)
      .then(res => {
        setStudents([...students, res.data]);
        setForm({ number: '', name: '', department_id: '', course_id: '', yearLevel: '', academicYear: '', status: 'Active' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to add student.');
        }
      });
  };

  // UPDATE
  const updateStudent = () => {
    axios.put(`/api/students/${editingId}`, form)
      .then(res => {
        setStudents(students.map(s => (s.id === editingId ? res.data : s)));
        setEditingId(null);
        setForm({ number: '', name: '', department_id: '', course_id: '', yearLevel: '', academicYear: '', status: 'Active' });
        setError('');
      })
      .catch(err => {
        const resp = err.response;
        if (resp && resp.status === 422 && resp.data && resp.data.errors) {
          const msgs = Object.values(resp.data.errors).flat().join(' ');
          setError(msgs || 'Validation failed.');
        } else {
          setError(resp?.data?.message || 'Failed to update student.');
        }
      });
  };

  // ARCHIVE (soft delete)
  const archiveStudent = (id) => {
    axios.delete(`/api/students/${id}`)
      .then(() => {
        setStudents(students.filter(s => s.id !== id));
        // Move to archived list by refetching or optimistic update
        axios.get('/api/students-archived')
          .then(res => setArchivedStudents(res.data))
          .catch(() => {});
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to delete student.'));
  };

  // HARD DELETE
  const deleteStudent = (id) => {
    axios.delete(`/api/students/${id}/force`)
      .then(() => {
        setStudents(students.filter(s => s.id !== id));
        setArchivedStudents(archivedStudents.filter(s => s.id !== id));
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to permanently delete student.'));
  };

  // RESTORE
  const restoreStudent = (id) => {
    axios.post(`/api/students/${id}/restore`)
      .then(res => {
        // Remove from archived and add back to active list
        setArchivedStudents(archivedStudents.filter(s => s.id !== id));
        setStudents(prev => [...prev, res.data]);
        setError('');
      })
      .catch(err => setError(err.response?.data?.message || 'Failed to restore student.'));
  };

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  // When department changes, clear course if it no longer matches
  useEffect(() => {
    if (!form.department_id) return;
    const match = courses.find(c => String(c.id) === String(form.course_id));
    if (match && String(match.department_id) !== String(form.department_id)) {
      setForm(prev => ({ ...prev, course_id: '' }));
    }
  }, [form.department_id, courses]);

  // Start editing
  const startEdit = (student) => {
    setEditingId(student.id);
    setForm({
      number: student.number,
      name: student.name,
      department_id: student.department ? student.department.id : '',
      course_id: student.course ? student.course.id : '',
      yearLevel: student.yearLevel,
      academicYear: student.academicYear,
      status: student.status
    });
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-table-section">
        <div className="dashboard-table-header">
          <div>
            <h4>Student Management</h4>
            <span>
              Manage student profiles and enrollment ({view === 'active' ? students.length : archivedStudents.length} {view === 'active' ? 'students' : 'archived'})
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
                onClick={() => document.getElementById('student-form')?.scrollIntoView({ behavior: 'smooth' })}
                disabled={editingId !== null}
              >
                + Add Student
              </button>
            )}
          </div>
        </div>
        {view === 'active' && (
          <>
            <div className="dashboard-search">
              <input type="text" placeholder="Search students..." />
            </div>
            <form id="student-form" className="student-form" onSubmit={e => { e.preventDefault(); editingId ? updateStudent() : addStudent(); }} style={{marginBottom: '16px'}}>
              {error && (
                <div style={{ color: '#b00020', marginBottom: '8px' }}>{error}</div>
              )}
              <input name="number" value={form.number} onChange={handleChange} placeholder="Student Number" required />
              <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
              <select name="department_id" value={form.department_id} onChange={handleChange} required>
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </select>
              <select name="course_id" value={form.course_id} onChange={handleChange} required>
                <option value="">Select Course</option>
                {courses
                  .filter(course => !form.department_id || String(course.department_id) === String(form.department_id))
                  .map((course) => (
                    <option key={course.id} value={course.id}>{course.name}</option>
                  ))}
              </select>
              <input name="yearLevel" value={form.yearLevel} onChange={handleChange} placeholder="Year Level" required />
              <select name="academicYear" value={form.academicYear} onChange={handleChange} required>
                <option value="">Select Academic Year</option>
                {academicYears.map((y) => (
                  <option key={y.id} value={y.year}>{y.year}</option>
                ))}
              </select>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <button type="submit">{editingId ? 'Update' : 'Add'}</button>
              {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ number: '', name: '', department_id: '', course_id: '', yearLevel: '', academicYear: '', status: 'Active' }); }}>Cancel</button>}
            </form>
          </>
        )}

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Student Number</th>
              <th>Name</th>
              {view === 'active' && <th>Department</th>}
              {view === 'active' && <th>Course</th>}
              {view === 'active' && <th>Year Level</th>}
              <th>Academic Year</th>
              {view === 'active' && <th>Status</th>}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {(view === 'active' ? students : archivedStudents).map((student) => (
              <tr key={student.id}>
                <td>{student.number}</td>
                <td>{student.name}</td>
                {view === 'active' && <td>{student.department ? student.department.name : 'N/A'}</td>}
                {view === 'active' && <td>{student.course ? student.course.name : 'N/A'}</td>}
                {view === 'active' && <td>{student.yearLevel}</td>}
                <td>{student.academicYear}</td>
                {view === 'active' && <td><span className="status active">{student.status}</span></td>}
                <td>
                  {view === 'active' ? (
                    <>
                      <button className="action-btn edit" title="Edit" onClick={() => startEdit(student)}><FaEdit /></button>
                      <button className="action-btn delete" title="Delete" onClick={() => deleteStudent(student.id)}><FaTrash /></button>
                      <button className="action-btn" title="Archive" onClick={() => archiveStudent(student.id)}><FaArchive /></button>
                    </>
                  ) : (
                    <button className="action-btn" title="Restore" onClick={() => restoreStudent(student.id)}>Restore</button>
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

export default Students;
