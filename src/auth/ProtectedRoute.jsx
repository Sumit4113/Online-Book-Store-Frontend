import { Navigate } from "react-router-dom";
import { isLoggedIn } from "./AuthApi";

const ProtectedRoute = ({ children, role }) => {
  const userRole = localStorage.getItem("role");

  // 🔐 Not logged in
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  // ⏳ Wait until role is available
  if (!userRole) {
    return <div>Loading...</div>;
  }

  if(role == "Admin"){
    return <Navigate to="/admin" replace/>
  }

  // 🔥 Role check
  if (role && role !== userRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;