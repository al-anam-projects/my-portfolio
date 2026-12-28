
import styles from "./Footer.module.css";

const footerLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Future Aspirations", href: "#future" },
    { name: "Contact", href: "#contact" },
];

function Footer() {
    const currentYear = new Date().getFullYear();

    const scrollToTop = (e) => {
        e.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                {/* TOP CONTENT */}
                <div className={styles.footerTop}>

                    {/* BRAND */}
                    <div className={styles.brandSection}>
                        <a
                            href="#home"
                            onClick={scrollToTop}
                            className={styles.brand}
                        >
                            <span className={styles.brandLogo}>MZH</span>

                            <span className={styles.brandName}>
                                Mohammed Zaheer
                                <span>.</span>
                            </span>
                        </a>

                        <p className={styles.brandDescription}>
                            Software Developer and AI Engineer passionate
                            about building modern applications, intelligent
                            solutions and meaningful digital experiences.
                        </p>

                        <div className={styles.socialLinks}>
                            <a
                                href="https://github.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                GitHub
                            </a>

                            <a
                                href="https://linkedin.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn
                            </a>

                            <a href="mailto:yourmail@example.com">
                                Email
                            </a>
                        </div>
                    </div>

                    {/* QUICK LINKS */}
                    <div className={styles.linksSection}>
                        <h3>Explore</h3>

                        <div className={styles.quickLinks}>
                            {footerLinks.map((link) => (
                                <a key={link.name} href={link.href}>
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* CONTACT */}
                    <div className={styles.connectSection}>
                        <h3>Let's Connect</h3>

                        <p>
                            Have an opportunity, project or interesting
                            idea? Let's connect and create something
                            meaningful together.
                        </p>

                        <a
                            href="mailto:yourmail@example.com"
                            className={styles.emailLink}
                        >
                            yourmail@example.com
                        </a>

                        <span className={styles.location}>
                            Tuticorin, Tamil Nadu, India
                        </span>
                    </div>
                </div>

                {/* BOTTOM CONTENT */}
                <div className={styles.footerBottom}>
                    <p>
                        © {currentYear} Mohammed Zaheer Hussain M.
                        All rights reserved.
                    </p>

                    <p className={styles.builtWith}>
                        Designed & Developed with React
                    </p>

                  <button
    type="button"
    onClick={scrollToTop}
    aria-label="Back to top"
    className={styles.backToTop}
>
    <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
    >
        <path
            d="M12 19V5M5.5 11.5 12 5l6.5 6.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
</button>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
