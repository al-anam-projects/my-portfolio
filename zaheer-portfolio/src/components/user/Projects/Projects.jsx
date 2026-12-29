
import { useEffect, useState } from "react";
import styles from "./Projects.module.css";
import { getProjects } from "../../../services/projectService";

// ============================================
// DEFAULT PROJECT DATA
// ============================================

const defaultProjects = [
    {
        id: "default-vlx",
        title: "VLX Billing",
        category: "Full Stack Application",
        description:
            "A complete business billing and management system featuring sales invoices, purchases, customers, suppliers, payments, reports and business operations.",
        technologies: [
            "Java",
            "Spring Boot",
            "React",
            "PostgreSQL",
            "JWT",
            "Cloudinary",
        ],
        icon: "💼",
        theme: "billing",
        status: "Completed",
        projectNumber: "01",
        mainImageUrl: "/images/projects/vlx-main.png",
        subImage1Url: "/images/projects/vlx-dashboard.png",
        subImage2Url: "/images/projects/vlx-invoice.png",
        github: "",
        demo: "",
        clickMeUrl: "",
        displayOrder: 1,
    },
    {
        id: "default-hadis",
        title: "Hadis AI",
        category: "AI Assistant",
        description:
            "A personal AI-powered family assistant designed to manage family information, answer questions and provide a voice-based conversational experience.",
        technologies: [
            "Java",
            "Spring Boot",
            "Spring AI",
            "Gemini",
            "React Native",
            "PostgreSQL",
        ],
        icon: "🤖",
        theme: "hadis",
        status: "In Development",
        projectNumber: "02",
        mainImageUrl: "/images/projects/hadis-main.png",
        subImage1Url: "/images/projects/hadis-chat.png",
        subImage2Url: "/images/projects/hadis-family.png",
        github: "",
        demo: "",
        clickMeUrl: "",
        displayOrder: 2,
    },
    {
        id: "default-chai",
        title: "Chai Chew",
        category: "Food Ordering Platform",
        description:
            "A QR-based tea shop ordering platform featuring customer ordering, order tracking, admin management, payments and business insights.",
        technologies: [
            "Java",
            "Spring Boot",
            "React",
            "PostgreSQL",
            "REST API",
            "QR Ordering",
        ],
        icon: "☕",
        theme: "chai",
        status: "In Development",
        projectNumber: "03",
        mainImageUrl: "/images/projects/chai-main.png",
        subImage1Url: "/images/projects/chai-menu.png",
        subImage2Url: "/images/projects/chai-orders.png",
        github: "",
        demo: "",
        clickMeUrl: "",
        displayOrder: 3,
    },
];

// ============================================
// SAFE IMAGE URL
// ============================================

const getImageUrl = (url) => {
    if (typeof url !== "string" || !url.trim()) {
        return null;
    }

    return url.trim();
};

// ============================================
// PROJECT VISUAL
// ============================================

function ProjectVisual({ project }) {
    const images = [
        getImageUrl(project.mainImageUrl),
        getImageUrl(project.subImage1Url),
        getImageUrl(project.subImage2Url),
    ].filter(Boolean);

    return (
        <div
            className={`${styles.projectVisual} ${
                styles[project.theme] || styles.defaultTheme
            }`}
        >
            <div className={styles.visualTop}>
                <span className={styles.projectNumber}>
                    PROJECT / {project.projectNumber || "01"}
                </span>

                <span className={styles.visualIcon}>
                    {project.icon || "✦"}
                </span>
            </div>

            {images.length > 0 ? (
                <div
                    className={`${styles.imageGallery} ${
                        styles[`imageCount${images.length}`]
                    }`}
                >
                    {images.map((image, index) => (
                        <div
                            className={styles.imageFrame}
                            key={`${project.id}-${index}`}
                        >
                            <img
                                src={image}
                                alt={`${project.title} screenshot ${index + 1}`}
                                loading="lazy"
                                onError={(event) => {
                                    event.currentTarget.style.display = "none";
                                }}
                            />

                            <span className={styles.imageLabel}>
                                {index === 0 ? "MAIN" : `VIEW 0${index + 1}`}
                            </span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className={styles.visualPlaceholder}>
                    <span>{project.icon || "✦"}</span>
                    <p>{project.title}</p>
                </div>
            )}

            <div className={styles.visualBottom}>
                <span>{project.category || "PROJECT"}</span>
                <span className={styles.visualLine} />
                <span>2026</span>
            </div>
        </div>
    );
}

// ============================================
// PROJECT CARD
// ============================================

function ProjectCard({ project }) {
    const technologies = Array.isArray(project.technologies)
        ? project.technologies
        : [];

    return (
        <article className={styles.projectCard}>
            <ProjectVisual project={project} />

            <div className={styles.projectContent}>
                <div className={styles.projectMeta}>
                    <span className={styles.projectCategory}>
                        {project.category || "Application"}
                    </span>

                    {project.status && (
                        <span className={styles.projectStatus}>
                            {project.status}
                        </span>
                    )}
                </div>

                <h3 className={styles.projectTitle}>
                    {project.title || "Untitled Project"}
                </h3>

                <p className={styles.projectDescription}>
                    {project.description || ""}
                </p>

                {technologies.length > 0 && (
                    <div className={styles.technologyList}>
                        {technologies.map((technology, index) => (
                            <span key={`${technology}-${index}`}>
                                {technology}
                            </span>
                        ))}
                    </div>
                )}

                <div className={styles.projectLinks}>
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub <span>↗</span>
                        </a>
                    )}

                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Live Demo <span>↗</span>
                        </a>
                    )}

                    {project.clickMeUrl && (
                        <a
                            href={project.clickMeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.primaryLink}
                        >
                            Click Me <span>↗</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

// ============================================
// MAIN PROJECTS SECTION
// ============================================

export default function Projects() {
    const [projects, setProjects] = useState(defaultProjects);

    useEffect(() => {
        let mounted = true;

        const loadProjects = async () => {
            try {
                const response = await getProjects();

                if (!mounted) return;

                if (Array.isArray(response) && response.length > 0) {
                    const sortedProjects = [...response].sort(
                        (a, b) =>
                            (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
                    );

                    setProjects(sortedProjects);
                } else {
                    setProjects(defaultProjects);
                }
            } catch (error) {
                console.error(
                    "Failed to load public projects:",
                    error
                );

                if (mounted) {
                    setProjects(defaultProjects);
                }
            }
        };

        loadProjects();

        return () => {
            mounted = false;
        };
    }, []);

    // ========================================
    // PROJECT STATISTICS
    // ========================================

    const categoryCount = new Set(
        projects
            .map((project) => project.category)
            .filter(Boolean)
    ).size;

    const developmentCount = projects.filter((project) =>
        /development|progress/i.test(project.status || "")
    ).length;

    // ========================================
    // RENDER
    // ========================================

    return (
        <section
            id="projects"
            className={styles.projectsSection}
        >
            <div className={styles.container}>

                {/* HEADER */}

                <div className={styles.sectionHeader}>
                    <div>
                        <span className={styles.sectionEyebrow}>
                            WHAT I'VE BUILT
                        </span>

                        <h2 className={styles.sectionTitle}>
                            Featured <span>Projects.</span>
                        </h2>

                        <p className={styles.sectionDescription}>
                            A collection of applications and solutions
                            built through learning, experimentation and
                            practical development.
                        </p>
                    </div>

                    <div className={styles.headerLabel}>
                        <span className={styles.headerDot} />
                        SELECTED WORK
                    </div>
                </div>

                {/* PROJECT OVERVIEW */}

                <div className={styles.projectOverview}>
                    <div className={styles.overviewItem}>
                        <strong>
                            {String(projects.length).padStart(2, "0")}
                        </strong>

                        <span>PROJECTS</span>
                    </div>

                    <div className={styles.overviewDivider} />

                    <div className={styles.overviewItem}>
                        <strong>
                            {String(categoryCount).padStart(2, "0")}
                        </strong>

                        <span>CATEGORIES</span>
                    </div>

                    <div className={styles.overviewDivider} />

                    <div className={styles.overviewItem}>
                        <strong>
                            {String(developmentCount).padStart(2, "0")}
                        </strong>

                        <span>IN DEVELOPMENT</span>
                    </div>
                </div>

                {/* PROJECT CARDS */}

                <div className={styles.projectsGrid}>
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id ?? index}
                            project={project}
                        />
                    ))}
                </div>

                {/* FOOTER */}

                <div className={styles.projectsFooter}>
                    <span className={styles.footerLine} />

                    <p>
                        MORE IDEAS. MORE BUILDING. MORE TO COME.
                    </p>

                    <span className={styles.footerLine} />
                </div>

            </div>
        </section>
    );
}
