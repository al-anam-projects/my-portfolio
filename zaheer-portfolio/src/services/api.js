
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        Accept: "application/json",
    },
    timeout: 20000,
});

// =========================================
// REQUEST INTERCEPTOR
// =========================================

api.interceptors.request.use(
    (config) => {
        const token =
            localStorage.getItem("mzh-token") ||
            sessionStorage.getItem("mzh-token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Remove default JSON Content-Type for FormData.
        // Browser/Axios will automatically set multipart boundary.
        if (config.data instanceof FormData) {
            delete config.headers["Content-Type"];
            delete config.headers["content-type"];
        } else if (config.data !== undefined) {
            config.headers["Content-Type"] = "application/json";
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// =========================================
// RESPONSE INTERCEPTOR
// =========================================

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("mzh-token");
            sessionStorage.removeItem("mzh-token");
            localStorage.removeItem("mzh-user");
            sessionStorage.removeItem("mzh-user");

            if (
                window.location.pathname.startsWith("/admin") &&
                window.location.pathname !== "/admin/login"
            ) {
                window.location.href = "/admin/login";
            }
        }

        return Promise.reject(error);
    }
);

export default api;
