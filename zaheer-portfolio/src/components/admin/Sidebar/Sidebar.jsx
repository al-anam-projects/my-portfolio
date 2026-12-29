
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import styles from "./Sidebar.module.css";

// =========================================
// NAVIGATION CONFIGURATION
// =========================================

const navigation = [
    {
        id: "dashboard",
        label: "Dashboard",
        icon: "dashboard",
        path: "/admin/dashboard",
    },
    {
        id: "portfolio",
        label: "Portfolio",
        icon: "portfolio",
        items: [
            { name: "Hero Section", path: "/admin/hero", icon: "hero" },
            { name: "About Section", path: "/admin/about", icon: "about" },
            { name: "Projects", path: "/admin/projects", icon: "projects" },
            { name: "Skills", path: "/admin/skills", icon: "skills" },
            { name: "Experience", path: "/admin/experience", icon: "experience" },
            {
                name: "Education & Certifications",
                path: "/admin/qualifications",
                icon: "education",
            },
            { name: "Footer Section", path: "/admin/footer", icon: "footer" },
        ],
    },
    {
        id: "contact",
        label: "Contact",
        icon: "contact",
        path: "/admin/contact",
    },
    {
        id: "messages",
        label: "Messages",
        icon: "messages",
        path: "/admin/messages",
    },
    {
        id: "more",
        label: "More",
        icon: "more",
        items: [
            { name: "Profile", path: "/admin/profile", icon: "profile" },
            { name: "Settings", path: "/admin/settings", icon: "settings" },
        ],
    },
];

// =========================================
// SVG ICONS
// =========================================

const icons = {
    dashboard: (
        <>
            <rect x="3" y="3" width="8" height="8" rx="1" />
            <rect x="14" y="3" width="7" height="5" rx="1" />
            <rect x="14" y="11" width="7" height="10" rx="1" />
            <rect x="3" y="14" width="8" height="7" rx="1" />
        </>
    ),

    portfolio: (
        <>
            <rect x="3" y="7" width="18" height="14" rx="2" />
            <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
        </>
    ),

    hero: (
        <>
            <path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4L12 3z" />
            <path d="M19 16l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" />
        </>
    ),

    about: (
        <>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
        </>
    ),

    projects: (
        <>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M3 9h18M9 4v5" />
        </>
    ),

    skills: (
        <path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3z" />
    ),

    experience: (
        <>
            <rect x="3" y="7" width="18" height="14" rx="2" />
            <path d="M8 7V4h8v3M3 12h18" />
        </>
    ),

    education: (
        <>
            <path d="M2 10l10-6 10 6-10 6-10-6z" />
            <path d="M6 13v5c4 3 8 3 12 0v-5M22 10v6" />
        </>
    ),

    contact: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 7 9-7" />
        </>
    ),

    messages: (
        <>
            <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3H13a8.5 8.5 0 0 1 8 8v.5z" />
            <path d="M8 12h8M8 9h5" />
        </>
    ),

    footer: (
        <>
            <path d="M4 6h16M4 12h16M4 18h16" />
        </>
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
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.1h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H6.4v-2.6h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.1H15v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v2.6h-.1a1.7 1.7 0 0 0-1.5 1z" />
        </>
    ),

    more: (
        <>
            <circle cx="5" cy="12" r="1" />
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
        </>
    ),

    logout: (
        <>
            <path d="M10 17l5-5-5-5M15 12H3" />
            <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
        </>
    ),
};

// =========================================
// ICON COMPONENT
// =========================================

function Icon({ name }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={styles.icon}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {icons[name] || icons.dashboard}
        </svg>
    );
}

// =========================================
// SIDEBAR COMPONENT
// =========================================

function Sidebar({ onLogout }) {
    const location = useLocation();
    const [activeMenu, setActiveMenu] = useState(null);

    // Check whether a menu is active
    const isActiveGroup = (group) => {
        if (group.path) {
            return (
                location.pathname === group.path ||
                location.pathname.startsWith(`${group.path}/`)
            );
        }

        return group.items?.some(
            (item) =>
                location.pathname === item.path ||
                location.pathname.startsWith(`${item.path}/`)
        ) || false;
    };

    // Mobile menu toggle
    const handleMobileMenu = (group) => {
        if (group.path) {
            setActiveMenu(null);
            return;
        }

        setActiveMenu((current) =>
            current === group.id ? null : group.id
        );
    };

    const closeMobileMenu = () => setActiveMenu(null);

    // Render submenu links
    const renderLinks = (items, mobile = false) => (
        <div className={mobile ? styles.mobileLinks : styles.sidebarLinks}>
            {items.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    end
                    onClick={mobile ? closeMobileMenu : undefined}
                    className={({ isActive }) =>
                        `${styles.navLink} ${
                            isActive ? styles.activeLink : ""
                        }`
                    }
                >
                    <Icon name={item.icon} />
                    <span>{item.name}</span>
                </NavLink>
            ))}
        </div>
    );

    // Render independent menu links
    const renderDirectLink = (group, mobile = false) => (
        <NavLink
            to={group.path}
            end
            onClick={mobile ? closeMobileMenu : undefined}
            className={({ isActive }) =>
                `${mobile ? styles.mobileNavButton : styles.navLink} ${
                    isActive ? (
                        mobile ? styles.mobileNavActive : styles.activeLink
                    ) : ""
                }`
            }
        >
            <Icon name={group.icon} />
            <span>{group.label}</span>
        </NavLink>
    );

    return (
        <>
            {/* =====================================
                DESKTOP SIDEBAR
            ====================================== */}

            <aside className={styles.sidebar}>
                <div className={styles.brand}>
                    <div className={styles.brandLogo}>M</div>

                    <div>
                        <h2>MZH</h2>
                        <span>ADMIN PANEL</span>
                    </div>
                </div>

                <div className={styles.adminInfo}>
                    <div className={styles.avatar}>A</div>

                    <div>
                        <strong>Administrator</strong>
                        <span>Portfolio Manager</span>
                    </div>
                </div>

                <nav className={styles.desktopNavigation}>
                    {navigation.map((group) => (
                        <div className={styles.navGroup} key={group.id}>
                            {group.id !== "dashboard" && (
                                <p className={styles.groupTitle}>
                                    {group.label}
                                </p>
                            )}

                            {group.path ? (
                                renderDirectLink(group)
                            ) : (
                                renderLinks(group.items)
                            )}
                        </div>
                    ))}
                </nav>

                <button
                    type="button"
                    className={styles.logoutButton}
                    onClick={onLogout}
                >
                    <Icon name="logout" />
                    <span>Sign Out</span>
                </button>
            </aside>

            {/* =====================================
                MOBILE BOTTOM NAVIGATION
            ====================================== */}

            <nav className={styles.mobileNavigation}>
                {navigation.map((group) =>
                    group.path ? (
                        <div key={group.id} className={styles.mobileNavItem}>
                            {renderDirectLink(group, true)}
                        </div>
                    ) : (
                        <button
                            type="button"
                            key={group.id}
                            className={`${
                                styles.mobileNavButton
                            } ${
                                activeMenu === group.id || isActiveGroup(group)
                                    ? styles.mobileNavActive
                                    : ""
                            }`}
                            onClick={() => handleMobileMenu(group)}
                            aria-expanded={activeMenu === group.id}
                        >
                            <Icon name={group.icon} />
                            <span>{group.label}</span>
                        </button>
                    )
                )}
            </nav>

            {/* =====================================
                MOBILE POPUP MENU
            ====================================== */}

            {activeMenu && (
                <>
                    <div
                        className={styles.menuBackdrop}
                        onClick={closeMobileMenu}
                    />

                    <div className={styles.mobileMenuPanel}>
                        <div className={styles.mobileMenuHeader}>
                            <div>
                                <strong>
                                    {navigation.find(
                                        (group) => group.id === activeMenu
                                    )?.label}
                                </strong>
                                <span>Navigation</span>
                            </div>

                            <button
                                type="button"
                                className={styles.menuClose}
                                onClick={closeMobileMenu}
                                aria-label="Close navigation menu"
                            >
                                ×
                            </button>
                        </div>

                        {renderLinks(
                            navigation.find(
                                (group) => group.id === activeMenu
                            )?.items || [],
                            true
                        )}

                        {activeMenu === "more" && (
                            <button
                                type="button"
                                className={styles.mobileLogout}
                                onClick={() => {
                                    closeMobileMenu();
                                    onLogout();
                                }}
                            >
                                <Icon name="logout" />
                                <span>Sign Out</span>
                            </button>
                        )}
                    </div>
                </>
            )}
        </>
    );
}

export default Sidebar;
