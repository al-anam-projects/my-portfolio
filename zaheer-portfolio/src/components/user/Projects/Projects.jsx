
import styles from "./Projects.module.css";

const projects = [
    {
        title: "VLX Billing",
        category: "Full Stack Application",
        description:
            "A business billing and management system featuring sales invoices, purchases, customers, suppliers, payments, reports and business settings.",
        technologies: [
            "Java",
            "Spring Boot",
            "React",
            "PostgreSQL",
            "JWT",
            "Cloudinary",
        ],
        icon: "VLX",
        theme: "billing",
        github: "",
        demo: "",
        status: "In Development",
        number: "01",
    },
    {
        title: "Hadis AI",
        category: "AI-Powered Application",
        description:
            "An intelligent family assistant designed to answer family-related questions using stored family information and AI-powered conversations with voice interaction.",
        technologies: [
            "Java",
            "Spring Boot",
            "Spring AI",
            "Gemini",
            "React Native",
        ],
        icon: "AI",
        theme: "hadis",
        github: "",
        demo: "",
        status: "In Development",
        number: "02",
    },
    {
        title: "Chai Chew Tea Shop",
        category: "QR Ordering Application",
        description:
            "A QR-based ordering platform where customers browse the menu, place orders and track preparation while staff manage orders through an admin dashboard.",
        technologies: [
            "Java",
            "Spring Boot",
            "React",
            "PostgreSQL",
            "QR Code",
        ],
        icon: "CC",
        theme: "chai",
        github: "",
        demo: "",
        status: "In Development",
        number: "03",
    },
];

function Projects() {
    return (
        <section id="projects" className={styles.projects}>
            <div className={styles.container}>

                {/* SECTION HEADER */}

                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        MY DEVELOPMENT WORK
                    </span>

                    <h2 className={styles.sectionTitle}>
                        Featured <span>Projects</span>
                    </h2>

                    <p className={styles.sectionDescription}>
                        Practical applications that demonstrate my
                        development skills, technical knowledge and
                        problem-solving abilities.
                    </p>

                    <div className={styles.headingLine} />
                </div>

                {/* PROJECT OVERVIEW */}

                <div className={styles.projectOverview}>
                    <div className={styles.overviewItem}>
                        <strong>03</strong>
                        <span>Featured Projects</span>
                    </div>

                    <div className={styles.overviewDivider} />

                    <div className={styles.overviewItem}>
                        <strong>02</strong>
                        <span>Development Areas</span>
                    </div>

                    <div className={styles.overviewDivider} />

                    <div className={styles.overviewItem}>
                        <strong>01</strong>
                        <span>Continuous Improvement</span>
                    </div>
                </div>

                {/* PROJECT GRID */}

                <div className={styles.projectGrid}>
                    {projects.map((project) => (
                        <article
                            className={styles.projectCard}
                            key={project.number}
                        >

                            {/* PROJECT VISUAL */}

                            <div
                                className={`${styles.projectVisual} ${styles[project.theme]}`}
                            >
                                <div className={styles.visualPattern} />

                                <div className={styles.visualTop}>
                                    <span className={styles.projectNumber}>
                                        PROJECT / {project.number}
                                    </span>

                                    <span className={styles.status}>
                                        <span className={styles.statusDot} />
                                        {project.status}
                                    </span>
                                </div>

                                <div className={styles.projectLogo}>
                                    {project.icon}
                                </div>

                                <div className={styles.visualBottom}>
                                    <span>{project.category}</span>
                                    <span className={styles.visualLine} />
                                </div>
                            </div>

                            {/* PROJECT CONTENT */}

                            <div className={styles.projectContent}>
                                <div className={styles.projectHeading}>
                                    <div>
                                        <span className={styles.projectLabel}>
                                            FEATURED PROJECT
                                        </span>

                                        <h3 className={styles.projectTitle}>
                                            {project.title}
                                        </h3>
                                    </div>

                                    <span className={styles.projectIndex}>
                                        {project.number}
                                    </span>
                                </div>

                                <p className={styles.projectDescription}>
                                    {project.description}
                                </p>

                                {/* TECHNOLOGIES */}

                                <div className={styles.technologySection}>
                                    <span className={styles.technologyHeading}>
                                        TECHNOLOGIES
                                    </span>

                                    <div className={styles.technologyList}>
                                        {project.technologies.map((tech) => (
                                            <span
                                                className={styles.technologyTag}
                                                key={tech}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* PROJECT LINKS */}

                                <div className={styles.projectFooter}>
                                    {project.github ? (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.githubLink}
                                        >
                                            GitHub
                                            <span>↗</span>
                                        </a>
                                    ) : (
                                        <span className={styles.comingSoon}>
                                            GitHub coming soon
                                        </span>
                                    )}

                                    {project.demo ? (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.demoLink}
                                        >
                                            Live Demo
                                            <span>↗</span>
                                        </a>
                                    ) : (
                                        <span className={styles.demoComingSoon}>
                                            Demo coming soon
                                        </span>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* BOTTOM MESSAGE */}

                <div className={styles.bottomMessage}>
                    <span className={styles.bottomIcon}>✦</span>

                    <p>
                        Always building, learning and improving through
                        real-world projects.
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Projects;
