import React from 'react';
import '../assets/styles/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">

       <h2 className="logo">Nation Explorer</h2>
      <div className="nav-icons">
        <span className="icon">🎤</span>
        <span className="icon">⚙</span>
      </div>

     
    </nav>
  );
};

export default Navbar;