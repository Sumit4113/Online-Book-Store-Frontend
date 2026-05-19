

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/Auth.css";
import { loginUser } from "../auth/AuthApi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser({ email, password });

      if (!data) {
        alert("Invalid credentials");
        return;
      }

      // role-based navigation
      const role = localStorage.getItem("role");

      console.log("ROLE:", role);

      if (role === "ADMIN") {
      console.log("Going to admin page");
        navigate("/admin");
      } else {
      console.log("Going to home page ");
        navigate("/");
      }

    } catch (error) {
      alert("Login failed");
      console.log(error);
    }
  };

  return (
    <section className="authPage">
      <form className="authCard" onSubmit={handleSubmit}>
        <h2>Welcome Back 👋</h2>
        <p className="authSub">Login to continue</p>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <p className="authSwitch">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </section>
  );
}
