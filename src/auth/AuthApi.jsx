import api from "./Api";

export const loginUser = async (loginData) => {
  try {
    const res = await api.post("/auth/login", loginData);
    console.log("FULL RESPONSE:", res.data);
    const data = res.data;

    // 🔥 Store everything
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("role", data.userResponse.userRole);

    // (if you add subscription later)
    // localStorage.setItem("isSubscribed", data.user.isSubscribed);

    // STORE USERNAME
    localStorage.setItem(
      "username",
      data.userResponse.userName
    );

    // STORE USER ID
    localStorage.setItem(
      "userId",
      data.userResponse.userId
    );

    return data;
  } catch (err) {
    console.error("LOGIN ERROR:", err.response?.data || err.message);
    return null;
  }
};

export const isLoggedIn = () => {
  return !!localStorage.getItem("accessToken");
};

export const logout = async () => {

  try {

    await api.post("/auth/logout");
    localStorage.clear();
  } catch (e) {

    console.log(e);

  }

  localStorage.removeItem("accessToken");
  localStorage.removeItem("role");
  localStorage.removeItem("username");
  localStorage.removeItem("userId");

  window.location.href = "/login";
};

export const forgotPassword = async (email) => {

    const response = await api.post(
        "/auth/forgot-password",
        { email }
    );

    return response.data;

};

export const registerUser = async (userData) => {
  try {
    const res = await api.post("/auth/register", userData);
    return res.data;
  } catch (err) {
    console.error(err);
    return null;
  }
};



