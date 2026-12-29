
import { useEffect, useState } from "react";
import styles from "./Education.module.css";
import { getQualifications } from "../../../services/qualificationService";

// ============================================
// DEFAULT EDUCATION DATA
// ============================================

const defaultEducation = [
    {
        id: "default-education-1",
        type: "EDUCATION",
        title: "Bachelor of Technology",
        specialization: "Artificial Intelligence and Data Science",
        institution:
            "B.S. Abdur Rahman Crescent Institute of Science and Technology",
        duration: "2022 - 2026",
        location: "Tamil Nadu, India",
        status: "Completed",
        grade: "8.41 CGPA",
        description:
            "Completed a Bachelor of Technology in Artificial Intelligence and Data Science, developing a strong foundation in programming, software development, databases, data analytics, and artificial intelligence.",
        details: [
            "Programming with Java",
            "Data Structures and Algorithms",
            "Database Management Systems",
            "Machine Learning",
            "Artificial Intelligence",
            "Web Development",
        ],
        credentialUrl: "",
        credentialId: "",
        displayOrder: 1,
        active: true,
    },
];

// ============================================
// DEFAULT CERTIFICATION DATA
// ============================================

const defaultCertifications = [
    {
        id: "default-certification-1",
        type: "CERTIFICATION",
        title: "Java",
        specialization: "Spring Boot",
        institution: "Certification Provider",
        duration: "2026",
        location: "",
        status: "Completed",
        grade: "",
        description:
            "Completed certification covering Java programming and Spring Boot application development.",
        details: [
            "Java Programming",
            "Spring Boot",
            "REST API Development",
            "Backend Development",
        ],
        credentialUrl: "",
        credentialId: "",
        displayOrder: 1,
        active: true,
    },
];

// ============================================
// NORMALIZE API RESPONSE
// ============================================

const normalizeQualifications = (response, type) => {
    let data = response;

    if (data?.data !== undefined) {
        data = data.data;
    }

    if (data?.qualifications !== undefined) {
        data = data.qualifications;
    }

    if (!Array.isArray(data)) {
        return [];
    }

    return data
        .filter(
            (item) =>
                item &&
                String(item.type || "").toUpperCase() === type &&
                item.active !== false
        )
        .map((item) => ({
            id: item.id,
            type,
            title: item.title || "",
            specialization: item.specialization || "",
            institution: item.institution || "",
            duration: item.duration || "",
            location: item.location || "",
            status: item.status || "",
            grade: item.grade || "",
            description: item.description || "",
            details: Array.isArray(item.details)
                ? item.details.filter(
                    (detail) =>
                        typeof detail === "string" &&
                        detail.trim() !== ""
                )
                : [],
            credentialUrl: item.credentialUrl || "",
            credentialId: item.credentialId || "",
            displayOrder: item.displayOrder ?? 0,
            active: item.active !== false,
        }))
        .sort(
            (a, b) => a.displayOrder - b.displayOrder
        );
};

// ============================================
// REUSABLE QUALIFICATION CARD
// ============================================

function QualificationCard({ item, isCertification = false }) {
    return (
        <article
            className={styles.educationCard}
            key={item.id}
        >
            {/* CARD TOP */}

            <div className={styles.cardTop}>

                <div className={styles.degreeIcon}>
                    {isCertification ? (
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <circle
                                cx="12"
                                cy="8"
                                r="6"
                                stroke="currentColor"
                                strokeWidth="1.7"
                            />
                            <path
                                d="M8.5 13L7 22L12 19L17 22L15.5 13"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinejoin="round"
                            />
                        </svg>
                    ) : (
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path
                                d="M2 9L12 4L22 9L12 14L2 9Z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M6 11V16C9.5 19 14.5 19 18 16V11"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                            />
                            <path
                                d="M22 9V15"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                            />
                        </svg>
                    )}
                </div>

                <div className={styles.degreeContent}>

                    <div className={styles.degreeTitleRow}>
                        <h3 className={styles.degreeTitle}>
                            {item.title}
                        </h3>

                        {item.status && (
                            <span className={styles.status}>
                                {item.status}
                            </span>
                        )}
                    </div>

                    {item.specialization && (
                        <p className={styles.specialization}>
                            {item.specialization}
                        </p>
                    )}

                    <h4 className={styles.institution}>
                        {item.institution}
                    </h4>

                </div>
            </div>

            {/* DETAILS */}

            {(item.duration || item.location || item.grade) && (
                <div className={styles.details}>

                    {item.duration && (
                        <div className={styles.detailItem}>
                            <span className={styles.detailIcon}>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <rect
                                        x="3"
                                        y="5"
                                        width="18"
                                        height="16"
                                        rx="2"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                    />
                                    <path
                                        d="M16 3V7M8 3V7M3 10H21"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                            <span>{item.duration}</span>
                        </div>
                    )}

                    {item.location && (
                        <div className={styles.detailItem}>
                            <span className={styles.detailIcon}>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M20 10C20 15 12 22 12 22S4 15 4 10C4 5.58 7.58 2 12 2S20 5.58 20 10Z"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                    />
                                    <circle
                                        cx="12"
                                        cy="10"
                                        r="2.5"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                    />
                                </svg>
                            </span>
                            <span>{item.location}</span>
                        </div>
                    )}

                    {item.grade && (
                        <div className={styles.detailItem}>
                            <span className={styles.detailIcon}>
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </span>
                            <span>{item.grade}</span>
                        </div>
                    )}

                </div>
            )}

            {/* DESCRIPTION */}

            {item.description && (
                <p className={styles.description}>
                    {item.description}
                </p>
            )}

            {/* DETAILS / COURSEWORK */}

            {item.details.length > 0 && (
                <div className={styles.coursework}>

                    <h4>
                        <span className={styles.bookIcon}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M6.5 2H20V22H6.5A2.5 2.5 0 0 1 4 19.5V4.5A2.5 2.5 0 0 1 6.5 2Z"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                />
                            </svg>
                        </span>

                        {isCertification
                            ? "Topics & Skills Covered"
                            : "Coursework & Subjects"}
                    </h4>

                    <div className={styles.subjects}>
                        {item.details.map((detail, index) => (
                            <span
                                className={styles.detailItem}
                                key={`${item.id}-detail-${index}`}
                            >
                                {detail}
                            </span>
                        ))}
                    </div>

                </div>
            )}

            {/* CREDENTIAL INFORMATION */}

            {(item.credentialId || item.credentialUrl) && (
                <div className={styles.cardFooter}>

                    {item.credentialId && (
                        <span>
                            Credential ID: {item.credentialId}
                        </span>
                    )}

                    {item.credentialUrl && (
                        <a
                            href={item.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View Credential ↗
                        </a>
                    )}

                </div>
            )}

            {/* CARD FOOTER */}

            <div className={styles.cardFooter}>
                <span className={styles.footerDot}></span>
                <span>
                    {isCertification
                        ? "Professional Certification"
                        : "Academic Qualification"}
                </span>
            </div>

        </article>
    );
}

// ============================================
// MAIN EDUCATION COMPONENT
// ============================================

function Education() {
    const [education, setEducation] = useState(defaultEducation);
    const [certifications, setCertifications] = useState(
        defaultCertifications
    );

    const [loading, setLoading] = useState(true);

    // ========================================
    // FETCH BOTH TYPES FROM DATABASE
    // ========================================

    useEffect(() => {
        let isMounted = true;

        const fetchQualifications = async () => {
            try {
                setLoading(true);

                const [educationResponse, certificationResponse] =
                    await Promise.all([
                        getQualifications("EDUCATION"),
                        getQualifications("CERTIFICATION"),
                    ]);

                if (!isMounted) return;

                const educationData = normalizeQualifications(
                    educationResponse,
                    "EDUCATION"
                );

                const certificationData = normalizeQualifications(
                    certificationResponse,
                    "CERTIFICATION"
                );

                setEducation(
                    educationData.length > 0
                        ? educationData
                        : defaultEducation
                );

                setCertifications(
                    certificationData.length > 0
                        ? certificationData
                        : defaultCertifications
                );

            } catch (error) {
                console.error(
                    "Failed to load qualifications:",
                    error
                );

                if (isMounted) {
                    setEducation(defaultEducation);
                    setCertifications(defaultCertifications);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchQualifications();

        return () => {
            isMounted = false;
        };
    }, []);

    // ========================================
    // RENDER
    // ========================================

    return (
        <section
            id="education"
            className={styles.education}
        >
            <div className={styles.container}>

                {/* MAIN SECTION HEADER */}

                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        MY BACKGROUND
                    </span>

                    <h2 className={styles.sectionTitle}>
                        Education & Certifications
                    </h2>

                    <div className={styles.headingLine}></div>

                    <p className={styles.sectionDescription}>
                        My academic journey, professional
                        certifications, and continuous learning.
                    </p>
                </div>

                {loading ? (
                    <div className={styles.educationList}>
                        <article className={styles.educationCard}>
                            <p>Loading qualifications...</p>
                        </article>
                    </div>
                ) : (
                    <>
                        {/* =================================
                            EDUCATION SECTION
                        ================================= */}

                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                Education
                            </h2>

                            <p className={styles.sectionDescription}>
                                My academic qualifications and educational background.
                            </p>
                        </div>

                        <div className={styles.educationList}>
                            {education.map((item) => (
                                <QualificationCard
                                    key={item.id}
                                    item={item}
                                    isCertification={false}
                                />
                            ))}
                        </div>

                        {/* =================================
                            CERTIFICATION SECTION
                        ================================= */}

                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                Certifications
                            </h2>

                            <p className={styles.sectionDescription}>
                                Professional certifications, technical
                                achievements, and skills gained.
                            </p>
                        </div>

                        <div className={styles.educationList}>
                            {certifications.map((item) => (
                                <QualificationCard
                                    key={item.id}
                                    item={item}
                                    isCertification={true}
                                />
                            ))}
                        </div>
                    </>
                )}

            </div>
        </section>
    );
}

export default Education;
