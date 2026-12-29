
import { useEffect, useState } from "react";
import styles from "./About.module.css";
import aboutService from "../../../services/aboutService";

// =========================================
// DEFAULT CONTENT
// =========================================

const defaultAbout = {
    sectionEyebrow: "GET TO KNOW ME",
    sectionTitle: "About",
    sectionTitleHighlight: "Me",
    sectionDescription:
        "A little about my background, technical interests and the direction I am working towards.",

    introLabel: "WHO I AM",
    introHeading: "Building technology",
    introHeadingSecond: "that solves",
    introHeadingHighlight: " real problems.",

    paragraphs: [
        "I am Mohammed Zaheer Hussain M., a B.Tech graduate in Artificial Intelligence and Data Science, currently working as a Data Analyst.",
        "My work involves business data analysis, Excel and Power BI reporting. Alongside my professional role, I build full-stack applications using Java, Spring Boot, React.js and PostgreSQL.",
        "I am also exploring Machine Learning, Deep Learning, Large Language Models and Retrieval-Augmented Generation (RAG) to develop practical AI-powered applications.",
    ],

    careerGoal: {
        icon: "◎",
        label: "MY CAREER GOAL",
        title: "Software Developer & AI Engineer",
        description:
            "Building scalable software systems and intelligent AI solutions while continuously improving my engineering skills.",
    },

    details: [
        { label: "Education", value: "B.Tech – AI & Data Science" },
        { label: "Experience", value: "Data Analyst" },
        { label: "Location", value: "Tuticorin, Tamil Nadu" },
        { label: "Career Focus", value: "Software Development & AI" },
    ],

    expertiseEyebrow: "WHAT I DO",
    expertiseTitle: "My Expertise",

    highlights: [
        {
            number: "01",
            icon: "</>",
            title: "Software Development",
            description:
                "Building full-stack applications using Java, Spring Boot, React.js, PostgreSQL and REST APIs.",
            tags: ["Java", "Spring Boot", "React.js"],
        },
        {
            number: "02",
            icon: "AI",
            title: "Artificial Intelligence",
            description:
                "Learning Machine Learning, LLMs, RAG and AI-powered application development.",
            tags: ["Machine Learning", "LLMs", "RAG"],
        },
        {
            number: "03",
            icon: "DB",
            title: "Data & Analytics",
            description:
                "Working with business data, Excel, Power BI dashboards and database management.",
            tags: ["Power BI", "Excel", "SQL"],
        },
        {
            number: "04",
            icon: "ED",
            title: "Academic Foundation",
            description:
                "B.Tech in Artificial Intelligence and Data Science with a CGPA of 8.41.",
            tags: ["B.Tech", "AI & Data Science", "8.41 CGPA"],
        },
    ],

    educationEyebrow: "ACADEMIC BACKGROUND",
    institution:
        "B.S. Abdur Rahman Crescent Institute of Science & Technology",
    degree: "B.Tech – Artificial Intelligence and Data Science",
    educationDuration: "2022–2026",
    cgpa: "8.41",
    cgpaLabel: "CGPA",
    educationIcon: "ED",

    bottomMessage:
        "Learning continuously. Building practically. Growing professionally.",

    showSectionHeader: true,
    showIntroduction: true,
    showCareerGoal: true,
    showPersonalDetails: true,
    showExpertise: true,
    showEducation: true,
    showBottomMessage: true,
};

// =========================================
// DATA NORMALIZATION
// =========================================

const normalizeAbout = (data) => {

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return defaultAbout;
    }

    const paragraphs = Array.isArray(data.paragraphs)
        ? data.paragraphs.filter(
              (item) => typeof item === "string"
          )
        : defaultAbout.paragraphs;

    const details = Array.isArray(data.details)
        ? data.details.filter(
              (item) =>
                  item &&
                  typeof item === "object" &&
                  !Array.isArray(item)
          )
        : defaultAbout.details;

    const highlights = Array.isArray(data.highlights)
        ? data.highlights.filter(
              (item) =>
                  item &&
                  typeof item === "object" &&
                  !Array.isArray(item)
          )
        : defaultAbout.highlights;

    const careerGoal =
        data.careerGoal &&
        typeof data.careerGoal === "object" &&
        !Array.isArray(data.careerGoal)
            ? {
                  ...defaultAbout.careerGoal,
                  ...data.careerGoal,
              }
            : defaultAbout.careerGoal;

    return {
        ...defaultAbout,
        ...data,

        paragraphs,
        details,
        highlights,
        careerGoal,
    };
};

// =========================================
// ABOUT COMPONENT
// =========================================

function About() {

    const [about, setAbout] = useState(defaultAbout);

    // =========================================
    // FETCH ABOUT CONTENT
    // =========================================

    useEffect(() => {

        let isMounted = true;

        const fetchAbout = async () => {

            try {

                const response = await aboutService.getPublicAbout();

                const responseData =
                    response?.data?.data ??
                    response?.data ??
                    response;

                if (isMounted) {
                    setAbout(normalizeAbout(responseData));
                }

            } catch (error) {

                console.error(
                    "Failed to load About content:",
                    error
                );

            }
        };

        fetchAbout();

        return () => {
            isMounted = false;
        };

    }, []);

    // =========================================
    // RENDER
    // =========================================

    return (

        <section id="about" className={styles.about}>

            <div className={styles.container}>

                {/* ================================= */}
                {/* SECTION HEADER */}
                {/* ================================= */}

                {about.showSectionHeader && (

                    <div className={styles.sectionHeader}>

                        <span className={styles.eyebrow}>
                            {about.sectionEyebrow}
                        </span>

                        <h2 className={styles.sectionTitle}>
                            {about.sectionTitle}{" "}
                            <span>
                                {about.sectionTitleHighlight}
                            </span>
                        </h2>

                        <p className={styles.sectionDescription}>
                            {about.sectionDescription}
                        </p>

                        <div className={styles.headingLine} />

                    </div>

                )}

                {/* ================================= */}
                {/* MAIN CONTENT */}
                {/* ================================= */}

                <div className={styles.mainGrid}>

                    {/* ================================= */}
                    {/* INTRODUCTION */}
                    {/* ================================= */}

                    {about.showIntroduction && (

                        <div className={styles.introduction}>

                            <div className={styles.introLabel}>

                                <span className={styles.introDot} />

                                {about.introLabel}

                            </div>

                            <h3 className={styles.introTitle}>

                                {about.introHeading}

                                <br />

                                {about.introHeadingSecond}

                                <span>
                                    {about.introHeadingHighlight}
                                </span>

                            </h3>

                            {/* DYNAMIC PARAGRAPHS */}

                            <div className={styles.introductionParagraphs}>

                                {about.paragraphs.map(
                                    (paragraph, index) => (

                                        <p
                                            className={styles.paragraph}
                                            key={index}
                                        >
                                            {paragraph}
                                        </p>

                                    )
                                )}

                            </div>

                            {/* ================================= */}
                            {/* CAREER GOAL */}
                            {/* ================================= */}

                            {about.showCareerGoal && (

                                <div className={styles.goalCard}>

                                    <div className={styles.goalIcon}>
                                        {about.careerGoal.icon}
                                    </div>

                                    <div className={styles.goalContent}>

                                        <span className={styles.goalLabel}>
                                            {about.careerGoal.label}
                                        </span>

                                        <h4>
                                            {about.careerGoal.title}
                                        </h4>

                                        <p>
                                            {about.careerGoal.description}
                                        </p>

                                    </div>

                                </div>

                            )}

                            {/* ================================= */}
                            {/* PERSONAL DETAILS */}
                            {/* ================================= */}

                            {about.showPersonalDetails && (

                                <div className={styles.detailsGrid}>

                                    {about.details.map((item, index) => (

                                        <div
                                            className={styles.detailItem}
                                            key={`${item.label || "detail"}-${index}`}
                                        >

                                            <span
                                                className={styles.detailLabel}
                                            >
                                                {item.label}
                                            </span>

                                            <span
                                                className={styles.detailValue}
                                            >
                                                {item.value}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    )}

                    {/* ================================= */}
                    {/* EXPERTISE */}
                    {/* ================================= */}

                    {about.showExpertise && (

                        <div className={styles.highlightsSection}>

                            <div className={styles.highlightsHeader}>

                                <div>

                                    <span
                                        className={styles.highlightsEyebrow}
                                    >
                                        {about.expertiseEyebrow}
                                    </span>

                                    <h3>
                                        {about.expertiseTitle}
                                    </h3>

                                </div>

                                <span className={styles.highlightsCount}>

                                    {String(
                                        about.highlights.length
                                    ).padStart(2, "0")}

                                    {" "}AREAS

                                </span>

                            </div>

                            {/* EXPERTISE CARDS */}

                            <div className={styles.highlightsGrid}>

                                {about.highlights.map((item, index) => (

                                    <article
                                        className={styles.highlightCard}
                                        key={`${item.number || "card"}-${index}`}
                                    >

                                        <div className={styles.cardTop}>

                                            <div className={styles.cardIcon}>
                                                {item.icon}
                                            </div>

                                            <span className={styles.cardNumber}>
                                                {item.number}
                                            </span>

                                        </div>

                                        <h4 className={styles.cardTitle}>
                                            {item.title}
                                        </h4>

                                        <p className={styles.cardDescription}>
                                            {item.description}
                                        </p>

                                        <div className={styles.cardTags}>

                                            {(Array.isArray(item.tags)
                                                ? item.tags
                                                : []
                                            ).map((tag, tagIndex) => (

                                                <span key={`${tag}-${tagIndex}`}>
                                                    {tag}
                                                </span>

                                            ))}

                                        </div>

                                    </article>

                                ))}

                            </div>

                            {/* ================================= */}
                            {/* EDUCATION */}
                            {/* ================================= */}

                            {about.showEducation && (

                                <div className={styles.educationCard}>

                                    <div className={styles.educationIcon}>
                                        {about.educationIcon}
                                    </div>

                                    <div className={styles.educationContent}>

                                        <span>
                                            {about.educationEyebrow}
                                        </span>

                                        <h4>
                                            {about.institution}
                                        </h4>

                                        <p>

                                            {about.degree}

                                            {about.educationDuration
                                                ? ` · ${about.educationDuration}`
                                                : ""}

                                        </p>

                                    </div>

                                    <div className={styles.cgpa}>

                                        <strong>
                                            {about.cgpa}
                                        </strong>

                                        <span>
                                            {about.cgpaLabel}
                                        </span>

                                    </div>

                                </div>

                            )}

                        </div>

                    )}

                </div>

                {/* ================================= */}
                {/* BOTTOM MESSAGE */}
                {/* ================================= */}

                {about.showBottomMessage && (

                    <div className={styles.bottomMessage}>

                        <span className={styles.bottomDot} />

                        <p>
                            {about.bottomMessage}
                        </p>

                    </div>

                )}

            </div>

        </section>
    );
}

export default About;
