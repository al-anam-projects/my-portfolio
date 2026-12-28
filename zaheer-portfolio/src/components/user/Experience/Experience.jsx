
import styles from "./Experience.module.css";

const experiences = [
    {
        role: "Data Analyst",
        company: "Chennai Gold Private Limited",
        location: "India",
        employmentType: "Full Time",
        duration: "2026 – Present",
        description:
            "Working with business data to generate reports, analyze information, and support business operations through data visualization.",
        responsibilities: [
            "Developing interactive reports and dashboards using Power BI.",
            "Working with Excel for data organization and analysis.",
            "Preparing business reports and presenting useful insights.",
            "Analyzing sales and business-related data.",
        ],
        technologies: [
            "Power BI",
            "Microsoft Excel",
            "Data Analysis",
        ],
    },
];

function CheckIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={styles.checkIcon}
        >
            <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.8"
            />
            <path
                d="m8 12 2.5 2.5L16 9"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function Experience() {
    return (
        <section id="experience" className={styles.experience}>
            <div className={styles.container}>

                {/* SECTION HEADER */}

                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        MY PROFESSIONAL JOURNEY
                    </span>

                    <h2 className={styles.sectionTitle}>
                        Work <span>Experience</span>
                    </h2>

                    <p className={styles.sectionDescription}>
                        My professional experience, responsibilities,
                        and practical exposure to business technology.
                    </p>

                    <div className={styles.headingLine} />
                </div>

                {/* EXPERIENCE OVERVIEW */}

                <div className={styles.overview}>
                    <div className={styles.overviewIcon}>
                        <span>01</span>
                    </div>

                    <div className={styles.overviewContent}>
                        <strong>Professional Experience</strong>
                        <span>
                            Building practical knowledge through real-world
                            business and data analytics work.
                        </span>
                    </div>

                    <div className={styles.overviewStatus}>
                        <span className={styles.activeDot} />
                        Currently Working
                    </div>
                </div>

                {/* EXPERIENCE TIMELINE */}

                <div className={styles.timeline}>
                    {experiences.map((experience, index) => (
                        <article
                            className={styles.timelineItem}
                            key={`${experience.company}-${index}`}
                        >
                            <div className={styles.timelineMarker}>
                                <span />
                            </div>

                            <div className={styles.experienceCard}>

                                {/* CARD TOP */}

                                <div className={styles.cardTop}>
                                    <div className={styles.roleInformation}>
                                        <span className={styles.employmentType}>
                                            <span className={styles.briefcaseIcon}>
                                                WORK
                                            </span>
                                            {experience.employmentType}
                                        </span>

                                        <h3 className={styles.role}>
                                            {experience.role}
                                        </h3>

                                        <p className={styles.company}>
                                            {experience.company}
                                        </p>
                                    </div>

                                    <div className={styles.metaInformation}>
                                        <div className={styles.metaItem}>
                                            <span className={styles.metaIcon}>
                                                CAL
                                            </span>
                                            <span>{experience.duration}</span>
                                        </div>

                                        <div className={styles.metaItem}>
                                            <span className={styles.metaIcon}>
                                                LOC
                                            </span>
                                            <span>{experience.location}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.cardDivider} />

                                {/* DESCRIPTION */}

                                <div className={styles.descriptionBlock}>
                                    <span className={styles.contentLabel}>
                                        OVERVIEW
                                    </span>

                                    <p className={styles.description}>
                                        {experience.description}
                                    </p>
                                </div>

                                {/* RESPONSIBILITIES */}

                                <div className={styles.responsibilities}>
                                    <h4 className={styles.subHeading}>
                                        Key Responsibilities
                                    </h4>

                                    <div className={styles.responsibilityList}>
                                        {experience.responsibilities.map(
                                            (responsibility, i) => (
                                                <div
                                                    className={styles.responsibilityItem}
                                                    key={i}
                                                >
                                                    <CheckIcon />

                                                    <p>{responsibility}</p>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>

                                {/* TECHNOLOGIES */}

                                <div className={styles.technologySection}>
                                    <h4 className={styles.subHeading}>
                                        Tools & Technologies
                                    </h4>

                                    <div className={styles.technologyList}>
                                        {experience.technologies.map((tech) => (
                                            <span
                                                className={styles.technologyTag}
                                                key={tech}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* CARD FOOTER */}

                                <div className={styles.cardFooter}>
                                    <span>PROFESSIONAL EXPERIENCE</span>

                                    <span className={styles.footerDot} />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* BOTTOM MESSAGE */}

                <div className={styles.bottomMessage}>
                    <span>✦</span>
                    <p>
                        Continuously learning and growing through practical
                        professional experience.
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Experience;
