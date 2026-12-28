

import { NavLink, useNavigate } from "react-router-dom";
import styles from "./Sidebar.module.css";

// =========================================
// NAVIGATION
// =========================================

const navigation = [
    {
        label: "OVERVIEW",
        items: [
            { name: "Dashboard", path: "/admin/dashboard", icon: "dashboard" },
        ],
    },
    {
        label: "PORTFOLIO",
        items: [
            { name: "Hero Section", path: "/admin/hero", icon: "hero" },
            { name: "About Section", path: "/admin/about", icon: "about" },
            { name: "Projects", path: "/admin/projects", icon: "projects" },
            { name: "Skills", path: "/admin/skills", icon: "skills" },
            { name: "Experience", path: "/admin/experience", icon: "experience" },
            { name: "Education", path: "/admin/education", icon: "education" },
            { name: "Contact Section", path: "/admin/contact", icon: "contact" },
            { name: "Footer Section", path: "/admin/footer", icon: "footer" },
        ],
    },
    {
        label: "COMMUNICATION",
        items: [
            { name: "Messages", path: "/admin/messages", icon: "messages" },
        ],
    },
    {
        label: "PREFERENCES",
        items: [
            { name: "Profile", path: "/admin/profile", icon: "profile" },
            { name: "Settings", path: "/admin/settings", icon: "settings" },
        ],
    },
];

// =========================================
// SVG ICONS
// =========================================

function SidebarIcon({ name }) {
    const icons = {
        dashboard: (
            <>
                <rect x="3" y="3" width="8" height="8" rx="2" />
                <rect x="13" y="3" width="8" height="5" rx="2" />
                <rect x="13" y="10" width="8" height="11" rx="2" />
                <rect x="3" y="13" width="8" height="8" rx="2" />
            </>
        ),

        hero: (
            <>
                <path d="m12 3 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8L12 3Z" />
                <path d="M19 3v3M17.5 4.5h3" />
            </>
        ),

        about: (
            <>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
                <path d="M19 4h3M20.5 2.5v3" />
            </>
        ),

        projects: (
            <>
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="M8 4V2.5h8V4M3 10h18" />
            </>
        ),

        skills: (
            <path d="m12 3 2.3 5.1 5.5.7-4 3.8.9 5.5-4.7-2.6-4.7 2.6.9-5.5-4-3.8 5.5-.7L12 3Z" />
        ),

        experience: (
            <>
                <rect x="3" y="7" width="18" height="14" rx="2.5" />
                <path d="M8 7V4h8v3M3 12h18" />
            </>
        ),

        education: (
            <>
                <path d="m2 9 10-5 10 5-10 5L2 9Z" />
                <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v7" />
            </>
        ),

        contact: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="m4 7 8 6 8-6" />
            </>
        ),

        footer: (
            <>
                <path d="M3 5h18M3 12h18M3 19h18" />
                <path d="M7 5v0M7 12v0M7 19v0" />
            </>
        ),

        messages: (
            <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z" />
        ),

        profile: (
            <>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
            </>
        ),

        settings: (
            <>
                <circle cx="12" cy="12" r="3" />
                <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4L5.1 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" />
            </>
        ),

        logout: (
            <>
                <path d="M10 17l5-5-5-5M15 12H3" />
                <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
            </>
        ),

        arrow: <path d="m9 18 6-6-6-6" />,

        more: (
            <>
                <circle cx="5" cy="12" r="1" />
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
            </>
        ),

        collapse: <path d="m15 18-6-6 6-6" />,

        expand: <path d="m9 18 6-6-6-6" />,
    };

    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {icons[name] || null}
        </svg>
    );
}

// =========================================
// SIDEBAR COMPONENT
// =========================================

function Sidebar({
    collapsed = false,
    onToggleCollapse = () => {},
    onLogout,
}) {
    const navigate = useNavigate();

    const handleLogout = () => {
        if (onLogout) {
            onLogout();
        } else {
            localStorage.removeItem("adminToken");

            navigate("/admin/login", {
                replace: true,
            });
        }
    };

    return (
        <aside
            className={`${styles.sidebar} ${
                collapsed ? styles.collapsed : ""
            }`}
        >
            {/* BRAND */}
            <div className={styles.brand}>
                <NavLink
                    to="/admin/dashboard"
                    className={styles.brandLink}
                    title={collapsed ? "MZH Admin" : undefined}
                >
                    <div className={styles.brandLogo}>
                        MZH
                    </div>

                    <div className={styles.brandInfo}>
                        <strong>MZH Admin</strong>
                        <span>PORTFOLIO MANAGEMENT</span>
                    </div>
                </NavLink>
            </div>

            {/* NAVIGATION */}
            <nav
                className={styles.navigation}
                aria-label="Admin navigation"
            >
                {navigation.map((group) => (
                    <div
                        className={styles.navGroup}
                        key={group.label}
                    >
                        <div className={styles.groupHeading}>
                            <span>{group.label}</span>
                            <span className={styles.groupLine} />
                        </div>

                        <div className={styles.navItems}>
                            {group.items.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    title={
                                        collapsed
                                            ? item.name
                                            : undefined
                                    }
                                    className={({ isActive }) =>
                                        `${styles.navLink} ${
                                            isActive
                                                ? styles.navLinkActive
                                                : ""
                                        }`
                                    }
                                >
                                    <span className={styles.navIcon}>
                                        <SidebarIcon name={item.icon} />
                                    </span>

                                    <span className={styles.navText}>
                                        {item.name}
                                    </span>

                                    <span className={styles.activeArrow}>
                                        <SidebarIcon name="arrow" />
                                    </span>
                                </NavLink>
                            ))}
                        </div>
                    </div>
                ))}
            </nav>

            {/* BOTTOM SECTION */}
            <div className={styles.sidebarBottom}>
                <div className={styles.bottomDivider} />

                {/* ADMIN PROFILE */}
                <div className={styles.adminCard}>
                    <div className={styles.adminAvatar}>
                        M
                    </div>

                    <div className={styles.adminInfo}>
                        <strong>Administrator</strong>
                        <span>
                            <i />
                            Portfolio Owner
                        </span>
                    </div>

                    <span className={styles.profileMenu}>
                        <SidebarIcon name="more" />
                    </span>
                </div>

                {/* LOGOUT */}
                <button
                    type="button"
                    className={styles.logoutButton}
                    onClick={handleLogout}
                    title={collapsed ? "Sign out" : undefined}
                >
                    <span className={styles.navIcon}>
                        <SidebarIcon name="logout" />
                    </span>

                    <span className={styles.navText}>
                        Sign out
                    </span>
                </button>

                {/* FOOTER */}
                <div className={styles.sidebarFooter}>
                    <span>© 2026 MZH</span>
                    <span>ADMIN PANEL</span>
                </div>
            </div>

            {/* DESKTOP / TABLET COLLAPSE */}
            <button
                type="button"
                className={styles.collapseButton}
                onClick={onToggleCollapse}
                aria-label={
                    collapsed
                        ? "Expand sidebar"
                        : "Collapse sidebar"
                }
                title={
                    collapsed
                        ? "Expand sidebar"
                        : "Collapse sidebar"
                }
            >
                <SidebarIcon
                    name={collapsed ? "expand" : "collapse"}
                />
            </button>
        </aside>
    );
}

export default Sidebar;
