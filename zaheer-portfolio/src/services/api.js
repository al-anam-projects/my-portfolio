
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        Accept: "application/json",
    },
    timeout: 20000,
});

// =========================================
// PUBLIC API ENDPOINTS
// =========================================

const publicEndpoints = [
    "/contact",
    "/experiences",
    "/projects",
    "/skills",
    "/education",
    "/certifications",
    "/services",
];

// =========================================
// CHECK PUBLIC REQUEST
// =========================================

const isPublicRequest = (url = "") => {

    const cleanUrl = url.split("?")[0].replace(/\/+$/, "");

    return publicEndpoints.some((endpoint) => {
        return (
            cleanUrl === endpoint ||
            cleanUrl.endsWith(endpoint)
        );
    });
};

// =========================================
// REQUEST INTERCEPTOR
// =========================================

api.interceptors.request.use(
    (config) => {

        config.headers = config.headers || {};

        const publicRequest = isPublicRequest(
            config.url || ""
        );

        // =====================================
        // PUBLIC REQUEST CONFIGURATION
        // =====================================

        if (publicRequest) {

            // Never send stored admin JWT
            delete config.headers.Authorization;
            delete config.headers.authorization;

            // Avoid stale browser/proxy cached responses
            if (config.method?.toLowerCase() === "get") {

                config.headers["Cache-Control"] =
                    "no-cache, no-store, must-revalidate";

                config.headers.Pragma = "no-cache";
                config.headers.Expires = "0";
            }

        } else {

            // =================================
            // ADMIN / AUTHENTICATED REQUESTS
            // =================================

            const token =
                localStorage.getItem("mzh-token") ||
                sessionStorage.getItem("mzh-token");

            if (token) {
                config.headers.Authorization =
                    `Bearer ${token}`;
            }
        }

        // =====================================
        // CONTENT TYPE HANDLING
        // =====================================

        if (config.data instanceof FormData) {

            delete config.headers["Content-Type"];
            delete config.headers["content-type"];

        } else if (config.data !== undefined) {

            config.headers["Content-Type"] =
                "application/json";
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

            // Clear authentication data
            localStorage.removeItem("mzh-token");
            sessionStorage.removeItem("mzh-token");

            localStorage.removeItem("mzh-user");
            sessionStorage.removeItem("mzh-user");

            // Redirect admin to login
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
