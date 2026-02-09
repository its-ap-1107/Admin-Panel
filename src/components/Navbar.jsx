import React, { useState, useContext } from 'react';
import '../index.css';
import { AuthContext } from '../context/AuthProvider';
import { useNavigate } from 'react-router-dom';


const Navbar = () => {
    const navigate = useNavigate();
  const { authCredentials, logout } = useContext(AuthContext);
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => setShowDropdown(prev => !prev);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setShowDropdown(false);

  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h3>Admin Panel</h3>
      </div>

      <div className="navbar-right">
        <div className="user-avatar" onClick={toggleDropdown}>
          <span role="img" aria-label="user">👤</span>
        </div>

        {showDropdown && (
          <div className="user-dropdown">
            <div className="user-info">
              <p><strong>{authCredentials?.name || 'Admin'}</strong></p>
              <p>{authCredentials?.email || 'admin@example.com'}</p>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
