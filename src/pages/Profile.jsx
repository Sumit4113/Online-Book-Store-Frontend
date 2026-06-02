import "../style/Profile.css";
import { useState } from "react";
import api from "../auth/Api";

export default function Profile() {

   

    const [formData, setFormData] = useState({
        userName: "",
        userEmail: "",
        userPassword: ""
    });

    // Handle input change
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Submit form
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.userName.trim()) {
            alert("Username is required");
            return;
        }

        if (!formData.userEmail.trim()) {
            alert("Email is required");
            return;
        }

        try {

            const userId = localStorage.getItem("userId");

            const response = await api.put(
                `/auth/update/${userId}`,
                formData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${localStorage.getItem("accessToken")}`
                    }
                }
            );

            console.log(response.data);

            alert("Profile Updated Successfully");

        } catch (error) {

            console.log(error);

            alert("Update Failed");
        }
    };

    return (
        <div className="profile-container">

            <div className="profile-card">

                <div className="right-section">

                    <h1>Edit Profile</h1>

                    <form onSubmit={handleSubmit}>

                        <div className="input-group">
                            <label>Username</label>

                            <input
                                type="text"
                                name="userName"
                                placeholder="Enter username"
                                value={formData.userName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label>Email</label>

                            <input
                                type="email"
                                name="userEmail"
                                placeholder="Enter email"
                                value={formData.userEmail}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="input-group">
                            <label>New Password</label>

                            <input
                                type="password"
                                name="userPassword"
                                placeholder="New password"
                                value={formData.userPassword}
                                onChange={handleChange}
                            />
                        </div>

                        <button type="submit">
                            Save Changes
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
}