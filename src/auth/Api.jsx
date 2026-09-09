import axios from "axios";

const api = axios.create({
  baseURL: "https://onlinebookstore-1-uxex.onrender.com/",
  withCredentials: true
});


// =====================================================
// REQUEST INTERCEPTOR
// =====================================================

api.interceptors.request.use((config) => {

  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


// =====================================================
// RESPONSE INTERCEPTOR
// =====================================================

api.interceptors.response.use(

  (response) => response,

  async (error) => {

    const originalRequest = error.config;

    // No response from server
    if (!error.response) {
      return Promise.reject(error);
    }

    const status = error.response.status;

    // URL of the failed request
    const requestUrl = originalRequest?.url || "";


    // =================================================
    // DO NOT REFRESH TOKEN FOR AUTHENTICATION REQUESTS
    // =================================================

    const isAuthRequest =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register") ||
      requestUrl.includes("/auth/forgot-password") ||
      requestUrl.includes("/auth/reset-password") ||
      requestUrl.includes("/auth/refresh");


    // =================================================
    // REFRESH ACCESS TOKEN
    // =================================================

    if (
      status === 401 &&
      !originalRequest._retry &&
      !isAuthRequest
    ) {

      originalRequest._retry = true;

      try {

        const response = await axios.post(
          "https://onlinebookstore-1-uxex.onrender.com/auth/refresh",
          {},
          {
            withCredentials: true
          }
        );

        const newAccessToken =
          response.data.accessToken;


        // Save new access token
        localStorage.setItem(
          "accessToken",
          newAccessToken
        );


        // Add new token to original request
        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;


        // Retry original request
        return api(originalRequest);

      } catch (refreshError) {

        console.log(
          "Refresh token failed:",
          refreshError
        );

        localStorage.clear();

        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }


    // Normal error
    return Promise.reject(error);
  }
);


export default api;

