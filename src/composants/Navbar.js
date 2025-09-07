import React, { useState } from 'react';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
      </div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/register">Register</a></li>
        <li><a href="/login">Login</a></li>
        <li><a href="/dashboard">Dashboard</a></li>
        <li><a href="/healthProfile">HealthProfilePage</a></li>
        <li><a href="/SyncBiometricData">SyncBiometricDataPage</a></li>
        <li><a href="/activity">ActivityPage</a></li>
        <li><a href="/logout">LogoutPage</a></li>

        <li
          className="dropdown"
          onMouseEnter={toggleDropdown}
          onMouseLeave={toggleDropdown}
        >
          <span className="dropdown-toggle">Features</span>
          {dropdownOpen && (
            <ul className="dropdown-menu">
              <li><a href="/goals">Mes Objectifs</a></li>
              <li><a href="/recommendations">Mes Recommandations</a></li>
              <li><a href="/userProgress">Mes Progressions</a></li>
              <li><a href="/settings">Paramètres</a></li>
              <li><a href="/notifications">Notifications</a></li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
