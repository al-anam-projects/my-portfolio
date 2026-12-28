
import { useEffect, useMemo, useState } from "react";
import styles from "./AdminAbout.module.css";

const STORAGE_KEY = "mzh-about-content";

const defaultContent = {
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

const clone = (value) => JSON.parse(JSON.stringify(value));

function readContent() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return clone(defaultContent);

        return {
            ...clone(defaultContent),
            ...JSON.parse(saved),
        };
    } catch {
        return clone(defaultContent);
    }
}

// ========================================
// REUSABLE FORM COMPONENTS
// ========================================

function Field({
    label,
    value,
    onChange,
    placeholder,
    multiline = false,
    rows = 3,
    hint,
}) {
    return (
        <label className={styles.field}>
            <span className={styles.fieldLabel}>{label}</span>

            {multiline ? (
                <textarea
                    value={value ?? ""}
                    rows={rows}
                    placeholder={placeholder}
                    onChange={(e) => onChange(e.target.value)}
                />
            ) : (
                <input
                    type="text"
                    value={value ?? ""}
                    placeholder={placeholder}
                    onChange={(e) => onChange(e.target.value)}
                />
            )}

            {hint && <small>{hint}</small>}
        </label>
    );
}

function Toggle({ label, checked, onChange }) {
    return (
        <label className={styles.toggleRow}>
            <span>{label}</span>
            <input
                type="checkbox"
                checked={Boolean(checked)}
                onChange={(e) => onChange(e.target.checked)}
            />
            <span className={styles.toggleTrack}>
                <span />
            </span>
        </label>
    );
}

function Panel({ title, description, children, action }) {
    return (
        <section className={styles.panel}>
            <div className={styles.panelHeader}>
                <div>
                    <h3>{title}</h3>
                    {description && <p>{description}</p>}
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}

// ========================================
// ABOUT ADMIN
// ========================================

function AboutAdmin() {
    const [content, setContent] = useState(readContent);
    const [activeTab, setActiveTab] = useState("introduction");
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const handleStorage = (event) => {
            if (event.key === STORAGE_KEY) {
                setContent(readContent());
            }
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    const update = (key, value) => {
        setContent((current) => ({
            ...current,
            [key]: value,
        }));
        setSaved(false);
    };

    const updateNested = (parent, key, value) => {
        setContent((current) => ({
            ...current,
            [parent]: {
                ...current[parent],
                [key]: value,
            },
        }));
        setSaved(false);
    };

    const updateArrayItem = (key, index, field, value) => {
        setContent((current) => ({
            ...current,
            [key]: current[key].map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            ),
        }));
        setSaved(false);
    };

    const addDetail = () => {
        update("details", [
            ...content.details,
            { label: "New Detail", value: "Add your information" },
        ]);
    };

    const addHighlight = () => {
        update("highlights", [
            ...content.highlights,
            {
                number: String(content.highlights.length + 1).padStart(2, "0"),
                icon: "NEW",
                title: "New Expertise",
                description: "Describe this area of expertise.",
                tags: ["New Skill"],
            },
        ]);
    };

    const removeItem = (key, index) => {
        update(
            key,
            content[key].filter((_, i) => i !== index)
        );
    };

    const saveContent = () => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
            window.dispatchEvent(new Event("about-content-updated"));
            setSaved(true);
        } catch {
            setSaved(false);
            alert("Unable to save. Please check your browser storage.");
        }
    };

    const resetContent = () => {
        if (!window.confirm("Reset all About section content to defaults?")) {
            return;
        }

        const fresh = clone(defaultContent);
        setContent(fresh);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        window.dispatchEvent(new Event("about-content-updated"));
        setSaved(true);
    };

    const tabs = [
        { id: "introduction", label: "Introduction" },
        { id: "details", label: "Personal Details" },
        { id: "expertise", label: "Expertise Cards" },
        { id: "education", label: "Education" },
        { id: "visibility", label: "Visibility" },
    ];

    const previewParagraphs = useMemo(
        () => content.paragraphs || [],
        [content.paragraphs]
    );

    return (
        <div className={styles.editor}>
            {/* PAGE HEADER */}
            <div className={styles.pageHeader}>
                <div>
                    <div className={styles.breadcrumb}>
                        ADMIN <span>/</span> PORTFOLIO <span>/</span> ABOUT
                    </div>
                    <h1>About Section</h1>
                    <p>
                        Manage your introduction, expertise, education and
                        personal information.
                    </p>
                </div>

                <div className={styles.headerActions}>
                    <button
                        className={styles.resetButton}
                        type="button"
                        onClick={resetContent}
                    >
                        Reset
                    </button>
                    <button
                        className={styles.saveButton}
                        type="button"
                        onClick={saveContent}
                    >
                        {saved ? "✓ Saved" : "Save Changes"}
                    </button>
                </div>
            </div>

            {/* EDITOR TABS */}
            <div className={styles.tabs}>
                {tabs.map((tab) => (
                    <button
                        type="button"
                        key={tab.id}
                        className={
                            activeTab === tab.id ? styles.activeTab : ""
                        }
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className={styles.editorGrid}>
                {/* LEFT: EDITOR */}
                <div className={styles.editorContent}>

                    {activeTab === "introduction" && (
                        <>
                            <Panel
                                title="Section Heading"
                                description="Control the title and introductory text."
                            >
                                <div className={styles.formGrid}>
                                    <Field
                                        label="Eyebrow"
                                        value={content.sectionEyebrow}
                                        onChange={(v) => update("sectionEyebrow", v)}
                                    />
                                    <Field
                                        label="Title"
                                        value={content.sectionTitle}
                                        onChange={(v) => update("sectionTitle", v)}
                                    />
                                    <Field
                                        label="Highlighted Title"
                                        value={content.sectionTitleHighlight}
                                        onChange={(v) =>
                                            update("sectionTitleHighlight", v)
                                        }
                                    />
                                    <Field
                                        label="Description"
                                        value={content.sectionDescription}
                                        onChange={(v) =>
                                            update("sectionDescription", v)
                                        }
                                        multiline
                                    />
                                </div>
                            </Panel>

                            <Panel
                                title="Introduction"
                                description="Edit your personal introduction and paragraphs."
                            >
                                <div className={styles.formGrid}>
                                    <Field
                                        label="Introduction Label"
                                        value={content.introLabel}
                                        onChange={(v) => update("introLabel", v)}
                                    />
                                    <Field
                                        label="First Heading Line"
                                        value={content.introHeading}
                                        onChange={(v) => update("introHeading", v)}
                                    />
                                    <Field
                                        label="Second Heading Line"
                                        value={content.introHeadingSecond}
                                        onChange={(v) =>
                                            update("introHeadingSecond", v)
                                        }
                                    />
                                    <Field
                                        label="Highlighted Heading"
                                        value={content.introHeadingHighlight}
                                        onChange={(v) =>
                                            update("introHeadingHighlight", v)
                                        }
                                    />
                                </div>

                                <div className={styles.paragraphEditor}>
                                    <div className={styles.subHeading}>
                                        Introduction Paragraphs
                                    </div>

                                    {previewParagraphs.map((paragraph, index) => (
                                        <div
                                            className={styles.paragraphItem}
                                            key={index}
                                        >
                                            <Field
                                                label={`Paragraph ${index + 1}`}
                                                value={paragraph}
                                                multiline
                                                onChange={(value) => {
                                                    const next = [...content.paragraphs];
                                                    next[index] = value;
                                                    update("paragraphs", next);
                                                }}
                                            />
                                            <button
                                                type="button"
                                                className={styles.removeButton}
                                                onClick={() =>
                                                    update(
                                                        "paragraphs",
                                                        content.paragraphs.filter(
                                                            (_, i) => i !== index
                                                        )
                                                    )
                                                }
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    ))}

                                    <button
                                        type="button"
                                        className={styles.addButton}
                                        onClick={() =>
                                            update("paragraphs", [
                                                ...content.paragraphs,
                                                "Write a new paragraph.",
                                            ])
                                        }
                                    >
                                        + Add Paragraph
                                    </button>
                                </div>
                            </Panel>

                            <Panel
                                title="Career Goal"
                                description="Edit your career direction card."
                            >
                                <div className={styles.formGrid}>
                                    <Field
                                        label="Icon / Symbol"
                                        value={content.careerGoal.icon}
                                        onChange={(v) =>
                                            updateNested("careerGoal", "icon", v)
                                        }
                                    />
                                    <Field
                                        label="Label"
                                        value={content.careerGoal.label}
                                        onChange={(v) =>
                                            updateNested("careerGoal", "label", v)
                                        }
                                    />
                                    <Field
                                        label="Career Goal Title"
                                        value={content.careerGoal.title}
                                        onChange={(v) =>
                                            updateNested("careerGoal", "title", v)
                                        }
                                    />
                                    <Field
                                        label="Description"
                                        value={content.careerGoal.description}
                                        onChange={(v) =>
                                            updateNested(
                                                "careerGoal",
                                                "description",
                                                v
                                            )
                                        }
                                        multiline
                                    />
                                </div>
                            </Panel>
                        </>
                    )}

                    {activeTab === "details" && (
                        <Panel
                            title="Personal Details"
                            description="Add, edit or remove the information shown in your details grid."
                            action={
                                <button
                                    type="button"
                                    className={styles.addButton}
                                    onClick={addDetail}
                                >
                                    + Add Detail
                                </button>
                            }
                        >
                            <div className={styles.dynamicList}>
                                {content.details.map((item, index) => (
                                    <div
                                        className={styles.dynamicCard}
                                        key={index}
                                    >
                                        <div className={styles.dynamicCardTop}>
                                            <strong>
                                                Detail {String(index + 1).padStart(2, "0")}
                                            </strong>
                                            <button
                                                type="button"
                                                className={styles.removeButton}
                                                onClick={() =>
                                                    removeItem("details", index)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </div>

                                        <div className={styles.formGrid}>
                                            <Field
                                                label="Label"
                                                value={item.label}
                                                onChange={(v) =>
                                                    updateArrayItem(
                                                        "details",
                                                        index,
                                                        "label",
                                                        v
                                                    )
                                                }
                                            />
                                            <Field
                                                label="Value"
                                                value={item.value}
                                                onChange={(v) =>
                                                    updateArrayItem(
                                                        "details",
                                                        index,
                                                        "value",
                                                        v
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Panel>
                    )}

                    {activeTab === "expertise" && (
                        <>
                            <Panel
                                title="Expertise Section Heading"
                                description="Customize the heading above your expertise cards."
                            >
                                <div className={styles.formGrid}>
                                    <Field
                                        label="Eyebrow"
                                        value={content.expertiseEyebrow}
                                        onChange={(v) =>
                                            update("expertiseEyebrow", v)
                                        }
                                    />
                                    <Field
                                        label="Heading"
                                        value={content.expertiseTitle}
                                        onChange={(v) =>
                                            update("expertiseTitle", v)
                                        }
                                    />
                                </div>
                            </Panel>

                            <Panel
                                title="Expertise Cards"
                                description="Create as many expertise cards as you need. Each card can have its own tags."
                                action={
                                    <button
                                        type="button"
                                        className={styles.addButton}
                                        onClick={addHighlight}
                                    >
                                        + Add Card
                                    </button>
                                }
                            >
                                <div className={styles.dynamicList}>
                                    {content.highlights.map((item, index) => (
                                        <div
                                            className={styles.dynamicCard}
                                            key={index}
                                        >
                                            <div className={styles.dynamicCardTop}>
                                                <strong>
                                                    Expertise Card {index + 1}
                                                </strong>
                                                <button
                                                    type="button"
                                                    className={styles.removeButton}
                                                    onClick={() =>
                                                        removeItem(
                                                            "highlights",
                                                            index
                                                        )
                                                    }
                                                >
                                                    Delete Card
                                                </button>
                                            </div>

                                            <div className={styles.formGrid}>
                                                <Field
                                                    label="Card Number"
                                                    value={item.number}
                                                    onChange={(v) =>
                                                        updateArrayItem(
                                                            "highlights",
                                                            index,
                                                            "number",
                                                            v
                                                        )
                                                    }
                                                />
                                                <Field
                                                    label="Icon / Symbol"
                                                    value={item.icon}
                                                    onChange={(v) =>
                                                        updateArrayItem(
                                                            "highlights",
                                                            index,
                                                            "icon",
                                                            v
                                                        )
                                                    }
                                                />
                                                <Field
                                                    label="Card Title"
                                                    value={item.title}
                                                    onChange={(v) =>
                                                        updateArrayItem(
                                                            "highlights",
                                                            index,
                                                            "title",
                                                            v
                                                        )
                                                    }
                                                />
                                                <Field
                                                    label="Tags (comma separated)"
                                                    value={item.tags.join(", ")}
                                                    onChange={(v) =>
                                                        updateArrayItem(
                                                            "highlights",
                                                            index,
                                                            "tags",
                                                            v.split(",").map(
                                                                (tag) => tag.trim()
                                                            ).filter(Boolean)
                                                        )
                                                    }
                                                    hint="Example: Java, Spring Boot, React"
                                                />
                                                <div className={styles.fullWidth}>
                                                    <Field
                                                        label="Description"
                                                        value={item.description}
                                                        multiline
                                                        onChange={(v) =>
                                                            updateArrayItem(
                                                                "highlights",
                                                                index,
                                                                "description",
                                                                v
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Panel>
                        </>
                    )}

                    {activeTab === "education" && (
                        <Panel
                            title="Academic Background"
                            description="Manage the education card displayed in your About section."
                        >
                            <div className={styles.formGrid}>
                                <Field
                                    label="Education Label"
                                    value={content.educationEyebrow}
                                    onChange={(v) =>
                                        update("educationEyebrow", v)
                                    }
                                />
                                <Field
                                    label="Icon / Symbol"
                                    value={content.educationIcon}
                                    onChange={(v) =>
                                        update("educationIcon", v)
                                    }
                                />
                                <Field
                                    label="Institution"
                                    value={content.institution}
                                    onChange={(v) => update("institution", v)}
                                />
                                <Field
                                    label="Degree"
                                    value={content.degree}
                                    onChange={(v) => update("degree", v)}
                                />
                                <Field
                                    label="Duration"
                                    value={content.educationDuration}
                                    onChange={(v) =>
                                        update("educationDuration", v)
                                    }
                                />
                                <Field
                                    label="CGPA"
                                    value={content.cgpa}
                                    onChange={(v) => update("cgpa", v)}
                                />
                                <Field
                                    label="CGPA Label"
                                    value={content.cgpaLabel}
                                    onChange={(v) => update("cgpaLabel", v)}
                                />
                            </div>
                        </Panel>
                    )}

                    {activeTab === "visibility" && (
                        <Panel
                            title="Section Visibility"
                            description="Choose which parts of the About section should appear on your public portfolio."
                        >
                            <div className={styles.visibilityList}>
                                <Toggle
                                    label="Section Heading"
                                    checked={content.showSectionHeader}
                                    onChange={(v) =>
                                        update("showSectionHeader", v)
                                    }
                                />
                                <Toggle
                                    label="Introduction"
                                    checked={content.showIntroduction}
                                    onChange={(v) =>
                                        update("showIntroduction", v)
                                    }
                                />
                                <Toggle
                                    label="Career Goal Card"
                                    checked={content.showCareerGoal}
                                    onChange={(v) =>
                                        update("showCareerGoal", v)
                                    }
                                />
                                <Toggle
                                    label="Personal Details"
                                    checked={content.showPersonalDetails}
                                    onChange={(v) =>
                                        update("showPersonalDetails", v)
                                    }
                                />
                                <Toggle
                                    label="Expertise Cards"
                                    checked={content.showExpertise}
                                    onChange={(v) =>
                                        update("showExpertise", v)
                                    }
                                />
                                <Toggle
                                    label="Education Card"
                                    checked={content.showEducation}
                                    onChange={(v) =>
                                        update("showEducation", v)
                                    }
                                />
                                <Toggle
                                    label="Bottom Message"
                                    checked={content.showBottomMessage}
                                    onChange={(v) =>
                                        update("showBottomMessage", v)
                                    }
                                />
                            </div>

                            <Field
                                label="Bottom Message"
                                value={content.bottomMessage}
                                onChange={(v) => update("bottomMessage", v)}
                            />
                        </Panel>
                    )}

                    <div className={styles.bottomActions}>
                        <span>
                            {saved
                                ? "Your About content has been saved."
                                : "Remember to save your changes."}
                        </span>
                        <button
                            type="button"
                            className={styles.saveButton}
                            onClick={saveContent}
                        >
                            {saved ? "✓ Saved" : "Save About Section"}
                        </button>
                    </div>
                </div>

                {/* RIGHT: LIVE PREVIEW */}
                <aside className={styles.preview}>
                    <div className={styles.previewHeader}>
                        <div>
                            <span className={styles.previewEyebrow}>
                                LIVE CONTENT PREVIEW
                            </span>
                            <h3>About Overview</h3>
                        </div>
                        <span className={styles.previewDot} />
                    </div>

                    {content.showSectionHeader && (
                        <div className={styles.previewSection}>
                            <span className={styles.previewLabel}>
                                {content.sectionEyebrow}
                            </span>
                            <h2>
                                {content.sectionTitle}{" "}
                                <span>{content.sectionTitleHighlight}</span>
                            </h2>
                            <p>{content.sectionDescription}</p>
                        </div>
                    )}

                    {content.showIntroduction && (
                        <div className={styles.previewBlock}>
                            <span className={styles.previewLabel}>
                                {content.introLabel}
                            </span>
                            <h3>
                                {content.introHeading}{" "}
                                {content.introHeadingSecond}
                                <span>{content.introHeadingHighlight}</span>
                            </h3>

                            {previewParagraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}

                            {content.showCareerGoal && (
                                <div className={styles.previewGoal}>
                                    <strong>
                                        {content.careerGoal.icon}{" "}
                                        {content.careerGoal.label}
                                    </strong>
                                    <h4>{content.careerGoal.title}</h4>
                                    <p>{content.careerGoal.description}</p>
                                </div>
                            )}
                        </div>
                    )}

                    {content.showPersonalDetails && (
                        <div className={styles.previewDetails}>
                            <span className={styles.previewLabel}>
                                PERSONAL DETAILS
                            </span>
                            {content.details.map((item, index) => (
                                <div key={index}>
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                            ))}
                        </div>
                    )}

                    {content.showExpertise && (
                        <div className={styles.previewBlock}>
                            <span className={styles.previewLabel}>
                                {content.expertiseEyebrow}
                            </span>
                            <h3>{content.expertiseTitle}</h3>

                            <div className={styles.previewCards}>
                                {content.highlights.map((item, index) => (
                                    <div
                                        className={styles.previewCard}
                                        key={index}
                                    >
                                        <div>
                                            <strong>{item.icon}</strong>
                                            <span>{item.number}</span>
                                        </div>
                                        <h4>{item.title}</h4>
                                        <p>{item.description}</p>
                                        <small>{item.tags.join(" · ")}</small>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {content.showEducation && (
                        <div className={styles.previewEducation}>
                            <span className={styles.previewLabel}>
                                {content.educationEyebrow}
                            </span>
                            <strong>{content.institution}</strong>
                            <p>{content.degree}</p>
                            <p>{content.educationDuration}</p>
                            <div>
                                <strong>{content.cgpa}</strong>
                                <span>{content.cgpaLabel}</span>
                            </div>
                        </div>
                    )}

                    {content.showBottomMessage && (
                        <div className={styles.previewBottom}>
                            {content.bottomMessage}
                        </div>
                    )}
                </aside>
            </div>
        </div>
    );
}

export default AboutAdmin;
