import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../auth/AuthApi";
import "../style/Auth.css";

export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        userName: "",
        userEmail: "",
        userPassword: ""
    });

    const [emailError, setEmailError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

        // Remove email error when user starts typing again
        if (e.target.name === "userEmail") {
            setEmailError("");
        }
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setEmailError("");

        try {

            setLoading(true);

            const res = await registerUser(form);

            if (!res) {
                alert("Registration failed");
                return;
            }

            alert("Registration successful 🎉");

            navigate("/login");

        } catch (error) {

            console.log(error);

            const message = error.response?.data;

            if (message === "Email already exists") {

                setEmailError("Email already exists");

            } else if (message === "Email is required") {

                setEmailError("Email is required");

            } else {

                alert("Something went wrong");
            }

        } finally {

            setLoading(false);
        }
    };

    return (
        <section className="authPage">

            <form
                className="authCard"
                onSubmit={handleSubmit}
            >

                <h2>Create Account ✨</h2>

                <p className="authSub">
                    Join our book world
                </p>

                <input
                    type="text"
                    name="userName"
                    placeholder="Full Name"
                    value={form.userName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="userEmail"
                    placeholder="Email address"
                    value={form.userEmail}
                    onChange={handleChange}
                    required
                />

                {emailError && (
                    <p className="fieldError">
                        {emailError}
                    </p>
                )}

                <input
                    type="password"
                    name="userPassword"
                    placeholder="Password"
                    value={form.userPassword}
                    onChange={handleChange}
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <p className="authSwitch">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>

            </form>

        </section>
    );
}