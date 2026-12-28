
import { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import styles from "./Login.module.css";

function Login() {
    const { theme, toggleTheme } = useTheme();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: true,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email.trim() || !formData.password.trim()) {
            setError("Please enter your email and password.");
            return;
        }

        setLoading(true);
        setError("");

        // Backend authentication will be connected later.
        try {
            await new Promise((resolve) => setTimeout(resolve, 700));
            setError("Authentication API is not connected yet.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className={styles.loginPage}>
            {/* Background */}
            <div className={styles.backgroundGlow} />
            <div className={styles.backgroundGrid} />

            {/* Theme Control */}
            <button
                type="button"
                className={styles.themeButton}
                onClick={toggleTheme}
                aria-label="Toggle theme"
            >
                {theme === "dark" ? (
                    <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="none">
                        <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )}
            </button>

            <div className={styles.loginContainer}>

                {/* Left Branding Panel */}
                <section className={styles.brandPanel}>
                    <div className={styles.brandContent}>
                        <a href="/" className={styles.brandLogo}>
                            <span className={styles.logoMark}>MZH</span>
                            <span className={styles.logoText}>
                                <strong>MZH</strong>
                                <small>ADMINISTRATION</small>
                            </span>
                        </a>

                        <div className={styles.brandMessage}>
                            <span className={styles.eyebrow}>
                                <span className={styles.statusDot} />
                                PERSONAL PORTFOLIO MANAGEMENT
                            </span>

                            <h1>
                                Manage your
                                <span> digital presence.</span>
                            </h1>

                            <p>
                                Your central workspace to manage projects,
                                technical skills, professional experience
                                and portfolio content.
                            </p>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.featureIcon}>
                                <svg viewBox="0 0 24 24" fill="none">
                                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
                                    <path d="M8 15V11m4 4V7m4 8v-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </div>

                            <div>
                                <strong>Portfolio Control Center</strong>
                                <span>One workspace. Everything organized.</span>
                            </div>

                            <span className={styles.featureArrow}>↗</span>
                        </div>
                    </div>

                    <div className={styles.brandFooter}>
                        <span>DESIGNED FOR MZH</span>
                        <span>PRIVATE ADMIN SPACE</span>
                    </div>

                    <div className={styles.decorativeCircle} />
                </section>

                {/* Right Login Panel */}
                <section className={styles.formPanel}>
                    <div className={styles.formWrapper}>

                        <div className={styles.mobileBrand}>
                            <span className={styles.logoMark}>MZH</span>
                            <span>MZH ADMIN</span>
                        </div>

                        <div className={styles.formHeading}>
                            <span className={styles.formEyebrow}>
                                SECURE ACCESS
                            </span>

                            <h2>Welcome back.</h2>

                            <p>
                                Enter your credentials to access your
                                administration dashboard.
                            </p>
                        </div>

                        <form
                            className={styles.loginForm}
                            onSubmit={handleSubmit}
                        >
                            <div className={styles.inputGroup}>
                                <label htmlFor="email">Email address</label>

                                <div className={styles.inputWrapper}>
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
                                        <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="admin@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="username"
                                        required
                                    />
                                </div>
                            </div>

                            <div className={styles.inputGroup}>
                                <div className={styles.passwordLabel}>
                                    <label htmlFor="password">Password</label>
                                </div>

                                <div className={styles.inputWrapper}>
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <rect x="4" y="10" width="16" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
                                        <path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                                        <path d="M12 14v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                                    </svg>

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className={styles.passwordToggle}
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? (
                                            <svg viewBox="0 0 24 24" fill="none">
                                                <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                                <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.2 0 8.5 4.8 9.5 7-.4.9-1.2 2.2-2.4 3.4M6.2 6.2C4.1 7.6 2.8 9.8 2.5 12c.9 2.2 4.2 7 9.5 7 1.1 0 2.1-.2 3-.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        ) : (
                                            <svg viewBox="0 0 24 24" fill="none">
                                                <path d="M2.5 12S5.8 5 12 5s9.5 7 9.5 7-3.3 7-9.5 7-9.5-7-9.5-7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                                                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className={styles.formOptions}>
                                <label className={styles.rememberMe}>
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={formData.remember}
                                        onChange={handleChange}
                                    />
                                    <span>Remember me</span>
                                </label>
                            </div>

                            {error && (
                                <div className={styles.errorMessage} role="alert">
                                    <span>!</span>
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className={styles.submitButton}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className={styles.spinner} />
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        Sign in to dashboard
                                        <span>→</span>
                                    </>
                                )}
                            </button>
                        </form>

                        <div className={styles.securityNote}>
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                                <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Your admin session is protected.</span>
                        </div>

                        <div className={styles.formFooter}>
                            <span>© {new Date().getFullYear()} MZH</span>
                            <a href="/">Back to portfolio</a>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Login;
