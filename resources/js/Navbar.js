import React, { useMemo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../sass/Navbar.scss';
import { FaUserCircle } from 'react-icons/fa';
import axios from 'axios';

function Navbar() {
  const navigate = useNavigate();
  const user = useMemo(() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
  }, []);
  const isAuthed = !!(typeof localStorage !== 'undefined' && localStorage.getItem('token'));

  const logout = () => {
    axios.post('/api/logout').finally(() => {
      try {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } catch {}
      navigate('/login');
    });
  };

  return (
    <div className="navbar-container">
      <header className="navbar-header">
        <div className="navbar-left">
          <div className="navbar-logo">
            <span className="logo-icon">{/* You can use an SVG or icon here */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="8" fill="#6366f1"/><path d="M8 12V10a4 4 0 018 0v2" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="16" r="2" fill="#fff"/></svg>
            </span>
            <div>
              <span className="navbar-title">University Portal</span>
              <span className="navbar-subtitle">Profile Management System</span>
            </div>
          </div>
        </div>
        <div className="navbar-right">
          {isAuthed ? (
            <>
              <span className="navbar-user">{user?.name || 'User'}</span>
              {user?.role && <span className="navbar-role admin">{user.role}</span>}
              {user?.status && <span className="navbar-status active">{user.status}</span>}
            </>
          ) : (
            <span className="navbar-user">Guest</span>
          )}
          <FaUserCircle className="navbar-user-icon" />
          {isAuthed ? (
            <button className="navbar-logout-btn" onClick={logout}>Logout</button>
          ) : (
            <NavLink to="/login" className="navbar-logout-btn">Login</NavLink>
          )}
        </div>
      </header>
      <nav className="navbar-tabs">
        {isAuthed ? (
          <>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'tab active' : 'tab'}>Dashboard</NavLink>
            <NavLink to="/students" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>Students</NavLink>
            <NavLink to="/faculty" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>Faculty</NavLink>
            <NavLink to="/courses" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>Courses</NavLink>
            <NavLink to="/departments" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>Departments</NavLink>
            <NavLink to="/academic-years" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>Academic Years</NavLink>
            <NavLink to="/profile" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>My Profile</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>Login</NavLink>
            <NavLink to="/register" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>Register</NavLink>
          </>
        )}
      </nav>
    </div>
  );
}

export default Navbar;
