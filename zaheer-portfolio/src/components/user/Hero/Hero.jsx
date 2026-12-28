
import styles from "./Hero.module.css";

const technologies = [
    { name: "Java", category: "Primary Language", icon: "☕" },
    { name: "Spring Boot", category: "Backend Development", icon: "⌘" },
    { name: "React.js", category: "Frontend Development", icon: "⚛" },
    { name: "Generative AI", category: "AI Engineering", icon: "✦" },
];

function Hero() {
    return (
        <section id="home" className={styles.hero}>

            {/* BACKGROUND EFFECTS */}

            <div className={styles.backgroundGrid}></div>
            <div className={styles.glowOne}></div>
            <div className={styles.glowTwo}></div>

            <div className={styles.container}>

                {/* LEFT CONTENT */}

                <div className={styles.content}>

                    <div className={styles.availability}>
                        <span className={styles.statusDot}></span>
                        <span>
                            Open to Software Developer Opportunities
                        </span>
                    </div>

                    <p className={styles.eyebrow}>
                        HELLO, WELCOME TO MY PORTFOLIO
                    </p>

                    <h1 className={styles.heading}>
                        Mohammed
                        <br />
                        <span className={styles.nameHighlight}>
                            Zaheer Hussain
                        </span>
                        <span className={styles.headingDot}>.</span>
                    </h1>

                    <div className={styles.roleWrapper}>
                        <span className={styles.roleLine}></span>

                        <h2 className={styles.role}>
                            Software Developer
                            <span className={styles.roleAnd}> & </span>
                            <span className={styles.roleHighlight}>
                                AI Engineer
                            </span>
                        </h2>
                    </div>

                    <p className={styles.description}>
                        I am a B.Tech graduate in Artificial Intelligence
                        and Data Science, passionate about building
                        modern software applications and intelligent
                        AI-powered solutions.

                        <br />

                        Working with Java, Spring Boot, React and
                        Generative AI, I enjoy transforming ideas
                        into practical technology solutions.
                    </p>

                    {/* TECHNOLOGY TAGS */}

                    <div className={styles.expertise}>
                        <span>Java</span>
                        <span>Spring Boot</span>
                        <span>React</span>
                        <span>AI / ML</span>
                    </div>

                    {/* ACTION BUTTONS */}

                    <div className={styles.actions}>

                        <a
                            href="#projects"
                            className={styles.primaryButton}
                        >
                            Explore My Projects
                        </a>

                        <a
                            href="/resume.pdf"
                            download
                            className={styles.secondaryButton}
                        >
                            Download Resume
                        </a>

                    </div>

                    {/* SOCIAL LINKS */}

                    <div className={styles.socialSection}>

                        <span className={styles.socialLabel}>
                            LET'S CONNECT
                        </span>

                        <div className={styles.socialLinks}>

                            <a
                                href="https://github.com/YOUR_USERNAME"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                GitHub
                            </a>

                            <a
                                href="https://www.linkedin.com/in/YOUR_USERNAME/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn
                            </a>

                            <a href="mailto:YOUR_EMAIL@example.com">
                                Email
                            </a>

                        </div>
                    </div>
                </div>

                {/* RIGHT PROFILE VISUAL */}

                <div className={styles.visual}>

                    <div className={styles.visualOrb}></div>

                    {/* PROFILE CARD */}

                    <div className={styles.profileCard}>

                        {/* CARD HEADER */}

                        <div className={styles.cardTop}>

                            <div className={styles.windowDots}>
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <span className={styles.cardTopLabel}>
                                PERSONAL PROFILE
                            </span>

                            <span className={styles.cardMenu}>
                                •••
                            </span>

                        </div>

                        {/* PROFILE IDENTITY */}

                        <div className={styles.profileIdentity}>

                            <div className={styles.avatarWrapper}>

                                <div className={styles.avatar}>
                                    <span>MZH</span>
                                </div>

                                <span className={styles.avatarStatus}></span>

                            </div>

                            <div className={styles.profileNameWrapper}>

                                <p className={styles.profileCaption}>
                                    DEVELOPER IDENTITY
                                </p>

                                <h3 className={styles.profileName}>
                                    Mohammed Zaheer
                                    <br />
                                    Hussain M.
                                </h3>

                                <p className={styles.profileRole}>
                                    Software Developer & AI Engineer
                                </p>

                            </div>
                        </div>

                        <div className={styles.cardDivider}></div>

                        {/* TECHNOLOGY STACK */}

                        <div className={styles.stackHeading}>
                            <span>TECHNOLOGY STACK</span>
                            <span className={styles.stackCount}>04</span>
                        </div>

                        <div className={styles.technologyList}>

                            {technologies.map((tech) => (
                                <div
                                    className={styles.technologyItem}
                                    key={tech.name}
                                >

                                    <div className={styles.technologyIcon}>
                                        {tech.icon}
                                    </div>

                                    <div className={styles.technologyInfo}>
                                        <strong>{tech.name}</strong>
                                        <span>{tech.category}</span>
                                    </div>

                                </div>
                            ))}

                        </div>

                        {/* CARD FOOTER */}

                        <div className={styles.cardFooter}>

                            <div className={styles.cardFooterStatus}>
                                <span className={styles.statusDot}></span>
                                Continuously Building & Learning
                            </div>

                            <span className={styles.cardFooterCode}>
                                MZH.01
                            </span>

                        </div>

                    </div>

                    {/* FLOATING TECHNOLOGY CARDS */}

                    <div className={`${styles.floatingCard} ${styles.floatingJava}`}>
                        <span className={styles.floatingIcon}>☕</span>

                        <div>
                            <strong>Java</strong>
                            <small>Backend</small>
                        </div>
                    </div>

                    <div className={`${styles.floatingCard} ${styles.floatingAI}`}>
                        <span className={styles.floatingIcon}>✦</span>

                        <div>
                            <strong>AI & ML</strong>
                            <small>Intelligence</small>
                        </div>
                    </div>

                    <div className={`${styles.floatingCard} ${styles.floatingReact}`}>
                        <span className={styles.floatingIcon}>⚛</span>

                        <div>
                            <strong>React</strong>
                            <small>Frontend</small>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Hero;
