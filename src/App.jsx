import React from "react";
import { Routes, Route } from "react-router-dom";

import "./style/App.css";

import ScrollTop from "./components/ScrollTop";

import UserLayout from "./layout/UserLayout";
import AdminLayout from "./layout/AdminLayout";

import ProtectedRoute from "./auth/ProtectedRoute";

function App() {

  return (
    <>
      <ScrollTop />

      <Routes>

        {/* User Layout */}
        <Route path="/*" element={<UserLayout />} />

        {/* Admin Layout */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminLayout />
            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  );
}

export default App;