import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="logo">
          🌱 EcoFinds
        </Link>
        
        <div className="nav-links">
          <Link to="/">Home</Link>
          
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/my-listings">My Listings</Link>
              <Link to="/add-product">Add Product</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/purchase-history">History</Link>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;