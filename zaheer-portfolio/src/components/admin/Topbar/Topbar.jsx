
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { useTheme } from "../../../context/ThemeContext";
import styles from "./Topbar.module.css";

const pageNames = {
    "/admin": "Dashboard",
    "/admin/dashboard": "Dashboard",
    "/admin/projects": "Projects",
    "/admin/skills": "Skills",
    "/admin/experience": "Experience",
    "/admin/education": "Education",
    "/admin/messages": "Messages",
    "/admin/profile": "Profile",
    "/admin/settings": "Settings",
};

function getGreeting(hour) {
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
}

function Topbar() {
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();

    const [currentTime, setCurrentTime] = useState(() => new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const pageTitle =
        pageNames[location.pathname] || "Admin Dashboard";

    const formattedTime = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    }).format(currentTime);

    const formattedDate = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(currentTime);

    const istHour = Number(
        new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            hourCycle: "h23",
        }).format(currentTime)
    );

    const greeting = getGreeting(istHour);

    return (
        <header className={styles.topbar}>

            {/* LEFT SECTION */}

            <div className={styles.leftSection}>
                <div className={styles.pageInfo}>
                    <div className={styles.breadcrumb}>
                        <span>Workspace</span>
                        <span className={styles.breadcrumbSeparator}>/</span>
                        <strong>{pageTitle}</strong>
                    </div>

                    <div className={styles.pageHeading}>
                        <h1>{pageTitle}</h1>

                        <span className={styles.pageDot} />

                        <span className={styles.pageCaption}>
                            {greeting}, Zaheer
                        </span>
                    </div>
                </div>
            </div>

            {/* RIGHT SECTION */}

            <div className={styles.rightSection}>

                {/* LIVE DATE AND TIME */}

                <div className={styles.dateTimeCard}>
                    <div className={styles.clockIcon}>
                        <svg viewBox="0 0 24 24" fill="none">
                            <circle
                                cx="12"
                                cy="12"
                                r="9"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            />
                            <path
                                d="M12 7v5l3 2"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    <div className={styles.dateTimeInfo}>
                        <div className={styles.timeRow}>
                            <strong>{formattedTime}</strong>
                            <span className={styles.istBadge}>IST</span>
                        </div>

                        <span className={styles.dateText}>
                            {formattedDate}
                        </span>
                    </div>

                    <span className={styles.liveIndicator} />
                </div>

                {/* THEME TOGGLE */}

                <button
                    type="button"
                    className={styles.themeButton}
                    onClick={toggleTheme}
                    aria-label={
                        theme === "dark"
                            ? "Switch to light theme"
                            : "Switch to dark theme"
                    }
                    title={
                        theme === "dark"
                            ? "Switch to light theme"
                            : "Switch to dark theme"
                    }
                >
                    {theme === "dark" ? (
                        // SUN ICON
                        <svg viewBox="0 0 24 24" fill="none">
                            <circle
                                cx="12"
                                cy="12"
                                r="4"
                                stroke="currentColor"
                                strokeWidth="1.7"
                            />
                            <path
                                d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                            />
                        </svg>
                    ) : (
                        // MOON ICON
                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.7 8.7 0 1 0 20.5 15.5Z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    )}
                </button>

                <div className={styles.verticalDivider} />

                {/* PROFILE */}

                <div className={styles.profile}>
                    <div className={styles.profileAvatar}>
                        Z
                    </div>

                    <div className={styles.profileInfo}>
                        <strong>Zaheer</strong>
                        <span>Administrator</span>
                    </div>

                    <span className={styles.profileStatus} />
                </div>
            </div>
        </header>
    );
}

export default Topbar;
