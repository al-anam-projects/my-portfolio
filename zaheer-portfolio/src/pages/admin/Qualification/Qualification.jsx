
import { useCallback, useEffect, useState } from "react";
import styles from "./Qualification.module.css";

import {
    getAdminQualificationsByType,
    createQualification,
    updateQualification,
    deleteQualification,
} from "../../../services/qualificationService";

// =========================================
// CONSTANTS
// =========================================

const TYPES = {
    EDUCATION: "EDUCATION",
    CERTIFICATION: "CERTIFICATION",
};

const emptyForm = {
    type: TYPES.EDUCATION,
    title: "",
    specialization: "",
    institution: "",
    duration: "",
    location: "",
    status: "Completed",
    grade: "",
    description: "",
    details: "",
    credentialUrl: "",
    credentialId: "",
    displayOrder: 0,
    active: true,
};

// =========================================
// DEFAULT EDUCATION DATA
// =========================================

const defaultEducation = [
    {
        id: "default-education-1",
        type: "EDUCATION",
        title: "Bachelor of Technology",
        specialization: "Artificial Intelligence and Data Science",
        institution: "B.S. Abdur Rahman Crescent Institute",
        duration: "2022 – 2026",
        location: "Tamil Nadu, India",
        status: "Completed",
        grade: "8.41 CGPA",
        description:
            "Completed a Bachelor of Technology degree with a focus on Artificial Intelligence and Data Science.",
        details: [
            "Java Programming",
            "Data Structures and Algorithms",
            "Database Management Systems",
            "Machine Learning",
            "Artificial Intelligence",
            "Deep Learning",
            "Web Development",
        ],
        credentialUrl: "",
        credentialId: "",
        displayOrder: 1,
        active: true,
    },
    {
        id: "default-education-2",
        type: "EDUCATION",
        title: "Higher Secondary Education",
        specialization: "Computer Science",
        institution: "Higher Secondary School",
        duration: "2020 – 2022",
        location: "Tamil Nadu, India",
        status: "Completed",
        grade: "",
        description:
            "Completed higher secondary education with a Computer Science background.",
        details: [
            "Computer Science",
            "Mathematics",
            "Physics",
            "Chemistry",
        ],
        credentialUrl: "",
        credentialId: "",
        displayOrder: 2,
        active: true,
    },
];

// =========================================
// DEFAULT CERTIFICATION DATA
// =========================================

const defaultCertifications = [
    {
        id: "default-certification-1",
        type: "CERTIFICATION",
        title: "Java Programming",
        specialization: "Object-Oriented Programming",
        institution: "Online Learning",
        duration: "2026",
        location: "Online",
        status: "Completed",
        grade: "",
        description:
            "Learning and practical implementation of Java programming concepts.",
        details: [
            "Core Java",
            "Object-Oriented Programming",
            "Collections Framework",
            "Exception Handling",
        ],
        credentialUrl: "",
        credentialId: "",
        displayOrder: 1,
        active: true,
    },
    {
        id: "default-certification-2",
        type: "CERTIFICATION",
        title: "Spring Boot Development",
        specialization: "Java Backend Development",
        institution: "Online Learning",
        duration: "2026",
        location: "Online",
        status: "Completed",
        grade: "",
        description:
            "Practical learning of backend application development using Spring Boot.",
        details: [
            "Spring Boot",
            "REST API Development",
            "Spring Security",
            "JWT Authentication",
            "Spring Data JPA",
        ],
        credentialUrl: "",
        credentialId: "",
        displayOrder: 2,
        active: true,
    },
];

// =========================================
// HELPERS
// =========================================

const getDefaultData = (type) => {
    return type === TYPES.EDUCATION
        ? defaultEducation
        : defaultCertifications;
};

const formatDetails = (details) => {
    if (!Array.isArray(details)) return "";

    return details.join("\n");
};

const formatError = (error) => {
    return (
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong. Please try again."
    );
};

const normalizeQualification = (item) => ({
    ...item,
    details: Array.isArray(item.details) ? item.details : [],
    active: item.active ?? true,
    displayOrder: item.displayOrder ?? 0,
});

// =========================================
// COMPONENT
// =========================================

function AdminQualifications() {
    const [activeType, setActiveType] = useState(TYPES.EDUCATION);

    const [qualifications, setQualifications] = useState(
        defaultEducation
    );

    const [form, setForm] = useState({
        ...emptyForm,
    });

    const [editingId, setEditingId] = useState(null);

    const [showForm, setShowForm] = useState(false);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    // =====================================
    // LOAD QUALIFICATIONS
    // =====================================

    const loadQualifications = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAdminQualificationsByType(activeType);

            if (Array.isArray(data) && data.length > 0) {
                setQualifications(data.map(normalizeQualification));
            } else {
                setQualifications(getDefaultData(activeType));
            }
        } catch (err) {
            console.error("Failed to load qualifications:", err);

            setQualifications(getDefaultData(activeType));
        } finally {
            setLoading(false);
        }
    }, [activeType]);

    useEffect(() => {
        loadQualifications();
    }, [loadQualifications]);

    // =====================================
    // SWITCH TYPE
    // =====================================

    const handleTypeChange = (type) => {
        if (type === activeType) return;

        setActiveType(type);

        setShowForm(false);
        setEditingId(null);

        setForm({
            ...emptyForm,
            type,
        });

        setQualifications(getDefaultData(type));

        setError("");
        setSuccess("");
    };

    // =====================================
    // FORM INPUT CHANGE
    // =====================================

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // =====================================
    // OPEN CREATE FORM
    // =====================================

    const handleAdd = () => {
        setEditingId(null);

        setForm({
            ...emptyForm,
            type: activeType,
        });

        setShowForm(true);

        setError("");
        setSuccess("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // =====================================
    // OPEN EDIT FORM
    // =====================================

    const handleEdit = (item) => {
        if (typeof item.id === "string") {
            setError(
                "This is a default sample record. Add it to the database before editing."
            );
            return;
        }

        setEditingId(item.id);

        setForm({
            type: item.type || activeType,
            title: item.title || "",
            specialization: item.specialization || "",
            institution: item.institution || "",
            duration: item.duration || "",
            location: item.location || "",
            status: item.status || "Completed",
            grade: item.grade || "",
            description: item.description || "",
            details: formatDetails(item.details),
            credentialUrl: item.credentialUrl || "",
            credentialId: item.credentialId || "",
            displayOrder: item.displayOrder ?? 0,
            active: item.active ?? true,
        });

        setShowForm(true);

        setError("");
        setSuccess("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // =====================================
    // CLOSE FORM
    // =====================================

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);

        setForm({
            ...emptyForm,
            type: activeType,
        });

        setError("");
    };

    // =====================================
    // PREPARE API DATA
    // =====================================

    const preparePayload = () => {
        return {
            type: activeType,

            title: form.title.trim(),

            specialization: form.specialization.trim(),

            institution: form.institution.trim(),

            duration: form.duration.trim(),

            location: form.location.trim(),

            status: form.status.trim(),

            grade: form.grade.trim(),

            description: form.description.trim(),

            details: form.details
                .split("\n")
                .map((item) => item.trim())
                .filter(Boolean),

            credentialUrl: form.credentialUrl.trim(),

            credentialId: form.credentialId.trim(),

            displayOrder: Number(form.displayOrder) || 0,

            active: form.active,
        };
    };

    // =====================================
    // SAVE QUALIFICATION
    // =====================================

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!form.title.trim()) {
            setError("Please enter a title.");
            return;
        }

        if (!form.institution.trim()) {
            setError("Please enter the institution or issuing organization.");
            return;
        }

        if (
            form.credentialUrl.trim() &&
            !/^https?:\/\/.+/i.test(form.credentialUrl.trim())
        ) {
            setError("Please enter a valid HTTP or HTTPS credential URL.");
            return;
        }

        try {
            setSaving(true);

            const payload = preparePayload();

            if (editingId !== null) {
                await updateQualification(editingId, payload);

                setSuccess("Qualification updated successfully.");
            } else {
                await createQualification(payload);

                setSuccess("Qualification created successfully.");
            }

            setShowForm(false);
            setEditingId(null);

            setForm({
                ...emptyForm,
                type: activeType,
            });

            await loadQualifications();
        } catch (err) {
            setError(formatError(err));
        } finally {
            setSaving(false);
        }
    };

    // =====================================
    // DELETE QUALIFICATION
    // =====================================

    const handleDelete = async (item) => {
        if (typeof item.id === "string") {
            setError(
                "Default sample records cannot be deleted because they are not stored in the database."
            );
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.title}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(item.id);

            setError("");
            setSuccess("");

            await deleteQualification(item.id);

            setSuccess("Qualification deleted successfully.");

            if (editingId === item.id) {
                handleCancel();
            }

            await loadQualifications();
        } catch (err) {
            setError(formatError(err));
        } finally {
            setDeletingId(null);
        }
    };

    // =====================================
    // COUNTS
    // =====================================

    const activeCount = qualifications.filter(
        (item) => item.active
    ).length;

    const inactiveCount = qualifications.length - activeCount;

    const isEducation = activeType === TYPES.EDUCATION;

    // =====================================
    // RENDER
    // =====================================

    return (
        <section className={styles.page}>
            <div className={styles.container}>

                {/* PAGE HEADER */}

                <div className={styles.pageHeader}>
                    <div>
                        <span className={styles.eyebrow}>
                            PORTFOLIO MANAGEMENT
                        </span>

                        <h1 className={styles.pageTitle}>
                            Education <span>&</span> Certifications
                        </h1>

                        <p className={styles.pageDescription}>
                            Manage your academic qualifications and
                            professional certifications from one place.
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.addButton}
                        onClick={handleAdd}
                    >
                        <span>+</span>
                        Add {isEducation ? "Education" : "Certification"}
                    </button>
                </div>

                {/* ALERTS */}

                {error && (
                    <div className={styles.errorMessage}>
                        <span>!</span>

                        {error}

                        <button
                            type="button"
                            onClick={() => setError("")}
                            aria-label="Close error"
                        >
                            ×
                        </button>
                    </div>
                )}

                {success && (
                    <div className={styles.successMessage}>
                        <span>✓</span>

                        {success}

                        <button
                            type="button"
                            onClick={() => setSuccess("")}
                            aria-label="Close success"
                        >
                            ×
                        </button>
                    </div>
                )}

                {/* TYPE TABS */}

                <div className={styles.tabs}>
                    <button
                        type="button"
                        className={
                            activeType === TYPES.EDUCATION
                                ? styles.activeTab
                                : styles.tab
                        }
                        onClick={() =>
                            handleTypeChange(TYPES.EDUCATION)
                        }
                    >
                        <span className={styles.tabIcon}>🎓</span>
                        Education
                    </button>

                    <button
                        type="button"
                        className={
                            activeType === TYPES.CERTIFICATION
                                ? styles.activeTab
                                : styles.tab
                        }
                        onClick={() =>
                            handleTypeChange(TYPES.CERTIFICATION)
                        }
                    >
                        <span className={styles.tabIcon}>🏅</span>
                        Certifications
                    </button>
                </div>

                {/* STATISTICS */}

                <div className={styles.stats}>
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            TOTAL RECORDS
                        </span>

                        <strong>{qualifications.length}</strong>
                    </div>

                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            ACTIVE
                        </span>

                        <strong>{activeCount}</strong>
                    </div>

                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            INACTIVE
                        </span>

                        <strong>{inactiveCount}</strong>
                    </div>
                </div>

                {/* ADD / EDIT FORM */}

                {showForm && (
                    <div className={styles.formCard}>
                        <div className={styles.formHeader}>
                            <div>
                                <span className={styles.formEyebrow}>
                                    {editingId !== null
                                        ? "UPDATE RECORD"
                                        : "NEW RECORD"}
                                </span>

                                <h2>
                                    {editingId !== null ? "Edit" : "Add"}{" "}
                                    {isEducation
                                        ? "Education"
                                        : "Certification"}
                                </h2>

                                <p>
                                    Fill in the qualification details below.
                                    The same fields are used for both types.
                                </p>
                            </div>

                            <button
                                type="button"
                                className={styles.closeButton}
                                onClick={handleCancel}
                                aria-label="Close form"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className={styles.formGrid}>

                                {/* TYPE */}

                                <div className={styles.field}>
                                    <label htmlFor="type">
                                        Qualification Type
                                    </label>

                                    <select
                                        id="type"
                                        name="type"
                                        value={form.type}
                                        onChange={(event) => {
                                            handleTypeChange(event.target.value);
                                        }}
                                        disabled={editingId !== null}
                                    >
                                        <option value="EDUCATION">
                                            Education
                                        </option>

                                        <option value="CERTIFICATION">
                                            Certification
                                        </option>
                                    </select>
                                </div>

                                {/* TITLE */}

                                <div className={styles.field}>
                                    <label htmlFor="title">
                                        Title <span>*</span>
                                    </label>

                                    <input
                                        id="title"
                                        name="title"
                                        value={form.title}
                                        onChange={handleChange}
                                        placeholder="Enter qualification or certificate name"
                                        required
                                        maxLength={200}
                                    />
                                </div>

                                {/* SPECIALIZATION */}

                                <div className={styles.field}>
                                    <label htmlFor="specialization">
                                        Specialization
                                    </label>

                                    <input
                                        id="specialization"
                                        name="specialization"
                                        value={form.specialization}
                                        onChange={handleChange}
                                        placeholder="Enter specialization"
                                        maxLength={200}
                                    />
                                </div>

                                {/* INSTITUTION */}

                                <div className={styles.field}>
                                    <label htmlFor="institution">
                                        Institution / Organization
                                        <span>*</span>
                                    </label>

                                    <input
                                        id="institution"
                                        name="institution"
                                        value={form.institution}
                                        onChange={handleChange}
                                        placeholder="College, university or issuing organization"
                                        required
                                        maxLength={250}
                                    />
                                </div>

                                {/* DURATION */}

                                <div className={styles.field}>
                                    <label htmlFor="duration">
                                        Duration / Completion Date
                                    </label>

                                    <input
                                        id="duration"
                                        name="duration"
                                        value={form.duration}
                                        onChange={handleChange}
                                        placeholder="2022 – 2026 or 2026"
                                        maxLength={100}
                                    />
                                </div>

                                {/* LOCATION */}

                                <div className={styles.field}>
                                    <label htmlFor="location">
                                        Location
                                    </label>

                                    <input
                                        id="location"
                                        name="location"
                                        value={form.location}
                                        onChange={handleChange}
                                        placeholder="Tamil Nadu, India / Online"
                                        maxLength={150}
                                    />
                                </div>

                                {/* STATUS */}

                                <div className={styles.field}>
                                    <label htmlFor="status">
                                        Status
                                    </label>

                                    <select
                                        id="status"
                                        name="status"
                                        value={form.status}
                                        onChange={handleChange}
                                    >
                                        <option value="Completed">
                                            Completed
                                        </option>

                                        <option value="Pursuing">
                                            Pursuing
                                        </option>

                                        <option value="In Progress">
                                            In Progress
                                        </option>

                                        <option value="Expired">
                                            Expired
                                        </option>
                                    </select>
                                </div>

                                {/* GRADE */}

                                <div className={styles.field}>
                                    <label htmlFor="grade">
                                        Grade / Score
                                    </label>

                                    <input
                                        id="grade"
                                        name="grade"
                                        value={form.grade}
                                        onChange={handleChange}
                                        placeholder="8.41 CGPA / Grade A / 90%"
                                        maxLength={30}
                                    />
                                </div>

                                {/* DISPLAY ORDER */}

                                <div className={styles.field}>
                                    <label htmlFor="displayOrder">
                                        Display Order
                                    </label>

                                    <input
                                        id="displayOrder"
                                        name="displayOrder"
                                        type="number"
                                        min="0"
                                        value={form.displayOrder}
                                        onChange={handleChange}
                                    />
                                </div>

                                {/* DESCRIPTION */}

                                <div
                                    className={`${styles.field} ${styles.fullWidth}`}
                                >
                                    <label htmlFor="description">
                                        Description
                                    </label>

                                    <textarea
                                        id="description"
                                        name="description"
                                        value={form.description}
                                        onChange={handleChange}
                                        placeholder="Write a short description..."
                                        rows={4}
                                    />
                                </div>

                                {/* DETAILS */}

                                <div
                                    className={`${styles.field} ${styles.fullWidth}`}
                                >
                                    <label htmlFor="details">
                                        Coursework / Skills / Topics Covered
                                    </label>

                                    <textarea
                                        id="details"
                                        name="details"
                                        value={form.details}
                                        onChange={handleChange}
                                        placeholder={
                                            "Java Programming\nData Structures\nMachine Learning"
                                        }
                                        rows={4}
                                    />

                                    <small>
                                        Enter one subject, skill or topic per line.
                                    </small>
                                </div>

                                {/* CREDENTIAL ID */}

                                <div className={styles.field}>
                                    <label htmlFor="credentialId">
                                        Credential ID
                                    </label>

                                    <input
                                        id="credentialId"
                                        name="credentialId"
                                        value={form.credentialId}
                                        onChange={handleChange}
                                        placeholder="Enter credential ID (optional)"
                                        maxLength={200}
                                    />
                                </div>

                                {/* CREDENTIAL URL */}

                                <div className={styles.field}>
                                    <label htmlFor="credentialUrl">
                                        Credential URL
                                    </label>

                                    <input
                                        id="credentialUrl"
                                        name="credentialUrl"
                                        type="url"
                                        value={form.credentialUrl}
                                        onChange={handleChange}
                                        placeholder="https://..."
                                        maxLength={1000}
                                    />
                                </div>

                                {/* ACTIVE */}

                                <div
                                    className={`${styles.field} ${styles.fullWidth}`}
                                >
                                    <label className={styles.activeLabel}>
                                        <input
                                            type="checkbox"
                                            name="active"
                                            checked={form.active}
                                            onChange={handleChange}
                                        />

                                        <span>
                                            <strong>Active</strong>

                                            <small>
                                                Show this record on the public portfolio.
                                            </small>
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* FORM ACTIONS */}

                            <div className={styles.formActions}>
                                <button
                                    type="button"
                                    className={styles.cancelButton}
                                    onClick={handleCancel}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className={styles.saveButton}
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId !== null
                                            ? "Update Record"
                                            : "Save Record"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* RECORD LIST */}

                <div className={styles.listHeader}>
                    <div>
                        <h2>
                            {isEducation
                                ? "Education Records"
                                : "Certification Records"}
                        </h2>

                        <p>
                            Manage your existing{" "}
                            {isEducation
                                ? "academic qualifications"
                                : "professional certifications"}.
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.refreshButton}
                        onClick={loadQualifications}
                        disabled={loading}
                    >
                        ↻ Refresh
                    </button>
                </div>

                {/* LOADING */}

                {loading ? (
                    <div className={styles.loadingState}>
                        <span className={styles.spinner} />

                        <p>Loading records...</p>
                    </div>
                ) : qualifications.length === 0 ? (

                    /* EMPTY STATE */

                    <div className={styles.emptyState}>
                        <div className={styles.emptyIcon}>
                            {isEducation ? "🎓" : "🏅"}
                        </div>

                        <h3>
                            No {isEducation
                                ? "education"
                                : "certifications"} found
                        </h3>

                        <p>
                            Add your first record to display it here.
                        </p>

                        <button
                            type="button"
                            className={styles.addButton}
                            onClick={handleAdd}
                        >
                            + Add Record
                        </button>
                    </div>
                ) : (

                    /* RECORD LIST */

                    <div className={styles.recordList}>
                        {qualifications.map((item, index) => {
                            const isDefault =
                                typeof item.id === "string";

                            return (
                                <article
                                    className={styles.recordCard}
                                    key={item.id}
                                >
                                    <div className={styles.recordTop}>
                                        <div className={styles.recordIcon}>
                                            {isEducation ? "🎓" : "🏅"}
                                        </div>

                                        <div className={styles.recordMain}>
                                            <div className={styles.recordTitleRow}>
                                                <h3>{item.title}</h3>

                                                <span
                                                    className={
                                                        item.active
                                                            ? styles.activeBadge
                                                            : styles.inactiveBadge
                                                    }
                                                >
                                                    {item.active
                                                        ? "Active"
                                                        : "Inactive"}
                                                </span>
                                            </div>

                                            {item.specialization && (
                                                <p className={styles.specialization}>
                                                    {item.specialization}
                                                </p>
                                            )}

                                            <h4>{item.institution}</h4>
                                        </div>

                                        <div className={styles.recordActions}>
                                            {isDefault ? (
                                                <span>Sample Data</span>
                                            ) : (
                                                <>
                                                    <button
                                                        type="button"
                                                        className={styles.editButton}
                                                        onClick={() =>
                                                            handleEdit(item)
                                                        }
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className={styles.deleteButton}
                                                        onClick={() =>
                                                            handleDelete(item)
                                                        }
                                                        disabled={
                                                            deletingId === item.id
                                                        }
                                                    >
                                                        {deletingId === item.id
                                                            ? "Deleting..."
                                                            : "Delete"}
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* METADATA */}

                                    <div className={styles.recordMeta}>
                                        {item.duration && (
                                            <span>
                                                <strong>Duration:</strong>{" "}
                                                {item.duration}
                                            </span>
                                        )}

                                        {item.location && (
                                            <span>
                                                <strong>Location:</strong>{" "}
                                                {item.location}
                                            </span>
                                        )}

                                        {item.status && (
                                            <span>
                                                <strong>Status:</strong>{" "}
                                                {item.status}
                                            </span>
                                        )}

                                        {item.grade && (
                                            <span>
                                                <strong>Grade / Score:</strong>{" "}
                                                {item.grade}
                                            </span>
                                        )}
                                    </div>

                                    {/* DESCRIPTION */}

                                    {item.description && (
                                        <p className={styles.recordDescription}>
                                            {item.description}
                                        </p>
                                    )}

                                    {/* DETAILS */}

                                    {item.details.length > 0 && (
                                        <div className={styles.recordDetails}>
                                            <h5>
                                                {isEducation
                                                    ? "Relevant Coursework"
                                                    : "Skills / Topics Covered"}
                                            </h5>

                                            <div className={styles.detailTags}>
                                                {item.details.map(
                                                    (detail, detailIndex) => (
                                                        <span
                                                            key={`${item.id}-${detailIndex}`}
                                                        >
                                                            {detail}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* CREDENTIAL INFORMATION */}

                                    {(item.credentialUrl ||
                                        item.credentialId) && (
                                        <div className={styles.credential}>
                                            {item.credentialId && (
                                                <span>
                                                    <strong>
                                                        Credential ID:
                                                    </strong>{" "}
                                                    {item.credentialId}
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

                                    {/* FOOTER */}

                                    <div className={styles.recordFooter}>
                                        <span>
                                            Record #{index + 1}
                                        </span>

                                        <span>
                                            Display Order:{" "}
                                            {item.displayOrder ?? 0}
                                        </span>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}

export default AdminQualifications;
