import React, { useEffect, useState } from "react";

import "../adminpanelcss/Users.css";

import api from "../auth/Api";

export default function Users() {

  const [users, setUsers] = useState([]);

  // Fetch Users
  const fetchUsers = async () => {

    try {

      const res = await api.get(
        "/admin"
      );

      console.log(res.data);

      setUsers(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // Load Users
  useEffect(() => {
    const getUsers = async () => {
      await fetchUsers();
    };

    getUsers();

  }, []);

  // Delete User
  const deleteUser = async (id) => {
    try {
      await api.delete(`/admin/delete/${id}`);

      setUsers(users.filter(
        user => user.userId !== id
      ));

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="users-container">

      <div className="users-header">
        <h2>Manage Users</h2>
      </div>

      <div className="users-table">

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user, index) => (
              
              <tr key={user.userId}>

                <td>{index + 1}</td>

                <td>{user.userName}</td>

                <td>{user.userEmail}</td>

                <td>{user.userRole}</td>

                <td>

                  <span
                    className={
                      user.status === "Blocked"
                        ? "blocked-status"
                        : "active-status"
                    }
                  >
                    {user.status || "Active"}
                  </span>

                </td>

                <td className="user-actions">

                  <button className="edit-user-btn">
                    Edit
                  </button>


                  <button
                    className="block-user-btn"
                    onClick={() => deleteUser(user.userId)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

