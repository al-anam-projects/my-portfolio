
import { useEffect, useMemo, useState } from "react";
import aboutService from "../../../services/aboutService";
import styles from "./AdminAbout.module.css";

// ============================================
// DEFAULT CONTENT
// ============================================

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
        "I am also exploring Machine Learning, Deep Learning, Large Language Models and Retrieval-Augmented Generation (RAG) to develop practical AI-powered applications."
    ],

    careerGoal: {
        icon: "◎",
        label: "MY CAREER GOAL",
        title: "Software Developer & AI Engineer",
        description:
            "Building scalable software systems and intelligent AI solutions while continuously improving my engineering skills."
    },

    details: [
        { label: "Education", value: "B.Tech – AI & Data Science" },
        { label: "Experience", value: "Data Analyst" },
        { label: "Location", value: "Tuticorin, Tamil Nadu" },
        { label: "Career Focus", value: "Software Development & AI" }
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
            tags: ["Java", "Spring Boot", "React.js"]
        },
        {
            number: "02",
            icon: "AI",
            title: "Artificial Intelligence",
            description:
                "Learning Machine Learning, LLMs, RAG and AI-powered application development.",
            tags: ["Machine Learning", "LLMs", "RAG"]
        },
        {
            number: "03",
            icon: "DB",
            title: "Data & Analytics",
            description:
                "Working with business data, Excel, Power BI dashboards and database management.",
            tags: ["Power BI", "Excel", "SQL"]
        },
        {
            number: "04",
            icon: "ED",
            title: "Academic Foundation",
            description:
                "B.Tech in Artificial Intelligence and Data Science with a CGPA of 8.41.",
            tags: ["B.Tech", "AI & Data Science", "8.41 CGPA"]
        }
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
    showBottomMessage: true
};

// ============================================
// HELPERS
// ============================================

const clone = (value) => JSON.parse(JSON.stringify(value));

const parseArray = (value, fallback = []) => {
    if (Array.isArray(value)) {
        return value;
    }

    if (typeof value === "string") {
        try {
            const parsed = JSON.parse(value);
            return Array.isArray(parsed) ? parsed : fallback;
        } catch {
            return value.trim() ? [value] : fallback;
        }
    }

    return fallback;
};

const normalizeContent = (response = {}) => {
    const defaults = clone(defaultContent);

    return {
        ...defaults,
        ...response,

        paragraphs: parseArray(
            response.paragraphs,
            defaults.paragraphs
        ),

        details: parseArray(
            response.details,
            defaults.details
        ),

        highlights: parseArray(
            response.highlights,
            defaults.highlights
        ),

        careerGoal: {
            ...defaults.careerGoal,
            ...(response.careerGoal &&
            typeof response.careerGoal === "object" &&
            !Array.isArray(response.careerGoal)
                ? response.careerGoal
                : {})
        }
    };
};

// ============================================
// COMPONENT
// ============================================

function AboutAdmin() {

    const [content, setContent] = useState(clone(defaultContent));
    const [activeTab, setActiveTab] = useState("introduction");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    // ========================================
    // SAFE PREVIEW DATA
    // ========================================

    const previewParagraphs = useMemo(
        () => parseArray(content.paragraphs),
        [content.paragraphs]
    );

    const previewDetails = useMemo(
        () => parseArray(content.details),
        [content.details]
    );

    const previewHighlights = useMemo(
        () => parseArray(content.highlights),
        [content.highlights]
    );

    // ========================================
    // LOAD CONTENT
    // ========================================

    const loadAboutContent = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await aboutService.getAdminAbout();

            setContent(normalizeContent(response || {}));

        } catch (err) {

            console.error("Failed to load About content:", err);

            setContent(clone(defaultContent));

            setError(
                err.response?.data?.message ||
                "Unable to load About content. Showing default content."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAboutContent();
    }, []);

    // ========================================
    // UPDATE FUNCTIONS
    // ========================================

    const updateField = (field, value) => {

        setContent((previous) => ({
            ...previous,
            [field]: value
        }));

        setSaved(false);
    };

    const updateNestedField = (parent, field, value) => {

        setContent((previous) => ({
            ...previous,
            [parent]: {
                ...previous[parent],
                [field]: value
            }
        }));

        setSaved(false);
    };

    const updateArrayItem = (field, index, key, value) => {

        setContent((previous) => {

            const items = parseArray(previous[field]).map((item, i) =>
                i === index
                    ? { ...item, [key]: value }
                    : item
            );

            return {
                ...previous,
                [field]: items
            };
        });

        setSaved(false);
    };

    // ========================================
    // DYNAMIC PARAGRAPHS
    // ========================================

    const addParagraph = () => {

        setContent((previous) => ({
            ...previous,
            paragraphs: [
                ...parseArray(previous.paragraphs),
                ""
            ]
        }));

        setSaved(false);
    };

    const updateParagraph = (index, value) => {

        setContent((previous) => {

            const updatedParagraphs = parseArray(
                previous.paragraphs
            ).map((paragraph, i) =>
                i === index ? value : paragraph
            );

            return {
                ...previous,
                paragraphs: updatedParagraphs
            };
        });

        setSaved(false);
    };

    const removeParagraph = (index) => {

        setContent((previous) => ({
            ...previous,
            paragraphs: parseArray(
                previous.paragraphs
            ).filter((_, i) => i !== index)
        }));

        setSaved(false);
    };

    // ========================================
    // DYNAMIC DETAILS
    // ========================================

    const addDetail = () => {

        setContent((previous) => ({
            ...previous,
            details: [
                ...parseArray(previous.details),
                { label: "", value: "" }
            ]
        }));

        setSaved(false);
    };

    // ========================================
    // DYNAMIC EXPERTISE
    // ========================================

    const addHighlight = () => {

        setContent((previous) => {

            const currentHighlights = parseArray(
                previous.highlights
            );

            return {
                ...previous,
                highlights: [
                    ...currentHighlights,
                    {
                        number: String(
                            currentHighlights.length + 1
                        ).padStart(2, "0"),
                        icon: "✦",
                        title: "",
                        description: "",
                        tags: []
                    }
                ]
            };
        });

        setSaved(false);
    };

    // ========================================
    // REMOVE DYNAMIC ITEMS
    // ========================================

    const removeItem = (field, index) => {

        setContent((previous) => ({
            ...previous,
            [field]: parseArray(
                previous[field]
            ).filter((_, i) => i !== index)
        }));

        setSaved(false);
    };

    // ========================================
    // SAVE TO BACKEND
    // ========================================

    const handleSave = async () => {

        try {

            setSaving(true);
            setSaved(false);
            setError("");

            const payload = {
                ...content,

                paragraphs: [
                    ...parseArray(content.paragraphs)
                ],

                details: [
                    ...parseArray(content.details)
                ],

                highlights: [
                    ...parseArray(content.highlights)
                ],

                careerGoal: {
                    ...content.careerGoal
                }
            };

            const response = await aboutService.updateAbout(payload);

            // Use the saved backend response
            setContent(
                normalizeContent(response || payload)
            );

            setSaved(true);

        } catch (err) {

            console.error("Failed to save About content:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save About content. Please try again."
            );

        } finally {
            setSaving(false);
        }
    };

    // ========================================
    // RESET CONTENT
    // ========================================

    const handleReset = async () => {

        const confirmed = window.confirm(
            "Are you sure you want to reset the About section to its default content?"
        );

        if (!confirmed) return;

        try {

            setSaving(true);
            setSaved(false);
            setError("");

            const resetPayload = clone(defaultContent);

            const response = await aboutService.updateAbout(
                resetPayload
            );

            setContent(
                normalizeContent(response || resetPayload)
            );

            setSaved(true);

        } catch (err) {

            console.error("Failed to reset About content:", err);

            setError(
                err.response?.data?.message ||
                "Unable to reset About content."
            );

        } finally {
            setSaving(false);
        }
    };

    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (
            <div className={styles.loadingState}>
                <div className={styles.loader}></div>
                <p>Loading About section...</p>
            </div>
        );
    }

    // ========================================
    // RENDER
    // ========================================

    return (

        <div className={styles.editor}>

            {/* PAGE HEADER */}

            <div className={styles.pageHeader}>

                <div>

                    <div className={styles.breadcrumb}>
                        <span>Dashboard</span>
                        <span>/</span>
                        <span>Portfolio</span>
                        <span>/</span>
                        <strong>About Section</strong>
                    </div>

                    <h1>About Section</h1>

                    <p>
                        Manage your introduction, expertise,
                        education and personal details.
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
                    About section saved successfully.
                </div>
            )}

            {/* TABS */}

            <div className={styles.tabs}>

                {[
                    { id: "introduction", label: "Introduction" },
                    { id: "details", label: "Personal Details" },
                    { id: "expertise", label: "Expertise Cards" },
                    { id: "education", label: "Education" },
                    { id: "visibility", label: "Visibility" }
                ].map((tab) => (

                    <button
                        key={tab.id}
                        type="button"
                        className={
                            activeTab === tab.id
                                ? styles.activeTab
                                : styles.tab
                        }
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>

                ))}

            </div>

            {/* EDITOR AND PREVIEW */}

            <div className={styles.editorGrid}>

                {/* LEFT EDITOR */}

                <div className={styles.editorContent}>

                    {/* ================================= */}
                    {/* INTRODUCTION TAB */}
                    {/* ================================= */}

                    {activeTab === "introduction" && (

                        <div className={styles.panel}>

                            <div className={styles.panelHeader}>
                                <div>
                                    <h2>Introduction</h2>
                                    <p>
                                        Configure your About section heading
                                        and introduction.
                                    </p>
                                </div>
                            </div>

                            <div className={styles.formGrid}>

                                <div className={styles.field}>
                                    <label>Section Eyebrow</label>
                                    <input
                                        value={content.sectionEyebrow || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "sectionEyebrow",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Section Title</label>
                                    <input
                                        value={content.sectionTitle || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "sectionTitle",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Title Highlight</label>
                                    <input
                                        value={
                                            content.sectionTitleHighlight || ""
                                        }
                                        onChange={(e) =>
                                            updateField(
                                                "sectionTitleHighlight",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Section Description</label>
                                    <textarea
                                        rows={3}
                                        value={
                                            content.sectionDescription || ""
                                        }
                                        onChange={(e) =>
                                            updateField(
                                                "sectionDescription",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                            </div>

                            <div className={styles.divider}></div>

                            <div className={styles.panelHeader}>
                                <div>
                                    <h2>Introduction Content</h2>
                                    <p>
                                        Write your personal introduction.
                                    </p>
                                </div>
                            </div>

                            <div className={styles.formGrid}>

                                <div className={styles.field}>
                                    <label>Introduction Label</label>
                                    <input
                                        value={content.introLabel || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "introLabel",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Introduction Heading</label>
                                    <input
                                        value={content.introHeading || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "introHeading",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Second Heading</label>
                                    <input
                                        value={
                                            content.introHeadingSecond || ""
                                        }
                                        onChange={(e) =>
                                            updateField(
                                                "introHeadingSecond",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Highlighted Heading</label>
                                    <input
                                        value={
                                            content.introHeadingHighlight || ""
                                        }
                                        onChange={(e) =>
                                            updateField(
                                                "introHeadingHighlight",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                            </div>

                            {/* DYNAMIC PARAGRAPHS */}

                            <div className={styles.dynamicSection}>

                                <div className={styles.dynamicHeader}>

                                    <div>
                                        <h3>Introduction Paragraphs</h3>
                                        <p>
                                            Add, edit or remove any number
                                            of introduction paragraphs.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        className={styles.addButton}
                                        onClick={addParagraph}
                                        disabled={saving}
                                    >
                                        + Add Paragraph
                                    </button>

                                </div>

                                {parseArray(content.paragraphs).map(
                                    (paragraph, index) => (

                                        <div
                                            className={styles.paragraphEditor}
                                            key={index}
                                        >

                                            <div
                                                className={
                                                    styles.paragraphNumber
                                                }
                                            >
                                                Paragraph {index + 1}
                                            </div>

                                            <textarea
                                                rows={3}
                                                value={
                                                    typeof paragraph === "string"
                                                        ? paragraph
                                                        : ""
                                                }
                                                placeholder={`Write paragraph ${index + 1}...`}
                                                onChange={(e) =>
                                                    updateParagraph(
                                                        index,
                                                        e.target.value
                                                    )
                                                }
                                            />

                                            <button
                                                type="button"
                                                className={styles.removeButton}
                                                onClick={() =>
                                                    removeParagraph(index)
                                                }
                                                disabled={saving}
                                            >
                                                Remove
                                            </button>

                                        </div>

                                    )
                                )}

                                {parseArray(content.paragraphs).length === 0 && (
                                    <p>
                                        No paragraphs added yet. Click
                                        Add Paragraph to create one.
                                    </p>
                                )}

                            </div>

                            {/* CAREER GOAL */}

                            <div className={styles.divider}></div>

                            <div className={styles.panelHeader}>
                                <div>
                                    <h2>Career Goal Card</h2>
                                    <p>
                                        Configure your career goal information.
                                    </p>
                                </div>
                            </div>

                            <div className={styles.formGrid}>

                                <div className={styles.field}>
                                    <label>Icon</label>
                                    <input
                                        value={
                                            content.careerGoal?.icon || ""
                                        }
                                        onChange={(e) =>
                                            updateNestedField(
                                                "careerGoal",
                                                "icon",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Label</label>
                                    <input
                                        value={
                                            content.careerGoal?.label || ""
                                        }
                                        onChange={(e) =>
                                            updateNestedField(
                                                "careerGoal",
                                                "label",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Career Goal Title</label>
                                    <input
                                        value={
                                            content.careerGoal?.title || ""
                                        }
                                        onChange={(e) =>
                                            updateNestedField(
                                                "careerGoal",
                                                "title",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Description</label>
                                    <textarea
                                        rows={3}
                                        value={
                                            content.careerGoal?.description || ""
                                        }
                                        onChange={(e) =>
                                            updateNestedField(
                                                "careerGoal",
                                                "description",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                            </div>

                        </div>

                    )}

                    {/* ================================= */}
                    {/* PERSONAL DETAILS TAB */}
                    {/* ================================= */}

                    {activeTab === "details" && (

                        <div className={styles.panel}>

                            <div className={styles.panelHeader}>

                                <div>
                                    <h2>Personal Details</h2>
                                    <p>
                                        Manage the personal information
                                        displayed in your About section.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className={styles.addButton}
                                    onClick={addDetail}
                                >
                                    + Add Detail
                                </button>

                            </div>

                            <div className={styles.dynamicCards}>

                                {parseArray(content.details).map(
                                    (detail, index) => (

                                        <div
                                            className={styles.dynamicCard}
                                            key={index}
                                        >

                                            <div
                                                className={
                                                    styles.dynamicCardHeader
                                                }
                                            >
                                                <h3>
                                                    Detail {index + 1}
                                                </h3>

                                                <button
                                                    type="button"
                                                    className={styles.removeButton}
                                                    onClick={() =>
                                                        removeItem(
                                                            "details",
                                                            index
                                                        )
                                                    }
                                                >
                                                    Remove
                                                </button>
                                            </div>

                                            <div className={styles.formGrid}>

                                                <div className={styles.field}>
                                                    <label>Label</label>
                                                    <input
                                                        value={
                                                            detail.label || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateArrayItem(
                                                                "details",
                                                                index,
                                                                "label",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className={styles.field}>
                                                    <label>Value</label>
                                                    <input
                                                        value={
                                                            detail.value || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateArrayItem(
                                                                "details",
                                                                index,
                                                                "value",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        </div>

                    )}

                    {/* ================================= */}
                    {/* EXPERTISE TAB */}
                    {/* ================================= */}

                    {activeTab === "expertise" && (

                        <div className={styles.panel}>

                            <div className={styles.panelHeader}>
                                <div>
                                    <h2>Expertise Section</h2>
                                    <p>
                                        Manage your expertise heading and cards.
                                    </p>
                                </div>
                            </div>

                            <div className={styles.formGrid}>

                                <div className={styles.field}>
                                    <label>Eyebrow</label>
                                    <input
                                        value={
                                            content.expertiseEyebrow || ""
                                        }
                                        onChange={(e) =>
                                            updateField(
                                                "expertiseEyebrow",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Section Title</label>
                                    <input
                                        value={
                                            content.expertiseTitle || ""
                                        }
                                        onChange={(e) =>
                                            updateField(
                                                "expertiseTitle",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                            </div>

                            <div className={styles.divider}></div>

                            <div className={styles.panelHeader}>

                                <div>
                                    <h2>Expertise Cards</h2>
                                    <p>
                                        Add, edit or remove expertise cards.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className={styles.addButton}
                                    onClick={addHighlight}
                                >
                                    + Add Card
                                </button>

                            </div>

                            <div className={styles.dynamicCards}>

                                {parseArray(content.highlights).map(
                                    (item, index) => (

                                        <div
                                            className={styles.dynamicCard}
                                            key={index}
                                        >

                                            <div
                                                className={
                                                    styles.dynamicCardHeader
                                                }
                                            >

                                                <h3>
                                                    Expertise {index + 1}
                                                </h3>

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
                                                    Remove
                                                </button>

                                            </div>

                                            <div className={styles.formGrid}>

                                                <div className={styles.field}>
                                                    <label>Number</label>
                                                    <input
                                                        value={
                                                            item.number || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateArrayItem(
                                                                "highlights",
                                                                index,
                                                                "number",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className={styles.field}>
                                                    <label>Icon</label>
                                                    <input
                                                        value={
                                                            item.icon || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateArrayItem(
                                                                "highlights",
                                                                index,
                                                                "icon",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className={styles.field}>
                                                    <label>Title</label>
                                                    <input
                                                        value={
                                                            item.title || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateArrayItem(
                                                                "highlights",
                                                                index,
                                                                "title",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className={styles.field}>
                                                    <label>Description</label>
                                                    <textarea
                                                        rows={3}
                                                        value={
                                                            item.description || ""
                                                        }
                                                        onChange={(e) =>
                                                            updateArrayItem(
                                                                "highlights",
                                                                index,
                                                                "description",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className={styles.field}>
                                                    <label>
                                                        Tags (comma separated)
                                                    </label>
                                                    <input
                                                        value={parseArray(
                                                            item.tags
                                                        ).join(", ")}
                                                        onChange={(e) =>
                                                            updateArrayItem(
                                                                "highlights",
                                                                index,
                                                                "tags",
                                                                e.target.value
                                                                    .split(",")
                                                                    .map((tag) =>
                                                                        tag.trim()
                                                                    )
                                                                    .filter(Boolean)
                                                            )
                                                        }
                                                    />
                                                </div>

                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        </div>

                    )}

                    {/* ================================= */}
                    {/* EDUCATION TAB */}
                    {/* ================================= */}

                    {activeTab === "education" && (

                        <div className={styles.panel}>

                            <div className={styles.panelHeader}>
                                <div>
                                    <h2>Education</h2>
                                    <p>
                                        Manage your academic background.
                                    </p>
                                </div>
                            </div>

                            <div className={styles.formGrid}>

                                <div className={styles.field}>
                                    <label>Education Eyebrow</label>
                                    <input
                                        value={
                                            content.educationEyebrow || ""
                                        }
                                        onChange={(e) =>
                                            updateField(
                                                "educationEyebrow",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Institution</label>
                                    <input
                                        value={content.institution || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "institution",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Degree</label>
                                    <input
                                        value={content.degree || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "degree",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Duration</label>
                                    <input
                                        value={
                                            content.educationDuration || ""
                                        }
                                        onChange={(e) =>
                                            updateField(
                                                "educationDuration",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>CGPA</label>
                                    <input
                                        value={content.cgpa || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "cgpa",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>CGPA Label</label>
                                    <input
                                        value={content.cgpaLabel || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "cgpaLabel",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Education Icon</label>
                                    <input
                                        value={content.educationIcon || ""}
                                        onChange={(e) =>
                                            updateField(
                                                "educationIcon",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                            </div>

                        </div>

                    )}

                    {/* ================================= */}
                    {/* VISIBILITY TAB */}
                    {/* ================================= */}

                    {activeTab === "visibility" && (

                        <div className={styles.panel}>

                            <div className={styles.panelHeader}>
                                <div>
                                    <h2>Section Visibility</h2>
                                    <p>
                                        Choose which About section elements
                                        appear on your portfolio.
                                    </p>
                                </div>
                            </div>

                            <div className={styles.toggleList}>

                                {[
                                    {
                                        key: "showSectionHeader",
                                        label: "Section Header",
                                        description:
                                            "Show the About section heading and description."
                                    },
                                    {
                                        key: "showIntroduction",
                                        label: "Introduction",
                                        description:
                                            "Show your introduction and paragraphs."
                                    },
                                    {
                                        key: "showCareerGoal",
                                        label: "Career Goal",
                                        description:
                                            "Show your career goal card."
                                    },
                                    {
                                        key: "showPersonalDetails",
                                        label: "Personal Details",
                                        description:
                                            "Show your personal information."
                                    },
                                    {
                                        key: "showExpertise",
                                        label: "Expertise",
                                        description:
                                            "Show your expertise cards."
                                    },
                                    {
                                        key: "showEducation",
                                        label: "Education",
                                        description:
                                            "Show your academic background."
                                    },
                                    {
                                        key: "showBottomMessage",
                                        label: "Bottom Message",
                                        description:
                                            "Show the closing message."
                                    }
                                ].map((item) => (

                                    <label
                                        className={styles.toggleItem}
                                        key={item.key}
                                    >

                                        <div>
                                            <strong>{item.label}</strong>
                                            <p>{item.description}</p>
                                        </div>

                                        <input
                                            type="checkbox"
                                            checked={
                                                Boolean(content[item.key])
                                            }
                                            onChange={(e) =>
                                                updateField(
                                                    item.key,
                                                    e.target.checked
                                                )
                                            }
                                        />

                                    </label>

                                ))}

                            </div>

                            <div className={styles.divider}></div>

                            <div className={styles.field}>
                                <label>Bottom Message</label>
                                <textarea
                                    rows={3}
                                    value={content.bottomMessage || ""}
                                    onChange={(e) =>
                                        updateField(
                                            "bottomMessage",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>

                        </div>

                    )}

                    {/* ================================= */}
                    {/* BOTTOM ACTIONS */}
                    {/* ================================= */}

                    <div className={styles.bottomActions}>

                        <button
                            type="button"
                            className={styles.resetButton}
                            onClick={handleReset}
                            disabled={saving}
                        >
                            Reset to Default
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

                {/* ================================= */}
                {/* RIGHT LIVE PREVIEW */}
                {/* ================================= */}

                <aside className={styles.preview}>

                    <div className={styles.previewHeader}>

                        <div>
                            <span>LIVE PREVIEW</span>
                            <h2>About Section</h2>
                        </div>

                        <span className={styles.previewIndicator}>
                            Live
                        </span>

                    </div>

                    <div className={styles.previewContent}>

                        {/* SECTION HEADER */}

                        {content.showSectionHeader && (

                            <div className={styles.previewSectionHeader}>

                                <span className={styles.previewEyebrow}>
                                    {content.sectionEyebrow}
                                </span>

                                <h2>
                                    {content.sectionTitle}{" "}
                                    <span>
                                        {content.sectionTitleHighlight}
                                    </span>
                                </h2>

                                <p>{content.sectionDescription}</p>

                            </div>

                        )}

                        {/* INTRODUCTION */}

                        {content.showIntroduction && (

                            <div className={styles.previewIntroduction}>

                                <span className={styles.previewLabel}>
                                    {content.introLabel}
                                </span>

                                <h3>
                                    {content.introHeading}{" "}
                                    {content.introHeadingSecond}
                                    <span>
                                        {content.introHeadingHighlight}
                                    </span>
                                </h3>

                                <div className={styles.previewParagraphs}>

                                    {previewParagraphs.map(
                                        (paragraph, index) => (

                                            <p key={index}>
                                                {typeof paragraph === "string"
                                                    ? paragraph
                                                    : ""}
                                            </p>

                                        )
                                    )}

                                </div>

                            </div>

                        )}

                        {/* CAREER GOAL */}

                        {content.showCareerGoal && (

                            <div className={styles.previewCareer}>

                                <span>
                                    {content.careerGoal?.icon}
                                </span>

                                <div>

                                    <small>
                                        {content.careerGoal?.label}
                                    </small>

                                    <h4>
                                        {content.careerGoal?.title}
                                    </h4>

                                    <p>
                                        {content.careerGoal?.description}
                                    </p>

                                </div>

                            </div>

                        )}

                        {/* PERSONAL DETAILS */}

                        {content.showPersonalDetails && (

                            <div className={styles.previewDetails}>

                                <h3>Personal Details</h3>

                                {previewDetails.map((detail, index) => (

                                    <div
                                        className={styles.previewDetail}
                                        key={index}
                                    >
                                        <span>{detail.label}</span>
                                        <strong>{detail.value}</strong>
                                    </div>

                                ))}

                            </div>

                        )}

                        {/* EXPERTISE */}

                        {content.showExpertise && (

                            <div className={styles.previewExpertise}>

                                <span className={styles.previewEyebrow}>
                                    {content.expertiseEyebrow}
                                </span>

                                <h3>{content.expertiseTitle}</h3>

                                <div className={styles.previewCards}>

                                    {previewHighlights.map(
                                        (item, index) => (

                                            <div
                                                className={styles.previewCard}
                                                key={index}
                                            >

                                                <div
                                                    className={
                                                        styles.previewCardTop
                                                    }
                                                >
                                                    <span>{item.icon}</span>

                                                    <small>
                                                        {item.number}
                                                    </small>
                                                </div>

                                                <h4>{item.title}</h4>

                                                <p>{item.description}</p>

                                                <div
                                                    className={
                                                        styles.previewTags
                                                    }
                                                >

                                                    {parseArray(
                                                        item.tags
                                                    ).map((tag, tagIndex) => (

                                                        <span key={tagIndex}>
                                                            {tag}
                                                        </span>

                                                    ))}

                                                </div>

                                            </div>

                                        )
                                    )}

                                </div>

                            </div>

                        )}

                        {/* EDUCATION */}

                        {content.showEducation && (

                            <div className={styles.previewEducation}>

                                <span className={styles.previewEyebrow}>
                                    {content.educationEyebrow}
                                </span>

                                <div
                                    className={
                                        styles.previewEducationCard
                                    }
                                >

                                    <span>
                                        {content.educationIcon}
                                    </span>

                                    <div>
                                        <h4>{content.institution}</h4>
                                        <p>{content.degree}</p>

                                        <small>
                                            {content.educationDuration}
                                        </small>
                                    </div>

                                    <strong>
                                        {content.cgpa}

                                        <small>
                                            {content.cgpaLabel}
                                        </small>
                                    </strong>

                                </div>

                            </div>

                        )}

                        {/* BOTTOM MESSAGE */}

                        {content.showBottomMessage && (

                            <div className={styles.previewBottom}>
                                {content.bottomMessage}
                            </div>

                        )}

                    </div>

                </aside>

            </div>

        </div>
    );
}

export default AboutAdmin;
