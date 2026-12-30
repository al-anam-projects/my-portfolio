
import { useEffect, useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import styles from "./Navbar.module.css";

const RESUME_URL = "/mohammed_zaheer_hussain_resume.pdf";
const RESUME_FILENAME = "Mohammed_Zaheer_Hussain_Resume.pdf";

const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
];

function SunIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="1.7"
            />
            <path
                d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
            />
        </svg>
    );
}

function MoonIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
                d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function Navbar() {
    const { theme, toggleTheme } = useTheme();

    const [activeSection, setActiveSection] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // SCROLL SECTION DETECTION
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            let current = "home";

            navLinks.forEach(({ id }) => {
                const section = document.getElementById(id);

                if (
                    section &&
                    section.getBoundingClientRect().top <= 180
                ) {
                    current = id;
                }
            });

            setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // PREVENT BACKGROUND SCROLL WHEN MOBILE MENU IS OPEN
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    // NAVIGATION
    const navigateTo = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

        setActiveSection(id);
        setMenuOpen(false);
    };

    // CLOSE MOBILE MENU
    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <>
            <header
                className={`${styles.header} ${
                    scrolled ? styles.headerScrolled : ""
                }`}
            >
                <div className={styles.navbar}>

                    {/* BRAND */}
                    <button
                        type="button"
                        className={styles.brand}
                        onClick={() => navigateTo("home")}
                        aria-label="Go to homepage"
                    >
                        <span className={styles.brandLogo}>
                            MZH
                        </span>

                        <span className={styles.brandInfo}>
                            <span className={styles.brandCaption}>
                                SOFTWARE DEVELOPER
                                <span className={styles.captionDot}></span>
                                AI ENGINEER
                            </span>
                        </span>
                    </button>

                    {/* DESKTOP NAVIGATION */}
                    <nav
                        className={styles.desktopNavigation}
                        aria-label="Main navigation"
                    >
                        <div className={styles.navigationPill}>
                            {navLinks.map((link) => (
                                <button
                                    type="button"
                                    key={link.id}
                                    onClick={() => navigateTo(link.id)}
                                    className={`${styles.navItem} ${
                                        activeSection === link.id
                                            ? styles.navItemActive
                                            : ""
                                    }`}
                                    aria-current={
                                        activeSection === link.id
                                            ? "location"
                                            : undefined
                                    }
                                >
                                    {link.name}
                                </button>
                            ))}
                        </div>
                    </nav>

                    {/* ACTIONS */}
                    <div className={styles.actions}>

                        {/* THEME TOGGLE */}
                        <button
                            type="button"
                            className={styles.themeButton}
                            onClick={toggleTheme}
                            aria-label={`Switch to ${
                                theme === "dark" ? "light" : "dark"
                            } theme`}
                            title="Change theme"
                        >
                            <span className={styles.themeIcon}>
                                {theme === "dark" ? (
                                    <SunIcon />
                                ) : (
                                    <MoonIcon />
                                )}
                            </span>
                        </button>

                        {/* DESKTOP RESUME DOWNLOAD */}
                        <a
                            href={RESUME_URL}
                            download={RESUME_FILENAME}
                            className={styles.resumeButton}
                        >
                            Download CV
                        </a>

                        {/* MOBILE MENU BUTTON */}
                        <button
                            type="button"
                            className={`${styles.menuButton} ${
                                menuOpen ? styles.menuButtonActive : ""
                            }`}
                            onClick={() =>
                                setMenuOpen((open) => !open)
                            }
                            aria-label={
                                menuOpen ? "Close menu" : "Open menu"
                            }
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                        >
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>
            </header>

            {/* MOBILE BACKDROP */}
            {menuOpen && (
                <button
                    type="button"
                    className={styles.backdrop}
                    onClick={closeMenu}
                    aria-label="Close navigation menu"
                />
            )}

            {/* MOBILE MENU */}
            <nav
                id="mobile-navigation"
                className={`${styles.mobileMenu} ${
                    menuOpen ? styles.mobileMenuOpen : ""
                }`}
                aria-label="Mobile navigation"
                aria-hidden={!menuOpen}
                inert={!menuOpen}
            >
                {/* MOBILE HEADER */}
                <div className={styles.mobileHeader}>
                    <div>
                        <span className={styles.mobileEyebrow}>
                            EXPLORE
                        </span>

                        <h3>Navigation</h3>
                    </div>

                    <span className={styles.mobileBrandMark}>
                        MZH
                    </span>
                </div>

                {/* MOBILE LINKS */}
                <div className={styles.mobileLinks}>
                    {navLinks.map((link, index) => (
                        <button
                            type="button"
                            key={link.id}
                            onClick={() => navigateTo(link.id)}
                            className={`${styles.mobileLink} ${
                                activeSection === link.id
                                    ? styles.mobileLinkActive
                                    : ""
                            }`}
                            tabIndex={menuOpen ? 0 : -1}
                            aria-current={
                                activeSection === link.id
                                    ? "location"
                                    : undefined
                            }
                        >
                            <span className={styles.mobileNumber}>
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className={styles.mobileLinkName}>
                                {link.name}
                            </span>

                            <span className={styles.mobileIndicator}></span>
                        </button>
                    ))}
                </div>

                {/* MOBILE RESUME DOWNLOAD */}
                <a
                    href={RESUME_URL}
                    download={RESUME_FILENAME}
                    className={styles.mobileResume}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={closeMenu}
                >
                    Download My Resume
                </a>

                {/* MOBILE FOOTER */}
                <p className={styles.mobileFooter}>
                    SOFTWARE DEVELOPER · AI ENGINEER
                </p>
            </nav>
        </>
    );
}

export default Navbar;
