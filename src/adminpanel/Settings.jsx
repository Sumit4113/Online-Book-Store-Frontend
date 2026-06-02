import React, { useState } from "react";
import "../style/Setting.css";

export default function Settings() {

  const [settings, setSettings] = useState({
    storeName: "Online Book Store",
    email: "admin@gmail.com",
    darkMode: false,
    notifications: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings Saved Successfully");
  };

  return (
    <div className="settings-container">

      <h2>Admin Settings</h2>

      <form className="settings-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Store Name</label>

          <input
            type="text"
            name="storeName"
            value={settings.storeName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Admin Email</label>

          <input
            type="email"
            name="email"
            value={settings.email}
            onChange={handleChange}
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            name="darkMode"
            checked={settings.darkMode}
            onChange={handleChange}
          />

          <label>Enable Dark Mode</label>
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            name="notifications"
            checked={settings.notifications}
            onChange={handleChange}
          />

          <label>Email Notifications</label>
        </div>

        <button type="submit" className="save-btn">
          Save Settings
        </button>

      </form>
    </div>
  );
}
