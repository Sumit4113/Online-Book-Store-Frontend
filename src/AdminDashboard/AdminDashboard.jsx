import React from "react";
import "../style/Admin.css";

const usersData = [
  { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", paid: true },
  { id: 2, name: "Ankit Verma", email: "ankit@gmail.com", paid: false },
  { id: 3, name: "Sneha Patel", email: "sneha@gmail.com", paid: true },
  { id: 4, name: "Aman Singh", email: "aman@gmail.com", paid: false },
];

export default function AdminDashboard() {
  const totalUsers = usersData.length;
  const paidUsers = usersData.filter(u => u.paid).length;
  const unpaidUsers = totalUsers - paidUsers;

  return (
    <section className="adminPage">
      <h1 className="adminTitle">Admin Dashboard</h1>

      {/* Stats */}
      <div className="statsGrid">
        <div className="statCard">
          <h3>Total Users</h3>
          <p>{totalUsers}</p>
        </div>

        <div className="statCard paid">
          <h3>Paid Users</h3>
          <p>{paidUsers}</p>
        </div>

        <div className="statCard unpaid">
          <h3>Unpaid Users</h3>
          <p>{unpaidUsers}</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="tableCard">
        <h2>Users List</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {usersData.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`status ${user.paid ? "paid" : "unpaid"}`}>
                    {user.paid ? "Paid" : "Not Paid"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
