import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleVoice } from "../features/countries/settingsSlice";
import '../assets/styles/settings.css';

const SettingsPanel = ({ onClose }) => {
  const dispatch = useDispatch();
  const { voiceEnabled } = useSelector((state) => state.settings);

  return (
    <div className="settings-overlay">
      <div className="settings-panel">

        <div className="settings-header">
          <h3>⚙️ Settings</h3>
          <button onClick={onClose}>✖</button>
        </div>

        {/* VOICE CONTROL */}
        <div className="setting-item">
          <span>🔊 AI Voice Response</span>

          <label className="switch">
            <input
              type="checkbox"
              checked={voiceEnabled}
              onChange={() => dispatch(toggleVoice())}
            />
            <span className="slider"></span>
          </label>
        </div>

      </div>
    </div>
  );
};

export default SettingsPanel;