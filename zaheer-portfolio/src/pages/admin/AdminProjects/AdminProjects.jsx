
import { useEffect, useState } from "react";
import styles from "./AdminProjects.module.css";

import {
    getAdminProjects,
    createProject,
    updateProject,
    deleteProject,
} from "../../../services/projectService";

// =========================================
// DEFAULT PROJECTS
// =========================================

const defaultProjects = [
    {
        id: "default-vlx",
        isDefault: true,
        title: "VLX Billing",
        category: "Full Stack Application",
        description:
            "A business billing and management system featuring sales invoices, purchases, customers, suppliers, payments, reports and business operations.",
        technologies: [
            "Java",
            "Spring Boot",
            "React",
            "PostgreSQL",
            "JWT",
        ],
        icon: "Code",
        theme: "blue",
        github: "",
        demo: "",
        clickMeUrl: "",
        status: "In Progress",
        projectNumber: "01",
        displayOrder: 1,
        active: true,
        mainImageUrl:
            "https://placehold.co/900x600/172554/ffffff?text=VLX+Billing",
        subImage1Url:
            "https://placehold.co/900x600/1e3a8a/ffffff?text=Dashboard",
        subImage2Url:
            "https://placehold.co/900x600/1d4ed8/ffffff?text=Billing+System",
    },
    {
        id: "default-hadis",
        isDefault: true,
        title: "Hadis AI",
        category: "AI Powered Application",
        description:
            "A personal family assistant designed to manage family information, answer questions, support voice interactions and provide useful daily assistance.",
        technologies: [
            "Java",
            "Spring Boot",
            "Spring AI",
            "Gemini",
            "React Native",
        ],
        icon: "Brain",
        theme: "purple",
        github: "",
        demo: "",
        clickMeUrl: "",
        status: "In Progress",
        projectNumber: "02",
        displayOrder: 2,
        active: true,
        mainImageUrl:
            "https://placehold.co/900x600/312e81/ffffff?text=Hadis+AI",
        subImage1Url:
            "https://placehold.co/900x600/4338ca/ffffff?text=AI+Assistant",
        subImage2Url:
            "https://placehold.co/900x600/5b21b6/ffffff?text=Voice+Assistant",
    },
    {
        id: "default-chai-chew",
        isDefault: true,
        title: "Chai Chew Tea",
        category: "Full Stack Web Application",
        description:
            "A QR-based tea shop ordering platform with customer ordering, cart, order tracking, admin management and business analytics.",
        technologies: [
            "Java",
            "Spring Boot",
            "React",
            "PostgreSQL",
            "QR Ordering",
        ],
        icon: "Coffee",
        theme: "orange",
        github: "",
        demo: "",
        clickMeUrl: "",
        status: "In Progress",
        projectNumber: "03",
        displayOrder: 3,
        active: true,
        mainImageUrl:
            "https://placehold.co/900x600/78350f/ffffff?text=Chai+Chew",
        subImage1Url:
            "https://placehold.co/900x600/92400e/ffffff?text=Customer+Ordering",
        subImage2Url:
            "https://placehold.co/900x600/b45309/ffffff?text=Admin+Dashboard",
    },
];

// =========================================
// EMPTY FORM
// =========================================

const emptyForm = {
    title: "",
    category: "",
    description: "",
    technologies: "",
    icon: "",
    theme: "",
    github: "",
    demo: "",
    clickMeUrl: "",
    status: "In Progress",
    projectNumber: "",
    displayOrder: 0,
    active: true,
};

const imageFields = [
    {
        key: "mainImage",
        label: "Main Image",
        description: "Primary project image",
        urlKey: "mainImageUrl",
        required: true,
    },
    {
        key: "subImage1",
        label: "Sub Image 1",
        description: "First additional image",
        urlKey: "subImage1Url",
    },
    {
        key: "subImage2",
        label: "Sub Image 2",
        description: "Second additional image",
        urlKey: "subImage2Url",
    },
];

const initialImages = {
    mainImage: null,
    subImage1: null,
    subImage2: null,
};

const initialPreviews = {
    mainImage: "",
    subImage1: "",
    subImage2: "",
};

function AdminProjects() {
    const [projects, setProjects] = useState([]);
    const [form, setForm] = useState(emptyForm);

    const [editingId, setEditingId] = useState(null);
    const [editingDefault, setEditingDefault] = useState(false);

    const [selectedImages, setSelectedImages] = useState(initialImages);
    const [previews, setPreviews] = useState(initialPreviews);

    const [existingImages, setExistingImages] = useState({
        mainImageUrl: "",
        subImage1Url: "",
        subImage2Url: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [notice, setNotice] = useState("");

    const [showForm, setShowForm] = useState(false);

    // =========================================
    // LOAD PROJECTS
    // =========================================

    const loadProjects = async () => {
        try {
            setLoading(true);
            setError("");
            setNotice("");

            const data = await getAdminProjects();

            if (Array.isArray(data) && data.length > 0) {
                setProjects(
                    [...data].sort(
                        (a, b) =>
                            (a.displayOrder ?? 0) -
                            (b.displayOrder ?? 0)
                    )
                );
            } else {
                setProjects(defaultProjects);
                setNotice(
                    "Showing sample projects. Add projects to your database to replace these examples."
                );
            }
        } catch (err) {
            console.error("Failed to load projects:", err);

            setProjects(defaultProjects);

            setNotice(
                "The projects API is unavailable. Showing sample projects instead."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProjects();
    }, []);

    // =========================================
    // CLEANUP PREVIEW URLS
    // =========================================

    useEffect(() => {
        return () => {
            Object.values(previews).forEach((url) => {
                if (url?.startsWith("blob:")) {
                    URL.revokeObjectURL(url);
                }
            });
        };
    }, [previews]);

    // =========================================
    // FORM HANDLER
    // =========================================

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // =========================================
    // IMAGE HANDLER
    // =========================================

    const handleImageChange = (event, imageKey) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            event.target.value = "";
            return;
        }

        setError("");

        setSelectedImages((previous) => ({
            ...previous,
            [imageKey]: file,
        }));

        setPreviews((previous) => {
            if (previous[imageKey]?.startsWith("blob:")) {
                URL.revokeObjectURL(previous[imageKey]);
            }

            return {
                ...previous,
                [imageKey]: URL.createObjectURL(file),
            };
        });
    };

    // =========================================
    // RESET FORM
    // =========================================

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
        setEditingDefault(false);

        setSelectedImages(initialImages);
        setPreviews(initialPreviews);

        setExistingImages({
            mainImageUrl: "",
            subImage1Url: "",
            subImage2Url: "",
        });

        setError("");
        setSuccess("");
        setShowForm(false);
    };

    // =========================================
    // OPEN CREATE FORM
    // =========================================

    const openCreateForm = () => {
        resetForm();
        setShowForm(true);
    };

    // =========================================
    // OPEN EDIT FORM
    // =========================================

    const openEditForm = (project) => {
        setEditingId(project.id);
        setEditingDefault(Boolean(project.isDefault));

        setForm({
            title: project.title || "",
            category: project.category || "",
            description: project.description || "",
            technologies: Array.isArray(project.technologies)
                ? project.technologies.join(", ")
                : "",
            icon: project.icon || "",
            theme: project.theme || "",
            github: project.github || "",
            demo: project.demo || "",
            clickMeUrl: project.clickMeUrl || "",
            status: project.status || "",
            projectNumber: project.projectNumber || "",
            displayOrder: project.displayOrder ?? 0,
            active: project.active ?? true,
        });

        setExistingImages({
            mainImageUrl: project.mainImageUrl || "",
            subImage1Url: project.subImage1Url || "",
            subImage2Url: project.subImage2Url || "",
        });

        setSelectedImages(initialImages);
        setPreviews(initialPreviews);

        setError("");
        setSuccess("");
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // =========================================
    // BUILD PROJECT DATA
    // =========================================

    const getProjectData = () => ({
        ...form,
        displayOrder: Number(form.displayOrder) || 0,
        technologies: form.technologies
            .split(/,|\n/)
            .map((item) => item.trim())
            .filter(Boolean),
    });

    // =========================================
    // BUILD MULTIPART DATA
    // =========================================

    const buildFormData = () => {
        const formData = new FormData();

        formData.append(
            "project",
            new Blob(
                [JSON.stringify(getProjectData())],
                { type: "application/json" }
            )
        );

        Object.entries(selectedImages).forEach(([key, file]) => {
            if (file) {
                formData.append(key, file);
            }
        });

        return formData;
    };

    // =========================================
    // SAVE PROJECT
    // =========================================

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!form.title.trim()) {
            setError("Project title is required.");
            return;
        }

        if (
            !editingId &&
            !selectedImages.mainImage
        ) {
            setError("Please select a main project image.");
            return;
        }

        try {
            setSaving(true);

            // DEFAULT PROJECT: UPDATE LOCAL FALLBACK
            if (editingDefault) {
                const updatedProject = {
                    ...getProjectData(),
                    id: editingId,
                    isDefault: true,
                    mainImageUrl:
                        previews.mainImage ||
                        existingImages.mainImageUrl,
                    subImage1Url:
                        previews.subImage1 ||
                        existingImages.subImage1Url,
                    subImage2Url:
                        previews.subImage2 ||
                        existingImages.subImage2Url,
                };

                setProjects((previous) =>
                    previous
                        .map((project) =>
                            project.id === editingId
                                ? updatedProject
                                : project
                        )
                        .sort(
                            (a, b) =>
                                (a.displayOrder ?? 0) -
                                (b.displayOrder ?? 0)
                        )
                );

                setSuccess(
                    "Sample project updated for this session. Save it to the database by creating a real project."
                );

                resetForm();
                return;
            }

            const formData = buildFormData();

            if (editingId) {
                await updateProject(editingId, formData);
                setSuccess("Project updated successfully.");
            } else {
                await createProject(formData);
                setSuccess("Project created successfully.");
            }

            resetForm();
            await loadProjects();
            setSuccess(
                editingId
                    ? "Project updated successfully."
                    : "Project saved successfully."
            );
        } catch (err) {
            console.error("Failed to save project:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save project. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // =========================================
    // DELETE PROJECT
    // =========================================

    const handleDelete = async (project) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${project.title}"?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            if (project.isDefault) {
                setProjects((previous) =>
                    previous.filter(
                        (item) => item.id !== project.id
                    )
                );

                setSuccess(
                    "Sample project hidden for this session."
                );

                if (editingId === project.id) {
                    resetForm();
                }

                return;
            }

            await deleteProject(project.id);

            setProjects((previous) =>
                previous.filter(
                    (item) => item.id !== project.id
                )
            );

            setSuccess("Project deleted successfully.");

            if (editingId === project.id) {
                resetForm();
            }
        } catch (err) {
            console.error("Failed to delete project:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete project."
            );
        }
    };

    // =========================================
    // RENDER IMAGE FIELD
    // =========================================

    const renderImageField = (image) => {
        const preview = previews[image.key];
        const existingUrl = existingImages[image.urlKey];
        const imageUrl = preview || existingUrl;

        return (
            <div className={styles.imageField} key={image.key}>
                <div className={styles.imageFieldHeader}>
                    <div>
                        <h4>{image.label}</h4>
                        <p>{image.description}</p>
                    </div>

                    {image.required && (
                        <span className={styles.required}>
                            Required
                        </span>
                    )}
                </div>

                <label className={styles.imageUpload}>
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={image.label}
                            className={styles.imagePreview}
                        />
                    ) : (
                        <div className={styles.uploadPlaceholder}>
                            <span className={styles.uploadIcon}>＋</span>
                            <strong>Choose image</strong>
                            <span>PNG, JPG, WEBP · Max 5 MB</span>
                        </div>
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(event) =>
                            handleImageChange(event, image.key)
                        }
                    />
                </label>

                {imageUrl && (
                    <span className={styles.imageHint}>
                        {preview
                            ? "New image selected"
                            : "Current image — choose another to replace"}
                    </span>
                )}
            </div>
        );
    };

    // =========================================
    // LOADING
    // =========================================

    if (loading) {
        return (
            <div className={styles.page}>
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    Loading projects...
                </div>
            </div>
        );
    }

    // =========================================
    // MAIN UI
    // =========================================

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>
                        PORTFOLIO MANAGEMENT
                    </span>

                    <h1>Projects</h1>

                    <p>
                        Manage your portfolio projects, images and links.
                    </p>
                </div>

                {!showForm && (
                    <button
                        type="button"
                        className={styles.primaryButton}
                        onClick={openCreateForm}
                    >
                        <span>＋</span> Add Project
                    </button>
                )}
            </div>

            {notice && (
                <div className={styles.noticeMessage}>
                    <span>ⓘ</span>
                    {notice}
                </div>
            )}

            {error && (
                <div className={styles.errorMessage}>
                    <span>{error}</span>

                    <button
                        type="button"
                        onClick={() => setError("")}
                    >
                        ×
                    </button>
                </div>
            )}

            {success && (
                <div className={styles.successMessage}>
                    <span>{success}</span>

                    <button
                        type="button"
                        onClick={() => setSuccess("")}
                    >
                        ×
                    </button>
                </div>
            )}

            {/* PROJECT FORM */}

            {showForm && (
                <section className={styles.formSection}>
                    <div className={styles.formHeader}>
                        <div>
                            <span className={styles.eyebrow}>
                                {editingId ? "EDIT PROJECT" : "NEW PROJECT"}
                            </span>

                            <h2>
                                {editingId
                                    ? "Update Project"
                                    : "Create Project"}
                            </h2>
                        </div>

                        <button
                            type="button"
                            className={styles.closeButton}
                            onClick={resetForm}
                        >
                            ×
                        </button>
                    </div>

                    {editingDefault && (
                        <div className={styles.noticeMessage}>
                            This is a sample project. Changes are temporary
                            and will not be saved to PostgreSQL.
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* BASIC INFORMATION */}

                        <div className={styles.formGroup}>
                            <h3>Basic Information</h3>

                            <div className={styles.formGrid}>
                                <div className={styles.field}>
                                    <label>Project Title *</label>

                                    <input
                                        name="title"
                                        value={form.title}
                                        onChange={handleChange}
                                        placeholder="e.g. VLX Billing"
                                        required
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Category</label>

                                    <input
                                        name="category"
                                        value={form.category}
                                        onChange={handleChange}
                                        placeholder="Full Stack Application"
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Project Number</label>

                                    <input
                                        name="projectNumber"
                                        value={form.projectNumber}
                                        onChange={handleChange}
                                        placeholder="01"
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Status</label>

                                    <input
                                        name="status"
                                        value={form.status}
                                        onChange={handleChange}
                                        placeholder="Completed / In Progress"
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Icon</label>

                                    <input
                                        name="icon"
                                        value={form.icon}
                                        onChange={handleChange}
                                        placeholder="Code / Laptop / Briefcase"
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Theme</label>

                                    <input
                                        name="theme"
                                        value={form.theme}
                                        onChange={handleChange}
                                        placeholder="blue / purple / dark"
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Display Order</label>

                                    <input
                                        type="number"
                                        name="displayOrder"
                                        value={form.displayOrder}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className={styles.field}>
                                <label>Description</label>

                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Describe what this project does..."
                                    rows={4}
                                />
                            </div>

                            <div className={styles.field}>
                                <label>Technologies</label>

                                <textarea
                                    name="technologies"
                                    value={form.technologies}
                                    onChange={handleChange}
                                    placeholder="Java, Spring Boot, React, PostgreSQL"
                                    rows={3}
                                />

                                <small>
                                    Separate technologies using commas or new lines.
                                </small>
                            </div>
                        </div>

                        {/* IMAGES */}

                        <div className={styles.formGroup}>
                            <h3>Project Images</h3>

                            <p className={styles.sectionDescription}>
                                Upload up to three images. Main image is required
                                when creating a database project. Existing images
                                remain unchanged unless replaced.
                            </p>

                            <div className={styles.imageGrid}>
                                {imageFields.map(renderImageField)}
                            </div>
                        </div>

                        {/* LINKS */}

                        <div className={styles.formGroup}>
                            <h3>Project Links</h3>

                            <div className={styles.formGrid}>
                                <div className={styles.field}>
                                    <label>GitHub URL</label>

                                    <input
                                        type="url"
                                        name="github"
                                        value={form.github}
                                        onChange={handleChange}
                                        placeholder="https://github.com/..."
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label>Live Demo URL</label>

                                    <input
                                        type="url"
                                        name="demo"
                                        value={form.demo}
                                        onChange={handleChange}
                                        placeholder="https://..."
                                    />
                                </div>

                                <div className={styles.fieldFull}>
                                    <label>Click Me URL</label>

                                    <input
                                        type="url"
                                        name="clickMeUrl"
                                        value={form.clickMeUrl}
                                        onChange={handleChange}
                                        placeholder="https://..."
                                    />

                                    <small>
                                        Destination opened when the project card
                                        or Click Me link is selected.
                                    </small>
                                </div>
                            </div>
                        </div>

                        {/* ACTIVE STATUS */}

                        <div className={styles.visibilityRow}>
                            <div>
                                <strong>Active Project</strong>

                                <p>
                                    Active projects are displayed on the public portfolio.
                                </p>
                            </div>

                            <label className={styles.switch}>
                                <input
                                    type="checkbox"
                                    name="active"
                                    checked={form.active}
                                    onChange={handleChange}
                                />

                                <span className={styles.slider}></span>
                            </label>
                        </div>

                        {/* ACTIONS */}

                        <div className={styles.formActions}>
                            <button
                                type="button"
                                className={styles.secondaryButton}
                                onClick={resetForm}
                                disabled={saving}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className={styles.primaryButton}
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId
                                        ? "Update Project"
                                        : "Create Project"}
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {/* PROJECT LIST */}

            <section className={styles.projectsSection}>
                <div className={styles.listHeader}>
                    <div>
                        <h2>All Projects</h2>

                        <p>
                            {projects.length} project
                            {projects.length !== 1 ? "s" : ""} in your portfolio
                        </p>
                    </div>
                </div>

                {projects.length === 0 ? (
                    <div className={styles.emptyState}>
                        <div className={styles.emptyIcon}>▧</div>

                        <h3>No projects available</h3>

                        <p>
                            Add your first project to your portfolio.
                        </p>

                        <button
                            type="button"
                            className={styles.primaryButton}
                            onClick={openCreateForm}
                        >
                            ＋ Add Your First Project
                        </button>
                    </div>
                ) : (
                    <div className={styles.projectGrid}>
                        {projects.map((project) => {
                            const imageCount = [
                                project.mainImageUrl,
                                project.subImage1Url,
                                project.subImage2Url,
                            ].filter(Boolean).length;

                            return (
                                <article
                                    className={styles.projectCard}
                                    key={project.id}
                                >
                                    <div className={styles.cardImageWrapper}>
                                        {project.mainImageUrl ? (
                                            <img
                                                src={project.mainImageUrl}
                                                alt={project.title}
                                                className={styles.cardImage}
                                            />
                                        ) : (
                                            <div className={styles.noImage}>
                                                No image available
                                            </div>
                                        )}

                                        <span
                                            className={
                                                project.active
                                                    ? styles.activeBadge
                                                    : styles.inactiveBadge
                                            }
                                        >
                                            {project.active ? "Active" : "Inactive"}
                                        </span>

                                        {project.isDefault && (
                                            <span className={styles.sampleBadge}>
                                                SAMPLE
                                            </span>
                                        )}
                                    </div>

                                    <div className={styles.cardContent}>
                                        <div className={styles.cardMeta}>
                                            <span>
                                                {project.category || "Uncategorized"}
                                            </span>

                                            {project.projectNumber && (
                                                <span>
                                                    #{project.projectNumber}
                                                </span>
                                            )}
                                        </div>

                                        <h3>{project.title}</h3>

                                        <p className={styles.cardDescription}>
                                            {project.description ||
                                                "No description added."}
                                        </p>

                                        <div className={styles.technologyList}>
                                            {(project.technologies || [])
                                                .slice(0, 5)
                                                .map((technology, index) => (
                                                    <span
                                                        key={`${technology}-${index}`}
                                                    >
                                                        {technology}
                                                    </span>
                                                ))}
                                        </div>

                                        <div className={styles.imageCount}>
                                            <span>
                                                Images: {imageCount} / 3
                                            </span>

                                            <span>
                                                Order: {project.displayOrder ?? 0}
                                            </span>
                                        </div>

                                        <div className={styles.cardLinks}>
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    GitHub ↗
                                                </a>
                                            )}

                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    Live Demo ↗
                                                </a>
                                            )}
                                        </div>

                                        <div className={styles.cardActions}>
                                            <button
                                                type="button"
                                                className={styles.editButton}
                                                onClick={() =>
                                                    openEditForm(project)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className={styles.deleteButton}
                                                onClick={() =>
                                                    handleDelete(project)
                                                }
                                            >
                                                Delete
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
    );
}

export default AdminProjects;
