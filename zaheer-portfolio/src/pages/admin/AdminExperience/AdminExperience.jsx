
import { useCallback, useEffect, useState } from "react";
import styles from "./AdminExperience.module.css";

import {
    getAdminExperiences,
    createExperience,
    updateExperience,
    deleteExperience,
} from "../../../services/experienceService";

// =========================================
// CONSTANTS
// =========================================

const MONTHS = [
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
];

const currentYear = new Date().getFullYear();

const YEARS = Array.from(
    { length: currentYear - 1989 + 2 },
    (_, index) => String(currentYear + 1 - index)
);

// =========================================
// DEFAULT EXPERIENCE DATA
// =========================================

const defaultExperiences = [
    {
        id: "default-experience-1",
        role: "Data Analyst",
        company: "Chennai Gold Private Limited",
        location: "India",
        employmentType: "Full Time",
        startDate: "",
        endDate: null,
        current: false,
        period: "Date not specified",
        duration: "",
        status: "Completed",
        description:
            "Worked with business data to generate reports, analyze information, and support business operations through data visualization and reporting.",
        responsibilities: [
            "Worked with business and sales data to identify useful insights.",
            "Created and maintained reports using Power BI.",
            "Used Microsoft Excel for data analysis and reporting.",
            "Organized business information to support operational decisions.",
        ],
        technologies: [
            "Power BI",
            "Microsoft Excel",
            "Data Analysis",
            "Data Visualization",
        ],
        displayOrder: 1,
        active: true,
    },
];

// =========================================
// INITIAL FORM
// =========================================

const initialForm = {
    role: "",
    company: "",
    location: "",
    employmentType: "Full Time",

    startMonth: "",
    startYear: "",
    endMonth: "",
    endYear: "",
    current: false,

    description: "",
    responsibilities: "",
    technologies: "",
    displayOrder: 0,
    active: true,
};

// =========================================
// HELPERS
// =========================================

const splitLines = (value) =>
    value
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

const getYearMonthParts = (value) => {
    if (!value) {
        return { month: "", year: "" };
    }

    const [year, month] = value.split("-");

    return {
        month: month || "",
        year: year || "",
    };
};

const buildYearMonth = (year, month) => {
    if (!year || !month) return null;

    return `${year}-${month}`;
};

const getPeriod = (experience) => {
    if (experience.period) return experience.period;

    if (!experience.startDate) return "Date not specified";

    return `${experience.startDate} - ${
        experience.current
            ? "Present"
            : experience.endDate || ""
    }`;
};

// =========================================
// COMPONENT
// =========================================

function AdminExperience() {
    const [experiences, setExperiences] = useState([]);
    const [form, setForm] = useState(initialForm);

    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // =========================================
    // LOAD EXPERIENCE DATA
    // =========================================

    const loadExperiences = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getAdminExperiences();

            const data = Array.isArray(response)
                ? response
                : response?.data || response?.experiences || [];

            if (Array.isArray(data) && data.length > 0) {
                setExperiences(
                    [...data].sort(
                        (a, b) =>
                            (a.displayOrder ?? 0) -
                            (b.displayOrder ?? 0)
                    )
                );
            } else {
                setExperiences(defaultExperiences);
            }
        } catch (err) {
            console.error("Failed to load experiences:", err);

            setExperiences(defaultExperiences);

            setError(
                "Unable to connect to the server. Showing default experience data."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadExperiences();
    }, [loadExperiences]);

    // =========================================
    // FORM HANDLERS
    // =========================================

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const openCreateForm = () => {
        setEditingId(null);

        setForm({
            ...initialForm,
            displayOrder: experiences.length + 1,
        });

        setShowForm(true);
        setError("");
        setSuccess("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const openEditForm = (experience) => {
        if (String(experience.id).startsWith("default-")) {
            setError(
                "Default experience data cannot be edited. Add it to the database first."
            );
            return;
        }

        const start = getYearMonthParts(experience.startDate);
        const end = getYearMonthParts(experience.endDate);

        setEditingId(experience.id);

        setForm({
            role: experience.role || "",
            company: experience.company || "",
            location: experience.location || "",
            employmentType: experience.employmentType || "Full Time",

            startMonth: start.month,
            startYear: start.year,
            endMonth: end.month,
            endYear: end.year,
            current: Boolean(experience.current),

            description: experience.description || "",
            responsibilities: (
                experience.responsibilities || []
            ).join("\n"),
            technologies: (
                experience.technologies || []
            ).join("\n"),
            displayOrder: experience.displayOrder ?? 0,
            active: experience.active ?? true,
        });

        setShowForm(true);
        setError("");
        setSuccess("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingId(null);
        setForm(initialForm);
        setError("");
    };

    // =========================================
    // CREATE / UPDATE
    // =========================================

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!form.role.trim() || !form.company.trim()) {
            setError("Role and company are required.");
            return;
        }

        if (!form.startMonth || !form.startYear) {
            setError("Please select your employment start month and year.");
            return;
        }

        if (!form.current && (!form.endMonth || !form.endYear)) {
            setError("Please select your employment end month and year.");
            return;
        }

        const startDate = buildYearMonth(
            form.startYear,
            form.startMonth
        );

        const endDate = form.current
            ? null
            : buildYearMonth(form.endYear, form.endMonth);

        if (endDate && endDate < startDate) {
            setError("End date cannot be before the start date.");
            return;
        }

        const payload = {
            role: form.role.trim(),
            company: form.company.trim(),
            location: form.location.trim(),
            employmentType: form.employmentType,

            startDate,
            endDate,
            current: form.current,

            status: form.current ? "CURRENT" : "COMPLETED",

            description: form.description.trim(),
            responsibilities: splitLines(form.responsibilities),
            technologies: splitLines(form.technologies),
            displayOrder: Number(form.displayOrder) || 0,
            active: form.active,
        };

        try {
            setSaving(true);

            if (editingId !== null) {
                await updateExperience(editingId, payload);
                setSuccess("Work experience updated successfully.");
            } else {
                await createExperience(payload);
                setSuccess("Work experience added successfully.");
            }

            setShowForm(false);
            setEditingId(null);
            setForm(initialForm);

            await loadExperiences();
        } catch (err) {
            console.error("Failed to save experience:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save work experience. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // =========================================
    // DELETE
    // =========================================

    const handleDelete = async (experience) => {
        if (String(experience.id).startsWith("default-")) {
            setError(
                "Default experience data cannot be deleted because it is not stored in the database."
            );
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete "${experience.role}" at "${experience.company}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(experience.id);
            setError("");
            setSuccess("");

            await deleteExperience(experience.id);

            setSuccess("Work experience deleted successfully.");

            if (editingId === experience.id) {
                closeForm();
            }

            await loadExperiences();
        } catch (err) {
            console.error("Failed to delete experience:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete work experience."
            );
        } finally {
            setDeletingId(null);
        }
    };

    // =========================================
    // ACTIVATE / DEACTIVATE
    // =========================================

    const handleToggleActive = async (experience) => {
        if (String(experience.id).startsWith("default-")) {
            setError(
                "Default experience data cannot be changed. Add it to the database first."
            );
            return;
        }

        const payload = {
            role: experience.role || "",
            company: experience.company || "",
            location: experience.location || "",
            employmentType: experience.employmentType || "Full Time",

            startDate: experience.startDate,
            endDate: experience.endDate || null,
            current: Boolean(experience.current),

            status: experience.status || (
                experience.current ? "CURRENT" : "COMPLETED"
            ),

            description: experience.description || "",
            responsibilities: experience.responsibilities || [],
            technologies: experience.technologies || [],
            displayOrder: experience.displayOrder ?? 0,
            active: !experience.active,
        };

        try {
            setError("");
            setSuccess("");

            await updateExperience(experience.id, payload);

            setSuccess(
                payload.active
                    ? "Experience activated successfully."
                    : "Experience deactivated successfully."
            );

            await loadExperiences();
        } catch (err) {
            console.error("Failed to update experience status:", err);

            setError(
                err.response?.data?.message ||
                "Unable to update experience status."
            );
        }
    };

    // =========================================
    // STATISTICS
    // =========================================

    const activeCount = experiences.filter(
        (item) => item.active
    ).length;

    const inactiveCount = experiences.length - activeCount;

    // =========================================
    // RENDER
    // =========================================

    return (
        <main className={styles.page}>
            <div className={styles.container}>

                {/* PAGE HEADER */}

                <header className={styles.pageHeader}>
                    <div>
                        <span className={styles.eyebrow}>
                            PORTFOLIO MANAGEMENT
                        </span>

                        <h1 className={styles.pageTitle}>
                            Work Experience
                        </h1>

                        <p className={styles.pageDescription}>
                            Manage your professional experience,
                            responsibilities, and technologies.
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.addButton}
                        onClick={openCreateForm}
                    >
                        <span>+</span>
                        Add Experience
                    </button>
                </header>

                {/* ALERTS */}

                {error && (
                    <div className={styles.errorAlert} role="alert">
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
                    <div className={styles.successAlert} role="status">
                        <span>✓</span>
                        {success}

                        <button
                            type="button"
                            onClick={() => setSuccess("")}
                            aria-label="Close success message"
                        >
                            ×
                        </button>
                    </div>
                )}

                {/* STATISTICS */}

                <section className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            TOTAL EXPERIENCES
                        </span>
                        <strong>{experiences.length}</strong>
                        <span className={styles.statDescription}>
                            All records
                        </span>
                    </div>

                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            ACTIVE
                        </span>
                        <strong>{activeCount}</strong>
                        <span className={styles.statDescription}>
                            Visible on portfolio
                        </span>
                    </div>

                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            INACTIVE
                        </span>
                        <strong>{inactiveCount}</strong>
                        <span className={styles.statDescription}>
                            Hidden from portfolio
                        </span>
                    </div>
                </section>

                {/* CREATE / EDIT FORM */}

                {showForm && (
                    <section className={styles.formCard}>
                        <div className={styles.formHeader}>
                            <div>
                                <span className={styles.formEyebrow}>
                                    EXPERIENCE DETAILS
                                </span>

                                <h2>
                                    {editingId !== null
                                        ? "Edit Experience"
                                        : "Add New Experience"}
                                </h2>

                                <p>
                                    Enter your professional work details below.
                                </p>
                            </div>

                            <button
                                type="button"
                                className={styles.closeButton}
                                onClick={closeForm}
                                aria-label="Close form"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className={styles.formGrid}>

                                {/* ROLE */}

                                <div className={styles.field}>
                                    <label htmlFor="role">
                                        Job Role <span>*</span>
                                    </label>

                                    <input
                                        id="role"
                                        name="role"
                                        value={form.role}
                                        onChange={handleChange}
                                        placeholder="e.g. Data Analyst"
                                        required
                                    />
                                </div>

                                {/* COMPANY */}

                                <div className={styles.field}>
                                    <label htmlFor="company">
                                        Company Name <span>*</span>
                                    </label>

                                    <input
                                        id="company"
                                        name="company"
                                        value={form.company}
                                        onChange={handleChange}
                                        placeholder="e.g. Chennai Gold Private Limited"
                                        required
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
                                        placeholder="e.g. Chennai, India"
                                    />
                                </div>

                                {/* EMPLOYMENT TYPE */}

                                <div className={styles.field}>
                                    <label htmlFor="employmentType">
                                        Employment Type
                                    </label>

                                    <select
                                        id="employmentType"
                                        name="employmentType"
                                        value={form.employmentType}
                                        onChange={handleChange}
                                    >
                                        <option value="Full Time">Full Time</option>
                                        <option value="Part Time">Part Time</option>
                                        <option value="Internship">Internship</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Freelance">Freelance</option>
                                        <option value="Remote">Remote</option>
                                    </select>
                                </div>

                                {/* START DATE */}

                                <div className={styles.field}>
                                    <label>
                                        Start Month <span>*</span>
                                    </label>

                                    <select
                                        name="startMonth"
                                        value={form.startMonth}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select month</option>

                                        {MONTHS.map((month) => (
                                            <option
                                                key={month.value}
                                                value={month.value}
                                            >
                                                {month.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className={styles.field}>
                                    <label>
                                        Start Year <span>*</span>
                                    </label>

                                    <select
                                        name="startYear"
                                        value={form.startYear}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select year</option>

                                        {YEARS.map((year) => (
                                            <option key={year} value={year}>
                                                {year}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* CURRENT EMPLOYMENT */}

                                <div className={`${styles.field} ${styles.fullWidth}`}>
                                    <label className={styles.checkboxField}>
                                        <input
                                            type="checkbox"
                                            name="current"
                                            checked={form.current}
                                            onChange={handleChange}
                                        />

                                        <span>
                                            I currently work here
                                        </span>
                                    </label>
                                </div>

                                {/* END DATE */}

                                {!form.current && (
                                    <>
                                        <div className={styles.field}>
                                            <label>
                                                End Month <span>*</span>
                                            </label>

                                            <select
                                                name="endMonth"
                                                value={form.endMonth}
                                                onChange={handleChange}
                                                required={!form.current}
                                            >
                                                <option value="">Select month</option>

                                                {MONTHS.map((month) => (
                                                    <option
                                                        key={month.value}
                                                        value={month.value}
                                                    >
                                                        {month.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className={styles.field}>
                                            <label>
                                                End Year <span>*</span>
                                            </label>

                                            <select
                                                name="endYear"
                                                value={form.endYear}
                                                onChange={handleChange}
                                                required={!form.current}
                                            >
                                                <option value="">Select year</option>

                                                {YEARS.map((year) => (
                                                    <option key={year} value={year}>
                                                        {year}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </>
                                )}

                                {/* DATE PREVIEW */}

                                <div className={`${styles.field} ${styles.fullWidth}`}>
                                    <small>
                                        {form.startMonth && form.startYear
                                            ? `Employment starts: ${
                                                MONTHS.find(
                                                    (m) => m.value === form.startMonth
                                                )?.label
                                            } ${form.startYear}`
                                            : "Select your employment start date."}
                                        {form.current
                                            ? " — Present"
                                            : form.endMonth && form.endYear
                                                ? ` — ${
                                                    MONTHS.find(
                                                        (m) => m.value === form.endMonth
                                                    )?.label
                                                } ${form.endYear}`
                                                : ""}
                                    </small>

                                    <small>
                                        Duration and employment period will be calculated automatically.
                                    </small>
                                </div>

                                {/* DESCRIPTION */}

                                <div className={`${styles.field} ${styles.fullWidth}`}>
                                    <label htmlFor="description">
                                        Overview / Description
                                    </label>

                                    <textarea
                                        id="description"
                                        name="description"
                                        value={form.description}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="Describe your professional experience..."
                                    />
                                </div>

                                {/* RESPONSIBILITIES */}

                                <div className={`${styles.field} ${styles.fullWidth}`}>
                                    <label htmlFor="responsibilities">
                                        Key Responsibilities
                                    </label>

                                    <textarea
                                        id="responsibilities"
                                        name="responsibilities"
                                        value={form.responsibilities}
                                        onChange={handleChange}
                                        rows="6"
                                        placeholder={"Enter one responsibility per line:\nDeveloped Power BI dashboards.\nAnalyzed business data.\nPrepared reports."}
                                    />

                                    <small>
                                        Enter each responsibility on a new line.
                                    </small>
                                </div>

                                {/* TECHNOLOGIES */}

                                <div className={`${styles.field} ${styles.fullWidth}`}>
                                    <label htmlFor="technologies">
                                        Tools & Technologies
                                    </label>

                                    <textarea
                                        id="technologies"
                                        name="technologies"
                                        value={form.technologies}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder={"Enter one technology per line:\nPower BI\nMicrosoft Excel\nData Analysis"}
                                    />

                                    <small>
                                        Enter each tool or technology on a new line.
                                    </small>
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

                                {/* VISIBILITY */}

                                <div className={styles.field}>
                                    <label>Portfolio Visibility</label>

                                    <label className={styles.checkboxField}>
                                        <input
                                            type="checkbox"
                                            name="active"
                                            checked={form.active}
                                            onChange={handleChange}
                                        />

                                        <span>
                                            Show this experience on portfolio
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* FORM ACTIONS */}

                            <div className={styles.formActions}>
                                <button
                                    type="button"
                                    className={styles.cancelButton}
                                    onClick={closeForm}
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
                                            ? "Update Experience"
                                            : "Save Experience"}
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                {/* EXPERIENCE LIST */}

                <section className={styles.recordsSection}>
                    <div className={styles.recordsHeader}>
                        <div>
                            <h2>Experience Records</h2>
                            <p>
                                Manage the experiences displayed on your portfolio.
                            </p>
                        </div>

                        <button
                            type="button"
                            className={styles.refreshButton}
                            onClick={loadExperiences}
                            disabled={loading}
                        >
                            ↻ Refresh
                        </button>
                    </div>

                    {loading ? (
                        <div className={styles.loadingState}>
                            <span className={styles.spinner} />
                            <p>Loading experiences...</p>
                        </div>
                    ) : experiences.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>WORK</div>

                            <h3>No Work Experience Added</h3>

                            <p>
                                Add your first professional experience
                                to display it on your portfolio.
                            </p>

                            <button
                                type="button"
                                className={styles.addButton}
                                onClick={openCreateForm}
                            >
                                + Add Experience
                            </button>
                        </div>
                    ) : (
                        <div className={styles.recordList}>
                            {experiences.map((experience, index) => {
                                const isDefault = String(
                                    experience.id
                                ).startsWith("default-");

                                return (
                                    <article
                                        className={styles.recordCard}
                                        key={experience.id}
                                    >
                                        <div className={styles.recordTop}>
                                            <div className={styles.recordNumber}>
                                                {String(index + 1).padStart(2, "0")}
                                            </div>

                                            <div className={styles.recordMain}>
                                                <div className={styles.recordTitleRow}>
                                                    <h3>{experience.role}</h3>

                                                    <span
                                                        className={
                                                            experience.active
                                                                ? styles.activeBadge
                                                                : styles.inactiveBadge
                                                        }
                                                    >
                                                        {experience.active
                                                            ? "Active"
                                                            : "Inactive"}
                                                    </span>
                                                </div>

                                                <p className={styles.recordCompany}>
                                                    {experience.company}
                                                </p>

                                                <div className={styles.recordMeta}>
                                                    <span>
                                                        {experience.employmentType || "Employment type not specified"}
                                                    </span>

                                                    <span>
                                                        {getPeriod(experience)}
                                                    </span>

                                                    {experience.duration && (
                                                        <span>
                                                            {experience.duration}
                                                        </span>
                                                    )}

                                                    {experience.location && (
                                                        <span>
                                                            {experience.location}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {isDefault && (
                                            <p className={styles.recordDescription}>
                                                Default preview data — not saved in the database.
                                            </p>
                                        )}

                                        {experience.description && (
                                            <p className={styles.recordDescription}>
                                                {experience.description}
                                            </p>
                                        )}

                                        <div className={styles.recordDetails}>
                                            <div>
                                                <strong>Responsibilities</strong>
                                                <span>
                                                    {experience.responsibilities?.length || 0} items
                                                </span>
                                            </div>

                                            <div>
                                                <strong>Technologies</strong>
                                                <span>
                                                    {experience.technologies?.length || 0} items
                                                </span>
                                            </div>

                                            <div>
                                                <strong>Status</strong>
                                                <span>
                                                    {experience.current
                                                        ? "Currently Working"
                                                        : experience.status || "Completed"}
                                                </span>
                                            </div>

                                            <div>
                                                <strong>Display Order</strong>
                                                <span>
                                                    {experience.displayOrder ?? 0}
                                                </span>
                                            </div>
                                        </div>

                                        {experience.responsibilities?.length > 0 && (
                                            <ul className={styles.responsibilityList}>
                                                {experience.responsibilities.map((item, i) => (
                                                    <li key={`${item}-${i}`}>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {experience.technologies?.length > 0 && (
                                            <div className={styles.technologyTags}>
                                                {experience.technologies.map((tech, i) => (
                                                    <span key={`${tech}-${i}`}>
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        <div className={styles.recordFooter}>
                                            <span className={styles.recordId}>
                                                {isDefault
                                                    ? "DEFAULT DATA"
                                                    : `ID: ${experience.id}`}
                                            </span>

                                            <div className={styles.recordActions}>
                                                <button
                                                    type="button"
                                                    className={styles.visibilityButton}
                                                    onClick={() =>
                                                        handleToggleActive(experience)
                                                    }
                                                    disabled={isDefault}
                                                >
                                                    {experience.active
                                                        ? "Deactivate"
                                                        : "Activate"}
                                                </button>

                                                <button
                                                    type="button"
                                                    className={styles.editButton}
                                                    onClick={() =>
                                                        openEditForm(experience)
                                                    }
                                                    disabled={isDefault}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    className={styles.deleteButton}
                                                    onClick={() =>
                                                        handleDelete(experience)
                                                    }
                                                    disabled={
                                                        isDefault ||
                                                        deletingId === experience.id
                                                    }
                                                >
                                                    {deletingId === experience.id
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default AdminExperience;
