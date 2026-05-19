import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../auth/AuthApi";
import { useNavigate } from "react-router-dom";
import "../style/Auth.css";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
  userName: "",
  userEmail: "",
  userPassword: ""
  
});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await registerUser(form);

      if (!res) {
        alert("Registration failed");
        return;
      }

      alert("Registration successful 🎉");
      navigate("/login");

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <section className="authPage">
      <form className="authCard" onSubmit={handleSubmit}>
        <h2>Create Account ✨</h2>
        <p className="authSub">Join our book world</p>

        <input
          type="text"
          name="userName"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="userEmail"
          placeholder="Email address"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="userPassword"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        <p className="authSwitch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
}
