import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logoutUser } from '../api';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">📚</span>
        <span className="brand-name">LibraryMS</span>
      </div>

      <div className="navbar-links">
        <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>
          🏠 Dashboard
        </Link>
        <Link to="/books" className={`nav-link ${isActive('/books')}`}>
          📖 Books
        </Link>
        <Link to="/books/add" className={`nav-link ${isActive('/books/add')}`}>
          ➕ Add Book
        </Link>
      </div>

      <div className="navbar-user">
        <span className="user-greeting">👤 {user.username}</span>
        <button className="btn btn-outline btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
