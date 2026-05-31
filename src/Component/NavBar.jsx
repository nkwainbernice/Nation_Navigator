import React from 'react';
import '../assets/styles/Navbar.css';

import Microphone from './Microphone';

const Navbar = () => {
  return (
    <nav className="navbar">

       <h2 className="logo">Nation Explorer</h2>
      <div className="nav-icons">
       <Microphone />
        <span className="icon">⚙</span>
      </div>
   
     
    </nav>
  );
};

export default Navbar;