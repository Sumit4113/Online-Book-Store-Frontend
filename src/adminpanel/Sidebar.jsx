import { Link } from "react-router-dom";
import "../style/Sidebar.css";
import React from "react";


const Sidebar = () => {
    return (
        <div className="admin-container">

            {/* Sidebar */}
            <div className="sidebar">
                <h2 className="logo">BookAdmin</h2>


                <ul className="menu">
                    <li>
                        <Link to="/admin">Dashboard</Link>
                    </li>

                    <li>
                        <Link to="/admin/manage-books">Manage Books</Link>
                    </li>

                    <li><Link to="/admin/User">User</Link></li>
                 
                    <li><Link to="/admin/Payment">Payment</Link></li>
                    <li><Link to="/admin/settings">Settings</Link></li>
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;
