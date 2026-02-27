import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav className="navbar">
        <NavLink to="/dashboard" className="navbar-brand">CareerMap</NavLink>
        <div className="navbar-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/skills">Skill Gap</NavLink>
          <NavLink to="/history">History</NavLink>
          <NavLink to="/learning-path">Learning Path</NavLink>
          <NavLink to="/job-market">Job Market</NavLink>
        </div>
        <div className="navbar-end">
          <NavLink to="/profile" className="navbar-avatar" title="My Profile">
            {user?.name?.[0]?.toUpperCase() ?? '?'}
          </NavLink>
          <button className="ghost" onClick={handleLogout}>Logout</button>
        </div>
      </nav>
      <main className="page-container">
        {children}
      </main>
    </>
  );
}
