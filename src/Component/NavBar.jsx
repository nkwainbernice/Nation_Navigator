import React, { useState } from "react";
import "../assets/styles/Navbar.css";

import Microphone from "./Microphone";
import SettingsPanel from "./SettingsPanel";

const Navbar = () => {
  const [openSettings, setOpenSettings] = useState(false);

  return (
    <>
      <nav className="navbar">
        <h2 className="logo">Nation Explorer</h2>

        <div className="nav-icons">
          <Microphone />

          <span
            className="settings-icon"
            onClick={() => setOpenSettings(true)}
          >
            ⚙
          </span>
        </div>
      </nav>

      {openSettings && (
        <SettingsPanel onClose={() => setOpenSettings(false)} />
      )}
    </>
  );
};

export default Navbar;