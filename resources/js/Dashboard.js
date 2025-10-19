import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import { FaUserGraduate, FaUserTie, FaBuilding, FaBook, FaCalendarAlt } from 'react-icons/fa';
import '../sass/Navbar.scss';

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [academicYears, setAcademicYears] = useState([]);

  // READ
  useEffect(() => {
    axios.get('/api/students')
      .then(response => setStudents(response.data))
      .catch(error => console.error(error));

    axios.get('/api/departments')
      .then(response => setDepartments(response.data))
      .catch(error => console.error(error));

    axios.get('/api/courses')
      .then(response => setCourses(response.data))
      .catch(error => console.error(error));

    axios.get('/api/faculty')
      .then(response => setFaculty(response.data))
      .catch(error => console.error(error));

    axios.get('/api/academic-years')
      .then(response => setAcademicYears(response.data))
      .catch(error => console.error(error));
  }, []);

  // Students overview count only; full management moved to /students

  return (
    <div className="dashboard-container">
      <Navbar />
      <section className="dashboard-welcome">
        <h3>Administration Dashboard</h3>
        <span>Welcome, System Administrator RyanVon</span>
        <div className="dashboard-status">
          <span className="badge admin">Administrator</span>
          <span className="badge active">Active</span>
        </div>
      </section>
      <section className="dashboard-cards">
        <div className="card">
          <FaUserGraduate className="card-icon" />
          <span>Students</span>
          <h4>{students.length}</h4>
        </div>
        <div className="card">
          <FaUserTie className="card-icon" />
          <span>Faculty</span>
          <h4>{faculty.length}</h4>
        </div>
        <div className="card">
          <FaBuilding className="card-icon" />
          <span>Departments</span>
          <h4>{departments.length}</h4>
        </div>
        <div className="card">
          <FaBook className="card-icon" />
          <span>Courses</span>
          <h4>{courses.length}</h4>
        </div>
        <div className="card">
          <FaCalendarAlt className="card-icon" />
          <span>Academic Year</span>
          <h4>{(academicYears.find(y => y.status === 'Active')?.year) || (academicYears[0]?.year) || 'N/A'}</h4>
        </div>
      </section>
      {/* Student management moved to /students */}
    </div>
  );
}

export default Dashboard;
