import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px 5%',
    background: '#fff',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    alignItems: 'center'
  };

  const linkStyle = {
    textDecoration: 'none',
    color: '#333',
    fontWeight: '600',
    marginLeft: '25px'
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#007bff', textDecoration: 'none'}}>
        Brand
      </Link>
      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/cart" style={linkStyle}>Cart 🛒</Link>
        <Link to="/login" style={linkStyle}>Login 👤</Link>
      </div>
    </nav>
  );
};

export default Navbar;