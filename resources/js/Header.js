import React from 'react';
import { FaUserCircle } from 'react-icons/fa';
import '../sass/Header.scss';

function Header() {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h2>University Portal</h2>
        <span>Profile Management System</span>
      </div>
      <div className="header-right">
        <FaUserCircle className="user-icon" />
        <span className="user-name">Ryan Rosales</span>
        <span className="role admin">Admin</span>
        <button className="logout-btn">Logout</button>
      </div>
    </header>
  );
}

export default Header;
