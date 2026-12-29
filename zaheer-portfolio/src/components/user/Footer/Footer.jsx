
import styles from "./Footer.module.css";

const footerLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
];

function Footer() {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                <div className={styles.footerMain}>

                    <a
                        href="#home"
                        onClick={scrollToTop}
                        className={styles.brand}
                    >
                        <span className={styles.logo}>MZH</span>
                        <span>
                            Mohammed Zaheer Hussain.<span className={styles.dot}>.</span>
                        </span>
                    </a>

                    <nav className={styles.navigation}>
                        {footerLinks.map((link) => (
                            <a key={link.name} href={link.href}>
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    <div className={styles.socialLinks}>
                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            GitHub
                        </a>

                        <a
                            href="https://linkedin.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            LinkedIn
                        </a>

                        <a
                            href="mailto:yourmail@example.com"
                            aria-label="Email"
                        >
                            Email
                        </a>
                    </div>

                </div>

                <div className={styles.footerBottom}>

                    <p>
                        © {currentYear} Mohammed Zaheer Hussain M.
                        All rights reserved.
                    </p>

                    <p className={styles.credit}>
                        Built with React & Spring Boot
                    </p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className={styles.backToTop}
                        aria-label="Back to top"
                        title="Back to top"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 19V5M5.5 11.5 12 5l6.5 6.5"
                                stroke="currentColor"
                                strokeWidth="1.8"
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
