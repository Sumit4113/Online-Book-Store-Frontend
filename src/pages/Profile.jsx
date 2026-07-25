import "../style/Profile.css";
import { useEffect, useState } from "react";
import api from "../auth/Api";

export default function Profile() {
console.log("Its checking page all working or not profile");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [user, setUser] = useState(null);

    const [formData, setFormData] = useState({
        userName: "",
        userEmail: "",
        userPassword: ""
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {

        try {

            const userId = localStorage.getItem("userId");

            const response = await api.get(`/auth/profile/${userId}`);

            setUser(response.data);

            setFormData({
                userName: response.data.userName,
                userEmail: response.data.userEmail,
                userPassword: ""
            });

        } catch (err) {

            console.log(err);

            alert("Unable to load profile");

        } finally {

            setLoading(false);

        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setSaving(true);

        try {

            const userId = localStorage.getItem("userId");

            await api.put(
                `/auth/update/${userId}`,
                formData
            );

            alert("Profile Updated Successfully");

            loadProfile();

        } catch (err) {

            console.log(err);

            alert("Update Failed");

        } finally {

            setSaving(false);

        }

    };

    if (loading) {

        return (
            <div className="profile-loading">

                <div className="spinner"></div>

                <h2>Loading Profile...</h2>

            </div>
        );

    }

    return (

        <div className="profile-container">

            <div className="profile-card">

                <div className="profile-info">

                    <div className="avatar">

                        {user.userName.charAt(0).toUpperCase()}

                    </div>

                    <h2>{user.userName}</h2>

                    <p>{user.userEmail}</p>

                    <span className="role">
                        {user.role}
                    </span>

                </div>

                <div className="right-section">

                    <h1>Edit Profile</h1>

                    <form onSubmit={handleSubmit}>

                        <div className="input-group">

                            <label>Username</label>

                            <input
                                type="text"
                                name="userName"
                                value={formData.userName}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="input-group">

                            <label>Email</label>

                            <input
                                type="email"
                                name="userEmail"
                                value={formData.userEmail}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="input-group">

                            <label>New Password</label>

                            <input
                                type="password"
                                name="userPassword"
                                placeholder="Leave empty to keep current password"
                                value={formData.userPassword}
                                onChange={handleChange}
                            />

                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                        >

                            {saving
                                ? "Saving..."
                                : "Save Changes"}

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}