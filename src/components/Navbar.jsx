import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-brand">
          <svg className="navbar-logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
            <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
            <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />
          </svg>
          <span>AutoMarket</span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className="navbar-link">Browse</Link>
          {/* {user && ( */}
            <>
              <Link to="/add-vehicle" className="navbar-link">Sell Vehicle</Link>
              <Link to="/my-listings" className="navbar-link">My Listings</Link>
            </>
          {/* )} */}
        </div>

        <div className="navbar-auth">
          {user ? (
            <div className="navbar-user">
              <span className="navbar-user-name">Hi, {user.fullName?.split(' ')[0]}</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Log Out
              </button>
            </div>
          ) : (
            <div className="navbar-auth-buttons">
              <Link to="/login" className="btn btn-secondary">Log In</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
