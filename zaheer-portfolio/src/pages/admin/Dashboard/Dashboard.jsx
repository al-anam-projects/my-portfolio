
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";

const stats = [
    {
        title: "Total Projects",
        value: "03",
        change: "Portfolio projects",
        icon: "▣",
        color: "blue",
        link: "/admin/projects",
    },
    {
        title: "Technical Skills",
        value: "18",
        change: "Across 6 categories",
        icon: "◇",
        color: "purple",
        link: "/admin/skills",
    },
    {
        title: "Experience",
        value: "01",
        change: "Professional position",
        icon: "▤",
        color: "orange",
        link: "/admin/experience",
    },
    {
        title: "Messages",
        value: "00",
        change: "No unread messages",
        icon: "✉",
        color: "green",
        link: "/admin/messages",
    },
];

const quickActions = [
    {
        title: "Manage Projects",
        description: "Add or update portfolio projects.",
        icon: "▣",
        link: "/admin/projects",
        color: "blue",
    },
    {
        title: "Update Skills",
        description: "Manage technical skills and categories.",
        icon: "◇",
        link: "/admin/skills",
        color: "purple",
    },
    {
        title: "Edit Experience",
        description: "Update your professional experience.",
        icon: "▤",
        link: "/admin/experience",
        color: "orange",
    },
    {
        title: "View Messages",
        description: "Check messages from visitors.",
        icon: "✉",
        link: "/admin/messages",
        color: "green",
    },
];

const activities = [
    {
        title: "Portfolio profile",
        description: "Your developer portfolio profile.",
        status: "Available",
        color: "green",
        date: "Profile",
    },
    {
        title: "VLX Billing",
        description: "Business billing and management system.",
        status: "In Development",
        color: "blue",
        date: "Project",
    },
    {
        title: "Hadis AI",
        description: "AI-powered family assistant.",
        status: "In Development",
        color: "purple",
        date: "Project",
    },
    {
        title: "Chai Chew Tea Shop",
        description: "Digital ordering and shop management.",
        status: "In Development",
        color: "orange",
        date: "Project",
    },
];

function Dashboard() {
    const navigate = useNavigate();

    return (
        <div className={styles.dashboard}>

            {/* PAGE HEADER */}
            <section className={styles.pageHeader}>
                <div>
                    <div className={styles.eyebrow}>
                        <span className={styles.eyebrowDot}></span>
                        ADMINISTRATION
                    </div>

                    <h1>Dashboard Overview</h1>

                    <p>
                        Manage your portfolio, projects, skills
                        and professional information.
                    </p>
                </div>

                <button
                    className={styles.previewButton}
                    onClick={() => navigate("/")}
                >
                    <span>↗</span>
                    View Portfolio
                </button>
            </section>

            {/* WELCOME BANNER */}
            <section className={styles.welcomeBanner}>
                <div className={styles.welcomeContent}>
                    <span className={styles.welcomeLabel}>
                        YOUR PERSONAL WORKSPACE
                    </span>

                    <h2>
                        Welcome back, <span>Zaheer!</span>
                    </h2>

                    <p>
                        Keep your developer portfolio updated and
                        showcase your latest work.
                    </p>

                    <button
                        onClick={() => navigate("/admin/projects")}
                    >
                        Manage your projects
                        <span>→</span>
                    </button>
                </div>

                <div className={styles.welcomeDecoration}>
                    <div className={styles.decorationCircle}>
                        <span>MZH</span>
                    </div>
                    <div className={styles.decorationRing}></div>
                    <div className={styles.decorationSmallRing}></div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <div>
                        <h2>Portfolio Statistics</h2>
                        <p>Your portfolio at a glance</p>
                    </div>

                    <span className={styles.liveLabel}>
                        <span></span>
                        Overview
                    </span>
                </div>

                <div className={styles.statsGrid}>
                    {stats.map((item) => (
                        <button
                            type="button"
                            key={item.title}
                            className={styles.statCard}
                            onClick={() => navigate(item.link)}
                        >
                            <div className={styles.statTop}>
                                <span className={styles.statTitle}>
                                    {item.title}
                                </span>

                                <span
                                    className={`${styles.statIcon} ${styles[item.color]}`}
                                >
                                    {item.icon}
                                </span>
                            </div>

                            <div className={styles.statValue}>
                                {item.value}
                            </div>

                            <div className={styles.statBottom}>
                                <span>{item.change}</span>
                                <span className={styles.statArrow}>↗</span>
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {/* MAIN GRID */}
            <div className={styles.contentGrid}>

                {/* QUICK ACTIONS */}
                <section className={styles.panel}>
                    <div className={styles.sectionHeader}>
                        <div>
                            <h2>Quick Actions</h2>
                            <p>Manage your portfolio easily</p>
                        </div>
                    </div>

                    <div className={styles.actionsGrid}>
                        {quickActions.map((action) => (
                            <button
                                type="button"
                                key={action.title}
                                className={styles.actionCard}
                                onClick={() => navigate(action.link)}
                            >
                                <span
                                    className={`${styles.actionIcon} ${styles[action.color]}`}
                                >
                                    {action.icon}
                                </span>

                                <span className={styles.actionText}>
                                    <strong>{action.title}</strong>
                                    <small>{action.description}</small>
                                </span>

                                <span className={styles.actionArrow}>
                                    →
                                </span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* PORTFOLIO STATUS */}
                <section className={styles.panel}>
                    <div className={styles.sectionHeader}>
                        <div>
                            <h2>Portfolio Status</h2>
                            <p>Current project overview</p>
                        </div>
                    </div>

                    <div className={styles.activityList}>
                        {activities.map((activity) => (
                            <div
                                className={styles.activityItem}
                                key={activity.title}
                            >
                                <span
                                    className={`${styles.activityDot} ${styles[activity.color]}`}
                                ></span>

                                <div className={styles.activityInfo}>
                                    <strong>{activity.title}</strong>
                                    <p>{activity.description}</p>
                                </div>

                                <span
                                    className={`${styles.statusBadge} ${styles[activity.color]}`}
                                >
                                    {activity.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* BOTTOM INFORMATION */}
            <section className={styles.bottomGrid}>
                <div className={styles.infoCard}>
                    <div className={styles.infoIcon}>⌘</div>

                    <div>
                        <span>PORTFOLIO IDENTITY</span>
                        <h3>Mohammed Zaheer Hussain M.</h3>
                        <p>Software Developer & AI Engineer</p>
                    </div>

                    <button
                        onClick={() => navigate("/admin/profile")}
                        aria-label="Edit profile"
                    >
                        →
                    </button>
                </div>

                <div className={styles.infoCard}>
                    <div className={`${styles.infoIcon} ${styles.educationIcon}`}>
                        ▤
                    </div>

                    <div>
                        <span>EDUCATION</span>
                        <h3>B.Tech AI & Data Science</h3>
                        <p>Graduated · 2026 · CGPA 8.41</p>
                    </div>

                    <button
                        onClick={() => navigate("/admin/education")}
                        aria-label="Manage education"
                    >
                        →
                    </button>
                </div>
            </section>

            <footer className={styles.dashboardFooter}>
                <span>MZH ADMIN PANEL</span>
                <span>Portfolio Management System</span>
            </footer>

        </div>
    );
}

export default Dashboard;
