import axios from "axios";

const api = axios.create({
  baseURL: "https://onlinebookstore-22vy.onrender.com/",
  withCredentials: true
});

//https://onlinebookstore-22vy.onrender.com

api.interceptors.request.use((config) => {

  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});



api.interceptors.response.use(

  (response) => response,

  async (error) => {

    const originalRequest = error.config;

    // Access token expired
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {

      originalRequest._retry = true;

      try {

        // Request new access token
        const response = await axios.post(
          "https://onlinebookstore-22vy.onrender.com/auth/refresh",
          {},
          {
            withCredentials: true
          }
        );

        //https://onlinebookstore-22vy.onrender.com/auth/refresh

        const newAccessToken =
          response.data.accessToken;

        // Save new access token
        localStorage.setItem(
          "accessToken",
          newAccessToken
        );

        // Retry original request
        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        return api(originalRequest);

      } catch (refreshError) {

        // Refresh token also expired
        localStorage.clear();

        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;