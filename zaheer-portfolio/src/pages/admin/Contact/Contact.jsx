
import { useCallback, useEffect, useState } from "react";
import styles from "./Contact.module.css";

import {
    getAdminContactDetails,
    saveContactDetails,
} from "../../../services/contactService";

// ============================================
// INITIAL FORM
// ============================================

const initialForm = {
    email: "",
    phone: "",
    whatsapp: "",
    location: "",
    githubUrl: "",
    linkedinUrl: "",
    professionalFocus: "",
    openToOpportunities: true,
};

// ============================================
// MAIN COMPONENT
// ============================================

function AdminContact() {
    const [formData, setFormData] = useState(initialForm);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [contactExists, setContactExists] = useState(false);

    // ========================================
    // LOAD CONTACT DETAILS
    // ========================================

    const loadContactDetails = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getAdminContactDetails();

            if (response && response.id) {
                setContactExists(true);

                setFormData({
                    email: response.email || "",
                    phone: response.phone || "",
                    whatsapp: response.whatsapp || "",
                    location: response.location || "",
                    githubUrl: response.githubUrl || "",
                    linkedinUrl: response.linkedinUrl || "",
                    professionalFocus: response.professionalFocus || "",
                    openToOpportunities:
                        response.openToOpportunities ?? true,
                });
            } else {
                setContactExists(false);
                setFormData(initialForm);
            }
        } catch (err) {
            console.error("Failed to load contact details:", err);

            setError(
                err.response?.data?.message ||
                "Failed to load contact details. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadContactDetails();
    }, [loadContactDetails]);

    // ========================================
    // HANDLE INPUT CHANGE
    // ========================================

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));

        setError("");
        setSuccess("");
    };

    // ========================================
    // VALIDATE URL
    // ========================================

    const isValidUrl = (value) => {
        if (!value.trim()) return true;

        try {
            const url = new URL(value);

            return (
                url.protocol === "http:" ||
                url.protocol === "https:"
            );
        } catch {
            return false;
        }
    };

    // ========================================
    // VALIDATE PHONE
    // ========================================

    const isValidPhone = (value) => {
        if (!value.trim()) return true;

        return /^\+?[0-9\s\-()]{7,20}$/.test(value.trim());
    };

    // ========================================
    // HANDLE FORM SUBMISSION
    // ========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            formData.email.trim() &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
        ) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!isValidPhone(formData.phone)) {
            setError("Please enter a valid phone number.");
            return;
        }

        if (!isValidPhone(formData.whatsapp)) {
            setError("Please enter a valid WhatsApp number.");
            return;
        }

        if (!isValidUrl(formData.githubUrl)) {
            setError("Please enter a valid GitHub URL.");
            return;
        }

        if (!isValidUrl(formData.linkedinUrl)) {
            setError("Please enter a valid LinkedIn URL.");
            return;
        }

        const payload = {
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            whatsapp: formData.whatsapp.trim(),
            location: formData.location.trim(),
            githubUrl: formData.githubUrl.trim(),
            linkedinUrl: formData.linkedinUrl.trim(),
            professionalFocus: formData.professionalFocus.trim(),
            openToOpportunities: formData.openToOpportunities,
        };

        try {
            setSaving(true);

            const response = await saveContactDetails(payload);

            if (response && response.id) {
                setContactExists(true);
            }

            setSuccess("Contact details saved successfully.");

            if (response) {
                setFormData({
                    email: response.email || "",
                    phone: response.phone || "",
                    whatsapp: response.whatsapp || "",
                    location: response.location || "",
                    githubUrl: response.githubUrl || "",
                    linkedinUrl: response.linkedinUrl || "",
                    professionalFocus: response.professionalFocus || "",
                    openToOpportunities:
                        response.openToOpportunities ?? true,
                });
            }
        } catch (err) {
            console.error("Failed to save contact details:", err);

            setError(
                err.response?.data?.message ||
                "Failed to save contact details. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // ========================================
    // RESET FORM
    // ========================================

    const handleReset = () => {
        if (!window.confirm("Reset all unsaved changes?")) {
            return;
        }

        loadContactDetails();
        setSuccess("");
    };

    // ========================================
    // COUNT COMPLETED DETAILS
    // ========================================

    const completedFields = [
        formData.email,
        formData.phone,
        formData.whatsapp,
        formData.location,
        formData.githubUrl,
        formData.linkedinUrl,
        formData.professionalFocus,
    ].filter((value) => value.trim() !== "").length;

    // ========================================
    // LOADING STATE
    // ========================================

    if (loading) {
        return (
            <div className={styles.page}>
                <div className={styles.loadingState}>
                    <span className={styles.spinner} />
                    <p>Loading contact details...</p>
                </div>
            </div>
        );
    }

    // ========================================
    // RENDER
    // ========================================

    return (
        <section className={styles.page}>
            <div className={styles.container}>

                {/* PAGE HEADER */}

                <div className={styles.pageHeader}>
                    <div className={styles.headerContent}>
                        <span className={styles.eyebrow}>
                            PORTFOLIO MANAGEMENT
                        </span>

                        <h1 className={styles.pageTitle}>
                            Contact <span>Details</span>
                        </h1>

                        <p className={styles.pageDescription}>
                            Manage your public contact information,
                            professional links and availability.
                        </p>
                    </div>

                    <div className={styles.headerActions}>
                        <span
                            className={`${styles.recordStatus} ${
                                contactExists
                                    ? styles.statusSaved
                                    : styles.statusNew
                            }`}
                        >
                            <span />
                            {contactExists ? "Details Saved" : "Not Configured"}
                        </span>
                    </div>
                </div>

                {/* ALERTS */}

                {error && (
                    <div className={styles.errorAlert}>
                        <span>!</span>
                        <p>{error}</p>

                        <button
                            type="button"
                            onClick={() => setError("")}
                            aria-label="Dismiss error"
                        >
                            ×
                        </button>
                    </div>
                )}

                {success && (
                    <div className={styles.successAlert}>
                        <span>✓</span>
                        <p>{success}</p>

                        <button
                            type="button"
                            onClick={() => setSuccess("")}
                            aria-label="Dismiss success"
                        >
                            ×
                        </button>
                    </div>
                )}

                {/* STATISTICS */}

                <div className={styles.statsGrid}>

                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            CONTACT FIELDS
                        </span>

                        <strong className={styles.statValue}>
                            {completedFields}/7
                        </strong>

                        <span className={styles.statDescription}>
                            Information completed
                        </span>
                    </div>

                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            CONTACT EMAIL
                        </span>

                        <strong className={styles.statValue}>
                            {formData.email ? "Added" : "Missing"}
                        </strong>

                        <span className={styles.statDescription}>
                            Public email address
                        </span>
                    </div>

                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>
                            AVAILABILITY
                        </span>

                        <strong
                            className={`${styles.statValue} ${
                                formData.openToOpportunities
                                    ? styles.available
                                    : styles.unavailable
                            }`}
                        >
                            {formData.openToOpportunities
                                ? "Available"
                                : "Unavailable"}
                        </strong>

                        <span className={styles.statDescription}>
                            Opportunity status
                        </span>
                    </div>

                </div>

                {/* MAIN GRID */}

                <div className={styles.contentGrid}>

                    {/* CONTACT FORM */}

                    <div className={styles.formCard}>

                        <div className={styles.cardHeader}>
                            <div>
                                <span className={styles.cardEyebrow}>
                                    PERSONAL INFORMATION
                                </span>

                                <h2>Manage Contact Information</h2>

                                <p>
                                    These details will be displayed on
                                    your public portfolio.
                                </p>
                            </div>

                            <span className={styles.headerIcon}>
                                ✉
                            </span>
                        </div>

                        <form
                            className={styles.form}
                            onSubmit={handleSubmit}
                        >

                            {/* EMAIL */}

                            <div className={styles.formSection}>
                                <h3 className={styles.sectionHeading}>
                                    Contact Information
                                </h3>

                                <div className={styles.formGrid}>

                                    <div className={styles.field}>
                                        <label htmlFor="contact-email">
                                            Email Address
                                        </label>

                                        <input
                                            id="contact-email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="yourname@example.com"
                                            maxLength={150}
                                        />

                                        <small>
                                            Visitors can contact you through email.
                                        </small>
                                    </div>

                                    <div className={styles.field}>
                                        <label htmlFor="contact-phone">
                                            Phone Number
                                        </label>

                                        <input
                                            id="contact-phone"
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+91 XXXXXXXXXX"
                                            maxLength={30}
                                        />

                                        <small>
                                            Include your country code.
                                        </small>
                                    </div>

                                    <div className={styles.field}>
                                        <label htmlFor="contact-whatsapp">
                                            WhatsApp Number
                                        </label>

                                        <input
                                            id="contact-whatsapp"
                                            type="tel"
                                            name="whatsapp"
                                            value={formData.whatsapp}
                                            onChange={handleChange}
                                            placeholder="+91 XXXXXXXXXX"
                                            maxLength={30}
                                        />

                                        <small>
                                            Number used for WhatsApp contact.
                                        </small>
                                    </div>

                                    <div className={styles.field}>
                                        <label htmlFor="contact-location">
                                            Location
                                        </label>

                                        <input
                                            id="contact-location"
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="City, State, Country"
                                            maxLength={200}
                                        />

                                        <small>
                                            Your professional location.
                                        </small>
                                    </div>

                                </div>
                            </div>

                            <div className={styles.formDivider} />

                            {/* SOCIAL LINKS */}

                            <div className={styles.formSection}>
                                <h3 className={styles.sectionHeading}>
                                    Professional Links
                                </h3>

                                <div className={styles.formGrid}>

                                    <div className={styles.field}>
                                        <label htmlFor="contact-github">
                                            GitHub URL
                                        </label>

                                        <input
                                            id="contact-github"
                                            type="url"
                                            name="githubUrl"
                                            value={formData.githubUrl}
                                            onChange={handleChange}
                                            placeholder="https://github.com/username"
                                            maxLength={500}
                                        />
                                    </div>

                                    <div className={styles.field}>
                                        <label htmlFor="contact-linkedin">
                                            LinkedIn URL
                                        </label>

                                        <input
                                            id="contact-linkedin"
                                            type="url"
                                            name="linkedinUrl"
                                            value={formData.linkedinUrl}
                                            onChange={handleChange}
                                            placeholder="https://linkedin.com/in/username"
                                            maxLength={500}
                                        />
                                    </div>

                                    <div className={`${styles.field} ${styles.fullWidth}`}>
                                        <label htmlFor="contact-focus">
                                            Professional Focus
                                        </label>

                                        <input
                                            id="contact-focus"
                                            type="text"
                                            name="professionalFocus"
                                            value={formData.professionalFocus}
                                            onChange={handleChange}
                                            placeholder="Java Backend Development & AI Engineering"
                                            maxLength={300}
                                        />

                                        <small>
                                            A short description of your professional interests.
                                        </small>
                                    </div>

                                </div>
                            </div>

                            <div className={styles.formDivider} />

                            {/* AVAILABILITY */}

                            <div className={styles.formSection}>
                                <h3 className={styles.sectionHeading}>
                                    Availability Settings
                                </h3>

                                <label className={styles.checkboxField}>
                                    <input
                                        type="checkbox"
                                        name="openToOpportunities"
                                        checked={formData.openToOpportunities}
                                        onChange={handleChange}
                                    />

                                    <span className={styles.customCheckbox}>
                                        <span>✓</span>
                                    </span>

                                    <span className={styles.checkboxContent}>
                                        <strong>
                                            Open to Opportunities
                                        </strong>

                                        <small>
                                            Show that you are available for
                                            professional opportunities.
                                        </small>
                                    </span>
                                </label>
                            </div>

                            {/* FORM ACTIONS */}

                            <div className={styles.formActions}>

                                <button
                                    type="button"
                                    className={styles.resetButton}
                                    onClick={handleReset}
                                    disabled={saving}
                                >
                                    Reset Changes
                                </button>

                                <button
                                    type="submit"
                                    className={styles.saveButton}
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <span className={styles.buttonSpinner} />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            {contactExists
                                                ? "Update Contact Details"
                                                : "Save Contact Details"}

                                            <span>→</span>
                                        </>
                                    )}
                                </button>

                            </div>

                        </form>
                    </div>

                    {/* LIVE PREVIEW */}

                    <aside className={styles.previewCard}>

                        <div className={styles.previewHeader}>
                            <span className={styles.cardEyebrow}>
                                PUBLIC DISPLAY
                            </span>

                            <h2>Contact Preview</h2>

                            <p>
                                This is how your contact information
                                can appear on your portfolio.
                            </p>
                        </div>

                        <div className={styles.previewBody}>

                            <div className={styles.previewAvatar}>
                                ✉
                            </div>

                            <h3>Let's Connect</h3>

                            <p className={styles.previewFocus}>
                                {formData.professionalFocus ||
                                    "Your professional focus will appear here."}
                            </p>

                            <div className={styles.previewDetails}>

                                {formData.email && (
                                    <div className={styles.previewItem}>
                                        <span>EMAIL</span>
                                        <strong>{formData.email}</strong>
                                    </div>
                                )}

                                {formData.phone && (
                                    <div className={styles.previewItem}>
                                        <span>PHONE</span>
                                        <strong>{formData.phone}</strong>
                                    </div>
                                )}

                                {formData.whatsapp && (
                                    <div className={styles.previewItem}>
                                        <span>WHATSAPP</span>
                                        <strong>{formData.whatsapp}</strong>
                                    </div>
                                )}

                                {formData.location && (
                                    <div className={styles.previewItem}>
                                        <span>LOCATION</span>
                                        <strong>{formData.location}</strong>
                                    </div>
                                )}

                                {!formData.email &&
                                    !formData.phone &&
                                    !formData.whatsapp &&
                                    !formData.location && (
                                        <p className={styles.previewEmpty}>
                                            Your contact information
                                            will appear here.
                                        </p>
                                    )}

                            </div>

                            <div className={styles.previewSocials}>
                                {formData.githubUrl && (
                                    <a
                                        href={formData.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        GitHub ↗
                                    </a>
                                )}

                                {formData.linkedinUrl && (
                                    <a
                                        href={formData.linkedinUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        LinkedIn ↗
                                    </a>
                                )}
                            </div>

                            <div className={styles.previewAvailability}>
                                <span
                                    className={
                                        formData.openToOpportunities
                                            ? styles.onlineDot
                                            : styles.offlineDot
                                    }
                                />

                                {formData.openToOpportunities
                                    ? "Open to opportunities"
                                    : "Not currently available"}
                            </div>

                        </div>

                        <div className={styles.previewNote}>
                            <span>i</span>

                            <p>
                                Preview updates automatically while
                                you edit. Save to publish your changes.
                            </p>
                        </div>

                    </aside>

                </div>
            </div>
        </section>
    );
}

export default AdminContact;
