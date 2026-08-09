import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../auth/Api";
import "../style/Auth.css";

export default function ResetPassword() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {

            const response = await api.post(
                "/auth/reset-password",
                {
                    token: token,
                    newPassword: password
                }
            );

            alert(response.data);

            navigate("/login");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "Unable to reset password"
            );
        }
    };

    return (

        <section className="authPage">

            <form
                className="authCard"
                onSubmit={handleSubmit}
            >

                <h2>Reset Password</h2>

                <p className="authSub">
                    Enter your new password below.
                </p>

                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Confirm New Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Reset Password
                </button>

            </form>

        </section>
    );
}