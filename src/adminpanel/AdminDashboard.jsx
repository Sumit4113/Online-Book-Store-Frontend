import React, { useEffect, useState } from "react";

import "../style/AdminDashboard.css";

import api from "../auth/Api";

export default function AdminDashboard() {

  const [stats, setStats] = useState([]);


  const fetchDashboardStats = async () => {

    try {

      const res = await api.get(
        "/admin/counts"
      );

      const data = res.data;

      setStats([
        {
          label: "Total Users",
          value: data.totalUsers,
          color: "#3498db"
        },
        {
          label: "Active Books",
          value: data.totalBooks,
          color: "#27ae60"
        },
        
        {
          label: "Revenue",
          value: data.revenue,
          color: "#f39c12"
        }
      ]);

    } catch (error) {

      console.log(error);

    }
  };


  const [activities, setActivities] = useState([]);


  const fetchActivities = async () => {

    try {

      const res = await api.get(
        "/admin/recent-users"
      );

      setActivities(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    const loadDashboard = async () => {
      await fetchDashboardStats();
    };

    loadDashboard();

    const fetchactivity = async () => {
      await fetchActivities();
    };

    fetchactivity();


  }, []);



  // Logout
  const logout = () => {

    localStorage.clear();

    window.location.href = "/login";
  };

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">

        <h2 className="dashboard-title">
          Dashboard
        </h2>

        <div className="admin-actions">

          {/* Profile Icon */}
          <div className="profile-icon">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21a8 8 0 0 0-16 0"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>

          </div>

          {/* Logout Button */}
          <button
            className="logout-btn"
            onClick={logout}
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>

              <polyline points="16 17 21 12 16 7"></polyline>

              <line
                x1="21"
                y1="12"
                x2="9"
                y2="12"
              ></line>
            </svg>

            Logout

          </button>

        </div>

      </div>

      {/* Dynamic Stats */}
      <div className="stats-grid">

        {stats.map((stat, index) => (

          <div
            key={index}
            className="stat-card"
            style={{
              borderLeftColor: stat.color
            }}
          >

            <p className="stat-label">
              {stat.label}
            </p>

            <p className="stat-value">
              {stat.value}
            </p>

          </div>

        ))}

      </div>

      {/* Recent Activity */}
      <div className="activity-list">

        {activities.map((activity, index) => (

          <div
            className="activity-item"
            key={index}
          >

            <span
              className="activity-dot"
              style={{
                backgroundColor:
                  activity.message.includes("registered")
                    ? "#3498db"
                    : "#27ae60"
              }}
            ></span>

            <div className="activity-text">

              <p className="activity-title">
                {activity.message}
              </p>

              <p className="activity-time">

                {
                  new Date(activity.time)
                    .toLocaleString()
                }

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
