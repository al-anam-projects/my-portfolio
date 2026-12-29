
import { useEffect, useState } from "react";
import styles from "./Experience.module.css";
import { getExperiences } from "../../../services/experienceService";

// ============================================
// DEFAULT EXPERIENCE DATA
// ============================================

const defaultExperiences = [
    {
        id: "default-experience-1",
        role: "Data Analyst",
        company: "Chennai Gold Private Limited",
        location: "India",
        employmentType: "Full Time",

        startDate: "2026-01",
endDate: null,
current: true,

period: "",
duration: "",
status: "CURRENT",
        description:
            "Worked with business data to generate reports, analyze information, and support business operations through data visualization.",

        responsibilities: [
            "Developed interactive reports and dashboards using Power BI.",
            "Worked with Excel for data organization and analysis.",
            "Prepared business reports and presented useful insights.",
            "Analyzed sales and business-related data.",
        ],

        technologies: [
            "Power BI",
            "Microsoft Excel",
            "Data Analysis",
        ],

        displayOrder: 1,
        active: true,
    },
];

// ============================================
// NORMALIZE API RESPONSE
// ============================================

const normalizeExperiences = (response) => {
    let data = response;

    if (data?.data !== undefined) {
        data = data.data;
    }

    if (data?.experiences !== undefined) {
        data = data.experiences;
    }

    if (!Array.isArray(data)) {
        return [];
    }

    return data
        .filter(
            (item) =>
                item &&
                item.active !== false
        )
        .map((item) => {
            const status = item.status || "";

            const current =
                item.current !== null &&
                item.current !== undefined
                    ? item.current === true
                    : String(status).toUpperCase() === "CURRENT";

            return {
                id: item.id,

                role: item.role || "",
                company: item.company || "",
                location: item.location || "",
                employmentType: item.employmentType || "",

                startDate: item.startDate || null,
                endDate: item.endDate || null,

                current,

                period: item.period || "",
                duration: item.duration || "",

                status,

                description: item.description || "",

                responsibilities: Array.isArray(item.responsibilities)
                    ? item.responsibilities.filter(
                        (value) =>
                            typeof value === "string" &&
                            value.trim() !== ""
                    )
                    : [],

                technologies: Array.isArray(item.technologies)
                    ? item.technologies.filter(
                        (value) =>
                            typeof value === "string" &&
                            value.trim() !== ""
                    )
                    : [],

                displayOrder: item.displayOrder ?? 0,
                active: item.active !== false,
            };
        })
        .sort(
            (a, b) =>
                (a.displayOrder ?? 0) -
                (b.displayOrder ?? 0)
        );
};

// ============================================
// FORMAT MONTH AND YEAR
// ============================================

const formatMonthYear = (date) => {
    if (!date) return "";

    const [year, month] = String(date).split("-");

    const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ];

    const monthIndex = Number(month) - 1;

    if (
        !year ||
        !month ||
        monthIndex < 0 ||
        monthIndex > 11
    ) {
        return String(date);
    }

    return `${monthNames[monthIndex]} ${year}`;
};

// ============================================
// FORMAT EMPLOYMENT PERIOD
// ============================================

const formatEmploymentPeriod = (experience) => {
    // Prefer the period calculated by the backend.
    if (experience.period) {
        return experience.period;
    }

    // Otherwise construct the period from the dates.
    const start = formatMonthYear(experience.startDate);

    if (!start) {
        return "";
    }

    const end = experience.current
        ? "Present"
        : formatMonthYear(experience.endDate);

    if (!end) {
        return start;
    }

    return `${start} – ${end}`;
};

// ============================================
// CHECK ICON
// ============================================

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

// ============================================
// MAIN EXPERIENCE COMPONENT
// ============================================

function Experience() {
    const [experiences, setExperiences] = useState(
        defaultExperiences
    );

    const [loading, setLoading] = useState(true);

    // ========================================
    // FETCH EXPERIENCE DATA
    // ========================================

    useEffect(() => {
        let isMounted = true;

        const loadExperiences = async () => {
            try {
                setLoading(true);

                const response = await getExperiences();

                if (!isMounted) return;

                const apiExperiences =
                    normalizeExperiences(response);

                setExperiences(
                    apiExperiences.length > 0
                        ? apiExperiences
                        : defaultExperiences
                );
            } catch (error) {
                console.error(
                    "Failed to load experience:",
                    error
                );

                if (isMounted) {
                    setExperiences(defaultExperiences);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadExperiences();

        return () => {
            isMounted = false;
        };
    }, []);

    // ========================================
    // OVERVIEW STATUS
    // ========================================

    const currentlyWorking = experiences.some(
        (experience) => experience.current === true
    );

    // ========================================
    // RENDER
    // ========================================

    return (
        <section
            id="experience"
            className={styles.experience}
        >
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
                        <span>
                            {String(experiences.length).padStart(2, "0")}
                        </span>
                    </div>

                    <div className={styles.overviewContent}>
                        <strong>
                            Professional Experience
                        </strong>

                        <span>
                            Building practical knowledge through real-world
                            business and technology experience.
                        </span>
                    </div>

                    <div className={styles.overviewStatus}>
                        {currentlyWorking && (
                            <span className={styles.activeDot} />
                        )}

                        {currentlyWorking
                            ? "Currently Working"
                            : "Professional Experience"}
                    </div>
                </div>

                {/* EXPERIENCE TIMELINE */}

                <div className={styles.timeline}>

                    {experiences.map((experience, index) => {
                        const employmentPeriod =
                            formatEmploymentPeriod(experience);

                        return (
                            <article
                                className={styles.timelineItem}
                                key={
                                    experience.id ||
                                    `${experience.company}-${index}`
                                }
                            >
                                <div className={styles.timelineMarker}>
                                    <span />
                                </div>

                                <div className={styles.experienceCard}>

                                    {/* CARD TOP */}

                                    <div className={styles.cardTop}>

                                        <div className={styles.roleInformation}>

                                            {experience.employmentType && (
                                                <span className={styles.employmentType}>
                                                    <span className={styles.briefcaseIcon}>
                                                        WORK
                                                    </span>

                                                    {experience.employmentType}
                                                </span>
                                            )}

                                            <h3 className={styles.role}>
                                                {experience.role}
                                            </h3>

                                            <p className={styles.company}>
                                                {experience.company}
                                            </p>

                                        </div>

                                        {/* EMPLOYMENT INFORMATION */}

                                        <div className={styles.metaInformation}>

                                            {/* START DATE AND END DATE */}

                                            {employmentPeriod && (
                                                <div className={styles.metaItem}>
                                                    <span className={styles.metaIcon}>
                                                        CAL
                                                    </span>

                                                    <span>
                                                        {employmentPeriod}
                                                    </span>
                                                </div>
                                            )}

                                            {/* DURATION */}

                                            {experience.duration && (
                                                <div className={styles.metaItem}>
                                                    <span className={styles.metaIcon}>
                                                        EXP
                                                    </span>

                                                    <span>
                                                        {experience.duration}
                                                    </span>
                                                </div>
                                            )}

                                            {/* LOCATION */}

                                            {experience.location && (
                                                <div className={styles.metaItem}>
                                                    <span className={styles.metaIcon}>
                                                        LOC
                                                    </span>

                                                    <span>
                                                        {experience.location}
                                                    </span>
                                                </div>
                                            )}

                                        </div>
                                    </div>

                                    <div className={styles.cardDivider} />

                                    {/* DESCRIPTION */}

                                    {experience.description && (
                                        <div className={styles.descriptionBlock}>
                                            <span className={styles.contentLabel}>
                                                OVERVIEW
                                            </span>

                                            <p className={styles.description}>
                                                {experience.description}
                                            </p>
                                        </div>
                                    )}

                                    {/* RESPONSIBILITIES */}

                                    {experience.responsibilities.length > 0 && (
                                        <div className={styles.responsibilities}>

                                            <h4 className={styles.subHeading}>
                                                Key Responsibilities
                                            </h4>

                                            <div className={styles.responsibilityList}>

                                                {experience.responsibilities.map(
                                                    (responsibility, i) => (
                                                        <div
                                                            className={styles.responsibilityItem}
                                                            key={`${experience.id}-responsibility-${i}`}
                                                        >
                                                            <CheckIcon />

                                                            <p>
                                                                {responsibility}
                                                            </p>
                                                        </div>
                                                    )
                                                )}

                                            </div>
                                        </div>
                                    )}

                                    {/* TECHNOLOGIES */}

                                    {experience.technologies.length > 0 && (
                                        <div className={styles.technologySection}>

                                            <h4 className={styles.subHeading}>
                                                Tools & Technologies
                                            </h4>

                                            <div className={styles.technologyList}>

                                                {experience.technologies.map(
                                                    (tech, i) => (
                                                        <span
                                                            className={styles.technologyTag}
                                                            key={`${experience.id}-technology-${i}`}
                                                        >
                                                            {tech}
                                                        </span>
                                                    )
                                                )}

                                            </div>
                                        </div>
                                    )}

                                    {/* CARD FOOTER */}

                                    <div className={styles.cardFooter}>
                                        <span>
                                            PROFESSIONAL EXPERIENCE
                                        </span>

                                        <span className={styles.footerDot} />
                                    </div>

                                </div>
                            </article>
                        );
                    })}

                </div>

                {/* LOADING STATE */}

                {loading && (
                    <p className={styles.sectionDescription}>
                        Loading professional experience...
                    </p>
                )}

                {/* EMPTY STATE */}

                {!loading && experiences.length === 0 && (
                    <p className={styles.sectionDescription}>
                        No professional experience available.
                    </p>
                )}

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
