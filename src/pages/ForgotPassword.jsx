import React, { useState } from "react";
import { forgotPassword } from "../auth/AuthApi";
import "../style/Auth.css";

export default function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const message = await forgotPassword(email);

            alert(message);

            setEmail("");

        } catch (error) {

            console.log(error);

            alert("Unable to process request.");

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

                <h2>Forgot Password</h2>

                <p className="authSub">
                    Enter your registered email address.
                </p>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading ? (
                        <span className="loadingContent">
                            <span className="spinner"></span>
                            Sending...
                        </span>
                    ) : (
                        "Send Reset Link"
                    )}

                </button>

            </form>

        </section>
    );
}