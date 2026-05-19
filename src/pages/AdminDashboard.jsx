import React from "react";
import "../style/AdminDashboard.css";

export default function AdminDashboard() {
  return (
    <div className="admin-container">
      <aside className="sidebar">
        <h2 className="logo">Admin Panel</h2>
        <ul>
          <li>Dashboard</li>
          <li>Manage Books</li>
          <li>Users</li>
          <li>Subscriptions</li>
          <li>Settings</li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="header">
          <h1>Dashboard</h1>
          <button className="logout-btn">Logout</button>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Total Books</h3>
            <p>120</p>
          </div>

          <div className="card">
            <h3>Total Users</h3>
            <p>350</p>
          </div>

          <div className="card">
            <h3>Revenue</h3>
            <p>₹25,000</p>
          </div>
        </section>

        <section className="actions">
          <button className="add-btn">Add Book</button>
          <button className="view-btn">View All Books</button>
        </section>
      </main>
    </div>
  );
}