
import styles from "./About.module.css";

const highlights = [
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
];

const details = [
    {
        label: "Education",
        value: "B.Tech – AI & Data Science",
    },
    {
        label: "Experience",
        value: "Data Analyst",
    },
    {
        label: "Location",
        value: "Tuticorin, Tamil Nadu",
    },
    {
        label: "Career Focus",
        value: "Software Development & AI",
    },
];

function About() {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>

                {/* SECTION HEADER */}

                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        GET TO KNOW ME
                    </span>

                    <h2 className={styles.sectionTitle}>
                        About <span>Me</span>
                    </h2>

                    <p className={styles.sectionDescription}>
                        A little about my background, technical interests
                        and the direction I am working towards.
                    </p>

                    <div className={styles.headingLine} />
                </div>

                {/* MAIN CONTENT */}

                <div className={styles.mainGrid}>

                    {/* INTRODUCTION */}

                    <div className={styles.introduction}>
                        <div className={styles.introLabel}>
                            <span className={styles.introDot} />
                            WHO I AM
                        </div>

                        <h3 className={styles.introTitle}>
                            Building technology
                            <br />
                            that solves
                            <span> real problems.</span>
                        </h3>

                        <p className={styles.paragraph}>
                            I am Mohammed Zaheer Hussain M., a B.Tech
                            graduate in Artificial Intelligence and
                            Data Science, currently working as a
                            Data Analyst.
                        </p>

                        <p className={styles.paragraph}>
                            My work involves business data analysis,
                            Excel and Power BI reporting. Alongside
                            my professional role, I build full-stack
                            applications using Java, Spring Boot,
                            React.js and PostgreSQL.
                        </p>

                        <p className={styles.paragraph}>
                            I am also exploring Machine Learning,
                            Deep Learning, Large Language Models
                            and Retrieval-Augmented Generation (RAG)
                            to develop practical AI-powered applications.
                        </p>

                        {/* CAREER GOAL */}

                        <div className={styles.goalCard}>
                            <div className={styles.goalIcon}>
                                ◎
                            </div>

                            <div className={styles.goalContent}>
                                <span className={styles.goalLabel}>
                                    MY CAREER GOAL
                                </span>

                                <h4>
                                    Software Developer & AI Engineer
                                </h4>

                                <p>
                                    Building scalable software systems
                                    and intelligent AI solutions while
                                    continuously improving my engineering
                                    skills.
                                </p>
                            </div>
                        </div>

                        {/* PERSONAL DETAILS */}

                        <div className={styles.detailsGrid}>
                            {details.map((item) => (
                                <div
                                    className={styles.detailItem}
                                    key={item.label}
                                >
                                    <span className={styles.detailLabel}>
                                        {item.label}
                                    </span>

                                    <span className={styles.detailValue}>
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* EXPERTISE */}

                    <div className={styles.highlightsSection}>
                        <div className={styles.highlightsHeader}>
                            <div>
                                <span className={styles.highlightsEyebrow}>
                                    WHAT I DO
                                </span>

                                <h3>My Expertise</h3>
                            </div>

                            <span className={styles.highlightsCount}>
                                04 AREAS
                            </span>
                        </div>

                        <div className={styles.highlightsGrid}>
                            {highlights.map((item) => (
                                <article
                                    className={styles.highlightCard}
                                    key={item.number}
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
                                        {item.tags.map((tag) => (
                                            <span key={tag}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>

                        {/* EDUCATION */}

                        <div className={styles.educationCard}>
                            <div className={styles.educationIcon}>
                                ED
                            </div>

                            <div className={styles.educationContent}>
                                <span>ACADEMIC BACKGROUND</span>

                                <h4>
                                    B.S. Abdur Rahman Crescent Institute
                                    of Science & Technology
                                </h4>

                                <p>
                                    B.Tech – Artificial Intelligence
                                    and Data Science · 2022–2026
                                </p>
                            </div>

                            <div className={styles.cgpa}>
                                <strong>8.41</strong>
                                <span>CGPA</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BOTTOM MESSAGE */}

                <div className={styles.bottomMessage}>
                    <span className={styles.bottomDot} />

                    <p>
                        Learning continuously. Building practically.
                        Growing professionally.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About;
