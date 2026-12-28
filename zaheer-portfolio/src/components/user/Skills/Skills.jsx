
import styles from "./Skills.module.css";

const skillCategories = [
    {
        number: "01",
        icon: "</>",
        title: "Frontend Development",
        description: "Building responsive and interactive user interfaces.",
        skills: [
            { name: "React.js", level: "Intermediate" },
            { name: "JavaScript", level: "Intermediate" },
            { name: "HTML5", level: "Intermediate" },
            { name: "CSS3", level: "Intermediate" },
            { name: "Tailwind CSS", level: "Learning" },
            { name: "React Native", level: "Basic" },
        ],
    },
    {
        number: "02",
        icon: "JVM",
        title: "Backend Development",
        description: "Developing APIs, application logic and secure systems.",
        skills: [
            { name: "Java", level: "Intermediate" },
            { name: "Spring Boot", level: "Intermediate" },
            { name: "Spring Security", level: "Intermediate" },
            { name: "REST APIs", level: "Intermediate" },
            { name: "Python", level: "Basic" },
            { name: "FastAPI", level: "Basic" },
        ],
    },
    {
        number: "03",
        icon: "DB",
        title: "Database & Query",
        description: "Managing relational databases and application data.",
        skills: [
            { name: "PostgreSQL", level: "Intermediate" },
            { name: "SQL", level: "Basic" },
            { name: "Hibernate", level: "Intermediate" },
            { name: "Spring Data JPA", level: "Intermediate" },
        ],
    },
    {
        number: "04",
        icon: "AI",
        title: "AI & Machine Learning",
        description: "Exploring intelligent systems and AI-powered applications.",
        skills: [
            { name: "Machine Learning", level: "Learning" },
            { name: "Deep Learning", level: "Learning" },
            { name: "Generative AI", level: "Learning" },
            { name: "Spring AI", level: "Basic" },
            { name: "RAG", level: "Learning" },
            { name: "LLM Applications", level: "Learning" },
        ],
    },
    {
        number: "05",
        icon: "DATA",
        title: "Data Analytics & Engineering",
        description: "Transforming business data into meaningful insights.",
        skills: [
            { name: "Power BI", level: "Intermediate" },
            { name: "Microsoft Excel", level: "Intermediate" },
            { name: "Python Pandas", level: "Basic" },
            { name: "NumPy", level: "Basic" },
            { name: "Scikit-learn", level: "Learning" },
            { name: "ETL & Data Cleaning", level: "Intermediate" },
        ],
    },
    {
        number: "06",
        icon: "DEV",
        title: "Tools & Technologies",
        description: "Using development tools to build and maintain projects.",
        skills: [
            { name: "Git & GitHub", level: "Intermediate" },
            { name: "Postman", level: "Intermediate" },
            { name: "VS Code", level: "Intermediate" },
            { name: "IntelliJ IDEA", level: "Intermediate" },
        ],
    },
];

const levelClass = {
    Intermediate: "intermediate",
    Basic: "basic",
    Learning: "learning",
};

function Skills() {
    const totalSkills = skillCategories.reduce(
        (total, category) => total + category.skills.length,
        0
    );

    return (
        <section id="skills" className={styles.skills}>
            <div className={styles.container}>

                {/* SECTION HEADER */}

                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>
                        MY TECHNICAL EXPERTISE
                    </span>

                    <h2 className={styles.sectionTitle}>
                        Skills & <span>Technologies</span>
                    </h2>

                    <p className={styles.sectionDescription}>
                        Technologies, programming languages and tools
                        I work with while developing applications,
                        analyzing data and exploring AI engineering.
                    </p>

                    <div className={styles.headingLine} />
                </div>

                {/* OVERVIEW */}

                <div className={styles.overview}>
                    <div className={styles.overviewItem}>
                        <strong>06</strong>
                        <span>Skill Categories</span>
                    </div>

                    <div className={styles.overviewDivider} />

                    <div className={styles.overviewItem}>
                        <strong>
                            {String(totalSkills).padStart(2, "0")}
                        </strong>
                        <span>Technologies</span>
                    </div>

                    <div className={styles.overviewDivider} />

                    <div className={styles.overviewItem}>
                        <strong>01</strong>
                        <span>Continuous Learning Journey</span>
                    </div>
                </div>

                {/* SKILL CARDS */}

                <div className={styles.skillGrid}>
                    {skillCategories.map((category) => (
                        <article
                            className={styles.skillCard}
                            key={category.number}
                        >
                            <div className={styles.cardHeader}>
                                <div className={styles.categoryIcon}>
                                    {category.icon}
                                </div>

                                <span className={styles.categoryNumber}>
                                    {category.number}
                                </span>
                            </div>

                            <h3 className={styles.categoryTitle}>
                                {category.title}
                            </h3>

                            <p className={styles.categoryDescription}>
                                {category.description}
                            </p>

                            <div className={styles.cardDivider} />

                            <div className={styles.skillList}>
                                {category.skills.map((skill) => (
                                    <div
                                        className={styles.skillItem}
                                        key={skill.name}
                                    >
                                        <div className={styles.skillName}>
                                            <span className={styles.skillDot} />
                                            <span className={styles.skillText}>
                                                {skill.name}
                                            </span>
                                        </div>

                                        <span
                                            className={`${styles.skillLevel} ${
                                                styles[levelClass[skill.level]]
                                            }`}
                                        >
                                            {skill.level}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.cardFooter}>
                                <span>
                                    {String(category.skills.length).padStart(2, "0")}
                                    {" "}TECHNOLOGIES
                                </span>

                                <span className={styles.footerDot} />
                            </div>
                        </article>
                    ))}
                </div>

                {/* LEVEL GUIDE */}

                <div className={styles.legendSection}>
                    <h3>Skill Level Guide</h3>

                    <div className={styles.legendItems}>
                        <div className={styles.legendItem}>
                            <span
                                className={`${styles.legendDot} ${styles.legendIntermediate}`}
                            />
                            <span>Intermediate</span>
                        </div>

                        <div className={styles.legendItem}>
                            <span
                                className={`${styles.legendDot} ${styles.legendBasic}`}
                            />
                            <span>Basic</span>
                        </div>

                        <div className={styles.legendItem}>
                            <span
                                className={`${styles.legendDot} ${styles.legendLearning}`}
                            />
                            <span>Learning</span>
                        </div>
                    </div>

                    <p>
                        Skill levels represent my current practical
                        experience and learning progress.
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Skills;
