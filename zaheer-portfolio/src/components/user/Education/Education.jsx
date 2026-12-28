
import styles from "./Education.module.css";

const education = [
    {
        degree: "Bachelor of Technology",
        specialization: "Artificial Intelligence and Data Science",
        institution:
            "B.S. Abdur Rahman Crescent Institute of Science & Technology",
        duration: "2022 – 2026",
        location: "Tamil Nadu, India",
        status: "Completed",
        cgpa: "8.41",
        description:
            "Completed a B.Tech degree focused on computer science, programming, artificial intelligence, machine learning and data science. Built a strong academic foundation for software development and AI engineering.",
        subjects: [
            "Java Programming",
            "Data Structures",
            "Database Management",
            "Machine Learning",
            "Artificial Intelligence",
            "Data Science",
        ],
    },
];

function Education() {
    return (
        <section id="education" className={styles.education}>
            <div className={styles.container}>

                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        Academic Background
                    </span>

                    <h2 className={styles.sectionTitle}>
                        My <span>Education</span>
                    </h2>

                    <div className={styles.headingLine} />

                    <p className={styles.sectionDescription}>
                        My academic journey and the foundation behind
                        my technical knowledge.
                    </p>
                </div>

                <div className={styles.educationList}>
                    {education.map((item, index) => (
                        <article className={styles.educationCard} key={index}>

                            <div className={styles.cardTop}>
                                <div className={styles.degreeIcon}>
                                    <svg viewBox="0 0 24 24" fill="none">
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
                                </div>

                                <div className={styles.degreeContent}>
                                    <div className={styles.degreeTitleRow}>
                                        <h3>{item.degree}</h3>
                                        <span className={styles.status}>
                                            <span />
                                            {item.status}
                                        </span>
                                    </div>

                                    <p className={styles.specialization}>
                                        {item.specialization}
                                    </p>

                                    <h4 className={styles.institution}>
                                        {item.institution}
                                    </h4>
                                </div>
                            </div>

                            <div className={styles.details}>
                                <div className={styles.detailItem}>
                                    <span className={styles.detailIcon}>◷</span>
                                    <span>{item.duration}</span>
                                </div>

                                <div className={styles.detailItem}>
                                    <span className={styles.detailIcon}>⌖</span>
                                    <span>{item.location}</span>
                                </div>

                                <div className={styles.detailItem}>
                                    <span className={styles.detailIcon}>★</span>
                                    <span>CGPA: {item.cgpa}</span>
                                </div>
                            </div>

                            <p className={styles.description}>
                                {item.description}
                            </p>

                            <div className={styles.coursework}>
                                <h4>
                                    <span className={styles.bookIcon}>▤</span>
                                    Relevant Coursework
                                </h4>

                                <div className={styles.subjects}>
                                    {item.subjects.map((subject) => (
                                        <span key={subject}>
                                            {subject}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.cardFooter}>
                                <span className={styles.footerDot} />
                                Academic Foundation
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Education;
