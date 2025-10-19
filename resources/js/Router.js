import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './Dashboard';
import Students from './Students';
import Faculty from './Faculty';
import ArchivedStudents from './ArchivedStudents';
import ArchivedFaculty from './ArchivedFaculty';
import Departments from './Departments';
import Courses from './Courses';
import AcademicYears from './AcademicYears';
import Profile from './Profile';
import Login from './Login';
import Register from './Register';

const RequireAuth = ({ children }) => {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/students" element={<RequireAuth><Students /></RequireAuth>} />
        <Route path="/faculty" element={<RequireAuth><Faculty /></RequireAuth>} />
        <Route path="/students/archived" element={<RequireAuth><ArchivedStudents /></RequireAuth>} />
        <Route path="/faculty/archived" element={<RequireAuth><ArchivedFaculty /></RequireAuth>} />
        <Route path="/departments" element={<RequireAuth><Departments /></RequireAuth>} />
        <Route path="/courses" element={<RequireAuth><Courses /></RequireAuth>} />
        <Route path="/academic-years" element={<RequireAuth><AcademicYears /></RequireAuth>} />
        <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
      </Routes>
    </Router>
  );
}

export default AppRouter;
