
import { useCallback, useEffect, useMemo, useState } from "react";

import skillsService from "../../../services/skillsService";
import styles from "./AdminSkills.module.css";

// =========================================
// DEFAULT SKILLS CONTENT
// =========================================

const defaultContent = {
    sectionEyebrow: "MY TECHNICAL EXPERTISE",
    sectionTitle: "Skills &",
    sectionTitleHighlight: "Technologies",
    sectionDescription:
        "Technologies, programming languages and tools I work with while developing applications, analyzing data and exploring AI engineering.",
    learningJourney: "Continuous Learning Journey",

    categories: [
        {
            number: "01",
            icon: "</>",
            title: "Frontend Development",
            description:
                "Building responsive, interactive and user-friendly web interfaces.",
            skills: [
                { name: "HTML", level: "Intermediate" },
                { name: "CSS", level: "Intermediate" },
                { name: "JavaScript", level: "Intermediate" },
                { name: "React.js", level: "Basic" },
                { name: "React Router", level: "Basic" },
                { name: "Responsive Design", level: "Intermediate" },
            ],
        },
        {
            number: "02",
            icon: "JVM",
            title: "Backend Development",
            description:
                "Developing backend applications, REST APIs, authentication and business logic.",
            skills: [
                { name: "Java", level: "Intermediate" },
                { name: "Spring Boot", level: "Intermediate" },
                { name: "Spring Security", level: "Basic" },
                { name: "REST API Development", level: "Intermediate" },
                { name: "Hibernate / JPA", level: "Basic" },
                { name: "Python", level: "Basic" },
                { name: "FastAPI", level: "Basic" },
            ],
        },
        {
            number: "03",
            icon: "DB",
            title: "Database & Query",
            description:
                "Working with relational databases, SQL queries, data modelling and persistence.",
            skills: [
                { name: "PostgreSQL", level: "Basic" },
                { name: "SQL", level: "Basic" },
                { name: "Database Design", level: "Basic" },
                { name: "Hibernate / JPA", level: "Basic" },
                { name: "Entity Relationships", level: "Basic" },
            ],
        },
        {
            number: "04",
            icon: "AI",
            title: "AI & Machine Learning",
            description:
                "Exploring artificial intelligence, machine learning and LLM-powered applications.",
            skills: [
                { name: "Generative AI", level: "Learning" },
                { name: "Spring AI", level: "Basic" },
                { name: "Google Gemini API", level: "Basic" },
                { name: "Large Language Models", level: "Learning" },
                { name: "Retrieval-Augmented Generation", level: "Learning" },
                { name: "Machine Learning", level: "Learning" },
                { name: "Deep Learning", level: "Learning" },
            ],
        },
        {
            number: "05",
            icon: "DATA",
            title: "Data Analytics & Engineering",
            description:
                "Analyzing business data, creating reports and transforming information into useful insights.",
            skills: [
                { name: "Microsoft Excel", level: "Intermediate" },
                { name: "Power BI", level: "Intermediate" },
                { name: "Data Cleaning", level: "Basic" },
                { name: "Data Visualization", level: "Basic" },
                { name: "Data Analysis", level: "Intermediate" },
                { name: "DAX", level: "Basic" },
            ],
        },
        {
            number: "06",
            icon: "DEV",
            title: "Tools & Technologies",
            description:
                "Using development tools, version control and platforms to build and deploy applications.",
            skills: [
                { name: "Git", level: "Basic" },
                { name: "GitHub", level: "Basic" },
                { name: "Postman", level: "Basic" },
                { name: "IntelliJ IDEA", level: "Intermediate" },
                { name: "Visual Studio Code", level: "Intermediate" },
                { name: "Maven", level: "Basic" },
                { name: "Render", level: "Basic" },
                { name: "Vercel", level: "Basic" },
            ],
        },
    ],
};

// =========================================
// HELPERS
// =========================================

const cloneDefaults = () => ({
    ...defaultContent,
    categories: defaultContent.categories.map((category) => ({
        ...category,
        skills: category.skills.map((skill) => ({ ...skill })),
    })),
});

const createSkill = () => ({
    name: "",
    level: "Basic",
});

const createCategory = (number) => ({
    number: String(number).padStart(2, "0"),
    icon: "DEV",
    title: "",
    description: "",
    skills: [],
});

// =========================================
// NORMALIZE BACKEND DATA
// =========================================

const normalizeContent = (data) => {
    const backendCategories = data?.categories;

    return {
        sectionEyebrow:
            data?.sectionEyebrow ?? defaultContent.sectionEyebrow,

        sectionTitle:
            data?.sectionTitle ?? defaultContent.sectionTitle,

        sectionTitleHighlight:
            data?.sectionTitleHighlight ??
            defaultContent.sectionTitleHighlight,

        sectionDescription:
            data?.sectionDescription ??
            defaultContent.sectionDescription,

        learningJourney:
            data?.learningJourney ??
            defaultContent.learningJourney,

        // Empty backend array uses default categories.
        categories:
            Array.isArray(backendCategories) &&
            backendCategories.length > 0
                ? backendCategories.map((category, index) => ({
                      number:
                          category?.number ??
                          String(index + 1).padStart(2, "0"),

                      icon: category?.icon ?? "DEV",
                      title: category?.title ?? "",
                      description: category?.description ?? "",

                      skills: Array.isArray(category?.skills)
                          ? category.skills.map((skill) => ({
                                name: skill?.name ?? "",
                                level: skill?.level ?? "Basic",
                            }))
                          : [],
                  }))
                : cloneDefaults().categories,
    };
};

// =========================================
// REUSABLE FIELD
// =========================================

function Field({
    label,
    value,
    onChange,
    placeholder,
    type = "text",
    rows,
}) {
    return (
        <div className={styles.field}>
            <label className={styles.label}>{label}</label>

            {rows ? (
                <textarea
                    className={styles.textarea}
                    value={value ?? ""}
                    onChange={(event) =>
                        onChange(event.target.value)
                    }
                    placeholder={placeholder}
                    rows={rows}
                />
            ) : (
                <input
                    className={styles.input}
                    type={type}
                    value={value ?? ""}
                    onChange={(event) =>
                        onChange(event.target.value)
                    }
                    placeholder={placeholder}
                />
            )}
        </div>
    );
}

// =========================================
// MAIN COMPONENT
// =========================================

export default function AdminSkills() {
    const [content, setContent] = useState(cloneDefaults);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    // =====================================
    // LOAD SKILLS
    // =====================================

    const loadSkills = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response =
                await skillsService.getAdminSkills();

            setContent(normalizeContent(response));
        } catch (err) {
            console.error("Failed to load Skills:", err);

            setContent(cloneDefaults());

            setError(
                "Unable to load Skills from the server. Default content is being displayed. Saving requires a working backend API."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadSkills();
    }, [loadSkills]);

    // =====================================
    // UPDATE SECTION FIELD
    // =====================================

    const updateField = (field, value) => {
        setContent((previous) => ({
            ...previous,
            [field]: value,
        }));

        setSaved(false);
    };

    // =====================================
    // CATEGORY OPERATIONS
    // =====================================

    const addCategory = () => {
        setContent((previous) => ({
            ...previous,
            categories: [
                ...previous.categories,
                createCategory(previous.categories.length + 1),
            ],
        }));

        setSaved(false);
    };

    const updateCategory = (categoryIndex, field, value) => {
        setContent((previous) => ({
            ...previous,

            categories: previous.categories.map(
                (category, index) =>
                    index === categoryIndex
                        ? { ...category, [field]: value }
                        : category
            ),
        }));

        setSaved(false);
    };

    const removeCategory = (categoryIndex) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this category and all its skills?"
        );

        if (!confirmed) return;

        setContent((previous) => ({
            ...previous,

            categories: previous.categories
                .filter((_, index) => index !== categoryIndex)
                .map((category, index) => ({
                    ...category,
                    number: String(index + 1).padStart(2, "0"),
                })),
        }));

        setSaved(false);
    };

    // =====================================
    // SKILL OPERATIONS
    // =====================================

    const addSkill = (categoryIndex) => {
        setContent((previous) => ({
            ...previous,

            categories: previous.categories.map(
                (category, index) =>
                    index === categoryIndex
                        ? {
                              ...category,
                              skills: [
                                  ...category.skills,
                                  createSkill(),
                              ],
                          }
                        : category
            ),
        }));

        setSaved(false);
    };

    const updateSkill = (
        categoryIndex,
        skillIndex,
        field,
        value
    ) => {
        setContent((previous) => ({
            ...previous,

            categories: previous.categories.map(
                (category, index) =>
                    index === categoryIndex
                        ? {
                              ...category,

                              skills: category.skills.map(
                                  (skill, index) =>
                                      index === skillIndex
                                          ? {
                                                ...skill,
                                                [field]: value,
                                            }
                                          : skill
                              ),
                          }
                        : category
            ),
        }));

        setSaved(false);
    };

    const removeSkill = (categoryIndex, skillIndex) => {
        setContent((previous) => ({
            ...previous,

            categories: previous.categories.map(
                (category, index) =>
                    index === categoryIndex
                        ? {
                              ...category,

                              skills: category.skills.filter(
                                  (_, index) =>
                                      index !== skillIndex
                              ),
                          }
                        : category
            ),
        }));

        setSaved(false);
    };

    // =====================================
    // CALCULATED COUNTS
    // =====================================

    const totalSkills = useMemo(
        () =>
            content.categories.reduce(
                (total, category) =>
                    total + category.skills.length,
                0
            ),
        [content.categories]
    );

    // =====================================
    // VALIDATION
    // =====================================

    const validateContent = () => {
        if (!content.sectionTitle.trim()) {
            return "Please enter a section title.";
        }

        if (!content.sectionTitleHighlight.trim()) {
            return "Please enter the highlighted title.";
        }

        for (
            let categoryIndex = 0;
            categoryIndex < content.categories.length;
            categoryIndex++
        ) {
            const category =
                content.categories[categoryIndex];

            if (!category.title.trim()) {
                return `Please enter a title for category ${categoryIndex + 1}.`;
            }

            for (
                let skillIndex = 0;
                skillIndex < category.skills.length;
                skillIndex++
            ) {
                if (!category.skills[skillIndex].name.trim()) {
                    return `Please enter a name for skill ${skillIndex + 1} in ${category.title}.`;
                }
            }
        }

        return "";
    };

    // =====================================
    // SAVE SKILLS
    // =====================================

    const handleSave = async () => {
        const validationError = validateContent();

        if (validationError) {
            setError(validationError);
            setSaved(false);
            return;
        }

        setSaving(true);
        setError("");
        setSaved(false);

        try {
            const payload = {
                ...content,

                categories: content.categories.map(
                    (category, index) => ({
                        ...category,

                        number:
                            category.number ||
                            String(index + 1).padStart(2, "0"),

                        skills: category.skills.map((skill) => ({
                            name: skill.name.trim(),
                            level: skill.level,
                        })),
                    })
                ),
            };

            const response =
                await skillsService.updateSkills(payload);

            setContent(normalizeContent(response));
            setSaved(true);
        } catch (err) {
            console.error("Failed to save Skills:", err);

            setError(
                err?.response?.data?.message ||
                    "Failed to save Skills. Please check your backend API."
            );
        } finally {
            setSaving(false);
        }
    };

    // =====================================
    // RESET
    // =====================================

    const handleReset = () => {
        const confirmed = window.confirm(
            "Discard your unsaved changes and reload Skills from the server?"
        );

        if (confirmed) {
            setSaved(false);
            loadSkills();
        }
    };

    // =====================================
    // LOADING
    // =====================================

    if (loading) {
        return (
            <div className={styles.loadingState}>
                <div className={styles.loader}></div>
                <p>Loading Skills content...</p>
            </div>
        );
    }

    // =====================================
    // RENDER
    // =====================================

    return (
        <div className={styles.editor}>
            {/* PAGE HEADER */}

            <div className={styles.pageHeader}>
                <div>
                    <div className={styles.breadcrumb}>
                        Admin <span>/</span> Content <span>/</span> Skills
                    </div>

                    <h1 className={styles.pageTitle}>
                        Skills Management
                    </h1>

                    <p className={styles.pageDescription}>
                        Manage your technical skills, categories and learning
                        journey.
                    </p>
                </div>

                <div className={styles.headerActions}>
                    <button
                        type="button"
                        className={styles.resetButton}
                        onClick={handleReset}
                        disabled={saving}
                    >
                        Reset
                    </button>

                    <button
                        type="button"
                        className={styles.saveButton}
                        onClick={handleSave}
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </div>

            {/* STATUS MESSAGES */}

            {error && (
                <div className={styles.errorMessage}>
                    {error}
                </div>
            )}

            {saved && (
                <div className={styles.successMessage}>
                    Skills content saved successfully.
                </div>
            )}

            {/* OVERVIEW */}

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <span className={styles.statLabel}>
                        Total Categories
                    </span>

                    <strong>{content.categories.length}</strong>
                </div>

                <div className={styles.statCard}>
                    <span className={styles.statLabel}>
                        Total Skills
                    </span>

                    <strong>{totalSkills}</strong>
                </div>

                <div className={styles.statCard}>
                    <span className={styles.statLabel}>
                        Learning Journey
                    </span>

                    <strong className={styles.learningStat}>
                        {content.learningJourney || "Not set"}
                    </strong>
                </div>
            </div>

            {/* EDITOR + PREVIEW */}

            <div className={styles.editorGrid}>
                <div className={styles.editorColumn}>
                    {/* SECTION CONTENT */}

                    <section className={styles.panel}>
                        <div className={styles.panelHeader}>
                            <div>
                                <h2>Section Content</h2>
                                <p>
                                    Edit the main Skills section heading.
                                </p>
                            </div>

                            <span className={styles.panelNumber}>
                                01
                            </span>
                        </div>

                        <div className={styles.formGrid}>
                            <Field
                                label="Eyebrow Text"
                                value={content.sectionEyebrow}
                                onChange={(value) =>
                                    updateField("sectionEyebrow", value)
                                }
                                placeholder="MY TECHNICAL EXPERTISE"
                            />

                            <Field
                                label="Learning Journey"
                                value={content.learningJourney}
                                onChange={(value) =>
                                    updateField("learningJourney", value)
                                }
                                placeholder="Continuous Learning Journey"
                            />

                            <Field
                                label="Section Title"
                                value={content.sectionTitle}
                                onChange={(value) =>
                                    updateField("sectionTitle", value)
                                }
                                placeholder="Skills &"
                            />

                            <Field
                                label="Highlighted Title"
                                value={content.sectionTitleHighlight}
                                onChange={(value) =>
                                    updateField(
                                        "sectionTitleHighlight",
                                        value
                                    )
                                }
                                placeholder="Technologies"
                            />

                            <div className={styles.fullWidth}>
                                <Field
                                    label="Section Description"
                                    value={content.sectionDescription}
                                    onChange={(value) =>
                                        updateField(
                                            "sectionDescription",
                                            value
                                        )
                                    }
                                    placeholder="Write your Skills section description..."
                                    rows={4}
                                />
                            </div>
                        </div>
                    </section>

                    {/* CATEGORIES */}

                    <section className={styles.panel}>
                        <div className={styles.panelHeader}>
                            <div>
                                <h2>Skill Categories</h2>
                                <p>
                                    Add and manage categories and their skills.
                                </p>
                            </div>

                            <span className={styles.panelNumber}>
                                02
                            </span>
                        </div>

                        <div className={styles.categoryList}>
                            {content.categories.map(
                                (category, categoryIndex) => (
                                    <div
                                        className={styles.categoryCard}
                                        key={categoryIndex}
                                    >
                                        <div className={styles.categoryHeader}>
                                            <div className={styles.categoryHeading}>
                                                <span className={styles.categoryIndex}>
                                                    {String(categoryIndex + 1).padStart(
                                                        2,
                                                        "0"
                                                    )}
                                                </span>

                                                <div>
                                                    <h3>
                                                        {category.title ||
                                                            "New Category"}
                                                    </h3>

                                                    <p>
                                                        {category.skills.length}{" "}
                                                        {category.skills.length === 1
                                                            ? "skill"
                                                            : "skills"}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                className={styles.deleteButton}
                                                onClick={() =>
                                                    removeCategory(categoryIndex)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </div>

                                        <div className={styles.formGrid}>
                                            <Field
                                                label="Category Number"
                                                value={category.number}
                                                onChange={(value) =>
                                                    updateCategory(
                                                        categoryIndex,
                                                        "number",
                                                        value
                                                    )
                                                }
                                                placeholder="01"
                                            />

                                            <Field
                                                label="Category Icon / Text"
                                                value={category.icon}
                                                onChange={(value) =>
                                                    updateCategory(
                                                        categoryIndex,
                                                        "icon",
                                                        value
                                                    )
                                                }
                                                placeholder="</>"
                                            />

                                            <div className={styles.fullWidth}>
                                                <Field
                                                    label="Category Title"
                                                    value={category.title}
                                                    onChange={(value) =>
                                                        updateCategory(
                                                            categoryIndex,
                                                            "title",
                                                            value
                                                        )
                                                    }
                                                    placeholder="Frontend Development"
                                                />
                                            </div>

                                            <div className={styles.fullWidth}>
                                                <Field
                                                    label="Category Description"
                                                    value={category.description}
                                                    onChange={(value) =>
                                                        updateCategory(
                                                            categoryIndex,
                                                            "description",
                                                            value
                                                        )
                                                    }
                                                    placeholder="Describe this skill category..."
                                                    rows={2}
                                                />
                                            </div>
                                        </div>

                                        {/* SKILLS */}

                                        <div className={styles.skillsHeader}>
                                            <div>
                                                <h4>Skills</h4>
                                                <p>
                                                    Add skills and select their
                                                    proficiency level.
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                className={styles.addSkillButton}
                                                onClick={() =>
                                                    addSkill(categoryIndex)
                                                }
                                            >
                                                + Add Skill
                                            </button>
                                        </div>

                                        {category.skills.length === 0 ? (
                                            <div className={styles.emptySkills}>
                                                No skills added to this category.
                                            </div>
                                        ) : (
                                            <div className={styles.skillList}>
                                                {category.skills.map(
                                                    (skill, skillIndex) => (
                                                        <div
                                                            className={styles.skillRow}
                                                            key={skillIndex}
                                                        >
                                                            <div className={styles.skillNumber}>
                                                                {String(
                                                                    skillIndex + 1
                                                                ).padStart(2, "0")}
                                                            </div>

                                                            <div className={styles.skillNameField}>
                                                                <input
                                                                    className={styles.input}
                                                                    value={skill.name}
                                                                    onChange={(event) =>
                                                                        updateSkill(
                                                                            categoryIndex,
                                                                            skillIndex,
                                                                            "name",
                                                                            event.target.value
                                                                        )
                                                                    }
                                                                    placeholder="Skill name"
                                                                />
                                                            </div>

                                                            <div className={styles.skillLevelField}>
                                                                <select
                                                                    className={styles.select}
                                                                    value={skill.level}
                                                                    onChange={(event) =>
                                                                        updateSkill(
                                                                            categoryIndex,
                                                                            skillIndex,
                                                                            "level",
                                                                            event.target.value
                                                                        )
                                                                    }
                                                                >
                                                                    <option value="Intermediate">
                                                                        Intermediate
                                                                    </option>

                                                                    <option value="Basic">
                                                                        Basic
                                                                    </option>

                                                                    <option value="Learning">
                                                                        Learning
                                                                    </option>
                                                                </select>
                                                            </div>

                                                            <button
                                                                type="button"
                                                                className={styles.removeSkillButton}
                                                                onClick={() =>
                                                                    removeSkill(
                                                                        categoryIndex,
                                                                        skillIndex
                                                                    )
                                                                }
                                                                title="Remove skill"
                                                            >
                                                                ×
                                                            </button>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )
                            )}
                        </div>

                        <button
                            type="button"
                            className={styles.addCategoryButton}
                            onClick={addCategory}
                        >
                            + Add New Category
                        </button>
                    </section>
                </div>

                {/* LIVE PREVIEW */}

                <aside className={styles.previewColumn}>
                    <div className={styles.previewPanel}>
                        <div className={styles.previewHeader}>
                            <div>
                                <span className={styles.previewEyebrow}>
                                    LIVE PREVIEW
                                </span>

                                <h2>Skills Section</h2>
                            </div>

                            <span className={styles.liveDot}></span>
                        </div>

                        <div className={styles.previewContent}>
                            <span className={styles.previewSectionEyebrow}>
                                {content.sectionEyebrow || "SECTION EYEBROW"}
                            </span>

                            <h2 className={styles.previewTitle}>
                                {content.sectionTitle}{" "}
                                <span>
                                    {content.sectionTitleHighlight}
                                </span>
                            </h2>

                            <p className={styles.previewDescription}>
                                {content.sectionDescription}
                            </p>

                            <div className={styles.previewStats}>
                                <div>
                                    <strong>
                                        {String(
                                            content.categories.length
                                        ).padStart(2, "0")}
                                    </strong>

                                    <span>Categories</span>
                                </div>

                                <div>
                                    <strong>
                                        {String(totalSkills).padStart(2, "0")}
                                    </strong>

                                    <span>Total Skills</span>
                                </div>
                            </div>

                            <div className={styles.previewCategories}>
                                {content.categories.length === 0 ? (
                                    <div className={styles.previewEmpty}>
                                        Your categories will appear here.
                                    </div>
                                ) : (
                                    content.categories.map(
                                        (category, index) => (
                                            <div
                                                className={styles.previewCategory}
                                                key={index}
                                            >
                                                <div className={styles.previewCategoryTop}>
                                                    <span className={styles.previewIcon}>
                                                        {category.icon || "DEV"}
                                                    </span>

                                                    <span className={styles.previewNumber}>
                                                        {category.number}
                                                    </span>
                                                </div>

                                                <h3>
                                                    {category.title ||
                                                        "Category Title"}
                                                </h3>

                                                <p>
                                                    {category.description}
                                                </p>

                                                <div className={styles.previewSkillList}>
                                                    {category.skills.map(
                                                        (skill, skillIndex) => (
                                                            <span
                                                                className={styles.previewSkill}
                                                                key={skillIndex}
                                                            >
                                                                {skill.name || "Skill"}
                                                            </span>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    )
                                )}
                            </div>

                            <div className={styles.previewJourney}>
                                <span className={styles.journeyIcon}>
                                    ✦
                                </span>

                                <span>
                                    {content.learningJourney ||
                                        "Learning Journey"}
                                </span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            {/* BOTTOM SAVE */}

            <div className={styles.bottomActions}>
                <span>
                    {content.categories.length} categories · {totalSkills} skills
                </span>

                <button
                    type="button"
                    className={styles.saveButton}
                    onClick={handleSave}
                    disabled={saving}
                >
                    {saving ? "Saving..." : "Save Changes"}
                </button>
            </div>
        </div>
    );
}
