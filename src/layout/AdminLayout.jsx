import React from "react";
import { Routes, Route } from "react-router-dom";
import ManageBooks from "../adminpanel/ManageBooks";
import Settings from "../adminpanel/Settings";
import Sidebar from "../adminpanel/Sidebar";
import "./AdminLayout.css";
import Users from "../adminpanel/Users"; 

 import Payments from "../adminpanel/Payments";
import AdminDashboard from "../adminpanel/AdminDashboard";
import AddBook from "../adminpanel/AddBooks";
// import AddBook from "../pages/AddBook";

const AdminLayout = () => {
  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <Sidebar />

      {/* Admin Pages */}
      <div className="admin-content">

        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/manage-books" element={<ManageBooks />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/user" element={<Users />} /> 
         
         <Route path="/payment" element={<Payments />} />
         <Route path="/addBooks" element={<AddBook />}/>

        </Routes>

      </div>

    </div>
  );
};

export default AdminLayout;