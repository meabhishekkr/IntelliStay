// frontend/src/components/Navbar.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css'; // ✅ import the CSS
import profileIcon from '../assets/profile.png';
import logo from '../assets/logo.jpg';

const Navbar = () => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const token = localStorage.getItem('token');
  let isAdmin = false;
  let userName = '';

  if (token) {
    try {
      const decodedToken = JSON.parse(atob(token.split('.')[1]));
      isAdmin = decodedToken.role === 'admin';
      userName = decodedToken.name || decodedToken.email?.split('@')[0];
    } catch (err) {
      console.error('Invalid token:', err);
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    alert('You have logged out successfully');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className='logo-title'>
      <img src={logo} alt="logo" className="logo"/>
      <h1 className="navbar-title">IntelliStay</h1>
      </div>
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        {!token ? (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        ) : (
          <div className="profile-container">
            <div onClick={() => setDropdownOpen(!dropdownOpen)} className="profile-toggle">
              <img src={profileIcon} alt="Profile" className="profile-icon" />
              <span className="user-name">{userName}</span>
            </div>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <span className="dropdown-username">{userName}</span>
                <Link to="/my-bookings" className="dropdown-item" onClick={() => setDropdownOpen(false)}>My Bookings</Link>
                {isAdmin && (
                  <Link to="/admin" className="dropdown-item" onClick={() => setDropdownOpen(false)}>Admin Panel</Link>
                )}
                <button className="dropdown-item logout" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
