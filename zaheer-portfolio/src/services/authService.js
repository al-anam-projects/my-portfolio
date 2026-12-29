
import api from "./api";

const TOKEN_KEY = "mzh-token";
const USER_KEY = "mzh-user";

const authService = {

    // =====================================
    // EMAIL / PHONE + PASSWORD LOGIN
    // =====================================

    async loginWithPassword(username, password, remember = true) {

        const response = await api.post("/auth/login", {
            username: username.trim(),
            password,
        });

        const token = response.data?.token;

        if (!token) {
            throw new Error("Authentication token was not received.");
        }

        this.saveSession(token, remember);

        return response.data;
    },

    // =====================================
    // PHONE + PIN LOGIN
    // =====================================

    async loginWithPin(phoneNumber, pin, remember = true) {

        const response = await api.post("/auth/pin-auth", {
            phone: phoneNumber.trim(),
            pin,
        });

        const token = response.data?.token;

        if (!token) {
            throw new Error("Authentication token was not received.");
        }

        this.saveSession(token, remember);

        return response.data;
    },

    // =====================================
    // SAVE AUTHENTICATION SESSION
    // =====================================

    saveSession(token, remember = true) {

        this.logout();

        const storage = remember
            ? localStorage
            : sessionStorage;

        storage.setItem(TOKEN_KEY, token);
    },

    // =====================================
    // LOGOUT
    // =====================================

    logout() {

        localStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(TOKEN_KEY);

        localStorage.removeItem(USER_KEY);
        sessionStorage.removeItem(USER_KEY);
    },

    // =====================================
    // CHECK AUTHENTICATION
    // =====================================

    isAuthenticated() {

        return Boolean(
            localStorage.getItem(TOKEN_KEY) ||
            sessionStorage.getItem(TOKEN_KEY)
        );
    },

    // =====================================
    // GET TOKEN
    // =====================================

    getToken() {

        return (
            localStorage.getItem(TOKEN_KEY) ||
            sessionStorage.getItem(TOKEN_KEY)
        );
    },

    // =====================================
    // GET USER
    // =====================================

    getUser() {

        const user =
            localStorage.getItem(USER_KEY) ||
            sessionStorage.getItem(USER_KEY);

        return user ? JSON.parse(user) : null;
    },

};

export default authService;
